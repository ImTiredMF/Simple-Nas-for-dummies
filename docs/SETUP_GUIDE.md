# Step-by-Step Setup Guide (`Simple-Nas-for-dummies`)

[Español](GUIA_INSTALACION.es.md) | [Back to README](../README.md)

This guide walks you through building a low-power home NAS from scratch using **Ubuntu Server**, **Docker**, **CasaOS**, **Pi-hole v6**, **Tailscale**, **Immich (no ML)**, and **Samba**. All values use generic placeholders (`192.168.x.x`, `100.64.x.x`, `<your-user>`).

---

## 1. Base OS Preparation (Ubuntu Server)

1. Install **Ubuntu Server LTS** on your spare PC/mini-PC (even 2 cores and 3–4 GB RAM work well with a generous swap file).
2. Update the system and install essentials:
   ```bash
   sudo apt update && sudo apt upgrade -y
   sudo apt install -y curl wget git samba ufw ca-certificates
   ```
3. *(Optional)* Remove Ubuntu telemetry packages:
   ```bash
   sudo apt purge -y popularity-contest ubuntu-report whoopsie apport
   ```
4. Set a **static IP** on your router (DHCP reservation is easiest) or via Netplan so your LAN clients always find the NAS at `192.168.x.x`.
5. Free port `53` for Pi-hole by disabling `systemd-resolved`'s stub listener:
   ```bash
   sudo systemctl disable --now systemd-resolved
   sudo rm -f /etc/resolv.conf
   echo "nameserver 1.1.1.1" | sudo tee /etc/resolv.conf
   ```
   > **Important:** Make sure `/etc/resolv.conf` is a real file (not a broken symlink!) so the host itself can still resolve domains (`apt update`, `docker pull`, etc.). Once Pi-hole is confirmed healthy, you can optionally point it to `127.0.0.1`.

---

## 2. Install Docker Engine & CasaOS

```bash
# Docker Engine
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker "$USER"

# CasaOS dashboard (listens on port 80)
curl -fsSL https://get.casaos.io | sudo bash
```

Log out and back in so your user can run `docker` without `sudo`.

Optionally add the **BigBearCasaOS** third-party app store URL inside the CasaOS App Store UI to get one-click templates for Pi-hole, Tailscale, and Immich (without ML).

---

## 3. Deploy Pi-hole v6 (DNS Sinkhole)

Because **CasaOS** already uses port **`80`**, Pi-hole v6's web interface **must** run on a different port (for example **`8090`**) while keeping DNS on **`53/tcp+udp`**.

- With `network_mode: host`, set `FTLCONF_webserver_port: "8090o"` (or edit `webserver.port` inside `pihole.toml`).
- Set `FTLCONF_dns_listeningMode: "all"` (*Permit all origins*) so Pi-hole answers both your physical LAN (`192.168.x.0/24`) **and** your Tailscale VPN interface (`100.64.0.0/10`) without exposing port `53` to the public internet.
- Test DNS resolution from any client on your LAN:
  ```bash
  dig doubleclick.net @192.168.x.x
  ```
  You should get `0.0.0.0` (blocked) with `Query time` under a few milliseconds.

---

## 4. Deploy Tailscale (Zero-Port-Forwarding Remote Access)

Tailscale creates an encrypted **WireGuard** mesh VPN so your phone and laptop keep access to your NAS and Pi-hole from 4G/5G without opening any router ports.

1. Run Tailscale either **on the host** (`curl -fsSL https://tailscale.com/install.sh | sh && sudo tailscale up`) or **inside Docker** (see `templates/docker-compose.example.yml`).
   > Tip: Avoid installing **both** host `tailscaled` and a Docker Tailscale container simultaneously to prevent routing conflicts.
2. In the **Tailscale Admin Console**:
   - Note your NAS's virtual IP (`100.64.x.x`).
   - Go to **DNS → Global Nameservers**, add `100.64.x.x`, and enable **Override local DNS**.
3. Verify connectivity from a phone on cellular data (Wi-Fi off): browse to `http://100.64.x.x:8090/admin` or `http://100.64.x.x:2283`.

---

## 5. Deploy Immich (Low-RAM Mode — Without ML)

On modest CPUs (like an Intel Celeron with ~3.2 GiB RAM), running Immich **without** the `immich-machine-learning` container keeps RAM usage low and the system responsive:

- `immich-server` (`ghcr.io/immich-app/immich-server:v3.0.1`) — Port `2283`
- `immich-redis` (`redis:6.2.20-alpine`) — Internal only
- `immich-postgres` (`ghcr.io/immich-app/postgres:14-vectorchord0.3.0-pgvectors0.2.0`) — Internal only

See `templates/docker-compose.example.yml` for a clean starting configuration. Always pin image tags and back up your Postgres DB + photo library regularly.

---

## 6. Securing Samba (SMB) Shares

A common mistake (and CasaOS default in some setups) is exposing `/DATA` with:
```ini
guest ok = Yes
read only = No
```
That allows **anyone on your Wi-Fi** to read, edit, or delete your personal files **and** container databases inside `/DATA/AppData/`!

### Recommended Hardened Configuration (`/etc/samba/smb.conf`)

1. Create a Samba password for your user:
   ```bash
   sudo smbpasswd -a <your-user>
   ```
2. Replace anonymous shares with authenticated ones, and **do not share `/DATA/AppData/`**:
   ```ini
   [Documents]
       path = /DATA/Documents
       browseable = yes
       read only = no
       guest ok = no
       valid users = <your-user>

   [Media]
       path = /DATA/Media
       browseable = yes
       read only = no
       guest ok = no
       valid users = <your-user>

   [Gallery]
       path = /DATA/Gallery
       browseable = yes
       read only = no
       guest ok = no
       valid users = <your-user>

   [Downloads]
       path = /DATA/Downloads
       browseable = yes
       read only = no
       guest ok = no
       valid users = <your-user>
   ```
3. Validate and reload Samba:
   ```bash
   sudo testparm
   sudo systemctl reload smbd
   ```

---

## 7. Firewall Notes (UFW + Docker + Tailscale)

- Keep **0 forwarded ports** on your home router.
- If you enable `ufw` on the NAS host, explicitly allow only your LAN subnet (`192.168.x.0/24`) and `tailscale0`:
  ```bash
  sudo ufw default deny incoming
  sudo ufw allow in on tailscale0
  sudo ufw allow from 192.168.x.0/24 to any port 22 proto tcp
  sudo ufw allow from 192.168.x.0/24 to any port 53
  sudo ufw allow from 192.168.x.0/24 to any port 80 proto tcp
  sudo ufw allow from 192.168.x.0/24 to any port 445 proto tcp
  sudo ufw allow from 192.168.x.0/24 to any port 2283 proto tcp
  sudo ufw allow from 192.168.x.0/24 to any port 8090 proto tcp
  sudo ufw enable
  ```
- Remember that Docker manipulates `iptables` directly for published container ports (`-p 2283:2283`), bypassing basic UFW rules unless you bind to LAN/Tailscale IPs or configure the `DOCKER-USER` chain.

---

## 8. Routine Maintenance (Safe Updates)

```bash
# OS packages
sudo apt update && sudo apt upgrade -y

# Check container health
docker ps -a --format "table {{.Names}}\t{{.Image}}\t{{.Status}}"

# Disk & memory health
df -h / /DATA
free -h
```

Before removing leftover containers (e.g., `*_old_old`), verify the current container is healthy and serving requests properly:
```bash
docker rm <old-container-name>
```

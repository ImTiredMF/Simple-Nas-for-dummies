# Troubleshooting & Common Issues

[Back to README](../README.md)

Real-world issues you are very likely to hit on a CasaOS + Pi-hole v6 + Tailscale + Immich + Samba NAS — and how to fix them cleanly.

---

## 1. `cat: /etc/resolv.conf: No such file or directory`

- **Symptom:** The NAS itself cannot resolve domain names (`apt update`, `docker pull`, or Tailscale auth fails).
- **Cause:** `/etc/resolv.conf` is often a symlink pointing to `/run/systemd/resolve/stub-resolv.conf`. When `systemd-resolved` is disabled to free port `53` for Pi-hole, the symlink breaks or gets deleted.
- **Fix:**
  ```bash
  sudo rm -f /etc/resolv.conf
  echo "nameserver 1.1.1.1" | sudo tee /etc/resolv.conf
  ```
  Verify with `ping -c 2 deb.debian.org` or `getent hosts github.com`.

---

## 2. Tailscale Container Stuck in `Restarting (1)`

- **Symptom:** `docker ps -a` shows `tailscale` in `Restarting (1)`.
- **How to diagnose:**
  ```bash
  sudo docker logs --tail 40 <tailscale-container-name>
  ```
- **Most common causes:**
  1. **No host DNS (`/etc/resolv.conf` missing):** Tailscale cannot reach `controlplane.tailscale.com`. Fix issue #1 above first.
  2. **Non-default `tailscale up` flag mismatch:** Logs show:
     ```text
     Error: changing settings via 'tailscale up' requires mentioning all
     non-default flags. ...
     tailscale up --accept-dns=false --hostname=<your-nas>
     ```
     The persisted state in `/var/lib/tailscale` contains flags that differ from the container's current `TS_EXTRA_ARGS` / `TS_HOSTNAME` / `TS_ACCEPT_DNS`. Either pass the exact flags listed in the error message via `TS_EXTRA_ARGS` (e.g., `--accept-dns=false --hostname=<your-nas>`), or add `--reset` once to reapply the container's current defaults.
  3. **Expired or invalid `TS_AUTHKEY`:** Generate a new key in the Tailscale admin panel or run `docker exec -it <container> tailscale up` after fixing startup args.
  4. **Missing `/dev/net/tun` or `NET_ADMIN` capability:** Ensure the container includes `cap_add: [NET_ADMIN, SYS_MODULE]` and `devices: ["/dev/net/tun:/dev/net/tun"]` (or `TS_USERSPACE=true`).
  5. **Running both host `tailscaled` and Docker Tailscale:** Keep only one active.

---

## 3. Port `80` Collision (CasaOS vs. Pi-hole)

- **Symptom:** Pi-hole fails to bind or its web UI is unreachable because CasaOS occupies port `80`.
- **Fix:** Move Pi-hole v6's web server to `8090` (`FTLCONF_webserver_port=8090o` or edit `webserver.port` in `pihole.toml`) and access it at `http://192.168.x.x:8090/admin`.

---

## 4. Leftover `*_old_old` Containers

- **Symptom:** `docker ps -a` shows exited containers such as `big-bear-pihole_old_old` after upgrades/reinstalls.
- **Fix:** Confirm your active container is `healthy` and responding on `:53` and `:8090`, then remove the old one:
  ```bash
  sudo docker rm big-bear-pihole_old_old
  ```

---

## 5. Samba Exposing Everything with Guest Write Access

- **Symptom:** `testparm -s` shows `guest ok = Yes` and `read only = No` on `[DATA]` or subdirectories.
- **Risk:** Any device on your LAN can read, edit, or delete personal files and `/DATA/AppData/` container databases.
- **Fix:** Create a Samba user (`sudo smbpasswd -a <your-user>`), set `guest ok = no` and `valid users = <your-user>`, remove the root `[DATA]` share, and expose only explicit folders (`Documents`, `Media`, `Gallery`, `Downloads`).

---

## 6. Low-RAM Stability (2–4 GiB Systems)

- Keep **Immich Machine Learning disabled** (`immich-server` + `redis` + `postgres` only).
- Ensure a swap file (`4–16 GiB`) is configured for bursts during photo/video uploads or `docker pull`.
- Monitor with `free -h` and `docker stats --no-stream`.

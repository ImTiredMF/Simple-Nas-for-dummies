**English** | [Español](README.es.md)

# Simple-Nas-for-dummies

Beginner-friendly **self-hosted NAS & Network Services** documentation, reference Docker Compose templates, and an interactive **React 19 + Vite + Tailwind CSS** presentation — running smoothly even on modest low-power hardware (2-core Celeron, ~3.2 GiB RAM).

> **Privacy note:** All IP addresses, usernames, interfaces, and directory examples use generic placeholders (`192.168.x.x`, `100.64.x.x`, `wlan0`, `<your-user>`). No personal files or secrets are included.

## Stack Overview (Live-Verified Reference)

| Layer | Software / Spec | Notes |
| --- | --- | --- |
| **OS & Kernel** | Ubuntu `26.04.1 LTS` (`7.0.0-43-generic x86_64`) | Telemetry daemons purged |
| **Reference Hardware** | 2-core Intel Celeron N2830 @ 2.16 GHz · ~3.2 GiB RAM · 15 GiB Swap · ext4 | ~1.7 GiB RAM used with core stack running |
| **Dashboard / Orchestrator** | **Docker Engine + CasaOS** (`BigBearCasaOS` store) | Port `80/tcp` |
| **DNS Sinkhole & Cache** | **Pi-hole v6** (`pihole/pihole:latest`) | DNS `53/tcp+udp`, Web UI moved to `8090/tcp` |
| **Remote Mesh VPN** | **Tailscale** (`tailscale/tailscale:latest`, WireGuard) | Zero open router ports; CGNAT `100.64.0.0/10` |
| **Photo & Video Cloud** | **Immich `v3.0.1`** (without ML container) + Redis `6.2` + Postgres `14` (vectorchord) | Port `2283/tcp`; low-RAM friendly |
| **File Sharing** | **Samba (SMB/CIFS)** | Ports `139/445/tcp`, `137/138/udp` |
| **Firewall** | **UFW** (active) + WireGuard ACLs | Carefully allow LAN/Docker/Tailscale only |

## Architecture

```mermaid
flowchart LR
    subgraph LAN["Local Network (192.168.x.0/24)"]
        L1["PC / Smart TV / Phone"]
    end

    subgraph WAN["Remote Clients (4G/5G / External Wi-Fi)"]
        W1["Laptop / Phone + Tailscale"]
    end

    subgraph NAS["NAS Host (Ubuntu + Docker + CasaOS)"]
        CO["CasaOS Web UI :80"]
        PH["Pi-hole v6 :53 / :8090"]
        TS["Tailscale (WireGuard Mesh)"]
        IM["Immich v3.0.1 :2283\n(Redis + Postgres)"]
        SMB["Samba SMB/CIFS :445\n(/DATA shares)"]
    end

    L1 -->|"DNS :53"| PH
    L1 -->|"SMB :445"| SMB
    L1 -->|"HTTP :80 / :2283 / :8090"| NAS
    W1 <-->|"Encrypted UDP Tunnel\n(0 open WAN ports)"| TS
    TS --> PH
    TS --> IM
    TS --> SMB
```

## Documentation Index

| Guide | English | Español |
| --- | --- | --- |
| **Step-by-step Setup Guide** | [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md) | [docs/GUIA_INSTALACION.es.md](docs/GUIA_INSTALACION.es.md) |
| **Troubleshooting & Security Audit Notes** | [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | *(included in guides)* |
| **Reference Docker Compose Template** | [templates/docker-compose.example.yml](templates/docker-compose.example.yml) | [templates/.env.example](templates/.env.example) |

## Port Map

| Port | Protocol | Service | Exposure Recommendation |
| --- | --- | --- | --- |
| `22` | TCP | SSH | LAN + Tailscale only |
| `53` | TCP / UDP | Pi-hole v6 DNS | LAN + Tailscale only (**never WAN**) |
| `80` | TCP | CasaOS Web UI | LAN + Tailscale only |
| `137 / 138` | UDP | NetBIOS / Samba | LAN only |
| `139 / 445` | TCP | Samba (SMB/CIFS) | LAN + Tailscale only (**never WAN**) |
| `2283` | TCP | Immich Web UI | LAN + Tailscale only |
| `8090` | TCP | Pi-hole v6 Web UI | LAN + Tailscale only |

> **Note:** On older slides inside `src/`, Pi-hole's web port is shown as `8080` from an earlier lab revision; the current live-verified setup runs on `8090` (configured via Pi-hole `webserver.port` / `pihole.toml`).

## Critical Security Checklist (Before Leaving It On 24/7)

1. **Zero router port forwarding** for ports `53`, `445`, `80`, `2283`, or `8090`.
2. **Lock down Samba shares:** avoid `guest ok = Yes` combined with `read only = No`. Create a dedicated Samba user and restrict `AppData/` from general sharing (see [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md#6-securing-samba-smb-shares)).
3. **Keep host DNS working:** verify `/etc/resolv.conf` exists and points to your DNS server or `127.0.0.1` after disabling `systemd-resolved`.
4. **Verify containers are healthy:** watch out for crash-looping containers (`Restarting`) and remove leftover `_old` containers once verified.
5. **Never commit secrets** (`.env`, Tailscale auth keys, DB passwords, real IPs).

## Running the Interactive Presentation (Web App)

Prerequisites: **Node.js 18+** and `npm`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Production bundle
npm run lint     # TypeScript check
```

To customize slides for your own home lab, edit `src/App.tsx` and `src/components/Slide1.tsx`–`Slide9.tsx`. Screenshots live in `public/images/`.

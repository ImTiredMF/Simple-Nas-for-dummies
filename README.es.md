[English](README.md) | **Español**

# Simple-Nas-for-dummies

Documentación paso a paso (**"para dummies"**), plantillas Docker Compose anonimizadas y una presentación web interactiva (**React 19 + Vite + Tailwind CSS**) para montar un **NAS y servicios de red autohospedados**, incluso en hardware modesto y de bajo consumo (Celeron 2 núcleos, ~3.2 GiB RAM).

> **Nota de privacidad:** Todas las IPs, usuarios, interfaces y rutas de ejemplo usan marcadores genéricos (`192.168.x.x`, `100.64.x.x`, `wlan0`, `<tu-usuario>`). No incluye archivos personales ni credenciales.

## Stack de Referencia (verificado en vivo)

| Capa | Software / Especificación | Notas |
| --- | --- | --- |
| **SO y Kernel** | Ubuntu `26.04.1 LTS` (`7.0.0-43-generic x86_64`) | Demonios de telemetría eliminados |
| **Hardware de referencia** | Intel Celeron N2830 (2 núcleos @ 2.16 GHz) · ~3.2 GiB RAM · 15 GiB Swap · ext4 | ~1.7 GiB RAM usados con el stack base activo |
| **Panel / Orquestador** | **Docker Engine + CasaOS** (tienda `BigBearCasaOS`) | Puerto `80/tcp` |
| **DNS / Ad-blocker** | **Pi-hole v6** (`pihole/pihole:latest`) | DNS `53/tcp+udp`, Web UI movida a `8090/tcp` |
| **VPN remota en malla** | **Tailscale** (`tailscale/tailscale:latest`, WireGuard) | 0 puertos abiertos en el router; rango CGNAT `100.64.0.0/10` |
| **Fotos y videos** | **Immich `v3.0.1`** (sin contenedor ML) + Redis `6.2` + Postgres `14` (vectorchord) | Puerto `2283/tcp`; ideal para poca RAM |
| **Archivos en red** | **Samba (SMB/CIFS)** | Puertos `139/445/tcp`, `137/138/udp` |
| **Firewall** | **UFW** (activo) + ACLs de WireGuard | Permitir solo LAN / Docker / Tailscale |

## Arquitectura

```mermaid
flowchart LR
    subgraph LAN["Red Local (192.168.x.0/24)"]
        L1["PC / Smart TV / Teléfono"]
    end

    subgraph WAN["Clientes Remotos (4G/5G / Wi-Fi externo)"]
        W1["Laptop / Teléfono + Tailscale"]
    end

    subgraph NAS["Servidor NAS (Ubuntu + Docker + CasaOS)"]
        CO["CasaOS Web UI :80"]
        PH["Pi-hole v6 :53 / :8090"]
        TS["Tailscale (Malla WireGuard)"]
        IM["Immich v3.0.1 :2283\n(Redis + Postgres)"]
        SMB["Samba SMB/CIFS :445\n(Shares /DATA)"]
    end

    L1 -->|"DNS :53"| PH
    L1 -->|"SMB :445"| SMB
    L1 -->|"HTTP :80 / :2283 / :8090"| NAS
    W1 <-->|"Túnel UDP cifrado\n(0 puertos WAN abiertos)"| TS
    TS --> PH
    TS --> IM
    TS --> SMB
```

## Índice de documentación

| Guía | Inglés | Español |
| --- | --- | --- |
| **Guía paso a paso de instalación** | [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md) | [docs/GUIA_INSTALACION.es.md](docs/GUIA_INSTALACION.es.md) |
| **Solución de problemas y auditoría** | [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | *(referenciada en las guías)* |
| **Plantilla Docker Compose** | [templates/docker-compose.example.yml](templates/docker-compose.example.yml) | [templates/.env.example](templates/.env.example) |

## Mapa de puertos

| Puerto | Protocolo | Servicio | Recomendación |
| --- | --- | --- | --- |
| `22` | TCP | SSH | Solo LAN + Tailscale |
| `53` | TCP / UDP | Pi-hole v6 DNS | Solo LAN + Tailscale (**nunca WAN**) |
| `80` | TCP | CasaOS Web UI | Solo LAN + Tailscale |
| `137 / 138` | UDP | NetBIOS / Samba | Solo LAN |
| `139 / 445` | TCP | Samba (SMB/CIFS) | Solo LAN + Tailscale (**nunca WAN**) |
| `2283` | TCP | Immich Web UI | Solo LAN + Tailscale |
| `8090` | TCP | Pi-hole v6 Web UI | Solo LAN + Tailscale |

> **Nota:** En diapositivas antiguas dentro de `src/` aparece `8080` para Pi-hole de una versión previa; en el despliegue actual verificado se usa `8090` (`webserver.port` en `pihole.toml`).

## Checklist de seguridad (antes de dejarlo 24/7)

1. **Cero *port forwarding*** en el router para `53`, `445`, `80`, `2283` ni `8090`.
2. **Asegurar Samba:** evitar `guest ok = Yes` con `read only = No`. Crea un usuario SMB dedicado y no compartas `AppData/` (ver [docs/GUIA_INSTALACION.es.md](docs/GUIA_INSTALACION.es.md#6-asegurar-carpetas-compartidas-samba-smb)).
3. **Verificar DNS del host:** tras desactivar `systemd-resolved`, confirma que `/etc/resolv.conf` exista y apunte a un DNS válido o `127.0.0.1`.
4. **Revisar salud de contenedores:** vigila contenedores en estado `Restarting` y elimina contenedores `_old` obsoletos cuando confirmes que todo funciona.
5. **No subir secretos** (`.env`, auth keys de Tailscale, contraseñas de BD ni IPs reales).

## Ejecutar la presentación web interactiva

Requisitos: **Node.js 18+** y `npm`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Compilar para producción
npm run lint     # Revisión TypeScript
```

Para personalizar las diapositivas edita `src/App.tsx` y `src/components/Slide1.tsx`–`Slide9.tsx`. Las capturas están en `public/images/`.

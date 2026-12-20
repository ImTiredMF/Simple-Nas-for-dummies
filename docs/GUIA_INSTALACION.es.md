# Guía Paso a Paso de Instalación (`Simple-Nas-for-dummies`)

[English](SETUP_GUIDE.md) | [Volver al README](../README.md)

Esta guía explica cómo levantar un NAS doméstico de bajo consumo desde cero usando **Ubuntu Server**, **Docker**, **CasaOS**, **Pi-hole v6**, **Tailscale**, **Immich (sin ML)** y **Samba**. Todos los valores son genéricos (`192.168.x.x`, `100.64.x.x`, `<tu-usuario>`).

---

## 1. Preparar el Sistema Base (Ubuntu Server)

1. Instala **Ubuntu Server LTS** en un PC antiguo o mini-PC (funciona bien incluso con 2 núcleos y 3–4 GB de RAM usando archivo swap).
2. Actualiza el sistema e instala utilidades básicas:
   ```bash
   sudo apt update && sudo apt upgrade -y
   sudo apt install -y curl wget git samba ufw ca-certificates
   ```
3. *(Opcional)* Purgar paquetes de telemetría de Ubuntu:
   ```bash
   sudo apt purge -y popularity-contest ubuntu-report whoopsie apport
   ```
4. Configura una **IP estática** (idealmente con reserva DHCP en el router) para que tus dispositivos encuentren el NAS siempre en `192.168.x.x`.
5. Libera el puerto `53` para Pi-hole desactivando `systemd-resolved`:
   ```bash
   sudo systemctl disable --now systemd-resolved
   sudo rm -f /etc/resolv.conf
   echo "nameserver 1.1.1.1" | sudo tee /etc/resolv.conf
   ```
   > **Importante:** Asegúrate de que `/etc/resolv.conf` sea un archivo real (no un symlink roto) para que el servidor pueda resolver dominios (`apt update`, `docker pull`, etc.). Cuando Pi-hole esté operativo puedes apuntarlo opcionalmente a `127.0.0.1`.

---

## 2. Instalar Docker Engine y CasaOS

```bash
# Docker Engine
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker "$USER"

# Panel CasaOS (usa el puerto 80)
curl -fsSL https://get.casaos.io | sudo bash
```

Cierra sesión y vuelve a entrar para usar `docker` sin `sudo`.

Opcionalmente agrega el repositorio **BigBearCasaOS** dentro de la App Store de CasaOS para instalar plantillas con un clic (Pi-hole, Tailscale e Immich sin ML).

---

## 3. Desplegar Pi-hole v6 (Filtrado DNS)

Como **CasaOS** ocupa el puerto **`80`**, la interfaz web de Pi-hole v6 debe ir en otro puerto (por ejemplo **`8090`**) manteniendo DNS en **`53/tcp+udp`**.

- En modo `network_mode: host`, define `FTLCONF_webserver_port: "8090o"` (o ajusta `webserver.port` en `pihole.toml`).
- Configura `FTLCONF_dns_listeningMode: "all"` (*Permit all origins*) para atender tanto a la LAN (`192.168.x.0/24`) como a Tailscale (`100.64.0.0/10`) sin abrir el puerto `53` a Internet.
- Verifica desde un equipo en tu LAN:
  ```bash
  dig doubleclick.net @192.168.x.x
  ```
  Debería responder `0.0.0.0` (bloqueado) en pocos milisegundos.

---

## 4. Desplegar Tailscale (Acceso Remoto sin Abrir Puertos)

Tailscale crea una VPN en malla cifrada con **WireGuard** para acceder al NAS y a Pi-hole desde 4G/5G sin *port forwarding*.

1. Ejecuta Tailscale **en el host** (`tailscaled`) **o en Docker** (ver `templates/docker-compose.example.yml`).
   > Consejo: no actives ambos a la vez para evitar conflictos de rutas.
2. En la **consola de administración de Tailscale**:
   - Anota la IP virtual del NAS (`100.64.x.x`).
   - En **DNS → Global Nameservers**, agrega `100.64.x.x` y activa **Override local DNS**.
3. Prueba desde tu celular con datos móviles (Wi-Fi apagado): abre `http://100.64.x.x:8090/admin` o `http://100.64.x.x:2283`.

---

## 5. Desplegar Immich (Bajo Consumo — Sin ML)

En CPUs modestas (como Celeron con ~3.2 GiB RAM), desplegar Immich **sin** el contenedor de `machine-learning` mantiene el consumo muy bajo:

- `immich-server` (`ghcr.io/immich-app/immich-server:v3.0.1`) — Puerto `2283`
- `immich-redis` (`redis:6.2.20-alpine`) — Solo interno
- `immich-postgres` (`ghcr.io/immich-app/postgres:14-vectorchord0.3.0-pgvectors0.2.0`) — Solo interno

Revisa `templates/docker-compose.example.yml` como referencia y respalda tu base de datos Postgres y librería de fotos periódicamente.

---

## 6. Asegurar Carpetas Compartidas Samba (SMB)

Un error muy común es dejar `/DATA` con:
```ini
guest ok = Yes
read only = No
```
Eso permite que **cualquier dispositivo en el Wi-Fi** lea, modifique o borre tus archivos personales **y** las bases de datos de Docker en `/DATA/AppData/`.

### Configuración segura recomendada (`/etc/samba/smb.conf`)

1. Crea contraseña Samba para tu usuario:
   ```bash
   sudo smbpasswd -a <tu-usuario>
   ```
2. Reemplaza el acceso invitado por shares autenticados y **no compartas `/DATA/AppData/`**:
   ```ini
   [Documents]
       path = /DATA/Documents
       browseable = yes
       read only = no
       guest ok = no
       valid users = <tu-usuario>

   [Media]
       path = /DATA/Media
       browseable = yes
       read only = no
       guest ok = no
       valid users = <tu-usuario>

   [Gallery]
       path = /DATA/Gallery
       browseable = yes
       read only = no
       guest ok = no
       valid users = <tu-usuario>

   [Downloads]
       path = /DATA/Downloads
       browseable = yes
       read only = no
       guest ok = no
       valid users = <tu-usuario>
   ```
3. Valida y recarga Samba:
   ```bash
   sudo testparm
   sudo systemctl reload smbd
   ```

---

## 7. Firewall (UFW + Docker + Tailscale)

- Mantén **0 puertos abiertos** en el router de tu ISP.
- Si activas `ufw` en el servidor, permite solo tu red local (`192.168.x.0/24`) y `tailscale0`:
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
- Ten en cuenta que Docker altera `iptables` directamente en puertos publicados (`-p 2283:2283`), saltándose reglas simples de UFW a menos que enlaces a una IP específica o configures la cadena `DOCKER-USER`.

---

## 8. Mantenimiento Rutinario

```bash
# Paquetes del sistema
sudo apt update && sudo apt upgrade -y

# Estado de contenedores
docker ps -a --format "table {{.Names}}\t{{.Image}}\t{{.Status}}"

# Espacio en disco y memoria
df -h / /DATA
free -h
```

Tras comprobar que la versión actual funciona bien, puedes borrar contenedores antiguos sobrantes (`*_old_old`):
```bash
docker rm <nombre-contenedor-antiguo>
```

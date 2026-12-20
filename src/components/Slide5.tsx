import { motion } from 'motion/react';
import { Network, Lock, ArrowRight, Server, Smartphone, CheckCircle2, Shuffle } from 'lucide-react';

export default function Slide5() {
  const ports = [
    {
      service: "CasaOS Web UI (Gateway)",
      proto: "TCP",
      port: "80",
      mapping: "Host :80 Nativo",
      desc: "Conserva el puerto HTTP estándar para el plano general de orquestación y gestión del nodo.",
      badge: "text-blue-300 bg-blue-500/10 border-blue-500/30"
    },
    {
      service: "Pi-hole v6 Web GUI & REST API",
      proto: "TCP",
      port: "8080",
      mapping: "Docker PAT 8080:80",
      desc: "Resuelve la colisión del socket TCP 80 con CasaOS. Credenciales API sincronizadas en pihole.toml.",
      badge: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30"
    },
    {
      service: "Motor Señalización DNS (pihole-FTL)",
      proto: "UDP / TCP",
      port: "53",
      mapping: "Directo 53:53",
      desc: "Sin traducción intermedia de puerto para consultas rápidas UDP y transferencias/EDNS0 en TCP.",
      badge: "text-purple-300 bg-purple-500/10 border-purple-500/30"
    },
    {
      service: "Archivos Compartidos (Samba SMB)",
      proto: "TCP",
      port: "445",
      mapping: "//192.168.x.x/DATA",
      desc: "Volumen DATA (~959.2 GB) servido exclusivamente dentro de la LAN privada y la malla Tailscale.",
      badge: "text-amber-300 bg-amber-500/10 border-amber-500/30"
    }
  ];

  const meshPolicies = [
    {
      title: "1. Global Nameserver (MagicDNS)",
      code: "100.64.x.x",
      desc: "Se declara la IP virtual CGNAT del servidor NAS como servidor de nombres global en el controlador SDN de Tailscale."
    },
    {
      title: "2. Override Local DNS (Imposición)",
      code: "Forzado en Clientes 4G/5G",
      desc: "Obliga a laptops y teléfonos móviles en redes celulares o Wi-Fi públicas a ignorar el DHCP local y encapsular toda consulta RFC 1035 en el túnel WireGuard."
    },
    {
      title: "3. Permit All Origins (Multi-Interfaz)",
      code: "wlan0 + tailscale0",
      desc: "Habilita a Pi-hole v6 para aceptar consultas tanto de la subred local (192.168.x.0/24) como de la malla VPN (100.64.0.0/10), manteniendo 0 puertos abiertos en el router WAN."
    }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-start lg:justify-center px-6 md:px-14 lg:px-20 pt-20 pb-14 overflow-y-auto lg:overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 block mb-1">
            SECCIÓN 04 · INGENIERÍA DE DESPLIEGUE, MULTIPLEXACIÓN CAPA 4 Y MOVILIDAD
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Gestión de Sockets (<span className="text-blue-400">PAT 8080:80</span>) e Integración en la Malla{' '}
            <span className="text-emerald-400">MagicDNS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (7 cols): Layer 4 Port Multiplexing Table */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7 glass-panel rounded-2xl border border-white/10 p-5"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Shuffle size={18} className="text-blue-400" />
                <h3 className="text-sm md:text-base font-bold text-white">
                  Multiplexación de Puertos TCP/UDP en Capa 4 (Dual-Homing → Docker PAT)
                </h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">192.168.x.x & 100.64.x.x</span>
            </div>

            <div className="space-y-3">
              {ports.map((p, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-white">{p.service}</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${p.badge}`}>
                        {p.proto} : {p.port}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 rounded">
                        {p.mapping}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-zinc-300 font-mono">
              <strong className="text-blue-300">Persistencia pihole.toml:</strong> Sincronización de{' '}
              <code>FTLCONF_webserver_api_password</code> en <code>AppData/big-bear-pihole/etc/pihole.toml</code> con respaldos automáticos en <code>config_backups/</code>.
            </div>
          </motion.div>

          {/* Right Column (5 cols): Mesh DNS Routing & Handover */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Visual Tunnel Flow */}
            <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 block mb-3">
                FLUJO DE CONTINUIDAD LAN-A-WAN (HANDOVER 4G/5G)
              </span>
              <div className="flex items-center justify-between gap-2 text-center">
                <div className="flex-1 p-2.5 rounded-xl bg-black/50 border border-white/10">
                  <Smartphone size={18} className="text-blue-400 mx-auto mb-1" />
                  <div className="text-xs font-bold text-white">Cliente Remoto</div>
                  <div className="text-[10px] font-mono text-zinc-400">4G / 5G / Wi-Fi</div>
                </div>
                <ArrowRight size={16} className="text-emerald-400 shrink-0" />
                <div className="flex-1 p-2.5 rounded-xl bg-black/50 border border-purple-500/30">
                  <Lock size={18} className="text-purple-400 mx-auto mb-1" />
                  <div className="text-xs font-bold text-white">Túnel WireGuard</div>
                  <div className="text-[10px] font-mono text-purple-300">Malla Tailscale</div>
                </div>
                <ArrowRight size={16} className="text-emerald-400 shrink-0" />
                <div className="flex-1 p-2.5 rounded-xl bg-black/50 border border-emerald-500/30">
                  <Server size={18} className="text-emerald-400 mx-auto mb-1" />
                  <div className="text-xs font-bold text-white">NAS Pi-hole</div>
                  <div className="text-[10px] font-mono text-emerald-300">0.0.0.0 / Caché</div>
                </div>
              </div>
            </div>

            {/* 3 Mesh Directives */}
            <div className="glass-panel p-4 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white font-semibold">
                <Network size={15} className="text-emerald-400" />
                <span>Políticas de Señalización en la Malla SDN</span>
              </div>
              {meshPolicies.map((m, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                      {m.title}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
                      {m.code}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

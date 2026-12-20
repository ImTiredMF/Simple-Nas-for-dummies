import { motion } from 'motion/react';
import { Wifi, Globe, Cpu, Thermometer, MemoryStick, Shield, Terminal } from 'lucide-react';

export default function Slide4() {
  const specs = [
    { param: "Sistema Operativo Base", val: "Ubuntu 26.04.1 LTS (Kernel Linux 7.0.0-31-generic)" },
    { param: "Motor de Virtualización Ligera", val: "Docker Engine + Orquestador CasaOS (Catálogo BigBearCasaOS)" },
    { param: "Interfaz Física Local (WLAN)", val: "wlan0 · IPv4 Estática 192.168.x.x/24 (IEEE 802.11)" },
    { param: "Interfaz Virtual Overlay (SDN)", val: "tailscale0 · IP Mesh 100.64.x.x (CGNAT RFC 6598 / WireGuard)" },
    { param: "Resolución DNS Interna del Host", val: "127.0.0.1 en /etc/resolv.conf (Autofiltrado local por Pi-hole)" },
    { param: "Servicio de Archivos en Red", val: "Protocolo SMB/CIFS (445/TCP) · Endpoint: //192.168.x.x/DATA/" },
    { param: "Hardening Anti-Telemetría OS", val: "Purga de popularity-contest, ubuntu-report, whoopsie y apport" }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-start lg:justify-center px-6 md:px-14 lg:px-20 pt-20 pb-14 overflow-y-auto lg:overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-1">
            SECCIÓN 02 & 04.4 · TOPOLOGÍA DE INTERFACES Y STACK DEL NODO SERVIDOR
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Dual-Homing Lógico (<code className="text-blue-400 font-mono">wlan0</code> +{' '}
            <code className="text-emerald-400 font-mono">tailscale0</code>) y Plataforma Base
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (5 cols): Dual-Homing Cards + Real CasaOS Screenshot */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="glass-panel p-4 rounded-2xl border border-blue-500/30 bg-blue-500/5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-blue-300">INTERFAZ FÍSICA LAN</span>
                  <Wifi size={16} className="text-blue-400" />
                </div>
                <div className="text-lg font-bold font-mono text-white">wlan0</div>
                <div className="text-sm font-mono text-blue-400 mb-2">192.168.x.x/24</div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Acceso directo Wi-Fi en la LAN doméstica. Comparte <code className="text-zinc-200">//192.168.x.x/DATA/</code> por SMB/CIFS a máxima velocidad.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="glass-panel p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">INTERFAZ OVERLAY WAN</span>
                  <Globe size={16} className="text-emerald-400" />
                </div>
                <div className="text-lg font-bold font-mono text-white">tailscale0</div>
                <div className="text-sm font-mono text-emerald-400 mb-2">100.64.x.x</div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Túnel virtual cifrado WireGuard punto a punto en rango CGNAT (<code className="text-zinc-200">100.64.0.0/10</code>) para clientes 4G/5G.
                </p>
              </motion.div>
            </div>

            {/* Real CasaOS Screenshot + Hardware Gauges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="glass-panel p-3.5 rounded-2xl border border-white/10"
            >
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-2.5">
                  <Cpu size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <div className="text-sm font-bold font-mono text-white">17%</div>
                    <div className="text-[10px] text-zinc-400 font-mono">CPU (0.5W)</div>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-2.5">
                  <MemoryStick size={18} className="text-blue-400 shrink-0" />
                  <div>
                    <div className="text-sm font-bold font-mono text-white">45%</div>
                    <div className="text-[10px] text-zinc-400 font-mono">3.21 GB RAM</div>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-2.5">
                  <Thermometer size={18} className="text-amber-400 shrink-0" />
                  <div>
                    <div className="text-sm font-bold font-mono text-white">42 °C</div>
                    <div className="text-[10px] text-zinc-400 font-mono">Térmica Host</div>
                  </div>
                </div>
              </div>
              <img
                src="/images/pantalla_inicio.png"
                alt="CasaOS Dashboard Telemetría Real"
                className="w-full h-44 object-cover object-top rounded-xl border border-white/10"
              />
            </motion.div>
          </div>

          {/* Right Column (7 cols): Verified Technical Specs Table */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-7 glass-panel rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-emerald-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  Especificaciones Técnicas Verificadas del Nodo Servidor (Host NAS)
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                Estado: Saludable
              </span>
            </div>

            <div className="divide-y divide-white/5">
              {specs.map((s, i) => (
                <div key={i} className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 hover:bg-white/[0.02] transition-colors">
                  <span className="text-xs font-medium text-zinc-300 sm:w-5/12">{s.param}</span>
                  <span className="text-xs font-mono text-emerald-300 sm:w-7/12 sm:text-right">{s.val}</span>
                </div>
              ))}
            </div>

            <div className="px-5 py-3 bg-emerald-500/5 border-t border-emerald-500/20 flex items-center gap-3 text-xs text-zinc-300">
              <Shield size={16} className="text-emerald-400 shrink-0" />
              <span>
                <strong className="text-white">Enrutamiento Interno Dual:</strong> Los microservicios escuchan selectivamente en ambas interfaces, atendiendo clientes nativos en la LAN y nodos remotos encapsulados en WireGuard.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

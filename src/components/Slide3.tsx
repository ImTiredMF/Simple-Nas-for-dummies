import { motion } from 'motion/react';
import { Wifi, GlobeLock, ShieldCheck, Layers, Smartphone, ArrowRight } from 'lucide-react';

export default function Slide3() {
  const flowSteps = [
    { step: "1. TERMINALES", sub: "Clientes Fijos y Móviles", items: ["Wi-Fi Local (LAN)", "Celular 4G / 5G", "MagicDNS Forzado"], color: "border-zinc-500/40 text-zinc-200" },
    { step: "2. TRANSPORTE", sub: "Dual-Homing Lógico", items: ["wlan0: 192.168.x.x", "tailscale0: 100.64.x.x", "WireGuard UDP Mesh"], color: "border-purple-500/40 text-purple-300" },
    { step: "3. NODO CENTRAL", sub: "Host & Orquestación", items: ["Ubuntu 26.04.1 LTS", "Kernel Linux 7.0.0-31", "Docker + CasaOS (:80)"], color: "border-blue-500/40 text-blue-300" },
    { step: "4. CONTROL DNS", sub: "Pi-hole v6 FTL (CAC)", items: ["Señalización 53 UDP/TCP", "Web/API PAT 8080:80", "Sinkhole 0.0.0.0 (<2ms)"], color: "border-rose-500/40 text-rose-300" },
    { step: "5. PLANO EDGE", sub: "Servicios Telemáticos", items: ["SMB DATA (959.2 GB)", "Immich Edge AI (CLIP)", "Syncthing P2P & Web"], color: "border-emerald-500/40 text-emerald-300" }
  ];

  const planes = [
    {
      num: "PLANO 01",
      title: "Acceso Físico y Enlace Local (WLAN)",
      osi: "Capas OSI 1–3 · IEEE 802.11 + IPv4 RFC 1918",
      impl: "Interfaz inalámbrica wlan0 con IP fija 192.168.x.x/24",
      desc: "Provee conectividad directa de baja latencia y alto caudal para clientes dentro del dominio de difusión local.",
      icon: Wifi,
      accent: "text-blue-400 border-blue-500/30 bg-blue-500/10"
    },
    {
      num: "PLANO 02",
      title: "Transporte Superpuesto SDN (WAN Overlay)",
      osi: "Capa 3 Virtual / L4 · CGNAT RFC 6598 sobre UDP WireGuard",
      impl: "Interfaz virtual tailscale0 con IP Mesh 100.64.x.x/10",
      desc: "Atraviesa firewalls y NAT (NAT Traversal) para extender la red a clientes móviles 4G/5G con 0 puertos abiertos en el CPE.",
      icon: GlobeLock,
      accent: "text-purple-400 border-purple-500/30 bg-purple-500/10"
    },
    {
      num: "PLANO 03",
      title: "Control y Señalización de Nombres (DNS)",
      osi: "Capa 7 / Transporte 53 UDP y 53 TCP (RFC 1035)",
      impl: "Motor Pi-hole v6 FTL + gravity.db (~194.7 MB SQLite WAL)",
      desc: "Actúa como sumidero DNS (Sinkhole 0.0.0.0) y caché recursiva (< 2 ms) tanto para la LAN como para el túnel VPN.",
      icon: ShieldCheck,
      accent: "text-rose-400 border-rose-500/30 bg-rose-500/10"
    },
    {
      num: "PLANO 04",
      title: "Servicios Telemáticos y Edge Computing",
      osi: "Protocolos SMB/CIFS (445), HTTP/REST (80, 8080), BEP P2P, SQL",
      impl: "Volumen DATA (~959.2 GB) + CasaOS + Immich + Syncthing",
      desc: "Almacenamiento distribuido e inferencia de IA local (Reconocimiento Facial, OCR y CLIP) sin fuga biométrica a nubes externas.",
      icon: Layers,
      accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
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
          className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400 block mb-1">
              SECCIÓN 03 · ARQUITECTURA EN CAPAS DEL SISTEMA DE TELECOMUNICACIONES
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Modelo Estratificado en <span className="text-emerald-400">4 Planos Cooperativos</span> (OSI / TCP-IP)
            </h2>
          </div>
          <div className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
            Principio: <strong className="text-emerald-400">Control en origen + Transporte cifrado E2E</strong>
          </div>
        </motion.div>

        {/* Top End-to-End Signaling Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass-panel p-4 rounded-2xl border border-white/10 mb-5"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Smartphone size={14} className="text-emerald-400" />
              Flujo Extremo a Extremo de Señalización y Datos (LAN + WAN Overlay)
            </span>
            <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline">
              Desacoplamiento funcional: una falla WAN no afecta el almacenamiento LAN
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            {flowSteps.map((f, i) => (
              <div key={i} className="relative flex items-center">
                <div className={`w-full p-3 rounded-xl bg-black/40 border ${f.color} flex flex-col justify-between h-full`}>
                  <div>
                    <div className="text-[10px] font-mono font-bold tracking-wider uppercase">{f.step}</div>
                    <div className="text-xs font-semibold text-white mb-2">{f.sub}</div>
                  </div>
                  <ul className="space-y-1 text-[11px] text-zinc-400 font-mono">
                    {f.items.map((it, j) => (
                      <li key={j} className="truncate">• {it}</li>
                    ))}
                  </ul>
                </div>
                {i < flowSteps.length - 1 && (
                  <ArrowRight size={14} className="hidden sm:block text-zinc-600 -mr-2 ml-1 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom 4 Cooperative Planes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {planes.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
              className="glass-panel p-4 md:p-5 rounded-2xl border border-white/10 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">{p.num}</span>
                  <div className={`p-2 rounded-lg border ${p.accent}`}>
                    <p.icon size={18} />
                  </div>
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">{p.title}</h3>
                <div className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-1.5 mb-2">
                  {p.osi}
                </div>
                <div className="text-xs font-mono text-zinc-200 mb-2">
                  <strong className="text-zinc-400">Nodo:</strong> {p.impl}
                </div>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed pt-2 border-t border-white/5">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

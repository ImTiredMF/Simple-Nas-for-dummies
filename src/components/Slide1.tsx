import { motion } from 'motion/react';
import { Network, Shield, Cpu, HardDrive, Activity, Sparkles } from 'lucide-react';

export default function Slide1() {
  const kpis = [
    { icon: Activity, label: "Latencia DNS FTL", value: "< 2 ms", sub: "Caché Local / Sinkhole 0.0.0.0", color: "text-emerald-400" },
    { icon: Shield, label: "Dominios Filtrados", value: "633,100", sub: "8 Adlists en gravity.db (~194.7 MB)", color: "text-blue-400" },
    { icon: Network, label: "Exposición Perimetral", value: "0 Puertos", sub: "Mesh WireGuard (NAT Traversal)", color: "text-purple-400" },
    { icon: HardDrive, label: "Volumen DATA + Edge AI", value: "959.2 GB", sub: "SMB/CIFS + Immich CLIP/OCR/Facial", color: "text-emerald-400" }
  ];

  return (
    <div className="w-full h-full flex flex-col lg:flex-row items-center justify-start lg:justify-center px-6 md:px-14 lg:px-20 pt-20 pb-14 gap-8 lg:gap-12 overflow-y-auto lg:overflow-hidden">
      {/* Left Hero Column */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 max-w-2xl z-10 flex flex-col items-start text-left"
      >
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono uppercase tracking-widest mb-5">
          <Sparkles size={14} className="text-emerald-400" />
          <span>PROYECTO DE I+D · SISTEMAS Y SERVICIOS DE TELECOMUNICACIONES</span>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 leading-[1.12]">
          Centro Inteligente de Servicios de Red basado en{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-emerald-400 to-teal-300 glow-text">
            NAS, Nube Privada, Pi-hole v6 y VPN SDN
          </span>
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-zinc-300 leading-relaxed font-light mb-6">
          Del dominio de Red Local (<strong className="text-white">LAN IEEE 802.11</strong>) a un{' '}
          <strong className="text-emerald-400 font-medium">Micro-POP Convergente</strong> con continuidad en movilidad{' '}
          <strong className="text-blue-300">4G/5G</strong>, optimización de caudal eficaz (<em className="text-white">Goodput</em>),
          control de admisión DNS (<code className="text-emerald-300 font-mono">0.0.0.0</code>) y computación de IA en el borde.
        </p>

        {/* Metadata Card */}
        <div className="w-full glass-panel rounded-2xl p-4 md:p-5 border border-white/10 mb-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-zinc-500 font-mono uppercase block text-[10px]">Integrantes del Equipo</span>
            <span className="text-white font-semibold text-sm">Project Team</span>
          </div>
          <div>
            <span className="text-zinc-500 font-mono uppercase block text-[10px]">Profesor Guía & Institución</span>
            <span className="text-emerald-300 font-semibold text-sm">Network Services R&D Lab</span>
          </div>
          <div className="sm:col-span-2 pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-zinc-400 font-mono text-[11px]">
              <Cpu size={13} className="inline mr-1.5 text-blue-400" />
              Host: <strong className="text-white">Ubuntu 26.04.1 LTS (Kernel 7.0.0-31)</strong> + Docker + CasaOS
            </span>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              Noviembre 2026
            </span>
          </div>
        </div>

        {/* 4 Mini KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
          {kpis.map((k, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 transition-all"
            >
              <k.icon size={16} className={`${k.color} mb-1.5`} />
              <div className="text-base md:text-lg font-bold text-white font-mono">{k.value}</div>
              <div className="text-[11px] font-medium text-zinc-300">{k.label}</div>
              <div className="text-[9px] text-zinc-500 leading-tight mt-0.5">{k.sub}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right Column: Live Evidence Stack */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="flex-1 max-w-xl w-full flex flex-col gap-4 z-10"
      >
        <div className="glass-panel p-3.5 rounded-2xl border border-white/15 shadow-[0_0_40px_rgba(16,185,129,0.12)]">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[11px] font-mono text-blue-300 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Plano de Orquestación en Vivo — CasaOS Gateway (192.168.x.x:80)
            </span>
            <span className="text-[10px] font-mono text-zinc-400">CPU 17% · 42°C · RAM 3.21 GB</span>
          </div>
          <img
            src="/images/pantalla_inicio.png"
            alt="Dashboard Operativo CasaOS"
            className="w-full h-40 sm:h-48 object-cover object-top rounded-xl border border-white/10"
          />
        </div>

        <div className="glass-panel p-3.5 rounded-2xl border border-white/15 shadow-[0_0_40px_rgba(59,130,246,0.12)]">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[11px] font-mono text-emerald-300 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              Plano de Control DNS — Pi-hole v6 FTL (:8080 · 633,100 dominios)
            </span>
            <span className="text-[10px] font-mono text-zinc-400">4,376 Queries · 5.1% Bloqueado</span>
          </div>
          <img
            src="/images/graficas.png"
            alt="Dashboard Pi-hole v6 en Vivo"
            className="w-full h-40 sm:h-48 object-cover object-top rounded-xl border border-white/10"
          />
        </div>
      </motion.div>
    </div>
  );
}

import { motion } from 'motion/react';
import { WifiOff, ShieldAlert, Activity, Server, ShieldCheck, Network, ArrowRight } from 'lucide-react';

export default function Slide2() {
  const problems = [
    {
      icon: Activity,
      badge: "PROBLEMA 01 · CAPA DE APLICACIÓN & ESPECTRO",
      title: "Degradación del Goodput por Telemetría Parasitaria",
      desc: "Windows, Android, iOS y Smart TVs disparan miles de consultas DNS y sesiones TCP/UDP continuas hacia servidores de publicidad, ACR y rastreo, saturando el espectro Wi-Fi/4G/5G y aumentando la latencia de cola.",
      color: "text-amber-400",
      border: "border-amber-500/30 bg-amber-500/5"
    },
    {
      icon: WifiOff,
      badge: "PROBLEMA 02 · MOVILIDAD (HANDOVER LAN → WAN)",
      title: "Pérdida de Servicios Fuera de la Cobertura WLAN",
      desc: "Al abandonar el dominio de difusión IEEE 802.11 local y conmutar a una red celular 4G/5G o Wi-Fi pública hostil, los terminales pierden automáticamente el DNS filtrado de confianza y el acceso al volumen SMB DATA.",
      color: "text-blue-400",
      border: "border-blue-500/30 bg-blue-500/5"
    },
    {
      icon: ShieldAlert,
      badge: "PROBLEMA 03 · VULNERABILIDAD PERIMETRAL CPE",
      title: "Riesgo Severo por Port Forwarding (Open DNS Resolver)",
      desc: "Publicar directamente los puertos DNS (53/UDP) o SMB (445/TCP) mediante NAT en el router doméstico expone el nodo a escaneos masivos, ataques DDoS de amplificación DNS y explotación remota.",
      color: "text-rose-400",
      border: "border-rose-500/30 bg-rose-500/5"
    }
  ];

  return (
    <div className="w-full h-full flex flex-col lg:flex-row items-center justify-start lg:justify-center px-6 md:px-14 lg:px-20 pt-20 pb-14 gap-8 lg:gap-14 overflow-y-auto lg:overflow-hidden">
      {/* Left Column: 3 Telecom Problems */}
      <div className="flex-1 max-w-2xl z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-2">
            SECCIÓN 01 · DIAGNÓSTICO INICIAL Y OBJETIVO DE ARQUITECTURA
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 text-white leading-tight">
            De una <span className="text-blue-400 border-b-2 border-blue-500/30">LAN Aislada</span> a un{' '}
            <span className="text-emerald-400 border-b-2 border-emerald-500/30">Micro-POP Ubicuo</span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm md:text-base leading-relaxed font-light mb-5">
            El proyecto busca mantener el <strong className="text-white">filtrado DNS preventivo</strong> y el{' '}
            <strong className="text-white">acceso unificado a datos e IA</strong> al conmutar desde la Wi-Fi local hacia redes móviles 4G/5G sin abrir puertos en el router de borde.
          </p>
        </motion.div>

        <div className="space-y-3">
          {problems.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.12 }}
              className="p-3.5 md:p-4 rounded-2xl glass-panel border border-white/10 hover:border-white/25 transition-all flex items-start gap-3.5"
            >
              <div className={`p-2.5 rounded-xl border ${p.border} ${p.color} shrink-0 mt-0.5`}>
                <p.icon size={20} />
              </div>
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider ${p.color} block mb-0.5`}>
                  {p.badge}
                </span>
                <h3 className="text-sm md:text-base font-semibold text-white mb-1">{p.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Column: Interactive Convergence Diagram (Micro-POP) */}
      <div className="flex-1 max-w-xl w-full flex flex-col items-center justify-center gap-5">
        <div className="relative h-[320px] sm:h-[360px] w-full max-w-[420px] flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 350">
            <motion.path
              d="M200,175 L100,85 M200,175 L300,85 M200,175 L200,285"
              stroke="rgba(16, 185, 129, 0.35)"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 0.5 }}
            />
          </svg>

          <NodeCircle
            icon={Server}
            color="blue"
            title="Núcleo Local"
            subtitle="NAS + CasaOS"
            detail="SMB ~959.2 GB · Docker"
            delay={0.3}
            pos="-translate-y-24 -translate-x-24 sm:-translate-y-28 sm:-translate-x-28"
          />
          <NodeCircle
            icon={Network}
            color="purple"
            title="Transporte SDN"
            subtitle="Tailscale Mesh"
            detail="WireGuard UDP · CGNAT"
            delay={0.5}
            pos="-translate-y-24 translate-x-24 sm:-translate-y-28 sm:translate-x-28"
          />
          <NodeCircle
            icon={ShieldCheck}
            color="emerald"
            title="Control CAC DNS"
            subtitle="Pi-hole v6 FTL"
            detail="Sinkhole 0.0.0.0 (<2ms)"
            delay={0.7}
            pos="translate-y-24 sm:translate-y-28"
          />

          {/* Central Core Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.9, type: 'spring' }}
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-emerald-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-emerald-400/40 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.25)] z-20 text-center p-2"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">NODO I+D</span>
            <span className="font-bold text-white text-xs sm:text-sm tracking-wide mt-0.5">MICRO-POP</span>
            <div className="w-8 h-0.5 bg-emerald-400 my-1 rounded-full" />
            <span className="text-[9px] font-mono text-zinc-300">LAN + WAN 4G/5G</span>
          </motion.div>
        </div>

        {/* Comparison Pill Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="w-full glass-panel p-4 rounded-2xl border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
        >
          <div className="flex items-center gap-2 text-zinc-300">
            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px]">LAN Tradicional</span>
            <ArrowRight size={14} className="text-emerald-400" />
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">Arquitectura Convergente</span>
          </div>
          <span className="font-mono text-[11px] text-emerald-400 font-semibold">
            Enfoque: 0 puertos abiertos hacia Internet pública
          </span>
        </motion.div>
      </div>
    </div>
  );
}

function NodeCircle({ icon: Icon, color, title, subtitle, detail, delay, pos }: any) {
  const colorMap: Record<string, string> = {
    blue: 'border-blue-500/40 bg-blue-950/50 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.15)]',
    purple: 'border-purple-500/40 bg-purple-950/50 text-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.15)]',
    emerald: 'border-emerald-500/40 bg-emerald-950/50 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.15)]'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay, type: 'spring' }}
      className={`absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border flex flex-col items-center justify-center p-2 text-center backdrop-blur-md transition-transform duration-300 hover:scale-105 ${colorMap[color]} ${pos} z-10`}
    >
      <Icon size={22} className="mb-1" strokeWidth={1.6} />
      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">{title}</span>
      <span className="text-xs font-bold text-white leading-tight">{subtitle}</span>
      <span className="text-[9px] font-mono text-zinc-300 mt-0.5">{detail}</span>
    </motion.div>
  );
}

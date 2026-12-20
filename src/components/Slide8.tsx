import { motion } from 'motion/react';
import { Terminal, Zap, ShieldAlert } from 'lucide-react';

export default function Slide8() {
  const blockedDomains = [
    { domain: "googleads.g.doubleclick.net", hits: 100, type: "Publicidad & Rastreo Google" },
    { domain: "app-measurement.com", hits: 31, type: "Telemetría SDK Móvil" },
    { domain: "trk.pinterest.com", hits: 22, type: "Tracker Analítico" },
    { domain: "firebaselogging.googleapis.com", hits: 21, type: "Logs Silenciosos Backend" },
    { domain: "tracking.intl.miui.com", hits: 10, type: "Telemetría Nativa SO Xiaomi" }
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
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-1">
            SECCIÓN 06.1 · PRUEBAS DE VALIDACIÓN EXPERIMENTAL, LATENCIA RTT Y TRÁFICO
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Diagnóstico QoS DNS (<span className="text-emerald-400">&lt; 2 ms</span>) y Telemetría Neutralizada en Vivo
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (6 cols): Latency Benchmark + dig Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6 flex flex-col gap-4"
          >
            {/* Latency Benchmark Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                  <Zap size={15} className="text-emerald-400" />
                  Comparativa Experimental de Latencia de Señalización (RTT)
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Menor es mejor</span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-emerald-300">Pi-hole v6 FTL (Caché Local / Sinkhole 0.0.0.0)</span>
                    <span className="font-mono font-bold text-emerald-400">&lt; 2 ms (NOERROR)</span>
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '4%' }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-emerald-400 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.9)]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-amber-300">DNS Público WAN (ISP / Google dns.google#53)</span>
                    <span className="font-mono font-bold text-amber-400">20 – 60 ms</span>
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '42%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-amber-400 rounded-full"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-rose-300">Flujo sin Filtrado CAC (DNS + TCP + TLS + Payload)</span>
                    <span className="font-mono font-bold text-rose-400">&gt; 110 ms + Tráfico Parasitario</span>
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                      transition={{ duration: 1, delay: 0.7 }}
                      className="h-full bg-rose-500 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated dig Terminal */}
            <div className="glass-panel p-4 rounded-2xl border border-blue-500/30 bg-[#050b1a] font-mono text-xs">
              <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-white/10 text-[11px] text-zinc-400">
                <span className="flex items-center gap-2 text-blue-300">
                  <Terminal size={14} />
                  Diagnóstico Capa 7 (dig en LAN wlan0 y VPN tailscale0)
                </span>
                <span>RFC 1035</span>
              </div>
              <div className="space-y-1 text-[11px] leading-relaxed">
                <p className="text-zinc-300">
                  <span className="text-emerald-400">$</span> dig doubleclick.net <span className="text-blue-400">@192.168.x.x</span>{' '}
                  <span className="text-zinc-500"># y @100.64.x.x (Tailscale)</span>
                </p>
                <p className="text-zinc-400">;; -&gt;&gt;HEADER&lt;&lt;- opcode: QUERY, status: <span className="text-emerald-300">NOERROR</span></p>
                <p className="text-white font-semibold">
                  doubleclick.net. &nbsp;&nbsp; 2 &nbsp; IN &nbsp; A &nbsp; <span className="text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded">0.0.0.0</span>
                </p>
                <p className="text-emerald-400">;; Query time: 1 msec &nbsp;|&nbsp; SERVER: 100.64.x.x#53</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column (6 cols): Real Pi-hole Analytics Screenshot + Top Blocked Table */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-6 flex flex-col gap-4"
          >
            <div className="glass-panel p-4 rounded-2xl border border-white/15">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-blue-300 uppercase tracking-wider">
                  Evidencia Experimental: Caché FTL vs Upstream & Top Dominios
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Predominio de Caché Local</span>
              </div>
              <img
                src="/images/idk.png"
                alt="Distribución de Consultas y Dominios Bloqueados en Pi-hole v6"
                className="w-full h-48 sm:h-52 object-cover object-top rounded-xl border border-white/10 mb-3"
              />

              {/* Top Blocked Domains Mini Table */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-rose-300 flex items-center gap-1.5 mb-1">
                  <ShieldAlert size={13} />
                  <span>Telemetría Real Neutralizada en el Laboratorio</span>
                </div>
                {blockedDomains.map((d, i) => (
                  <div key={i} className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-xs">
                    <span className="font-mono text-zinc-200 truncate">{d.domain}</span>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[10px] text-zinc-400 hidden sm:inline">{d.type}</span>
                      <span className="font-mono font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">
                        {d.hits} hits
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

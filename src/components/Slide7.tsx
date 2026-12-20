import { motion } from 'motion/react';
import { Shield, Database, Ban, CheckCircle } from 'lucide-react';

export default function Slide7() {
  const lists = [
    {
      source: "StevenBlack / Hosts",
      category: "Publicidad general y adware",
      benefit: "Ahorro de ancho de banda y reducción de sesiones concurrentes TCP/QUIC por página web."
    },
    {
      source: "HaGeZi Multi PRO & TIF",
      category: "Telemetría de SO, malware, phishing y C2",
      benefit: "Seguridad proactiva en señalización DNS; impide resolver dominios de Comando y Control."
    },
    {
      source: "OISD Big Blocklist",
      category: "Rastreadores y telemetría móvil",
      benefit: "Tasa de bloqueo balanceada que minimiza falsos positivos en servicios cotidianos y bancarios."
    },
    {
      source: "Firebog EasyPrivacy",
      category: "Balizas ACR en Smart TVs y SDKs analíticos",
      benefit: "Eliminación de tráfico de fondo continuo en enlaces Wi-Fi y ahorro de cuota de datos 4G/5G."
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
          <span className="text-xs font-mono uppercase tracking-widest text-rose-400 block mb-1">
            SECCIÓN 05 · CONTROL DE ADMISIÓN DNS (CAC), POLÍTICAS ADLISTS Y QOS
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Mecanismo DNS Sinkhole (<code className="text-emerald-400 font-mono">0.0.0.0</code>) y Estrategia de{' '}
            <span className="text-blue-400">8 Listas en gravity.db</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (7 cols): CAC Mechanism + Intelligence Feeds Table */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            {/* CAC Explanation Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase mb-1.5">
                  <Ban size={15} />
                  <span>Respuesta del Filtro: 0.0.0.0</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  <strong className="text-white">Control de Admisión de Conexiones (CAC) en Capa 7:</strong> Corta la petición antes de iniciar el <em>Three-Way Handshake TCP</em>, la negociación TLS y la descarga HTTP.
                </p>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-blue-500/30 bg-blue-500/5">
                <div className="flex items-center gap-2 text-blue-400 font-mono text-xs uppercase mb-1.5">
                  <Database size={15} />
                  <span>gravity.db (~194.7 MB · SQLite WAL)</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Compila <strong className="text-white">633,100 dominios</strong> únicos y registra métricas en <code className="text-blue-300">pihole-FTL.db</code> usando modo <em>Write-Ahead Logging</em> sin bloqueo de E/S.
                </p>
              </div>
            </div>

            {/* Adlists Strategy Table */}
            <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden">
              <div className="px-5 py-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                  <Shield size={15} className="text-emerald-400" />
                  Estrategia de Listas de Inteligencia (8 Adlists Compiladas)
                </span>
                <span className="text-[10px] font-mono text-zinc-400">Respaldos en gravity_backups/</span>
              </div>
              <div className="divide-y divide-white/5">
                {lists.map((l, idx) => (
                  <div key={idx} className="p-3.5 px-5 hover:bg-white/[0.02] transition-colors grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <div className="sm:col-span-4">
                      <div className="text-xs font-bold text-emerald-300 font-mono">{l.source}</div>
                      <div className="text-[11px] text-zinc-400">{l.category}</div>
                    </div>
                    <div className="sm:col-span-8 text-xs text-zinc-300 leading-relaxed flex items-start gap-2">
                      <CheckCircle size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{l.benefit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column (5 cols): Live Pi-hole v6 Dashboard & KPIs */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="glass-panel p-4 rounded-2xl border border-white/15">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-mono text-emerald-300 uppercase tracking-wider">
                  Monitoreo en Tiempo Real: Panel Pi-hole v6 (:8080)
                </span>
                <span className="text-[10px] font-mono text-zinc-400">hostname: nas</span>
              </div>
              <img
                src="/images/graficas.png"
                alt="Panel Pi-hole v6 en Vivo"
                className="w-full h-56 object-cover object-top rounded-xl border border-white/10 mb-3"
              />

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30">
                  <div className="text-lg font-bold font-mono text-blue-300">4,376</div>
                  <div className="text-[10px] font-mono text-zinc-300 uppercase">Consultas Totales</div>
                  <div className="text-[9px] text-zinc-400">5 Clientes Activos</div>
                </div>
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30">
                  <div className="text-lg font-bold font-mono text-rose-300">221 (5.1%)</div>
                  <div className="text-[10px] font-mono text-zinc-300 uppercase">Bloqueadas CAC</div>
                  <div className="text-[9px] text-zinc-400">Sin Handshake TCP</div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                  <div className="text-lg font-bold font-mono text-emerald-300">633,100</div>
                  <div className="text-[10px] font-mono text-zinc-300 uppercase">Dominios Activos</div>
                  <div className="text-[9px] text-zinc-400">8 Listas en gravity.db</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

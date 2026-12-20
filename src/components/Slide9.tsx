import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, AlertTriangle, CheckCircle2, LineChart, Send, HardDrive, HelpCircle } from 'lucide-react';

export default function Slide9() {
  const [activeFaq, setActiveFaq] = useState(0);

  const faqs = [
    {
      q: "¿Por qué UFW está desactivado en Ubuntu?",
      a: "En el perímetro WAN hay 0 puertos abiertos en el router CPE. En el host, Docker y Tailscale manipulan dinámicamente iptables/nftables; activar UFW genera colisiones de filtrado entre el bridge de contenedores y tailscale0. El control se delega a las claves y ACLs de WireGuard."
    },
    {
      q: "¿Por qué habilitar 'Permit All Origins' en Pi-hole?",
      a: "Por defecto Pi-hole solo responde a su subred física (192.168.x.0/24). Cuando un móvil 4G entra por Tailscale, arriba desde la subred CGNAT (100.64.0.0/10). 'Permit All Origins' habilita ambas interfaces sin peligro porque el puerto 53 jamás se expone a Internet."
    },
    {
      q: "¿Diferencia frente a un AdBlock de navegador?",
      a: "Una extensión solo filtra dentro del navegador web. Nuestro nodo opera en Capa de Red y Señalización DNS para todo el SO (Windows, Android, Smart TVs y apps cerradas), cortando con 0.0.0.0 antes del saludo TCP/TLS tanto en Wi-Fi como en 4G/5G."
    }
  ];

  const roadmap = [
    {
      icon: LineChart,
      title: "1. Observabilidad TMN",
      desc: "Despliegue de Prometheus + Grafana para monitorear caudal en wlan0 y tailscale0, QPS DNS, latencia RTT y disco.",
      color: "text-blue-400 border-blue-500/30"
    },
    {
      icon: Send,
      title: "2. Alertas en Telegram",
      desc: "Integración de un Bot automatizado para reportar diariamente estadísticas de bloqueo DNS, estado VPN y salud térmica del NAS.",
      color: "text-purple-400 border-purple-500/30"
    },
    {
      icon: HardDrive,
      title: "3. Hardening SMB & Backup 3-2-1",
      desc: "Cierre definitivo del acceso Guest en Samba mediante ACLs por usuario y respaldo 3-2-1 automatizado hacia un nodo remoto sobre Tailscale.",
      color: "text-emerald-400 border-emerald-500/30"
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
          className="mb-4"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-1">
            SECCIÓN 06.2 & 07 · AUDITORÍA DE SEGURIDAD, CONCLUSIONES Y HOJA DE RUTA I+D
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Hardening Perimetral, <span className="text-amber-400">Hallazgos de Auditoría</span> y Evolución TMN
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-4">
          {/* Left Column (6 cols): Security Audit + Conclusions */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6 glass-panel p-4 md:p-5 rounded-2xl border border-white/10 space-y-3"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400" />
                Auditoría de Seguridad LAN / WAN y Ciclo de Vida
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                Pi-hole Core v6.5 · FTL v6.8
              </span>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2.5 text-xs">
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Perímetro WAN Hermético (0 Puertos Abiertos):</strong>{' '}
                <span className="text-zinc-300">
                  Sin reglas Port Forwarding ni UPnP en el router CPE. Erradica al 100% el riesgo de abuso como <em>Open DNS Resolver</em> en ataques DDoS de amplificación.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs">
              <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300">Hallazgo Crítico de Auditoría Interna (SMB Guest en LAN):</strong>{' '}
                <span className="text-zinc-300">
                  Se detectó que <code className="text-white">//192.168.x.x/DATA</code> permite lectura anónima (<em>Guest</em>) dentro de la WLAN local, exponiendo <code className="text-white">AppData/</code>. Mitigación: exigir ACLs por usuario SMB o segregar <code className="text-white">AppData/</code>.
                </span>
              </div>
            </div>

            <div className="pt-1 text-xs text-zinc-300 space-y-1">
              <div className="font-mono text-[11px] text-blue-300 uppercase">Síntesis de Conclusiones I+D:</div>
              <p className="text-zinc-400 leading-relaxed">
                Se demostró experimentalmente la conversión de una LAN en un <strong className="text-white">Micro-POP ubicuo</strong> con continuidad en 4G/5G, reducción de latencia DNS a <strong className="text-emerald-400">&lt; 2 ms</strong>, incremento de <em>Goodput</em> y soberanía total de datos con <strong className="text-blue-300">Immich Edge AI</strong> sobre ~959.2 GB.
              </p>
            </div>
          </motion.div>

          {/* Right Column (6 cols): Interactive Defense FAQ Cards */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-6 glass-panel p-4 md:p-5 rounded-2xl border border-white/10"
          >
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-purple-300 font-semibold flex items-center gap-2">
                <HelpCircle size={16} className="text-purple-400" />
                Defensa Técnica Interactiva (Preguntas Clave de Comisión)
              </span>
              <span className="text-[10px] font-mono text-zinc-400">Haz clic en cada pregunta</span>
            </div>

            <div className="space-y-2.5">
              {faqs.map((f, i) => (
                <div
                  key={i}
                  onClick={() => setActiveFaq(i)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    activeFaq === i
                      ? 'bg-purple-500/15 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.15)]'
                      : 'bg-black/40 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span>{f.q}</span>
                    <span className="text-[10px] font-mono text-purple-300">{activeFaq === i ? 'ACTIVA' : 'VER'}</span>
                  </div>
                  {activeFaq === i && (
                    <p className="text-xs text-zinc-300 leading-relaxed mt-2 pt-2 border-t border-white/10">
                      {f.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom 3 Future Roadmap Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {roadmap.map((r, idx) => (
            <div key={idx} className={`glass-panel p-4 rounded-2xl border ${r.color} flex items-start gap-3.5`}>
              <div className="p-2.5 rounded-xl bg-white/5 shrink-0">
                <r.icon size={20} className={r.color.split(' ')[0]} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white mb-1">{r.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

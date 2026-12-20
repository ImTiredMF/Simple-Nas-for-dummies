import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, MessageSquareText, X, Radio, ShieldCheck, Cpu } from 'lucide-react';
import Slide1 from './components/Slide1';
import Slide2 from './components/Slide2';
import Slide3 from './components/Slide3';
import Slide4 from './components/Slide4';
import Slide5 from './components/Slide5';
import Slide6 from './components/Slide6';
import Slide7 from './components/Slide7';
import Slide8 from './components/Slide8';
import Slide9 from './components/Slide9';

const slides = [
  {
    id: 1,
    tag: "01 · PORTADA I+D",
    title: "Centro Inteligente de Servicios de Red",
    presenter: "Project Team",
    Component: Slide1,
    script: "Buenos días a todos. Presentamos nuestro proyecto de I+D para Sistemas y Servicios de Telecomunicaciones: el diseño e implementación de un Centro Inteligente de Servicios de Red. La pregunta central de nuestro proyecto es: ¿cómo transformamos un servidor físico que vive encerrado dentro de una red local (LAN) en una plataforma de telecomunicaciones ubicua, que proteja nuestro tráfico, filtre telemetría y nos entregue nube privada e inteligencia artificial tanto en el Wi-Fi local como cuando salimos a la calle conectados a redes móviles 4G o 5G?"
  },
  {
    id: 2,
    tag: "02 · DIAGNÓSTICO & OBJETIVO",
    title: "Problemática del Tráfico vs. Micro-POP Convergente",
    presenter: "Presenter A",
    Component: Slide2,
    script: "¿Por qué abordamos esto desde la ingeniería de telecomunicaciones? Porque hoy existen tres problemas críticos en el tráfico de red: 1) La pérdida de Goodput (caudal eficaz) por telemetría: Windows, Android, iOS y las Smart TVs disparan miles de consultas DNS por hora hacia servidores de publicidad y rastreo. 2) La pérdida de continuidad en movilidad (Handover LAN a WAN): apenas salimos a la calle y el celular pasa a 4G o 5G, perdemos el filtro DNS y el acceso a nuestros archivos SMB. 3) El riesgo perimetral: abrir el puerto 53 en el router mediante Port Forwarding convertiría el servidor en un Open DNS Resolver vulnerable a ataques DDoS de amplificación. Nuestra solución convierte la LAN en un Micro-POP privado con filtrado DNS en menos de 2 ms, transporte cifrado WireGuard y cero puertos expuestos."
  },
  {
    id: 3,
    tag: "03 · ARQUITECTURA OSI",
    title: "Modelo Estratificado en 4 Planos Cooperativos",
    presenter: "Presenter A",
    Component: Slide3,
    script: "Para estructurar el sistema bajo estándares de telecomunicaciones, desacoplamos la arquitectura en cuatro planos cooperativos: 1) Plano de Acceso Físico (Capas 1 a 3): nuestra red WLAN IEEE 802.11 en el segmento 192.168.x.0/24. 2) Plano de Transporte Superpuesto (WAN Overlay): una malla SDN basada en Tailscale y el protocolo WireGuard sobre UDP, que realiza perforación de NAT (NAT Traversal) para conectar clientes 4G/5G sin abrir puertos en el router. 3) Plano de Control y Señalización de Nombres (Capa 7): el motor Pi-hole v6 FTL escuchando en el puerto 53 UDP y TCP. 4) Plano de Servicios Telemáticos y Edge Computing: que entrega casi 1 Terabyte en protocolo SMB, sincronización P2P e inteligencia artificial local."
  },
  {
    id: 4,
    tag: "04 · TOPOLOGÍA & STACK",
    title: "Dual-Homing Lógico y Plataforma Base Ubuntu 26.04.1",
    presenter: "Presenter A",
    Component: Slide4,
    script: "Nuestro nodo central opera en vivo sobre Ubuntu 26.04.1 LTS con Kernel Linux 7.0. En vez de máquinas virtuales pesadas, usamos virtualización ligera por contenedores Docker orquestados con CasaOS, logrando un consumo mínimo: apenas 17% de CPU (0.5W), 42 grados de temperatura y 3.21 GB de RAM (45%). El concepto clave aquí es el Dual-Homing Lógico: el servidor tiene dos interfaces activas simultáneamente: la interfaz física Wi-Fi wlan0 (192.168.x.x) para la LAN local y la interfaz virtual SDN tailscale0 (100.64.x.x) en el rango CGNAT RFC 6598 para clientes remotos. Además, aplicamos hardening apuntando /etc/resolv.conf a 127.0.0.1 y purgando los demonios de telemetría de Canonical (popularity-contest, ubuntu-report, whoopsie y apport)."
  },
  {
    id: 5,
    tag: "05 · INGENIERÍA CAPA 4 & MALLA",
    title: "Multiplexación de Sockets (PAT) y Movilidad MagicDNS",
    presenter: "Presenter A",
    Component: Slide5,
    script: "En el despliegue resolvimos dos desafíos de ingeniería de tráfico. El primero fue una colisión de sockets en Capa 4 (puerto TCP 80): tanto el Gateway de CasaOS como el servidor web embebido de Pi-hole v6 intentaban usar el puerto 80 sobre la misma IP. Lo resolvimos aplicando traducción PAT/DNAT en Docker: preservamos TCP 80 para CasaOS, mapeamos Pi-hole a 8080:80 sincronizando credenciales de API en pihole.toml, y expusimos 53:53 directo en UDP y TCP. El segundo desafío fue el acoplamiento LAN-a-WAN: en Tailscale declaramos la IP virtual del NAS (100.64.x.x) como Global Nameserver con MagicDNS y activamos Override Local DNS, forzando a celulares en 4G/5G a usar el túnel WireGuard. Finalmente, habilitamos Permit All Origins en Pi-hole para atender tanto wlan0 como tailscale0 sin abrir puertos WAN."
  },
  {
    id: 6,
    tag: "06 · EDGE AI & VOLUMEN DATA",
    title: "Almacenamiento Convergente (~959.2 GB) e IA en el Borde",
    presenter: "Presenter B",
    Component: Slide6,
    script: "Pasando al plano de servicios y computación en el borde, configuramos el volumen compartido DATA vía protocolo SMB/CIFS. Este volumen aloja la persistencia de contenedores en AppData/, documentos y proyectos en Documents/, multimedia en Media/ y Gallery/, respaldos y biblioteca técnica. Además desplegamos Immich (v3.0.1 sin contenedor ML para cuidar la RAM en hardware modesto) respaldado por PostgreSQL y Redis, para mantener soberanía total de fotos y videos sin depender de nubes comerciales externas."
  },
  {
    id: 7,
    tag: "07 · CONTROL CAC DNS",
    title: "Mecanismo DNS Sinkhole (gravity.db) y Estrategia de Adlists",
    presenter: "Presenter B",
    Component: Slide7,
    script: "¿Por qué el filtrado DNS mejora la Calidad de Servicio (QoS)? Porque funciona como un Control de Admisión de Conexiones (CAC) en Capa 7. Cuando una aplicación intenta conectar con un servidor de telemetría o publicidad, Pi-hole consulta su base gravity.db —que compila 633,100 dominios de 8 listas como StevenBlack, HaGeZi Multi PRO, OISD y Firebog EasyPrivacy— y responde inmediatamente con 0.0.0.0. Al cortar en la señalización DNS, el dispositivo nunca inicia el Three-Way Handshake TCP, ni la negociación TLS, ni descarga payloads. En la captura en vivo vemos 4,376 consultas totales, 221 bloqueadas (5.1%) y 5 clientes activos operando sobre SQLite en modo WAL (Write-Ahead Logging)."
  },
  {
    id: 8,
    tag: "08 · VALIDACIÓN EXPERIMENTAL",
    title: "Diagnóstico de Latencia QoS (< 2 ms) y Tráfico Interceptado",
    presenter: "Presenter B",
    Component: Slide8,
    script: "Validamos experimentalmente el servicio con dig y nslookup tanto por la IP local (192.168.x.x) como por el túnel VPN (100.64.x.x). Las consultas interceptadas o alojadas en la caché local de pihole-FTL se resuelven en menos de 2 milisegundos con código NOERROR -> 0.0.0.0, superando por más de 10 veces los 20 a 60 ms de un DNS público WAN. En la captura real de analítica vemos dos pruebas contundentes: en Upstream Servers la gran mayoría de las consultas se responden desde la caché local sin salir al ISP; y en Top Blocked Domains vemos la telemetría real neutralizada en el laboratorio: googleads.g.doubleclick.net (100 impactos), app-measurement.com (31), trk.pinterest.com (22), firebaselogging (21) y tracking.intl.miui.com (10)."
  },
  {
    id: 9,
    tag: "09 · AUDITORÍA & HOJA DE RUTA",
    title: "Hardening Perimetral, Defensa Técnica y Futuro I+D",
    presenter: "Project Team",
    Component: Slide9,
    script: "Para cerrar, realizamos una auditoría de seguridad sobre nuestra infraestructura. Hacia la WAN el sistema es hermético: cero puertos abiertos en el router CPE y control criptográfico en WireGuard, manteniendo UFW desactivado en el host para evitar conflictos de tablas iptables/nftables entre Docker y tailscale0. Como hallazgo real de auditoría en la LAN, detectamos que el recurso SMB //192.168.x.x/DATA permite acceso Guest de lectura, exponiendo AppData/ dentro del Wi-Fi local. En conclusión, transformamos una LAN aislada en un Micro-POP convergente con latencia bajo 2 ms e IA en el borde. Como hoja de ruta de I+D futuro proyectamos: 1) Observabilidad TMN con Prometheus y Grafana; 2) Un Bot de Telegram para reportes diarios automatizados; y 3) Hardening SMB con ACLs autenticadas y respaldo 3-2-1 remoto sobre Tailscale. Muchas gracias."
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showNotes, setShowNotes] = useState(false);

  const nextSlide = () => {
    if (showNotes) setShowNotes(false);
    setTimeout(() => {
      setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
    }, showNotes ? 250 : 0);
  };

  const prevSlide = () => {
    if (showNotes) setShowNotes(false);
    setTimeout(() => {
      setCurrentSlide((prev) => Math.max(prev - 1, 0));
    }, showNotes ? 250 : 0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
      if (e.key === 'Escape') setShowNotes(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showNotes]);

  const CurrentSlideComponent = slides[currentSlide].Component;

  return (
    <div className="h-[100dvh] w-screen bg-[#020617] text-white overflow-hidden relative font-sans selection:bg-emerald-500/30 selection:text-emerald-200 tech-grid-bg">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />

      {/* Top Institutional Telemetry Bar */}
      <header className="absolute top-0 left-0 right-0 z-40 px-4 md:px-10 py-3 flex items-center justify-between border-b border-white/10 bg-[#020617]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono uppercase tracking-wider">
            <Radio size={13} className="animate-pulse" />
            <span>SIMPLE NAS · TELECOMUNICACIONES I+D</span>
          </div>
          <span className="hidden lg:inline-block text-xs font-mono text-zinc-400">
            {slides[currentSlide].tag} — <strong className="text-zinc-200 font-medium">{slides[currentSlide].title}</strong>
          </span>
        </div>

        <div className="flex items-center gap-3 md:gap-5 pr-12 md:pr-14">
          <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-zinc-400">
            <Cpu size={13} className="text-blue-400" />
            <span>wlan0: <span className="text-blue-300">192.168.x.x</span></span>
            <span className="text-zinc-600">|</span>
            <ShieldCheck size={13} className="text-emerald-400" />
            <span>tailscale0: <span className="text-emerald-300">100.64.x.x</span></span>
          </div>
          <div className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
            <span className="text-emerald-400 font-bold">{String(currentSlide + 1).padStart(2, '0')}</span>
            <span className="text-zinc-500"> / {String(slides.length).padStart(2, '0')}</span>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <motion.div
        className="w-full h-full flex items-center justify-center relative z-10"
        animate={{
          y: showNotes ? '-22%' : '0%',
          scale: showNotes ? 0.91 : 1,
          opacity: showNotes ? 0.65 : 1
        }}
        transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
        onClick={() => showNotes && setShowNotes(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="w-full h-full"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Navigation Controls (Left Rail) */}
      <div className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-50">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          title="Diapositiva anterior (←)"
          className="p-2.5 md:p-3.5 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-25 transition-all cursor-pointer border border-white/10 hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] group"
        >
          <ChevronLeft size={20} className="text-zinc-400 group-hover:text-white" />
        </button>

        <div className="hidden md:flex flex-col gap-2.5 px-2.5 py-4 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              title={`${s.tag}: ${s.title}`}
              className={`w-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide
                  ? 'bg-emerald-500 h-7 shadow-[0_0_10px_rgba(16,185,129,0.9)]'
                  : 'bg-zinc-700 hover:bg-zinc-500 h-2'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          title="Siguiente diapositiva (→ / Espacio)"
          className="p-2.5 md:p-3.5 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-25 transition-all cursor-pointer border border-white/10 hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] group"
        >
          <ChevronRight size={20} className="text-zinc-400 group-hover:text-white" />
        </button>
      </div>

      {/* Speaker Notes Toggle */}
      <motion.button
        onClick={() => setShowNotes(!showNotes)}
        className={`absolute top-2.5 right-3 md:right-6 p-2.5 rounded-full transition-all z-50 cursor-pointer border ${
          showNotes
            ? 'bg-emerald-500 text-black border-emerald-500'
            : 'bg-white/5 border-white/10 hover:bg-white/10 text-zinc-300 hover:text-white'
        }`}
        title="Mostrar / Ocultar Guion del Orador"
        animate={
          !showNotes
            ? {
                scale: [1, 1.08, 1],
                boxShadow: [
                  '0 0 0px rgba(16,185,129,0)',
                  '0 0 15px rgba(16,185,129,0.45)',
                  '0 0 0px rgba(16,185,129,0)'
                ]
              }
            : {}
        }
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        {showNotes ? <X size={18} /> : <MessageSquareText size={18} />}
      </motion.button>

      {/* Speaker Notes Panel (Slide Up) */}
      <AnimatePresence>
        {showNotes && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="absolute bottom-0 left-0 w-full h-[38vh] bg-[#0f172a]/95 backdrop-blur-xl border-t border-emerald-500/40 z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.6)] flex flex-col items-center justify-start p-6 pl-16 md:p-10 md:pl-24 overflow-y-auto"
          >
            <div className="max-w-6xl w-full">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3 sticky top-0 bg-[#0f172a]/95 py-1.5 z-10 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-5 bg-emerald-500 rounded-full" />
                  <h3 className="text-emerald-400 text-xs md:text-sm uppercase tracking-[0.2em] font-bold">
                    Guion de Exposición I+D — {slides[currentSlide].tag}
                  </h3>
                </div>
                <span className="text-xs font-mono text-blue-300 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                  Orador sugerido: {slides[currentSlide].presenter}
                </span>
              </div>
              <p className="text-sm md:text-lg leading-relaxed text-zinc-200 font-light">
                "{slides[currentSlide].script}"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

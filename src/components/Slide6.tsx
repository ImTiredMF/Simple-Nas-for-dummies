import { useState } from 'react';
import { motion } from 'motion/react';
import { Database, FolderCode, Film, ShieldCheck, BookOpen, Download, Brain, RotateCw, RefreshCw, Globe } from 'lucide-react';

const directories = [
  {
    icon: Database,
    name: "AppData/",
    role: "Persistencia Microservicios",
    desc: "Bases SQLite/PostgreSQL y configuraciones de Pi-hole v6, Tailscale, Immich, Syncthing y FileBrowser."
  },
  {
    icon: FolderCode,
    name: "Documents/",
    role: "Proyectos & Documentación",
    desc: "Repositorios de código, apuntes, proyectos personales y documentación técnica organizada."
  },
  {
    icon: Film,
    name: "Media/ & Gallery/",
    role: "Distribución Multimedia",
    desc: "Catálogo estructurado para streaming local y remoto sobre Tailscale en Movies/, Music/, TV Shows/ e imágenes."
  },
  {
    icon: ShieldCheck,
    name: "Backups/",
    role: "Backup Centralizado",
    desc: "Resguardo consolidado de datos críticos de los usuarios a través de la red LAN y VPN."
  },
  {
    icon: BookOpen,
    name: "Books/",
    role: "Biblioteca Técnica",
    desc: "Documentación técnica y manuales compartidos mediante protocolos SMB/CIFS (445/TCP) y HTTP."
  },
  {
    icon: Download,
    name: "Downloads/",
    role: "Buffer de Recepción",
    desc: "Directorio de tránsito para transferencia de paquetes, ISOs y archivos en red."
  }
];

function DirFlipCard({ dir, isFlipped, onClick }: { key?: number | string; dir: typeof directories[0]; isFlipped: boolean; onClick: () => void }) {
  return (
    <div className="relative h-28 sm:h-32 w-full group/card perspective-1000" onClick={onClick}>
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 210, damping: 24 }}
        className="w-full h-full relative cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-black/45 p-3 rounded-xl border border-white/10 flex flex-col items-center justify-center gap-1.5 hover:bg-white/5 hover:border-emerald-500/40 transition-all text-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <dir.icon size={24} className="text-emerald-400 group-hover/card:scale-110 transition-transform" />
          <span className="text-xs font-mono text-white font-bold tracking-wide">{dir.name}</span>
          <span className="text-[10px] text-zinc-400">{dir.role}</span>
          <div className="absolute top-2 right-2 opacity-60">
            <RotateCw size={12} className="text-emerald-400" />
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-emerald-950/90 backdrop-blur-md p-3 rounded-xl border border-emerald-500/50 flex items-center justify-center text-center shadow-[0_0_20px_rgba(16,185,129,0.25)]"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <p className="text-[11px] font-medium text-zinc-100 leading-snug">{dir.desc}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Slide6() {
  const [flippedIndices, setFlippedIndices] = useState<number[]>([0]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.includes(index)) {
      setFlippedIndices(flippedIndices.filter((i) => i !== index));
    } else {
      const next = [...flippedIndices, index];
      if (next.length > 2) next.shift();
      setFlippedIndices(next);
    }
  };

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
            SECCIÓN 03.3 & 04.5 · ALMACENAMIENTO CONVERGENTE Y EDGE COMPUTING
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Volumen <code className="text-emerald-400 font-mono">//192.168.x.x/DATA</code> (~959.2 GB) e{' '}
            <span className="text-blue-400">IA en el Borde (Immich)</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (5 cols): Storage Donut + Edge AI Pipelines */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Donut Chart Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 flex items-center gap-5">
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray="251.2"
                    initial={{ strokeDashoffset: 251.2 }}
                    animate={{ strokeDashoffset: 251.2 * (1 - 0.249) }}
                    transition={{ duration: 1.4, delay: 0.3, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-sm font-bold font-mono text-white">959.2 GB</span>
                  <span className="text-[9px] font-mono text-emerald-400">914.8 GiB</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="text-sm font-bold text-white">Capacidad Verificada SMB/CIFS</div>
                <div className="flex items-center gap-2 font-mono text-zinc-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span>En Uso: <strong>238.5 GB (24.9%)</strong></span>
                </div>
                <div className="flex items-center gap-2 font-mono text-zinc-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span>Libre: <strong>720.7 GB (75.1%)</strong></span>
                </div>
                <p className="text-[11px] text-zinc-400 pt-1">
                  Soporta persistencia de contenedores y nube privada multiusuario.
                </p>
              </div>
            </div>

            {/* Immich Edge AI Card */}
            <div className="glass-panel p-5 rounded-2xl border border-blue-500/30 bg-blue-500/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain size={18} className="text-blue-400" />
                  <h3 className="text-sm font-bold text-white">Pipelines de Edge AI — Immich + PostgreSQL Vectorial</h3>
                </div>
                <span className="text-[10px] font-mono text-blue-300 bg-blue-500/20 px-2 py-0.5 rounded">0 Telemetría Cloud</span>
              </div>
              <div className="grid grid-cols-1 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <strong className="text-emerald-400 font-mono">1. Reconocimiento Facial:</strong>{' '}
                  <span className="text-zinc-300">Clustering biométrico local sin enviar rostros a Google Photos o iCloud.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <strong className="text-blue-400 font-mono">2. Reconocimiento Óptico (OCR):</strong>{' '}
                  <span className="text-zinc-300">Extracción e indexación de texto en documentos e imágenes locales.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <strong className="text-purple-400 font-mono">3. Búsqueda Semántica Visual (CLIP):</strong>{' '}
                  <span className="text-zinc-300">Consultas en lenguaje natural mediante embeddings vectoriales.</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (7 cols): Interactive 3D Flip Grid of DATA Directories */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            <div className="glass-panel p-5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
                  Estructura del Repositorio Telemático <code className="text-emerald-400">//192.168.x.x/DATA</code> (Haz clic para girar)
                </span>
                <span className="text-[10px] font-mono text-emerald-400 animate-pulse">Tarjetas 3D Interactivas</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {directories.map((dir, i) => (
                  <DirFlipCard
                    key={i}
                    dir={dir}
                    isFlipped={flippedIndices.includes(i)}
                    onClick={() => handleCardClick(i)}
                  />
                ))}
              </div>
            </div>

            {/* Complementary Telematic Services */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-start gap-3">
                <RefreshCw size={20} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white mb-1">Syncthing (Sincronización P2P)</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Intercambio de bloques punto a punto (<code className="text-zinc-200">big-bear-syncthing</code>) entre nodos autorizados sin servidores intermediarios.
                  </p>
                </div>
              </div>
              <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-start gap-3">
                <Globe size={20} className="text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white mb-1">FileBrowser Quantum (Acceso Web)</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Interfaz HTTP ligera para consumir y administrar archivos del volumen DATA sobre Tailscale sin requerir montaje SMB.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

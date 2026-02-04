// components/ProjectsList.tsx
export default function ProjectsList({ className }: { className?: string }) {
  return (
    <div className={`glass-panel overflow-hidden ${className}`}>
      <div className="p-5 border-b border-white/5">
        <h3 className="text-sm font-bold uppercase tracking-tighter text-slate-300">Proyectos Recientes</h3>
      </div>
      <div className="divide-y divide-white/5 overflow-y-auto max-h-[400px] scrollbar-hide">
        {/* Ejemplo de Item de lista */}
        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="p-4 hover:bg-white/5 transition-colors flex items-center gap-4 cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-white font-bold">
              N{item}
            </div>
            <div>
              <p className="text-sm font-medium text-white">Nova App v.2.{item}</p>
              <p className="text-xs text-slate-500">Estado: En desarrollo</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
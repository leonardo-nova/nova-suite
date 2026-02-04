// components/ReminderCard.tsx
import { Bell } from 'lucide-react';

export default function ReminderCard() {
  return (
    <div className="glass-panel p-6 h-full hover:border-purple-500/30 transition-all duration-500 group">
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:scale-110 transition-transform">
            <Bell size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Recordatorios</h3>
            <p className="text-slate-400 text-sm">Tienes 3 tareas prioritarias para hoy.</p>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {/* Ejemplo de item de recordatorio */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
          <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
          <p className="text-sm text-slate-300 font-medium">Reunión de equipo - 14:00 PM</p>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
          <p className="text-sm text-slate-300 font-medium">Revisión de diseño NovaApp</p>
        </div>
      </div>
    </div>
  );
}
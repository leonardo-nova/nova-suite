// components/StatsCards.tsx
import { FiActivity, FiCheckCircle, FiLayers, FiClock } from 'react-icons/fi'; // O tus iconos preferidos

export default function StatsCards({ projects, tasks }: any) {
  const stats = [
    { label: 'Proyectos', value: projects?.length || 0, icon: <FiLayers />, color: 'text-cyan-400' },
    { label: 'Tareas', value: tasks?.length || 0, icon: <FiCheckCircle />, color: 'text-purple-400' },
    // Añade más según necesites
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className="glass-panel glow-border p-5 flex items-center justify-between group transition-all duration-300"
        >
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">{stat.label}</p>
            <h3 className="text-3xl font-black text-white mt-1 group-hover:scale-110 transition-transform origin-left">
              {stat.value}
            </h3>
          </div>
          <div className={`text-2xl p-3 rounded-xl bg-slate-800/50 ${stat.color} border border-white/5`}>
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
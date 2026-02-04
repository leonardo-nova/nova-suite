'use client'

import { Home, ListTodo, CalendarDays, Settings, HelpCircle, LogOut, Download, Plus } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import ModalPanel from './ModalPanel';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const [showNewTask, setShowNewTask] = useState(false);
  const pathname = usePathname();

  return (
   <>
     <aside className="bg-slate-900/40 backdrop-blur-xl border-r border-white/10 p-6 w-64 flex flex-col justify-between h-screen sticky top-0">
      <div>
        {/* Logo con Resalte */}
        <div className="flex items-center space-x-3 mb-10 px-2">
            <Image src={'/images/nova_logo.png'} alt="Nova Suite" width={32} height={32} className="brightness-125" />
            <span className="text-2xl font-black tracking-tighter text-white">
                Nova<span className="text-cyan-500">.</span>
            </span>
        </div>

        <nav className="space-y-2">
          <SidebarLink 
            icon={<Home size={20} />} 
            text="Dashboard" 
            href="/dashboard" 
            active={pathname === '/dashboard'}
          />
          <SidebarLink 
            icon={<ListTodo size={20} />} 
            text="Tasks" 
            href="/dashboard/tasks" 
            active={pathname === '/dashboard/tasks'}
            extra={
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    setShowNewTask(true);
                  }}
                  className="p-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 transition-colors border border-cyan-500/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
            }
          />
          <SidebarLink 
            icon={<CalendarDays size={20} />} 
            text="Calendar" 
            href="/dashboard/calendar" 
            active={pathname === '/dashboard/calendar'}
          />
        </nav>

        <div className="mt-10 pt-6 border-t border-white/5 space-y-2">
          <p className="px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-4">Configuración</p>
          <SidebarLink icon={<Settings size={18} />} text="Settings" href="/dashboard/settings" active={pathname === '/dashboard/settings'} />
          <SidebarLink icon={<HelpCircle size={18} />} text="Help" href="/dashboard/help" active={pathname === '/dashboard/help'} />
          <SidebarLink icon={<LogOut size={18} />} text="Logout" href="/logout" />
        </div>
      </div>

      {/* Sección Inferior / App Download */}
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-4 border border-white/5">
        <p className="text-xs font-medium text-slate-400 mb-3">Lleva Nova contigo</p>
        <button className="w-full bg-white text-slate-950 text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-cyan-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          <Download size={14} /> Descargar App
        </button>
      </div>
    </aside>

    {/* New Task Modal */}
    <ModalPanel isOpen={showNewTask} onClose={() => setShowNewTask(false)}>
        <div className="p-2">
            <h2 className="text-xl font-bold text-white mb-2">Crear Nueva Tarea</h2>
            <p className="text-slate-400 text-sm mb-6">Asigna detalles a tu próximo hito.</p>
            {/* Aquí iría tu formulario con los estilos de input que definimos en globals.css */}
        </div>
    </ModalPanel>
   </>
  )
}

function SidebarLink({
  icon,
  text,
  href,
  extra,
  active
}: {
  icon: React.ReactNode
  text: string
  href: string
  extra?: React.ReactNode
  active?: boolean
}) {
  return (
    <Link 
        href={href} 
        className={`flex items-center justify-between group px-4 py-3 rounded-xl transition-all duration-200 ${
            active 
            ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/10' 
            : 'text-slate-400 hover:text-white hover:bg-white/5'
        }`}
    >
      <div className="flex items-center gap-3">
        <span className={`${active ? 'text-cyan-400' : 'group-hover:text-white transition-colors'}`}>
            {icon}
        </span>
        <span className="text-sm font-semibold tracking-tight">{text}</span>
      </div>
      {extra && <div className="flex items-center">{extra}</div>}
    </Link>
  )
}
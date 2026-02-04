"use client";

import StatsCards from '../../components/StatsCards';
import ProductivityChart from '../../components/ProductivityChart';
import ProjectsList from '../../components/ProjectsList';
import ReminderCard from '../../components/ReminderCard';
import TimeTracker from '../../components/TimeTracker';

import { useCachedProjects } from '@/app/hooks/useCachedProjects';
import { useCachedAssigneees } from '@/app/hooks/useCachedAssignees';
import { useCachedTasks } from '@/app/hooks/useCachedTasks';

export default function DashboardPage() {
  const { projects: cacheProjects, isProjectLoading } = useCachedProjects();
  const { isAssigneeLoading } = useCachedAssigneees();
  const { tasks: cachedTasks, isLoading: isTasksLoading } = useCachedTasks();

  if (isProjectLoading || isAssigneeLoading || isTasksLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#030712]">
        <div className="animate-pulse text-cyan-500 font-mono">Cargando NovaDev...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 lg:p-10 space-y-8">
      {/* Encabezado con el nuevo estilo de fuente que resalta */}
      <header className="mb-10">
        <h1 className="text-4xl font-black text-white tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-500">
          Dashboard General
        </h1>
        <p className="text-slate-400 mt-2 font-medium">
          Bienvenido a NovaSuite. Revisa el estado de tus proyectos en tiempo real.
        </p>
      </header>

      {/* Grid Principal Estilo Bento */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* FILA 1: Estadísticas (Ancho completo) */}
        <div className="md:col-span-12">
          <StatsCards projects={cacheProjects} tasks={cachedTasks} />
        </div>

        {/* FILA 2: Gráfico de Productividad y Lista de Proyectos */}
        <div className="md:col-span-8">
            <ProductivityChart className="h-[400px] w-full" />
        </div>

        <div className="md:col-span-4">
            <ProjectsList className="h-[400px]" />
        </div>

        {/* FILA 3: LAS SECCIONES QUE FALTABAN (Recordatorios y Tracker) */}
        <div className="md:col-span-7">
          <div className="h-full">
            <ReminderCard />
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="h-full">
            <TimeTracker />
          </div>
        </div>

      </div>

      {/* Pie de página sutil opcional */}
      <footer className="pt-10 pb-4 text-center">
        <p className="text-slate-600 text-xs font-bold tracking-[0.3em] uppercase">
          Powered by NovaDev Solutions
        </p>
      </footer>
    </div>
  );
}
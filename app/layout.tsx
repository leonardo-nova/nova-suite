// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-[#030712] text-slate-200 antialiased selection:bg-cyan-500/30">
        {/* Capas de fondo decorativas */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          {/* Luces difusas */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px]" />
          {/* Patrón de puntos sutil */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        </div>
        
        {children}
      </body>
    </html>
  );
}
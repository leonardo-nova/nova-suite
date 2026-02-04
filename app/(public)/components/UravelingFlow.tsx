'use client';

import {motion} from 'motion/react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/public/css/UnravelingFlow.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function UnravelingFlow() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<HTMLDivElement[]>([]);
  const conclusionRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

        const mm = gsap.matchMedia();

        mm.add('(min-width: 1024px)', () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top center',
              end: 'bottom center',
              scrub: 1.5,
            },
          });

          nodesRef.current.forEach((node) => {
            if (node) {
              tl.fromTo(node, 
                { opacity: 0, y: 30, scale: 0.9 }, 
                { opacity: 1, y: 0, scale: 1, duration: 0.5 }, 
                '-=0.3'
              );
            }
          });
        });

        return () => mm.revert();

  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-screen py-24 px-6 overflow-hidden"
    >
      {/* Contenedor con el fondo tecnológico y efecto cristal */}
      <div className="max-w-7xl mx-auto glass-panel p-8 md:p-16 border border-white/10 relative z-10">

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl mb-8 max-w-5xl mx-auto leading-tight"
          >
            {['Most', 'Software', 'Adds', 'Complexity.', 'We', 'Remove', 'IT'].map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="inline-block mr-3 md:mr-4"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="text-xl md:text-2xl text-gray-700 mb-10 max-w-5xl mx-auto"
          >
            Inside growing organizations, work rarely breaks in obvious ways. It slows. It duplicates. It gets passed between people, tools, and spreadsheets — until no one has a clear picture anymore.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="text-lg italic md:text-xl text-gray-600 mb-12 max-w-5xl mx-auto"
          >
           <strong className='italic bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>WE STEP IN.</strong> Not to “add software,” but to redesign how information moves, decisions are made, and work actually gets done — then build systems that support that reality.

          </motion.p> 
        <div className={styles.flowContainer}>
         
          <div className={styles.nodesGrid}>
            {[
              { id: '01', title: 'IDENTIFYING THE KNOTS', desc: 'where processes get stuck.' },
              { id: '02', title: 'MAPPING THE UNTAPPED', desc: 'potential in your current stack.' },
              { id: '03', title: 'DECIDING WHAT NOT TO BUILD', desc: 'before complexity compounds.' },
              { id: '04', title: 'INTRODUCING AUTOMATION', desc: "where humans shouldn't do repetitive work." },
              { id: '05', title: 'CLEARER FRONT DOOR', desc: 'so work enters the business cleanly.' }
            ].map((node, index) => (
              <div
                key={node.id}
                ref={(el) => { if (el) nodesRef.current[index] = el; }}
                className={`${styles.node} ${index % 2 === 0 ? styles.left : styles.right} glass-panel border-white/5 p-6 hover:border-cyan-500/50 transition-all`}
              >
                <span className="text-cyan-500 font-mono font-bold text-xl">{node.id}</span>
                <h3 className="text-white font-bold mt-2 text-lg uppercase tracking-tight">{node.title}</h3>
                <p className="text-slate-400 text-sm">{node.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Conclusión con mejor contraste */}
        <div className="mt-20 text-center">
          <p ref={conclusionRef} className="text-2xl text-slate-200 font-medium mb-10 max-w-2xl mx-auto">
            Each solution looks different - because each operation is different.
          </p>
          <button
            ref={ctaRef}
            className="px-8 py-4 bg-white text-black font-black rounded-full hover:bg-cyan-400 hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] uppercase tracking-widest text-sm"
          >
            GET STARTED
          </button>
        </div>
      </div>

      {/* Decoración de fondo específica para esta sección */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 blur-[120px] pointer-events-none z-0" />
    </section>
  );
}
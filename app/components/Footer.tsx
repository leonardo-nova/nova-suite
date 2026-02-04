import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 pt-16 pb-8">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Columna 1: Brand & Bio */}
          <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3 group">
            <Image 
            src={'/images/nova_logo.png'} 
            alt="Nova ITSolution" width={34} height={34} />
            <span className="font-semibold text-white text-2xl">NovaITSolution</span>                  
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
            At Nova IT Solutions, we specialize in delivering cutting-edge software and IT services that drive business transformation. Our expert team is dedicated to crafting tailored solutions that meet your unique needs, ensuring efficiency, security, and growth in the digital age.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Columna 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-4">
              {["Software Development", "IT Consulting", "Cybersecurity", "Cloud Solutions", "Data Analytics"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 text-sm hover:text-blue-400 flex items-center gap-2 group transition-colors">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Support */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Support & Contac</h4>
            <ul className="space-y-4">
              {["Documentation", "FAQs", "User Guides", "Troubleshooting", "Community Forum"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Contact Info */}
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-white/5">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={18} className="text-blue-500 shrink-0" />
                <span>Charlotte, North Carolina<br />United States</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone size={18} className="text-blue-500 shrink-0" />
                <span>+1 (919) 555-0199</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <span>soport@novaitsolution.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        
        <div className="flex gap-6 items-center justify-center border-t border-white/5 pt-6">
            <p className="text-sm text-gray-500 mt-4 sm:mt-0">
                    &copy;{new Date().getFullYear()} <a href="https://www.novadev.solutions">Nova IT Solution.</a> All rights reserved.
                </p>
          </div>
        </div>
    
    </footer>
  );
}
        {/*<footer className="w-full py-6 px-4">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between">
                {/* Logo and Brand */}
                 {/*<div className="flex items-center space-x-2">
                    <Image src={'/images/nova_logo.png'} alt="Nova ITSolution" width={34} height={34} />
                    <span className="font-semibold text-white text-2xl">NovaITSolution</span>
                </div>

                {/* Copyright */}
                 {/*<p className="text-sm text-gray-500 mt-4 sm:mt-0">
                    &copy;{new Date().getFullYear()} <a href="https://www.novadev.solutions">Nova.</a> All rights reserved.
                </p>

            </div>
        </footer>*/}

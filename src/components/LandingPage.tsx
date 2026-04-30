import React from 'react';
import { motion } from 'motion/react';
import { Package, Bike, ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';
import { UserRole } from '../types';
import { cn } from '../lib/utils';

interface LandingPageProps {
  onLogin: (role: UserRole) => void;
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen font-sans overflow-hidden text-white relative">
      {/* Navbar */}
      <nav className="h-20 max-w-7xl mx-auto px-6 flex items-center justify-between border-b border-white/10 z-50 relative bg-black/20 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-[14px] flex items-center justify-center shadow-lg shadow-primary/20">
            <Package className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic italic italic italic">LOGI<span className="text-primary italic italic">LOCAL</span></span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[11px] font-black uppercase tracking-widest text-white/50">
          <a href="#" className="hover:text-primary transition-colors italic italic">Soluções</a>
          <a href="#" className="hover:text-primary transition-colors italic italic">Angola</a>
          <a href="#" className="hover:text-primary transition-colors italic italic">Suporte</a>
          <button className="bg-white text-black px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform shadow-2xl">
            Aceder ao Dashboard
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center z-10">
        <div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/5 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-primary mb-10 border border-white/10 shadow-xl"
          >
            <Zap size={16} className="text-primary animate-pulse" />
            INFRAESTRUTURA LOGÍSTICA DE PONTA
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl md:text-9xl font-black leading-[0.85] tracking-tighter text-white mb-10 italic italic italic italic italic italic italic italic italic italic italic"
          >
            LOGÍSTICA <br/>
            DE <span className="text-primary">ALTO</span> <br/>
            IMPACTO.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/40 font-bold max-w-md leading-relaxed mb-12 uppercase tracking-tighter"
          >
            A plataforma definitiva para vendedores e estafetas que operam no coração de Angola. Rapidez, confiança e tecnologia.
          </motion.p>
        </div>

        <div className="relative">
          {/* Animated Interface Preview Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20, delay: 0.4 }}
            className="backdrop-blur-2xl bg-black/40 p-10 rounded-[60px] shadow-[0_0_100px_rgba(242,125,38,0.15)] relative overflow-hidden border border-white/10"
          >
             <div className="flex items-center justify-between mb-10">
               <div className="flex gap-2.5">
                 <div className="w-3.5 h-3.5 rounded-full bg-red-500/80 shadow-lg shadow-red-500/20" />
                 <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 shadow-lg shadow-yellow-500/20" />
                 <div className="w-3.5 h-3.5 rounded-full bg-green-500/80 shadow-lg shadow-green-500/20" />
               </div>
               <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] italic italic">LOGILOCAL OS v1.2</div>
             </div>
             
             <div className="space-y-8">
                <div className="h-16 w-full bg-white/5 rounded-2xl flex items-center justify-between px-6 border border-white/5">
                  <div className="w-32 h-2.5 bg-white/10 rounded-full" />
                  <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center text-white font-black shadow-lg shadow-primary/20">L</div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="h-40 backdrop-blur-md bg-white/5 rounded-3xl p-6 flex flex-col justify-end border border-white/10 group hover:bg-white/10 transition-all">
                      <div className="w-14 h-2.5 bg-primary rounded-full mb-3 shadow-[0_0_15px_rgba(242,125,38,0.5)]" />
                      <div className="w-10 h-2 bg-white/10 rounded-full" />
                   </div>
                   <div className="h-40 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-end">
                      <div className="w-14 h-2.5 bg-white/20 rounded-full mb-3" />
                      <div className="w-10 h-2 bg-white/10 rounded-full" />
                   </div>
                </div>
                <div className="h-28 bg-primary rounded-3xl p-8 flex flex-col justify-between shadow-2xl shadow-primary/20 hover:scale-105 transition-transform cursor-pointer overflow-hidden relative">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-[50px] rounded-full -translate-y-1/2 translate-x-1/2" />
                   <div className="flex justify-between items-center text-white relative z-10">
                     <p className="text-[10px] font-black uppercase tracking-[0.2em] italic italic italic">Saldo Global</p>
                     <p className="text-3xl font-black italic italic">450.000<span className="text-sm font-normal ml-1">Kz</span></p>
                   </div>
                   <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden relative z-10">
                      <div className="w-3/4 h-full bg-white/40" />
                   </div>
                </div>
             </div>

             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute -bottom-10 -left-10 backdrop-blur-2xl bg-white/5 p-8 rounded-[32px] shadow-2xl border border-white/10 flex items-center gap-6 z-20 group hover:bg-white/10 transition-all cursor-pointer"
          >
             <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
                <Package size={28} strokeWidth={2.5} />
             </div>
             <div>
                <p className="text-xl font-black text-white leading-none italic italic">12.450</p>
                <p className="text-[10px] font-black text-white/30 uppercase mt-2 tracking-widest">Entregas Concluídas</p>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-20 italic italic italic">
            MODALIDADE DE <span className="text-primary italic italic">ACESSO</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <RoleCard 
              title="Vendedor"
              desc="Envie produtos, acompanhe entregas e receba pagamentos rápidos via Express."
              icon={<Package size={44} strokeWidth={2.5} />}
              onClick={() => onLogin('VENDEDOR')}
              buttonLabel="Entrar como Loja"
            />
            <RoleCard 
              title="Estafeta"
              desc="Ganhe dinheiro fazendo entregas em Luanda com total autonomia e bônus."
              icon={<Bike size={44} strokeWidth={2.5} />}
              onClick={() => onLogin('ESTAFETA')}
              buttonLabel="Cadastrar-se Agora"
              highlight
            />
             <RoleCard 
              title="Admin"
              desc="Controle total de fluxo, financeiro, auditoria e suporte prioritário."
              icon={<ShieldCheck size={44} strokeWidth={2.5} />}
              onClick={() => onLogin('ADMIN')}
              buttonLabel="Acesso Corporativo"
            />
          </div>
        </div>
      </section>

      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/20 blur-[180px] rounded-full opacity-30" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full opacity-20" />
      </div>

      <footer className="py-16 border-t border-white/5 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10 z-10 relative">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-white/30 italic italic">LogiLocal Luanda Service Center © 2024</span>
        </div>
        <div className="flex items-center gap-12 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
          <a href="#" className="hover:text-primary transition-colors">Angola</a>
          <a href="#" className="hover:text-primary transition-colors">Termos</a>
          <a href="#" className="hover:text-primary transition-colors">Suporte</a>
        </div>
      </footer>
    </div>
  );
}

function RoleCard({ title, desc, icon, onClick, buttonLabel, highlight = false }: any) {
  return (
    <motion.div 
      whileHover={{ y: -15, scale: 1.02 }}
      className={cn(
        "p-12 rounded-[50px] text-left flex flex-col justify-between h-full border backdrop-blur-xl transition-all duration-500 shadow-2xl relative overflow-hidden group",
        highlight 
          ? "bg-white text-black border-transparent" 
          : "bg-white/5 text-white border-white/10 hover:bg-white/10 hover:border-white/20"
      )}
    >
      <div className="space-y-8 relative z-10">
        <div className={cn(
          "w-20 h-20 rounded-3xl flex items-center justify-center transition-transform duration-500 group-hover:rotate-12",
          highlight ? "bg-black text-primary" : "bg-primary/20 text-primary border border-primary/20"
        )}>
          {icon}
        </div>
        <div>
          <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter italic italic italic italic">{title}</h3>
          <p className={cn(
            "text-sm font-bold leading-[1.6] uppercase tracking-tight",
            highlight ? "text-black/50" : "text-white/40"
          )}>{desc}</p>
        </div>
      </div>

      <button 
        onClick={onClick}
        className={cn(
          "mt-14 flex items-center justify-center gap-3 py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] transition-all relative z-10 italic italic",
          highlight ? "bg-black text-white hover:bg-black/90 shadow-xl" : "bg-white text-black hover:bg-primary hover:text-white"
        )}
      >
        {buttonLabel}
        <ArrowRight size={20} strokeWidth={3} />
      </button>

      {!highlight && <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 blur-3xl rounded-full group-hover:bg-primary/10 transition-all opacity-0 group-hover:opacity-100" />}
    </motion.div>
  );
}

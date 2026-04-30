import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  Bike, 
  CircleDot, 
  Navigation, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Clock,
  ArrowRight,
  TrendingUp,
  Power
} from 'lucide-react';
import { User, Order } from '../types';
import { formatCurrency, cn } from '../lib/utils';

export default function EstafetaDashboard({ user }: { user: User }) {
  const [isOnline, setIsOnline] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<'available' | 'active'>('available');

  const availableOrders: Order[] = [
    {
      id: 'ORD-003',
      cliente: 'Carlos Mendes',
      contato: '944000000',
      origem: 'Samba',
      destino: 'Ilha do Cabo',
      valor: 25000,
      taxaEntrega: 3500,
      status: 'PENDENTE',
      dataCriacao: new Date().toISOString(),
      vendedorId: 'v-1'
    },
    {
      id: 'ORD-004',
      cliente: 'Ana Paula',
      contato: '933000000',
      origem: 'Maianga',
      destino: 'Alvalade',
      valor: 12000,
      taxaEntrega: 2000,
      status: 'PENDENTE',
      dataCriacao: new Date().toISOString(),
      vendedorId: 'v-1'
    }
  ];

  const activeOrder: Order = {
    id: 'ORD-001',
    cliente: 'João Silva',
    contato: '923000000',
    origem: 'Mutamba',
    destino: 'Kilamba',
    valor: 15000,
    taxaEntrega: 2500,
    status: 'EM_ENTREGA',
    dataCriacao: new Date().toISOString(),
    vendedorId: 'v-1',
    referencia: 'Próximo ao Supermercado Kero'
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-white">
      {/* Header & Status Toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 backdrop-blur-md bg-white/5 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="flex items-center gap-6 relative z-10">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
              <Bike size={32} strokeWidth={2.5} />
            </div>
            <div className={cn(
              "absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-black",
              isOnline ? "bg-green-400" : "bg-red-500"
            )} />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">{user.name}</h1>
            <p className="text-[10px] font-black text-primary uppercase tracking-widest italic italic">Estafeta Homologado</p>
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <button 
            onClick={() => setIsOnline(!isOnline)}
            className={cn(
              "px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest transition-all",
              isOnline 
                ? "bg-green-500/20 text-green-400 border border-green-500/30" 
                : "bg-red-500/20 text-red-400 border border-red-500/30"
            )}
          >
            {isOnline ? 'Transmissão Online' : 'Ficar Online'}
          </button>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
      </div>

      {/* Daily Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {[
           { label: 'Ganhos Hoje', value: formatCurrency(12500), icon: TrendingUp },
           { label: 'Entregas', value: '8', icon: CheckCircle2 },
           { label: 'Classificação', value: '4.9', icon: CircleDot },
           { label: 'Sessão', value: '6h 20m', icon: Clock },
         ].map((stat, i) => (
           <div key={i} className="backdrop-blur-md bg-white/5 p-5 rounded-3xl border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-colors">
             <stat.icon size={18} className="text-white/20 mb-3 group-hover:text-primary transition-colors" />
             <p className="text-[9px] uppercase font-black text-white/40 tracking-widest">{stat.label}</p>
             <p className="text-lg font-black text-white mt-1 italic italic">{stat.value}</p>
           </div>
         ))}
      </div>

      {/* Tab Switcher */}
      <div className="flex p-1 bg-black/40 rounded-2xl border border-white/5">
        <button 
          onClick={() => setActiveTab('available')}
          className={cn(
            "flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
            activeTab === 'available' ? "bg-primary text-white shadow-lg" : "text-white/40 hover:text-white"
          )}
        >
          Disponíveis ({availableOrders.length})
        </button>
        <button 
          onClick={() => setActiveTab('active')}
          className={cn(
            "flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
            activeTab === 'active' ? "bg-primary text-white shadow-lg" : "text-white/40 hover:text-white"
          )}
        >
          Entrega Ativa
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'available' ? (
          <motion.div 
            key="available"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-4"
          >
            {availableOrders.map((order) => (
              <div key={order.id} className="backdrop-blur-md bg-white/5 p-6 rounded-[32px] border border-white/10 group flex flex-col sm:flex-row gap-6 items-center justify-between hover:bg-white/10 transition-colors">
                <div className="flex gap-6 flex-1">
                   <div className="p-4 bg-white/5 rounded-2xl h-fit border border-white/10">
                      <Navigation size={28} className="text-primary" />
                   </div>
                   <div className="space-y-4 flex-1">
                      <div>
                        <p className="text-xl font-black text-white tracking-tight italic italic">{order.origem} → {order.destino}</p>
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest mt-1">Expedido por: {order.vendedorId}</p>
                      </div>
                      <div className="flex gap-6 text-xs text-white/40 font-bold uppercase tracking-tighter">
                        <div className="flex items-center gap-1.5"><MapPin size={14} className="text-primary/60" /> 4.2 km</div>
                        <div className="flex items-center gap-1.5"><Clock size={14} className="text-primary/60" /> 15 min</div>
                      </div>
                   </div>
                </div>

                <div className="text-center sm:text-right w-full sm:w-auto border-t sm:border-t-0 sm:border-l pt-4 sm:pt-0 sm:pl-8 border-white/10">
                  <p className="text-3xl font-black text-white italic italic">{formatCurrency(order.taxaEntrega)}</p>
                  <p className="text-[10px] font-black text-white/40 mb-4 uppercase tracking-widest">Oferta da Entrega</p>
                  <button className="w-full sm:w-auto bg-white text-black font-black uppercase text-xs tracking-widest px-8 py-3.5 rounded-xl transition-all shadow-xl hover:scale-105 active:scale-95">
                    Aceitar
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="active"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="backdrop-blur-md bg-white/5 rounded-[40px] border border-white/10 overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="aspect-video bg-black/40 relative flex items-center justify-center">
              {/* Simulated Map */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px]" />
              <div className="z-10 flex flex-col items-center">
                 <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center animate-pulse shadow-2xl shadow-primary/50 relative">
                    <Bike size={32} className="text-white" strokeWidth={3} />
                    <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-20" />
                 </div>
                 <div className="mt-6 px-6 py-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl font-black text-[10px] uppercase tracking-widest text-primary">
                   Localização GPS Ativa
                 </div>
              </div>
            </div>

            <div className="p-10 space-y-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-3xl font-black text-white italic italic italic tracking-tight">{activeOrder.cliente}</h3>
                  <p className="text-[10px] font-black text-white/40 mt-2 uppercase tracking-widest">Pedido Registado #{activeOrder.id}</p>
                </div>
                <button className="p-5 bg-white text-black rounded-2xl hover:scale-110 active:scale-90 transition-transform shadow-xl">
                  <Phone size={24} strokeWidth={3} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                   <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <MapPin size={18} className="text-white/40" />
                      </div>
                      <div>
                        <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">Recolha na Origem</p>
                        <p className="text-base font-black text-white mt-1 italic italic">{activeOrder.origem}</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                        <MapPin size={18} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-[9px] font-black text-primary uppercase tracking-widest">Destino Final</p>
                        <p className="text-base font-black text-white mt-1 italic italic">{activeOrder.destino}</p>
                        <p className="text-[11px] text-white/40 font-bold mt-1 bg-white/5 px-2 py-1 rounded-md border border-white/5">Ref: {activeOrder.referencia}</p>
                      </div>
                   </div>
                </div>
                
                <div className="bg-black/40 p-8 rounded-[32px] border border-white/10 flex items-center justify-between group">
                   <div>
                      <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">A Liquidar na Entrega</p>
                      <p className="text-3xl font-black text-white mt-2 italic italic italic tracking-tighter">{formatCurrency(activeOrder.taxaEntrega)}</p>
                   </div>
                   <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                      <ArrowRight className="text-white" size={24} strokeWidth={3} />
                   </div>
                </div>
              </div>

              <div className="pt-6 flex gap-4">
                <button className="flex-1 py-5 rounded-2xl border border-white/10 text-white/40 text-xs font-black uppercase tracking-widest hover:bg-white/5 transition-all">
                  Comunicar Incidente
                </button>
                <button className="flex-1 py-5 rounded-2xl bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-orange-50 transition-all shadow-2xl hover:scale-[1.02] active:scale-[0.98]">
                  Finalizar Entrega
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

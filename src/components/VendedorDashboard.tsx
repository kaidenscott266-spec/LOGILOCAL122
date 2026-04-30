import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Plus, 
  Package, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Wallet 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Order, User } from '../types';
import { formatCurrency, formatDate, cn } from '../lib/utils';

const data = [
  { name: 'Seg', vendas: 45000 },
  { name: 'Ter', vendas: 52000 },
  { name: 'Qua', vendas: 38000 },
  { name: 'Qui', vendas: 65000 },
  { name: 'Sex', vendas: 48000 },
  { name: 'Sáb', vendas: 72000 },
  { name: 'Dom', vendas: 31000 },
];

export default function VendedorDashboard({ user }: { user: User }) {
  const [orders] = React.useState<Order[]>([
    {
      id: 'ORD-001',
      cliente: 'João Silva',
      contato: '923000000',
      origem: 'Mutamba',
      destino: 'Kilamba',
      valor: 15000,
      taxaEntrega: 2500,
      status: 'EM_ENTREGA',
      dataCriacao: new Date().toISOString(),
      vendedorId: user.id
    },
    {
      id: 'ORD-002',
      cliente: 'Maria Costa',
      contato: '912000000',
      origem: 'Talatona',
      destino: 'Viana',
      valor: 8500,
      taxaEntrega: 3000,
      status: 'PENDENTE',
      dataCriacao: new Date().toISOString(),
      vendedorId: user.id
    }
  ]);

  return (
    <div className="space-y-8 pb-10 text-white">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white">Dashboard Vendedor</h1>
          <p className="text-white/40 mt-1 font-medium italic italic italic">Bem-vindo(a) à LogiLocal. Gerencie seus envios com precisão.</p>
        </div>
        <button className="flex items-center justify-center gap-3 bg-primary text-white px-8 py-3 rounded-2xl font-black uppercase text-sm tracking-tighter hover:bg-orange-500 transition-all transform hover:scale-[1.02] active:scale-[0.98] border border-white/20 shadow-lg shadow-primary/20">
          <Plus size={20} className="stroke-[3]" />
          Criar Novo Pedido
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Saldo Disponível', value: formatCurrency(user.balance), icon: Wallet, color: 'primary' },
          { label: 'Vendas (Hoje)', value: formatCurrency(24500), icon: TrendingUp, color: 'primary' },
          { label: 'Pedidos Ativos', value: '12', icon: Package, color: 'primary' },
          { label: 'Entregues (Mês)', value: '148', icon: CheckCircle2, color: 'primary' },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="backdrop-blur-md bg-white/5 p-6 rounded-3xl border border-white/10 shadow-xl overflow-hidden relative group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-xl bg-white/10">
                <stat.icon size={20} className="text-primary" />
              </div>
              <span className="text-[10px] font-black text-green-400 bg-green-400/10 px-2 py-1 rounded-full uppercase tracking-tighter">+4.5%</span>
            </div>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-black text-white mt-1 tracking-tight">{stat.value}</h3>
            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 blur-2xl rounded-full" />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Column */}
        <div className="lg:col-span-2 backdrop-blur-md bg-white/5 p-8 rounded-3xl border border-white/10 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-xl text-white italic italic italic underline underline-offset-8 decoration-primary/30">Volume de Vendas</h3>
            <select className="bg-black/40 border border-white/10 rounded-xl text-xs font-bold text-white px-4 py-2 focus:ring-1 focus:ring-primary outline-none">
              <option>Últimos 7 dias</option>
              <option>Último mês</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F27D26" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F27D26" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}
                  tickFormatter={(val) => `${(val/1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                  itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                  labelStyle={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', fontWeight: 'black', textTransform: 'uppercase', marginBottom: '4px' }}
                  formatter={(value: number) => [formatCurrency(value), 'Vendas']}
                />
                <Area type="monotone" dataKey="vendas" stroke="#F27D26" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="backdrop-blur-md bg-white/5 p-8 rounded-3xl border border-white/10 shadow-xl flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-xl text-white">Pedidos Ativos</h3>
            <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline transition-all">Ver todos</button>
          </div>
          <div className="space-y-6 flex-1 overflow-auto">
            {orders.map((order, i) => (
              <div key={order.id} className="group cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-2xl flex items-center justify-center",
                      order.status === 'EM_ENTREGA' ? "bg-blue-500/20 text-blue-400" : "bg-primary/20 text-primary"
                    )}>
                      {order.status === 'EM_ENTREGA' ? <Clock size={18} /> : <Package size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-black text-white group-hover:text-primary transition-colors">#{order.id}</p>
                      <p className="text-[10px] text-white/40 font-bold uppercase tracking-tight">{order.cliente}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-white">{formatCurrency(order.valor)}</p>
                    <span className={cn(
                      "text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest",
                      order.status === 'EM_ENTREGA' ? 'bg-blue-500/20 text-blue-400' : 'bg-orange-500/20 text-orange-400'
                    )}>
                      {order.status === 'EM_ENTREGA' ? 'EM ROTA' : 'PENDENTE'}
                    </span>
                  </div>
                </div>
                {i < orders.length - 1 && <div className="h-px bg-white/5 mt-4"></div>}
              </div>
            ))}
          </div>
          <button className="mt-8 flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-white/90 transition-all shadow-lg">
            Extrair Relatórios
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Bike, 
  Wallet, 
  AlertTriangle,
  ArrowRight,
  MoreVertical,
  Activity,
  DollarSign
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { formatCurrency } from '../lib/utils';

const data = [
  { name: '10:00', users: 400 },
  { name: '12:00', users: 1200 },
  { name: '14:00', users: 800 },
  { name: '16:00', users: 1500 },
  { name: '18:00', users: 2400 },
  { name: '20:00', users: 2100 },
  { name: '22:00', users: 1200 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white italic italic">Centro de Operações</h1>
          <p className="text-white/40 font-bold uppercase text-[10px] tracking-widest mt-1">Status do sistema: <span className="text-green-400">Operacional</span></p>
        </div>
        <div className="flex gap-4">
           <div className="backdrop-blur-md bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/60">
             <Activity size={16} className="text-primary" />
             Live: 242 Entregas em Luanda
           </div>
        </div>
      </div>

      {/* Grid Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminStatCard label="Total Vol. Negócios" value={formatCurrency(4850000)} sub="Hoje" icon={DollarSign} color="primary" />
        <AdminStatCard label="Vendedores Ativos" value="1,240" sub="+12 novos" icon={Users} color="primary" />
        <AdminStatCard label="Estafetas Online" value="382" sub="85% ativos" icon={Bike} color="primary" />
        <AdminStatCard label="Questões Suporte" value="14" sub="3 Urgentes" icon={AlertTriangle} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* System Activity */}
        <div className="lg:col-span-2 backdrop-blur-md bg-white/5 p-8 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-10 relative z-10">
             <h3 className="text-xl font-black text-white italic italic underline underline-offset-8 decoration-primary/30">Atividade em Tempo Real</h3>
             <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full shadow-lg shadow-primary" />
                  <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Utilizadores</span>
                </div>
             </div>
          </div>
          <div className="h-[350px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke="#F27D26" 
                  strokeWidth={4} 
                  dot={{ r: 4, fill: '#000', strokeWidth: 2, stroke: '#F27D26' }} 
                  activeDot={{ r: 8, fill: '#F27D26' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl rounded-full" />
        </div>

        {/* Audit Log */}
        <div className="backdrop-blur-md bg-black/40 p-8 rounded-[40px] border border-white/10 shadow-2xl flex flex-col">
           <h3 className="text-xl font-black mb-8 italic italic">Log de Auditoria</h3>
           <div className="space-y-6 flex-1 overflow-auto">
              {[
                { type: 'FIN', msg: 'Saque aprovado: E-442', time: '2m atrás', color: 'bg-green-500' },
                { type: 'SEC', msg: 'Novo Login Admin: IP 92.x', time: '14m atrás', color: 'bg-primary' },
                { type: 'SYS', msg: 'Backup concluído', time: '1h atrás', color: 'bg-white/20' },
                { type: 'ERR', msg: 'Falha API Multicaixa', time: '2h atrás', color: 'bg-red-500' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4 group">
                   <div className={`w-1 h-10 ${log.color} rounded-full opacity-60`} />
                   <div className="flex-1">
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-black uppercase tracking-widest opacity-30">{log.type}</span>
                         <span className="text-[9px] text-white/30 font-bold">{log.time}</span>
                      </div>
                      <p className="text-sm font-bold text-white/80 mt-1">{log.msg}</p>
                   </div>
                </div>
              ))}
           </div>
           <button className="mt-12 w-full py-4 rounded-2xl bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-white/90 transition-all flex items-center justify-center gap-2 shadow-xl">
             Analisar Logs
             <ArrowRight size={18} />
           </button>
        </div>
      </div>

      {/* Tables Section */}
      <div className="backdrop-blur-md bg-white/5 rounded-[40px] border border-white/10 overflow-hidden shadow-2xl">
         <div className="p-8 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-xl font-black text-white italic italic">Validação de Parceiros</h3>
            <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline transition-all">Ver Lista Completa</button>
         </div>
         <div className="overflow-x-auto">
           <table className="w-full text-left">
              <thead>
                <tr className="bg-white/2 text-[10px] font-black uppercase tracking-widest text-white/30">
                   <th className="px-8 py-6">Parceiro / Entidade</th>
                   <th className="px-8 py-6">Setor</th>
                   <th className="px-8 py-6">Adesão</th>
                   <th className="px-8 py-6">Status</th>
                   <th className="px-8 py-6 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                 {[
                   { name: 'Socoloa Lda', cat: 'Alimentação', date: '30/04/2026', status: 'KYC Pendente' },
                   { name: 'Boutique Zinga', cat: 'Moda', date: '29/04/2026', status: 'Documentação' },
                   { name: 'TechStore Luanda', cat: 'Eletrónicos', date: '28/04/2026', status: 'KYC Pendente' },
                 ].map((v, i) => (
                   <tr key={i} className="hover:bg-white/5 transition-colors group">
                      <td className="px-8 py-6">
                         <p className="text-sm font-black text-white italic italic italic">{v.name}</p>
                         <p className="text-[10px] font-bold text-white/30 uppercase tracking-tighter">REF: v-pnd-{i}</p>
                      </td>
                      <td className="px-8 py-6 text-xs font-black text-white/60 uppercase">{v.cat}</td>
                      <td className="px-8 py-6 text-[11px] font-bold text-white/40">{v.date}</td>
                      <td className="px-8 py-6">
                         <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest ring-1 ring-primary/20">{v.status}</span>
                      </td>
                      <td className="px-8 py-6 text-right">
                         <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/5 text-white/60">
                            <MoreVertical size={18} />
                         </button>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
         </div>
      </div>
    </div>
  );
}

function AdminStatCard({ label, value, sub, icon: Icon, color }: any) {
  return (
    <div className="backdrop-blur-md bg-white/5 p-8 rounded-[40px] border border-white/10 shadow-xl relative overflow-hidden group hover:bg-white/10 transition-all">
      <div className="relative z-10 flex flex-col justify-between h-full">
         <div className="flex items-center justify-between mb-8">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
               <Icon size={28} className="text-white group-hover:text-black transition-colors" />
            </div>
            <span className="text-[9px] font-black uppercase text-white/30 bg-black/40 px-2 py-1 rounded-md tracking-widest">{sub}</span>
         </div>
         <div>
            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">{label}</p>
            <h4 className="text-3xl font-black text-white mt-1 italic italic italic italic tracking-tighter">{value}</h4>
         </div>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-10 rounded-full bg-primary group-hover:opacity-20 transition-opacity" />
    </div>
  );
}

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  Bike, 
  Wallet, 
  BarChart3, 
  User as UserIcon, 
  LogOut, 
  Bell,
  Menu,
  X,
  CreditCard,
  PlusSquare,
  Settings,
  ShieldCheck
} from 'lucide-react';
import { User, UserRole } from '../types';
import { cn } from '../lib/utils';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  children: React.ReactNode;
}

export default function Layout({ user, onLogout, children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const navigation = {
    VENDEDOR: [
      { name: 'Dashboard', icon: LayoutDashboard, id: 'v-dash' },
      { name: 'Pedidos', icon: Package, id: 'v-orders' },
      { name: 'Criar Pedido', icon: PlusSquare, id: 'v-create' },
      { name: 'Produtos', icon: CreditCard, id: 'v-products' },
      { name: 'Carteira', icon: Wallet, id: 'v-wallet' },
      { name: 'Relatórios', icon: BarChart3, id: 'v-reports' },
    ],
    ESTAFETA: [
      { name: 'Dashboard', icon: LayoutDashboard, id: 'e-dash' },
      { name: 'Pedidos Disponíveis', icon: Package, id: 'e-available' },
      { name: 'Entrega Ativa', icon: Bike, id: 'e-active' },
      { name: 'Carteira', icon: Wallet, id: 'e-wallet' },
    ],
    ADMIN: [
      { name: 'Visão Geral', icon: LayoutDashboard, id: 'a-dash' },
      { name: 'Vendedores', icon: UserIcon, id: 'a-sellers' },
      { name: 'Estafetas', icon: Bike, id: 'a-couriers' },
      { name: 'Financeiro', icon: Wallet, id: 'a-finance' },
      { name: 'Segurança', icon: ShieldCheck, id: 'a-security' },
    ]
  };

  const menuItems = user.role ? navigation[user.role as keyof typeof navigation] : [];

  return (
    <div className="min-h-screen flex text-white relative">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 80 }}
        className="backdrop-blur-xl bg-black/40 border-r border-white/10 flex flex-col z-50 sticky top-0 h-screen overflow-hidden group"
      >
        <div className="p-6 flex items-center justify-between overflow-hidden">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Package className="text-white w-5 h-5" />
             </div>
             {sidebarOpen && (
               <span className="font-black text-xl tracking-tighter text-white whitespace-nowrap">
                 LOGI<span className="text-primary">LOCAL</span>
               </span>
             )}
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-white/40 hover:text-white transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className="flex items-center gap-4 w-full p-3 rounded-xl transition-all duration-200 hover:bg-white/5 text-white/60 hover:text-white group"
            >
              <item.icon size={20} className="min-w-[20px]" />
              {sidebarOpen && <span className="font-medium text-sm">{item.name}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={onLogout}
            className="flex items-center gap-4 w-full p-3 rounded-xl hover:bg-red-500/10 text-white/40 hover:text-red-400 transition-all duration-200"
          >
            <LogOut size={20} />
            {sidebarOpen && <span className="font-medium text-sm">Sair da Conta</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-transparent">
        {/* Header */}
        <header className="h-16 backdrop-blur-xl bg-black/30 border-b border-white/10 flex items-center justify-between px-8 z-40 sticky top-0">
          <div className="flex items-center gap-4">
             <h2 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                {user.role} INTERFACE
             </h2>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative text-white/60 hover:text-white p-2 rounded-full transition-all">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full border-2 border-black"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-4 border-l border-white/10 text-white">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-none">{user.name}</p>
                <p className="text-[10px] font-bold text-primary mt-1 uppercase tracking-tighter">ID: {user.id}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-orange-200 flex items-center justify-center text-black font-bold uppercase ring-2 ring-white/10 shadow-lg">
                {user.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 flex-1 overflow-auto">
          {children}
        </div>

        {/* Status Bar */}
        <footer className="h-8 backdrop-blur-xl bg-black/50 border-t border-white/10 flex items-center justify-between px-8 shrink-0">
          <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
            LOGILOCAL © 2024 — Plataforma Logística Integrada (Angola)
          </div>
          <div className="flex items-center gap-4 text-[10px] font-bold">
            <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div> SISTEMA OPERACIONAL</div>
            <div className="text-white/30">V1.2.4-PRO</div>
          </div>
        </footer>
      </main>
    </div>
  );
}

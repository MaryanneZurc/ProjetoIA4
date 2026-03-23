import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  // Função para verificar qual página está aberta e mudar a cor do botão
  const isActive = (path) => location.pathname === path;

  // Função para deslogar do sistema
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-100 flex flex-col z-50">
      
      {/* 1. Logo do Sistema */}
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-100">
            <ShoppingCart className="text-white" size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Gestão<span className="text-blue-600">PRO</span>
          </h2>
        </div>
      </div>

      {/* 2. Menu de Navegação */}
      <nav className="flex-1 px-4 space-y-2">
        
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">
          Principal
        </p>

        {/* Link: Dashboard */}
        <Link 
          to="/" 
          className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-semibold transition-all group ${
            isActive('/') 
            ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-50' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <div className="flex items-center gap-3">
            <LayoutDashboard size={22} />
            <span>Dashboard</span>
          </div>
          {isActive('/') && <ChevronRight size={16} />}
        </Link>

        {/* Link: Clientes */}
        <Link 
          to="/clientes" 
          className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-semibold transition-all group ${
            isActive('/clientes') 
            ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-50' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <div className="flex items-center gap-3">
            <Users size={22} />
            <span>Clientes</span>
          </div>
          {isActive('/clientes') && <ChevronRight size={16} />}
        </Link>

        {/* Link: Produtos */}
        <Link 
          to="/produtos" 
          className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-semibold transition-all group ${
            isActive('/produtos') 
            ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-50' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <div className="flex items-center gap-3">
            <Package size={22} />
            <span>Produtos</span>
          </div>
          {isActive('/produtos') && <ChevronRight size={16} />}
        </Link>

        {/* Link: Vendas */}
        <Link 
          to="/vendas" 
          className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-semibold transition-all group ${
            isActive('/vendas') 
            ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-50' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <div className="flex items-center gap-3">
            <ShoppingCart size={22} />
            <span>Vendas</span>
          </div>
          {isActive('/vendas') && <ChevronRight size={16} />}
        </Link>

      </nav>

      {/* 3. Rodapé do Menu (Perfil e Sair) */}
      <div className="p-4 border-t border-slate-50 space-y-2">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-red-500 hover:bg-red-50 transition-all group"
        >
          <LogOut size={22} className="group-hover:translate-x-1 transition-transform" />
          <span>Sair do sistema</span>
        </button>
      </div>

    </aside>
  );
}
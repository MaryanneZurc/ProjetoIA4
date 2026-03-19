import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';
import { 
  Users, Package, ShoppingCart, LayoutDashboard, LogOut, UserCircle, Settings 
} from 'lucide-react';

export default function Sidebar() {
  const { profile, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // Para saber qual página está ativa

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  // Definição dos itens do menu baseada no protótipo e nas permissões
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={22}/>, path: '/dashboard', roles: ['admin'] },
    { name: 'Clientes', icon: <Users size={22}/>, path: '/clientes', roles: ['admin', 'basic'] },
    { name: 'Produtos', icon: <Package size={22}/>, path: '/produtos', roles: ['admin', 'basic'] },
    { name: 'Vendas', icon: <ShoppingCart size={22}/>, path: '/', roles: ['admin', 'basic'] },
    { name: 'Usuários', icon: <Settings size={22}/>, path: '/usuarios', roles: ['admin'] },
  ];

  return (
    <div className="h-screen w-64 bg-white text-slate-700 flex flex-col fixed left-0 top-0 border-r border-slate-100 shadow-sm z-10">
      
      {/* Logo / Nome do App - Baseado no 'GestãoPRO' da image_7.png */}
      <div className="p-6 flex items-center gap-3 border-b border-slate-50">
        <div className="bg-brand-blue/10 p-2.5 rounded-xl text-brand-blue">
          <ShoppingCart size={24} className="font-bold"/>
        </div>
        <span className="text-2xl font-bold text-slate-900">Gestão<span className="font-light text-slate-600">PRO</span></span>
      </div>

      {/* Navegação Principal */}
      <nav className="flex-1 p-4 space-y-1.5 mt-4">
        {menuItems.map((item) => {
          // Lógica de permissão que já tínhamos
          const hasPermission = item.roles.includes(profile?.role);
          // Lógica para saber se o botão está 'ativo' (cor azul)
          const isActive = location.pathname === item.path;

          if (!hasPermission) return null;

          return (
            <Link 
              key={item.name} 
              to={item.path} 
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all font-medium group
                ${isActive 
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20' 
                  : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900'
                }`}
            >
              <span className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-blue'}`}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Rodapé: Card de Usuário e Botão Sair - Reproduzindo fielmente a image_7.png */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-start gap-3.5 mb-5 px-1 pt-2">
          <UserCircle size={42} className="text-slate-300 mt-1 flex-shrink-0" />
          <div className="truncate flex-1">
            <p className="font-semibold text-slate-900 leading-tight truncate">{profile?.full_name || 'Usuário'}</p>
            <p className="text-xs text-slate-500 truncate mb-1.5">{user?.email}</p>
            {/* Tag ADMIN azul da imagem */}
            <span className="px-2.5 py-0.5 bg-brand-blue/10 text-brand-blue text-[10px] font-bold rounded-full uppercase tracking-wider">
              {profile?.role}
            </span>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium"
        >
          <LogOut size={22} className="text-slate-400 group-hover:text-red-500"/>
          Sair do sistema
        </button>
      </div>
    </div>
  );
}
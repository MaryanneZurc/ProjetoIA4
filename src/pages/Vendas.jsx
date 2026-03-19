import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import StatCard from '../components/StatCard';
import { DollarSign, ShoppingCart, Users, Package } from 'lucide-react';

export default function Vendas() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    receita: 'R$ 0,00',
    totalVendas: 0,
    clientes: 0,
    produtos: 0
  });

  useEffect(() => {
    // 1. Simula os dados do protótipo (image_7.png)
    // No futuro, faremos queries reais ao Supabase aqui.
    setTimeout(() => {
      setStats({
        receita: 'R$ 14.003,67', // O valor exato do print!
        totalVendas: 5,
        clientes: 5,
        produtos: 7
      });
      setLoading(false);
    }, 800); // Simula delay de rede
  }, []);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500">
        Carregando Dashboard...
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Cabeçalho da Página - Fiel ao protótipo */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-950 tracking-tighter">
          Dashboard
        </h1>
        <p className="text-lg text-slate-500 mt-1.5 font-medium">
          Visão geral do seu negócio
        </p>
      </div>

      {/* Grade de Cards de Estatísticas - O core do visual! */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        <StatCard 
          title="Receita Total" 
          value={stats.receita} 
          icon={<DollarSign />} 
          color="blue" // Azul vibrante
        />
        <StatCard 
          title="Total de Vendas" 
          value={stats.totalVendas} 
          icon={<ShoppingCart />} 
          color="purple" // Roxo suave
        />
        <StatCard 
          title="Clientes" 
          value={stats.clientes} 
          icon={<Users />} 
          color="green" // Verde oliva
        />
        <StatCard 
          title="Produtos" 
          value={stats.produtos} 
          icon={<Package />} 
          color="orange" // Laranja
        />
      </div>

      {/* Área Reservada para os Gráficos (próxima etapa) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-[400px]">
          <h2 className="text-xl font-bold text-slate-900">Vendas nos últimos 7 dias</h2>
          <p className="text-slate-400 text-sm mb-6">Gráfico de barras virá aqui</p>
          <div className="w-full h-full bg-slate-50 rounded-xl flex items-center justify-center border border-dashed border-slate-200">
             <Package size={64} className="text-slate-200" />
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Formas de Pagamento</h2>
           <p className="text-slate-400 text-sm mb-6">Gráfico de pizza virá aqui</p>
           <div className="w-full h-[250px] bg-slate-50 rounded-full flex items-center justify-center border border-dashed border-slate-200 mx-auto aspect-square">
             <DollarSign size={64} className="text-slate-200" />
          </div>
        </div>
      </div>

    </div>
  );
}

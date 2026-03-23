import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { DollarSign, ShoppingCart, Users, Package } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ receita: 0, vendas: 0, clientes: 0, produtos: 0 });
  const [graficoVendas, setGraficoVendas] = useState([]);

  // Dados estáticos para o gráfico de pagamento (conforme seu modelo)
  const dadosPagamento = [
    { name: 'Cartão Crédito', value: 3579.79, color: '#4F46E5' },
    { name: 'PIX', value: 399.60, color: '#10B981' },
    { name: 'Boleto', value: 2799.50, color: '#F59E0B' },
    { name: 'Dinheiro', value: 325.00, color: '#A855F7' },
    { name: 'Cartão Débito', value: 6899.78, color: '#EC4899' },
  ];

  useEffect(() => {
    async function carregarDados() {
      // Busca contagens reais do banco de dados
      const { data: vendas } = await supabase.from('vendas').select('valor_total');
      const { count: totalClientes } = await supabase.from('clientes').select('*', { count: 'exact', head: true });
      const { count: totalProdutos } = await supabase.from('produtos').select('*', { count: 'exact', head: true });

      const receitaTotal = vendas?.reduce((acc, v) => acc + Number(v.valor_total), 0) || 0;

      setStats({
        receita: receitaTotal,
        vendas: vendas?.length || 0,
        clientes: totalClientes || 0,
        produtos: totalProdutos || 0
      });

      // Simulação do gráfico de barras para alinhar com o design
      setGraficoVendas([
        { name: 'sexta', valor: 0 }, { name: 'sábado', valor: 0 }, 
        { name: 'domingo', valor: 0 }, { name: 'segunda', valor: 0 }, 
        { name: 'terça', valor: 0 }, { name: 'quarta', valor: 0 }, 
        { name: 'quinta', valor: receitaTotal }
      ]);
    }
    carregarDados();
  }, []);

  const CardResumo = ({ title, value, icon: Icon, isMoney }) => (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <p className="text-slate-500 font-medium text-sm">{title}</p>
        <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
          <Icon size={20} />
        </div>
      </div>
      <h3 className="text-3xl font-bold text-slate-900">
        {isMoney ? `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : value}
      </h3>
    </div>
  );

  return (
    <div className="p-8 bg-slate-50 min-h-screen text-left">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-950">Dashboard</h1>
        <p className="text-slate-500">Visão geral do seu negócio</p>
      </header>

      {/* Grid de Cards Superiores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <CardResumo title="Receita Total" value={stats.receita} icon={DollarSign} isMoney />
        <CardResumo title="Total de Vendas" value={stats.vendas} icon={ShoppingCart} />
        <CardResumo title="Clientes" value={stats.clientes} icon={Users} />
        <CardResumo title="Produtos" value={stats.produtos} icon={Package} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico de Vendas (Barras) */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
            Vendas nos últimos 7 dias
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={graficoVendas}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '15px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="valor" fill="#4F46E5" radius={[6, 6, 0, 0]} barSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico de Formas de Pagamento (Donut) */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-900">
             <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
             Formas de Pagamento
          </h2>
          <div className="h-64 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dadosPagamento} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {dadosPagamento.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {dadosPagamento.map((item) => (
              <div key={item.name} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2 font-medium text-slate-500">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                  {item.name}
                </div>
                <span className="font-bold text-slate-900">R$ {item.value.toLocaleString('pt-BR')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
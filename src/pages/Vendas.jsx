import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Plus, ShoppingBag, Eye, Trash2, Calendar } from 'lucide-react';
import ModalVenda from '../components/ModalVenda'; // Vamos criar este a seguir

export default function Vendas() {
  const [vendas, setVendas] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const carregarVendas = async () => {
    const { data, error } = await supabase
      .from('vendas')
      .select(`
        *,
        clientes ( nome )
      `)
      .order('created_at', { ascending: false });
    
    if (data) setVendas(data);
  };

  useEffect(() => { carregarVendas(); }, []);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-950 tracking-tighter text-left">Vendas</h1>
          <p className="text-lg text-slate-500 mt-1.5 font-medium text-left">Registro de pedidos</p>
        </div>
        {/* BOTÃO CORRIGIDO: Agora com fundo azul visível */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all"
        >
          <Plus size={20} /> Nova Venda
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
        {vendas.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingBag size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium">Nenhuma venda registrada ainda.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-sm uppercase tracking-wider border-b border-slate-50">
                  <th className="px-4 py-4 font-semibold">Data</th>
                  <th className="px-4 py-4 font-semibold">Cliente</th>
                  <th className="px-4 py-4 font-semibold">Total</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {vendas.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-5 text-slate-500 font-medium">
                      {new Date(v.created_at).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="px-4 py-5 font-bold text-slate-700">{v.clientes?.nome || 'Cliente não encontrado'}</td>
                    <td className="px-4 py-5 font-bold text-blue-600">
                      R$ {Number(v.valor_total).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-5">
                      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        {v.status}
                      </span>
                    </td>
                    <td className="px-4 py-5">
                      <div className="flex gap-2">
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Eye size={18}/></button>
                        <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={18}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ModalVenda 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={carregarVendas} 
      />
    </div>
  );
}
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import ModalProduto from '../components/ModalProduto';

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. Função para carregar produtos do banco
  const carregarProdutos = async () => {
    try {
      const { data, error } = await supabase
        .from('produtos')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) setProdutos(data);
    } catch (error) {
      console.error('Erro ao carregar:', error.message);
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  // 2. Função para salvar produto (Ajustada para detectar erros)
  const salvarProduto = async (novoProd) => {
    try {
      const { data, error } = await supabase
        .from('produtos')
        .insert([
          {
            nome: novoProd.nome,
            preco: parseFloat(novoProd.preco), // Garante que é número
            estoque: parseInt(novoProd.estoque), // Garante que é número inteiro
            status: novoProd.status || 'Ativo'
          }
        ])
        .select();

      if (error) throw error;

      // Se deu certo:
      alert('✅ Produto salvo com sucesso!');
      setProdutos([data[0], ...produtos]); // Adiciona no topo da lista
      setIsModalOpen(false); // Fecha o modal
    } catch (error) {
      console.error('Erro ao salvar:', error.message);
      alert('❌ Erro ao salvar produto: ' + error.message);
    }
  };

  // 3. Função para deletar produto (Bônus para seu sistema ficar completo)
  const excluirProduto = async (id) => {
    if (confirm('Deseja realmente excluir este produto?')) {
      const { error } = await supabase.from('produtos').delete().eq('id', id);
      if (!error) setProdutos(produtos.filter(p => p.id !== id));
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-10 text-left">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-950 tracking-tighter">Produtos</h1>
          <p className="text-slate-500 font-medium">Gerencie seu estoque e preços</p>
        </div>
        
        {/* Corrigi a cor para bg-blue-600 para garantir que apareça */}
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all"
        >
          <Plus size={20} /> Novo Produto
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-400 text-sm uppercase border-b border-slate-50">
              <th className="px-4 py-4 font-semibold">Produto</th>
              <th className="px-4 py-4 font-semibold">Preço</th>
              <th className="px-4 py-4 font-semibold">Estoque</th>
              <th className="px-4 py-4 font-semibold">Status</th>
              <th className="px-4 py-4 font-semibold text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {produtos.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-10 text-slate-400">Nenhum produto cadastrado.</td>
              </tr>
            ) : (
              produtos.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-5 font-bold text-slate-700">{p.nome}</td>
                  <td className="px-4 py-5 text-slate-500">
                    R$ {Number(p.preco).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-5">
                    <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600">
                      {p.estoque} un
                    </span>
                  </td>
                  <td className="px-4 py-5">
                    <span className="bg-blue-600 text-white text-[10px] px-2.5 py-1 rounded-full font-bold uppercase">
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-5">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit2 size={18}/>
                      </button>
                      <button 
                        onClick={() => excluirProduto(p.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ModalProduto 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={salvarProduto} 
      />
    </div>
  );
}
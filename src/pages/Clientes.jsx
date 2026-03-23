import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Plus, Search, Edit2, Trash2, UserPlus } from 'lucide-react';
import ModalCliente from '../components/ModalCliente';

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [busca, setBusca] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Simulação dos dados do seu protótipo
useEffect(() => {
  const carregarClientes = async () => {
    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .order('created_at', { ascending: false }); // Mostrar os mais recentes primeiro

    if (error) {
      console.error('Erro ao carregar:', error);
    } else {
      setClientes(data);
    }
  };

  carregarClientes();
}, []);

  return (
    <div className="w-full">
      {/* Cabeçalho igual ao protótipo */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-950 tracking-tighter">Clientes</h1>
          <p className="text-lg text-slate-500 mt-1.5 font-medium">Gerencie seus clientes</p>
        </div>
        <button className="bg-brand-blue hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all" onClick={() => setIsModalOpen(true)} >
          <Plus size={20} /> Novo Cliente
        </button>
      </div>

      {/* Barra de Busca branca com sombra suave */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            type="text"
            placeholder="Buscar por nome, email ou CPF/CNPJ..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        {/* Tabela seguindo o design da image_10.png */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-sm uppercase tracking-wider border-b border-slate-50">
                <th className="px-4 py-4 font-semibold">Nome</th>
                <th className="px-4 py-4 font-semibold">Email</th>
                <th className="px-4 py-4 font-semibold">Telefone</th>
                <th className="px-4 py-4 font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {clientes.map((cliente) => (
                <tr key={cliente.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-4 py-5 font-bold text-slate-700">{cliente.nome}</td>
                  <td className="px-4 py-5 text-slate-500">{cliente.email}</td>
                  <td className="px-4 py-5 text-slate-500">{cliente.telefone}</td>
                  <td className="px-4 py-5">
                    <div className="flex gap-2">
                      <button className="p-2 text-slate-400 hover:text-brand-blue hover:bg-blue-50 rounded-lg transition-all">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
   <ModalCliente 
  isOpen={isModalOpen} 
  onClose={() => setIsModalOpen(false)} 
  onSave={async (novoCliente) => {
    try {
      // 1. Enviar para o banco de dados
      const { data, error } = await supabase
        .from('clientes')
        .insert([
          { 
            nome: novoCliente.nome, 
            email: novoCliente.email, 
            telefone: novoCliente.telefone,
            documento: novoCliente.documento,
            cidade: novoCliente.cidade
          }
        ])
        .select(); // O .select() retorna o cliente que acabou de ser criado

      if (error) throw error;

      // 2. Atualizar a lista na tela com o que veio do banco
      setClientes([data[0], ...clientes]);
      alert('✅ Cliente salvo no banco de dados!');
      
    } catch (error) {
      console.error('Erro ao salvar:', error);
      alert('❌ Erro ao salvar cliente: ' + error.message);
    } finally {
      setIsModalOpen(false);
    }
  }} 
/>
      
    </div>
  );
}
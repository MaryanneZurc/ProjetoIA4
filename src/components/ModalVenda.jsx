import { useState } from 'react';
import { X, Save } from 'lucide-react';

export default function ModalProduto({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    nome: '',
    preco: 0,
    estoque: 0,
    status: 'Ativo'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault(); // Impede a página de recarregar
    onSave(formData);   // Envia os dados para a página principal
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">Novo Produto</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Nome do Produto</label>
            <input 
              required
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              onChange={(e) => setFormData({...formData, nome: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Preço (R$)</label>
              <input 
                type="number" step="0.01" required
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                onChange={(e) => setFormData({...formData, preco: Number(e.target.value)})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Estoque</label>
              <input 
                type="number" required
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                onChange={(e) => setFormData({...formData, estoque: Number(e.target.value)})}
              />
            </div>
          </div>
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl mt-4 flex items-center justify-center gap-2"
          >
            <Save size={20} /> Salvar Produto
          </button>
        </form>
      </div>
    </div>
  );
}
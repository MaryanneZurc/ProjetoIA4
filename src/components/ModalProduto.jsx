import { useState } from 'react';
import { X, Save } from 'lucide-react';

export default function ModalProduto({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    nome: '', sku: '', preco: 0, estoque: 0, categoria: '', status: 'Ativo'
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Novo Produto</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><X size={20}/></button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Nome do Produto</label>
            <input required className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              onChange={(e) => setFormData({...formData, nome: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Preço (R$)</label>
              <input type="number" step="0.01" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                onChange={(e) => setFormData({...formData, preco: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Estoque Inicial</label>
              <input type="number" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                onChange={(e) => setFormData({...formData, estoque: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full bg-brand-blue hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all">
            <Save size={20} /> Salvar Produto
          </button>
        </form>
      </div>
    </div>
  );
}
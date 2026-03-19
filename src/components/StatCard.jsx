import React from 'react';

// Este componente aceita propriedades (props) para ser reutilizável
const StatCard = ({ title, value, icon, color = 'blue' }) => {
  // Mapas de cores baseados no protótipo (azul, roxo, verde, laranja)
  const colorMap = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600' },
    green: { bg: 'bg-green-50', text: 'text-green-600' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600' },
  };

  const selectedColor = colorMap[color] || colorMap.blue;

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-5 transition-all hover:shadow-md hover:border-slate-200">
      {/* Ícone com fundo colorido e bordas arredondadas */}
      <div className={`p-4 rounded-2xl ${selectedColor.bg} ${selectedColor.text} flex items-center justify-center`}>
        {React.cloneElement(icon, { size: 28 })}
      </div>
      
      {/* Título e Valor */}
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <p className="text-3xl font-bold text-slate-950 tracking-tight leading-tight">
          {value}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
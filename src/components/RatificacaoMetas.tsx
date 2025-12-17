import { useState } from 'react';
import { AlertCircle, CheckCircle, XCircle, AlertTriangle, MinusCircle, Info } from 'lucide-react';

export function RatificacaoMetas() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('nao-executadas-aceita');

  const categorias = [
    {
      id: 'nao-executadas-aceita',
      label: 'Não executadas – justificativa aceita',
      icon: CheckCircle,
      color: 'gray',
      count: 2,
    },
    {
      id: 'nao-executadas-parcial',
      label: 'Não executadas – justificativa parcialmente aceita',
      icon: AlertCircle,
      color: 'gray',
      count: 1,
    },
    {
      id: 'parciais-nao-aceita',
      label: 'Parciais – justificativa não aceita',
      icon: XCircle,
      color: 'red',
      count: 3,
    },
    {
      id: 'parciais-parcial',
      label: 'Parciais – justificativa parcialmente aceita',
      icon: AlertTriangle,
      color: 'gray',
      count: 2,
    },
    {
      id: 'execucao-ate-20',
      label: 'Execução parcial até 20%',
      icon: MinusCircle,
      color: 'gray',
      count: 1,
    },
  ];

  const metas = {
    'nao-executadas-aceita': [
      {
        codigo: 'META-012',
        descricao: 'Exposição Internacional de Arte Moderna',
        justificativa: 'Cancelamento devido a restrições de importação de obras',
        dataAvaliacao: '15/03/2025',
      },
      {
        codigo: 'META-028',
        descricao: 'Programa de Intercâmbio Cultural',
        justificativa: 'Parceiro internacional não confirmou participação',
        dataAvaliacao: '22/03/2025',
      },
    ],
    'nao-executadas-parcial': [
      {
        codigo: 'META-034',
        descricao: 'Festival de Cinema Independente',
        justificativa: 'Atraso na aprovação de patrocínio',
        dataAvaliacao: '10/04/2025',
      },
    ],
    'parciais-nao-aceita': [
      {
        codigo: 'META-007',
        descricao: 'Ciclo de Palestras sobre Sustentabilidade',
        justificativa: 'Justificativa considerada insuficiente',
        dataAvaliacao: '05/02/2025',
      },
      {
        codigo: 'META-015',
        descricao: 'Oficinas de Capacitação para Educadores',
        justificativa: 'Não apresentou documentação completa',
        dataAvaliacao: '18/02/2025',
      },
      {
        codigo: 'META-041',
        descricao: 'Projeto de Digitalização do Acervo',
        justificativa: 'Justificativa técnica não aceita',
        dataAvaliacao: '28/03/2025',
      },
    ],
    'parciais-parcial': [
      {
        codigo: 'META-019',
        descricao: 'Programa de Acessibilidade Cultural',
        justificativa: 'Implementação parcial por falta de verba complementar',
        dataAvaliacao: '12/03/2025',
      },
      {
        codigo: 'META-025',
        descricao: 'Série de Concertos Didáticos',
        justificativa: 'Redução de datas por questões logísticas',
        dataAvaliacao: '25/03/2025',
      },
    ],
    'execucao-ate-20': [
      {
        codigo: 'META-033',
        descricao: 'Plataforma Digital de Conteúdos',
        justificativa: 'Execução iniciada mas com baixo avanço (18%)',
        dataAvaliacao: '08/04/2025',
      },
    ],
  };

  const getColorClasses = (color: string) => {
    const colors = {
      emerald: {
        bg: 'bg-emerald-100',
        text: 'text-emerald-700',
        border: 'border-emerald-300',
        hover: 'hover:bg-emerald-200',
        active: 'bg-emerald-600 text-white',
      },
      amber: {
        bg: 'bg-amber-100',
        text: 'text-amber-700',
        border: 'border-amber-300',
        hover: 'hover:bg-amber-200',
        active: 'bg-amber-600 text-white',
      },
      red: {
        bg: 'bg-red-100',
        text: 'text-red-700',
        border: 'border-red-300',
        hover: 'hover:bg-red-200',
        active: 'bg-red-600 text-white',
      },
      orange: {
        bg: 'bg-orange-100',
        text: 'text-orange-700',
        border: 'border-orange-300',
        hover: 'hover:bg-orange-200',
        active: 'bg-orange-600 text-white',
      },
      slate: {
        bg: 'bg-slate-100',
        text: 'text-slate-700',
        border: 'border-slate-300',
        hover: 'hover:bg-slate-200',
        active: 'bg-slate-600 text-white',
      },
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900">Ratificação de Metas</h2>
          <p className="text-gray-600">Avaliação da UGE por categorias de ratificação</p>
        </div>
        <div className="flex items-center gap-2 text-gray-600 bg-purple-50 px-4 py-2 rounded-lg">
          <Info className="w-4 h-4" />
          <span>Dados automatizados do SMAC</span>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        {/* Resumo das categorias */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-gray-900 mb-3">Resumo de Ratificação</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categorias.map((categoria) => {
              const Icon = categoria.icon;
              const colors = getColorClasses(categoria.color);
              
              return (
                <div key={categoria.id} className={`${colors.bg} rounded-lg p-3 text-center`}>
                  <div className="flex justify-center mb-2">
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div className={`text-2xl ${colors.text} mb-1`}>{categoria.count}</div>
                  <div className="text-xs text-gray-600">metas</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Categorias */}
        <div className="flex flex-wrap gap-3 mb-6">
          {categorias.map((categoria) => {
            const Icon = categoria.icon;
            const colors = getColorClasses(categoria.color);
            const isActive = categoriaAtiva === categoria.id;

            return (
              <button
                key={categoria.id}
                onClick={() => setCategoriaAtiva(categoria.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                  isActive
                    ? colors.active
                    : `${colors.bg} ${colors.text} ${colors.border} ${colors.hover}`
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{categoria.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    isActive ? 'bg-white/20' : 'bg-white'
                  }`}
                >
                  {categoria.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lista de Metas */}
        <div className="space-y-3">
          {metas[categoriaAtiva as keyof typeof metas].map((meta, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md">
                      {meta.codigo}
                    </span>
                    <span className="text-gray-600">
                      Avaliado em {meta.dataAvaliacao}
                    </span>
                  </div>
                  <h4 className="text-gray-900 mb-2">
                    {meta.descricao}
                  </h4>
                  <p className="text-gray-600">
                    <span className="text-gray-700">Justificativa:</span> {meta.justificativa}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {metas[categoriaAtiva as keyof typeof metas].length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Nenhuma meta nesta categoria
          </div>
        )}
      </div>
    </section>
  );
}
import { useState } from 'react';
import { Smile, UserMinus, Building2, Calendar, Plus, Info, Edit3 } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

export function IndicadoresOperacionais() {
  const [editMode, setEditMode] = useState(false);
  const [taxaEvasao, setTaxaEvasao] = useState('8.3');
  const [taxaOcupacao, setTaxaOcupacao] = useState('87.5');
  const [taxaFrequencia, setTaxaFrequencia] = useState('91.2');

  // Dados automatizados da MaPA
  const dadoExtraRealizado = 23;
  const metaSatisfacao = 85; // Se for 0, não mostra o card
  const satisfacaoAtual = 4.6;

  const indicadores = [
    {
      id: 'dado-extra',
      title: 'Dado-Extra Realizado',
      value: dadoExtraRealizado,
      unit: 'itens',
      icon: Plus,
      color: 'red',
      bgColor: 'bg-white',
      textColor: 'text-gray-900',
      badgeColor: 'bg-gray-200 text-gray-700',
      tooltip: 'Número de dados-extra realizados. Dados automatizados da MaPA.',
      automated: true,
    },
    ...(metaSatisfacao > 0 ? [{
      id: 'satisfacao',
      title: 'Índice de Satisfação',
      value: satisfacaoAtual,
      maxValue: 5.0,
      percentage: (satisfacaoAtual / 5.0) * 100,
      unit: '/5.0',
      icon: Smile,
      color: 'red',
      bgColor: 'bg-white',
      textColor: 'text-gray-900',
      badgeColor: 'bg-gray-200 text-gray-700',
      progressColor: 'bg-[#E30613]',
      tooltip: 'Baseado em pesquisas de satisfação com metas na MaPA. Públicos: geral, educativo e cursos.',
      automated: true,
    }] : []),
    {
      id: 'evasao',
      title: 'Taxa de Evasão',
      value: parseFloat(taxaEvasao),
      maxValue: 100,
      percentage: parseFloat(taxaEvasao),
      unit: '%',
      icon: UserMinus,
      color: 'gray',
      bgColor: 'bg-white',
      textColor: 'text-gray-900',
      badgeColor: 'bg-gray-200 text-gray-700',
      progressColor: 'bg-gray-500',
      inverted: true,
      tooltip: 'Dados de Rotinas e Obrigações. Preenchimento manual necessário.',
      automated: false,
    },
    {
      id: 'ocupacao',
      title: 'Taxa de Ocupação',
      value: parseFloat(taxaOcupacao),
      maxValue: 100,
      percentage: parseFloat(taxaOcupacao),
      unit: '%',
      icon: Building2,
      color: 'gray',
      bgColor: 'bg-white',
      textColor: 'text-gray-900',
      badgeColor: 'bg-gray-200 text-gray-700',
      progressColor: 'bg-gray-500',
      tooltip: 'Dados de Rotinas e Obrigações. Preenchimento manual necessário.',
      automated: false,
    },
    {
      id: 'frequencia',
      title: 'Taxa de Frequência',
      value: parseFloat(taxaFrequencia),
      maxValue: 100,
      percentage: parseFloat(taxaFrequencia),
      unit: '%',
      icon: Calendar,
      color: 'gray',
      bgColor: 'bg-white',
      textColor: 'text-gray-900',
      badgeColor: 'bg-gray-200 text-gray-700',
      progressColor: 'bg-gray-500',
      tooltip: 'Dados de Rotinas e Obrigações. Preenchimento manual necessário.',
      automated: false,
    },
  ];

  const renderIndicatorCard = (indicador: any) => {
    const Icon = indicador.icon;

    // Card especial para Dado-Extra (sem porcentagem)
    if (indicador.id === 'dado-extra') {
      return (
        <div
          key={indicador.id}
          className="bg-gray-50 rounded-lg p-6 border border-gray-300 transition-all hover:border-gray-400"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 rounded-lg bg-gray-200">
              <Icon className="w-5 h-5 text-gray-700" />
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                  <Info className="w-4 h-4 text-gray-600" />
                </button>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>{indicador.tooltip}</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <h3 className="text-gray-900 mb-4 font-semibold">
            {indicador.title}
          </h3>

          <div className="space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl text-[#E30613] font-bold">
                {indicador.value}
              </span>
              <span className="text-gray-600 text-lg">
                {indicador.unit}
              </span>
            </div>
            <div className="flex items-center gap-2 text-gray-700 bg-gray-200 px-3 py-1 rounded-full w-fit">
              <Info className="w-3 h-3" />
              <span className="text-xs">Automatizado - MaPA</span>
            </div>
          </div>
        </div>
      );
    }

    // Cards com porcentagem
    return (
      <div
        key={indicador.id}
        className="bg-gray-50 rounded-lg p-6 border border-gray-300 transition-all hover:border-gray-400 relative"
      >
        {!indicador.automated && (
          <div className="absolute top-2 right-2">
            <span className="flex items-center gap-1 text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
              <Edit3 className="w-3 h-3" />
              Manual
            </span>
          </div>
        )}

        <div className="flex items-start justify-between mb-4">
          <div className={`p-2 rounded-lg ${indicador.badgeColor}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2">
            {!indicador.inverted && (
              <span className={`px-3 py-1 rounded-full ${indicador.badgeColor}`}>
                {indicador.percentage >= 90 ? 'Excelente' : 
                 indicador.percentage >= 75 ? 'Bom' : 
                 indicador.percentage >= 60 ? 'Regular' : 'Baixo'}
              </span>
            )}
            {indicador.inverted && (
              <span className={`px-3 py-1 rounded-full ${indicador.badgeColor}`}>
                {indicador.percentage <= 10 ? 'Ótimo' : 
                 indicador.percentage <= 20 ? 'Bom' : 
                 indicador.percentage <= 30 ? 'Regular' : 'Alto'}
              </span>
            )}
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1 hover:bg-white/50 rounded-full transition-colors">
                  <Info className="w-4 h-4 text-gray-600" />
                </button>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>{indicador.tooltip}</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <h3 className={`${indicador.textColor} mb-4`}>
          {indicador.title}
        </h3>

        <div className="space-y-3">
          {indicador.automated ? (
            <div className="flex items-baseline gap-1">
              <span className="text-4xl text-gray-900">
                {indicador.value}
              </span>
              <span className="text-gray-600">
                {indicador.unit}
              </span>
            </div>
          ) : (
            <input
              type="number"
              step="0.1"
              value={
                indicador.id === 'evasao' ? taxaEvasao :
                indicador.id === 'ocupacao' ? taxaOcupacao :
                taxaFrequencia
              }
              onChange={(e) => {
                if (indicador.id === 'evasao') setTaxaEvasao(e.target.value);
                if (indicador.id === 'ocupacao') setTaxaOcupacao(e.target.value);
                if (indicador.id === 'frequencia') setTaxaFrequencia(e.target.value);
              }}
              disabled={!editMode}
              className={`w-full text-4xl text-gray-900 font-bold bg-transparent border-b-2 ${
                editMode
                  ? 'border-[#E30613] focus:outline-none focus:border-[#E30613]'
                  : 'border-transparent'
              } transition-colors`}
            />
          )}

          {indicador.percentage !== undefined && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-gray-600">
                <span>Meta: {indicador.inverted ? '<10%' : '>85%'}</span>
                <span>{indicador.percentage.toFixed(1)}%</span>
              </div>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${indicador.progressColor}`}
                  style={{
                    width: `${indicador.inverted ? 100 - indicador.percentage : indicador.percentage}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900 text-lg font-semibold">Indicadores Operacionais</h2>
          <p className="text-gray-600 text-sm">Dados da MaPA e Rotinas/Obrigações</p>
        </div>
        <button
          onClick={() => setEditMode(!editMode)}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors text-sm font-medium ${
            editMode
              ? 'bg-[#E30613] text-white hover:bg-[#c00511]'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          <Edit3 className="w-4 h-4" />
          {editMode ? 'Concluir Edição' : 'Editar Taxas Manuais'}
        </button>
      </div>

      {editMode && (
        <div className="bg-gray-100 border border-gray-300 rounded-md p-4 flex items-center gap-3 mb-6">
          <Info className="w-5 h-5 text-gray-600" />
          <p className="text-gray-700 text-sm">
            Modo de edição ativo. Ajuste as taxas manuais (Evasão, Ocupação e Frequência) e clique em "Concluir Edição" para salvar.
          </p>
        </div>
      )}

      <TooltipProvider>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {indicadores.map((indicador) => renderIndicatorCard(indicador))}
        </div>
      </TooltipProvider>

      {/* Card de Resumo */}
      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md mt-6">
        <h3 className="text-gray-900 mb-4 font-semibold">Resumo de Performance</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-600 mb-3 text-sm font-medium">Indicadores Positivos</p>
            <div className="space-y-2">
              {metaSatisfacao > 0 && (
                <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                  <span className="text-gray-900 text-sm">Índice de Satisfação</span>
                  <span className="text-[#E30613] font-semibold">{((satisfacaoAtual / 5.0) * 100).toFixed(1)}%</span>
                </div>
              )}
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <span className="text-gray-900 text-sm">Taxa de Frequência</span>
                <span className="text-gray-700 font-semibold">{taxaFrequencia}%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <span className="text-gray-900 text-sm">Taxa de Ocupação</span>
                <span className="text-gray-700 font-semibold">{taxaOcupacao}%</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-gray-600 mb-3 text-sm font-medium">Dados Complementares</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <span className="text-gray-900 text-sm">Dado-Extra Realizados</span>
                <span className="text-[#E30613] font-semibold">{dadoExtraRealizado}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <span className="text-gray-900 text-sm">Taxa de Evasão</span>
                <span className="text-gray-700 font-semibold">{taxaEvasao}%</span>
              </div>
              <div className="p-3 bg-gray-100 border border-gray-200 rounded-lg">
                <p className="text-gray-700 text-sm">
                  {parseFloat(taxaEvasao) <= 10 
                    ? 'Meta de evasão abaixo de 10% está sendo cumprida.' 
                    : 'Atenção: Taxa de evasão acima da meta de 10%.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

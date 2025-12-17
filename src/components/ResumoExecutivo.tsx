import { TrendingUp, Target, CheckCircle, BarChart3, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

export function ResumoExecutivo() {
  const cards = [
    {
      title: 'Metas Pactuadas',
      previsto: 48,
      realizado: 45,
      percentage: 93.75,
      icon: Target,
      color: 'blue',
      tooltip: 'Dados automatizados da MaPA - Área de Execução. Não considera metas do tipo "Dado-extra".',
    },
    {
      title: 'Metas Condicionadas',
      previsto: 12,
      realizado: 10,
      percentage: 83.33,
      icon: BarChart3,
      color: 'purple',
      tooltip: 'Dados automatizados da MaPA - Área de Execução. Não considera metas do tipo "Dado-extra".',
    },
    {
      title: 'Total de Metas Cumpridas',
      previsto: 60,
      realizado: 55,
      percentage: 91.67,
      icon: CheckCircle,
      color: 'green',
      tooltip: 'Soma de metas pactuadas e condicionadas cumpridas integralmente. Dados da MaPA.',
    },
    {
      title: 'Desempenho Geral',
      previsto: 100,
      realizado: 91.67,
      percentage: 91.67,
      icon: TrendingUp,
      color: 'emerald',
      tooltip: 'Cálculo: Metas integralmente cumpridas / Metas previstas. Não considera "Dado-extra".',
    },
  ];

  const getColorClasses = (color: string, percentage: number) => {
    // Usando apenas cores do Governo de SP - Vermelho, cinza e preto
    const bg = 'bg-white';
    const text = 'text-gray-900';
    const badge = percentage >= 75 ? 'bg-[#E30613] text-white' : 'bg-gray-500 text-white';

    return { bg, text, badge };
  };

  return (
    <section className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-900 text-lg font-semibold">Resumo Executivo</h2>
        <div className="flex items-center gap-2 text-gray-600 bg-gray-100 px-4 py-2 rounded-md">
          <Info className="w-4 h-4" />
          <span className="text-sm">Dados automatizados da MaPA</span>
        </div>
      </div>
      
      <TooltipProvider>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const colors = getColorClasses(card.color, card.percentage);
            
            return (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-lg p-6 transition-all hover:shadow-lg hover:border-gray-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 rounded-lg bg-gray-200">
                    <Icon className="w-5 h-5 text-gray-700" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colors.badge}`}>
                      {card.percentage.toFixed(1)}%
                    </span>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="p-1 hover:bg-white/50 rounded-full transition-colors">
                          <Info className="w-4 h-4 text-gray-600" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>{card.tooltip}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>
                
                <h3 className={`${colors.text} mb-3`}>
                  {card.title}
                </h3>
                
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl text-gray-900">
                      {card.realizado}
                    </span>
                    <span className="text-gray-500">
                      / {card.previsto}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="flex-1 bg-gray-300 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          card.percentage >= 75 ? 'bg-[#E30613]' : 'bg-gray-500'
                        }`}
                        style={{ width: `${card.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </TooltipProvider>
    </section>
  );
}
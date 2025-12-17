import { CheckCircle, AlertTriangle, Clock, TrendingUp } from 'lucide-react';

export function StatusGeral() {
  const statusItems = [
    {
      label: 'Metas Cumpridas',
      value: '91.67%',
      status: 'success',
      icon: CheckCircle,
      description: '55 de 60 metas',
    },
    {
      label: 'Campos Pendentes',
      value: '4',
      status: 'warning',
      icon: AlertTriangle,
      description: 'Preenchimento OS',
    },
    {
      label: 'Desempenho Anual',
      value: '+3.9%',
      status: 'success',
      icon: TrendingUp,
      description: 'vs ano anterior',
    },
    {
      label: 'Última Atualização',
      value: '16/12',
      status: 'info',
      icon: Clock,
      description: 'Dados da MaPA',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-white border-gray-800 text-gray-900';
      case 'warning':
        return 'bg-white border-gray-800 text-gray-900';
      case 'info':
        return 'bg-white border-gray-800 text-gray-900';
      default:
        return 'bg-white border-gray-800 text-gray-900';
    }
  };

  const getIconColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-[#E30613]';
      case 'warning':
        return 'text-[#E30613]';
      case 'info':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <section className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
      <h2 className="text-gray-900 mb-6 text-lg font-semibold">Status Geral do Contrato</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statusItems.map((item, index) => {
          const Icon = item.icon;
          
          return (
            <div
              key={index}
              className={`${getStatusColor(item.status)} border rounded-lg p-4 transition-all hover:shadow-md`}
            >
              <div className="flex items-start justify-between mb-3">
                <Icon className={`w-5 h-5 ${getIconColor(item.status)}`} />
              </div>
              
              <p className="text-2xl mb-1">
                {item.value}
              </p>
              
              <p className="text-xs opacity-75 mb-1">
                {item.label}
              </p>
              
              <p className="text-xs opacity-60">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

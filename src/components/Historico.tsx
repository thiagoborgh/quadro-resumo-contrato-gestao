import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from 'react';
import { Info } from 'lucide-react';

interface HistoricoProps {
  selectedYear: string;
}

export function Historico({ selectedYear }: HistoricoProps) {
  const [contratoSelecionado, setContratoSelecionado] = useState('CG-001');

  const contratos = ['CG-001', 'CG-002', 'CG-003'];

  const dataHistorico = [
    { mes: 'Jan', realizado2024: 82, previsto2025: 85, realizado2025: 87 },
    { mes: 'Fev', realizado2024: 78, previsto2025: 85, realizado2025: 89 },
    { mes: 'Mar', realizado2024: 85, previsto2025: 87, realizado2025: 91 },
    { mes: 'Abr', realizado2024: 88, previsto2025: 87, realizado2025: 90 },
    { mes: 'Mai', realizado2024: 86, previsto2025: 88, realizado2025: 92 },
    { mes: 'Jun', realizado2024: 90, previsto2025: 88, realizado2025: 93 },
    { mes: 'Jul', realizado2024: 87, previsto2025: 90, realizado2025: 91 },
    { mes: 'Ago', realizado2024: 89, previsto2025: 90, realizado2025: 94 },
    { mes: 'Set', realizado2024: 91, previsto2025: 91, realizado2025: 92 },
    { mes: 'Out', realizado2024: 88, previsto2025: 91, realizado2025: null },
    { mes: 'Nov', realizado2024: 90, previsto2025: 92, realizado2025: null },
    { mes: 'Dez', realizado2024: 92, previsto2025: 92, realizado2025: null },
  ];

  return (
    <section className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900 text-lg font-semibold">Histórico 2024–2025</h2>
          <p className="text-gray-600 text-sm">Comparativo temporal por contrato de gestão</p>
        </div>
        
        <div className="flex gap-2">
          {contratos.map((contrato) => (
            <button
              key={contrato}
              onClick={() => setContratoSelecionado(contrato)}
              className={`px-4 py-2 rounded-md transition-colors text-sm font-medium ${
                contratoSelecionado === contrato
                  ? 'bg-[#E30613] text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {contrato}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="flex items-center gap-2 mb-4 text-gray-600 bg-gray-100 px-4 py-2 rounded-md w-fit">
          <Info className="w-4 h-4" />
          <span className="text-sm">Dados automatizados da MaPA - Histórico por objeto quando há mais de um CG</span>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={dataHistorico}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mes" tick={{ fill: '#6b7280', fontSize: 12 }} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="realizado2024"
              stroke="#9e9e9e"
              strokeWidth={2}
              dot={{ r: 4 }}
              name="Realizado 2024"
            />
            <Line
              type="monotone"
              dataKey="previsto2025"
              stroke="#757575"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ r: 4 }}
              name="Previsto 2025"
            />
            <Line
              type="monotone"
              dataKey="realizado2025"
              stroke="#E30613"
              strokeWidth={3}
              dot={{ r: 5, fill: '#E30613' }}
              name="Realizado 2025"
            />
          </LineChart>
        </ResponsiveContainer>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-0.5 bg-gray-500" />
              <span className="text-gray-600 text-sm">Realizado 2024</span>
            </div>
            <p className="text-gray-900 text-2xl font-semibold">87.2%</p>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-0.5 bg-gray-600 border-t-2 border-dashed" />
              <span className="text-gray-600 text-sm">Previsto 2025</span>
            </div>
            <p className="text-gray-900 text-2xl font-semibold">88.8%</p>
          </div>
          
          <div className="bg-white border border-[#E30613] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-0.5 bg-[#E30613]" />
              <span className="text-gray-600 text-sm">Realizado 2025</span>
            </div>
            <p className="text-[#E30613] text-2xl font-semibold">91.1%</p>
          </div>
        </div>
      </div>
    </section>
  );
}
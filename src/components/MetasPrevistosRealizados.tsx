import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Info } from 'lucide-react';

export function MetasPrevistosRealizados() {
  const dataPactuadas = [
    { nome: 'Exposições', previsto: 12, realizado: 11 },
    { nome: 'Eventos', previsto: 24, realizado: 23 },
    { nome: 'Publicações', previsto: 8, realizado: 7 },
    { nome: 'Cursos', previsto: 4, realizado: 4 },
  ];

  const dataCondicionadas = [
    { nome: 'Parcerias', previsto: 6, realizado: 5 },
    { nome: 'Projetos Especiais', previsto: 4, realizado: 3 },
    { nome: 'Pesquisas', previsto: 2, realizado: 2 },
  ];

  return (
    <section className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-900 text-lg font-semibold">Metas – Previsto vs Realizado</h2>
        <div className="flex items-center gap-2 text-gray-600 bg-gray-100 px-4 py-2 rounded-md">
          <Info className="w-4 h-4" />
          <span className="text-sm">Dados automatizados da MaPA</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Metas Pactuadas */}
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4 font-semibold">Metas Pactuadas</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dataPactuadas}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="nome" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="previsto" fill="#9e9e9e" radius={[8, 8, 0, 0]} name="Previsto" />
              <Bar dataKey="realizado" fill="#E30613" radius={[8, 8, 0, 0]} name="Realizado" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Metas Condicionadas */}
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4 font-semibold">Metas Condicionadas</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dataCondicionadas}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="nome" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="previsto" fill="#757575" radius={[8, 8, 0, 0]} name="Previsto" />
              <Bar dataKey="realizado" fill="#E30613" radius={[8, 8, 0, 0]} name="Realizado" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
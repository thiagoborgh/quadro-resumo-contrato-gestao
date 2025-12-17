import { useState } from 'react';
import { Plus, X, ChevronDown, Info } from 'lucide-react';

export function ResultadosFinalisticos() {
  // Lista de mensurações disponíveis da MaPA
  const mensuracoesMapa = [
    { id: 1, nome: 'Exposições Realizadas', previsto: 12, realizado: 11 },
    { id: 2, nome: 'Oficinas Culturais', previsto: 48, realizado: 45 },
    { id: 3, nome: 'Eventos Especiais', previsto: 24, realizado: 23 },
    { id: 4, nome: 'Ações Educativas', previsto: 96, realizado: 92 },
    { id: 5, nome: 'Programas de Formação', previsto: 6, realizado: 6 },
    { id: 6, nome: 'Concertos e Apresentações', previsto: 36, realizado: 34 },
  ];

  // Lista de públicos disponíveis da planilha
  const publicosDisponiveis = [
    { id: 1, tipo: 'Público Geral', valor: 127845 },
    { id: 2, tipo: 'Público Educativo', valor: 34520 },
    { id: 3, tipo: 'Público de Cursos', valor: 8432 },
    { id: 4, tipo: 'Público Online', valor: 45230 },
    { id: 5, tipo: 'Público de Eventos', valor: 23100 },
  ];

  const [mensuracoesSelecionadas, setMensuracoesSelecionadas] = useState([1, 2, 4]);
  const [publicosSelecionados, setPublicosSelecionados] = useState([1, 2, 3]);

  const [mostrarSelecionarMensuracao, setMostrarSelecionarMensuracao] = useState(false);
  const [mostrarSelecionarPublico, setMostrarSelecionarPublico] = useState(false);

  const adicionarMensuracao = (id: number) => {
    if (!mensuracoesSelecionadas.includes(id)) {
      setMensuracoesSelecionadas([...mensuracoesSelecionadas, id]);
    }
    setMostrarSelecionarMensuracao(false);
  };

  const removerMensuracao = (id: number) => {
    setMensuracoesSelecionadas(mensuracoesSelecionadas.filter(m => m !== id));
  };

  const adicionarPublico = (id: number) => {
    if (!publicosSelecionados.includes(id)) {
      setPublicosSelecionados([...publicosSelecionados, id]);
    }
    setMostrarSelecionarPublico(false);
  };

  const removerPublico = (id: number) => {
    setPublicosSelecionados(publicosSelecionados.filter(p => p !== id));
  };

  const mensuracoesFiltradas = mensuracoesMapa.filter(m => mensuracoesSelecionadas.includes(m.id));
  const publicosFiltrados = publicosDisponiveis.filter(p => publicosSelecionados.includes(p.id));

  const mensuracoesDiponiveis = mensuracoesMapa.filter(m => !mensuracoesSelecionadas.includes(m.id));
  const publicosDisponiveisParaAdicionar = publicosDisponiveis.filter(p => !publicosSelecionados.includes(p.id));

  return (
    <section className="space-y-6">
      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-gray-900 text-lg font-semibold">Resultados Finalísticos</h2>
          <div className="flex items-center gap-2 text-gray-600 bg-gray-100 px-4 py-2 rounded-md">
            <Info className="w-4 h-4" />
            <span className="text-sm">Dados da MaPA e Planilha de Público</span>
          </div>
        </div>

      {/* Mensurações Selecionadas */}
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-gray-900 mb-1 font-semibold">Mensurações da MaPA</h3>
            <p className="text-gray-600 text-sm">Selecione as ações que deseja apresentar</p>
          </div>
          <button
            onClick={() => setMostrarSelecionarMensuracao(!mostrarSelecionarMensuracao)}
            className="flex items-center gap-2 px-4 py-2 bg-[#E30613] text-white rounded-md hover:bg-[#c00511] transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Adicionar Mensuração
          </button>
        </div>

        {/* Dropdown de seleção */}
        {mostrarSelecionarMensuracao && mensuracoesDiponiveis.length > 0 && (
          <div className="mb-4 p-4 bg-white border border-gray-300 rounded-md">
            <label className="block text-gray-700 mb-2 text-sm font-medium">Selecione uma mensuração:</label>
            <div className="relative">
              <select
                onChange={(e) => adicionarMensuracao(Number(e.target.value))}
                defaultValue=""
                className="w-full appearance-none px-4 py-3 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-[#E30613] cursor-pointer bg-white"
              >
                <option value="" disabled>Escolha uma mensuração...</option>
                {mensuracoesDiponiveis.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nome}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>
        )}

        {/* Lista de mensurações selecionadas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mensuracoesFiltradas.map((mensuracao) => {
            const percentual = (mensuracao.realizado / mensuracao.previsto) * 100;
            
            return (
              <div
                key={mensuracao.id}
                className="bg-white rounded-lg p-4 border border-gray-300 relative hover:border-gray-400 transition-colors"
              >
                <button
                  onClick={() => removerMensuracao(mensuracao.id)}
                  className="absolute top-2 right-2 p-1 text-gray-500 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <h4 className="text-gray-900 mb-4 pr-6 font-medium text-sm">
                  {mensuracao.nome}
                </h4>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Previsto</span>
                    <span className="text-gray-900 font-semibold">{mensuracao.previsto}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Realizado</span>
                    <span className="text-[#E30613] font-semibold">{mensuracao.realizado}</span>
                  </div>
                  
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-600 text-sm">Alcance</span>
                      <span className={`font-semibold text-sm ${
                        percentual >= 75 ? 'text-[#E30613]' : 'text-gray-600'
                      }`}>
                        {percentual.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex-1 bg-gray-300 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          percentual >= 75 ? 'bg-[#E30613]' : 'bg-gray-500'
                        }`}
                        style={{ width: `${Math.min(percentual, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {mensuracoesFiltradas.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">
            Nenhuma mensuração selecionada. Clique em "Adicionar Mensuração" para começar.
          </div>
        )}
      </div>
      </div>

      {/* Dados de Público */}
      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-gray-900 mb-1 font-semibold\">Dados de Público</h3>
            <p className="text-gray-600 text-sm">Público anual por categoria</p>
          </div>
          <button
            onClick={() => setMostrarSelecionarPublico(!mostrarSelecionarPublico)}
            className="flex items-center gap-2 px-4 py-2 bg-[#E30613] text-white rounded-md hover:bg-[#c00511] transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Adicionar Público
          </button>
        </div>

        {/* Dropdown de seleção */}
        {mostrarSelecionarPublico && publicosDisponiveisParaAdicionar.length > 0 && (
          <div className="mb-4 p-4 bg-white border border-gray-300 rounded-md">
            <label className="block text-gray-700 mb-2 text-sm font-medium">Selecione um tipo de público:</label>
            <div className="relative">
              <select
                onChange={(e) => adicionarPublico(Number(e.target.value))}
                defaultValue=""
                className="w-full appearance-none px-4 py-3 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-[#E30613] cursor-pointer bg-white"
              >
                <option value="" disabled>Escolha um tipo de público...</option>
                {publicosDisponiveisParaAdicionar.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.tipo}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>
        )}

        {/* Lista de públicos selecionados */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {publicosFiltrados.map((publico) => (
            <div
              key={publico.id}
              className="bg-gray-50 rounded-lg p-5 border border-gray-300 relative hover:border-gray-400 transition-colors"
            >
              <button
                onClick={() => removerPublico(publico.id)}
                className="absolute top-2 right-2 p-1 text-gray-500 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h4 className="text-gray-900 mb-3 pr-6 font-medium text-sm">
                {publico.tipo}
              </h4>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl text-[#E30613] font-bold">
                  {publico.valor.toLocaleString('pt-BR')}
                </span>
              </div>
              <p className="text-gray-600 mt-1 text-sm">visitantes no ano</p>
            </div>
          ))}
        </div>

        {publicosFiltrados.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">
            Nenhum tipo de público selecionado. Clique em "Adicionar Público" para começar.
          </div>
        )}
      </div>
    </section>
  );
}

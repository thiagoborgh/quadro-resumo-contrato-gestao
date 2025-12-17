import { useState } from 'react';
import { Edit3, Plus, X, ChevronDown, AlertCircle, CheckCircle, Info } from 'lucide-react';

interface PreenchimentosOSProps {
  profile: string;
}

export function PreenchimentosOS({ profile }: PreenchimentosOSProps) {
  const [editMode, setEditMode] = useState(false);
  const [metasCumpridas, setMetasCumpridas] = useState('');
  const [metasNaoCumpridas, setMetasNaoCumpridas] = useState('');
  const [monitoramento, setMonitoramento] = useState('');
  const [pesquisas, setPesquisas] = useState('');
  const [parcerias, setParcerias] = useState([
    { descricao: 'Parceria com Secretaria de Cultura para eventos conjuntos', osParceira: 'Fundação Arte e Cultura' },
  ]);
  const [novaParceria, setNovaParceria] = useState({ descricao: '', osParceira: '' });
  const [mostrarFormParceria, setMostrarFormParceria] = useState(false);

  const MAX_CHARS = 100;

  const organizacoesParceiras = [
    'Fundação Arte e Cultura',
    'Associação Museu Histórico',
    'Centro de Desenvolvimento Social',
    'Instituto de Educação Popular',
  ];

  const adicionarParceria = () => {
    if (novaParceria.descricao && novaParceria.osParceira) {
      setParcerias([...parcerias, novaParceria]);
      setNovaParceria({ descricao: '', osParceira: '' });
      setMostrarFormParceria(false);
    }
  };

  const removerParceria = (index: number) => {
    setParcerias(parcerias.filter((_, i) => i !== index));
  };

  const isEditavel = profile === 'OS' || profile === 'Governança';

  // Verificar campos obrigatórios
  const camposPendentes = [];
  if (!metasCumpridas) camposPendentes.push('Metas Pendentes Cumpridas');
  if (!metasNaoCumpridas) camposPendentes.push('Metas Pendentes Não Cumpridas');
  if (!monitoramento) camposPendentes.push('Monitoramento Qualitativo');
  if (!pesquisas) camposPendentes.push('Pesquisas Realizadas');

  const getCharCount = (text: string) => text.length;
  const getRemainingChars = (text: string) => MAX_CHARS - text.length;

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900">Preenchimentos da OS</h2>
          <p className="text-gray-600">Campos de preenchimento manual pela Organização Social</p>
        </div>
        {isEditavel && (
          <button
            onClick={() => setEditMode(!editMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              editMode
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            {editMode ? 'Concluir Edição' : 'Editar'}
          </button>
        )}
      </div>

      {/* Indicador de campos pendentes */}
      {camposPendentes.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-amber-900 mb-2">Campos Obrigatórios Pendentes</h4>
              <ul className="list-disc list-inside text-amber-800 space-y-1">
                {camposPendentes.map((campo, index) => (
                  <li key={index}>{campo}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 space-y-6">
        {/* Banner de edição */}
        {editMode && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
            <Edit3 className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-blue-900">
                Modo de edição ativo. Preencha os campos abaixo e clique em "Concluir Edição" para salvar.
              </p>
              <p className="text-blue-700 text-xs mt-1">
                Limite de {MAX_CHARS} caracteres por campo de texto livre.
              </p>
            </div>
          </div>
        )}

        {/* Legenda de campos */}
        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span className="text-gray-700">Campo Obrigatório</span>
          </div>
          <div className="flex items-center gap-2">
            <Edit3 className="w-3 h-3 text-gray-500" />
            <span className="text-gray-700">Preenchimento Manual</span>
          </div>
        </div>

        {/* Metas Pendentes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2">
              Metas Pendentes Cumpridas
              <span className="text-red-500">*</span>
              {!metasCumpridas && (
                <AlertCircle className="w-4 h-4 text-amber-500" />
              )}
              {metasCumpridas && (
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              )}
            </label>
            <input
              type="text"
              maxLength={MAX_CHARS}
              value={metasCumpridas}
              onChange={(e) => setMetasCumpridas(e.target.value)}
              disabled={!editMode}
              placeholder="Ex: 23"
              className={`w-full px-4 py-3 border rounded-lg ${
                editMode
                  ? !metasCumpridas
                    ? 'border-amber-300 bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500'
                    : 'border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                  : 'border-gray-200 bg-gray-50 text-gray-700'
              }`}
            />
            {editMode && (
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-500">
                  {getCharCount(metasCumpridas)}/{MAX_CHARS} caracteres
                </span>
                <span className={`text-xs ${
                  getRemainingChars(metasCumpridas) < 20 ? 'text-amber-600' : 'text-gray-500'
                }`}>
                  {getRemainingChars(metasCumpridas)} restantes
                </span>
              </div>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2">
              Metas Pendentes Não Cumpridas
              <span className="text-red-500">*</span>
              {!metasNaoCumpridas && (
                <AlertCircle className="w-4 h-4 text-amber-500" />
              )}
              {metasNaoCumpridas && (
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              )}
            </label>
            <input
              type="text"
              maxLength={MAX_CHARS}
              value={metasNaoCumpridas}
              onChange={(e) => setMetasNaoCumpridas(e.target.value)}
              disabled={!editMode}
              placeholder="Ex: 5"
              className={`w-full px-4 py-3 border rounded-lg ${
                editMode
                  ? !metasNaoCumpridas
                    ? 'border-amber-300 bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500'
                    : 'border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                  : 'border-gray-200 bg-gray-50 text-gray-700'
              }`}
            />
            {editMode && (
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-500">
                  {getCharCount(metasNaoCumpridas)}/{MAX_CHARS} caracteres
                </span>
                <span className={`text-xs ${
                  getRemainingChars(metasNaoCumpridas) < 20 ? 'text-amber-600' : 'text-gray-500'
                }`}>
                  {getRemainingChars(metasNaoCumpridas)} restantes
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Monitoramento Qualitativo */}
        <div>
          <label className="flex items-center gap-2 text-gray-700 mb-2">
            Monitoramento Qualitativo
            <span className="text-red-500">*</span>
            {!monitoramento && (
              <AlertCircle className="w-4 h-4 text-amber-500" />
            )}
            {monitoramento && (
              <CheckCircle className="w-4 h-4 text-emerald-500" />
            )}
          </label>
          <textarea
            maxLength={MAX_CHARS}
            value={monitoramento}
            onChange={(e) => setMonitoramento(e.target.value)}
            disabled={!editMode}
            rows={3}
            placeholder="Descreva o monitoramento qualitativo realizado..."
            className={`w-full px-4 py-3 border rounded-lg resize-none ${
              editMode
                ? !monitoramento
                  ? 'border-amber-300 bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500'
                  : 'border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                : 'border-gray-200 bg-gray-50 text-gray-700'
            }`}
          />
          {editMode && (
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-500">
                {getCharCount(monitoramento)}/{MAX_CHARS} caracteres
              </span>
              <span className={`text-xs ${
                getRemainingChars(monitoramento) < 20 ? 'text-amber-600' : 'text-gray-500'
              }`}>
                {getRemainingChars(monitoramento)} restantes
              </span>
            </div>
          )}
        </div>

        {/* Pesquisas Realizadas */}
        <div>
          <label className="flex items-center gap-2 text-gray-700 mb-2">
            Pesquisas Realizadas
            <span className="text-red-500">*</span>
            {!pesquisas && (
              <AlertCircle className="w-4 h-4 text-amber-500" />
            )}
            {pesquisas && (
              <CheckCircle className="w-4 h-4 text-emerald-500" />
            )}
          </label>
          <input
            type="text"
            maxLength={MAX_CHARS}
            value={pesquisas}
            onChange={(e) => setPesquisas(e.target.value)}
            disabled={!editMode}
            placeholder="Ex: 12"
            className={`w-full px-4 py-3 border rounded-lg ${
              editMode
                ? !pesquisas
                  ? 'border-amber-300 bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500'
                  : 'border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                : 'border-gray-200 bg-gray-50 text-gray-700'
            }`}
          />
          {editMode && (
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-500">
                {getCharCount(pesquisas)}/{MAX_CHARS} caracteres
              </span>
              <span className={`text-xs ${
                getRemainingChars(pesquisas) < 20 ? 'text-amber-600' : 'text-gray-500'
              }`}>
                {getRemainingChars(pesquisas)} restantes
              </span>
            </div>
          )}
        </div>

        {/* Parcerias Realizadas */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="flex items-center gap-2 text-gray-700">
              Parcerias Realizadas (OS e outras instituições)
              <Info className="w-4 h-4 text-gray-400" />
            </label>
            {editMode && (
              <button
                onClick={() => setMostrarFormParceria(true)}
                className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Adicionar Parceria
              </button>
            )}
          </div>

          <div className="space-y-3">
            {parcerias.map((parceria, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 flex items-start justify-between"
              >
                <div className="flex-1">
                  <p className="text-gray-900 mb-2">
                    {parceria.descricao}
                  </p>
                  <p className="text-gray-600">
                    <span className="text-gray-700">OS Parceira:</span> {parceria.osParceira}
                  </p>
                </div>
                {editMode && (
                  <button
                    onClick={() => removerParceria(index)}
                    className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {parcerias.length === 0 && (
            <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
              Nenhuma parceria cadastrada
            </div>
          )}

          {/* Formulário de Nova Parceria */}
          {mostrarFormParceria && editMode && (
            <div className="mt-4 p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
              <h4 className="text-gray-900 mb-4">Nova Parceria</h4>
              
              <div className="space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2">
                    Descrição da Parceria
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    maxLength={MAX_CHARS}
                    value={novaParceria.descricao}
                    onChange={(e) =>
                      setNovaParceria({ ...novaParceria, descricao: e.target.value })
                    }
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Descreva a parceria realizada..."
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-500">
                      {getCharCount(novaParceria.descricao)}/{MAX_CHARS} caracteres
                    </span>
                    <span className={`text-xs ${
                      getRemainingChars(novaParceria.descricao) < 20 ? 'text-amber-600' : 'text-gray-500'
                    }`}>
                      {getRemainingChars(novaParceria.descricao)} restantes
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    OS Parceira <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={novaParceria.osParceira}
                      onChange={(e) =>
                        setNovaParceira({ ...novaParceria, osParceira: e.target.value })
                      }
                      className="w-full appearance-none px-4 py-3 border border-gray-300 rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer bg-white"
                    >
                      <option value="">Selecione uma organização</option>
                      {organizacoesParceiras.map((org) => (
                        <option key={org} value={org}>
                          {org}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={adicionarParceria}
                    disabled={!novaParceria.descricao || !novaParceria.osParceira}
                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Adicionar
                  </button>
                  <button
                    onClick={() => {
                      setMostrarFormParceria(false);
                      setNovaParceria({ descricao: '', osParceira: '' });
                    }}
                    className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

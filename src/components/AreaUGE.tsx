import { useState } from 'react';
import { Edit3, Info, CheckCircle } from 'lucide-react';

export function AreaUGE() {
  const [editMode, setEditMode] = useState(false);
  const [acoesAcompanhamento, setAcoesAcompanhamento] = useState('');
  const [observacoes, setObservacoes] = useState('');

  const MAX_CHARS = 500;

  const getCharCount = (text: string) => text.length;
  const getRemainingChars = (text: string) => MAX_CHARS - text.length;

  return (
    <section className="bg-white rounded-lg p-6 border border-gray-200 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900 text-lg font-semibold">Área da UGE</h2>
          <p className="text-gray-600 text-sm">
            Seção exclusiva para validação e observações da Unidade de Gestão Estratégica
          </p>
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
          {editMode ? 'Concluir Edição' : 'Editar'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Banner de edição */}
        {editMode && (
          <div className="bg-gray-100 border border-gray-300 rounded-md p-4 flex items-center gap-3">
            <Edit3 className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-gray-700 text-sm">
                Modo de edição ativo. Preencha os campos abaixo e clique em "Concluir Edição" para salvar.
              </p>
            </div>
          </div>
        )}

        {/* Campos Editáveis */}
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 space-y-6">
          {/* Ações de Acompanhamento */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2">
              Ações de Acompanhamento
              {acoesAcompanhamento && (
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              )}
            </label>
            <textarea
              maxLength={MAX_CHARS}
              value={acoesAcompanhamento}
              onChange={(e) => setAcoesAcompanhamento(e.target.value)}
              disabled={!editMode}
              rows={5}
              className={`w-full px-4 py-3 border rounded-lg resize-none ${
                editMode
                  ? 'border-purple-300 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500'
                  : 'border-gray-200 bg-gray-50 text-gray-700'
              }`}
              placeholder="Descreva as ações de acompanhamento realizadas pela UGE..."
            />
            {editMode && (
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-500">
                  {getCharCount(acoesAcompanhamento)}/{MAX_CHARS} caracteres
                </span>
                <span className={`text-xs ${
                  getRemainingChars(acoesAcompanhamento) < 50 ? 'text-amber-600' : 'text-gray-500'
                }`}>
                  {getRemainingChars(acoesAcompanhamento)} restantes
                </span>
              </div>
            )}
          </div>

          {/* Observações */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2">
              Observações da UGE
              {observacoes && (
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              )}
            </label>
            <textarea
              maxLength={MAX_CHARS}
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              disabled={!editMode}
              rows={5}
              className={`w-full px-4 py-3 border rounded-lg resize-none ${
                editMode
                  ? 'border-purple-300 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500'
                  : 'border-gray-200 bg-gray-50 text-gray-700'
              }`}
              placeholder="Adicione observações gerais sobre o desempenho da OS..."
            />
            {editMode && (
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-500">
                  {getCharCount(observacoes)}/{MAX_CHARS} caracteres
                </span>
                <span className={`text-xs ${
                  getRemainingChars(observacoes) < 50 ? 'text-amber-600' : 'text-gray-500'
                }`}>
                  {getRemainingChars(observacoes)} restantes
                </span>
              </div>
            )}
          </div>

          {/* Informações Adicionais */}
          <div className="bg-purple-50 rounded-lg p-4">
            <h4 className="text-purple-900 mb-2">
              Informações de Controle
            </h4>
            <div className="grid grid-cols-2 gap-4 text-purple-800">
              <div>
                <span className="text-purple-600">Última atualização:</span> 16/12/2024 14:32
              </div>
              <div>
                <span className="text-purple-600">Responsável:</span> Maria Silva (UGE)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

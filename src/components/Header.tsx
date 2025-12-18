import { ChevronDown } from 'lucide-react';

interface HeaderProps {
  selectedOS: string;
  setSelectedOS: (os: string) => void;
  selectedYear: string;
  setSelectedYear: (year: string) => void;
  selectedProfile: string;
  setSelectedProfile: (profile: string) => void;
}

export function Header({
  selectedOS,
  setSelectedOS,
  selectedYear,
  setSelectedYear,
  selectedProfile,
  setSelectedProfile,
}: HeaderProps) {
  const organizacoes = [
    'Instituto Cultural Paulista',
    'Fundação Arte e Cultura',
    'Associação Museu Histórico',
    'Centro de Desenvolvimento Social',
  ];

  const anos = ['2024-2025', '2023-2024', '2022-2023'];
  const perfis = ['OS', 'UGE', 'Governança'];

  return (
    <header className="bg-black border-b border-gray-800 fixed top-0 left-0 right-0 z-50 shadow-md">
      {/* Top bar com logo do Governo de SP */}
      <div className="bg-black border-b border-gray-800">
        <div className="px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {/* Logo SP */}
              <div className="bg-white px-3 py-2 rounded flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-6 bg-[#E30613]"></div>
                  <div className="w-2 h-6 bg-[#E30613]"></div>
                </div>
                <div className="flex flex-col text-[10px] font-bold leading-tight">
                  <span className="text-black">SÃO PAULO</span>
                  <span className="text-black">GOVERNO DO ESTADO</span>
                </div>
              </div>
              {/* Secretaria */}
              <div className="text-white text-sm font-medium border-l border-gray-700 pl-4">
                Secretaria da Cultura, Economia e Indústria Criativas
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white text-sm">SCEIC</span>
          </div>
        </div>
      </div>
      
      <div className="px-6">
        <div className="py-4">
          <h1 className="text-white mb-4 text-lg font-semibold">
            Quadro-Resumo do Contrato de Gestão
          </h1>
          
          <div className="flex flex-wrap gap-4">
            {/* Seleção de OS */}
            <div className="flex-1 min-w-[280px]">
              <label className="block text-gray-300 mb-2 text-sm font-medium">
                Organização Social
              </label>
              <div className="relative">
                <select
                  value={selectedOS}
                  onChange={(e) => setSelectedOS(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-700 rounded-md px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#E30613] focus:border-transparent cursor-pointer text-gray-900"
                >
                  {organizacoes.map((os) => (
                    <option key={os} value={os}>
                      {os}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Seleção de Ano */}
            <div className="w-[180px]">
              <label className="block text-gray-300 mb-2 text-sm font-medium">
                Período
              </label>
              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-700 rounded-md px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#E30613] focus:border-transparent cursor-pointer text-gray-900"
                >
                  {anos.map((ano) => (
                    <option key={ano} value={ano}>
                      {ano}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Seleção de Perfil */}
            <div className="w-[180px]">
              <label className="block text-gray-300 mb-2 text-sm font-medium">
                Perfil de Acesso
              </label>
              <div className="relative">
                <select
                  value={selectedProfile}
                  onChange={(e) => setSelectedProfile(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-700 rounded-md px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#E30613] focus:border-transparent cursor-pointer text-gray-900"
                >
                  {perfis.map((perfil) => (
                    <option key={perfil} value={perfil}>
                      {perfil}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

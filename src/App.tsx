import { useState } from 'react';
import { Header } from './components/Header';
import { StatusGeral } from './components/StatusGeral';
import { ResumoExecutivo } from './components/ResumoExecutivo';
import { MetasPrevistosRealizados } from './components/MetasPrevistosRealizados';
import { Historico } from './components/Historico';
import { ResultadosFinalisticos } from './components/ResultadosFinalisticos';
import { IndicadoresOperacionais } from './components/IndicadoresOperacionais';
import { RatificacaoMetas } from './components/RatificacaoMetas';
import { PreenchimentosOS } from './components/PreenchimentosOS';
import { AreaUGE } from './components/AreaUGE';

export default function App() {
  const [selectedOS, setSelectedOS] = useState('Instituto Cultural Paulista');
  const [selectedYear, setSelectedYear] = useState('2024-2025');
  const [selectedProfile, setSelectedProfile] = useState('OS');

  return (
    <div className="min-h-screen bg-gray-100">
      <Header
        selectedOS={selectedOS}
        setSelectedOS={setSelectedOS}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        selectedProfile={selectedProfile}
        setSelectedProfile={setSelectedProfile}
      />
      
      <main className="max-w-[1600px] mx-auto px-8 lg:px-12 py-6 space-y-6 mt-[140px]">
        {/* Status Geral - Visão rápida */}
        <StatusGeral />
        
        {/* Dados Automatizados - Visíveis para todos */}
        <ResumoExecutivo />
        <MetasPrevistosRealizados />
        <Historico selectedYear={selectedYear} />
        <ResultadosFinalisticos />
        <IndicadoresOperacionais />
        <RatificacaoMetas />
        
        {/* Área de Preenchimentos da OS - Visível para OS e Governança */}
        {(selectedProfile === 'OS' || selectedProfile === 'Governança') && (
          <PreenchimentosOS profile={selectedProfile} />
        )}
        
        {/* Área da UGE - Visível para UGE e Governança */}
        {(selectedProfile === 'UGE' || selectedProfile === 'Governança') && (
          <AreaUGE />
        )}
      </main>

      {/* Footer com informações */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-12 py-4">
          <div className="flex items-center justify-between text-gray-600 text-sm">
            <p>Quadro-Resumo do Contrato de Gestão - Dashboard Gerencial</p>
            <p>Última atualização: 16/12/2024</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
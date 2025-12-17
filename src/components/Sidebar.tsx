import { useState } from 'react';
import { ChevronDown, ChevronRight, Search, User, FileText, ClipboardList, Settings, Shield, BarChart3 } from 'lucide-react';

export function Sidebar() {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['contrato']);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const menuItems = [
    {
      id: 'cadastros',
      title: 'Cadastros Básicos',
      icon: <FileText className="w-4 h-4" />,
      subItems: [
        'Organizações Sociais',
        'Usuários',
        'Unidades',
        'Áreas de Atuação',
      ]
    },
    {
      id: 'contrato',
      title: 'Contrato de Gestão',
      icon: <ClipboardList className="w-4 h-4" />,
      subItems: [
        'Contratos Ativos',
        'Quadro-Resumo',
        'Plano de Trabalho',
        'Metas e Indicadores',
        'Execução Financeira',
        'Relatórios Mensais',
      ]
    },
    {
      id: 'governanca',
      title: 'Governança',
      icon: <Shield className="w-4 h-4" />,
      subItems: [
        'Aprovações Pendentes',
        'Auditoria',
        'Validações UGE',
        'Pareceres Técnicos',
      ]
    },
  ];

  const bottomMenuItems = [
    { title: 'Auditoria', icon: <Settings className="w-4 h-4" /> },
    { title: 'Relatórios', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      {/* Logo CULT SP */}
      <div className="bg-black p-4 flex items-center justify-center border-b border-gray-800">
        <div className="bg-white px-3 py-2 rounded flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2 h-6 bg-[#E30613]"></div>
            <div className="w-2 h-6 bg-[#E30613]"></div>
          </div>
          <div className="flex flex-col text-[10px] font-bold leading-tight">
            <span className="text-black">CULT</span>
            <span className="text-[#E30613]">SP</span>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E30613] flex items-center justify-center text-white font-semibold">
            TB
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">Thiago Borgueti</p>
            <p className="text-xs text-gray-500">Administrador</p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Pesquisar por módulos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E30613] focus:border-transparent"
          />
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto p-2">
        <div className="mb-2">
          <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Módulos
          </p>
        </div>

        {menuItems.map((menu) => (
          <div key={menu.id} className="mb-1">
            <button
              onClick={() => toggleMenu(menu.id)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              {menu.icon}
              <span className="flex-1 text-left font-medium">{menu.title}</span>
              {expandedMenus.includes(menu.id) ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
            
            {expandedMenus.includes(menu.id) && (
              <div className="ml-6 mt-1 space-y-1">
                {menu.subItems.map((subItem) => (
                  <button
                    key={subItem}
                    className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-[#E30613] hover:bg-red-50 rounded-md transition-colors"
                  >
                    {subItem}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom Menu Items */}
      <div className="border-t border-gray-200 p-2">
        {bottomMenuItems.map((item) => (
          <button
            key={item.title}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            {item.icon}
            <span className="font-medium">{item.title}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

import React from 'react';
import { 
  Palette, Type, Ruler, Circle, Layers, 
  Box, Code2, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useDesignStore } from '../../store/useDesignStore';

const navItems = [
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'typography', label: 'Typography', icon: Type },
  { id: 'spacing', label: 'Spacing', icon: Ruler },
  { id: 'radius', label: 'Radius', icon: Circle },
  { id: 'shadows', label: 'Shadows', icon: Layers },
  { id: 'components', label: 'Components', icon: Box },
  { id: 'tokens', label: 'Tokens', icon: Code2 },
];

export default function Sidebar() {
  const { activePanel, setActivePanel, sidebarCollapsed, toggleSidebar } = useDesignStore();
  
  return (
    <div className={`relative border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col transition-all duration-200 ${
      sidebarCollapsed ? 'w-12' : 'w-52'
    }`}>
      <div className="flex-1 py-2">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activePanel === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePanel(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-850'
              } ${sidebarCollapsed ? 'justify-center' : ''}`}
              title={sidebarCollapsed ? item.label : ''}
            >
              <Icon size={16} />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </div>
      
      <button
        onClick={toggleSidebar}
        className="p-2 border-t border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-850 transition-colors"
        title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </div>
  );
}
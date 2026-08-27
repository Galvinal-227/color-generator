import React from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import ColorPanel from '../editor/ColorPanel';
import TypographyPanel from '../editor/TypographyPanel';
import SpacingPanel from '../editor/SpacingPanel';
import RadiusPanel from '../editor/RadiusPanel';
import ShadowPanel from '../editor/ShadowPanel';
import ComponentPanel from '../editor/ComponentPanel';
import TokenPanel from '../editor/TokenPanel';
import LivePreview from '../preview/LivePreview';

export default function Workspace() {
  const { activePanel } = useDesignStore();
  
  const renderPanel = () => {
    switch (activePanel) {
      case 'colors': return <ColorPanel />;
      case 'typography': return <TypographyPanel />;
      case 'spacing': return <SpacingPanel />;
      case 'radius': return <RadiusPanel />;
      case 'shadows': return <ShadowPanel />;
      case 'components': return <ComponentPanel />;
      case 'tokens': return <TokenPanel />;
      default: return <ColorPanel />;
    }
  };
  
  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="w-[360px] border-r border-gray-200 dark:border-gray-800 overflow-y-auto bg-white dark:bg-gray-900 shrink-0">
        {renderPanel()}
      </div>
      <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-850">
        <LivePreview />
      </div>
    </div>
  );
}
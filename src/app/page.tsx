'use client';

import { useState } from 'react';
import Canvas from '@/components/Canvas';
import Toolbar from '@/components/Toolbar';
import { Tool } from '@/types';

export default function Home() {
  const [color, setColor] = useState('#000000');
  const [brushWidth, setBrushWidth] = useState(3);
  const [tool, setTool] = useState<Tool>('pen');
  const [clearTrigger, setClearTrigger] = useState(0);

  const handleClear = () => {
    setClearTrigger(prev => prev + 1);
  };

  return (
    <main className="w-screen h-screen overflow-hidden bg-white">
      <Toolbar
        color={color}
        setColor={setColor}
        brushWidth={brushWidth}
        setBrushWidth={setBrushWidth}
        tool={tool}
        setTool={setTool}
        onClear={handleClear}
      />
      <Canvas
        color={color}
        brushWidth={brushWidth}
        tool={tool}
        clearTrigger={clearTrigger}
      />
    </main>
  );
}
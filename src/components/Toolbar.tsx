'use client';

import { Tool } from '@/types';

interface ToolbarProps {
    color: string;
    setColor: (color: string) => void;
    brushWidth: number;
    setBrushWidth: (width: number) => void;
    tool: Tool;
    setTool: (tool: Tool) => void;
    onClear: () => void;
}

const COLORS = ['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'];

export default function Toolbar({
    color,
    setColor,
    brushWidth,
    setBrushWidth,
    tool,
    setTool,
    onClear
    }: ToolbarProps) {
    return (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-lg p-4 flex items-center gap-4 z-10">
        {/* Tool Selection */}
        <div className="flex gap-2">
            <button
            onClick={() => setTool('pen')}
            className={`px-4 py-2 rounded ${
                tool === 'pen' ? 'bg-blue-500 text-white' : 'bg-gray-200'
            }`}
            >
            ✏️ Pen
            </button>
            <button
            onClick={() => setTool('eraser')}
            className={`px-4 py-2 rounded ${
                tool === 'eraser' ? 'bg-blue-500 text-white' : 'bg-gray-200'
            }`}
            >
            🧹 Eraser
            </button>
        </div>

        {/* Color Picker */}
        {tool === 'pen' && (
            <div className="flex gap-2 items-center border-l pl-4">
            <span className="text-sm font-medium">Color:</span>
            {COLORS.map(c => (
                <button
                key={c}
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded-full border-2 ${
                    color === c ? 'border-gray-800' : 'border-gray-300'
                }`}
                style={{ backgroundColor: c }}
                />
            ))}
            </div>
        )}

        {/* Brush Width */}
        <div className="flex items-center gap-2 border-l pl-4">
            <span className="text-sm font-medium">Size:</span>
            <input
            type="range"
            min="1"
            max="20"
            value={brushWidth}
            onChange={(e) => setBrushWidth(Number(e.target.value))}
            className="w-24"
            />
            <span className="text-sm w-8">{brushWidth}</span>
        </div>

        {/* Clear Button */}
        <button
            onClick={onClear}
            className="ml-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
            Clear
        </button>
        </div>
    );
}
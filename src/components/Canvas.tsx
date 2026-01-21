'use client';

import { useRef, useEffect, useState } from 'react';
import { Point, DrawLine } from '@/types';

interface CanvasProps {
    color: string;
    brushWidth: number;
    tool: 'pen' | 'eraser';
    clearTrigger: number;
}

export default function Canvas({ color, brushWidth, tool, clearTrigger }: CanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [lines, setLines] = useState<DrawLine[]>([]);
    const [currentLine, setCurrentLine] = useState<Point[]>([]);

    // Set canvas size
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        redrawCanvas();
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        return () => window.removeEventListener('resize', resizeCanvas);
    }, []);

    // Redraw all lines when lines change
    useEffect(() => {
        redrawCanvas();
    }, [lines]);

    // Clear canvas trigger
    useEffect(() => {
        setLines([]);
        setCurrentLine([]);
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }, [clearTrigger]);

    const redrawCanvas = () => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!ctx || !canvas) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        lines.forEach(line => {
        if (line.points.length < 2) return;

        ctx.strokeStyle = line.color;
        ctx.lineWidth = line.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(line.points[0].x, line.points[0].y);

        for (let i = 1; i < line.points.length; i++) {
            ctx.lineTo(line.points[i].x, line.points[i].y);
        }

        ctx.stroke();
        });
    };

    const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>): Point => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };

        const rect = canvas.getBoundingClientRect();
        return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
        };
    };

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
        setIsDrawing(true);
        const point = getMousePos(e);
        setCurrentLine([point]);
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;

        const point = getMousePos(e);
        const newLine = [...currentLine, point];
        setCurrentLine(newLine);

        // Draw current line in real-time
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!ctx || currentLine.length === 0) return;

        const drawColor = tool === 'eraser' ? '#ffffff' : color;

        ctx.strokeStyle = drawColor;
        ctx.lineWidth = tool === 'eraser' ? brushWidth * 2 : brushWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(currentLine[currentLine.length - 1].x, currentLine[currentLine.length - 1].y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
    };

    const stopDrawing = () => {
        if (!isDrawing) return;
        
        setIsDrawing(false);
        
        if (currentLine.length > 0) {
        const drawColor = tool === 'eraser' ? '#ffffff' : color;
        const drawWidth = tool === 'eraser' ? brushWidth * 2 : brushWidth;
        
        setLines([...lines, { 
            points: currentLine, 
            color: drawColor, 
            width: drawWidth 
        }]);
        setCurrentLine([]);
        }
    };

    return (
        <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        className="cursor-crosshair"
        />
    );
}
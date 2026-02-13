import React, { useRef, useEffect, useState } from "react";

interface Point {
  x: number;
  y: number;
  pressure?: number;
}

interface DrawingCanvasProps {
  width: number;
  height: number;
  tool: "pen" | "highlighter" | "eraser" | "laser" | "text" | "shape" | "select";
  color: string;
  size: number;
  onDrawingChange?: () => void;
}

export function DrawingCanvas({
  width,
  height,
  tool,
  color,
  size,
  onDrawingChange
}: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPath, setCurrentPath] = useState<Point[]>([]);
  const [paths, setPaths] = useState<Array<{
    points: Point[];
    tool: string;
    color: string;
    size: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    // Set canvas resolution
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Redraw all paths
    ctx.clearRect(0, 0, width, height);
    paths.forEach(path => {
      drawPath(ctx, path.points, path.tool, path.color, path.size);
    });
  }, [width, height, paths]);

  const drawPath = (
    ctx: CanvasRenderingContext2D,
    points: Point[],
    pathTool: string,
    pathColor: string,
    pathSize: number
  ) => {
    if (points.length < 2) return;

    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (pathTool === "highlighter") {
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = pathSize * 3;
    } else if (pathTool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = pathSize * 2;
    } else if (pathTool === "laser") {
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = pathSize;
      ctx.strokeStyle = "#ff0000";
    } else {
      ctx.globalAlpha = 1;
      ctx.lineWidth = pathSize;
    }

    if (pathTool !== "eraser" && pathTool !== "laser") {
      ctx.strokeStyle = pathColor;
    }

    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const pressure = points[i].pressure || 1;
      ctx.lineWidth = pathSize * pressure;
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();

    // Reset context
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  };

  const getPoint = (e: React.MouseEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      pressure: 1
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const isDrawingTool = ["pen", "highlighter", "eraser", "laser"].includes(tool);
    if (!isDrawingTool) return;

    setIsDrawing(true);
    const point = getPoint(e);
    setCurrentPath([point]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const point = getPoint(e);
    const newPath = [...currentPath, point];
    setCurrentPath(newPath);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    drawPath(ctx, newPath, tool, color, size);
  };

  const handleMouseUp = () => {
    if (isDrawing && currentPath.length > 0) {
      setPaths([...paths, { points: currentPath, tool, color, size }]);
      onDrawingChange?.();
    }
    setIsDrawing(false);
    setCurrentPath([]);
  };

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 cursor-crosshair"
      style={{ width: `${width}px`, height: `${height}px` }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    />
  );
}
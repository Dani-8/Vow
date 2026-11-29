import React, { useState } from 'react';

export function useCanvasViewport() {
  const [zoom, setZoom] = useState(1);
  const [isPanMode, setIsPanMode] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });

  const zoomIn = () => setZoom((z) => Math.min(z + 0.15, 2));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.15, 0.5));
  const resetZoom = () => {
    setZoom(1);
    setPanOffset({ x: 0, y: 0 });
  };
  const togglePanMode = () => setIsPanMode((prev) => !prev);

  const handleStageMouseDown = (e: React.MouseEvent) => {
    if (isPanMode || e.button === 1) {
      e.preventDefault();
      const startX = e.clientX - panOffset.x;
      const startY = e.clientY - panOffset.y;

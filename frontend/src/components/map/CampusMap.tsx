import React, { useState, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import MapControls from './MapControls';
import MapLegend from './MapLegend';
import BuildingPopupCard from './BuildingPopupCard';

const CampusMap: React.FC = () => {
  const {
    locations,
    selectedLocation,
    setSelectedLocation,
    startLocation,
    destinationLocation,
    routeResult,
    userPosition,
    travelMode,
  } = useNavigation();

  const [zoom, setZoom] = useState<number>(1.0);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showGraphEdges, setShowGraphEdges] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target instanceof SVGElement && e.target.getAttribute('data-clickable') === 'true') return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.25, 2.5));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.25, 0.6));
  const handleReset = () => { setZoom(1.0); setPan({ x: 0, y: 0 }); };

  const handleRecenterUser = () => {
    setZoom(1.4);
    const targetX = startLocation ? startLocation.x : userPosition.x;
    const targetY = startLocation ? startLocation.y : userPosition.y;
    setPan({ x: 500 - targetX * 1.4, y: 350 - targetY * 1.4 });
  };

  const routePointsString = routeResult
    ? routeResult.path.map((node) => `${node.x},${node.y}`).join(' ')
    : '';

  const getRouteStrokeColor = () => {
    switch (travelMode) {
      case 'wheelchair': return '#10b981';
      case 'cycling': return '#f59e0b';
      case 'driving': return '#06b6d4';
      default: return '#6366f1';
    }
  };

  // Coordinates of active start location marker
  const activeUserX = userPosition.x || startLocation?.x || 250;
  const activeUserY = userPosition.y || startLocation?.y || 200;

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      className={`relative w-full h-[650px] lg:h-[720px] rounded-3xl overflow-hidden glass-panel border border-slate-800 shadow-2xl select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <MapControls
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
        onRecenterUser={handleRecenterUser}
        showGraphEdges={showGraphEdges}
        onToggleGraphEdges={() => setShowGraphEdges(!showGraphEdges)}
      />

      <MapLegend />

      <svg
        viewBox="0 0 1000 850"
        className="w-full h-full transition-transform duration-75 ease-out"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '50% 50%',
        }}
      >
        <rect width="1000" height="850" fill="#0b1120" />

        {/* Main Road Network */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M 480 60 L 480 780" />
          <path d="M 80 440 L 920 440" />
          <path d="M 350 150 L 220 320 L 140 440 L 180 600 L 140 720" />
          <path d="M 720 320 L 620 440 L 750 580 L 820 420" />
        </g>

        {/* Dynamic Route Polyline */}
        {routeResult && (
          <g>
            <polyline
              points={routePointsString}
              fill="none"
              stroke={getRouteStrokeColor()}
              strokeWidth="10"
              strokeOpacity="0.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={routePointsString}
              fill="none"
              stroke={getRouteStrokeColor()}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10 5"
            />
            {routeResult.path.map((node, idx) => (
              <circle key={idx} cx={node.x} cy={node.y} r="5" fill="#ffffff" stroke={getRouteStrokeColor()} strokeWidth="2" />
            ))}
          </g>
        )}

        {/* Building Pin Footprints */}
        {locations.map((loc) => {
          const isSelected = selectedLocation?.id === loc.id;
          const isStart = startLocation?.id === loc.id;
          const isEnd = destinationLocation?.id === loc.id;

          return (
            <g
              key={loc.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedLocation(loc);
              }}
              className="cursor-pointer group"
            >
              <rect
                x={loc.x - 28}
                y={loc.y - 18}
                width="56"
                height="36"
                rx="8"
                data-clickable="true"
                fill={isStart ? 'rgba(16, 185, 129, 0.4)' : isEnd ? 'rgba(239, 68, 68, 0.4)' : isSelected ? 'rgba(99, 102, 241, 0.6)' : 'rgba(30, 41, 59, 0.8)'}
                stroke={isStart ? '#10b981' : isEnd ? '#ef4444' : '#6366f1'}
                strokeWidth={isStart || isEnd ? '2.5' : '1.5'}
              />

              <text
                x={loc.x}
                y={loc.y + 4}
                textAnchor="middle"
                fontSize="10"
                fontWeight="bold"
                fill="#ffffff"
                className="pointer-events-none font-outfit"
              >
                {loc.shortCode}
              </text>

              {/* Start (A) Badge */}
              {isStart && (
                <g transform={`translate(${loc.x}, ${loc.y - 28})`}>
                  <circle r="10" fill="#10b981" />
                  <text y="3" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#ffffff">A</text>
                </g>
              )}

              {/* End (B) Badge */}
              {isEnd && (
                <g transform={`translate(${loc.x}, ${loc.y - 28})`}>
                  <circle r="10" fill="#ef4444" />
                  <text y="3" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#ffffff">B</text>
                </g>
              )}
            </g>
          );
        })}

        {/* User Location Pulse Marker */}
        <g transform={`translate(${activeUserX}, ${activeUserY})`}>
          <circle r="16" fill="rgba(99, 102, 241, 0.3)" className="animate-map-pulse" />
          <circle r="9" fill="#4f46e5" stroke="#ffffff" strokeWidth="2.5" />
          <circle r="3" fill="#ffffff" />
        </g>
      </svg>

      {selectedLocation && (
        <BuildingPopupCard location={selectedLocation} onClose={() => setSelectedLocation(null)} />
      )}
    </div>
  );
};

export default CampusMap;

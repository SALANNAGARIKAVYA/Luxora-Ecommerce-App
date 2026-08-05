import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Order } from '../types';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Navigation,
  ShieldCheck,
  MapPin,
  Clock,
  Truck,
  Plane,
  Compass,
  Layers,
  Info,
} from 'lucide-react';

interface D3CarrierMapProps {
  order: Order;
  onSelectWaypoint?: (waypointName: string) => void;
}

interface Waypoint {
  id: string;
  name: string;
  type: 'origin' | 'hub' | 'destination';
  coords: [number, number]; // [xPercent, yPercent] normalized 0-100
  city: string;
  country: string;
  status: string;
  time: string;
  details: string;
  temperature?: string;
  sealNumber?: string;
}

export const D3CarrierMap: React.FC<D3CarrierMapProps> = ({ order }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedWaypoint, setSelectedWaypoint] = useState<Waypoint | null>(null);
  const [mapMode, setMapMode] = useState<'vector' | 'satellite'>('vector');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [dimensions, setDimensions] = useState({ width: 700, height: 280 });

  // Map progress (0 to 1) based on order status
  const getProgressByStatus = (status: string) => {
    switch (status) {
      case 'Placed':
        return 0.1;
      case 'Packed':
        return 0.3;
      case 'Shipped':
        return 0.65;
      case 'Out for Delivery':
        return 0.9;
      case 'Delivered':
        return 1.0;
      default:
        return 0.5;
    }
  };

  const progress = getProgressByStatus(order.status);

  // Derive origin based on product category or brand in the order
  const getOriginCity = () => {
    const firstItemTitle = order.items[0]?.product?.title?.toLowerCase() || '';
    if (firstItemTitle.includes('watch') || firstItemTitle.includes('chronograph')) {
      return { name: 'Milan Horology Atelier', city: 'Milan', country: 'Italy', coords: [15, 65] as [number, number] };
    } else if (firstItemTitle.includes('gown') || firstItemTitle.includes('silk') || firstItemTitle.includes('velvet')) {
      return { name: 'Paris Haute Couture House', city: 'Paris', country: 'France', coords: [18, 55] as [number, number] };
    } else if (firstItemTitle.includes('headphone') || firstItemTitle.includes('audio') || firstItemTitle.includes('book')) {
      return { name: 'Tokyo Spatial Tech Lab', city: 'Tokyo', country: 'Japan', coords: [20, 70] as [number, number] };
    }
    return { name: 'Geneva Atelier Hub', city: 'Geneva', country: 'Switzerland', coords: [15, 60] as [number, number] };
  };

  const originInfo = getOriginCity();
  const destCity = order.deliveryAddress?.city || 'New York';
  const destCountry = 'USA';

  // Define waypoints along the route
  const waypoints: Waypoint[] = [
    {
      id: 'wp-1',
      name: originInfo.name,
      type: 'origin',
      coords: originInfo.coords,
      city: originInfo.city,
      country: originInfo.country,
      status: 'Origin Dispatch Approved',
      time: '08:30 AM',
      details: 'Vault seal verified & 3DS escrow payment logged.',
      temperature: '19°C Climate Stable',
      sealNumber: 'VT-9021-X1',
    },
    {
      id: 'wp-2',
      name: 'Frankfurt Air Logistics Hub',
      type: 'hub',
      coords: [38, 40],
      city: 'Frankfurt',
      country: 'Germany',
      status: 'High-Speed Air Cargo Transit',
      time: '02:15 PM',
      details: 'Automated conveyor sorting & customs pre-clearance completed.',
      temperature: '18°C Controlled',
      sealNumber: 'VT-9021-X2',
    },
    {
      id: 'wp-3',
      name: 'JFK Customs Gateway Air Terminal',
      type: 'hub',
      coords: [68, 50],
      city: 'New York',
      country: 'USA',
      status: 'Customs Cleared & Handed to Local Courier',
      time: '07:45 PM',
      details: 'US Customs duty verified; loaded onto local temperature-shielded EV transport.',
      temperature: '20°C Vault Temp',
      sealNumber: 'VT-9021-X3',
    },
    {
      id: 'wp-4',
      name: `Client Residence (${destCity})`,
      type: 'destination',
      coords: [88, 62],
      city: destCity,
      country: destCountry,
      status: order.status === 'Delivered' ? 'Delivered with Signature' : 'Final Doorstep Arrival Point',
      time: order.estimatedDeliveryDate || 'Tomorrow 02:00 PM',
      details: `Scheduled for OTP delivery hand-off directly to ${order.deliveryAddress?.name || 'Client'}.`,
      temperature: '20°C Ambient',
      sealNumber: 'VT-9021-FINAL',
    },
  ];

  // Observe container dimensions for responsive SVG canvas sizing
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setDimensions({
            width: Math.max(320, entry.contentRect.width),
            height: 280,
          });
        }
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Render interactive D3 map
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous render

    const { width, height } = dimensions;

    // Root Group with Zoom Support
    const g = svg.append('g').attr('class', 'map-root-group');

    // Setup D3 Zoom behavior
    const zoomBehavior = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.8, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
        setZoomLevel(event.transform.k);
      });

    svg.call(zoomBehavior);

    // Map background grid lines
    const gridGroup = g.append('g').attr('class', 'grid-lines');

    // Horizontal latitude lines
    for (let y = 30; y < height; y += 40) {
      gridGroup
        .append('line')
        .attr('x1', 0)
        .attr('y1', y)
        .attr('x2', width)
        .attr('y2', y)
        .attr('stroke', mapMode === 'vector' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(217, 119, 6, 0.15)')
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '3,3');
    }

    // Vertical longitude lines
    for (let x = 40; x < width; x += 60) {
      gridGroup
        .append('line')
        .attr('x1', x)
        .attr('y1', 0)
        .attr('x2', x)
        .attr('y2', height)
        .attr('stroke', mapMode === 'vector' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(217, 119, 6, 0.15)')
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '3,3');
    }

    // Stylized continent background landmass blobs (Decorative D3 Paths)
    const continents = [
      'M 40,80 Q 90,60 160,90 T 220,160 T 120,220 Z', // Europe/Asia left
      'M 260,70 Q 340,50 420,100 T 500,180 T 360,220 Z', // Eurasia right
      'M 480,120 Q 560,90 640,140 T 680,240 T 520,250 Z', // Americas
    ];

    continents.forEach((pathD) => {
      gridGroup
        .append('path')
        .attr('d', pathD)
        .attr('fill', mapMode === 'vector' ? 'rgba(255, 255, 255, 0.025)' : 'rgba(180, 83, 9, 0.06)')
        .attr('stroke', mapMode === 'vector' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(217, 119, 6, 0.2)')
        .attr('stroke-width', 1);
    });

    // Convert waypoint percentage coordinates to actual SVG canvas pixels
    const points: [number, number][] = waypoints.map((wp) => [
      (wp.coords[0] / 100) * width,
      (wp.coords[1] / 100) * height,
    ]);

    // D3 Smooth Bezier Curve Path Generator
    const lineGenerator = d3
      .line<[number, number]>()
      .x((d) => d[0])
      .y((d) => d[1])
      .curve(d3.curveCatmullRom.alpha(0.5));

    const pathData = lineGenerator(points);

    // Draw total route background stroke (dashed unfulfilled portion)
    if (pathData) {
      g.append('path')
        .attr('d', pathData)
        .attr('fill', 'none')
        .attr('stroke', 'rgba(255, 255, 255, 0.15)')
        .attr('stroke-width', 3)
        .attr('stroke-dasharray', '6,6');

      // Create glowing active fulfillment path
      const activePath = g
        .append('path')
        .attr('id', 'active-transit-route')
        .attr('d', pathData)
        .attr('fill', 'none')
        .attr('stroke', '#f59e0b') // Amber primary
        .attr('stroke-width', 4.5)
        .attr('stroke-linecap', 'round')
        .attr('filter', 'drop-shadow(0px 0px 8px rgba(245, 158, 11, 0.6))');

      // Calculate stroke dashoffset for progress clipping
      const totalLength = (activePath.node() as SVGPathElement)?.getTotalLength() || 1000;
      activePath
        .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
        .attr('stroke-dashoffset', totalLength * (1 - progress))
        .transition()
        .duration(1200)
        .ease(d3.easeCubicOut)
        .attr('stroke-dashoffset', totalLength * (1 - progress));

      // Draw moving carrier particle along path
      const pointAtProgress = (activePath.node() as SVGPathElement)?.getPointAtLength(totalLength * progress);

      if (pointAtProgress) {
        // Glowing halo ring around courier
        g.append('circle')
          .attr('cx', pointAtProgress.x)
          .attr('cy', pointAtProgress.y)
          .attr('r', 16)
          .attr('fill', 'rgba(245, 158, 11, 0.2)')
          .attr('stroke', '#f59e0b')
          .attr('stroke-width', 1.5)
          .attr('class', 'animate-ping')
          .style('transform-origin', `${pointAtProgress.x}px ${pointAtProgress.y}px`);

        // Solid vehicle marker
        const carrierMarker = g
          .append('g')
          .attr('transform', `translate(${pointAtProgress.x}, ${pointAtProgress.y})`);

        carrierMarker
          .append('circle')
          .attr('r', 10)
          .attr('fill', '#f59e0b')
          .attr('stroke', '#ffffff')
          .attr('stroke-width', 2)
          .attr('filter', 'drop-shadow(0px 2px 6px rgba(0, 0, 0, 0.8))');

        // Directional pulse arrow or icon inside marker
        carrierMarker
          .append('circle')
          .attr('r', 4)
          .attr('fill', '#000000');
      }
    }

    // Draw Waypoint Nodes & Pulse Effects
    waypoints.forEach((wp, idx) => {
      const [px, py] = points[idx];
      const isReached = idx / (waypoints.length - 1) <= progress;
      const isSelected = selectedWaypoint?.id === wp.id;

      const nodeGroup = g
        .append('g')
        .attr('class', 'waypoint-node cursor-pointer')
        .attr('transform', `translate(${px}, ${py})`)
        .on('click', () => {
          setSelectedWaypoint(wp);
        });

      // Node base circle
      nodeGroup
        .append('circle')
        .attr('r', isSelected ? 11 : 8)
        .attr('fill', isReached ? '#10b981' : '#3f3f46') // Emerald if reached, zinc if upcoming
        .attr('stroke', isSelected ? '#f59e0b' : '#ffffff')
        .attr('stroke-width', isSelected ? 3 : 2)
        .attr('filter', 'drop-shadow(0px 2px 5px rgba(0,0,0,0.5))');

      // Inner icon or dot
      nodeGroup
        .append('circle')
        .attr('r', 3)
        .attr('fill', '#ffffff');

      // City Label
      nodeGroup
        .append('text')
        .text(wp.city)
        .attr('x', 0)
        .attr('y', py > height - 40 ? -14 : 22)
        .attr('text-anchor', 'middle')
        .attr('fill', isReached ? '#ffffff' : '#a1a1aa')
        .attr('font-size', '10px')
        .attr('font-weight', isSelected ? '700' : '600')
        .attr('letter-spacing', '0.5px');
    });
  }, [dimensions, progress, selectedWaypoint, mapMode, order]);

  return (
    <div className="space-y-3">
      {/* Map Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-bold uppercase text-[10px] tracking-wider border border-amber-500/30 flex items-center gap-1">
            <Compass className="w-3 h-3 text-amber-400" /> D3 GPS Vector Telemetry
          </span>
          <span className="text-zinc-400 text-[11px] font-mono">
            {order.trackingId} • Transit: {(progress * 100).toFixed(0)}%
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMapMode(mapMode === 'vector' ? 'satellite' : 'vector')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
              mapMode === 'satellite'
                ? 'bg-amber-500 text-zinc-950 border-amber-400'
                : 'bg-zinc-800 text-zinc-300 border-zinc-700 hover:text-white'
            }`}
          >
            {mapMode === 'vector' ? 'Vector Grid' : 'Satellite Radar'}
          </button>

          <button
            onClick={() => setSelectedWaypoint(waypoints[0])}
            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700 cursor-pointer"
            title="Reset Selected Waypoint"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* D3 Canvas Container */}
      <div
        ref={containerRef}
        className="relative w-full h-[280px] bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl group"
      >
        {/* SVG Render Element */}
        <svg
          ref={svgRef}
          width={dimensions.width}
          height={dimensions.height}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Live Distance & ETA HUD Overlay */}
        <div className="absolute top-3 left-3 pointer-events-none flex flex-col gap-1 bg-black/70 backdrop-blur-md p-3 rounded-xl border border-white/10 text-[11px] text-zinc-300">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Plane className="w-3.5 h-3.5 animate-pulse" />
            <span>Air Transit Route</span>
          </div>
          <div className="text-[10px] text-zinc-400">
            Carrier: <span className="text-white font-medium">FedEx Express Air</span>
          </div>
          <div className="text-[10px] text-zinc-400">
            Est. Speed: <span className="text-emerald-400 font-mono font-bold">520 mph (Cruising)</span>
          </div>
        </div>

        {/* Selected Waypoint Tooltip Popup */}
        {selectedWaypoint && (
          <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:max-w-xs bg-zinc-900/95 backdrop-blur-md border border-amber-500/40 p-3.5 rounded-xl text-xs space-y-1.5 shadow-2xl animate-fade-in z-20">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <span className="font-bold text-amber-400 flex items-center gap-1 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {selectedWaypoint.name}
              </span>
              <button
                onClick={() => setSelectedWaypoint(null)}
                className="text-zinc-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[11px] text-zinc-200 font-medium">{selectedWaypoint.status}</p>
            <p className="text-[10px] text-zinc-400 leading-relaxed">{selectedWaypoint.details}</p>

            <div className="grid grid-cols-2 gap-1 text-[9px] font-mono text-zinc-400 pt-1 border-t border-white/5">
              <div>Time: <span className="text-white">{selectedWaypoint.time}</span></div>
              <div>Temp: <span className="text-emerald-400">{selectedWaypoint.temperature}</span></div>
              <div className="col-span-2">Seal: <span className="text-amber-400">{selectedWaypoint.sealNumber}</span></div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Waypoint Cards Below Map */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {waypoints.map((wp, idx) => {
          const isReached = idx / (waypoints.length - 1) <= progress;
          const isSelected = selectedWaypoint?.id === wp.id;

          return (
            <button
              key={wp.id}
              onClick={() => setSelectedWaypoint(wp)}
              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-500 text-white'
                  : isReached
                  ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                  : 'bg-zinc-950/40 border-zinc-900 text-zinc-500'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                <span className={isReached ? 'text-emerald-400' : 'text-zinc-500'}>{wp.city}</span>
                <span className="text-zinc-500 font-mono">{wp.time}</span>
              </div>
              <p className="text-[11px] font-semibold text-zinc-200 line-clamp-1 mt-0.5">{wp.name}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

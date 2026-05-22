"use client";

import React, { useState, useEffect, Suspense } from "react";
import { generateProteinLikeCoordinates, Coordinates3D } from "../../lib/proteinVisualizationUtils";
import { getAminoAcidProperty } from "../../lib/aminoAcidProperties";
import { RotateCcw, Sparkles, Eye, AlertTriangle } from "lucide-react";
import * as THREE from "three";

// Dynamically import Canvas and R3F components to prevent SSR errors
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";

interface Protein3DViewerProps {
  aminoAcids: string[];
  changedResidueIndices?: number[];
  mutationType?: string;
  isMutatedView?: boolean;
}

export function Protein3DViewer({
  aminoAcids,
  changedResidueIndices = [],
  mutationType = "",
  isMutatedView = false,
}: Protein3DViewerProps) {
  const [mounted, setMounted] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);
  
  // UI control toggles
  const [showLabels, setShowLabels] = useState(true);
  const [colorMode, setColorMode] = useState<"category" | "monochrome">("category");
  const showHighlights = true;
  const [resetToggle, setResetToggle] = useState(0);

  // Capped at 80 amino acids for smooth GPU frames
  const visibleAAs = aminoAcids.slice(0, 80);
  const isCapped = aminoAcids.length > 80;

  // Check client mounting and WebGL support
  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      try {
        const canvas = document.createElement("canvas");
        const supportsWebGL = !!(
          window.WebGLRenderingContext &&
          (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
        );
        setWebglAvailable(supportsWebGL);
      } catch {
        setWebglAvailable(false);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const coordinates = generateProteinLikeCoordinates(
    visibleAAs,
    isMutatedView ? mutationType : "",
    changedResidueIndices
  );

  const isFrameshift = mutationType === "frameshift";

  // Pseudo-3D SVG fallback when WebGL is unavailable or loading
  const renderFallback = () => {
    return (
      <div className="w-full h-[400px] rounded-2xl border border-slate-800 bg-slate-950/80 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Floating background graphic */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M 50,150 Q 200,50 350,150 T 650,150 T 950,150"
              fill="none"
              stroke="#6366f1"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
          </svg>
        </div>

        <AlertTriangle className="w-10 h-10 text-amber-500/80 mb-2 animate-bounce" />
        <h3 className="font-bold text-slate-300 text-sm">3D WebGL Mode Loading / Unavailable</h3>
        <p className="text-xs text-slate-500 max-w-xs mt-1 text-center leading-normal mb-5">
          Rendering a high-fidelity 2D structural fold diagram instead. Drag or swipe is disabled in 2D mode.
        </p>

        {/* 2D structural fold drawing */}
        <div className="relative w-full max-w-lg h-44 bg-slate-900/40 border border-slate-850 rounded-xl flex items-center justify-center p-4">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150">
            {/* Draw backbone link line */}
            <path
              d={coordinates.map((c, i) => `${i === 0 ? "M" : "L"} ${60 + i * 45} ${80 + Math.sin(i * 1.5) * 35}`).join(" ")}
              fill="none"
              stroke={isFrameshift ? "#f59e0b" : "#6366f1"}
              strokeWidth="3.5"
              className="opacity-70"
            />

            {/* Draw residue nodes */}
            {visibleAAs.map((aa, idx) => {
              const prop = getAminoAcidProperty(aa);
              const x = 60 + idx * 45;
              const y = 80 + Math.sin(idx * 1.5) * 35;
              const isChanged = changedResidueIndices.includes(idx);
              const isFrameshifted = isFrameshift && isChanged;
              
              let fill = "#475569"; // fallback
              if (colorMode === "category") {
                if (prop.category === "nonpolar") fill = "#0ea5e9";
                else if (prop.category === "polar") fill = "#f59e0b";
                else if (prop.category === "acidic") fill = "#f43f5e";
                else if (prop.category === "basic") fill = "#8b5cf6";
                else if (prop.category === "stop") fill = "#e11d48";
              }

              if (showHighlights && isMutatedView && isChanged) {
                fill = isFrameshifted ? "#d97706" : "#6366f1";
              }

              return (
                <g key={idx} className="cursor-pointer">
                  <circle
                    cx={x}
                    cy={y}
                    r={isChanged && isMutatedView ? "14" : "11"}
                    fill={fill}
                    stroke={isChanged && isMutatedView ? "#ffffff" : "#0f172a"}
                    strokeWidth="2.5"
                    className="filter drop-shadow-md hover:scale-110 transition-transform"
                  />
                  {showLabels && (
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="7"
                      fontWeight="bold"
                      className="pointer-events-none uppercase font-sans"
                    >
                      {aa}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  };

  if (!mounted) return renderFallback();
  if (!webglAvailable) return renderFallback();

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 z-10 relative">
        <div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Protein Fold Visualizer (Interactive 3D View)
          </span>
          {isCapped && (
            <span className="text-[9px] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full inline-block mt-0.5">
              Performance Note: Showing first 80 amino acids only.
            </span>
          )}
        </div>

        {/* 3D Visualizer controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowLabels(!showLabels)}
            className={`px-2.5 py-1.5 rounded-lg border border-slate-700 text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
              showLabels ? "bg-indigo-600 text-white border-indigo-500" : "bg-slate-800 text-slate-300"
            }`}
          >
            <Eye className="w-3 h-3" />
            Labels
          </button>
          <button
            onClick={() => setColorMode(colorMode === "category" ? "monochrome" : "category")}
            className={`px-2.5 py-1.5 rounded-lg border border-slate-700 text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
              colorMode === "category" ? "bg-indigo-600 text-white border-indigo-500" : "bg-slate-800 text-slate-300"
            }`}
          >
            <Sparkles className="w-3 h-3" />
            {colorMode === "category" ? "Residue Colors" : "Monochrome"}
          </button>
          <button
            onClick={() => setResetToggle(resetToggle + 1)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Camera
          </button>
        </div>
      </div>

      {/* R3F Canvas Container */}
      <div className="w-full h-[400px] rounded-2xl bg-slate-950/80 border border-slate-850/50 shadow-inner relative overflow-hidden">
        <Suspense fallback={<div className="text-xs text-slate-500 p-8">Loading 3D Chamber...</div>}>
          <Canvas
            key={resetToggle}
            camera={{ position: [0, 5, 12], fov: 45 }}
            gl={{ antialias: true }}
            className="w-full h-full"
          >
            <ambientLight intensity={1.4} />
            <pointLight position={[10, 10, 10]} intensity={1.5} />
            <directionalLight position={[-10, 15, -10]} intensity={0.8} />

            {/* Orbit Camera controls */}
            <OrbitControls
              enableZoom={true}
              enablePan={true}
              minDistance={3}
              maxDistance={25}
              target={[0, coordinates.length > 0 ? (coordinates.length * 0.4) : 0, 0]}
            />

            {/* Render 3D chain path links (backbone tubes/cylinders) */}
            {coordinates.map((coord, idx) => {
              if (idx === coordinates.length - 1) return null;
              const nextCoord = coordinates[idx + 1];

              // Calculate distance and position vector for cylinder bonds
              const dx = nextCoord[0] - coord[0];
              const dy = nextCoord[1] - coord[1];
              const dz = nextCoord[2] - coord[2];
              const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

              const position: Coordinates3D = [
                coord[0] + dx / 2,
                coord[1] + dy / 2,
                coord[2] + dz / 2,
              ];

              const isChanged = changedResidueIndices.includes(idx);
              const isFrameshifted = isFrameshift && isChanged;
              
              // Color bonds
              let bondColor = "#475569"; // slate default
              if (isMutatedView && isChanged) {
                bondColor = isFrameshifted ? "#f59e0b" : "#6366f1";
              } else {
                bondColor = "#4f46e5"; // default purple bonds
              }

              return (
                <mesh key={`bond-${idx}`} position={position}>
                  <cylinderGeometry args={[0.07, 0.07, distance, 8]} />
                  <meshStandardMaterial color={bondColor} roughness={0.4} />
                  {/* Point bond upwards and orient along connection vector */}
                  <primitive
                    object={new THREE_Matrix_Aligner(coord, nextCoord) as object}
                  />
                </mesh>
              );
            })}

            {/* Render 3D Residue Spheres */}
            {coordinates.map((coord, idx) => {
              const aa = visibleAAs[idx];
              const prop = getAminoAcidProperty(aa);

              const isChanged = changedResidueIndices.includes(idx);
              const isFrameshifted = isFrameshift && isChanged;

              let color = prop.rgbColor;
              let sphereSize = 0.45;

              // Override colors for mutation highlights
              if (showHighlights && isMutatedView && isChanged) {
                color = isFrameshifted ? [0.95, 0.6, 0.1] : [0.38, 0.4, 0.95]; // Orange or Indigo
                sphereSize = 0.55; // Slightly larger for mutated site
              } else if (colorMode === "monochrome") {
                color = [0.4, 0.5, 0.6];
              }

              return (
                <mesh key={`residue-mesh-${idx}`} position={coord}>
                  <sphereGeometry args={[sphereSize, 32, 32]} />
                  <meshStandardMaterial
                    color={rgbToHex(color)}
                    roughness={0.15}
                    metalness={0.1}
                  />

                  {/* Inline HTML residue tag */}
                  {showLabels && (
                    <Html distanceFactor={8} position={[0, 0.75, 0]}>
                      <div
                        className={`
                          px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider select-none border whitespace-nowrap
                          ${
                            isMutatedView && isChanged
                              ? (isFrameshifted ? "bg-amber-600 border-amber-400 text-white" : "bg-indigo-600 border-indigo-400 text-white")
                              : "bg-slate-900/90 border-slate-700/80 text-slate-200"
                          }
                        `}
                      >
                        {aa}
                      </div>
                    </Html>
                  )}
                </mesh>
              );
            })}
          </Canvas>
        </Suspense>
      </div>
    </div>
  );
}

// Convert RGB array [r, g, b] (where each is 0 to 1) into hex representation
function rgbToHex(rgb: [number, number, number]): string {
  const r = Math.min(255, Math.max(0, Math.round(rgb[0] * 255)));
  const g = Math.min(255, Math.max(0, Math.round(rgb[1] * 255)));
  const b = Math.min(255, Math.max(0, Math.round(rgb[2] * 255)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// Inline helper to calculate Matrix orientations for cylinders without loading external complex three structures
class THREE_Matrix_Aligner extends THREE.Object3D {
  constructor(vstart: Coordinates3D, vend: Coordinates3D) {
    super();
    const pos = [
      vstart[0] + (vend[0] - vstart[0]) / 2,
      vstart[1] + (vend[1] - vstart[1]) / 2,
      vstart[2] + (vend[2] - vstart[2]) / 2,
    ];
    
    // Calculate rotation axis and angle
    const target = new THREE.Vector3(vend[0], vend[1], vend[2]);
    const source = new THREE.Vector3(vstart[0], vstart[1], vstart[2]);
    const direction = new THREE.Vector3().subVectors(target, source).normalize();
    
    const alignAxis = new THREE.Vector3(0, 1, 0);
    const rotationAxis = new THREE.Vector3().crossVectors(alignAxis, direction).normalize();
    const angle = Math.acos(alignAxis.dot(direction));
    
    const quaternion = new THREE.Quaternion().setFromAxisAngle(rotationAxis, angle);
    
    this.position.set(pos[0], pos[1], pos[2]);
    this.quaternion.copy(quaternion);
  }
}

export default Protein3DViewer;

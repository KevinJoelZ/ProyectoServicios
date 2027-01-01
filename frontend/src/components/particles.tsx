'use client';

import { useEffect, useRef, useState } from 'react';

interface Electron {
  angle: number;
  speed: number;
  orbitRadius: number;
  size: number;
  opacity: number;
}

interface Atom {
  x: number;
  y: number;
  vx: number;
  vy: number;
  protons: number;
  neutrons: number;
  electrons: Electron[];
  nucleusSize: number;
  opacity: number;
  color: 'green' | 'blue';
}

export function Particles() {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const atomsRef = useRef<Atom[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Crear átomo inicial
    const createAtom = (): Atom => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const speed = Math.random() * 0.3 + 0.1;
      const angle = Math.random() * Math.PI * 2;
      const protons = Math.floor(Math.random() * 3) + 1;
      const neutrons = Math.floor(Math.random() * 3) + 1;
      const electrons: Electron[] = [];
      const color: 'green' | 'blue' = Math.random() > 0.5 ? 'green' : 'blue';

      // Crear electrones orbitando
      const electronCount = protons;
      for (let i = 0; i < electronCount; i++) {
        electrons.push({
          angle: (Math.PI * 2 / electronCount) * i,
          speed: (Math.random() * 0.02 + 0.01) * (Math.random() > 0.5 ? 1 : -1),
          orbitRadius: 60 + Math.random() * 40,
          size: 4 + Math.random() * 3,
          opacity: Math.random() * 0.3 + 0.5,
        });
      }

      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        protons,
        neutrons,
        electrons,
        nucleusSize: 15 + (protons + neutrons) * 4,
        opacity: Math.random() * 0.3 + 0.4,
        color,
      };
    };

    // Inicializar átomos
    const atomCount = 15;
    for (let i = 0; i < atomCount; i++) {
      atomsRef.current.push(createAtom());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Actualizar y dibujar átomos
      atomsRef.current.forEach((atom) => {
        // Actualizar posición del átomo
        atom.x += atom.vx;
        atom.y += atom.vy;

        // Rebotar en bordes
        if (atom.x < 0 || atom.x > canvas.width) {
          atom.vx *= -1;
        }
        if (atom.y < 0 || atom.y > canvas.height) {
          atom.vy *= -1;
        }

        // Dibujar órbitas de electrones
        atom.electrons.forEach((electron) => {
          ctx.beginPath();
          ctx.ellipse(
            atom.x,
            atom.y,
            electron.orbitRadius,
            electron.orbitRadius * 0.4,
            electron.angle * 0.5,
            0,
            Math.PI * 2
          );
          const colorMap: Record<string, string> = {
            green: '34, 197, 94',
            blue: '59, 130, 246'
          };
          const orbitColor = colorMap[atom.color];
          ctx.strokeStyle = `rgba(${orbitColor}, ${atom.opacity * 0.2})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        });

        // Dibujar núcleo (protones y neutrones)
        const nucleusParticles = atom.protons + atom.neutrons;
        for (let i = 0; i < nucleusParticles; i++) {
          const angle = (Math.PI * 2 / nucleusParticles) * i;
          const radius = atom.nucleusSize * 0.4;
          const px = atom.x + Math.cos(angle) * radius;
          const py = atom.y + Math.sin(angle) * radius;
          const isProton = i < atom.protons;

          ctx.beginPath();
          ctx.arc(px, py, 8, 0, Math.PI * 2);
          
          // Colores según el tipo de átomo
          const protonColorMap: Record<string, { rgb: string, opacity: number }> = {
            green: { rgb: '34, 197, 94', opacity: atom.opacity },
            blue: { rgb: '59, 130, 246', opacity: atom.opacity }
          };
          const neutronColorMap: Record<string, { rgb: string, opacity: number }> = {
            green: { rgb: '74, 222, 128', opacity: atom.opacity * 0.8 },
            blue: { rgb: '96, 165, 250', opacity: atom.opacity * 0.8 }
          };
          const protonColor = protonColorMap[atom.color];
          const neutronColor = neutronColorMap[atom.color];
          
          const gradient = ctx.createRadialGradient(px, py, 0, px, py, 8);
          gradient.addColorStop(0, isProton 
            ? `rgba(${protonColor.rgb}, ${protonColor.opacity})`
            : `rgba(${neutronColor.rgb}, ${neutronColor.opacity})`);
          gradient.addColorStop(1, isProton 
            ? `rgba(${protonColor.rgb}, 0)`
            : `rgba(${neutronColor.rgb}, 0)`);
          
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Dibujar electrones orbitando
        atom.electrons.forEach((electron) => {
          // Actualizar ángulo del electrón
          electron.angle += electron.speed;

          // Calcular posición del electrón en órbita
          const ex = atom.x + Math.cos(electron.angle) * electron.orbitRadius;
          const ey = atom.y + Math.sin(electron.angle) * (electron.orbitRadius * 0.4);

          // Dibujar electrón
          ctx.beginPath();
          ctx.arc(ex, ey, electron.size, 0, Math.PI * 2);
          
          const electronColorMap: Record<string, string> = {
            green: '134, 239, 172',
            blue: '147, 197, 253'
          };
          const electronBaseColor = electronColorMap[atom.color];
          const electronGradient = ctx.createRadialGradient(ex, ey, 0, ex, ey, electron.size);
          electronGradient.addColorStop(0, `rgba(${electronBaseColor}, ${electron.opacity})`);
          electronGradient.addColorStop(1, `rgba(${electronBaseColor}, 0)`);
          
          ctx.fillStyle = electronGradient;
          ctx.fill();

          // Efecto de brillo en el electrónico (aumentado)
          ctx.beginPath();
          ctx.arc(ex, ey, electron.size * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${electronBaseColor}, ${electron.opacity * 0.4})`;
          ctx.fill();

          // Efecto de rastro del electrón
          ctx.beginPath();
          ctx.arc(ex, ey, electron.size * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${electron.opacity * 0.5})`;
          ctx.fill();
        });
      });

      // Dibujar conexiones sutiles entre átomos cercanos
      atomsRef.current.forEach((atom1, i) => {
        atomsRef.current.slice(i + 1).forEach((atom2) => {
          const dx = atom1.x - atom2.x;
          const dy = atom1.y - atom2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 200) {
            const opacity = (1 - distance / 200) * 0.15;
            const connectionColorMap: Record<string, string> = {
              green: '34, 197, 94',
              blue: '59, 130, 246'
            };
            const connectionColor = connectionColorMap[atom1.color];
            ctx.beginPath();
            ctx.moveTo(atom1.x, atom1.y);
            ctx.lineTo(atom2.x, atom2.y);
            ctx.strokeStyle = `rgba(${connectionColor}, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mounted]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ 
        background: 'transparent',
        opacity: mounted ? '0.6' : '0'
      }}
    />
  );
}

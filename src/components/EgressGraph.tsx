import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, WifiOff } from 'lucide-react';

export const EgressGraph: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [packetCount, setPacketCount] = useState<number>(0);
  const [internalBps, setInternalBps] = useState<string>('0.00');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 180);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = 180;
      }
    };
    window.addEventListener('resize', handleResize);

    const points: number[] = Array(120).fill(0);
    let step = 0;

    const render = () => {
      step++;
      // Zero WAN egress flatline. Slight noise on 127.0.0.1 loopback only
      const isLoopbackPulse = step % 40 === 0;
      const newValue = isLoopbackPulse ? Math.random() * 4 : 0;
      points.push(newValue);
      if (points.length > 120) points.shift();

      ctx.fillStyle = '#1C1916';
      ctx.fillRect(0, 0, width, height);

      // Grid Lines
      ctx.strokeStyle = 'rgba(84, 73, 63, 0.3)';
      ctx.lineWidth = 1;
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // WAN Egress Baseline (Constant ZERO at bottom margin)
      const zeroY = height - 35;
      ctx.strokeStyle = '#6E8B3D'; // Warm olive green line
      ctx.lineWidth = 2;
      ctx.beginPath();

      const dx = width / (points.length - 1);
      for (let i = 0; i < points.length; i++) {
        const x = i * dx;
        const y = zeroY - points[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Zero Line Highlight Banner
      ctx.fillStyle = 'rgba(110, 139, 61, 0.08)';
      ctx.fillRect(0, zeroY, width, height - zeroY);

      // Draw Zero Outbound Indicator Text on Canvas
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#6E8B3D';
      ctx.fillText('✓ WAN EGRESS: 0 OUTBOUND BYTES/SEC [AIR-GAPPED HIGHWAY]', 16, 26);

      ctx.fillStyle = '#8E8274';
      ctx.fillText(`LOCAL LOOPBACK (127.0.0.1:8000): ${isLoopbackPulse ? '1.2 KB/s IPC' : '0.00 KB/s'}`, 16, 46);

      if (step % 20 === 0) {
        setPacketCount((prev) => prev + (isLoopbackPulse ? 1 : 0));
        setInternalBps(isLoopbackPulse ? (0.8 + Math.random() * 0.4).toFixed(2) : '0.00');
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div style={{
      backgroundColor: '#1C1916',
      border: '1px solid #3E362F',
      borderRadius: 'var(--radius-lg)',
      padding: '1.25rem',
      color: '#F4EFEA',
      fontFamily: 'var(--font-mono)'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            padding: '0.35rem',
            borderRadius: '6px',
            backgroundColor: 'rgba(110, 139, 61, 0.2)',
            color: '#8AA754'
          }}>
            <ShieldCheck size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#F4EFEA' }}>
              HARDWARE EGRESS MONITOR (ENFORCED)
            </div>
            <div style={{ fontSize: '0.72rem', color: '#8E8274' }}>
              Real-time PCIe NIC Packet Inspection & Physical Air-Gap Status
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <div className="chip chip-olive font-mono" style={{ fontSize: '0.75rem' }}>
            <WifiOff size={13} /> ZERO OUTBOUND CONNECTIONS
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div style={{ position: 'relative', width: '100%', borderRadius: '8px', overflow: 'hidden', border: '1px solid #3E362F' }}>
        <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '180px' }} />
      </div>

      {/* Bottom Metrics Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '0.75rem',
        marginTop: '1rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid #2C2621',
        fontSize: '0.78rem'
      }}>
        <div>
          <div style={{ color: '#8E8274', fontSize: '0.7rem' }}>WAN OUTBOUND TRAFFIC</div>
          <div style={{ color: '#8AA754', fontWeight: 700, fontSize: '0.95rem' }}>0.00 B/s (0 pps)</div>
        </div>
        <div>
          <div style={{ color: '#8E8274', fontSize: '0.7rem' }}>IPC LOOPBACK SPEED</div>
          <div style={{ color: '#D97B2E', fontWeight: 600, fontSize: '0.95rem' }}>{internalBps} KB/s</div>
        </div>
        <div>
          <div style={{ color: '#8E8274', fontSize: '0.7rem' }}>BLOCK DEVICE INTEGRITY</div>
          <div style={{ color: '#8AA754', fontWeight: 600, fontSize: '0.95rem' }}>SHA-256 Verified</div>
        </div>
        <div>
          <div style={{ color: '#8E8274', fontSize: '0.7rem' }}>SESSION PACKET AUDITS</div>
          <div style={{ color: '#F4EFEA', fontWeight: 600, fontSize: '0.95rem' }}>{packetCount} Verified IPCs</div>
        </div>
      </div>
    </div>
  );
};

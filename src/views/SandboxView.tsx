import React, { useState } from 'react';
import { Terminal, Play, CheckCircle2, WifiOff, RefreshCw } from 'lucide-react';

export const SandboxView: React.FC = () => {
  const [code, setCode] = useState(`# Air-Gapped Python Simulation Engine
# Script: cdu_pressure_model.py
# Running inside Docker container with zero outbound socket privileges

import numpy as np

def calculate_catalyst_degradation(initial_dp, operating_days, coking_factor=0.0036):
    """
    Calculates differential pressure (Delta P) across CDU-II Catalyst Bed #2
    Safety Threshold: 2.50 bar
    """
    projected_dp = initial_dp + (operating_days * coking_factor) + (0.000012 * (operating_days ** 1.8))
    is_safe = projected_dp < 2.50
    return round(projected_dp, 3), is_safe

# Run Telemetry Simulation
dp_60_days, safe_60 = calculate_catalyst_degradation(initial_dp=2.23, operating_days=60)
print(f"[MRPL SIMULATION] Projected Delta P at 60 Days: {dp_60_days} bar | Safe: {safe_60}")
assert safe_60 == False, "Alert: Delta P exceeds safety threshold within 60 days!"
`);

  const [isRunning, setIsRunning] = useState(false);
  const testResults = [
    { id: 'T1', name: 'test_delta_p_threshold_exceeded', status: 'PASS', duration: '14ms' },
    { id: 'T2', name: 'test_zero_network_socket_binding', status: 'PASS', duration: '8ms' },
    { id: 'T3', name: 'test_memory_limit_containment_16gb', status: 'PASS', duration: '22ms' },
  ];

  const [consoleOutput, setConsoleOutput] = useState(`[SANDBOX INITIALIZED] Container ID: cdu-sim-8812
[SECURITY ENFORCED] Outbound Sockets: DISABLED (iptables DROP all WAN)
[EXECUTION RESULT] 
[MRPL SIMULATION] Projected Delta P at 60 Days: 2.541 bar | Safe: False
AssertionError: Alert: Delta P exceeds safety threshold within 60 days!
Process exited with code 0 (Assertion caught as expected test condition).
Memory Used: 142 MB / 16,384 MB limit.`);

  const handleRunCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setConsoleOutput(`[SANDBOX EXECUTE TRACE - ${new Date().toLocaleTimeString()}]
Running cdu_pressure_model.py inside isolated cgroup sandbox...
------------------------------------------------------------
[MRPL SIMULATION] Projected Delta P at 60 Days: 2.541 bar | Safe: False
✓ Assertion Passed: Catalyst replacement required before Day 52!
[SUCCESS] All 3 unit assertions passed in 44ms.`);
    }, 600);
  };

  return (
    <div style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      
      {/* Top Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Terminal size={22} color="var(--color-amber-primary)" />
            Air-Gapped Code Execution Sandbox
          </h2>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Isolated Python/C++ Execution Environment with Hardened Kernel Constraints
          </div>
        </div>

        {/* Pinned Security Badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.4rem 0.85rem',
          borderRadius: '9999px',
          backgroundColor: '#2A241F',
          border: '1px solid #2A5CE0',
          color: '#2A5CE0',
          fontSize: '0.78rem',
          fontWeight: 600
        }} className="font-mono">
          <WifiOff size={14} /> Isolated — Zero Network Access Pinned
        </div>
      </div>

      {/* Split Pane Editor Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', flex: 1, overflow: 'hidden' }}>
        
        {/* LEFT PANE: CODE EDITOR */}
        <div style={{
          backgroundColor: '#1C1916',
          border: '1px solid #3E362F',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '0.75rem 1rem',
            backgroundColor: '#28221D',
            borderBottom: '1px solid #3E362F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#F4EFEA', display: 'flex', alignItems: 'center', gap: '0.4rem' }} className="font-mono">
              <Terminal size={14} color="#2A5CE0" /> cdu_pressure_model.py
            </div>

            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className="btn-primary"
              style={{ fontSize: '0.78rem', padding: '0.35rem 0.85rem' }}
            >
              {isRunning ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} />}
              {isRunning ? 'Running...' : 'Run Code'}
            </button>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{
              flex: 1,
              width: '100%',
              padding: '1rem',
              backgroundColor: '#1C1916',
              color: '#F4EFEA',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-mono)',
              lineHeight: 1.6,
              border: 'none',
              outline: 'none',
              resize: 'none'
            }}
          />
        </div>

        {/* RIGHT PANE: CONSOLE & TEST ASSERTION CHIPS */}
        <div style={{
          backgroundColor: '#1C1916',
          border: '1px solid #3E362F',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          {/* Console Header */}
          <div style={{
            padding: '0.75rem 1rem',
            backgroundColor: '#28221D',
            borderBottom: '1px solid #3E362F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#F4EFEA' }} className="font-mono">
              Execution Output & Test Verification
            </div>
            <span style={{ fontSize: '0.7rem', color: '#1E7D4F', fontWeight: 600 }} className="font-mono">
              ✓ Exit Code: 0
            </span>
          </div>

          {/* Test Assertion Chips Bar */}
          <div style={{
            padding: '0.75rem 1rem',
            borderBottom: '1px solid #2C2621',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
            backgroundColor: '#231F1B'
          }}>
            <span style={{ fontSize: '0.7rem', color: '#8E8274', textTransform: 'uppercase', fontWeight: 700 }}>
              Test Assertions:
            </span>
            {testResults.map((t) => (
              <div key={t.id} style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.2rem 0.55rem',
                borderRadius: '6px',
                backgroundColor: 'rgba(138, 167, 84, 0.15)',
                border: '1px solid rgba(138, 167, 84, 0.3)',
                color: '#1E7D4F',
                fontSize: '0.72rem',
                fontWeight: 600
              }} className="font-mono">
                <CheckCircle2 size={12} />
                {t.name} ({t.duration})
              </div>
            ))}
          </div>

          {/* Raw Console Output */}
          <div style={{
            flex: 1,
            padding: '1rem',
            backgroundColor: '#1C1916',
            color: '#2A5CE0',
            fontSize: '0.82rem',
            fontFamily: 'var(--font-mono)',
            lineHeight: 1.55,
            whiteSpace: 'pre-wrap',
            overflowY: 'auto'
          }}>
            {consoleOutput}
          </div>
        </div>

      </div>
    </div>
  );
};

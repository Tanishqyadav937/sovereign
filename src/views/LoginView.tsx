import React, { useState } from 'react';
import { ShieldCheck, UserCheck, Key, ArrowRight } from 'lucide-react';
import { BrandIcon } from '../components/BrandIcon';

interface LoginViewProps {
  onLoginSuccess: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('r.sharma@mrpl.co.in');
  const [password, setPassword] = useState('••••••••••••');
  const [authMethod, setAuthMethod] = useState<'ldap' | 'sso'>('ldap');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--bg-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative'
    }} className="warm-mesh-bg">
      {/* Centered Login Card */}
      <div style={{
        width: '100%',
        maxWidth: '440px',
        backgroundColor: 'var(--surface-card)',
        border: '1px solid var(--border-strong)',
        borderRadius: 'var(--radius-xl)',
        padding: '2.25rem',
        boxShadow: 'var(--shadow-lg)',
        position: 'relative'
      }}>
        {/* Brand Lockup */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '16px',
            backgroundColor: 'var(--surface-sand)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 0.85rem auto',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <BrandIcon size={34} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--text-main)' }}>
            Sovereign AI Workbench
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            MRPL On-Premise Authentication Portal
          </p>
        </div>

        {/* Tab Toggle: LDAP vs SAML SSO */}
        <div style={{
          display: 'flex',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-primary)',
          padding: '0.25rem',
          border: '1px solid var(--border-subtle)',
          marginBottom: '1.5rem'
        }}>
          <button
            onClick={() => setAuthMethod('ldap')}
            style={{
              flex: 1,
              padding: '0.45rem',
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              backgroundColor: authMethod === 'ldap' ? 'var(--surface-card)' : 'transparent',
              color: authMethod === 'ldap' ? 'var(--color-amber-primary)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: authMethod === 'ldap' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            Local LDAP Directory
          </button>
          <button
            onClick={() => setAuthMethod('sso')}
            style={{
              flex: 1,
              padding: '0.45rem',
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              backgroundColor: authMethod === 'sso' ? 'var(--surface-card)' : 'transparent',
              color: authMethod === 'sso' ? 'var(--color-amber-primary)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: authMethod === 'sso' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            Refinery SAML 2.0 SSO
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
              Employee ID / LDAP User Principal
            </label>
            <div style={{ position: 'relative' }}>
              <UserCheck size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.85rem 0.65rem 2.3rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-main)',
                  fontSize: '0.88rem',
                  outline: 'none',
                  transition: 'border-color 150ms ease, box-shadow 150ms ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--color-amber-primary)';
                  e.target.style.boxShadow = '0 0 0 3px var(--color-amber-tint)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-strong)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
              Kerberos / Domain Password
            </label>
            <div style={{ position: 'relative' }}>
              <Key size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.85rem 0.65rem 2.3rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-main)',
                  fontSize: '0.88rem',
                  outline: 'none',
                  transition: 'border-color 150ms ease, box-shadow 150ms ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--color-amber-primary)';
                  e.target.style.boxShadow = '0 0 0 3px var(--color-amber-tint)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-strong)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', fontSize: '0.95rem' }}
          >
            Authenticate & Open Workbench <ArrowRight size={18} />
          </button>
        </form>

        {/* Security Microcopy */}
        <div style={{
          marginTop: '1.5rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--border-subtle)',
          textAlign: 'center',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.4rem'
        }}>
          <ShieldCheck size={15} color="var(--color-olive)" />
          <span>Authenticated locally. No data leaves this network.</span>
        </div>
      </div>
    </div>
  );
};

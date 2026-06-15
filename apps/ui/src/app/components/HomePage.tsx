import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LayoutDashboard, Settings, LogOut } from 'lucide-react';

export default function HomePage() {
    const { logout, user } = useAuth();

    return (
        <div style={{ minHeight: '100vh', background: '#0f1117', color: 'white' }}>
            <nav
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 2rem',
                    height: '60px',
                    background: '#1a1a2e',
                    borderBottom: '1px solid rgba(255,255,255,0.07)',
                }}
            >
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <NavLink
                        to="/dashboard"
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            padding: '0.4rem 0.8rem',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            fontSize: '0.9rem',
                            color: isActive ? 'white' : 'rgba(255,255,255,0.55)',
                            background: isActive ? 'rgba(102,126,234,0.2)' : 'transparent',
                            transition: 'all 0.15s ease',
                        })}
                    >
                        <LayoutDashboard size={16} />
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/settings"
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            padding: '0.4rem 0.8rem',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            fontSize: '0.9rem',
                            color: isActive ? 'white' : 'rgba(255,255,255,0.55)',
                            background: isActive ? 'rgba(102,126,234,0.2)' : 'transparent',
                            transition: 'all 0.15s ease',
                        })}
                    >
                        <Settings size={16} />
                        Settings
                    </NavLink>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {user && (
                        <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>
                            {user.username}
                        </span>
                    )}
                    <button
                        onClick={logout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            padding: '0.4rem 0.8rem',
                            borderRadius: '6px',
                            border: '1px solid rgba(255,255,255,0.12)',
                            background: 'transparent',
                            color: 'rgba(255,255,255,0.55)',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.color = 'white';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                        }}
                    >
                        <LogOut size={14} />
                        Logout
                    </button>
                </div>
            </nav>

            <main
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 'calc(100vh - 60px)',
                }}
            >
                <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>
                    Hello World
                </h1>
            </main>
        </div>
    );
}

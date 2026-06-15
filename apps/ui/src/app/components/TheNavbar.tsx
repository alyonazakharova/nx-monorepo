import { LogOut } from 'lucide-react';
import { Button, Nav, Navbar } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import axiosInstance from '../axiosInstance';
import { useAuthStore } from '../stores/auth-store';
import '../styles/TheNavbar.css';
import { UserRole } from '@project/contract';

export default function TheNavbar() {
    const location = useLocation();
    const { isAuthenticated, user, logout } = useAuthStore();

    const handleSignOut = async () => {
        try {
            await axiosInstance.post('/auth/logout');
            logout();
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <header
            className="navbar-minimal d-flex align-items-center justify-content-between w-100 position-sticky top-0 px-4 py-3"
            style={{
                backgroundColor: '#1a1a2e',
                borderBottom: '1px solid #2a2a3e',
                zIndex: 1000,
            }}
        >
            {isAuthenticated && (
                <>
                    <Navbar className="flex-grow-1 justify-content-center">
                        <Nav className="gap-1">
                            <Nav.Link
                                as={Link}
                                to="/projects"
                                className={`nav-link-minimal ${location.pathname === '/projects' ? 'active' : ''}`}
                            >
                                Проекты и версии
                            </Nav.Link>

                            {user?.role === UserRole.ADMIN && (
                                <Nav.Link
                                    as={Link}
                                    to="/admin"
                                    className={`nav-link-minimal ${location.pathname === '/admin' ? 'active' : ''}`}
                                >
                                    Управление
                                </Nav.Link>
                            )}
                        </Nav>
                    </Navbar>

                    <Button
                        variant="outline-light"
                        className="logout-btn d-flex align-items-center px-3 py-2"
                        onClick={handleSignOut}
                        style={{
                            borderRadius: '10px',
                            transition: 'all 0.2s ease',
                            border: '1px solid #3a3a4e',
                        }}
                    >
                        <LogOut size={18} className="me-2" />
                        <span>Выйти</span>
                    </Button>
                </>
            )}
        </header>
    );
}

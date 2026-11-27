import './Header.css';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  isMenuOpen?: boolean;
  onToggleMenu?: () => void;
}

export function Header({ isMenuOpen, onToggleMenu }: HeaderProps) {
  const { email, logout } = useAuth();
  return (
    <header className="top-header">
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {onToggleMenu && (
          <button 
            className="hamburger-btn" 
            onClick={onToggleMenu}
            aria-label="Menu"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        )}
        <h1 className="header-title">Doktorská škola - burza pomoci</h1>
      </div>

      {email && (
        <div className="header-user-info">
          <span className="header-email">{email}</span>
          <button onClick={logout} className="logout-btn">
            Odhlásit se
          </button>
        </div>
      )}
    </header>
  );
}

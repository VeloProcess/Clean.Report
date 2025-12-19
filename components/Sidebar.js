import { useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/Sidebar.module.css';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { user, signOut } = useAuth();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleMenuClick = async (item) => {
    setIsOpen(false); // Fecha o sidebar após clicar
    
    switch(item) {
      case 'home':
        router.push('/');
        break;
      case 'logs':
        router.push('/logs');
        break;
      case 'tutorial':
        router.push('/tutorial');
        break;
      case 'logout':
        await signOut();
        break;
      case 'admin':
        // Implementar depois
        break;
      default:
        router.push('/');
    }
  };

  return (
    <>
      {/* Botão hamburger */}
      <button 
        className={styles.hamburger}
        onClick={toggleSidebar}
        aria-label="Abrir menu"
      >
        <span className={styles.hamburgerLine}></span>
        <span className={styles.hamburgerLine}></span>
        <span className={styles.hamburgerLine}></span>
      </button>

      {/* Overlay (fundo escuro quando sidebar está aberto) */}
      {isOpen && (
        <div 
          className={styles.overlay}
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>Menu</h2>
          <button 
            className={styles.closeButton}
            onClick={toggleSidebar}
            aria-label="Fechar menu"
          >
            ×
          </button>
        </div>

        <nav className={styles.sidebarNav}>
          {user && (
            <div className={styles.userInfo}>
              <div className={styles.userAvatar}>
                {user.user_metadata?.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className={styles.userDetails}>
                <div className={styles.userName}>
                  {user.user_metadata?.name || 'Usuário'}
                </div>
                <div className={styles.userEmail}>
                  {user.email}
                </div>
              </div>
            </div>
          )}

          <button 
            className={styles.menuItem}
            onClick={() => handleMenuClick('home')}
          >
            <span className={styles.menuIcon}>🏠</span>
            <span className={styles.menuText}>Página Principal</span>
          </button>

          <button 
            className={styles.menuItem}
            onClick={() => handleMenuClick('logs')}
          >
            <span className={styles.menuIcon}>📊</span>
            <span className={styles.menuText}>Logs de Execução</span>
          </button>

          <button 
            className={styles.menuItem}
            onClick={() => handleMenuClick('tutorial')}
          >
            <span className={styles.menuIcon}>📚</span>
            <span className={styles.menuText}>Tutorial</span>
          </button>

          <button 
            className={`${styles.menuItem} ${styles.menuItemDisabled}`}
            onClick={() => handleMenuClick('admin')}
            disabled
            title="Em breve"
          >
            <span className={styles.menuIcon}>⚙️</span>
            <span className={styles.menuText}>Admin</span>
            <span className={styles.comingSoon}>Em breve</span>
          </button>

          {user && (
            <button 
              className={`${styles.menuItem} ${styles.logoutButton}`}
              onClick={() => handleMenuClick('logout')}
            >
              <span className={styles.menuIcon}>🚪</span>
              <span className={styles.menuText}>Sair</span>
            </button>
          )}
        </nav>
      </aside>
    </>
  );
}


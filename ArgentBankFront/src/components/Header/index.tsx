import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => (
    <header className={styles.header}>
        <nav className={styles.nav}>
           <NavLink to="/">
           <img src="../../../public/argentBankLogo.png" className={styles.logo} />
           </NavLink>
            <div className={styles.authLink}>
                {//TODO ADD ICON PROVIDED  OR FIND ONE 
                }
                <NavLink to="/login">
                <img src="../../../public/circle-user-solid.svg" className={styles.userLogo} />
                <span className={styles.linkItem}>Sign In</span>
                </NavLink>
            </div>
        </nav>
    </header>
    
);

export default Header;
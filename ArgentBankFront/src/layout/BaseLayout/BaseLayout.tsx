import { Outlet, useLocation } from 'react-router-dom';
import Header from '../../components/Header';
import styles from './BaseLayout.module.css';
import Footer from '../../components/Footer';

const BaseLayout = () => (
    <div className={styles.layoutContainer}>
        <Header />
        <div className={styles.contentContainer}>
            <Outlet />
        </div>
        <Footer />
    </div>
);

export default BaseLayout;
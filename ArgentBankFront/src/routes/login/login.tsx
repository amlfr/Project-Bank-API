import styles from './LoginPage.module.css';
import LoginForm from '../../components/LoginForm';

const LoginPage = () => {
    return (
        <main className={styles.main}>
          <LoginForm />
        </main>
    );
};

export default LoginPage;
import styles from './LoginPage.module.css';
import LoginForm from '../../components/LoginForm';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../../services/redux/auth/authSlice.ts';
import React from 'react';



const LoginPage = () => {
  const dispatch = useDispatch();

   useEffect(() => {
   
      dispatch(logout());
   
  }, [dispatch]);

    return (
        <main className={styles.main}>
          <LoginForm />
        </main>
    );
};

export default LoginPage;
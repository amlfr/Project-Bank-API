import React from 'react';
import styles from "./LoginForm.module.css"

const LoginForm = () => {
  return (
    <div className={styles.loginFormContainer}>
      <div className={styles.logoContainer}>
        <img
          src="https://via.placeholder.com/100"
          alt="Logo"
          className={styles.logo}
        />
      </div>
      <h1 className={styles.title}>Sign In</h1>
      <form className={styles.form}>
        <div className={styles.inputContainer}>
          <label className={styles.inputLabel} htmlFor="username">Username</label>
          <input className={styles.input} type="text" id="username" name="username" />
        </div>
        <div className={styles.inputContainer}>
          <label className={styles.inputLabel} htmlFor="password">Password</label>
          <input className={styles.input} type="password" id="password" name="password" />
        </div>
        <div className={styles.rememberMeContainer}>
          <input className={styles.rememberMeCheckbox} type="checkbox" id="remember" name="remember" />
          <label className={styles.rememberMeLabel} htmlFor="remember">Remember me</label>
        </div>
        <div className={styles.signInButtonContainer}>
          <button className={styles.signInButton} type="submit">Sign In</button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;

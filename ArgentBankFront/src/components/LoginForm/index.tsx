import React from "react";
import styles from "./LoginForm.module.css";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../../services/redux/auth/authSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login({ username, password }));
    console.log("username nad pw", username, password, auth);
    if (auth.status === "succeeded") {
      console.log("fire change url");
      navigate("/user/");
    }
  };
  console.log("Redux state:", auth);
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
          <label className={styles.inputLabel} htmlFor="username">
            Username
          </label>
          <input
            onChange={(e) => setUsername(e.target.value)}
            className={styles.input}
            type="text"
            id="username"
            name="username"
          />
        </div>
        <div className={styles.inputContainer}>
          <label className={styles.inputLabel} htmlFor="password">
            Password
          </label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
            type="password"
            id="password"
            name="password"
          />
        </div>
        <div className={styles.rememberMeContainer}>
          <input
            className={styles.rememberMeCheckbox}
            type="checkbox"
            id="remember"
            name="remember"
          />
          <label className={styles.rememberMeLabel} htmlFor="remember">
            Remember me
          </label>
        </div>
        <div className={styles.signInButtonContainer}>
          <button
            onClick={handleLogin}
            className={styles.signInButton}
            type="button"
          >
            Sign In
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;

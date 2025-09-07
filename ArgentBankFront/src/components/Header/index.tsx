import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "../../services/redux/user/userSlice";
import React from "react";

const Header = () => {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth.jwt);
  const user = useSelector((state) => state.user);

  console.log("check user", user);
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <NavLink to="/">
          <img
            src="../../../public/argentBankLogo.png"
            className={styles.logo}
          />
        </NavLink>
        <div className={styles.authLink}>
          {
            //TODO ADD ICON PROVIDED  OR FIND ONE
          }
          {!auth ? (
            <NavLink to="/login" className={styles.logoContainer}>
              <img
                src="../../../public/circle-user-solid.svg"
                className={styles.userLogo}
              />
              <span className={styles.linkItem}>Sign In</span>
            </NavLink>
          ) : (
            <div className={styles.userContainer}>
              <div className={styles.logoContainer}>
                <img
                  src="../../../public/circle-user-solid.svg"
                  className={styles.userLogo}
                />
                <span className={styles.linkItem}>{user.name}</span>
              </div>
              <NavLink to="/login" className={styles.logoContainer}>
                <img
                  src="../../../public/right-from-bracket-solid-full.svg"
                  className={styles.userLogo}
                />
                <span className={styles.linkItem}>Sign Out</span>
              </NavLink>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
export default Header;

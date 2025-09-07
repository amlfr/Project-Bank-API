import styles from "./Button.module.css";

const Button = ({ text, actionFn }) => (
  <button className={styles.button} onClick={actionFn ? actionFn : () => {}}>
    <span className={styles.buttonText}>{text}</span>
  </button>
);

export default Button;

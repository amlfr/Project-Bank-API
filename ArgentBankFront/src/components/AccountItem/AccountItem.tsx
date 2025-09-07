import styles from "./AccountItem.module.css";
import Button from "../Button/Button";

interface AccountItem {
  svg: string;
  title: number;
  text: string;
}

const AccountItem = ({ multiplicator, balance, accountName }) => (
  <section className={styles.accountItemContainer}>
    <div className={styles.accountInfoContainer}>
      <h2
        className={styles.accountNameText}
      >{`${accountName}(x${multiplicator})`}</h2>
      <p className={styles.accoutBalanceText}>{balance}</p>
      <p className={styles.text}>Available balance</p>
    </div>
    <Button text="View Transactions"></Button>
  </section>
);

export default AccountItem;

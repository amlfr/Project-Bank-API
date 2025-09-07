import styles from "./UserPage.module.css";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUserData,
  updateUserData,
} from "../../services/redux/user/userSlice";
import Button from "../../components/Button/Button";
import AccountItem from "../../components/AccountItem/AccountItem";

const UserPage = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth.jwt);
  const user = useSelector((state) => state.user);

  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  useEffect(() => {
    if (auth) {
      dispatch(fetchUserData());
    }
  }, [dispatch, auth]);

  const editNameFn = async () => {
    if (!isEditing) {
      // Enter edit mode
      setFirstName(user.data?.firstName || "");
      setLastName(user.data?.lastName || "");
      setIsEditing(true);
    } else {
      // Submit update
      try {
        await dispatch(updateUserData({ firstName, lastName })).unwrap();
        dispatch(fetchUserData());
        setIsEditing(false);
      } catch (error) {
        console.error("Update failed:", error);
      }
    }
    console.log("check isEditing", isEditing);
  };

  return (
    <main className={styles.main}>
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>Welcome back</h1>
        {!isEditing ? (
          <h1 className={styles.title}>{user.name}</h1>
        ) : (
          <div className={styles.nameInputContainer}>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              className={styles.nameInput}
            />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              className={styles.nameInput}
            />
          </div>
        )}
        <Button text={isEditing ? "Save" : "Edit Name"} actionFn={editNameFn} />
      </div>

      <div className={styles.accountItemsContainer}>
        <AccountItem
          multiplicator={8349}
          balance="2,082.79"
          accountName="Argent Bank Checking"
        />
        <AccountItem
          multiplicator={6712}
          balance="10,928.42"
          accountName="Argent Bank Savings"
        />
        <AccountItem
          multiplicator={8349}
          balance="184.30"
          accountName="Argent Bank Credit Card"
        />
      </div>
    </main>
  );
};

export default UserPage;

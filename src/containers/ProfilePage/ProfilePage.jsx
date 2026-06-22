import { useNavigate } from "react-router-dom";
import { Header } from "../../components/Header/Header";
import { useAuth } from "../../contexts/AuthContext";
import styles from "./ProfilePage.module.css";

export function ProfilePage() {
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    // delete from local storage 
    logout();
    navigate("/login");
  };

  const initial = username ? username[0].toUpperCase() : "?";

  return (
    <div className={styles.page}>
      <Header />
      <div className={styles.content}>
        <div className={styles.card}>
          <div className={styles.avatar}>{initial}</div>
          <p className={styles.name}>{username}</p>
          <p className={styles.role}>Logged-in user</p>
          <button className={styles.logoutButton} onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}

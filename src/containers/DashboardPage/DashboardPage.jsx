import { useNavigate } from "react-router-dom";
import { Header } from "../../components/Header/Header";
import { useUsers } from "../../hooks/useUsers";
import { useAuth } from "../../contexts/AuthContext";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  const { users, loading, error } = useUsers();
  // for message 
  const { username } = useAuth();
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <Header />
      <div className={styles.content}>
        <h1 className={styles.heading}>Welcome, {username}! </h1>
        <p className={styles.subheading}>All registered users from the API</p>

        {loading && <p className={styles.loading}>Loading users...</p>}
        {error && <p className={styles.errorMsg}>{error}</p>}
         
        {!loading && !error && (
          <div className={styles.grid}>
            {users.map((user) => (
              <div key={user.id} className={styles.card}>
                <p className={styles.userName}>{user.name}</p>
                <p className={styles.userEmail}>{user.email}</p>
                <p className={styles.userCompany}>{user.company.name}</p>
              </div>
            ))}
          </div>
        )}

        <button
          className={styles.profileButton}
          onClick={() => navigate("/profile")}
        >
          Go to Profile
        </button>
      </div>
    </div>
  );
}

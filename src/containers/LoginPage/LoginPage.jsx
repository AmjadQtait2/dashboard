import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { ROUTES } from "../../utils/constants";
import styles from "./LoginPage.module.css";

export function LoginPage() {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleLogin = () => {
    // trim to avoid spaces
    if (!username.trim()) {
      setError("Please enter a username.");
      return;
    }
    login(username.trim());
    navigate(ROUTES.DASHBOARD);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.subtitle}>Sign in to your dashboard</p>

        <label className={styles.label} htmlFor="username">
          Username
        </label>
        <input
          id="username"
          ref={inputRef}
          className={styles.input}
          type="text"
          placeholder="Enter your username"
          // to view what really stored in state rightnow on the screen
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            // to remove the error message 
            setError("");
          }}
          onKeyDown={handleKeyDown}
        />
        <p className={styles.error}>{error}</p>

        <button className={styles.button} onClick={handleLogin}>
          Sign In
        </button>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { getUsers } from "../services/api";

export function useUsers() {
  const [users, setUsers] = useState([]);
  // to know if data fetching procees end or not 
  const [loading, setLoading] = useState(true);
  // local state for tracking errors or network problems 
  const [error, setError] = useState(null);

  
const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError("Failed to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
// decleration out useEffect
// remove cancel
  return { users, loading, error };
}

"use client";

import { useEffect, useState } from "react";
import useAxios from "@/app/hooks/useAxios";

const useUsers = () => {
  const axios = useAxios();

  const [users, setUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get("/users");

      if (res.data.success) {
        setUsers(res.data.data);
      } else {
        setError("Failed to fetch Users");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchUsers();
    })();
  }, []);

  return {
    users,
    loading,
    error,
    refetch: fetchUsers, // manual reload এর জন্য
  };
};

export default useUsers;

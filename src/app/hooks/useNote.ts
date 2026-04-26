"use client";

import { useEffect, useState } from "react";
import useAxios from "@/app/hooks/useAxios";

const useNotes = () => {
  const axios = useAxios();

  const [notes, setNotes] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get("/note");

      if (res.data.success) {
        setNotes(res.data.data);
      } else {
        setError("Failed to fetch Notes");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchNotes();
    })();
  }, []);

  return {
    notes,
    loading,
    error,
    refetch: fetchNotes, // manual reload এর জন্য
  };
};

export default useNotes;

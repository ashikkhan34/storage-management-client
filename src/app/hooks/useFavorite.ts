"use client";

import { useEffect, useState } from "react";
import useAxios from "@/app/hooks/useAxios";

const useFavorites = () => {
  const axios = useAxios();

  const [favorites, setFavorites] = useState<string[]>([]);
  console.log("favorite", favorites);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFavorites = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get("/favorite");

      if (res.data.success) {
        setFavorites(res.data.data);
      } else {
        setError("Failed to fetch Favorites");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchFavorites();
    })();
  }, [axios]);

  return {
    favorites,
    loading,
    error,
    refetch: fetchFavorites, // manual reload এর জন্য
  };
};

export default useFavorites;

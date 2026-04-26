"use client";

import { useEffect, useState } from "react";
import useAxios from "@/app/hooks/useAxios";

const useFiles = () => {
  const axios = useAxios();

  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFiles = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get("/file");

      if (res.data.success) {
        setFiles(res.data.data);
      } else {
        setError("Failed to fetch files");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchFiles();
    })();
  }, []);

  return {
    files,
    loading,
    error,
    refetch: fetchFiles, // manual reload এর জন্য
  };
};

export default useFiles;

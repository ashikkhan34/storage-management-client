"use client";

import { UserRoundKey } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAxios from "../hooks/useAxios";

interface User {
  name: string;
}

export default function Navbar() {
  const axios = useAxios();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  console.log("user data", user);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      const res = await axios.get("/log-user/me");
      setUser(res.data.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();

    // 🔥 auto update when login/logout happens
    const handleStorageChange = () => {
      fetchUser();
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleLogin = () => {
    router.push("/login");
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    setUser(null);
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-sm">
      {/* LEFT */}
      <h1 className="font-bold text-blue-600">Dashboard</h1>

      {/* RIGHT */}
      <div>
        {loading ? (
          <p className="text-gray-400 text-sm">Loading...</p>
        ) : user ? (
          <div className="flex items-center gap-3">
            <span className="text-green-600 font-semibold">👤 {user.name}</span>

            <button onClick={handleLogout} className="text-red-500 text-sm">
              Logout
            </button>
          </div>
        ) : (
          <button onClick={handleLogin}>
            <UserRoundKey className="text-green-600" />
          </button>
        )}
      </div>
    </nav>
  );
}

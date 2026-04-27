"use client";

import { UserRoundKey } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email?: string;
}

export default function Navbar() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = () => {
    try {
      const token = localStorage.getItem("accessToken");
      const userData = localStorage.getItem("user");

      // token না থাকলে logout state
      if (!token) {
        setUser(null);
        return;
      }

      // user না থাকলে null
      if (!userData) {
        setUser(null);
        return;
      }

      // parse user
      const parsedUser: User = JSON.parse(userData);

      setUser(parsedUser);
    } catch (error) {
      console.error("User Parse Error:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUser();

    // other tab login/logout detect
    const handleStorageChange = () => {
      fetchUser();
    };

    window.addEventListener("storage", handleStorageChange);

    // same tab custom update event
    window.addEventListener("userChanged", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("userChanged", handleStorageChange);
    };
  }, []);

  const handleLogin = () => {
    router.push("/login");
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-sm">
      {/* Left */}
      <h1 className="font-bold text-blue-600 text-xl">Dashboard</h1>

      {/* Right */}
      <div>
        {loading ? (
          <p className="text-gray-400 text-sm">Loading...</p>
        ) : user ? (
          <div className="flex items-center gap-4">
            <span className="text-green-600 font-semibold">👤 {user.name}</span>
          </div>
        ) : (
          <button onClick={handleLogin}>
            <UserRoundKey className="text-green-600 hover:text-green-700" />
          </button>
        )}
      </div>
    </nav>
  );
}

"use client";

import { UserRoundKey } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useAxios from "../hooks/useAxios";

interface User {
  name: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const axios = useAxios();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔥 fetch logged-in user
  const fetchUser = async () => {
    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("accessToken")
          : null;

      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      const res = await axios.get("/log-user/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUser();
  }, []);

  const handleLogin = () => {
    router.push("/login");
  };

  const getTitle = () => {
    if (pathname.includes("my-drive")) return "My Drive";
    if (pathname.includes("file")) return "File";
    if (pathname.includes("calendar")) return "Calendar";
    if (pathname.includes("favorite")) return "Favorite";
    if (pathname.includes("trash")) return "Trash";
    if (pathname.includes("note")) return "Note";

    return "Dashboard";
  };

  return (
    <nav className="w-full bg-white text-black p-4 flex justify-between items-center">
      {/* Title */}
      <h2 className="text-sm text-blue-500 md:text-lg ml-14 md:ml-0 font-bold">
        {getTitle()}
      </h2>

      {/* Right side */}
      <div className="mr-4">
        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : user ? (
          <div className="flex items-center gap-2 font-semibold text-green-600">
            👤 {user.name}
          </div>
        ) : (
          <button
            onClick={handleLogin}
            className="text-green-600 border-b-4 cursor-pointer"
          >
            <UserRoundKey />
          </button>
        )}
      </div>
    </nav>
  );
}

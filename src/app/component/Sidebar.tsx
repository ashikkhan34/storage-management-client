"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Calendar,
  Menu,
  X,
  LogOut,
  ServerCog,
  Plus,
  HardDriveDownload,
  NotebookPen,
  HeartPlus,
  Trash,
} from "lucide-react";
import Swal from "sweetalert2";
import CreateDropdown from "../components/CreateDropdown";

type MenuItem = {
  name: string;
  icon: ReactNode;
  href: string;
};

const menuItems: MenuItem[] = [
  {
    name: "Dashboard",
    icon: <Home size={20} />,
    href: "/dashboard/dashboard",
  },
  {
    name: "My Drive",
    icon: <HardDriveDownload size={20} />,
    href: "/dashboard/my_drive",
  },
  {
    name: "File",
    icon: <Calendar size={20} />,
    href: "/dashboard/file",
  },
  {
    name: "Calender",
    icon: <Calendar size={20} />,
    href: "/dashboard/calender",
  },
  {
    name: "Note",
    icon: <NotebookPen size={20} />,
    href: "/dashboard/note",
  },
  {
    name: "Favorite",
    icon: <HeartPlus size={20} />,
    href: "/dashboard/favorite",
  },
  {
    name: "Trash",
    icon: <Trash size={20} />,
    href: "/dashboard/trash",
  },
];

export default function Sidebar() {
  const [open, setOpen] = useState<boolean>(false);
  const pathname = usePathname();

  const handleLogOut = (): void => {
    Swal.fire({
      title: "Log Out!",
      icon: "success",
    });
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50  text-white p-2 rounded-lg"
      >
        <Menu className="text-black" />
      </button>

      {open && (
        <div className="fixed md:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 w-[241px] shadow z-50
          flex flex-col bg-white text-black
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:flex
        `}
      >
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <ServerCog className="text-blue-800" />
            <h1 className="text-sm text-fuchsia-800 font-bold">
              Storage Management App
            </h1>
          </div>

          <button onClick={() => setOpen(false)} className="md:hidden">
            <X />
          </button>
        </div>

        <div className="justify-center flex">
          <CreateDropdown />
        </div>

        {/* Menu */}
        <ul className="mt-6 space-y-2 px-3">
          {menuItems.map((item: MenuItem) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 hover:bg-gray-100 hover:text-red-500
                    ${
                      isActive
                        ? "border border-gray-300  shadow-[0_0_25px_rgba(0,0,0,0.5)]"
                        : "hover:bg-white/10"
                    }
                  `}
                >
                  {item.icon}
                  <span className="font-medium text-sm">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Logout */}
        <button
          onClick={handleLogOut}
          className="flex items-center text-red-600 gap-3 px-4 py-2 mx-3 mb-4 mt-auto rounded-xl hover:bg-white/10 transition-colors"
        >
          <LogOut className="text-black" />
          LogOut
        </button>
      </aside>
    </>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, FilePlus, Upload, NotebookPen } from "lucide-react";

export default function CreateDropdown() {
  const [open, setOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 👉 click outside close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative flex justify-center" ref={dropdownRef}>
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="px-8 py-2 shadow rounded-md flex items-center gap-3 bg-white"
      >
        <Plus /> Create New
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute top-12 w-48 bg-white shadow-lg rounded-xl p-2 z-50">
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded hover:bg-gray-100">
            <FilePlus size={18} />
            New File
          </button>

          <button className="flex items-center gap-2 w-full px-3 py-2 rounded hover:bg-gray-100">
            <Upload size={18} />
            Upload File
          </button>

          <button className="flex items-center gap-2 w-full px-3 py-2 rounded hover:bg-gray-100">
            <NotebookPen size={18} />
            Create Note
          </button>
        </div>
      )}
    </div>
  );
}

/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FileText, Plus, Trash2, Pencil } from "lucide-react";
import useAxios from "@/app/hooks/useAxios";

interface User {
  id: string;
  name: string;
  email?: string;
}

interface FileItem {
  id: string;
  name: string;
}

export default function Page() {
  const axios = useAxios();

  const [files, setFiles] = useState<FileItem[]>([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // ---------------- GET USER FROM LOCALSTORAGE ----------------
  useEffect(() => {
    try {
      const userData = localStorage.getItem("user");

      if (userData) {
        const parsedUser: User = JSON.parse(userData);
        setUser(parsedUser);
      }
    } catch (error) {
      console.error("User Parse Error:", error);
      setUser(null);
    }
  }, []);

  // ---------------- FETCH FILES ----------------
  const fetchFiles = async () => {
    try {
      const res = await axios.get("/file");
      setFiles(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, [axios]);

  // ---------------- CREATE ----------------
  const handleCreate = async () => {
    if (!name) {
      Swal.fire({
        icon: "warning",
        title: "Enter file name",
      });
      return;
    }

    if (!user?.id) {
      Swal.fire({
        icon: "error",
        title: "User not found",
        text: "Please login again",
      });
      return;
    }

    try {
      await axios.post("/file/create-file", {
        name,
        userId: user.id,
      });

      Swal.fire({
        icon: "success",
        title: "File Created",
        text: "Your file has been created successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      setName("");
      fetchFiles();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "File not created",
      });
    }
    console.log("name:", name);
    console.log("user:", user);
    console.log("userId:", user?.id);
  };

  // ---------------- DELETE ----------------
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`/file/${id}`);

      Swal.fire({
        icon: "success",
        title: "Deleted",
        text: "File deleted successfully",
        timer: 1200,
        showConfirmButton: false,
      });

      fetchFiles();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Delete failed",
      });
    }
  };

  // ---------------- EDIT ----------------
  const handleEdit = (file: FileItem) => {
    setEditId(file.id);
    setName(file.name);
  };

  // ---------------- UPDATE ----------------
  const handleUpdate = async (editId: string) => {
    try {
      if (!editId) return;
      await axios.put(`/file/${editId}`, { name });

      Swal.fire({
        icon: "success",
        title: "Updated",
        text: "File updated successfully",
        timer: 1200,
        showConfirmButton: false,
      });

      setEditId(null);
      setName("");
      fetchFiles();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update failed",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* HEADER */}
        <div className="flex justify-between items-center flex-wrap gap-3">
          <h1 className="text-3xl font-bold">My Files</h1>

          <div className="flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="File name..."
              className="px-4 py-2 border rounded-xl"
            />

            {editId ? (
              <button
                onClick={() => handleUpdate(editId)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-xl"
              >
                Update
              </button>
            ) : (
              <button
                onClick={handleCreate}
                className="px-4 py-2 bg-black text-white rounded-xl flex items-center gap-1"
              >
                <Plus size={16} />
                Add
              </button>
            )}
          </div>
        </div>

        {/* USER INFO */}
        {user && (
          <div className="text-sm text-gray-600">
            Logged in as: <span className="font-semibold">{user.name}</span>
          </div>
        )}

        {/* LIST */}
        <div className="bg-white rounded-2xl p-5 space-y-3 shadow">
          {files.length === 0 ? (
            <p className="text-gray-400 text-center">No files found</p>
          ) : (
            files.map((file) => (
              <div
                key={file.id}
                className="flex justify-between items-center border-b pb-3"
              >
                <div className="flex items-center gap-2">
                  <FileText size={18} />
                  <span>{file.name}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(file)}
                    className="p-2 hover:bg-gray-100 rounded"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => handleDelete(file.id)}
                    className="p-2 hover:bg-red-100 text-red-500 rounded"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

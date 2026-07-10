"use client";

import { useEffect, useState } from "react";
import { db, storage } from "@/lib/firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { FiUpload, FiFile, FiTrash2, FiDownload } from "react-icons/fi";
import { sendClientNotification } from "@/lib/notify";

// uploaderRole: "client" or "admin" — just tags who added the file.
// canDelete: whether this viewer is allowed to delete files.
// clientEmail: optional — when set and uploaderRole is "admin", the client
// gets an email when a new file is uploaded.
export default function ProjectFiles({ projectId, uploaderRole, canDelete = false, clientEmail }) {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!projectId) return;
    const q = query(
      collection(db, "clientProjects", projectId, "files"),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setFiles(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [projectId]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      alert("File too large — 10MB max.");
      return;
    }
    setUploading(true);
    try {
      const path = `clientFiles/${projectId}/${Date.now()}_${file.name}`;
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      await addDoc(collection(db, "clientProjects", projectId, "files"), {
        name: file.name,
        url,
        path,
        uploadedBy: uploaderRole,
        createdAt: new Date(),
      });

      if (uploaderRole === "admin" && clientEmail) {
        sendClientNotification(
          clientEmail,
          clientEmail.split("@")[0],
          "New file added to your project",
          `Softtechnix added a new file (${file.name}) to your project. Log in at softtechnix.com/portal to view and download it.`
        );
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed. Try again.");
    }
    setUploading(false);
    e.target.value = "";
  };

  const handleDelete = async (file) => {
    try {
      if (file.path) await deleteObject(ref(storage, file.path));
    } catch (err) {
      console.error(err);
    }
    await deleteDoc(doc(db, "clientProjects", projectId, "files", file.id));
  };

  return (
    <div className="mt-3 pt-3 border-t border-violet/10">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-semibold opacity-70">Files</p>
        <label className="flex items-center gap-1 text-xs text-violet cursor-pointer hover:underline">
          <FiUpload size={12} />
          {uploading ? "Uploading..." : "Upload"}
          <input type="file" onChange={handleUpload} disabled={uploading} className="hidden" />
        </label>
      </div>
      {files.length === 0 ? (
        <p className="text-xs opacity-50">No files yet.</p>
      ) : (
        <ul className="space-y-1.5">
          {files.map((f) => (
            <li
              key={f.id}
              className="flex items-center justify-between gap-2 text-xs bg-violet/5 rounded-lg px-3 py-2"
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <FiFile className="shrink-0 text-violet" />
                <span className="truncate">{f.name}</span>
                <span className="opacity-40 shrink-0">
                  ({f.uploadedBy === "admin" ? "Softtechnix" : "You"})
                </span>
              </span>
              <span className="flex items-center gap-2 shrink-0">
                <a href={f.url} target="_blank" rel="noreferrer" aria-label="Download">
                  <FiDownload className="hover:text-violet" />
                </a>
                {canDelete && (
                  <button onClick={() => handleDelete(f)} aria-label="Delete">
                    <FiTrash2 className="text-red-500 hover:text-red-600" />
                  </button>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

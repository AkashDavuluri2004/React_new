import React, { useState } from "react";

export default function UserCard({ user, onSelect }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <h3 className="font-semibold">{user.name}</h3>
      <p className="text-sm">{user.job} — {user.city}</p>
      <p className="text-sm mt-2 text-gray-600">{user.email}</p>

      <div className="mt-3 flex gap-2">
        <button
          className="px-3 py-1 border rounded"
          onClick={() => setLiked(!liked)}
        >
          {liked ? "Liked" : "Like"}
        </button>

        <button
          className="px-3 py-1 bg-gray-200 rounded"
          onClick={() => onSelect(user)}
        >
          Select
        </button>
      </div>
    </div>
  );
}


import React from "react";

export default function SearchBar({ query, setQuery }) {
  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search users..."
      className="w-full p-2 border rounded"
    />
  );
}

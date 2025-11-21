import React, { useState, useEffect } from "react";
import users from "./data/users";

import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";

export default function App() {
  const [allUsers] = useState(users);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(allUsers);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filtering Logic
  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      const q = query.trim().toLowerCase();

      if (!q) setFiltered(allUsers);
      else {
        setFiltered(
          allUsers.filter(
            (user) =>
              user.name.toLowerCase().includes(q) ||
              user.city.toLowerCase().includes(q) ||
              user.job.toLowerCase().includes(q)
          )
        );
      }

      setLoading(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, [query, allUsers]);

  return (
    <div className="p-6 bg-slate-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Users Grid</h1>

      <SearchBar query={query} setQuery={setQuery} />

      <div className="mt-4">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <UserList list={filtered} onSelect={setSelectedUser} />
        )}
      </div>

      <div className="mt-6 p-4 bg-white border rounded">
        {selectedUser ? (
          <>
            <h2 className="font-semibold">Selected User</h2>
            <p>Name: {selectedUser.name}</p>
            <p>City: {selectedUser.city}</p>
            <p>Job: {selectedUser.job}</p>
            <p>Email: {selectedUser.email}</p>
          </>
        ) : (
          <p>No user selected. Click \"Select\" on a card.</p>
        )}
      </div>
    </div>
  );
}



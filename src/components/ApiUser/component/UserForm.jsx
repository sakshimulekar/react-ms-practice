import { useState, useEffect } from "react";

function UserForm({ selectedUser, onSubmit, onCancel, submitting }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    setName(selectedUser?.name || "");
    setEmail(selectedUser?.email || "");
  }, [selectedUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      return;
    }

    await onSubmit({
      name: name.trim(),
      email: email.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : selectedUser ? "Update User" : "Add User"}
      </button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default UserForm;

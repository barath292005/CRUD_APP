import { useState } from "react";
import API from "../services/api";

function UserForm({ refreshUsers }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) return;

    try {
      await API.post("/", form);
      setForm({ name: "", email: "" });
      refreshUsers(); // 🔥 THIS WAS MISSING
    } catch (err) {
      console.error(err);
      alert("Failed to add user");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <button type="submit">Add User</button>
    </form>
  );
}

export default UserForm;

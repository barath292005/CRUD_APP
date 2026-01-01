import { useEffect, useState } from "react";
import axios from "axios";

function UserForm({ fetchUsers, editUser, setEditUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
      setAge(editUser.age);
    }
  }, [editUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editUser) {
      await axios.put(
        `http://localhost:5000/users/update/${editUser._id}`,
        { name, email, age }
      );
      setEditUser(null);
    } else {
      await axios.post("http://localhost:5000/users/create", {
        name,
        email,
        age,
      });
    }

    setName("");
    setEmail("");
    setAge("");
    fetchUsers();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button type="submit">
        {editUser ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default UserForm;

import { useEffect, useState } from "react";
import axios from "axios";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">
      <h2>MERN CRUD App (Vite)</h2>

      <UserForm
        fetchUsers={fetchUsers}
        editUser={editUser}
        setEditUser={setEditUser}
      />

      <UserList
        users={users}
        fetchUsers={fetchUsers}
        setEditUser={setEditUser}
      />
    </div>
  );
}

export default App;

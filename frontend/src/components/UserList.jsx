
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/users")
      .then(res => setUsers(res.data));
  }, []);

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    window.location.reload();
  };

  return (
    <div>
      <h2>User List</h2>

      {users.map(user => (
        <div key={user._id}>
          <p>
            {user.name} | {user.email} | {user.age}
          </p>

          {/* EDIT PAGE BUTTON */}
          <Link to={`/edit/${user._id}`}>
            <button>Edit</button>
          </Link>

          {/* DELETE BUTTON */}
          <button onClick={() => deleteUser(user._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserList;

import axios from "axios";

function UserList({ users, fetchUsers, setEditUser }) {
  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/users/delete/${id}`);
    fetchUsers();
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u._id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.age}</td>
            <td>
              <button
                className="action-btn edit-btn"
                onClick={() => setEditUser(u)}
              >
                Edit
              </button>

              <button
                className="action-btn delete-btn"
                onClick={() => deleteUser(u._id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserList;

import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [reload, setReload] = useState(false);

  return (
    <div className="app-container">
      <h1>MERN CRUD App</h1>

      <UserForm refreshUsers={() => setReload(!reload)} />
      <UserList reload={reload} />
    </div>
  );
}

export default App;

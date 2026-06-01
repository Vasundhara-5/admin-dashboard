import { useEffect, useState } from "react";
import {
  getUsers,
  addUser,
  deleteUser,
  updateUser,
} from "../services/api";
import Sidebar from "../components/Sidebar";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  // FETCH USERS

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    getUsers()
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // ADD USER

  const handleAddUser = () => {
    const newUser = {
      name,
      email,
    };

    addUser(newUser)
      .then(() => {
        fetchUsers();
        setName("");
        setEmail("");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // EDIT USER

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  };

  // UPDATE USER

  const handleUpdateUser = () => {
    updateUser(editId, {
      name,
      email,
    })
      .then(() => {
        fetchUsers();

        setEditId(null);
        setName("");
        setEmail("");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // DELETE USER

  const handleDelete = (id) => {
    deleteUser(id)
      .then(() => {
        fetchUsers();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // SEARCH FILTER

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ padding: "20px", width: "100%" }}>
        <h1>Users Page</h1>

        {/* Form */}

        <div
          style={{
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              padding: "10px",
              marginRight: "10px",
            }}
          />

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "10px",
              marginRight: "10px",
            }}
          />

          {editId ? (
            <button
              onClick={handleUpdateUser}
              style={{
                padding: "10px 20px",
                background: "green",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Update User
            </button>
          ) : (
            <button
              onClick={handleAddUser}
              style={{
                padding: "10px 20px",
                background: "#3b82f6",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Add User
            </button>
          )}
        </div>

        {/* Search */}

        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            marginBottom: "20px",
          }}
        />

        {/* Table */}

        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            width: "100%",
          }}
        >
          <thead
            style={{
              background: "#1e293b",
              color: "white",
            }}
          >
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>

                <td>
                  <button
                    onClick={() => handleEdit(user)}
                    style={{
                      background: "orange",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      marginRight: "10px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(user.id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
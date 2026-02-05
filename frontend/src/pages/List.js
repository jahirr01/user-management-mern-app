import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function List() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [openMenuId, setOpenMenuId] = useState(null);

  const menuRef = useRef();

  const fetchUsers = async (pageNumber = page) => {
    const res = await axios.get(
      `https://user-management-mern-9a3e.onrender.com/api/users?search=${search}&page=${pageNumber}`
    );
    setUsers(res.data.users);
    setPages(res.data.pages);
    setPage(pageNumber);
  };

  useEffect(() => {
    fetchUsers(1);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(`https://user-management-mern-9a3e.onrender.com/api/users/${id}`, { status });
    fetchUsers(page);
  };

  const deleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await axios.delete(`https://user-management-mern-9a3e.onrender.com/api/users/${id}`);
      fetchUsers(page);
    }
  };

  return (
    <div className="container">
      {/* Top Bar */}
      <div className="top-bar">
        <div>
          <input
            className="search-input"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn" onClick={() => fetchUsers(1)}>
            Search
          </button>
        </div>

        <div>
          <Link to="/add" className="btn">+ Add User</Link>
          <button
            className="btn secondary"
            onClick={() =>
              window.open("https://user-management-mern-9a3e.onrender.com/api/users/export/csv")
            }
          >
            Export To Csv
          </button>
        </div>
      </div>

      {/* Table */}
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Status</th>
            <th>Profile</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="7">No users found</td>
            </tr>
          ) : (
            users.map((u, index) => (
              <tr key={u._id}>
                <td>{(page - 1) * 5 + index + 1}</td>
                <td>{u.fullName}</td>
                <td>{u.email}</td>
                <td>{u.gender}</td>

                <td>
                  <select
                    className={`status ${u.status}`}
                    value={u.status}
                    onChange={(e) =>
                      updateStatus(u._id, e.target.value)
                    }
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </td>

                <td>
                  <img
                    src={
                      u.profile ||
                      "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    }
                    className="avatar"
                    alt="profile"
                  />
                </td>

                {/* ACTION MENU */}
                <td className="action-cell">
                  <span
                    className="dots"
                    onClick={() =>
                      setOpenMenuId(openMenuId === u._id ? null : u._id)
                    }
                  >
                    &#8942;
                  </span>

                  {openMenuId === u._id && (
                    <div className="dropdown" ref={menuRef}>
                      <Link to={`/view/${u._id}`}>View</Link>
                      <Link to={`/edit/${u._id}`}>Edit</Link>
                      <span onClick={() => deleteUser(u._id)}>Delete</span>
                    </div>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        {[...Array(pages)].map((_, i) => (
          <button
            key={i}
            className={page === i + 1 ? "active-page" : ""}
            onClick={() => fetchUsers(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

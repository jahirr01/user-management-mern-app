import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

export default function View() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get(`https://user-management-mern-9a3e.onrender.com/api/users/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!user) {
    return <p className="container">Loading...</p>;
  }

  return (
    <div className="container">
      <h2>User Details</h2>

      <div className="view-card">
        <img
          src={
            user.profile ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="profile"
          className="view-avatar"
        />

        <div className="view-info">
          <p><strong>ID:</strong> {user._id}</p>
          <p><strong>Full Name:</strong> {user.fullName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Gender:</strong> {user.gender}</p>
          <p><strong>Status:</strong> {user.status}</p>
        </div>
      </div>

      <Link to="/" className="btn">Back to List</Link>
    </div>
  );
}

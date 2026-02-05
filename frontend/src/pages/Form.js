import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function Form() {
  const [data, setData] = useState({
    fullName: "",
    email: "",
    gender: "M",
    status: "Active",
    profile: ""
  });

  const { id } = useParams();
  const navigate = useNavigate();

  /* Load user when editing */
  useEffect(() => {
    if (id) {
      axios
        .get(`https://user-management-mern-9a3e.onrender.com/api/users/
${id}`)
        .then((res) => setData(res.data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation (important)
    if (!data.fullName || !data.email || !data.gender) {
      alert("Please fill all required fields");
      return;
    }

    try {
      if (id) {
        await axios.put(
          `https://user-management-mern-9a3e.onrender.com/api/users/${id}`,
          data
        );
      } else {
        await axios.post(
          "https://user-management-mern-9a3e.onrender.com/api/users",
          data
        );
      }
      navigate("/");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(
        error.response?.data?.message ||
        "Error adding user. Email may already exist."
      );
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>{id ? "Edit User" : "Add User"}</h3>

      <input
        name="fullName"
        placeholder="Full Name"
        value={data.fullName}
        onChange={handleChange}
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={handleChange}
      />

      <select
        name="gender"
        value={data.gender}
        onChange={handleChange}
      >
        <option value="M">Male</option>
        <option value="F">Female</option>
      </select>

      <select
        name="status"
        value={data.status}
        onChange={handleChange}
      >
        <option>Active</option>
        <option>Inactive</option>
      </select>

      <input
        name="profile"
        placeholder="Profile Image URL (optional)"
        value={data.profile}
        onChange={handleChange}
      />

      <button className="btn">Save User</button>
    </form>
  );
}

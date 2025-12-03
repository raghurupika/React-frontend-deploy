import { useEffect, useState } from "react";
import api from "./api";
import { useAuth } from "./AuthContext";

const Students = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      const res = await api.get("/students/");
      setStudents(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load students");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/students/", { name, email });
      setStudents((prev) => [...prev, res.data]);
      setName("");
      setEmail("");
    } catch (err) {
      console.error(err);
      setError("Failed to create student (maybe not admin?)");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Students</h2>
      {user && <p>Logged in as: {user.username} ({user.role})</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {user?.role === "admin" && (
        <form onSubmit={handleCreate} style={{ marginBottom: 20 }}>
          <h3>Create Student (Admin only)</h3>
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            placeholder="Email"
            style={{ marginLeft: 8 }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" style={{ marginLeft: 8 }}>
            Add
          </button>
        </form>
      )}

      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} - {s.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Students;

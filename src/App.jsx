
import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    course: ""
  });

  const [editId, setEditId] = useState(null); // ⭐ for update

  // 🔹 Fetch data
  const getData = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  useEffect(() => {
    getData();
  }, []);

  // 🔹 Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 CREATE + UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // ✅ UPDATE
      await axios.put(
        `http://localhost:5000/api/students/${editId}`,
        form
      );
      setEditId(null);
    } else {
      // ✅ CREATE
      await axios.post("http://localhost:5000/api/students", form);
    }

    setForm({ name: "", age: "", course: "" }); // clear form
    getData(); // refresh list
  };

  // 🔹 DELETE
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    getData();
  };

  // 🔹 EDIT (load data into form)
  const handleEdit = (student) => {
    setForm({
      name: student.name,
      age: student.age,
      course: student.course
    });
    setEditId(student._id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student CRUD App</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />
        <input
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
        />

        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* LIST */}
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            {s.name} - {s.age} - {s.course}

            <button onClick={() => handleEdit(s)}>Edit</button>
            <button onClick={() => handleDelete(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
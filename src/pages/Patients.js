import { useState, useEffect } from "react";
import API from "../api";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    condition: ""
  });
  const [editId, setEditId] = useState(null);

  // 🔥 FETCH PATIENTS FROM DJANGO
  useEffect(() => {
    API.get("patients/")
      .then((res) => setPatients(res.data))
      .catch((err) => console.error(err));
  }, []);

  // 🔄 HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ➕ ADD / ✏️ UPDATE PATIENT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.age || !formData.condition) {
      alert("All fields are required");
      return;
    }

    if (editId) {
      // ✏️ UPDATE
      API.put(`patients/${editId}/`, formData)
        .then((res) => {
          setPatients(
            patients.map((p) => (p.id === editId ? res.data : p))
          );
          setEditId(null);
          setFormData({ name: "", age: "", condition: "" });
        })
        .catch((err) => console.error(err));
    } else {
      // ➕ CREATE
      API.post("patients/", formData)
        .then((res) => {
          setPatients([...patients, res.data]);
          setFormData({ name: "", age: "", condition: "" });
        })
        .catch((err) => console.error(err));
    }
  };

  // ❌ DELETE PATIENT
  const handleDelete = (id) => {
    API.delete(`patients/${id}/`)
      .then(() => {
        setPatients(patients.filter((p) => p.id !== id));
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h2 className="mb-3">Patient Management</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          className="form-control mb-2"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="condition"
          placeholder="Medical Condition"
          value={formData.condition}
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          {editId ? "Update Patient" : "Add Patient"}
        </button>
      </form>

      {/* TABLE */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Condition</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.condition}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => {
                    setFormData({
                      name: p.name,
                      age: p.age,
                      condition: p.condition
                    });
                    setEditId(p.id);
                  }}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Patients;
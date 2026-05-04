import { useEffect, useState } from "react";
import API from "../api";
import { toast } from "react-toastify";

function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: ""
  });

  const [editId, setEditId] = useState(null);

  // 🔥 LOAD FROM DJANGO
  useEffect(() => {
    API.get("appointments/")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBook = (e) => {
    e.preventDefault();

    if (!formData.patient || !formData.doctor || !formData.date || !formData.time) {
      toast.error("All fields are required");
      return;
    }

    if (editId) {
      API.put(`appointments/${editId}/`, formData)
        .then((res) => {
          setAppointments(
            appointments.map((a) => (a.id === editId ? res.data : a))
          );
          setEditId(null);
          setFormData({ patient: "", doctor: "", date: "", time: "" });
          toast.success("Appointment updated");
        })
        .catch((err) => console.error(err));
    } else {
      API.post("appointments/", formData)
        .then((res) => {
          setAppointments([...appointments, res.data]);
          setFormData({ patient: "", doctor: "", date: "", time: "" });
          toast.success("Appointment booked");
        })
        .catch((err) => console.error(err));
    }
  };

  const handleDelete = (id) => {
    API.delete(`appointments/${id}/`)
      .then(() => {
        setAppointments(appointments.filter((a) => a.id !== id));
        toast.error("Appointment cancelled");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container-fluid">
      <h2 className="mb-4">📅 Appointments</h2>

      <div className="card border-0 shadow-sm p-4 mb-4">
        <h5>Book Appointment</h5>

        <form onSubmit={handleBook} className="row g-2">

          <div className="col-md-3">
            <input name="patient" className="form-control" placeholder="Patient Name" value={formData.patient} onChange={handleChange} />
          </div>

          <div className="col-md-3">
            <input name="doctor" className="form-control" placeholder="Doctor Name" value={formData.doctor} onChange={handleChange} />
          </div>

          <div className="col-md-2">
            <input type="date" name="date" className="form-control" value={formData.date} onChange={handleChange} />
          </div>

          <div className="col-md-2">
            <input type="time" name="time" className="form-control" value={formData.time} onChange={handleChange} />
          </div>

          <div className="col-md-2">
            <button className="btn btn-primary w-100">
              {editId ? "Update" : "Book"}
            </button>
          </div>

        </form>
      </div>

      <div className="card border-0 shadow-sm p-4">
        <h5>Scheduled Appointments</h5>

        {appointments.length === 0 ? (
          <p>No appointments yet</p>
        ) : (
          <table className="table table-hover mt-3">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.patient}</td>
                  <td>{a.doctor}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => {
                        setFormData({
                          patient: a.patient,
                          doctor: a.doctor,
                          date: a.date,
                          time: a.time
                        });
                        setEditId(a.id);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(a.id)}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// ✅ MUST BE AT THE END
export default Appointments;
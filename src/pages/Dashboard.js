import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { getCurrentUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Dashboard() {
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

  // 🔐 AUTH PROTECTION
  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate("/login");
    }
  }, [navigate]);

  // 📦 LOAD PATIENTS DATA
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(saved);
  }, []);

  const totalPatients = patients.length;
  const totalDoctors = 3;

  // 📊 CONDITION ANALYSIS
  const conditionCounts = patients.reduce(
    (acc, { condition = "Other" }) => {
      if (condition === "Fever") acc.Fever++;
      else if (condition === "Malaria") acc.Malaria++;
      else acc.Other++;
      return acc;
    },
    { Fever: 0, Malaria: 0, Other: 0 }
  );

  // 📈 CHART DATA
  const data = {
    labels: ["Fever", "Malaria", "Other"],
    datasets: [
      {
        label: "Patients",
        data: [
          conditionCounts.Fever,
          conditionCounts.Malaria,
          conditionCounts.Other
        ],
        backgroundColor: ["#0d6efd", "#198754", "#ffc107"]
      }
    ]
  };

  return (
    <div className="container-fluid">
      <h2 className="mb-4 fw-bold">📊 Hospital Dashboard</h2>

      {/* 🔢 STATS */}
      
  <div className="row g-3 mb-4">

  <div className="col-md-4">
    <div className="card border-0 shadow-sm p-4 text-center" style={{ borderRadius: "12px" }}>
      <h6 className="text-muted">Total Patients</h6>
      <h2 className="text-primary fw-bold">{totalPatients}</h2>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card border-0 shadow-sm p-4 text-center" style={{ borderRadius: "12px" }}>
      <h6 className="text-muted">Doctors</h6>
      <h2 className="text-success fw-bold">{totalDoctors}</h2>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card border-0 shadow-sm p-4 text-center" style={{ borderRadius: "12px" }}>
      <h6 className="text-muted">Active Cases</h6>
      <h2 className="text-warning fw-bold">{totalPatients}</h2>
    </div>
  </div>

</div>

      {/* 📊 CHART */}
      <div className="card border-0 shadow-sm p-4">
        <h5 className="mb-3">Patient Analytics</h5>

        <div style={{ height: "300px" }}>
          <Bar
            data={data}
            options={{
              responsive: true,
              maintainAspectRatio: false
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
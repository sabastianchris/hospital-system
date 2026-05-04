function Doctors() {
  const doctors = [
    { name: "Dr. John Doe", specialty: "Cardiologist" },
    { name: "Dr. Jane Smith", specialty: "Neurologist" },
    { name: "Dr. Mike Brown", specialty: "Orthopedic" }
  ];

  return (
    <div>
      <h2 className="mb-4">Doctors</h2>

      <div className="row">
        {doctors.map((doc, index) => (
          <div className="col-md-4" key={index}>
            <div className="card shadow mb-3">
              <div className="card-body">
                <h5>{doc.name}</h5>
                <p>{doc.specialty}</p>
                <button className="btn btn-primary btn-sm">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;
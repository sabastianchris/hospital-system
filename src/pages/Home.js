function Home() {
  return (
    <div className="text-center">
      <title>Medistar Hospital</title>
      <h1 className="mb-3">Medistar Hospital System</h1>
      <p className="lead">
        A modern solution to manage patients, doctors, and hospital operations.
      </p>

      <div className="mt-4">
        <a href="/dashboard" className="btn btn-primary me-2">
          Go to Dashboard
        </a>
        <a href="/patients" className="btn btn-success">
          Manage Patients
        </a>
      </div>
    </div>
  );
}

export default Home;
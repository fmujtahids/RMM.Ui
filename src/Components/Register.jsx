import { FaUser, FaEnvelope, FaLock, FaUserPlus } from "react-icons/fa";

function Register({ goToLogin }) {
  return (
    <div className="card border-0 shadow-lg rounded-4 p-4">
      <div className="text-center mb-4">
        <i className="bi bi-person-plus-fill display-3 text-success"></i>

        <h2 className="fw-bold mt-3">Create Account</h2>

        <p className="text-muted">
          Register to access the Menu Management System.
        </p>
      </div>

      <form>
        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>

          <div className="input-group">
            <span className="input-group-text">
              <FaUser />
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>

          <div className="input-group">
            <span className="input-group-text">
              <FaEnvelope />
            </span>

            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">Password</label>

          <div className="input-group">
            <span className="input-group-text">
              <FaLock />
            </span>

            <input
              type="password"
              className="form-control"
              placeholder="Create a password"
            />
          </div>
        </div>

        <button className="btn btn-success w-100 py-2">
          <FaUserPlus className="me-2" />
          Register
        </button>
      </form>

      <hr />

      <p className="text-center mb-0">
        Already have an account?{" "}
        <button className="btn btn-link p-0" onClick={goToLogin}>
          Login
        </button>
      </p>
    </div>
  );
}

export default Register;

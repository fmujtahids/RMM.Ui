import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";

function Login({ goToRegister }) {
  return (
    <div
      className="card border-0 shadow-lg rounded-4 p-4 d-flex"
      style={{ width: "40%" }}
    >
      <div className="text-center mb-4">
        <i className="bi bi-shop display-3 text-primary"></i>

        <h2 className="fw-bold mt-3">Welcome Back</h2>

        <p className="text-muted">Login to manage your resturant menu.</p>
      </div>

      <form>
        <div className="mb-3">
          <label className="form-label fw-semibold">Email Address</label>
          <div className="input-group">
            <span className="input-group-text">
              <FaEnvelope />
            </span>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Your EMail"
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <div className="input-group">
            <span className="input-group-text">
              <FaLock />
            </span>
            <input
              type="password"
              className="form-control"
              placeholder="Enter Your Password"
            />
          </div>
        </div>

        <div className="mb-4 d-flex justify-content-between">
          <div className="form-check">
            <input type="checkbox" className="form-check-input" />
            <label className="form-check-label">Remember Me</label>
          </div>

          <a href="#" className="text-decoration-none">
            Forgot Password
          </a>
        </div>

        <button className="btn btn-primary w-100 py-2">
          <FaSignInAlt className="me-2" />
          Login
        </button>
      </form>

      <hr />

      <p className="text-center mb-0">
        Don't have an account?{" "}
        <button className="btn btn-link p-0" onClick={goToRegister}>
          Register
        </button>
      </p>
    </div>
  );
}

export default Login;

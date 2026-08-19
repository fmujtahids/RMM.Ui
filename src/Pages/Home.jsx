import { Link } from "react-router-dom";
import "../Pages/Auth";

function Home() {
  return (
    <div className="bg-light">
      {/* Hero Section */}
      <section className="py-5 bg-white border-bottom shadow-sm">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 className="display-5 fw-bold text-dark">
                Menu Management System
              </h1>

              <p className="lead text-secondary mt-3">
                A modern restaurant menu management solution built using
                <strong> React</strong>, <strong>ASP.NET Core Web API</strong>,
                <strong> SQL Server</strong>, and{" "}
                <strong>Entity Framework Core</strong>.
              </p>

              <p className="text-muted">
                Manage your menu items efficiently with secure authentication,
                fast searching, advanced filtering, pagination, and complete
                CRUD functionality.
              </p>

              <Link
                className="btn btn-primary btn-lg mt-3 px-4"
                to="/Auth"
                style={{ textDecoration: "none", color: "white" }}
              >
                Login
              </Link>
            </div>

            <div className="col-lg-5 text-center mt-5 mt-lg-0">
              <i
                className="bi bi-grid-3x3-gap-fill text-primary"
                style={{ fontSize: "180px" }}
              ></i>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">System Features</h2>
            <p className="text-muted">
              Everything required for modern menu management.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <i className="bi bi-pencil-square display-4 text-primary"></i>

                  <h4 className="mt-3">CRUD Operations</h4>

                  <p className="text-muted">
                    Create, update, delete and manage menu items with ease.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <i className="bi bi-search display-4 text-success"></i>

                  <h4 className="mt-3">Smart Search</h4>

                  <p className="text-muted">
                    Instantly search menu items by name or category.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <i className="bi bi-funnel-fill display-4 text-warning"></i>

                  <h4 className="mt-3">Advanced Filters</h4>

                  <p className="text-muted">
                    Filter menus by category, price, availability and more.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <i className="bi bi-person-lock display-4 text-danger"></i>

                  <h4 className="mt-3">Authentication</h4>

                  <p className="text-muted">
                    Secure login with role-based authorization using JWT.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <i className="bi bi-layers display-4 text-info"></i>

                  <h4 className="mt-3">Pagination</h4>

                  <p className="text-muted">
                    Efficiently browse large datasets with server-side
                    pagination.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body text-center">
                  <i className="bi bi-speedometer2 display-4 text-primary"></i>

                  <h4 className="mt-3">Fast Performance</h4>

                  <p className="text-muted">
                    Optimized API responses using Entity Framework Core.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-5 bg-white border-top border-bottom">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3">
              <h2 className="fw-bold text-primary">100%</h2>
              <p className="text-muted">Responsive</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-success">JWT</h2>
              <p className="text-muted">Secure Authentication</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-warning">CRUD</h2>
              <p className="text-muted">Menu Management</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-danger">REST API</h2>
              <p className="text-muted">Modern Architecture</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Technology Stack</h2>
          </div>

          <div className="d-flex justify-content-center flex-wrap gap-3">
            <span className="badge bg-primary p-3 fs-6">React</span>

            <span className="badge bg-success p-3 fs-6">
              ASP.NET Core Web API
            </span>

            <span className="badge bg-secondary p-3 fs-6">
              Entity Framework Core
            </span>

            <span className="badge bg-dark p-3 fs-6">SQL Server</span>

            <span className="badge bg-warning text-dark p-3 fs-6">
              Bootstrap 5
            </span>

            <span className="badge bg-danger p-3 fs-6">JWT Authentication</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

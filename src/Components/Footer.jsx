import { FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light mt-auto border-top">
      <div className="container py-4">
        <div className="row">
          {/* Company */}
          <div className="col-md-4 mb-3 mb-md-0">
            <h5 className="fw-bold">Restaurant Menu Manager</h5>

            <p className="text-light-emphasis mb-0">
              A modern restaurant management solution built with React, ASP.NET
              Core Web API and SQL Server.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3 mb-md-0">
            <h6 className="fw-semibold mb-3">Quick Links</h6>

            <ul className="list-unstyled">
              <li className="mb-2">
                <a
                  href="/"
                  className="text-decoration-none text-light-emphasis"
                >
                  Home
                </a>
              </li>

              <li className="mb-2">
                <a
                  href="/MainPage"
                  className="text-decoration-none text-light-emphasis"
                >
                  Menu
                </a>
              </li>

              <li>
                <a
                  href="/Auth"
                  className="text-decoration-none text-light-emphasis"
                >
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Technologies */}
          <div className="col-md-4">
            <h6 className="fw-semibold mb-3">Technology Stack</h6>

            <div className="d-flex flex-wrap gap-2">
              <span className="badge bg-primary">React</span>

              <span className="badge bg-success">ASP.NET Core</span>

              <span className="badge bg-secondary">SQL Server</span>

              <span className="badge bg-info text-dark">EF Core</span>

              <span className="badge bg-warning text-dark">Bootstrap</span>
            </div>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <small className="text-light-emphasis">
            © {new Date().getFullYear()} Restaurant Menu Manager. All rights
            reserved.
          </small>

          <div className="mt-3 mt-md-0">
            <a
              href="https://www.github.com/fmujtahids"
              className="text-light me-3"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://linkedin.com/in/fmujtahid"
              className="text-light me-3"
            >
              <FaLinkedin size={20} />
            </a>

            <a href="http://furqaan.netlify.app" className="text-light">
              <FaGlobe size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import { Link, Route } from "react-router-dom";
function Navbar() {
  const isLoggedin = false;

  return (
    <nav class="navbar navbar-expand-lg navbar-light bg-light p-3">
      <a class="navbar-brand" href="/">
        Resturant Menu Manager
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav">
          <Link className="nav-link" to="/">
            Home
          </Link>

          {isLoggedin && (
            <Link className="nav-link" to="/MainPage">
              Menu
            </Link>
          )}
        </ul>

        <ul className="navbar-nav ms-auto">
          <li>
            <Link className="nav-link" to="/Auth">
              Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

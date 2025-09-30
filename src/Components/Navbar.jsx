import React from "react";

export default function Navbar({ filter, setFilter, searchTerm, setSearchTerm }) {
  const handleSearch = (e) => e.preventDefault();

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid">
        <a className="brand" href="#">
          <i className="bi bi-google">GIPPI</i>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Dropdown Filter */}
            <li className="nav-item dropdown">
              <a
                className="dropdown-toggle"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Filter ({filter})
              </a>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                <li>
                  <button className="dropdown-item" onClick={() => setFilter("All")}>
                    All
                  </button>
                </li>
                <li>
                  <button className="dropdown-item" onClick={() => setFilter("Active")}>
                    Active
                  </button>
                </li>
                <li>
                  <button className="dropdown-item" onClick={() => setFilter("Paused")}>
                    Paused
                  </button>
                </li>
              </ul>
            </li>
          </ul>

          {/* Search box */}
          <form className="d-flex" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search by Campaign"
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>
        </div>
      </div>
    </nav>
  );
}

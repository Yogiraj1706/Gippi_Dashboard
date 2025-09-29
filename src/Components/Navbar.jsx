import React, { useState } from "react";
import campaign_data from "../data/campaign_data.json"; // adjust path
import Heading from "./Heading";


export default function Navbar() {
  // Main campaigns state
  const [campaigns, setCampaigns] = useState(campaign_data);
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Filtered campaigns based on dropdown and search
  const filteredCampaigns = campaigns.filter((c) => {
    const matchesFilter = filter === "All" ? true : c.status === filter;
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Toggle status function
  const toggleStatus = (id) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === "Active" ? "Paused" : "Active" } : c
      )
    );
  };

  // Handle search form submit
  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Gippi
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
                  className="nav-link dropdown-toggle"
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
                placeholder="Campaign"
                aria-label="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>

      <Heading />

      {/* Campaign Table */}
      <div className="container mt-3">
        {/* Header Row */}
        <div className="row fw-bold bg-light p-2 border">
          <div className="col">Campaign</div>
          <div className="col">Status</div>
          <div className="col">Clicks</div>
          <div className="col">Cost</div>
          <div className="col">Impressions</div>
        </div>

        {/* Data Rows */}
        {filteredCampaigns.map((campaign) => (
          <div key={campaign.id} className="row p-2 border align-items-center">
            <div className="col">{campaign.name}</div>

            {/* Status Toggle */}
            <div className="col d-flex align-items-center">
              <label className="form-check-label me-3" htmlFor={`switch-${campaign.id}`}>
                {campaign.status}
              </label>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`switch-${campaign.id}`}
                  checked={campaign.status === "Active"}
                  onChange={() => toggleStatus(campaign.id)}
                />
              </div>
            </div>

            <div className="col">{campaign.clicks}</div>
            <div className="col">${campaign.cost}</div>
            <div className="col">{campaign.impressions}</div>
          </div>
        ))}
      </div>
    </>
  );
}

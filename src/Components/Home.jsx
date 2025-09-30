import React, { useState } from "react";
import campaign_data from "../data/campaign_data.json";
import Navbar from "./Navbar";
import Heading from "./Heading";

function Home() {
  const [campaigns, setCampaigns] = useState(campaign_data);
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Filtered campaigns
  const filteredCampaigns = campaigns.filter((c) => {
    const matchesFilter = filter === "All" ? true : c.status === filter;
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Toggle status
  const toggleStatus = (id) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === "Active" ? "Paused" : "Active" } : c
      )
    );
  };

  return (
    <>
      {/* Navbar */}
      <Navbar
        filter={filter}
        setFilter={setFilter}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Heading />

      {/* Campaign Table */}
      <div className="container mt-3">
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

export default Home;

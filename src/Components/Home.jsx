import React from "react";
import campaign_data from "../data/campaign_data.json";


function Home() {
  return (
    <div className="container">
      {/* Header Row */}
      <div className="row fw-bold bg-light p-2 border">
        <div className="col">Campaign</div>
        <div className="col">Status</div>
        <div className="col">Clicks</div>
        <div className="col">Cost</div>
        <div className="col">Impressions</div>
      </div>

      {/* Data Rows */}
      {campaign_data.map((campaign) => (
        <div key={campaign.id} className="row p-2 border">
          <div className="col">{campaign.name}</div>
          <div className="col">{campaign.status}</div>
          <div className="col">{campaign.clicks}</div>
          <div className="col">${campaign.cost}</div>
          <div className="col">{campaign.impressions}</div>
        </div>
      ))}
    </div>
  );
}

export default Home;

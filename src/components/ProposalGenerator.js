import React, { useState } from "react";

function ProposalGenerator() {

  const [budget, setBudget] = useState("");
  const [business, setBusiness] = useState("");
  const [result, setResult] = useState(null);

  const generateProposal = async () => {

    const response = await fetch("http://localhost:5000/api/proposal", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        budget,
        business
      })
    });

    const data = await response.json();
    setResult(data);

  };

  return (
    <div className="card">

      <h2>AI B2B Proposal Generator</h2>

      <input
        type="text"
        placeholder="Business Type"
        value={business}
        onChange={(e) => setBusiness(e.target.value)}
      />

      <input
        type="number"
        placeholder="Budget"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
      />

      <button onClick={generateProposal}>
        Generate Proposal
      </button>

      {result && (
        <pre>{JSON.stringify(result, null, 2)}</pre>
      )}

    </div>
  );
}

export default ProposalGenerator;
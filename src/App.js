import React from "react";
import CategoryGenerator from "./components/CategoryGenerator";
import ProposalGenerator from "./components/ProposalGenerator";

function App() {
  return (
    <div className="container">
      <h1>Rayeva AI Systems Assignment</h1>

      <CategoryGenerator />
      <ProposalGenerator />

    </div>
  );
}

export default App;
import React, { useState } from "react";

function CategoryGenerator() {

  const [product, setProduct] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState(null);

  const generateCategory = async () => {

    const response = await fetch("http://localhost:5000/api/category", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        product,
        description
      })
    });

    const data = await response.json();
    setResult(data);

  };

  return (
    <div className="card">

      <h2>AI Auto Category Generator</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />

      <textarea
        placeholder="Product Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={generateCategory}>
        Generate Category
      </button>

      {result && (
        <pre>{JSON.stringify(result, null, 2)}</pre>
      )}

    </div>
  );
}

export default CategoryGenerator;
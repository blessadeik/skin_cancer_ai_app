import React, { useState } from "react";
import SkinToneSelector from "../components/SkinToneSelector";

export default function Detect() {
  const [formData, setFormData] = useState({
    name: "", age: "", sex: "", race: "", skinTone: "", notes: ""
  });
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    data.append("image", file);

    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        body: data
      });
      const prediction = await res.json();
      setResult(prediction);
    } catch (err) {
      setResult({ error: "Prediction failed. Try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="detect">
      <h2>Upload Your Skin Lesion Image for Analysis</h2>
      <p>Fill in the details below and upload a clear image of your skin lesion to receive AI-powered insights.</p>

      <form onSubmit={handleSubmit} style={{ background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", maxWidth: "600px", margin: "20px auto" }}>
        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required style={{ width: "100%", padding: "10px", marginBottom: "10px" }} />
        <input type="number" name="age" placeholder="Age" onChange={handleChange} required style={{ width: "100%", padding: "10px", marginBottom: "10px" }} />
        <select name="sex" onChange={handleChange} style={{ width: "100%", padding: "10px", marginBottom: "10px" }}>
          <option value="">Select Sex</option>
          <option>Male</option><option>Female</option><option>Other</option>
        </select>
        <input type="text" name="race" placeholder="Race/Ethnicity" onChange={handleChange} style={{ width: "100%", padding: "10px", marginBottom: "10px" }} />

        {/* Skin Tone Selector */}
        <SkinToneSelector selectedTone={formData.skinTone} onChange={(tone) => setFormData({ ...formData, skinTone: tone })} />

        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} required style={{ marginTop: "10px", marginBottom: "10px" }} />
        <textarea name="notes" placeholder="Additional Notes" onChange={handleChange} style={{ width: "100%", padding: "10px", height: "80px", marginBottom: "10px" }}></textarea>

        <button type="submit">Submit for Prediction</button>
      </form>

      {/* Loading Spinner */}
      {loading && <p style={{ textAlign: "center", fontSize: "18px" }}>🔄 Analyzing image, please wait...</p>}

      {/* Prediction Result */}
      {result && (
        <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", maxWidth: "600px", margin: "20px auto" }}>
          <h3>🔍 Prediction Result</h3>
          {result.error ? (
            <p style={{ color: "red" }}>{result.error}</p>
          ) : (
            <>
              <p><b>Tumor Type:</b> {result.tumor_type}</p>
              <p><b>Diagnosis:</b> {result.diagnosis}</p>
              <p><b>Recommendation:</b> {result.recommendation}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

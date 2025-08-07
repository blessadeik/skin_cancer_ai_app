import React from "react";

export default function SkinToneSelector({ selectedTone, onChange }) {
  const tones = [12, 34, 56];
  return (
    <div className="skin-tone-selector" style={{ marginBottom: "15px" }}>
      <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Select Skin Tone:</label>
      <div style={{ display: "flex", gap: "10px" }}>
        {tones.map((tone) => (
          <label key={tone} style={{ textAlign: "center" }}>
            <input
              type="radio"
              name="skinTone"
              value={tone}
              checked={selectedTone === tone}
              onChange={(e) => onChange(e.target.value)}
            />
            <img src={`/assets/fitzpatrick_tones/${tone}.png`} alt={`Tone ${tone}`} style={{ width: "50px", borderRadius: "5px", display: "block" }} />
          </label>
        ))}
      </div>
    </div>
  );
}

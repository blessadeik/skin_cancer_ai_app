import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
   <div className="home">
    {/* {Full-Screen Hero} */}
      <section className="hero-split stats-section reveal">
        <div className="hero-image">
          <img src="https://res.cloudinary.com/dv4qabxvt/image/upload/v1753885393/valeria-smirnova-xEK8bas1vqI-unsplash_vgcllb.jpg" alt="AI Skin Detection" />
        </div>
        <div className="hero-content">
          <h2>Your Skin, Your Health – Powered by Trustworthy AI</h2>
          <p>
            Our AI-powered platform helps you assess skin lesions quickly and fairly.  
            We are committed to transparency, fairness, and privacy in healthcare AI.  
            Your health matters. Detect, learn, and stay informed with our cutting-edge AI technology.
          </p>
          <Link to="/detect">
            <button>Try Lesion Detection</button>
          </Link>
        </div>
      </section>

      {/* {More Informational Section} */}

      <section className="info-section stats-section reveal">
        <div className="info-card">
          <img src="https://images.unsplash.com/photo-1580281657521-63d7ac4f82a9" alt="AI Skin Analysis" />
          <h3>AI-Powered Detection</h3>
          <p>Our model is trained on diverse datasets to ensure fairness for all skin tones.</p>
        </div>
        <div className="info-card">
          <img src="https://images.unsplash.com/photo-1551232864-3f89a43b2e9b" alt="Medical Research" />
          <h3>Fair & Transparent</h3>
          <p>Built with fairness and explainability, ensuring equal performance for all skin tones.</p>
        </div>
        <div className="info-card">
          <h3>Privacy First</h3>
          <p>We process your data securely, without storing personal information, in compliance with ethical AI standards.</p>
        </div>
        <div className="info-card">
          <img src="https://images.unsplash.com/photo-1582719478173-2d4cd5b9eebd" alt="Skin Care Awareness" />
          <h3>Skin Health Awareness</h3>
          <p>Access educational resources and articles about skin health in our blog section.</p>
        </div>
      </section>

       <section className="highlight-section stats-section reveal">
        <h2>How We Make AI Trustworthy</h2>
        <ul>
          <li>✔ Diverse datasets to prevent bias</li>
          <li>✔ Explainable predictions with heatmaps</li>
          <li>✔ Continuous improvement with medical feedback</li>
          <li>✔ Transparent model performance metrics</li>
        </ul>
      </section>     

      <section className="stats-section stats-section reveal">
        <h2>📊 Our Impact in Numbers</h2>
        <div className="stats-grid">
            <div className="stat-card">
            <h3 className="counter" data-targer="98">98%</h3>
            <p>Model Accuracy on Test Data</p>
            </div>
            <div className="stat-card">
            <h3>10k+</h3>
            <p>Images Analyzed Across Skin Tones</p>
            </div>
            <div className="stat-card">
            <h3>100%</h3>
            <p>Data Privacy & Security Compliance</p>
            </div>
        </div>
     </section>

    <section className="how-section stats-section reveal">
    <h2>How It Works</h2>
    <div className="how-grid">
        <div className="how-card">
        <h3>1️⃣ Upload</h3>
        <p>Upload a clear picture of your skin lesion using our secure interface.</p>
        </div>
        <div className="how-card">
        <h3>2️⃣ Analyze</h3>
        <p>Our AI model analyzes the image while considering fairness across skin tones.</p>
        </div>
        <div className="how-card">
        <h3>3️⃣ Get Results</h3>
        <p>Receive predictions and educational resources to guide your next steps.</p>
        </div>
    </div>
    </section>

    <section className="fitz-section stats-section reveal">
    <h2>🎨 The Fitzpatrick Skin Tone Scale</h2>
    <p>This tool ensures fairness by testing across different skin tones to minimize bias.</p>
    
    
    <div className="fitz-grid">
        {[1,2,3,4,5,6].map((tone)=>(
        <div key={tone} className="fitz-card">
            <img src={`/assets/fitzpatrick_tones/${tone}.png`} alt={`Tone ${tone}`} />
            <p>Type {tone}</p>
        </div>
        ))}
    </div>
    </section>

    <section className="cancer-info stats-section reveal">
    <h2>🧬 About Skin Cancer</h2>
    <p>Skin cancer is one of the most common cancers worldwide. Early detection dramatically improves treatment outcomes.</p>
    <ul>
        <li>🔹 Basal Cell Carcinoma – Most common, slow growing</li>
        <li>🔹 Squamous Cell Carcinoma – Can spread if untreated</li>
        <li>🔹 Melanoma – The deadliest form, early detection is critical</li>
    </ul>
    <Link to="/blog"><button>Read More in Blog</button></Link>
    </section>


    </div>
  );
}

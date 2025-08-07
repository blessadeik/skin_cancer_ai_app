import React from "react";

export default function About() {
  const team = [
    { name: "Dr. Saroj Pramanik", role: "Research Faculty | Professor", institution: "Morgan State University", img: "https://res.cloudinary.com/dv4qabxvt/image/upload/v1753844358/PramanikSaroj_k6w6yu.jpg" },
    { name: "Blessing Isoyiza Adeika", role: "AI Graduate Mentor | PhD Student", institution: "Morgan State University", img: "https://res.cloudinary.com/dv4qabxvt/image/upload/v1753844576/IMG_7222_oyilyk.jpg" },
    { name: "Mr. Felix Sab", role: "High School Teacher", institution: "High School", img: "https://res.cloudinary.com/dv4qabxvt/image/upload/v1753844590/IMG_1785_zijahq.jpg" },
    { name: "Cara Hicks", role: "Undergraduate Mentee", institution: "Morgan State University", img: "https://via.placeholder.com/150" },
    { name: "Crystal Onyeama", role: "Undergraduate Mentee", institution: "Towson University", img: "https://res.cloudinary.com/dv4qabxvt/image/upload/v1753844131/crystal_shsjjq.jpg" },
    { name: "Kenidee Blakey", role: "Undergraduate Mentee", institution: "Morgan State University", img: "https://res.cloudinary.com/dv4qabxvt/image/upload/v1753844954/kenidee-min_g20idk.jpg" },
    { name: "Omotolani Bello", role: "Undergraduate Mentee", institution: "Alabama A&M", img: "https://res.cloudinary.com/dv4qabxvt/image/upload/v1753844130/6BE673B6-5022-4D32-A51A-254B6BCAE54D_bqmrfu.jpg" }
  ];

  return (
    <div className="about">
      {/* --- Project Overview --- */}
      <section className="about-hero stats-section reveal">
        <h2>About Our Project</h2>
        <p>
          Our research focuses on developing <b>Trustworthy AI for Skin Cancer Detection</b>.  
          The project aims to enhance early detection using deep learning while ensuring fairness, explainability, and privacy.  
          It integrates medical insights and AI-driven analytics to support informed decisions for diverse users.
        </p>
      </section>

      {/* --- Models Section --- */}
      <section className="models-section stats-section reveal">
        <h2> Models Used in Our Research</h2>
        <div className="model-grid">
          <div className="model-card"><h3>ResNet50</h3><p>A deep CNN with residual connections, used for feature-rich image classification.</p></div>
          <div className="model-card"><h3>EfficientNetB0</h3><p>Optimized for performance and efficiency, achieving high accuracy with fewer parameters.</p></div>
          <div className="model-card"><h3>DCAN</h3><p>Dense Contextual Attention Network for capturing detailed lesion patterns.</p></div>
          <div className="model-card"><h3>CNN</h3><p>Convolutional Neural Networks form the backbone for initial lesion analysis.</p></div>
          <div className="model-card"><h3>XGBoost</h3><p>A powerful gradient boosting algorithm applied to structured lesion metadata.</p></div>
          <div className="model-card"><h3>SHAP</h3><p>Explainability tool used to interpret model predictions and highlight important features.</p></div>
        </div>
      </section>

      {/* --- Trust & Ethics --- */}
      <section className="ethics-section stats-section reveal">
        <h2>Trustworthiness & Ethics</h2>
        <p>
          Our AI models are designed with fairness across skin tones, transparency in predictions,  
          and robustness to ensure reliable outputs. We employ <b>explainability techniques</b> like SHAP  
          and GradCAM to make predictions interpretable for medical professionals and users alike.
        </p>
      </section>


        <section className="timeline-section stats-section reveal">
        <h2>📅 Project Milestones</h2>
        <div className="timeline">
            <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <h3>May 2025 – Project Kickoff</h3>
                <p>Initial research and dataset collection focusing on fairness across skin tones.</p>
            </div>
            </div>
            <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <h3>June/July 2025 – Model Development</h3>
                <p>Implemented ResNet50, EfficientNetB0, DCAN, CNN, and XGBoost for lesion analysis.</p>
            </div>
            </div>
            <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <h3>July 2025 – Explainability & Trust</h3>
                <p>Integrated SHAP and GradCAM to make AI predictions interpretable and transparent.</p>
            </div>
            </div>
            <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <h3>Future – Clinical Validation</h3>
                <p>Collaborating with healthcare experts for real-world testing and deployment.</p>
            </div>
            </div>
        </div>
        </section>


      {/* --- Team Section --- */}
      <section className="team-section stats-section reveal">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <img src={member.img} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <small>{member.institution}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

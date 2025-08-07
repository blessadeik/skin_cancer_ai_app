import React from "react";

export default function Blog() {
  const articles = [
    {
      title: "Early Signs of Skin Cancer",
      img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
      desc: "Learn to spot early warning signs and when to consult a doctor."
    },
    {
      title: "Protecting Your Skin from UV Rays",
      img: "https://images.unsplash.com/photo-1606813909042-364f6a5d3e3d",
      desc: "Discover the best ways to shield your skin from harmful UV exposure."
    },
    {
      title: "AI in Dermatology: The Future",
      img: "https://images.unsplash.com/photo-1552346155-1e96e16b2c6d",
      desc: "Explore how AI is revolutionizing skin cancer detection."
    }
  ];

  return (
    <div className="blog" style={{ padding: "40px", maxWidth: "1000px", margin: "auto" }}>
      <h2 style={{ color: "#5A7FC8" }}>📰 Health Articles & Resources</h2>
      <div className="info-section">
        {articles.map((article, i) => (
          <div key={i} className="info-card">
            <img src={article.img} alt={article.title} />
            <h3>{article.title}</h3>
            <p>{article.desc}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <h1>AI-Powered Early Detection for Skin Health</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/detect">Detect</Link>
        <Link to="/about">About</Link>
        <Link to="/blog">Blog</Link>
      </nav>
    </header>
  );
}

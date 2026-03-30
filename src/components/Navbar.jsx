import React, { useState } from "react";
import { useParkingContext } from "../context/ParkingContext";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "📊", roles: ["admin", "staff", "customer"] },
  { id: "parking-map", label: "Slot Map", icon: "🗺️", roles: ["admin", "staff", "customer"] },
  { id: "logging", label: "Entry/Exit", icon: "🚗", roles: ["admin", "staff"] },
  { id: "reservations", label: "Reservations", icon: "📅", roles: ["admin", "staff", "customer"] },
  { id: "billing", label: "Billing", icon: "💰", roles: ["admin", "staff"] },
  { id: "users", label: "Users", icon: "👥", roles: ["admin"] },
];

export default function Navbar() {
  const { currentUser, activePage, setActivePage, logout, stats } = useParkingContext();
  const [menuOpen, setMenuOpen] = useState(false);

  const allowed = NAV_ITEMS.filter(i => i.roles.includes(currentUser?.role));

  return (
    <nav className="pms-navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="brand-icon">🅿</span>
          <div>
            <span className="brand-name">ParkOS</span>
            <span className="brand-sub">Management System</span>
          </div>
        </div>

        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          {allowed.map(item => (
            <button
              key={item.id}
              className={`nav-link-btn ${activePage === item.id ? "active" : ""}`}
              onClick={() => { setActivePage(item.id); setMenuOpen(false); }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="navbar-right">
          <div className="live-badge">
            <span className="live-dot"></span>
            <span>{stats.available} Free</span>
          </div>
          <div className="user-info">
            <div className="user-avatar">{currentUser?.name?.charAt(0)}</div>
            <div className="user-details">
              <span className="user-name">{currentUser?.name}</span>
              <span className={`role-badge role-${currentUser?.role}`}>{currentUser?.role}</span>
            </div>
          </div>
          <button className="btn-logout" onClick={logout} title="Logout">⏻</button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(v => !v)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

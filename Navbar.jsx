import { useState } from "react";

const NavBar = ({ cartCount, onCartOpen, searchQuery, onSearchChange }) => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>🥬</span>
        <span style={styles.logoText}>FreshMart</span>
      </div>

      <div style={styles.searchWrap}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          style={styles.searchInput}
          type="text"
          placeholder="Search fresh produce, dairy, snacks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div style={styles.navRight}>
        <a style={styles.navLink} href="#">Deals</a>
        <a style={styles.navLink} href="#">Categories</a>
        <button style={styles.cartBtn} onClick={onCartOpen}>
          🛒
          {cartCount > 0 && (
            <span style={styles.badge}>{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 40px",
    background: "#1a6b3c",
    boxShadow: "0 2px 16px rgba(0,0,0,0.13)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    gap: 16,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },
  logoIcon: { fontSize: 28 },
  logoText: {
    fontSize: 22,
    fontWeight: 800,
    color: "#fff",
    letterSpacing: "-0.5px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  searchWrap: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    borderRadius: 50,
    padding: "8px 18px",
    flex: 1,
    maxWidth: 480,
    gap: 8,
    boxShadow: "0 1px 6px rgba(0,0,0,0.08)",
  },
  searchIcon: { fontSize: 16, opacity: 0.6 },
  searchInput: {
    border: "none",
    outline: "none",
    fontSize: 14,
    width: "100%",
    background: "transparent",
    color: "#222",
    fontFamily: "'Segoe UI', sans-serif",
  },
  navRight: {
    display: "flex",
    alignItems: "center",
    gap: 24,
    flexShrink: 0,
  },
  navLink: {
    color: "#d4f5e0",
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'Segoe UI', sans-serif",
  },
  cartBtn: {
    background: "#f7c948",
    border: "none",
    borderRadius: 50,
    width: 44,
    height: 44,
    fontSize: 20,
    cursor: "pointer",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 8px rgba(247,201,72,0.4)",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    background: "#e63946",
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    borderRadius: 50,
    width: 18,
    height: 18,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', sans-serif",
  },
};

export default NavBar;
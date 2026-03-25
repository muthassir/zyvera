import React from 'react'

const Header = () => {
  return (
     <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "12px 0" : "22px 0",
          background: scrolled ? "rgba(250,247,242,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid #ede5d8" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#"
            className="font-display"
            style={{
              fontSize: "1.7rem",
              fontWeight: 300,
              letterSpacing: "0.2em",
              color: "#2c2416",
              textDecoration: "none",
              fontStyle: "italic",
            }}
          >
            Zyvera
          </a>

          {/* Desktop Links */}
          <div
            className="font-body"
            style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}
          >
            {["Story", "Products", "Ingredients", "Journal"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-link hidden md:block">
                {l}
              </a>
            ))}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: 4,
              }}
              className="md:hidden"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: 20,
                    height: 1,
                    background: "#5c4a32",
                  }}
                />
              ))}
            </button>
            <button
              style={{
                position: "relative",
                background: "none",
                border: "1px solid #d4b896",
                borderRadius: "50px",
                padding: "6px 16px",
                cursor: "pointer",
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                color: "#7a5c38",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              🛒
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -6,
                    background: "#b89070",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 18,
                    height: 18,
                    fontSize: "0.65rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 600,
                  }}
                >
                  {cartCount}
                </span>
              )}
              Cart
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            style={{
              background: "#faf7f2",
              borderTop: "1px solid #ede5d8",
              padding: "1.5rem 2rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            {["Story", "Products", "Ingredients", "Journal"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </nav>
  )
}

export default Header
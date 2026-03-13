import { useState } from "react";

const avatars: string[] = [
  "https://i.pravatar.cc/80?img=11",
  "https://i.pravatar.cc/80?img=32",
  "https://i.pravatar.cc/80?img=44",
  "https://i.pravatar.cc/80?img=57",
  "https://i.pravatar.cc/80?img=60",
];

const OliveLogo = () => (
  <svg width="110" height="44" viewBox="0 0 110 44" fill="none">
    <circle cx="16" cy="12" r="5" fill="#4a6741" />
    <line
      x1="16"
      y1="7"
      x2="20"
      y2="2"
      stroke="#4a6741"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <ellipse
      cx="22"
      cy="3"
      rx="3.5"
      ry="2"
      fill="#6b8f3c"
      transform="rotate(-20 22 3)"
    />
    <text
      x="8"
      y="38"
      fontFamily="'DM Serif Display', Georgia, serif"
      fontSize="30"
      fill="#2d3a28"
      fontWeight="400"
      letterSpacing="-0.5"
    >
      live
    </text>
  </svg>
);

const AppleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
    <path d="M13.1 11.2c-.3.6-.6 1.2-1 1.7-.6.7-1.1 1.2-1.7 1.2-.4 0-.9-.1-1.5-.4-.6-.3-1.1-.4-1.5-.4s-.9.1-1.5.4c-.6.3-1 .4-1.4.4-.7 0-1.3-.6-1.8-1.3-.6-.8-1.1-1.7-1.4-2.8-.4-1.1-.6-2.2-.6-3.3 0-1.2.3-2.2.8-3 .5-.7 1.1-1.2 1.8-1.5.7-.3 1.5-.5 2.2-.5.5 0 1.1.2 1.7.5.6.3 1 .5 1.2.5.2 0 .6-.2 1.3-.5.6-.3 1.2-.5 1.7-.5 1.3.1 2.2.6 2.8 1.5-1.1.7-1.7 1.7-1.6 3 0 1 .4 1.9 1.1 2.5.3.3.7.6 1.1.8-.1.3-.2.5-.3.8zM10.7 1c0 .8-.3 1.6-.9 2.3-.7.8-1.5 1.3-2.4 1.2 0-.1 0-.2 0-.3 0-.8.3-1.6.9-2.2.3-.3.7-.6 1.2-.8.5-.2 1-.3 1.2-.3 0 .1 0 .1 0 .1z" />
  </svg>
);

const HeartIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#999"
    strokeWidth="1.5"
  >
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);

const ShareIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#999"
    strokeWidth="1.5"
  >
    <path
      d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PhoneMockup = () => (
  <div
    style={{
      width: 280,
      background: "#fff",
      borderRadius: 36,
      boxShadow: "0 25px 80px rgba(0,0,0,0.12), 0 4px 20px rgba(0,0,0,0.06)",
      padding: "12px 12px 0 12px",
      position: "relative",
      zIndex: 2,
      overflow: "hidden",
    }}
  >
    {/* Notch */}
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        paddingBottom: 8,
      }}
    >
      <div
        style={{
          width: 100,
          height: 26,
          background: "#1a1a1a",
          borderRadius: 16,
          position: "relative",
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            background: "#2a2a2a",
            borderRadius: "50%",
            position: "absolute",
            right: 20,
            top: 9,
          }}
        />
      </div>
    </div>

    {/* Screen Content */}
    <div
      style={{
        background: "#f5f3ee",
        borderRadius: 24,
        padding: "12px 14px 0",
        minHeight: 380,
      }}
    >
      {/* Product Images Strip */}
      <div
        style={{
          display: "flex",
          gap: 6,
          marginBottom: 8,
          justifyContent: "center",
        }}
      >
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              width: 72,
              height: 72,
              borderRadius: 10,
              background: i === 1 ? "#e8ddd0" : i === 2 ? "#d5cfc5" : "#e0d8ce",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 8,
                background:
                  i === 1
                    ? "linear-gradient(135deg, #8b6914, #c4a035)"
                    : i === 2
                      ? "linear-gradient(135deg, #6b4e2a, #a07840)"
                      : "linear-gradient(135deg, #7a5c30, #b89050)",
                opacity: 0.7,
              }}
            />
          </div>
        ))}
      </div>

      {/* Dots indicator */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 4,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "#2d3a28",
          }}
        />
        <div
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "#ccc",
          }}
        />
        <div
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "#ccc",
          }}
        />
      </div>

      {/* Product Info */}
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 8,
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 8,
            background: "#e0d6c8",
            flexShrink: 0,
          }}
        />
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 13,
              color: "#2d3a28",
              lineHeight: 1.3,
            }}
          >
            Fig and Olive Crackers, Fig and Olive
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 11,
              color: "#888",
              marginTop: 2,
            }}
          >
            Lesley Stowe
          </div>
        </div>
      </div>

      {/* Score Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 12,
          paddingLeft: 54,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#d94444",
            }}
          />
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 16,
              color: "#2d3a28",
            }}
          >
            46/100
          </span>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10,
              color: "#d94444",
              fontWeight: 500,
            }}
          >
            Avoid
          </span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <HeartIcon />
          <ShareIcon />
        </div>
      </div>

      {/* Oliver Says Card */}
      <div
        style={{
          background: "#f9f7f2",
          border: "1px solid #e8e4dc",
          borderRadius: 14,
          padding: "12px 14px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 8,
          }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: "#f0e8d0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
            }}
          >
            🫒
          </div>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 12,
              color: "#2d3a28",
            }}
          >
            Oliver Says:
          </span>
        </div>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 10.5,
            lineHeight: 1.55,
            color: "#555",
            margin: 0,
          }}
        >
          "This product's low score mainly comes from the processed sugars, like
          honey and brown sugar, which can impact your family's health when
          consumed frequently, especially for kids who are still developing.
          Additionally, there are several additives that aren't ideal for your
          goal of avoiding processed foods, making this a choice to consider
          more carefully."
        </p>
      </div>

      {/* Breakdown hint */}
      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: 13,
          color: "#2d3a28",
          padding: "10px 0 6px",
        }}
      >
        Breakdown
      </div>
    </div>
  </div>
);

interface FloatingCardProps {
  left?: string;
  right?: string;
  top?: string;
  opacity?: number;
  size?: number;
}

const FloatingCard = ({
  left,
  right,
  top,
  opacity = 0.55,
  size = 70,
}: FloatingCardProps) => (
  <div
    style={{
      position: "absolute",
      left,
      right,
      top,
      width: size,
      height: size,
      borderRadius: 16,
      background: "rgba(220, 215, 205, 0.6)",
      backdropFilter: "blur(4px)",
      opacity,
      zIndex: 1,
    }}
  />
);

const navItems: string[] = [
  "Solutions",
  "Features",
  "Pricing",
  "Blog",
  "Restaurants",
  "Food",
];
const dropdownNavItems: string[] = ["Solutions", "Blog", "Food"];

export default function OliveLanding() {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(180deg, #f4f2eb 0%, #eceade 100%)",
        fontFamily: "'DM Sans', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700&family=DM+Serif+Display&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes floatPhone {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>

      {/* Navigation */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 48px",
          maxWidth: 1280,
          margin: "0 auto",
          animation: "fadeIn 0.6s ease-out",
        }}
      >
        <OliveLogo />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 32,
          }}
        >
          {navItems.map((item) => (
            <button
              key={item}
              onMouseEnter={() => setHoveredNav(item)}
              onMouseLeave={() => setHoveredNav(null)}
              style={{
                background: "none",
                border: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14.5,
                fontWeight: 400,
                color: hoveredNav === item ? "#2d3a28" : "#5a6355",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 3,
                transition: "color 0.2s",
                padding: 0,
              }}
            >
              {item}
              {dropdownNavItems.includes(item) && (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path
                    d="M2.5 3.5L5 6.5L7.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <button
            style={{
              background: "none",
              border: "none",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14.5,
              color: "#5a6355",
              cursor: "pointer",
            }}
          >
            Sign in
          </button>
          <button
            style={{
              background: "#2d3a28",
              color: "#fff",
              border: "none",
              borderRadius: 100,
              padding: "10px 22px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "background 0.2s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#3d4f36";
              e.currentTarget.style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#2d3a28";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            Get Olive <span style={{ fontSize: 16 }}>→</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          paddingTop: 48,
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        {/* Trusted by row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 32,
            animation: "fadeUp 0.7s ease-out 0.1s both",
          }}
        >
          <div style={{ display: "flex" }}>
            {avatars.map((src, i) => (
              <div
                key={i}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  border: "2px solid #f4f2eb",
                  overflow: "hidden",
                  marginLeft: i > 0 ? -8 : 0,
                  position: "relative",
                  zIndex: avatars.length - i,
                  background: "#c9c3b8",
                }}
              >
                <img
                  src={src}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            ))}
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                border: "2px solid #f4f2eb",
                marginLeft: -8,
                background: "#e0dbd0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontWeight: 600,
                color: "#6b6356",
              }}
            >
              3k+
            </div>
          </div>
          <span
            style={{
              fontSize: 13.5,
              color: "#7a7568",
              fontWeight: 400,
            }}
          >
            Trusted by thousands of healthy families
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 68,
            fontWeight: 400,
            color: "#2d3a28",
            lineHeight: 1.08,
            letterSpacing: "-1.5px",
            marginBottom: 24,
            animation: "fadeUp 0.8s ease-out 0.2s both",
          }}
        >
          The Safest Way to
          <br />
          Shop for Groceries
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontSize: 16.5,
            lineHeight: 1.65,
            color: "#7a7568",
            fontWeight: 400,
            maxWidth: 520,
            margin: "0 auto 36px",
            animation: "fadeUp 0.8s ease-out 0.35s both",
          }}
        >
          Use the Olive Food Scanner App to Instantly Eliminate Harmful
          Ingredients from Your Family's Diet and Get Expert-Backed Food
          Insights
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            marginBottom: 56,
            animation: "fadeUp 0.8s ease-out 0.5s both",
          }}
        >
          <button
            style={{
              background: "#2d3a28",
              color: "#fff",
              border: "none",
              borderRadius: 100,
              padding: "14px 28px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "background 0.2s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#3d4f36";
              e.currentTarget.style.transform = "scale(1.04)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#2d3a28";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <AppleIcon /> Download for iOS
          </button>
          <button
            style={{
              background: "none",
              border: "none",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              fontWeight: 500,
              color: "#2d3a28",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#4a6741")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#2d3a28")}
          >
            Join the Olive Community <span style={{ fontSize: 18 }}>→</span>
          </button>
        </div>

        {/* Phone Mockup Section */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            paddingBottom: 20,
            animation: "fadeUp 1s ease-out 0.65s both",
          }}
        >
          {/* Floating cards */}
          <FloatingCard left="12%" top="15%" size={75} opacity={0.45} />
          <FloatingCard left="6%" top="55%" size={60} opacity={0.3} />
          <FloatingCard right="12%" top="10%" size={68} opacity={0.4} />
          <FloatingCard right="7%" top="50%" size={55} opacity={0.3} />

          <div style={{ animation: "floatPhone 5s ease-in-out infinite" }}>
            <PhoneMockup />
          </div>
        </div>
      </div>
    </div>
  );
}

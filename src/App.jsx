import { useState, useEffect, useRef } from "react";
import { FRIENDS } from "./memories.js";

// ─── Design tokens ────────────────────────────────────────────
const C = {
  parchment: "#F7F0E6",
  cream: "#FFF8F0",
  cardBg: "#FFFDF8",
  rose: "#D4A5A5",
  roseDark: "#B8847E",
  sepia: "#8B6F5E",
  muted: "#C4A882",
  espresso: "#2C1810",
  shadow: "rgba(44,24,16,0.16)",
};

// ─── Route helpers ────────────────────────────────────────────
function getRoute() {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (FRIENDS[hash]) return { page: "memory", friend: hash };
  return { page: "home", friend: null };
}

// ─── Polaroid card ────────────────────────────────────────────
const CARD_W = Math.min(Math.round(window.innerWidth * 0.88), 480);
const CARD_H = CARD_W;
const MAX_VISIBLE = 5;
const STEP_X = Math.round(CARD_W * 0.06);
const STEP_Y = -Math.round(CARD_W * 0.05);

function PolaroidCard({ card, stackIdx, isTop, onAdvance }) {
  const touchStart = useRef(null);

  function handleTouchStart(e) { touchStart.current = e.touches[0].clientX; }
  function handleTouchEnd(e) {
    if (touchStart.current === null) return;
    if (Math.abs(touchStart.current - e.changedTouches[0].clientX) > 48) onAdvance();
    touchStart.current = null;
  }

  const scale = isTop ? 1 : Math.max(0.84, 1 - stackIdx * 0.025);
  const opacity = isTop ? 1 : Math.max(0.55, 1 - stackIdx * 0.09);

  return (
    <div
      onClick={isTop ? onAdvance : undefined}
      onTouchStart={isTop ? handleTouchStart : undefined}
      onTouchEnd={isTop ? handleTouchEnd : undefined}
      style={{
        position: "absolute", left: 0, top: 0,
        width: `${CARD_W}px`, height: `${CARD_H}px`,
        cursor: isTop ? "pointer" : "default",
        transform: `translateX(${stackIdx * STEP_X}px) translateY(${stackIdx * STEP_Y}px) scale(${scale})`,
        transition: "transform 0.4s cubic-bezier(0.34,1.4,0.64,1)",
        zIndex: MAX_VISIBLE - stackIdx,
        opacity,
        overflow: "hidden",
        boxShadow: `0 6px 28px ${C.shadow}`,
      }}
    >
      {card.images && card.images.length > 0 ? (
        <div style={{
          width: "100%", height: "100%",
          display: "grid",
          gridTemplateColumns: card.images.length === 1 ? "1fr" : "1fr 1fr",
          gridTemplateRows: card.images.length <= 2 ? "1fr" : "1fr 1fr",
          gap: "2px",
        }}>
          {card.images.slice(0, 4).map((src, i) => (
            <img key={i} src={src} alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          ))}
        </div>
      ) : (
        <div style={{
          width: "100%", height: "100%",
          background: `linear-gradient(135deg, ${C.rose}55, ${C.muted}33)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "3rem",
        }}>
          📷
        </div>
      )}
    </div>
  );
}

// ─── Memory page ──────────────────────────────────────────────
function MemoryPage({ friendKey }) {
  const data = FRIENDS[friendKey];
  const [current, setCurrent] = useState(0);

  if (!data) return null;

  function advance() {
    setCurrent(c => (c + 1) % data.cards.length);
  }

  // Show up to MAX_VISIBLE cards in diagonal fan; render back-to-front
  const visibleSlice = data.cards.slice(current, current + MAX_VISIBLE);
  const renderOrder = visibleSlice.map((card, i) => ({ card, stackIdx: i })).reverse();

  // Space above the front card for the upward fan overflow
  const fanUpSpread = (visibleSlice.length - 1) * Math.abs(STEP_Y);
  // Shift container left so the full fan is visually centered
  const fanCenterShift = ((visibleSlice.length - 1) * STEP_X) / 2;

  const currentCard = data.cards[current];

  return (
    <div style={{
      minHeight: "100vh", background: C.parchment,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "2rem", userSelect: "none",
      overflowX: "hidden",
    }}>
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <p style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: "clamp(1.1rem, 3.5vw, 1.4rem)", color: C.espresso,
          letterSpacing: "0.18em", textTransform: "uppercase",
          fontWeight: 400,
        }}>
          remember when
        </p>
        <div style={{ width: "36px", height: "1px", background: C.muted, margin: "0.6rem auto 0" }} />
      </header>

      {/* Fan stack */}
      <div style={{ paddingTop: `${fanUpSpread}px` }}>
        <div style={{
          position: "relative",
          width: `${CARD_W}px`,
          height: `${CARD_H}px`,
          marginLeft: `-${fanCenterShift}px`,
          overflow: "visible",
        }}>
          {renderOrder.map(({ card, stackIdx }) => {
            const cardIndex = current + stackIdx;
            return (
              <PolaroidCard
                key={cardIndex}
                card={card}
                isTop={stackIdx === 0}
                onAdvance={advance}
                stackIdx={stackIdx}
              />
            );
          })}
        </div>
      </div>

      {/* Caption below the pictures */}
      {currentCard.caption && (
        <div style={{
          textAlign: "center",
          maxWidth: `${CARD_W}px`,
          width: "100%",
          margin: "2rem auto 0",
        }}>
          <p style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "clamp(1.1rem, 3.5vw, 1.4rem)",
            color: C.espresso, fontWeight: 300,
            lineHeight: 1.5,
          }}>
            {currentCard.caption}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Landing page ─────────────────────────────────────────────
function LandingPage() {
  return (
    <div style={{
      minHeight: "100vh", background: C.parchment,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "2rem", textAlign: "center",
    }}>
      <p style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(1.5rem, 6vw, 2.2rem)",
        color: C.espresso, fontStyle: "italic", marginBottom: "0.5rem",
      }}>
        walk through memory lane
      </p>
      <p style={{ fontFamily: "'Lato', sans-serif", color: C.muted, fontWeight: 300, marginBottom: "2.5rem", fontSize: "0.9rem" }}>
        tap your card to begin ✦
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
        {Object.entries(FRIENDS).map(([key, data]) => (
          <a key={key} href={`#${key}`}
            style={{
              padding: "0.6rem 1.5rem",
              background: C.cardBg,
              border: `1.5px solid ${C.muted}`,
              borderRadius: "2rem",
              color: C.espresso,
              textDecoration: "none",
              fontFamily: "'Playfair Display', serif",
              fontSize: "1rem",
              fontStyle: "italic",
              boxShadow: `2px 3px 10px ${C.shadow}`,
              transition: "transform 0.15s",
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            {data.name}
          </a>
        ))}
      </div>
    </div>
  );
}

// ─── App root ─────────────────────────────────────────────────
export default function App() {
  const [route, setRoute] = useState(getRoute());

  useEffect(() => {
    const handler = () => setRoute(getRoute());
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${C.parchment}; -webkit-tap-highlight-color: transparent; }
      `}</style>

      {route.page === "memory"
        ? <MemoryPage friendKey={route.friend} />
        : <LandingPage />}
    </>
  );
}

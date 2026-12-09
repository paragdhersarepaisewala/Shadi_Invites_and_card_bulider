import React from "react";
import {
  AbsoluteFill,
  Animate,
  Easing,
  Img,
  Stagger,
  curve,
  interpolate,
  pop,
  random,
  rise,
  slide,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "raea";
import { FunctionItem } from "./Types";

export const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT_CUBIC = Easing.out(Easing.cubic);
export const IN_OUT_CUBIC = Easing.inOut(Easing.cubic);

export const FONT_CINZEL = "'Cinzel', 'Georgia', serif";
export const FONT_SERIF = "'Cormorant Garamond', 'Playfair Display', 'Georgia', serif";
export const FONT_PLAYFAIR = "'Playfair Display', 'Cormorant Garamond', 'Georgia', serif";
export const FONT_SCRIPT = "'Great Vibes', 'Alex Brush', cursive";
export const FONT_ALEX = "'Alex Brush', 'Great Vibes', cursive";
export const FONT_YATRA = "'Yatra One', 'Noto Serif Devanagari', serif";
export const FONT_DEVANAGARI = "'Noto Serif Devanagari', 'Nirmala UI', serif";
export const FONT_SANS = "'Plus Jakarta Sans', 'Segoe UI', sans-serif";

/** Loads all 8 locally cached luxury Google Font families into raea via @font-face. */
export function WeddingFonts() {
  const css = `
    @font-face { font-family: 'Cinzel'; font-style: normal; font-weight: 500; src: url('${staticFile("fonts/Cinzel-500.ttf")}') format('truetype'); }
    @font-face { font-family: 'Cinzel'; font-style: normal; font-weight: 700; src: url('${staticFile("fonts/Cinzel-700.ttf")}') format('truetype'); }
    @font-face { font-family: 'Cormorant Garamond'; font-style: normal; font-weight: 600; src: url('${staticFile("fonts/CormorantGaramond-600.ttf")}') format('truetype'); }
    @font-face { font-family: 'Cormorant Garamond'; font-style: normal; font-weight: 700; src: url('${staticFile("fonts/CormorantGaramond-700.ttf")}') format('truetype'); }
    @font-face { font-family: 'Cormorant Garamond'; font-style: italic; font-weight: 600; src: url('${staticFile("fonts/CormorantGaramond-600Italic.ttf")}') format('truetype'); }
    @font-face { font-family: 'Playfair Display'; font-style: normal; font-weight: 600; src: url('${staticFile("fonts/PlayfairDisplay-600.ttf")}') format('truetype'); }
    @font-face { font-family: 'Playfair Display'; font-style: normal; font-weight: 700; src: url('${staticFile("fonts/PlayfairDisplay-700.ttf")}') format('truetype'); }
    @font-face { font-family: 'Playfair Display'; font-style: italic; font-weight: 600; src: url('${staticFile("fonts/PlayfairDisplay-600Italic.ttf")}') format('truetype'); }
    @font-face { font-family: 'Great Vibes'; font-style: normal; font-weight: 400; src: url('${staticFile("fonts/GreatVibes-400.ttf")}') format('truetype'); }
    @font-face { font-family: 'Alex Brush'; font-style: normal; font-weight: 400; src: url('${staticFile("fonts/AlexBrush-400.ttf")}') format('truetype'); }
    @font-face { font-family: 'Noto Serif Devanagari'; font-style: normal; font-weight: 500; src: url('${staticFile("fonts/NotoSerifDevanagari-500.ttf")}') format('truetype'); }
    @font-face { font-family: 'Noto Serif Devanagari'; font-style: normal; font-weight: 700; src: url('${staticFile("fonts/NotoSerifDevanagari-700.ttf")}') format('truetype'); }
    @font-face { font-family: 'Plus Jakarta Sans'; font-style: normal; font-weight: 400; src: url('${staticFile("fonts/PlusJakartaSans-400.ttf")}') format('truetype'); }
    @font-face { font-family: 'Plus Jakarta Sans'; font-style: normal; font-weight: 600; src: url('${staticFile("fonts/PlusJakartaSans-600.ttf")}') format('truetype'); }
    @font-face { font-family: 'Plus Jakarta Sans'; font-style: normal; font-weight: 700; src: url('${staticFile("fonts/PlusJakartaSans-700.ttf")}') format('truetype'); }
    @font-face { font-family: 'Yatra One'; font-style: normal; font-weight: 400; src: url('${staticFile("fonts/YatraOne-400.ttf")}') format('truetype'); }
  `;
  return <style>{css}</style>;
}

/** Subtle Ken Burns slow zoom + gentle pan on scenic 9:16 backdrops. */
export function BackgroundPan({
  src,
  tint = "rgba(0,0,0,0)",
  durationInFrames = 240,
  zoomEnd = 1.09,
}: {
  src: string;
  tint?: string;
  durationInFrames?: number;
  zoomEnd?: number;
}) {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, durationInFrames], [1.01, zoomEnd], CLAMP);
  const y = interpolate(f, [0, durationInFrames], [0, -24], CLAMP);
  const x = Math.sin(f * 0.015) * 6;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${x}px, ${y}px)`,
        }}
      />
      {tint !== "rgba(0,0,0,0)" && <AbsoluteFill style={{ backgroundColor: tint }} />}
    </AbsoluteFill>
  );
}

/**
 * U-Shaped Swinging Toran with Individually Swinging Bells / Latkans / Lanterns / Disco Balls!
 * Each hanging piece pivots independently along the parabolic U-curve of the garland.
 */
export function SwingingUToran({
  garland = "marigold",
  ornament = "bell",
  count = 7,
  enterFrames = 16,
}: {
  garland?: "marigold" | "floral" | "sangeet" | "jasmine" | "chapel";
  ornament?: "bell" | "latkan" | "lantern" | "disco" | "none";
  count?: number;
  enterFrames?: number;
}) {
  const f = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const u = width / 1080;

  const garlandSrc =
    garland === "floral"
      ? "indian/floral-toran-u.png"
      : garland === "sangeet"
      ? "indian/sangeet-lights.png"
      : garland === "jasmine"
      ? "indian/nikah-jasmine-toran.png"
      : garland === "chapel"
      ? "indian/chapel-floral-toran.png"
      : "indian/marigold-toran-u.png";

  const ornamentSrc =
    ornament === "latkan"
      ? "indian/floral-latkan.png"
      : ornament === "lantern"
      ? "indian/hanging-lantern.png"
      : ornament === "disco"
      ? "indian/disco-ball.png"
      : "indian/brass-bell.png";

  const dropProgress = spring({
    frame: f,
    fps,
    config: { damping: 14, stiffness: 120, mass: 1 },
    durationInFrames: Math.max(14, enterFrames),
  });
  const dropY = interpolate(dropProgress, [0, 1], [-160 * u, 0], CLAMP);
  const opacity = interpolate(f, [0, 10], [0, 1], CLAMP);
  const garlandSway = Math.sin(f * 0.04) * 1.1;

  // Exact natural unstretched PNG aspect ratios (width / height after tight alpha trim)
  const ratioMap: Record<string, number> = {
    marigold: 3.71,
    floral: 3.70,
    sangeet: 3.00,
    jasmine: 3.25,
    chapel: 3.27,
  };
  const garlandW = 1096 * u;
  const garlandH = Math.round(garlandW / (ratioMap[garland] || 3.5));
  const bellSize = ornament === "lantern" ? 118 * u : ornament === "disco" ? 104 * u : 98 * u;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: -4 * u,
        height: (garlandH / u + 115) * u,
        opacity,
        transform: `translateY(${dropY}px)`,
        pointerEvents: "none",
      }}
    >
      {/* Individual swinging ornaments anchored along each garland's true inner U-curve */}
      {ornament !== "none" &&
        Array.from({ length: count }, (_, i) => {
          const t = count === 1 ? 0.5 : i / (count - 1); // 0..1 across width
          const xNorm = garland === "jasmine" ? 0.21 + t * 0.58 : 0.12 + t * 0.76;
          const centerDist = Math.abs(t - 0.5) * 2; // 1 at edges, 0 at center
          const edgeBase = garland === "sangeet" ? 56 : garland === "jasmine" ? 86 : 64;
          const sagDepth = garland === "sangeet" ? 108 : garland === "jasmine" ? 196 : garland === "floral" ? 182 : 172;
          const anchorY = (edgeBase + (1 - centerDist * centerDist) * sagDepth) * u;

          const delay = i * 2;
          const itemSpring = spring({
            frame: Math.max(0, f - delay),
            fps,
            config: { damping: 13, stiffness: 140, mass: 0.9 },
          });
          const itemDrop = interpolate(itemSpring, [0, 1], [-90 * u, 0], CLAMP);
          const itemOp = interpolate(f, [delay, delay + 8], [0, 1], CLAMP);

          // Each bell swings independently with unique phase & natural frequency
          const speed = 0.065 + (i % 3) * 0.014;
          const phase = i * 1.37;
          const swingDeg = Math.sin(f * speed + phase) * (5.2 + (i % 2) * 2.1);

          // Alternate bells and latkans if ornament === "bell" for rich festive variety
          const itemImg =
            ornament === "bell" && i % 2 === 1 && garland === "marigold"
              ? "indian/floral-latkan.png"
              : ornamentSrc;

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: xNorm * width - bellSize / 2,
                top: anchorY + itemDrop,
                width: bellSize,
                height: bellSize * 1.25,
                opacity: itemOp,
                transformOrigin: "50% 0%",
                transform: `rotate(${swingDeg}deg)`,
              }}
            >
              <Img
                src={staticFile(itemImg)}
                style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "top center" }}
              />
            </div>
          );
        })}

      {/* U-Shaped Garland Swag Layered Over Top Anchors — 100% Unstretched Aspect Ratio */}
      <div
        style={{
          position: "absolute",
          left: -8 * u,
          right: -8 * u,
          top: 0,
          height: garlandH,
          transformOrigin: "50% 0%",
          transform: `rotate(${garlandSway}deg)`,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Img
          src={staticFile(garlandSrc)}
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "top center" }}
        />
      </div>
    </div>
  );
}

/**
 * Ornamental Scroll / Plaque PNG replacing plain CSS rounded rectangles!
 * Variants: "parchment" | "royal" | "midnight" | "crimson" | "floral"
 */
export function OrnamentalPlaque({
  variant = "parchment",
  delay = 8,
  widthPx = 920,
  minHeightPx = 280,
  paddingX = 90,
  paddingY = 56,
  children,
}: {
  variant?: "parchment" | "royal" | "midnight" | "crimson" | "floral";
  delay?: number;
  widthPx?: number;
  minHeightPx?: number;
  paddingX?: number;
  paddingY?: number;
  children: React.ReactNode;
}) {
  const f = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const u = width / 1080;

  const enterSpring = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 16, stiffness: 120, mass: 1 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.88, 1], CLAMP);
  const scaleX =
    variant === "parchment" || variant === "crimson"
      ? interpolate(f, [delay, delay + 18], [0.4, 1], { ...CLAMP, easing: OUT_CUBIC })
      : 1;
  const opacity = interpolate(f, [delay, delay + 9], [0, 1], CLAMP);
  const floatY = Math.sin((f + delay * 3) * 0.04) * 3 * u;

  // True unstretched PNG aspect ratios (width / height) after tight alpha trim
  const ratioMap: Record<string, number> = {
    parchment: 1.769,
    royal: 1.640,
    midnight: 1.828,
    crimson: 2.430,
    floral: 2.070,
  };
  const natRatio = ratioMap[variant] || 1.8;
  // Always derive height proportionally from widthPx so the frame PNG NEVER stretches!
  const exactHeightPx = Math.round(widthPx / natRatio);

  const safePadX =
    variant === "crimson"
      ? Math.max(paddingX, 150)
      : variant === "royal"
      ? Math.max(paddingX, 145)
      : variant === "parchment"
      ? Math.max(paddingX, 132)
      : variant === "floral"
      ? Math.max(paddingX, 118)
      : Math.max(paddingX, 108);
  const safePadTop =
    variant === "crimson"
      ? Math.max(paddingY, 82)
      : variant === "royal"
      ? Math.max(paddingY, 82)
      : Math.max(paddingY, 68);
  const safePadBot =
    variant === "crimson"
      ? Math.max(paddingY, 86)
      : variant === "royal"
      ? Math.max(paddingY, 82)
      : Math.max(paddingY, 68);

  const srcMap: Record<string, string> = {
    parchment: "indian/scroll-parchment-banner.png",
    royal: "indian/scroll-royal-plaque.png",
    midnight: "indian/scroll-midnight-crest.png",
    crimson: "indian/scroll-crimson-ribbon.png",
    floral: "indian/scroll-floral-card.png",
  };

  return (
    <div
      style={{
        position: "relative",
        width: widthPx * u,
        height: exactHeightPx * u,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        paddingLeft: safePadX * u,
        paddingRight: safePadX * u,
        paddingTop: safePadTop * u,
        paddingBottom: safePadBot * u,
        opacity,
        transform: `translateY(${floatY}px) scale(${scale}) scaleX(${scaleX})`,
      }}
    >
      {/* Soft solid inner paper fill strictly inside the outer border of floral plaque */}
      {variant === "floral" && (
        <div
          style={{
            position: "absolute",
            left: "7.5%",
            right: "7.5%",
            top: "10%",
            bottom: "10%",
            borderRadius: 16 * u,
            backgroundColor: "rgba(255, 250, 244, 0.94)",
          }}
        />
      )}
      <Img
        src={staticFile(srcMap[variant])}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Replacing flat initials circle with gleaming Wedding Rings / Royal Lotus / Ganesha Crest! */
export function WeddingCrestBadge({
  kind = "rings",
  customSrc,
  size = 190,
  delay = 2,
  initials,
}: {
  kind?: "rings" | "lotus" | "ganesha" | "custom";
  customSrc?: string;
  size?: number;
  delay?: number;
  initials?: string;
}) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const s = Math.round(size * u);

  const scale = interpolate(f, [delay, delay + 16], [0.65, 1], { ...CLAMP, easing: OUT_CUBIC });
  const opacity = interpolate(f, [delay, delay + 10], [0, 1], CLAMP);
  const pulse = 1 + Math.sin(f * 0.06) * 0.025;
  const haloRot = (f * 0.28) % 360;

  const src =
    customSrc ||
    (kind === "lotus"
      ? "indian/royal-lotus-crest.png"
      : kind === "ganesha"
      ? "indian/ganesha-mandala.png"
      : "indian/wedding-rings-crest.png");

  return (
    <div
      style={{
        position: "relative",
        width: s,
        height: s,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale * pulse})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 4 * u,
          borderRadius: s,
          border: `${1.8 * u}px dashed rgba(243, 206, 122, 0.45)`,
          transform: `rotate(${haloRot}deg)`,
        }}
      />
      <Img src={staticFile(src)} style={{ width: s, height: s, objectFit: "contain" }} />
      {initials && kind === "lotus" && (
        <div
          style={{
            position: "absolute",
            bottom: 14 * u,
            padding: `${2 * u}px ${14 * u}px`,
            borderRadius: 12 * u,
            backgroundColor: "rgba(91, 13, 21, 0.9)",
            border: `${1.5 * u}px solid #f3ce7a`,
            fontFamily: FONT_CINZEL,
            fontSize: 20 * u,
            fontWeight: 700,
            color: "#fde6a2",
            letterSpacing: 2 * u,
          }}
        >
          {initials}
        </div>
      )}
    </div>
  );
}

/** Billowing Golden Incense Smoke Transition Overlay between Acts! */
export function SmokeTransition({
  startFrame = 0,
  duration = 28,
}: {
  startFrame?: number;
  duration?: number;
}) {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const local = f - startFrame;
  if (local < 0 || local > duration) return null;

  const scale = interpolate(local, [0, duration], [0.65, 1.85], { ...CLAMP, easing: OUT_CUBIC });
  const opacity = interpolate(local, [0, duration * 0.35, duration], [0, 0.88, 0], CLAMP);
  const drift1 = interpolate(local, [0, duration], [-60, 80], CLAMP);
  const drift2 = interpolate(local, [0, duration], [70, -70], CLAMP);

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none", opacity }}>
      <Img
        src={staticFile("indian/golden-smoke-wisps.png")}
        style={{
          position: "absolute",
          left: -width * 0.25,
          top: -height * 0.1,
          width: width * 1.5,
          height: height * 1.2,
          objectFit: "cover",
          transform: `translateX(${drift1}px) scale(${scale}) rotate(${local * 0.4}deg)`,
        }}
      />
      <Img
        src={staticFile("indian/golden-smoke-wisps.png")}
        style={{
          position: "absolute",
          left: -width * 0.2,
          top: height * 0.15,
          width: width * 1.4,
          height: height * 0.9,
          objectFit: "cover",
          opacity: 0.72,
          transform: `translateX(${drift2}px) scale(${scale * 0.9}) rotate(${-local * 0.35}deg)`,
        }}
      />
    </AbsoluteFill>
  );
}

/** Expanding Crimson & Saffron Watercolor Ink Bloom Transition! */
export function InkBloomTransition({
  startFrame = 0,
  duration = 26,
}: {
  startFrame?: number;
  duration?: number;
}) {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const local = f - startFrame;
  if (local < 0 || local > duration) return null;

  const scale = interpolate(local, [0, duration], [0.18, 2.75], { ...CLAMP, easing: OUT_CUBIC });
  const opacity = interpolate(local, [0, duration * 0.32, duration], [0.15, 0.92, 0], CLAMP);
  const rot = interpolate(local, [0, duration], [-12, 22], CLAMP);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        pointerEvents: "none",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <Img
        src={staticFile("indian/crimson-ink-bloom.png")}
        style={{
          width: Math.max(width, height),
          height: Math.max(width, height),
          objectFit: "contain",
          transform: `scale(${scale}) rotate(${rot}deg)`,
        }}
      />
    </AbsoluteFill>
  );
}

/** Scene wrapper supporting smooth fade + optional smoke or ink bloom transition! */
export function SceneEnvelope({
  durationInFrames,
  fadeIn = 15,
  fadeOut = 15,
  transition = "smoke",
  children,
}: {
  durationInFrames: number;
  fadeIn?: number;
  fadeOut?: number;
  transition?: "smoke" | "ink" | "fade";
  children: React.ReactNode;
}) {
  const f = useCurrentFrame();
  const opIn = fadeIn > 0 ? interpolate(f, [0, fadeIn], [0, 1], CLAMP) : 1;
  const opOut =
    fadeOut > 0
      ? interpolate(f, [durationInFrames - fadeOut, durationInFrames], [1, 0], CLAMP)
      : 1;
  const zoomIn = interpolate(f, [0, 20], [1.03, 1], { ...CLAMP, easing: OUT_CUBIC });

  return (
    <AbsoluteFill style={{ opacity: Math.min(opIn, opOut), transform: `scale(${zoomIn})` }}>
      {children}
      {transition === "smoke" && <SmokeTransition startFrame={0} duration={26} />}
      {transition === "ink" && <InkBloomTransition startFrame={0} duration={24} />}
    </AbsoluteFill>
  );
}

/** Animated Vertical Wedding Itinerary Infographic with glowing timeline & theme icons! */
export function ItineraryInfographic({
  functions,
  darkMode = false,
  startDelay = 16,
}: {
  functions: FunctionItem[];
  darkMode?: boolean;
  startDelay?: number;
}) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const items = functions.slice(0, 4);

  const spineH = interpolate(
    f,
    [startDelay, startDelay + items.length * 10 + 8],
    [0, 100],
    { ...CLAMP, easing: OUT_CUBIC }
  );

  const iconForTheme = (t: string) => {
    if (t === "haldi") return "indian/haldi-decor.png";
    if (t === "sangeet" || t === "starry") return "indian/hanging-lantern.png";
    if (t === "mandap" || t === "sunset") return "indian/floral-mandap.png";
    if (t === "vidaai") return "indian/palki-doli.png";
    return "indian/kalash-crest.png";
  };

  return (
    <div style={{ position: "relative", width: 920 * u, marginTop: 10 * u }}>
      {/* Animated vertical timeline gold spine */}
      <div
        style={{
          position: "absolute",
          left: 56 * u,
          top: 28 * u,
          bottom: 28 * u,
          width: 4 * u,
          backgroundColor: darkMode ? "rgba(245, 203, 108, 0.18)" : "rgba(184, 130, 40, 0.22)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: `${spineH}%`,
            backgroundImage: "linear-gradient(180deg, #f3ce7a, #b88228)",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 * u }}>
        {items.map((fn, idx) => {
          const d = startDelay + idx * 10;
          const xSlide = interpolate(f, [d, d + 12], [50 * u, 0], { ...CLAMP, easing: OUT_CUBIC });
          const op = interpolate(f, [d, d + 9], [0, 1], CLAMP);
          const nodeScale = interpolate(f, [d, d + 10], [0.2, 1], { ...CLAMP, easing: OUT_CUBIC });
          const pulse = 1 + Math.sin((f - d) * 0.08) * 0.06;

          return (
            <div
              key={fn.id || idx}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 22 * u,
                opacity: op,
              }}
            >
              {/* Timeline Milestone Icon Node */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: 114 * u,
                  height: 114 * u,
                  borderRadius: 114 * u,
                  backgroundColor: darkMode ? "#121b3d" : "#fff7e4",
                  border: `${3.5 * u}px solid ${darkMode ? "#f5cb6c" : "#c49031"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transform: `scale(${nodeScale * pulse})`,
                }}
              >
                <Img
                  src={staticFile(iconForTheme(fn.theme))}
                  style={{ width: 78 * u, height: 78 * u, objectFit: "contain" }}
                />
              </div>

              {/* Event Card backed by subtle scroll styling */}
              <div
                style={{
                  flex: 1,
                  position: "relative",
                  padding: `${18 * u}px ${28 * u}px`,
                  boxSizing: "border-box",
                  borderRadius: 18 * u,
                  backgroundColor: darkMode ? "rgba(15, 22, 52, 0.85)" : "rgba(255, 249, 236, 0.94)",
                  border: `${2.5 * u}px solid ${darkMode ? "#e8bd5c" : "#c59236"}`,
                  transform: `translateX(${xSlide}px)`,
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 12 * u,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_PLAYFAIR,
                      fontSize: 36 * u,
                      fontWeight: 700,
                      color: darkMode ? "#ffe49e" : "#7a1421",
                    }}
                  >
                    {fn.name}
                  </div>
                  <div
                    style={{
                      padding: `${4 * u}px ${14 * u}px`,
                      borderRadius: 999,
                      backgroundColor: darkMode ? "rgba(245, 203, 108, 0.2)" : "#7a1421",
                      fontFamily: FONT_SANS,
                      fontSize: 22 * u,
                      fontWeight: 700,
                      color: darkMode ? "#ffe49e" : "#fde8b2",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {fn.time}
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 4 * u,
                    fontFamily: FONT_SANS,
                    fontSize: 25 * u,
                    fontWeight: 600,
                    color: darkMode ? "#f2e6c9" : "#3f2917",
                  }}
                >
                  {fn.date} {fn.day ? `(${fn.day})` : ""} • {fn.venue}
                  {fn.city ? `, ${fn.city}` : ""}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Gently falling marigold and rose petals with seeded trajectories. */
export function FallingPetals({
  count = 18,
  palette = ["#e85d75", "#f4a261", "#f6bd60", "#d62828"],
}: {
  count?: number;
  palette?: string[];
}) {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const seedX = random(`petal-x-${i}`);
        const seedPhase = random(`petal-p-${i}`);
        const seedSpeed = 0.55 + random(`petal-s-${i}`) * 0.75;
        const size = 14 + random(`petal-sz-${i}`) * 18;
        const color = palette[i % palette.length];
        const cycle = (f * seedSpeed * 4.5 + seedPhase * height * 1.2) % (height + 160);
        const y = cycle - 80;
        const sway = Math.sin(f * 0.055 + seedPhase * 12) * 44;
        const x = seedX * width + sway;
        const rot = f * (1.2 + seedSpeed) + seedPhase * 360;
        const opacity = interpolate(y, [-60, 120, height - 180, height + 40], [0, 0.85, 0.85, 0], CLAMP);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size * 0.68,
              borderRadius: `${size}px 0 ${size}px 0`,
              backgroundColor: color,
              opacity,
              transform: `rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}

/** Soft twinkling golden dust sparkles. */
export function GoldenSparkles({
  count = 26,
  color = "#ffd97d",
  maxY = 0.85,
}: {
  count?: number;
  color?: string;
  maxY?: number;
}) {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const x = random(`spk-x-${i}`) * width;
        const baseY = random(`spk-y-${i}`) * height * maxY;
        const y = baseY - ((f * (0.28 + random(`spk-v-${i}`) * 0.48)) % 140);
        const size = 4 + random(`spk-s-${i}`) * 8;
        const phase = random(`spk-ph-${i}`) * Math.PI * 2;
        const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f * 0.09 + phase));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: size,
              backgroundColor: color,
              opacity: pulse * 0.82,
              transform: `scale(${0.7 + pulse * 0.5})`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}

/** Celebratory firework starbursts for Sangeet / Save-the-Date night scenes. */
export function FireworkBurst({
  cx,
  cy,
  startFrame,
  color = "#ffd875",
  radius = 150,
}: {
  cx: number;
  cy: number;
  startFrame: number;
  color?: string;
  radius?: number;
}) {
  const f = useCurrentFrame();
  const local = f - startFrame;
  if (local < 0 || local > 54) return null;
  const expand = interpolate(local, [0, 32], [0.15, 1], { ...CLAMP, easing: OUT_CUBIC });
  const opacity = interpolate(local, [0, 6, 36, 54], [0, 1, 0.85, 0], CLAMP);
  const rays = 14;
  return (
    <div style={{ position: "absolute", left: cx, top: cy, width: 1, height: 1, opacity, pointerEvents: "none" }}>
      {Array.from({ length: rays }, (_, i) => {
        const angle = (i / rays) * Math.PI * 2;
        const dist = radius * expand;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist + local * 0.6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: dx - 4,
              top: dy - 4,
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: i % 2 === 0 ? color : "#fff4cc",
            }}
          />
        );
      })}
    </div>
  );
}

/** Expanding golden filigree hairline divider with diamond emblem. */
export function RoyalDivider({
  delay = 8,
  color = "#c9963b",
  widthPx = 560,
}: {
  delay?: number;
  color?: string;
  widthPx?: number;
}) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const p = interpolate(f, [delay, delay + 14], [0, 1], { ...CLAMP, easing: OUT_CUBIC });
  const totalW = widthPx * u * p;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 14 * u,
        opacity: p,
        marginTop: 10 * u,
        marginBottom: 10 * u,
      }}
    >
      <div style={{ width: totalW * 0.44, height: 2.5 * u, backgroundColor: color }} />
      <div
        style={{
          width: 14 * u,
          height: 14 * u,
          backgroundColor: color,
          transform: `rotate(${45 + f * 0.4}deg)`,
        }}
      />
      <div style={{ width: totalW * 0.44, height: 2.5 * u, backgroundColor: color }} />
    </div>
  );
}

/** Sacred Ganesha or custom crest framed with a subtle rotating mandala halo. */
export function SacredCrest({
  src,
  size = 240,
  delay = 0,
  ringColor = "rgba(212, 168, 67, 0.38)",
}: {
  src: string;
  size?: number;
  delay?: number;
  ringColor?: string;
}) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const s = Math.round(size * u);
  const scale = interpolate(f, [delay, delay + 14], [0.7, 1], { ...CLAMP, easing: OUT_CUBIC });
  const opacity = interpolate(f, [delay, delay + 10], [0, 1], CLAMP);
  const rot = (f * 0.2) % 360;
  return (
    <div
      style={{
        position: "relative",
        width: s,
        height: s,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 4 * u,
          borderRadius: s,
          border: `${2 * u}px dashed ${ringColor}`,
          transform: `rotate(${rot}deg)`,
        }}
      />
      <Img src={staticFile(src)} style={{ width: s, height: s, objectFit: "contain" }} />
    </div>
  );
}

/** Ornate golden portrait medallion for Bride, Groom, or Couple photos. */
export function OrnatePortrait({
  src,
  size = 360,
  delay = 8,
  borderColor = "#d4a843",
  bgColor = "#fff6e5",
  shape = "circle",
}: {
  src: string;
  size?: number;
  delay?: number;
  borderColor?: string;
  bgColor?: string;
  shape?: "circle" | "arch";
}) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const s = Math.round(size * u);
  const h = shape === "arch" ? Math.round(s * 1.24) : s;
  const scale = interpolate(f, [delay, delay + 14], [0.82, 1], { ...CLAMP, easing: OUT_CUBIC });
  const opacity = interpolate(f, [delay, delay + 10], [0, 1], CLAMP);
  const floatY = Math.sin((f + delay * 2) * 0.04) * 5 * u;
  const radius = shape === "arch" ? `${s}px ${s}px ${28 * u}px ${28 * u}px` : `${s}px`;
  return (
    <div
      style={{
        position: "relative",
        width: s,
        height: h,
        borderRadius: radius,
        padding: 10 * u,
        boxSizing: "border-box",
        backgroundColor: borderColor,
        opacity,
        transform: `translateY(${floatY}px) scale(${scale})`,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: radius,
          overflow: "hidden",
          backgroundColor: bgColor,
          border: `${3 * u}px solid #fff3d1`,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
      </div>
    </div>
  );
}

/** Couple cutout showcase with gentle breathing motion + entrance rise. */
export function CoupleShowcase({
  src,
  bottom = 40,
  heightPx = 680,
  delay = 10,
}: {
  src: string;
  bottom?: number;
  heightPx?: number;
  delay?: number;
}) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const y = interpolate(f, [delay, delay + 18], [56 * u, 0], { ...CLAMP, easing: OUT_CUBIC });
  const scale = interpolate(f, [delay, delay + 22], [0.92, 1], { ...CLAMP, easing: OUT_CUBIC });
  const opacity = interpolate(f, [delay, delay + 12], [0, 1], CLAMP);
  const floatY = Math.sin(f * 0.042) * 6 * u;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: bottom * u,
        height: heightPx * u,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        opacity,
        transform: `translateY(${y + floatY}px) scale(${scale})`,
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          maxHeight: "100%",
          maxWidth: 780 * u,
          objectFit: "contain",
          objectPosition: "center bottom",
        }}
      />
    </div>
  );
}

/** Spring-driven kinetic text line that rises smoothly into view using raea spring physics. */
export function RiseText({
  children,
  delay = 0,
  distance = 28,
  frames = 14,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  frames?: number;
  style?: React.CSSProperties;
}) {
  const f = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const u = width / 1080;
  const sp = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 16, stiffness: 155, mass: 0.9 },
    durationInFrames: Math.max(8, frames),
  });
  const y = interpolate(sp, [0, 1], [distance * u, 0], CLAMP);
  const s = interpolate(sp, [0, 1], [0.95, 1], CLAMP);
  const opacity = interpolate(f, [delay, delay + Math.max(6, Math.round(frames * 0.55))], [0, 1], CLAMP);
  return (
    <div style={{ ...style, opacity, transform: `translateY(${y}px) scale(${s})` }}>
      {children}
    </div>
  );
}

/** Native raea <Animate> wrappers for declared entrance & exit moves. */
export function RaeaRise({
  children,
  at = 0,
  distance = 26,
  frames = 10,
  style,
}: {
  children: React.ReactNode;
  at?: number;
  distance?: number;
  frames?: number;
  style?: React.CSSProperties;
}) {
  return (
    <Animate
      at={at}
      enter={rise({ distance, frames, ease: curve.spring({ damping: 16, stiffness: 150 }) })}
      style={style}
    >
      {children}
    </Animate>
  );
}

export function RaeaPop({
  children,
  at = 0,
  frames = 10,
  style,
}: {
  children: React.ReactNode;
  at?: number;
  frames?: number;
  style?: React.CSSProperties;
}) {
  return (
    <Animate
      at={at}
      enter={pop({ from: 0.68, peak: 1.06, frames, ease: curve.spring({ damping: 14, stiffness: 170 }) })}
      style={style}
    >
      {children}
    </Animate>
  );
}

export function RaeaStaggerList({
  children,
  at = 8,
  each = 5,
  from = "up",
  style,
}: {
  children: React.ReactNode;
  at?: number;
  each?: number;
  from?: "up" | "left" | "right";
  style?: React.CSSProperties;
}) {
  const move =
    from === "up"
      ? rise({ distance: 22, frames: 9, ease: "out-cubic" })
      : slide({ from, distance: 32, frames: 9, ease: "out-cubic" });
  return (
    <Stagger at={at} each={each} enter={move} style={style}>
      {children}
    </Stagger>
  );
}

/**
 * Code-generated animated SVG sacred filigree medallion / Arabesque star / Gothic rose window.
 * Renders crisp geometric calligraphy rings with animated stroke-dashoffset reveal + dual counter-rotation.
 */
export function AnimatedMandalaSVG({
  size = 420,
  color = "#e5b84b",
  secondaryColor = "#fdf2d0",
  mode = "mandala",
  opacity = 0.32,
  delay = 0,
}: {
  size?: number;
  color?: string;
  secondaryColor?: string;
  mode?: "mandala" | "arabesque" | "cathedral";
  opacity?: number;
  delay?: number;
}) {
  const f = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const u = width / 1080;
  const s = Math.round(size * u);

  const reveal = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 18, stiffness: 100, mass: 1.1 },
  });
  const scale = interpolate(reveal, [0, 1], [0.76, 1], CLAMP);
  const fade = interpolate(f, [delay, delay + 14], [0, opacity], CLAMP);
  const outerRot = (f * 0.18) % 360;
  const innerRot = (-f * 0.24) % 360;
  const dashOffset = interpolate(f, [delay, delay + 36], [420, 0], { ...CLAMP, easing: OUT_CUBIC });

  const petals = mode === "arabesque" ? 8 : mode === "cathedral" ? 12 : 16;

  return (
    <div
      style={{
        width: s,
        height: s,
        opacity: fade,
        transform: `scale(${scale})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg viewBox="-120 -120 240 240" width={s} height={s}>
        <g transform={`rotate(${outerRot})`}>
          <circle
            cx="0"
            cy="0"
            r="110"
            fill="none"
            stroke={color}
            strokeWidth="1.6"
            strokeDasharray="420"
            strokeDashoffset={dashOffset}
          />
          <circle
            cx="0"
            cy="0"
            r="102"
            fill="none"
            stroke={secondaryColor}
            strokeWidth="0.9"
            strokeDasharray="5 7"
          />
          {Array.from({ length: petals }, (_, i) => {
            const ang = (i * 360) / petals;
            return (
              <g key={i} transform={`rotate(${ang})`}>
                {mode === "arabesque" ? (
                  <polygon
                    points="0,-102 18,-68 0,-46 -18,-68"
                    fill="none"
                    stroke={color}
                    strokeWidth="1.35"
                  />
                ) : mode === "cathedral" ? (
                  <path
                    d="M 0,-104 C 14,-82 14,-62 0,-48 C -14,-62 -14,-82 0,-104 Z"
                    fill="none"
                    stroke={color}
                    strokeWidth="1.35"
                  />
                ) : (
                  <path
                    d="M 0,-104 Q 14,-82 0,-60 Q -14,-82 0,-104 Z"
                    fill="none"
                    stroke={color}
                    strokeWidth="1.35"
                  />
                )}
              </g>
            );
          })}
        </g>
        <g transform={`rotate(${innerRot})`}>
          <circle cx="0" cy="0" r="68" fill="none" stroke={secondaryColor} strokeWidth="1.1" strokeDasharray="3 5" />
          <circle cx="0" cy="0" r="46" fill="none" stroke={color} strokeWidth="1.4" />
          {mode === "arabesque" ? (
            <>
              <rect x="-46" y="-46" width="92" height="92" fill="none" stroke={color} strokeWidth="1.3" />
              <rect
                x="-46"
                y="-46"
                width="92"
                height="92"
                fill="none"
                stroke={secondaryColor}
                strokeWidth="1.2"
                transform="rotate(45)"
              />
            </>
          ) : (
            Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                d="M 0,-46 Q 11,-24 0,-8 Q -11,-24 0,-46 Z"
                fill="none"
                stroke={secondaryColor}
                strokeWidth="1.2"
                transform={`rotate(${i * 45})`}
              />
            ))
          )}
        </g>
      </svg>
    </div>
  );
}

/** Code-generated animated SVG filigree divider with stroke draw + glowing center ornament. */
export function AnimatedVineDividerSVG({
  widthPx = 620,
  color = "#d4a644",
  delay = 8,
  motif = "diamond",
}: {
  widthPx?: number;
  color?: string;
  delay?: number;
  motif?: "diamond" | "star" | "cross";
}) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const w = widthPx * u;
  const h = 42 * u;
  const progress = interpolate(f, [delay, delay + 18], [0, 1], { ...CLAMP, easing: OUT_CUBIC });
  const offset = 280 * (1 - progress);
  const spin = Math.sin(f * 0.05) * 8;

  return (
    <div style={{ width: w, height: h, opacity: progress, display: "flex", justifyContent: "center", alignItems: "center" }}>
      <svg viewBox="0 0 600 40" width={w} height={h}>
        <path
          d="M 282,20 L 40,20 C 26,20 18,10 8,20 C 18,30 26,20 40,20"
          fill="none"
          stroke={color}
          strokeWidth="2.1"
          strokeDasharray="280"
          strokeDashoffset={offset}
        />
        <path
          d="M 318,20 L 560,20 C 574,20 582,10 592,20 C 582,30 574,20 560,20"
          fill="none"
          stroke={color}
          strokeWidth="2.1"
          strokeDasharray="280"
          strokeDashoffset={offset}
        />
        <g transform={`translate(300,20) rotate(${motif === "cross" ? 0 : spin})`}>
          {motif === "cross" ? (
            <>
              <line x1="0" y1="-11" x2="0" y2="11" stroke={color} strokeWidth="2.4" />
              <line x1="-8" y1="-3" x2="8" y2="-3" stroke={color} strokeWidth="2.4" />
            </>
          ) : motif === "star" ? (
            <>
              <rect x="-7" y="-7" width="14" height="14" fill="none" stroke={color} strokeWidth="2" />
              <rect x="-7" y="-7" width="14" height="14" fill="none" stroke={color} strokeWidth="2" transform="rotate(45)" />
            </>
          ) : (
            <polygon points="0,-10 10,0 0,10 -10,0" fill={color} />
          )}
        </g>
      </svg>
    </div>
  );
}

/** Code-generated animated Save-the-Date mini calendar highlight pill/grid! */
export function AnimatedCalendarBadge({
  dateText,
  delay = 14,
  accent = "#d4a644",
  bg = "rgba(255,250,240,0.92)",
  textColor = "#5a1420",
}: {
  dateText: string;
  delay?: number;
  accent?: string;
  bg?: string;
  textColor?: string;
}) {
  const f = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const u = width / 1080;

  const numMatch = dateText.match(/\b(\d{1,2})\b/);
  const dayNum = numMatch ? Math.min(31, Math.max(1, parseInt(numMatch[1], 10))) : 18;
  const monthMatch = dateText.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/i);
  const monthLabel = monthMatch ? monthMatch[1].toUpperCase() : "DECEMBER";

  const sp = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.9 },
  });
  const scale = interpolate(sp, [0, 1], [0.82, 1], CLAMP);
  const opacity = interpolate(f, [delay, delay + 10], [0, 1], CLAMP);
  const ringScale = 1 + Math.sin(f * 0.12) * 0.08;

  const daysWindow = Array.from({ length: 7 }, (_, i) => {
    const val = ((dayNum - 4 + i + 31) % 31) + 1;
    return val;
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        marginTop: 14 * u,
        padding: `${12 * u}px ${22 * u}px`,
        borderRadius: 20 * u,
        backgroundColor: bg,
        border: `${2 * u}px solid ${accent}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6 * u,
      }}
    >
      <div
        style={{
          fontFamily: FONT_CINZEL,
          fontSize: 16 * u,
          fontWeight: 700,
          letterSpacing: 4 * u,
          color: textColor,
        }}
      >
        SAVE THE DATE • {monthLabel}
      </div>
      <div style={{ display: "flex", flexDirection: "row", gap: 10 * u, alignItems: "center" }}>
        {daysWindow.map((d) => {
          const isWeddingDay = d === dayNum;
          return (
            <div
              key={d}
              style={{
                width: 42 * u,
                height: 42 * u,
                borderRadius: 999,
                backgroundColor: isWeddingDay ? accent : "transparent",
                border: isWeddingDay ? `${2 * u}px solid #ffffff` : "none",
                transform: isWeddingDay ? `scale(${ringScale})` : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_SANS,
                fontSize: isWeddingDay ? 22 * u : 19 * u,
                fontWeight: isWeddingDay ? 700 : 500,
                color: isWeddingDay ? "#ffffff" : textColor,
                opacity: isWeddingDay ? 1 : 0.65,
              }}
            >
              {d}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Deterministic golden / floral confetti burst (no Math.random). */
export function GoldConfettiBurst({
  startFrame = 8,
  count = 28,
  palette = ["#ffd166", "#f4a261", "#e76f51", "#fff3b0", "#e9c46a"],
}: {
  startFrame?: number;
  count?: number;
  palette?: string[];
}) {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const local = f - startFrame;
  if (local < 0) return null;

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const angle = -Math.PI * 0.88 + random(`conf-a-${i}`) * Math.PI * 0.76;
        const speed = 14 + random(`conf-v-${i}`) * 22;
        const t = local;
        const x = width * 0.5 + Math.cos(angle) * speed * t;
        const y = height * 0.66 + Math.sin(angle) * speed * t + 0.38 * t * t;
        const rot = t * (5 + random(`conf-r-${i}`) * 8);
        const w = (10 + random(`conf-w-${i}`) * 10) * (width / 1080);
        const opacity = interpolate(t, [0, 4, 48, 72], [0, 0.95, 0.85, 0], CLAMP);
        if (y > height + 40) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: w,
              height: w * 0.55,
              borderRadius: 2,
              backgroundColor: palette[i % palette.length],
              opacity,
              transform: `rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}

/**
 * Grounded foreground stage at the bottom of tall 9:16 frames so scenes without couple cutouts
 * fill negative space naturally with breathing room and gentle flickering lamp/candle glow.
 */
export function LowerForegroundStage({
  variant = "urli",
  delay = 10,
  heightPx = 310,
  bottom = -6,
  glowColor = "rgba(255, 198, 92, 0.35)",
}: {
  variant?: "urli" | "garden" | "chapel" | "palki" | "haldi" | "mandap" | "lanterns";
  delay?: number;
  heightPx?: number;
  bottom?: number;
  glowColor?: string;
}) {
  const f = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const u = width / 1080;

  const sp = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 16, stiffness: 110, mass: 1 },
  });
  const y = interpolate(sp, [0, 1], [60 * u, 0], CLAMP);
  const opacity = interpolate(f, [delay, delay + 14], [0, 1], CLAMP);
  const breathe = Math.sin(f * 0.04) * 4 * u;
  const glowPulse = 0.72 + Math.sin(f * 0.16) * 0.18 + Math.cos(f * 0.27) * 0.1;

  const srcMap: Record<string, string> = {
    urli: "indian/floral-urli-bowl.png",
    garden: "indian/garden-flower-border.png",
    chapel: "indian/chapel-aisle-flowers.png",
    palki: "indian/palki-doli.png",
    haldi: "indian/haldi-decor.png",
    mandap: "indian/floral-mandap.png",
    lanterns: "indian/diya-lamp.png",
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: bottom * u,
        height: (heightPx + 36) * u,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        opacity,
        transform: `translateY(${y + breathe}px)`,
        pointerEvents: "none",
      }}
    >
      {/* Subtle warm radial flame aura behind lower floral lamps */}
      <div
        style={{
          position: "absolute",
          bottom: 40 * u,
          width: 460 * u,
          height: 150 * u,
          borderRadius: 999,
          background: `radial-gradient(ellipse at center, ${glowColor} 0%, rgba(0,0,0,0) 72%)`,
          opacity: glowPulse,
        }}
      />
      {variant === "garden" ? (
        <Img
          src={staticFile(srcMap[variant])}
          style={{
            width: "100%",
            height: Math.round(width / 3.67),
            objectFit: "contain",
            objectPosition: "center bottom",
          }}
        />
      ) : (
        <Img
          src={staticFile(srcMap[variant])}
          style={{
            maxHeight: heightPx * u,
            maxWidth: 880 * u,
            objectFit: "contain",
            objectPosition: "center bottom",
          }}
        />
      )}
    </div>
  );
}

/** Code-generated animated corner filigree SVG brackets framing cards cleanly. */
export function CornerFiligreeSVG({
  color = "#e5b84b",
  inset = 36,
  size = 110,
}: {
  color?: string;
  inset?: number;
  size?: number;
}) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const s = size * u;
  const pad = inset * u;
  const draw = interpolate(f, [0, 22], [180, 0], { ...CLAMP, easing: OUT_CUBIC });
  const glow = 0.78 + Math.sin(f * 0.06) * 0.18;

  const corners: Array<{ style: React.CSSProperties; rot: number }> = [
    { style: { left: pad, top: pad }, rot: 0 },
    { style: { right: pad, top: pad }, rot: 90 },
    { style: { right: pad, bottom: pad }, rot: 180 },
    { style: { left: pad, bottom: pad }, rot: 270 },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: glow }}>
      {corners.map((c, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            ...c.style,
            width: s,
            height: s,
            transform: `rotate(${c.rot}deg)`,
          }}
        >
          <svg viewBox="0 0 100 100" width={s} height={s}>
            <path
              d="M 4,68 L 4,14 Q 4,4 14,4 L 68,4"
              fill="none"
              stroke={color}
              strokeWidth="2.6"
              strokeDasharray="180"
              strokeDashoffset={draw}
            />
            <path
              d="M 14,52 L 14,18 Q 14,14 18,14 L 52,14"
              fill="none"
              stroke={color}
              strokeWidth="1.4"
              strokeDasharray="180"
              strokeDashoffset={draw}
            />
            <circle cx="14" cy="14" r="3.5" fill={color} />
          </svg>
        </div>
      ))}
    </AbsoluteFill>
  );
}

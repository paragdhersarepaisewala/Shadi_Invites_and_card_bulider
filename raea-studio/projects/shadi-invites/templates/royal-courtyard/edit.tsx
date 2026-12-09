/**
 * Royal Courtyard — Upgraded 3-Act Indian Wedding Invitation (1080x1920, 30fps, 36s / 1080 frames)
 * Features U-shaped torans with individually swinging brass bells & latkans, ornate parchment & midnight plaques,
 * Wedding Rings crest, golden smoke & ink bloom transitions, and animated itinerary infographic.
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Mix,
  Sequence,
  interpolate,
  registerRoot,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "raea";
import {
  AnimatedCalendarBadge,
  AnimatedMandalaSVG,
  AnimatedVineDividerSVG,
  BackgroundPan,
  CLAMP,
  CornerFiligreeSVG,
  CoupleShowcase,
  FONT_ALEX,
  FONT_CINZEL,
  FONT_DEVANAGARI,
  FONT_PLAYFAIR,
  FONT_SANS,
  FONT_SCRIPT,
  FONT_SERIF,
  FallingPetals,
  FireworkBurst,
  GoldConfettiBurst,
  GoldenSparkles,
  ItineraryInfographic,
  LowerForegroundStage,
  OrnamentalPlaque,
  RaeaPop,
  RiseText,
  RoyalDivider,
  SacredCrest,
  SceneEnvelope,
  SwingingUToran,
  WeddingCrestBadge,
  WeddingFonts,
} from "../../components/IndianMotifs";
import { DEFAULT_INVITATION_PROPS, InvitationProps } from "../../components/Types";

/** Act 1: Sunlit Palace Courtyard with U-Toran, Individual Bells, Ganesha & Parchment Scroll */
function ActCourtyard({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;
  const f = useCurrentFrame();
  const firstFn = p.functions[0];
  const peacockOp = interpolate(f, [6, 22], [0, 0.96], CLAMP);

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={12} fadeOut={16} transition="smoke">
      <BackgroundPan
        src="indian/bg-palace-courtyard.png"
        durationInFrames={duration}
        tint="rgba(255, 249, 238, 0.34)"
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 1180 * u,
          backgroundImage:
            "linear-gradient(180deg, rgba(255,250,240,0.92) 0%, rgba(255,250,240,0.82) 60%, rgba(255,250,240,0) 100%)",
        }}
      />

      <SwingingUToran garland="marigold" ornament="bell" count={7} />
      <FallingPetals count={16} palette={["#e56b6f", "#f4a261", "#f6bd60", "#d64550"]} />
      <CornerFiligreeSVG color="#c38e2d" inset={30} size={105} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 255 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatedMandalaSVG size={460} color="#d4a03a" secondaryColor="#8e2130" opacity={0.18} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 348 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <SacredCrest src={p.crestImage || "indian/ganesha-mandala.png"} size={148} delay={2} />

        <RiseText
          delay={6}
          style={{
            marginTop: 6 * u,
            fontFamily: FONT_DEVANAGARI,
            fontSize: 44 * u,
            fontWeight: 700,
            color: "#7a1421",
            letterSpacing: 2 * u,
          }}
        >
          {p.auspiciousHeader}
        </RiseText>

        <RiseText
          delay={10}
          style={{
            marginTop: 4 * u,
            fontFamily: FONT_CINZEL,
            fontSize: 25 * u,
            letterSpacing: 4 * u,
            textTransform: "uppercase",
            color: "#5d432c",
          }}
        >
          {p.openingSubtitle}
        </RiseText>

        <RiseText
          delay={15}
          style={{
            marginTop: 10 * u,
            fontFamily: FONT_PLAYFAIR,
            fontSize: 78 * u,
            fontWeight: 700,
            lineHeight: 1.0,
            color: "#5b0d15",
          }}
        >
          {p.groomName}
        </RiseText>
        <RiseText
          delay={19}
          style={{
            fontFamily: FONT_SCRIPT,
            fontSize: 52 * u,
            color: "#b88228",
            lineHeight: 0.95,
          }}
        >
          {p.joinWord}
        </RiseText>
        <RiseText
          delay={23}
          style={{
            fontFamily: FONT_PLAYFAIR,
            fontSize: 78 * u,
            fontWeight: 700,
            lineHeight: 1.0,
            color: "#5b0d15",
          }}
        >
          {p.brideName}
        </RiseText>

        <AnimatedVineDividerSVG delay={26} color="#c38e2d" widthPx={520} />

        {firstFn && (
          <div style={{ marginTop: 2 * u }}>
            <OrnamentalPlaque variant="parchment" delay={30} widthPx={740} paddingX={115} paddingY={52}>
              <div style={{ fontFamily: FONT_PLAYFAIR, fontSize: 34 * u, fontWeight: 700, color: "#7a1421" }}>
                {firstFn.name}
              </div>
              <div style={{ marginTop: 4 * u, fontFamily: FONT_SANS, fontSize: 24 * u, fontWeight: 700, color: "#3d2a1a" }}>
                {firstFn.day ? `${firstFn.day}, ` : ""}{firstFn.date} • {firstFn.time}
              </div>
              <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 27 * u, fontStyle: "italic", color: "#5e3d21" }}>
                {firstFn.venue}{firstFn.city ? `, ${firstFn.city}` : ""}
              </div>
            </OrnamentalPlaque>
          </div>
        )}
      </div>

      {/* Peacocks framing bottom */}
      <div
        style={{
          position: "absolute",
          left: -40 * u,
          right: -40 * u,
          bottom: 10 * u,
          height: 500 * u,
          opacity: peacockOp,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("indian/peacock-pair.png")}
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom center" }}
        />
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/couple-sample.png"} bottom={22} heightPx={520} delay={16} />
    </SceneEnvelope>
  );
}

/** Act 2: Midnight Starry Save-the-Date with Swinging Lanterns, Rings Crest & Midnight Gold Frame */
function ActStarryNight({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={16} transition="ink">
      <BackgroundPan
        src="indian/bg-starry-sangeet.png"
        durationInFrames={duration}
        tint="rgba(10, 14, 34, 0.3)"
      />
      <SwingingUToran garland="sangeet" ornament="lantern" count={7} />
      <GoldenSparkles count={34} color="#ffe28a" maxY={0.78} />
      <CornerFiligreeSVG color="#f5cb6c" inset={30} size={105} />

      <FireworkBurst cx={200 * u} cy={490 * u} startFrame={22} color="#ffd97d" radius={145 * u} />
      <FireworkBurst cx={860 * u} cy={540 * u} startFrame={68} color="#ffb4a2" radius={160 * u} />
      <FireworkBurst cx={270 * u} cy={680 * u} startFrame={140} color="#ffe599" radius={135 * u} />

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 305 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RaeaPop at={3}>
          <WeddingCrestBadge kind="rings" size={156} delay={4} />
        </RaeaPop>

        <RiseText
          delay={10}
          style={{
            marginTop: 8 * u,
            fontFamily: FONT_CINZEL,
            fontSize: 34 * u,
            fontWeight: 700,
            letterSpacing: 8 * u,
            color: "#f8d882",
            textTransform: "uppercase",
          }}
        >
          Save The Date
        </RiseText>

        <RiseText
          delay={16}
          style={{
            marginTop: 6 * u,
            fontFamily: FONT_ALEX,
            fontSize: 88 * u,
            color: "#fff5d6",
            lineHeight: 1.05,
          }}
        >
          {p.groomName} {p.joinWord} {p.brideName}
        </RiseText>

        <AnimatedVineDividerSVG delay={22} color="#f5cb6c" widthPx={520} />

        <div style={{ marginTop: 4 * u }}>
          <OrnamentalPlaque variant="midnight" delay={26} widthPx={780} paddingX={96} paddingY={52}>
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 38 * u, fontWeight: 700, color: "#ffe396" }}>
              {p.weddingDate}
            </div>
            <div style={{ marginTop: 6 * u, fontFamily: FONT_SANS, fontSize: 26 * u, color: "#f6ecd2" }}>
              {p.weddingDay} • {p.weddingTime}
            </div>
            <div style={{ marginTop: 8 * u, fontFamily: FONT_PLAYFAIR, fontSize: 33 * u, fontWeight: 700, color: "#ffffff" }}>
              {p.primaryVenue}
            </div>
            {p.primaryCity && (
              <div style={{ marginTop: 2 * u, fontFamily: FONT_SANS, fontSize: 23 * u, color: "#e5d3a7" }}>
                {p.primaryCity}
              </div>
            )}
          </OrnamentalPlaque>
        </div>

        <AnimatedCalendarBadge
          dateText={p.weddingDate}
          delay={34}
          accent="#e0ad42"
          bg="rgba(16, 22, 54, 0.88)"
          textColor="#ffe599"
        />
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/couple-sample.png"} bottom={14} heightPx={430} delay={16} />
    </SceneEnvelope>
  );
}

/** Act 3: Sunset Floral Canopy with Animated Itinerary Infographic & Royal RSVP Ribbon */
function ActSunsetCanopy({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={0} transition="smoke">
      <BackgroundPan
        src="indian/bg-sunset-garden.png"
        durationInFrames={duration}
        tint="rgba(255, 245, 234, 0.42)"
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(255,247,236,0.9) 0%, rgba(255,247,236,0.78) 65%, rgba(255,247,236,0.92) 100%)",
        }}
      />

      <SwingingUToran garland="floral" ornament="bell" count={7} />
      <FallingPetals count={18} palette={["#e56b6f", "#f4a261", "#e9c46a", "#c9184a"]} />
      <CornerFiligreeSVG color="#c38e2d" inset={30} size={105} />
      <GoldConfettiBurst startFrame={54} count={26} />

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 325 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RiseText
          delay={4}
          style={{
            fontFamily: FONT_CINZEL,
            fontSize: 28 * u,
            letterSpacing: 4 * u,
            color: "#7a1421",
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          Kindly Join Us To Celebrate
        </RiseText>

        <RiseText
          delay={10}
          style={{
            marginTop: 8 * u,
            fontFamily: FONT_SCRIPT,
            fontSize: 88 * u,
            color: "#5b0d15",
            lineHeight: 1.05,
          }}
        >
          {p.groomName} {p.joinWord} {p.brideName}
        </RiseText>

        <AnimatedVineDividerSVG delay={14} color="#b88228" widthPx={540} />

        <ItineraryInfographic functions={p.functions} darkMode={false} startDelay={18} />

        <div style={{ marginTop: 10 * u }}>
          <OrnamentalPlaque variant="parchment" delay={50} widthPx={730} paddingX={115} paddingY={52}>
            <div style={{ fontFamily: FONT_DEVANAGARI, fontSize: 29 * u, fontWeight: 700, color: "#7a1421" }}>
              {p.rsvpTitle}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 24 * u, color: "#3d2817", lineHeight: 1.3 }}>
              {p.rsvpNames.slice(0, 3).join(" • ")}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <LowerForegroundStage variant="garden" heightPx={275} delay={20} />
    </SceneEnvelope>
  );
}

export default function RoyalCourtyardInvite(props: Partial<InvitationProps>) {
  const p: InvitationProps = { ...DEFAULT_INVITATION_PROPS, ...props };
  const { fps, durationInFrames } = useVideoConfig();

  const d1 = 12 * fps;
  const d2 = 13 * fps;
  const overlap = 16;
  const s2From = d1 - overlap;
  const s3From = s2From + d2 - overlap;
  const d3 = Math.max(120, durationInFrames - s3From);

  return (
    <AbsoluteFill style={{ backgroundColor: "#faf2e4" }}>
      <WeddingFonts />
      <Sequence from={0} durationInFrames={d1} name="act-courtyard">
        <ActCourtyard p={p} duration={d1} />
      </Sequence>
      <Sequence from={s2From} durationInFrames={d2} name="act-starry-night">
        <ActStarryNight p={p} duration={d2} />
      </Sequence>
      <Sequence from={s3From} durationInFrames={d3} name="act-sunset-canopy">
        <ActSunsetCanopy p={p} duration={d3} />
      </Sequence>
      {p.musicTrack && (
        <Sequence from={0} durationInFrames={durationInFrames} layout="none" name="music">
          <Audio src={staticFile(p.musicTrack)} gainDb={0} />
        </Sequence>
      )}
      <Mix lufs={-14} ceiling={-1.5} />
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <Composition
    id="royal-courtyard"
    component={RoyalCourtyardInvite}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={1080}
    defaultProps={DEFAULT_INVITATION_PROPS}
  />
));

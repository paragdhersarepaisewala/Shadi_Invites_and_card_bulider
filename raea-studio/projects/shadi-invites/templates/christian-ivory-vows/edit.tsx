/**
 * Chapel Ivory Vows — 3-Act Christian Wedding Invitation (1080x1920, 30fps, 36s / 1080 frames)
 * Features stained-glass chapel sanctuary, champagne ivory floral toran, Gothic stone & white rose arch frame,
 * radiant Cross-Dove crest, animated cathedral rose-window SVG, pillar candle foreground & Calendar Save-the-Date.
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Mix,
  Sequence,
  registerRoot,
  staticFile,
  useVideoConfig,
} from "raea";
import {
  AnimatedCalendarBadge,
  AnimatedMandalaSVG,
  AnimatedVineDividerSVG,
  BackgroundPan,
  CornerFiligreeSVG,
  CoupleShowcase,
  FONT_ALEX,
  FONT_CINZEL,
  FONT_PLAYFAIR,
  FONT_SANS,
  FONT_SCRIPT,
  FONT_SERIF,
  FallingPetals,
  GoldConfettiBurst,
  GoldenSparkles,
  ItineraryInfographic,
  LowerForegroundStage,
  OrnamentalPlaque,
  RaeaPop,
  RiseText,
  SceneEnvelope,
  SwingingUToran,
  WeddingCrestBadge,
  WeddingFonts,
} from "../../components/IndianMotifs";
import { DEFAULT_CHRISTIAN_PROPS, InvitationProps } from "../../components/Types";

/** Act 1: Stained Glass Cathedral Sanctuary, Dove Cross Emblem & Couple Welcome */
function ActChapelSanctuary({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={12} fadeOut={16} transition="smoke">
      <BackgroundPan src="indian/bg-chapel-stained-glass.png" durationInFrames={duration} tint="rgba(252, 249, 242, 0.34)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(252,249,243,0.94) 0%, rgba(252,249,243,0.72) 52%, rgba(252,249,243,0.96) 84%, rgba(252,249,243,0.98) 100%)",
        }}
      />
      <SwingingUToran garland="chapel" ornament="none" count={5} />
      <FallingPetals count={16} palette={["#ffffff", "#f5e1e4", "#d9e3d5", "#e8c888"]} />
      <CornerFiligreeSVG color="#b79144" inset={30} size={105} />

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
        <AnimatedMandalaSVG size={450} color="#c59e48" secondaryColor="#6a7c66" mode="cathedral" opacity={0.22} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 56 * u,
          right: 56 * u,
          top: 335 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RaeaPop at={2}>
          <WeddingCrestBadge
            kind="custom"
            customSrc={p.crestImage || "indian/chapel-cross-crest.png"}
            size={164}
            delay={2}
          />
        </RaeaPop>

        <RiseText
          delay={8}
          style={{
            marginTop: 8 * u,
            fontFamily: FONT_CINZEL,
            fontSize: 26 * u,
            fontWeight: 700,
            letterSpacing: 4 * u,
            color: "#3f5241",
          }}
        >
          {p.auspiciousHeader}
        </RiseText>

        <RiseText
          delay={12}
          style={{
            marginTop: 4 * u,
            fontFamily: FONT_SERIF,
            fontSize: 25 * u,
            fontStyle: "italic",
            color: "#6b5a42",
          }}
        >
          {p.openingSubtitle}
        </RiseText>

        <RiseText
          delay={16}
          style={{
            marginTop: 10 * u,
            fontFamily: FONT_ALEX,
            fontSize: 94 * u,
            color: "#2b3a2e",
            lineHeight: 1.0,
          }}
        >
          {p.groomName} {p.joinWord} {p.brideName}
        </RiseText>

        <AnimatedVineDividerSVG delay={20} color="#b79144" widthPx={520} motif="cross" />

        <div style={{ marginTop: 6 * u }}>
          <OrnamentalPlaque variant="floral" delay={24} widthPx={780} paddingX={108} paddingY={50}>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 26 * u, fontStyle: "italic", color: "#3d493c", lineHeight: 1.36, whiteSpace: "pre-line" }}>
              {p.invocationShloka}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/chapel-couple-sample.png"} bottom={18} heightPx={570} delay={16} />
    </SceneEnvelope>
  );
}

/** Act 2: Stone Botanical Archway, Family Blessing & Candlelit Vows Save-the-Date */
function ActBotanicalArchVows({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={16} transition="ink">
      <BackgroundPan src="indian/bg-pastel-rose-garden.png" durationInFrames={duration} tint="rgba(252, 249, 244, 0.44)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(252,249,243,0.9) 0%, rgba(252,249,243,0.7) 58%, rgba(252,249,243,0.38) 100%)",
        }}
      />
      <SwingingUToran garland="chapel" ornament="none" count={5} />
      <CornerFiligreeSVG color="#b79144" inset={30} size={105} />

      <div
        style={{
          position: "absolute",
          left: 44 * u,
          right: 44 * u,
          bottom: 10 * u,
          height: 670 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: 0.94,
        }}
      >
        <Img src={staticFile("indian/chapel-arch-frame.png")} style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom center" }} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 88 * u,
          right: 88 * u,
          top: 356 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RiseText delay={4} style={{ fontFamily: FONT_SERIF, fontSize: 28 * u, fontStyle: "italic", color: "#344437", lineHeight: 1.28 }}>
          {p.hostLine}
        </RiseText>

        <AnimatedVineDividerSVG delay={10} color="#b79144" widthPx={440} motif="cross" />

        <RiseText delay={14} style={{ fontFamily: FONT_PLAYFAIR, fontSize: 58 * u, fontWeight: 700, color: "#2b3a2e", lineHeight: 1.02 }}>
          {p.groomName}
        </RiseText>
        <RiseText delay={18} style={{ marginTop: 2 * u, fontFamily: FONT_SERIF, fontSize: 23 * u, color: "#4e5348" }}>
          {p.groomParents}
        </RiseText>

        <RiseText delay={22} style={{ marginTop: 2 * u, fontFamily: FONT_SCRIPT, fontSize: 44 * u, color: "#b79144", lineHeight: 0.92 }}>
          {p.joinWord}
        </RiseText>

        <RiseText delay={26} style={{ fontFamily: FONT_PLAYFAIR, fontSize: 58 * u, fontWeight: 700, color: "#2b3a2e", lineHeight: 1.02 }}>
          {p.brideName}
        </RiseText>
        <RiseText delay={30} style={{ marginTop: 2 * u, fontFamily: FONT_SERIF, fontSize: 23 * u, color: "#4e5348" }}>
          {p.brideParents}
        </RiseText>

        <div style={{ marginTop: 6 * u }}>
          <OrnamentalPlaque variant="parchment" delay={32} widthPx={660} paddingX={96} paddingY={44}>
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 28 * u, fontWeight: 700, color: "#2b3a2e" }}>
              {p.weddingDate} • {p.weddingDay}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SANS, fontSize: 21 * u, fontWeight: 700, color: "#5e4b2b" }}>
              {p.weddingTime} • {p.primaryVenue}
            </div>
            {p.primaryCity && (
              <div style={{ marginTop: 2 * u, fontFamily: FONT_SERIF, fontSize: 23 * u, fontWeight: 600, color: "#433422" }}>
                {p.primaryCity}
              </div>
            )}
          </OrnamentalPlaque>
        </div>

        <AnimatedCalendarBadge
          dateText={p.weddingDate}
          delay={38}
          accent="#536851"
          bg="rgba(255, 252, 245, 0.94)"
          textColor="#2b3a2e"
        />
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/chapel-couple-sample.png"} bottom={130} heightPx={390} delay={18} />
      <LowerForegroundStage variant="chapel" heightPx={230} bottom={2} delay={22} glowColor="rgba(255, 224, 148, 0.42)" />
    </SceneEnvelope>
  );
}

/** Act 3: Wedding Order of Service, Champagne Confetti & Aisle Candles RSVP */
function ActChapelItinerary({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={0} transition="smoke">
      <BackgroundPan src="indian/bg-chapel-stained-glass.png" durationInFrames={duration} tint="rgba(252, 249, 243, 0.56)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(252,249,243,0.94) 0%, rgba(252,249,243,0.82) 55%, rgba(252,249,243,0.97) 84%, rgba(252,249,243,0.99) 100%)",
        }}
      />
      <SwingingUToran garland="chapel" ornament="none" count={5} />
      <FallingPetals count={18} palette={["#ffffff", "#f5e1e4", "#d9e3d5", "#e8c888"]} />
      <CornerFiligreeSVG color="#b79144" inset={30} size={105} />
      <GoldConfettiBurst startFrame={44} count={28} palette={["#e5c158", "#ffffff", "#d9e3d5", "#f5cad2"]} />

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 335 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RiseText delay={4} style={{ fontFamily: FONT_CINZEL, fontSize: 28 * u, letterSpacing: 5 * u, color: "#3f5241", fontWeight: 700 }}>
          CELEBRATIONS & RECEPTION
        </RiseText>
        <RiseText delay={8} style={{ marginTop: 6 * u, fontFamily: FONT_ALEX, fontSize: 82 * u, color: "#2b3a2e", lineHeight: 1.05 }}>
          {p.groomName} {p.joinWord} {p.brideName}
        </RiseText>
        <AnimatedVineDividerSVG delay={12} color="#b79144" widthPx={540} motif="cross" />

        <ItineraryInfographic functions={p.functions} darkMode={false} startDelay={16} />

        <div style={{ marginTop: 12 * u }}>
          <OrnamentalPlaque variant="floral" delay={48} widthPx={780} paddingX={108} paddingY={50}>
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 28 * u, fontWeight: 700, color: "#2b3a2e" }}>
              {p.rsvpTitle}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 24 * u, color: "#3d493c", lineHeight: 1.3 }}>
              {p.rsvpNames.slice(0, 3).join(" • ")}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 20 * u, fontStyle: "italic", color: "#685a44", lineHeight: 1.28 }}>
              {p.closingQuote}
            </div>
          </OrnamentalPlaque>
        </div>

        <AnimatedCalendarBadge
          dateText={p.weddingDate}
          delay={54}
          accent="#536851"
          bg="rgba(255, 252, 245, 0.94)"
          textColor="#2b3a2e"
        />
      </div>

      <LowerForegroundStage variant="chapel" heightPx={265} bottom={4} delay={22} glowColor="rgba(255, 224, 148, 0.4)" />
    </SceneEnvelope>
  );
}

export default function ChristianIvoryVowsInvite(props: Partial<InvitationProps>) {
  const clean: Partial<InvitationProps> = {};
  (Object.keys(props) as Array<keyof InvitationProps>).forEach((k) => {
    if (props[k] !== undefined && props[k] !== "") (clean as Record<string, unknown>)[k] = props[k];
  });
  const p: InvitationProps = { ...DEFAULT_CHRISTIAN_PROPS, ...clean };
  const { fps, durationInFrames } = useVideoConfig();

  const d1 = 12 * fps;
  const d2 = 12 * fps;
  const overlap = 16;
  const f2 = d1 - overlap;
  const f3 = f2 + d2 - overlap;
  const d3 = Math.max(120, durationInFrames - f3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#f9f5ee" }}>
      <WeddingFonts />
      <Sequence from={0} durationInFrames={d1} name="act-chapel-sanctuary">
        <ActChapelSanctuary p={p} duration={d1} />
      </Sequence>
      <Sequence from={f2} durationInFrames={d2} name="act-botanical-arch">
        <ActBotanicalArchVows p={p} duration={d2} />
      </Sequence>
      <Sequence from={f3} durationInFrames={d3} name="act-chapel-itinerary">
        <ActChapelItinerary p={p} duration={d3} />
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
    id="christian-ivory-vows"
    component={ChristianIvoryVowsInvite}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={1080}
    defaultProps={DEFAULT_CHRISTIAN_PROPS}
  />
));

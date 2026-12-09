/**
 * Pastel Rose & Ivory Garden — 3-Act Romantic Floral Invitation (1080x1920, 30fps, 36s / 1080 frames)
 * Features U-shaped blush rose toran with swinging latkans, floral watercolor plaques,
 * Wedding Rings crest, arch portraits, golden smoke & ink transitions, and timeline infographic.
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
  AnimatedMandalaSVG,
  AnimatedVineDividerSVG,
  BackgroundPan,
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
  GoldConfettiBurst,
  ItineraryInfographic,
  LowerForegroundStage,
  OrnamentalPlaque,
  OrnatePortrait,
  RaeaPop,
  RiseText,
  RoyalDivider,
  SceneEnvelope,
  SwingingUToran,
  WeddingCrestBadge,
  WeddingFonts,
} from "../../components/IndianMotifs";
import { DEFAULT_INVITATION_PROPS, InvitationProps } from "../../components/Types";

/** Act 1: Pastel Rose Garden Archway & Couple Reveal */
function ActGardenWelcome({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;
  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={12} fadeOut={16} transition="smoke">
      <BackgroundPan src="indian/bg-pastel-rose-garden.png" durationInFrames={duration} tint="rgba(255,248,246,0.28)" />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 1200 * u,
          backgroundImage:
            "linear-gradient(180deg, rgba(255,249,246,0.92) 0%, rgba(255,249,246,0.72) 60%, rgba(255,249,246,0) 100%)",
        }}
      />
      <SwingingUToran garland="floral" ornament="latkan" count={7} />
      <FallingPetals count={18} palette={["#f4acb7", "#ffcad4", "#e5989b", "#f6bd60"]} />
      <CornerFiligreeSVG color="#c48a4b" inset={30} size={105} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 265 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatedMandalaSVG size={440} color="#d4935a" secondaryColor="#e5989b" opacity={0.22} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 56 * u,
          right: 56 * u,
          top: 325 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <WeddingCrestBadge kind="rings" size={180} delay={2} />

        <RiseText
          delay={8}
          style={{
            marginTop: 12 * u,
            fontFamily: FONT_CINZEL,
            fontSize: 28 * u,
            letterSpacing: 4 * u,
            color: "#8e2943",
            textTransform: "uppercase",
          }}
        >
          {p.openingSubtitle}
        </RiseText>

        <RiseText
          delay={14}
          style={{
            marginTop: 14 * u,
            fontFamily: FONT_ALEX,
            fontSize: 102 * u,
            color: "#721d34",
            lineHeight: 1.0,
          }}
        >
          {p.groomName}
        </RiseText>
        <RiseText
          delay={18}
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 42 * u,
            fontStyle: "italic",
            color: "#b07d2b",
          }}
        >
          {p.joinWord}
        </RiseText>
        <RiseText
          delay={22}
          style={{
            fontFamily: FONT_ALEX,
            fontSize: 102 * u,
            color: "#721d34",
            lineHeight: 1.0,
          }}
        >
          {p.brideName}
        </RiseText>

        <div style={{ marginTop: 14 * u }}>
          <OrnamentalPlaque variant="parchment" delay={26} widthPx={740} paddingX={110} paddingY={52}>
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 31 * u, fontWeight: 700, color: "#721d34" }}>
              {p.weddingDate} • {p.weddingDay}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 27 * u, color: "#4d2f36" }}>
              {p.primaryVenue}{p.primaryCity ? `, ${p.primaryCity}` : ""}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/couple-sample.png"} bottom={18} heightPx={505} delay={16} />
    </SceneEnvelope>
  );
}

/** Act 2: Bride & Groom Arch Portraits with Floral Plaques */
function ActFloralPortraits({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={16} transition="ink">
      <BackgroundPan src="indian/bg-sunset-garden.png" durationInFrames={duration} tint="rgba(255,247,244,0.45)" />
      <SwingingUToran garland="floral" ornament="bell" count={7} />
      <FallingPetals count={16} palette={["#f4acb7", "#e5989b", "#ffcad4"]} />
      <CornerFiligreeSVG color="#c48a4b" inset={30} size={105} />

      <div
        style={{
          position: "absolute",
          left: 56 * u,
          right: 56 * u,
          top: 356 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RiseText
          delay={4}
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 32 * u,
            fontStyle: "italic",
            color: "#6b1f33",
            lineHeight: 1.32,
          }}
        >
          {p.hostLine}
        </RiseText>

        <div
          style={{
            marginTop: 28 * u,
            width: "100%",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-around",
            gap: 24 * u,
          }}
        >
          {/* Groom Arch */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <OrnatePortrait
              src={p.groomPhoto || "samples/groom-sample.png"}
              size={340}
              shape="arch"
              delay={8}
              borderColor="#d4a843"
            />
            <RiseText delay={14} style={{ marginTop: 18 * u, fontFamily: FONT_PLAYFAIR, fontSize: 48 * u, fontWeight: 700, color: "#721d34" }}>
              {p.groomName}
            </RiseText>
            <RiseText delay={18} style={{ marginTop: 6 * u, fontFamily: FONT_SERIF, fontSize: 27 * u, color: "#4d2f36", lineHeight: 1.3 }}>
              {p.groomParents}
            </RiseText>
          </div>

          {/* Bride Arch */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <OrnatePortrait
              src={p.bridePhoto || "samples/bride-sample.png"}
              size={340}
              shape="arch"
              delay={12}
              borderColor="#d4a843"
            />
            <RiseText delay={18} style={{ marginTop: 18 * u, fontFamily: FONT_PLAYFAIR, fontSize: 48 * u, fontWeight: 700, color: "#721d34" }}>
              {p.brideName}
            </RiseText>
            <RiseText delay={22} style={{ marginTop: 6 * u, fontFamily: FONT_SERIF, fontSize: 27 * u, color: "#4d2f36", lineHeight: 1.3 }}>
              {p.brideParents}
            </RiseText>
          </div>
        </div>

        <div style={{ marginTop: 12 * u }}>
          <OrnamentalPlaque variant="parchment" delay={24} widthPx={720} paddingX={112} paddingY={52}>
            <div style={{ fontFamily: FONT_DEVANAGARI, fontSize: 32 * u, fontWeight: 700, color: "#721d34" }}>
              {p.auspiciousHeader}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 24 * u, fontStyle: "italic", color: "#523239", lineHeight: 1.3 }}>
              {p.closingQuote}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <LowerForegroundStage variant="garden" heightPx={260} bottom={0} delay={22} />
    </SceneEnvelope>
  );
}

/** Act 3: Wedding Celebrations Timeline Infographic & Floral RSVP */
function ActFloralItinerary({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={0} transition="smoke">
      <BackgroundPan src="indian/bg-pastel-rose-garden.png" durationInFrames={duration} tint="rgba(255,248,246,0.55)" />
      <SwingingUToran garland="floral" ornament="latkan" count={7} />
      <FallingPetals count={18} palette={["#f4acb7", "#e5989b", "#f6bd60"]} />
      <CornerFiligreeSVG color="#c48a4b" inset={30} size={105} />
      <GoldConfettiBurst startFrame={44} count={26} palette={["#f4acb7", "#f6bd60", "#ffd166", "#e5989b"]} />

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
        <RiseText delay={4} style={{ fontFamily: FONT_CINZEL, fontSize: 28 * u, letterSpacing: 4 * u, color: "#8e2943", fontWeight: 700 }}>
          WEDDING CELEBRATIONS
        </RiseText>
        <RiseText delay={8} style={{ marginTop: 6 * u, fontFamily: FONT_SCRIPT, fontSize: 84 * u, color: "#721d34", lineHeight: 1.05 }}>
          {p.groomName} {p.joinWord} {p.brideName}
        </RiseText>
        <AnimatedVineDividerSVG delay={12} color="#c28e34" widthPx={540} />

        <ItineraryInfographic functions={p.functions} darkMode={false} startDelay={16} />

        <div style={{ marginTop: 14 * u }}>
          <OrnamentalPlaque variant="floral" delay={52} widthPx={780} paddingX={108} paddingY={50}>
            <div style={{ fontFamily: FONT_DEVANAGARI, fontSize: 30 * u, fontWeight: 700, color: "#721d34" }}>
              {p.rsvpTitle}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 25 * u, color: "#4d2f36", lineHeight: 1.32 }}>
              {p.rsvpNames.slice(0, 3).join(" • ")}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <LowerForegroundStage variant="garden" heightPx={275} bottom={0} delay={22} />
    </SceneEnvelope>
  );
}

export default function PastelFloralGardenInvite(props: Partial<InvitationProps>) {
  const p: InvitationProps = { ...DEFAULT_INVITATION_PROPS, ...props };
  const { fps, durationInFrames } = useVideoConfig();

  const d1 = 12 * fps;
  const d2 = 12 * fps;
  const overlap = 16;
  const f2 = d1 - overlap;
  const f3 = f2 + d2 - overlap;
  const d3 = Math.max(120, durationInFrames - f3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#fdf5f2" }}>
      <WeddingFonts />
      <Sequence from={0} durationInFrames={d1} name="act-garden-welcome">
        <ActGardenWelcome p={p} duration={d1} />
      </Sequence>
      <Sequence from={f2} durationInFrames={d2} name="act-floral-portraits">
        <ActFloralPortraits p={p} duration={d2} />
      </Sequence>
      <Sequence from={f3} durationInFrames={d3} name="act-floral-itinerary">
        <ActFloralItinerary p={p} duration={d3} />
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
    id="pastel-floral-garden"
    component={PastelFloralGardenInvite}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={1080}
    defaultProps={DEFAULT_INVITATION_PROPS}
  />
));

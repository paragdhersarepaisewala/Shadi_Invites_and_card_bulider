/**
 * Emerald & Gold Royal Sangeet — 3-Act Glamorous Evening Invitation (1080x1920, 30fps, 36s / 1080 frames)
 * Features Royal Emerald Silk, Swinging Disco Balls & Moroccan Brass Lanterns, Midnight Filigree Plaques,
 * Fireworks, Golden Smoke & Ink Bloom Transitions, and Dark-Mode Animated Itinerary Infographic.
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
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
  FONT_DEVANAGARI,
  FONT_PLAYFAIR,
  FONT_SANS,
  FONT_SCRIPT,
  FONT_SERIF,
  FireworkBurst,
  GoldConfettiBurst,
  GoldenSparkles,
  ItineraryInfographic,
  LowerForegroundStage,
  OrnamentalPlaque,
  RaeaPop,
  RiseText,
  RoyalDivider,
  SceneEnvelope,
  SwingingUToran,
  WeddingCrestBadge,
  WeddingFonts,
} from "../../components/IndianMotifs";
import { DEFAULT_INVITATION_PROPS, InvitationProps } from "../../components/Types";

/** Act 1: Royal Emerald Silk Opening with Swinging Brass Lanterns & Rings Crest */
function ActEmeraldCurtain({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={12} fadeOut={16} transition="smoke">
      <BackgroundPan src="indian/bg-emerald-sangeet.png" durationInFrames={duration} tint="rgba(6, 26, 20, 0.25)" />
      <SwingingUToran garland="sangeet" ornament="lantern" count={7} />
      <GoldenSparkles count={32} color="#ffe394" />
      <CornerFiligreeSVG color="#f5cb6c" inset={32} size={110} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 260 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatedMandalaSVG size={450} color="#f5cb6c" secondaryColor="#fde8b0" mode="arabesque" opacity={0.24} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 362 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <WeddingCrestBadge kind="lotus" size={160} delay={2} initials={p.monogram} />

        <RiseText
          delay={8}
          style={{
            marginTop: 8 * u,
            fontFamily: FONT_DEVANAGARI,
            fontSize: 40 * u,
            fontWeight: 700,
            color: "#f8d882",
          }}
        >
          {p.auspiciousHeader}
        </RiseText>

        <RiseText
          delay={14}
          style={{
            marginTop: 6 * u,
            fontFamily: FONT_CINZEL,
            fontSize: 25 * u,
            letterSpacing: 4 * u,
            color: "#e6d8b3",
            textTransform: "uppercase",
          }}
        >
          {p.openingSubtitle}
        </RiseText>

        <RiseText
          delay={18}
          style={{
            marginTop: 10 * u,
            fontFamily: FONT_ALEX,
            fontSize: 92 * u,
            color: "#fff4d2",
            lineHeight: 1.0,
          }}
        >
          {p.groomName} {p.joinWord} {p.brideName}
        </RiseText>

        <AnimatedVineDividerSVG delay={22} color="#f5cb6c" widthPx={520} motif="star" />

        <div style={{ marginTop: 6 * u }}>
          <OrnamentalPlaque variant="midnight" delay={26} widthPx={780} paddingX={96} paddingY={52}>
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 34 * u, fontWeight: 700, color: "#ffe396" }}>
              {p.weddingDate} • {p.weddingDay}
            </div>
            <div style={{ marginTop: 6 * u, fontFamily: FONT_PLAYFAIR, fontSize: 32 * u, fontWeight: 700, color: "#ffffff" }}>
              {p.primaryVenue}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SANS, fontSize: 24 * u, color: "#e5d3a7" }}>
              {p.primaryCity}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/couple-sample.png"} bottom={18} heightPx={500} delay={16} />
    </SceneEnvelope>
  );
}

/** Act 2: Starry Night Sangeet with Individual Swinging Disco Balls & Fireworks */
function ActDiscoItinerary({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={16} transition="ink">
      <BackgroundPan src="indian/bg-starry-sangeet.png" durationInFrames={duration} tint="rgba(8, 12, 32, 0.35)" />
      <SwingingUToran garland="sangeet" ornament="disco" count={7} />
      <GoldenSparkles count={36} color="#ffe28a" maxY={0.85} />
      <CornerFiligreeSVG color="#f5cb6c" inset={32} size={110} />
      <FireworkBurst cx={210 * u} cy={450 * u} startFrame={16} color="#ffd97d" radius={140 * u} />
      <FireworkBurst cx={870 * u} cy={510 * u} startFrame={64} color="#ffb4a2" radius={150 * u} />

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 362 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RiseText delay={4} style={{ fontFamily: FONT_CINZEL, fontSize: 30 * u, letterSpacing: 5 * u, color: "#f8d882", fontWeight: 700 }}>
          THE CELEBRATION LINEUP
        </RiseText>
        <RiseText delay={10} style={{ marginTop: 6 * u, fontFamily: FONT_SCRIPT, fontSize: 88 * u, color: "#fff4d4", lineHeight: 1.05 }}>
          Music, Dance & Vows
        </RiseText>
        <AnimatedVineDividerSVG delay={14} color="#f5cb6c" widthPx={540} motif="star" />

        <ItineraryInfographic functions={p.functions} darkMode={true} startDelay={18} />

        <AnimatedCalendarBadge
          dateText={p.weddingDate}
          delay={48}
          accent="#e0ad42"
          bg="rgba(10, 34, 28, 0.88)"
          textColor="#ffe599"
        />
      </div>

      <LowerForegroundStage variant="urli" heightPx={265} bottom={8} delay={30} />
    </SceneEnvelope>
  );
}

/** Act 3: Emerald Finale with Wedding Rings Crest, Closing Quote & Crimson RSVP Ribbon */
function ActEmeraldFinale({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={0} transition="smoke">
      <BackgroundPan src="indian/bg-emerald-sangeet.png" durationInFrames={duration} tint="rgba(6, 26, 20, 0.28)" />
      <SwingingUToran garland="sangeet" ornament="lantern" count={7} />
      <GoldenSparkles count={30} color="#ffe394" />
      <CornerFiligreeSVG color="#f5cb6c" inset={32} size={110} />
      <GoldConfettiBurst startFrame={22} count={28} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 260 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatedMandalaSVG size={430} color="#f5cb6c" secondaryColor="#fde8b0" mode="arabesque" opacity={0.24} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 362 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RaeaPop at={2}>
          <WeddingCrestBadge kind="rings" size={168} delay={2} />
        </RaeaPop>

        <RiseText
          delay={10}
          style={{
            marginTop: 10 * u,
            fontFamily: FONT_SERIF,
            fontSize: 36 * u,
            fontStyle: "italic",
            lineHeight: 1.36,
            color: "#fff3d0",
          }}
        >
          {p.closingQuote}
        </RiseText>

        <AnimatedVineDividerSVG delay={16} color="#f5cb6c" widthPx={480} motif="star" />

        <div style={{ marginTop: 8 * u }}>
          <OrnamentalPlaque variant="midnight" delay={20} widthPx={800} paddingX={96} paddingY={52}>
            <div style={{ fontFamily: FONT_DEVANAGARI, fontSize: 34 * u, fontWeight: 700, color: "#fde39c" }}>
              {p.rsvpTitle}
            </div>
            <div
              style={{
                marginTop: 6 * u,
                fontFamily: FONT_SERIF,
                fontSize: 28 * u,
                lineHeight: 1.38,
                color: "#fff8ea",
                whiteSpace: "pre-line",
              }}
            >
              {p.rsvpNames.join("\n")}
            </div>
          </OrnamentalPlaque>
        </div>

        <RiseText
          delay={28}
          style={{
            marginTop: 16 * u,
            fontFamily: FONT_CINZEL,
            fontSize: 28 * u,
            letterSpacing: 3 * u,
            color: "#f8d882",
          }}
        >
          {p.primaryVenue} • {p.weddingDate}
        </RiseText>

        <AnimatedCalendarBadge
          dateText={p.weddingDate}
          delay={34}
          accent="#e0ad42"
          bg="rgba(10, 34, 28, 0.88)"
          textColor="#ffe599"
        />
      </div>

      <LowerForegroundStage variant="urli" heightPx={310} bottom={12} delay={24} />
    </SceneEnvelope>
  );
}

export default function EmeraldSangeetGlamInvite(props: Partial<InvitationProps>) {
  const p: InvitationProps = { ...DEFAULT_INVITATION_PROPS, ...props };
  const { fps, durationInFrames } = useVideoConfig();

  const d1 = 12 * fps;
  const d2 = 13 * fps;
  const overlap = 16;
  const f2 = d1 - overlap;
  const f3 = f2 + d2 - overlap;
  const d3 = Math.max(120, durationInFrames - f3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b3027" }}>
      <WeddingFonts />
      <Sequence from={0} durationInFrames={d1} name="act-emerald-curtain">
        <ActEmeraldCurtain p={p} duration={d1} />
      </Sequence>
      <Sequence from={f2} durationInFrames={d2} name="act-disco-itinerary">
        <ActDiscoItinerary p={p} duration={d2} />
      </Sequence>
      <Sequence from={f3} durationInFrames={d3} name="act-emerald-finale">
        <ActEmeraldFinale p={p} duration={d3} />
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
    id="emerald-sangeet-glam"
    component={EmeraldSangeetGlamInvite}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={1080}
    defaultProps={DEFAULT_INVITATION_PROPS}
  />
));

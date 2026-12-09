/**
 * Nikah Royal Crescent — 3-Act Muslim Nikah & Dawat-e-Walima Invitation (1080x1920, 30fps, 36s / 1080 frames)
 * Features Mughal emerald silk, ivory pearl damask, swinging jasmine toran & Moroccan brass lanterns,
 * Crescent Star emblem, Mihrab arch frame, animated Arabesque geometry, Calendar badge, and Itinerary.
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
import { DEFAULT_NIKAH_PROPS, InvitationProps } from "../../components/Types";

/** Act 1: Emerald Mughal Crescent Opening, Dua Plaque & Couple Reveal */
function ActNikahBismillah({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={12} fadeOut={16} transition="smoke">
      <BackgroundPan src="indian/bg-nikah-emerald.png" durationInFrames={duration} tint="rgba(6, 26, 20, 0.28)" />
      <SwingingUToran garland="jasmine" ornament="lantern" count={7} />
      <GoldenSparkles count={30} color="#ffe394" />
      <CornerFiligreeSVG color="#e5c158" inset={30} size={110} />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 250 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatedMandalaSVG size={470} color="#e5c158" secondaryColor="#fff5d6" mode="arabesque" opacity={0.28} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 56 * u,
          right: 56 * u,
          top: 382 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RaeaPop at={2}>
          <WeddingCrestBadge
            kind="custom"
            customSrc={p.crestImage || "indian/nikah-crescent-crest.png"}
            size={156}
            delay={2}
          />
        </RaeaPop>

        <RiseText
          delay={8}
          style={{
            marginTop: 8 * u,
            fontFamily: FONT_SERIF,
            fontSize: 38 * u,
            fontWeight: 700,
            color: "#ffe396",
            letterSpacing: 1.5 * u,
          }}
        >
          {p.auspiciousHeader}
        </RiseText>

        <RiseText
          delay={12}
          style={{
            marginTop: 6 * u,
            fontFamily: FONT_CINZEL,
            fontSize: 23 * u,
            letterSpacing: 4 * u,
            color: "#e6dbc0",
            textTransform: "uppercase",
          }}
        >
          {p.openingSubtitle}
        </RiseText>

        <RiseText
          delay={16}
          style={{
            marginTop: 10 * u,
            fontFamily: FONT_ALEX,
            fontSize: 90 * u,
            color: "#fff7e2",
            lineHeight: 1.0,
          }}
        >
          {p.groomName} {p.joinWord} {p.brideName}
        </RiseText>

        <AnimatedVineDividerSVG delay={20} color="#e5c158" widthPx={520} motif="star" />

        <div style={{ marginTop: 6 * u }}>
          <OrnamentalPlaque variant="midnight" delay={24} widthPx={780} paddingX={96} paddingY={52}>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 25 * u, fontStyle: "italic", color: "#fff3d0", lineHeight: 1.38, whiteSpace: "pre-line" }}>
              {p.invocationShloka}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/nikah-couple-sample.png"} bottom={18} heightPx={500} delay={16} />
    </SceneEnvelope>
  );
}

/** Act 2: Ivory & Gold Mihrab Arch with Host Invitation, Lineage & Date Calendar */
function ActMihrabCovenant({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={16} transition="ink">
      <BackgroundPan src="indian/bg-nikah-ivory.png" durationInFrames={duration} tint="rgba(253, 248, 236, 0.34)" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(253,248,236,0.9) 0%, rgba(253,248,236,0.68) 60%, rgba(253,248,236,0.28) 100%)",
        }}
      />
      <SwingingUToran garland="jasmine" ornament="latkan" count={7} />
      <CornerFiligreeSVG color="#b88d32" inset={30} size={105} />

      <div
        style={{
          position: "absolute",
          left: 44 * u,
          right: 44 * u,
          bottom: 8 * u,
          height: 590 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: 0.94,
        }}
      >
        <Img src={staticFile("indian/nikah-mihrab-arch.png")} style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom center" }} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 82 * u,
          right: 82 * u,
          top: 372 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RiseText delay={4} style={{ fontFamily: FONT_SERIF, fontSize: 28 * u, fontStyle: "italic", color: "#0c3b2e", lineHeight: 1.28 }}>
          {p.hostLine}
        </RiseText>

        <AnimatedVineDividerSVG delay={10} color="#c29132" widthPx={440} motif="star" />

        <RiseText delay={14} style={{ fontFamily: FONT_PLAYFAIR, fontSize: 58 * u, fontWeight: 700, color: "#0b3b2e", lineHeight: 1.02 }}>
          {p.groomTitle ? `${p.groomTitle} ` : ""}{p.groomName}
        </RiseText>
        <RiseText delay={18} style={{ marginTop: 2 * u, fontFamily: FONT_SERIF, fontSize: 23 * u, color: "#433422" }}>
          {p.groomParents}
        </RiseText>

        <RiseText delay={22} style={{ marginTop: 2 * u, fontFamily: FONT_SCRIPT, fontSize: 44 * u, color: "#b88228", lineHeight: 0.92 }}>
          {p.joinWord}
        </RiseText>

        <RiseText delay={26} style={{ fontFamily: FONT_PLAYFAIR, fontSize: 58 * u, fontWeight: 700, color: "#0b3b2e", lineHeight: 1.02 }}>
          {p.brideTitle ? `${p.brideTitle} ` : ""}{p.brideName}
        </RiseText>
        <RiseText delay={30} style={{ marginTop: 2 * u, fontFamily: FONT_SERIF, fontSize: 23 * u, color: "#433422" }}>
          {p.brideParents}
        </RiseText>

        <div style={{ marginTop: 6 * u }}>
          <OrnamentalPlaque variant="parchment" delay={32} widthPx={660} paddingX={98} paddingY={44}>
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 29 * u, fontWeight: 700, color: "#0b3b2e" }}>
              {p.weddingDate} • {p.weddingDay}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SANS, fontSize: 21 * u, fontWeight: 700, color: "#5e4323" }}>
              {p.weddingTime} • {p.primaryVenue}
            </div>
            {p.primaryCity && (
              <div style={{ marginTop: 2 * u, fontFamily: FONT_SERIF, fontSize: 21 * u, color: "#685035" }}>
                {p.primaryCity}
              </div>
            )}
          </OrnamentalPlaque>
        </div>

        <AnimatedCalendarBadge
          dateText={p.weddingDate}
          delay={38}
          accent="#0f4c3a"
          bg="rgba(255, 250, 238, 0.94)"
          textColor="#0b3b2e"
        />
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/nikah-couple-sample.png"} bottom={14} heightPx={395} delay={18} />
    </SceneEnvelope>
  );
}

/** Act 3: Emerald Lantern Itinerary (Nikah, Mehendi & Walima) + Talabgar-e-Dua RSVP */
function ActWalimaItinerary({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={0} transition="smoke">
      <BackgroundPan src="indian/bg-nikah-emerald.png" durationInFrames={duration} tint="rgba(6, 26, 20, 0.34)" />
      <SwingingUToran garland="jasmine" ornament="lantern" count={7} />
      <GoldenSparkles count={30} color="#ffe394" />
      <CornerFiligreeSVG color="#e5c158" inset={30} size={110} />
      <GoldConfettiBurst startFrame={44} count={28} palette={["#e5c158", "#fff5d6", "#6ee7b7", "#d4af37"]} />

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 382 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RiseText delay={4} style={{ fontFamily: FONT_CINZEL, fontSize: 28 * u, letterSpacing: 5 * u, color: "#ffe396", fontWeight: 700 }}>
          NIKAH & WALIMA SCHEDULE
        </RiseText>
        <RiseText delay={8} style={{ marginTop: 6 * u, fontFamily: FONT_ALEX, fontSize: 82 * u, color: "#fff7e2", lineHeight: 1.05 }}>
          {p.groomName} {p.joinWord} {p.brideName}
        </RiseText>
        <AnimatedVineDividerSVG delay={12} color="#e5c158" widthPx={540} motif="star" />

        <ItineraryInfographic functions={p.functions} darkMode={true} startDelay={16} />

        <div style={{ marginTop: 12 * u }}>
          <OrnamentalPlaque variant="midnight" delay={48} widthPx={780} paddingX={96} paddingY={52}>
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 28 * u, fontWeight: 700, color: "#ffe396" }}>
              {p.rsvpTitle}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 24 * u, color: "#f6ecd2", lineHeight: 1.3 }}>
              {p.rsvpNames.slice(0, 3).join(" • ")}
            </div>
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 20 * u, fontStyle: "italic", color: "#d6c8a8", lineHeight: 1.28 }}>
              {p.closingQuote}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <LowerForegroundStage variant="urli" heightPx={265} bottom={8} delay={24} glowColor="rgba(255, 222, 130, 0.35)" />
    </SceneEnvelope>
  );
}

export default function NikahRoyalCrescentInvite(props: Partial<InvitationProps>) {
  const clean: Partial<InvitationProps> = {};
  (Object.keys(props) as Array<keyof InvitationProps>).forEach((k) => {
    if (props[k] !== undefined && props[k] !== "") (clean as Record<string, unknown>)[k] = props[k];
  });
  const p: InvitationProps = { ...DEFAULT_NIKAH_PROPS, ...clean };
  const { fps, durationInFrames } = useVideoConfig();

  const d1 = 12 * fps;
  const d2 = 12 * fps;
  const overlap = 16;
  const f2 = d1 - overlap;
  const f3 = f2 + d2 - overlap;
  const d3 = Math.max(120, durationInFrames - f3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c3b2e" }}>
      <WeddingFonts />
      <Sequence from={0} durationInFrames={d1} name="act-nikah-bismillah">
        <ActNikahBismillah p={p} duration={d1} />
      </Sequence>
      <Sequence from={f2} durationInFrames={d2} name="act-mihrab-covenant">
        <ActMihrabCovenant p={p} duration={d2} />
      </Sequence>
      <Sequence from={f3} durationInFrames={d3} name="act-walima-itinerary">
        <ActWalimaItinerary p={p} duration={d3} />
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
    id="nikah-royal-crescent"
    component={NikahRoyalCrescentInvite}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={1080}
    defaultProps={DEFAULT_NIKAH_PROPS}
  />
));

/**
 * Rajwada Crimson Scroll — Upgraded 5-Act Traditional Indian Wedding Invitation (1080x1920, 30fps, 36s / 1080 frames)
 * Uses Royal Lotus Crest, U-shaped Marigold Toran with individual swinging bells & latkans,
 * Ornate Parchment & Royal Cartouche PNGs, Smoke & Crimson Ink Bloom transitions, and luxury typography.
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
  FONT_YATRA,
  FallingPetals,
  GoldConfettiBurst,
  GoldenSparkles,
  LowerForegroundStage,
  OUT_CUBIC,
  OrnamentalPlaque,
  OrnatePortrait,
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

/** Act 1: Crimson Silk Damask, Royal Lotus Crest, Ganesha Mandala & Shloka */
function ActInvocation({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;
  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={12} fadeOut={15} transition="smoke">
      <BackgroundPan src="indian/bg-crimson-damask.png" durationInFrames={duration} />
      <GoldenSparkles count={28} color="#ffd77a" />
      <CornerFiligreeSVG color="#f5cb6c" inset={34} size={115} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 390 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatedMandalaSVG size={500} color="#f5cb6c" secondaryColor="#fff3cf" opacity={0.28} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 48 * u,
          right: 48 * u,
          top: 195 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RaeaPop at={2}>
          <WeddingCrestBadge kind="lotus" size={175} delay={2} initials={p.monogram} />
        </RaeaPop>

        <div style={{ marginTop: 24 * u }}>
          <SacredCrest src={p.crestImage || "indian/ganesha-mandala.png"} size={340} delay={10} />
        </div>

        <RiseText delay={14} style={{ marginTop: 22 * u, fontFamily: FONT_YATRA, fontSize: 54 * u, color: "#ffe396" }}>
          {p.auspiciousHeader}
        </RiseText>

        <AnimatedVineDividerSVG delay={16} color="#f5cb6c" widthPx={460} />

        <div style={{ marginTop: 18 * u }}>
          <OrnamentalPlaque variant="crimson" delay={18} widthPx={940} minHeightPx={355} paddingX={155} paddingY={88}>
            <div
              style={{
                fontFamily: FONT_DEVANAGARI,
                fontSize: 28 * u,
                lineHeight: 1.48,
                color: "#fbe4a8",
                whiteSpace: "pre-line",
                textAlign: "center",
              }}
            >
              {p.invocationShloka}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <LowerForegroundStage variant="urli" heightPx={340} bottom={24} delay={22} />
    </SceneEnvelope>
  );
}

/** Act 2: Unfurling Parchment Scroll with U-Marigold Toran & Couple */
function ActScroll({ p, duration }: { p: InvitationProps; duration: number }) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const unroll = interpolate(f, [4, 24], [0, 1], { ...CLAMP, easing: OUT_CUBIC });
  const scrollH = 1220 * u * unroll;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition="ink">
      <BackgroundPan src="indian/bg-ivory-parchment.png" durationInFrames={duration} tint="rgba(250,240,220,0.22)" />
      <SwingingUToran garland="marigold" ornament="bell" count={7} />
      <FallingPetals count={16} palette={["#f4a261", "#e76f51", "#e9c46a", "#b5173b"]} />

      {/* Parchment Scroll Container */}
      <div
        style={{
          position: "absolute",
          left: 72 * u,
          right: 72 * u,
          top: 320 * u,
          height: scrollH,
          overflow: "hidden",
          borderRadius: 24 * u,
          backgroundColor: "rgba(248, 232, 198, 0.94)",
          border: `${3.5 * u}px solid #c29132`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 44 * u,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 22 * u,
            backgroundImage: "linear-gradient(90deg, #9a6d1c, #f4d27a, #9a6d1c)",
          }}
        />
        <RiseText
          delay={14}
          style={{
            fontFamily: FONT_YATRA,
            fontSize: 64 * u,
            color: "#7a121f",
          }}
        >
          {p.auspiciousHeader}
        </RiseText>
        <RoyalDivider delay={18} color="#b88428" widthPx={460} />
        <RiseText
          delay={22}
          style={{
            fontFamily: FONT_PLAYFAIR,
            fontSize: 82 * u,
            fontWeight: 700,
            color: "#5b0d15",
            lineHeight: 1.0,
          }}
        >
          {p.groomName}
        </RiseText>
        <RiseText
          delay={26}
          style={{
            fontFamily: FONT_SCRIPT,
            fontSize: 52 * u,
            color: "#a8701d",
            marginTop: 2 * u,
          }}
        >
          {p.joinWord}
        </RiseText>
        <RiseText
          delay={30}
          style={{
            fontFamily: FONT_PLAYFAIR,
            fontSize: 82 * u,
            fontWeight: 700,
            color: "#5b0d15",
            lineHeight: 1.0,
          }}
        >
          {p.brideName}
        </RiseText>
        <RiseText
          delay={34}
          style={{
            marginTop: 18 * u,
            fontFamily: FONT_CINZEL,
            fontSize: 30 * u,
            fontWeight: 700,
            color: "#7a121f",
          }}
        >
          {p.weddingDate} • {p.weddingDay}
        </RiseText>
        <RiseText
          delay={38}
          style={{
            marginTop: 4 * u,
            fontFamily: FONT_SERIF,
            fontSize: 30 * u,
            fontStyle: "italic",
            color: "#5a3d24",
          }}
        >
          {p.primaryVenue}{p.primaryCity ? `, ${p.primaryCity}` : ""}
        </RiseText>

        <AnimatedCalendarBadge dateText={p.weddingDate} delay={42} accent="#7a1421" textColor="#5b0d15" />
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/couple-sample.png"} bottom={130} heightPx={510} delay={22} />
    </SceneEnvelope>
  );
}

/** Act 3: Groom & Bride Ornate Gold Medallions + Parchment Bio Plaques */
function ActMedallions({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition="smoke">
      <BackgroundPan src="indian/bg-crimson-damask.png" durationInFrames={duration} />
      <GoldenSparkles count={24} color="#ffdf8a" />
      <CornerFiligreeSVG color="#f5cb6c" inset={34} size={115} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatedMandalaSVG size={360} color="#f5cb6c" secondaryColor="#fff3cf" opacity={0.2} />
      </div>

      {/* Top: Groom Medallion + Parchment Plaque */}
      <div
        style={{
          position: "absolute",
          left: 44 * u,
          right: 44 * u,
          top: 195 * u,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 14 * u,
        }}
      >
        <OrnatePortrait src={p.groomPhoto || "samples/groom-sample.png"} size={295} delay={4} borderColor="#eab952" />
        <OrnamentalPlaque variant="parchment" delay={8} widthPx={640} paddingX={96} paddingY={48}>
          {p.groomTitle && (
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 22 * u, color: "#9c6b19", fontWeight: 700 }}>
              {p.groomTitle}
            </div>
          )}
          <div style={{ fontFamily: FONT_PLAYFAIR, fontSize: 46 * u, fontWeight: 700, color: "#680e1a", lineHeight: 1.05 }}>
            {p.groomName}
          </div>
          <div style={{ marginTop: 6 * u, fontFamily: FONT_SERIF, fontSize: 24 * u, color: "#432818", lineHeight: 1.28 }}>
            {p.groomParents}
          </div>
        </OrnamentalPlaque>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 660 * u,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <AnimatedVineDividerSVG delay={18} color="#f3ce7a" widthPx={560} />
      </div>

      {/* Bottom: Bride Medallion + Parchment Plaque */}
      <div
        style={{
          position: "absolute",
          left: 44 * u,
          right: 44 * u,
          top: 785 * u,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 14 * u,
        }}
      >
        <OrnamentalPlaque variant="parchment" delay={20} widthPx={640} paddingX={96} paddingY={48}>
          {p.brideTitle && (
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 22 * u, color: "#9c6b19", fontWeight: 700 }}>
              {p.brideTitle}
            </div>
          )}
          <div style={{ fontFamily: FONT_PLAYFAIR, fontSize: 46 * u, fontWeight: 700, color: "#680e1a", lineHeight: 1.05 }}>
            {p.brideName}
          </div>
          <div style={{ marginTop: 6 * u, fontFamily: FONT_SERIF, fontSize: 24 * u, color: "#432818", lineHeight: 1.28 }}>
            {p.brideParents}
          </div>
        </OrnamentalPlaque>
        <OrnatePortrait src={p.bridePhoto || "samples/bride-sample.png"} size={295} delay={18} borderColor="#eab952" />
      </div>

      <LowerForegroundStage variant="palki" heightPx={420} bottom={28} delay={24} />
    </SceneEnvelope>
  );
}

/** Act 4: Royal Gold Cartouche Ceremony Card & Glowing Diya Lamp */
function ActCeremonyCard({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;
  const mainFn = p.functions[p.functions.length - 1] || {
    name: "Wedding & Reception",
    date: p.weddingDate,
    day: p.weddingDay,
    time: p.weddingTime,
    venue: p.primaryVenue,
    city: p.primaryCity,
  };

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition="ink">
      <BackgroundPan src="indian/bg-ivory-parchment.png" durationInFrames={duration} />
      <SwingingUToran garland="marigold" ornament="latkan" count={7} />
      <FallingPetals count={14} palette={["#e56b6f", "#f4a261", "#e9c46a"]} />
      <CornerFiligreeSVG color="#c38e2d" inset={30} size={105} />

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 340 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <OrnamentalPlaque variant="parchment" delay={6} widthPx={820} paddingX={118} paddingY={68}>
          <div style={{ fontFamily: FONT_ALEX, fontSize: 58 * u, color: "#7a1421", lineHeight: 1.05 }}>
            {mainFn.name}
          </div>

          <div
            style={{
              marginTop: 14 * u,
              padding: `${10 * u}px ${28 * u}px`,
              borderRadius: 999,
              backgroundColor: "#7a1421",
              fontFamily: FONT_SANS,
              fontSize: 25 * u,
              fontWeight: 700,
              color: "#ffe6a7",
            }}
          >
            {mainFn.day ? `${mainFn.day}, ` : ""}{mainFn.date} • {mainFn.time}
          </div>

          <AnimatedVineDividerSVG delay={18} color="#c9963b" widthPx={380} />

          <div style={{ fontFamily: FONT_PLAYFAIR, fontSize: 36 * u, fontWeight: 700, color: "#432818" }}>
            {mainFn.venue}
          </div>
          {(mainFn.city || p.primaryCity) && (
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 28 * u, color: "#6e4e34" }}>
              {mainFn.city || p.primaryCity}
            </div>
          )}
        </OrnamentalPlaque>

        <AnimatedCalendarBadge dateText={mainFn.date} delay={22} accent="#b88428" textColor="#7a1421" />
      </div>

      <LowerForegroundStage variant="urli" heightPx={340} bottom={20} delay={24} />
    </SceneEnvelope>
  );
}

/** Act 5: Closing Quote, Namaste Hands, RSVP Scroll & Royal Lotus Seal */
function ActClosing({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={0} transition="smoke">
      <BackgroundPan src="indian/bg-crimson-damask.png" durationInFrames={duration} />
      <GoldenSparkles count={28} color="#ffdf8a" />
      <CornerFiligreeSVG color="#f5cb6c" inset={34} size={115} />
      <GoldConfettiBurst startFrame={24} count={26} />

      <div
        style={{
          position: "absolute",
          left: 56 * u,
          right: 56 * u,
          top: 190 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RaeaPop at={2}>
          <WeddingCrestBadge kind="lotus" size={168} delay={2} initials={p.monogram} />
        </RaeaPop>

        <RiseText
          delay={10}
          style={{
            marginTop: 18 * u,
            fontFamily: FONT_SERIF,
            fontSize: 36 * u,
            fontStyle: "italic",
            lineHeight: 1.38,
            color: "#fff1d0",
          }}
        >
          {p.closingQuote}
        </RiseText>

        <RiseText delay={16} style={{ marginTop: 14 * u }}>
          <Img src={staticFile("indian/namaste-hands.png")} style={{ width: 185 * u, height: 185 * u, objectFit: "contain" }} />
        </RiseText>

        <div style={{ marginTop: 10 * u }}>
          <OrnamentalPlaque variant="parchment" delay={22} widthPx={780} paddingX={115} paddingY={62}>
            <div style={{ fontFamily: FONT_DEVANAGARI, fontSize: 33 * u, fontWeight: 700, color: "#7a1421" }}>
              {p.rsvpTitle}
            </div>
            <div
              style={{
                marginTop: 6 * u,
                fontFamily: FONT_SERIF,
                fontSize: 27 * u,
                lineHeight: 1.34,
                color: "#3d2817",
                whiteSpace: "pre-line",
              }}
            >
              {p.rsvpNames.join("\n")}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <LowerForegroundStage variant="garden" heightPx={260} bottom={0} delay={24} />
    </SceneEnvelope>
  );
}

export default function CrimsonScrollInvite(props: Partial<InvitationProps>) {
  const p: InvitationProps = { ...DEFAULT_INVITATION_PROPS, ...props };
  const { fps, durationInFrames } = useVideoConfig();

  const overlap = 15;
  const d1 = Math.round(6.5 * fps);
  const d2 = Math.round(8 * fps);
  const d3 = Math.round(8.5 * fps);
  const d4 = Math.round(8 * fps);

  const f2 = d1 - overlap;
  const f3 = f2 + d2 - overlap;
  const f4 = f3 + d3 - overlap;
  const f5 = f4 + d4 - overlap;
  const d5 = Math.max(120, durationInFrames - f5);

  return (
    <AbsoluteFill style={{ backgroundColor: "#5b0d15" }}>
      <WeddingFonts />
      <Sequence from={0} durationInFrames={d1} name="act-invocation">
        <ActInvocation p={p} duration={d1} />
      </Sequence>
      <Sequence from={f2} durationInFrames={d2} name="act-scroll">
        <ActScroll p={p} duration={d2} />
      </Sequence>
      <Sequence from={f3} durationInFrames={d3} name="act-medallions">
        <ActMedallions p={p} duration={d3} />
      </Sequence>
      <Sequence from={f4} durationInFrames={d4} name="act-ceremony">
        <ActCeremonyCard p={p} duration={d4} />
      </Sequence>
      <Sequence from={f5} durationInFrames={d5} name="act-closing">
        <ActClosing p={p} duration={d5} />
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
    id="crimson-scroll"
    component={CrimsonScrollInvite}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={1080}
    defaultProps={DEFAULT_INVITATION_PROPS}
  />
));

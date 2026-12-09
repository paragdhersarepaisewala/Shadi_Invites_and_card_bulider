/**
 * Heritage Palace Multi-Function Suite — Upgraded (1080x1920, 30fps, 48s / 1440 frames)
 * Features U-shaped torans with individual swinging bells/lanterns/disco balls, generated parchment/royal/midnight
 * scroll plaques, Smoke & Ink Bloom transitions, multi-font luxury pairing, and dynamic per-function scenes.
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
  FONT_YATRA,
  FallingPetals,
  FireworkBurst,
  GoldConfettiBurst,
  GoldenSparkles,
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
import { DEFAULT_INVITATION_PROPS, FunctionItem, InvitationProps } from "../../components/Types";

/** Scene 1: Sacred Emblem Opening & Auspicious Crimson Ribbon */
function SceneSacredOpening({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;
  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={12} fadeOut={15} transition="smoke">
      <BackgroundPan src="indian/bg-crimson-damask.png" durationInFrames={duration} />
      <GoldenSparkles count={24} color="#ffd97a" />
      <CornerFiligreeSVG color="#f5cb6c" inset={34} size={115} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 235 * u,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <AnimatedMandalaSVG size={480} color="#f5cb6c" secondaryColor="#fff3cf" opacity={0.28} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 48 * u,
          right: 48 * u,
          top: 215 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <RaeaPop at={2}>
          <SacredCrest src={p.crestImage || "indian/ganesha-mandala.png"} size={340} delay={2} />
        </RaeaPop>
        <RiseText
          delay={12}
          style={{
            marginTop: 22 * u,
            fontFamily: FONT_YATRA,
            fontSize: 56 * u,
            color: "#f7d47c",
          }}
        >
          {p.auspiciousHeader}
        </RiseText>
        <AnimatedVineDividerSVG delay={16} color="#e5b853" widthPx={480} />
        <div style={{ marginTop: 14 * u }}>
          <OrnamentalPlaque variant="crimson" delay={20} widthPx={940} minHeightPx={350} paddingX={155} paddingY={88}>
            <div
              style={{
                fontFamily: FONT_DEVANAGARI,
                fontSize: 28 * u,
                lineHeight: 1.48,
                color: "#ffefc7",
                whiteSpace: "pre-line",
                textAlign: "center",
              }}
            >
              {p.invocationShloka}
            </div>
          </OrnamentalPlaque>
        </div>
      </div>

      <LowerForegroundStage variant="urli" heightPx={340} bottom={22} delay={22} />
    </SceneEnvelope>
  );
}

/** Scene 2: Palace Courtyard Host Invite & Couple Lineage */
function SceneFamilyInvite({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;
  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition="ink">
      <BackgroundPan src="indian/bg-palace-courtyard.png" durationInFrames={duration} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(255,250,240,0.92) 0%, rgba(255,250,240,0.78) 62%, rgba(255,250,240,0.18) 100%)",
        }}
      />
      <SwingingUToran garland="marigold" ornament="bell" count={7} />

      <div
        style={{
          position: "absolute",
          left: 68 * u,
          right: 68 * u,
          top: 368 * u,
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
            fontSize: 34 * u,
            fontStyle: "italic",
            lineHeight: 1.38,
            color: "#5b0d15",
          }}
        >
          {p.hostLine}
        </RiseText>

        <RoyalDivider delay={12} color="#b88428" widthPx={480} />

        <RiseText
          delay={16}
          style={{
            marginTop: 6 * u,
            fontFamily: FONT_PLAYFAIR,
            fontSize: 70 * u,
            fontWeight: 700,
            color: "#6b111d",
            lineHeight: 1.05,
          }}
        >
          {p.groomTitle ? `${p.groomTitle} ` : ""}{p.groomName}
        </RiseText>
        <RiseText delay={20} style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 28 * u, color: "#4a331d" }}>
          {p.groomParents}
        </RiseText>

        <RiseText
          delay={24}
          style={{
            marginTop: 10 * u,
            marginBottom: 10 * u,
            fontFamily: FONT_SCRIPT,
            fontSize: 54 * u,
            color: "#b88228",
          }}
        >
          {p.joinWord}
        </RiseText>

        <RiseText
          delay={28}
          style={{
            fontFamily: FONT_PLAYFAIR,
            fontSize: 70 * u,
            fontWeight: 700,
            color: "#6b111d",
            lineHeight: 1.05,
          }}
        >
          {p.brideTitle ? `${p.brideTitle} ` : ""}{p.brideName}
        </RiseText>
        <RiseText delay={32} style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 28 * u, color: "#4a331d" }}>
          {p.brideParents}
        </RiseText>
      </div>

      <CoupleShowcase src={p.couplePhoto || "samples/couple-sample.png"} bottom={24} heightPx={560} delay={18} />
    </SceneEnvelope>
  );
}

/** Dynamic Function Card themed by fn.theme using generated scroll plaques & U-torans */
function SceneFunctionCard({
  fn,
  p,
  duration,
  idx,
}: {
  fn: FunctionItem;
  p: InvitationProps;
  duration: number;
  idx: number;
}) {
  const { width } = useVideoConfig();
  const u = width / 1080;
  const trans = idx % 2 === 0 ? "smoke" : "ink";

  if (fn.theme === "haldi") {
    return (
      <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition={trans}>
        <BackgroundPan src="indian/bg-ivory-parchment.png" durationInFrames={duration} tint="rgba(255, 224, 110, 0.25)" />
        <SwingingUToran garland="marigold" ornament="latkan" count={7} />
        <FallingPetals count={20} palette={["#ffb703", "#fb8500", "#ffd166", "#f4a261"]} />

        <div
          style={{
            position: "absolute",
            left: 60 * u,
            right: 60 * u,
            top: 345 * u,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <RiseText delay={4} style={{ fontFamily: FONT_SCRIPT, fontSize: 92 * u, color: "#b45309", lineHeight: 1.05 }}>
            {fn.name}
          </RiseText>
          {fn.subtitle && (
            <RiseText delay={10} style={{ marginTop: 4 * u, fontFamily: FONT_CINZEL, fontSize: 28 * u, color: "#78350f", letterSpacing: 2 * u }}>
              {fn.subtitle}
            </RiseText>
          )}
          <RoyalDivider delay={14} color="#d97706" widthPx={460} />

          <div style={{ marginTop: 12 * u }}>
            <OrnamentalPlaque variant="parchment" delay={18} widthPx={820} paddingX={120} paddingY={62}>
              <div style={{ fontFamily: FONT_PLAYFAIR, fontSize: 42 * u, fontWeight: 700, color: "#92400e" }}>
                {fn.date} {fn.day ? `• ${fn.day}` : ""}
              </div>
              <div style={{ marginTop: 8 * u, fontFamily: FONT_SANS, fontSize: 32 * u, fontWeight: 700, color: "#451a03" }}>
                {fn.time}
              </div>
              <div style={{ marginTop: 10 * u, fontFamily: FONT_SERIF, fontSize: 36 * u, fontWeight: 700, color: "#78350f" }}>
                {fn.venue}{fn.city ? `, ${fn.city}` : ""}
              </div>
              {fn.dressCode && (
                <div style={{ marginTop: 10 * u, fontFamily: FONT_SERIF, fontSize: 28 * u, fontStyle: "italic", color: "#b45309" }}>
                  Dress Code: {fn.dressCode}
                </div>
              )}
            </OrnamentalPlaque>
          </div>
        </div>

        <RiseText
          delay={12}
          style={{
            position: "absolute",
            left: 110 * u,
            right: 110 * u,
            bottom: 95 * u,
            height: 430 * u,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Img src={staticFile("indian/haldi-decor.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </RiseText>
      </SceneEnvelope>
    );
  }

  if (fn.theme === "sangeet" || fn.theme === "starry") {
    return (
      <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition={trans}>
        <BackgroundPan src="indian/bg-starry-sangeet.png" durationInFrames={duration} tint="rgba(10,14,35,0.28)" />
        <SwingingUToran garland="sangeet" ornament="disco" count={7} />
        <GoldenSparkles count={30} color="#ffe28a" maxY={0.8} />
        <FireworkBurst cx={230 * u} cy={460 * u} startFrame={20} color="#ffd97d" radius={140 * u} />
        <FireworkBurst cx={850 * u} cy={520 * u} startFrame={72} color="#ffb4a2" radius={150 * u} />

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
          <RiseText delay={4} style={{ fontFamily: FONT_CINZEL, fontSize: 32 * u, color: "#f6d78b", letterSpacing: 4 * u }}>
            {fn.day ? `${fn.day.toUpperCase()} • ` : ""}{fn.date}
          </RiseText>
          <RiseText delay={10} style={{ marginTop: 10 * u, fontFamily: FONT_ALEX, fontSize: 94 * u, color: "#fff3cc", lineHeight: 1.05 }}>
            {fn.name}
          </RiseText>
          {fn.subtitle && (
            <RiseText delay={14} style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 32 * u, fontStyle: "italic", color: "#e5d3a7" }}>
              {fn.subtitle}
            </RiseText>
          )}
          <RoyalDivider delay={18} color="#f5cb6c" widthPx={500} />

          <div style={{ marginTop: 12 * u }}>
            <OrnamentalPlaque variant="midnight" delay={20} widthPx={820} paddingX={100} paddingY={56}>
              <div style={{ fontFamily: FONT_SANS, fontSize: 32 * u, fontWeight: 700, color: "#ffe396" }}>
                {fn.time}
              </div>
              <div style={{ marginTop: 10 * u, fontFamily: FONT_PLAYFAIR, fontSize: 40 * u, fontWeight: 700, color: "#ffffff" }}>
                {fn.venue}
              </div>
              {fn.city && (
                <div style={{ marginTop: 4 * u, fontFamily: FONT_SANS, fontSize: 26 * u, color: "#e5d3a7" }}>
                  {fn.city}
                </div>
              )}
              {fn.dressCode && (
                <div style={{ marginTop: 10 * u, fontFamily: FONT_SERIF, fontSize: 28 * u, fontStyle: "italic", color: "#f8d882" }}>
                  Attire: {fn.dressCode}
                </div>
              )}
            </OrnamentalPlaque>
          </div>
        </div>

        <CoupleShowcase src={p.couplePhoto || "samples/couple-sample.png"} bottom={28} heightPx={540} delay={16} />
      </SceneEnvelope>
    );
  }

  if (fn.theme === "mandap" || fn.theme === "sunset") {
    return (
      <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition={trans}>
        <BackgroundPan src="indian/bg-sunset-garden.png" durationInFrames={duration} tint="rgba(255,248,236,0.38)" />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "linear-gradient(180deg, rgba(255,248,236,0.92) 0%, rgba(255,248,236,0.65) 55%, rgba(255,248,236,0.88) 100%)",
          }}
        />
        <FallingPetals count={18} palette={["#e56b6f", "#f4a261", "#e9c46a", "#c9184a"]} />

        <div
          style={{
            position: "absolute",
            left: 50 * u,
            right: 50 * u,
            bottom: 40 * u,
            height: 1120 * u,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <Img src={staticFile("indian/gold-jharokha-frame.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </div>

        <CoupleShowcase src={p.couplePhoto || "samples/couple-sample.png"} bottom={175} heightPx={620} delay={14} />

        <div
          style={{
            position: "absolute",
            left: 60 * u,
            right: 60 * u,
            top: 215 * u,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <RiseText delay={4} style={{ fontFamily: FONT_CINZEL, fontSize: 32 * u, fontWeight: 700, color: "#7a1421" }}>
            {fn.date} {fn.day ? `• ${fn.day}` : ""}
          </RiseText>
          <RiseText delay={10} style={{ marginTop: 8 * u, fontFamily: FONT_PLAYFAIR, fontSize: 66 * u, fontWeight: 700, color: "#5b0d15", lineHeight: 1.05 }}>
            {fn.name}
          </RiseText>
          <RoyalDivider delay={14} color="#b88228" widthPx={460} />
          <RiseText delay={16} style={{ fontFamily: FONT_SANS, fontSize: 30 * u, fontWeight: 700, color: "#432818" }}>
            {fn.time} • {fn.venue}
          </RiseText>
          {fn.dressCode && (
            <RiseText delay={18} style={{ marginTop: 6 * u, fontFamily: FONT_SERIF, fontSize: 28 * u, fontStyle: "italic", color: "#7a1421" }}>
              Wardrobe: {fn.dressCode}
            </RiseText>
          )}
        </div>
      </SceneEnvelope>
    );
  }

  if (fn.theme === "vidaai") {
    return (
      <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition={trans}>
        <BackgroundPan src="indian/bg-ivory-parchment.png" durationInFrames={duration} />
        <SwingingUToran garland="floral" ornament="bell" count={7} />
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
          <OrnamentalPlaque variant="floral" delay={6} widthPx={840} paddingX={115} paddingY={62}>
            <div style={{ fontFamily: FONT_CINZEL, fontSize: 30 * u, color: "#6e4e34", fontWeight: 700 }}>
              {fn.date} {fn.day ? `• ${fn.day}` : ""}
            </div>
            <div style={{ marginTop: 10 * u, fontFamily: FONT_PLAYFAIR, fontSize: 62 * u, fontWeight: 700, color: "#7a1421" }}>
              {fn.name}
            </div>
            <RoyalDivider delay={14} color="#c29132" widthPx={400} />
            <div style={{ fontFamily: FONT_SANS, fontSize: 30 * u, fontWeight: 700, color: "#3d2817" }}>
              {fn.time}
            </div>
            <div style={{ marginTop: 6 * u, fontFamily: FONT_SERIF, fontSize: 34 * u, color: "#5b0d15" }}>
              {fn.venue}
            </div>
          </OrnamentalPlaque>
        </div>

        <RiseText
          delay={14}
          style={{
            position: "absolute",
            left: 120 * u,
            right: 120 * u,
            bottom: 120 * u,
            height: 510 * u,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Img src={staticFile("indian/palki-doli.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </RiseText>
      </SceneEnvelope>
    );
  }

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={15} transition={trans}>
      <BackgroundPan src="indian/bg-palace-courtyard.png" durationInFrames={duration} tint="rgba(255,250,240,0.52)" />
      <SwingingUToran garland="marigold" ornament="bell" count={7} />
      <FallingPetals count={14} />
      <CornerFiligreeSVG color="#c38e2d" inset={30} size={105} />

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
        <OrnamentalPlaque variant="parchment" delay={6} widthPx={820} paddingX={120} paddingY={62}>
          <div style={{ fontFamily: FONT_PLAYFAIR, fontSize: 44 * u, fontWeight: 700, color: "#7a1421" }}>
            {fn.name}
          </div>
          {fn.subtitle && (
            <div style={{ marginTop: 4 * u, fontFamily: FONT_SERIF, fontSize: 27 * u, fontStyle: "italic", color: "#5d432c" }}>
              {fn.subtitle}
            </div>
          )}
          <AnimatedVineDividerSVG delay={12} color="#b88228" widthPx={360} />
          <div style={{ fontFamily: FONT_CINZEL, fontSize: 29 * u, fontWeight: 700, color: "#5b0d15" }}>
            {fn.date} {fn.day ? `• ${fn.day}` : ""}
          </div>
          <div style={{ marginTop: 4 * u, fontFamily: FONT_SANS, fontSize: 26 * u, fontWeight: 700, color: "#3b2615" }}>
            {fn.time}
          </div>
          <div style={{ marginTop: 6 * u, fontFamily: FONT_SERIF, fontSize: 29 * u, fontWeight: 700, color: "#7a1421" }}>
            {fn.venue}{fn.city ? `, ${fn.city}` : ""}
          </div>
        </OrnamentalPlaque>
        <RiseText delay={18} style={{ marginTop: 22 * u }}>
          <Img src={staticFile("indian/kalash-crest.png")} style={{ width: 215 * u, height: 215 * u, objectFit: "contain" }} />
        </RiseText>
      </div>

      <LowerForegroundStage variant="garden" heightPx={265} bottom={0} delay={20} />
    </SceneEnvelope>
  );
}

/** Final Scene: Warm Family RSVP & Closing */
function SceneRsvpClosing({ p, duration }: { p: InvitationProps; duration: number }) {
  const { width } = useVideoConfig();
  const u = width / 1080;

  return (
    <SceneEnvelope durationInFrames={duration} fadeIn={15} fadeOut={0} transition="smoke">
      <BackgroundPan src="indian/bg-ivory-parchment.png" durationInFrames={duration} />
      <SwingingUToran garland="marigold" ornament="bell" count={7} />
      <FallingPetals count={16} />
      <CornerFiligreeSVG color="#c38e2d" inset={30} size={105} />
      <GoldConfettiBurst startFrame={24} count={28} />

      <div
        style={{
          position: "absolute",
          left: 60 * u,
          right: 60 * u,
          top: 315 * u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <WeddingCrestBadge kind="lotus" size={160} delay={2} initials={p.monogram} />

        <div style={{ marginTop: 14 * u }}>
          <OrnamentalPlaque variant="parchment" delay={8} widthPx={780} paddingX={115} paddingY={56}>
            <div style={{ fontFamily: FONT_DEVANAGARI, fontSize: 40 * u, fontWeight: 700, color: "#7a1421" }}>
              {p.rsvpTitle}
            </div>
            <AnimatedVineDividerSVG delay={12} color="#b88428" widthPx={380} />
            <div
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 33 * u,
                lineHeight: 1.42,
                color: "#3d2817",
                whiteSpace: "pre-line",
              }}
            >
              {p.rsvpNames.join("\n")}
            </div>
          </OrnamentalPlaque>
        </div>

        <RiseText delay={22} style={{ marginTop: 16 * u }}>
          <Img src={staticFile("indian/namaste-hands.png")} style={{ width: 175 * u, height: 175 * u, objectFit: "contain" }} />
        </RiseText>

        <RiseText
          delay={28}
          style={{
            marginTop: 10 * u,
            fontFamily: FONT_SERIF,
            fontSize: 34 * u,
            fontStyle: "italic",
            lineHeight: 1.38,
            color: "#5b0d15",
            fontWeight: 600,
          }}
        >
          {p.closingQuote}
        </RiseText>
      </div>

      <LowerForegroundStage variant="urli" heightPx={300} bottom={10} delay={26} />
    </SceneEnvelope>
  );
}

export default function HeritageUtsavInvite(props: Partial<InvitationProps>) {
  const p: InvitationProps = { ...DEFAULT_INVITATION_PROPS, ...props };
  const { durationInFrames } = useVideoConfig();

  const fns = (p.functions && p.functions.length > 0 ? p.functions : DEFAULT_INVITATION_PROPS.functions).slice(0, 6);
  const overlap = 15;

  const totalScenes = 3 + fns.length;
  const rawStep = Math.floor((durationInFrames + overlap * (totalScenes - 1)) / totalScenes);

  const scenes: { from: number; dur: number; kind: string; fn?: FunctionItem; idx: number }[] = [];
  let cursor = 0;

  const pushScene = (kind: string, fn?: FunctionItem, isLast = false) => {
    const dur = isLast ? Math.max(120, durationInFrames - cursor) : rawStep;
    scenes.push({ from: cursor, dur, kind, fn, idx: scenes.length });
    cursor += dur - overlap;
  };

  pushScene("opening");
  pushScene("family");
  fns.forEach((fn) => pushScene("fn", fn));
  pushScene("rsvp", undefined, true);

  return (
    <AbsoluteFill style={{ backgroundColor: "#5b0d15" }}>
      <WeddingFonts />
      {scenes.map((sc, i) => (
        <Sequence key={`${sc.kind}-${i}`} from={sc.from} durationInFrames={sc.dur} name={`${sc.kind}-${i}`}>
          {sc.kind === "opening" && <SceneSacredOpening p={p} duration={sc.dur} />}
          {sc.kind === "family" && <SceneFamilyInvite p={p} duration={sc.dur} />}
          {sc.kind === "fn" && sc.fn && <SceneFunctionCard fn={sc.fn} p={p} duration={sc.dur} idx={sc.idx} />}
          {sc.kind === "rsvp" && <SceneRsvpClosing p={p} duration={sc.dur} />}
        </Sequence>
      ))}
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
    id="heritage-utsav"
    component={HeritageUtsavInvite}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={1440}
    defaultProps={DEFAULT_INVITATION_PROPS}
  />
));

import { AbsoluteFill, Composition, registerRoot, useCurrentFrame, interpolate } from "raea";

export default function Smoke({ title = "॥ शुभविवाह ॥" }: { title?: string }) {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#5b0d15", justifyContent: "center", alignItems: "center" }}>
      <div style={{ color: "#f6d78b", fontSize: 84, fontFamily: "Nirmala UI, Georgia, serif", opacity }}>
        {title}
      </div>
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <Composition id="smoke" component={Smoke} width={1080} height={1920} fps={30} durationInFrames={30} defaultProps={{ title: "॥ शुभविवाह ॥" }} />
));

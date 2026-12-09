import { AbsoluteFill, Audio, Composition, Img, Mix, Sequence, registerRoot, staticFile } from "raea";

export default function AssetSmoke() {
  return (
    <AbsoluteFill style={{ backgroundColor: "#5b0d15", justifyContent: "center", alignItems: "center" }}>
      <Img src={staticFile("indian/ganesha-mandala.png")} style={{ width: 520, height: 520, objectFit: "contain" }} />
      <Sequence from={0} durationInFrames={60} layout="none" name="music">
        <Audio src={staticFile("music/royal-shehnai.m4a")} gainDb={-6} />
      </Sequence>
      <Mix lufs={-14} ceiling={-1.5} />
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="asset-smoke" component={AssetSmoke} width={1080} height={1920} fps={30} durationInFrames={60} />);

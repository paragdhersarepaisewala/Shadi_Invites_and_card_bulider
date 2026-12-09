import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { FunctionItem, InvitationProps } from "../types";

interface SceneDef {
  id: string;
  label: string;
  durationSec: number;
  kind:
    | "royal-courtyard"
    | "royal-starry"
    | "royal-sunset"
    | "crimson-invocation"
    | "crimson-scroll"
    | "crimson-medallions"
    | "crimson-ceremony"
    | "crimson-closing"
    | "heritage-opening"
    | "heritage-family"
    | "heritage-fn"
    | "heritage-rsvp"
    | "pastel-welcome"
    | "pastel-portraits"
    | "pastel-itinerary"
    | "emerald-curtain"
    | "emerald-disco"
    | "emerald-finale"
    | "nikah-bismillah"
    | "nikah-mihrab"
    | "nikah-walima"
    | "chapel-sanctuary"
    | "chapel-arch"
    | "chapel-itinerary";
  fn?: FunctionItem;
}

const mediaUrl = (rel: string) => `/media/${rel.replace(/^\/+/, "")}`;

function PreviewUToran({
  garland = "marigold",
  ornament = "bell",
}: {
  garland?: "marigold" | "floral" | "sangeet" | "jasmine" | "chapel";
  ornament?: "bell" | "latkan" | "lantern" | "disco" | "none";
}) {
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
  const ornSrc =
    ornament === "latkan"
      ? "indian/floral-latkan.png"
      : ornament === "lantern"
      ? "indian/hanging-lantern.png"
      : ornament === "disco"
      ? "indian/disco-ball.png"
      : "indian/brass-bell.png";

  return (
    <div className="absolute -top-0.5 inset-x-0 h-[22%] pointer-events-none z-20">
      {ornament !== "none" &&
        [0, 1, 2, 3, 4, 5, 6].map((i) => {
          const t = i / 6;
          const leftPct = 8 + t * 84;
          const d = Math.abs(t - 0.5) * 2;
          const topPct =
            garland === "sangeet" ? 16 + (1 - d * d) * 26 : 14 + (1 - d * d) * 40;
          const img =
            ornament === "bell" && i % 2 === 1 && garland === "marigold"
              ? "indian/floral-latkan.png"
              : ornSrc;
          return (
            <img
              key={i}
              src={mediaUrl(img)}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transformOrigin: "50% 0%",
                animation: `${i % 2 === 0 ? "bellSwingA" : "bellSwingB"} ${
                  2.2 + (i % 3) * 0.45
                }s ease-in-out infinite`,
              }}
              className="absolute -translate-x-1/2 w-7 h-9 object-contain object-top"
              alt=""
            />
          );
        })}
      <img
        src={mediaUrl(garlandSrc)}
        className="absolute top-0 inset-x-0 w-full h-[64%] object-fill origin-top animate-[gentleSway_4s_ease-in-out_infinite]"
        alt=""
      />
    </div>
  );
}

function PreviewPlaque({
  variant = "parchment",
  children,
}: {
  variant?: "parchment" | "royal" | "midnight" | "crimson" | "floral";
  children: React.ReactNode;
}) {
  const srcMap: Record<string, string> = {
    parchment: "indian/scroll-parchment-banner.png",
    royal: "indian/scroll-royal-plaque.png",
    midnight: "indian/scroll-midnight-crest.png",
    crimson: "indian/scroll-crimson-ribbon.png",
    floral: "indian/scroll-floral-card.png",
  };
  return (
    <div className="relative w-full px-8 py-4 flex flex-col items-center justify-center text-center">
      {(variant === "royal" || variant === "floral") && (
        <div
          className={`absolute inset-[13%] rounded-2xl ${
            variant === "floral" ? "bg-[#fffaf4]/95" : "bg-[#fdf6e8]/95"
          }`}
        />
      )}
      <img
        src={mediaUrl(srcMap[variant])}
        className="absolute inset-0 w-full h-full object-fill pointer-events-none"
        alt=""
      />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

function buildScenes(templateId: string, p: InvitationProps): SceneDef[] {
  if (templateId === "crimson-scroll") {
    return [
      { id: "c1", label: "Invocation", durationSec: 6.5, kind: "crimson-invocation" },
      { id: "c2", label: "Scroll", durationSec: 8, kind: "crimson-scroll" },
      { id: "c3", label: "Portraits", durationSec: 8.5, kind: "crimson-medallions" },
      { id: "c4", label: "Ceremony", durationSec: 7.5, kind: "crimson-ceremony" },
      { id: "c5", label: "RSVP", durationSec: 5.5, kind: "crimson-closing" },
    ];
  }
  if (templateId === "heritage-utsav") {
    const fns = (p.functions || []).slice(0, 6);
    const list: SceneDef[] = [
      { id: "h-open", label: "Blessing", durationSec: 5.5, kind: "heritage-opening" },
      { id: "h-fam", label: "Families", durationSec: 6.5, kind: "heritage-family" },
    ];
    fns.forEach((fn, idx) => {
      list.push({
        id: `h-fn-${fn.id || idx}`,
        label: fn.name.split(" ")[0] || `Event ${idx + 1}`,
        durationSec: 6.5,
        kind: "heritage-fn",
        fn,
      });
    });
    list.push({ id: "h-rsvp", label: "RSVP", durationSec: 6, kind: "heritage-rsvp" });
    return list;
  }
  if (templateId === "pastel-floral-garden") {
    return [
      { id: "p1", label: "Garden", durationSec: 12, kind: "pastel-welcome" },
      { id: "p2", label: "Portraits", durationSec: 12, kind: "pastel-portraits" },
      { id: "p3", label: "Timeline", durationSec: 12, kind: "pastel-itinerary" },
    ];
  }
  if (templateId === "emerald-sangeet-glam") {
    return [
      { id: "e1", label: "Emerald", durationSec: 12, kind: "emerald-curtain" },
      { id: "e2", label: "Lineup", durationSec: 12, kind: "emerald-disco" },
      { id: "e3", label: "Finale", durationSec: 12, kind: "emerald-finale" },
    ];
  }
  if (templateId === "nikah-royal-crescent") {
    return [
      { id: "n1", label: "Bismillah", durationSec: 12, kind: "nikah-bismillah" },
      { id: "n2", label: "Mihrab", durationSec: 12, kind: "nikah-mihrab" },
      { id: "n3", label: "Walima", durationSec: 12, kind: "nikah-walima" },
    ];
  }
  if (templateId === "christian-ivory-vows") {
    return [
      { id: "ch1", label: "Sanctuary", durationSec: 12, kind: "chapel-sanctuary" },
      { id: "ch2", label: "Arch Vows", durationSec: 12, kind: "chapel-arch" },
      { id: "ch3", label: "Schedule", durationSec: 12, kind: "chapel-itinerary" },
    ];
  }
  return [
    { id: "r1", label: "Courtyard", durationSec: 12, kind: "royal-courtyard" },
    { id: "r2", label: "Save Date", durationSec: 12, kind: "royal-starry" },
    { id: "r3", label: "Events", durationSec: 12, kind: "royal-sunset" },
  ];
}

export const LivePreview: React.FC<{
  templateId: string;
  props: InvitationProps;
}> = ({ templateId, props: p }) => {
  const scenes = useMemo(() => buildScenes(templateId, p), [templateId, p]);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const safeIdx = sceneIdx < scenes.length ? sceneIdx : 0;
  const active = scenes[safeIdx];

  useEffect(() => {
    setSceneIdx(0);
    setPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [templateId]);

  useEffect(() => {
    if (!playing) return;
    const ms = Math.max(3000, Math.round(active.durationSec * 1000));
    const timer = setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % scenes.length);
    }, ms);
    return () => clearTimeout(timer);
  }, [playing, safeIdx, active.durationSec, scenes.length]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.muted = muted;
    if (playing && p.musicTrack) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [playing, muted, p.musicTrack]);

  const mainFn = p.functions[p.functions.length - 1];
  const firstFn = p.functions[0];

  const renderItinerary = (dark: boolean) => (
    <div className="w-full flex flex-col gap-1.5 mt-1 relative">
      {p.functions.slice(0, 4).map((fn, idx) => (
        <div key={fn.id || idx} className="flex items-center gap-2 text-left">
          <div
            className={`w-7 h-7 rounded-full border shrink-0 flex items-center justify-center ${
              dark ? "bg-[#121b3d] border-[#f5cb6c]" : "bg-[#fff7e4] border-[#c49031]"
            }`}
          >
            <img
              src={mediaUrl(
                fn.theme === "haldi"
                  ? "indian/haldi-decor.png"
                  : fn.theme === "sangeet" || fn.theme === "starry"
                  ? "indian/hanging-lantern.png"
                  : fn.theme === "mandap" || fn.theme === "sunset"
                  ? "indian/floral-mandap.png"
                  : fn.theme === "vidaai"
                  ? "indian/palki-doli.png"
                  : "indian/kalash-crest.png"
              )}
              className="w-4 h-4 object-contain"
              alt=""
            />
          </div>
          <div
            className={`flex-1 rounded-lg px-2.5 py-1 border ${
              dark
                ? "bg-[#0f1634]/85 border-[#e8bd5c] text-[#ffe49e]"
                : "bg-[#fff9ec]/95 border-[#c59236] text-[#7a1421]"
            }`}
          >
            <div className="flex justify-between items-baseline gap-1">
              <span className="font-playfair text-[11px] font-bold truncate">
                {fn.name}
              </span>
              <span className="text-[8px] font-semibold opacity-90 shrink-0">
                {fn.time}
              </span>
            </div>
            <div className={`text-[8px] truncate ${dark ? "text-[#f2e6c9]" : "text-[#3f2917]"}`}>
              {fn.date} • {fn.venue}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col items-center">
      {p.musicTrack && (
        <audio ref={audioRef} src={mediaUrl(p.musicTrack)} loop preload="auto" />
      )}

      <div className="relative w-[312px] aspect-[9/16] rounded-[34px] border-[7px] border-[#2b1812] bg-[#1a0c0a] shadow-2xl overflow-hidden select-none">
        <div
          key={`${active.id}-${safeIdx}`}
          className="relative w-full h-full overflow-hidden animate-[fadeRiseIn_0.45s_ease-out]"
        >
          {active.kind === "royal-courtyard" && (
            <div className="relative w-full h-full bg-[#faf2e4]">
              <img src={mediaUrl("indian/bg-palace-courtyard.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="absolute inset-x-0 top-0 h-[62%]" style={{ background: "linear-gradient(180deg, rgba(255,250,240,0.92) 0%, rgba(255,250,240,0.82) 60%, rgba(255,250,240,0) 100%)" }} />
              <PreviewUToran garland="marigold" ornament="bell" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[16%]">
                <img src={mediaUrl(p.crestImage || "indian/ganesha-mandala.png")} className="w-11 h-11 object-contain" alt="" />
                <div className="font-devanagari text-sm font-bold text-[#7a1421] mt-0.5">{p.auspiciousHeader}</div>
                <div className="font-cinzel text-[8px] tracking-[0.18em] uppercase text-[#5d432c]">{p.openingSubtitle}</div>
                <div className="font-playfair text-[24px] font-bold text-[#5b0d15] leading-none mt-1.5">{p.groomName}</div>
                <div className="font-script text-lg text-[#b88228] leading-none">{p.joinWord}</div>
                <div className="font-playfair text-[24px] font-bold text-[#5b0d15] leading-none">{p.brideName}</div>
                <div className="w-24 h-[1px] bg-[#c38e2d] my-1.5" />
                {firstFn && (
                  <PreviewPlaque variant="parchment">
                    <div className="font-playfair text-[11px] font-bold text-[#7a1421]">{firstFn.name}</div>
                    <div className="text-[8.5px] font-bold text-[#3d2a1a]">{firstFn.date} • {firstFn.time}</div>
                    <div className="font-cormorant italic text-[9.5px] text-[#5e3d21]">{firstFn.venue}</div>
                  </PreviewPlaque>
                )}
              </div>
              <img src={mediaUrl("indian/peacock-pair.png")} className="absolute bottom-1 inset-x-0 w-full h-[25%] object-contain object-bottom pointer-events-none" alt="" />
              <img src={mediaUrl(p.couplePhoto || "samples/couple-sample.png")} className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[29%] max-w-[70%] object-contain object-bottom animate-[gentleFloat_4s_ease-in-out_infinite]" alt="" />
            </div>
          )}

          {active.kind === "royal-starry" && (
            <div className="relative w-full h-full bg-[#0d1430]">
              <img src={mediaUrl("indian/bg-starry-sangeet.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <PreviewUToran garland="sangeet" ornament="lantern" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[16%]">
                <img src={mediaUrl("indian/wedding-rings-crest.png")} className="w-12 h-12 object-contain" alt="" />
                <div className="font-cinzel text-[10px] tracking-[0.22em] text-[#f8d882] mt-1 font-bold">SAVE THE DATE</div>
                <div className="font-alex text-[27px] text-[#fff5d6] leading-tight mt-0.5">
                  {p.groomName} {p.joinWord} {p.brideName}
                </div>
                <div className="w-24 h-[1px] bg-[#f5cb6c]/70 my-1.5" />
                <PreviewPlaque variant="midnight">
                  <div className="font-cinzel text-xs font-bold text-[#ffe396]">{p.weddingDate}</div>
                  <div className="text-[8.5px] text-[#f6ecd2]">{p.weddingDay} • {p.weddingTime}</div>
                  <div className="font-playfair text-[11px] font-bold text-white mt-0.5">{p.primaryVenue}</div>
                  <div className="text-[8px] text-[#e5d3a7]">{p.primaryCity}</div>
                </PreviewPlaque>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/couple-sample.png")} className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[30%] max-w-[70%] object-contain object-bottom" alt="" />
            </div>
          )}

          {active.kind === "royal-sunset" && (
            <div className="relative w-full h-full bg-[#fff7ec]">
              <img src={mediaUrl("indian/bg-sunset-garden.png")} className="absolute inset-0 w-full h-full object-cover opacity-55" alt="" />
              <div className="absolute inset-0 bg-[#fff7ec]/72" />
              <PreviewUToran garland="floral" ornament="bell" />
              <div className="relative z-10 flex flex-col items-center text-center px-3.5 pt-[18%]">
                <div className="font-cinzel text-[8px] tracking-[0.18em] font-bold text-[#7a1421]">KINDLY JOIN US TO CELEBRATE</div>
                <div className="font-script text-[25px] text-[#5b0d15] leading-tight">
                  {p.groomName} {p.joinWord} {p.brideName}
                </div>
                {renderItinerary(false)}
                <div className="mt-2 w-full">
                  <PreviewPlaque variant="parchment">
                    <div className="font-devanagari text-[9.5px] font-bold text-[#7a1421]">{p.rsvpTitle}</div>
                    <div className="font-cormorant text-[9px] text-[#3d2817]">{p.rsvpNames.slice(0, 3).join(" • ")}</div>
                  </PreviewPlaque>
                </div>
              </div>
            </div>
          )}

          {active.kind === "crimson-invocation" && (
            <div className="relative w-full h-full bg-[#5b0d15]">
              <img src={mediaUrl("indian/bg-crimson-damask.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="relative z-10 flex flex-col items-center text-center px-4 pt-[14%]">
                <img src={mediaUrl("indian/royal-lotus-crest.png")} className="w-12 h-12 object-contain" alt="" />
                <img src={mediaUrl(p.crestImage || "indian/ganesha-mandala.png")} className="w-24 h-24 object-contain mt-3" alt="" />
                <div className="mt-3 w-full">
                  <PreviewPlaque variant="crimson">
                    <div className="font-devanagari text-[10px] text-[#fbe4a8] leading-relaxed whitespace-pre-line">{p.invocationShloka}</div>
                  </PreviewPlaque>
                </div>
              </div>
            </div>
          )}

          {active.kind === "crimson-scroll" && (
            <div className="relative w-full h-full bg-[#f8ecd4]">
              <img src={mediaUrl("indian/bg-ivory-parchment.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <PreviewUToran garland="marigold" ornament="bell" />
              <div className="relative z-10 mx-4 mt-[18%] h-[63%] rounded-lg bg-[#f8e8c6]/95 border-2 border-[#c29132] flex flex-col items-center text-center pt-4 px-3">
                <div className="font-yatra text-base text-[#7a121f]">{p.auspiciousHeader}</div>
                <div className="w-24 h-[1px] bg-[#b88428] my-1.5" />
                <div className="font-playfair text-2xl font-bold text-[#5b0d15] leading-none">{p.groomName}</div>
                <div className="font-script text-sm text-[#a8701d] my-0.5">{p.joinWord}</div>
                <div className="font-playfair text-2xl font-bold text-[#5b0d15] leading-none">{p.brideName}</div>
                <div className="font-cinzel text-[9.5px] font-bold text-[#7a121f] mt-2">{p.weddingDate} • {p.weddingDay}</div>
                <div className="font-cormorant italic text-[10px] text-[#5a3d24]">{p.primaryVenue}</div>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/couple-sample.png")} className="absolute bottom-6 left-1/2 -translate-x-1/2 h-[29%] max-w-[68%] object-contain object-bottom z-20" alt="" />
            </div>
          )}

          {active.kind === "crimson-medallions" && (
            <div className="relative w-full h-full bg-[#5b0d15]">
              <img src={mediaUrl("indian/bg-crimson-damask.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="relative z-10 flex flex-col justify-between h-full px-3 py-[16%]">
                <div className="flex items-center gap-1.5">
                  <div className="w-18 h-18 rounded-full p-1 bg-[#eab952] shrink-0">
                    <img src={mediaUrl(p.groomPhoto || "samples/groom-sample.png")} className="w-full h-full rounded-full object-cover object-top bg-[#fff6e5]" alt="" />
                  </div>
                  <div className="flex-1">
                    <PreviewPlaque variant="parchment">
                      <div className="font-playfair text-sm font-bold text-[#680e1a]">{p.groomName}</div>
                      <div className="font-cormorant text-[9px] text-[#432818]">{p.groomParents}</div>
                    </PreviewPlaque>
                  </div>
                </div>
                <div className="w-28 h-[1px] bg-[#f3ce7a]/70 mx-auto" />
                <div className="flex items-center gap-1.5">
                  <div className="flex-1">
                    <PreviewPlaque variant="parchment">
                      <div className="font-playfair text-sm font-bold text-[#680e1a]">{p.brideName}</div>
                      <div className="font-cormorant text-[9px] text-[#432818]">{p.brideParents}</div>
                    </PreviewPlaque>
                  </div>
                  <div className="w-18 h-18 rounded-full p-1 bg-[#eab952] shrink-0">
                    <img src={mediaUrl(p.bridePhoto || "samples/bride-sample.png")} className="w-full h-full rounded-full object-cover object-top bg-[#fff6e5]" alt="" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {active.kind === "crimson-ceremony" && (
            <div className="relative w-full h-full bg-[#f8ecd4]">
              <img src={mediaUrl("indian/bg-ivory-parchment.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <PreviewUToran garland="marigold" ornament="latkan" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[24%]">
                <PreviewPlaque variant="royal">
                  <div className="font-alex text-xl text-[#7a1421]">{mainFn?.name || "Wedding & Reception"}</div>
                  <div className="mt-1 inline-block rounded-full bg-[#7a1421] px-2.5 py-0.5 text-[8.5px] font-bold text-[#ffe6a7]">
                    {mainFn?.date || p.weddingDate} • {mainFn?.time || p.weddingTime}
                  </div>
                  <div className="font-playfair text-xs font-bold text-[#432818] mt-1.5">{mainFn?.venue || p.primaryVenue}</div>
                  <div className="font-cormorant text-[9.5px] text-[#6e4e34]">{mainFn?.city || p.primaryCity}</div>
                </PreviewPlaque>
                <img src={mediaUrl("indian/diya-lamp.png")} className="w-16 h-16 object-contain mt-4" alt="" />
              </div>
            </div>
          )}

          {(active.kind === "crimson-closing" || active.kind === "heritage-rsvp") && (
            <div className={`relative w-full h-full ${active.kind === "crimson-closing" ? "bg-[#5b0d15]" : "bg-[#f8ecd4]"}`}>
              <img src={mediaUrl(active.kind === "crimson-closing" ? "indian/bg-crimson-damask.png" : "indian/bg-ivory-parchment.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              {active.kind === "heritage-rsvp" && <PreviewUToran garland="marigold" ornament="bell" />}
              <div className="relative z-10 flex flex-col items-center text-center px-3.5 pt-[20%]">
                <img src={mediaUrl("indian/royal-lotus-crest.png")} className="w-11 h-11 object-contain" alt="" />
                <div className="w-full mt-2">
                  <PreviewPlaque variant="parchment">
                    <div className="font-devanagari text-xs font-bold text-[#7a1421]">{p.rsvpTitle}</div>
                    <div className="font-cormorant text-[10px] leading-snug mt-1 whitespace-pre-line text-[#3d2817]">{p.rsvpNames.join("\n")}</div>
                  </PreviewPlaque>
                </div>
                <img src={mediaUrl("indian/namaste-hands.png")} className="w-14 h-14 object-contain mt-2.5" alt="" />
                <div className={`font-cormorant italic text-[11px] leading-snug mt-1.5 ${active.kind === "crimson-closing" ? "text-[#fff1d0]" : "text-[#5b0d15]"}`}>{p.closingQuote}</div>
              </div>
            </div>
          )}

          {active.kind === "heritage-opening" && (
            <div className="relative w-full h-full bg-[#5b0d15]">
              <img src={mediaUrl("indian/bg-crimson-damask.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="relative z-10 flex flex-col items-center text-center px-4 pt-[18%]">
                <img src={mediaUrl(p.crestImage || "indian/ganesha-mandala.png")} className="w-24 h-24 object-contain" alt="" />
                <div className="font-yatra text-lg text-[#f7d47c] mt-3">{p.auspiciousHeader}</div>
                <div className="w-full mt-3">
                  <PreviewPlaque variant="crimson">
                    <div className="font-devanagari text-[10px] text-[#ffefc7] leading-relaxed whitespace-pre-line">{p.invocationShloka}</div>
                  </PreviewPlaque>
                </div>
              </div>
            </div>
          )}

          {active.kind === "heritage-family" && (
            <div className="relative w-full h-full bg-[#faf2e4]">
              <img src={mediaUrl("indian/bg-palace-courtyard.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-[#fffaf0]/82" />
              <PreviewUToran garland="marigold" ornament="bell" />
              <div className="relative z-10 flex flex-col items-center text-center px-4 pt-[19%]">
                <div className="font-cormorant italic text-[10.5px] leading-snug text-[#5b0d15]">{p.hostLine}</div>
                <div className="w-24 h-[1px] bg-[#b88428] my-1.5" />
                <div className="font-playfair text-lg font-bold text-[#6b111d] leading-tight">{p.groomTitle ? `${p.groomTitle} ` : ""}{p.groomName}</div>
                <div className="font-cormorant text-[9px] text-[#4a331d]">{p.groomParents}</div>
                <div className="font-script text-base text-[#b88228] my-0.5">{p.joinWord}</div>
                <div className="font-playfair text-lg font-bold text-[#6b111d] leading-tight">{p.brideTitle ? `${p.brideTitle} ` : ""}{p.brideName}</div>
                <div className="font-cormorant text-[9px] text-[#4a331d]">{p.brideParents}</div>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/couple-sample.png")} className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[29%] max-w-[70%] object-contain object-bottom" alt="" />
            </div>
          )}

          {active.kind === "heritage-fn" && active.fn && (
            <div className="relative w-full h-full">
              {active.fn.theme === "sangeet" || active.fn.theme === "starry" ? (
                <div className="relative w-full h-full bg-[#0d1430]">
                  <img src={mediaUrl("indian/bg-starry-sangeet.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
                  <PreviewUToran garland="sangeet" ornament="disco" />
                  <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[20%]">
                    <div className="font-cinzel text-[9.5px] tracking-widest text-[#f6d78b]">{active.fn.date}</div>
                    <div className="font-alex text-[27px] text-[#fff3cc] leading-tight">{active.fn.name}</div>
                    <PreviewPlaque variant="midnight">
                      <div className="text-[9.5px] font-bold text-[#ffe396]">{active.fn.time}</div>
                      <div className="font-playfair text-xs font-bold text-white mt-0.5">{active.fn.venue}</div>
                    </PreviewPlaque>
                  </div>
                  <img src={mediaUrl(p.couplePhoto || "samples/couple-sample.png")} className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[29%] max-w-[70%] object-contain object-bottom" alt="" />
                </div>
              ) : active.fn.theme === "mandap" || active.fn.theme === "sunset" ? (
                <div className="relative w-full h-full bg-[#fff8ec]">
                  <img src={mediaUrl("indian/bg-sunset-garden.png")} className="absolute inset-0 w-full h-full object-cover opacity-45" alt="" />
                  <div className="relative z-10 flex flex-col items-center text-center px-5 pt-[12%]">
                    <div className="font-cinzel text-[10px] font-bold text-[#7a1421]">{active.fn.date}</div>
                    <div className="font-playfair text-lg font-bold text-[#5b0d15] leading-tight">{active.fn.name}</div>
                    <div className="text-[9.5px] font-semibold text-[#432818] mt-0.5">{active.fn.time} • {active.fn.venue}</div>
                  </div>
                  <img src={mediaUrl("indian/gold-jharokha-frame.png")} className="absolute bottom-2 inset-x-3 h-[58%] w-[calc(100%-24px)] object-contain pointer-events-none" alt="" />
                  <img src={mediaUrl(p.couplePhoto || "samples/couple-sample.png")} className="absolute bottom-[10%] left-1/2 -translate-x-1/2 h-[32%] max-w-[55%] object-contain object-bottom" alt="" />
                </div>
              ) : (
                <div className="relative w-full h-full bg-[#fdf6e2]">
                  <img src={mediaUrl(active.fn.theme === "haldi" || active.fn.theme === "vidaai" ? "indian/bg-ivory-parchment.png" : "indian/bg-palace-courtyard.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
                  <PreviewUToran garland="marigold" ornament={active.fn.theme === "haldi" ? "latkan" : "bell"} />
                  <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[20%]">
                    <div className="font-script text-[26px] text-[#9a440c] leading-tight">{active.fn.name}</div>
                    <PreviewPlaque variant="parchment">
                      <div className="font-playfair text-xs font-bold text-[#78350f]">{active.fn.date}</div>
                      <div className="text-[9.5px] font-bold text-[#451a03]">{active.fn.time}</div>
                      <div className="font-cormorant text-[11px] font-bold text-[#78350f]">{active.fn.venue}</div>
                    </PreviewPlaque>
                  </div>
                  <img src={mediaUrl(active.fn.theme === "haldi" ? "indian/haldi-decor.png" : active.fn.theme === "vidaai" ? "indian/palki-doli.png" : "indian/kalash-crest.png")} className="absolute bottom-4 left-1/2 -translate-x-1/2 h-[25%] max-w-[75%] object-contain" alt="" />
                </div>
              )}
            </div>
          )}

          {/* PASTEL FLORAL GARDEN SCENES */}
          {active.kind === "pastel-welcome" && (
            <div className="relative w-full h-full bg-[#fdf5f2]">
              <img src={mediaUrl("indian/bg-pastel-rose-garden.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="absolute inset-x-0 top-0 h-[62%]" style={{ background: "linear-gradient(180deg, rgba(255,249,246,0.92) 0%, rgba(255,249,246,0.72) 60%, rgba(255,249,246,0) 100%)" }} />
              <PreviewUToran garland="floral" ornament="latkan" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[18%]">
                <img src={mediaUrl("indian/wedding-rings-crest.png")} className="w-11 h-11 object-contain" alt="" />
                <div className="font-cinzel text-[8px] tracking-[0.18em] uppercase text-[#8e2943] mt-1">{p.openingSubtitle}</div>
                <div className="font-alex text-[28px] text-[#721d34] leading-none mt-1">{p.groomName}</div>
                <div className="font-cormorant italic text-sm text-[#b07d2b]">{p.joinWord}</div>
                <div className="font-alex text-[28px] text-[#721d34] leading-none">{p.brideName}</div>
                <div className="mt-2 w-full">
                  <PreviewPlaque variant="floral">
                    <div className="font-cinzel text-[10px] font-bold text-[#721d34]">{p.weddingDate} • {p.weddingDay}</div>
                    <div className="font-cormorant text-[10px] text-[#4d2f36]">{p.primaryVenue}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/couple-sample.png")} className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[29%] max-w-[70%] object-contain object-bottom" alt="" />
            </div>
          )}

          {active.kind === "pastel-portraits" && (
            <div className="relative w-full h-full bg-[#fdf5f2]">
              <img src={mediaUrl("indian/bg-sunset-garden.png")} className="absolute inset-0 w-full h-full object-cover opacity-60" alt="" />
              <PreviewUToran garland="floral" ornament="bell" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[18%]">
                <div className="font-cormorant italic text-[9.5px] text-[#6b1f33] leading-snug">{p.hostLine}</div>
                <div className="grid grid-cols-2 gap-3 w-full mt-3">
                  <div className="flex flex-col items-center">
                    <div className="w-22 h-28 rounded-t-full rounded-b-lg p-1 bg-[#d4a843] overflow-hidden">
                      <img src={mediaUrl(p.groomPhoto || "samples/groom-sample.png")} className="w-full h-full rounded-t-full rounded-b-md object-cover object-top bg-[#fff6e5]" alt="" />
                    </div>
                    <div className="font-playfair text-xs font-bold text-[#721d34] mt-1">{p.groomName}</div>
                    <div className="font-cormorant text-[8px] text-[#4d2f36]">{p.groomParents}</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-22 h-28 rounded-t-full rounded-b-lg p-1 bg-[#d4a843] overflow-hidden">
                      <img src={mediaUrl(p.bridePhoto || "samples/bride-sample.png")} className="w-full h-full rounded-t-full rounded-b-md object-cover object-top bg-[#fff6e5]" alt="" />
                    </div>
                    <div className="font-playfair text-xs font-bold text-[#721d34] mt-1">{p.brideName}</div>
                    <div className="font-cormorant text-[8px] text-[#4d2f36]">{p.brideParents}</div>
                  </div>
                </div>
                <div className="mt-3 w-full">
                  <PreviewPlaque variant="parchment">
                    <div className="font-devanagari text-xs font-bold text-[#721d34]">{p.auspiciousHeader}</div>
                    <div className="font-cormorant italic text-[9px] text-[#523239]">{p.closingQuote}</div>
                  </PreviewPlaque>
                </div>
              </div>
            </div>
          )}

          {active.kind === "pastel-itinerary" && (
            <div className="relative w-full h-full bg-[#fdf5f2]">
              <img src={mediaUrl("indian/bg-pastel-rose-garden.png")} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="" />
              <PreviewUToran garland="floral" ornament="latkan" />
              <div className="relative z-10 flex flex-col items-center text-center px-3.5 pt-[18%]">
                <div className="font-cinzel text-[8px] tracking-[0.2em] font-bold text-[#8e2943]">WEDDING CELEBRATIONS</div>
                <div className="font-script text-[25px] text-[#721d34] leading-tight">
                  {p.groomName} {p.joinWord} {p.brideName}
                </div>
                {renderItinerary(false)}
                <div className="mt-2 w-full">
                  <PreviewPlaque variant="floral">
                    <div className="font-devanagari text-[9.5px] font-bold text-[#721d34]">{p.rsvpTitle}</div>
                    <div className="font-cormorant text-[9px] text-[#4d2f36]">{p.rsvpNames.slice(0, 3).join(" • ")}</div>
                  </PreviewPlaque>
                </div>
              </div>
            </div>
          )}

          {/* EMERALD SANGEET GLAM SCENES */}
          {active.kind === "emerald-curtain" && (
            <div className="relative w-full h-full bg-[#0b3027]">
              <img src={mediaUrl("indian/bg-emerald-sangeet.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <PreviewUToran garland="sangeet" ornament="lantern" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[17%]">
                <img src={mediaUrl("indian/royal-lotus-crest.png")} className="w-11 h-11 object-contain" alt="" />
                <div className="font-devanagari text-xs font-bold text-[#f8d882] mt-1">{p.auspiciousHeader}</div>
                <div className="font-alex text-[27px] text-[#fff4d2] leading-tight mt-0.5">
                  {p.groomName} {p.joinWord} {p.brideName}
                </div>
                <div className="mt-1.5 w-full">
                  <PreviewPlaque variant="midnight">
                    <div className="font-cinzel text-[10.5px] font-bold text-[#ffe396]">{p.weddingDate} • {p.weddingDay}</div>
                    <div className="font-playfair text-xs font-bold text-white mt-0.5">{p.primaryVenue}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/couple-sample.png")} className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[29%] max-w-[70%] object-contain object-bottom" alt="" />
            </div>
          )}

          {active.kind === "emerald-disco" && (
            <div className="relative w-full h-full bg-[#0d1430]">
              <img src={mediaUrl("indian/bg-starry-sangeet.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <PreviewUToran garland="sangeet" ornament="disco" />
              <div className="relative z-10 flex flex-col items-center text-center px-3.5 pt-[19%]">
                <div className="font-cinzel text-[8.5px] tracking-[0.2em] font-bold text-[#f8d882]">THE CELEBRATION LINEUP</div>
                <div className="font-script text-[24px] text-[#fff4d4] leading-tight">Music, Dance & Vows</div>
                {renderItinerary(true)}
              </div>
            </div>
          )}

          {active.kind === "emerald-finale" && (
            <div className="relative w-full h-full bg-[#0b3027]">
              <img src={mediaUrl("indian/bg-emerald-sangeet.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <PreviewUToran garland="sangeet" ornament="lantern" />
              <div className="relative z-10 flex flex-col items-center text-center px-3.5 pt-[20%]">
                <img src={mediaUrl("indian/wedding-rings-crest.png")} className="w-12 h-12 object-contain" alt="" />
                <div className="font-cormorant italic text-xs text-[#fff3d0] mt-2 leading-snug">{p.closingQuote}</div>
                <div className="mt-3 w-full">
                  <PreviewPlaque variant="midnight">
                    <div className="font-devanagari text-xs font-bold text-[#fde39c]">{p.rsvpTitle}</div>
                    <div className="font-cormorant text-[10px] text-[#fff8ea] whitespace-pre-line mt-1">{p.rsvpNames.join("\n")}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl("indian/floral-urli-bowl.png")} className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[56%] h-[16%] object-contain object-bottom" alt="" />
            </div>
          )}

          {/* NIKAH ROYAL CRESCENT (MUSLIM) */}
          {active.kind === "nikah-bismillah" && (
            <div className="relative w-full h-full bg-[#0c3b2e]">
              <img src={mediaUrl("indian/bg-nikah-emerald.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <PreviewUToran garland="jasmine" ornament="lantern" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[18%]">
                <img src={mediaUrl(p.crestImage || "indian/nikah-crescent-crest.png")} className="w-11 h-11 object-contain" alt="" />
                <div className="font-cormorant text-sm font-bold text-[#ffe396] mt-0.5">{p.auspiciousHeader}</div>
                <div className="font-cinzel text-[7.5px] tracking-[0.18em] text-[#e6dbc0] uppercase">{p.openingSubtitle}</div>
                <div className="font-alex text-[27px] text-[#fff7e2] leading-tight mt-0.5">{p.groomName} {p.joinWord} {p.brideName}</div>
                <div className="mt-1.5 w-full">
                  <PreviewPlaque variant="midnight">
                    <div className="font-cormorant italic text-[9px] text-[#fff3d0] whitespace-pre-line">{p.invocationShloka}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/nikah-couple-sample.png")} className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[33%] max-w-[75%] object-contain object-bottom" alt="" />
            </div>
          )}

          {active.kind === "nikah-mihrab" && (
            <div className="relative w-full h-full bg-[#fdf8ec]">
              <img src={mediaUrl("indian/bg-nikah-ivory.png")} className="absolute inset-0 w-full h-full object-cover opacity-80" alt="" />
              <PreviewUToran garland="jasmine" ornament="latkan" />
              <img src={mediaUrl("indian/nikah-mihrab-arch.png")} className="absolute bottom-1 inset-x-4 h-[44%] w-[calc(100%-32px)] object-contain object-bottom pointer-events-none" alt="" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[17%]">
                <div className="font-cormorant italic text-[9px] text-[#0c3b2e]">{p.hostLine}</div>
                <div className="font-playfair text-base font-bold text-[#0b3b2e] mt-0.5">{p.groomName} & {p.brideName}</div>
                <div className="mt-1 w-full">
                  <PreviewPlaque variant="parchment">
                    <div className="font-cinzel text-[9.5px] font-bold text-[#0b3b2e]">{p.weddingDate} • {p.weddingDay}</div>
                    <div className="text-[8px] font-semibold text-[#5e4323]">{p.weddingTime} • {p.primaryVenue}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/nikah-couple-sample.png")} className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[29%] max-w-[65%] object-contain object-bottom" alt="" />
            </div>
          )}

          {active.kind === "nikah-walima" && (
            <div className="relative w-full h-full bg-[#0c3b2e]">
              <img src={mediaUrl("indian/bg-nikah-emerald.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <PreviewUToran garland="jasmine" ornament="lantern" />
              <div className="relative z-10 flex flex-col items-center text-center px-3.5 pt-[18%]">
                <div className="font-cinzel text-[8px] tracking-[0.2em] font-bold text-[#ffe396]">NIKAH & WALIMA SCHEDULE</div>
                <div className="font-alex text-[25px] text-[#fff7e2] leading-tight">{p.groomName} {p.joinWord} {p.brideName}</div>
                {renderItinerary(true)}
                <div className="mt-1.5 w-full">
                  <PreviewPlaque variant="midnight">
                    <div className="font-cinzel text-[9.5px] font-bold text-[#ffe396]">{p.rsvpTitle}</div>
                    <div className="font-cormorant text-[8.5px] text-[#f6ecd2]">{p.rsvpNames.slice(0, 3).join(" • ")}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl("indian/floral-urli-bowl.png")} className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-[50%] h-[14%] object-contain object-bottom" alt="" />
            </div>
          )}

          {/* CHRISTIAN IVORY VOWS */}
          {active.kind === "chapel-sanctuary" && (
            <div className="relative w-full h-full bg-[#f9f5ee]">
              <img src={mediaUrl("indian/bg-chapel-stained-glass.png")} className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(252,249,243,0.92) 0%, rgba(252,249,243,0.72) 55%, rgba(252,249,243,0.95) 88%)" }} />
              <PreviewUToran garland="chapel" ornament="none" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[17%]">
                <img src={mediaUrl(p.crestImage || "indian/chapel-cross-crest.png")} className="w-11 h-11 object-contain" alt="" />
                <div className="font-cinzel text-[8.5px] font-bold tracking-widest text-[#3f5241] mt-0.5">{p.auspiciousHeader}</div>
                <div className="font-alex text-[27px] text-[#2b3a2e] leading-tight mt-0.5">{p.groomName} {p.joinWord} {p.brideName}</div>
                <div className="mt-1.5 w-full">
                  <PreviewPlaque variant="floral">
                    <div className="font-cormorant italic text-[9px] text-[#3d493c] whitespace-pre-line">{p.invocationShloka}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/chapel-couple-sample.png")} className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[33%] max-w-[75%] object-contain object-bottom" alt="" />
            </div>
          )}

          {active.kind === "chapel-arch" && (
            <div className="relative w-full h-full bg-[#f9f5ee]">
              <img src={mediaUrl("indian/bg-pastel-rose-garden.png")} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="" />
              <PreviewUToran garland="chapel" ornament="none" />
              <img src={mediaUrl("indian/chapel-arch-frame.png")} className="absolute bottom-2 inset-x-4 h-[44%] w-[calc(100%-32px)] object-contain object-bottom pointer-events-none" alt="" />
              <div className="relative z-10 flex flex-col items-center text-center px-3 pt-[17%]">
                <div className="font-cormorant italic text-[9px] text-[#344437]">{p.hostLine}</div>
                <div className="font-playfair text-base font-bold text-[#2b3a2e] mt-0.5">{p.groomName} & {p.brideName}</div>
                <div className="mt-1 w-full">
                  <PreviewPlaque variant="parchment">
                    <div className="font-cinzel text-[9.5px] font-bold text-[#2b3a2e]">{p.weddingDate} • {p.weddingDay}</div>
                    <div className="text-[8px] font-semibold text-[#5e4b2b]">{p.weddingTime} • {p.primaryVenue}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl(p.couplePhoto || "samples/chapel-couple-sample.png")} className="absolute bottom-6 left-1/2 -translate-x-1/2 h-[24%] max-w-[60%] object-contain object-bottom" alt="" />
              <img src={mediaUrl("indian/chapel-aisle-flowers.png")} className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[78%] h-[13%] object-contain object-bottom" alt="" />
            </div>
          )}

          {active.kind === "chapel-itinerary" && (
            <div className="relative w-full h-full bg-[#f9f5ee]">
              <img src={mediaUrl("indian/bg-chapel-stained-glass.png")} className="absolute inset-0 w-full h-full object-cover opacity-35" alt="" />
              <PreviewUToran garland="chapel" ornament="none" />
              <div className="relative z-10 flex flex-col items-center text-center px-3.5 pt-[18%]">
                <div className="font-cinzel text-[8px] tracking-[0.2em] font-bold text-[#3f5241]">CELEBRATIONS & RECEPTION</div>
                <div className="font-alex text-[25px] text-[#2b3a2e] leading-tight">{p.groomName} {p.joinWord} {p.brideName}</div>
                {renderItinerary(false)}
                <div className="mt-1.5 w-full">
                  <PreviewPlaque variant="floral">
                    <div className="font-cinzel text-[9.5px] font-bold text-[#2b3a2e]">{p.rsvpTitle}</div>
                    <div className="font-cormorant text-[8.5px] text-[#3d493c]">{p.rsvpNames.slice(0, 3).join(" • ")}</div>
                  </PreviewPlaque>
                </div>
              </div>
              <img src={mediaUrl("indian/chapel-aisle-flowers.png")} className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[78%] h-[15%] object-contain object-bottom" alt="" />
            </div>
          )}
        </div>
      </div>

      {/* Interactive Player Controls */}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#7a1421] hover:bg-[#5b0d15] text-[#fde8b2] px-4 py-1.5 text-xs font-semibold shadow-sm cursor-pointer transition"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? "Pause Preview" : "Play Preview"}
        </button>
        <button
          type="button"
          onClick={() => {
            setSceneIdx(0);
            if (audioRef.current) audioRef.current.currentTime = 0;
            setPlaying(true);
          }}
          title="Restart Preview"
          className="p-1.5 rounded-full border border-[#d6be96] bg-white hover:bg-[#faf2e4] text-[#5b0d15] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          title={muted ? "Unmute Music" : "Mute Music"}
          className="p-1.5 rounded-full border border-[#d6be96] bg-white hover:bg-[#faf2e4] text-[#5b0d15] cursor-pointer"
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Scene Jumper Pills */}
      <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 max-w-[330px]">
        {scenes.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setSceneIdx(i)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer transition ${
              i === safeIdx
                ? "bg-[#d4a843] text-[#2a1510] font-semibold shadow-xs"
                : "bg-[#f3e7d3] text-[#6d4c2f] hover:bg-[#ead8ba]"
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>
    </div>
  );
};

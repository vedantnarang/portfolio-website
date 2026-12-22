import Image from "next/image";
import { useState } from "react";
import { SAVED_VIDEOS } from "@/data/videos";

function Preview({ id }: { id: string }) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const hasLocalThumbnail = SAVED_VIDEOS.some(([videoId]) => videoId === id);
  const src = hasLocalThumbnail
    ? `/youtube/${id}.webp`
    : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  return (
    <>
      {status === "loading" && "Loading preview…"}
      {status === "error" ? (
        "Preview unavailable"
      ) : (
        <Image
          src={src}
          // Preserve the measured quality of the precompressed WebPs.
          unoptimized={hasLocalThumbnail}
          alt=""
          fill
          sizes="(max-width: 760px) min(56vw, 352px), min(29vw, 352px)"
          className="object-cover"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />
      )}
    </>
  );
}

export function CameraDisplay({
  id,
  position,
  count,
}: {
  id: string | undefined;
  position: number;
  count: number;
}): React.JSX.Element {
  return (
    <div aria-hidden="true" className="absolute inset-0 font-mono font-bold text-camera-paper">
      <div className="absolute left-[9.375%] top-[31.944%] grid h-[53.472%] w-[60.714%] place-items-center bg-camera-black text-[3.125cqw]">
        {id ? <Preview key={id} id={id} /> : "Videos unavailable"}
      </div>
      <svg viewBox="0 0 224 144" className="absolute inset-0 w-full text-[7px]" fill="currentColor">
        <path
          d="M24 55v-6h6 M148 49h6v6 M24 114v6h6 M148 120h6v-6"
          fill="none"
          stroke="currentColor"
        />
        <path d="M29 51h22v9H29z M127 110h26v9h-26z" className="fill-camera-ink" />
        <circle cx="33" cy="55.5" r="2.5" className="fill-camera-record" />
        <text x="36" y="58">
          REC
        </text>
        <text x="140" y="117" textAnchor="middle">
          {position}/{count}
        </text>
      </svg>
    </div>
  );
}

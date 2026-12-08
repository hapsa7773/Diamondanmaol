
"use client";

import { useEffect, useRef, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.source === frameRef.current?.contentWindow &&
        event.data?.type === "DA_PRELOADER_DONE"
      ) {
        setVisible(false);
      }
    };

    window.addEventListener("message", handleMessage);

    const fallback = window.setTimeout(() => {
      setVisible(false);
    }, 16000);

    return () => {
      window.removeEventListener("message", handleMessage);
      window.clearTimeout(fallback);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-[#FBF3E4]">
      <iframe
        ref={frameRef}
        src="/diamond-anmol-preloader.html"
        title="Diamond Anmol Preloader"
        className="h-screen w-full border-0"
      />
    </div>
  );
}

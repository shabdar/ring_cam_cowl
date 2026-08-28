import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadBlob } from "@/lib/utils";
import { useCowlStore } from "@/store/useCowlStore";

export function DownloadBar() {
  const spec = useCowlStore((s) => s.spec);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onDownload() {
    setBusy(true);
    setError(null);
    try {
      const [{ buildCanopyGeometry, buildFrameGeometry, buildSingleGeometry }, { slugFor, stlBlob }] =
        await Promise.all([
          import("@/lib/cowl/geometry"),
          import("@/lib/cowl/stl"),
        ]);
      const slug = slugFor(spec);
      if (spec.build === "single") {
        const geo = buildSingleGeometry(spec);
        downloadBlob(stlBlob(geo), `${slug}-single.stl`);
        geo.dispose();
        return;
      }
      const frame = buildFrameGeometry(spec);
      downloadBlob(stlBlob(frame), `${slug}-frame.stl`);
      frame.dispose();
      await new Promise((r) => window.setTimeout(r, 400));
      const canopy = buildCanopyGeometry(spec);
      downloadBlob(stlBlob(canopy), `${slug}-canopy.stl`);
      canopy.dispose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not write STL");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="border-t border-border bg-elevated/95 px-4 py-3 backdrop-blur-sm">
      <Button
        className="w-full"
        size="lg"
        onClick={() => void onDownload()}
        disabled={busy}
      >
        <Download />
        {busy
          ? "Writing STL…"
          : spec.build === "single"
            ? "Download STL"
            : "Download frame + canopy"}
      </Button>
      <p className="mt-2 text-center text-[11px] leading-relaxed text-subtle">
        {error ?? "Binary STL, millimetres. Drop into Bambu Studio."}
      </p>
    </div>
  );
}

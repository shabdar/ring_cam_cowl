import { useEffect, useState, type ComponentType } from "react";

export function Stage() {
  const [Canvas, setCanvas] = useState<ComponentType | null>(null);

  useEffect(() => {
    let alive = true;
    void import("./stage-canvas").then((m) => {
      if (alive) setCanvas(() => m.StageCanvas);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!Canvas) {
    return (
      <div className="flex h-full min-h-[280px] items-center justify-center bg-stage">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          Loading stage
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[280px] bg-stage">
      <Canvas />
      <div className="pointer-events-none absolute bottom-3 left-3 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted/80 sm:block">
        Drag to orbit
      </div>
    </div>
  );
}

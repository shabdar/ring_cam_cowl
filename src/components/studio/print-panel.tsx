import { useMemo } from "react";
import { analyzePrint, BAMBU_RECIPE } from "@/lib/cowl/print";
import { A1, FINISH } from "@/lib/cowl/presets";
import { useCowlStore } from "@/store/useCowlStore";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { mm } from "@/lib/utils";

export function PrintPanel() {
  const spec = useCowlStore((s) => s.spec);
  const report = useMemo(() => analyzePrint(spec), [spec]);

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h3 className="font-display text-xl tracking-tight">Bambu A1 recipe</h3>
        <p className="mt-1 text-pretty text-sm leading-relaxed text-muted">
          Two parts. The frame prints flat with no supports. The canopy wants
          tree supports on the build plate only — one toggle in Bambu Studio.
        </p>
      </section>

      <div className="grid grid-cols-2 gap-2">
        <Stat
          k="Filament"
          v={`${report.grams.toFixed(0)} g`}
          sub="PETG, modeled volume"
        />
        <Stat
          k="Time"
          v={`~${Math.round(report.minutes / 60)} h ${report.minutes % 60} m`}
          sub="0.20 mm, 3 walls"
        />
        <Stat
          k="A1 bed"
          v={report.fitsA1 ? "Fits" : "Too big"}
          sub={`${A1.bed} × ${A1.bed} × ${A1.maxZ} mm`}
        />
        <Stat
          k="Finish"
          v={FINISH[spec.finish].name}
          sub="Night vision prefers dark"
        />
      </div>

      <Badge variant={report.fitsA1 ? "clear" : "blocked"}>
        {report.fitsA1
          ? "Both parts fit the A1 in one orientation"
          : "A dimension exceeds 256 mm — shrink flange or visor"}
      </Badge>

      <section className="flex flex-col gap-3">
        <PartCard
          title="Frame"
          line={report.frame.orientation}
          w={report.frame.w}
          d={report.frame.d}
          h={report.frame.h}
          g={report.frame.grams}
        />
        <PartCard
          title="Canopy"
          line={report.canopy.orientation}
          w={report.canopy.w}
          d={report.canopy.d}
          h={report.canopy.h}
          g={report.canopy.grams}
        />
      </section>

      <Separator />

      <section>
        <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
          Bambu Studio
        </h4>
        <dl className="mt-3 space-y-2 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
          Why PETG
        </h4>
        <ul className="mt-3 space-y-2 text-pretty text-sm leading-relaxed text-muted">
          {BAMBU_RECIPE.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const rows: [string, string][] = [
  ["Printer", BAMBU_RECIPE.printer],
  ["Nozzle", BAMBU_RECIPE.nozzle],
  ["Layer", BAMBU_RECIPE.layer],
  ["Filament", BAMBU_RECIPE.filament],
  ["Nozzle / bed", `${BAMBU_RECIPE.nozzleTemp} / ${BAMBU_RECIPE.bedTemp}`],
  ["Walls", String(BAMBU_RECIPE.walls)],
  ["Infill", BAMBU_RECIPE.infill],
  ["Supports", BAMBU_RECIPE.supports],
  ["Cooling", BAMBU_RECIPE.cooling],
];

function Stat({ k, v, sub }: { k: string; v: string; sub: string }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-border bg-surface px-3 py-3">
      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
        {k}
      </div>
      <div className="mt-1 font-display text-lg tracking-tight">{v}</div>
      <div className="text-[11px] text-muted">{sub}</div>
    </div>
  );
}

function PartCard({
  title,
  line,
  w,
  d,
  h,
  g,
}: {
  title: string;
  line: string;
  w: number;
  d: number;
  h: number;
  g: number;
}) {
  return (
    <div className="rounded-[var(--radius-md)] border border-border px-3 py-3">
      <div className="flex items-baseline justify-between">
        <h5 className="text-sm font-medium">{title}</h5>
        <span className="font-mono text-xs tabular-nums text-muted">
          {g.toFixed(0)} g
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-muted">{line}</p>
      <p className="mt-2 font-mono text-[11px] text-subtle">
        {mm(w, 0)} × {mm(h, 0)} × {mm(d, 0)}
      </p>
    </div>
  );
}

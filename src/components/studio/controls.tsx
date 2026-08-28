import type { ReactNode } from "react";
import { CAM_PRESETS, FINISH, STYLE_COPY } from "@/lib/cowl/presets";
import { analyzeFov } from "@/lib/cowl/fov";
import { layout } from "@/lib/cowl/layout";
import type { CowlSpec, CowlStyle } from "@/lib/cowl/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useCowlStore } from "@/store/useCowlStore";
import { mm } from "@/lib/utils";

export function Controls() {
  const spec = useCowlStore((s) => s.spec);
  const setPreset = useCowlStore((s) => s.setPreset);
  const setStyle = useCowlStore((s) => s.setStyle);
  const setBuild = useCowlStore((s) => s.setBuild);
  const setFinish = useCowlStore((s) => s.setFinish);
  const setSpec = useCowlStore((s) => s.setSpec);
  const reset = useCowlStore((s) => s.reset);
  const fov = analyzeFov(spec);
  const L = layout(spec);

  return (
    <div className="flex flex-col gap-6">
      <section>
        <SectionLabel>Camera</SectionLabel>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {CAM_PRESETS.map((p) => {
            const on = spec.preset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPreset(p.id)}
                className={`rounded-[var(--radius-md)] border px-3 py-2.5 text-left transition-[border-color,background-color] duration-[var(--motion-quick)] ${
                  on
                    ? "border-primary bg-surface text-foreground"
                    : "border-border bg-transparent text-muted hover:border-border-strong hover:text-foreground"
                }`}
              >
                <div className="text-sm font-medium">{p.name}</div>
                {p.aka ? (
                  <div className="mt-0.5 text-[11px] text-subtle">{p.aka}</div>
                ) : null}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-pretty text-xs leading-relaxed text-muted">
          {CAM_PRESETS.find((p) => p.id === spec.preset)?.blurb ??
            "Custom plate. Measure the black mount with a ruler and match width and height below."}
        </p>
      </section>

      <section>
        <SectionLabel>Cowl</SectionLabel>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {(Object.keys(STYLE_COPY) as CowlStyle[]).map((id) => {
            const on = spec.style === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setStyle(id)}
                className={`rounded-[var(--radius-md)] border px-2 py-2.5 text-center transition-[border-color,background-color] duration-[var(--motion-quick)] ${
                  on
                    ? "border-primary bg-surface text-foreground"
                    : "border-border bg-transparent text-muted hover:border-border-strong hover:text-foreground"
                }`}
              >
                <div className="text-sm font-medium">{STYLE_COPY[id].name}</div>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-pretty text-xs leading-relaxed text-muted">
          {STYLE_COPY[spec.style].line}
        </p>
      </section>

      <section className="rounded-[var(--radius-md)] border border-border bg-surface px-3 py-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-medium">Field of view</div>
            <p className="mt-0.5 text-pretty text-xs leading-relaxed text-muted">
              {fov.note}
            </p>
          </div>
          <Badge variant={fov.status}>
            {fov.status === "clear"
              ? "Clear"
              : fov.status === "tight"
                ? "Tight"
                : "Blocked"}
          </Badge>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionLabel>Tune</SectionLabel>
        <Param
          label="Visor overhang"
          value={spec.visorOverhang}
          min={12}
          max={56}
          onChange={(v) => setSpec({ visorOverhang: v })}
        />
        <Param
          label="Roof pitch"
          value={spec.pitch}
          min={6}
          max={28}
          step={1}
          unit="°"
          onChange={(v) => setSpec({ pitch: v })}
        />
        <Param
          label="Roof rise"
          value={spec.roofRise}
          min={4}
          max={32}
          onChange={(v) => setSpec({ roofRise: v })}
        />
        <Param
          label="Side inset"
          value={spec.sideInset}
          min={0}
          max={36}
          onChange={(v) => setSpec({ sideInset: v })}
          hint="How far the cheeks stop short of the lens."
        />
        <Param
          label="Wall thickness"
          value={spec.wall}
          min={1.6}
          max={3.6}
          step={0.2}
          onChange={(v) => setSpec({ wall: v })}
        />
        <Param
          label="Flange"
          value={spec.flange}
          min={14}
          max={28}
          onChange={(v) => setSpec({ flange: v })}
          hint="Masonry screw margin around the Ring plate."
        />
        {spec.style === "shelter" ? (
          <Param
            label="Mouth flare"
            value={spec.flare}
            min={0}
            max={28}
            onChange={(v) => setSpec({ flare: v })}
          />
        ) : null}
      </section>

      <Separator />

      <section className="flex flex-col gap-4">
        <SectionLabel>Your plate</SectionLabel>
        <p className="text-pretty text-xs leading-relaxed text-muted">
          The frame is a picture-frame around the black mount. Measure that
          plate if you can — two minutes with a ruler — and the window will
          nest around the screws you already drilled.
        </p>
        <Param
          label="Plate width"
          value={spec.plateWidth}
          min={48}
          max={110}
          onChange={(v) => setSpec({ plateWidth: v, preset: "custom" })}
        />
        <Param
          label="Plate height"
          value={spec.plateHeight}
          min={80}
          max={180}
          onChange={(v) => setSpec({ plateHeight: v, preset: "custom" })}
        />
      </section>

      <section className="flex flex-col gap-3">
        <SectionLabel>Build</SectionLabel>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setBuild("two-piece")}
            className={`rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-sm transition-[border-color,background-color] duration-[var(--motion-quick)] ${
              spec.build === "two-piece"
                ? "border-primary bg-surface"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            Two-piece
            <div className="mt-0.5 text-[11px] text-subtle">
              Lift the canopy to swap the battery.
            </div>
          </button>
          <button
            type="button"
            onClick={() => setBuild("single")}
            className={`rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-sm transition-[border-color,background-color] duration-[var(--motion-quick)] ${
              spec.build === "single"
                ? "border-primary bg-surface"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            Single
            <div className="mt-0.5 text-[11px] text-subtle">
              One STL. Same geometry, fused.
            </div>
          </button>
        </div>
        <ToggleRow
          label="Cable notch"
          checked={spec.cableNotch}
          onChange={(v) => setSpec({ cableNotch: v })}
        />
        <ToggleRow
          label="Drain lips"
          checked={spec.drainSlots}
          onChange={(v) => setSpec({ drainSlots: v })}
        />
        <ToggleRow
          label="Safety screw tabs"
          checked={spec.safetyScrews}
          onChange={(v) => setSpec({ safetyScrews: v })}
        />
      </section>

      <section>
        <SectionLabel>Finish</SectionLabel>
        <div className="mt-2 flex gap-2">
          {(Object.keys(FINISH) as Array<CowlSpec["finish"]>).map((id) => (
            <button
              key={id}
              type="button"
              aria-label={FINISH[id].name}
              onClick={() => setFinish(id)}
              className={`size-8 rounded-full border-2 transition-[transform,border-color] duration-[var(--motion-quick)] ${
                spec.finish === id
                  ? "border-primary scale-105"
                  : "border-transparent hover:border-border-strong"
              }`}
              style={{ background: FINISH[id].hex }}
            />
          ))}
        </div>
        <p className="mt-2 text-pretty text-xs leading-relaxed text-muted">
          {FINISH[spec.finish].print}
        </p>
      </section>

      <div className="rounded-[var(--radius-md)] border border-border px-3 py-3 font-mono text-[11px] leading-relaxed text-muted">
        <div>Window {mm(L.winW, 0)} × {mm(L.winH, 0)}</div>
        <div>Frame {mm(L.outerW, 0)} × {mm(L.outerH, 0)}</div>
        <div>Visor to wall {mm(L.dripZ, 0)}</div>
      </div>

      <Button variant="ghost" size="sm" onClick={reset}>
        Reset to Outdoor Cam hood
      </Button>
    </div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
      {children}
    </h3>
  );
}

function Param({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "mm",
  hint,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  hint?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label className="text-sm">{label}</label>
        <span className="font-mono text-xs tabular-nums text-muted">
          {value.toFixed(step < 1 ? 1 : 0)}
          {unit}
        </span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(v) => onChange(v[0] ?? value)}
      />
      {hint ? (
        <p className="mt-1 text-[11px] leading-relaxed text-subtle">{hint}</p>
      ) : null}
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex min-h-11 items-center justify-between gap-3">
      <span className="text-sm">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  );
}

export function InstallPanel() {
  return (
    <div className="flex flex-col gap-6">
      <section>
        <h3 className="font-display text-xl tracking-tight">On the brick</h3>
        <p className="mt-1 text-pretty text-sm leading-relaxed text-muted">
          The frame goes around the Ring plate you already have. You do not
          pull those four screws unless you want to. Prefer mortar joints over
          drilling face brick.
        </p>
      </section>

      <ol className="space-y-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[11px] text-muted">
              {i + 1}
            </span>
            <div>
              <h4 className="text-sm font-medium">{s.title}</h4>
              <p className="mt-1 text-pretty text-sm leading-relaxed text-muted">
                {s.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="rounded-[var(--radius-md)] border border-border bg-surface px-3 py-3">
        <h4 className="text-sm font-medium">Hardware</h4>
        <ul className="mt-2 space-y-1 text-sm text-muted">
          <li>4 × masonry screws, #8 × 1¼ in, with 6 mm wall anchors</li>
          <li>Optional: 2 × M3 × 8 mm for the safety tabs</li>
          <li>Phillips driver, 6 mm masonry bit, spirit level</li>
        </ul>
      </div>

      <p className="text-pretty text-sm leading-relaxed text-muted">
        The hanging canopy is why this is a cowl and not a box. Rain sheds
        forward. The bottom is open so water cannot pool and so the infrared
        LEDs do not bounce off a plastic floor the way they did on that
        cracked tub.
      </p>
    </div>
  );
}

const STEPS = [
  {
    title: "Take the camera off the plate",
    body: "Slide it up and off, the way the sticker on the mount shows. Leave the black plate on the wall.",
  },
  {
    title: "Offer the frame around the plate",
    body: "The window should clear the plate by a couple of millimetres. Level it. Mark the four flange holes — mortar joints if you can.",
  },
  {
    title: "Drill, anchor, screw",
    body: "6 mm bit, plastic anchors, then the masonry screws through the frame. Snug, not cranked — PETG will cold-flow if you crush it.",
  },
  {
    title: "Put the camera back",
    body: "Slide it onto the Ring plate until it clicks. Confirm the live view is still the view you want.",
  },
  {
    title: "Hang the canopy",
    body: "Drop the J-hook onto the top rail. It should sit under its own weight. Optional: one M3 screw per safety tab for Texas wind.",
  },
  {
    title: "Battery swaps later",
    body: "Lift the canopy straight up, swap, hang it back. No unscrewing, no wrestling a storage tub.",
  },
];

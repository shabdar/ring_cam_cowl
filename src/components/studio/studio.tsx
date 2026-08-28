import { CloudRain, Eye, Ghost, Scissors, Sun } from "lucide-react";
import { Controls } from "./controls";
import { DownloadBar } from "./download-bar";
import { InstallPanel } from "./install-panel";
import { PrintPanel } from "./print-panel";
import { Stage } from "./stage";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useCowlStore, type StudioTab, type ViewMode } from "@/store/useCowlStore";
import { cn } from "@/lib/utils";

const TABS: { id: StudioTab; label: string }[] = [
  { id: "design", label: "Design" },
  { id: "print", label: "Print" },
  { id: "install", label: "Install" },
];

export function Studio() {
  const tab = useCowlStore((s) => s.tab);
  const setTab = useCowlStore((s) => s.setTab);
  const intro = useCowlStore((s) => s.intro);
  const dismissIntro = useCowlStore((s) => s.dismissIntro);

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-foreground">
      <TopBar />
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="relative h-[46vh] min-h-[300px] lg:h-auto lg:min-h-0 lg:flex-1">
          <Stage />
          {intro ? null : <StageHud />}
          {intro ? <Intro onDismiss={dismissIntro} /> : null}
        </div>
        <aside className="flex w-full flex-col border-t border-border bg-elevated lg:h-[calc(100dvh-3.5rem)] lg:w-[380px] lg:border-l lg:border-t-0">
          <nav className="flex gap-1 border-b border-border px-3 py-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "h-10 flex-1 rounded-[var(--radius-sm)] text-sm font-medium transition-[background-color,color] duration-[var(--motion-quick)]",
                  tab === t.id
                    ? "bg-surface text-foreground"
                    : "text-muted hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </nav>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
            {tab === "design" ? <Controls /> : null}
            {tab === "print" ? <PrintPanel /> : null}
            {tab === "install" ? <InstallPanel /> : null}
          </div>
          <DownloadBar />
        </aside>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-elevated px-4">
      <div className="flex items-center gap-3">
        <CowlMark />
        <div>
          <div className="font-display text-lg leading-none tracking-tight">
            Cowl
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
            Weather hood
          </div>
        </div>
      </div>
      <p className="hidden max-w-sm text-right text-xs leading-relaxed text-muted md:block">
        A printable cowl for the Ring on your brick wall.
      </p>
    </header>
  );
}

function CowlMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" className="fill-surface" />
      <path
        d="M6 20 V12 L16 6 L26 12 V20"
        className="stroke-primary"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="13" y="14" width="6" height="8" rx="1" className="fill-muted" />
    </svg>
  );
}

function StageHud() {
  const view = useCowlStore((s) => s.view);
  const setView = useCowlStore((s) => s.setView);
  const exploded = useCowlStore((s) => s.exploded);
  const setExploded = useCowlStore((s) => s.setExploded);
  const showFov = useCowlStore((s) => s.showFov);
  const setShowFov = useCowlStore((s) => s.setShowFov);
  const showCamera = useCowlStore((s) => s.showCamera);
  const setShowCamera = useCowlStore((s) => s.setShowCamera);

  const views: { id: ViewMode; icon: typeof Eye; label: string }[] = [
    { id: "solid", icon: Sun, label: "Solid" },
    { id: "ghost", icon: Ghost, label: "Ghost" },
    { id: "cutaway", icon: Scissors, label: "Cut" },
  ];

  return (
    <div className="pointer-events-none absolute right-3 top-3 z-10 flex flex-col items-end gap-2">
      <div className="pointer-events-auto flex overflow-hidden rounded-[var(--radius-sm)] border border-border bg-elevated/90 backdrop-blur-sm">
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-label={v.label}
            onClick={() => setView(v.id)}
            className={cn(
              "flex size-10 items-center justify-center text-muted transition-colors duration-[var(--motion-quick)]",
              view === v.id && "bg-surface text-foreground",
            )}
          >
            <v.icon className="size-4" />
          </button>
        ))}
      </div>
      <label className="pointer-events-auto flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-elevated/90 px-3 text-xs backdrop-blur-sm">
        <CloudRain className="size-3.5 text-muted" />
        Explode
        <Switch checked={exploded} onCheckedChange={setExploded} />
      </label>
      <label className="pointer-events-auto flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-elevated/90 px-3 text-xs backdrop-blur-sm">
        FOV
        <Switch checked={showFov} onCheckedChange={setShowFov} />
      </label>
      <label className="pointer-events-auto hidden h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-elevated/90 px-3 text-xs backdrop-blur-sm sm:flex">
        Camera
        <Switch checked={showCamera} onCheckedChange={setShowCamera} />
      </label>
    </div>
  );
}

function Intro({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="absolute bottom-3 left-3 right-3 z-20 max-w-md lg:right-auto">
      <div className="rounded-[var(--radius-lg)] border border-border bg-elevated/95 p-4 shadow-xl backdrop-blur-sm">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
          Not a box. A cowl.
        </p>
        <h2 className="mt-1 font-display text-xl tracking-tight text-balance">
          Hang a weather hood over the plate you already screwed in.
        </h2>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
          Two PETG parts for the A1. Open bottom, so rain does not pool and
          night vision does not bounce.
        </p>
        <Button className="mt-4 w-full min-h-11" onClick={onDismiss}>
          Tune it
        </Button>
      </div>
    </div>
  );
}

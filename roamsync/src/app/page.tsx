"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Compass,
  CalendarDays,
  Users,
  Wallet,
  CheckCircle2,
  AlertTriangle,
  CircleX,
  Info,
  Plane,
  Copy,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import { BrandLogo } from "@/components/shared/brand-logo";

/* ───────────────────────── Data ───────────────────────── */

const features = [
  {
    title: "Discover Destinations",
    description: "Find inspiring places for your next adventure.",
    icon: Compass,
  },
  {
    title: "Plan Itineraries",
    description: "Organize activities into personalized daily plans.",
    icon: CalendarDays,
  },
  {
    title: "Travel Together",
    description: "Collaborate with friends and fellow travelers.",
    icon: Users,
  },
  {
    title: "Manage Budgets",
    description: "Keep track of your travel expenses effortlessly.",
    icon: Wallet,
  },
];

const colors = [
  {
    name: "Primary",
    value: "#4E54C8",
    className: "bg-brand-primary",
    token: "bg-brand-primary",
  },
  {
    name: "Secondary",
    value: "#8F94FB",
    className: "bg-brand-secondary",
    token: "bg-brand-secondary",
  },
  {
    name: "Accent",
    value: "#F5B942",
    className: "bg-brand-accent",
    token: "bg-brand-accent",
  },
];

const typeScale = [
  { className: "typography-hero", label: "Hero Heading" },
  { className: "typography-h1", label: "Heading One" },
  { className: "typography-h2", label: "Heading Two" },
  { className: "typography-h3", label: "Heading Three" },
  { className: "typography-h4", label: "Heading Four" },
  { className: "typography-body", label: "Body text — Mulish Variable" },
  { className: "typography-small", label: "Small text — Mulish Variable" },
  { className: "typography-caption", label: "Caption text — Mulish Variable" },
];

const alerts = [
  {
    icon: CheckCircle2,
    text: "Trip created successfully.",
    tone: "bg-success-background text-success",
  },
  {
    icon: AlertTriangle,
    text: "You are approaching your budget limit.",
    tone: "bg-warning-background text-warning",
  },
  {
    icon: CircleX,
    text: "Unable to save your itinerary.",
    tone: "bg-error-background text-destructive",
  },
  {
    icon: Info,
    text: "Your trip information is up to date.",
    tone: "bg-info-background text-info",
  },
];

const destinations = [
  { name: "Hyderabad", lat: 17.39, lon: 78.49 },
  { name: "Tokyo", lat: 35.68, lon: 139.69 },
  { name: "Paris", lat: 48.86, lon: 2.35 },
  { name: "New York", lat: 40.71, lon: -74.01 },
  { name: "Cape Town", lat: -33.92, lon: 18.42 },
  { name: "Sydney", lat: -33.87, lon: 151.21 },
];

/* ───────────────────────── 3D Globe ───────────────────────── */

type Vec = [number, number, number];

const RAD = Math.PI / 180;

function toVec(lat: number, lon: number): Vec {
  return [
    Math.cos(lat * RAD) * Math.sin(lon * RAD),
    Math.sin(lat * RAD),
    Math.cos(lat * RAD) * Math.cos(lon * RAD),
  ];
}

/** Evenly spread dots over a sphere (Fibonacci lattice). */
const DOTS: Vec[] = Array.from({ length: 1100 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 1100;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [r * Math.cos(a), y, r * Math.sin(a)];
});

/** Point along the great circle between a and b, lifted above the surface. */
function arcPoint(a: Vec, b: Vec, t: number): Vec {
  const dot = Math.min(
    1,
    Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]),
  );
  const w = Math.acos(dot);
  const s = Math.sin(w) || 1;
  const p = Math.sin((1 - t) * w) / s;
  const q = Math.sin(t * w) / s;
  const lift = 1 + 0.28 * Math.sin(Math.PI * t) * (w / Math.PI + 0.3);
  return [
    (a[0] * p + b[0] * q) * lift,
    (a[1] * p + b[1] * q) * lift,
    (a[2] * p + b[2] * q) * lift,
  ];
}

function Globe({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (i: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const view = useRef({
    yaw: -destinations[0].lon * RAD,
    pitch: 0.3,
    spin: 0.0025,
  });
  const target = useRef<{ yaw: number; pitch: number } | null>(null);
  const drag = useRef<{ x: number; y: number; moved: number } | null>(null);
  const pins = useRef<{ x: number; y: number; z: number }[]>([]);
  const activeRef = useRef(active);

  // Fly to the chosen destination.
  useEffect(() => {
    activeRef.current = active;
    const d = destinations[active];
    target.current = { yaw: -d.lon * RAD, pitch: d.lat * RAD * 0.8 };
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let size = 0;
    let frame = 0;
    let time = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const project = ([x, y, z]: Vec) => {
      const { yaw, pitch } = view.current;
      const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
      const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
      const y2 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
      const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
      const k = (size * 0.36 * 4) / (4 - z2); // perspective
      return { x: size / 2 + x1 * k, y: size / 2 - y2 * k, z: z2 };
    };

    const draw = () => {
      frame = requestAnimationFrame(draw);
      if (!visible) return;
      const v = view.current;
      if (!reduceMotion) time += 0.004;

      if (target.current && !drag.current) {
        const t = target.current;
        const dy = Math.atan2(Math.sin(t.yaw - v.yaw), Math.cos(t.yaw - v.yaw));
        const dp = t.pitch - v.pitch;
        v.yaw += dy * 0.07;
        v.pitch += dp * 0.07;
        if (Math.abs(dy) + Math.abs(dp) < 0.004) target.current = null;
      } else if (!drag.current) {
        v.yaw += v.spin;
        v.spin += ((reduceMotion ? 0 : 0.0018) - v.spin) * 0.03; // inertia
      }

      ctx.clearRect(0, 0, size, size);
      const c = size / 2;
      const R = size * 0.37;

      // Atmosphere
      const halo = ctx.createRadialGradient(c, c, R * 0.6, c, c, R * 1.35);
      halo.addColorStop(0, "rgba(143,148,251,0.28)");
      halo.addColorStop(0.7, "rgba(78,84,200,0.22)");
      halo.addColorStop(1, "rgba(78,84,200,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, size, size);

      // Planet body
      const body = ctx.createRadialGradient(
        c - R * 0.4,
        c - R * 0.45,
        R * 0.1,
        c,
        c,
        R,
      );
      body.addColorStop(0, "#8F94FB");
      body.addColorStop(0.55, "#4E54C8");
      body.addColorStop(1, "#1d1f5c");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();

      // Surface dots
      for (const d of DOTS) {
        const p = project(d);
        if (p.z < 0) continue;
        ctx.fillStyle = `rgba(255,255,255,${0.12 + p.z * 0.55})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 0.6 + p.z * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      const shown = (p: { x: number; y: number; z: number }) =>
        p.z > 0 || Math.hypot(p.x - c, p.y - c) > R;

      // Flight routes from the active city
      const from = toVec(
        destinations[activeRef.current].lat,
        destinations[activeRef.current].lon,
      );
      destinations.forEach((d, i) => {
        if (i === activeRef.current) return;
        const to = toVec(d.lat, d.lon);
        ctx.strokeStyle = "rgba(245,185,66,0.75)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        let pen = false;
        for (let s = 0; s <= 60; s++) {
          const p = project(arcPoint(from, to, s / 60));
          if (!shown(p)) {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
          pen = true;
        }
        ctx.stroke();

        const plane = project(arcPoint(from, to, (time + i * 0.17) % 1));
        if (shown(plane)) {
          ctx.fillStyle = "#fff";
          ctx.shadowColor = "#F5B942";
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(plane.x, plane.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // City pins and labels
      pins.current = destinations.map((d) => project(toVec(d.lat, d.lon)));
      pins.current.forEach((p, i) => {
        if (p.z < 0.1) return;
        const on = i === activeRef.current;
        if (on) {
          const pulse = (time * 6) % 1;
          ctx.strokeStyle = `rgba(245,185,66,${1 - pulse})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6 + pulse * 18, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = on ? "#F5B942" : "#fff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, on ? 6 : 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `700 ${on ? 13 : 11}px Mulish, sans-serif`;
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(20,22,70,0.8)";
        ctx.strokeText(destinations[i].name, p.x + 9, p.y - 7);
        ctx.fillText(destinations[i].name, p.x + 9, p.y - 7);
      });
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const onDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, moved: 0 };
    target.current = null;
    view.current.spin = 0;
  };

  const onMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    view.current.yaw += dx * 0.007;
    view.current.pitch = Math.max(
      -1.2,
      Math.min(1.2, view.current.pitch + dy * 0.007),
    );
    view.current.spin = dx * 0.004;
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      moved: d.moved + Math.abs(dx) + Math.abs(dy),
    };
  };

  const onUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    // A click (not a drag) on a pin selects that city.
    if (drag.current && drag.current.moved < 6) {
      const box = e.currentTarget.getBoundingClientRect();
      const scale = e.currentTarget.clientWidth / box.width;
      const x = (e.clientX - box.left) * scale;
      const y = (e.clientY - box.top) * scale;
      const hit = pins.current.findIndex(
        (p) => p.z > 0.1 && Math.hypot(p.x - x, p.y - y) < 20,
      );
      if (hit >= 0) onSelect(hit);
    }
    drag.current = null;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={() => (drag.current = null)}
      className="aspect-square w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      role="img"
      aria-label={`Rotating globe showing routes from ${destinations[active].name}`}
    />
  );
}

/* ───────────────────────── 3D helpers ───────────────────────── */

/** Tilts toward the pointer and adds a moving glare. */
function Tilt({
  children,
  className = "",
  max = 12,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * max}deg`);
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };

  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`rs-tilt group relative ${className}`}
    >
      {children}
      <span aria-hidden className="rs-glare" />
    </div>
  );
}

/** Swings content up into place when scrolled into view. */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rs-reveal ${shown ? "rs-shown" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function ColorCard({ color }: { color: (typeof colors)[number] }) {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(color.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="h-48 [perspective:1000px]">
      <div
        className="relative h-full transition-transform duration-700 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "none" }}
      >
        <button
          type="button"
          onClick={() => setFlipped(true)}
          tabIndex={flipped ? -1 : 0}
          className="absolute inset-0 overflow-hidden rounded-card border border-border bg-card text-left shadow-card [backface-visibility:hidden]"
        >
          <div className={`h-28 ${color.className}`} />
          <div className="space-y-1 p-4">
            <p className="font-bold">{color.name}</p>
            <p className="typography-small text-muted-foreground">
              {color.value}
            </p>
          </div>
        </button>

        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-card shadow-elevated [backface-visibility:hidden] [transform:rotateY(180deg)] ${color.className}`}
        >
          <div className="flex flex-col items-center gap-3 rounded-card bg-card p-4">
            <code className="font-bold text-heading">{color.token}</code>
            <div className="flex gap-2">
              <Button
                tabIndex={flipped ? 0 : -1}
                onClick={copy}
                className="rounded-button font-bold"
              >
                {copied ? (
                  <Check className="size-4" />
                ) : (
                  <Copy className="size-4" />
                )}
                {copied ? "Copied" : color.value}
              </Button>
              <Button
                tabIndex={flipped ? 0 : -1}
                variant="outline"
                onClick={() => setFlipped(false)}
                className="rounded-button"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function Home() {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  // Whole-hero parallax.
  const parallax = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    const el = stageRef.current;
    if (!el || e.pointerType === "touch") return;
    el.style.setProperty(
      "--px",
      `${(e.clientX / window.innerWidth - 0.5) * 14}deg`,
    );
    el.style.setProperty(
      "--py",
      `${(0.5 - e.clientY / window.innerHeight) * 10}deg`,
    );
  }, []);

  const nextDestination = () => setActive((i) => (i + 1) % destinations.length);

  return (
    <main className="min-h-screen overflow-x-clip bg-background">
      <style>{css}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/70 backdrop-blur-xl">
        <div className="container-page flex min-h-16 items-center justify-between gap-4">
          <BrandLogo />
          <div className="flex items-center gap-4">
            <span className="typography-caption hidden text-muted-foreground sm:inline">
              Design System v1.0
            </span>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section onPointerMove={parallax} className="relative isolate">
        <div aria-hidden className="rs-floor" />
        <div
          aria-hidden
          className="rs-blob left-[-8rem] top-10 bg-brand-primary"
        />
        <div
          aria-hidden
          className="rs-blob bottom-0 right-[-6rem] bg-brand-accent [animation-delay:-6s]"
        />

        <div className="container-page section-spacing grid items-center gap-10 lg:grid-cols-2">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex rounded-full bg-accent px-4 py-2 text-xs font-bold tracking-wider text-accent-foreground">
              SMART COLLABORATIVE TRIP PLANNER
            </span>

            <h1 className="typography-hero text-heading">
              Explore together.
              <span className="rs-shine block">Plan smarter.</span>
            </h1>

            <p className="typography-body max-w-xl text-body">
              Discover beautiful destinations, create personalized itineraries,
              manage travel budgets, and plan unforgettable adventures with
              RoamSync.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button className="min-h-11 rounded-button px-6 font-bold shadow-elevated transition-transform hover:-translate-y-1">
                Create Trip
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                onClick={nextDestination}
                className="min-h-11 rounded-button px-6 font-bold transition-transform hover:-translate-y-1"
              >
                <Compass className="size-4" />
                Explore Places
              </Button>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Choose a destination"
            >
              {destinations.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                    i === active
                      ? "border-transparent bg-brand-primary text-white shadow-elevated"
                      : "border-border bg-card text-muted-foreground hover:-translate-y-0.5"
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>
            <p className="typography-caption text-muted-foreground">
              Drag the globe to spin it, or tap a city.
            </p>
          </div>

          <div className="[perspective:1200px]">
            <div
              ref={stageRef}
              className="rs-stage relative mx-auto w-full max-w-xl"
            >
              <div aria-hidden className="rs-ring" />
              <Globe active={active} onSelect={setActive} />

              <div className="rs-chip left-0 top-[12%]">
                <Plane className="size-4 text-primary" />
                Next stop: {destinations[active].name}
              </div>
              <div className="rs-chip right-0 top-[58%] [animation-delay:-2s]">
                <Users className="size-4 text-primary" />
                Plan with friends
              </div>
              <div className="rs-chip bottom-[4%] left-[10%] [animation-delay:-4s]">
                <Wallet className="size-4 text-primary" />
                Budget tracked
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="container-page pb-16">
        <Reveal className="mb-8 space-y-2">
          <h2 className="typography-h2 text-heading">
            Everything you need to travel
          </h2>
          <p className="typography-small text-muted-foreground">
            Reusable card and typography components.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, description, icon: Icon }, i) => (
            <Reveal key={title} delay={i * 110} className="h-full">
              <Tilt
                max={18}
                className="h-full rounded-card border border-border bg-card p-6 shadow-card hover:shadow-elevated"
              >
                <article className="space-y-4 [transform-style:preserve-3d]">
                  <div className="flex size-14 items-center justify-center rounded-lg bg-brand-gradient text-white shadow-elevated transition-transform duration-300 [transform:translateZ(30px)] group-hover:[transform:translateZ(65px)_rotate(-8deg)]">
                    <Icon className="size-7" />
                  </div>
                  <h3 className="typography-h4 text-heading [transform:translateZ(40px)]">
                    {title}
                  </h3>
                  <p className="typography-small text-muted-foreground [transform:translateZ(20px)]">
                    {description}
                  </p>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Brand Colors */}
      <section className="container-page pb-16">
        <h2 className="typography-h2 mb-2 text-heading">Brand Colors</h2>
        <p className="typography-small mb-6 text-muted-foreground">
          Select a card to flip it and copy the value.
        </p>

        <Reveal className="mb-6">
          <Tilt max={8} className="rounded-card">
            <div
              className="flex min-h-48 items-center justify-center rounded-card bg-brand-gradient shadow-elevated [transform-style:preserve-3d]"
              role="img"
              aria-label="RoamSync brand gradient from indigo to lavender"
            >
              <span className="font-display text-5xl font-extrabold text-white drop-shadow-2xl [transform:translateZ(60px)] md:text-7xl">
                RoamSync
              </span>
            </div>
          </Tilt>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-3">
          {colors.map((color, i) => (
            <Reveal key={color.name} delay={i * 120}>
              <ColorCard color={color} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="container-page pb-16">
        <h2 className="typography-h2 mb-6 text-heading">Typography</h2>

        <Reveal>
          <div className="space-y-3 rounded-card border border-border bg-card p-4 shadow-card [perspective:900px] md:p-8">
            {typeScale.map((t) => (
              <div
                key={t.className}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-3 transition duration-300 hover:bg-accent hover:shadow-elevated hover:[transform:translateZ(45px)_rotateX(4deg)]"
              >
                <p className={t.className}>{t.label}</p>
                <code className="text-xs text-muted-foreground">
                  .{t.className}
                </code>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Semantic Colors */}
      <section className="container-page pb-16">
        <h2 className="typography-h2 mb-6 text-heading">Semantic Colors</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {alerts.map(({ icon: Icon, text, tone }, i) => (
            <Reveal key={text} delay={i * 90}>
              <Tilt max={14} className="rounded-card hover:shadow-elevated">
                <div
                  className={`flex items-center gap-3 rounded-card p-5 ${tone} [transform-style:preserve-3d]`}
                >
                  <Icon className="size-6 shrink-0 [transform:translateZ(40px)]" />
                  <span className="font-semibold [transform:translateZ(25px)]">
                    {text}
                  </span>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container-page flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo />
          <p className="typography-caption text-muted-foreground">
            Design System Preview — v1.0
          </p>
        </div>
      </footer>
    </main>
  );
}

/* ───────────────────────── Effects ───────────────────────── */

const css = `
.rs-stage {
  transform-style: preserve-3d;
  transform: rotateX(var(--py, 0deg)) rotateY(var(--px, 0deg));
  transition: transform .25s ease-out;
}
.rs-ring {
  position: absolute; inset: 4%; border-radius: 9999px; pointer-events: none;
  border: 2px dashed rgba(143,148,251,.55);
  animation: rs-orbit 24s linear infinite;
}
.rs-chip {
  position: absolute; display: flex; align-items: center; gap: .5rem; pointer-events: none;
  padding: .65rem 1rem; border-radius: 1rem; font-size: .8rem; font-weight: 700;
  transform: translateZ(90px); background: rgba(255,255,255,.92);
  color: #1d1f5c; box-shadow: 0 18px 40px rgba(29,31,92,.3);
  animation: rs-float 6s ease-in-out infinite;
}
.rs-chip svg { color: #4E54C8; }
.rs-tilt {
  transform-style: preserve-3d;
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .18s ease-out, box-shadow .3s;
}
.rs-glare {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0;
  background: radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,.35), transparent 55%);
  transition: opacity .3s;
}
.rs-tilt:hover > .rs-glare { opacity: 1; }
.rs-reveal {
  opacity: 0; transform: perspective(900px) translateY(50px) rotateX(-22deg);
  transition: opacity .7s ease, transform .9s cubic-bezier(.2,.8,.2,1);
}
.rs-shown { opacity: 1; transform: none; }
.rs-shine {
  background: linear-gradient(100deg, #4E54C8 20%, #8F94FB 40%, #F5B942 50%, #8F94FB 60%, #4E54C8 80%);
  background-size: 250% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: rs-shine 6s linear infinite;
}
.rs-blob {
  position: absolute; z-index: -1; width: 24rem; height: 24rem; border-radius: 9999px;
  filter: blur(90px); opacity: .25; pointer-events: none;
  animation: rs-float 12s ease-in-out infinite;
}
.rs-floor {
  position: absolute; z-index: -1; left: -25%; right: -25%; bottom: 0; height: 60%; pointer-events: none;
  background-image:
    linear-gradient(rgba(143,148,251,.35) 1px, transparent 1px),
    linear-gradient(90deg, rgba(143,148,251,.35) 1px, transparent 1px);
  background-size: 48px 48px;
  transform: perspective(500px) rotateX(62deg); transform-origin: bottom;
  -webkit-mask-image: linear-gradient(transparent, #000); mask-image: linear-gradient(transparent, #000);
  animation: rs-grid 3s linear infinite;
}
@keyframes rs-orbit {
  from { transform: rotateX(74deg) rotateZ(0deg) scale(1.12); }
  to   { transform: rotateX(74deg) rotateZ(360deg) scale(1.12); }
}
@keyframes rs-float { 0%,100% { translate: 0 0; } 50% { translate: 0 -16px; } }
@keyframes rs-shine { from { background-position: 250% 0; } to { background-position: 0% 0; } }
@keyframes rs-grid { to { background-position: 0 48px, 0 0; } }
@media (prefers-reduced-motion: reduce) {
  .rs-ring, .rs-chip, .rs-blob, .rs-floor, .rs-shine { animation: none; }
  .rs-reveal { opacity: 1; transform: none; transition: none; }
  .rs-stage, .rs-tilt { transform: none; }
}
`;

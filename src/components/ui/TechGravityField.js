"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Orbit, Sparkles } from "lucide-react";
import { TECH_STACK } from "@/data";

const GRAVITY_TECH_IDS = [
  "fastapi",
  "react",
  "nextjs",
  "typescript",
  "python",
  "nodejs",
  "tailwindcss",
  "java",
  "go",
  "docker",
  "postgresql",
  "arduino",
];

const GRAVITY_ITEMS = GRAVITY_TECH_IDS.map((id) =>
  TECH_STACK.find((item) => item.id === id)
).filter(Boolean);

const GRAVITY_ACCEL = 1650; // px / s^2
const MAX_THROW_SPEED = 1850; // px / s
const WALL_PAD = 10;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function getTileSize(width) {
  return width < 640 ? 42 : 52;
}

function getTopCeiling(width) {
  return width < 640 ? 74 : 88;
}

function computeEdgeAnchors(width, height, count) {
  const size = getTileSize(width);
  const half = size / 2;
  const topStart = Math.max(getTopCeiling(width) + half + 26, height * 0.16);
  const bottomEnd = Math.max(topStart + 180, height - half - 32);

  const leftCount = Math.ceil(count / 2);
  const rightCount = count - leftCount;

  const isWide = width >= 1340;
  const isDesktop = width >= 1024;
  const isTablet = width >= 640;

  const anchors = [];

  for (let i = 0; i < count; i += 1) {
    const isLeft = i % 2 === 0;
    const sideIndex = Math.floor(i / 2);
    const sideTotal = isLeft ? leftCount : rightCount;
    const t = sideTotal > 1 ? sideIndex / (sideTotal - 1) : 0.5;

    const staggerWave = sideIndex % 2 === 0 ? 0 : 1;
    let x;

    if (isLeft) {
      if (isWide) {
        x = 48 + staggerWave * 24;
      } else if (isDesktop) {
        x = 34 + staggerWave * 16;
      } else if (isTablet) {
        x = 28 + staggerWave * 10;
      } else {
        x = 24 + staggerWave * 6;
      }
    } else {
      // Frame right gutter cleanly between content (max-w-6xl) and SideSectionNav
      if (isWide) {
        x = width - 98 - staggerWave * 14;
      } else if (isDesktop) {
        x = width - 88 - staggerWave * 12;
      } else if (isTablet) {
        x = width - 34 - staggerWave * 10;
      } else {
        x = width - 24 - staggerWave * 6;
      }
    }

    const y = topStart + t * (bottomEnd - topStart) + (isLeft ? -10 : 10);

    anchors.push({
      side: isLeft ? "left" : "right",
      x: clamp(x, WALL_PAD + half, width - WALL_PAD - half),
      y: clamp(y, getTopCeiling(width) + half + 8, height - WALL_PAD - half),
      baseAngle: (isLeft ? -1 : 1) * (6 + (sideIndex % 3) * 4),
      phase: i * 1.15,
      speedY: 1.05 + (i % 4) * 0.18,
      speedX: 0.72 + (i % 3) * 0.14,
      ampY: isTablet ? 10 : 7,
      ampX: isTablet ? 6 : 3,
    });
  }

  return anchors;
}

export default function TechGravityField({ containerRef }) {
  const [gravityEnabled, setGravityEnabled] = useState(true);
  const [draggingId, setDraggingId] = useState(null);

  const itemRefs = useRef([]);
  const bodiesRef = useRef([]);
  const anchorsRef = useRef([]);
  const boundsRef = useRef({ width: 0, height: 0 });
  const gravityRef = useRef(true);
  const hasTriggeredRef = useRef(false);
  const triggerStartRef = useRef(0);
  const dragRef = useRef({
    index: -1,
    pointerId: null,
    offsetX: 0,
    offsetY: 0,
    history: [],
  });

  // Sync gravity state and apply playful transition impulses
  useEffect(() => {
    const prev = gravityRef.current;
    gravityRef.current = gravityEnabled;

    if (prev === gravityEnabled || bodiesRef.current.length === 0) return;

    if (!hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      triggerStartRef.current = performance.now();
    }

    const bodies = bodiesRef.current;
    const anchors = anchorsRef.current;

    const syncReducedMotionPositions = () => {
      const { width, height } = boundsRef.current;
      const bodies = bodiesRef.current;
      const anchors = anchorsRef.current;
      if (width <= 0 || height <= 0 || bodies.length === 0) return;

      for (let i = 0; i < bodies.length; i += 1) {
        const el = itemRefs.current[i];
        const b = bodies[i];
        const anchor = anchors[i];
        if (!el) continue;
        const targetX = gravityEnabled
          ? clamp(
              WALL_PAD +
                b.size +
                (i / Math.max(bodies.length - 1, 1)) *
                  (width - (WALL_PAD + b.size) * 2),
              WALL_PAD + b.r,
              width - WALL_PAD - b.r
            )
          : anchor?.x ?? b.x;
        const targetY = gravityEnabled
          ? height - WALL_PAD - b.r
          : anchor?.y ?? b.y;
        const half = b.size / 2;
        el.style.opacity = "1";
        el.style.transform = `translate3d(${(targetX - half).toFixed(1)}px, ${(targetY - half).toFixed(1)}px, 0) rotate(${(anchor?.baseAngle ?? 0).toFixed(1)}deg)`;
      }
    };

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      syncReducedMotionPositions();
      return;
    }

    if (!gravityEnabled) {
      // Gravity OFF -> playful Zero-G lift toward cool outer-edge float
      bodies.forEach((b, idx) => {
        b.released = true;
        b.hasEntered = true;
        b.vx += (idx % 2 === 0 ? -1 : 1) * (80 + Math.random() * 90);
        b.vy -= 180 + Math.random() * 140;
        b.omega += (Math.random() - 0.5) * 220;
      });
    } else {
      // Gravity ON -> tumble playfully inward off the side edges and bounce!
      bodies.forEach((b, idx) => {
        const anchor = anchors[idx];
        const inwardDir = anchor?.side === "left" ? 1 : -1;
        b.released = true;
        b.hasEntered = true;
        b.vx += inwardDir * (85 + Math.random() * 135);
        b.vy -= 40 + Math.random() * 90;
        b.omega += inwardDir * (90 + Math.random() * 160);
      });
    }
  }, [gravityEnabled]);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const initOrResize = () => {
      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      if (width <= 0 || height <= 0) return;

      boundsRef.current = { width, height };
      const size = getTileSize(width);
      const half = size / 2;
      const r = size * 0.52;
      const anchors = computeEdgeAnchors(width, height, GRAVITY_ITEMS.length);
      anchorsRef.current = anchors;

      if (bodiesRef.current.length === 0) {
        const spawnMargin = Math.min(90, width * 0.08);
        const usableWidth = Math.max(size * 2, width - spawnMargin * 2);

        bodiesRef.current = GRAVITY_ITEMS.map((item, i) => {
          const frac =
            GRAVITY_ITEMS.length > 1 ? i / (GRAVITY_ITEMS.length - 1) : 0.5;
          const jitterX = ((i % 3) - 1) * 18;
          const spawnX = clamp(
            spawnMargin + frac * usableWidth + jitterX,
            WALL_PAD + half,
            width - WALL_PAD - half
          );

          if (prefersReducedMotion) {
            const anchor = anchors[i];
            return {
              id: item.id,
              x: anchor ? anchor.x : spawnX,
              y: anchor ? anchor.y : height - WALL_PAD - half,
              vx: 0,
              vy: 0,
              angle: anchor ? anchor.baseAngle : 0,
              omega: 0,
              size,
              r,
              delayMs: 0,
              released: true,
              hasEntered: true,
            };
          }

          return {
            id: item.id,
            x: spawnX,
            y: -size - 12 - (i % 3) * 20,
            vx: (i % 2 === 0 ? 1 : -1) * (35 + (i % 4) * 18),
            vy: 160 + (i % 3) * 65,
            angle: (i % 2 === 0 ? -1 : 1) * (10 + (i % 5) * 6),
            omega: (i % 2 === 0 ? 1 : -1) * (60 + (i % 4) * 35),
            size,
            r,
            delayMs: i * 32,
            released: false,
            hasEntered: false,
          };
        });
      } else {
        const topCeil = getTopCeiling(width);
        bodiesRef.current.forEach((b) => {
          b.size = size;
          b.r = r;
          b.x = clamp(b.x, WALL_PAD + r, width - WALL_PAD - r);
          if (b.hasEntered) {
            b.y = clamp(b.y, topCeil + r, height - WALL_PAD - r);
          }
        });
      }
    };

    initOrResize();

    const resizeObserver = new ResizeObserver(() => {
      initOrResize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true;
            triggerStartRef.current = performance.now();
          }
        }
      },
      { threshold: 0.18 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const { width, height } = boundsRef.current;
      const bodies = bodiesRef.current;
      const anchors = anchorsRef.current;
      const drag = dragRef.current;
      const isGravityOn = gravityRef.current;
      const elapsedSec = now / 1000;

      if (width > 0 && height > 0 && bodies.length > 0) {
        const topCeil = getTopCeiling(width);

        if (prefersReducedMotion) {
          for (let i = 0; i < bodies.length; i += 1) {
            const el = itemRefs.current[i];
            const b = bodies[i];
            const anchor = anchors[i];
            if (!el) continue;
            const targetX = isGravityOn
              ? clamp(
                  WALL_PAD + b.size + (i / Math.max(bodies.length - 1, 1)) * (width - (WALL_PAD + b.size) * 2),
                  WALL_PAD + b.r,
                  width - WALL_PAD - b.r
                )
              : anchor?.x ?? b.x;
            const targetY = isGravityOn
              ? height - WALL_PAD - b.r
              : anchor?.y ?? b.y;
            const half = b.size / 2;
            el.style.opacity = "1";
            el.style.transform = `translate3d(${(targetX - half).toFixed(1)}px, ${(targetY - half).toFixed(1)}px, 0) rotate(${(anchor?.baseAngle ?? 0).toFixed(1)}deg)`;
          }
          return;
        }

        if (hasTriggeredRef.current) {
          const sinceTrigger = now - triggerStartRef.current;
          for (let i = 0; i < bodies.length; i += 1) {
            if (!bodies[i].released && sinceTrigger >= bodies[i].delayMs) {
              bodies[i].released = true;
            }
          }
        }

        for (let i = 0; i < bodies.length; i += 1) {
          const b = bodies[i];
          if (!b.released || i === drag.index) continue;

          if (isGravityOn) {
            b.vy += GRAVITY_ACCEL * dt;
            const airDrag = Math.pow(0.994, dt * 60);
            b.vx *= airDrag;
            b.vy *= airDrag;

            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.angle += b.omega * dt;

            if (!b.hasEntered && b.y >= topCeil + b.r) {
              b.hasEntered = true;
            }

            const floorY = height - WALL_PAD - b.r;
            if (b.y > floorY) {
              b.y = floorY;
              if (Math.abs(b.vy) < 52) {
                b.vy = 0;
                const groundFriction = Math.pow(0.86, dt * 60);
                b.vx *= groundFriction;
                b.omega *= Math.pow(0.82, dt * 60);
                if (Math.abs(b.vx) < 4) b.vx = 0;
                if (Math.abs(b.omega) < 3) b.omega = 0;
              } else {
                b.vy = -b.vy * 0.56;
                b.vx *= 0.86;
                b.omega += b.vx * 0.14;
              }
            }

            const ceilingY = topCeil + b.r;
            if (b.hasEntered && b.y < ceilingY) {
              b.y = ceilingY;
              if (b.vy < 0) b.vy = -b.vy * 0.58;
            }

            const minX = WALL_PAD + b.r;
            const maxX = width - WALL_PAD - b.r;
            if (b.x < minX) {
              b.x = minX;
              b.vx = Math.abs(b.vx) * 0.62;
              b.omega -= b.vy * 0.08;
            } else if (b.x > maxX) {
              b.x = maxX;
              b.vx = -Math.abs(b.vx) * 0.62;
              b.omega += b.vy * 0.08;
            }
          } else {
            b.hasEntered = true;
            const anchor = anchors[i];
            if (anchor) {
              const targetX =
                anchor.x +
                Math.cos(elapsedSec * anchor.speedX + anchor.phase) *
                  anchor.ampX;
              const targetY =
                anchor.y +
                Math.sin(elapsedSec * anchor.speedY + anchor.phase) *
                  anchor.ampY;

              const springK = 10.5;
              b.vx += (targetX - b.x) * springK * dt;
              b.vy += (targetY - b.y) * springK * dt;

              const zeroGDamp = Math.pow(0.86, dt * 60);
              b.vx *= zeroGDamp;
              b.vy *= zeroGDamp;

              b.x += b.vx * dt;
              b.y += b.vy * dt;

              const targetAngle =
                anchor.baseAngle +
                Math.sin(elapsedSec * 0.9 + anchor.phase) * 7;
              const angleDiff = targetAngle - b.angle;
              b.omega += angleDiff * 8 * dt;
              b.omega *= Math.pow(0.84, dt * 60);
              b.angle += b.omega * dt;
            }

            const minX = WALL_PAD + b.r;
            const maxX = width - WALL_PAD - b.r;
            const minY = topCeil + b.r;
            const maxY = height - WALL_PAD - b.r;
            if (b.x < minX) {
              b.x = minX;
              b.vx = Math.abs(b.vx) * 0.5;
            } else if (b.x > maxX) {
              b.x = maxX;
              b.vx = -Math.abs(b.vx) * 0.5;
            }
            if (b.y < minY) {
              b.y = minY;
              b.vy = Math.abs(b.vy) * 0.5;
            } else if (b.y > maxY) {
              b.y = maxY;
              b.vy = -Math.abs(b.vy) * 0.5;
            }
          }
        }

        const iterations = isGravityOn ? 3 : 2;
        for (let iter = 0; iter < iterations; iter += 1) {
          for (let i = 0; i < bodies.length; i += 1) {
            const a = bodies[i];
            if (!a.released) continue;

            for (let j = i + 1; j < bodies.length; j += 1) {
              const b = bodies[j];
              if (!b.released) continue;

              let dx = b.x - a.x;
              let dy = b.y - a.y;
              let distSq = dx * dx + dy * dy;
              const minDist = a.r + b.r;

              if (distSq < minDist * minDist) {
                if (distSq < 0.0001) {
                  dx = 0.5;
                  dy = -0.5;
                  distSq = 0.5;
                }
                const dist = Math.sqrt(distSq);
                const nx = dx / dist;
                const ny = dy / dist;
                const overlap = minDist - dist;

                const aDragged = i === drag.index;
                const bDragged = j === drag.index;

                if (aDragged && !bDragged) {
                  b.x += nx * overlap;
                  b.y += ny * overlap;
                } else if (bDragged && !aDragged) {
                  a.x -= nx * overlap;
                  a.y -= ny * overlap;
                } else if (!aDragged && !bDragged) {
                  a.x -= nx * overlap * 0.5;
                  a.y -= ny * overlap * 0.5;
                  b.x += nx * overlap * 0.5;
                  b.y += ny * overlap * 0.5;
                }

                if (iter === 0) {
                  const rvx = b.vx - a.vx;
                  const rvy = b.vy - a.vy;
                  const velAlongNormal = rvx * nx + rvy * ny;

                  if (velAlongNormal < 0) {
                    const restitution = isGravityOn ? 0.5 : 0.65;
                    const impulse = -(1 + restitution) * velAlongNormal;

                    if (aDragged && !bDragged) {
                      b.vx += impulse * nx;
                      b.vy += impulse * ny;
                      b.omega += (rvx * -ny + rvy * nx) * 0.25;
                    } else if (bDragged && !aDragged) {
                      a.vx -= impulse * nx;
                      a.vy -= impulse * ny;
                      a.omega -= (rvx * -ny + rvy * nx) * 0.25;
                    } else if (!aDragged && !bDragged) {
                      const halfImp = impulse * 0.5;
                      a.vx -= halfImp * nx;
                      a.vy -= halfImp * ny;
                      b.vx += halfImp * nx;
                      b.vy += halfImp * ny;

                      const tx = -ny;
                      const ty = nx;
                      const vt = rvx * tx + rvy * ty;
                      const spinDelta = vt * 0.16;
                      a.omega -= spinDelta;
                      b.omega += spinDelta;
                    }
                  }
                }
              }
            }
          }

          for (let i = 0; i < bodies.length; i += 1) {
            const b = bodies[i];
            if (!b.released || i === drag.index) continue;
            b.x = clamp(b.x, WALL_PAD + b.r, width - WALL_PAD - b.r);
            if (b.hasEntered) {
              b.y = clamp(b.y, topCeil + b.r, height - WALL_PAD - b.r);
            }
          }
        }

        for (let i = 0; i < bodies.length; i += 1) {
          const el = itemRefs.current[i];
          const b = bodies[i];
          if (!el) continue;

          const half = b.size / 2;
          const scale = i === drag.index ? 1.12 : 1;
          el.style.opacity = b.released ? "1" : "0";
          el.style.transform = `translate3d(${(b.x - half).toFixed(1)}px, ${(
            b.y - half
          ).toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg) scale(${scale})`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [containerRef]);

  const handlePointerDown = (index) => (e) => {
    const container = containerRef?.current;
    const body = bodiesRef.current[index];
    if (!container || !body) return;

    e.preventDefault();
    e.stopPropagation();

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore pointer capture fallback
    }

    const rect = container.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    body.released = true;
    body.hasEntered = true;
    body.vx = 0;
    body.vy = 0;
    body.omega = 0;

    const now = performance.now();
    dragRef.current = {
      index,
      pointerId: e.pointerId,
      offsetX: body.x - px,
      offsetY: body.y - py,
      history: [{ x: px, y: py, t: now }],
    };
    setDraggingId(body.id);
  };

  const handlePointerMove = (index) => (e) => {
    const drag = dragRef.current;
    if (drag.index !== index || drag.pointerId !== e.pointerId) return;

    const container = containerRef?.current;
    const body = bodiesRef.current[index];
    if (!container || !body) return;

    const rect = container.getBoundingClientRect();
    const { width, height } = boundsRef.current;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();

    const prevSample = drag.history[drag.history.length - 1];
    const nextX = clamp(
      px + drag.offsetX,
      WALL_PAD + body.r,
      width - WALL_PAD - body.r
    );
    const nextY = clamp(
      py + drag.offsetY,
      getTopCeiling(width) + body.r,
      height - WALL_PAD - body.r
    );

    if (prevSample) {
      const sampleDt = Math.max((now - prevSample.t) / 1000, 0.008);
      body.vx = clamp(
        (nextX - body.x) / sampleDt,
        -MAX_THROW_SPEED,
        MAX_THROW_SPEED
      );
      body.vy = clamp(
        (nextY - body.y) / sampleDt,
        -MAX_THROW_SPEED,
        MAX_THROW_SPEED
      );
    }

    body.x = nextX;
    body.y = nextY;

    drag.history.push({ x: px, y: py, t: now });
    while (drag.history.length > 2 && now - drag.history[0].t > 90) {
      drag.history.shift();
    }
  };

  const releaseDrag = (index) => (e) => {
    const drag = dragRef.current;
    if (drag.index !== index || drag.pointerId !== e.pointerId) return;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    const body = bodiesRef.current[index];
    if (body && drag.history.length >= 2) {
      const first = drag.history[0];
      const last = drag.history[drag.history.length - 1];
      const span = Math.max((last.t - first.t) / 1000, 0.012);
      const throwVx = clamp(
        ((last.x - first.x) / span) * 1.15,
        -MAX_THROW_SPEED,
        MAX_THROW_SPEED
      );
      const throwVy = clamp(
        ((last.y - first.y) / span) * 1.15,
        -MAX_THROW_SPEED,
        MAX_THROW_SPEED
      );
      body.vx = throwVx;
      body.vy = throwVy;
      body.omega = clamp(throwVx * 0.35, -540, 540);
    }

    dragRef.current = {
      index: -1,
      pointerId: null,
      offsetX: 0,
      offsetY: 0,
      history: [],
    };
    setDraggingId(null);
  };

  return (
    <>
      {/* Top-Right Neo-Editorial Gravity ON / OFF Mechanical Toggle */}
      <div className="absolute top-[4.75rem] sm:top-[5.25rem] right-4 sm:right-6 lg:right-10 z-30">
        <button
          type="button"
          onClick={() => setGravityEnabled((prev) => !prev)}
          aria-pressed={gravityEnabled}
          title={
            gravityEnabled
              ? "ปิด Gravity เพื่อให้ Tech Stack ลอยรอบขอบข้าง"
              : "เปิด Gravity เพื่อให้ Tech Stack ตกลงมาโยนเล่นได้"
          }
          className={`group inline-flex cursor-pointer items-center gap-2.5 border-2 border-ink px-3.5 py-2 text-xs font-bold shadow-[3px_3px_0px_#070909] neo-press ${
            gravityEnabled
              ? "bg-white text-ink hover:bg-brand-50"
              : "bg-ink text-white hover:bg-neutral-900 shadow-[3px_3px_0px_#049688]"
          }`}
        >
          {gravityEnabled ? (
            <Sparkles
              className="h-3.5 w-3.5 text-brand-600"
              aria-hidden="true"
            />
          ) : (
            <Orbit
              className="h-3.5 w-3.5 text-brand-400"
              aria-hidden="true"
            />
          )}

          <span className="tracking-wide">
            Gravity:{" "}
            <span
              className={gravityEnabled ? "text-brand-600" : "text-brand-300"}
            >
              {gravityEnabled ? "เปิด" : "ปิด"}
            </span>
          </span>

          {/* Crisp Mechanical Switch Track */}
          <span
            aria-hidden="true"
            className={`relative inline-flex h-4 w-7 items-center border border-ink transition-colors ${
              gravityEnabled ? "bg-brand-500" : "bg-neutral-700"
            }`}
          >
            <span
              className={`inline-block h-2.5 w-2.5 bg-white transition-transform ${
                gravityEnabled ? "translate-x-3.5" : "translate-x-0.5"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Physics Interactive Keycap Layer */}
      <div
        aria-label="ไอคอน Tech Stack แบบแรงโน้มถ่วง สามารถลากและโยนเล่นได้"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        {GRAVITY_ITEMS.map((item, index) => {
          const isDragging = draggingId === item.id;
          return (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              role="button"
              tabIndex={-1}
              aria-label={`${item.name} — ลากและโยนเล่นได้`}
              title={`${item.name} — ลากโยนเล่นได้`}
              onPointerDown={handlePointerDown(index)}
              onPointerMove={handlePointerMove(index)}
              onPointerUp={releaseDrag(index)}
              onPointerCancel={releaseDrag(index)}
              style={{ opacity: 0, willChange: "transform" }}
              className={`pointer-events-auto absolute top-0 left-0 flex h-[42px] w-[42px] sm:h-[52px] sm:w-[52px] items-center justify-center border-2 border-ink bg-white select-none touch-none transition-[box-shadow,background-color] ${
                isDragging
                  ? "z-30 cursor-grabbing bg-brand-50 shadow-[6px_6px_0px_#049688]"
                  : "cursor-grab shadow-[3px_3px_0px_#070909] hover:bg-brand-50 hover:shadow-[4px_4px_0px_#049688]"
              }`}
            >
              <Image
                src={item.icon}
                alt={item.name}
                width={28}
                height={28}
                draggable={false}
                className="pointer-events-none select-none h-6 w-6 sm:h-7 sm:w-7 object-contain"
              />
            </div>
          );
        })}
      </div>
    </>
  );
}

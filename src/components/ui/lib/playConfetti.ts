import type { ConfettiOrigin } from '../models/confettiOrigin';
import type { ConfettiParticle } from '../models/confettiParticle';

import { motionDuration, prefersReducedMotion } from './motionPreferences';
import styles from './playConfetti.module.css';

const colorRoles = [
  '--color-accent',
  '--color-brand-400',
  '--color-info',
  '--color-success',
  '--color-warning',
  '--color-danger',
];
const pieceCount = 52;

let stage: ReturnType<typeof createStage>;

function createStage() {

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) { return; }

  canvas.className = styles.layer;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.dataset.slot = 'confetti';
  document.body.append(canvas);
  const particles: ConfettiParticle[] = [];
  return { canvas, context, particles };

}

function resolveOrigin(origin?: ConfettiOrigin) {

  if (!origin) { return { x: window.innerWidth / 2, y: window.innerHeight / 2 }; }
  if (!('getBoundingClientRect' in origin)) { return origin; }
  const rect = origin.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };

}

function drawParticle(context: CanvasRenderingContext2D, particle: ConfettiParticle, now: number) {

  const elapsed = now - particle.starts;
  if (elapsed < 0) { return; }
  const time = elapsed / particle.duration;
  const glide = 1 - (1 - time) ** 3;
  const x = particle.x + particle.spread * glide + Math.sin(time * 8) * 9 * time;
  const y = particle.y - Math.sin(Math.PI * time) * particle.lift + time ** 2 * particle.drop;
  const alpha = time < 0.13 ? time / 0.13 : ((1 - time) / 0.87) ** 1.5;
  const flip = 0.42 + Math.abs(Math.cos(time * 12 + particle.spin)) * 0.58;

  context.save();
  context.globalAlpha = alpha;
  context.fillStyle = particle.color;
  context.translate(x, y);
  context.rotate(particle.spin * time);
  context.scale(flip, 1);
  if (particle.round) {

    context.beginPath();
    context.arc(0, 0, particle.size / 2, 0, 2 * Math.PI);
    context.fill();

  } else {
    context.fillRect(-particle.size / 2, -particle.size * 0.74, particle.size, particle.size * 1.48);
  }
  context.restore();

}

function paint(active: NonNullable<typeof stage>, now: number) {

  active.particles = active.particles.filter((particle) => now < particle.starts + particle.duration);
  if (!active.particles.length || document.documentElement.dataset.motion === 'reduced') {

    active.canvas.remove();
    stage = undefined;
    return;

  }
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const width = Math.round(window.innerWidth * scale);
  const height = Math.round(window.innerHeight * scale);
  if (active.canvas.width !== width || active.canvas.height !== height) {

    active.canvas.width = width;
    active.canvas.height = height;

  }
  active.context.setTransform(scale, 0, 0, scale, 0, 0);
  active.context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const particle of active.particles) { drawParticle(active.context, particle, now); }
  requestAnimationFrame((frame) => paint(active, frame));

}

export function playConfetti(origin?: ConfettiOrigin) {

  if (prefersReducedMotion()) { return; }
  const active = stage ?? createStage();
  if (!active) { return; }

  const { x, y } = resolveOrigin(origin);
  const source = origin && 'getBoundingClientRect' in origin ? origin : document.documentElement;
  const style = getComputedStyle(source);
  const palette = colorRoles.map((role) => style.getPropertyValue(role).trim() || style.color);
  const duration = motionDuration('--motion-duration-celebration', source instanceof HTMLElement ? source : undefined) || 460;
  const now = performance.now();

  for (let index = 0; index < pieceCount; index += 1) {

    active.particles.push({
      x,
      y,
      spread: (Math.random() - 0.5) * (window.innerWidth < 480 ? 276 : 428),
      lift: 54 + Math.random() * 132,
      drop: 78 + Math.random() * 102,
      spin: (Math.random() - 0.5) * 15,
      size: 4 + Math.random() * 4,
      color: palette[index % palette.length],
      round: index % 3 === 0,
      starts: now + Math.random() * 75,
      duration: duration * (2.25 + Math.random() * 1.35),
    });

  }
  if (!stage) {

    stage = active;
    requestAnimationFrame((frame) => paint(active, frame));

  }

}

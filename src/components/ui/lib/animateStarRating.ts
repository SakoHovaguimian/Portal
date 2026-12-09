import { animateMotion, motionDuration } from './motionPreferences';

export function animateStarRating(choices: HTMLDivElement, from: number, to: number) {

  const duration = motionDuration('--motion-duration-enter', choices);
  if (!duration) { return; }
  const appearance = getComputedStyle(choices);
  const easing = appearance.getPropertyValue('--motion-ease-out').trim();
  const rising = to > from;
  const stars = Array.from(choices.querySelectorAll('[data-rating-star]'));
  const changed = stars.slice(Math.min(from, to), Math.max(from, to));
  if (!rising) { changed.reverse(); }
  const active = appearance.getPropertyValue('--color-rating-active').trim();
  const inactive = appearance.getPropertyValue('--color-rating-inactive').trim();
  const beat = duration * 0.19;
  const animations = changed.map((star, index) => {

    const frames: Keyframe[] = rising ? [
      { transform: 'translateY(0) scale(1)', fill: 'transparent', stroke: inactive },
      { transform: 'translateY(-14%) scale(1.13)', fill: active, stroke: active, offset: 0.45 },
      { transform: 'translateY(0) scale(1)', fill: active, stroke: active },
    ] : [
      { fill: active, stroke: active },
      { fill: 'transparent', stroke: inactive },
    ];

    return animateMotion(star, frames, {
      delay: index * beat,
      duration,
      easing,
      fill: 'backwards',
    });

  });

  const sparks = stars[to - 1]?.parentElement?.querySelector('[data-rating-sparks]');
  if (sparks && rising) {

    animations.push(animateMotion(sparks, [
      { transform: 'scale(0.4)', opacity: 0 },
      { transform: 'scale(0.85)', opacity: 1, offset: 0.36 },
      { transform: 'scale(1.45)', opacity: 0 },
    ], { duration: duration * 1.45, delay: (changed.length - 1) * beat + duration * 0.34, easing }));

  }

  const cleanup = () => {

    for (const animation of animations) { animation?.cancel(); }

  };

  return cleanup;

}

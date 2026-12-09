import { animateMotion, motionDuration } from './motionPreferences';

export function playReactionFlight(source: Element, target: HTMLElement, className: string) {

  const duration = motionDuration('--motion-duration-celebration', target);
  const icon = source.querySelector('[data-reaction-glyph]');
  const targetIcon = target.querySelector('[data-reaction-glyph]');
  if (!duration || !icon || !targetIcon) { return; }

  const start = icon.getBoundingClientRect();
  const end = targetIcon.getBoundingClientRect();
  const deltaX = end.left - start.left;
  const deltaY = end.top - start.top;
  const flight = icon.ownerDocument.createElement('span');
  flight.className = className;
  flight.setAttribute('aria-hidden', 'true');
  flight.style.left = `${start.left}px`;
  flight.style.top = `${start.top}px`;
  flight.append(icon.cloneNode(true));
  icon.ownerDocument.body.append(flight);

  const motion = animateMotion(flight, [
    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    { transform: `translate(${deltaX * 0.5}px, ${deltaY * 0.5 - 26}px) scale(1.3)`, offset: 0.46, opacity: 1 },
    { transform: `translate(${deltaX}px, ${deltaY}px) scale(0.85)`, opacity: 0 },
  ], { duration, easing: getComputedStyle(target).getPropertyValue('--motion-ease-out').trim() });
  const remove = () => flight.remove();
  if (motion) {
    void motion.finished.then(remove, remove);
  } else {
    remove();
  }

}

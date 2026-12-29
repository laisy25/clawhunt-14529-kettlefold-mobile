import arrowLeftSource from './assets/icons/arrow-left.svg?raw';
import arrowRightSource from './assets/icons/arrow-right.svg?raw';
import batterySource from './assets/icons/battery.svg?raw';
import beanSource from './assets/icons/bean.svg?raw';
import checkSource from './assets/icons/check.svg?raw';
import clockSource from './assets/icons/clock.svg?raw';
import dropletSource from './assets/icons/droplet.svg?raw';
import heartSource from './assets/icons/heart.svg?raw';
import heartFilledSource from './assets/icons/heart-filled.svg?raw';
import homeSource from './assets/icons/home.svg?raw';
import markSource from './assets/icons/mark.svg?raw';
import pauseSource from './assets/icons/pause.svg?raw';
import playSource from './assets/icons/play.svg?raw';
import replaySource from './assets/icons/replay.svg?raw';
import resetSource from './assets/icons/reset.svg?raw';
import signalSource from './assets/icons/signal.svg?raw';
import thermometerSource from './assets/icons/thermometer.svg?raw';
import wifiSource from './assets/icons/wifi.svg?raw';

const sources = {
  arrowLeft: arrowLeftSource,
  arrowRight: arrowRightSource,
  battery: batterySource,
  bean: beanSource,
  check: checkSource,
  clock: clockSource,
  droplet: dropletSource,
  heart: heartSource,
  heartFilled: heartFilledSource,
  home: homeSource,
  mark: markSource,
  pause: pauseSource,
  play: playSource,
  replay: replaySource,
  reset: resetSource,
  signal: signalSource,
  thermometer: thermometerSource,
  wifi: wifiSource
} as const;

export type IconName = keyof typeof sources;

interface IconProps {
  name: IconName;
  className?: string;
}

/**
 * The SVG source is inlined from the same input file shipped in task/icons.
 * `aria-hidden` is always applied: every icon in this app is decorative and
 * sits next to a text label or inside a labelled control.
 */
export function Icon({ name, className }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={className ? `icon ${className}` : 'icon'}
      dangerouslySetInnerHTML={{ __html: sources[name] }}
    />
  );
}

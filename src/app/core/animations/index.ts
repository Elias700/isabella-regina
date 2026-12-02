import { GelShineDirective } from './gel-shine.directive';
import { ImageMaskDirective } from './image-mask.directive';
import { MagneticDirective } from './magnetic.directive';
import { MarqueeDirective } from './marquee.directive';
import { ParallaxDirective } from './parallax.directive';
import { PolishStrokeDirective } from './polish-stroke.directive';
import { RevealDirective } from './reveal.directive';
import { SplitTextDirective } from './split-text.directive';
import { SwatchDropDirective } from './swatch-drop.directive';
import { TextHighlightDirective } from './text-highlight.directive';
import { TiltDirective } from './tilt.directive';

export * from './scroll-animation.service';
export {
  GelShineDirective,
  ImageMaskDirective,
  MagneticDirective,
  MarqueeDirective,
  ParallaxDirective,
  PolishStrokeDirective,
  RevealDirective,
  SplitTextDirective,
  SwatchDropDirective,
  TextHighlightDirective,
  TiltDirective,
};

/** Todas as diretivas de animação, para importar nos componentes. */
export const ANIMATION_DIRECTIVES = [
  GelShineDirective,
  ImageMaskDirective,
  MagneticDirective,
  MarqueeDirective,
  ParallaxDirective,
  PolishStrokeDirective,
  RevealDirective,
  SplitTextDirective,
  SwatchDropDirective,
  TextHighlightDirective,
  TiltDirective,
] as const;

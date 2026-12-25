import { Show, useContext } from 'solid-js';
import { css } from 'styled-system/css';

import { needsJs } from '~/components/shared.styles';
import { StageContext } from '~/stage/stage';
import { whenMounted } from '~/utils/dom';

import type { JSX } from '@solidjs/web';

/** How long a combo lasts without another trick, in ms. */
const PATIENCE = 5000;

const meter = css(needsJs, {
  position: 'fixed',
  zIndex: '45',
  top: '0',
  left: '0',
  display: { _small: 'none' },
  width: '248px',
  paddingTop: 'sm',
  paddingInline: 'lg',
  paddingBottom: 'md',
  background: 'paper',
  borderBottomRightRadius: 'corner',
  fontFamily: 'menu',
  fontSize: '0.8125rem',
  lineHeight: '1.4',
  transform: 'translateY(-110%)',
  transition: 'transform 420ms {easings.out}',
  pointerEvents: 'none',
  _on: { transform: 'none' },
});
const trickName = css({ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' });
const trickCount = css({ color: 'accent', fontStyle: 'italic', fontSize: '1.0625rem' });
const track = css({
  position: 'relative',
  height: '12px',
  marginTop: '2xs',
  background: 'rule',
  clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
});
const fill = css({
  position: 'absolute',
  inset: '0',
  background:
    'repeating-linear-gradient(115deg, {colors.liquid.2} 0 14px, {colors.liquid.1} 14px 18px, {colors.liquid.3} 18px 30px, {colors.liquid.5} 30px 34px, {colors.liquid.4} 34px 46px, {colors.liquid.1} 46px 52px)',
  transformOrigin: '0 50%',
});

const describe = (count: number): string => (count > 1 ? `${count} trick combo` : count ? '1 trick' : '');

/** Counts what the visitor pokes, until it runs dry. */
export function ComboMeter(): JSX.Element {
  const { combo, dropCombo } = useContext(StageContext);
  const drain = (bar: Element) => {
    const drained = bar.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], PATIENCE);
    drained.addEventListener('finish', dropCombo);
    return () => drained.cancel();
  };

  return (
    <div class={meter} data-on={combo().live} aria-hidden="true">
      <p class={trickName}>{combo().name}</p>
      <p class={trickCount}>{describe(combo().count)}</p>
      <div class={track}>
        <Show when={combo().live ? combo() : null} keyed>
          <div class={fill} ref={whenMounted(drain)} />
        </Show>
      </div>
    </div>
  );
}

import { css } from 'styled-system/css';

import { About } from '~/features/about/About';
import { ComboMeter } from '~/features/combo/ComboMeter';
import { Contact, Footer } from '~/features/contact/Contact';
import { Hero } from '~/features/hero/Hero';
import { Jobs } from '~/features/jobs/Jobs';
import { SprayDefs } from '~/features/jobs/sprays/SprayDefs';
import { Outfits } from '~/features/outfits/Outfits';
import { Phone } from '~/features/phone/Phone';
import { Stack } from '~/features/stack/Stack';
import { Work } from '~/features/work/Work';
import { createStage, StageContext } from '~/stage/stage';

import type { JSX } from '@solidjs/web';

const skip = css({
  position: 'fixed',
  zIndex: '60',
  top: 'sm',
  left: 'sm',
  paddingBlock: 'sm',
  paddingInline: 'md',
  background: 'accent',
  color: 'accentInk',
  transform: 'translateY(-200%)',
  _focus: { transform: 'none' },
});

/** Each part of the portfolio is a different screen of the game. */
export default function App(): JSX.Element {
  return (
    <StageContext value={createStage()}>
      <a class={skip} href="#work">
        Skip to work
      </a>
      <Outfits />
      <ComboMeter />
      <Phone />
      <main>
        <Hero />
        <Work />
        <Stack />
        <Jobs />
        <About />
        <Contact />
        <Footer />
      </main>
      <SprayDefs />
    </StageContext>
  );
}

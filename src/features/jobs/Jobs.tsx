import { For, Show } from 'solid-js';

import { JOBS } from '~/content/jobs';
import * as styles from '~/features/jobs/jobs.styles';
import { createRail } from '~/features/jobs/rail';
import * as rail from '~/features/jobs/rail.styles';
import { Spray } from '~/features/jobs/sprays/Spray';

import type { JSX } from '@solidjs/web';
import type { Job } from '~/content/jobs';

const JobText = (props: { readonly job: Job }): JSX.Element => (
  <div class={styles.text}>
    <h3 class={styles.company}>{props.job.company}</h3>
    <p class={styles.when}>
      {props.job.role}
      <br />
      {props.job.when}
    </p>
    <Show when={props.job.text}>{text => <p class={styles.details}>{text()}</p>}</Show>
    <Show when={props.job.work}>
      {work => (
        <ul class={styles.details}>
          <For each={work()}>{duty => <li class={styles.duty}>{duty}</li>}</For>
        </ul>
      )}
    </Show>
    <Show when={props.job.stack}>{stack => <p class={styles.tools}>{stack()}</p>}</Show>
  </div>
);

/** A job: its piece, its text, and a stretch of rail. Every other stretch runs back to the left. */
const JobEntry = (props: { readonly job: Job; readonly back: boolean }): JSX.Element => {
  const { ref, heat, spark } = createRail(() => props.back);

  return (
    <li class={styles.job} ref={ref} data-slide>
      <Spray name={props.job.spray} fromRight={props.back} />
      <JobText job={props.job} />
      <div class={rail.rail} aria-hidden="true">
        <i class={rail.heat} style={{ transform: heat() }} />
      </div>
      <div class={rail.spark} style={{ transform: spark() }} aria-hidden="true">
        <i class={rail.sparkCore} />
      </div>
    </li>
  );
};

/** Grinding on rails past the graffiti. */
export function Jobs(): JSX.Element {
  return (
    <section class={styles.jobs} id="jobs" aria-labelledby="jobs-title">
      <h2 class={styles.title} id="jobs-title">
        Jobs
      </h2>
      <ol>
        <For each={JOBS}>{(job, index) => <JobEntry job={job} back={index() % 2 === 1} />}</For>
      </ol>
    </section>
  );
}

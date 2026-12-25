export interface AppConfig {
  readonly port: number;
  /** Where `bun run build` leaves the site. */
  readonly root: string;
}

/** The only place that reads the environment. */
export const config: AppConfig = {
  port: Number(process.env.PORT ?? 1305),
  root: 'dist/client',
};

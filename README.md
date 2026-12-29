# BRC Portfolio

![Preview banner](/docs/preview.png)

## About

This work is my portfolio site built with [SolidJS](https://www.solidjs.com/), [Panda CSS](https://panda-css.com/), [TypeScript](https://www.typescriptlang.org/) & [Bun](https://bun.sh/). It's styled after the menus and graffiti of [Bomb Rush Cyberfunk](https://store.steampowered.com/app/1353230/Bomb_Rush_Cyberfunk/), and each part of the page is a different screen of the game. The liquid is hand-written WebGL that wraps around real text.

## Installation

To run this project locally, you need to have [Bun](https://bun.sh/) installed on your machine:

```bash
git clone https://github.com/dominnya/brc-portfolio . # clone the repository into the current directory
bun install # for the dependencies installation
bun run build # for the production build
bun run start # start the server on http://localhost:1305
```

else you can run it with [Docker](https://www.docker.com/):

```bash
docker compose up --build # build the image and start it
```

## Configuration

You can configure the project by editing the following files:

- `src/content/profile.ts` (for the name, REP, About & contacts)
- `src/content/cars.ts` (for the train in Work)
- `src/content/repositories.ts` (for the projects & dots in Stack)
- `src/content/skills.ts` (for the skills in Stack)
- `src/content/jobs.ts` (for Jobs)
- `src/content/warning.ts` (for the epilepsy warning)
- `src/theme/outfits.ts` (for the outfits & their colors)
- `src/theme/train.ts` (for the colors of the train)

## Development

`bun run dev` starts the dev server with hot reload. Before committing: `bun run lint:fix`, `bun run fmt`, `bun run typecheck` & `bun run test`.

## Deployment

Every push to `master` runs the checks, builds the image into `ghcr.io/dominnya/brc-portfolio` and deploys it over SSH. The site is published on `127.0.0.1:1305`, so point a reverse proxy at it. To use another port, set `PORT` in an `.env` file inside of `DEPLOY_PATH`.

The following repository secrets are required:

- `SSH_HOST` & `SSH_USER` (for the server and a user that can run Docker)
- `SSH_PORT` (optional, 22 by default)
- `SSH_PRIVATE_KEY_B64` (output of `base64 -w0 deploy_key`)
- `SSH_KNOWN_HOSTS` (output of `ssh-keyscan -p <port> <host>`)
- `DEPLOY_PATH` (for a folder on the server, not shared with other projects)

## Credits

Highly inspired by [Bomb Rush Cyberfunk](https://store.steampowered.com/app/1353230/Bomb_Rush_Cyberfunk/). The fonts are [Archivo](https://fonts.google.com/specimen/Archivo), [Zen Dots](https://fonts.google.com/specimen/Zen+Dots) & [Share Tech](https://fonts.google.com/specimen/Share+Tech), the map is made from [Natural Earth](https://www.naturalearthdata.com/) data.

## Documentation

All the available documentation regarding the creation & maintainability of the project is in [`docs`](docs/design.md) folder & in code comments.

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

This project is under [MIT](https://choosealicense.com/licenses/mit/) license. You can freely use it for your own purposes. The fonts in `public/fonts` are under [SIL Open Font License](https://openfontlicense.org/).

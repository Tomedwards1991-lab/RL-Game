# Train the Robot: Reinforcement Learning

A classroom-friendly React web app for a Year 9 Computing lesson. Pupils train a robot in a 6x6 grid world by trying actions and seeing rewards and penalties. The interface is designed as a single-screen, 16-bit fantasy adventure HUD for a teacher laptop or projector.

## What Pupils Learn

- Random movement: the robot explores by trying actions
- Reward: positive feedback for reaching the shrine
- Punishment: negative feedback for pits, walls, and inefficient moves
- Generation: a population of children, where each child tries a route
- Mutation: each child receives a small random strategy change
- Selection: the best child is highlighted and becomes the parent strategy

## Rewards

The defaults can be changed inside the app:

- Reaching the goal: `+10` and that child finishes
- Landing on a trap: `-5`, then the child returns to start
- Normal move: `-1`
- Trying to leave the grid: `-3`, and the child stays in place
- Solved target: best child reaches the shrine with a score of `6` or more

## Run Locally

No install step is required. React and the tiny browser build tools are vendored in the `vendor/` folder so the app can run without accounts, external APIs, or package downloads.

Start a simple static file server from this folder:

```bash
python3 -m http.server 5173
```

Open:

```text
http://localhost:5173
```

If you prefer npm and have it installed, the included script runs the same static server:

```bash
npm run dev
```

## Build

Create the deployable static site:

```bash
npm run build
```

The output is written to `dist/`.

## Deploy on Render

This project is configured for Render static hosting with `render.yaml`.

1. Push the repository to GitHub.
2. In Render, create a new Blueprint from the GitHub repository, or create a Static Site manually.
3. Use:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add your custom domain in Render.
5. In your domain DNS, point the domain to Render using the DNS records Render gives you.

No backend, database, secrets, or external APIs are required.

## Classroom Use

The app needs no accounts, backend, database, or external API. It is designed for a 15-25 minute classroom activity on a laptop and projector, with a skippable walkthrough wizard for first-time pupils.

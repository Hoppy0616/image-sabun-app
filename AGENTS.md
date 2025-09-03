# Repository Guidelines

## Project Structure & Module Organization
- `src/app`: Next.js App Router pages, layouts, and styles (`globals.css`).
- `public`: Static assets (SVGs, icons).
- `eslint.config.mjs`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`: Tooling configs.
- `.kiro/specs/...`: Product/design specs for the image variation generator.
- Path alias: `@/*` maps to `src/*` (see `tsconfig.json`).

## Build, Test, and Development Commands
- `npm run dev`: Start the dev server with Turbopack at `http://localhost:3000`.
- `npm run build`: Production build using Turbopack.
- `npm start`: Serve the production build.
- `npm run lint`: Run ESLint checks (Next.js + TypeScript rules).

## Coding Style & Naming Conventions
- TypeScript strict mode; prefer explicit types at boundaries.
- Indentation: 2 spaces; single quotes or double consistently (ESLint-enforced).
- React components: PascalCase; route segments/files follow Next.js conventions (e.g., `page.tsx`, `layout.tsx`).
- CSS: Tailwind CSS v4 via `@tailwindcss/postcss`; keep utility-first classes in TSX, theme tokens in `globals.css`.
- Imports: use `@/` alias for internal modules; absolute before relative.

## Testing Guidelines
- Preferred stack: Jest + React Testing Library (FE), Jest for API logic.
- Location: `src/__tests__` or co-located `*.test.ts(x)`.
- Coverage: aim for 80%+ on core flows (upload → generate → result).
- Command: add `npm test` once test setup is introduced.

## Commit & Pull Request Guidelines
- Commits: imperative, concise, scoped. Examples:
  - `feat: add upload form for base image`
  - `fix: handle 10MB size validation`
- PRs: clear description, linked issues (`Closes #123`), screenshots for UI changes, and steps to verify. Keep diffs focused and passing `lint`.

## Architecture & Configuration Notes
- Frontend: Next.js (React 19, App Router). Backend integration (per README) targets AWS (API Gateway + Lambda → Bedrock) with S3 for storage.
- Environment: use `.env.local` for runtime vars. Suggested keys: `NEXT_PUBLIC_API_BASE_URL`, `AWS_REGION`, `S3_BUCKET`, `BEDROCK_MODEL_ID`.
- Node: use an active LTS (Node 18+ recommended for Next 15).

> Tip: Keep UX copies and API shapes aligned with `.kiro/specs`. Update specs when behavior changes.

## Spec‑Driven Milestones
- Pages: `/upload` (file + variation select), `/progress` (spinner), `/result` (preview + download).
- API routes: `POST /api/upload`, `POST /api/generate`, `GET /api/status/[jobId]`, `GET /api/download/[jobId]`.
- Validation: PNG/JPEG only, max 10MB, resolution fixed at 512px.
- AWS integration (out of scope for this repo setup): S3 storage layout `uploads/{uploadId}`, `results/{jobId}`; Bedrock Titan Image Generator v2 call; basic job tracking.


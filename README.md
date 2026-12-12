# Relio

Relio is a CLI-first, local-first architecture intelligence engine and interactive WebGL graph explorer. It indexes JavaScript, TypeScript, JSX, TSX, Python, Prisma, SQL, Docker, Compose, Kubernetes, GitHub Actions, Terraform, manifests, and project documentation inside a local Git repository.

## Install

Use Node.js 22.13 or newer and Git. Install directly from GitHub with npm:

```sh
npm install --global git+https://github.com/monojitgoswami69/HackOdisha6.git
relio --help
```

For development from a checkout:

```sh
git clone https://github.com/monojitgoswami69/HackOdisha6.git
cd HackOdisha6
npm ci
npm run build:explorer
npm link
```

Python semantic analysis also uses Python 3 on PATH (`python3` or `python`) when available.

## Commands

```text
relio init [directory] [--enrich]
relio status [directory]
relio sync [directory] [--enrich]
relio watch [directory] [--enrich]
relio history [limit] [directory]
relio impact <symbol> [--revision SHA] [--depth N] [--edges a,b] [--tests] [--json]
relio serve [directory] [--port N] [--no-open]
```

Typical workflow:

```sh
cd /path/to/repository
relio init
relio serve
```

`relio serve` starts a local loopback-only HTTP + SSE server (`127.0.0.1`), opens the prebuilt Sigma.js WebGL Explorer in your browser (unless `--no-open` is passed), and streams live updates as files change. No separate frontend build, database setup, cloud account, or API key is required.

## What Relio Detects

- **Structure & packages**: repository, workspaces, services, subsystems, directories, internal/external packages, entry points (`package.json`, `pnpm-workspace.yaml`, `pyproject.toml`, `requirements*.txt`, `tsconfig*.json`).
- **Language semantics**: functions, classes, methods, interfaces, type aliases, enums, exported constants, decorators, validation schemas (Zod/Yup/Joi/Pydantic), inheritance, implementations, overrides, instantiations, type references, callbacks.
- **Frontend**: React/Next.js App & Pages Router pages, layouts, components, custom hooks, context providers/consumers, Zustand/Redux stores, server actions, API clients, `'use client'`/`'use server'` boundaries, JSX renders, navigation.
- **Backend & networking**: Express, Node HTTP, Next.js (routes, middleware, proxy, rewrites/redirects), NestJS (controllers, guards, DI), FastAPI (`APIRouter`, `include_router`), Flask (`Blueprint`), Django/DRF (`urlpatterns`, `include()`), WebSocket events, GraphQL operations.
- **Cross-file HTTP tracing**: connects `fetch()`, Axios instances (with `baseURL`), template literals, and dynamic route params to backend endpoints while keeping ambiguous or unmatched calls unresolved.
- **Data & persistence**: Prisma, Drizzle ORM, TypeORM, Sequelize, Mongoose, Django ORM, SQLAlchemy, Supabase, raw SQL migrations, Redis/cache, S3/GCS/Supabase storage buckets.
- **Async & events**: Node `EventEmitter`, Bull/BullMQ queues/jobs/workers, Celery tasks, cron/scheduled jobs, Redis pub/sub, Kafka/AMQP topics.
- **Infrastructure & privacy**: environment variable **names only** (`process.env`, `import.meta.env`, `os.environ`, `os.getenv`), configs, feature flags, Dockerfiles, Docker Compose, Kubernetes manifests, GitHub Actions, Terraform resources, build targets. Real `.env` files and secret values are never read or persisted.
- **Testing & docs**: Jest, Vitest, `node:test`, pytest, unittest suites/cases, mocks, fixtures, Markdown docs, ADRs.

## Relationship-Aware Impact Analysis

`relio impact` propagates along relationship direction semantics (reverse for dependency edges like `calls`, `imports`, `reads_from`, `fetches`, `tests`; forward for `intercepts`, `protects`, `handles`, `migrates`). Structural containment edges (`contains`, `belongs_to`) are never traversed.

```sh
relio impact orders --depth 3
relio impact createOrder --tests --json
relio impact authMiddleware --edges intercepts,protects,handles
```

## Optional AI Summaries & Assistant

Set `RELIO_AI_URL` to an OpenAI-compatible `/chat/completions` endpoint and `RELIO_AI_MODEL` to a model name (plus optional `RELIO_AI_KEY`). Run `relio sync --enrich` or use the Explorer assistant drawer. Only graph metadata is sent — never raw source files. Everything works completely offline without AI configured.

## Storage

Snapshots are stored locally in `.relio/project.relio` (SQLite with WAL mode and atomic transactions, ignored by Git). `snapshot_meta` stores lightweight revision summaries alongside `snapshots` for fast history listing and comparison.

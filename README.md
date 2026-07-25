# Track 3 - University Dirt Bike Society

T3 Project for Class CS-4720 W02 - KSU

A small fullstack content management application for Society of University students that are into dirt bikes, this project includes a public website, such as home page, photo gallery, announcements, and articles, plus a protected admin dashboard for managing all the content from all these public pages.

This project started as a simple Nginx test page used to complete the class's private-cloud deployment which main steps were Docker → Minikube → GHCR → K3s. Then it has been rebuilt as a real Next.js application while keeping that same Docker/Kubernetes deployment foundation.

## Main Features

- Public website with four sections: 
  - Home, Photo Gallery, Announcements, and Articles
- Authenticated administrator dashboard with full CRUD technique for all four sections
- Image uploads for gallery photos and the home hero using Supabase Storage
- Editable home, gallery, articles, and announcements content
- Credentials based login using Auth.js, so there no public registration
- Server side validation on every mutation, independent of the UI
- Responsive layout with a mobile navigation menu
- `/api/health` endpoint for Kubernetes readiness/liveness checks

## Technology Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 3
- Prisma ORM 6 + PostgreSQL (Supabase hosted)
- Auth.js v5 (`next-auth@5`) with a Credentials provider and JWT sessions
- `zod` for validation, `bcryptjs` for password hashing
- Docker (multi-stage build) + Kubernetes manifests for Minikube and the class K3s cluster

---

## Project Structure

```text
careval3-app/
├── auth.ts                        # Auth.js config (login logic, session callbacks)
├── Dockerfile                     # Multi-stage production image build
├── eslint.config.mjs              # ESLint rules
├── k3s-deployment.yaml            # K3s Deployment + Service + Ingress
├── k3s-deployment.private.yaml    # Deployment with real env values inlined (git-ignored, not committed)
├── k3s-secret.example.yaml        # Placeholder Secret template (no real values)
├── minikube-deployment.yaml       # Local Minikube manifest
├── next-env.d.ts                  # Auto-generated Next.js type declarations
├── next.config.ts                 # Next.js build/runtime config
├── package.json                   # Dependencies + npm scripts
├── package-lock.json              # Locked dependency versions
├── tailwind.config.js             # Tailwind theme (club colors, fonts)
├── .env.example                   # Placeholder env vars template
├── .env                           # Real secrets (git-ignored, not committed)
│
├── prisma/
│   ├── schema.prisma              # Database models (User, HomeContent, GalleryImage, Announcement, Article)
│   ├── seed.ts                    # Idempotent sample-data seed script
│   ├── set-admin.ts               # One-off script to change the admin's credentials
│   └── migrations/                # SQL migration history
│
├── public/
│   └── images/                    # Logo, icons, and the hero image
│
└── src/
    ├── middleware.ts              # Edge guard that protects /admin routes
    │
    ├── actions/                   # Server Actions (Create/Update/Delete for each section)
    │   ├── home-actions.ts
    │   ├── gallery-actions.ts
    │   ├── announcement-actions.ts
    │   └── article-actions.ts
    │
    ├── lib/                       # Shared server-side helpers
    │   ├── prisma.ts              #   Prisma client singleton
    │   ├── auth-guard.ts          #   requireAdmin() session check
    │   ├── validation.ts          #   Zod schemas for every form
    │   ├── storage.ts             #   Supabase Storage upload/delete
    │   ├── password.ts            #   bcrypt password compare
    │   └── utilities.ts           #   Slug/date/number parsing helpers
    │
    ├── components/
    │   ├── public/
    │   │   ├── site-header.tsx    #   Header with logo + mobile nav menu
    │   │   ├── site-footer.tsx    #   Footer
    │   │   └── site-chrome.tsx    #   Hides header/footer on /admin routes
    │   ├── admin/
    │   │   ├── admin-nav.tsx      #   Admin top bar (brand, logout, view site)
    │   │   ├── admin-shell.tsx    #   Wraps admin pages, hides nav on login
    │   │   ├── back-link.tsx      #   "← Back to ..." button
    │   │   └── confirm-delete-button.tsx  # Delete button with confirm dialog
    │   └── forms/
    │       ├── image-upload-field.tsx     # Shared file picker + image preview
    │       └── styles.ts          #   Shared Tailwind class strings
    │
    ├── types/                     # Ambient TypeScript type declarations
    │   ├── global.d.ts             #   Lets TS import .css files
    │   └── next-auth.d.ts          #   Adds id/role to the session type
    │
    └── app/                       # Next.js App Router routes
        ├── layout.tsx             #   Root layout (fonts, header/footer)
        ├── globals.css             #   Tailwind + custom design tokens (colors, .club-card, etc.)
        ├── page.tsx                #   Public home page ("/")
        ├── gallery/                #   Public gallery ("/gallery")
        ├── announcements/          #   Public announcements ("/announcements")
        ├── articles/               #   Public articles ("/articles")
        │
        ├── admin/
        │   ├── layout.tsx          #   Wraps every /admin page with the admin nav
        │   ├── page.tsx            #   Dashboard ("/admin")
        │   ├── login/              #   Sign-in page + form
        │   ├── home/               #   Edit Home page content
        │   ├── gallery/            #   Gallery CRUD (list, new, [id]/edit)
        │   ├── announcements/      #   Announcement CRUD
        │   └── articles/           #   Article CRUD
        │
        └── api/
            ├── health/             #   GET /api/health
            └── auth/[...nextauth]/ #   Auth.js route handler
```

---

## Routes

### Public

| Route | Purpose |
|---|---|
| `/` | Home page |
| `/gallery` | Photo Gallery |
| `/announcements` | Announcements |
| `/articles` | Articles and event summaries (expandable) |

### Admin (protected)

| Route | Purpose |
|---|---|
| `/admin/login` | Administrator sign-in |
| `/admin` | Dashboard overview |
| `/admin/home` | Edit Home page content |
| `/admin/gallery` (+ `new`, `[id]/edit`) | Gallery CRUD |
| `/admin/announcements` (+ `new`, `[id]/edit`) | Announcement CRUD |
| `/admin/articles` (+ `new`, `[id]/edit`) | Article CRUD |

---

## Local Prerequisites

- Node.js 20+ and npm
- Docker
- Minikube and `kubectl` (for local cluster testing)
- A Supabase project (or any PostgreSQL 14+ database)
- A K3s kubeconfig
  - (RECOMMENDED: to be is stored **outside** the repo (e.g. `~/.kube/class [your-id].kubeconfig`)

---

## Environment Setup

Copy the example env file `.env.example`, rename it to `.env` and fill in real values:

```bash
cp .env.example .env
```

**REMEMBER**
`.env` is git ignored, so it never commits to any repo for security reasons. 

Here are the required variables:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
AUTH_SECRET="replace-with-generated-secret"
AUTH_TRUST_HOST="true"
AUTH_URL="http://localhost:3000"
NEXTAUTH_URL="http://localhost:3000"
ADMIN_NAME="Society Administrator"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="replace-with-a-strong-password"

# Supabase Storage - for gallery and hero image uploads
SUPABASE_URL="https://YOUR-PROJECT-REF.supabase.co"
SUPABASE_SECRET_KEY="sb_secret_..."
SUPABASE_STORAGE_BUCKET="gallery"
```

Here is how to generate a secret for `AUTH_SECRET` with the following command:

```bash
openssl rand -base64 32
```

**IMPORTANT — `AUTH_URL`/`NEXTAUTH_URL` follow the environment**

Auth.js builds its login redirect URLs from the address you are actually browsing, so this value is different in each place the app runs:

| Where the app runs | How you reach it | `AUTH_URL` / `NEXTAUTH_URL` |
|---|---|---|
| `npm run dev` on your own machine | `http://localhost:3000` | `http://localhost:3000` |
| K3s cluster (Traefik Ingress) | `http://[your-id].k3s.local` | `http://[your-id].k3s.local` |

The local `.env` above is for local development, so it uses `localhost`. The K3s hostname belongs in the Kubernetes Secret instead (see [K3s Secret Creation](#k3s-secret-creation) below), so `.env` is never copied into the cluster.

Both use `http://`, not `https://`, because the class ingress serves HTTP only.

---

## Supabase / PostgreSQL Setup

1. Create a Supabase project or use any reachable PostgreSQL 14+ instance.
2. Copy its connection string into `DATABASE_URL` in `.env`. Use the **direct** connection string (not the pooled one) for `prisma migrate`.
3. Run the Prisma commands below to create the schema and seed sample content.

---

## Supabase Storage Setup (image uploads)

The user admin uploads image files to a Supabase Storage bucket using a uploading field component rather than pasting URLs into the input. Therefore, both the **gallery** images files and the home page **hero image**, are organized into `gallery/` and `home/` folders inside a single bucket. 

In order to set this up you must do the following:

1. In the Supabase dashboard, go to **Storage → New bucket**.
2. Name the bucket as `gallery` and mark it **Public**, so the images can be served directly to visitors and lastly **Save** it.
3. Go to **Project Settings → API Keys** and copy:
   - the **Project URL** into `SUPABASE_URL`
   - the **Secret key** (`sb_secret_...`) into `SUPABASE_SECRET_KEY`
4. Add all three values to `.env`, then restart `npm run dev` in case is running.

```env
SUPABASE_URL="https://YOUR-PROJECT-REF.supabase.co"
SUPABASE_SECRET_KEY="sb_secret_..."
SUPABASE_STORAGE_BUCKET="gallery"
```

**IMPORTANT** 
The label key **`service_role`** is same as the **`secret_key`**, but it is from a old legacy. So in case you are using `service_role` then it must be

`SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here`


**This key bypasses every row-level security rule.** It is only ever read in `src/lib/storage.ts`, which runs server-side inside a Server Action, so it is never sent to the browser. Never rename it with a `NEXT_PUBLIC_` prefix and never commit it.

Do not confuse it with the **JWT Secret** in project settings — that signs and verifies tokens and will not authenticate these API calls.

Uploads are limited to JPG/PNG/WebP/GIF at 5 MB. That cap is set in `src/lib/storage.ts`; if you raise it, also raise `experimental.serverActions.bodySizeLimit` in `next.config.ts`, which must stay above it.

Deleting a gallery item also deletes its file from the bucket, and replacing an image (gallery or hero) deletes the one it replaced. The seed's sample gallery items point at a local placeholder image under `public/images` (`imagePath` is null for those rows); uploading a real photo through the admin replaces the placeholder with a Storage-hosted file.

---

## Prisma Commands

```bash
npm run db:generate        # regenerate the Prisma client after schema changes
npm run db:migrate         # create/apply migrations locally (prisma migrate dev)
npm run db:migrate:deploy  # apply existing migrations without prompting (used in production)
npm run db:seed            # idempotent seed: admin user, home content, sample gallery/announcements/articles
npm run db:set-admin       # change the existing admin's email/name/password from the ADMIN_* variables
npm run db:studio          # open Prisma Studio to browse data
```

Seeding requires `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` to be set in `.env`. Re-running `db:seed` is safe, so it skips records that already exist instead of duplicating or overwriting them.

---

## Local Development

```bash
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` to sign in with the seeded administrator.

`npm run dev` runs Next.js directly on your machine, so it does not use Docker nor Kubernetes and so `http://[your-id].k3s.local` will not reach it. That hostname only works against the cluster, after the image is pushed and the manifests are applied (see [K3s Deployment and Verification](#k3s-deployment-and-verification)).

---

## Docker Build and Run

```bash
docker build -t [your-id]:local .
docker run --rm -p 3000:3000 --env-file .env [your-id]:local
```

The image runs `node server.js` as a non-root user, listening on port 3000.

---

## Minikube Testing

```bash
minikube start
eval "$(minikube docker-env)"
docker build -t [app-name]:[version-app] .
kubectl create secret generic [app-name]-secrets --from-env-file=.env
kubectl apply -f minikube-deployment.yaml
kubectl get deployments,pods,services
minikube service [app-name]
```
---

## GHCR Image Publishing

Use a new tag for every meaningful release — don't silently overwrite an old tag. From Apple Silicon, build for the cluster's `linux/amd64` platform:

```bash
docker buildx build \
  --platform linux/amd64 \
  -t ghcr.io/[github-username]/[app-name]:[version-app] \
  --push .
```

---

Update the image tag in `k3s-deployment.yaml` to match whatever tag you push.

---

## K3s Secret Creation

Never commit a real secret file. Copy `k3s-secret.example.yaml` to a local, git ignored `k3s-secret.yaml`, fill in real values, then apply it:

This copy the k3s-secret.example.yaml template into a new file named k3s-secret.yaml

```bash
cp k3s-secret.example.yaml k3s-secret.yaml
# edit k3s-secret.yaml with real DATABASE_URL / AUTH_SECRET values

kubectl \
  --kubeconfig ~/.kube/class/[your-id].kubeconfig \
  apply -f k3s-secret.yaml
```

**IMPORTANT**
`k3s-secret.yaml` is already in `.gitignore`, so it won't commit to your repo.

---

## K3s Deployment and Verification

```bash
kubectl \
  --kubeconfig ~/.kube/class/[your-id].kubeconfig \
  apply -f k3s-deployment.yaml

kubectl \
  --kubeconfig ~/.kube/class/[your-id].kubeconfig \
  get deployments,pods,services,ingress
```

Once the pod is `Running` and `READY`, the site is reachable at `http://[your-id].k3s.local` (with the class hosts-file entry pointing at `10.96.50.168`).

**IMPORTANT**
Run the migration deliberately after the first deploy (it does not run automatically on pod start):

```bash
DATABASE_URL="<same value as the Secret>" npx prisma migrate deploy
DATABASE_URL="<same value as the Secret>" ADMIN_NAME="..." ADMIN_EMAIL="..." ADMIN_PASSWORD="..." npx prisma db seed
```
---

## Troubleshooting

- **`/api/health` returns a 503** 
  - the pod can't reach the database. Double check `DATABASE_URL` in `[app-name]-secrets` and that the Supabase project allows connections from the cluster.
- **Login fails with "Invalid email or password"** 
  - confirm `npm run db:seed` has been run against the target database, and that `ADMIN_EMAIL`/`ADMIN_PASSWORD` match what you're typing in.
- **Prisma client errors after changing `schema.prisma`** 
  - run `npm run db:generate` again; the generated client is not automatically refreshed.
- **New image doesn't seem to be running in K3s** 
  - confirm the manifest's image tag was actually bumped. K3s won't repull an unchanged tag by default.

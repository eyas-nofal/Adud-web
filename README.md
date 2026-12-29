# Adud Web · عضد

The public companion website for **[Adud](https://github.com/eyas-nofal/adud)**, an accessibility initiative connecting people with disabilities to nearby volunteers and community workshops.

**Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Radix UI**

Looking for the mobile app’s features, user testing evidence, and Firebase architecture? **[Read the Adud mobile case study →](https://github.com/eyas-nofal/adud)**

---

## Website Preview

<p align="center">
  <img src="./docs/website-preview.png" width="100%" alt="Adud companion website Arabic RTL hero section rendered in Next.js" />
</p>

*Arabic RTL landing page (`lang="ar"`, `dir="rtl"`) featuring animated particle canvas graphics, problem/solution sections, a 3-step assistance flow, feature highlights, vision, and team showcase.*

---

## Run Locally

### Prerequisites
- **Node.js** 22+
- **pnpm** (lockfile version pinned in `pnpm-lock.yaml`)

### Development Server
```bash
git clone https://github.com/eyas-nofal/Adud-web.git
cd Adud-web
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Next.js (typically `http://localhost:3000`).

### Production Build & Preview
```bash
pnpm build
pnpm start
```

> **Note:** On `pnpm` v10+, if build scripts for optional dependencies (such as `sharp`) are blocked by default, run `pnpm install --frozen-lockfile --ignore-scripts` or approve builds via `pnpm approve-builds`. Static prerendering via `pnpm build` completes cleanly with Next.js 16 Turbopack.

---

## Project Structure

| Directory | Purpose |
| :--- | :--- |
| `app/` | App Router root layout (`lang="ar" dir="rtl"`, Noto Kufi Arabic + Geist Mono), global styles, and home page |
| `components/` | Landing page sections (`hero`, `problem`, `solution`, `how-it-works`, `features`, `vision`, `team`, `navigation`, `footer`, `particle-background`) and `ui/` Radix primitives |
| `hooks/` | Custom React hooks (`use-in-view`, `use-mobile`, `use-toast`) |
| `lib/` | Shared class-name utilities (`utils.ts`) |
| `public/` | Static icons and image assets |
| `styles/` | Additional stylesheet configuration |

---

## Team

- **Eyas Nofal** — Team Lead
- **Omar Dandis** — Developer
- **Mohammad Zatar** — Developer

# Lunaris

Lunaris is a simple Lovable-like AI-driven project builder where users can describe an app (e.g. "Build a Netflix clone"), and the system generates a complete SvelteKit 5 codebase.

Projects and versioned AI outputs are stored in **Convex**, with a preview powered by **StackBlitz**.

## 🚀 Features

- **Prompt to Project**: Users typpe a description, Lunaris generates a new project with a first code version
- **Versioned Messages**: Every AI response is tored as a message + fragment in Convex.
- **File Viewer & Code View**: Explore generated project structure
- **Live Preview**: Update the generated code and preview directly in an embedded Stackblitz VM.
- **Incremental Updated**: Users can ask for changes (e.g. "Change background to blue"). AI receives the last fragment, applies modifications, and stores a new version.
- **UI/UX**: Clean UI/UX built with Tailwind CSS + shadcn-svelte components

## ⚒️Tech Stack

- **Frontend**: SvelteKit 5
- **Styling**: Tailwind CSS, shadcn-svelte, Lucide icons
- **Backend**: Convex - Realtime DB + Mutations/Queries
- **AI SDK**: Vercel AI SDK - @ai-sdk/openai + ai for text generation
- **Code View and Preview Runtime**: StackBlitz SDK

## ⚙️ Environment Setup

### Prerequisites

- Node 18+
- npm (Node Package Manager)
- Convex CLI (`npm i -g convex`)

### Install

```sh
git clone https://github.com/<your-username>/lunaris.git
cd lunaris
npm install

# Start the Convex development server
npx convex dev

# Start the SvelteKit development server
npm run dev

# Open http://localhost:5173
```

### Environment Variables

Creeate a .env.local:

```sh
CONVEX_DEPLOYMENT=<--your-deployment-id-->
PUBLIC_CONVEX_URL=<--your-public-url-->
```

> _Note: OpenAI API key is not set in env vars._
> _Users enter it via settings modal and it’s stored in localStorage._

## 🏗️ Convex Schema

Tables

- `projects`: `{ title }`
- `messages`: `{ projectId, role, content, type }`
- `fragments`: `{ messageId, files }`

## 🌐 Deployment

### Deploy to Vercel

- Import repo from GitHub.

- Add environment variable:

```sh
CONVEX_DEPLOY_KEY=https://<your-prod-deployment>.convex.cloud
```

- Change the build command to:

```sh
npx convex deploy --cmd='npm run build'
```

- Deploy.

- All this is documented on [Convex Documentation](https://docs.convex.dev/production/hosting/vercel) and Vercel's too

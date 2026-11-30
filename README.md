# DevSpace

A modern developer workspace built to bring GitHub activity, projects, tasks, and portfolio management together in one dashboard.

**Live Demo:** https://dev-space-lemon.vercel.app

## Preview

![DevSpace Dashboard](https://raw.githubusercontent.com/mobintati/DevSpace/master/public/screenshots/devspace-dashboard.png?v=46328672664)

### GitHub Integration

![DevSpace GitHub](https://raw.githubusercontent.com/mobintati/DevSpace/master/public/screenshots/devspace-github.png)

## Overview

DevSpace is a personal developer dashboard designed to provide a central place to organize and review development work. It connects to GitHub to display account and repository information and includes dedicated sections for managing projects, tasks, and a developer portfolio.

## Features

- **Dashboard** — a central overview of your developer workspace.
- **GitHub Integration** — sign in with GitHub and view your profile and repositories.
- **Projects** — browse and organize project information.
- **Tasks** — manage development tasks.
- **Portfolio** — a dedicated space for showcasing work.
- **Theme Switching** — switch between light and dark themes.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Zustand
- TanStack Query
- NextAuth.js
- Recharts
- Lucide React

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/mobintati/DevSpace.git
   ```

2. Open the project directory:

   ```bash
   cd DevSpace
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the project root and add your GitHub OAuth credentials:

   ```env
   AUTH_SECRET=your_auth_secret
   AUTH_GITHUB_ID=your_github_oauth_client_id
   AUTH_GITHUB_SECRET=your_github_oauth_client_secret
   ```

   You can create a GitHub OAuth App in your GitHub Developer Settings. Keep these credentials private and never commit your `.env.local` file.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

## Links

- **Live Demo:** https://dev-space-lemon.vercel.app
- **GitHub Repository:** https://github.com/mobintati/DevSpace
- **Developer:** https://github.com/mobintati

---

Built as a personal project to practice and demonstrate modern front-end development.

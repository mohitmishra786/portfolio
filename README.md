# Systems Programming & Performance Engineering Portfolio

A high-performance, minimalist portfolio showcasing specialized work in **Systems Engineering**, **Machine Learning**, and **Full-stack Development**.

---

## Key Features

- **Virtual Filesystem Terminal**: An interactive retro-style terminal for exploring developer bio and projects (`ls`, `cd`, `cat`).
- **Live GitHub Insights**: Real-time stats and contribution feed integrated via GitHub API.
- **Unified Blog Aggregation**: Automated RSS parsing from **Substack**, **Medium**, and **TheCoreDump**.
- **Dynamic Projects Hub**: Categorized bento-grid layout for Stars, Forks, and Recent activity.
- **Responsive Systems Aesthetic**: Light and dark themes with a saved preference.

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19
- **Style**: Tailwind CSS v4, Custom CSS Utilities
- **Animation**: Framer Motion
- **Data**: Octokit (GitHub), RSS-Parser (Blog)
- **Deployment**: Vercel

## GitHub activity

Set `GITHUB_TOKEN` in `.env.local` beside `package.json`, then restart the development server.
Keep the token server-side and out of version control. On Vercel, add the same variable
in the project's environment settings and redeploy. Without it, the activity page links
to GitHub and the project catalog uses its saved counts.

## Project Structure

- `src/app`: Application routes and server-side API endpoints.
- `src/components`: UI components organized by feature sections.
- `src/lib`: Core utility functions and data fetchers.
- `src/styles`: Theme definitions and global glassmorphism styles.

## Contributing

We welcome contributions! Please refer to the [Contributing Guide](CONTRIBUTING.md) for details on how to get started.

---
*Developed by [Mohit Mishra](https://github.com/mohitmishra786)*

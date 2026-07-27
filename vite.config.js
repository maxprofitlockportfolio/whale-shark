import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// On GitHub Actions, derive the base path from the repository name so a project
// site served at https://<user>.github.io/<repo>/ resolves its assets correctly.
// User/org sites (repo named <user>.github.io) and local dev fall back to '/'.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? ''
const base =
  process.env.GITHUB_ACTIONS && repo && !repo.endsWith('.github.io') ? `/${repo}/` : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})

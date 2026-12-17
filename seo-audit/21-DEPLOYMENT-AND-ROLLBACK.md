# Deployment and rollback
Push to main on GitHub; Vercel builds and deploys in about 90 s. Branch used: claude/awesome-moser-2a95c4, pushed to main after rebasing on concurrent commits. Rollback: Vercel dashboard "Instant Rollback" to the previous deployment, or `git revert <sha>` and push. Baseline commit before this work: afe299e. DNS, database and auth were not touched.

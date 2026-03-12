@echo off
REM Windows convenience script to init repo and push using gh CLI (requires gh authenticated)
necho Initializing git repository and creating GitHub repo...
ngit init
ngit add .
ngit commit -m "Initial commit: Tripod Hub landing page"
necho Creating GitHub repo (interactive)...
ngh repo create --public --source=. --remote=origin --push
necho Done. The GitHub Actions workflow will publish to GitHub Pages on push to main.
pause
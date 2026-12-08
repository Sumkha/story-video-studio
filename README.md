# Story Video Studio — Mobile v0.2

This is a phone-first Progressive Web App (PWA). It works in Android Chrome and can be added to the home screen.

## Included
- Hindi, English, or bilingual project setting
- 3D cartoon and realistic visual styles
- 8, 9, or 10 minute target duration
- Basic sentence-based storyboard planner
- Consistent character prompt template
- Optional image upload per scene (max 2 MB each)
- Local browser project saving
- JSON and plain-text export
- Offline app-shell caching after first visit

## Important honesty about this version
This is a storyboard and pre-production app, not yet an automatic AI image/video generator. The planner groups the story you provide; it does not call an LLM. Uploaded images are saved in browser storage, which can fill up on a phone. Export backups regularly. Speech synthesis and MP4 rendering are not included in this version.

## Use it on Android with no laptop
1. Download and extract this ZIP on your phone.
2. To publish the static files, create a GitHub repository using github.com in Chrome.
3. Upload `index.html`, `manifest.webmanifest`, `sw.js`, and the `assets` folder to the repository root.
4. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site. Open the Pages URL in Chrome.
6. Chrome menu → Add to Home screen / Install app.

GitHub Pages is free for public repositories, subject to GitHub's current terms. A static PWA can be hosted there because this version has no backend.

## Phone workflow
- Paste a reasonably detailed story (the target runtime is only an estimate).
- Select visual style, language and duration.
- Tap Build my scene plan.
- Edit prompts and optionally attach images.
- Save and download the JSON and script backups.

## Next engineering stages
1. Connect an LLM endpoint for story expansion and better scene pacing. Keep API keys on a backend, never in browser JavaScript.
2. Add image generation through a hosted provider or user-run ComfyUI endpoint.
3. Add TTS that returns downloadable audio files for Hindi and English.
4. Add a cloud rendering backend (FFmpeg) to create the MP4. This will need a server and storage; always check free-tier limits.
5. Add YouTube Data API OAuth for user-authorized uploads.

## Safety and privacy
Do not put private API keys into the frontend. Public GitHub repositories are visible to everyone. Do not upload copyrighted music or images unless you have rights to use them.

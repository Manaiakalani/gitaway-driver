<div align="center">
  <img src="assets/logo.svg" alt="Gitaway Driver logo" width="96" />
  <h1>Gitaway Driver</h1>
  <p><strong>A car drifts across a year of GitHub contributions.</strong></p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-b13bee" alt="License: MIT" /></a>
    <img src="https://img.shields.io/badge/python-3.9%2B-692bd7" alt="Python 3.9 or newer" />
    <a href="https://manaiakalani.github.io/gitaway-driver/"><img src="https://img.shields.io/badge/demo-GitHub_Pages-fe2d96" alt="Live demo on GitHub Pages" /></a>
  </p>
  <p>
    <a href="https://manaiakalani.github.io/gitaway-driver/">Live demo</a> &middot; <a href="profile-kit/INSTALL.md">Install on your profile</a> &middot; <a href="#replace-a-profile-readme-snake">Replace a profile README snake</a> &middot; <a href="#regenerate-locally">Regenerate locally</a>
  </p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/commit-drive.png">
    <source media="(max-width: 640px)" type="image/webp" srcset="./assets/commit-drive-mobile.webp">
    <source type="image/webp" srcset="./assets/commit-drive.webp">
    <img width="960" src="./assets/commit-drive.gif" alt="A blue car reveals the repository’s daily commit calendar in violet, orchid, hot pink and orange.">
  </picture>
</div>

Use it as an alternative to the contribution snake in your GitHub profile README. Generate a looping image from repository commits or a public profile, then embed it in a README. The images work without JavaScript, API keys, or a hosted service once generated.

**Try it locally:** run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and open <http://127.0.0.1:8000/>. No install is needed to view the sample calendars. The **Build your own** guide on the page covers data sources, artwork, and handling.

One square per UTC day, Sunday first. The default road shows default-branch commits by all authors, including merges: 0, 1 to 2, 3 to 5, 6 to 9, 10+. It is a generated snapshot, not a live widget.

Choose **Blue coupe**, **Rally hatch**, or **Open roadster** in the demo. Add `--model rally` or `--model roadster` to either generation command below; alternate outputs append the model name to the base path (for example, `assets/profile-drive-rally.webp`).

### Replace a profile README snake

Run `python3 package_profile.py` to bundle the current profile coupe images, a ready-to-paste README section, and an optional daily refresh workflow into `contribution-drive-profile.zip`. See [installation instructions](profile-kit/INSTALL.md). This uses **profile contributions**, not commits from the profile repository alone.

### Regenerate locally

Requires Python 3.9+ with Pillow (`python3 -m pip install Pillow`) and the authenticated GitHub CLI for repo mode. Run from this directory:

```sh
python3 drive.py --repo Manaiakalani/Manaiakalani
python3 drive.py --profile Manaiakalani --out assets/profile-drive
```

Profile mode instead reads the public GitHub profile calendar and preserves GitHub’s reported activity levels, including non-commit contributions. Use `profile-drive` in all image paths to embed that version. Inspired by [GitHub’s original driving animation](https://x.com/github/status/2123264774838407231); no tweet footage is used.

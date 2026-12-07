# Replace the profile README snake

The bundled snapshot is Manaiakalani’s public activity. For your own profile, regenerate it with your username before embedding it.

Extract this archive into a temporary folder. Copy `assets/contribution-drive/` into the root of your profile repo (merge the assets directory; do not replace it). In the root `README.md`, replace only the Contribution Snake heading and its enclosing `<div>…</div>` with `README-section.md`. Keep the separate `<picture>` after it. Commit the images and README together. No Pages deployment, JavaScript, or Action is needed to display the snapshot.

## Optional daily refresh

Also copy `tools/commit-drive/` and `.github/workflows/refresh-drive.yml` from this kit into the profile repo. Remove `.github/workflows/snake.yml` if you no longer want to generate the snake. No need to delete the old `output` branch. Enable Actions and allow the workflow to write repository contents; branch protection must permit its push. The workflow reads the owner's public contributions and only commits the three embedded files. If Actions cannot run, the checked-in images still display.

Manual refresh from the profile repo root (Python with Pillow and WebP support):

```sh
python3 -m pip install Pillow==11.3.0
python3 tools/commit-drive/drive.py --profile Manaiakalani --out assets/contribution-drive/profile
```

Stage just `profile.webp`, `profile-mobile.webp`, and `profile.png`; the generator also emits a GIF and metadata locally. Forks should replace `Manaiakalani` in the manual command; the workflow uses the repository owner automatically.

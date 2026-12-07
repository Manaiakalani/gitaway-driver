"""Build the drop-in profile README kit from this project's current coupe render."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


def build():
    root = Path(__file__).resolve().parent
    out = root / "contribution-drive-profile.zip"
    with ZipFile(out, "w", ZIP_DEFLATED) as z:
        for suffix in (".webp", "-mobile.webp", ".png"):
            z.write(
                root / f"assets/profile-drive{suffix}",
                f"assets/contribution-drive/profile{suffix}",
            )
        for file in (
            "drive.py",
            "chassis.py",
            "handling.py",
            "responsive.py",
            "assets/coupe.png",
        ):
            z.write(root / file, "tools/commit-drive/" + file)
        for file in ("README-section.md", "INSTALL.md"):
            z.write(root / "profile-kit" / file, file)
        z.write(
            root / "profile-kit/refresh-drive.yml",
            ".github/workflows/refresh-drive.yml",
        )
    return out


if __name__ == "__main__":
    print(build())

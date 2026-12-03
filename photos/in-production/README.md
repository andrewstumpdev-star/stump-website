# 19 Barker Court website photos

Last photo review: November 20, 2026. Current selected photos were captured on November 6, 2026 (verified from the originals' EXIF capture dates).

Drive source: https://drive.google.com/drive/folders/1ngkFx8NeCzw2S2_pfRnDS4oJBuANPssI

| Website asset | Drive original | Drive file ID | Placement |
| --- | --- | --- | --- |
| `19-barker-current-exterior.webp` | IMG_3737.JPG | 1orlu3d4ckeq7ccqvLopJLqkd2qF4gh2s | Home In Production feature and Work page |
| `19-barker-current-interior.webp` | IMG_3739.JPG | 1sOOog17s_4BXWjClFmG_yJWtK2m9475T | Home In Production feature and Work page |
| `19-barker-2026-11-06-side-exterior.webp` | IMG_3735.JPG | 1vfJ2SNXtN0Plt1VaOGa9YY18381H89DG | Work page (standard blocks and Follow the Build) |
| `19-barker-2026-11-06-roof-progress.webp` | IMG_3740.JPG | 14EESROgNnbkso0EQnptSnKQVCUTW4WSv | Work page (standard blocks and Follow the Build) |
| `19-barker-2026-11-06-interior-framing.webp` | IMG_3738.JPG | 16KYat-ZmBR-qxOxLsCaRjjjVUsOnQh26 | Work page (standard blocks and Follow the Build) |

## Keeping In Production current

Both pages use the same `current-exterior` and `current-interior` assets. On each photo refresh, review the newest available Drive photos and replace these two shared assets with representative current views. Update the image cache query, alt text, and project status month on both pages together. Keep this source table current. The website serves local optimized files; it does not automatically pull new uploads from Drive.

Use capture dates rather than upload or modification dates. Export correctly oriented WebP images at up to 1800 pixels on the long edge, strip EXIF metadata, and retain descriptive alt text. Keep Construction Progress images caption-free.

## Follow the Build (Work page)

The build journal on work.html#follow-the-build reads `data/follow-the-build.json`: chapters in build order, each with a `title`, one short `line` and its `photos` in order (captions optional). Images live in `/photos/barker-journal/` (WebP, max 1600px, no metadata). Add new weekly picks to the end of the current phase's photos; when the work moves on, add a new phase and move `"current": true` to it.

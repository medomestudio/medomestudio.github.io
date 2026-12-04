# MeDoMe Studios: portfolio site

A one-page site, ready for GitHub Pages at https://medomestudios.github.io

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | The page: intro, services and contact text |
| `js/work.js` | **Your portfolio list. This is the file you'll edit most.** |
| `assets/stills/` | Put one still image per project here |
| `assets/brand/` | Logo, 做自己 mark, share image |
| `css/styles.css`, `js/site.js` | Look and behaviour. No need to touch these |

## Adding a video (about 2 minutes each)

1. **Get the link.** Google Drive, YouTube and Instagram all work.
   - Drive: right-click the video → **Share** → General access: **Anyone with the link · Viewer** → **Copy link**.
   - YouTube or Instagram: copy the normal link from the share button.
2. Open `js/work.js`, copy an existing `{ ... },` block and change it:

   ```js
   {
     client: "Brand name",
     title: "Project name",
     role: "One or two lines about what you did.",
     tags: ["Creative direction", "Animation", "Editing"],
     videos: [{ url: "PASTE THE LINK HERE" }]
   },
   ```

The site turns the link into a player and uses the video's own picture as the card cover (Drive and YouTube). Instagram has no cover picture, so add your own: put a JPG in `assets/stills/` and add `still: "assets/stills/your-file.jpg",` to the block.

For a project with several videos, list them with a label each, and the pop-up shows a button per video:

```js
videos: [
  { label: "Product video", url: "..." },
  { label: "AI Scan & Chat", url: "..." }
]
```

To **remove** a project, delete its whole `{ ... },` block. To **reorder**, move the blocks.

## Publishing on GitHub Pages (first time)

1. Sign in to GitHub as **medomestudios**.
2. Click **+** (top right) → **New repository**. Name it exactly `medomestudios.github.io`, set it to **Public**, and click **Create repository**.
3. On the new repo page, click **uploading an existing file**. Drag in **everything inside this folder** (not the folder itself), so that `index.html` sits at the top level. Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes, then open https://medomestudios.github.io

## Updating later

In the repo, open the file (e.g. `js/work.js`), click the ✏️ pencil, edit, and click **Commit changes**. To add stills, open the `assets/stills` folder → **Add file → Upload files**. The site updates in about a minute.

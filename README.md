# TipAim · Next 36 landing page

TipAim explored how international students could compare academic programs and find guidance about studying in Canada. The page presents the idea through rotating study topics, mentor profiles and a team introduction.

## Walk through the prototype

From the repository root, serve the static site with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). Select **Meet the mentors** to jump to the mentor carousel, then use the navigation to inspect the team section. These sections explain the proposed service. The repository contains no searchable academic program database or booking engine.

## What controls the page

- [index.html](index.html) defines the sections, navigation anchors and three hero photographs.
- [main.js](main.js) cycles the hero images every two seconds and checks for the optional typed-text plugin. With reduced motion enabled at load, the first photo and static heading stay in place.
- [The assets folder](assets/) contains the theme scripts, styles and image files. Some plugins still load from an external CDN.

To check the fallback, block the typed-text plugin and reload. The heading should still mention studying in Canada. The contact area includes sample content and a historical form. Avoid submitting personal information. See the [license](LICENSE) for the repository terms.

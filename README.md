# TipAim · Can a student find a mentor without waiting for a slideshow?

**Next 36 · College planning concept**. A prospective international student may arrive with a question about a Canadian program. The landing page presents study topics, mentors and a team introduction.

| Visitor | Interaction to try | What should stay available |
| --- | --- | --- |
| Exploring the site | Watch the three hero photos change. | A direct route to the mentors |
| Using reduced motion | Reload with the preference enabled. | A static heading and the first photo |
| Missing the typing plugin | Block the plugin and refresh. | The study topic in plain text |

The mentor link is the most useful part of this test. A visitor with a clear goal should be able to skip the rotating introduction. The page is a concept demonstration, with no booking or search service.

<details>
<summary>View the original landing page and inspect its fallbacks</summary>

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

</details>

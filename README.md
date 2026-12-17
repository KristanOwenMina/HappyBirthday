# Digital letter

Open `index.html` in a browser. Flow: video → Click Me → loading → letter with music.

| To change | Where |
|---|---|
| Video | replace `assets/video/introduction.mp4` (H.264 MP4) |
| Music | replace `assets/audio/background-music.mp3` |
| Recipient's name | `CONFIG.name` in `js/script.js` |
| Letter text and your signature | the `<section>` blocks in `index.html` |
| Photos and captions | add `1.jpg`, `2.jpg` to `assets/images/memories/`; copy a `<figure>` for more |
| Index labels, icons, order | `data-title`, `data-icon` on each section |
| Loading length and messages | `CONFIG` in `js/script.js` |

The included video and music are short placeholders.
To share online, upload the whole folder to a static host such as Netlify or GitHub Pages.
Anyone with the link can see it, so consider that before adding private photos.

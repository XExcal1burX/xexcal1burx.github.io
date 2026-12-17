# XExc4l1burX

My personal website, made with HTML, CSS, JavaScript and Rust.

| File | What it does |
| --- | --- |
| `index.html` | Page structure and city background |
| `css/style.css` | All the styling |
| `js/settings.js` | All the text, links and settings, edit this one to change the site |
| `js/main.js` | Builds the pages, clock, weather, Discord status and music player |
| `images/` | Song covers for the music player |
| `js/logic.js` | Connects the Rust code to the site |
| `js/logic-wasm.js` | The compiled Rust code, made automatically |
| `rust/` | Turns the weather data into the line on the Home page |

## Changing the site

After changing a CSS or JavaScript file, raise its `?v=` number in `index.html` so visitors get the new version.

The Rust code only needs rebuilding if you change it:

```
rustup target add wasm32-unknown-unknown
cd rust
cargo test
cargo run
```

`cargo run` updates `js/logic-wasm.js`.

## Licence

All rights reserved. This is not open source, so please don't copy, reupload or reuse any of it. See [LICENSE](LICENSE).

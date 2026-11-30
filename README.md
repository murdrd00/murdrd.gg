# murdrd.gg: Things I've made

My portfolio site: a main page and a page for each project.

![The main page](docs/home.png)

Click around: the DGG page does emote combos, Clawd runs on the Touch Bar, and the Black Ops page takes hits.

## Credits

The DGG pages are about unofficial fan apps, not affiliated with destiny.gg. Emotes are from destiny.gg, and screenshots of the apps are staged with sample chat and viewer counts.

Clawd's frames are drawn by [Touchbar Claude](https://github.com/murdrd00/touchbar-claude), which is based on [nokzon/touchbar-claude](https://github.com/nokzon/touchbar-claude).

Not affiliated with Activision. Call of Duty screenshots and artwork belong to their owners.

## Development

`index.html` is the whole site, with everything inside it. Don't edit it by hand: projects and text are in `projects.py`, the design is in `template.html`, and this rebuilds it (needs `cwebp`):

```bash
python3 build.py
```

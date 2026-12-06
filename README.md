# murdrd.gg: Projects

My portfolio site: a main page and a page for each project.

![The main page](docs/home.png)

Click around: the app page does emote combos, Clawd runs on the Touch Bar.

## Credits

The app pages are about unofficial fan apps, not affiliated with destiny.gg. Emotes are from destiny.gg, and screenshots of the apps are staged with sample chat and viewer counts.

Clawd's frames are drawn by [Touchbar Claude](https://github.com/murdrd00/touchbar-claude), which is based on [nokzon/touchbar-claude](https://github.com/nokzon/touchbar-claude).

## The app demos

`sim.js` and `sim.css` are tap-around copies of the Apple TV, iPhone and Mac apps, sharing one made-up chat. They don't talk to destiny.gg; emotes in the drawer beyond the built-in few load from its CDN.

## Live stats

RuneScape numbers come straight from Wise Old Man in the browser. Steam can't be asked that way, so `.github/workflows/site.yml` runs `tools/stats.py` every half hour and publishes the answer as `stats.json`. GitHub pauses schedules in repos with no commits for 60 days; re-enable it under Actions.

## Development

`index.html` is the whole site, with everything inside it. Don't edit it by hand: projects and text are in `projects.py`, the design is in `template.html`, and this rebuilds it (needs `cwebp`):

```bash
python3 build.py
```

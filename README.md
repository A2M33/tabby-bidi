# tabby-bidi

Persian, Arabic and Hebrew in [Tabby](https://github.com/Eugeny/tabby). Letters join, words read right to left, and file paths stay in one piece.

| Tabby | with tabby-bidi |
|---|---|
| ![dir output in Tabby: Persian file names with letters apart and words backwards](https://raw.githubusercontent.com/A2M33/tabby-bidi/main/docs/before.png) | ![The same output with the plugin: joined letters in right-to-left order](https://raw.githubusercontent.com/A2M33/tabby-bidi/main/docs/after.png) |

Tabby draws text with xterm.js, and xterm.js has no right-to-left support ([xtermjs/xterm.js#701](https://github.com/xtermjs/xterm.js/issues/701)). This plugin loads [xterm-addon-bidi](https://github.com/A2M33/xterm-addon-bidi) into every terminal tab. The terminal buffer stays as the program wrote it, so copy and paste give you the original text.

## Install

In Tabby, open **Settings > Plugins**, search for `bidi` and click **Get**. Restart Tabby.

## Settings

Add a `bidi` section to Tabby's `config.yaml` (**Settings > Config file**) to change the defaults:

```yaml
bidi:
  enabled: true      # false turns the plugin off
  direction: auto    # auto, ltr or rtl: paragraph direction of each line
  reorder: auto      # auto, always or never
```

`reorder: auto` reorders plain shell output. Full-screen programs such as Claude Code and editors use the alternate screen and lay out their own right-to-left text, so there the plugin only joins letters. A program can switch this itself with BDSM (`CSI 8 h` / `CSI 8 l`).

## Works with

- Tabby 1.0.238 (xterm.js 5.5) and the current development build (xterm.js 6.0)
- The WebGL renderer, Tabby's default. With WebGL turned off, Tabby 1.0.238 switches to the canvas renderer, and the addon does not support that one yet.

## Build

```sh
npm install
npm run build
npm test
```

To try a local build, start Tabby with `TABBY_PLUGINS` pointing at this folder. On Windows, leave out the drive letter, because Tabby splits the variable on `:`:

```sh
TABBY_PLUGINS='\path\to\tabby-bidi' Tabby.exe
```

## License

MIT

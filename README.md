# Clover's C libraries

The third-party C libraries included in [Clover](https://github.com/clover-notebook/IDE_website), the C IDE that runs in the browser. They are kept here so that Clover's own repository stays small. Clover downloads them before a build, always from one fixed commit, and checks every file against [libraries.json](libraries.json).

| Folder | Library | Version | License |
| --- | --- | --- | --- |
| [cjson](cjson/) | [cJSON](https://github.com/DaveGamble/cJSON) | 1.7.19 | MIT |
| [kann](kann/) | [KANN](https://github.com/attractivechaos/kann) | r557 | MIT |
| [kissfft](kissfft/) | [KISS FFT](https://github.com/mborgerding/kissfft) | 131.1.0 | BSD-3-Clause |
| [microui](microui/) | [microui](https://github.com/rxi/microui) | 2.02 | MIT |
| [miniaudio](miniaudio/) | [miniaudio](https://github.com/mackron/miniaudio) | 0.11.26 | Public domain or MIT-0 |
| [raymath](raymath/) | [raymath](https://github.com/raysan5/raylib) | 2.0, from raylib 5.5 | zlib |
| [sqlite](sqlite/) | [SQLite](https://sqlite.org) | 3.55.0 | Public domain |
| [stb](stb/) | [stb_ds, stb_image, stb_image_resize2, stb_image_write](https://github.com/nothings/stb) | 0.98, 2.30, 2.18, 1.16 | MIT or public domain |
| [tinysoundfont](tinysoundfont/) | [TinySoundFont, TinyMidiLoader](https://github.com/schellingb/TinySoundFont) | 0.9, 0.7 | MIT (tsf.h), zlib (tml.h) |
| [unity](unity/) | [Unity](https://github.com/ThrowTheSwitch/Unity) | 2.7.2 | MIT |

Each folder contains the unchanged source and its license. Trailing spaces were removed from `stb_ds.h`.

## Add or update a library

1. Put its files in a folder, together with its license. The license must be permissive enough for an MIT project.
2. Update its entry in `libraries.json` and the table above.
3. Run `node update.mjs` to write the checksums, then commit and push. It prints the checksum of the list.
4. In Clover, change the commit and the checksum in `scripts/libraries.mjs`. Older versions of Clover keep using the files they were made for.

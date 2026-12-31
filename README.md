# Clover's C libraries

The third-party C and C++ libraries included in [Clover](https://github.com/clover-notebook/website-ide), the C and C++ IDE that runs in the browser, with every version from C90 to C23 and from C++98 to C++26. They are kept here so that Clover's own repository stays small. Clover downloads them before a build, always from one fixed commit, and checks every file against [libraries.json](libraries.json).

| Folder | Library | Version | License |
| --- | --- | --- | --- |
| [chipmunk](chipmunk/) | [Chipmunk2D](https://github.com/slembcke/Chipmunk2D) | 7.0.3 | MIT |
| [cjson](cjson/) | [cJSON](https://github.com/DaveGamble/cJSON) | 1.7.19 | MIT |
| [doctest](doctest/) | [doctest](https://github.com/doctest/doctest) | 2.5.3 | MIT |
| [eigen](eigen/) | [Eigen](https://gitlab.com/libeigen/eigen) | 5.0.1 | MPL-2.0 |
| [fastnoiselite](fastnoiselite/) | [FastNoise Lite](https://github.com/Auburn/FastNoiseLite) | 1.1.1 | MIT |
| [fmt](fmt/) | [{fmt}](https://github.com/fmtlib/fmt) | 12.2.1 | MIT |
| [glm](glm/) | [GLM](https://github.com/g-truc/glm) | 1.0.3 | MIT |
| [json](json/) | [JSON for Modern C++](https://github.com/nlohmann/json) | 3.12.0 | MIT |
| [kann](kann/) | [KANN](https://github.com/attractivechaos/kann) | r557 | MIT |
| [kissfft](kissfft/) | [KISS FFT](https://github.com/mborgerding/kissfft) | 131.1.0 | BSD-3-Clause |
| [libtommath](libtommath/) | [LibTomMath](https://github.com/libtom/libtommath) | 1.3.0 | Unlicense |
| [magic_enum](magic_enum/) | [Magic Enum](https://github.com/Neargye/magic_enum) | 0.10.0 | MIT |
| [microui](microui/) | [microui](https://github.com/rxi/microui) | 2.02 | MIT |
| [miniaudio](miniaudio/) | [miniaudio](https://github.com/mackron/miniaudio) | 0.11.26 | Public domain or MIT-0 |
| [miniz](miniz/) | [miniz](https://github.com/richgel999/miniz) | 3.1.2 | MIT |
| [monocypher](monocypher/) | [Monocypher](https://github.com/LoupVaillant/Monocypher) | 4.0.3 | BSD-2-Clause or CC0-1.0 |
| [nanosvg](nanosvg/) | [NanoSVG](https://github.com/memononen/nanosvg) | 2026-07-10 | zlib |
| [qrcodegen](qrcodegen/) | [QR Code generator](https://github.com/nayuki/QR-Code-generator) | 1.8.0 | MIT |
| [raymath](raymath/) | [raymath](https://github.com/raysan5/raylib) | 2.0, from raylib 5.5 | zlib |
| [sqlite](sqlite/) | [SQLite](https://sqlite.org) | 3.55.0 | Public domain |
| [stb](stb/) | [stb_ds, stb_image, stb_image_resize2, stb_image_write](https://github.com/nothings/stb) | 0.98, 2.30, 2.18, 1.16 | MIT or public domain |
| [tinyexpr](tinyexpr/) | [TinyExpr](https://github.com/codeplea/tinyexpr) | 1.1.1 | zlib |
| [tinysoundfont](tinysoundfont/) | [TinySoundFont, TinyMidiLoader](https://github.com/schellingb/TinySoundFont) | 0.9, 0.7 | MIT (tsf.h), zlib (tml.h) |
| [tomlplusplus](tomlplusplus/) | [toml++](https://github.com/marzer/tomlplusplus) | 3.5.3 | MIT |
| [tzdata](tzdata/) | [Time zone database](https://www.iana.org/time-zones), for `<chrono>` in C++ | 2026f | Public domain |
| [unity](unity/) | [Unity](https://github.com/ThrowTheSwitch/Unity) | 2.7.2 | MIT |
| [utf8proc](utf8proc/) | [utf8proc](https://github.com/JuliaStrings/utf8proc) | 2.12.0 | MIT |
| [uthash](uthash/) | [uthash](https://github.com/troydhanson/uthash) | 2.4.0 | BSD-1-Clause |

Each folder contains the unchanged source and its license. Trailing spaces were removed from `stb_ds.h`. Libraries with a lot of small files, Chipmunk2D, Eigen, GLM and LibTomMath, are one ZIP file each, with their sources as they are and without tests and tools, so that a build downloads one file instead of hundreds. The license of `qrcodegen` is at the top of its files. The file in `tzdata` comes from the Python package [tzdata](https://pypi.org/project/tzdata/) 2026.6.

The libraries made for Clover Notebook, such as `plot.h`, are in [clover-libraries](https://github.com/clover-notebook/clover-libraries). The [library documentation](docs/README.md) lists where to find the functions of all of them.

## Add or update a library

1. Put its files in a folder, together with its license. The license must be permissive enough for an MIT project.
2. Update its entry in `libraries.json` and the table above.
3. Run `node update.mjs` to write the checksums, then commit and push. It prints the checksum of the list.
4. Link its documentation in [docs/README.md](docs/README.md).
5. In Clover, change the commit and the checksum in `scripts/libraries.mjs`. Older versions of Clover keep using the files they were made for.

## Parameters of other libraries

[signatures](signatures/) lists the parameters of functions from libraries that Clover cannot compile itself, such as MPFR, GMP, zlib, curl, OpenSSL, SDL2, OpenGL and POSIX. Clover downloads the list of a library when a file includes its header, and shows the parameters in the editor. The lists hold names and types only, no code from these libraries.

[signatures.mjs](signatures.mjs) makes them from the headers of Ubuntu 24.04 packages. For MPFR and GMP it takes the names from their manuals, because their headers leave them out. To add a library, add its packages and headers there, run it as its first lines explain, then continue with step 3 above.

## Documentation

The pages in [docs](docs/README.md) are plain Markdown with relative links, so GitHub Pages can publish the folder later. `docs/clover/` describes what Clover's small versions of raylib and SDL support. Their code is in [Clover's repository](https://github.com/clover-notebook/website-ide/tree/main/src/headers). When a function changes there, update its page here. The other pages in that folder only point to [clover-libraries](https://github.com/clover-notebook/clover-libraries), because older versions of Clover link to them.

The pictures in `docs/images/` are what Clover shows for the code beside them, once in the Light and once in the Dark theme where the colors differ. Clover does not download them. When you change such code, take its picture again.

Clover links to these pages by their file names. Before you rename or move one, change `src/documentation.ts` in Clover.

# Library documentation

Where to find every function of the libraries in [Clover](https://ide.clover-notebook.net/), the C and C++ IDE that runs in the browser, with every version from C90 to C23 and from C++98 to C++26. The **Libraries** panel in Clover links to the same pages.

## Libraries made for Clover Notebook

They also work in every other C and C++ program. Their code, their documentation and how to import them are in [clover-libraries](https://github.com/clover-notebook/clover-libraries).

| Header | What it is for |
| --- | --- |
| [plot.h](https://github.com/clover-notebook/clover-libraries/blob/main/plot/README.md) | Line plots, bar charts, histograms and heatmaps |
| [stats.h](https://github.com/clover-notebook/clover-libraries/blob/main/stats/README.md) | Mean, range, variance and standard deviation of a stream of numbers |
| [picture.h](https://github.com/clover-notebook/clover-libraries/blob/main/picture/README.md) | Shows pixels as a picture |
| [sound.h](https://github.com/clover-notebook/clover-libraries/blob/main/sound/README.md) | Plays the samples a program computes |
| [soundfont.h](https://github.com/clover-notebook/clover-libraries/blob/main/soundfont/README.md) | Instruments and drums for TinySoundFont |
| [microui_raylib.h](https://github.com/clover-notebook/clover-libraries/blob/main/microui_raylib/README.md) | Shows microui's buttons and sliders in a raylib window |

Clover also has its own small versions of two well-known libraries, for programs that run in the browser. They support only part of the original, so check these lists first. In other programs, use the original libraries.

| Header | What works in Clover | Official documentation |
| --- | --- | --- |
| raylib.h | [Supported functions](clover/raylib.md) | [raylib cheatsheet](https://www.raylib.com/cheatsheet/cheatsheet.html) |
| SDL3/SDL.h | [Supported functions](clover/sdl.md) | [SDL 3 quick reference](https://wiki.libsdl.org/SDL3/QuickReference) |

## Third-party libraries

Some authors document their functions only in the header itself. For those, the link opens the exact version that Clover uses.

| Header | All functions | Guide |
| --- | --- | --- |
| chipmunk/chipmunk.h | [Chipmunk2D reference](https://chipmunk-physics.net/release/ChipmunkLatest-API-Reference/) | [Manual](https://chipmunk-physics.net/release/ChipmunkLatest-Docs/) |
| cJSON.h | [cJSON.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/cjson/cJSON.h) | [README](https://github.com/DaveGamble/cJSON#usage) |
| doctest/doctest.h | [Assertions reference](https://github.com/doctest/doctest/blob/master/doc/markdown/assertions.md) | [Tutorial](https://github.com/doctest/doctest/blob/master/doc/markdown/tutorial.md) |
| Eigen/Dense | [Quick reference](https://libeigen.gitlab.io/eigen/docs-nightly/group__QuickRefPage.html) | [Getting started](https://libeigen.gitlab.io/eigen/docs-nightly/GettingStarted.html) |
| FastNoiseLite.h | [FastNoiseLite.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/fastnoiselite/FastNoiseLite.h) | [Documentation](https://github.com/Auburn/FastNoiseLite/wiki/Documentation) |
| fmt/format.h | [API reference](https://fmt.dev/latest/api/) | [Format strings](https://fmt.dev/latest/syntax/) |
| glm/glm.hpp | [API reference](https://glm.g-truc.net/0.9.9/api/) | [Manual](https://github.com/g-truc/glm/blob/master/manual.md) |
| kann.h | [kann.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/kann/kann.h), [kautodiff.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/kann/kautodiff.h) | [README](https://github.com/attractivechaos/kann) |
| kiss_fft.h | [kiss_fft.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/kissfft/kiss_fft.h) | [README](https://github.com/mborgerding/kissfft) |
| kiss_fftr.h | [kiss_fftr.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/kissfft/kiss_fftr.h) | [README](https://github.com/mborgerding/kissfft) |
| magic_enum/magic_enum.hpp | [Reference](https://github.com/Neargye/magic_enum/blob/master/doc/reference.md) | [README](https://github.com/Neargye/magic_enum#readme) |
| microui.h | [microui.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/microui/microui.h) | [Usage](https://github.com/rxi/microui/blob/master/doc/usage.md) |
| miniaudio.h | [Programming manual](https://miniaud.io/docs/manual/) | |
| miniz.h | [miniz.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/miniz/miniz.h), [miniz_zip.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/miniz/miniz_zip.h) | [README](https://github.com/richgel999/miniz#readme) |
| monocypher.h | [Manual](https://monocypher.org/manual/) | |
| nanosvg.h | [nanosvg.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/nanosvg/nanosvg.h), [nanosvgrast.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/nanosvg/nanosvgrast.h) | [README](https://github.com/memononen/nanosvg#readme) |
| nlohmann/json.hpp | [API reference](https://json.nlohmann.me/api/basic_json/) | [Introduction](https://json.nlohmann.me/features/) |
| qrcodegen.h | [qrcodegen.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/qrcodegen/qrcodegen.h) | [QR Code generator](https://www.nayuki.io/page/qr-code-generator-library) |
| raymath.h | [raymath cheatsheet](https://www.raylib.com/cheatsheet/raymath_cheatsheet.html) | |
| sqlite3.h | [List of SQLite functions](https://sqlite.org/c3ref/funclist.html) | [Introduction](https://sqlite.org/cintro.html) |
| stb_ds.h | [stb_ds.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_ds.h) | [stb_ds page](http://nothings.org/stb_ds/) |
| stb_image.h | [stb_image.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_image.h) | |
| stb_image_resize2.h | [stb_image_resize2.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_image_resize2.h) | |
| stb_image_write.h | [stb_image_write.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_image_write.h) | |
| tinyexpr.h | [tinyexpr.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/tinyexpr/tinyexpr.h) | [README](https://github.com/codeplea/tinyexpr#readme) |
| tml.h | [tml.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/tinysoundfont/tml.h) | |
| toml++/toml.hpp | [API reference](https://marzer.github.io/tomlplusplus/) | [Examples](https://marzer.github.io/tomlplusplus/#mainpage-example) |
| tommath.h | [Manual](https://github.com/libtom/libtommath/blob/v1.3.0/doc/bn.tex) | |
| tsf.h | [tsf.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/tinysoundfont/tsf.h) | [README](https://github.com/schellingb/TinySoundFont) |
| unity.h | [Assertions reference](https://github.com/ThrowTheSwitch/Unity/blob/master/docs/UnityAssertionsReference.md) | [Getting started](https://github.com/ThrowTheSwitch/Unity/blob/master/docs/UnityGettingStartedGuide.md) |
| utarray.h | [Dynamic arrays](https://troydhanson.github.io/uthash/utarray.html) | |
| utf8proc.h | [API reference](https://juliastrings.github.io/utf8proc/doc/) | |
| uthash.h | [User guide](https://troydhanson.github.io/uthash/userguide.html) | |
| utlist.h | [Linked lists](https://troydhanson.github.io/uthash/utlist.html) | |

miniaudio has no finished list of functions yet, so its manual is the best overview.

## Standard C

The ISO C standard is not free to read online. These links open [cppreference](https://en.cppreference.com/w/c/header.html), the usual reference, with one page for each header. The list has the headers of every version, from C90 to C23. Each page says which version added what.

[assert.h](https://en.cppreference.com/c/header/assert),
[complex.h](https://en.cppreference.com/c/header/complex),
[ctype.h](https://en.cppreference.com/c/header/ctype),
[errno.h](https://en.cppreference.com/c/header/errno),
[fenv.h](https://en.cppreference.com/c/header/fenv),
[float.h](https://en.cppreference.com/c/header/float),
[inttypes.h](https://en.cppreference.com/c/header/inttypes),
[iso646.h](https://en.cppreference.com/c/header/iso646),
[limits.h](https://en.cppreference.com/c/header/limits),
[locale.h](https://en.cppreference.com/c/header/locale),
[math.h](https://en.cppreference.com/c/header/math),
[setjmp.h](https://en.cppreference.com/c/header/setjmp),
[signal.h](https://en.cppreference.com/c/header/signal),
[stdalign.h](https://en.cppreference.com/c/header/stdalign),
[stdarg.h](https://en.cppreference.com/c/header/stdarg),
[stdatomic.h](https://en.cppreference.com/c/header/stdatomic),
[stdbit.h](https://en.cppreference.com/c/header/stdbit),
[stdbool.h](https://en.cppreference.com/c/header/stdbool),
[stdckdint.h](https://en.cppreference.com/c/header/stdckdint),
[stddef.h](https://en.cppreference.com/c/header/stddef),
[stdint.h](https://en.cppreference.com/c/header/stdint),
[stdio.h](https://en.cppreference.com/c/header/stdio),
[stdlib.h](https://en.cppreference.com/c/header/stdlib),
[stdnoreturn.h](https://en.cppreference.com/c/header/stdnoreturn),
[string.h](https://en.cppreference.com/c/header/string),
[tgmath.h](https://en.cppreference.com/c/header/tgmath),
[threads.h](https://en.cppreference.com/c/header/threads),
[time.h](https://en.cppreference.com/c/header/time),
[uchar.h](https://en.cppreference.com/c/header/uchar),
[wchar.h](https://en.cppreference.com/c/header/wchar),
[wctype.h](https://en.cppreference.com/c/header/wctype).

# Library documentation

Where to find every function of the libraries in [Clover](https://clover-notebook.github.io/IDE_website/), the C IDE that runs in the browser. The **Libraries** panel in Clover links to the same pages.

## Clover's own libraries

| Header | What it is for |
| --- | --- |
| [plot.h](clover/plot.md) | Line plots, bar charts, histograms and heatmaps |
| [stats.h](clover/stats.md) | Mean, range, variance and standard deviation of a stream of numbers |
| [picture.h](clover/picture.md) | Shows pixels as a picture |
| [sound.h](clover/sound.md) | Plays the samples a program computes |
| [soundfont.h](clover/soundfont.md) | Instruments and drums for TinySoundFont |
| [microui_raylib.h](clover/microui-raylib.md) | Shows microui's buttons and sliders in a raylib window |

<a href="clover/plot.md"><picture><source media="(prefers-color-scheme: dark)" srcset="images/plot-wave-dark.webp"><img src="images/plot-wave-light.webp" height="120" alt="A line plot made with plot.h"></picture></a>
<a href="clover/plot.md"><picture><source media="(prefers-color-scheme: dark)" srcset="images/plot-heatmap-dark.webp"><img src="images/plot-heatmap-light.webp" height="120" alt="A heatmap made with plot.h"></picture></a>
<a href="clover/microui-raylib.md"><img src="images/microui.webp" height="120" alt="A window made with microui_raylib.h"></a>

Clover also has its own small versions of two well-known libraries. They support only part of the original, so check these lists first.

| Header | What works in Clover | Official documentation |
| --- | --- | --- |
| raylib.h | [Supported functions](clover/raylib.md) | [raylib cheatsheet](https://www.raylib.com/cheatsheet/cheatsheet.html) |
| SDL3/SDL.h | [Supported functions](clover/sdl.md) | [SDL 3 quick reference](https://wiki.libsdl.org/SDL3/QuickReference) |

## Third-party libraries

Some authors document their functions only in the header itself. For those, the link opens the exact version that Clover uses.

| Header | All functions | Guide |
| --- | --- | --- |
| cJSON.h | [cJSON.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/cjson/cJSON.h) | [README](https://github.com/DaveGamble/cJSON#usage) |
| kann.h | [kann.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/kann/kann.h), [kautodiff.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/kann/kautodiff.h) | [README](https://github.com/attractivechaos/kann) |
| kiss_fft.h | [kiss_fft.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/kissfft/kiss_fft.h) | [README](https://github.com/mborgerding/kissfft) |
| kiss_fftr.h | [kiss_fftr.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/kissfft/kiss_fftr.h) | [README](https://github.com/mborgerding/kissfft) |
| microui.h | [microui.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/microui/microui.h) | [Usage](https://github.com/rxi/microui/blob/master/doc/usage.md) |
| miniaudio.h | [Programming manual](https://miniaud.io/docs/manual/) | |
| raymath.h | [raymath cheatsheet](https://www.raylib.com/cheatsheet/raymath_cheatsheet.html) | |
| sqlite3.h | [List of SQLite functions](https://sqlite.org/c3ref/funclist.html) | [Introduction](https://sqlite.org/cintro.html) |
| stb_ds.h | [stb_ds.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_ds.h) | [stb_ds page](http://nothings.org/stb_ds/) |
| stb_image.h | [stb_image.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_image.h) | |
| stb_image_resize2.h | [stb_image_resize2.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_image_resize2.h) | |
| stb_image_write.h | [stb_image_write.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_image_write.h) | |
| tml.h | [tml.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/tinysoundfont/tml.h) | |
| tsf.h | [tsf.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/tinysoundfont/tsf.h) | [README](https://github.com/schellingb/TinySoundFont) |
| unity.h | [Assertions reference](https://github.com/ThrowTheSwitch/Unity/blob/master/docs/UnityAssertionsReference.md) | [Getting started](https://github.com/ThrowTheSwitch/Unity/blob/master/docs/UnityGettingStartedGuide.md) |

miniaudio has no finished list of functions yet, so its manual is the best overview.

## Standard C

The ISO C standard is not free to read online. These links open [cppreference](https://en.cppreference.com/w/c/header.html), the usual reference, with one page for each header.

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

# picture.h: show pictures

Clover Picture shows pixels from a program's memory as a picture. It appears beside the terminal, or below the notebook cell that made it, and can be saved as a PNG file.

```c
#include "picture.h"
```

## All functions

| Function | What it does |
| --- | --- |
| [`show_picture`](#show_picture) | Shows a picture |

## Example

```c
#include "picture.h"

int main(void) {
    static unsigned char pixels[128 * 256 * 3];
    unsigned char *p = pixels;
    for (int y = 0; y < 128; y++)
        for (int x = 0; x < 256; x++) {
            *p++ = x;        /* red */
            *p++ = y * 2;    /* green */
            *p++ = 160;      /* blue */
        }
    show_picture("Gradient", pixels, 256, 128, 3);
    return 0;
}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/picture-dark.webp">
  <img src="../images/picture-light.webp" width="394" alt="The gradient in Clover, with its title, its size and a button to save it">
</picture>

## show_picture

```c
void show_picture(const char *title, const unsigned char *pixels,
                  int width, int height, int channels);
```

| Argument | Meaning |
| --- | --- |
| `title` | The name of the picture, or `NULL` |
| `pixels` | `width` × `height` × `channels` bytes, row by row from the top left, with no gap between rows |
| `width`, `height` | The size in pixels, from 1 to 4096 each |
| `channels` | How many bytes each pixel has |

| `channels` | Bytes of a pixel |
| --- | --- |
| 1 | gray |
| 2 | gray, alpha |
| 3 | red, green, blue |
| 4 | red, green, blue, alpha |

Alpha is the opacity: 0 is transparent and 255 is solid.

Clover copies the pixels, so you can change or free them afterwards. The layout is the one that `stbi_load` from [stb_image.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/stb/stb_image.h) returns, so a loaded photo can be shown directly.

## Limits

- 24 pictures in one cell or program. For an animation, use [raylib.h](raylib.md) or [SDL3/SDL.h](sdl.md).
- 32 MiB for all pictures of one run, measured after PNG compression.

A wrong size, a wrong number of channels or a pointer without enough data stops the program with a message.

## Header

[picture.h](https://github.com/clover-notebook/IDE_website/blob/main/src/headers/picture.h). Clover shows the picture, so programs that use this header only run in Clover for now.

# sound.h: play sounds

Clover Sound adds a sound from a program's memory, with a player beside the terminal or below the notebook cell that made it. It can be saved as a WAV file.

```c
#include "sound.h"
```

## All functions

| Function | What it does |
| --- | --- |
| [`play_sound`](#play_sound) | Adds a sound with a player |

## Example

```c
#include <math.h>
#include "sound.h"

#define RATE 44100

int main(void) {
    static float samples[RATE];
    for (int i = 0; i < RATE; i++) {
        double t = i / (double)RATE;
        samples[i] = 0.4 * sin(2 * 3.14159265 * 440 * t) * exp(-3 * t);
    }
    play_sound("A4", samples, RATE, 1, RATE);
    return 0;
}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/sound-dark.webp">
  <img src="../images/sound-light.webp" width="394" alt="The sound in Clover: a player with its title and a button to save it">
</picture>

To see a sound, draw some of its samples with [plot.h](plot.md). These are its first 20 milliseconds:

```c
plot_chart("A4", "milliseconds", NULL);
for (int i = 0; i < RATE / 50; i++) {
    double t = i / (double)RATE;
    plot("Samples", 1000 * t, 0.4 * sin(2 * 3.14159265 * 440 * t) * exp(-3 * t));
}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/sound-samples-dark.webp">
  <img src="../images/sound-samples-light.webp" width="650" alt="Even waves that slowly get smaller">
</picture>

## play_sound

```c
void play_sound(const char *title, const float *samples,
                int frames, int channels, int rate);
```

| Argument | Meaning |
| --- | --- |
| `title` | The name of the sound, or `NULL` |
| `samples` | `frames` × `channels` values from -1 to 1. Louder values are cut to that range, and NaN is silent. |
| `frames` | The length. One frame has one value for each channel. |
| `channels` | 1 for mono or 2 for stereo. In stereo, left and right values alternate. |
| `rate` | Frames per second, from 3,000 to 192,000. 44100 is usual. |

The program does not wait for the sound to finish. Clover copies the samples, so you can change or free them afterwards. The first sound starts by itself if the browser allows it. Use the player for the others.

## Limits

- 24 sounds in one cell or program.
- 64 MiB for all sounds of one run, stored with 2 bytes per value. That is about 12 minutes of mono sound at 44,100 frames per second.
- Sounds are not saved in a notebook. Run the cell again after a reload.

A wrong argument stops the program with a message.

## Header

[sound.h](https://github.com/clover-notebook/website-IDE/blob/main/src/headers/sound.h). Clover plays the sound, so programs that use this header only run in Clover for now.

To play instruments, see [soundfont.h](soundfont.md).

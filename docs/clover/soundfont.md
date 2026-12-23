# soundfont.h: built-in instruments

Clover SoundFont gives [TinySoundFont](https://github.com/schellingb/TinySoundFont) a set of instruments, so a program can play music without a SoundFont file. It has 16 synthesized sounds, shared by the 128 General MIDI programs, and a drum kit.

```c
#include "soundfont.h"   /* also includes tsf.h */
```

## All functions

| Function | What it does |
| --- | --- |
| [`tsf_load_clover`](#tsf_load_clover) | Creates the instruments |

To choose instruments, play notes and compute the sound, use the functions of TinySoundFont. They are described in [tsf.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/tinysoundfont/tsf.h).

## Example

```c
#include "sound.h"
#include "soundfont.h"

#define RATE 44100

int main(void) {
    static float song[RATE * 2 * 2];             /* 2 seconds in stereo */
    int notes[] = {60, 64, 67, 72};              /* middle C is 60 */
    tsf *band = tsf_load_clover();
    if (!band) return 1;
    tsf_set_output(band, TSF_STEREO_INTERLEAVED, RATE, -3);
    tsf_channel_set_presetnumber(band, 0, 0, 0); /* channel 0: piano */
    for (int i = 0; i < 4; i++) {
        tsf_channel_note_on(band, 0, notes[i], 0.8f);
        tsf_render_float(band, song + i * RATE, RATE / 2, 0);
    }
    play_sound("Chord", song, RATE * 2, 2, RATE);
    tsf_close(band);
    return 0;
}
```

## tsf_load_clover

```c
tsf *tsf_load_clover(void);
```

Returns the instruments, or `NULL` if memory runs out. Free them with `tsf_close`.

## Instruments

Programs are numbered from 0, in bank 0. The eight programs of a family share one sound.

| Programs | Sound | Programs | Sound |
| --- | --- | --- | --- |
| 0 to 7 | Piano | 64 to 71 | Reed |
| 8 to 15 | Bells | 72 to 79 | Pipe |
| 16 to 23 | Organ | 80 to 87 | Synth lead |
| 24 to 31 | Guitar | 88 to 95 | Synth pad |
| 32 to 39 | Bass | 96 to 103 | Synth effect |
| 40 to 47 | Strings | 104 to 111 | Plucked |
| 48 to 55 | Ensemble | 112 to 119 | Percussive |
| 56 to 63 | Brass | 120 to 127 | Sound effect |

## Drums

The drums are program 0 of bank 128. Choose them with `tsf_channel_set_bank_preset(band, 9, 128, 0)`. Each key is a different drum.

| Key | Drum | Key | Drum |
| --- | --- | --- | --- |
| 35, 36 | Kick | 43 | Low tom 2 |
| 37 | Side stick | 44 | Pedal hat |
| 38 | Snare | 45 | Middle tom |
| 39 | Clap | 46 | Open hat |
| 40 | Snare 2 | 47, 48 | Middle tom 2 |
| 41 | Low tom | 49 | Crash |
| 42 | Closed hat | 50 | High tom |

Keys 51 to 59 play cymbals, and 60 to 81 play percussion. Both change in pitch with the key.

## Header

[soundfont.h](https://github.com/clover-notebook/IDE_website/blob/main/src/headers/soundfont.h) and [soundfont.c](https://github.com/clover-notebook/IDE_website/blob/main/src/headers/soundfont.c). They are plain C and also work outside Clover, together with `tsf.h`. One of your files must then define `TSF_IMPLEMENTATION` before it includes `tsf.h`. Clover does this for you.

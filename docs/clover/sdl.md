# SDL3/SDL.h: what Clover supports

Clover has its own small version of [SDL 3](https://www.libsdl.org), written for the browser. It opens one window, draws lines, points and rectangles, and reports Escape as a quit event. **Only the names on this page work.** There are no textures, sounds, or keyboard and mouse events.

The names work as in SDL 3. Each one below links to its page in the official SDL documentation, which also describes many functions that Clover does not have.

```c
#include <SDL3/SDL.h>
```

## Example

```c
#include <SDL3/SDL.h>

int main(void) {
    SDL_Window *window;
    SDL_Renderer *renderer;
    if (!SDL_Init(SDL_INIT_VIDEO) ||
        !SDL_CreateWindowAndRenderer("Square", 480, 240, 0, &window, &renderer))
        return 1;
    bool playing = true;
    while (playing) {
        SDL_Event event;
        while (SDL_PollEvent(&event))
            if (event.type == SDL_EVENT_QUIT) playing = false;
        SDL_FRect square = {SDL_GetTicks() / 10 % 440, 100, 40, 40};
        SDL_SetRenderDrawColor(renderer, 18, 24, 35, 255);
        SDL_RenderClear(renderer);
        SDL_SetRenderDrawColor(renderer, 104, 232, 183, 255);
        SDL_RenderFillRect(renderer, &square);
        SDL_RenderPresent(renderer);
    }
    SDL_DestroyRenderer(renderer);
    SDL_DestroyWindow(window);
    SDL_Quit();
    return 0;
}
```

<img src="../images/sdl.webp" width="480" alt="A green square on a dark background">

## Start and end

| Function | What Clover does |
| --- | --- |
| [`SDL_Init`](https://wiki.libsdl.org/SDL3/SDL_Init) | Accepts only `SDL_INIT_VIDEO`, or 0 |
| [`SDL_Quit`](https://wiki.libsdl.org/SDL3/SDL_Quit) | Closes the window |
| [`SDL_GetError`](https://wiki.libsdl.org/SDL3/SDL_GetError) | Always returns the same text, which names Clover's limits |
| [`SDL_GetTicks`](https://wiki.libsdl.org/SDL3/SDL_GetTicks) | Returns the milliseconds since the program started |

## Window and renderer

| Function | What Clover does |
| --- | --- |
| [`SDL_CreateWindow`](https://wiki.libsdl.org/SDL3/SDL_CreateWindow) | Opens one window of up to 2560 × 1600 pixels. The flags must be 0. Returns `NULL` otherwise. |
| [`SDL_CreateRenderer`](https://wiki.libsdl.org/SDL3/SDL_CreateRenderer) | Makes the only renderer. The name must be `NULL`. |
| [`SDL_CreateWindowAndRenderer`](https://wiki.libsdl.org/SDL3/SDL_CreateWindowAndRenderer) | Does both, with the same limits |
| [`SDL_DestroyRenderer`](https://wiki.libsdl.org/SDL3/SDL_DestroyRenderer) | Ends the renderer |
| [`SDL_DestroyWindow`](https://wiki.libsdl.org/SDL3/SDL_DestroyWindow) | Closes the window and ends its renderer |

## Drawing

All of them return `false` when there is no open window. A frame can contain 30,000 drawing calls. `SDL_RenderRect` counts as 4.

| Function | What Clover does |
| --- | --- |
| [`SDL_SetRenderDrawColor`](https://wiki.libsdl.org/SDL3/SDL_SetRenderDrawColor) | Sets the color for what follows |
| [`SDL_RenderClear`](https://wiki.libsdl.org/SDL3/SDL_RenderClear) | Fills the window |
| [`SDL_RenderPoint`](https://wiki.libsdl.org/SDL3/SDL_RenderPoint) | Draws one pixel |
| [`SDL_RenderLine`](https://wiki.libsdl.org/SDL3/SDL_RenderLine) | Draws a line |
| [`SDL_RenderRect`](https://wiki.libsdl.org/SDL3/SDL_RenderRect) | Draws the outline of a rectangle, or of the window for `NULL` |
| [`SDL_RenderFillRect`](https://wiki.libsdl.org/SDL3/SDL_RenderFillRect) | Draws a filled rectangle, or fills the window for `NULL` |
| [`SDL_RenderPresent`](https://wiki.libsdl.org/SDL3/SDL_RenderPresent) | Shows the frame and waits for the next one, up to 60 per second |

For example, before `SDL_RenderPresent`:

```c
SDL_SetRenderDrawColor(renderer, 18, 24, 35, 255);
SDL_RenderClear(renderer);
SDL_SetRenderDrawColor(renderer, 104, 232, 183, 255);
SDL_RenderLine(renderer, 30, 110, 120, 40);
SDL_FRect outline = {180, 40, 100, 70}, filled = {330, 40, 100, 70};
SDL_RenderRect(renderer, &outline);
SDL_RenderFillRect(renderer, &filled);
for (int i = 0; i < 100; i++)
    SDL_RenderPoint(renderer, 480 + i % 10 * 9, 40 + i / 10 * 8);
```

<img src="../images/sdl-shapes.webp" width="600" alt="A line, the outline of a rectangle, a filled rectangle and a grid of points">

## Events

| Function | What Clover does |
| --- | --- |
| [`SDL_PollEvent`](https://wiki.libsdl.org/SDL3/SDL_PollEvent) | Gives one `SDL_EVENT_QUIT` when Escape is pressed. There are no other events. |

Click the picture first, so that it receives the Escape key. `SDL_Event` only has the field `type`.

## Types and constants

`SDL_Window`, `SDL_Renderer`, `SDL_Event`, `SDL_FRect`, `SDL_InitFlags`, `SDL_WindowFlags`, `Uint8`, `Uint32`, `Uint64`, `SDL_INIT_VIDEO` and `SDL_EVENT_QUIT`.

## Header

[SDL.h](https://github.com/clover-notebook/website-ide/blob/main/src/headers/SDL.h). A program that only uses these names should also build with the real SDL 3.

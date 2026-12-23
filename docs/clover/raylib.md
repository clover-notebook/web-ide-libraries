# raylib.h: what Clover supports

Clover has its own small version of [raylib](https://www.raylib.com), written for the browser. It covers simple 2D drawing, the mouse and the keyboard. **Only the names on this page work.** There are no textures, sounds, 3D, cameras, shaders or gamepads.

The names work as in raylib, so the [official cheatsheet](https://www.raylib.com/cheatsheet/cheatsheet.html) describes them too, along with many functions that Clover does not have.

```c
#include "raylib.h"
```

## Example

```c
#include "raylib.h"

int main(void) {
    InitWindow(480, 240, "Follow the mouse");
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground(RAYWHITE);
        DrawCircleV(GetMousePosition(), 20, IsMouseButtonDown(MOUSE_BUTTON_LEFT) ? RED : BLUE);
        DrawText("Esc to exit", 16, 16, 20, DARKGRAY);
        EndDrawing();
    }
    CloseWindow();
    return 0;
}
```

<img src="../images/raylib.webp" width="480" alt="A blue circle below the text Esc to exit">

## Window

| Function | What it does |
| --- | --- |
| `void InitWindow(int width, int height, const char *title)` | Opens the window, up to 2560 × 1600 pixels |
| `void CloseWindow(void)` | Closes the window |
| `bool WindowShouldClose(void)` | Tells whether Escape is held or the window was closed |
| `int GetScreenWidth(void)` | Returns the width of the window |
| `int GetScreenHeight(void)` | Returns the height of the window |

## Time

| Function | What it does |
| --- | --- |
| `void SetTargetFPS(int fps)` | Sets the highest number of frames per second, up to 120. It is 60 at first. |
| `float GetFrameTime(void)` | Returns the seconds the last frame took |
| `double GetTime(void)` | Returns the seconds since the program started |

## Drawing

Draw between `BeginDrawing` and `EndDrawing`. Positions are in pixels from the top left. A frame can contain 30,000 drawing calls.

| Function | What it does |
| --- | --- |
| `void BeginDrawing(void)` | Starts a frame |
| `void EndDrawing(void)` | Shows the frame, waits for the next one and reads the mouse and keyboard |
| `void ClearBackground(Color c)` | Fills the window with a color |
| `void DrawLine(int x, int y, int x2, int y2, Color c)` | Draws a line |
| `void DrawCircle(int x, int y, float r, Color c)` | Draws a filled circle around a point |
| `void DrawCircleV(Vector2 p, float r, Color c)` | The same, with the center as a `Vector2` |
| `void DrawRectangle(int x, int y, int w, int h, Color c)` | Draws a filled rectangle |
| `void DrawRectangleRec(Rectangle r, Color c)` | The same, from a `Rectangle` |
| `void DrawText(const char *s, int x, int y, int size, Color c)` | Draws one line of text |
| `int MeasureText(const char *text, int fontSize)` | Returns the width of a text in pixels |
| `void BeginScissorMode(int x, int y, int w, int h)` | Only draws inside this rectangle from now on |
| `void EndScissorMode(void)` | Draws everywhere again |

For example, between `BeginDrawing` and `EndDrawing`:

```c
ClearBackground(RAYWHITE);
DrawLine(30, 110, 110, 40, DARKBLUE);
DrawCircle(190, 75, 38, ORANGE);
DrawRectangle(265, 40, 80, 70, GREEN);
DrawText("Text", 385, 60, 28, PURPLE);
BeginScissorMode(495, 40, 80, 70); /* cuts off the circle */
DrawCircle(535, 110, 50, RED);
EndScissorMode();
```

<img src="../images/raylib-shapes.webp" width="600" alt="A line, a circle, a rectangle, the word Text and a circle cut off by a scissor rectangle">

## Mouse

| Function | What it does |
| --- | --- |
| `int GetMouseX(void)` | Returns the horizontal position |
| `int GetMouseY(void)` | Returns the vertical position |
| `Vector2 GetMousePosition(void)` | Returns both |
| `bool IsMouseButtonDown(int button)` | Tells whether `MOUSE_BUTTON_LEFT` or `MOUSE_BUTTON_RIGHT` is held |
| `float GetMouseWheelMove(void)` | Returns how far the wheel turned since the last frame. Up is positive. |

## Keyboard

Click the picture first, so that it receives the keys.

| Function | What it does |
| --- | --- |
| `bool IsKeyDown(int key)` | Tells whether a key is held |
| `int GetCharPressed(void)` | Returns the next typed character as a Unicode number, or 0 if there is none left in this frame |

These keys have names: `KEY_SPACE`, `KEY_A`, `KEY_D`, `KEY_S`, `KEY_W`, `KEY_ESCAPE`, `KEY_ENTER`, `KEY_BACKSPACE`, `KEY_RIGHT`, `KEY_LEFT`, `KEY_DOWN`, `KEY_UP`, `KEY_LEFT_SHIFT`, `KEY_LEFT_CONTROL` and `KEY_LEFT_ALT`. For another letter or a digit, use its capital character, such as `IsKeyDown('R')`.

## Types

| Type | Fields |
| --- | --- |
| `Vector2` | `float x, y` |
| `Rectangle` | `float x, y, width, height` |
| `Color` | `unsigned char r, g, b, a` |

For vector, matrix and quaternion math, include `raymath.h`, which is complete. See its [cheatsheet](https://www.raylib.com/cheatsheet/raymath_cheatsheet.html).

## Colors

`LIGHTGRAY`, `GRAY`, `DARKGRAY`, `YELLOW`, `GOLD`, `ORANGE`, `PINK`, `RED`, `MAROON`, `GREEN`, `LIME`, `DARKGREEN`, `SKYBLUE`, `BLUE`, `DARKBLUE`, `PURPLE`, `VIOLET`, `DARKPURPLE`, `BEIGE`, `BROWN`, `DARKBROWN`, `WHITE`, `BLACK`, `BLANK` (transparent), `MAGENTA` and `RAYWHITE`. Make your own with `(Color){red, green, blue, alpha}`, each from 0 to 255.

<img src="../images/raylib-colors.webp" width="600" alt="The colors with their names">

<details>
<summary>The program that draws this picture</summary>

```c
#include "raylib.h"

#define C(color) {#color, color}

int main(void) {
    struct { const char *name; Color color; } colors[] = {
        C(LIGHTGRAY), C(GRAY), C(DARKGRAY), C(YELLOW), C(GOLD),
        C(ORANGE), C(PINK), C(RED), C(MAROON), C(GREEN),
        C(LIME), C(DARKGREEN), C(SKYBLUE), C(BLUE), C(DARKBLUE),
        C(PURPLE), C(VIOLET), C(DARKPURPLE), C(BEIGE), C(BROWN),
        C(DARKBROWN), C(WHITE), C(BLACK), C(MAGENTA), C(RAYWHITE)};
    InitWindow(600, 320, "Colors");
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground((Color){90, 94, 104, 255});
        for (int i = 0; i < 25; i++) {
            int x = i % 5 * 120, y = i / 5 * 64;
            DrawRectangle(x + 6, y + 6, 108, 34, colors[i].color);
            DrawText(colors[i].name, x + 6, y + 44, 13, WHITE);
        }
        EndDrawing();
    }
    CloseWindow();
    return 0;
}
```

</details>

## Header

[raylib.h](https://github.com/clover-notebook/website-ide/blob/main/src/headers/raylib.h). A program that only uses these names should also build with the real raylib.

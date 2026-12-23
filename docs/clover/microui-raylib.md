# microui_raylib.h: buttons and sliders in a raylib window

This header connects [microui](https://github.com/rxi/microui) to the [raylib window](raylib.md). It draws the interface and passes it the mouse, wheel and keyboard.

```c
#include "microui_raylib.h"   /* also includes microui.h and raylib.h */
```

## All functions

| Function | What it does |
| --- | --- |
| [`mu_raylib_init`](#mu_raylib_init) | Prepares microui. Call it once. |
| [`mu_raylib_input`](#mu_raylib_input) | Passes the mouse and keyboard to microui. Call it before `mu_begin`. |
| [`mu_raylib_draw`](#mu_raylib_draw) | Draws the interface. Call it after `mu_end`. |

The windows, buttons, sliders and text boxes themselves come from microui. Its [usage guide](https://github.com/rxi/microui/blob/master/doc/usage.md) explains them, and [microui.h](https://github.com/clover-notebook/web-ide-libraries/blob/main/microui/microui.h) lists them all.

## Example

```c
#include "microui_raylib.h"

int main(void) {
    static mu_Context ui;
    float size = 40;
    InitWindow(480, 240, "Circle");
    mu_raylib_init(&ui);
    while (!WindowShouldClose()) {
        mu_raylib_input(&ui);
        mu_begin(&ui);
        if (mu_begin_window(&ui, "Size", mu_rect(20, 20, 200, 100))) {
            mu_layout_row(&ui, 1, (int[]){-1}, 0);
            mu_slider(&ui, &size, 10, 100);
            if (mu_button(&ui, "Reset")) size = 40;
            mu_end_window(&ui);
        }
        mu_end(&ui);

        BeginDrawing();
        ClearBackground((Color){22, 24, 33, 255});
        DrawCircle(350, 120, size, GREEN);
        mu_raylib_draw(&ui);
        EndDrawing();
    }
    CloseWindow();
    return 0;
}
```

<img src="../images/microui.webp" width="480" alt="A window with a slider and a Reset button beside a green circle">

## mu_raylib_init

```c
void mu_raylib_init(mu_Context *ctx);
```

Call it once, instead of `mu_init`. It also sets the functions microui needs to measure text. `mu_Context` is large, so make it `static` or allocate it.

## mu_raylib_input

```c
void mu_raylib_input(mu_Context *ctx);
```

Call it once in each frame, before `mu_begin`. It passes on the mouse position, the left and right buttons, the wheel, typed text, Shift, Control, Alt, Backspace and Enter. A press reaches microui two frames late, so that a tap on a touch screen works like a click.

## mu_raylib_draw

```c
void mu_raylib_draw(mu_Context *ctx);
```

Call it after `mu_end`, between `BeginDrawing` and `EndDrawing`. What you draw before it appears behind the interface.

## Text size

`MU_RAYLIB_TEXT_SIZE` is the text height in pixels, 14.

## Header

[microui_raylib.h](https://github.com/clover-notebook/IDE_website/blob/main/src/headers/microui_raylib.h). It only calls functions that the real raylib also has, but it has not been tested with it.

# plot.h: charts

Clover Plot draws line plots, bar charts, histograms and heatmaps from a C program. They appear beside the terminal, or below the notebook cell that made them. Point at a chart to read its values, enlarge it or save it as a PNG file.

```c
#include "plot.h"
```

## All functions

| Function | What it does |
| --- | --- |
| [`plot`](#plot) | Adds a point to a line |
| [`plot_bar`](#plot_bar) | Sets one bar of a bar chart |
| [`plot_histogram`](#plot_histogram) | Adds a value to a histogram |
| [`plot_bins`](#plot_bins) | Chooses the number of histogram bins |
| [`plot_heatmap`](#plot_heatmap) | Shows a table of numbers as colors |
| [`plot_chart`](#plot_chart) | Starts a new chart with a title and axis names |

No function returns a value or needs cleaning up. Text is UTF-8.

## Example

```c
#include <math.h>
#include "plot.h"

int main(void) {
    plot_chart("Damped wave", "seconds", "height");
    for (int i = 0; i <= 200; ++i) {
        double x = i / 20.0;
        plot("Wave", x, exp(-x / 4) * cos(4 * x));
        plot("Limit", x, exp(-x / 4));
    }
    return 0;
}
```

## How charts are chosen

Data goes to the latest chart. Another kind of data starts another chart, so a `plot_bar` after a `plot_histogram` makes a second chart. To start another chart of the same kind, call `plot_chart`.

Points drawn with `plot` before any chart was started share one line plot without a title. In a notebook, every cell starts with no chart.

## plot

```c
void plot(const char *series, double x, double y);
```

Adds the point (`x`, `y`) to the line named `series`. The first point of a new name starts a line. Points are joined in the order you add them. A point with an infinite value or NaN is skipped.

## plot_bar

```c
void plot_bar(const char *series, const char *label, double value);
```

Sets the bar of `series` above `label`. Each series has its own color, and the bars of one label stand together. Setting the same bar again replaces its value. Values can be negative. An infinite value or NaN is skipped.

```c
plot_bar("January", "Paris", 5);
plot_bar("July", "Paris", 20);
plot_bar("January", "Oslo", -3);
plot_bar("July", "Oslo", 18);
```

## plot_histogram

```c
void plot_histogram(const char *series, double value);
```

Adds one value to a histogram, which counts how many values fall into each interval, called a bin. Call it once for each value. All series of a histogram share the same bins. An infinite value or NaN is skipped.

## plot_bins

```c
void plot_bins(int count);
```

Sets the number of bins, from 1 to 200. 0 lets Clover choose. It applies to the current histogram, or to the next one if there is none yet. `plot_chart` sets it back to 0, so call `plot_bins` after it.

## plot_heatmap

```c
void plot_heatmap(const char *name, const double *values, int rows, int columns);
```

Shows `rows` × `columns` numbers as colors, row by row from the top. `values` must hold all of them. Clover copies them, so you can reuse the array. An infinite value or NaN has no color. Every call makes a new chart.

```c
double table[2][3] = {{1, 2, 3}, {4, 5, 6}};
plot_heatmap("Table", &table[0][0], 2, 3);
```

## plot_chart

```c
void plot_chart(const char *title, const char *x_axis, const char *y_axis);
```

Starts a new chart. The next data decides its kind. Any argument can be `NULL` to leave that text out. A chart without data is not shown.

## Limits

| Limit | Value |
| --- | --- |
| Charts in one cell or program | 16 |
| Series in one chart | 16 |
| Points, bars and histogram values in one run | 20,000 |
| Heatmap values in one run | 65,536 |
| Labels in one bar chart | 200 |
| Length of a series name, label or heatmap name | 128 bytes, the rest is cut |
| Length of a title or axis name | 512 bytes, the rest is cut |

Going over a limit stops the program with a message that names it, except where the text is cut.

## Header

[plot.h](https://github.com/clover-notebook/IDE_website/blob/main/src/headers/plot.h). The drawing is done by Clover, so programs that use this header only run in Clover for now.

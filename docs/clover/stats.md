# stats.h: streaming statistics

Clover Stats computes the count, mean, minimum, maximum, variance and standard deviation of numbers as they arrive. It does not store the numbers, so it uses the same small amount of memory for ten values or ten million.

```c
#include "stats.h"
```

## All functions

| Name | What it does |
| --- | --- |
| [`Stats`](#stats) | The structure that holds the running results |
| [`stats_push`](#stats_push) | Adds a value |
| [`stats_mean`](#stats_mean) | Returns the mean |
| [`stats_variance`](#stats_variance) | Returns the population variance |
| [`stats_stddev`](#stats_stddev) | Returns the population standard deviation |

## Example

```c
#include <stdio.h>
#include "stats.h"

int main(void) {
    Stats s = {0};
    double scores[] = {2, 4, 4, 4, 5, 5, 7, 9};
    for (size_t i = 0; i < 8; ++i) stats_push(&s, scores[i]);
    printf("%zu values from %g to %g\n", s.count, s.min, s.max);
    printf("Mean %.2f, SD %.2f\n", stats_mean(&s), stats_stddev(&s));
    return 0;
}
```

It prints:

```text
8 values from 2 to 9
Mean 5.00, SD 2.00
```

The results are up to date after every value. With [plot.h](plot.md), you can watch the mean settle:

```c
Stats s = {0};
plot_chart("Mean of dice rolls", "rolls", NULL);
for (int roll = 1; roll <= 400; roll++) {
    stats_push(&s, rand() % 6 + 1);
    plot("Mean so far", roll, stats_mean(&s));
    plot("Expected", roll, 3.5);
}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/stats-mean-dark.webp">
  <img src="../images/stats-mean-light.webp" width="650" alt="The mean jumps at first and then settles near the expected 3.5">
</picture>

## Stats

```c
typedef struct Stats {
    size_t count;
    double mean, m2, min, max;
} Stats;
```

Always start with `Stats s = {0};`. Set it to `(Stats){0}` to start again.

| Field | Meaning |
| --- | --- |
| `count` | How many values were added |
| `min`, `max` | The smallest and largest value. Only meaningful when `count` is not 0. |
| `mean` | The mean so far. Prefer `stats_mean`, which also handles an empty `Stats`. |
| `m2` | The sum of squared distances from the mean, used for the variance |

Read the fields, but let `stats_push` change them.

## stats_push

```c
void stats_push(Stats *s, double value);
```

Adds one value. It uses Welford's method, which stays accurate when the values are large and close together. A NaN makes the mean and the variance NaN.

## stats_mean

```c
double stats_mean(const Stats *s);
```

Returns the mean, or NaN if no value was added.

## stats_variance

```c
double stats_variance(const Stats *s);
```

Returns the population variance, which divides by `count`, or NaN if no value was added. For the sample variance of at least two values, use `s.m2 / (s.count - 1)`.

## stats_stddev

```c
double stats_stddev(const Stats *s);
```

Returns the population standard deviation, the square root of `stats_variance`, or NaN if no value was added.

## Header

[stats.h](https://github.com/clover-notebook/website-ide/blob/main/src/headers/stats.h). It is plain C99 in a single file and also works outside Clover. Some compilers need `-lm` to link the math library.

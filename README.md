# Fractal Dimension Lab

Count occupied boxes across scales and compare slopes with self-similar reference dimensions.

[Open the web app](https://surfingcoder.com/apps/fractal-dimension-lab/)

![The app running with its sample input](docs/demo.webp)

## Run locally

Serve the repository with Python 3, then open http://127.0.0.1:8000/ in a current browser.

```sh
python serve.py
```

Start with the provided example. Adjust the controls and select **Update** to recompute. Sliders refresh the result as you move them. Choose the Sierpiński triangle to compare a three-copy rule with the carpet and Cantor dust. Select **Three finest scales** to refit using only the smallest available boxes. The table identifies the measured scales used in the fit.

## Method

At each scale, count the occupied grid boxes. Fit a straight line to log(count) against log(1/box size) using the displayed scale selection. For these aligned self-similar shapes, the expected slope is log(copies) divided by log(scale factor).

## Verify

Run `node --test check.mjs` with Node.js 22 or newer. The check runs the app’s mathematical regression cases without a browser.

## Area retained by iteration

Trace the occupied fraction of the unit square at each scale and count the empty boxes.

Run `node --test insight.test.mjs` for additional checks.

![Example of the new controls](docs/study.webp)

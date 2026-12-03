# Two-person video crop checker

Can two people fit inside one 9:16 crop? [Open the free checker](https://2017303100.github.io/two-person-crop-checker/), mark a point on each face and drag the crop between them. The preview and pixel dimensions update as you move. You can also use 4:5, square or landscape framing and save the annotated result as a PNG.

The included 1280 × 720 frame shows the dancers at 0.2 seconds. A full-height 9:16 crop has a width of 405 pixels. At the center position it misses both marked faces. A marker represents a point, so a successful fit still needs a check of hair, hands and shoulders.

## Use your own material

1. Choose a local image or compatible video. Video files stay in the browser. Use the time slider to pause on a frame.
2. Click **Mark A** and tap the first face, then tap the second. Keyboard users can focus the source and move the active point with the arrow keys. Shift moves ten pixels. Enter changes the active marker.
3. Try **Fit both markers**. If the distance between the points is larger than the crop, consider a wider ratio or placing the full shot inside a vertical layout.
4. Use **Save frame check as PNG** to keep the annotated source and crop. On video, seeking clears both markers so the next check starts on a fresh frame.

Open `index.html` in a current desktop browser, or serve this directory with any static HTTP server. No libraries, account, external scripts or file upload service are needed.

The AISwapLab team made this checker. The sample frame is from [Kampus Production’s Pexels dance video](https://www.pexels.com/video/a-couple-dancing-at-home-7554452/). You can also [open the two-person casting sample](https://aiswaplab.com/create?template=studio) to try selecting people in an actual editing workflow.

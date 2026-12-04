# Two-person video crop checker

**New · [Compare two video files at matching timestamps](https://2017303100.github.io/two-person-crop-checker/compare.html)** — use the 1080p example or choose two local clips, correct a late start in milliseconds, inspect a split view and export timestamped notes. No sign-in or installation. Select the source frame rate for approximate steps. The browser may seek differently for variable frame rate files. The demo fetches two public clips from AISwapLab. Changing either clip clears the current notes, so save them first.

Can two people fit inside one 9:16 crop? [Open the free checker](https://2017303100.github.io/two-person-crop-checker/), mark a point on each face and drag the crop between them. The preview and pixel dimensions update as you move. You can also use 4:5, square or landscape framing and save the annotated result as a PNG.

The included 1280 × 720 frame shows the dancers at 0.2 seconds. A full-height 9:16 crop has a width of 405 pixels. At the center position it misses both marked faces. A marker represents a point, so a successful fit still needs a check of hair, hands and shoulders.

[![Source frame alongside a narrow crop that misses both dancers](framing-example.jpg)](https://2017303100.github.io/two-person-crop-checker/)

## Can I fit two people into a vertical Short without cutting either off?

On this frame, the two markers are about 579 pixels apart horizontally. Dragging a 405-pixel window can bring either person back, but it can never include both. Try changing the ratio before spending time on keyframes.

| Full-height crop | Width at 720 px high | Markers inside at center |
| --- | ---: | ---: |
| 9:16 | 405 px | 0 of 2 |
| 4:5 | 576 px | 1 of 2 |
| 1:1 | 720 px | 2 of 2 |
| 16:9 | 1280 px | 2 of 2 |

For your own shot, multiply the frame height by the target width-to-height ratio. Compare that number with the horizontal distance between the two marks. Add space on both sides for hair and shoulders. If the shot is too wide, scale the entire clip to fit and place captions above or below it.

[Experiment with CSS object-position on CodePen](https://codepen.io/editor/SHUXIN-WU/pen/01a23fc5-333a-7167-9713-499217ecc481) or [watch the 33-second walkthrough of selecting one performer in a duet](https://www.youtube.com/watch?v=o7jXktDDZX4).

## Use your own material

1. Choose a local image or compatible video. Video files stay in the browser. Use the time slider to pause on a frame.
2. Click **Mark A** and tap the first face, then tap the second. Keyboard users can focus the source and move the active point with the arrow keys. Shift moves ten pixels. Enter changes the active marker.
3. Try **Fit both markers**. If the distance between the points is larger than the crop, consider a wider ratio or placing the full shot inside a vertical layout.
4. Use **Save frame check as PNG** to keep the annotated source and crop. On video, seeking clears both markers so the next check starts on a fresh frame.

Open `index.html` in a current desktop browser, or serve this directory with any static HTTP server. No libraries, account, external scripts or file upload service are needed.

The AISwapLab team made this checker. The sample frame is from [Kampus Production’s Pexels dance video](https://www.pexels.com/video/a-couple-dancing-at-home-7554452/). You can also [open the two-person casting sample](https://aiswaplab.com/create?template=studio&utm_source=github&utm_medium=readme&utm_campaign=duet_dec04) to try selecting people in an actual editing workflow.


### When two people trade places

[Try the crossing planner](https://2017303100.github.io/two-person-crop-checker/crossing.html). Mark the last clear view, the overlap and the first clear view after it. Save a text sheet with positions and identifying details. Practice on the diagram or review a local video. No upload or automatic identity detection.


[Ten shot checks for editors](https://2017303100.github.io/two-person-crop-checker/checks.html) · Search by symptom, copy a checklist and send a deep link to the person reviewing your edit. [Diagnose drift](https://2017303100.github.io/two-person-crop-checker/checks.html#check-12) or [check a missed entrance](https://2017303100.github.io/two-person-crop-checker/checks.html#check-132).


[Find a guide by symptom](https://2017303100.github.io/two-person-crop-checker/finder.html) · Browse portrait choices, duet entrances, occlusion, export, sync and publication rights. The guide finder searches locally and links to AISwapLab for the full article.

# Two-person video crop checker

[中文实操指南 · 双人换位后如何确认换对了人？](./duet-review.zh-CN.md)　走位记录、时间差换算、竖屏构图与短暂入镜检查。

**New · [Compare two video files at matching timestamps](https://2017303100.github.io/two-person-crop-checker/compare.html)** — use the 1080p example or choose two local clips, correct a late start in milliseconds, inspect a split view and export timestamped notes. No sign-in or installation. Select the source frame rate for approximate steps. The browser may seek differently for variable frame rate files. The demo fetches two public clips from AISwapLab. Changing either clip clears the current notes, so save them first.

Can two people fit inside one 9:16 crop? [Open the free checker](https://2017303100.github.io/two-person-crop-checker/), mark a point on each face and drag the crop between them. The preview and pixel dimensions update as you move. You can also use 4:5, square or landscape framing and save the annotated result as a PNG.

The included 1280 × 720 frame shows the dancers at 0.2 seconds. A full-height 9:16 crop has a width of 405 pixels. At the center position it misses both marked faces. A marker represents a point, so a successful fit still needs a check of hair, hands and shoulders.

[![Source frame alongside a narrow crop that misses both dancers](framing-example.jpg)](https://2017303100.github.io/two-person-crop-checker/)

## What should I check first?

| What you see | Where to start | What to look for |
| --- | --- | --- |
| The wrong dancer changes after a crossing | [Mark three moments](https://2017303100.github.io/two-person-crop-checker/crossing.html) | Track a sleeve or shoe as the dancers switch sides. Record which dancer passes in front. |
| The pose differs in a side-by-side comparison | [Compare at matching times](https://2017303100.github.io/two-person-crop-checker/compare.html) · [Watch the timing demo](https://www.youtube.com/shorts/SJKZWngQIyw) | At 30 fps, six extra frames at the start shift a gesture by 200 ms. Check a second gesture near the end. |
| A clip looks fine on desktop but cuts someone off on mobile | [Try a 9:16 crop](https://2017303100.github.io/two-person-crop-checker/) | Test the widest pose as well as the first frame. |
| A new render would cost credits | [Estimate the cost of a usable take](https://aiswaplab.com/tools/video-swap-cost-calculator?utm_source=directory&utm_medium=github&utm_campaign=studio2&utm_content=readme_cost) | Enter the duration and resolution. Compare one attempt with a second take before placing an order. |

[Browse 118 editing questions](https://2017303100.github.io/two-person-crop-checker/finder.html) · [Review the two-person shot checklist](https://2017303100.github.io/two-person-crop-checker/checks.html) · [See how AISwapLab reviewed 22 test attempts](https://aiswaplab.com/research/character-swap-quality-tests?utm_source=directory&utm_medium=github&utm_campaign=studio2&utm_content=readme_tests)

The browser checks are free. Generation on AISwapLab uses credits. The MIT license in [compare.html](./compare.html) covers that file alone. The other tools and demo media have separate rights.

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

The AISwapLab team made this checker. The sample frame is from [Kampus Production’s Pexels dance video](https://www.pexels.com/video/a-couple-dancing-at-home-7554452/). You can also [open the two-person casting sample](https://aiswaplab.com/create?template=studio&utm_source=directory&utm_medium=github&utm_campaign=studio2&utm_content=readme_cast) to try selecting people in an actual editing workflow.


### When two people trade places

[Try the crossing planner](https://2017303100.github.io/two-person-crop-checker/crossing.html). Mark the last clear view, the overlap and the first clear view after it. Save a text sheet with positions and identifying details. Practice on the diagram or review a local video. No upload or automatic identity detection.


[Ten shot checks for editors](https://2017303100.github.io/two-person-crop-checker/checks.html) · Search by symptom, copy a checklist and send a deep link to the person reviewing your edit. [Diagnose drift](https://2017303100.github.io/two-person-crop-checker/checks.html#check-12) or [check a missed entrance](https://2017303100.github.io/two-person-crop-checker/checks.html#check-132).


[Find a guide by symptom](https://2017303100.github.io/two-person-crop-checker/finder.html) · Browse portrait choices, duet entrances, occlusion, export, sync and publication rights. The guide finder searches locally and links to AISwapLab for the full article.

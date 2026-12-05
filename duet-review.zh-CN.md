# 两个人换位后，如何确认换对了人？

剪双人舞时，开头左边是甲、右边是乙。两人擦肩而过，甲走到右边。如果审片记录只写“左边的人衣服错了”，剪辑师很难判断你说的是哪一秒、哪一个人。先把这句话改成“00:04.200，甲从乙身后走到右边，袖口从白色变成黑色”。有了时间、人物和细节，下一步就能逐项核对。

[打开双人走位记录工具](https://2017303100.github.io/two-person-crop-checker/crossing.html) · [打开双视频对比工具](https://2017303100.github.io/two-person-crop-checker/compare.html)

## 第一次看原片，记录三处停顿

下面用一段假设的走位示范。先给人物起固定的代号，左右位置按观众视角记录。

| 停在哪儿 | 甲的线索 | 乙的线索 | 要给剪辑师的备注 |
| --- | --- | --- | --- |
| 00:02.000，交叉前 | 画面左侧，白袖口 | 画面右侧，红鞋 | 各自对应哪张参考照片 |
| 00:03.400，重叠时 | 只看见左手 | 红鞋在前，挡住甲的上身 | 此刻无法判断甲的脸，保留疑问 |
| 00:04.200，分开后 | 画面右侧，手重新出现 | 画面左侧，红鞋可见 | 复核两人的服装和动作是否接续 |

走位工具可在浏览器里打开自己的片段。用三个时间点记录位置和遮挡，保存成文字。手动标记时，只写画面中能看清的细节。

## 第二次对照成片，先看时间，再看画面

找一个明确动作，例如手掌第一次碰到麦克风。如果原片在第 2 秒碰到，成片在第 2.2 秒碰到，先把两边对准这个动作。固定 30 帧每秒时，差 6 帧就是 200 毫秒。到结尾再找一个动作复查。如果后半段又错开，记录两个位置的差值，再查导出帧率或变速。手机可变帧率素材以实际画面为准。

[观看 6 帧错位演示](https://www.youtube.com/shorts/SJKZWngQIyw) · [查看同步问题指南](https://2017303100.github.io/two-person-crop-checker/finder.html#sync)

## 三种容易误判的镜头

- **快速摇镜后只剩一个人。** 先在横版原片和成片的同一时刻看画面边缘，然后再检查竖版。如果横版保留两人，先调整构图。[对照摇镜边缘](https://aiswaplab.com/guides/multi-person-swap-pan-edge-or-identity-miss?utm_source=directory&utm_medium=github&utm_campaign=studio2&utm_content=zh_pan)
- **舞台追光换到另一个人。** 先记每个人的路线，再记光束落在哪个肩膀。把角色和灯光分别核对，可以避免用亮度给人编号。[检查舞台换光](https://aiswaplab.com/guides/duo-video-swap-spotlight-handoff-acceptance?utm_source=directory&utm_medium=github&utm_campaign=studio2&utm_content=zh_light)
- **客串角色只出现一秒。** 单独记下入画、最清楚和离开画面的三个时刻。即使主角全程正确，也要回看这一秒。[核对短暂入镜](https://aiswaplab.com/guides/one-second-actor-visibility-swap-acceptance?utm_source=directory&utm_medium=github&utm_campaign=studio2&utm_content=zh_cameo)

## 竖屏能不能装下两个人？

在示例中，原画面为 1280 × 720。保留完整高度裁成 9:16 时，画面只剩 405 像素宽。两个标记点横向相隔约 579 像素，移动裁切框无法同时保留两点。改成正方形后可用宽度为 720 像素，仍要看最外侧的手和肩膀有没有被切掉。

[试试双人裁切预览](https://2017303100.github.io/two-person-crop-checker/) · [查看原片和换角结果](https://aiswaplab.com/examples?utm_source=directory&utm_medium=github&utm_campaign=studio2&utm_content=zh_examples)

本指南由 AISwapLab 团队使用 AI 辅助整理。走位、对比和裁切工具均可免费使用，选择的本地素材留在浏览器中。打开在线示例时会下载示例素材。官网人物生成需要登录并消耗积分，请使用有权编辑的素材，生成前确认报价。

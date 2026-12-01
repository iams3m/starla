# Vinyl Motion / Prototype 01

1920×1080 · 30 fps · 150 帧 · 5 秒 · H.264 MP4 · 无音轨

[下载 5 秒成片 MP4](./vinyl-motion.mp4)

![最终构图](./vinyl-final.jpg)

## 预览与重渲染

在工程目录中运行以下命令。工程使用 Node.js 20 或更新版本，依赖由 lockfile 固定。

```sh
npm ci
npm run studio
npm run render -- out/vinyl-motion.mp4
```

Studio 中选择 `VinylMotion`，可拖动时间轴逐帧检查。Linux 若已安装 Chromium，可给渲染命令追加 `--browser-executable=/usr/bin/chromium`。交付版使用 Chromium 156，渲染时追加了 `--crf=16 --concurrency=2`。

## 独立调整

| 文件或字段 | 控制项 |
| --- | --- |
| `src/settings.js` → `records` | 每张唱片各有一条记录 |
| `path` | 起点、两个三次贝塞尔手柄、落点，单位为场景像素 |
| `from` / `to` | 运动起止帧，保证起点早于终点 |
| `ease` / `spinEase` | 平移与旋转各自的时间缓动四元组，横坐标控制点在 0–1 内 |
| `spin` / `scale` / `radius` | 旋转起止角度、缩放起止比例、基准半径 |
| `depth` | SVG 绘制顺序，数值较大的唱片及其阴影置于前方 |
| `name` / `label` / `ink` / `mark` / `light` | 标签文字、底色、墨色、图案与反射角 |
| `camera` / `cameraEase` | 镜头关键帧的中心偏移、倍率及阶段缓动，关键帧按帧号升序排列 |
| `paper` | 背景和固定版式用色 |
| `src/index.jsx` | SVG 几何、纹路、标签图案、阴影、裁切区域及版式 |

## 实现

Remotion 的 `useCurrentFrame()` 提供唯一时间输入。各唱片先将帧归一化并应用独立三次贝塞尔缓动，再用缓动进度采样空间贝塞尔。旋转以自己的缓动推进。唱片标签、标记及局部刻痕随盘旋转，沟槽反光留在场景光照方向。沟槽的明暗用固定正弦序列生成，渲染不需要随机种子或外部图片。系统字体会随平台变化，若需匹配交付画面，使用相同 Chromium 和系统字体。

镜头变换作用于整个唱片组，外框和标题固定在屏幕坐标。第 52 帧达到 1.15 倍，第 115 帧回到 1 倍。第 116–149 帧固定在最终阵列。遮挡由 SVG 绘制顺序产生，唱片尺寸、盘边厚度和柔和投影共同表现深度。

原型以用户简报为输入，共一镜。工程内部版本记为 SB-v01、KF-SH01-v01、MS-SH01-v01，动态检验片段 DT-v01 覆盖第 20–85 帧。版本号用于标识这次实现。

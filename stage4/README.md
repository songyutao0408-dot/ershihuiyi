# 儿时回忆 · 大黄和院里的小生命

[14 组前后对照](https://renxian-animals.niusanjin.chatgpt.site/album.html)　·　[摸摸大黄](https://renxian-animals.niusanjin.chatgpt.site/?view=68-dog)　·　[跟着花背小鸡](https://renxian-animals.niusanjin.chatgpt.site/?view=79-striped)　·　[走进院子](https://renxian-animals.niusanjin.chatgpt.site/?view=walk)　·　[下载单文件互动版](https://raw.githubusercontent.com/songyutao0408-dot/ershihuiyi/a76b625d672cd3b642b2f7d1adc70b821beb75c3/stage4/yard.html)

在线对照页和互动版限站点所有者访问。拖动分界线，左侧为第三阶段，右侧为第四阶段。点「3D 近看」进入当前机位。下载分支后，也可以直接打开 album.html 和 yard.html。画册为 Blender Cycles 静帧，互动版用 Three.js 实时绘制，两者的光影和细节有差异。

| 轮次 | 机位 | 这轮的工作 |
| --- | --- | --- |
| 13 | [抬头](shots/study-68-dog.png) · [白胸和前爪](shots/study-69-coat.png) · [卷尾](shots/study-70-tail.png) | 沿头脸、耳缘、肩胸、腿和尾巴的曲面生成有方向的短毛。重塑眼睑、鼻翼、唇缘、胡须和爪尖，保留父亲摸头时的反应。 |
| 14 | [食槽](shots/study-71-sniff.png) · [泥蹄](shots/study-72-pig.png) · [棚下打盹](shots/study-73-doze.png) | 分别调整两头黑猪的耳廓、鼻盘和鼻孔。鬃毛随背部起伏，腿蹄添上泥点，食槽里加入碎粮。 |
| 15 | [鸡冠](shots/study-74-comb.png) · [公鸡](shots/study-75-rooster.png) · [镰刀尾](shots/study-76-sickle.png) · [爪](shots/study-77-feet.png) | 连成一片的红冠、肉垂、耳叶、金色颈羽、翅羽和带羽轴的蓝绿长尾。给脚趾加鳞片，按墙顶高度将站姿上调 1.55 厘米。 |
| 16 | [小黄鸡](shots/study-78-chick.png) · [花背小鸡](shots/study-79-striped.png) · [壁虎](shots/study-80-gecko.png) · [蛛网](shots/study-81-web.png) | 十只小鸡补绒羽、眼喙和翅尖，保留两只花背。三只壁虎补斑纹、瞳孔和趾垫。东北屋五处蛛网改为有前后层次的细丝。前三个机位会跟着动物移动。 |

## 工程

从第三阶段 14a35ba 继续，保留动物原来的身体主体、关节与动画。移除 37 个旧网格，挂接 [97 组新网格](parts.json)。本阶段没有改动家人模型。互动版与静帧共用 [14 个机位](views.json)。原静态导出中的壁虎挂点集中在原点，复拍时两版都使用互动版的减弱动态姿势。新版静帧在猪圈门边补了一盏柔光。

在仓库根目录执行。先按[第三阶段说明](../stage3/README.md)准备 stage3/rooms.blend。使用 Blender 4.3.2，复拍时把 oidnDenoise 加入 PATH。沿用仓库内的几何文件时可跳过导出命令。

```sh
npm ci
node stage4/export.mjs
npm test -- --test-concurrency=1
npm run build
cp offline/index.html stage4/yard.html
blender -b stage3/rooms.blend --python-exit-code 1 -P stage4/build.py
blender -b stage4/animals.blend --python-exit-code 1 -P stage4/verify.py
export PERCENT=40 SAMPLES=4
OUTPUT="$PWD/stage4/before" blender -b stage3/rooms.blend -P stage4/cameras.py -P homestead/render.py -- 68 69 70 71 72 73 74 75 76 77 78 79 80 81
OUTPUT="$PWD/stage4/shots" blender -b stage4/animals.blend -P stage4/cameras.py -P homestead/render.py -- 68 69 70 71 72 73 74 75 76 77 78 79 80 81
python3 stage4/check_album.py
python3 stage4/offline.py
```

## 核验

88 项自动测试通过。[重开场景核验](scene.json)记录 7,379 个网格、81 台相机和 168 张打包图像，无缺图。两份浏览器脚本使用 Python Playwright 和 /usr/bin/chromium，拦截外部网络。对照页逐张解码 28 张图，检查 390 和 1280 像素宽度、滑杆、章节和机位跳转。

[断网互动测试](offline.json)从流畅切到高清后，两档均载入全部 97 组网格。检查了小鸡花纹、鸟脚数量、旧蛛网移除和前两阶段部分细节保留，未捕获运行时错误。竖屏为软件模拟，未在实体手机上测量帧率。

[流畅档大黄](shots/live-dog.jpg)　·　[竖屏小鸡](shots/live-phone.jpg)　·　[高清档公鸡](shots/live-high.jpg)　·　[高清档壁虎](shots/live-gecko.jpg)

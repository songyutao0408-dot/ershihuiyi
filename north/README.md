# 儿时回忆 · 北屋门前

[打开独立三维样板](https://renxian-north-door-study.niusanjin.chatgpt.site)（项目所有者可访问）　·　[下载离线 HTML](https://github.com/songyutao0408-dot/ershihuiyi/raw/refs/heads/codex/blender-north-entry/north/north-offline.html)　·　[查看制作与性能报告](REPORT.md)

横屏先看「斜阳」，再点「同机位对比」。前两项展示截图，第三项回到可操作的模型。拖动旋转，滚轮或双指缩放，右键或双指平移。点任一机位恢复构图。「净景」会隐藏控件，再点画面可找回菜单。触屏默认流畅档。建议使用开启硬件加速、支持 WebGL 2 的现代浏览器。手机优先使用在线版，系统文件预览器可能不执行 HTML 内的脚本。

## 斜阳下的同一扇门

三幅画面从上到下分别为 [A · 原有 Three.js](comparison/A.jpg)、[B · Blender Cycles](renders/02-sun.png)、[C · 新 GLB 在 Three.js 中的实时截图](comparison/C.jpg)。点链接看各自的 1920 × 1080 原图。对比图只缩放排版，未调整色彩。

![旧版、Cycles、实时模型同角度对照](comparison/ABC.jpg)

## Cycles 成片

| [门前全景](renders/06-wide.png) | [正面立面](renders/01-front.png) |
| --- | --- |
| ![门前全景](renders/06-wide.png) | ![西北屋正面](renders/01-front.png) |
| [斜侧面阳光](renders/02-sun.png) | [砖面和白灰缝](renders/03-brick.png) |
| ![斜阳](renders/02-sun.png) | ![砖缝](renders/03-brick.png) |
| [木门和铁环](renders/04-ring.png) | [三级台阶和裸黄土](renders/05-stairs.png) |
| ![门环](renders/04-ring.png) | ![台阶和土地](renders/05-stairs.png) |

## 工程和实测资料

- [Blender 4.3.2 工程](north.blend) 内嵌材质图和环境图。五个交互机位保存在工程内，额外全景由 [render.py](render.py) 创建。F12 可看原始采样，交付成片使用外部 OIDN 降噪。
- [高清模型](web/detail.glb) 与 [流畅模型](web/flow.glb) 各自内含纹理。外部查看器需支持 KHR_mesh_quantization 和 EXT_meshopt_compression。直接打开 GLB 时需要自行配光。样板里的材质曝光、门内遮光和树影由 [viewer.js](viewer.js) 提供。
- [贴图目录](maps/) · [来源与许可](LICENSES.md) · [建模脚本](model.py) · [烘焙](bake.py) · [导出](export.py) · [压缩](pack.py) · [实测原始记录](comparison/check.json) · [手机布局](comparison/phone.jpg) · [实时门环](comparison/ring.jpg)
- 只验证从院内看北屋的局部。树下、墙背、室内和远处村落没有完整复原。自由旋转可看到样板边界。没有新增人物、动物、院路或正式网站入口。

## 复现

使用本分支的完整仓库。Linux 下安装 Node.js 22、Python 3、NumPy、Pillow、Playwright、系统 Chromium、ImageMagick、fonts-noto-cjk、Blender 4.3.2 和 Intel Open Image Denoise 2.5.1。让 oidnDenoise 在 PATH 中可用，或把 OIDN 环境变量设为它的完整路径。浏览器测试脚本使用 /usr/bin/chromium。地图都已入库，无需联网下载材质。可选的 sources.py 会向 Poly Haven 查询当前清单并核验下载。

以下步骤会在当前副本重写生成物。只重渲某机位时，从 north 目录直接执行 render.py 对应的 Blender 命令，末尾追加 `-- 04` 即可只出门环。

```sh
npm ci
cd north
node layout.mjs
python3 lettering.py
blender -b -t 2 --python-exit-code 1 -P model.py
blender -b north.blend -t 2 --python-exit-code 1 -P bake.py
SAMPLES=10 blender -b north.blend -t 2 --python-exit-code 1 -P render.py
blender -b north.blend -t 2 --python-exit-code 1 -P export.py
npm install --prefix build/tools gltfpack@0.25.0
GLTFPACK="$PWD/build/tools/node_modules/.bin/gltfpack" python3 pack.py
python3 baseline.py
node build.mjs --offline
python3 verify.py
python3 touch.py
montage comparison/A.jpg renders/02-sun.png comparison/C.jpg -tile 1x3 -geometry 960x540+0+2 -background '#2a221e' -quality 93 comparison/ABC.jpg
python3 check.py
```

保留现有模型时，只需运行 npm ci 并在 north 下执行 node build.mjs --offline。生成的 web/ 可由独立静态服务器提供，north-offline.html 内嵌脚本、两档模型和两张比较图。两者都不依赖在线 CDN。原项目的发布流程没有改动。

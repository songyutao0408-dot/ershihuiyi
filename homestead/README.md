# 儿时回忆 · 任县老家的一天

> 本目录保留上一版影像、离线文件和两卷工程。本分支最新三卷工程、对照影集和复查步骤见[老家物件志](../remake/README.md)。

1990 年代的河北邢台。沿用 15 米 × 18 米的院子、平顶北屋、裸黄土和家里人各自的位置。

[独立体验版](https://renxian-autumn-courtyard.niusanjin.chatgpt.site)　·　[小院影集](https://renxian-autumn-courtyard.niusanjin.chatgpt.site/album.html)　（这两项限站点所有者访问）

[下载单文件互动版](https://github.com/songyutao0408-dot/ershihuiyi/raw/456b33dad1109087d8e4c742b8eb03b08355210b/homestead/homestead.html)　·　[查看所有机位](shots)　·　[材质来源与许可](../north/LICENSES.md)

![院子里的傍晚，网页流畅档](shots/live-home.jpg)

## 怎么看

- **逛院子**　把约 37 MiB 的 `homestead.html` 存到电脑，使用支持 WebGL 2 的浏览器打开。点击“看一圈”观看从清晨到夜晚的十个镜头。选“走进去”可以走动。画质可切换。打开“净景”可以隐藏工具栏。
- **看静帧**　影集 `album.html` 与 `shots/` 放在同一目录，左右滑动、点击缩略图或使用方向键切换，点大图查看原图。共 18 个 Cycles 机位和 5 张网页截图。影集的工程下载按钮需要联网读取 GitHub 两卷文件。
- **改模型**　检出本分支后，在仓库根目录运行 `python3 homestead/restore.py`，再用 Blender 4.3.2 打开 `homestead/home.blend`。仅需 Python 标准库和 `blender/` 下的两卷。脚本拒绝覆盖已有工程，校验通过后才会生成文件。

工程文件 173,917,947 字节，SHA-256 为 `2aba75bc4accf1069a2570fd2bb640ca0e5f0f772ccc0cda1e24c9d253820cd2`。[打开工程的检查记录](stats/scene.json) 显示 18 台相机、14 盏灯、7,105 个网格对象和 173 张在用的内嵌图像。可运行 `blender -b homestead/home.blend --python-exit-code 1 -P homestead/verify.py` 复查。工程保存的是一家人的静态姿势。眨眼、推秋千、洗衣、添柴、互动、时段变化和声音都由网页驱动。

## 三个高清机位

以下为 Blender Cycles 静帧，点击可看原始 1920 × 1080 图片。网页走实时光照，反射、阴影、肤色和景深会有所不同。

[![厨房泥皮和砖缝](shots/02-kitchenWall.png)](shots/02-kitchenWall.png)
[![树下的兄弟俩](shots/10-boys.png)](shots/10-boys.png)
[![回到院里](shots/14-homecoming.png)](shots/14-homecoming.png)

## 网页截图

| 厨房 · 高清 | 兄弟俩 · 流畅 |
| --- | --- |
| ![厨房外墙](shots/live-high.jpg) | ![秋千](shots/live-boys.jpg) |

[北屋门口竖屏](shots/live-phone.jpg)　·　[掌灯后的父亲](shots/live-father.jpg)　·　[断网检查记录](stats/offline.json)

## 做了哪些改动

1. 从 [北屋门口样板](../north/) 取回砖片、木门和台阶，用原院子坐标接回。厨房做出缺损的泥皮和底下露出的砖，院墙、影壁、猪圈和茅房分层。院地加土皮起伏、碎石、草秆、杂草。
2. 保留家具、车辆、树木和日用品原有的造型与位置。根据物件分配土、木、灰泥、锈铁等材质，沿用原有手绘字样、室内陈设和动物骨架。加入辣椒、玉米粒、铁桶斑驳和局部短毛。沿用 [Poly Haven CC0 素材和校验表](../north/maps/source.json)。
3. 最后在 Blender 调整父亲、母亲、兄弟和女孩的眼眶、眼睑、鼻翼、唇线、下颌和上衣褶皱。记录十个网格的微米级坐标增量。网页对表情的基准形状与目标形状应用同一增量。脸和眼神仍为程序绘制，没有家人照片贴脸。近看头发、手脚、动物和远景树木仍有建模感。
4. Blender 中以 X 东、Y 北、Z 上表示米制坐标。网页 (x,y,z) 对应 Blender (x,-z,y)。主光、天空、窗前反照和灶火参与光线追踪。Cycles 的降噪使用线性图像、漫反射颜色和法线三个通道。

## 构建与复查

**使用已提交的网页模型**　Node.js 24 下在仓库根目录运行以下命令。无需先还原 Blender 工程。

```sh
npm ci
npm test
npm run build
cp offline/index.html homestead/homestead.html
python3 homestead/offline_test.py
```

`dist/index.html` 按设备和选择下载一档模型。离线版嵌入两档，切换时不访问网络。两档各含 29 个可定位的分组，随房屋、屋顶与厨房剖切一起切换。下表只统计新增 GLB，原场景和人物另行生成。

| 档位 | 文件 | 三角形 | 字节数 |
| --- | --- | ---: | ---: |
| 流畅 | [flow.glb](assets/flow.glb) | 239,502 | 6,163,204 |
| 高清 | [detail.glb](assets/detail.glb) | 450,553 | 18,624,952 |

断网测试使用 Python Playwright 与 /usr/bin/chromium，将单文件作为文档载入，其余请求禁用。960 × 540 和 390 × 844 采用软件 WebGL 和减少动态效果设置。测试记录中的加载时间受软件渲染及同机 CPU 出图影响，无法代表手机帧率。

**从源码重做模型**　需要 Blender 4.3.2、Python 3、NumPy、Pillow、Playwright、Chromium 和已安装的项目依赖。保留已提交的 north/north.blend、north/maps 及 homestead/assets/shape.json。先从浏览器场景取出基础网格和布局，再烘焙形变、导出两档、装回带人物的完整工程。源文件会写回 assets，请在工作分支内操作。

```sh
cd homestead
python3 source.py --bases
blender -b -t 2 --python-exit-code 1 -P portraits.py
python3 source.py
npm install --prefix build/tools gltfpack@0.25.0
GLTFPACK="$PWD/build/tools/node_modules/.bin/gltfpack" bash layers.sh
bash rebuild.sh
```

从工程渲染时，将 Open Image Denoise 2.5.1 的 oidnDenoise 放入 PATH，或设置 OIDN 为该命令的绝对路径。以下命令使用重建后的工程，也可以将路径改为还原出的 home.blend。

```sh
SAMPLES=6 blender -b build/home.blend -t 2 --python-exit-code 1 -P render.py -- 02 10 14
PERCENT=38 SAMPLES=4 blender -b build/home.blend -t 2 --python-exit-code 1 -P render.py -- 01 03 04 05 06 07 08 09 11 12 13 15 16 17 18
```

重新分卷时，须一并更新 restore.py 和 album.html 中的长度、校验值及下载版本。分卷和 Cycles 静帧无需进入实时模型包。

# 儿时回忆 · 老家物件志

[逛院子](https://renxian-workshop.niusanjin.chatgpt.site/)　·　[打开影集](https://renxian-workshop.niusanjin.chatgpt.site/album.html)　·　[下载单文件互动版](https://github.com/songyutao0408-dot/ershihuiyi/raw/66d4deaa66703b7ed28f756064a0780826a263ae/remake/yard.html)

前两个入口仅限站点所有者。手机看细节可以先打开影集，左右滑动或点下面的缩略图，再点大图看原图。有旧稿的机位可点「看上一版」。共 16 张场景小样，其中 11 张可以对照。影集保留了不同分辨率和采样的原图，室内补光也有变化。

[![灶房里的一架碗盆](shots/study-19-shelf.png)](shots/study-19-shelf.png)

## 在家里走一圈

| 地方 | 近看哪些细节 |
| --- | --- |
| [灶间](shots/study-16-firebox.png) | 炉箅、风箱滑条、锅边铆钉、凳面木钉、[三摞蜂窝煤](shots/study-20-coal.png)。共十块，每块十二个贯通孔。 |
| [窗下](shots/study-19-shelf.png) | 杯口、盆沿、暖壶、坛口的布和绳、面袋、竹筛与筐。十八根玉米棒有 2,808 颗单独成形的玉米粒。 |
| [东北屋](shots/study-03-eastroom.png) | 十口粮缸、缸沿和红签，六组粮粒共 4,640 个实例。床铺、被面起伏、滚边和靠墙的杂物。 |
| [西北屋](shots/study-08-desk.png) | 电视旋钮、座钟、[立柜和碗柜](shots/study-22-cabinet.png)的门框和合页、玻璃后的碗盏、蜡泪、[缝纫机](shots/study-21-sewing.png)的手轮轴、夹线盘、线轴、压脚与针板。 |
| [自行车](shots/study-18-bicycle.png)和[三轮车](shots/study-15-tricycle.png) | 车座改为一张连续皮面，另有包边、铆钉、车胎花纹、气门、车把胶圈。三轮车有栏板合页和厢内加强筋。按材质合并前共 417 和 517 个零件。 |
| [水井](shots/study-04-well.png)和[菜畦](shots/study-07-beds.png) | 压水装置、镀锌桶耳、提梁，树根、枝条、石榴和枣，丝瓜与豆角架，指甲桃的重瓣卷边。 |
| [大黄](shots/study-17-dog.png)、[黑猪](shots/study-23-pigpen.png)和鸡群 | 口鼻、耳缘、脚趾、趾爪、羽轴、羽片和绒毛，保留原来的活动范围。 |
| [兄弟](shots/study-10-boys.png)与[父亲](shots/study-11-father.png) | 五个人都保留手绘面孔，调整眼眶、颧部、下颌轮廓、发际线、衣褶、四肢和指节。表情、推秋千、洗衣、添柴和摸狗由互动版驱动。 |

## 核对范围

原始清单取自 [5bb61f9 的整院版](https://github.com/songyutao0408-dot/ershihuiyi/tree/5bb61f92bf9989c9ec75e59a18d5b5ed4bd3f05f)。院子的 15 × 18 米布局、物件摆放、手绘图样、动画骨架与交互约束沿用原设计。家具和器皿等同类件依据尺寸、剖面、局部坐标成批重建，复杂物件在各自源文件里增补专门的结构。部分细长件仍按原曲线放样。人物仍能看出手绘建模痕迹。

[清单](ledger.json)记录导出前的节点。北屋组有 1,056 个可见节点，厨房组有 667 个，其余分区共 814 个。已由上版单独重建的 29 组建筑和地表细节沿用原有 GLB，另有 57 个不可见节点不计入可见总数。建筑细节的来源和许可见[整院说明](../homestead/README.md)及[资产许可](../north/LICENSES.md)。

- 旧版可见 2,300 个节点。其中 2,274 个同路径节点的几何摘要改变。26 个旧路径消失，包括 20 个煤块表面和柱体、6 组旧的粮缸子节点。新结构用十个贯通孔煤块和具名粮粒等替换。
- 新版新增 263 条路径，可见总数 2,537。合批网格、实例和零件的计数单位不同，不能把节点数当作独立物品数。
- 数组依次为状态、顶点数、位置与索引摘要、实例数、可见性、生成方法和车辆合批前的零件方法。基线省略状态。路径中同名子节点按出现次序编号，隐藏节点有独立前缀。插入新部件可能改变序号，所以测试也跨路径检查新网格是否复用了旧的几何摘要。
- 摘要使用局部坐标，量化到百万分之一单位后与三角形索引一起计算。材质、灯光和物体世界位置不参与。它能发现未改动的网格，无法衡量写实程度，也无法证明每件物品都重新手工雕刻过。

## 还原与复查

[工程核验记录](scene.json)对应 Blender 4.3.2，23 个机位、7,342 个网格对象、4,015,446 个多边形（含实例）、172 张在用的图像均已内嵌。工程保存静态姿势。下载 [blender](blender) 中三卷和 [restore.py](restore.py)，保持目录结构，在仓库根目录执行下列命令。还原只依赖 Python 标准库。合并时核对 SHA-256，已存在的工程会保留。

```sh
python3 remake/restore.py
blender -b remake/home.blend -t 1 --python-exit-code 1 -P homestead/verify.py
```

单文件版约 37 MiB，需要 WebGL 2。网页和 Cycles 共用模型构建逻辑。光照、景深、材质反射与运动效果依渲染器而异。网页使用火舌顶点色，Cycles 由 render.py 在渲染时给旧导出补上火焰渐变。直接从已存工程按 F12，火焰会比影集里白。以下命令使用 Node 24、Python Playwright 与 /usr/bin/chromium。浏览器离线检查会拦截入口文档并拒绝其余网络请求。

```sh
npm ci
python3 remake/audit.py
npm test
npm run build
cp offline/index.html remake/yard.html
python3 remake/verify_web.py
node remake/check_album.mjs
```

重新生成基线时，可在空的 homestead/build/before 下解出指定提交的 src 及 homestead 源文件，并将其中的 assets 指向项目根目录的 assets。然后执行 `python3 remake/audit.py --baseline`。日常检查直接使用已存的 [基线](baseline.json)。

重新生成 Blender 工程需要先按[整院说明](../homestead/README.md)准备 shell.blend。已有工程可直接渲染。渲染脚本需要 Open Image Denoise 的 oidnDenoise 命令。以下示例将几张近景放在独立目录，不会覆盖影集。

```sh
OUTPUT="$PWD/homestead/build/review" PERCENT=50 SAMPLES=6 blender -b remake/home.blend -t 2 --python-exit-code 1 -P homestead/render.py -- 19 20 21 22 23
```

## 互动版实测

[净景](shots/live-home.jpg)　·　[秋千](shots/live-boys.jpg)　·　[竖屏](shots/live-phone.jpg)　·　[厨房](shots/live-high.jpg)　·　[夜间人物](shots/live-father.jpg)　·　[检查记录](offline.json)

断网 Chromium 在软件 WebGL 环境中打开离线文件，流畅和高清都载入了 29 组建筑与地表细节，切换视角、时段与画质时没有捕获到页面错误。横屏使用 750 × 440，竖屏模拟使用 390 × 844，启用触摸和减少动态效果。这些记录不能代表手机实机的帧率和载入时间。影集使用本地分卷模拟了正确下载和损坏校验。托管预览的浏览器转发超时，没有完成线上页面或跨域下载实测。

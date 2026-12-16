# 儿时回忆 · 树下与井边

[同机位对照](https://renxian-garden.niusanjin.chatgpt.site/album.html)　·　[走进院里](https://renxian-garden.niusanjin.chatgpt.site/?view=walk)　·　[下载单文件互动版](https://github.com/songyutao0408-dot/ershihuiyi/raw/0e8fc7c57a009ce82bf33b7715d4b7f412f738c6/stage2/yard.html)

前两个入口为私密预览。左右拖动分界线对比两个阶段。点「3D 近看」进入对应的互动机位，在近景菜单还能切换这 15 个位置。整份分支下载后也可以打开本地的 album.html 和 yard.html。

[![压水井边](shots/study-43-pump.png)](shots/study-43-pump.png)

## 这次看什么

第一阶段的代码和工程保留在 588b16d。本阶段按院中室外物件分为四轮，家庭成员、室内陈设和动物沿用上版。各处斑点、磨损、露土和缝线为依据实物结构补画的细节，家人没有逐一确认。

| 轮次 | 机位 | 改动 |
| --- | --- | --- |
| 5 | [石榴](shots/study-35-fruit.png)、[梧桐](shots/study-36-root.png)、[秋千](shots/study-37-swing.png)、[枣](shots/study-38-dates.png) | 重建四棵树的基干和根盘。树冠保留分枝和风动控制，改变叶片色差与下垂。28 颗石榴中 4 颗开裂，果皮、内膜及籽粒分开成形。260 颗枣有各自的果梗和独立索引。绳结、散丝和座板磨损跟随秋千。 |
| 6 | [丝瓜](shots/study-39-gourd.png)、[豆角](shots/study-40-beans.png)、[指甲桃](shots/study-41-flower.png)、[洋姜](shots/study-42-ginger.png) | 使用原来藤蔓的挂果位置，重建 40 条丝瓜、120 根豆角。重做两畦竹架、节疤、绑绳、菜叶和花叶，给 90 朵丝瓜花、51 朵指甲桃和 63 朵洋姜花补花心细节。 |
| 7 | [压水井](shots/study-43-pump.png)、[桶和瓢](shots/study-44-water.png)、[大水缸](shots/study-45-vat.png) | 补井台砌砖、铸铁加强筋、锈蚀与握把，重建桶壁、葫芦瓢、陶胎、釉面和拼板盖。水桶保留上版水位与涟漪动画。水缸增加微曲的水面。 |
| 8 | [自行车](shots/study-46-bicycle.png)、[鞍座](shots/study-47-saddle.png)、[三马车](shots/study-48-cart.png)、[发动机一侧](shots/study-49-wheel.png) | 保留车身、轮距、车梯、时风字样等既有结构。给二八车加皮面、滚边、铆钉、胎边和脚蹬细部。三马车补车斗筋条、插销、铁环、尾板、轮毂、散热格栅与座垫细节。 |

## 工程与复核

- 互动版由 homestead/live.js 在首次载入时运行 stage1/scene.js 和 stage2/scene.js。果实、菜苗、压杆和秋千的附属网格挂接在原有父节点上。首次生成后，两档画质相互切换时不重复生成。
- [清单](parts.json)记录 67 组几何共 1,344,200 个三角面及各自的世界边界。这些组包含替换件和新增件。Blender 退役 48 个旧网格，7,364 个原有网格经替换后共 7,383 个。保留第一阶段的 34 台相机，新加 15 台。通过 [views.json](views.json) 共用位置、取景目标和视角。
- 对照来自两份 Blender 工程的 Cycles 渲染，均为 768 × 432、每像素 4 次采样，配合 OIDN 去噪。实时版使用 Three.js，光影、动态树叶、材质和手机画幅会有差异。截图用于对比造型，不能代表实机帧率。
- 运行单元测试和打包，在仓库根目录依次执行下列命令。使用 Node 24。修改建模源码后可用 node stage2/export.mjs 重建压缩几何、叶脉与清单。

```sh
npm ci
npm test -- --test-concurrency=1
npm run build
cp offline/index.html stage2/yard.html
```

首次还原时从上版三个分卷开始。已有 remake/home.blend 就跳过第一行，已有 stage1/courtyard.blend 跳过第二行。使用 Blender 4.3.2，新工程保存到 stage2/garden.blend。

```sh
python3 remake/restore.py
blender -b remake/home.blend --python-exit-code 1 -P stage1/build.py
blender -b stage1/courtyard.blend --python-exit-code 1 -P stage2/build.py
blender -b stage2/garden.blend --python-exit-code 1 -P stage2/verify.py
```

以下命令复拍 15 组机位。需要将 oidnDenoise 加入 PATH。离线文件测试使用 Python Playwright 和 /usr/bin/chromium，浏览器处于断网模式。

```sh
export PERCENT=40 SAMPLES=4
OUTPUT="$PWD/stage2/before" blender -b stage1/courtyard.blend -P stage2/cameras.py -P homestead/render.py -- 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49
OUTPUT="$PWD/stage2/shots" blender -b stage2/garden.blend -P homestead/render.py -- 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49
python3 stage2/check_album.py
python3 stage2/offline.py
```

## 本次记录

80 项自动测试通过。[场景核验](scene.json)记录 173 张打包图像，未发现缺失。[断网互动测试](offline.json)在两档画质下均能找到 67 组本轮几何，未捕获运行时错误。测试过程中切换了机位与画质，以下截图来自软件渲染的 Chromium，未在实体手机上测量帧率。

[流畅档石榴](shots/live-fruit.jpg)　·　[模拟竖屏压水井](shots/live-phone.jpg)　·　[高清档三马车](shots/live-high.jpg)　·　[高清档丝瓜架](shots/live-vines.jpg)

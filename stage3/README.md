# 儿时回忆 · 灶火与北屋

[18 组前后对照](https://renxian-interiors.niusanjin.chatgpt.site/album.html)　·　[点把手拉风箱](https://renxian-interiors.niusanjin.chatgpt.site/?view=52-bellows)　·　[打开电视](https://renxian-interiors.niusanjin.chatgpt.site/?view=57-screen)　·　[走进小院](https://renxian-interiors.niusanjin.chatgpt.site/?view=walk)　·　[下载单文件互动版](https://raw.githubusercontent.com/songyutao0408-dot/ershihuiyi/3850f2248a3698296b91fa9b1f7646509df7869e/stage3/yard.html)

对照页和在线互动版仅限站点所有者访问。手机上左右拖动分界线，左侧是第二阶段，右侧是第三阶段。选择「3D 近看」进入当前机位。下载整个分支后可以在本地打开 album.html 和 yard.html。下列图片为 Blender Cycles 静帧，互动版使用 Three.js 实时绘制，光影会有差异。

| 轮次 | 机位 | 这轮的工作 |
| --- | --- | --- |
| 9 | [大铁锅](shots/study-50-wok.png) · [灶口](shots/study-51-hearth.png) · [风箱](shots/study-52-bellows.png) | 为锅底、锅沿、灶面和灰口做弧面、积灰与烟迹。风箱包绳跟随原拉杆移动。 |
| 10 | [盆架](shots/study-53-shelf.png) · [咸菜缸](shots/study-54-pickles.png) · [筐袋](shots/study-66-corn.png) · [劈柴](shots/study-55-firewood.png) | 重建 26 段劈柴，补上缸布褶皱、扎绳、搪瓷磕碰、面袋接缝、苞叶和蜂窝煤边缘。沿用原有煤孔、筛网、墙挂辣椒和面袋文字。 |
| 11 | [柜桌](shots/study-56-altar.png) · [电视](shots/study-57-screen.png) · [缝纫机](shots/study-58-sewing.png) · [圆桌](shots/study-59-table.png) · [盆架](shots/study-67-basin.png) · [木炕](shots/study-60-net.png) | 调整柜门压线、座钟和显像管包边、天线、壶身和茶盘。加脚踏连杆与红线，重做圆桌表面、毛巾、炕席和叠被。 |
| 12 | [炕席](shots/study-63-mat.png) · [柜子](shots/study-62-cabinet.png) · [蜡模](shots/study-61-wax.png) · [粮缸](shots/study-64-grain.png) · [床铺](shots/study-65-bed.png) | 衣柜和碗柜加旧漆、把手磨痕与碗沿细线。按原模口补齐两台机器的 144 根烛芯。为十口缸做灰口、木盖和瓢沿，保留原来的粮食和红纸标签。重建里屋及东北屋叠被。 |

## 工程

以第二阶段 97d7b06 为基线。保留房屋、人物、动物、门窗、钟针和交互逻辑。新建及替换的部件按房间与材质合并为 [24 组网格](parts.json)。Blender 移除 88 个旧网格，包含 10 条旧滚边。实时版移除 78 个父级网格，随父级一起移除这些滚边。前后对照共用 [相机参数](views.json)，第三阶段加入窗边反射光。布纹由 cloth.js 生成。

在仓库根目录执行。重建静态场景前，先按 [第二阶段说明](../stage2/README.md) 准备 stage2/garden.blend。Blender 版本为 4.3.2，复拍时需要把 oidnDenoise 加入 PATH。若沿用仓库中的 finish.glb.gz 和 cloth.gz，可跳过导出命令。

```sh
npm ci
node stage3/export.mjs
npm test -- --test-concurrency=1
npm run build
cp offline/index.html stage3/yard.html
blender -b stage2/garden.blend --python-exit-code 1 -P stage3/build.py
blender -b stage3/rooms.blend --python-exit-code 1 -P stage3/verify.py
export PERCENT=40 SAMPLES=4
OUTPUT="$PWD/stage3/before" blender -b stage2/garden.blend -P stage3/cameras.py -P homestead/render.py -- 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67
OUTPUT="$PWD/stage3/shots" blender -b stage3/rooms.blend -P homestead/render.py -- 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67
python3 stage3/check_album.py
python3 stage3/offline.py
```

## 核验

84 项自动测试通过。[重开场景核验](scene.json)记录 7,319 个网格、67 台相机和 174 张打包图像，无缺图。两份浏览器脚本依赖 Python Playwright 与 /usr/bin/chromium，测试中拦截了网络。对照页逐张解码 36 张图，检查了 390 像素和 1280 像素宽度、滑杆与章节按钮。[互动测试](offline.json)在流畅与高清档都找到 24 组本轮网格，验证了开关电视和拉灯，未捕获运行时错误。竖屏使用软件模拟，未在实体手机上测量性能。

[流畅档风箱](shots/live-bellows.jpg)　·　[竖屏里屋](shots/live-phone.jpg)　·　[高清档电视](shots/live-high.jpg)　·　[高清档床铺](shots/live-bed.jpg)

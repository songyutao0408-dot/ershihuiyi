# 儿时回忆 · 一家人的傍晚

[父亲的五组近景对照](https://songyutao0408-dot.github.io/ershihuiyi/album.html?father=1)　·　[头颈修复留档](https://songyutao0408-dot.github.io/ershihuiyi/album.html#94-nape)　·　[家庭画册 15 组](https://songyutao0408-dot.github.io/ershihuiyi/album.html)　·　[树下的父亲](https://songyutao0408-dot.github.io/ershihuiyi/?view=82-father)　·　[跟着弟弟荡秋千](https://songyutao0408-dot.github.io/ershihuiyi/?view=85-rider)　·　[走进院子](https://songyutao0408-dot.github.io/ershihuiyi/?view=walk)　·　[下载单文件互动版](https://songyutao0408-dot.github.io/ershihuiyi/laojia-yuanzi.html)

公开版无需登录。前 12 组左侧为第四阶段，右侧为第五阶段。最后 3 组是同一角度的互动版截图，左侧为修复前，右侧为修复后。点「3D 近看」进入当前机位。下载整个分支后也能直接打开 album.html 和 yard.html。

| 轮次 | 机位 | 这轮的工作 |
| --- | --- | --- |
| 17 | [低头](shots/study-82-father.png) · [侧脸](shots/study-83-temple.png) · [摸大黄](shots/study-84-companions.png) | 重塑父亲的眉骨、颊部、眼睑、鼻唇沟和下颌，后梳的短发在鬓角留白。保留左手插兜和右手摸头。 |
| 18 | [六岁](shots/study-85-rider.png) · [八岁](shots/study-86-pusher.png) · [秋千](shots/study-87-swing.png) | 弟弟脸短一些、面颊更圆，哥哥下颌略长。两人各自有眼神变化、眨眼和笑意。两个特写机位跟随秋千上的动作。 |
| 19 | [母亲](shots/study-88-mother.png) · [洗衣](shots/study-89-laundry.png) · [女孩](shots/study-90-girl.png) · [添柴](shots/study-91-fire.png) | 母亲的齐耳短发、眉边刘海和翻领。女孩的齐刘海、红头绳、马尾与小白圆领。保留搓洗和拨柴动作。 |
| 20 | [树下](shots/study-92-evening.png) · [回家](shots/study-93-home.png) | 补充天光、灶口反光和衣领缝线，校准活动镜头和画质切换，整合前四册入口。 |

## 母亲和孩子们

[打开四组同机位对照](https://songyutao0408-dot.github.io/ershihuiyi/album.html?family=1)　·　[手机竖屏](shots/family-phone.jpg)

上版为 c2f5f51，本轮只改四人的皮肤和头发。六岁的弟弟脸颊圆润，额前留碎发，八岁的哥哥侧梳短发。母亲保留齐眉刘海和内收的齐耳短发，灶前的女孩用两圈红头绳扎住马尾。五人都按各自脸型计算近距离环境遮蔽，分开绘制肤色、细微起伏和不同部位的粗糙度。父亲保留已确认的版本。

## 树下的父亲

[低头](shots/portrait-82-father.jpg)　·　[侧面](shots/portrait-83-temple.jpg)　·　[侧后方](shots/portrait-94-nape.jpg)　·　[后颈](shots/portrait-95-back.jpg)　·　[另一侧](shots/portrait-96-side.jpg)

[近景对照](https://songyutao0408-dot.github.io/ershihuiyi/album.html?father=1)将 a9a96d0 与这次的互动版放在相同机位、光照和静止姿态下比较。点「看前后对比」后拖动分界线。五个角度均为流畅档 640 × 480 截图。原画册的后三组仍保留修复头颈连接时的旧对照，点「3D 近看」则会打开最新模型。

父亲专册记录上轮皮肤和短发的变化。按面部起伏烘焙近距离环境遮蔽，微调眼睑、眼袋、下颌与面颊。底色、凹凸和粗糙度各自绘制。实时版对直射光的漫反射做分色柔化，近似表现皮肤透光。静帧用 Cycles 的次表面散射和程序噪声凹凸。发顶使用连续的梳理方向，发际线与花白鬓角由逐渐收细的发束构成。远处的细发用带多级纹理的底层表现。没有使用人物照片贴脸。

## 父亲低头时的耳后和颈部

旧版在下颌附近按高度截断头部，再接上一段单独的脖子。低头时两层皮肤交错，耳后就会露出一圈尖角。五个人现沿原网格的颈部轮廓共用 84 个顶点，往下延伸 12 圈到衣领内。头转动时，上方跟着下颌，下方跟着躯干，表情只改变脸部。

[侧后方](shots/live-94-nape.jpg)　·　[正后方](shots/live-95-back.jpg)　·　[另一侧](shots/live-96-side.jpg)　·　[在院里转动镜头](https://songyutao0408-dot.github.io/ershihuiyi/?view=94-nape)

## 回看前四册

[院墙内外 · 11 组](../stage1/README.md)　·　[树下与井边 · 15 组](../stage2/README.md)　·　[灶火与北屋 · 18 组](../stage3/README.md)　·　[大黄和院里的小生命 · 14 组](../stage4/README.md)

## 实现与范围

在第四阶段 f4a5046 上继续。头部使用 [MakeHuman CC0 基础网格与目标形状](CREDITS.txt) 的头颈区域。程序调整颅面比例、眼距、下颌与面颊，经 Catmull-Clark 细分后，按角色生成五组数据。皮肤、眉毛、虹膜和细纹由程序绘制。每张脸有独立的左右眼、发型、微笑与闭眼变形。没有使用真人面部照片，也没有追求本人肖像复原。

保留原有身体、四肢、衣服主体、动作和碰撞。互动版在前四阶段完成后替换旧头部，复用原有表情时间和关节，给躯干增加衣领细节。静态版移除 63 个旧网格，挂接 25 组新网格。前后共用 [12 组相机](views.json)，用 Blender Cycles 在 768 × 432、4 采样下渲染，再用 Open Image Denoise 降噪。新版静帧加了天光、厨房门口和灶膛反射光。互动版用 Three.js 实时绘制，光影、表情与静帧会有差异。

## 复现

在仓库根目录执行。互动版只需要安装前端依赖。已提交 profiles.json、occlusion.json 和 finish.glb.gz，沿用它们时可跳过对应的生成命令。重新生成 profiles.json 需要 NumPy、SciPy 和网络，会校验 [7 份源文件的 SHA-256](sources.json)。导出脚本和浏览器测试使用 Python Playwright 与 /usr/bin/chromium。

```sh
npm ci
python3 stage5/anatomy.py
blender -b -t 2 --python-exit-code 1 -P stage5/occlusion.py
python3 stage5/export.py
npm test -- --test-concurrency=1
npm run build
cp offline/index.html stage5/yard.html
```

静帧从[第四阶段](../stage4/README.md)的 stage4/animals.blend 开始。使用 Blender 4.3.2，把 oidnDenoise 加入 PATH。打包后的 family.blend 可通过以下命令生成。

```sh
blender -b stage4/animals.blend --python-exit-code 1 -P stage5/build.py
blender -b stage5/family.blend --python-exit-code 1 -P stage5/verify.py
export PERCENT=40 SAMPLES=4
OUTPUT="$PWD/stage5/before" blender -b stage4/animals.blend -P stage5/cameras.py -P homestead/render.py -- 82 83 84 85 86 87 88 89 90 91 92 93
OUTPUT="$PWD/stage5/shots" blender -b stage5/family.blend -P stage5/cameras.py -P homestead/render.py -- 82 83 84 85 86 87 88 89 90 91 92 93
PORTRAIT=1 python3 stage5/check_neck.py
python3 stage5/check_family.py
python3 stage5/check_album.py
python3 stage5/offline.py
python3 stage5/check_evening.py
```

## 核验记录

94 项自动测试通过，含五人的眼睑闭合、眼神、父亲手掌与大黄的接触、兄弟握绳、镜头跟拍，以及头颈网格的开口和动作中的领口位置。[场景核验](scene.json)记录 7,341 个网格、96 台相机和 193 张打包图像，无缺图。第四阶段的 97 组网格全部保留。

上次头颈复修用 [互动近景测试](check_neck.py) 断网检查流畅档三个角度，分辨率为 640 × 480。修复前的对照基于 c4dafdf 的单文件版。

第五阶段初版的[断网互动测试](offline.json)在流畅和高清档均找到 25 组新部件，切换后没有重复安装，没有捕获运行时错误。画册测试检查了 390 和 1280 像素宽度、原画册 30 张图的解码和画面明暗跨度、父亲专册 10 张图及母亲和孩子们专册 8 张图的尺寸和机位、滑杆、章节按钮与机位链接。三马车曾遮挡第 92 号初选机位，已把机位移至车北面，复拍新旧两版并重新构建。竖屏为软件模拟，未在实体手机上测量帧率。

初版留档　[流畅档父亲](shots/live-father.jpg)　·　[竖屏弟弟](shots/live-phone.jpg)　·　[高清档哥哥](shots/live-pusher.jpg)　·　[高清档母亲](shots/live-mother.jpg)　·　[高清档女孩](shots/live-girl.jpg)

[第 92 号机位复检](shots/live-evening.jpg)使用更新后的单文件互动版，断网直达该机位，检查画面中心区域的亮度变化。

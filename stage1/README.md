# 儿时回忆 · 院墙内外

[11 组同机位对照](https://renxian-courtyard-one.niusanjin.chatgpt.site/album.html)　·　[走进小院](https://renxian-courtyard-one.niusanjin.chatgpt.site/?view=threshold)　·　[下载离线互动版](https://github.com/songyutao0408-dot/ershihuiyi/raw/6c8797935ea46fe6534221f5cf8afeb906bca2c1/stage1/yard.html)

前两个入口仅限站点所有者。左右拖动照片中央的分界线可以检查旧版和本轮的差别。电脑下载整个分支后，也能从本地打开 album.html 和 yard.html。网页使用实时光照，和下方的 Cycles 静帧有差别。

[![西窗和门口](shots/study-24-north.png)](shots/study-24-north.png)

## 第一阶段的四轮

| 轮次 | 范围 | 本轮改动与核对 |
| --- | --- | --- |
| 1 | 整院清查 | 从 a6ae698 的工程提取所有可见模型对应的层级、世界范围、面数和材质，对照实例数量，筛查低面数和接地疑点。 |
| 2 | 北屋外部 | [木窗](shots/study-24-north.png)的嵌条、玻璃积灰、五金、旧窗台砖和过梁，勒脚、女儿墙压顶、[三级踏步](shots/study-25-sill.png)及[屋檐底下的水痕](shots/study-32-shell.png)。另给西屋缝纫机补了四个铁脚垫。 |
| 3 | 灶房及附属建筑 | [灰皮断口与窗膜](shots/study-33-kitchen.png)、[烟囱与滴水边](shots/study-26-roof.png)、[铁门和土墙](shots/study-27-gate.png)、[影背墙勾缝](shots/study-34-screen.png)、[猪圈栅门和茅房压顶砖](shots/study-28-pen.png)、[天地神位](shots/study-31-shrine.png)。 |
| 4 | 裸黄土地面 | 15 × 18 米，5 厘米网格。[树根与脚印](shots/study-29-loess.png)、成对车辙、[井旁湿土](shots/study-30-drain.png)、土皮开裂、碎石、草屑和落叶。保持原来的裸土，没有铺路。 |

建筑沿用上版主体与洞口，补建局部几何，并按地面、窗台和屋檐的位置调整旧化。脚印和干湿分布是根据动线推定的细节。厨房和北屋内的器具、车辆、动植物、家人仍沿用上版，后续按原计划分轮做。

## 清查结果与待复核处

- [基线清单](inventory.json)按 Blender XYZ 东北上记录，单位为米。[筛查结果](issues.json)的索引从零开始。网页 2,537 个可见节点展开为 7,313 个网格，加上 29 组静态网格共 7,342 个。这里统计网格，不能直接换算成生活物件数。
- 88 个网格少于 25 个面，60 种材质至少共用 10 次。需要结合远近和贴图检查，平面印刷品和批量窗格可以合理共用材质。仅凭面数和材质共用次数不能判定质量。
- 33 个包围盒低于院地 2 厘米以上，涉及外围地景 21 个、树干 4 个、厨房外部 3 个、卧猪 4 个和地面基座 1 个。包围盒会包含空角。卧猪实际顶点最低处为 −19.59 毫米，动物阶段复核卧姿与土面接触。
- 12 组物件与水平基准面做了初筛。缝纫机原底脚高出西屋地坪 10.12 毫米，新增脚垫底部在 450 毫米地坪处。这里没有逐件测量所有物件与起伏地表的距离。
- [分组边界](parts.json)含 23 组几何，其中一组替换了旧院地，其他为新增。[重新打开工程核对](scene.json)共 7,364 个网格、34 台相机、172 张内嵌图像。保留原有材质与手绘人物来源。

## 验证和复现

77 项测试通过。断网 Chromium 在流畅和高清档都载入 29 个原有层和 23 组本轮几何，见[记录](offline.json)、[北屋](shots/live-north.jpg)、[模拟竖屏](shots/live-phone.jpg)、[灶房外](shots/live-high.jpg)及[剖切](shots/live-hearth.jpg)。测试直接切换相机，工具栏可能仍显示起始机位。未用实体手机测性能。

在仓库根目录执行。首次从三个原始分卷还原上版 Blender 工程时运行 restore.py，已有 remake/home.blend 时跳过。生成的新文件独立保存为 stage1/courtyard.blend。源码修改后可以用 node stage1/export.mjs 更新随附的压缩几何以及 parts.json。

```sh
npm ci
npm test
npm run build
cp offline/index.html stage1/yard.html
python3 remake/restore.py
blender -b remake/home.blend --python-exit-code 1 -P stage1/inventory.py
python3 stage1/check.py
blender -b remake/home.blend --python-exit-code 1 -P stage1/build.py
blender -b stage1/courtyard.blend --python-exit-code 1 -P stage1/verify.py
```

同机位小样在 Blender 4.3.2 中以 Cycles 渲染，768 × 432、每像素 3 次采样，外接 Open Image Denoise 2.5.1，适合比较变化。确认 oidnDenoise 在 PATH 中。网页测试还需 Python Playwright 和 /usr/bin/chromium。

```sh
export PERCENT=40 SAMPLES=3
OUTPUT="$PWD/stage1/before" blender -b remake/home.blend -P stage1/cameras.py -P homestead/render.py -- 24 25 26 27 28 29 30 31 32 33 34
OUTPUT="$PWD/stage1/shots" blender -b stage1/courtyard.blend -P homestead/render.py -- 24 25 26 27 28 29 30 31 32 33 34
python3 stage1/offline.py
```

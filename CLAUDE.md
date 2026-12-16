# 儿时回忆 · 任县老家

目标是用 Vite 和 Three.js 复原 1990 年代河北邢台任县的农家院。初秋、傍晚、写实。院地为裸黄土，没有砖路。旧砖很淡。人物用程序建模与手绘脸。不得把家人照片贴到人物上或打包进网站。

## 接手与改动

先读 AGENTS.md 和 prompt/full-prompt.md。prompt/ 下保留原始资料，当前规格看 docs/scene-spec.md。家人补充时先修订规格，再改 src/layout.js 和代码。带删除线的记录已经作废。【待确认】不能当成家人确认过的事实。运行 npm run plan 更新 docs/plan.svg，不手改生成图。

1 单位等于 1 米。宅院中心为原点，X 向东为正，Z 向南为正，Y 向上为正，院地 y = 0。外边界 X ∈ [-7.5, 7.5]，Z ∈ [-9, 9]。矩形用 { x0, x1, z0, z1 }，z0 在北。室内从西北墙内侧地坪起算。

## 结构和约定

- src/layout.js 是唯一场景尺寸与坐标数据源，不依赖 Three.js。src/ui/places.js 派生显示值。src/ui/plan.js 绘图，scripts/gen-plan.mjs 导出同一份 SVG。图标、文字偏移属于制图样式。
- src/main.js 管理图层、位置、下载及平移缩放。src/ui/ 管理版式与插图。scripts/package.mjs 整理 Pages 文件和单文件预览。只发布 dist/。
- 三维阶段按 prompt/full-prompt.md 第五节逐项增设模块，每个物体独立文件。core 管渲染和主循环，textures 管材质，ground 管地面，buildings 管建筑，interiors 管室内。trees、garden、well、yard、characters 各管对应物体，lighting、controls、audio 管光照、操作、声音。
- 北屋和厨房要有真实墙厚、门洞和内侧地坪锚点 interior-anchor-west、interior-anchor-east、interior-anchor-kitchen。实体标记 userData.solid。动画按真实时间。人物照片仅参考衣着姿态。素材不要整目录发布。

## 进度

1. 当前供核对的版本包括工程骨架、规格、自动平面图、离线 HTML 和发布工作流。Pages 需仓库管理员选用 GitHub Actions，合并 main 才会发布。平面图保留在「平面图」标签。
2. 已按第一步平面图建成三维白模。src/yard/model.js 组装场景，src/buildings/ 建带开口的实墙、地坪、可移除屋顶、台阶与围合空间，当时的树木体量标记已由第四步的枝叶替换。src/core/viewer.js 负责正交视图、选取和按需渲染，contact.js 给静态白模添加接触阴影。俯视揭顶时临时隐藏洞口上方墙段，旋转恢复。北屋、厨房近景单独展示对应建筑。厨房顶板厚度按 0.15 米估算。
3. 第三步建筑细节见下文。
4. 已制作植物和井。
5. 已制作四档时段和光影。
6. 已制作第一人称行走及院内互动。
7. 已制作性能分级和背景音乐。
8. 已制作西北屋室内和互动。
9. 已制作东北屋室内和三只壁虎的动画。
10. 已制作厨房室内、风箱互动和灶火。
11. 已制作家人和动物。
12. 已制作时风三马车和二八自行车。十二步开发已完成，等家人核对后再统一合并和发布。

每一步更新这里，npm test 和 npm run build，Playwright 等加载完成后再等 4 秒截图，检查错误并模拟真实点击、触控和按键。提交分支、推送、附图开 PR，交付离线预览。等待确认后再进入下一步。

### 第 3 步 · 建筑核对
当前分支接在第二步之后。docs/scene-spec.md 末段记录核对范围，src/layout.js 的 DETAIL 保存构件参数和近景。src/textures/ 用种子随机数、Canvas 生成砖墙、土墙、木纹、灰皮、金属和瓷砖画，按米投射到盒子表面。先给结构白模计算接触阴影，再由 src/buildings/architecture.js 添加材质和构件。近景菜单可以检查门联、神龛、锅灶风箱、铁门、影背墙和东南角。灶台近景暂时移开厨房东墙和南墙，切回厨房即复原。第三步旧预览默认关闭树冠。天光、烟和时段待第 5 步，灶火动画和风箱互动待第 10 步。


### 第 4 步 · 植物与压水井

第四步接在第三步后面。src/layout.js 的 PLANTING 管理种植和井台参数，DETAIL.views 增加九个近景。src/trees/trees.js 生成递归骨架并拟合冠幅，geometry.js 合并枝、叶和花的小几何体，foliage.js 管叶脉、树皮和顶点风摆，fruit.js 管石榴、枣和蒴果，swing.js 保留秋千转轴。viewer.js 用真实时间更新叶尖，系统启用减少动态效果时停摆。全院默认显示树冠，俯视自动关闭，近景只显示相关物件。

src/yard/details.js 在建筑贴图后组装院内小物。src/well/pump.js 包含压杆、出水嘴和桶面。src/ground/damp.js 绘制湿土，src/garden/ 制作丝瓜豆角竹架、洋姜、花瓣，src/yard/ 制作水缸与指甲桃。scripts/garden.test.js 校验挂果、座板、井口朝向、种植范围与架距。第 6 步使用 pump-handle、bucket-water、swing-pivot 等节点做交互。

### 第 5 步 · 院落的一天

src/layout.js 里的 DAYLIGHT 管时间、光色、雾和烟量，LIGHTS 管灯泡与门口补光。src/lighting/day.js 连接滑块、平行光、半球光、ACES 色调映射和远雾。sky.js 用 Three.js Sky 生成带云的天空，按时段缓存去掉日盘的环境贴图，夜间星点随观察方向变化。village.js 画远景，smoke.js 让炊烟按真实时间从烟囱飘向东南。lamps.js 管三盏灯和窗格发光，里屋窗不跟随夜晚点亮。ambient.js 在 quality=high 时开启 GTAO，法线通道排除透明物、远景、叶片和烟。

全院和「院中看天」使用透视相机，俯视、建筑和植物近景保留正交相机。可组合 ?view=sky&time=night&quality=high。默认傍晚，减少动态效果时固定烟和树叶的姿态。切换视角保留时段。第 6 步待确认再做行走、碰撞和交互，自动画质分级留到第 7 步。


### 第 6 步 · 走进去

用 ?view=walk 从大门向东出发。src/controls/input.js 处理按键、摇杆、鼠标和双指手势，和 OrbitControls 分时使用透视相机。collision.js 从静态实体提取实际朝向的碰撞范围，小步移动，脚下取最高可踏表面。门口向中线靠拢。后续家具记得标记实体，人物与车要在对应步骤添加碰撞体。

actions.js 按距离排列按钮，E 选首项，点击从 90 像素范围选择。泵、涟漪、秋千、竹竿和枣按真实时间更新。石榴单独隐藏，枣从合并几何体按索引移除。切视角保留收获，刷新后重置。scripts/walk.test.js 检查台阶、门洞、院外范围和实走路线。确认后再做第 7 步自动画质、性能和音乐。

### 第 7 步 · 画质与配乐

src/core/quality.js 按设备和 URL 参数选档，运行时调整叶片索引绘制范围、程序贴图、阴影贴图、像素比与 GTAO。连续两段每秒低于 28 帧才降档，排除主动限帧和页面隐藏。手选高清、流畅固定档位。src/audio/music.js 使用已淡入淡出的原配乐，页面隐藏暂停，恢复时尊重开关。网站单独加载 MP3，离线版由 Vite 内联。npm run build 后检查 dist/laojia-yuanzi.html。确认后再做第 8 步西北屋室内。

### 第 8 步 · 西北屋

src/interiors/west.js 在 interior-anchor-west 装配外屋、里屋、帘子、三张原挂历、灯泡与拉绳，并与 controls/actions.js 共享互动入口。craft.js 提供木工、布面和实时时钟工具，desk.js 管条几与电视，bedding.js 管两铺炕和蚊帐，outer.js 管圆桌、脸盆和缝纫机，candles.js 管制蜡器具，cupboard.js 管两件豆绿家具。网址可用 ?view=television&tv=on 或 ?view=posters&lamp=on。近景也能点屏幕或拉线。确认后再做第 9 步东北屋。

### 第 9 步 · 东北屋

src/interiors/east.js 在 interior-anchor-east 下装配床和蛛网，grain.js 制作石灰缸、红纸和粮食，geckos.js 按实际时间计算三面墙的壁虎动作。标记 solid 和 radius 的缸由 collision.js 按圆形阻挡。绿豆缸 z 调到 1.34 米，避免与棉花缸重叠。近景参数为 granary、grain、jars、bed、gecko 和 cobweb。确认后再做第 10 步厨房室内。

### 第 10 步 · 厨房

src/buildings/stove.js 保留灶身、锅、三根柴和风箱，双杆和把手共用 bellows-slide。src/interiors/kitchen.js 从 interior-anchor-kitchen 装配厨房，pantry.js 管东墙木架和器皿。玉米筐 z 调到 0.72 米，留出绕过风箱的空间。第 11 步人物共用 KITCHEN.stool 位置，别再加一张凳子。

src/interiors/fire.js 用秒计时，每次拉推持续 0.86 秒，连点接续。src/audio/bellows.js 用 Web Audio 合成风声和木响。走近按 E、点按钮或把手。近景参数为 hearth、firebox、pantry、coal、fuel。前两种也能点把手。按系统减少动态效果设置暂停待机火苗摇曳。核对后再做第 11 步。

### 第 11 步 · 家人和动物

src/characters/index.js 组合五个人和十四只动物。rig.js 管手绘球面五官、衣料和两段关节。dog.js 让父亲的手跟随大黄，chores.js 管搓衣和添柴，boys.js 跟随原秋千的摆轴，pigs.js 管猪圈，birds.js 管公鸡和小鸡，audio/rooster.js 合成鸡鸣。人物和动物完全由程序绘制，不加载家庭照片。

近景参数为 family、companions、washing、girl、boys、pigs、rooster、chicks。点狗头也能在 companions 里触发。行走时秋千座板上的弟弟和身后的哥哥使用随位置更新的碰撞范围。从影背墙北侧进院，去东北屋时先在秋千西边向北走再往东转。第 12 步加车时要复查通往厨房、秋千、井、茅厕和北屋的路线以及小鸡的活动范围。

### 第 12 步 · 院里的车

src/yard/details.js 装配两辆车，vehicle.js 在局部侧视坐标中构建，再按 YARD_ITEMS 定位。车头沿局部 +X，右侧朝 +Z。每种材质的静态几何合并绘制，碰撞用分段的隐形实体。tricycle.js 用同一张正向绘制的车厢图案，北侧面绕竖轴转半圈，不能镜像文字。bicycle.js 按 28 英寸外径组装辐条轮、车架和链盒。近景参数为 tricycle、flywheel、bicycle。

车尾与厨房东墙之间可以走，车南侧能去秋千和茅厕。绕车头往北走到井台，再向东转去东北屋。梧桐树下机位已前移至车厢以北。改动停车位置时，运行 scripts/vehicles.test.js 检查两面文字、落地尺寸、小鸡和通道，再复查近景与行走视角。单文件体验版和截图在 docs/step-12/。

### 初秋光影 · 全屏与导览

src/main.js 在非行走的模型视角启用 scenic，平面图和行走保留原有布局。src/ui/tour.js 复用十个相机预设，每个停留 8.5 秒，镜头之间切换，不穿墙插值。选择“减少动态效果”后不移镜。新增 courtyard 机位从井边望向厨房。检查时注意竖屏下菜单和资料抽屉的可达性，以及触摸、拖动和 Escape 中止导览。

src/yard/autumn.js 合批生成院内落叶、细石与草。src/lighting/village.js 中的田地和树丛只作远景，未据此修改平面图。src/lighting/air.js 控制燕子和尘光。src/characters/rig.js 通过连续曲面塑造脸部轮廓，睁眼和闭眼各画一张纹理，眨眼时切换材质。照片不用于贴图。离线文件与新旧截图在 docs/autumn/。

### 第二轮精修 · 家人的神态和动作

src/characters/limbs.js 按沿肢体的位置定义横截面（0 为肩或髋、1 为肘或膝、2 为腕或踝），接近关节时用二次曲线衔接，布料和皮肤共用一圈顶点。根据姿态更新缓冲区，不在动画中重建网格。手掌的父节点保留接触点，腕点从当前握姿反算。改握姿后要复查右手随狗头、两手绕绳、衣物和搓板的相对坐标及送柴行程。

src/characters/rig.js 负责手绘面容、发束和衣领，src/characters/chores.js 负责坐姿裙摆。petting 是「摸摸大黄」近景，导览第五镜使用它。companions 仍可看全身。使用 npm test 检查静态和动态姿势、极限摆幅和互动。体验版与截图在 docs/portraits/。

### 第三轮精修 · 院落材质

src/textures/weathering.js 绘制旧砖、夯土、木板和院地。src/textures/surfaces.js 将高度存入数据图红通道、粗糙度存入绿通道，凹凸与粗糙度共用一张非颜色纹理。保持砖块 25 × 7.5 厘米的世界坐标投影。三级台阶共用一张 10 × 1.5 米的图，立面和踏面分区，磨损集中在两处门前。改变台阶尺寸时同步检查 finish.js 的投影和 surfaces.js 的边沿位置。

src/textures/patina.js 依据门窗、墙脚和井台的实际坐标调整接触色。门板投影在 src/buildings/joinery.js，门脚朝下，门环一侧手摸区域磨亮。新增机位 threshold 和 kitchenWall。用 npm test 检查材质分离、门板方向、台阶映射和碰撞，再检查两种画质。docs/materials/ 包含离线版和两轮同机位对照。

### 第四轮精修 · 树下与菜园

src/characters/coat.js 的截面按轴向位置、中心偏移、半宽、半深定义。大黄的颈部在局部 Y 轴 0 到 1 之间，头抬起和蹭腿时都要让末端跟随 dog-head。摸头接触点沿用头部局部坐标 (0, 0.121, 0.006)。绒毛在装配时用固定种子生成。公鸡尾羽从尾根转动，鸡群双脚交替落地。新增近景 dog 和 vines。

src/trees/geometry.js 每片叶仍由六个顶点、四个三角形组成，第二个 UV 分量控制风摆，根部为 0。枝梢颜色取决于高度和朝向，果皮纹理使用独立随机序列，不影响果实位置。瓜豆顶梢沿竹架横杆伸展，src/garden/blossoms.js 生成卷边花瓣。docs/life/ 保存单文件、同机位对照和两处近景。复查时运行 npm test，再试手机竖屏、触摸狗头和画质切换。

### 第五轮精修 · 小院的一天

四档方向、光色和能见度在 src/layout.js 的 DAYLIGHT。天空日轮取 altitude，平行光投影用 lightAngle。src/lighting/sky.js 保留 Three.js Sky 的散射函数并替换云层合成。环境贴图每时段只生成一次，不烘入日月和星点。切换时段后云层沿用原有时间。src/lighting/village.js 的低雾只作用在墙外。

src/lighting/scatter.js 使用现有平行光阴影贴图估计视线穿过的日照，透视视角的晨昏开启。src/trees/foliage.js 让叶片与深度材质共享同一个风场。更换 Three.js 版本后要用实际浏览器检查着色器编译和日夜切换。内屋拉绳灯仍由 src/interiors/west.js 手动控制。

新增 afterglow（屋脊晚霞）、homecoming（回望北屋）和 moonrise（枣树望月）。回望北屋在宽高比低于 0.6 时应用取景偏移，转屏或切换透视机位时重算。在四档时段切换，复查流畅、高清、竖屏、净景、行走和减少动态效果。测试在 scripts/light.test.js，截图对照和离线体验版在 docs/hours/。

### 第六轮 · 从晨光到掌灯

src/ui/tour.js 的 shots 表按时间排列十镜，每镜 8.5 秒，参数为机位、时段、标题、弧度、推进比例和垂直位移。setFilm 在 viewer 的绘制循环内更新机位，单帧最多推进 250 毫秒。减少动态效果时保持静止切镜，暂停只停运镜与切镜。触摸画布、滚轮、Escape、切后台均退出，保留当前时段。

src/audio/fields.js 用 Web Audio 合成三条独立循环声轨，各时段渐变混音。进入时跟随音乐开关，片中单独控制，停止时关闭音频上下文。运行 npm test 和 npm run build，离线检查播放、暂停、跳镜、切换声音与竖屏控件。体验版和截图放在 docs/film/。

### 第七轮 · 树下的人

src/characters/portrait.js 按球体正前方 u=0.25 绘制眉毛、肤色、皱纹和嘴唇。expression.js 使用同一套 512 单位的绘画坐标。head-角色.userData.expression 的 x/y 为视线偏移，z 为闭眼程度。眼睑和虹膜在面部材质的 map_fragment 后绘制，升级 Three.js 后同时检查 scatter.js 组合编译、侧脸和流畅画质的抗锯齿。仍严禁用家人照片贴脸。

limbs.js 预制手指弯曲的 morph target，手掌原点和手腕不动。父亲右手随大黄蹭腿收拢，母亲两手交替加力，哥哥伸手推时张开手指。搓衣板的坐标与移动衣物共用，保持 hand-mother 双手相对 laundry 的高度 0.037 米。静态模式保留点击大黄的主动响应。新增 father、mother、hands 三个取景。运行 npm test，检查 docs/family/ 的分屏对照和离线版。

### 第七轮返修 · 父亲与兄弟

src/characters/sculpt.js 使用眼平线为零点、毫米为单位的头部截面。父亲、弟弟 rider、哥哥 pusher 分别建模，在正脸区域将左右眼中心映射至横向 ±29 的绘画坐标。脸颊和嘴角使用同一个 morph target，配合 expression.js 的眼神和眼睑。母亲与女孩仍走原有 head、portrait 路径。不要使用照片贴脸。注意兄弟的手心仍须贴合绳和后背，父亲手掌锚点不变。检查 scripts/characters.test.js、父亲低眉、摸摸大黄、兄弟荡秋千和新增的 ropes 近景。截图与体验版在 docs/portraits-revised/。

### 北屋门口 · Blender 独立技术验证

样板与说明见 north/README.md，保留正式项目 src、入口、发布流程和既有网站。原坐标取自 src/layout.js。建模坐标以西北屋门心地面为原点，X 向东、Y 向北、Z 向上。北屋保留平顶女儿墙，瓦只铺在天地神位小檐。north/model.py 在 Blender 4.3.2 内建模，bake.py 烘焙地面遮蔽，render.py 以 Cycles 和外部 OIDN 输出，export.py 与 pack.py 生成两档 GLB。运行 node build.mjs --offline 后以 verify.py 检查真实 WebGL 画面。02-sun 对齐旧版 threshold，A 和 B 为静态图，C 是自由观察模型。不要把 north/ 整体加入正式站点的 dist。

### 整院写实分支

homestead/README.md 说明两档模型、整院 Cycles 工程和离线检查的重建流程。北屋样板是局部坐标，整院以米为单位，Blender 的 (X,Y,Z) 对应网页 (x,-z,y)。先更新 docs/scene-spec.md。layout.js 是空间关系的依据，改墙体后同时重建 Blender 与网页资产。GLB 的分区名称用于关联屋顶、剖切和显隐，导出时保留名称。衣服或脸部拓扑变更后，须重做 base.json 和 shape.json，并检查五人的表情位移。不要贴真人面部照片。原工程中的动作保留在网页，Blender 只保存静态姿势。用 npm test、npm run build、homestead/offline_test.py 复查。分卷只用于保存工程，不能装入网页的主包。

### 老家物件志 · 全院实物重制

以 5bb61f9 的可见网格为基线。remake/README.md 记录范围与复查步骤。互动版与 Blender 导出共用 homestead/surfaces.js 的 prepare。remake/form.js 处理各类基本体与曲面，车辆在合批前重建，植物、禽畜和活动肢体由各自的生成器控制。保留叶片每片六点的降档规则、四肢每圈 21 点的变形规则、人物手绘面孔和几何表情。改动后先运行 python3 remake/audit.py，再运行 npm test 和 npm run build。新输出放在 remake，保留 homestead 中上一版影像和分卷。

### 院墙内外 · 第一阶段

以 a6ae698 为基线，清查、北屋外立面、厨房外部与附属建筑、黄土地共四轮。stage1/README.md 记录接地检查和分组边界。互动端在 homestead/live.js 中只安装一次 stage1/scene.js 的几何。每次切换画质都重新处理新载入的旧墙。Blender 场景从未改动的 remake/home.blend 和 stage1/finish.glb.gz 合成。后续步骤沿用这些细节，保留原有活动和揭顶逻辑。

### 树下与井边 · 第二阶段

以第一阶段 588b16d 为基线。第 5 至 8 轮及单文件和 Blender 复现见 stage2/README.md。stage2/views.json 共用 15 个机位，导出前保留 src/trees/fruit.js 与 src/garden/ 下的果梗和花心数据。活动代码在异步材质载入之前持有打枣索引，更新时要保留 BufferGeometry 的实例。下一阶段从本版继续。

### 灶火与北屋 · 第三阶段

以第二阶段 97d7b06 为基线。第 9 至 12 轮、18 组同机位对照与复现见 stage3/README.md。stage3/scene.js 在前两阶段之后只执行一次，保留原有碰撞、灶火、钟表、电视和拉灯。更改厨房或北屋几何时，同步检查实时版与 stage3/build.py 的替换清单。人物与动物后续继续处理。

### 大黄和院里的小生命 · 第四阶段

从第三阶段 14a35ba 继续。第 13 至 16 轮的 14 组同机位对照、互动版与复现见 stage4/README.md。stage4/scene.js 只在原有动物关节上安装一次。更新动物时请同步导出 stage4/base.json、parts.json 和 finish.glb.gz，避免重复抬高公鸡或重建两次短毛。小鸡和壁虎的跟拍见 stage4/follow.js。后续处理父亲时检查摸头动作与大黄耳朵、额头的接触。

### 一家人的傍晚 · 第五阶段

以第四阶段 f4a5046 为基线。第 17 至 20 轮的机位、授权和复现见 stage5/README.md。保留前四阶段用来定位的头部关节和手臂动作。在 homestead/live.js 中必须等 prepare 和前四阶段完成之后再调用 family(root)，先前版本的变形数据仍依赖旧顶点顺序。src/characters/expression.js 中的 animateFace 把眼神、眨眼和笑意传给新几何。修改外观后更新静态导出和 yard.html，复查低头、推背、触绳、摸头和画质切换。人物面部继续用程序绘制，不使用亲人照片的面部影像。

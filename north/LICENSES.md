# 素材、署名和授权

项目按 [Poly Haven 的 CC0 许可](https://polyhaven.com/license) 使用以下材质。图像从官方文件接口下载，保留原件、官方 URL 与校验值，见 [清单](maps/source.json)。场景用 RGB、OpenGL 法线、ARM（红通道遮蔽、绿通道粗糙度、蓝通道金属度）与高度。金属度按器物设定。材质库没有提供每张图的拍摄记录，本项目不把每一层数据都称为原始相机扫描。

| 用途 | 资源 | 图幅 |
| --- | --- | --- |
| 逐砖选取砖面，排除原照片中的灰缝 | [Red Brick 03](https://polyhaven.com/a/red_brick_03) | 2K |
| 门板与窗棂 | [Rough Wood](https://polyhaven.com/a/rough_wood) | 2K |
| 黄土、夯土墙 | [Dirt Floor](https://polyhaven.com/a/dirt_floor) | 2K |
| 灰缝、勒脚、过梁、石灰台阶 | [Grey Plaster 02](https://polyhaven.com/a/grey_plaster_02) | 2K |
| 泡桐 | [Bark Brown 01](https://polyhaven.com/a/bark_brown_01) | 1K |
| 铁门环与钉头 | [Rust Coarse 01](https://polyhaven.com/a/rust_coarse_01) | 1K |
| 试材留档，终版土墙未采用大块干裂纹 | [Mud Cracked Dry 03](https://polyhaven.com/a/mud_cracked_dry_03) | 1K |

- 环境照明使用 Blender 4.3.2 自带的 forest.exr，由 Greg Zaal（Poly Haven）创作，随附 [CC0 说明](maps/license.txt)。另用 Nishita 天空和日光。
- 文字来自原仓库。春联字图由 lettering.py 排印，字体为 [Noto Serif CJK SC Bold](https://github.com/notofonts/noto-cjk)，SIL Open Font License 1.1，未分发字体文件。门板照片只核对结构，未作贴图。
- 网页使用 Three.js r187、OrbitControls、GLTFLoader 和 meshoptimizer 解码器。随附 [Three.js 许可](THREE-LICENSE.txt) 和 [meshoptimizer 许可](MESHOPT-LICENSE.txt)。构建工具 gltfpack 0.25。离线图由 Cycles 渲染，Intel Open Image Denoise 2.5.1 用于降噪，未分发这些程序。

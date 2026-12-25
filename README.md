# Diffusion Lab · 扩散模型交互学习实验室

[在线体验](https://yanbinglin.github.io/Diffusion-Lab/) · [学术引用](CITATION.cff) · [代码 MIT](LICENSE) · [原创教学内容 CC BY-NC-SA 4.0](LICENSE-CONTENT)

从给图像加噪开始，用 12 章中文课程、交互实验和数学推导理解扩散模型。浏览器在本地完成计算，无需安装深度学习框架或配置 GPU。

## 第一次使用

1. 打开[前向扩散与噪声](https://yanbinglin.github.io/Diffusion-Lab/#lesson/0)，调整时间步，观察图像细节怎样消失。
2. 进入[逆向后验与训练](https://yanbinglin.github.io/Diffusion-Lab/#lesson/1)，训练小型去噪网络，观察它如何拟合双峰分布。
3. 按 `/` 搜索术语、课程和论文。学习进度与收藏保存在当前浏览器，切换设备或本地文件路径后可能无法读取。

| 章节 | 学习内容 |
| --- | --- |
| 01–03 | 前向扩散、逆向后验、得分函数与连续扩散 |
| 04–05 | 噪声日程、预测目标、采样器与少步生成 |
| 06–09 | U-Net 与 DiT、潜空间、条件引导、联合生成与离散扩散 |
| 10–11 | 跨模态时间对齐、互补融合与缺失模态补全 |
| 12 | 流匹配与前沿研究 |

第 2 章在浏览器中实际训练网络。第 10 章使用手工构造的事件，第 11 章切换预先计算的合成实验指标，切换选项不会重新训练分类器。教学模拟结果不能用来推断真实学习者的行为。

## 本地运行与离线分享

下载并解压仓库，直接打开 `index.html`。也可以在仓库根目录用 Python 3 标准库生成单文件。

```sh
python build.py
```

生成的 `out/index.html` 内嵌脚本、样式、公式字体和许可文本，可单独离线打开。访问外部论文链接仍需联网。分享整页时请保留署名及许可信息，并遵守其中教学内容的非商业限制。

## 项目结构

| 文件 | 用途 |
| --- | --- |
| `courses.js`、`guide.js`、`papers.js` | 课程、学习指南和论文索引 |
| `lab.js`、`train.js`、`collaboration.js`、`study-data.js` | 交互实验、网络训练和合成指标 |
| `app.js`、`art.js`、`atlas.js`、`style.css` | 导航、动画、架构图和样式 |
| `extension.js`、`build.py` | 默认空扩展与离线构建 |

可在仓库外调用 Python 的 `build.bundle(extension)` 注入定义 `extension` 的 JavaScript 字符串。只使用审核过的可信脚本。自定义内容会完整嵌入 HTML，分享前请检查输出。

## 学术引用

研究或教学中使用本项目时，建议引用 [CITATION.cff](CITATION.cff)。为便于复现，请在论文或实验记录中注明所用提交的完整 SHA（运行 `git rev-parse HEAD`）。引用具体算法时，请同时引用论文索引中的原始文献。

```bibtex
@misc{yanbinglin2026diffusionlab,
  author = {{yanbinglin}},
  title  = {{Diffusion Lab}: 扩散模型交互学习实验室},
  year   = {2026},
  url    = {https://github.com/yanbinglin/Diffusion-Lab},
  note   = {Computer software}
}
```

## 授权范围

© 2026 yanbinglin。两份许可分别适用于不同材料，不能任选一份覆盖整个项目。

| 材料 | 许可与使用方式 |
| --- | --- |
| 原创程序代码，包括 HTML 结构、CSS、JavaScript 逻辑、动画绘制程序、教学代码示例和 Python 构建脚本 | [MIT](LICENSE)。可商用、修改和分发，复制软件或其实质部分时保留版权及许可声明。 |
| 原创教学内容，包括课程正文、推导讲解、题目与解析、指南、论文评述、实验说明及原创教学插图 | [CC BY-NC-SA 4.0](LICENSE-CONTENT) · [中文摘要](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)。限非商业使用，分享时署名、附许可链接并注明修改，分享改编内容时按相同或兼容许可授权。商业使用需另获授权。 |
| 第三方库、字体、论文和其他外部材料 | 依各自权利和许可处理，详见[第三方声明](THIRD_PARTY_NOTICES.md)。 |

同一文件可能同时包含两类材料。例如，复用 `courses.js` 的课程注册函数适用 MIT，转载其中的原创讲解适用 CC BY-NC-SA 4.0。只复用程序搭建商业网站时，请替换受非商业限制的教学材料。上述声明不限制对公共领域材料、数学事实和算法原理的合法使用。

转载教学内容时可使用以下署名，并按实际情况填写改动。

> [Diffusion Lab · 扩散模型交互学习实验室](https://github.com/yanbinglin/Diffusion-Lab) © 2026 yanbinglin，依据 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 使用。改动说明请填写“未修改”或具体改动。

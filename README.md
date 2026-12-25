# Diffusion Lab · 扩散模型交互学习实验室

用中文学习扩散模型，从第一步加噪到流匹配。打开首页后，可以拖动时间步观察分布变化，也可以在第 2 章训练一个小型去噪网络。

## 本地运行

下载仓库后，直接用现代浏览器打开 index.html。按 / 搜索章节、论文与指南。学习进度和书签保存在当前浏览器中。

12 章课程覆盖前向扩散、逆向后验、得分函数、采样器、网络架构和多模态应用。第 10、11 章使用手工示例和合成数据。第 11 章展示预先计算的指标，切换选项不会实时重训模型。模拟结果仅用于教学。

## 生成离线单文件

在仓库根目录运行 `python build.py`，使用 Python 3 标准库将网页、脚本与字体打包成 out/index.html。外部论文链接仍需联网。

## 维护

- courses.js 和 guide.js 存放课程和学习指南，papers.js 存放论文索引。
- lab.js、train.js 和 collaboration.js 实现交互实验，study-data.js 提供合成实验指标。
- app.js 管理路由和页面，art.js 和 atlas.js 绘制动画及架构图。
- extension.js 提供空扩展。自定义内容可以在仓库之外通过 Python 的 build.bundle(extension) 注入，参数为定义 extension 的可信 JavaScript 字符串。扩展会嵌入生成文件，仅使用自己审核过的内容。

KaTeX 和 Marked 的许可说明见 [KaTeX](package/LICENSE) 和 [Marked](package/LICENSE.md)。论文出处见站内论文索引。

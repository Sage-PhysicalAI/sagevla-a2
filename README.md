# InternVLA-A2 项目主页维护与上线指南

本目录为 **InternVLA-A2: Towards Zero-Shot Instruction Following** 左对齐学术研究专刊版主页（Swiss Monograph 左对齐网格 + `1px` 建筑细线排版），零外网阻塞依赖，可直接部署至 GitHub Pages。

## 1. 本地预览方法

```bash
cd /Users/zaleni/research/InternVLA_A2/website
python3 -m http.server 8080 --bind 127.0.0.1
```

访问 `http://127.0.0.1:8080`。左侧导航栏底部 **CLEAN VIEW** 可一键预览隐藏草稿路径提示后的正式发布版效果。

---

## 2. 视频拖入即生效清单（无需改 HTML 代码）

将 `H.264 (.mp4)` 视频按下列文件名放入 `assets/videos/` 目录，刷新后会自动激活对应视频位（包括首屏总览主视频、第 `02` 节零样本 2×2 视频墙及全尺寸多倍速演示台）：

| 模块 | 文件路径 | 说明 |
| :--- | :--- | :--- |
| **顶部独立总览视频** | `assets/videos/teaser.mp4` | 首屏独立 `Project Overview Video` 主展台完整介绍视频 |
| **Zero-Shot · 叠杯子** | `assets/videos/zero_shot_stack_cups.mp4` | 同时自动激活第 02 节 2×2 视频墙左上角 + 多倍速演示台 |
| **Zero-Shot · 倒液体** | `assets/videos/zero_shot_pour_liquid.mp4` | 同时自动激活第 02 节 2×2 视频墙右上角 + 多倍速演示台 |
| **Zero-Shot · 目标抓取** | `assets/videos/zero_shot_pick_object.mp4` | 同时自动激活第 02 节 2×2 视频墙左下角 + 多倍速演示台 |
| **Zero-Shot · 做三明治** | `assets/videos/zero_shot_make_sandwich.mp4` | 同时自动激活第 02 节 2×2 视频墙右下角 + 多倍速演示台 |
| **Context · 记忆重试** | `assets/videos/memory_nail_grasp.mp4` | 第 02 节：未知高度抓钉子自适应 (20% → 93.3%) |
| **Context · 视频跟随** | `assets/videos/visual_following_wuji.mp4` | 第 02 节：Wuji 灵巧手跟随人类视频做三明治 |
| **Fine-Tuning · 解数据线** | `assets/videos/ft_cable_untangling.mp4` | 第 02 节：缠绕数据线解耦 |
| **Fine-Tuning · MOF 实验** | `assets/videos/ft_mof_reaction.mp4` | 第 02 节：双臂化学器皿操作 |
| **Fine-Tuning · 灵巧手微调** | `assets/videos/ft_wuji_dexterous.mp4` | 第 02 节：Wuji 灵巧手微调任务 |

---

## 3. 上线前待替换占位项

1. **作者名单**：在 `index.html` 的 `.doc-authors` 区域替换 `Author One*...`。
2. **外链按钮**：在 `.action-bar` 更新 `Technical Report`、`Code`、`Model Checkpoints`、`Public Policy API` 链接，并移除 `<span class="act-tag">Soon</span>`。
3. **微调任务指标与图片**：在 `assets/js/main.js` 的 `ROLLOUT_ITEMS` 中更新 `cable_untangle`、`mof_reaction`、`wuji_hand` 的指标文案；将灵巧手微调预览图命名为 `assets/img/posters/poster_ft_wuji.png` 放入目录即可自动激活 Figure 3 第三栏画框。
4. **LIBERO & LIBERO-Plus 得分**：在 `index.html` 第 05 节的 `#sp-libero` 表格最后一行替换 `Pending`。
5. **BibTeX**：在 `#citation` 替换正式 `arXiv` 编号。
6. **关闭草稿提示模式**：将 `assets/js/main.js` 顶部的 `showAuthorDraftHelper: true` 改为 `false`。

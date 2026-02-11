# 具身智能基础模型 — 项目主页

> 融合三维生成与空间理解、长时规划与动作生成的可泛化具身基础模型

---

## 📁 项目文件结构

```
foundation_model_project_page/
├── index.html                  ← 唯一的 HTML 入口（双击即可在浏览器打开）
├── css/
│   └── style.css               ← 所有样式
├── js/
│   ├── i18n.js                 ← 中英文翻译数据（所有文案在这里改）
│   └── main.js                 ← 交互逻辑（语言切换、动画、导航等）
├── assets/
│   ├── favicon.svg             ← 浏览器标签页图标
│   ├── images/                 ← 放图片的文件夹
│   │   ├── overview-architecture.png   ← （待添加）系统架构总览图
│   │   ├── framework.png               ← （待添加）VLA 统一框架图
│   │   ├── demo1.gif                   ← （待添加）演示动图/截图
│   │   ├── demo2.gif
│   │   ├── demo3.gif
│   │   └── team/                       ← 团队成员头像
│   │       ├── member1.jpg
│   │       └── ...
│   └── videos/                 ← 放视频的文件夹
│       ├── demo1.mp4                   ← （待添加）演示视频
│       ├── demo2.mp4
│       └── demo3.mp4
└── README.md                   ← 你正在读的这个文件
```

---

## 🚀 从零开始：纯小白建站教程

### 第 1 步：查看网站效果

直接双击 `index.html`，它会在你的默认浏览器中打开。你就能看到完整的网站了！

> **VS Code 中预览**：安装 "Live Server" 扩展 → 右键 `index.html` → "Open with Live Server"，这样修改代码后浏览器会自动刷新。

### 第 2 步：替换文案内容

所有中英文文字都集中在 `js/i18n.js` 这一个文件里：

1. 打开 `js/i18n.js`
2. 找到对应的 key（如 `hero_title_line1`）
3. 修改 `zh`（中文）和 `en`（英文）两处的文本
4. 保存后刷新浏览器即可看到变化

**需要你替换的关键文案：**

| 位置 | 要改什么 | 在 i18n.js 中的 key |
|------|---------|-------------------|
| 团队姓名 | `张三` → 真实姓名 | `team_name1` ~ `team_name6` |
| 团队单位 | `XX大学` → 真实单位 | `team_aff1` ~ `team_aff6` |
| 论文标题 | 替换为真实论文标题 | `pub1_title` |
| 论文信息 | 替换为真实会议/期刊 | `pub1_venue`, `pub1_authors` |
| BibTeX | 替换为真实引用 | `bibtex_content` |
| GitHub链接 | 替换为真实仓库地址 | 在 `index.html` 中搜索 `https://github.com/` |

### 第 3 步：替换图片

网站中有几处需要你提供真实图片的占位：

#### 3.1 系统架构总览图
- **位置**：概览（Overview）板块右侧
- **文件名建议**：`assets/images/overview-architecture.png`
- **建议尺寸**：800×500px，PNG 或 SVG
- **内容建议**：展示三个子课题如何协同工作的整体架构图
- **替换方法**：在 `index.html` 中找到 `id="overview-image-slot"`，将内部的 `<div class="placeholder-icon">...</div>` 替换为：
  ```html
  <img src="assets/images/overview-architecture.png" alt="Architecture Overview" style="width:100%;border-radius:12px;" />
  ```

#### 3.2 统一 VLA 框架图
- **位置**：技术方案（Methodology）板块底部
- **文件名建议**：`assets/images/framework.png`
- **建议尺寸**：1100×500px，PNG 或 SVG
- **内容建议**：VLA 模型中 感知→规划→执行 的详细技术流程图
- **替换方法**：在 `index.html` 中找到 `id="method-image-slot"`，同上方法替换

#### 3.3 演示视频/动图
- **位置**：演示（Demos）板块的三张卡片
- **方案 A（视频）**：将 mp4 放入 `assets/videos/`，在 `index.html` 中替换 `<div class="play-btn">▶</div>` 为：
  ```html
  <video src="assets/videos/demo1.mp4" autoplay loop muted playsinline style="width:100%;height:100%;object-fit:cover;"></video>
  ```
- **方案 B（GIF 动图）**：将 gif 放入 `assets/images/`，替换为：
  ```html
  <img src="assets/images/demo1.gif" alt="Demo" style="width:100%;height:100%;object-fit:cover;" />
  ```

#### 3.4 团队成员头像
- **位置**：团队（Team）板块
- **文件名建议**：`assets/images/team/member1.jpg`（正方形，200×200px 以上）
- **替换方法**：在 `index.html` 中找到 `<div class="team-avatar">张</div>`，替换为：
  ```html
  <div class="team-avatar">
    <img src="assets/images/team/member1.jpg" alt="张三" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />
  </div>
  ```

### 第 4 步：替换链接

在 `index.html` 中搜索并替换以下链接：

| 占位链接 | 替换为 |
|---------|--------|
| `https://github.com/` | 你们的 GitHub 仓库地址 |
| `href="#"` （论文按钮） | arXiv / 会议论文 PDF 链接 |
| `href="#"` （数据集） | 数据集下载链接（如 HuggingFace） |
| `href="#"` （模型权重） | 模型权重下载链接 |

### 第 5 步：增减团队成员

如果团队成员不是 6 人：
1. 在 `index.html` 中找到 `<!-- Member X -->`
2. **增加**：复制一整个 `<div class="team-card">...</div>` 块并修改内容
3. **减少**：删除对应的 `<div class="team-card">...</div>` 块
4. 同步在 `js/i18n.js` 中增减对应的 `team_nameX`、`team_affX` 等 key

---

## 🌐 部署上线（免费方案）

### 方案 A：GitHub Pages（推荐，最简单）

1. **创建 GitHub 仓库**
   - 去 [github.com/new](https://github.com/new) 创建一个新仓库
   - 仓库名建议：`embodied-foundation-model`（或 `你的用户名.github.io`）

2. **上传文件**
   ```bash
   # 如果你已安装 Git：
   cd E:\repository\foundation_model_project_page
   git init
   git add .
   git commit -m "Initial commit: project page"
   git remote add origin https://github.com/你的用户名/embodied-foundation-model.git
   git branch -M main
   git push -u origin main
   ```
   > 没装 Git？直接在 GitHub 网页上点 "Upload files" 拖拽所有文件上去。

3. **开启 GitHub Pages**
   - 进入仓库 → Settings → Pages
   - Source 选择 `Deploy from a branch`
   - Branch 选择 `main`，文件夹选 `/ (root)`
   - 点 Save
   - 等待 1-2 分钟，你的网站就上线了！
   - 访问地址：`https://你的用户名.github.io/embodied-foundation-model/`

### 方案 B：Vercel（也很简单）

1. 去 [vercel.com](https://vercel.com) 用 GitHub 账号登录
2. 点 "New Project" → 导入你的 GitHub 仓库
3. 直接点 Deploy，几秒钟就上线了
4. 会给你一个 `xxx.vercel.app` 的域名

### 方案 C：Netlify

1. 去 [netlify.com](https://netlify.com) 注册
2. 直接拖拽整个项目文件夹到 Netlify 的 Deploy 页面
3. 几秒钟即可上线

---

## 🎨 自定义样式

如果你想修改颜色、字体等，打开 `css/style.css` 最顶部的 CSS 变量：

```css
:root {
  --bg-primary: #0a0e1a;      /* 主背景色（深色） */
  --accent: #63b3ed;            /* 强调色（蓝色） */
  --accent2: #805ad5;           /* 第二强调色（紫色） */
  --accent3: #38b2ac;           /* 第三强调色（青色） */
  --text-primary: #e2e8f0;      /* 主文本色 */
}
```

修改这些颜色值，整个网站的配色会自动跟着变。

---

## ❓ FAQ

**Q: 我修改了文件但浏览器没变化？**
A: 按 `Ctrl + Shift + R`（强制刷新），清除浏览器缓存。

**Q: 中英文切换没效果？**
A: 确认你新增的文案在 `js/i18n.js` 的 `zh` 和 `en` 两个对象中都有对应的 key。

**Q: 怎么添加更多论文？**
A: 在 `index.html` 的 `#publications` 区域中复制一个 `<div class="pub-card">...</div>` 块，修改内容即可。

**Q: 想加更多演示视频？**
A: 在 `index.html` 的 `.demos-grid` 中复制一个 `<div class="demo-card">...</div>` 块。

**Q: 手机上显示有问题？**
A: 网站已做响应式适配。如果图片太大，建议压缩到 500KB 以下。

---

## 📝 技术栈

- **纯静态网站**：HTML + CSS + JavaScript，无需任何构建工具
- **无任何框架依赖**：不需要 Node.js / npm / React / Vue
- **响应式设计**：自适应手机、平板、桌面
- **中英文双语**：基于自研 i18n 方案，一键切换
- **高性能**：Canvas 粒子动画、Intersection Observer 懒加载动画

---

*如有任何问题，欢迎联系团队。*

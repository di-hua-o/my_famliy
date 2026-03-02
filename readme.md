# 我们这一家 - 家庭网站

基于 [Bootstrap Me & Family](https://bootstrapmade.com/family-multipurpose-html-bootstrap-template-free/) 风格搭建的静态家庭网站，包含：

- **首页** `index.html`：导航与简介  
- **成员介绍** `members.html`：家庭成员介绍与照片链接  
- **家庭组成** `family.html`：全家福、家庭结构等介绍与图片链接  

图片主要不存放在本仓库，通过 **夸克网盘分享链接** 或图床直链在网页中引用；
但允许在 `images/` 目录下放**少量家庭成员默认头像**（如 6 张），方便直接展示。

---

## 如何用夸克网盘链接图片

1. **在夸克网盘分享图片**  
   - 打开 [夸克网盘](https://pan.quark.cn)，选中要用的图片 → 点击「分享」  
   - 复制生成的分享链接（如 `https://pan.quark.cn/s/xxxxx`）  
   - 建议将分享设置为「有链接可查看」、有效期尽量选长期  

2. **把链接填到网站配置里**  
   - 打开 **`assets/js/image-links.js`**  
   - 在 `IMAGE_LINKS.members` 中填写每位成员的 `quarkUrl`（成员介绍页）  
   - 在 `IMAGE_LINKS.family` 中填写全家福等图片的 `quarkUrl`（家庭组成页）  

3. **网页上的表现**  
   - 夸克分享链接是**预览页地址**，不能直接作为 `<img src>` 显示图片  
   - 页面上会显示**占位图**，并提供 **「在夸克网盘查看」** 按钮，点击即可在浏览器中打开夸克分享页查看大图  
   - 这样既不用在仓库里存图片，又能从网站跳转到夸克查看  

4. **若希望图片直接显示在网页里**  
   - 可将图片上传到**图床**（如 [路过图床](https://imgse.com)、[ImgBB](https://imgbb.com) 等），获取**图片直链**  
   - 在 `image-links.js` 里把对应的 `quarkUrl` 改成图床直链，并把该项的 `needDirectImg` 设为 `true`  
   - 页面会直接用该 URL 显示图片，不再显示占位图  

---

## 本地预览

用浏览器直接打开根目录下的 `index.html` 即可；或使用本地静态服务器，例如：

```bash
# 若已安装 Python 3
python -m http.server 8080
# 然后访问 http://localhost:8080
```

---

## 文件说明

| 文件/目录 | 说明 |
|-----------|------|
| `index.html` | 首页 |
| `members.html` | 成员介绍页 |
| `family.html` | 家庭组成页 |
| `assets/js/image-links.js` | **图片链接配置**（夸克链接或图床直链均在此填写） |
| `assets/css/style.css` | 自定义样式 |

本仓库原则上不保存大量图片文件，仅通过 `image-links.js` 中的链接引用外部图片（夸克网盘或图床），
同时允许在 `images/` 下放少量家庭成员头像作为默认本地图片（`.gitignore` 已为该目录做了例外）。

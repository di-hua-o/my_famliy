/**
 * 图片链接配置 - 不在此仓库保存图片，仅保存夸克网盘分享链接
 *
 * 使用方式：
 * 1. 在夸克网盘选中图片 → 分享 → 复制链接，粘贴到下方对应位置
 * 2. 分享请设置为「有链接可查看」且尽量长期有效
 *
 * 注意：夸克分享链接多为预览页，不能直接作为 <img src> 使用。
 * 页面上会显示占位图，点击「在夸克网盘查看」可打开分享页看大图。
 * 若需在网页内直接显示图片，可将图片上传到图床（如 路过图床、ImgBB）后，
 * 把下方的 quarkUrl 改为图床直链，并在 needDirectImg 里设为 true。
 */

const IMAGE_LINKS = {
  // ========== 成员介绍页 ==========
  // 规则：
  // 1. 默认会尝试加载 images/{id}.jpg 作为头像（在 members.html 中处理）
  // 2. 若本地图片不存在，则显示占位头像；下方按钮使用 quarkUrl 跳转夸克查看原图
  // 3. 若某成员需要用图床直链，可设置 needDirectImg: true 并把 quarkUrl 改为直链
  members: [
    {
      id: "member1",
      name: "爸爸",
      role: "家庭成员",
      description: "爱家人，爱生活。",
      quarkUrl: "",       // 可填夸克链接
      needDirectImg: false,
      localImg: "微信图片_20260302151226_29_84.jpg",
    },
    {
      id: "member2",
      name: "妈妈",
      role: "家庭成员",
      description: "爱家人，爱生活。",
      quarkUrl: "",
      needDirectImg: false,
      localImg: "微信图片_20260302151207_28_84.jpg",
    },
    {
      id: "member3",
      name: "大儿子",
      role: "家庭成员（猫咪）",
      description: "喜欢晒太阳、爱吃、爱玩。",
      quarkUrl: "",
      needDirectImg: false,
      localImg: "微信图片_20260302150836_24_84.jpg",
    },
    {
      id: "member4",
      name: "二儿子",
      role: "家庭成员（猫咪）",
      description: "黑白配色，乖巧爱看镜头。",
      quarkUrl: "",
      needDirectImg: false,
      localImg: "微信图片_20260302150856_25_84.jpg",
    },
    {
      id: "member5",
      name: "大女儿",
      role: "家庭成员（猫咪）",
      description: "橘白配色，乖巧好奇。",
      quarkUrl: "",
      needDirectImg: false,
      localImg: "微信图片_20260302150924_26_84.jpg",
    },
    {
      id: "member6",
      name: "小女儿",
      role: "家庭成员（猫咪）",
      description: "橘猫，爱趴着睡觉。",
      quarkUrl: "",
      needDirectImg: false,
      localImg: "微信图片_20260302151120_27_84.jpg",
    },
  ],

  // ========== 家庭组成页（全家福、家庭结构图等） ==========
  // 目前不再使用夸克链接，仅保留本地/自动生成内容
  family: [
    {
      id: "family1",
      title: "全家福",
      description: "家庭合影或家庭结构说明。",
      quarkUrl: "",
      needDirectImg: false,
    },
    {
      id: "family2",
      title: "家庭树/结构图",
      description: "可描述家庭成员关系。",
      quarkUrl: "",
      needDirectImg: false,
    },
    // 按需增删...
  ],
};

// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "maikelay app team",
      "en": "maikelay app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "maikelay@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": ""
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": false,
      "status": "placeholder",
      "note": "由 scripts/sync_apps.py 执行：用本地凭据（config/asc.credentials.json，已 gitignore）调用 App Store Connect API 列出应用，再用公开 iTunes Lookup 补 mzstatic 图标链接和 App Store 页面链接，写回 apps。缺少凭据时不改动数据。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": null
    }
  },
  "apps": [
    {
      "id": "yuedushenqi",
      "order": 1,
      "isExample": false,
      "appleId": "6850613114",
      "bundleId": "ljy.com.ydsq",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%B5%E5%AD%90%E4%B9%A6%E9%98%85%E8%AF%BB%E5%99%A8-%E8%BF%BD%E4%B9%A6%E7%A5%9E%E5%99%A8/id6850613114",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b8/19/e1/b819e166-2083-b1b6-839c-17b8b3f8a8e8/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#9A3412",
        "to": "#C2410C"
      },
      "locales": {
        "zh-Hans": {
          "name": "电子书阅读器-追书神器",
          "tagline": "热门小说听书大全的电子书阅读器",
          "blurb": "",
          "highlights": []
        }
      },
      "siteUrl": "yuedushenqi/"
    }
  ]
};

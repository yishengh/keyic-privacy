(() => {
  const dict = {
    en: {
      eyebrow: "Privacy Policy",
      hero_title: "Your vault stays on your device",
      hero_lede:
        "An offline password manager for Android. No accounts, sync servers, or analytics — and the app does not request network access.",
      updated: "Last updated",
      s1_title: "1. Who we are",
      s1_body:
        "Keyic (“the App”) is a local-first password manager published for Android. This policy describes how the App handles information on your device. There is no Keyic cloud backend that receives your vault.",
      s2_title: "2. No network by design",
      s2_body:
        "The App is built without the Android INTERNET permission. Keyic itself cannot open sockets or call remote APIs. Opening this privacy page from the App uses your system browser, not Keyic’s process.",
      s3_title: "3. What is stored on your device",
      s3_li1:
        "<strong>Vault data</strong> — logins, notes, cards, identities, TOTP secrets, attachments, and related fields you enter. Encrypted at rest with Argon2id-derived keys and AES-GCM.",
      s3_li2:
        "<strong>Master password / biometrics</strong> — your master password unlocks the vault locally. Optional biometric unlock wraps the vault key with the device TEE / StrongBox; biometrics never leave the device.",
      s3_li3:
        "<strong>App settings</strong> — theme, language, auto-lock, clipboard clear, backup folder URI, and similar preferences stored locally.",
      s3_li4:
        "<strong>Camera captures</strong> — when you scan QR codes or documents, images are processed on device to fill fields. Keyic does not upload camera frames.",
      s4_title: "4. What we do not collect",
      s4_body:
        "Keyic does not create user accounts, sell data, show ads, or include third-party analytics / crash SDKs that phone home. We do not receive your passwords, vault ciphertext, or usage telemetry through the App.",
      s5_title: "5. Autofill",
      s5_body:
        "If you enable Keyic as the system Autofill service, Android may ask Keyic to suggest credentials for apps and websites. Matching and filling happen on device while your vault is unlocked. Autofill does not give Keyic a network path.",
      s6_title: "6. Backups you control",
      s6_body:
        "Encrypted <code>.keyic</code> backups (and optional CSV / KeePass exports) are written only when you choose a location via Android’s Storage Access Framework — for example a local folder, Drive, or OneDrive folder. Keyic writes ciphertext to that folder; any cloud sync is performed by the storage provider you picked, not by Keyic. Plain CSV exports are unencrypted — treat them carefully.",
      s7_title: "7. Android &amp; device vendors",
      s7_body:
        "Your device OS, OEM, and Google Play may process install metadata, crash reports you opt into at the system level, or Play Store diagnostics independently of Keyic. Those services are governed by their own policies.",
      s8_title: "8. Children",
      s8_body:
        "Keyic is not directed at children under 13 (or the equivalent minimum age in your region). We do not knowingly collect children’s data because we do not operate a collection pipeline.",
      s9_title: "9. Changes",
      s9_body:
        "If this policy changes, we will update the “Last updated” date on this page. Continued use of the App after an update means you accept the revised policy for App Store / Play disclosure purposes.",
      s10_title: "10. Contact",
      s10_body:
        "For privacy questions about Keyic, contact the publisher through the Google Play store listing for Keyic (developer contact on the listing).",
      foot: "Offline password manager",
    },
    zh: {
      eyebrow: "隐私政策",
      hero_title: "保险库只留在你的设备上",
      hero_lede:
        "面向 Android 的离线密码管理器。不运营账号、同步服务器或分析服务——应用本身也不申请网络权限。",
      updated: "最近更新",
      s1_title: "1. 我们是谁",
      s1_body:
        "Keyic（「本应用」）是一款本机优先的 Android 密码管理器。本政策说明应用如何在你的设备上处理信息。不存在接收你保险库内容的 Keyic 云端后台。",
      s2_title: "2. 从设计上不联网",
      s2_body:
        "本应用未声明 Android INTERNET 权限，Keyic 进程本身无法开套接字或调用远程 API。从应用打开本隐私页时，会使用系统浏览器，而非 Keyic 进程联网。",
      s3_title: "3. 设备上保存什么",
      s3_li1:
        "<strong>保险库数据</strong> — 你录入的登录项、笔记、卡片、身份、TOTP 密钥、附件及相关字段。静态加密使用 Argon2id 派生密钥与 AES-GCM。",
      s3_li2:
        "<strong>主密码 / 生物识别</strong> — 主密码在本机解锁保险库。可选生物识别用设备 TEE / StrongBox 包裹保险库密钥；生物特征不会离开设备。",
      s3_li3:
        "<strong>应用设置</strong> — 主题、语言、自动锁定、剪贴板清除、备份文件夹 URI 等偏好，均保存在本机。",
      s3_li4:
        "<strong>相机采集</strong> — 扫描二维码或证件时，图像在设备上处理以填充字段。Keyic 不会上传相机画面。",
      s4_title: "4. 我们不收集什么",
      s4_body:
        "Keyic 不创建用户账号、不出售数据、不展示广告，也不内置会回传数据的第三方分析 / 崩溃 SDK。我们不会通过本应用接收你的密码、保险库密文或使用遥测。",
      s5_title: "5. 自动填充",
      s5_body:
        "若你将 Keyic 设为系统自动填充服务，Android 可能请求 Keyic 为应用与网站建议凭据。匹配与填充在本机、保险库已解锁时完成。自动填充不会给 Keyic 提供网络通路。",
      s6_title: "6. 由你控制的备份",
      s6_body:
        "加密的 <code>.keyic</code> 备份（以及可选的 CSV / KeePass 导出）仅在你通过 Android 存储访问框架选择位置后写入——例如本地文件夹、Drive 或 OneDrive。Keyic 向该文件夹写入密文；云同步由你选择的存储提供商完成，而非 Keyic。明文 CSV 导出未加密——请谨慎对待。",
      s7_title: "7. Android 与设备厂商",
      s7_body:
        "设备系统、OEM 与 Google Play 可能独立于 Keyic 处理安装元数据、你在系统层面选择加入的崩溃报告或 Play 诊断。这些服务适用各自的政策。",
      s8_title: "8. 儿童",
      s8_body:
        "Keyic 并非面向 13 岁以下儿童（或你所在地区的同等最低年龄）。我们没有收集管道，因此也不会故意收集儿童数据。",
      s9_title: "9. 变更",
      s9_body:
        "若本政策变更，我们将更新本页「最近更新」日期。更新后继续使用本应用，即表示你在应用商店披露意义上接受修订后的政策。",
      s10_title: "10. 联系",
      s10_body:
        "有关 Keyic 的隐私问题，请通过 Google Play 上 Keyic 的商品详情页联系发布者（商品详情中的开发者联系方式）。",
      foot: "离线密码管理器",
    },
  };

  const apply = (lang) => {
    const pack = dict[lang] || dict.en;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = pack[key];
      if (value != null) el.innerHTML = value;
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try {
      localStorage.setItem("keyic-privacy-lang", lang);
    } catch (_) {}
  };

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => apply(btn.getAttribute("data-lang")));
  });

  let start = "en";
  try {
    const saved = localStorage.getItem("keyic-privacy-lang");
    if (saved === "en" || saved === "zh") start = saved;
    else if (navigator.language && navigator.language.toLowerCase().startsWith("zh")) start = "zh";
  } catch (_) {}
  apply(start);
})();

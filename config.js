/*
 * 游戏研习室 · 独立网页版运行配置
 *
 * 这个文件只影响直接打开根目录 index.html（或部署到静态托管）的网页版。
 * 默认两项都留空：页面完全靠内置教材、图解、术语、来源和前沿基线离线阅读。
 *
 * updateApiUrl（可选）
 *   一个可选的「手动更新知识」接口地址。留空时网页版明确显示离线模式，不发送任何更新请求。
 *   可以填 https 地址，也可以填同源相对地址。接口约定见 docs/CONFIG.md。
 * updateApiKey（可选）
 *   接口要求 Bearer 凭据时填写。它会被浏览器以
 *   Authorization: Bearer <updateApiKey> 发送给 updateApiUrl。
 *
 * 安全提醒：config.js 对访问静态站点的任何人都可见，不能用来保存真正的私钥。
 * 不要把真实密钥提交到 Git；需要私钥时应通过服务端代理，不向浏览器下发密钥。
 * DeepSeek Harness 插件使用内置同源接口，不需要修改这个文件。
 */
window.GAME_STUDY_ROOM_CONFIG = Object.freeze({
  updateApiUrl: '',
  updateApiKey: '',
});

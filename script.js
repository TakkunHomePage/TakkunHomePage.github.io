const MIN_LOAD_TIME = 2500;
const startTime = Date.now();

if (typeof particlesJS !== "undefined") {

particlesJS("particles-js",{
particles:{
number:{value:80},
size:{value:3},
move:{speed:2},
line_linked:{enable:true}
}
})

}

function openCookieSettings(){
window.location.href="cookie.html";
}

function acceptCookies(){

localStorage.setItem("cookieAccepted","true")

const banner=document.getElementById("cookieBanner")

if(banner){
banner.style.display="none"
}

}

if(localStorage.getItem("cookieAccepted")){

const banner=document.getElementById("cookieBanner")

if(banner){
banner.style.display="none"
}

}

function closeAnnouncement(){

const a=document.getElementById("announcement")

if(a){
a.style.display="none"
}

}

const reveals=document.querySelectorAll(".reveal")

function checkReveal(){

reveals.forEach(r=>{

const top=r.getBoundingClientRect().top
const windowHeight=window.innerHeight

if(top<windowHeight-100){

r.classList.add("active")

}

})

}

window.addEventListener("scroll",checkReveal)

function saveCookieSettings(){

const analytics=document.getElementById("analyticsCookie")?.checked
const marketing=document.getElementById("marketingCookie")?.checked

localStorage.setItem("cookieSettings",JSON.stringify({
analytics:analytics,
marketing:marketing
}))

alert("Cookie設定を保存しました")

}

function resetCookieSettings(){

localStorage.removeItem("cookieSettings")

location.reload()

}

const filterTabs=document.querySelectorAll(".filterTab")
const projectCards=document.querySelectorAll("#projects .card[data-category]")

function applyFilter(filter){

filterTabs.forEach(tab=>{
tab.classList.toggle("active",tab.getAttribute("data-filter")===filter)
})

projectCards.forEach(card=>{

const categories=card.getAttribute("data-category").split(" ")

if(filter==="all" || categories.includes(filter)){
card.classList.remove("hidden")
}else{
card.classList.add("hidden")
}

})

}

filterTabs.forEach(tab=>{

tab.addEventListener("click",()=>{
applyFilter(tab.getAttribute("data-filter"))
})

})

const backToTop=document.getElementById("backToTop")

if(backToTop){

window.addEventListener("scroll",()=>{

if(window.scrollY>500){
backToTop.classList.add("show")
}else{
backToTop.classList.remove("show")
}

})

backToTop.addEventListener("click",()=>{
window.scrollTo({top:0,behavior:"smooth"})
})

}

window.addEventListener("load",()=>{

const settings=JSON.parse(localStorage.getItem("cookieSettings"))

if(settings){

const analytics=document.getElementById("analyticsCookie")
const marketing=document.getElementById("marketingCookie")

if(analytics) analytics.checked=settings.analytics
if(marketing) marketing.checked=settings.marketing

}

checkReveal()

const loader=document.getElementById("loader")

if(loader){

const elapsed=Date.now()-startTime
const remaining=MIN_LOAD_TIME-elapsed

setTimeout(()=>{

loader.classList.add("loaderFade")

setTimeout(()=>{
loader.style.display="none"
},500)

}, remaining>0 ? remaining : 0)

}

})

function toggleMenu(){

const nav=document.getElementById("navMenu")

nav.classList.toggle("active")

}

function toggleTheme(){

document.body.classList.toggle("light")

const theme=document.body.classList.contains("light")

localStorage.setItem("theme",theme)

}

if(localStorage.getItem("theme")==="true"){

document.body.classList.add("light")

}

let currentLang=localStorage.getItem("lang") || "ja"

const translations={

en:{
about:"About",
projects:"Projects",
links:"Links",
news:"News",
subtitle:"Minecraft Plugins / Windows & Android Apps / Web Development",
about_p1:"I mainly work on running a Minecraft server and developing Paper/Spigot plugins, focusing on features that add real gameplay value without breaking the survival experience.",
about_p2:"I also build Windows/Android apps and small web tools that make everyday tasks easier, aiming for simple, thoughtful interfaces that anyone can pick up right away.",
stat_projects:"Projects",
stat_plugins:"Minecraft Plugins",
stat_apps:"Apps & Tools",
filter_all:"All",
filter_minecraft:"Minecraft",
filter_apps:"Apps",
filter_web:"Web",
mc_server_desc:"The Minecraft server run by the Natsuki Community — a survival community anyone can casually join.",
premiumfly_desc:"A Paper plugin that brings Creative-style double-jump flight to Survival mode. Grants can be given via permissions or admin commands, with sound/particle effects and multilingual messages.",
maintenance_desc:"A Paper plugin for managing server maintenance windows. Supports instant or scheduled maintenance with auto-disable, MOTD integration, live config reload, and English/Japanese messages.",
anticivbreak_desc:"A Paper/Spigot plugin that detects and prevents griefing such as base destruction. Suspicious block breaks are logged and can be reviewed through a dedicated GUI. Available in Japanese and English.",
mc_plugins_desc:"Beyond the plugins above, more Paper/Fabric plugins and mods are published on Modrinth.",
gameportal_desc:"A game portal bundling 2048, Tetris, Othello, Minesweeper, Sudoku, Endless Run, and Block Breaker into one site. Built to work even on locked-down devices like school computers, with Windows/Android app versions also in development.",
foldertree_desc:"A Windows desktop app that visualizes folder structures as an easy-to-read tree. Supports dark/light themes and 8 languages including Japanese, English, Chinese (Simplified/Traditional), Korean, Spanish, French, and German.",
metronome_desc:"A Windows desktop metronome for rhythm practice and composing. Supports BPM 20-300, custom beats/subdivisions, tap tempo, keyboard shortcuts, and dark/light themes.",
autoclicker_desc:"A simple auto-clicker for both Windows and Android. Click position and interval are fully configurable, and the Android version uses a floating UI with the accessibility service.",
mcbeinjector_desc:"A lightweight DLL injector for Minecraft Bedrock Edition. A simple C++ GUI app that auto-saves the last used DLL path for convenience.",
web_tools_desc:"A site collecting handy web tools for everyday tasks like quick conversions and calculations.",
news1_title:"Server Update",
news1_text:"The Minecraft server was updated.",
news2_title:"New Plugin",
news2_text:"A new Minecraft plugin has been released.",
news3_title:"Projects Page Updated",
news3_text:"Added new projects including PremiumFly, Maintenance, and Folder Tree App."
},

ja:{
about:"概要",
projects:"プロジェクト",
links:"リンク",
news:"最新情報",
subtitle:"Minecraftプラグイン開発 / Windows・Androidアプリ開発 / Web制作",
about_p1:"Minecraftサーバーの運営や、Paper/Spigot向けプラグイン開発を中心に活動しています。ゲームプレイを損なわない自然な機能追加を意識してプラグインを作っています。",
about_p2:"普段はWindows・Android向けのアプリや、ちょっとした作業を楽にするWebツールも制作しています。使う人が迷わず使える、シンプルで丁寧なUIを心がけています。",
stat_projects:"プロジェクト",
stat_plugins:"Minecraftプラグイン",
stat_apps:"アプリ / ツール",
filter_all:"すべて",
filter_minecraft:"Minecraft",
filter_apps:"アプリ",
filter_web:"Web",
mc_server_desc:"Natsuki Communityが運営するMinecraftサーバー本体です。誰でも気軽に参加できるサバイバルコミュニティを目指しています。",
premiumfly_desc:"サバイバルモードでも二段ジャンプでクリエイティブのような飛行を楽しめるPaper向けプラグイン。権限や管理コマンドで付与でき、サウンド・パーティクル演出や多言語メッセージにも対応しています。",
maintenance_desc:"サーバーのメンテナンス状態を管理するPaper向けプラグイン。即時メンテナンスに加えて時間指定での自動解除にも対応し、MOTD表示や設定のライブリロード、日英の多言語メッセージを備えています。",
anticivbreak_desc:"拠点破壊などの荒らし行為を検知して防ぐPaper/Spigot向けプラグイン。不審なブロック破壊を記録し、専用のGUIから確認できます。日本語・英語に対応。",
mc_plugins_desc:"上記以外にもModrinthでPaper / Fabric向けのプラグイン・MODを公開しています。",
gameportal_desc:"2048・テトリス・オセロ・マインスイーパー・数独・エンドレスラン・ブロック崩しなど、複数のブラウザゲームをまとめて遊べるゲームポータル。学校などインストール制限のある環境でも遊べるように作られており、Windows・Android向けのアプリ版も開発しています。",
foldertree_desc:"フォルダ構造を見やすいツリー表示で可視化できるWindows向けデスクトップアプリ。ダーク/ライトテーマの切り替えに加え、日本語・英語・中国語(簡体/繁体)・韓国語・スペイン語・フランス語・ドイツ語の8言語に対応しています。",
metronome_desc:"リズム練習や作曲に使えるWindows向けデスクトップメトロノーム。BPM 20〜300の設定や拍子・分割の指定、タップテンポ機能を備え、キーボード操作やダーク/ライトテーマにも対応しています。",
autoclicker_desc:"Windows・Android両対応のシンプルなオートクリッカー。クリック位置や間隔を自由に設定でき、Android版はフローティングUIとアクセシビリティ機能で操作します。",
mcbeinjector_desc:"Minecraft Bedrock Edition向けの軽量なDLLインジェクター。C++で実装されたシンプルなGUIアプリで、直近に使用したDLLのパスを自動保存するなど、操作のしやすさを重視しています。",
web_tools_desc:"日常の作業やちょっとした変換・計算に使える、便利なWebツールをまとめたサイトです。",
news1_title:"サーバー更新",
news1_text:"Minecraftサーバーを最新版に更新しました。",
news2_title:"新しいプラグイン",
news2_text:"新しいMinecraft Pluginを公開しました。",
news3_title:"プロジェクトページを更新",
news3_text:"PremiumFly・Maintenance・Folder Tree Appなど、新しいプロジェクトを追加しました。"
}

}

function applyLanguage(lang){

document.querySelectorAll("[data-lang]").forEach(el=>{

const key=el.getAttribute("data-lang")

if(translations[lang][key]){

el.textContent=translations[lang][key]

}

})

}

function toggleLanguage(){

currentLang=currentLang==="ja" ? "en":"ja"

applyLanguage(currentLang)

localStorage.setItem("lang",currentLang)

}

applyLanguage(currentLang)

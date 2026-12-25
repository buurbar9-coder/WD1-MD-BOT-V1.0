// 𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍 — setting/config.js
// Ye file tumhari apni hai — naam, number, channel yahan se badlo.
// Database band hai: bot local files se chalta hai, koi MongoDB nahi chahiye.
const fs = require('fs')

global.owner = "256726837783" // owner ka number, country code ke saath
global.OWNER_NAME = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍"
global.BOT_NAME = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍"
global.botName = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍"
global.botname = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍"
global.creatorName = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭"
global.author = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭"
global.footer = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭 MD BOT"
global.version = "V1"
global.location = ""

global.logo = "https://i.postimg.cc/prDShbV3/IMG-20261224-WA0354.jpg"
global.banner = "https://i.postimg.cc/43xRDd4X/IMG-20261222-WA0246.jpg"
global.menuImages = ["https://i.postimg.cc/43xRDd4X/IMG-20261222-WA0246.jpg"]
global.channelJid = "120363432497631476@newsletter"
global.channelName = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍"

// Database OFF — bina database ke chalega, sessions/settings local disk par.
global.database = false
global.mongoUri = ""

global.prefa = ['.', '!', '#', '/', '@']
global.xprefix = '.'
global.status = false // false = self mode, true = public mode

global.link = "https://whatsapp.com/channel/0029Vb9mxSa6LwHnUiCpX30S"
global.wagc = "https://whatsapp.com/channel/0029Vb9mxSa6LwHnUiCpX30S"
global.thumbnail = "https://i.postimg.cc/prDShbV3/IMG-20261224-WA0354.jpg"
global.packname = "𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭 STICKERS"
global.themeemoji = "💀"

global.autoRecording = false
global.autoTyping = false
global.autorecordtype = false
global.autoread = false
global.autobio = true
global.autoswview = false

global.mess = {
  wait: "⏳ 𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍 soch raha hai...",
  success: "✔️ Done — 𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍",
  on: "✔️ 𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍 ACTIVE",
  off: "❌ OFF",
  query: { text: "Text kahan hai?", link: "Link kahan hai?" },
  error: { fitur: "Sorry, is feature me error aaya. Dobara try karo ya owner se rabta karo." },
  only: {
    group: "Sorry, ye feature sirf group me chalti hai.",
    private: "Sorry, ye feature sirf private chat me chalti hai.",
    owner: "Aap owner nahi hain, is liye ye command use nahi kar sakte. Ye command sirf 𝗛Λ𝗖𝗞Ξ𝗥W𝗗𝟭𓌑𓆩👑𓆪𖤍 ke owner ke liye hai.",
    premium: "👑 Ye premium command hai — premium lene ke liye owner se rabta karein.",
    admin: "Sorry, ye feature sirf group admins ke liye hai.",
    badmin: "Pehle bot ko group admin banao.",
  }
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})

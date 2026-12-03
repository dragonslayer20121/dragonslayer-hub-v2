export type Theme = {
  id: string; title: string; kicker: string; tagline: string; accent: string;
  description: string; symbol: string; art?: string;
};

export const themes: Theme[] = [
  { id:"shadow", title:"SHADOW MONARCH", kicker:"THE SHADOWS ARE WAITING", tagline:"You can run from the shadows. They still answer to me.", accent:"#ef1738", symbol:"♜", description:"Command the darkness. A black-and-crimson realm shaped by shadow soldiers, monarch authority, and an awakening beyond limits.", art:"https://channeln.gcdn.netmarble.com/channeln/Upload/0d74604c-3e97-4134-a06c-d66737f51aff.jpg" },
  { id:"naruto", title:"SHINOBI LEGACY", kicker:"THE WILL OF FIRE NEVER FADES", tagline:"A shinobi's true strength is the will to never give up.", accent:"#ff7817", symbol:"卍", description:"Feel the Will of Fire. A world of shinobi bonds, hidden villages, sealing arts, and the blazing resolve of the Nine-Tails.", art:"https://naruto-official.com/special/wallpaper_gallery/month/jp/10.webp" },
  { id:"black-clover", title:"WIZARD KING", kicker:"SURPASS YOUR LIMITS", tagline:"No magic? Then I'll surpass every limit with my own hands.", accent:"#f01836", symbol:"♣", description:"Break past your limits. Enter a realm of grimoires, rival squads, anti-magic, and the climb toward the Wizard King.", art:"https://bclover.jp/assets/img/character/full/main/asta.png" },
  { id:"bleach", title:"SOUL REAPER", kicker:"UNLEASH YOUR SPIRITUAL PRESSURE", tagline:"Protect what matters, no matter the cost.", accent:"#65c8ff", symbol:"⚔", description:"A realm of Zanpakutō, Soul Reapers, hollow masks, and battles beyond life and death.", art:"https://bleach-anime.com/en/assets/img/character/thumb_01.jpg" },
  { id:"tensura", title:"RIMURU TEMPEST", kicker:"BUILD A NATION FROM NOTHING", tagline:"A new world can be built through unlikely bonds.", accent:"#58e5d0", symbol:"◆", description:"Azure magic, monster allies, evolving skills, and the calm authority of Rimuru Tempest.", art:"https://www.ten-sura.com/assets/images/character/rimuru.png" },
  { id:"jailer-2", title:"JAILER 2", kicker:"THE TIGER RETURNS", tagline:"A larger-than-life underworld in dark gold and crimson.", accent:"#d6a84f", symbol:"虎", description:"A tribute to Tiger Muthuvel Pandian and the Jailer legacy.", art:"https://m.media-amazon.com/images/M/MV5BYmE0MTFjOTYtMWYxNC00YjFjLTlhNzYtMWQ5ZDEwNjRmYzE1XkEyXkFqcGc%40._V1_.jpg" },
  { id:"avengers", title:"THE AVENGERS", kicker:"EARTH'S MIGHTIEST", tagline:"Stand together when the world needs heroes.", accent:"#65a9ff", symbol:"A", description:"A cinematic world of heroic alliances, cosmic threats, and the power to stand together.", art:"https://cdn.shopify.com/s/files/1/0556/7322/5423/files/avengers_endgame.jpg?v=1678265680" },
  { id:"spider-verse", title:"SPIDER-VERSE", kicker:"INTO THE MULTIVERSE", tagline:"Leap between dimensions.", accent:"#e84dcb", symbol:"⌘", description:"Neon colours, glitch energy, web-slinging heroes, and infinite possibilities.", art:"https://www.sonypictures.in/sites/india/files/2023-08/SPVKeyArt.jpg" },
  { id:"spider-brand-new-day", title:"BRAND NEW DAY", kicker:"A NEW DAY IN NEW YORK", tagline:"A fresh start for a familiar neighbourhood hero.", accent:"#e52c43", symbol:"✣", description:"Classic red-and-blue hero energy and street-level adventures.", art:"https://www.sonypictures.com/sites/default/files/styles/max_860x460/public/title-key-art/spidermanbrandnewday_onesheet_1400x2100_1.jpg?itok=hXKCyx3k" },
  { id:"itachi", title:"ITACHI UCHIHA", kicker:"THE SHARINGAN", tagline:"A quiet path beneath crimson eyes.", accent:"#d51f3b", symbol:"写", description:"Crimson Sharingan light, silent crows, genjutsu, and the shadowed path of the Akatsuki.", art:"https://m.media-amazon.com/images/S/pv-target-images/e6e24c6811a107de10086e5572e0581361ea94723bbafa3262187b5dd392c049.jpg" },
  { id:"boruto-roast", title:"BORUTO ERA", kicker:"THE NEXT GENERATION… APPARENTLY", tagline:"Average was removed from the bloodline.", accent:"#b7a1ff", symbol:"?", description:"A playful roast-world for the sequel era, where the power-ups arrive at suspicious speed.", art:"https://pbs.twimg.com/media/FO3V2lAWQA4uMuV.jpg" },
  { id:"life-cycle", title:"HUMAN QUESTLINE", kicker:"BORN TO STUDY. WORK. REPEAT.", tagline:"Who designed this tutorial?", accent:"#b8a5c9", symbol:"⌛", description:"Baby, school, exams, job, bills, retirement (maybe), then credits.", art:"https://cdn.cforp.io/cdn/Ressources-PED/Mission-science/inc/2e/AdobeStock_282912725.jpg" },
  { id:"hunter-x-hunter", title:"HUNTER × HUNTER", kicker:"HUNTER EXAMINATION", tagline:"Beyond the limits of an ordinary adventure.", accent:"#72df9b", symbol:"✦", description:"Nen, dangerous exams, impossible journeys, and unforgettable rivalries.", art:"https://www.chicswipe.com/media/2026/05/gon-freecss-cinematic-forest-journey-desktop-wallpaper.jpg?v=1779644786217" },
  { id:"thalapathy-vijay", title:"THALAPATHY VIJAY", kicker:"THE THALAPATHY WORLD", tagline:"Mass moments. Memorable roles.", accent:"#e7c46a", symbol:"★", description:"A tribute to Vijay's cinematic universe and big-screen energy.", art:"https://www.livemint.com/lm-img/img/2023/11/06/1600x900/Vijay_Leo_1698036607463_1699245599104.png" },
  { id:"kgf-rocky", title:"ROCKY BHAI", kicker:"THE EMPIRE OF GOLD", tagline:"A kingdom built with an unbreakable will.", accent:"#d9a45b", symbol:"₭", description:"Ambition, power, loyalty, and a rise from the streets to the gold fields.", art:"https://media.assettype.com/tnm%2Fimport%2Fsites%2Fdefault%2Ffiles%2FKGF_yash_poster.jpg" },
  { id:"pushpa", title:"PUSHPA RAJ", kicker:"THE RULE", tagline:"Thaggede Le.", accent:"#d9783c", symbol:"♠", description:"A rugged world of grit, swagger, forest trails, and a rise that refuses to bow.", art:"https://images.moviebuff.com/f4ed0878-6954-41f1-858e-4a4cc37985ee?w=1000" },
  { id:"kantara", title:"KANTARA", kicker:"THE DIVINE MYSTERY", tagline:"The land remembers.", accent:"#d9a84f", symbol:"ॐ", description:"A world rooted in land, ancient traditions, and the mysterious force that watches over the forest.", art:"https://media.assettype.com/deccanherald/2025-12-11/c5s4t2pd/Kantara.jpg?w=undefined" },
  { id:"berserk-guts", title:"GUTS", kicker:"THE BLACK SWORDSMAN", tagline:"Keep moving forward through a dark fantasy world.", accent:"#a92d3d", symbol:"⚔", description:"A tribute to the Black Swordsman and the world of Berserk.", art:"https://cdn.sweezy-wallpapers.com/wallpapers/c76da2cc-afef-415d-9fb3-f9424562f66c/guts-berserk-dark-fantasy-warrior-desktop-wallpaper-variant_2k.jpg" },
  { id:"minecraft", title:"MINECRAFT", kicker:"THE BLOCKY OVERWORLD", tagline:"Start with nothing and shape your own world.", accent:"#73d477", symbol:"▦", description:"Vanilla survival, building, exploration, redstone, and the Ender Dragon.", art:"https://cdn.shopify.com/s/files/1/0544/6385/6835/articles/minecraft-steve_520x500_1e24ad84-e363-4058-9dbc-a8d6dfed16d7.png?v=1736853225" }
];

export const profiles = [
  { name:"GitHub", username:"dragonslayer20121", url:"https://github.com/dragonslayer20121", color:"#ffffff", mark:"GH" },
  { name:"Roblox", username:"keshavthehindugod", url:"", color:"#ffffff", mark:"R" },
  { name:"Discord", username:"deaddragon987", url:"", color:"#5865f2", mark:"D" },
  { name:"Instagram", username:"Aayush Anil · @dragonslayerthe1st", url:"https://www.instagram.com/dragonslayerthe1st/", color:"#e4405f", mark:"IG" },
  { name:"YouTube", username:"@dragonslayer64", url:"https://www.youtube.com/@dragonslayer64", color:"#ff0033", mark:"YT" },
  { name:"Steam", username:"Not added yet", url:"", color:"#ffffff", mark:"S" }
];

export const rankTiers = [
  { xp:0, title:"E-RANK HUNTER" }, { xp:100, title:"D-RANK HUNTER" },
  { xp:300, title:"C-RANK HUNTER" }, { xp:650, title:"B-RANK HUNTER" },
  { xp:1100, title:"A-RANK HUNTER" }, { xp:1800, title:"S-RANK HUNTER" },
  { xp:2800, title:"SHADOW COMMANDER" }, { xp:4200, title:"SHADOW MONARCH" }
];

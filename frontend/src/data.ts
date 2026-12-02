export type Theme = {
  id: string; title: string; kicker: string; tagline: string; accent: string;
  description: string; symbol: string; art?: string;
};

export const themes: Theme[] = [
  { id:"shadow", title:"SHADOW MONARCH", kicker:"THE SHADOWS ARE WAITING", tagline:"You can run from the shadows. They still answer to me.", accent:"#ef1738", symbol:"♜", description:"Command the darkness. A black-and-crimson realm shaped by shadow soldiers, monarch authority, and an awakening beyond limits." },
  { id:"naruto", title:"SHINOBI LEGACY", kicker:"THE WILL OF FIRE NEVER FADES", tagline:"A shinobi's true strength is the will to never give up.", accent:"#ff7817", symbol:"卍", description:"Feel the Will of Fire. A world of shinobi bonds, hidden villages, sealing arts, and the blazing resolve of the Nine-Tails." },
  { id:"black-clover", title:"WIZARD KING", kicker:"SURPASS YOUR LIMITS", tagline:"No magic? Then I'll surpass every limit with my own hands.", accent:"#f01836", symbol:"♣", description:"Break past your limits. Enter a realm of grimoires, rival squads, anti-magic, and the climb toward the Wizard King." },
  { id:"bleach", title:"SOUL REAPER", kicker:"UNLEASH YOUR SPIRITUAL PRESSURE", tagline:"Protect what matters, no matter the cost.", accent:"#65c8ff", symbol:"⚔", description:"A realm of Zanpakutō, Soul Reapers, hollow masks, and battles beyond life and death." },
  { id:"tensura", title:"RIMURU TEMPEST", kicker:"BUILD A NATION FROM NOTHING", tagline:"A new world can be built through unlikely bonds.", accent:"#58e5d0", symbol:"◆", description:"Azure magic, monster allies, evolving skills, and the calm authority of Rimuru Tempest." },
  { id:"jailer-2", title:"JAILER 2", kicker:"THE TIGER RETURNS", tagline:"A larger-than-life underworld in dark gold and crimson.", accent:"#d6a84f", symbol:"虎", description:"A tribute to Tiger Muthuvel Pandian and the Jailer legacy.", art:"/art/jailer-2.svg" },
  { id:"avengers", title:"THE AVENGERS", kicker:"EARTH'S MIGHTIEST", tagline:"Stand together when the world needs heroes.", accent:"#65a9ff", symbol:"A", description:"A cinematic world of heroic alliances, cosmic threats, and the power to stand together.", art:"/art/avengers.svg" },
  { id:"spider-verse", title:"SPIDER-VERSE", kicker:"INTO THE MULTIVERSE", tagline:"Leap between dimensions.", accent:"#e84dcb", symbol:"⌘", description:"Neon colours, glitch energy, web-slinging heroes, and infinite possibilities.", art:"/art/spider-verse.svg" },
  { id:"spider-brand-new-day", title:"BRAND NEW DAY", kicker:"A NEW DAY IN NEW YORK", tagline:"A fresh start for a familiar neighbourhood hero.", accent:"#e52c43", symbol:"✣", description:"Classic red-and-blue hero energy and street-level adventures.", art:"/art/brand-new-day.svg" },
  { id:"itachi", title:"ITACHI UCHIHA", kicker:"THE SHARINGAN", tagline:"A quiet path beneath crimson eyes.", accent:"#d51f3b", symbol:"写", description:"Crimson Sharingan light, silent crows, genjutsu, and the shadowed path of the Akatsuki." },
  { id:"boruto-roast", title:"BORUTO ERA", kicker:"THE NEXT GENERATION… APPARENTLY", tagline:"Average was removed from the bloodline.", accent:"#b7a1ff", symbol:"?", description:"A playful roast-world for the sequel era, where the power-ups arrive at suspicious speed." },
  { id:"life-cycle", title:"HUMAN QUESTLINE", kicker:"BORN TO STUDY. WORK. REPEAT.", tagline:"Who designed this tutorial?", accent:"#b8a5c9", symbol:"⌛", description:"Baby, school, exams, job, bills, retirement (maybe), then credits." },
  { id:"hunter-x-hunter", title:"HUNTER × HUNTER", kicker:"HUNTER EXAMINATION", tagline:"Beyond the limits of an ordinary adventure.", accent:"#72df9b", symbol:"✦", description:"Nen, dangerous exams, impossible journeys, and unforgettable rivalries." },
  { id:"thalapathy-vijay", title:"THALAPATHY VIJAY", kicker:"THE THALAPATHY WORLD", tagline:"Mass moments. Memorable roles.", accent:"#e7c46a", symbol:"★", description:"A tribute to Vijay's cinematic universe and big-screen energy." },
  { id:"kgf-rocky", title:"ROCKY BHAI", kicker:"THE EMPIRE OF GOLD", tagline:"A kingdom built with an unbreakable will.", accent:"#d9a45b", symbol:"₭", description:"Ambition, power, loyalty, and a rise from the streets to the gold fields." },
  { id:"pushpa", title:"PUSHPA RAJ", kicker:"THE RULE", tagline:"Thaggede Le.", accent:"#d9783c", symbol:"♠", description:"A rugged world of grit, swagger, forest trails, and a rise that refuses to bow." },
  { id:"kantara", title:"KANTARA", kicker:"THE DIVINE MYSTERY", tagline:"The land remembers.", accent:"#d9a84f", symbol:"ॐ", description:"A world rooted in land, ancient traditions, and the mysterious force that watches over the forest." },
  { id:"berserk-guts", title:"GUTS", kicker:"THE BLACK SWORDSMAN", tagline:"Keep moving forward through a dark fantasy world.", accent:"#a92d3d", symbol:"⚔", description:"A tribute to the Black Swordsman and the world of Berserk." },
  { id:"minecraft", title:"MINECRAFT", kicker:"THE BLOCKY OVERWORLD", tagline:"Start with nothing and shape your own world.", accent:"#73d477", symbol:"▦", description:"Vanilla survival, building, exploration, redstone, and the Ender Dragon." }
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

// أضف لعبة جديدة بسطر واحد: id = اسم الفولدر جوه games أو apps
const BRAND="Ammar Games";
const ITEMS=[
{id:"comet-rush-3d",t:"كومِت رَش",d:"جري سريع بمستويات وعوائق",e:"🏃",c:["#1de9b6","#0b6b8a"],cat:"3d",new:1},
{id:"dune-breakers-3d",t:"كاسرو الكثبان",d:"حرب دبابات في الصحرا",e:"🛡️",c:["#ffb02e","#a1400f"],cat:"3d",new:1},
{id:"neon-highway-3d",t:"طريق النيون",d:"سباق بالليل في طريق نيون",e:"🏎️",c:["#22d3ee","#5b21b6"],cat:"3d",new:1},
{id:"sky-hunters-3d",t:"صيّادو السما",d:"حرب طيارات بمستويات",e:"✈️",c:["#ff3d7f","#4c1d95"],cat:"air",new:1},
{id:"night-glider-3d",t:"جناح الليل",d:"تحليق ليلي بين الأبراج",e:"🦇",c:["#a78bfa","#1e1b4b"],cat:"air",new:1},
{id:"tank-war",t:"حرب الدبابات 3D",d:"دبابات بحسابات ونقاط",e:"💥",c:["#ff7a45","#7c2d12"],cat:"3d"},
{id:"battle-hub",t:"BATTLE ARENA",d:"لوبي ومودات وتسجيل دخول",e:"🔥",c:["#ff4d6d","#4a044e"],cat:"war"},
{id:"battle-arena",t:"Arena أونلاين",d:"العب أونلاين مع صحابك",e:"🌐",c:["#4dabff","#1e3a8a"],cat:"war"},
{id:"nova-zone",t:"NOVA ZONE",d:"لعبة 3D حرب وإثارة",e:"🚀",c:["#c77dff","#240046"],cat:"war"},
{id:"air-war-modes",t:"حرب الطيارات",d:"مودات وأونلاين",e:"🛩️",c:["#38bdf8","#0c4a6e"],cat:"air"},
{id:"air-combat-vip",t:"Air Combat VIP",d:"حرب طيارات ومغامرات جوية",e:"👑",c:["#facc15","#713f12"],cat:"air"},
{id:"zombie-fight",t:"قتال الزومبي",d:"اصمد قدام الزومبي",e:"🧟",c:["#86efac","#14532d"],cat:"war"},
{id:"pharaoh-treasures",t:"كنوز الفراعنة",d:"اجمع الكنوز وتجنب الفخاخ",e:"🏺",c:["#fbbf24","#78350f"],cat:"arcade"},
{id:"blood-donation",t:"Blood Donation",d:"تطبيق للتبرع بالدم",e:"🩸",c:["#ff3b3b","#7f1d1d"],cat:"apps",app:1},
{id:"food-donation",t:"Food Donation",d:"تطبيق للتبرع بالأكل",e:"🥗",c:["#5cd64b","#166534"],cat:"apps",app:1},
{id:"egyptian-food-bank",t:"بنك الطعام المصري",d:"تبرع بالمال بالعربي والإنجليزي",e:"🌾",c:["#16a34a","#052e16"],cat:"apps",app:1}
];
const CATS=[["all","الكل"],["3d","3D"],["air","طيارات"],["war","حرب وأونلاين"],["arcade","أركيد"],["apps","تطبيقات"]];

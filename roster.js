export const roster=[
['Titan',1.15,1.22,'#d39b75','#49302a','short','#2864db','Titan Bomb','bomb',96,55],['El Fuego',.89,.83,'#c98c61','#d93839','mask','#d93839','Firestorm Splash','splash',62,98],['The Mountain',1.40,1.55,'#b57d59','#372922','bald','#252a36','Avalanche Slam','bomb',100,32],['Viper',.98,.87,'#e1b18a','#25212a','mohawk','#28965d','Venom Splash','splash',70,96],['Nightmare',1.18,1.25,'#c99476','#25222d','mask','#24232b','Doom Chokeslam','bomb',94,58],['Iron Wolf',1.08,1.14,'#d2a078','#815032','long','#6a727f','Wolf Fang Cutter','cutter',88,70],['The Phantom',1,.94,'#b78163','#e6e5ef','mask','#6433a5','Phantom DDT','cutter',72,85],['Big Mack',1.1,1.55,'#895638','#211b19','short','#d18b28','Mack Truck','bomb',98,43],['Ace Lightning',.93,.82,'#edbd96','#e9b94c','spike','#1bafca','Lightning Kick','splash',65,100],['Reaper',1.06,1.02,'#c18e71','#211e25','long','#39234e','Reaper Neckbreaker','cutter',80,78],['Samurai',.96,.95,'#d6a07b','#221e20','bun','#a92435','Rising Dragon','kick',82,89],['Golden King',1.12,1.15,'#996441','#231e1b','bald','#d5a43b','Royal Suplex','bomb',90,82]].map(([name,h,w,skin,hair,cut,color,finisher,animation,power,speed],i)=>({name,h,w,skin,hair,cut,color,finisher,animation,power,speed,beard:[0,2,5,11].includes(i),singlet:[2,7].includes(i),style:power>85?'Powerhouse':speed>90?'High flyer':'Technician'}));
export const moves=[['strike','Punch',8,12],['kick','Superkick',11,16],['slam','Body slam',12,17],['dive','Flying elbow',15,23],['reverse','Block & counter',5,9],['finish','Finisher',0,0],['pin','Pin',0,0]];
const specs=[[5,46,'bomb'],[4,39,'splash'],[7,60,'avalanche'],[4,40,'spin'],[6,53,'choke'],[5,45,'cutter'],[5,44,'ddt'],[6,55,'truck'],[4,38,'kick'],[5,48,'neck'],[5,47,'dragon'],[6,52,'suplex']];
roster.forEach((f,i)=>{[f.unlock,f.damage,f.animation]=specs[i]});

export const women=[
['Athena',1.07,1.12,'#c99170','#49302a','braid','#d3a137','Olympus Bomb',5,48,'bomb',95,63],
['Scarlet Fury',.98,.94,'#e8b492','#a72b25','long','#c62b45','Crimson Cutter',5,45,'cutter',86,82],
['Luna Eclipse',.85,.74,'#e6ba9d','#d6d9ed','long','#7656c5','Moonfall Splash',4,39,'splash',60,99],
['La Tormenta',.9,.8,'#b67d53','#f3cf43','mask','#147d99','Thunder Spiral',4,41,'spin',67,96],
['Valkyrie',1.2,1.28,'#e0af87','#e5b74e','braid','#576981','Valhalla Slam',7,60,'avalanche',100,39],
['Jade Vortex',.94,.85,'#bd8764','#22202a','bun','#22975e','Emerald DDT',5,44,'ddt',72,87],
['Black Widow',1,.99,'#b57c5b','#d83e50','mask','#29232d','Widow Chokeslam',6,53,'choke',92,66],
['Nova Storm',.88,.78,'#d69b73','#54cce6','spike','#2874dc','Supernova Kick',4,38,'kick',63,100],
['Diamond Queen',1.03,1.04,'#855238','#28212c','long','#e5d4e7','Diamond Suplex',6,52,'suplex',90,82],
['Raven',.96,.88,'#d2a182','#171820','long','#493064','Raven Neckbreaker',5,48,'neck',80,78],
['Dragon Empress',.92,.84,'#d6a17b','#211e20','bun','#b93138','Empress Rising Kick',5,47,'dragon',82,89],
['Iron Rose',1.06,1.35,'#9b6344','#39242d','short','#b34572','Rose Rampage',6,55,'truck',98,45]
].map(([name,h,w,skin,hair,cut,color,finisher,unlock,damage,animation,power,speed])=>({name,h,w,skin,hair,cut,color,finisher,unlock,damage,animation,power,speed,female:true}));
roster.push(...[
['The Outlaw',1.12,1.25,'#c28e69','#382a23','short','#34343c','Outlaw Bomb',6,55,'bomb',97,62,{beard:true,tattoo:true}],
['Dark Titan',1.29,1.02,'#d1a080','#17151c','long','#392c50','Darkness Drop',6,57,'choke',96,64,{singlet:true}],
['Yokozan',1.04,1.65,'#c99572','#211c22','bun','#a42d35','Sumo Crush',8,65,'crush',100,28,{sumo:true}],
['The Gladiator',1.08,1.23,'#b97849','#211c1c','short','#bd2869','Gladiator Press',6,58,'press',99,76,{muscle:true}]
].map(([name,h,w,skin,hair,cut,color,finisher,unlock,damage,animation,power,speed,extra])=>({name,h,w,skin,hair,cut,color,finisher,unlock,damage,animation,power,speed,style:'Powerhouse',...extra})));

roster.push({name:'Riot',h:1.11,w:1.18,skin:'#ce986d',hair:'#f04439',cut:'mohawk',color:'#d83b35',finisher:'Riot Bomb',unlock:6,damage:56,animation:'bomb',power:94,speed:79,beard:true,beardColor:'#50352b',style:'Powerhouse',height:'6′4″',weight:275},{name:'Neon Havoc',h:.98,w:.88,skin:'#dfb18c',hair:'#24bfff',hairAccent:'#a85bff',cut:'mohawk',color:'#492c80',finisher:'Neon Thunder Kick',unlock:4,damage:49,animation:'kick',power:78,speed:98,style:'High flyer',height:'5′11″',weight:210});

roster.push({name:'The Tribal King',h:1.08,w:1.18,skin:'#bb825c',hair:'#19191e',cut:'long',color:'#24242a',finisher:'Royal Spear',unlock:5,damage:62,animation:'spear',power:98,speed:88,beard:true,beardColor:'#232024',tribal:true,style:'Powerhouse',height:'6′3″',weight:265});
roster.push(...[
{name:'The Colossus',h:1.32,w:1.48,skin:'#c99b80',hair:'#63402e',cut:'bald',color:'#292932',finisher:'Colossus Chokeslam',unlock:7,damage:65,animation:'choke',power:99,speed:48,beard:true,giantLook:'colossus',singlet:true,height:'7′1″',weight:390},
{name:'The Undertaker of Doom',h:1.26,w:1.12,skin:'#c49a7b',hair:'#382a25',cut:'long',color:'#18181e',finisher:'Graveyard Piledriver',unlock:6,damage:63,animation:'piledriver',power:97,speed:72,beard:true,giantLook:'doom',height:'6′10″',weight:310},
{name:'The Great Titan',h:1.36,w:1.29,skin:'#b78458',hair:'#211d1b',cut:'long',color:'#bd202b',finisher:'Titan Skull Crush',unlock:7,damage:68,animation:'crush',power:100,speed:39,giantLook:'titan',height:'7′3″',weight:350},
{name:'The Immortal Giant',h:1.38,w:1.68,skin:'#d19b77',hair:'#35261f',cut:'short',color:'#242424',finisher:'Giant Body Splash',unlock:8,damage:72,animation:'splash',power:100,speed:25,giantLook:'immortal',height:'7′4″',weight:520}
].map(f=>({...f,style:'Powerhouse'})));

roster.push(...[
{name:'Steel Venom',h:1.14,w:1.22,skin:'#c79573',hair:'#dce4ed',cut:'spike',color:'#9d2638',finisher:'Venom Bomb',unlock:5,damage:62,animation:'bomb',power:95,speed:91,height:'6′5″',weight:280,singlet:true,required:10},
{name:'The Warlord',h:1.30,w:1.45,skin:'#ad7855',hair:'#d5a43b',cut:'mask',color:'#29232c',finisher:'War Hammer',unlock:5,damage:75,animation:'choke',power:100,speed:85,height:'7′0″',weight:365,singlet:true,required:20},
{name:'The Almighty',h:1.39,w:1.52,skin:'#d2a078',hair:'#f2edf8',cut:'long',color:'#d5a43b',finisher:'Armageddon',unlock:4,damage:90,animation:'press',power:100,speed:100,height:'7′5″',weight:410,singlet:true,required:40}
].map(f=>({...f,style:'Legend'})));

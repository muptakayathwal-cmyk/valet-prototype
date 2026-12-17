/* Sample data and shared state. Everything stays in this browser (localStorage). */
const KEY='valet-prototype-v3', HERO='KA 05 MR 4182', FEE=150, LIMIT=2000, MIN=60000;
const now=()=>Date.now();
const clock=t=>new Date(t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',hour12:true}).toLowerCase().replace(/\u202f|\u00a0/g,' ');
const mins=t=>Math.max(0,Math.round((now()-t)/MIN));
const ago=t=>{const m=mins(t);return !m?'Now':m<60?m+' min':Math.floor(m/60)+' h '+(m%60)+' min';};
const rs=n=>'Rs\u00a0'+Number(n).toLocaleString('en-IN');
const SIDES=['Front','Right side','Rear','Left side'];
const SAMPLE={'Front':'img/front.jpg','Right side':'img/right.jpg','Rear':'img/rear.jpg','Left side':'img/left.jpg'}, CLOSE='img/close-arrival.jpg', SCRATCH='img/close-now.jpg';
const IMG={'Front':'front','Right side':'right','Rear':'rear','Left side':'left'};
const ISSUES=[
 {k:'damage',tint:'grey',label:'My car is damaged',icon:'alert-triangle',best:'refund',ask:'Where is the mark?',photo:1},
 {k:'late',tint:'grey',label:'My car is taking too long',icon:'clock',best:'fix',ask:'Anything we should know?'},
 {k:'wrong',tint:'grey',label:'This is not my car',icon:'repeat',best:'fix',ask:'What did we bring you?'},
 {k:'key',tint:'grey',label:'My key is missing',icon:'key',best:'fix',ask:'Anything we should know?'},
 {k:'item',tint:'grey',label:'Something is gone from my car',icon:'package',best:'up',ask:'What is missing, and where was it?'},
 {k:'charge',tint:'grey',label:'I was charged wrongly',icon:'credit-card',best:'refund',ask:'What should it have been?'},
 {k:'other',tint:'grey',label:'Something else',icon:'help-circle',best:'feedback',ask:'Tell us what happened'}];
const ANSWERS={fix:{title:'Fix it now',detail:'Send someone to help',icon:'tool',tint:'grey'},refund:{title:'Refund an amount',detail:'Your limit is Rs 2,000',icon:'credit-card',tint:'grey'},feedback:{title:'Save as feedback',detail:'Thank the guest and close it',icon:'message-square',tint:'grey'},up:{title:'Send higher up',detail:'The parking manager calls the guest',icon:'arrow-up-right',tint:'grey'}};
const issueType=k=>ISSUES.find(i=>i.k===k);
const PICKUPS=['Main entrance','Lobby side door','Basement lift'];

function seed(){const t=now();const c=(id,plate,car,spot,key,valet,inMin,x={})=>({id,plate,car,hue:car.split(',')[0].toLowerCase(),spot,key,valet,inAt:t-inMin*MIN,status:'Parked',paid:false,confirmed:true,phone:'98450 11223',code:String(1000+(id*577)%9000),photos:null,log:[],...x});
 const cars=[
  c(1,'KA 51 HC 0926','Blue, manual','B1, 08',19,'Joseph',131,{status:'Waiting',askAt:t-9*MIN,help:{by:'Imran',what:'Cannot find the key',at:t-5*MIN}}),
  c(2,'KA 03 NB 7710','White, automatic','B2, 03',44,'Anil',96,{status:'On the way',askAt:t-14*MIN,by:'Anil'}),
  c(3,'KA 01 MX 3308','Black, automatic','B2, 09',12,'Sameer',74,{status:'Waiting',askAt:t-3*MIN}),
  c(4,'KA 04 JK 6125','Red, manual','G, 05',8,'Sameer',152,{status:'Ready',askAt:t-17*MIN,by:'Divya',paid:'UPI',proof:'img/close-red-arrival.jpg',log:[[t-152*MIN,'Sameer took 4 photos'],[t-150*MIN,'Guest confirmed the photos'],[t-145*MIN,'Sameer parked at G, 05'],[t-17*MIN,'Guest asked for the car'],[t-9*MIN,'Divya is at Main entrance'],[t-6*MIN,'Guest reported damage']]}),
  c(5,'KA 02 KL 9047','Grey, automatic','B2, 07',31,'Imran',188,{paid:'Card'}),
  c(6,'TN 09 CB 4471','White, manual','B2, 18',22,'Anil',143),
  c(7,'KA 05 NA 1290','Silver, automatic','B1, 15',17,'Sameer',121,{paid:'UPI'}),
  c(8,'KA 41 EM 7834','Green, manual','B3, 02',52,'Ravi',110),
  c(9,'MH 12 RT 5566','White, manual','B2, 05',36,'Divya',104,{confirmed:false}),
  c(10,'KA 53 ZP 2047','Black, automatic','B1, 11',15,'Imran',93,{paid:'Cash'}),
  c(11,'KA 01 HH 8812','Blue, automatic','B3, 10',55,'Joseph',88),
  c(12,'KA 04 TR 3390','Grey, manual','G, 12',6,'Ravi',67,{paid:'UPI'}),
  c(13,'AP 39 DL 1178','Red, automatic','B2, 02',29,'Anil',61),
  c(14,'KA 03 MW 6651','Red, manual','B1, 04',11,'Divya',47),
  c(15,'KA 05 LS 9903','Silver, manual','B3, 16',58,'Sameer',39,{confirmed:false}),
  c(16,'KA 02 GD 4415','Green, automatic','B2, 12',24,'Imran',28)];
 return {v:1,cars,nextId:17,
  issues:[{id:5,car:4,k:'damage',at:t-6*MIN,note:'New scratches by the front wheel',photo:'img/close-red-now.jpg',proofKey:'red',status:'Open'},{id:1,car:1,k:'key',at:t-4*MIN,note:'I have a flight at 11',status:'Open'},{id:2,car:2,k:'late',at:t-2*MIN,note:'',status:'Open'},
   {id:3,plate:'KA 02 AB 7719',k:'charge',at:t-95*MIN,note:'Charged twice',status:'Settled',answer:{k:'refund',amount:150,reason:'You were charged twice',at:t-92*MIN}},
   {id:4,plate:'KA 01 MJ 5531',k:'wrong',at:t-160*MIN,note:'',status:'Settled',answer:{k:'fix',reason:'We brought the right car in 6 minutes',at:t-158*MIN}}],
  nextIssue:6,base:{cars:62,UPI:38*FEE,Card:9*FEE,Cash:15*FEE,tips:2140,refunds:150},counted:'',hero:null};}

let S;
function load(){try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){}if(!S||S.v!==1){S=seed();save();}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){/* storage full or blocked: keep working in memory */}}
const car=id=>S.cars.find(c=>c.id===+id);
const hero=()=>car(S.hero);
const log=(c,text,t=now())=>c.log.push([t,text]);
/* The arrival photo that belongs next to the guest's photo */
const proofOf=c=>c.proof||(c.photos?(c.sample?CLOSE:c.photos['Right side']||c.photos.Front||Object.values(c.photos)[0]):null);
const pathN=i=>({Open:2,Answered:3,'Sent higher up':2,Settled:4})[i.status];
/* Open issues on cars this valet parked or returned */
const valetIssues=v=>S.issues.filter(i=>i.car&&!i.vdone&&(car(i.car).valet===v||car(i.car).by===v||i.who===v));
const carIssue=c=>c&&[...S.issues].reverse().find(i=>i.car===c.id&&!i.seen);
const plateOf=i=>i.car?car(i.car).plate:i.plate;
const openIssues=()=>S.issues.filter(i=>i.status==='Open').sort((a,b)=>a.at-b.at);
/* Who is signed in. Shown at the top of the side panel and on My jobs */
const STAFF={Meera:{full:'Meera Iyer',role:'Valet manager',shift:'3 pm to 11 pm',id:'VM 1042'},Sameer:{full:'Sameer Khan',role:'Valet',shift:'3 pm to 11 pm',id:'V 204'}};
const VALETS=['Sameer','Imran','Anil','Divya','Joseph','Ravi'];
const LEVELS=['G','B1','B2','B3'], PAINTS=['orange','silver','white','black','grey','red','blue','green'];
/* Cars in and out for each hour. Sample numbers. */
const HOURS=[[6,2],[9,3],[12,5],[10,8],[7,9],[8,6],[11,7],[14,9]];
const hourRows=()=>HOURS.map((v,i)=>{const h=new Date(now()-(HOURS.length-1-i)*36e5).getHours();return [((h+11)%12+1)+(h<12?'a':'p'),...v];});
const valetJob=v=>S.cars.find(c=>c.by===v&&['Valet assigned','On the way','Ready'].includes(c.status));

/* A car that is already checked in, for people who open the guest view first */
function makeHero(minsAgo=12){if(hero())return hero();const t=now()-minsAgo*MIN;const c={id:S.nextId++,plate:HERO,car:'Orange, automatic',hue:'orange',spot:'B2, 14',key:27,valet:'Sameer',inAt:t,status:'Parked',paid:false,confirmed:false,phone:'98450 04182',code:'4729',photos:{...SAMPLE},sample:true,log:[]};
 log(c,'Sameer took 4 photos',t);log(c,'Parked at B2, 14',t+8*MIN);S.cars.unshift(c);S.hero=c.id;return c;}
/* Jump straight to a reported scratch */
function makeDamage(){S=seed();const c=makeHero(142);const t=now();c.log=[[t-142*MIN,'Sameer took 4 photos'],[t-140*MIN,'Guest confirmed them'],[t-134*MIN,'Parked at B2, 14'],[t-18*MIN,'Guest asked for the car'],[t-9*MIN,'Sameer returned the car'],[t-6*MIN,'Guest reported damage']];c.confirmed=true;c.status='Returned';c.by='Sameer';c.paid='UPI';
 S.issues.push({id:S.nextIssue++,car:c.id,k:'damage',at:t-6*MIN,note:'New scratches near the front wheel',photo:SCRATCH,sample:true,status:'Open'});save();}

/* Other valets move their cars on their own so the story never gets stuck */
function simulate(){let ch=false;for(const c of S.cars){if(!c.by||c.by==='Sameer'||!c.byAt)continue;const s=(now()-c.byAt)/1000;
  if(c.status==='Valet assigned'&&s>10){c.status='On the way';log(c,`${c.by} scanned the right key`);ch=true;}
  else if(c.status==='On the way'&&s>25){c.status='Ready';log(c,`${c.by} is at ${c.pickup||PICKUPS[0]}`);ch=true;}}
 if(ch)save();return ch;}

// WhatsApp stickers with your own character, for the Android app. Each is a place on campus that was drawn and cut out beforehand
// (public/stickers, made by build/stickers_bake.mjs); only the character is drawn here, by the same scene from the same spot, and laid into it.
var STICKERS = (function(){
var T=['#f2bd7c','#e2a06f','#c98a55','#a8693c'],N='#1c1b3a';
var L=o=>Object.assign({skin:T[0],cut:'side',hair:'#2a1c16',face:'',extra:'',wear:'tee',top:'#3b6fe0',trim:'#ffd21f',low:'long',legs:'#34406e',shoe:'#f4f1e8',bag:''},o);
var at=(k,P,x,y,z,a=0,az=0)=>k.mul(k.joint(P,x,y,z,0,az),k.place(0,0,0,a,1));
var hand=(k,P,name,i)=>{var s=i?1:-1,a=k.ARMS[name][i];return k.joint(k.joint(P,s*.66,1.9,0,a[0],s*a[1]),0,-.44,0,a[2],s*a[3])};
var SET=[
{id:'on-my-way',say:['On my way'],c:'#ffd21f',h:1.5,tall:4.5,pitch:.34,draw(k,P){P=at(k,P,0,0,0,-.28);var b=k.b;
 b('#8a5a2b',5.1,.5,2.5,0,.25,0,P);b('#6f4521',.28,1.9,2.6,-2.55,0,0,P);b('#6f4521',.28,1.25,2.6,2.55,0,0,P);b('#f4f1e8',4.9,.36,2.36,0,.75,0,P);b('#ffffff',1.15,.4,1.9,-1.85,1.05,-.1,P);b('#d9dff2',1.16,.1,1.91,-1.85,1.1,-.1,P);
 var Q=k.joint(P,1.18,1.95,-.1,0,Math.PI/2);k.dress(Q,L({cut:'curly',top:'#35b44a',trim:'#f4f1e8'}),{t:1,on:true,arms:'bedphone',mood:'calm',head:[.1,.12,0]});
 b('#ea3f2e',3,1.72,1.9,.98,1.08,-.05,P);b('#ffd21f',.16,1.74,1.92,-.1,1.08,-.05,P);b('#c02414',3.02,.14,1.94,.98,1.06,-.05,P);[.55,1.35,2.15].forEach(x=>b('#ff6a55',.3,1.74,1.92,x,1.08,-.05,P))}},
{id:'five-more-minutes',say:['5 more','minutes'],c:'#ffffff',h:1.55,tall:3.9,pitch:.16,zzz:1,draw(k,P){P=at(k,P,0,0,0,.18);var b=k.b;
 var Q=k.joint(P,0,-.05,-.12,.34,0);k.dress(Q,L({skin:T[1],cut:'wolf',hair:'#3a2417',wear:'hoodie',top:'#8a54d6',trim:'#f4f1e8'}),{t:1,on:true,pose:'',arms:'table',mood:'sleep',head:[.1,.16,.24]});
 b('#c98d4f',3.5,.18,1.5,0,1.18,.95,P);b('#a5713a',3.5,.1,.08,0,1.14,1.7,P);b('#8a5a2b',.16,1.2,.16,-1.55,0,1.5,P);b('#8a5a2b',.16,1.2,.16,1.55,0,1.5,P);
 b('#3b6fe0',1.1,.16,.8,-1.0,1.36,1.05,P);b('#f4f1e8',1.02,.06,.76,-1.0,1.52,1.05,P);b('#ea3f2e',1.04,.15,.78,-.98,1.58,1.05,P);
 var C=at(k,P,1.18,1.36,1.15,-.25);b('#ea3f2e',.78,.72,.34,0,.1,0,C);b('#f4f1e8',.58,.52,.04,0,.2,.18,C);b(N,.05,.22,.03,0,.44,.21,C);b(N,.2,.05,.03,.08,.44,.21,C);b('#ffd21f',.26,.2,.26,-.25,.84,0,C);b('#ffd21f',.26,.2,.26,.25,.84,0,C);b(N,.12,.14,.2,-.26,0,0,C);b(N,.12,.14,.2,.26,0,0,C)}},
{id:'im-cooked',say:["I'm cooked"],c:'#ff8a1f',h:1.55,tall:4.35,pitch:.2,draw(k,P){P=at(k,P,0,0,0,.2);var b=k.b;
 k.dress(k.joint(P,0,.3,0,0,0),L({skin:T[0],cut:'spike',hair:'#1f1712',extra:'glasses',wear:'shirt',top:'#9fc4ff',trim:'#3b6fe0'}),{t:1,on:true,arms:'shrug',mood:'wow',head:[0,-.04,.08]});
 var pot='#3a3f55',pd='#2b2f42';[[2.5,1.7],[2.1,2.1],[1.7,2.5]].forEach(v=>{b(pot,v[0],1.15,v[1],0,.5,0,P)});[[2.7,1.8],[2.25,2.25],[1.8,2.7]].forEach(v=>b('#6b7391',v[0],.16,v[1],0,1.6,0,P));[[2.2,1.45],[1.45,2.2],[1.85,1.85]].forEach(v=>b('#ff9a3a',v[0],.05,v[1],0,1.74,0,P));
 b(pd,.5,.22,.5,-1.5,1.2,0,P);b(pd,.5,.22,.5,1.5,1.2,0,P);[[-.75,.75],[.8,.6],[.55,.85],[-.5,.95]].forEach((v,i)=>b('#ffd9a0',.2+i%2*.08,.14,.2,v[0],1.77,v[1],P));
 b('#6f4521',2.6,.22,.3,0,0,.5,P);b('#8a5a2b',.3,.2,2.2,.3,.06,0,P);
 [[-1.1,.9,.9],[-.65,1.15,.6],[-.2,1.2,.95],[.3,1.2,.65],[.75,1.1,1],[1.15,.85,.7],[-1.3,.2,.6],[1.35,.2,.75]].forEach(v=>{b('#ea3f2e',.42,v[2]*.62,.3,v[0],.05,v[1],P);b('#ff8a1f',.32,v[2]*.78,.28,v[0],.05,v[1]+.06,P);b('#ffd21f',.18,v[2]*.46,.28,v[0],.05,v[1]+.13,P)})}},
{id:'maggi',say:['Maggi?'],c:'#ffd21f',h:1.72,tall:3.35,pitch:.2,steam:[.5,.47],draw(k,P){P=at(k,P,0,0,0,-.14);var b=k.b;k.dress(P,L({skin:T[1],cut:'long',hair:'#2a1c16',wear:'hoodie',top:'#f0559b',trim:'#ffffff'}),{t:1,on:true,arms:'hold',mood:'',head:[.05,.02,-.08]});
 var B=at(k,P,0,.92,.98);[[1.05,.7],[.7,1.05],[.9,.9]].forEach(v=>b('#ea3f2e',v[0],.4,v[1],0,0,0,B));[[1.2,.8],[.8,1.2],[1.02,1.02]].forEach(v=>b('#ff6a55',v[0],.14,v[1],0,.38,0,B));
 [[-.3,.1],[.02,.28],[.3,.02],[-.1,-.2],[.2,-.3],[-.32,-.22],[.3,.3],[-.28,.36]].forEach((v,i)=>{b(i%2?'#ffd667':'#f5b93a',.36,.16+i%3*.05,.3,v[0],.44,v[1],B)});[[-.15,.2],[.2,.15],[.05,-.1]].forEach(v=>b('#3fa455',.1,.06,.1,v[0],.66,v[1],B));
 var K=k.joint(B,.3,.5,.1,-.25,-.42);b('#c7cede',.07,1.0,.07,0,0,0,K);b('#c7cede',.24,.1,.07,0,0,0,K)}},
{id:'mess-again',say:['Mess food,','again?'],c:'#ffffff',h:1.7,tall:3.45,pitch:.3,draw(k,P){P=at(k,P,0,0,0,.14);var b=k.b;k.dress(P,L({skin:T[0],cut:'none',cut:'turban',hair:'#1f1712',face:'beard',wear:'stripe',top:'#35b44a',trim:'#ff8a1f'}),{t:1,on:true,arms:'hold',mood:'calm',head:[.1,.16,.14]});
 var B=at(k,P,0,1,1);b('#aeb7cc',1.95,.08,1.2,0,0,0,B);b('#c9d1e2',1.95,.16,.08,0,0,.6,B);b('#c9d1e2',1.95,.16,.08,0,0,-.6,B);b('#c9d1e2',.08,.16,1.2,-.97,0,0,B);b('#c9d1e2',.08,.16,1.2,.97,0,0,B);b('#c9d1e2',.05,.14,1.15,-.25,.04,0,B);b('#c9d1e2',.7,.14,.05,-.6,.04,0,B);
 b('#f2a51f',.56,.14,.44,-.6,.06,-.3,B);b('#4f8f3a',.56,.14,.44,-.6,.06,.3,B);[[-.72,.32],[-.5,.24],[-.6,.42]].forEach(v=>b('#f4f1e8',.13,.07,.13,v[0],.18,v[1],B));b('#fbf8ee',.56,.22,.95,.1,.06,0,B);b('#fffdf5',.36,.12,.6,.1,.26,0,B);[0,1,2].forEach(i=>{b('#e3b573',.48,.07,.8,.64+i*.02,.07+i*.07,0,B);b('#b9803f',.12,.02,.14,.55+i*.1,.145+i*.07,.1-i*.15,B)})}},
{id:'submitted-1159',say:['Submitted','at 11:59'],c:'#7ee08a',h:1.62,tall:4.25,pitch:.18,draw(k,P){P=at(k,P,0,0,0,.42);k.dress(P,L({skin:T[2],cut:'curly',hair:'#1f1712',extra:'phones',wear:'hoodie',top:'#12a5a0',trim:'#ffd21f'}),{t:1,on:true,pose:'desk',arms:'cheer',mood:'',head:[-.28,-.06,-.08]});
 var b=k.b;b('#ea3f2e',.34,.4,.34,-.72,1.54,1.3,P);b('#5a3218',.26,.04,.26,-.72,1.92,1.3,P);b('#ea3f2e',.1,.22,.1,-.94,1.62,1.3,P)}},
{id:'wait-for-me',say:['Wait for me!'],c:'#ffd21f',h:1.5,tall:4.05,pitch:.1,wind:1,draw(k,P){P=at(k,P,-.1,0,0,1.02);k.cycle(P,k.dye('#ea3f2e'));k.dress(k.joint(P,0,.52,-.3,.14,0),L({skin:T[1],cut:'pony',hair:'#2a1c16',wear:'tee',top:'#38aef0',trim:'#ffd21f',bag:'#ff8a1f'}),{t:1,on:true,ride:1,sw:.55,mood:'wow',head:[-.45,0,0]})}},
{id:'got-it',say:['Got it'],c:'#7ee08a',h:2.02,tall:2.75,draw(k,P){P=at(k,P,-.05,0,0,-.22);k.dress(P,L({skin:T[1],cut:'scarf',hair:'#1f1712',wear:'kurta',top:'#ffb733',trim:'#8a54d6'}),{t:1,on:true,arms:'thumb',mood:'wink',head:[-.05,0,-.1]})}},
{id:'nope',say:['Nope'],c:'#ff6a55',h:2.02,tall:2.75,draw(k,P){P=at(k,P,0,0,0,.2);k.dress(P,L({skin:T[3],cut:'flat',hair:'#14100d',extra:'shades',wear:'jacket',top:'#2b2f42',trim:'#ea3f2e'}),{t:1,on:true,arms:'cross',mood:'calm',head:[-.3,.02,.1]})}},
{id:'no-idea',say:['No idea'],c:'#ffffff',h:1.98,tall:2.85,draw(k,P){P=at(k,P,0,0,0,-.12);k.dress(P,L({skin:T[0],cut:'bun',hair:'#4a2c1a',extra:'glasses',wear:'stripe',top:'#ff8a1f',trim:'#ffffff'}),{t:1,on:true,arms:'shrug',mood:'calm',head:[.1,-.04,.2]})}},
{id:'let-me-think',say:['Let me think'],c:'#9fe0ff',h:2.02,tall:2.75,dots:1,draw(k,P){P=at(k,P,0,0,0,-.2);k.dress(P,L({skin:T[2],cut:'side',hair:'#1f1712',face:'moustache',wear:'shirt',top:'#f4f1e8',trim:'#3b6fe0'}),{t:1,on:true,arms:'think',mood:'calm',head:[.3,-.14,-.08]})}},
{id:'congrats',say:['Congrats!'],c:'#ffd21f',h:1.95,tall:3.9,confetti:1,draw(k,P){var b=k.b;P=at(k,P,0,0,0,.1);k.dress(P,L({skin:T[0],cut:'wolf',hair:'#2a1c16',wear:'tee',top:'#ea3f2e',trim:'#ffffff'}),{t:1,on:true,arms:'lift',mood:'',head:[0,-.1,0]});
 var C=at(k,P,0,3.25,.25),g='#ffc21f',d='#d99400';b('#6f4521',.72,.2,.5,0,0,0,C);b(d,.4,.12,.3,0,.2,0,C);b(g,.18,.3,.18,0,.3,0,C);b(g,.5,.16,.42,0,.56,0,C);b(g,.82,.56,.6,0,.7,0,C);b('#ffe27a',.92,.12,.7,0,1.24,0,C);b('#fff3c0',.12,.4,.03,-.24,.78,.31,C);[-1,1].forEach(s=>{b(d,.2,.1,.14,s*.5,1.1,0,C);b(d,.1,.42,.14,s*.6,.76,0,C);b(d,.2,.1,.14,s*.5,.7,0,C)})}},
{id:'thank-you',say:['Thank you'],c:'#ffb3d6',h:2.02,tall:2.75,hearts:1,draw(k,P){P=at(k,P,0,0,0,.12);k.dress(P,L({skin:T[1],cut:'long',hair:'#1f1712',wear:'kurta',top:'#8a54d6',trim:'#ffd21f',low:'skirt'}),{t:1,on:true,arms:'namaste',mood:'',head:[-.05,.12,.08]})}},
{id:'so-cold',say:['So cold'],c:'#9fe0ff',h:1.75,tall:3.5,snow:1,draw(k,P){var b=k.b;P=at(k,P,0,0,0,-.16);k.dress(P,L({skin:T[0],cut:'cap',hair:'#2a1c16',extra:'phones',wear:'hoodie',top:'#3b6fe0',trim:'#ea3f2e'}),{t:1,on:true,arms:'calm',mood:'wow',head:[.06,.04,-.1]});
 var q='#d8a24a',r='#b57f2c';b(q,1.95,1.95,1.15,0,.12,0,P);b(q,2.15,1.0,1.35,0,.02,0,P);b(r,1.5,.36,1.2,0,1.78,.02,P);b(r,.16,2,.06,.18,.1,.66,P);b(r,2.17,.14,1.37,0,.3,0,P);b('#f0c87c',1.97,.14,1.17,0,1.3,0,P);b('#f0c87c',1.97,.14,1.17,0,.98,0,P)}},
{id:'chai',say:['Chai?'],c:'#ffb066',h:2.0,tall:2.95,steam:[.71,.36],draw(k,P){var b=k.b;P=at(k,P,-.15,0,0,-.18);k.dress(P,L({skin:T[2],cut:'flat',hair:'#1f1712',face:'beard',wear:'kurta',top:'#f4f1e8',trim:'#35b44a'}),{t:1,on:true,arms:'offer',mood:'',head:[-.12,0,-.1]});
 var H=hand(k,P,'offer',1),p=[H[12]-H[4]*.72,H[13]-H[5]*.72,H[14]-H[6]*.72],s=.19,C=k.place(p[0],p[1],p[2],0,s);b('#e9edf6',.5,.1,.5,0,.05,.12,C);b('#c8732b',.44,.5,.44,0,.15,.12,C);b('#f3d3a4',.46,.1,.46,0,.62,.12,C);b('#ffffff',.06,.5,.03,-.14,.16,.35,C)}},
{id:'where-are-you',say:['Where are you?'],c:'#ffffff',h:2.02,tall:2.85,draw(k,P){P=at(k,P,0,0,0,-.25);k.dress(P,L({skin:T[0],cut:'flat',hair:'#4a2c1a',wear:'jacket',top:'#35b44a',trim:'#ffd21f',bag:'#3b6fe0'}),{t:1,on:true,arms:'phone',mood:'wow',head:[.1,.04,0]})}},
{id:'class-cancelled',say:['Class','cancelled!'],c:'#ffd21f',h:1.75,tall:4.35,papers:1,draw(k,P){P=at(k,P,0,.25,0,.2);k.dress(P,L({skin:T[1],cut:'pony',hair:'#1f1712',wear:'stripe',top:'#f0559b',trim:'#ffffff',legs:'#3a4f86',bag:'#12a5a0'}),{t:1,on:true,sw:.75,arms:'cheer',mood:'',head:[-.05,-.12,-.1]})}},
{id:'something-is-coming',say:["Something's",'coming'],c:'#ffd21f',h:1.62,tall:3.6,pitch:.14,glow:1,draw(k,P){var b=k.b;P=at(k,P,0,0,0,-.1);k.dress(P,L({skin:T[1],cut:'side',hair:'#1f1712',wear:'hoodie',top:'#4b3fd0',trim:'#ffd21f'}),{t:1,on:true,arms:'hold',mood:'wink',head:[.02,.04,-.12]});
 var B=at(k,P,0,.72,1.02,.12);b('#8a54d6',1.3,1,1.1,0,0,0,B);b('#a878ee',1.44,.26,1.24,0,1,0,B);b('#6b3fb5',1.32,.12,1.12,0,0,0,B);
 ['.###.','#...#','...#.','..#..','.....','..#..'].forEach((r,y)=>[...r].forEach((c,x)=>c==='#'&&b('#ffd21f',.125,.125,.05,(x-2)*.125,.76-y*.125,.57,B)))}},
];
var by={};SET.forEach(s=>by[s.id]=s);
// More poses of our people, in the same blocks.
var EXTRA={
 game(k,P){P=at(k,P,0,0,0,-.15);k.dress(P,L({skin:T[2],cut:'flat',hair:'#14100d',wear:'tee',top:'#ff8a1f',trim:'#ffffff',low:'shorts'}),{t:1,on:true,arms:'lift',mood:'',head:[0,-.12,0]});var C=at(k,P,0,3.0,.1),b=k.b;[[1,.64,.64],[.64,1,.64],[.64,.64,1],[.86,.86,.86]].forEach(v=>b('#f07a1a',v[0],v[1],v[2],0,(1-v[1])/2,0,C));b('#1c1b3a',1.02,.07,.66,0,.47,0,C);b('#1c1b3a',.07,1.02,.66,0,-.01,0,C);b('#1c1b3a',.66,.07,1.02,0,.47,0,C);b('#1c1b3a',.07,.66,1.02,0,.17,0,C)},
 works(k,P){by['submitted-1159'].draw(k,P)},
 back(k,P){k.dress(at(k,P,0,0,0,.1),L({skin:T[1],cut:'wolf',hair:'#2a1c16',wear:'hoodie',top:'#ffd21f',trim:'#1c1b3a',bag:'#ea3f2e'}),{t:1,on:true,arms:'cheer',mood:'',head:[0,-.1,.08]})},
 free(k,P){k.dress(at(k,P,0,.3,0,-.15),L({skin:T[0],cut:'pony',hair:'#4a2c1a',wear:'tee',top:'#35b44a',trim:'#ffd21f',low:'shorts'}),{t:1,on:true,sw:.8,arms:'cheer',mood:'',head:[0,-.1,-.1]})},
 treat(k,P){k.dress(at(k,P,0,0,0,.1),L({skin:T[3],cut:'curly',hair:'#14100d',wear:'stripe',top:'#ea3f2e',trim:'#ffffff'}),{t:1,on:true,arms:'peace',mood:'wink',head:[-.1,0,.1]})},
 baithak(k,P){k.dress(at(k,P,0,0,0,.72),L({skin:T[1],cut:'spike',hair:'#1f1712',wear:'jacket',top:'#3b6fe0',trim:'#ffd21f'}),{t:1,on:true,pose:'sit',arms:'peace',mood:'',head:[-.55,0,.08]})},
 bye(k,P){k.dress(at(k,P,0,0,0,-.1),L({skin:T[0],cut:'bun',hair:'#1f1712',extra:'shades',wear:'jacket',top:'#f0559b',trim:'#ffffff',bag:'#3b6fe0'}),{t:1,on:true,arms:'wave',mood:'',head:[-.05,0,-.1]})}};
var D_=n=>(k,P)=>by[n].draw(k,P);
// at: where the person stands [x, z, floor]; s: how big; dx: moved aside (to the right of the picture); w, back, front, top: how much of the place is kept; aim: height the camera looks at
var LIST=[
{id:'we-are-back',emo:'🥳',say:["We're",'back!'],c:'#ffd21f',at:[442.8,131.8,.1],yaw:0,s:0.4,dx:0,dz:-0.55,up:0.14,w:2.8,back:1.5,front:1,sky:'gold',occ:1,draw:EXTRA.back},
{id:'chai',emo:'☕',say:['Chai?'],c:'#ffb066',at:[503.3,168.6,0],yaw:4,s:0.42,dx:0.62,w:3.3,back:5,front:.6,sky:'dusk',draw:D_('chai')},
{id:'maggi',emo:'🍜',say:['Maggi?'],c:'#ffd21f',at:[323.7,177.2,0],yaw:84,s:0.4,dx:-0.5,w:3.2,back:5.8,front:.6,draw:D_('maggi')},
{id:'mess-again',emo:'😑',say:['Mess','again?'],c:'#ffffff',at:[276.1,206,0],yaw:180,s:0.8,w:6.4,back:7,front:.6,top:99,dx:1.5,draw:D_('mess-again')},
{id:'your-treat',emo:'🍔',say:['Your treat!'],c:'#ff8fb8',at:[320.5,186.3,0],yaw:4,s:0.38,dx:-0.95,w:3.7,back:4.2,front:.5,draw:EXTRA.treat},
{id:'five-more-minutes',emo:'😴',say:['5 more','minutes'],c:'#ffffff',at:[442,212,0],yaw:6,s:0.8,w:5,back:4.8,front:0.8,top:99,sky:'rise',draw:D_('five-more-minutes')},
{id:'class-cancelled',emo:'🎉',say:['Class','cancelled!'],c:'#ffd21f',at:[461.2,218.6,0],yaw:322,s:2,w:12.5,back:14,front:2,top:99,sky:'gold',draw:D_('class-cancelled')},
{id:'wait-for-me',emo:'🚲',say:['Wait for me!'],c:'#ffd21f',at:[393.2,177.6,0],yaw:240,s:0.56,w:4.8,back:6,front:.7,top:3,draw:D_('wait-for-me')},
{id:'on-my-way',emo:'🛌',say:['On my way'],c:'#ffd21f',at:[240.2,217.9,0],yaw:70,s:0.72,w:6.2,back:6.5,front:1,top:99,sky:'rise',draw:D_('on-my-way')},
{id:'my-cgpa',emo:'📉',say:['My CGPA'],c:'#9fe0ff',at:[441.5,109.4,0],yaw:0,s:.9,dx:1.3,w:5.2,back:4,front:.9,sky:'gold',draw:D_('no-idea')},
{id:'game',emo:'🏀',say:['Game?'],c:'#ff8a1f',at:[420.3,361,0],yaw:180,s:0.62,w:4.6,back:5,front:.8,sky:'gold',draw:EXTRA.game},
{id:'see-you',emo:'👋',say:['See you!'],c:'#ffb3d6',at:[429.3,58.6,0],yaw:172,s:1,dx:1.9,w:7,back:5,front:3,dz:2.2,sky:'gold',draw:EXTRA.bye},
{id:'congrats',emo:'🏆',say:['Congrats!'],c:'#ffd21f',confetti:1,at:[399.4,94.5,.48],yaw:270,s:0.85,w:6.6,back:3.6,front:1.6,lap:-14,draw:D_('congrats')},
{id:'let-me-think',emo:'🤔',say:['Let me','think'],c:'#9fe0ff',at:[371.75,201.7,0],yaw:10,s:0.3,dx:0.5,w:1.9,back:1.25,front:0.5,top:3,aim:-.9,sky:'rise',draw:D_('let-me-think')},
{id:'weekend',emo:'🤩',say:['Weekend!'],c:'#7ee08a',at:[573.7,125,0],yaw:12,s:0.42,dx:-.3,w:3.8,back:3.3,front:.6,draw:EXTRA.free},
{id:'canteen',emo:'👍',say:['Canteen?'],c:'#7ee08a',at:[305.6,209.2,0],yaw:270,s:1.1,w:8,back:9,front:1.9,top:99,dx:2.9,dz:0.5,draw:D_('got-it')},
{id:'not-coming',emo:'🤒',say:['Not coming'],c:'#9fe0ff',at:[346.6,193.6,0],yaw:80,s:0.95,w:7.4,back:5,front:1.2,top:99,draw:D_('so-cold')},
{id:'it-works',emo:'💻',say:['It works!'],c:'#7ee08a',at:[514.45,136.8,0],yaw:170,s:.5,w:3.5,back:4,front:1,top:2.25,lap:16,draw:EXTRA.works},
{id:'im-cooked',emo:'🔥',say:["I'm cooked"],c:'#ff8a1f',at:[361.7,138.4,0],yaw:190,s:.48,w:4,back:4,front:1,top:2.35,lap:16,draw:D_('im-cooked')},
{id:'nope',emo:'🙅',say:['Nope'],c:'#ff6a55',at:[391,146,0],yaw:170,s:.5,w:3.7,back:4,front:.7,top:2.15,lap:16,draw:D_('nope')},
{id:'where-are-you',emo:'📱',say:['Where','are you?'],c:'#ffffff',at:[334.4,180.9,0],yaw:278,s:0.62,w:4.8,back:3.4,front:.6,top:99,dx:1.15,draw:D_('where-are-you')},
{id:'baithak',emo:'🤝',say:['Baithak?'],c:'#ffd21f',sky:'gold',at:[323.25,177.42,.02],yaw:46,s:.215,dx:.222,dz:.23,w:1.28,back:.63,front:.63,land:.17,aim:.38,pitch:.1,draw:EXTRA.baithak},
{id:'thank-you',emo:'🙏',say:['Thank you'],c:'#ffb3d6',hearts:1,at:[435.5,175,0],yaw:186,s:.46,w:3.5,back:7,front:.7,top:2.6,lap:16,draw:D_('thank-you')}
].map(p=>{var a=p.yaw*Math.PI/180,m=(p.front-p.back)/2,q=p.at,s=Math.sin(a),c=Math.cos(a),X=q[0]+s*m,Z=q[1]+c*m;
 p.cast=k=>p.draw(k,k.place(q[0]+c*(p.dx||0)+s*(p.dz||0),q[2]+(p.up||0),q[1]-s*(p.dx||0)+c*(p.dz||0),a,p.s));
 return Object.assign(p,{x:X,z:Z,cut:[X,Z,p.w/2,(p.front+p.back)/2,a,p.w*.02],d:p.w*2.9+(p.front+p.back)/2,h:p.aim||p.w*.33,pitch:p.pitch||.1})});


var ARMS_ = { hold:[[-.35,.06,-1.25,-.28],[-.35,.06,-1.25,-.28]], bedphone:[[-.7,.1,-.9,-.2],[-1.05,0,-.75,-.25,'phone']], table:[[-.9,.3,-.55,-1.2],[-.9,.3,-.55,-1.2]], lift:[[-.15,2.62,-.1,.42,'open'],[-.15,2.62,-.1,.42,'open']], namaste:[[-.5,.12,-1.55,-.72],[-.5,.12,-1.55,-.72]], offer:[[0,.1,-.12,0],[-.55,.5,-1.15,.1]] };
// The light of each: noon from behind the camera, or low and golden, or an early morning, or dusk.
LIST.forEach(function(p){
  var S = p.sky || '', a = p.yaw * Math.PI / 180 + (S === 'rise' ? .95 : S === 'gold' ? -1 : -.65), h = S === 'rise' || S === 'gold' ? .42 : .7, r = Math.sqrt(1 - h * h);
  p.light = { dir: [Math.sin(a) * r, h, Math.cos(a) * r], sun: S === 'gold' ? [1.35, .78, .36] : S === 'rise' ? [1.2, .84, .56] : S === 'dusk' ? [.62, .42, .34] : [.68, .61, .48], amb: S === 'gold' ? [.6, .5, .56] : S === 'rise' ? [.6, .55, .64] : S === 'dusk' ? [.56, .5, .7] : [.54, .59, .69], night: 0 };
});
function one(u){ return new Promise(function(ok, no){ var i = new Image(); i.onload = function(){ ok(i); }; i.onerror = no; i.src = u; }); }
// The white edge every sticker has, round all that is on it, and the size WhatsApp wants: 512 by 512, under 100 KB.
function edged(c){
  var n = c.width, s = document.createElement('canvas'), e = s.getContext('2d'), o = document.createElement('canvas'), g = o.getContext('2d'), f = document.createElement('canvas'), k = f.getContext('2d'), i; s.width = s.height = o.width = o.height = n; f.width = f.height = 512;
  e.drawImage(c, 0, 0); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#fff'; e.fillRect(0, 0, n, n);
  for(i = 0; i < 40; i++) g.drawImage(s, Math.cos(i / 40 * 6.2832) * n / 64, Math.sin(i / 40 * 6.2832) * n / 64);
  g.drawImage(c, 0, 0); k.imageSmoothingQuality = 'high'; k.drawImage(o, 0, 0, 512, 512); return f;
}
function small(c){ for(var q = .9, u; q > .3; q -= .1){ u = c.toDataURL('image/webp', q); if(u.length * .75 < 97000) break; } return u; }
function wearing(k, look){ if(!look) return k; var o = Object.assign({}, k); o.dress = function(P, c, x){ k.dress(P, look, x); }; return o; }
function cast(world, p, look, n){ return world.cast({ x: p.x, z: p.z, d: p.d, yaw: p.yaw * Math.PI / 180, pitch: p.pitch, h: p.h }, p.light, n, ARMS_, function(k){ p.cast(wearing(k, look)); }); }
function make(world, p, look, at){
  return Promise.all([one('/stickers/' + p.id + '.webp?v=' + at.v), one('/stickers/' + p.id + '-top.webp?v=' + at.v)]).then(function(l){
    var c = document.createElement('canvas'), g = c.getContext('2d'), b = at[p.id]; c.width = c.height = 1024; g.imageSmoothingQuality = 'high'; g.drawImage(l[0], 0, 0, 1024, 1024); g.drawImage(cast(world, p, look, 700), b[0], b[1], b[2], b[2]); g.drawImage(l[1], 0, 0, 1024, 1024); return small(edged(c)); });
}
return { LIST: LIST, ARMS: ARMS_, cast: cast, make: make, edged: edged, small: small };
})();

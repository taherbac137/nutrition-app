/* Original, local SVG food illustrations. The images are illustrative, not product photos. */
(function(root){
  "use strict";
  const ink="#594735", green="#508b4d", leafGreen="#74a957", cream="#f7dfaa";
  const el=(x,y,rx,ry,c,extra="")=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" '+extra+'/>';
  const p=(d,c,extra="")=>'<path d="'+d+'" fill="'+c+'" '+extra+'/>';
  const line=(d,c,w=2)=>p(d,"none",'stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"');
  const rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const g=(s,t)=>'<g transform="'+t+'">'+s+'</g>';
  const leaf=(x=40,y=18,c=green)=>g(p("M0 0 Q8 -13 19 -8 Q15 4 0 0Z",c)+line("M1 0 L13 -6","#3f7145",1.2),"translate("+x+" "+y+")");
  const seeds=(n,x,y,dx,dy,c,rx=1.2,ry=1)=>Array.from({length:n},(_,i)=>{
    const a=i*2.39996,r=Math.sqrt((i+.5)/n);
    return el(x+Math.cos(a)*dx*r,y+Math.sin(a)*dy*r,rx,ry,c);
  }).join("");
  const bowl=(content,c="#e8e1d3")=>el(40,49,26,8,"#b4b4a6")+p("M13 36 Q16 57 40 59 Q64 57 67 36Z",c)+el(40,36,27,10,"#fff8e9")+content;
  const grain=(c="#eee0bb",dot="#c6a46c")=>bowl(el(40,35,24,8,c)+seeds(28,40,35,22,7,dot,2.5,1.1));
  const fruit=(c,light,kind="apple")=>{
    if(kind==="apple")return p("M40 24 C24 12 13 27 16 42 C20 62 32 64 40 58 C52 65 64 54 65 37 C66 22 53 17 40 24Z",c)+el(27,31,5,8,light)+line("M40 25 Q38 16 43 12",ink,3)+leaf(42,18);
    return el(40,39,24,23,c)+el(32,30,8,5,light)+leaf(41,17);
  };
  const fish=(c="#6c9dad",light="#b7d7d5")=>p("M18 38 L6 24 L8 49 L20 43 Q40 62 65 39 Q43 15 18 38Z",c)+p("M19 39 Q40 51 61 39 Q43 57 20 44Z",light)+p("M34 25 L41 15 L48 26Z",c)+el(55,35,2.5,2.5,ink)+line("M49 30 Q44 38 49 46","#54777d",1.5);
  const slice=(c,edge="#a45d39")=>p("M15 38 Q18 22 34 23 L60 31 Q69 38 60 47 L34 57 Q16 57 15 38Z",edge)+p("M18 36 Q22 25 35 27 L58 34 Q64 39 57 44 L32 52 Q19 52 18 36Z",c)+line("M26 34 L48 42 M31 29 L54 38",edge,2);
  const cheese=(c="#efbd50")=>p("M12 36 L52 18 L68 31 L66 54 L15 57Z","#d69a36")+p("M12 36 L52 18 L68 31 L29 42Z","#ffe08b")+p("M12 36 L29 42 L68 31 L66 51 L15 55Z",c)+el(28,46,4,3,"#d39735")+el(50,41,3,3,"#d39735")+el(46,27,3,1.6,"#e5b54d");
  const bread=(c="#d69b59")=>p("M15 36 Q10 25 24 20 Q39 12 57 23 Q68 29 62 39 L62 54 Q41 65 17 52Z","#a96d36")+p("M15 34 Q12 25 26 21 Q43 16 57 25 Q64 31 60 39 L60 50 Q43 58 18 49Z",c)+line("M28 23 Q33 28 32 33 M40 20 Q45 25 45 30 M51 23 Q56 27 56 32","#f2d397",3);
  const egg=(c="#f4e5c7")=>p("M40 12 C29 12 19 34 20 45 C21 60 32 64 41 63 C56 63 62 53 60 42 C58 29 48 12 40 12Z",c)+p("M28 37 Q29 23 39 19 Q33 27 32 39Z","#fff5dc");
  const drink=(c="#e7a84b",milk=false)=>p("M21 20 L25 57 Q40 64 55 57 L59 20Z","#e1e5df")+p("M24 28 L28 54 Q40 60 52 54 L56 28Z",c)+el(40,28,16,4,milk?"#fff6df":c)+el(40,20,19,5,"#c7d9d6")+el(40,20,16,3,"#f1f5ed")+line("M28 32 L30 49","#fff4dc",2);
  const cup=(c="#6b4937")=>el(40,56,26,6,"#d0c6b4")+p("M18 29 L22 48 Q40 61 57 48 L62 29Z","#e9dcc5")+p("M59 32 Q72 30 70 40 Q68 47 58 45","none",'stroke="#b5a48c" stroke-width="4"')+el(40,29,22,7,"#fff0d7")+el(40,30,18,4.7,c);
  const pasta=(c="#e9bc61")=>bowl(Array.from({length:12},(_,i)=>{
    let x=22+(i*11)%35,y=31+(i*7)%12;
    return g(rect(x,y,11,4,2,c)+line("M"+(x+2)+" "+(y+1)+" h7","#bd9149",.8),"rotate("+((i*31)%75-35)+" "+x+" "+y+")");
  }).join(""));
  const beans=(c="#9a6045",hi="#c88762")=>bowl(Array.from({length:16},(_,i)=>{
    let a=i*2.4,r=Math.sqrt((i+.5)/16),x=40+20*r*Math.cos(a),y=35+7*r*Math.sin(a);
    return g(el(x,y,4.3,2.6,c)+el(x-1,y-.8,1.8,.7,hi),"rotate("+(i*39%80-40)+" "+x+" "+y+")");
  }).join(""));
  const nuts=(c="#b47842")=>g(Array.from({length:7},(_,i)=>{
    let a=i*2.4,r=5+Math.sqrt(i)*6,x=40+Math.cos(a)*r,y=40+Math.sin(a)*r;
    return g(el(x,y,5,8,c)+line("M"+x+" "+(y-5)+" q-3 5 0 10","#865d35",1.3),"rotate("+(i*47)+" "+x+" "+y+")");
  }).join(""),"translate(0 -3)");
  const berries=(c="#a54260")=>[[-12,1],[0,-6],[12,0],[-6,9],[8,11],[0,20]].map(([x,y])=>el(40+x,31+y,7.3,7.5,c)+el(38+x,28+y,2,2,"#ffffff55")).join("")+leaf(38,24);
  const vegLeaf=()=>[[-17,5,-32],[-8,-4,-15],[4,-7,10],[15,1,30],[0,10,0]].map(([x,y,a])=>g(p("M40 55 Q12 39 25 20 Q39 15 42 36 Q51 18 58 25 Q69 40 40 55Z",leafGreen)+line("M40 53 Q36 35 29 25",green,1.5),"translate("+x+" "+y+") rotate("+a+" 40 45)")).join("");
  const drawings={
    apple:()=>fruit("#ce5646","#ef8970"),
    greenApple:()=>fruit("#91b64d","#c5d77b"),
    citrus:()=>fruit("#f49d32","#ffd075")+seeds(15,43,42,17,16,"#e28b28",.8,.8),
    lemon:()=>g(p("M12 40 Q18 19 40 20 Q57 18 65 34 L70 39 L64 44 Q53 61 33 58 Q18 56 15 45Z","#f2ce48")+el(30,29,8,3,"#ffe780"),"rotate(-15 40 40)"),
    banana:()=>p("M13 28 Q25 54 53 35 Q59 31 63 19 L67 21 Q64 49 39 57 Q18 60 11 34Z","#e9b93e")+p("M15 29 Q35 52 58 31 Q48 48 32 49 Q20 45 15 29Z","#ffe17a")+line("M62 21 l4 1 M12 30 l3 4",ink,2.5),
    pear:()=>p("M35 18 Q27 20 26 32 Q11 45 20 57 Q32 68 49 61 Q65 56 60 43 Q57 34 47 26 Q45 15 35 18Z","#a8b84d")+el(28,43,4,8,"#d1d678")+line("M39 20 l4 -10",ink,3)+leaf(41,16),
    avocado:()=>g(p("M34 12 Q25 15 22 30 Q10 44 19 56 Q28 66 43 62 Q61 58 60 45 Q59 34 48 24 Q43 11 34 12Z","#39794a")+p("M35 17 Q29 20 27 33 Q16 44 23 54 Q33 62 46 56 Q57 51 54 41 Q51 34 44 26 Q41 16 35 17Z","#b8d071")+el(38,46,11,12,"#98613b")+el(35,42,4,4,"#bd8151"),"rotate(18 40 40)"),
    grapes:()=>berries("#795597"),
    berries:()=>berries("#b74458"),
    strawberry:()=>p("M17 31 Q20 20 40 25 Q62 17 64 32 Q62 49 42 63 Q39 65 35 61 Q17 46 17 31Z","#d7554c")+seeds(20,40,41,17,16,"#ffd38a",1,1.6)+p("M24 25 L35 26 L39 18 L44 25 L56 22 L49 31 L39 29 L33 33Z",green),
    pineapple:()=>p("M29 27 Q13 45 25 58 Q39 68 53 57 Q64 43 50 27Z","#e8ae40")+line("M23 34 L51 57 M20 44 L42 62 M33 28 L57 48 M52 33 L24 56 M57 41 L38 61 M42 28 L20 45","#bd8134",1.5)+p("M30 28 L21 13 L35 20 L37 7 L43 19 L55 11 L49 29Z",green),
    melon:()=>p("M12 32 Q37 68 67 31 L60 25 Q40 52 19 25Z","#579452")+p("M17 29 Q40 59 62 28 L57 22 Q39 44 23 22Z","#ef7862")+seeds(9,40,38,13,6,ink,1,1.5),
    mango:()=>g(el(40,40,19,25,"#e99b37")+p("M28 19 Q48 15 56 31 Q43 24 29 39Z","#ed7651")+leaf(40,16),"rotate(28 40 40)"),
    tomato:()=>el(40,42,25,20,"#d85b49")+el(29,34,6,4,"#f48a70")+p("M24 24 L35 27 L39 19 L43 27 L55 22 L48 32 L39 29 L31 33Z",green),
    carrot:()=>g(p("M29 24 Q40 16 51 25 Q51 38 37 64 Q34 68 33 60 L26 34 Q25 28 29 24Z","#ec9136")+line("M27 33 l10 3 M37 42 l10 2 M32 51 l7 2","#c57429",1.7)+p("M35 23 Q21 12 27 10 Q35 11 39 20 Q36 5 42 7 Q47 12 43 22 Q53 10 57 15 L49 25Z",green),"rotate(24 40 40)"),
    broccoli:()=>p("M33 34 L47 34 L45 49 L52 61 L31 62 L36 48Z","#82a963")+line("M40 48 L28 35 M40 46 L51 33",green,4)+[[24,31],[32,24],[43,23],[54,30],[43,34],[30,36]].map(([x,y])=>el(x,y,9,8,green)+el(x-2,y-3,4,3,leafGreen)).join(""),
    pepper:()=>p("M39 24 Q27 16 22 29 Q11 40 24 57 Q34 64 40 57 Q50 64 58 54 Q68 37 57 25 Q50 18 39 24Z","#d95842")+line("M40 25 Q34 37 38 53 M48 26 Q55 35 53 48","#ef8162",2)+line("M40 24 Q41 15 49 14",green,4),
    cucumber:()=>g(rect(14,27,50,21,11,"#45864c")+rect(19,29,40,6,3,"#69a663")+el(58,39,8,10,"#b3d37d")+el(59,39,4.5,6,"#d5e5a6")+line("M23 41 l22 0","#2d6e3b",1.5),"rotate(-25 40 40)"),
    potato:()=>p("M17 32 Q20 20 36 20 Q48 16 58 26 Q71 36 60 51 Q50 64 30 59 Q13 55 17 32Z","#c99d63")+seeds(9,40,40,19,15,"#9f7747",1.8,1.2)+el(29,28,6,3,"#e0b77b"),
    eggplant:()=>g(p("M29 26 Q14 37 19 52 Q24 65 43 61 Q59 58 59 44 Q57 32 44 24Z","#704c88")+el(29,43,4,10,"#9773a9")+p("M28 26 L33 19 L46 20 L53 29 L42 27 L38 34 L34 26Z",green)+line("M39 21 Q39 13 48 12",green,4),"rotate(28 40 40)"),
    onion:()=>p("M37 13 Q38 22 26 28 Q10 40 21 54 Q32 65 48 59 Q65 54 61 41 Q56 29 44 23 L43 13Z","#b387a2")+line("M38 23 Q23 39 31 56 M42 23 Q54 40 48 57 M40 25 L40 57","#d5b4c7",2)+line("M35 60 l-4 4 M40 61 l0 5 M45 60 l4 4",ink,1.3),
    mushroom:()=>p("M34 34 L31 53 Q40 59 49 53 L46 34Z","#dfc49d")+p("M13 34 Q15 17 39 17 Q62 17 67 35 Q44 45 13 34Z","#ac815d")+el(40,35,26,5,"#d1ad86")+el(29,24,7,3,"#c89d74"),
    corn:()=>g(p("M31 13 Q41 8 48 19 Q57 39 46 58 L31 59 Q23 37 31 13Z","#efc14c")+line("M33 19 L33 49 M40 16 L40 51 M47 22 L47 47 M29 27 L50 27 M28 35 L51 35 M29 43 L49 43","#c89530",1.5)+p("M37 63 Q17 53 16 33 Q29 39 39 56 Q50 36 63 32 Q59 52 37 63Z",green),"rotate(25 40 40)"),
    garlic:()=>p("M36 14 L44 14 Q43 24 51 29 Q65 39 59 53 Q52 65 39 58 Q26 64 19 53 Q12 38 27 29 Q37 22 36 14Z","#efe0c4")+line("M39 24 Q28 40 31 56 M41 24 Q52 41 48 57","#c7ab8e",2),
    greens:()=>vegLeaf(),
    chicken:()=>slice("#e6b076","#a76d41")+line("M25 40 L35 44 M34 34 L45 38 M44 32 L53 36","#97623b",2),
    meat:()=>slice("#bc6456","#8c433c")+line("M24 41 Q33 37 42 42 M37 32 Q44 34 53 37","#ebac89",2),
    fish:()=>fish(),
    shrimp:()=>g(p("M55 20 Q26 14 18 35 Q11 56 33 61 Q53 64 58 45 L48 39 Q44 50 34 47 Q27 41 35 34 Q44 29 53 32Z","#ee9b76")+line("M23 30 L33 34 M19 39 L29 40 M21 49 L31 46 M29 57 L36 48 M42 59 L43 50","#c66e52",2)+p("M51 20 L64 16 L59 29 L52 32Z","#d97c5d"),"rotate(-14 40 40)"),
    egg:()=>egg(),
    friedEgg:()=>p("M18 31 Q18 21 30 22 Q40 13 51 23 Q64 24 65 36 Q72 47 58 54 Q47 62 36 57 Q19 60 15 49 Q9 37 18 31Z","#fff1d8")+el(41,39,11,10,"#efae32")+el(38,35,4,3,"#ffd56a"),
    cheese:()=>cheese(),
    butter:()=>p("M16 32 L48 22 L64 31 L63 49 L30 58 L16 47Z","#e5b44b")+p("M16 32 L48 22 L64 31 L30 42Z","#ffe28d")+p("M16 32 L30 42 L30 58 L16 47Z","#f3c65d"),
    milk:()=>drink("#f5ead3",true),
    juice:()=>drink("#efa43f"),
    water:()=>drink("#a8cdd4"),
    coffee:()=>cup(),
    tea:()=>cup("#a76b37"),
    yogurt:()=>bowl(el(40,35,23,7,"#f4ecdc")+line("M25 36 Q35 29 47 35 Q52 38 43 39","#d5c8b4",1.7)),
    rice:()=>grain(),
    brownRice:()=>grain("#c8a578","#9a754c"),
    oats:()=>grain("#dfc294","#b79965"),
    pasta:()=>pasta(),
    beans:()=>beans(),
    lentils:()=>bowl(el(40,35,23,8,"#a77848")+seeds(45,40,35,21,7,"#d5a15d",1.8,1.3)),
    chickpeas:()=>beans("#d5a956","#f1d690"),
    nuts:()=>nuts(),
    seeds:()=>grain("#b79a6b","#8a693f"),
    bread:()=>bread(),
    toast:()=>g(p("M20 33 Q12 23 25 18 Q40 12 55 21 Q66 28 59 36 L59 55 L20 55Z","#b8793e")+p("M24 32 Q19 25 28 22 Q40 17 52 25 Q60 29 55 35 L55 51 L24 51Z","#ebbc76")+seeds(18,40,37,13,13,"#c88b4d",1.1,1.1),"rotate(-12 40 40)"),
    pizza:()=>p("M15 19 Q40 14 65 27 L34 64Z","#bf7a38")+p("M19 25 Q41 20 61 30 L35 58Z","#efbc56")+[[30,31],[46,33],[36,46]].map(([x,y])=>el(x,y,5,4,"#bd5140")).join(""),
    sandwich:()=>p("M13 42 L43 22 L68 39 L38 62Z","#ba803f")+p("M13 38 L43 20 L68 35 L38 57Z",green)+p("M13 34 L43 15 L68 31 L38 51Z","#d99b51")+p("M17 33 L43 18 L63 31 L38 47Z","#efd098"),
    soup:()=>bowl(el(40,35,23,7,"#d58b40")+seeds(12,40,35,19,6,green,2,1)),
    sauce:()=>bowl(el(40,35,23,7,"#bc7645")+line("M25 35 Q39 29 51 35 Q43 40 34 37","#e4aa72",2)),
    oil:()=>p("M34 12 L46 12 L46 23 Q57 29 57 38 L57 57 Q40 63 23 57 L23 38 Q23 29 34 23Z","#bdc3a0")+p("M27 37 L53 37 L53 55 Q40 59 27 55Z","#d6ac36")+rect(33,9,14,8,2,"#758454")+rect(26,39,28,11,2,"#f1dfac"),
    cake:()=>p("M14 31 L47 17 L67 29 L65 52 L33 63 L14 51Z","#ad7049")+p("M14 31 L33 39 L67 29 L47 17Z","#e8b58b")+p("M14 39 L33 47 L65 37 L65 43 L33 53 L14 45Z","#f2d0ab")+el(45,21,5,4,"#bd5546"),
    cookie:()=>el(40,40,24,23,"#c88c4d")+el(40,37,23,21,"#e4ac67")+seeds(12,40,37,19,17,"#845237",2.7,2),
    chocolate:()=>g(rect(21,15,38,49,4,"#694336")+Array.from({length:9},(_,i)=>rect(24+i%3*11,18+Math.floor(i/3)*14,9,11,2,"#875644")).join(""),"rotate(15 40 40)"),
    icecream:()=>p("M27 35 L53 35 L41 66Z","#d6a45e")+line("M30 40 L46 54 M36 37 L50 48 M50 39 L35 55","#ae7d41",1.4)+el(40,29,17,15,"#f2d3ad")+el(31,22,9,8,"#f6e0bf"),
    herb:()=>line("M23 60 Q33 37 54 17",green,3)+[0,1,2,3].map(i=>leaf(27+i*6,52-i*9,leafGreen)+g(leaf(0,0,green),"translate("+(29+i*6)+" "+(50-i*9)+") rotate(-110)")).join(""),
    mixed:()=>bowl(el(40,35,23,7,"#c89a61")+seeds(18,40,35,20,7,"#71934d",2.5,1.8)+seeds(10,40,35,18,6,"#d07148",2,1.7)),
    snack:()=>nuts("#d09b54")
  };
  Object.assign(drawings,{
    steak:()=>slice("#b96351","#844335")+line("M25 35 L48 45 M32 29 L55 40","#824739",2),
    drumstick:()=>g(p("M23 20 Q38 10 51 25 Q59 37 46 46 L37 49 L28 61 Q24 65 20 61 Q16 64 13 58 Q12 54 18 51 L27 42 Q13 35 23 20Z","#c18b55")+el(31,25,8,5,"#dca76c")+p("M27 43 L35 48 L26 59 Q21 66 17 61 Q9 63 12 56Z","#e8d6b7"),"rotate(-15 40 40)"),
    tofu:()=>[[16,33],[34,23],[38,42]].map(([x,y])=>g(p("M0 7 L13 0 L26 6 L13 14Z","#fff0d2")+p("M0 7 L13 14 L13 27 L0 20Z","#d9c49e")+p("M13 14 L26 6 L26 20 L13 27Z","#ebd7b2"),"translate("+x+" "+y+")")).join(""),
    hummus:()=>bowl(el(40,35,23,7,"#d7ad6f")+line("M25 36 Q32 29 46 33 Q55 36 43 39 Q33 41 34 36 Q36 33 42 35","#b9894d",2)+el(42,35,4,2,"#a8a142")+seeds(5,42,35,8,3,"#b7793d")),
    guac:()=>bowl(el(40,35,23,7,"#89ab55")+seeds(18,40,35,20,6,"#567b39",2.2,1.3)+seeds(7,40,35,18,5,"#ce674c",2,1.5)),
    spread:()=>bowl(el(40,35,23,7,"#b98146")+line("M23 35 Q37 29 51 35 Q45 40 34 37","#dfae71",2)),
    tahini:()=>bowl(el(40,35,23,7,"#c6a36c")+line("M24 35 Q38 30 52 36 Q43 39 34 36","#ebd09d",2)),
    olives:()=>[[-11,-3],[6,-8],[15,5],[-6,11]].map(([x,y])=>el(40+x,38+y,8,11,"#53545c")+el(37+x,33+y,2.5,4,"#818187")).join("")+leaf(43,21),
    peas:()=>bowl(el(40,35,23,8,"#6d994b")+seeds(25,40,35,21,7,"#a3c56b",2.8,2.5)),
    greenBeans:()=>g(Array.from({length:5},(_,i)=>g(p("M15 34 Q35 20 63 30 Q43 36 18 40Z",i%2?"#76a353":green)+line("M20 35 Q42 26 58 30","#a3c678",1.2),"translate(0 "+(i*5-10)+") rotate("+(i*8-16)+" 40 32)")).join(""),"rotate(-20 40 40)"),
    beet:()=>g(p("M20 30 Q38 19 57 32 Q63 47 42 61 Q39 65 37 61 Q17 47 20 30Z","#a04763")+p("M32 29 Q14 18 25 13 Q35 15 38 27 Q38 10 48 10 Q57 18 45 29Z",green)+line("M26 36 Q40 31 52 37","#d77d92",2),"rotate(12 40 40)"),
    radish:()=>p("M19 34 Q25 22 41 24 Q59 23 62 36 Q65 49 41 58 L37 65 L36 57 Q17 49 19 34Z","#d86270")+p("M21 46 Q39 52 59 45 Q51 54 40 58 L37 65 L36 57Z","#f3dfca")+leaf(38,25),
    kiwi:()=>el(40,40,24,23,"#997648")+el(40,38,20,20,"#94ba55")+el(40,38,7,9,"#dce6a6")+seeds(23,40,38,15,15,"#4f5436",1.2,1.6),
    plum:()=>el(39,40,21,25,"#845783")+el(31,30,5,8,"#ae81ad")+line("M39 18 l4 -8",ink,2.5)+leaf(42,16),
    peach:()=>fruit("#e49360","#f6bd7c")+line("M40 26 Q50 42 40 57","#ce7856",1.8),
    squash:()=>g(p("M30 14 Q43 10 48 22 Q49 34 59 42 Q70 55 55 61 Q41 68 24 59 Q13 51 26 40 Q35 29 30 14Z","#dca651")+line("M36 20 Q42 36 34 54 M44 24 Q42 39 50 56","#bd873b",2),"rotate(18 40 40)"),
    celery:()=>g([0,1,2].map(i=>g(p("M28 59 L35 19 L43 18 L39 61Z","#9aba68")+line("M34 55 L39 23","#658e4a",1.5)+leaf(38,21), "rotate("+(i*20-20)+" 35 55)")).join(""),"rotate(18 40 40)"),
    asparagus:()=>[0,1,2].map(i=>g(p("M34 59 L37 22 L44 22 L43 60Z","#85aa5b")+p("M36 23 Q39 12 41 10 Q48 17 45 25Z","#597f48")+line("M37 21 l7 -4 M37 26 l7 -4","#a1bd73",1.3),"rotate("+(i*15-15)+" 40 56)")).join(""),
    fries:()=>g(Array.from({length:8},(_,i)=>g(rect(23+i*4,19+i%3*5,6,38,2,"#e5ae4f")+rect(24+i*4,20+i%3*5,2,31,1,"#f7d37e"),"rotate("+(i*13%25-12)+" "+(26+i*4)+" 52)")).join("")+p("M17 42 Q40 51 63 42 L57 61 Q40 68 23 61Z","#bd5d46"),"translate(0 -2)"),
    chips:()=>Array.from({length:6},(_,i)=>g(el(30+i*4,29+i%3*9,13,10,"#c28a3b")+el(30+i*4,27+i%3*9,12,9,"#edc475")+line("M"+(23+i*4)+" "+(25+i%3*9)+" q6 -4 13 0","#d5a654",1),"rotate("+(i*20-40)+" 40 40)")).join(""),
    friesPotato:()=>potatoArt(),
    olivesGreen:()=>[[-10,-3],[5,-7],[13,6],[-5,10]].map(([x,y])=>el(40+x,38+y,8,10,"#91a34a")+el(37+x,34+y,3,3,"#bbca70")).join(""),
    pancake:()=>[0,1,2].map(i=>el(40,52-i*8,25,8,"#b77e39")+el(40,49-i*8,25,7,"#e0ae61")).join("")+rect(34,29,12,6,2,"#ffe08b"),
    pastry:()=>g(p("M10 43 Q17 20 39 24 Q63 22 70 45 Q60 53 53 43 Q40 50 27 43 Q19 52 10 43Z","#d59b50")+line("M22 30 Q19 39 27 44 M34 25 Q31 35 38 46 M47 25 Q44 35 50 44 M58 29 Q54 35 59 45","#a86d36",2.5),"rotate(-8 40 40)"),
    burger:()=>el(40,52,25,7,"#cb9149")+rect(16,42,48,9,4,"#82543e")+p("M15 39 L29 36 L42 42 L56 36 L65 40 L60 45 L19 44Z",green)+p("M15 35 Q17 17 40 16 Q62 17 65 35 Q40 43 15 35Z","#dca252")+seeds(10,40,26,17,6,"#f8dfa0",1.8,.8),
    nuggets:()=>[[26,28],[46,25],[23,46],[43,45],[55,36]].map(([x,y])=>g(rect(x-9,y-6,18,13,5,"#bd843e")+rect(x-8,y-7,16,11,5,"#e4b76d")+el(x-3,y-3,2,1,"#f5d292"),"rotate("+(x%3*10-10)+" "+x+" "+y+")")).join(""),
    mince:()=>bowl(el(40,35,23,8,"#a6624e")+seeds(35,40,35,21,7,"#cf8b6a",2.8,1.5)),
    bananaBread:()=>bread("#bb8149"),
    donut:()=>el(40,41,25,23,"#b77c3e")+el(40,37,24,21,"#cf8569")+el(40,37,8,7,"#f2ecdf")+seeds(15,40,37,19,16,"#f2c489",1.5,1),
    coconut:()=>el(39,41,24,21,"#906239")+el(39,35,22,15,"#ede4ce")+el(39,35,16,10,"#fff4dc"),
    date:()=>nuts("#885035"),
    greenFruit:()=>fruit("#7ca64c","#b7cd74"),
    lime:()=>fruit("#8caf41","#bed66a","round")
  });
  function potatoArt(){return p("M17 32 Q20 20 36 20 Q48 16 58 26 Q71 36 60 51 Q50 64 30 59 Q13 55 17 32Z","#c99d63")+seeds(9,40,40,19,15,"#9f7747",1.8,1.2);}
  const overrides=[
    [/watermelon|cantaloupe|honeydew/,"melon"],[/chocolate milk|hot chocolate/,"milk"],[/chocolate cake|cheesecake|banana bread|pumpkin pie/,"cake"],
    [/chocolate chip cookie/,"cookie"],[/peanut butter|almond butter|cashew butter/,"spread"],
    [/hummus/,"hummus"],[/guacamole/,"guac"],[/tahini/,"tahini"],[/black olives/,"olives"],
    [/chicken drumstick|chicken wings/,"drumstick"],[/steak|tenderloin|brisket|angus/,"steak"],
    [/boiled potato|baked potato|potato salad/,"potato"],[/french fries/,"fries"],[/potato chips|tortilla chips/,"chips"],
    [/pumpkin seeds/,"seeds"],[/butternut squash|acorn squash|pumpkin|yellow squash/,"squash"],
    [/chicken nuggets|fish sticks/,"nuggets"],[/ground beef|ground turkey|ground bison/,"mince"],
    [/green beans/,"greenBeans"],[/green peas|frozen peas|edamame/,"peas"],[/beets/,"beet"],[/radish|turnip/,"radish"],
    [/celery|fennel|leeks|green onions/,"celery"],[/asparagus|asparag/,"asparagus"],
    [/kiwi/,"kiwi"],[/plum|prunes/,"plum"],[/peach|nectarine|apricot/,"peach"],[/coconut meat/,"coconut"],
    [/dates|fig/,"date"],[/lime/,"lime"],[/cinnamon roll|glazed donut/,"donut"],
    [/pancake|french toast/,"pancake"],[/croissant/,"pastry"],[/hamburger|cheeseburger/,"burger"],
    [/tofu|tempeh/,"tofu"],[/rice noodles/,"pasta"],[/macaroni and cheese|lasagna|ramen|chicken curry|chicken fried rice|beef and broccoli|pad thai|lo mein|enchilada|nachos/,"mixed"],
    [/corn flakes|cornmeal|cornstarch/,"oats"],[/corn dog/,"snack"],[/popcorn/,"snack"],
    [/jelly beans/,"candy"],[/brown sugar|powdered sugar|granulated/,"seeds"],
    [/cider vinegar|balsamic vinegar/,"oil"],[/sardines.*oil/,"fish"],
    [/vodka|rum|whiskey|beer|wine|sake|margarita|mojito/,"juice"],
    [/honeydew/,"melon"],[/kale/,"greens"],[/sour cream|heavy cream|half and half/,"yogurt"],
    [/cottage cheese/,"yogurt"],[/cream cheese/,"cheese"],[/black tea|green tea/,"tea"],
    [/spaghetti squash/,"squash"],[/squash/,"squash"],[/jelly|preserves/,"sauce"]
  ];
  drawings.candy=()=>seeds(18,40,39,20,20,"#bd665a",3.4,2.5);
  // Category lookup is generated alongside the catalog.
  const rules=[
    [/pizza/,"pizza"],[/sandwich|burger|quesadilla|burrito|taco/,"sandwich"],[/soup|stew|chili/,"soup"],
    [/chocolate/,"chocolate"],[/cookie|biscuit|cracker|pretzel/,"cookie"],[/ice cream|sorbet|frozen yogurt/,"icecream"],
    [/cake|brownie|muffin|donut|pancake|pie|waffle/,"cake"],[/fried egg|scrambled egg/,"friedEgg"],
    [/egg white|egg yolk|hard-boiled egg|\beggs\b/,"egg"],[/cheese|ricotta|feta/,"cheese"],
    [/yogurt|kefir|cream(?! cheese)|buttermilk/,"yogurt"],[/milk/,"milk"],[/butter|ghee|margarine|lard/,"butter"],
    [/coffee|espresso|latte|cappuccino/,"coffee"],[/\btea\b/,"tea"],[/juice|lemonade|smoothie|cola|\bale\b|beer|wine|vodka|\brum\b|sake|margarita|mojito|pina colada/,"juice"],[/soda|water|kombucha/,"water"],
    [/\boil\b|vinegar/,"oil"],[/sauce|dressing|mayonnaise|ketchup|hummus|guacamole|pesto|salsa|honey|syrup|jam|molasses|mustard|tahini/,"sauce"],
    [/chicken|turkey|duck/,"chicken"],[/shrimp|crab|lobster|clam|oyster|mussel|scallop/,"shrimp"],
    [/salmon|tuna|cod|fish|mackerel|halibut|haddock|sardine|trout|tilapia|snapper|anchov|mahi|swordfish/,"fish"],
    [/beef|steak|bison|pork|ham\b|bacon|sausage|salami|prosciutto|venison|liver|brisket|hot dog|frankfurter|jerky/,"meat"],
    [/chickpea/,"chickpeas"],[/lentil|split pea/,"lentils"],[/bean|edamame|tofu|tempeh/,"beans"],
    [/rice/,"rice"],[/oat|granola|bran|cereal|corn flakes|grits|buckwheat|bulgur|quinoa|barley|flour|cornmeal|starch/,"oats"],
    [/pasta|noodle|macaroni|ramen|spaghetti|lo mein|couscous/,"pasta"],[/bread|bagel|pita|naan|roll|croissant|tortilla|bun|muffin/,"bread"],
    [/almond|cashew|walnut|pecan|pistachio|hazelnut|macadamia|nuts|pine nuts|peanut/,"nuts"],[/seed|flax|chia|sesame/,"seeds"],
    [/avocado/,"avocado"],[/banana|plantain/,"banana"],[/pineapple/,"pineapple"],[/watermelon|melon|cantaloupe/,"melon"],
    [/strawberr/,"strawberry"],[/grape(?!fruit)/,"grapes"],[/blueberr|blackberr|raspberr|cranberr|cherr|raisin/,"berries"],
    [/apple/,"apple"],[/pear/,"pear"],[/lemon|lime/,"lemon"],[/orange|grapefruit|tangerine|clementine/,"citrus"],
    [/mango|peach|apricot|nectarine|papaya|guava|plum|fig|date|pomegranate|lychee|coconut meat/,"mango"],
    [/broccoli|cauliflower|brussels sprout/,"broccoli"],[/carrot|parsnip|ginger root/,"carrot"],
    [/avocado/,"avocado"],[/tomato/,"tomato"],[/pepper/,"pepper"],[/cucumber|pickle|zucchini|squash/,"cucumber"],
    [/eggplant/,"eggplant"],[/onion|leek/,"onion"],[/garlic/,"garlic"],[/mushroom/,"mushroom"],
    [/potato|yam|jicama|turnip|beet|radish/,"potato"],[/corn/,"corn"],
    [/lettuce|cabbage|spinach|kale|greens|arugula|chard|bok choy|celery|asparagus|artichoke/,"greens"],
    [/basil|parsley|cilantro|cinnamon|herb|spice/,"herb"]
  ];
  function motif(food){
    const en=String(food.en||food.name||"").toLowerCase();
    const found=overrides.find(([re])=>re.test(en))||rules.find(([re])=>re.test(en));
    if(found)return found[1];
    const category=root.FOOD_ART_CATEGORIES?.[food.id];
    return ({"vegetables":"greens","fruits":"apple","cheese":"cheese","fish-seafood":"fish","meat-poultry":"meat","grains-pasta":"rice","nuts-seeds":"nuts","beverages":"drink","condiments-sauces":"sauce","bread-bakery":"bread","legumes-soy":"beans","herbs-spices":"herb","mixed-dishes":"mixed","alcoholic-drinks":"juice","eggs-dairy":"yogurt","fats-oils":"oil","sweets-desserts":"cake","snacks":"snack","breakfast-cereals":"oats"})[category]||"mixed";
  }
  drawings.drink=()=>drink();
  function illustration(food){
    const en=String(food.en||food.name||"").toLowerCase(), m=motif(food);
    let art=drawings[m]();
    if(m==="broccoli"&&/cauliflower/.test(en))art=art.replaceAll("#508b4d","#d8c8a1").replaceAll("#74a957","#efe1bb");
    if(m==="berries"&&/blueber/.test(en))art=berries("#5268a1");
    if(m==="cucumber"&&/zucchini/.test(en))art=art.replaceAll("#45864c","#628c45");
    if(m==="rice"&&/brown|wild/.test(en))art=drawings.brownRice();
    if(m==="apple"&&/green/.test(en))art=drawings.greenApple();
    if(m==="potato"&&/sweet/.test(en))art=art.replaceAll("#c99d63","#dc8253");
    return '<svg class="food-art" viewBox="0 0 80 80" aria-hidden="true" focusable="false"><rect x="1" y="1" width="78" height="78" rx="19" fill="#f2ecdf"/><ellipse cx="40" cy="64" rx="25" ry="4" fill="#d9cdb9"/>'+art+'</svg>';
  }
  root.FoodArt={illustration,motif,drawings};
})(window);
window.FOOD_ART_CATEGORIES={"167536":"meat-poultry","167542":"snacks","167555":"snacks","167561":"snacks","167571":"sweets-desserts","167575":"sweets-desserts","167587":"sweets-desserts","167723":"alcoholic-drinks","167742":"fish-seafood","167746":"fruits","167755":"fruits","167762":"fruits","167765":"fruits","167821":"meat-poultry","167854":"meat-poultry","167872":"meat-poultry","167905":"meat-poultry","167940":"bread-bakery","167949":"snacks","167959":"snacks","167961":"snacks","167991":"sweets-desserts","168153":"fruits","168155":"fruits","168162":"fruits","168165":"fruits","168173":"fruits","168191":"fruits","168195":"fruits","168286":"meat-poultry","168322":"meat-poultry","168383":"meat-poultry","168386":"vegetables","168389":"vegetables","168390":"vegetables","168409":"vegetables","168411":"legumes-soy","168421":"vegetables","168437":"vegetables","168448":"vegetables","168450":"vegetables","168462":"vegetables","168463":"vegetables","168464":"vegetables","168482":"vegetables","168483":"vegetables","168555":"vegetables","168556":"condiments-sauces","168558":"vegetables","168567":"vegetables","168576":"vegetables","168588":"nuts-seeds","168626":"meat-poultry","168634":"meat-poultry","168733":"meat-poultry","168746":"alcoholic-drinks","168749":"alcoholic-drinks","168752":"alcoholic-drinks","168815":"sweets-desserts","168820":"sweets-desserts","168833":"sweets-desserts","168873":"breakfast-cereals","168874":"grains-pasta","168875":"grains-pasta","168877":"grains-pasta","168878":"grains-pasta","168893":"grains-pasta","168894":"grains-pasta","168897":"grains-pasta","168907":"grains-pasta","168910":"grains-pasta","168914":"grains-pasta","168917":"grains-pasta","168932":"grains-pasta","169055":"condiments-sauces","169086":"fruits","169091":"fruits","169092":"fruits","169094":"vegetables","169097":"fruits","169098":"beverages","169105":"fruits","169118":"fruits","169124":"fruits","169130":"fruits","169134":"fruits","169141":"vegetables","169145":"vegetables","169214":"vegetables","169228":"vegetables","169230":"vegetables","169231":"vegetables","169238":"vegetables","169246":"vegetables","169247":"vegetables","169248":"vegetables","169249":"vegetables","169251":"vegetables","169252":"vegetables","169255":"vegetables","169260":"vegetables","169269":"mixed-dishes","169276":"vegetables","169279":"vegetables","169291":"vegetables","169293":"vegetables","169295":"vegetables","169296":"vegetables","169298":"vegetables","169385":"vegetables","169387":"vegetables","169414":"nuts-seeds","169543":"meat-poultry","169596":"sweets-desserts","169640":"condiments-sauces","169641":"condiments-sauces","169655":"sweets-desserts","169656":"sweets-desserts","169661":"condiments-sauces","169697":"grains-pasta","169698":"grains-pasta","169700":"grains-pasta","169705":"grains-pasta","169706":"grains-pasta","169732":"grains-pasta","169736":"grains-pasta","169737":"grains-pasta","169738":"grains-pasta","169910":"fruits","169911":"fruits","169914":"fruits","169926":"fruits","169928":"fruits","169947":"beverages","169949":"fruits","169961":"vegetables","169967":"vegetables","169971":"vegetables","169975":"vegetables","169977":"vegetables","169979":"vegetables","169986":"vegetables","169988":"vegetables","169991":"vegetables","169997":"herbs-spices","169998":"vegetables","169999":"vegetables","170000":"vegetables","170005":"vegetables","170010":"vegetables","170016":"vegetables","170026":"vegetables","170036":"vegetables","170051":"vegetables","170054":"condiments-sauces","170073":"vegetables","170093":"vegetables","170108":"vegetables","170148":"nuts-seeds","170150":"nuts-seeds","170162":"nuts-seeds","170163":"nuts-seeds","170169":"fruits","170173":"condiments-sauces","170174":"beverages","170178":"nuts-seeds","170182":"nuts-seeds","170184":"nuts-seeds","170187":"nuts-seeds","170189":"nuts-seeds","170200":"meat-poultry","170272":"sweets-desserts","170285":"grains-pasta","170287":"grains-pasta","170379":"vegetables","170383":"vegetables","170390":"vegetables","170393":"vegetables","170394":"vegetables","170397":"vegetables","170407":"vegetables","170416":"herbs-spices","170417":"vegetables","170419":"vegetables","170420":"vegetables","170440":"vegetables","170457":"vegetables","170459":"condiments-sauces","170465":"vegetables","170545":"beverages","170554":"nuts-seeds","170556":"nuts-seeds","170562":"nuts-seeds","170567":"nuts-seeds","170569":"nuts-seeds","170581":"nuts-seeds","170585":"nuts-seeds","170591":"nuts-seeds","170611":"meat-poultry","170686":"grains-pasta","170845":"cheese","170848":"cheese","170850":"cheese","170851":"cheese","170859":"eggs-dairy","170874":"eggs-dairy","170880":"eggs-dairy","170886":"eggs-dairy","170888":"eggs-dairy","171009":"condiments-sauces","171016":"fats-oils","171019":"condiments-sauces","171061":"meat-poultry","171075":"meat-poultry","171077":"meat-poultry","171167":"condiments-sauces","171176":"mixed-dishes","171186":"condiments-sauces","171192":"condiments-sauces","171241":"cheese","171251":"cheese","171255":"eggs-dairy","171257":"eggs-dairy","171265":"eggs-dairy","171267":"eggs-dairy","171269":"eggs-dairy","171275":"eggs-dairy","171276":"eggs-dairy","171278":"eggs-dairy","171284":"eggs-dairy","171287":"eggs-dairy","171290":"cheese","171304":"eggs-dairy","171320":"herbs-spices","171401":"fats-oils","171411":"fats-oils","171412":"fats-oils","171413":"fats-oils","171436":"fats-oils","171477":"meat-poultry","171481":"meat-poultry","171496":"meat-poultry","171505":"meat-poultry","171579":"condiments-sauces","171610":"condiments-sauces","171620":"meat-poultry","171631":"meat-poultry","171633":"meat-poultry","171646":"breakfast-cereals","171688":"fruits","171695":"fruits","171697":"fruits","171705":"fruits","171711":"fruits","171719":"fruits","171722":"fruits","171723":"fruits","171790":"meat-poultry","171796":"meat-poultry","171797":"meat-poultry","171826":"condiments-sauces","171845":"bread-bakery","171871":"beverages","171890":"beverages","171891":"beverages","171903":"beverages","171917":"beverages","171955":"fish-seafood","171956":"fish-seafood","171971":"fish-seafood","171975":"fish-seafood","171992":"fish-seafood","172006":"fish-seafood","172013":"meat-poultry","172096":"mixed-dishes","172103":"mixed-dishes","172151":"meat-poultry","172164":"meat-poultry","172175":"cheese","172177":"cheese","172182":"cheese","172183":"eggs-dairy","172184":"eggs-dairy","172187":"eggs-dairy","172232":"herbs-spices","172234":"condiments-sauces","172241":"condiments-sauces","172336":"fats-oils","172376":"meat-poultry","172388":"meat-poultry","172411":"meat-poultry","172420":"legumes-soy","172421":"legumes-soy","172429":"legumes-soy","172438":"legumes-soy","172446":"beverages","172475":"legumes-soy","172670":"bread-bakery","172675":"bread-bakery","172684":"bread-bakery","172688":"bread-bakery","172697":"sweets-desserts","172704":"sweets-desserts","172711":"sweets-desserts","172713":"sweets-desserts","172716":"sweets-desserts","172725":"sweets-desserts","172746":"snacks","172758":"sweets-desserts","172765":"bread-bakery","172787":"sweets-desserts","172793":"bread-bakery","172796":"bread-bakery","172941":"meat-poultry","173021":"fruits","173033":"fruits","173041":"beverages","173044":"fruits","173190":"alcoholic-drinks","173217":"beverages","173227":"beverages","173238":"bread-bakery","173241":"bread-bakery","173242":"bread-bakery","173330":"mixed-dishes","173344":"mixed-dishes","173345":"mixed-dishes","173410":"fats-oils","173412":"fats-oils","173414":"cheese","173416":"cheese","173418":"cheese","173420":"cheese","173423":"eggs-dairy","173424":"eggs-dairy","173435":"cheese","173469":"condiments-sauces","173573":"fats-oils","173592":"condiments-sauces","173625":"meat-poultry","173630":"meat-poultry","173687":"fish-seafood","173690":"fish-seafood","173699":"fish-seafood","173704":"fish-seafood","173709":"fish-seafood","173718":"fish-seafood","173731":"legumes-soy","173735":"legumes-soy","173740":"legumes-soy","173746":"legumes-soy","173757":"legumes-soy","173759":"legumes-soy","173801":"legumes-soy","173806":"nuts-seeds","173864":"meat-poultry","173905":"grains-pasta","173933":"beverages","173941":"fruits","173944":"fruits","173946":"fruits","173950":"fruits","174036":"meat-poultry","174183":"fish-seafood","174195":"fish-seafood","174198":"fish-seafood","174201":"fish-seafood","174203":"fish-seafood","174205":"fish-seafood","174209":"fish-seafood","174217":"fish-seafood","174253":"legumes-soy","174266":"nuts-seeds","174272":"legumes-soy","174277":"condiments-sauces","174284":"legumes-soy","174422":"meat-poultry","174524":"condiments-sauces","174603":"meat-poultry","174683":"fruits","174815":"alcoholic-drinks","174817":"alcoholic-drinks","174818":"alcoholic-drinks","174837":"alcoholic-drinks","174842":"beverages","174846":"beverages","174899":"bread-bakery","174906":"bread-bakery","174910":"bread-bakery","174971":"sweets-desserts","174998":"mixed-dishes","175012":"sweets-desserts","175085":"meat-poultry","175120":"fish-seafood","175139":"fish-seafood","175166":"fish-seafood","175167":"fish-seafood","175168":"fish-seafood","175171":"fish-seafood","175177":"fish-seafood","175179":"fish-seafood","175200":"legumes-soy","175203":"legumes-soy","2644285":"legumes-soy","2646171":"meat-poultry","2705394":"eggs-dairy","2705409":"beverages","2705412":"beverages","2705473":"beverages","2705514":"beverages","2705802":"mixed-dishes","2705809":"condiments-sauces","2705879":"meat-poultry","2706096":"mixed-dishes","2706135":"meat-poultry","2706375":"mixed-dishes","2706435":"mixed-dishes","2706437":"mixed-dishes","2706442":"mixed-dishes","2706443":"mixed-dishes","2706738":"mixed-dishes","2706828":"mixed-dishes","2706901":"mixed-dishes","2706932":"mixed-dishes","2707402":"legumes-soy","2707555":"mixed-dishes","2707598":"bread-bakery","2707616":"bread-bakery","2707678":"bread-bakery","2708202":"snacks","2708304":"bread-bakery","2708313":"bread-bakery","2708365":"breakfast-cereals","2708387":"breakfast-cereals","2708453":"breakfast-cereals","2708515":"mixed-dishes","2708535":"mixed-dishes","2708565":"mixed-dishes","2708576":"mixed-dishes","2708593":"mixed-dishes","2708616":"mixed-dishes","2708753":"mixed-dishes","2708798":"mixed-dishes","2708806":"mixed-dishes","2708811":"mixed-dishes","2708953":"mixed-dishes","2708961":"mixed-dishes","2709072":"mixed-dishes","2709149":"mixed-dishes","2709155":"mixed-dishes","2709307":"condiments-sauces","2709314":"sweets-desserts","2709422":"snacks","2709458":"vegetables","2709815":"mixed-dishes","2710386":"beverages","2710472":"beverages","2710509":"beverages","2710541":"beverages","2710638":"alcoholic-drinks","2710644":"alcoholic-drinks"};

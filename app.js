(function () {
  "use strict";
  const N = Nutrition, main = document.getElementById("main"), nav = document.getElementById("nav");
  const sections = [["home","⌂","היום"],["add","＋","הוספה"],["diary","▤","יומן"],["weight","⚖","משקל"],["more","☰","עוד"]];
  const esc = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);
  let state=N.blank(), page="home", selected=N.today(), editing=null, db, noticeTimer, pending=Promise.resolve();
  let chosen=null, matches=[];
  const btn = (action,label,extra="",cls="") => '<button type="button" class="'+cls+'" data-action="'+action+'" '+extra+'>'+label+'</button>';
  const dateLabel = d => d.split("-").reverse().join("/");
  const mealSelect = value => '<select name="meal">'+Object.entries(N.meals).map(([k,v])=>'<option value="'+k+'" '+(value===k?"selected":"")+'>'+v+'</option>').join("")+'</select>';
  const numberField = (name,label,value="",required=false,min=0,max=100000) => '<label>'+label+'<input name="'+name+'" type="number" inputmode="decimal" step="any" min="'+min+'" max="'+max+'" value="'+esc(value)+'" '+(required?"required":"")+'></label>';
  const dateField = (d,max="") => '<input aria-label="תאריך" name="date" type="date" required value="'+esc(d)+'" '+(max?'max="'+max+'"':"")+'>';
  const card = s => '<section class="card">'+s+'</section>';
  const metric = (k,sum,goal,missing=[]) => '<div class="metric"><div class="row between"><b>'+N.labels[k]+'</b><span class="muted">'+(missing.includes(k)?"לפחות ":"")+N.fmt(sum[k],1)+(goal>0?" / "+N.fmt(goal):"")+'</span></div>'+(goal>0?'<div class="bar"><i style="width:'+Math.min(100,sum[k]/goal*100)+'%"></i></div>':"")+'</div>';
  function toast(s) {
    const el=document.getElementById("notice"); el.textContent=s;
    clearTimeout(noticeTimer); noticeTimer=setTimeout(()=>el.textContent="",3500);
  }
  function openDB() {
    return new Promise((resolve,reject)=>{
      const scope=(location.pathname||"/").replace(/[^/]*$/, "");
      const req=indexedDB.open("personal-nutrition:"+scope,1);
      req.onupgradeneeded=()=>req.result.createObjectStore("data");
      req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
    });
  }
  function readDB() {
    return new Promise((resolve,reject)=>{
      const req=db.transaction("data","readonly").objectStore("data").get("journal");
      req.onsuccess=()=>resolve(req.result || N.blank()); req.onerror=()=>reject(req.error);
    });
  }
  function writeDB(next) {
    return new Promise((resolve,reject)=>{
      const tx=db.transaction("data","readwrite"); tx.objectStore("data").put(next,"journal");
      tx.oncomplete=resolve; tx.onerror=()=>reject(tx.error); tx.onabort=()=>reject(tx.error);
    });
  }
  function change(fn, message, after) {
    pending=pending.then(async()=>{
      const next=structuredClone(state); fn(next);
      if (!N.validBackup(next)) throw new Error("הנתונים אינם תקינים");
      await writeDB(next); state=next; if(after) after(); render(); toast(message);
    }).catch(e=>toast("השמירה נכשלה: "+e.message));
  }
  function home() {
    const items=state.items.filter(i=>i.date===N.today()), t=N.totals(items), p=state.profile;
    const left=p.kcal-t.sum.kcal;
    const wk=N.weeks(state.weights), last=wk.at(-1);
    return '<h1>היום</h1><p class="muted">'+dateLabel(N.today())+'</p>'+
      card('<div class="muted">'+(p.kcal ? (left>=0?"קלוריות שנותרו":"מעל היעד"):"יעד קלוריות טרם הוגדר")+'</div><div class="big">'+(p.kcal?N.fmt(Math.abs(left)):N.fmt(t.sum.kcal))+'</div>'+metric("kcal",t.sum,p.kcal,t.missing))+
      card(["protein","carbs","fat","fiber"].map(k=>metric(k,t.sum,p[k],t.missing)).join("")+(t.missing.length?'<p class="muted">חלק מהערכים חסרים ולכן הסכום חלקי.</p>':""))+
      (last?card('<h2>ממוצע משקל שבועי</h2><div class="big">'+N.fmt(last.avg,1)+'</div><span class="muted">ק״ג · '+last.count+' מדידות</span>'):"")+
      btn("go","הוספת מזון",'data-page="add"',"primary wide")+(!p.kcal?'<p>'+btn("go","הגדרת יעדים",'data-page="settings"',"wide")+'</p>':"");
  }
  function foodFields(f={name:"",per100:{}}) {
    return '<label>שם המזון<input name="name" maxlength="200" required value="'+esc(f.name)+'"></label>'+
      '<div class="grid">'+N.keys.map(k=>numberField(k,N.labels[k]+" ל־100 גרם",f.per100[k]??"",k==="kcal")).join("")+'</div>';
  }
  function normalize(s) {
    return String(s).toLowerCase().normalize("NFKD").replace(/[\u0591-\u05c7]/g,"").replace(/[׳״'"().,/-]/g," ").replace(/\s+/g," ").trim();
  }
  function searchCatalog(q) {
    const term=normalize(q), words=term.split(" ").filter(Boolean);
    if(!term)return [];
    return [...state.foods.map(f=>({...f,custom:true})),...window.FOOD_CATALOG].map(f=>{
      const name=normalize(f.name), en=normalize(f.en||""), text=name+" "+en;
      if(!words.every(w=>text.includes(w)))return null;
      let score=(name===term||en===term?100:0)+(name.startsWith(term)?20:0)+(f.custom?12:0);
      if(/מבושל|צלוי|אפוי/.test(name)||/\bcooked\b|\broasted\b/.test(en))score+=5;
      if(/נא$|נאה$|יבש$|יבשה$/.test(name)||/\braw\b|\bdry\b/.test(en))score-=3;
      if(/לבן/.test(name))score+=1;
      return {f,score};
    }).filter(Boolean).sort((a,b)=>b.score-a.score||a.f.name.length-b.f.name.length).slice(0,8).map(x=>x.f);
  }
  function smartResults() {
    const box=document.getElementById("matches"), preview=document.getElementById("nutrition-preview");
    if(!box||!preview)return;
    box.innerHTML=matches.length?matches.map((f,i)=>btn("selectFood",FoodArt.illustration(f)+'<span>'+esc(f.name)+(f.en?' <small dir="ltr">'+esc(f.en)+'</small>':"")+'</span>','data-index="'+i+'"',f===chosen?"food-option selected wide":"food-option wide")).join(""):"";
    const grams=Number(document.getElementById("smart-grams")?.value);
    const save=document.getElementById("smart-save");
    if(save)save.disabled=!chosen||!(grams>0&&grams<=10000);
    if(!chosen){preview.innerHTML='<p class="muted">בחר מזון מהרשימה כדי לחשב ערכים.</p>';return;}
    const t=N.totals([{...chosen,grams:grams>0?grams:0}]);
    preview.innerHTML='<div class="food-heading">'+FoodArt.illustration(chosen)+'<h2>'+esc(chosen.name)+'</h2></div><div class="grid">'+["kcal","protein","carbs","fat"].map(k=>'<div><div class="muted">'+N.labels[k]+'</div><b>'+(t.missing.includes(k)?"—":N.fmt(t.sum[k],1))+(k==="kcal"?" קק״ל":" ג׳")+'</b></div>').join("")+'</div>'+
      (chosen.id?'<p class="muted">מקור <a href="https://fdc.nal.usda.gov/food-details/'+esc(chosen.id)+'/nutrients" target="_blank" rel="noopener">USDA FoodData Central</a></p>':'<p class="muted">מזון אישי</p>')+
      (t.missing.length?'<p class="muted">חלק מהערכים אינם זמינים.</p>':"");
  }
  function add() {
    if(editing?.item)return manualAdd();
    return '<h1>הוספת מזון</h1>'+card('<form data-form="smart"><h2>חיפוש וחישוב אוטומטי</h2>'+
      '<label>שם המזון<input id="smart-search" name="search" autocomplete="off" placeholder="למשל חזה עוף או אורז"></label>'+
      numberField("grams","משקל בגרמים",100,true,0.1,10000).replace('<input name="grams"','<input id="smart-grams" name="grams"')+
      '<div id="nutrition-preview" class="preview"><p class="muted">בחר מזון מהרשימה כדי לחשב ערכים.</p></div>'+
      '<div id="matches" class="matches"></div>'+
      '<label>ארוחה'+mealSelect("breakfast")+'</label><label>תאריך'+dateField(selected)+'</label>'+
      '<button id="smart-save" class="primary wide" disabled>הוספה ליומן</button></form>')+
      '<details class="card"><summary>הזנה ידנית ומזונות שמורים</summary>'+manualAdd()+'</details>';
  }
  function manualAdd() {
    const food=editing?.food || {name:"",per100:{}};
    return '<h1>'+(editing?.item?"עריכת פריט":"הוספת מזון")+'</h1>'+
      card('<h2>מזון שמור</h2>'+(state.foods.length ? '<select id="food-pick" aria-label="בחירת מזון"><option value="">בחר מזון</option>'+state.foods.map((f,i)=>'<option value="'+i+'">'+esc(f.name)+'</option>').join("")+'</select>' : '<p class="muted">מזונות שתשמור יופיעו כאן.</p>'))+
      card('<form data-form="food"><h2>פרטי המזון</h2>'+foodFields(food)+
      '<p class="muted">העתק ערכים מתווית המוצר. שדות ריקים יישארו לא ידועים.</p>'+
      numberField("grams","כמות בגרמים",editing?.item?.grams??100,true,0.1,10000)+
      '<label>ארוחה'+mealSelect(editing?.item?.meal||"breakfast")+'</label><label>תאריך'+dateField(editing?.item?.date||selected)+'</label>'+
      (!editing?.item?'<label class="row"><input type="checkbox" name="remember" checked style="width:auto"> שמור ברשימת המזונות שלי</label>':"")+
      '<button class="primary wide">'+(editing?.item?"עדכון ביומן":"הוספה ליומן")+'</button>'+
      (editing?.item?btn("cancel","ביטול","","wide"):"")+'</form>')+
      (state.saved.length?card('<h2>מתכונים וארוחות שמורים</h2>'+state.saved.map(r=>'<div class="item"><div class="row between"><b>'+esc(r.name)+'</b>'+btn("use","הוסף",'data-id="'+esc(r.id)+'"')+'</div></div>').join("")+'<label>תאריך להוספה'+dateField(selected)+'</label><label>ארוחה'+mealSelect("lunch")+'</label>'):"");
  }
  function diary() {
    const items=state.items.filter(i=>i.date===selected), t=N.totals(items);
    return '<h1>יומן אכילה</h1>'+card('<div class="row">'+btn("prev","→")+'<div class="grow">'+dateField(selected)+'</div>'+btn("next","←")+'</div><p class="muted">'+N.fmt(t.sum.kcal,1)+' קלוריות · '+N.fmt(t.sum.protein,1)+' גרם חלבון</p>')+
      Object.entries(N.meals).map(([k,label])=>{
        const rows=items.filter(i=>i.meal===k), sum=N.totals(rows);
        return card('<div class="row between"><h2>'+label+'</h2><span class="muted">'+N.fmt(sum.sum.kcal,1)+' קק״ל</span></div>'+
          (rows.length?rows.map(i=>'<div class="item"><div class="food-heading">'+FoodArt.illustration(window.FOOD_CATALOG.find(f=>f.name===i.name)||i)+'<b>'+esc(i.name)+'</b></div><div class="muted">'+N.fmt(i.grams,1)+' גרם · '+N.fmt(i.per100.kcal*i.grams/100,1)+' קק״ל</div><div class="row">'+btn("edit","עריכה",'data-id="'+esc(i.id)+'"')+btn("delete","מחיקה",'data-id="'+esc(i.id)+'"',"danger")+'</div></div>').join(""):'<p class="muted">אין תיעוד</p>')+
          (rows.length?btn("saveMeal","שמירת הארוחה לשימוש חוזר",'data-meal="'+k+'"'):""));
      }).join("")+btn("go","הוספת מזון",'data-page="add"',"primary wide");
  }
  function chart(weights) {
    if (!weights.length) return '<p class="muted">אין מדידות עדיין.</p>';
    const values=weights.map(w=>w.weight_kg), lo=Math.min(...values)-1, hi=Math.max(...values)+1;
    const first=N.dayNumber(weights[0].date), last=N.dayNumber(weights.at(-1).date);
    const points=weights.map(w=>[42+(N.dayNumber(w.date)-first)/Math.max(1,last-first)*250,145-(w.weight_kg-lo)/(hi-lo)*120]);
    return '<svg class="chart" viewBox="0 0 310 175" role="img" aria-label="גרף משקל">'+
      [0,.5,1].map(t=>{const y=145-t*120;return '<line x1="42" x2="292" y1="'+y+'" y2="'+y+'" stroke="#91a99a" opacity=".5"/><text x="36" y="'+(y+4)+'" text-anchor="end" fill="currentColor" font-size="10">'+N.fmt(lo+t*(hi-lo),1)+'</text>';}).join("")+
      '<polyline points="'+points.map(p=>p.join(",")).join(" ")+'" fill="none" stroke="#269676" stroke-width="2.5"/>'+
      points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#269676"/>').join("")+
      '<text x="42" y="165" fill="currentColor" font-size="10">'+dateLabel(weights[0].date)+'</text><text x="292" y="165" text-anchor="end" fill="currentColor" font-size="10">'+dateLabel(weights.at(-1).date)+'</text></svg>';
  }
  function weight() {
    const w=[...state.weights].sort((a,b)=>a.date.localeCompare(b.date)), weeks=N.weeks(w);
    return '<h1>מעקב משקל</h1>'+card('<form data-form="weight"><label>תאריך'+dateField(N.today(),N.today())+'</label>'+
      numberField("weight_kg","משקל בק״ג","",true,20,400)+numberField("body_fat_pct","אחוז שומן (לא חובה)","",false,2,70)+
      '<button class="primary wide">שמירת מדידה</button></form>')+
      card('<h2>מגמת משקל</h2>'+chart(w))+
      card('<h2>ממוצעים שבועיים</h2>'+([...weeks].reverse().map(v=>'<div class="row between item"><span>שבוע '+dateLabel(v.week)+'</span><b>'+N.fmt(v.avg,2)+' ק״ג</b><span class="muted">'+v.count+' מדידות</span></div>').join("")||'<p class="muted">אין מדידות עדיין.</p>'))+
      card('<h2>היסטוריה</h2>'+([...w].reverse().map(v=>'<div class="row between item"><span>'+dateLabel(v.date)+'</span><b>'+N.fmt(v.weight_kg,1)+' ק״ג</b>'+(v.body_fat_pct!=null?'<span>'+N.fmt(v.body_fat_pct,1)+'% שומן</span>':"")+btn("deleteWeight","מחיקה",'data-date="'+v.date+'"',"danger")+'</div>').join("")||'<p class="muted">אין מדידות עדיין.</p>'));
  }
  function more() {
    return '<h1>עוד</h1>'+card('<h2>הגדרות ויעדים</h2>'+btn("go","עריכת יעדים",'data-page="settings"',"wide"))+
      card('<h2>ניתוח תזונה</h2>'+btn("go","סיכום שבועי",'data-page="analysis"',"wide"))+
      card('<h2>מזונות וארוחות שמורים</h2>'+
        state.foods.map((f,i)=>'<div class="row between item"><span>'+esc(f.name)+'</span>'+btn("deleteFood","מחיקה",'data-index="'+i+'"',"danger")+'</div>').join("")+
        state.saved.map(r=>'<div class="row between item"><span>'+esc(r.name)+'</span>'+btn("deleteSaved","מחיקה",'data-id="'+esc(r.id)+'"',"danger")+'</div>').join("")+
        (!state.foods.length&&!state.saved.length?'<p class="muted">אין פריטים שמורים.</p>':""))+
      card('<h2>גיבוי והעברה</h2><p class="muted">הנתונים נשמרים במכשיר. מומלץ לייצא גיבוי מדי פעם.</p>'+
      btn("export","ייצוא גיבוי","","wide")+'<label>ייבוא גיבוי<input id="import" type="file" accept=".json,application/json"></label>')+
      card('<h2>פרטיות</h2><p>היומן נשמר בדפדפן במכשיר הזה. מחיקת נתוני האתר עלולה למחוק את היומן. אין סנכרון אוטומטי בין מכשירים.</p>');
  }
  function settings() {
    const p=state.profile;
    return '<h1>הגדרות ויעדים</h1>'+card('<form data-form="settings"><label>שם<input name="name" value="'+esc(p.name)+'" maxlength="60"></label>'+
      ["kcal","protein","carbs","fat","fiber"].map(k=>numberField(k,"יעד יומי · "+N.labels[k],p[k],false,0,10000)).join("")+
      numberField("target_weight_kg","משקל יעד בק״ג",p.target_weight_kg,false,0,400)+
      '<p class="muted">ערכי הפתיחה הועתקו מהגדרות הפרויקט המקורי. בדוק שהם מתאימים לך. ערך 0 מציין יעד שלא הוגדר.</p><button class="primary wide">שמירת הגדרות</button></form>');
  }
  function analysis() {
    const days=Array.from({length:7},(_,i)=>N.addDays(N.today(),-i)).map(d=>({date:d,items:state.items.filter(i=>i.date===d)}));
    const logged=days.filter(d=>d.items.length), total=N.totals(logged.flatMap(d=>d.items));
    return '<h1>סיכום שבועי</h1>'+card('<h2>ממוצע בימים שתועדו</h2><p class="muted">'+logged.length+' מתוך 7 ימים, כולל היום</p>'+
      (logged.length?["kcal","protein","carbs","fat","fiber"].map(k=>metric(k,Object.fromEntries(N.keys.map(x=>[x,total.sum[x]/logged.length])),0,total.missing)).join(""):'<p>אין תיעוד השבוע.</p>'))+
      card('<h2>לפי יום</h2>'+days.map(d=>'<div class="row between item"><span>'+dateLabel(d.date)+'</span><span>'+(d.items.length?N.fmt(N.totals(d.items).sum.kcal)+" קק״ל":"ללא תיעוד")+'</span></div>').join(""));
  }
  function render() {
    const pages={home,add,diary,weight,more,settings,analysis};
    main.innerHTML=(pages[page]||home)();
    nav.innerHTML=sections.map(([p,icon,label])=>btn("go","<span>"+icon+"</span>"+label,'data-page="'+p+'"',page===p||(["settings","analysis"].includes(page)&&p==="more")?"active":"")).join("");
  }
  function go(p) {page=p; editing=null; chosen=null; matches=[]; if(p==="add") selected=N.today(); render(); window.scrollTo(0,0);}
  function readFood(form) {
    const name=String(form.get("name")||"").trim();
    const per100=Object.fromEntries(N.keys.map(k=>[k,form.get(k)===""?null:Number(form.get(k))]));
    const f={name,per100};
    if(!N.validFood(f)) throw new Error("יש להזין שם וקלוריות תקינים");
    return f;
  }
  document.addEventListener("submit",e=>{
    const el=e.target.closest("form[data-form]"); if(!el)return;
    e.preventDefault(); const f=new FormData(el);
    try {
      if(el.dataset.form==="smart") {
        const grams=Number(f.get("grams")), date=f.get("date"), meal=f.get("meal");
        if(!chosen||!(grams>0&&grams<=10000)||!N.validDate(date)||!Object.hasOwn(N.meals,meal))throw new Error("בחר מזון ומשקל תקינים");
        const item={name:chosen.name,per100:chosen.per100,grams,date,meal,id:uid()};
        change(s=>s.items.push(item),"נשמר ביומן",()=>{page="diary";selected=date;chosen=null;matches=[];window.scrollTo(0,0);});
      } else if(el.dataset.form==="food") {
        const food=readFood(f), item={...food,id:editing?.item?.id||uid(),grams:Number(f.get("grams")),date:f.get("date"),meal:f.get("meal")};
        const remember=f.has("remember"), oldId=editing?.item?.id;
        change(s=>{if(oldId) s.items=s.items.filter(i=>i.id!==oldId); s.items.push(item);
          if(remember){s.foods=s.foods.filter(x=>x.name!==food.name);s.foods.push(food);}
        },"נשמר ביומן",()=>{page="diary";selected=item.date;editing=null;window.scrollTo(0,0);});
      } else if(el.dataset.form==="weight") {
        const w={date:f.get("date"),weight_kg:Number(f.get("weight_kg")),body_fat_pct:f.get("body_fat_pct")===""?null:Number(f.get("body_fat_pct"))};
        change(s=>{s.weights=s.weights.filter(x=>x.date!==w.date);s.weights.push(w);},"המדידה נשמרה");
      } else if(el.dataset.form==="settings") {
        const p={name:String(f.get("name")||"").trim()};
        for(const k of ["kcal","protein","carbs","fat","fiber","target_weight_kg"])p[k]=Number(f.get(k)||0);
        change(s=>{s.profile=p;},"ההגדרות נשמרו");
      }
    } catch(err){toast(err.message);}
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("button[data-action]"); if(!b)return;
    const a=b.dataset.action,id=b.dataset.id;
    if(a==="go")return go(b.dataset.page);
    if(a==="selectFood"){chosen=matches[Number(b.dataset.index)]||null;smartResults();return;}
    if(a==="prev"||a==="next"){selected=N.addDays(selected,a==="prev"?-1:1);return render();}
    if(a==="cancel")return go("diary");
    if(a==="edit"){const i=state.items.find(x=>x.id===id);if(i){page="add";editing={item:i,food:i};render();window.scrollTo(0,0);}return;}
    if(a==="delete"&&confirm("למחוק את הפריט מהיומן?"))return change(s=>{s.items=s.items.filter(i=>i.id!==id);},"הפריט נמחק");
    if(a==="deleteWeight"&&confirm("למחוק את המדידה?"))return change(s=>{s.weights=s.weights.filter(w=>w.date!==b.dataset.date);},"המדידה נמחקה");
    if(a==="deleteFood"&&confirm("למחוק מרשימת המזונות השמורים?"))return change(s=>{s.foods.splice(Number(b.dataset.index),1);},"המזון נמחק מהרשימה");
    if(a==="deleteSaved"&&confirm("למחוק את הארוחה השמורה?"))return change(s=>{s.saved=s.saved.filter(r=>r.id!==id);},"הארוחה נמחקה מהרשימה");
    if(a==="saveMeal"){
      const name=prompt("שם לשמירת הארוחה"); if(!name?.trim())return;
      const items=state.items.filter(i=>i.date===selected&&i.meal===b.dataset.meal).map(({name,per100,grams})=>({name,per100,grams}));
      if(items.length)change(s=>s.saved.push({id:uid(),name:name.trim().slice(0,100),servings:1,items}),"הארוחה נשמרה");
    }
    if(a==="use"){
      const r=state.saved.find(x=>x.id===id), d=main.querySelector('input[name="date"]')?.value, m=main.querySelector('select[name="meal"]')?.value;
      if(r&&N.validDate(d)&&Object.hasOwn(N.meals,m))change(s=>r.items.forEach(i=>s.items.push({...i,id:uid(),date:d,meal:m})),"הארוחה נוספה",()=>{page="diary";selected=d;});
    }
    if(a==="export"){
      const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}));
      const link=document.createElement("a");link.href=url;link.download="nutrition-"+N.today()+".json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
  });
  document.addEventListener("input",e=>{
    if(e.target.id==="smart-search"){
      matches=searchCatalog(e.target.value);chosen=matches[0]||null;smartResults();
      if(!chosen&&normalize(e.target.value)){
        const preview=document.getElementById("nutrition-preview");
        if(preview)preview.innerHTML='<p class="muted">לא נמצאה התאמה. נסה שם אחר או הזנה ידנית.</p>';
      }
    }
    if(e.target.id==="smart-grams")smartResults();
  });
  document.addEventListener("change",async e=>{
    const el=e.target;
    if(el.id==="food-pick"&&el.value!==""){
      const f=state.foods[Number(el.value)], form=main.querySelector('form[data-form="food"]');
      if(f&&form){form.elements.name.value=f.name;for(const k of N.keys)form.elements[k].value=f.per100[k]??"";}
    }
    if(el.name==="date"&&page==="diary"&&N.validDate(el.value)){selected=el.value;render();}
    if(el.id==="import"&&el.files?.[0]){
      try {
        const f=el.files[0]; if(f.size>20_000_000)throw new Error("קובץ גדול מדי");
        const incoming=JSON.parse(await f.text());if(!N.validBackup(incoming))throw new Error("קובץ הגיבוי אינו תקין");
        if(confirm("הייבוא יחליף את היומן במכשיר. להמשיך?")){
          await pending; await writeDB(incoming);state=incoming;page="home";render();toast("הגיבוי יובא");
        }
      }catch(err){toast(err.message);}finally{el.value="";}
    }
  });
  async function start(){
    try {
      db=await openDB();state=await readDB();
      if(!N.validBackup(state))throw new Error("לא ניתן לקרוא את היומן המקומי");
      render();
      if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
    }catch(e){main.innerHTML='<h1>האחסון אינו זמין</h1><p class="error">לא ניתן לפתוח את היומן המקומי. בדוק שהדפדפן מאפשר אחסון נתוני אתרים.</p>';}
  }
  start();
})();

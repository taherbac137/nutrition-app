/* Local calculations adapted from the original nutrition and statistics modules. */
(function (root) {
  "use strict";
  const keys = ["kcal","protein","carbs","fat","fiber","sugar","sodium"];
  const meals = {breakfast:"בוקר",lunch:"צהריים",dinner:"ערב",snack:"נשנוש"};
  const labels = {kcal:"קלוריות",protein:"חלבון",carbs:"פחמימות",fat:"שומן",fiber:"סיבים",sugar:"סוכר",sodium:"נתרן (מ״ג)"};
  const today = () => {
    const d = new Date();
    return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  };
  const dayNumber = d => Math.floor(Date.parse(d+"T00:00:00Z")/86400000);
  const dateFrom = n => new Date(n*86400000).toISOString().slice(0,10);
  const validDate = d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(dayNumber(d)) && dateFrom(dayNumber(d)) === d;
  const addDays = (d,n) => dateFrom(dayNumber(d)+n);
  const fmt = (n,d=0) => n == null ? "—" : Number(n).toLocaleString("he-IL",{maximumFractionDigits:d});
  const blank = () => ({version:1,profile:{name:"",kcal:3200,protein:180,carbs:420,fat:90,fiber:35,target_weight_kg:90},items:[],weights:[],foods:[],saved:[]});
  function totals(items) {
    const sum = Object.fromEntries(keys.map(k=>[k,0])), missing = new Set();
    for (const i of items) for (const k of keys) {
      if (i.per100[k] == null) missing.add(k);
      else sum[k] += i.per100[k]*i.grams/100;
    }
    return {sum,missing:[...missing]};
  }
  function weeks(weights) {
    const groups = {};
    for (const w of weights) {
      const n=dayNumber(w.date), start=dateFrom(n-new Date(n*86400000).getUTCDay());
      (groups[start] ||= []).push(w.weight_kg);
    }
    return Object.entries(groups).sort(([a],[b])=>a.localeCompare(b)).map(([week,values])=>({week,avg:values.reduce((a,b)=>a+b,0)/values.length,count:values.length}));
  }
  function validFood(f) {
    return f && typeof f.name === "string" && f.name.trim().length>0 && f.name.length<=200 &&
      f.per100 && keys.every(k=>f.per100[k] == null || (typeof f.per100[k]==="number" && Number.isFinite(f.per100[k]) && f.per100[k]>=0 && f.per100[k]<=100000)) && typeof f.per100.kcal==="number";
  }
  function validItem(i) {
    return validFood(i) && typeof i.id==="string" && validDate(i.date) && Object.hasOwn(meals,i.meal) && Number.isFinite(i.grams) && i.grams>0 && i.grams<=10000;
  }
  function validBackup(s) {
    return s && s.version===1 && s.profile && typeof s.profile.name==="string" &&
      ["kcal","protein","carbs","fat","fiber","target_weight_kg"].every(k=>Number.isFinite(s.profile[k]) && s.profile[k]>=0) &&
      Array.isArray(s.items) && s.items.every(validItem) &&
      Array.isArray(s.weights) && s.weights.every(w=>validDate(w.date)&&Number.isFinite(w.weight_kg)&&w.weight_kg>=20&&w.weight_kg<=400&&(w.body_fat_pct==null||(Number.isFinite(w.body_fat_pct)&&w.body_fat_pct>=2&&w.body_fat_pct<=70))) &&
      Array.isArray(s.foods) && s.foods.every(validFood) &&
      Array.isArray(s.saved) && s.saved.every(r=>typeof r.id==="string"&&typeof r.name==="string"&&Number.isFinite(r.servings)&&r.servings>0&&Array.isArray(r.items)&&r.items.every(i=>validFood(i)&&Number.isFinite(i.grams)&&i.grams>0&&i.grams<=10000));
  }
  root.Nutrition = {keys,meals,labels,today,dayNumber,dateFrom,validDate,addDays,fmt,blank,totals,weeks,validFood,validItem,validBackup};
})(globalThis);

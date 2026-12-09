// PetroYAM - products.js - ملف خارجي نظيف
// Index ما بيه أي منتج. كل المنتجات هنا.
// للمنتجات الجديدة: الجدول جاهز، القيم "-"، وفوكه SOON
// من يجي COA: غير soon:true الى soon:false، وامسح SOON، وحط القيم مكان "-"

const PETROYAM_PRODUCTS = {
  petrol: [
    { id:"prime", name:"PRIME", grade:"5W-30", api:"API SP", size:"5L", img:"prime.jpg", soon:false,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","0.872"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","12.09"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","75.86"],
        ["Viscosity Index (min)","ASTM D2270","—","158"],
        ["Pour Point","ASTM D97","°C","-39"],
        ["Flash Point","ASTM D92","°C","220"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","8.27"]
      ] },
    { id:"elite", name:"ELITE", grade:"5W-20", api:"API SP", size:"5L", img:"elite.jpg", soon:false,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","0.8669"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","9.0"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","58.52"],
        ["Viscosity Index (min)","ASTM D2270","—","≥140"],
        ["Pour Point","ASTM D97","°C","-39"],
        ["Flash Point","ASTM D92","°C","≥220"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","8.1"]
      ] },
    { id:"legend", name:"LEGEND", grade:"20W-50", api:"API SL", size:"5L", img:"legend.jpg", soon:false,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","0.877"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","20.04"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","175.5"],
        ["Viscosity Index (min)","ASTM D2270","—","132"],
        ["Pour Point","ASTM D97","°C","-30"],
        ["Flash Point","ASTM D92","°C","230"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","8.4"]
      ] },
    { id:"power", name:"POWER", grade:"10W-30", api:"API SN", size:"5L", img:"power.jpg", soon:false,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","0.872"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","11.23"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","75.86"],
        ["Viscosity Index (min)","ASTM D2270","—","141"],
        ["Pour Point","ASTM D97","°C","-39"],
        ["Flash Point","ASTM D92","°C","220"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","8.27"]
      ] },
    { id:"ultra", name:"ULTRA", grade:"0W-20", api:"API SP", size:"5L", img:"ultra.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] },
    { id:"titan", name:"TITAN", grade:"0W-16", api:"API SP", size:"5L", img:"titan.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] },
    { id:"eco", name:"ECO HYBRID", grade:"0W-16", api:"API SP", size:"5L", img:"eco-hybrid.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] },
    { id:"legend4t", name:"LEGEND 4T", grade:"20W-50", api:"API SL · JASO MA2", size:"1L", img:"legend-4t.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] }
  ],
  diesel: [
    { id:"super-duty-6l", name:"SUPER DUTY", grade:"15W-40", api:"API CI-4", size:"6L", img:"super-duty-6L.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] },
    { id:"heavy-duty-6l", name:"HEAVY DUTY", grade:"20W-50", api:"API CH-4", size:"6L", img:"heavy-duty-6L.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] },
    { id:"super-duty-25l", name:"SUPER DUTY", grade:"15W-40", api:"API CI-4", size:"25L", img:"super-duty-25L.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] },
    { id:"heavy-duty-25l", name:"HEAVY DUTY", grade:"20W-50", api:"API CH-4", size:"25L", img:"heavy-duty-25L.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] },
    { id:"mono-duty-25l", name:"MONO DUTY", grade:"HD SAE-50", api:"API CH-4", size:"25L", img:"mono-duty-25L.jpg", soon:true,
      specs:[
        ["Density @ 29.5°C","ASTM D1298","kg/L","-"],
        ["Kinematic Viscosity @ 100°C","ASTM D445","cSt","-"],
        ["Kinematic Viscosity @ 40°C","ASTM D445","cSt","-"],
        ["Viscosity Index (min)","ASTM D2270","—","-"],
        ["Pour Point","ASTM D97","°C","-"],
        ["Flash Point","ASTM D92","°C","-"],
        ["Total Base Number (TBN)","ASTM D2896","mg KOH/g","-"]
      ] }
  ]
};

function renderPetroyamProducts(){
  const pBox=document.getElementById("petrol-list");
  const dBox=document.getElementById("diesel-list");
  if(pBox) pBox.innerHTML=PETROYAM_PRODUCTS.petrol.map(cardHTML).join("");
  if(dBox) dBox.innerHTML=PETROYAM_PRODUCTS.diesel.map(cardHTML).join("");
}

function cardHTML(p){
  const lang = localStorage.getItem("petroyamLanguage") || "ar";
  const btnText = lang === "ar" ? "عرض المواصفات →" : "View Specifications →";
  return `<article class="product-card" onclick="openProduct('${p.id}')">
    ${p.soon?'<div class="soon-badge">SOON</div>':''}
    <div class="product-image"><img src="${p.img}" alt="${p.name}"></div>
    <div class="product-info"><div class="product-name">${p.name}</div><div class="product-grade">${p.grade}</div><div class="product-api">${p.api}</div><span class="product-size">${p.size}</span><div class="product-link">${btnText}</div></div>
  </article>`;
}

function openProduct(id){
  const all=[...PETROYAM_PRODUCTS.petrol,...PETROYAM_PRODUCTS.diesel];
  const p=all.find(x=>x.id===id); if(!p) return;
  document.getElementById("modalName").textContent=p.name;
  document.getElementById("modalGrade").textContent=p.grade+" · "+p.api+" · "+p.size;
  const mi=document.getElementById("modalImage");
  mi.style.backgroundImage='url("'+p.img+'")';
  mi.style.backgroundRepeat="no-repeat"; mi.style.backgroundSize="contain"; mi.style.backgroundPosition="center";
  const soonBar=document.getElementById("soonBar");
  if(soonBar) soonBar.style.display=p.soon?"block":"none";
  const specArea=document.getElementById("specArea");
  if(specArea) specArea.style.display="block";
  const body=document.getElementById("specBody"); body.innerHTML="";
  p.specs.forEach(r=>{const tr=document.createElement("tr"); tr.innerHTML=`<td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td>`; body.appendChild(tr);});
  document.getElementById("productModal").classList.add("active");
  document.body.style.overflow="hidden";
}

document.addEventListener("DOMContentLoaded",renderPetroyamProducts);

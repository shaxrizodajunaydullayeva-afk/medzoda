const diseases = [
  {name:"Arterial gipertenziya",category:"Yurak-qon tomir",code:"M01",icon:"♥",short:"Qon bosimining uzoq muddatli ko‘tarilishi.",causes:"Yurak va tomirlar ustida ortiqcha yuk paydo bo‘ladi.",symptoms:"Bosh og‘rig‘i, bosh aylanishi, ko‘ngil aynishi.",types:"Asosiy va ikkilamchi bosim.",diagnosis:"Bir necha kunlik o‘lchov va yurak tekshiruvi.",prevention:"Sho‘rsizlanish, jismoniy faollik va muntazam uyqu."},
  {name:"Bronxial astma",category:"Nafas tizimi",code:"M02",icon:"≈",short:"Havo yo‘llarining takrorlanuvchi torayishi.",causes:"Immun tizimning havo yo‘llariga haddan ortiq javob berishi.",symptoms:"Hansirash, yo‘tal, ko‘krakning siqilishi.",types:"Allergik, jismoniy yuklama va tungi astma.",diagnosis:"Piko oqim o‘lchovi va nafas sinovlari.",prevention:"Tetiklardan qochish, allergenlarni kamaytirish."},
  {name:"Gastrit",category:"Ovqat hazm qilish",code:"M03",icon:"◉",short:"Me’da shilliq qavatining yallig‘lanishi.",causes:"Helicobacter pylori, dorilar yoki ko‘p keskin ovqat.",symptoms:"Ko‘krak osti og‘rig‘i, to‘yinganlik, qusish.",types:"O‘tish va surunkali gastrit.",diagnosis:"Fibrogastroskopiya va H. pylori tekshiruvi.",prevention:"Tartibli ovqatlanish, spirt va chekishdan qochish."},
  {name:"Migren",category:"Asab tizimi",code:"M04",icon:"◎",short:"Takrorlanuvchi kuchli bosh og‘rig‘i.",causes:"Nerv signallari va bosh tomirlarining o‘zgarishi.",symptoms:"Pulsatsiya, yorug‘lik va tovush sezgirligi.",types:"Auralik va aura bo‘lmagan migren.",diagnosis:"Nevrologik ko‘rik va alomatlar tarixi.",prevention:"Uyqu rejimi, suv ichish, stressni boshqarish."},
  {name:"Qandli diabet",category:"Endokrin tizim",code:"M05",icon:"◌",short:"Qondagi shakar darajasining buzilishi.",causes:"Insulin yetishmasligi yoki to‘qimalarning unga javob bermasligi.",symptoms:"Ko‘p siyish, chanqoq, charchoq, ko‘z kuchsizligi.",types:"1-tur, 2-tur va homiladorlik diabeti.",diagnosis:"Och qoringa qon shakar va HbA1c tahlili.",prevention:"Jismoniy faollik, to‘liq ovqatlanish, vazn nazorati."},
  {name:"Gripp",category:"Yuqumli kasalliklar",code:"M06",icon:"✣",short:"Virusli yuqori nafas yo‘llari infektsiyasi.",causes:"Gripp viruslari havo tomchilari orqali yuqadi.",symptoms:"Isitma, yo‘tal, mushak og‘rig‘i, to‘liq holsizlik.",types:"A, B va C gripp viruslari.",diagnosis:"Tibbiy ko‘rik va tez antigen testi.",prevention:"Emlash, qo‘llarni yuvish, kasallar bilan aloqadan qochish."},
  {name:"Atopik dermatit",category:"Teri kasalliklari",code:"M07",icon:"✿",short:"Terining surunkali qichishi va yallig‘lanishi.",causes:"Genetik moyillik va terining himoya qobig‘i zararlanishi.",symptoms:"Qichish, quruqlik, qizarish, yorilishlar.",types:"Bolalik, yoshlik va kattalik shakllari.",diagnosis:"Dermatolog ko‘rigiga asoslanadi.",prevention:"Namlovchi vosita, agressiv kimyoviy vositalardan qochish."},
  {name:"Anemiya",category:"Qon kasalliklari",code:"M08",icon:"◆",short:"Qonda gemoglobin darajasining pasayishi.",causes:"Temir yetishmovchiligi, qon yo‘qotish yoki o‘rganilish.",symptoms:"Xolsizlik, rangparlik, bosh aylanishi, yurak urishi.",types:"Temir yetishmovchilik, B12 va gemolitik anemiya.",diagnosis:"Qon umumiy tahlili va temir ko‘rsatkichlari.",prevention:"Temirga boy taom, yetarli ovqatlanish, sabablarga davolanish."},
  {name:"Buyrak toshi",category:"Buyrak va siydik",code:"M09",icon:"◇",short:"Siydik yo‘llarida mineral kristallar to‘planishi.",causes:"Suysizlanish, tuz va ayrim moddalarning ortiqcha iste’moli.",symptoms:"Yon og‘rig‘i, siyishdagi qulaylik buzilishi, qon aralashuvi.",types:"Kalsiy, siydik kislotasi va infeksiyaviy toshlar.",diagnosis:"Ultratovush va siydik tahlili.",prevention:"Ko‘p suv ichish, tuzni cheklash, tibbiy tavsiya."},
  {name:"Osteoartroz",category:"Suyak va bo‘g‘im",code:"M10",icon:"⌒",short:"Bo‘g‘im xaftaga to‘qimalarining eskirishi.",causes:"Yoshi, ortiqcha yuk, jarohat va irsiyat.",symptoms:"Bo‘g‘im og‘rig‘i, qiyshayish va harakat cheklanishi.",types:"Birlamchi va ikkilamchi osteoartroz.",diagnosis:"Shifokor ko‘rigi va rentgen tekshiruvi.",prevention:"Vazn nazorati, harakat, mushaklarni mustahkamlash."}
];

const categories=["Barchasi","Yurak-qon tomir","Nafas tizimi","Ovqat hazm qilish","Asab tizimi","Endokrin tizim","Yuqumli kasalliklar","Teri kasalliklari","Qon kasalliklari","Buyrak va siydik","Suyak va bo‘g‘im"];
let activeCategory="Barchasi";

const diseaseGrid=document.querySelector("#disease-grid");
const categoryRow=document.querySelector("#category-row");

function renderCategories(){
  categoryRow.innerHTML=categories.map(cat=>`<button class="category-button ${cat===activeCategory?"active":""}" type="button" data-category="${cat}">${cat}</button>`).join("");
}

function renderDiseases(items=diseases){
  const favorites=JSON.parse(localStorage.getItem("medzoda-favorites")||"[]");
  diseaseGrid.innerHTML=items.map((d,index)=>`
    <article class="disease-card ${favorites.includes(d.code)?"favorite-card":""}" role="button" tabindex="0" data-disease="${diseases.indexOf(d)}">
      <button class="favorite-button ${favorites.includes(d.code)?"active":""}" type="button" data-favorite="${d.code}" aria-label="${favorites.includes(d.code)?"Sevimlilardan olib tashlash":"Sevimlilarga qo‘shish"}">♥</button>
      <div class="disease-card-top"><span class="disease-icon">${d.icon}</span><span class="disease-code">${d.code}</span></div>
      <h3>${d.name}</h3><p>${d.short}</p>
      <button type="button" data-disease="${diseases.indexOf(d)}">Batafsil o‘rganish →</button>
    </article>`).join("");
}

renderCategories();
renderDiseases();

categoryRow.addEventListener("click",event=>{
  const button=event.target.closest(".category-button");
  if(!button)return;
  activeCategory=button.dataset.category;
  renderCategories();
  renderDiseases(activeCategory==="Barchasi"?diseases:diseases.filter(d=>d.category===activeCategory));
  document.querySelector("#kasalliklar").scrollIntoView({behavior:"smooth"});
});

document.querySelector("#hero-search").addEventListener("submit",event=>{
  event.preventDefault();
  const query=document.querySelector("#global-search").value.trim().toLowerCase();
  if(!query)return;
  const found=diseases.filter(d=>`${d.name} ${d.category} ${d.symptoms}`.toLowerCase().includes(query));
  activeCategory="Barchasi";renderCategories();
  renderDiseases(found);
  document.querySelector("#kasalliklar").scrollIntoView({behavior:"smooth"});
  if(!found.length)showToast("Mos kasallik topilmadi");
});

const modal=document.querySelector("#disease-modal");
const diseaseDetail=document.querySelector("#disease-detail");
diseaseGrid.addEventListener("click",event=>{
  const favorite=event.target.closest("[data-favorite]");
  if(favorite){
    event.stopPropagation();
    const code=favorite.dataset.favorite;
    const favorites=JSON.parse(localStorage.getItem("medzoda-favorites")||"[]");
    const exists=favorites.includes(code);
    const updated=exists?favorites.filter(item=>item!==code):[...favorites,code];
    localStorage.setItem("medzoda-favorites",JSON.stringify(updated));
    favorite.classList.toggle("active",!exists);
    favorite.closest(".disease-card").classList.toggle("favorite-card",!exists);
    favorite.setAttribute("aria-label",exists?"Sevimlilarga qo‘shish":"Sevimlilardan olib tashlash");
    document.querySelector("#favorite-count").textContent=updated.length;
    showToast(exists?"Sevimlilardan olib tashlandi":"Sevimlilarga qo‘shildi");
    return;
  }
  const card=event.target.closest("[data-disease]");
  if(!card)return;
  const d=diseases[Number(card.dataset.disease)];
  diseaseDetail.innerHTML=`
    <div class="detail-hero"><span>${d.category.toUpperCase()} • ${d.code}</span><h2 id="disease-title">${d.name}</h2><p>${d.short}</p></div>
    <div class="detail-grid">
      <div class="detail-block"><h3>Kelib chiqish sabablari</h3><p>${d.causes}</p></div>
      <div class="detail-block"><h3>Asosiy belgilar</h3><p>${d.symptoms}</p></div>
      <div class="detail-block"><h3>Turlari</h3><p>${d.types}</p></div>
      <div class="detail-block"><h3>Qanday aniqlanadi</h3><p>${d.diagnosis}</p></div>
      <div class="detail-block"><h3>Davolash haqida umumiy ma’lumot</h3><p>Shifokorning ishonchli tavsiyasi asosida simptomlarni kamaytirish, asosiy sababni bartaraf etish va muntazam kuzatuv o‘tkaziladi.</p></div>
      <div class="detail-block"><h3>Oldini olish</h3><p>${d.prevention}</p></div>
      <div class="detail-block"><h3>Shifokorga qachon murojaat qilish kerak?</h3><p>Belgilar kuchayganda, uzoq davom etsa yoki kundalik hayotga xalaqit bersa shifokorga murojaat qiling.</p></div>
      <div class="detail-block"><h3>Shoshilinch belgilar</h3><p>Nafas olishning keskin qiyinlashishi, ong yo‘qotish yoki kuchli, tez kuchaygan og‘riq bo‘lsa, zudlik bilan 103 ga murojaat qiling.</p></div>
    </div>`;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
});
document.querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click",()=>{
  modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";
}));

const menuButton=document.querySelector("#menu-button");
menuButton.addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>document.querySelector("#nav").classList.remove("open")));

window.addEventListener("scroll",()=>document.querySelector("#header").classList.toggle("scrolled",window.scrollY>20));

const themePresets={
  emerald:{name:"Emerald Green",primary:"#08785f",dark:"#064d40",light:"#eaf8f3",cream:"#f7faf8"},
  ocean:{name:"Ocean Blue",primary:"#2474a6",dark:"#17547b",light:"#eaf4fa",cream:"#f5f9fc"},
  purple:{name:"Royal Purple",primary:"#7157b7",dark:"#50388c",light:"#f1eef9",cream:"#faf8fd"},
  rose:{name:"Rose Pink",primary:"#b84f70",dark:"#873b56",light:"#faedf1",cream:"#fdf8f9"},
  orange:{name:"Sunset Orange",primary:"#c76632",dark:"#8f4824",light:"#fbefe7",cream:"#fdf9f6"},
  midnight:{name:"Midnight Dark",primary:"#55c7af",dark:"#d2eee6",light:"#18352e",cream:"#102923",mode:"dark"},
  white:{name:"Minimal White",primary:"#4d6660",dark:"#243933",light:"#edf1ef",cream:"#fafbfa"},
  lavender:{name:"Soft Lavender",primary:"#8177b8",dark:"#5d548d",light:"#f0eef9",cream:"#faf9fd"},
  neon:{name:"Cyber Neon",primary:"#00c98d",dark:"#a5ffe4",light:"#15352f",cream:"#0d211d",mode:"dark"},
  forest:{name:"Forest Nature",primary:"#557c46",dark:"#365430",light:"#edf3e8",cream:"#f8faf5"}
};

const root=document.documentElement;
const themeButton=document.querySelector("#theme-button");
const appearancePanel=document.querySelector("#appearance-panel");
const appearanceBackdrop=document.querySelector("#appearance-backdrop");
let activePreset=localStorage.getItem("medzoda-preset")||"emerald";
let currentMode=localStorage.getItem("medzoda-mode")||"light";
let customColor=localStorage.getItem("medzoda-custom-color");

function hexToRgb(hex){
  const value=hex.replace("#","");
  return {r:parseInt(value.slice(0,2),16),g:parseInt(value.slice(2,4),16),b:parseInt(value.slice(4,6),16)};
}
function rgbToHex(r,g,b){
  return "#"+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
}
function mix(hex1,hex2,amount){
  const a=hexToRgb(hex1),b=hexToRgb(hex2);
  return rgbToHex(a.r+(b.r-a.r)*amount,a.g+(b.g-a.g)*amount,a.b+(b.b-a.b)*amount);
}
function readableText(hex){
  const {r,g,b}=hexToRgb(hex);
  const luminance=(0.299*r+0.587*g+0.114*b)/255;
  return luminance>0.68?"#17312b":"#ffffff";
}

function applyAppearance(){
  const preset=themePresets[activePreset]||themePresets.emerald;
  const primary=customColor||preset.primary;
  const darkMode=currentMode==="dark";
  const mint=darkMode?mix(primary,"#102923",.78):preset.light;
  const cream=darkMode?mix(primary,"#102923",.88):preset.cream;
  const white=darkMode?"#10231f":"#ffffff";
  const text=darkMode?"#edf7f3":"#12322b";
  const muted=darkMode?"#aebeb8":"#6d817b";
  const line=darkMode?"#28453e":"#dde9e4";

  root.style.setProperty("--green",primary);
  root.style.setProperty("--on-primary",readableText(primary));
  root.style.setProperty("--green-2",mix(primary,"#ffffff",.22));
  root.style.setProperty("--green-dark",darkMode?mix(primary,"#ffffff",.55):mix(primary,"#000000",.55));
  root.style.setProperty("--mint",mint);
  root.style.setProperty("--mint-2",mix(primary,darkMode?"#102923":"#ffffff",darkMode?.70:.82));
  root.style.setProperty("--cream",cream);
  root.style.setProperty("--text",text);
  root.style.setProperty("--muted",muted);
  root.style.setProperty("--white",white);
  root.style.setProperty("--line",line);
  root.style.setProperty("--shadow",darkMode?"0 18px 50px rgba(0,0,0,.28)":"0 18px 50px rgba(25,83,68,.10)");
  root.style.setProperty("--hero-start",cream);
  root.style.setProperty("--hero-end",mix(primary,darkMode?"#102923":"#ffffff",darkMode?.82:.92));

  document.body.classList.toggle("dark",darkMode);
  themeButton.textContent=darkMode?"☀":"☾";
  document.querySelector('meta[name="theme-color"]').setAttribute("content",primary);
  document.querySelectorAll(".mode-switch button").forEach(button=>button.classList.toggle("active",button.dataset.mode===currentMode));
  document.querySelectorAll(".theme-option").forEach(button=>button.classList.toggle("active",button.dataset.theme===activePreset&&!customColor));
  document.querySelector("#color-code").textContent=(customColor||primary).toUpperCase();
  document.querySelector("#custom-color").value=customColor||primary;
  document.querySelector("#color-preview").style.background=customColor||primary;
  localStorage.setItem("medzoda-mode",currentMode);
  localStorage.setItem("medzoda-preset",activePreset);
  if(customColor)localStorage.setItem("medzoda-custom-color",customColor);
  else localStorage.removeItem("medzoda-custom-color");
}

function openAppearance(){
  appearancePanel.classList.add("open");
  appearanceBackdrop.classList.add("open");
  appearancePanel.setAttribute("aria-hidden","false");
}
function closeAppearance(){
  appearancePanel.classList.remove("open");
  appearanceBackdrop.classList.remove("open");
  appearancePanel.setAttribute("aria-hidden","true");
}

document.querySelector("#appearance-button").addEventListener("click",openAppearance);
document.querySelector("#close-appearance").addEventListener("click",closeAppearance);
appearanceBackdrop.addEventListener("click",closeAppearance);

themeButton.addEventListener("click",()=>{
  currentMode=currentMode==="dark"?"light":"dark";
  applyAppearance();
  showToast(currentMode==="dark"?"Tungi rejim yoqildi":"Yorug‘ rejim yoqildi");
});

document.querySelectorAll(".mode-switch button").forEach(button=>{
  button.addEventListener("click",()=>{
    currentMode=button.dataset.mode;
    applyAppearance();
  });
});

const themeGrid=document.querySelector("#theme-grid");
themeGrid.innerHTML=Object.entries(themePresets).map(([key,theme])=>`
  <button class="theme-option" type="button" data-theme="${key}" title="${theme.name}">
    <span class="theme-swatches"><i style="background:${theme.primary}"></i><i style="background:${theme.cream}"></i><i style="background:${theme.light}"></i><i style="background:${theme.dark}"></i></span>
    <span>${theme.name}</span>
  </button>`).join("");
themeGrid.addEventListener("click",event=>{
  const button=event.target.closest(".theme-option");
  if(!button)return;
  activePreset=button.dataset.theme;
  customColor=null;
  const preset=themePresets[activePreset];
  currentMode=preset.mode||"light";
  applyAppearance();
  showToast(`${preset.name} mavzusi tanlandi`);
});

document.querySelector("#custom-color").addEventListener("input",event=>{
  customColor=event.target.value;
  activePreset="emerald";
  applyAppearance();
});
document.querySelector("#reset-appearance").addEventListener("click",()=>{
  activePreset="emerald";currentMode="light";customColor=null;
  applyAppearance();
  showToast("Dizayn sozlamalari qaytarildi");
});

if(localStorage.getItem("medzoda-theme")==="dark"&&!localStorage.getItem("medzoda-mode"))currentMode="dark";
applyAppearance();

document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    closeAppearance();
    document.querySelector("#ai-panel").classList.remove("open");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
    if(document.querySelector("#admin-login-modal"))document.querySelector("#admin-login-modal").classList.remove("open");
    document.body.style.overflow="";
  }
});

const anatomyData={
  heart:{label:"YURAK-QON TOMIR TIZIMI",title:"Yurak va qon tomirlari",text:"Qon yurakdan barcha a’zolarga kislorod va oziq moddalarni olib boradi."},
  lungs:{label:"NAFAS TIZIMI",title:"O‘pka va nafas yo‘llari",text:"O‘pka kislorodni qonga o‘zlashtiradi, karbonat angidridni chiqaradi."},
  brain:{label:"ASAB TIZIMI",title:"Miya va nervlar",text:"Miya tanadagi barcha faoliyat, sezgi va fikr jarayonlarini boshqaradi."},
  digest:{label:"OVQAT HAZM QILISH",title:"Me’da va ichak",text:"Hazm tizimi ovqatni mayda moddaga aylantiradi va oziq moddalarni so‘rib oladi."}
};
document.querySelector("#anatomy-tabs").addEventListener("click",event=>{
  const button=event.target.closest("button");if(!button)return;
  document.querySelectorAll("#anatomy-tabs button").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");
  const data=anatomyData[button.dataset.system];
  document.querySelector("#organ-info").innerHTML=`<span>${data.label}</span><h3>${data.title}</h3><p>${data.text}</p>`;
  document.querySelectorAll(".organ").forEach(o=>o.style.opacity=".25");
  const target=button.dataset.system==="heart"?"organ-heart":button.dataset.system==="lungs"?"organ-lungs":button.dataset.system==="brain"?"organ-brain":"organ-heart";
  document.querySelector("#"+target).style.opacity="1";
});

const aiPanel=document.querySelector("#ai-panel");
function openAi(){aiPanel.classList.add("open");aiPanel.setAttribute("aria-hidden","false");document.querySelector("#ai-input").focus()}
document.querySelector("#open-ai").addEventListener("click",openAi);
document.querySelector("#close-ai").addEventListener("click",()=>{aiPanel.classList.remove("open");aiPanel.setAttribute("aria-hidden","true")});

function aiAnswer(question){
  const q=question.toLowerCase();
  if(q.includes("bosh")&&q.includes("shifokor"))return "Bosh og‘rig‘i birdan kuchaysa, uyaltirib qo‘ysa, nafas qiyinlashishi, ko‘rish buzilishi yoki falaj belgisi bilan birga bo‘lsa darhol 103 ga murojaat qiling. Takrorlanib tursa shifokor ko‘rigini rejalashtiring.";
  if(q.includes("kasallik"))return "Saytdagi ensiklopediyada 10 ta asosiy kasallik haqida ma’lumot bor. Yurak-qon, nafas, ovqat hazm qilish, asab, endokrin va boshqa tizimlarni tanlashingiz mumkin.";
  if(q.includes("qand")||q.includes("diabet"))return "Qandli diabet — qondagi shakar darajasining doimiy oshishi. Ko‘p chanqash, siyish va charchoq belgilarida tahlil uchun shifokorga murojaat eting.";
  return "Savolingizni tushundim. Belgilar aniqroq ko‘ringanda: qachon boshlangani, necha kun davom etgani, kuchini baholash va kuzatuv kunligini eslatib qoldirish foydali bo‘ladi. Bu umumiy ma’lumot; aniq tashxis uchun shifokorga murojaat qiling.";
}
const aiMessages=document.querySelector("#ai-messages");
document.querySelector("#ai-form").addEventListener("submit",event=>{
  event.preventDefault();
  const input=document.querySelector("#ai-input");
  const text=input.value.trim();if(!text)return;
  aiMessages.insertAdjacentHTML("beforeend",`<div class="ai-message user">${text.replace(/[<>]/g,"")}</div>`);
  input.value="";
  setTimeout(()=>{
    aiMessages.insertAdjacentHTML("beforeend",`<div class="ai-message bot">${aiAnswer(text)}</div>`);
    aiMessages.scrollTop=aiMessages.scrollHeight;
  },450);
});
document.querySelectorAll("[data-question]").forEach(button=>button.addEventListener("click",()=>{
  document.querySelector("#ai-input").value=button.dataset.question;
  document.querySelector("#ai-form").requestSubmit();
}));

const profileButton=document.querySelector("#profile-button");
const profileMenu=document.querySelector("#profile-menu");
document.querySelector("#favorite-count").textContent=JSON.parse(localStorage.getItem("medzoda-favorites")||"[]").length;
document.querySelector("#search-icon-button").addEventListener("click",()=>{
  document.querySelector("#global-search").focus();
  document.querySelector("#global-search").closest(".hero-search").animate(
    [{transform:"scale(1)"},{transform:"scale(1.015)"},{transform:"scale(1)"}],
    {duration:280,easing:"ease-out"}
  );
});
profileButton.addEventListener("click",event=>{
  event.stopPropagation();
  const open=profileMenu.classList.toggle("open");
  profileMenu.setAttribute("aria-hidden",open?"false":"true");
});
document.addEventListener("click",event=>{
  if(!event.target.closest("#profile-menu")&&!event.target.closest("#profile-button")){
    profileMenu.classList.remove("open");
    profileMenu.setAttribute("aria-hidden","true");
  }
});
profileMenu.addEventListener("click",event=>{
  const action=event.target.closest("[data-profile-action]")?.dataset.profileAction;
  if(!action)return;
  profileMenu.classList.remove("open");
  if(action==="settings")openAppearance();
  if(action==="favorites")openFavorites();
  if(action==="login")openProfileModal();
});

const articles=[
  {
    category:"SOG‘LOM TURMUSH",
    title:"Kunlik energiya uchun 7 oddiy sog‘lom odat",
    text:`<p class="article-lead">Energiya avval boshqa sharoitdan ko‘ra ko‘pincha kundalik odatlarimiz bilan belgilanadi. Bir kunda hamma narsani o‘zgartirish shart emas: muntazam kichik amallar vaqt o‘tishi bilan sezilarli natija beradi.</p>
      <h3>1. Barqaror va yetarli uyqu</h3><p>Yoshi va shaxsiy ehtiyojiga ko‘ra odatda 7–9 soat uyqu rejalashtiring. Har kuni bir xil vaqtda uyg‘onish va yotish biologik soatni barqarorlashtiradi.</p>
      <h3>2. Uyg‘ongan zahoti suv ichish</h3><p>Bir stakan suv suvsizlanishning dastlabki belgilarini kamaytirishga yordam beradi. Kun davomida suvni bir martalik katta miqdorda emas, oz-oz ichish qulayroqdir.</p>
      <h3>3. Tarkibida oqsil va to‘yimli mahsulot bo‘lgan nonushta</h3><p>Yupqa don, sariyog‘, jogurt, tuxum yoki yong‘oq kabi energiya chiqishini sekinlashtiradigan mahsulotlarni tanlang. Shakarli ichimlik va tez so‘nuvchi salqin ovqatlardan chekining.</p>
      <h3>4. Kuniga 20–30 daqiqalik harakat</h3><p>Tez yurish, cho‘zilish yoki oddiy interval mashqlarini faol ehtiyojingizga moslashtiring. Agar uzoq muddat bir joyda o‘tirsangiz, har 45 daqiqada qisqa tanaffus qiling.</p>
      <h3>5. Ekran va miya dam olishini rejalashtirish</h3><p>Ish yoki o‘qish oralig‘ida 5 daqiqalik ko‘z va bo‘yinga dam beruvchi tanaffus oling. Bu diqqatni jamlashni va ko‘zingizni charchatmaslikni osonlashtiradi.</p>
      <h3>6. Atrof-muhitni toza va yetarlicha yorug‘ tutish</h3><p>Tabiiy yorug‘lik va muntazam shamollatish kayfiyat hamda konsentratsiyaga ijobiy ta’sir etishi mumkin. Kichik o‘simliklar ham qulay ish maydonini yaratadi.</p>
      <h3>7. Haftaning bir kunida o‘zini nazorat qilish</h3><p>Uyqu, suv, faoliyat va kayfiyat holatini qisqa qayd eting. Takrorlanuvchi toliqish yoki uyqusi ko‘p bo‘lsa, sababini aniqlash uchun shifokorga murojaat eting.</p>
      <aside class="article-note"><strong>Muhim eslatma:</strong> Bu ma’lumot umumiy ma’rifiy tavsiya hisoblanadi. Surunkali kasalligingiz bo‘lsa, yangi odatlarni avval shifokor yoki mutaxassis bilan kelishib oling.</aside>
      <h3>Xulosa</h3><p>Eng samarali odat — bajarib bo‘ladigan odatdir. Avval ikki yoki uch xususiyatni tanlang, bir-ikki haftada barqaror bo‘lgach, navbatdagi qadamni qo‘shing.</p>`
  },
  {
    category:"JISMONIY FAOLLIK",
    title:"Har kuni 20 daqiqa yurishning foydasi",
    text:`<p class="article-lead">Tez yurish – mashhur sport zali uskunalarisiz yurak, nafas va mushak faoliyatini qo‘llab-quvvatlovchi oddiy harakatdir. 20 daqiqalik doimiy yurish kuniga bir marotaba o‘rnatilishi mumkin bo‘lgan real maqsaddir.</p>
      <h3>Yurak va qon aylanishi</h3><p>Barqaror yurish yurak urishini me’yoriy darajada ko‘taradi, qon tomirlarining elastikligini saqlashga yordam beradi va yurak-qon tizimini muntazam jismoniy yukga moslashtiradi.</p>
      <h3>Qo‘shimcha qandni boshqarishga yordam</h3><p>Ovqatdan keyingi qisqa yurish mushaklarning shakarni iste’mol qilishiga yordam beradi. Bu ayniqsa ish kuni oralig‘ida uzoq o‘tirishdan keyin foydalidir.</p>
      <h3>Kayfiyat va ruhiy salomatlik</h3><p>Oddiy tabiatli yengil harakat endorfin va serotonin chiqarilishiga ijobiy ta’sir qilishi mumkin. Och maydon yoki yashil hududga yurish stressni kamaytirishga yordam beradi.</p>
      <h3>To‘g‘ri tezlikni qanday aniqlash mumkin?</h3><ul><li>Havo tortishiga hali to‘liq xalaqit bermaydigan tezlik;</li><li>Gaplashish mumkin, lekin kuylarni to‘liq kuylay olmaydigan daraja;</li><li>Yurak urishi ko‘tarilgan, ammo nafas chekish kutilmagan holat.</li></ul>
      <h3>Qulay reja tuzing</h3><p>10 daqiqa ertalab, 10 daqiqa tushlikdan keyin yoki tushdan keyin qisqa yurish kun davomidagi aktivlikni oshiradi. Harakatni vaqtiga emas, foydalanuvchi qulayligiga moslashtiring.</p>
      <aside class="article-note"><strong>Ogohlantirish:</strong> Ko‘krak og‘rig‘i, tushunarsiz nafas to‘xtashi, siyoh bo‘lish yoki yurak urishining to‘xtagandek sezilishi bo‘lsa, yurishni to‘xtating va shoshilinch tibbiy yordamga murojaat qiling.</aside>
      <h3>Xulosa</h3><p>20 daqiqalik yurish – o‘ta yuqori natijalar va’dasi emas, doimiy sog‘lom odatning boshlanishidir. Haftada bir necha kun boshlang, keyin qulay muhitga ko‘ra davom ettiring.</p>`
  },
  {
    category:"UYQU VA DAM OLISH",
    title:"Uyqu sifatini yaxshilash uchun amaliy tavsiyalar",
    text:`<p class="article-lead">Yaxshi uyqu miya, kayfiyat, immunitet va metabolik jarayonlarga ta’sir qiladi. Uyquning davomiyligi kabi sifati ham muhim: tez uxlash, cho‘zimli uxlamaslik va ertalab quvvatli uyg‘onish barqarorlikni ko‘rsatadi.</p>
      <h3>Barqaror vaqt jadvali</h3><p>Dam olish kunlari ham bir xil uyg‘onish vaqti miyada vaqt jadvallarini barqaror saqlaydi. Har kuni vaqtni 30 daqiqadan ko‘proq siljitish uyquni buzishi mumkin.</p>
      <h3>Uxlashdan oldin yorug‘likni kamaytirish</h3><p>Yorug‘ ekranlar va kuchli xonadagi yorug‘lik biologik melatonin ajralishini kechiktirishi mumkin. Uxlashdan 60 daqiqa oldin ekrandan uzoqlashing va xonani xira yoritishda foydalaning.</p>
      <h3>Kafein va ovqatni vaqt bo‘yicha nazorat qilish</h3><p>Kafein ta’siri bir necha soat davom etishi mumkin. Ko‘pchilikka tushlikdan keyin kafein cheklash qulay. Yengil kechki ovqat uyquni yengillashtiradi.</p>
      <h3>Qulay uyqu muhiti</h3><ul><li>Xona salqin va qorong‘iroq bo‘lishi;</li><li>Shovqinni kamaytirish yoki oq shovqin ishlatish;</li><li>Yostiq va yotoq matrasining qulayligiga e’tibor berish;</li><li>Ish stoli va telefonni yotoq yonidan uzoqlashtirish.</li></ul>
      <h3>Dam olish marosimi</h3><p>Ommaviy suhbatsiz 10 daqiqalik kitob o‘qish, sekin nafas mashqi yoki cho‘zilish uyquga tayyorlanadi. Har kuni bir xil ketma-ketlik asosiy signal bo‘ladi.</p>
      <aside class="article-note"><strong>Shifokorga murojaat:</strong> Uyqu ko‘p oylar davomida beme’yor bo‘lsa, kunduzgi shiddatli uyqusizlik yoki nafas to‘xtashiga shubha bo‘lsa, uyquchi mutaxassisi yoki shifokorga murojaat qiling.</aside>
      <h3>Xulosa</h3><p>Uyqu sifatini oshirish tez yechim emas. Barqarorlik, yorug‘lik, ovqat vaqti hamda dam olish odatlari birgalikda ishlaydi.</p>`
  }
];

function openModalContent(title,category,content,extra=""){
  diseaseDetail.innerHTML=`<div class="detail-hero"><span>${category}</span><h2 id="disease-title">${title}</h2></div><div class="content-modal-grid">${content}${extra}</div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
document.querySelectorAll("[data-article]").forEach(card=>{
  const open=()=>openModalContent(articles[Number(card.dataset.article)].title,articles[Number(card.dataset.article)].category,`<article class="article-reading">${articles[Number(card.dataset.article)].text}</article>`);
  card.addEventListener("click",open);
  card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();open()}});
});
document.querySelectorAll("[data-article-link]").forEach(link=>link.addEventListener("click",event=>{
  event.preventEvent?.();
  event.preventDefault();
  const article=articles[Number(link.dataset.articleLink)];
  openModalContent(article.title,article.category,`<article class="article-reading">${article.text}</article>`);
}));

document.querySelector(".video-card").addEventListener("click",()=>{
  openModalContent("To‘g‘ri nafas olish — oddiy, ammo muhim","O‘ZBEKCHA TAYYOR VIDEO",
    `<div class="video-player-wrap">
      <video id="medzoda-video" controls preload="metadata" playsinline poster="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85">
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4">
      </video>
      <p class="video-error" id="video-error" role="alert" hidden>Video hozir yuklanmadi. Internet aloqangizni tekshiring yoki qaytadan urinib ko‘ring.</p>
    </div>
    <article class="article-reading"><h3>Nafas mashqi bo‘yicha qisqacha ko‘rsatma</h3><p>O‘tirgan yoki yotgan holatda yengil qilib qorin bilan nafas oling. 4 soniya nafas oling, 2 soniya ushlab turing va 6 soniyada asta-sekin chiqaring. Mashqni 2–3 daqiqa bajarib, bosh aylanishi bo‘lsa to‘xtating.</p></article>`);
  const video=document.querySelector("#medzoda-video");
  if(video)video.addEventListener("error",()=>{const error=document.querySelector("#video-error");if(error)error.hidden=false});
});

document.querySelector("[data-fact]").addEventListener("click",()=>{
  openModalContent("Yurak kuniga necha marta uradi?","KUN FAKTI",'<p class="article-reading">Inson yuragi bir minutda odatda 60–100 marta uradi. Bu kuniga 100 000 martadan ko‘proq demakdir. Muntazam jismoniy faollik va stressni nazorat qilish yurakni qo‘llab-quvvatlaydi.</p>');
});

function openFavorites(){
  const favorites=JSON.parse(localStorage.getItem("medzoda-favorites")||"[]");
  const items=diseases.filter(d=>favorites.includes(d.code));
  const content=items.length?`<div class="detail-grid">${items.map(d=>`<div class="detail-block"><h3>${d.name}</h3><p>${d.short}</p></div>`).join("")}</div>`:`<div class="empty-state"><div><span>♥</span><h3>Sevimlilar bo‘sh</h3><p>Kasallik kartalaridagi yurak belgisini bosib qo‘shing.</p></div></div>`;
  openModalContent("Sevimli kasalliklar","Mening kutubxonam",content);
}

function openProfileModal(){
  openModalContent("Shaxsiy kabinet","Foydalanuvchi",'<p class="article-reading">Tizimga kirish va ro‘yxatdan o‘tish funksiyalari tayyorlanmoqda. Hozircha sevimlilar va dizayn sozlamalari brauzeringizda saqlanadi.</p>');
}

document.querySelectorAll("[data-quick]").forEach(card=>{
  const run=()=>{
    const type=card.dataset.quick;
    if(type==="kasalliklar")document.querySelector("#kasalliklar").scrollIntoView({behavior:"smooth"});
    if(type==="maslahat")openModalContent("Shifokor maslahatlari","SOG‘LOM SALOMATLIK","<p>Har bir shikoyatni baholash uchun mutaxassis ko‘rigidan o‘ting. Belgilar kuchayganda yoki birinchi marta paydo bo‘lganda o‘z-o‘zidan tashxis qo‘ymang.</p>");
    if(type==="odatlar")openModalContent("Sog‘lom kun tartibi","HAR KUN","<p>Yaxshi uyqu, barqaror ovqatlanish, suv ichish va 20 daqiqalik jismoniy faollik kundalik rejangizga kiritsin.</p>");
    if(type==="ai")openAi();
  };
  card.addEventListener("click",run);
  card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" ") {event.preventDefault();run()}});
});

document.querySelector("#start-quiz").addEventListener("click",()=>{
  openModalContent("Sog‘lom turmush testi","1-SAVOL","<p>Kuniga qanchalik ko‘p suv ichish tavsiya qilinadi?</p><div class=\"quiz-options\"><button type=\"button\" data-answer=\"wrong\">1 litr</button><button type=\"button\" data-answer=\"right\">Ehtiyojiga qarab ko‘proq, odatda 1,5–2 litr</button><button type=\"button\" data-answer=\"wrong\">Faqat tashnaligimda</button></div>");
});
document.addEventListener("click",event=>{
  const answer=event.target.closest("[data-answer]");
  if(!answer)return;
  document.querySelectorAll("[data-answer]").forEach(button=>button.classList.remove("correct","wrong"));
  const right=answer.dataset.answer==="right";
  answer.classList.add(right?"correct":"wrong");
  showToast(right?"To‘g‘ri javob — ajoyib!":"Bu javob to‘liq emas. Izohni ko‘rib chiqing.");
  const note=document.createElement("p");
  note.className="quiz-note";
  note.textContent=right?"Suv ehtiyoji yosh, iqlim, faoliyat va sog‘liq holatiga bog‘liq.":"Organizmga yetarli suv yetkazish muhim. Issiq havoda va faoliyatda ehtiyoj ortadi.";
  const existing=document.querySelector(".quiz-note");
  if(existing)existing.remove();
  answer.parentElement.after(note);
});

document.querySelector("#global-search").addEventListener("input",event=>{
  if(!event.target.value.trim()){
    activeCategory="Barchasi";
    renderCategories();
    renderDiseases();
  }
});

document.querySelector("#footer-ai").addEventListener("click",openAi);

document.addEventListener("pointerdown",event=>{
  const target=event.target.closest("button,a,.disease-card,.article-card,.quick-card,.category-button");
  if(!target)return;
  const rect=target.getBoundingClientRect();
  const ripple=document.createElement("span");
  const size=Math.max(rect.width,rect.height);
  ripple.className="ripple-effect";
  ripple.style.width=ripple.style.height=`${size}px`;
  ripple.style.left=`${event.clientX-rect.left-size/2}px`;
  ripple.style.top=`${event.clientY-rect.top-size/2}px`;
  if(getComputedStyle(target).position==="static")target.style.position="relative";
  target.appendChild(ripple);
  setTimeout(()=>ripple.remove(),600);
});

const adminLoginModal=document.querySelector("#admin-login-modal");
function openAdminLogin(){
  if(sessionStorage.getItem("medzoda-admin-session")==="authenticated"){
    window.location.href="admin.html";
    return;
  }
  adminLoginModal.classList.add("open");
  adminLoginModal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  document.querySelector("#admin-login").focus();
}
function closeAdminLogin(){
  adminLoginModal.classList.remove("open");
  adminLoginModal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
document.querySelector("#admin-button").addEventListener("click",openAdminLogin);
document.querySelectorAll("[data-close-admin]").forEach(button=>button.addEventListener("click",closeAdminLogin));
document.querySelector("#admin-password-toggle").addEventListener("click",event=>{
  const input=document.querySelector("#admin-password");
  const visible=input.type==="text";
  input.type=visible?"password":"text";
  event.currentTarget.textContent=visible?"Ko‘rsatish":"Yashirish";
});
document.querySelector("#admin-login-form").addEventListener("submit",event=>{
  event.preventDefault();
  const login=document.querySelector("#admin-login").value.trim();
  const password=document.querySelector("#admin-password").value;
  const error=document.querySelector("#admin-login-error");
  if(login==="admin"&&password==="Medzoda2026!"){
    sessionStorage.setItem("medzoda-admin-session","authenticated");
    sessionStorage.setItem("medzoda-admin-login",login);
    error.textContent="";
    showToast("Administrator aniqlangan");
    window.location.href="admin.html";
  }else{
    error.textContent="Login yoki parol noto‘g‘ri. Qayta urinib ko‘ring.";
  }
});

diseaseGrid.addEventListener("keydown",event=>{
  const card=event.target.closest("[data-disease]");
  if(card&&(event.key==="Enter"||event.key===" ")){event.preventDefault();card.click()}
});

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll(".section,.quick-card,.disease-card,.article-card,.fact-card,.video-card,.quiz-card").forEach(element=>{
  element.classList.add("reveal");
  revealObserver.observe(element);
});

function showToast(text){
  const toast=document.querySelector("#toast");
  toast.textContent=text;toast.classList.add("show");
  clearTimeout(window.medzodaToast);
  window.medzodaToast=setTimeout(()=>toast.classList.remove("show"),2600);
}
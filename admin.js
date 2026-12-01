if(sessionStorage.getItem("medzoda-admin-session")!=="authenticated"){
  window.location.replace("index.html");
}else{
  const storageKey="medzoda-admin-content";
  const defaults=[
    {title:"Kunlik energiya uchun 7 oddiy sog‘lom odat",category:"Maqola",description:"Sog‘lom turmush tarzi bo‘yicha amaliy tavsiyalar"},
    {title:"Har kuni 20 daqiqa yurishning foydasi",category:"Maqola",description:"Jismoniy faollik va yurak salomatligi"},
    {title:"Uyqu sifati qanday yaxshilanadi?",category:"Maqola",description:"Uyquni to‘g‘ri tashkil qilish bo‘yicha tavsiyalar"},
    {title:"To‘g‘ri nafas olish",category:"Video",description:"Nafas olish mashqi uchun tayyor video"}
  ];
  let content=JSON.parse(localStorage.getItem(storageKey)||"null")||defaults;
  const table=document.querySelector("#content-table");

  function save(){localStorage.setItem(storageKey,JSON.stringify(content))}
  function render(){
    document.querySelector("#article-count").textContent=content.filter(item=>item.category==="Maqola").length;
    document.querySelector("#video-count").textContent=content.filter(item=>item.category==="Video").length;
    document.querySelector("#image-count").textContent=content.filter(item=>item.category==="Rasm").length;
    table.innerHTML=content.length?content.map((item,index)=>`
      <div class="content-row">
        <span class="content-row-icon">${item.category==="Video"?"▶":item.category==="Rasm"?"◉":item.category==="Kasallik"?"＋":"◫"}</span>
        <div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.description)}</small></div>
        <span>${escapeHtml(item.category)}</span>
        <div class="content-row-actions"><button type="button" data-edit="${index}">Tahrirlash</button><button type="button" data-delete="${index}">O‘chirish</button></div>
      </div>`).join(""):`<div class="empty-row">Hozircha kontent yo‘q.</div>`;
  }
  function escapeHtml(value){return String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}
  function showToast(message){const toast=document.querySelector("#admin-toast");toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600)}

  render();
  document.querySelectorAll(".admin-nav").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll(".admin-nav").forEach(item=>item.classList.remove("active"));
    button.classList.add("active");
    const titles={umumiy:"Umumiy ko‘rinish",maqolalar:"Maqolalar",videolar:"Videolar",kasalliklar:"Kasalliklar",rasmlar:"Rasmlar"};
    document.querySelector("#admin-page-title").textContent=titles[button.dataset.section];
  }));
  document.querySelector("#admin-logout").addEventListener("click",()=>{
    sessionStorage.removeItem("medzoda-admin-session");
    sessionStorage.removeItem("medzoda-admin-login");
    window.location.replace("index.html");
  });

  const modal=document.querySelector("#admin-content-modal");
  let editingIndex=null;
  function openModal(item=null,index=null){
    editingIndex=index;
    document.querySelector("#content-form").reset();
    document.querySelector("#content-modal-title").textContent=item?"Kontentni tahrirlash":"Maqola qo‘shish";
    if(item){
      document.querySelector("#content-title").value=item.title;
      document.querySelector("#content-category").value=item.category;
      document.querySelector("#content-description").value=item.description;
    }
    modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  }
  function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
  document.querySelector("#open-content-modal").addEventListener("click",()=>openModal());
  document.querySelectorAll("[data-close-content]").forEach(button=>button.addEventListener("click",closeModal));
  document.querySelector("#content-form").addEventListener("submit",event=>{
    event.preventDefault();
    const title=document.querySelector("#content-title").value.trim();
    const category=document.querySelector("#content-category").value;
    const description=document.querySelector("#content-description").value.trim();
    if(!title||!description){document.querySelector("#content-error").textContent="Sarlavha va tavsifni to‘ldiring.";return}
    const item={title,category,description};
    if(editingIndex===null)content.unshift(item);else content[editingIndex]=item;
    save();render();closeModal();showToast(editingIndex===null?"Yangi kontent qo‘shildi":"Kontent yangilandi");
  });
  table.addEventListener("click",event=>{
    const edit=event.target.closest("[data-edit]");
    const remove=event.target.closest("[data-delete]");
    if(edit){const index=Number(edit.dataset.edit);openModal(content[index],index)}
    if(remove){
      const index=Number(remove.dataset.delete);
      if(confirm(`“${content[index].title}” kontentini o‘chirishni tasdiqlaysizmi?`)){
        content.splice(index,1);save();render();showToast("Kontent o‘chirildi");
      }
    }
  });
  document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal()});
  document.querySelectorAll("button").forEach(button=>button.addEventListener("pointerdown",event=>{
    const rect=button.getBoundingClientRect();
    const ripple=document.createElement("span");
    ripple.style.cssText=`position:absolute;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.35);pointer-events:none;left:${event.clientX-rect.left-10}px;top:${event.clientY-rect.top-10}px;animation:ripple .55s ease-out`;
    if(getComputedStyle(button).position==="static")button.style.position="relative";
    button.appendChild(ripple);setTimeout(()=>ripple.remove(),550);
  }));
  const style=document.createElement("style");style.textContent="@keyframes ripple{to{transform:scale(8);opacity:0}}";document.head.appendChild(style);
}

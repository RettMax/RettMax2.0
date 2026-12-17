const initialVehicles=[
 {id:"ktw1",name:"KTW 1",status:"Im Einsatz",crew:"Max Muster / Tom Beispiel",device:"Online"},
 {id:"ktw2",name:"KTW 2",status:"Verfügbar",crew:"Lisa Beispiel / Jan Muster",device:"Online"},
 {id:"ktw3",name:"KTW 3",status:"Verfügbar",crew:"Nicht angemeldet",device:"Online"},
 {id:"ktw4",name:"KTW 4",status:"Pause",crew:"Nicht angemeldet",device:"Offline"}
];
const initialJobs=[
 {id:"RM-1042",reference:"Auftrag 1042",pickup:"Klinikum Innenstadt",destination:"Wohnanschrift",time:"08:15",vehicle:"ktw1",status:"unterwegs",note:"Bitte am Haupteingang melden."},
 {id:"RM-1043",reference:"Auftrag 1043",pickup:"Dialysezentrum Nord",destination:"Seniorenresidenz am Park",time:"09:00",vehicle:"",status:"offen",note:""},
 {id:"RM-1044",reference:"Auftrag 1044",pickup:"Wohnanschrift",destination:"MVZ West",time:"09:45",vehicle:"",status:"offen",note:""},
 {id:"RM-1041",reference:"Auftrag 1041",pickup:"Reha-Zentrum",destination:"Wohnanschrift",time:"07:20",vehicle:"ktw2",status:"abgeschlossen",note:""}
];
const state={vehicles:initialVehicles.map(v=>({...v})),jobs:initialJobs.map(j=>({...j})),selectedVehicle:"ktw1",crew:"Max Muster"};
const $=s=>document.querySelector(s);
const statusLabel={offen:"Offen",zugewiesen:"Zugewiesen",unterwegs:"Unterwegs",abgeschlossen:"Abgeschlossen"};
function vehicleName(id){return state.vehicles.find(v=>v.id===id)?.name||"Nicht zugewiesen"}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function render(){
 const active=state.jobs.filter(j=>["zugewiesen","unterwegs"].includes(j.status)).length;
 $("#stat-total").textContent=state.vehicles.length;
 $("#stat-ready").textContent=state.vehicles.filter(v=>v.status==="Verfügbar").length;
 $("#stat-active").textContent=active;
 $("#stat-open").textContent=state.jobs.filter(j=>j.status==="offen").length;
 $("#vehicle-list").innerHTML=state.vehicles.map(v=>{const assigned=state.jobs.find(j=>j.vehicle===v.id&&["zugewiesen","unterwegs"].includes(j.status));return `<div class="vehicle-card"><div class="vehicle-icon">▣</div><div class="vehicle-details"><strong>${v.name}</strong><small>${assigned?assigned.reference+" · "+assigned.destination:v.crew}</small></div><span class="status ${v.status==="Verfügbar"?"verfuegbar":v.status==="Im Einsatz"?"im-einsatz":"pause"}">${v.status}</span></div>`}).join("");
 const openJobs=state.jobs.filter(j=>j.status!=="abgeschlossen").slice(0,4);
 $("#dispatch-jobs").innerHTML=openJobs.length?openJobs.map(j=>`<div class="dispatch-card"><div class="dispatch-top"><strong>${j.reference}</strong><span class="status ${j.status}">${statusLabel[j.status]}</span></div><div class="dispatch-route">${j.pickup} → ${j.destination}</div><div class="dispatch-meta">${j.time} Uhr · ${vehicleName(j.vehicle)}</div></div>`).join(""):'<div class="empty">Keine offenen Aufträge.</div>';
 renderTable();renderVehicle();
}
function renderTable(){
 const q=$("#job-search").value.toLowerCase(),filter=$("#job-filter").value;
 const jobs=state.jobs.filter(j=>(filter==="all"||j.status===filter)&&[j.id,j.reference,j.pickup,j.destination,vehicleName(j.vehicle)].join(" ").toLowerCase().includes(q));
 $("#jobs-table").innerHTML=jobs.length?jobs.map(j=>`<tr><td>${j.reference}<br><small style="color:#98a2af;font-weight:400">${j.id}</small></td><td>${j.pickup}</td><td>${j.destination}</td><td>${vehicleName(j.vehicle)}</td><td><span class="status ${j.status}">${statusLabel[j.status]}</span></td><td><button class="row-action" data-job="${j.id}">Details</button></td></tr>`).join(""):'<tr><td colspan="6" class="empty">Keine passenden Transporte gefunden.</td></tr>';
}
function renderVehicle(){
 const v=state.vehicles.find(x=>x.id===state.selectedVehicle);
 $("#selected-vehicle-name").textContent=v.name;$("#selected-vehicle-meta").textContent="Demo-Unternehmen · Fahrzeuggerät "+v.device;
 $("#crew-one").textContent=state.crew;
 const jobs=state.jobs.filter(j=>j.vehicle===v.id&&j.status!=="abgeschlossen");
 $("#vehicle-job-count").textContent=jobs.length+" Aufträge";
 $("#vehicle-jobs").innerHTML=jobs.length?jobs.map(j=>`<article class="vehicle-job"><div class="dispatch-top"><h3>${j.reference}</h3><span class="status ${j.status}">${statusLabel[j.status]}</span></div><div class="route"><strong>Abholung:</strong> ${j.pickup}<br><strong>Ziel:</strong> ${j.destination}<br><strong>Abholzeit:</strong> ${j.time} Uhr</div>${j.note?`<div class="note">${escapeHtml(j.note)}</div>`:""}<div class="job-actions">${j.status==="zugewiesen"?`<button class="primary-btn" data-action="start" data-job="${j.id}">Fahrt beginnen</button>`:""}${j.status==="unterwegs"?`<button class="primary-btn" data-action="finish" data-job="${j.id}">Fahrt abschließen</button>`:""}<button class="secondary-btn" data-action="detail" data-job="${j.id}">Auftragsdetails</button></div></article>`).join(""):'<div class="panel empty">Diesem Fahrzeug sind aktuell keine offenen Transporte zugewiesen.</div>';
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function switchPage(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#crumb").textContent=page==="leitstelle"?"Leitstelle":"Fahrzeugansicht";window.location.hash=page}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>switchPage(b.dataset.page)));
$("#new-job-btn").addEventListener("click",()=>$("#job-dialog").showModal());
$("#close-dialog").addEventListener("click",()=>$("#job-dialog").close());
$("#cancel-dialog").addEventListener("click",()=>$("#job-dialog").close());
function populateVehicleSelects(){
 const opts=state.vehicles.map(v=>`<option value="${v.id}">${v.name}</option>`).join("");
 $("#vehicle-select").innerHTML=opts;$("#vehicle-select").value=state.selectedVehicle;
 $("#assign-vehicle").innerHTML='<option value="">Noch nicht zuweisen</option>'+opts;
}
$("#job-form").addEventListener("submit",e=>{
 e.preventDefault();const data=new FormData(e.currentTarget),vehicle=data.get("vehicle");
 const job={id:"RM-"+(1045+state.jobs.length),reference:String(data.get("reference")).trim(),pickup:String(data.get("pickup")).trim(),destination:String(data.get("destination")).trim(),time:data.get("time"),vehicle,status:vehicle?"zugewiesen":"offen",note:String(data.get("note")).trim()};
 state.jobs.unshift(job);
 if(vehicle){const v=state.vehicles.find(x=>x.id===vehicle);if(v)v.status="Im Einsatz"}
 e.currentTarget.reset();$("#job-dialog").close();render();toast(vehicle?"Transport erstellt und dem Fahrzeug zugewiesen.":"Transport erstellt. Noch keinem Fahrzeug zugewiesen.");
});
$("#vehicle-select").addEventListener("change",e=>{state.selectedVehicle=e.target.value;state.crew="Max Muster";renderVehicle()});
$("#crew-toggle").addEventListener("click",()=>{state.crew=state.crew==="Max Muster"?"Lisa Beispiel":"Max Muster";renderVehicle();toast("Demo-Besatzung gewechselt.")});
$("#job-search").addEventListener("input",renderTable);$("#job-filter").addEventListener("change",renderTable);
$("#show-all-jobs").addEventListener("click",()=>{$("#job-filter").value="all";$("#job-search").value="";renderTable();$("#job-search").focus()});
document.addEventListener("click",e=>{
 const action=e.target.closest("[data-action]");if(action){const j=state.jobs.find(x=>x.id===action.dataset.job);if(!j)return;
  if(action.dataset.action==="start"){j.status="unterwegs";toast(j.reference+" gestartet.");}
  else if(action.dataset.action==="finish"){j.status="abgeschlossen";const v=state.vehicles.find(x=>x.id===j.vehicle);if(v)v.status="Verfügbar";toast(j.reference+" abgeschlossen.");}
  else toast(j.reference+": "+j.pickup+" → "+j.destination);
  render();return;
 }
 const detail=e.target.closest("[data-job]");if(detail&&!detail.dataset.action){const j=state.jobs.find(x=>x.id===detail.dataset.job);if(j)toast(j.reference+": "+j.pickup+" → "+j.destination+" · "+statusLabel[j.status]);}
});
populateVehicleSelects();render();
if(location.hash==="#transport")switchPage("transport");

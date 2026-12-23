/* Test du code réel avec DOM minimal (sans navigateur ni réseau).
   node tests/attestations.node.cjs */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { webcrypto } = require("node:crypto");
const root = path.join(__dirname, "..");
let count = 0;
const check = (label, condition) => {
  assert.ok(condition, label);
  console.log(`OK ${++count} ${label}`);
};
const code = name => fs.readFileSync(path.join(root, name), "utf8");

function session() {
  const events = [], nodes = new Map(), dialogs = [], classes = new Set();
  class Target {
    listeners = new Map();
    addEventListener(name, fn) { if (!this.listeners.has(name)) this.listeners.set(name, new Set()); this.listeners.get(name).add(fn); }
    removeEventListener(name, fn) { this.listeners.get(name)?.delete(fn); }
    fire(name, e = {}) { for (const fn of [...(this.listeners.get(name) || [])]) fn({preventDefault(){}, ...e}); }
  }
  class Node extends Target {
    constructor(tag) { super(); this.tag = tag; this.children = new Map(); this.value = ""; this.dataset = {}; this._html = ""; }
    set innerHTML(html) { this._html = html; this.children.clear(); }
    get innerHTML(){ return this._html; }
    querySelector(s) { if (!this.children.has(s)) this.children.set(s, new Node(s)); return this.children.get(s); }
    querySelectorAll(s) {
      if (s === "[data-att]") return [...this.innerHTML.matchAll(/data-att="([^"]+)"/g)].map(([,id])=>{ const b=this.querySelector(id);b.dataset.att=id;return b;});
      if (s === "[data-ref]") return ["loc","nat"].map(ref=>{const b=this.querySelector(ref);b.dataset.ref=ref;return b;});
      return [];
    }
    appendChild(n) { if(n.id)nodes.set(n.id,n); if(n.tag==="dialog")dialogs.push(n); }
    remove(){this.removed=true; if(nodestill(this))nodes.delete(this.id);}
    close(){this.fire("close");} showModal(){} setAttribute(){} focus(){} scrollIntoView(){}
  }
  const nodestill=n=>nodes.get(n.id)===n;
  const main=new Node("main"), media=new Target();
  const document={querySelector:s=>s==="#main"?main:main.querySelector(s),querySelectorAll:()=>[],getElementById:id=>nodes.get(id),createElement:tag=>new Node(tag),head:new Node("head"),body:new Node("body"),documentElement:{style:{setProperty(){}},classList:{add:k=>classes.add(k),remove:k=>classes.delete(k)}}};
  const window=new Target();
  Object.assign(window,{plausible:(...a)=>events.push(a),scrollTo(){},matchMedia:()=>media,print(){}});
  const ctx=vm.createContext({window,document,location:{origin:"https://example.test",pathname:"/pc-ehpad/"},crypto:webcrypto,getComputedStyle:()=>({getPropertyValue:()=>"#fff"})});
  for (const n of ["analytics.js","data.js","modules-metier.js","attestation.js"]) vm.runInContext(code(n),ctx);
  // Only expose private functions for testing; leave production implementation unchanged.
  vm.runInContext(code("app.js").replace('  go("home");','  window.test = {st,M,CORE,METIER,SCOPES,evaluate,attest,tally,report,bindRef,play,end,startModule,trackCompletion};'),ctx);
  const a=window.test;
  function raw(d, ref="loc", cat="ok") {
    if(d.type==="choice")return d.options.findIndex(o=>(typeof o.cat==="object"?o.cat[ref]:o.cat)===cat);
    if(d.type==="multi")return d.items.flatMap((it,i)=>it.need?[i]:[]);
    return d.accept[0];
  }
  function answer(m,d,r=raw(d,a.st.ref)) {
    a.st.mod=m;a.st.idx=m.decisions.indexOf(d);a.st.pending={id:d.id,raw:r};
    a.play();
    main.querySelector("#validate").fire("click");
  }
  function play(mods, overrides={}) {
    for(const m of mods) for(const d of m.decisions) answer(m,d,overrides[d.id]??raw(d,a.st.ref));
  }
  function available(){a.report();return main.querySelectorAll("[data-att]").map(b=>b.dataset.att);}
  function open(id){
    const b=main.querySelectorAll("[data-att]").find(b=>b.dataset.att===id);
    b.fire("click");return dialogs.at(-1);
  }
  function submit(dlg,name='Test <script> & "Nom"',fn="Fonction fictive"){
    dlg.querySelector("#sga-name").value=name;dlg.querySelector("#sga-fn").value=fn;
    dlg.querySelector("form").fire("submit");
  }
  return {a,main,media,window,events,nodes,dialogs,classes,play,answer,raw,available,open,submit};
}
const s=session(),{a}=s, {CORE,METIER,M,SCOPES}=a;
check("39/32/71, modules et identifiants uniques", CORE.reduce((n,m)=>n+m.decisions.length,0)===39 && METIER.every(m=>m.decisions.length===8)&&M.length===9&&new Set(M.flatMap(m=>m.decisions.map(d=>d.id))).size===71);
check("Aucune attestation au départ", s.available().length===0);
a.attest(SCOPES[0]);
check("Garde interne interdit une attestation incomplète",s.dialogs.length===0);
s.play(CORE);
check("39 réponses : seul tronc commun disponible",s.available().join()==="core");
let dlg=s.open("core");
check("39/39 : excellence",dlg.innerHTML.includes("Réussite avec excellence"));
s.submit(dlg);
let box=s.nodes.get("sga-print");
check("Document tronc commun, référentiel local et nom échappé",box.innerHTML.includes("tronc commun (39 décisions)")&&box.innerHTML.includes("Procédure Pôle MS v03")&&box.innerHTML.includes("Test &lt;script&gt; &amp; &quot;Nom&quot;")&&!box.innerHTML.includes("<script>"));
check("Document nominatif sans score exact",!box.innerHTML.includes("39/39")&&!box.innerHTML.includes("100 %"));
check("Formulaire effacé avant impression",dlg.removed&&dlg.querySelector("#sga-name").value===""&&dlg.querySelector("#sga-fn").value==="");
s.window.fire("afterprint");
check("afterprint supprime contenu nominatif et classe",!s.nodes.has("sga-print")&&!s.classes.has("sga-printing"));
check("Tronc commun terminé une fois et intégral absent",s.events.filter(e=>e[0]==="PC EHPAD · Tronc commun terminé").length===1&&!s.events.some(e=>e[0]==="PC EHPAD · Parcours intégral terminé"));
s.play(METIER);
check("71 réponses : six attestations disponibles",s.available().join()==="core,m6,m7,m8,m9,full");
dlg=s.open("full");s.submit(dlg);
check("Document intégral 71 décisions, excellence",s.nodes.get("sga-print").innerHTML.includes("parcours intégral (71 décisions)")&&dlg.innerHTML.includes("excellence"));
s.media.fire("change",{matches:false});
check("Fin du média print : nettoyage",!s.nodes.has("sga-print")&&!s.classes.has("sga-printing"));
check("Statistiques des deux fins distinctes",["Tronc commun terminé","Parcours intégral terminé"].every(n=>s.events.filter(e=>e[0]===`PC EHPAD · ${n}`).length===1));
check("Deux demandes d'attestation, sans propriétés",s.events.filter(e=>e[0]==="Attestation · Excellence").length===2&&s.events.every(e=>e.length===1));
a.end(METIER[0]);s.main.querySelector("#rs").fire("click");
check("Rejeu ASD invalide ASD et intégral uniquement",s.available().join()==="core,m7,m8,m9");
s.play([METIER[0]]);
check("Rejeu terminé : pas de double comptage",s.available().length===6&&s.events.filter(e=>e[0]==="PC EHPAD · Parcours intégral terminé").length===1&&s.events.filter(e=>e[0]==="PC EHPAD · Module 6 terminé").length===1);

for(let i=0;i<4;i++){
  const t=session(),m=t.a.METIER[i];
  for(const d of m.decisions.slice(0,-1))t.answer(m,d);
  check(`${m.metier} 7/8 : attestation interdite`,t.available().length===0);
  t.answer(m,m.decisions.at(-1));
  check(`${m.metier} 8/8 : attestation autonome`,t.available().join()===m.id);
  check(`${m.metier} : fin comptée dès la validation`,t.events.some(e=>e[0]===`PC EHPAD · Module ${m.num} terminé`));
  t.a.end(m);t.main.querySelector("#att").fire("click");
  const dialog=t.dialogs.at(-1);
  check(`${m.metier} : attestation directe excellente`,dialog.innerHTML.includes("excellence"));
  dialog.querySelector(".sga-no").fire("click");
  check(`${m.metier} : annulation sans événement attestation`,dialog.removed&&!t.events.some(e=>e[0].startsWith("Attestation")));
}

const r=session(), riskM=r.a.METIER[0];
const omit=riskM.decisions.find(d=>d.type==="multi" && d.items.filter(i=>i.need).length>1 && (d.missCat||"risque")==="risque");
r.play(r.a.M,{[omit.id]:r.raw(omit).slice(1)});
check("Omission critique réelle : 70/71 adaptées et 1 risque",r.a.tally().ok===70&&r.a.tally().risque===1);
r.available();
for(const [id,pal] of [["core","excellence"],["m6","Participation"],["m7","excellence"],["m8","excellence"],["m9","excellence"],["full","Participation"]]){
  const d=r.open(id);check(`${id} : palier ${pal} avec omission ASD`,d.innerHTML.includes(pal));d.close();
}
for(const [errors,expected] of [[1,"Réussite"],[2,"Participation"]]){
  const t=session(),m=t.a.METIER[0],overrides={};
  for(const d of m.decisions){
    if(d.type!=="choice")continue;
    const i=d.options.findIndex(o=>["ecart","exces"].includes(typeof o.cat==="object"?o.cat.loc:o.cat));
    if(i>=0)overrides[d.id]=i;
    if(Object.keys(overrides).length===errors)break;
  }
  t.play([m],overrides);t.available();
  const d=t.open(m.id),c=t.a.tally(m);
  check(`ASD ${8-errors}/8 sans risque : ${expected}`,c.ok===8-errors&&c.risque===0&&d.innerHTML.includes(`Palier : ${expected}</div>`));
}
const isolated=session();
const coreM=isolated.a.CORE.find(m=>m.decisions.some(d=>d.type==="choice"&&isolated.raw(d,"loc","risque")>=0));
const coreD=coreM.decisions.find(d=>d.type==="choice"&&isolated.raw(d,"loc","risque")>=0);
isolated.play(isolated.a.M,{[coreD.id]:isolated.raw(coreD,"loc","risque")});isolated.available();
check("Risque du tronc commun : participation tronc/intégral, excellence métier",isolated.open("core").innerHTML.includes("Participation")&&isolated.open("full").innerHTML.includes("Participation")&&isolated.open("m6").innerHTML.includes("excellence"));

for (const [ref, otherRef] of [["loc", "nat"], ["nat", "loc"]]) {
  const t = session();
  const ash = t.a.METIER.find(m => m.id === "m7");
  const cart = ash.decisions.find(d => d.id === "m7d5");
  const good = t.raw(cart);
  const bottle = cart.items.findIndex(it => it.t.includes("bouteille d'eau minérale"));
  const dilution = cart.items.findIndex(it => /concentration|centrale/.test(it.t));
  assert.ok(bottle >= 0 && dilution >= 0, "Les deux distracteurs du chariot sont présents");
  t.a.st.ref = ref;

  for (const raw of [[...good, bottle], [...good.slice(1), bottle, dilution]]) {
    assert.equal(t.a.evaluate(cart, raw).cat, "risque", "Le transvasement prime sur les écarts associés");
  }
  t.play(t.a.M, { [cart.id]: [...good, bottle] });
  const c = t.a.tally(ash);
  check(`ASH ${ref} : bouteille alimentaire, 7/8 (87,5 %) et un risque`, c.ok === 7 && c.risque === 1 && c.ecart === 0);
  t.a.end(ash);
  t.main.querySelector("#att").fire("click");
  let dialog = t.dialogs.at(-1);
  check(`ASH ${ref} : participation depuis la fin du module`, dialog.innerHTML.includes("Palier : Participation</div>"));
  dialog.close();

  t.available();
  for (const [id, palier] of [["m7", "Participation"], ["full", "Participation"], ["core", "Réussite avec excellence"], ["m6", "Réussite avec excellence"], ["m8", "Réussite avec excellence"], ["m9", "Réussite avec excellence"]]) {
    dialog = t.open(id);
    check(`${ref} ${id} : ${palier} depuis le bilan`, dialog.innerHTML.includes(`Palier : ${palier}</div>`));
    dialog.close();
  }
  t.a.bindRef(() => {});
  t.main.querySelector(otherRef).fire("click");
  check(`ASH ${ref} vers ${otherRef} : le veto subsiste`, t.a.st.answers[cart.id].cat === "risque" && t.a.tally(ash).risque === 1);
  t.a.bindRef(() => {});
  t.main.querySelector(ref).fire("click");

  for (const [raw, palier] of [[good, "Réussite avec excellence"], [[...good, dilution], "Réussite"]]) {
    t.a.end(ash);
    t.main.querySelector("#rs").fire("click");
    check(`ASH ${ref} rejoué : attestations ASH et intégrale verrouillées`, t.available().join() === "core,m6,m8,m9");
    t.play([ash], { [cart.id]: raw });
    t.available();
    dialog = t.open("m7");
    check(`ASH ${ref} après rejeu : ${palier}`, dialog.innerHTML.includes(`Palier : ${palier}</div>`));
    dialog.close();
  }
}

const ashChecks = session();
const ashModule = ashChecks.a.METIER.find(m => m.id === "m7");
const classifications = [
  ["m7d1", [0, 1, 2, 4, 3, 5, 6], "ecart"],
  ["m7d1", [0, 1, 2, 3, 4, 6, 5], "risque"],
  ["m7d1", [1, 0, 2, 3, 4, 5, 6], "risque"],
  ["m7d2", [1, 0, 2, 3, 4], "ok"],
  ["m7d2", [0, 1, 2, 4, 3], "ecart"],
  ["m7d2", [0, 2, 1, 3, 4], "risque"],
  ["m7d2", [0, 1, 3, 2, 4], "risque"],
  ["m7d3", 1, "risque"],
  ["m7d3", 2, "risque"],
  ["m7d4", [0, 1, 3], "ecart"],
  ["m7d4", [0, 1, 2], "risque"],
  ["m7d4", [0, 1, 3, 4], "risque"],
  ["m7d4", [0, 1, 2, 3, 5], "risque"],
  ["m7d5", [0, 1, 2], "ecart"],
  ["m7d6", 1, "risque"],
  ["m7d6", 2, "risque"],
  ["m7d6", 3, "risque"],
  ["m7d7", 0, { loc: "ok", nat: "exces" }],
  ["m7d7", 1, { loc: "ecart", nat: "ok" }],
  ["m7d7", 2, "risque"],
  ["m7d7", 3, "exces"],
  ["m7d8", 1, "risque"],
  ["m7d8", 2, "exces"]
];
for (const ref of ["loc", "nat"]) {
  ashChecks.a.st.ref = ref;
  for (const [id, raw, expected] of classifications) {
    const decision = ashModule.decisions.find(d => d.id === id);
    const category = typeof expected === "string" ? expected : expected[ref];
    assert.equal(ashChecks.a.evaluate(decision, raw).cat, category, `${id} / ${ref} : ${raw}`);
  }
  check(`ASH ${ref} : ${classifications.length} classifications de référence`, true);
}
const allRisk=session();
let riskCases=0, omissionCases=0, classifiedOmissions=0;
for(const m of allRisk.a.M) for(const d of m.decisions){
  for(const ref of ["loc","nat"]){
    allRisk.a.st.ref=ref;
    if(d.type==="choice") for(let i=0;i<d.options.length;i++){
      const cat=d.options[i].cat;
      if((typeof cat==="object"?cat[ref]:cat)==="risque"){
        assert.equal(allRisk.a.evaluate(d,i).cat,"risque");riskCases++;
      }
    }
    if(d.type==="multi"){
      const good=allRisk.raw(d,ref);
      for(const i of good){
        const cat=allRisk.a.evaluate(d,good.filter(k=>k!==i)).cat;
        assert.equal(cat,d.items[i].missCat||d.missCat||"risque");omissionCases++;
        if(cat==="risque")classifiedOmissions++;
      }
      for(let i=0;i<d.items.length;i++) if(!d.items[i].need&&d.items[i].cat==="risque"){
        assert.equal(allRisk.a.evaluate(d,[...good,i]).cat,"risque");riskCases++;
      }
    }
    if(d.type==="order"&&d.wrongCat==="risque"){
      const wrong=[...d.accept[0]].reverse();
      if(!d.accept.some(x=>x.every((v,i)=>v===wrong[i]))){
        assert.equal(allRisk.a.evaluate(d,wrong).cat,"risque");riskCases++;
      }
    }
  }
}
check(`Toutes les erreurs à risque explicites (${riskCases} cas, deux référentiels)`,riskCases>0);
check(`Toutes les omissions individuelles (${omissionCases}, dont ${classifiedOmissions} classées risque)`,omissionCases>0);
const p=s.window.SGAttestation.palier;
for(const [score,crit,pal] of [[.799,0,"participation"],[.8,0,"reussite"],[.949,0,"reussite"],[.95,0,"excellence"],[.99,1,"participation"],[37/39,0,"reussite"],[38/39,0,"excellence"],[7/8,0,"reussite"],[6/8,0,"participation"],[59/63,0,"reussite"],[60/63,0,"excellence"]]){
  check(`Seuil ${score} / ${crit} : ${pal}`,p(score,crit)===pal);
}
const v=session();
const divergent=v.a.M.flatMap(m=>m.decisions.filter(d=>d.div).map(d=>[m,d]));
let refTests=0;
for(const [m,d] of divergent){
  for(let i=0;i<d.options.length;i++){
    const o=d.options[i];v.a.st.ref="loc";delete v.a.st.answers[d.id];v.answer(m,d,i);
    v.a.bindRef(()=>{});v.main.querySelector("nat").fire("click");
    assert.equal(v.a.st.answers[d.id].cat,typeof o.cat==="object"?o.cat.nat:o.cat);
    assert.equal(v.a.st.answers[d.id].fb,typeof o.fb==="object"?o.fb.nat:o.fb);
    v.a.bindRef(()=>{});v.main.querySelector("loc").fire("click");
    assert.equal(v.a.st.answers[d.id].cat,typeof o.cat==="object"?o.cat.loc:o.cat);
    assert.equal(v.a.st.answers[d.id].fb,typeof o.fb==="object"?o.fb.loc:o.fb);
    refTests++;
  }
}
check(`Réévaluation réversible de toutes les options divergentes (${refTests} options / ${divergent.length} décisions)`,refTests>0);
const w=session();w.play(w.a.CORE);w.a.bindRef(()=>{});w.main.querySelector("nat").fire("click");w.available();
dlg=w.open("core");w.submit(dlg);
check("Attestation nationale : référentiel exact et palier recalculé",w.nodes.get("sga-print").innerHTML.includes("Recommandations nationales (HCSP 2026, CPias)")&&dlg.innerHTML.includes(w.window.SGAttestation.PALIERS[w.window.SGAttestation.palier(w.a.tally(w.a.CORE).ok/39,w.a.tally(w.a.CORE).risque)].label));
w.window.fire("pagehide");
check("pagehide : nettoyage",!w.nodes.has("sga-print"));
w.window.print=()=>{throw Error("print unavailable");};
w.available();dlg=w.open("core");w.submit(dlg);
check("Exception impression : nettoyage",!w.nodes.has("sga-print")&&!w.classes.has("sga-printing"));
w.window.print=()=>{};w.available();dlg=w.open("core");w.submit(dlg);w.available();const newDlg=w.open("core");
check("Nouvelle demande : ancien contenu supprimé",!w.nodes.has("sga-print")&&!newDlg.removed);
w.submit(newDlg," ");
check("Nom vide : pas d'impression",!w.nodes.has("sga-print")&&newDlg.querySelector("#sga-err").textContent.includes("Indiquez"));
const transform=s.window.pcAnalytics.transformRequest;
const payload=transform({n:"PC EHPAD · Tronc commun terminé",u:"https://example.test/?nom=Jean",r:"secret",p:{nom:"Jean"},$:{score:100}});
check("Statistiques : URL sans paramètres, propriétés et référent supprimés",payload.u==="https://example.test/pc-ehpad/"&&payload.r===null&&!("p" in payload)&&!("$" in payload));
check("Statistiques : noms libres et ancien événement refusés",transform({n:"Jean"})===null&&transform({n:"PC EHPAD · Parcours terminé"})===null);
check("Statistiques : événements prévus acceptés",["PC EHPAD · Parcours intégral terminé","Attestation · Participation","Attestation · Réussite","Attestation · Excellence"].every(n=>transform({n})));
console.log(`${count} contrôles réussis (DOM simulé, sans navigateur).`);

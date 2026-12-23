"""Non-régression CPC en Chromium. Python 3 + playwright + PyMuPDF.
Lancer depuis le dépôt : python tests/attestations.py.
Serveur local uniquement ; toutes les requêtes externes sont bloquées.
"""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from tempfile import TemporaryDirectory
import os
import fitz
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{server.server_port}/"
checks = 0

def check(desc, condition):
    global checks
    assert condition, desc
    checks += 1
    print(f"OK {checks:02d} {desc}", flush=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"), args=["--no-sandbox"])
    context = browser.new_context()
    external = []
    def route(r):
        if r.request.url.startswith(URL): r.continue_()
        else:
            external.append(r.request.url)
            r.abort()
    context.route("**/*", route)
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    def fresh():
        page.goto(URL)
        page.wait_for_selector("#start")
        page.evaluate("""() => {
          window.printCalls = 0;
          window.print = () => { window.printCalls++; };
          window.clicks = [];
          window.plausible = (name, ...args) => window.clicks.push([name, ...args]);
        }""")
    def home():
        page.locator("#brand").click()
    def report():
        home()
        page.locator('[data-go="report"]').click()
    def scopes():
        return page.locator("[data-att]").evaluate_all("(els) => els.map(e=>e.dataset.att)")
    def events():
        return page.evaluate("clicks.map(x=>x[0])")
    def raw_for(d, risk=False):
        if d["type"]=="choice":
            for i, opt in enumerate(d["options"]):
                cat = opt["cat"]
                if isinstance(cat,dict): cat=cat["loc"]
                if cat == ("risque" if risk else "ok"): return i
        if d["type"]=="multi":
            good = [i for i,it in enumerate(d["items"]) if it["need"]]
            if risk:
                for i,it in enumerate(d["items"]):
                    if not it["need"] and it.get("cat")=="risque": return good+[i]
                if len(good)>1:
                    for i in good:
                        if d["items"][i].get("missCat", d.get("missCat","risque"))=="risque":
                            return [j for j in good if j != i]
            else: return good
        if d["type"]=="order" and not risk: return d["accept"][0]
        raise ValueError(f"No requested answer {d['id']}")
    def choose(d, raw):
        if d["type"]=="choice": page.locator(f'.opt[data-i="{raw}"]').click()
        elif d["type"]=="multi":
            for i in raw: page.locator(f'.opt[data-i="{i}"]').click()
        else:
            # Read the actual order via visible labels, then drive the move-up controls.
            current = page.locator(".order li span").all_text_contents()
            wanted = [d["items"][i] for i in raw]
            for i, label in enumerate(wanted):
                j = current.index(label, i)
                while j>i:
                    page.locator(f'[data-up="{j}"]').click()
                    current[j-1],current[j]=current[j],current[j-1]
                    j-=1
        page.locator("#validate").click()
    def play_module(m, risk_id=None, overrides=None, stop_before_last=False):
        home()
        page.locator(f'[data-mod="{m["id"]}"]').click()
        for d in m["decisions"]:
            if stop_before_last and d == m["decisions"][-1]: return
            raw=(overrides or {}).get(d["id"])
            if raw is None: raw=raw_for(d, d["id"]==risk_id)
            choose(d,raw)
            page.locator("#next").click()
    def open_att(scope, expected):
        page.locator(f'[data-att="{scope}"]').click()
        check(f"{scope}: palier {expected}", expected in page.locator(".sga-badge").inner_text())
    def cancel():
        page.locator(".sga-no").click()
        page.locator(".sga-dlg").wait_for(state="detached")
    def print_att(label, ref, expected, pdf=False):
        page.locator("#sga-name").fill('Test <script> & "Nom"')
        page.locator("#sga-fn").fill("Fonction fictive")
        page.locator(".sga-ok").click()
        box=page.locator("#sga-print")
        check(f"{label}: contenu nominatif échappé et référentiel", label in box.inner_text() and ref in box.inner_text() and expected in box.inner_text() and 'Test <script> & "Nom"' in box.inner_text() and box.locator("script").count()==0)
        check("Pas de score exact sur l'attestation", "décisions justes sur" not in box.inner_text())
        if pdf:
            # Chromium pdf() triggers beforeprint/afterprint; capture actual output.
            data=page.pdf(prefer_css_page_size=True, print_background=True)
            with fitz.open(stream=data,filetype="pdf") as doc:
                check("PDF A4 paysage, une seule page", len(doc)==1 and doc[0].rect.width>doc[0].rect.height and abs(doc[0].rect.width-841.9)<3)
                txt=doc[0].get_text()
                check("PDF contient nom, référentiel, palier et signataire", "Nom" in txt and ref in txt and expected in txt and "Podik" in txt)
        page.evaluate("window.dispatchEvent(new Event('afterprint'))")
        check("Nettoyage du DOM nominatif et du mode impression", box.count()==0 and page.locator(".sga-dlg").count()==0 and not page.locator("html").evaluate("e=>e.classList.contains('sga-printing')"))
    fresh()
    mods=page.evaluate("MODULES")
    core=mods[:5]
    check("39 + 4 × 8 = 71 décisions, identifiants uniques", sum(len(m["decisions"]) for m in core)==39 and [len(m["decisions"]) for m in mods[5:]]==[8]*4 and len({d["id"] for m in mods for d in m["decisions"]})==71)
    # Exact unrounded threshold boundaries.
    check("Seuils 80/95 % et veto critique", page.evaluate("""() => [[.799,0,'participation'],[.8,0,'reussite'],[.949,0,'reussite'],[.95,0,'excellence'],[1,1,'participation'],[38/39,1,'participation'],[62/63,1,'participation']].every(([r,c,k])=>SGAttestation.palier(r,c)===k)"""))
    for m in core: play_module(m)
    report()
    check("Tronc commun 39/39, intégral verrouillé", scopes()==["core"] and "39/39" in page.locator("section:has([data-att])").inner_text())
    open_att("core","excellence")
    print_att("tronc commun (39 décisions)", "Procédure Pôle MS v03", "excellence",pdf=True)
    check("Tronc commun compté, intégral non compté", events().count("PC EHPAD · Tronc commun terminé")==1 and "PC EHPAD · Parcours intégral terminé" not in events())
    for m in mods[5:]: play_module(m)
    report()
    check("Intégral 71/71 : six attestations disponibles", scopes()==["core","m6","m7","m8","m9","full"])
    open_att("full","excellence")
    print_att("parcours intégral (71 décisions)","Procédure Pôle MS v03","excellence",pdf=True)
    check("Deux événements de fin distincts, sans doublon", events().count("PC EHPAD · Tronc commun terminé")==events().count("PC EHPAD · Parcours intégral terminé")==1)
    check("Deux demandes d'impression anonymes", events().count("Attestation · Excellence")==2 and all(len(x)==1 for x in page.evaluate("clicks")))
    check("Aucun stockage navigateur", page.evaluate("localStorage.length===0 && sessionStorage.length===0 && document.cookie===''"))
    # Replaying invalidates only the affected scope and integral, not other scopes.
    home()
    page.locator('[data-mod="m6"]').click()
    for _ in range(8): page.locator("#next").click()
    page.locator("#rs").click()
    report()
    check("Rejeu ASD invalide ASD et intégral seulement", scopes()==["core","m7","m8","m9"])
    # Independent job trajectories.
    for m in mods[5:]:
        fresh()
        play_module(m, stop_before_last=True)
        report()
        check(f"{m['metier']} 7/8: aucune attestation", scopes()==[])
        home()
        page.locator(f'[data-mod="{m["id"]}"]').click()
        d=m["decisions"][-1]
        choose(d,raw_for(d))
        # Completion is counted immediately, without clicking finish.
        check(f"{m['metier']} : fin comptée dès la dernière décision", events().count(f"PC EHPAD · Module {m['num']} terminé")==1)
        page.locator("#next").click()
        page.locator("#att").click()
        check(f"{m['metier']} attestation directe du module", "excellence" in page.locator(".sga-badge").inner_text())
        cancel()
        report()
        check(f"{m['metier']} seul : périmètre indépendant", scopes()==[m["id"]])
        open_att(m["id"],"excellence")
        cancel()
    # ASH: high score with a chemical safety error, through the visible UI and PDF.
    fresh()
    ash=next(m for m in mods if m["id"]=="m7")
    cart=next(d for d in ash["decisions"] if d["id"]=="m7d5")
    good=raw_for(cart)
    bottle=next(i for i,it in enumerate(cart["items"]) if "bouteille d'eau minérale" in it["t"])
    play_module(ash, overrides={cart["id"]:good+[bottle]})
    check("ASH : 7/8 et erreur à risque au bilan du module", "7 décisions justes sur 8" in page.locator("h1").inner_text() and page.locator(".list .c-risque").count()==1)
    page.locator("#att").click()
    check("ASH 87,5 % avec transvasement : participation depuis la fin du module", page.locator(".sga-badge").inner_text()=="Palier : Participation")
    print_att("module métier ASH", "Procédure Pôle MS v03", "Participation", pdf=True)
    report()
    open_att("m7","Participation")
    cancel()
    # Full run with a critical omission in an occupation module.
    fresh()
    risk_m=mods[5]
    risk_d=next(d for d in risk_m["decisions"] if d["type"]=="multi" and sum(it["need"] for it in d["items"])>1 and d.get("missCat","risque")=="risque")
    omission=[i for i,it in enumerate(risk_d["items"]) if it["need"]][1:]
    for m in mods: play_module(m,overrides={risk_d["id"]:omission})
    report()
    check("Une omission critique détectée, 70/71 adaptées", "70 décisions justes sur 71" in page.locator("h1").inner_text())
    for scope, expected in [("core","excellence"),("m6","Participation"),("m7","excellence"),("m8","excellence"),("m9","excellence"),("full","Participation")]:
        open_att(scope,expected)
        cancel()
    # Change reference on a previously answered divergent question.
    fresh()
    m=next(m for m in mods if any(d.get("div") for d in m["decisions"]))
    d=next(d for d in m["decisions"] if d.get("div"))
    chosen=next(i for i,o in enumerate(d["options"]) if isinstance(o["cat"],dict) and o["cat"]["loc"]!=o["cat"]["nat"])
    home()
    page.locator(f'[data-mod="{m["id"]}"]').click()
    for q in m["decisions"]:
        choose(q, chosen if q==d else raw_for(q))
        if q==d: break
        page.locator("#next").click()
    opt=d["options"][chosen]
    check("Feedback local conforme", opt["fb"]["loc"] in page.locator("#fbz").inner_text())
    page.locator('[data-ref="nat"]').click()
    check("Réévaluation nationale du feedback et de la catégorie", opt["fb"]["nat"] in page.locator("#fbz").inner_text() and page.locator(f'#fbz .f-{opt["cat"]["nat"]}').count()==1)
    page.locator('[data-ref="loc"]').click()
    check("Retour au référentiel local réversible", opt["fb"]["loc"] in page.locator("#fbz").inner_text())
    # National certificate and payload sanitation.
    fresh()
    for m in core: play_module(m)
    home()
    page.locator('[data-ref="nat"]').click()
    report()
    page.locator('[data-att="core"]').click()
    expected=page.locator(".sga-badge").inner_text().split(" : ")[-1]
    print_att("tronc commun (39 décisions)","Recommandations nationales (HCSP 2026, CPias)",expected,pdf=True)
    check("Liste fermée et suppression paramètres/référent/propriétés", page.evaluate("""() => {
      const t=pcAnalytics.transformRequest;
      const p=t({n:'PC EHPAD · Tronc commun terminé',u:location.href+'?nom=Test',r:'secret',p:{nom:'Test'},$:{score:100}});
      return p.u===location.origin+location.pathname && p.r===null && !('p'in p) && !('$'in p) &&
        t({n:'Test Nom'})===null && t({n:'PC EHPAD · Parcours terminé'})===null &&
        !!t({n:'PC EHPAD · Parcours intégral terminé'}) && !!t({n:'Attestation · Participation'});
    }"""))
    check("Aucune requête externe liée aux attestations", all("fontshare.com" in url for url in external))
    check("Aucune exception JavaScript", not errors)
    browser.close()
server.shutdown()
print(f"{checks} contrôles réussis.")

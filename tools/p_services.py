from sitebuild import Page, write_page

FREE = ("Kostenlos", "Free", "Ücretsiz")

# Fee basis labels
F_FREE = ("Kostenlos", "Free", "Ücretsiz")
F_FIXED = ("Pauschal, vorab vereinbart", "Fixed fee, agreed in advance", "Önceden kararlaştırılan sabit ücret")
F_CAP = ("Stundensatz mit schriftlicher Obergrenze", "Hourly rate with a written cap", "Yazılı üst sınırlı saatlik ücret")
F_FIXCAP = ("Pauschal oder Stunden mit Obergrenze", "Fixed fee or hourly, capped", "Sabit ya da tavanlı saatlik ücret")
F_MONTH = ("Pauschal je Monat", "Fixed monthly fee", "Aylık sabit ücret")
F_COURSE = ("Pauschal je Kurs oder Tag", "Fixed per course or day", "Kurs ya da gün başına sabit")


def build():
    p = Page("leistungen", "ls")
    t, h = p.t, p.h
    L_GET = ("Sie erhalten", "You receive", "Ne alırsınız")
    L_NEED = ("Benötigt", "Needed from you", "Sizden gereken")
    L_COST = ("Abrechnung", "Fee basis", "Ücretlendirme")

    def svc(code, title, tag, text, get, need, cost):
        tg = t("span", tag, cls="tag") if tag else ""
        return f"""<li id="{code.lower()}" data-code="{code}"><div>
          <h3>{p.span(title)}{tg}</h3>
          {t('p', text)}
          <dl class="facts"><div><dt>{p.span(L_GET)}</dt><dd>{p.span(get)}</dd></div><div><dt>{p.span(L_NEED)}</dt><dd>{p.span(need)}</dd></div><div><dt>{p.span(L_COST)}</dt><dd>{p.span(cost)}</dd></div></dl>
        </div></li>"""

    # ---------------------------------------------------------------- A
    group_a = [
        svc("L-01", ("Terminplanerstellung", "Schedule development", "İş programı hazırlama"), None,
            ("Aufbau eines belastbaren Terminplans in Primavera P6 oder MS Project: Rahmen- und Ausführungsterminplan, Projektstruktur, Logik, Kalender und Meilensteine – auf Wunsch auch als Weg-Zeit-Diagramm für Linienbaustellen.",
             "Building a robust schedule in Primavera P6 or MS Project: master and detailed programme, structure, logic, calendars and milestones – also as a time-location chart for linear projects on request.",
             "Primavera P6 ya da MS Project'te güvenilir bir iş programı kurulması: ana ve detay program, yapı, mantık, takvimler ve kilometre taşları – istenirse çizgisel projeler için zaman-mesafe diyagramı olarak da."),
            ("Terminplan mit Erläuterungsbericht", "Schedule with basis-of-schedule report", "Açıklama raporuyla iş programı"),
            ("Leistungsumfang, Verträge, Bauablauf", "Scope, contracts, construction sequence", "Kapsam, sözleşmeler, yapım sırası"), F_CAP),
        svc("L-02", ("Terminplanprüfung", "Schedule review", "İş programı incelemesi"), None,
            ("Prüfung eines Baseline- oder Vertragsterminplans auf Vollständigkeit, Logik und Plausibilität – nach DCMA 14 und weiteren Kriterien, mit einer Liste konkreter Korrekturen.",
             "Review of a baseline or contract schedule for completeness, logic and plausibility – against DCMA 14 and further criteria, with a list of specific corrections.",
             "Baz ya da sözleşme programının eksiksizlik, mantık ve makullük açısından incelenmesi – DCMA 14 ve ek kriterlere göre, somut düzeltme listesiyle."),
            ("Prüfbericht mit Korrekturliste", "Review report with list of corrections", "Düzeltme listeli inceleme raporu"),
            ("Terminplan als XER/XML", "Schedule as XER/XML", "XER/XML olarak iş programı"), F_FIXED),
        svc("L-03", ("Prüfung monatlicher Fortschreibungen und Reporting", "Monthly update review and reporting", "Aylık güncelleme incelemesi ve raporlama"), None,
            ("Laufende Prüfung der Terminplanfortschreibungen – für Auftraggeber oder Auftragnehmer: Datenstichtag, Fortschritt, Logikänderungen, Bewegung des kritischen Wegs und der Meilensteine. Ergebnis als Monatsbericht oder Dashboard.",
             "Ongoing review of schedule updates – for employers or contractors: data date, progress, logic changes, movement of the critical path and milestones. Delivered as a monthly report or dashboard.",
             "İş programı güncellemelerinin düzenli incelenmesi – işveren ya da yüklenici için: veri tarihi, ilerleme, mantık değişiklikleri, kritik yol ve kilometre taşlarının hareketi. Aylık rapor ya da gösterge paneli olarak."),
            ("Monatsbericht oder Dashboard", "Monthly report or dashboard", "Aylık rapor ya da gösterge paneli"),
            ("Jede Fortschreibung als XER/XML", "Each update as XER/XML", "Her güncelleme XER/XML olarak"), F_MONTH),
        svc("L-04", ("Projektsteuerung – Termine", "Project controls – time", "Proje kontrol – zaman"), None,
            ("Unterstützung der Projektsteuerung: Fortschrittsmessung, Soll-Ist-Vergleich, S-Kurven, Steuerungsmaßnahmen bei Verzug und Abstimmung der Terminpläne der Beteiligten.",
             "Support for project controls: progress measurement, planned vs. actual, S-curves, recovery measures and alignment of the parties' schedules.",
             "Proje kontrolüne destek: ilerleme ölçümü, plan-gerçekleşme karşılaştırması, S-eğrileri, gecikmede telafi önlemleri ve tarafların programlarının uyumlaştırılması."),
            ("Auswertungen und Empfehlungen", "Evaluations and recommendations", "Değerlendirmeler ve öneriler"),
            ("Terminpläne, Fortschrittsdaten", "Schedules, progress data", "İş programları, ilerleme verileri"), F_CAP),
        svc("L-05", ("Terminrisikoanalyse", "Schedule risk analysis", "Zaman riski analizi"), None,
            ("Wie wahrscheinlich ist der Fertigstellungstermin? Monte-Carlo-Simulation auf Basis des Terminplans und eines Risikoregisters – mit P50/P80-Terminen und den Risiken, die den Termin am stärksten treiben.",
             "How likely is the completion date? Monte Carlo simulation based on the schedule and a risk register – with P50/P80 dates and the risks that drive the date most.",
             "Bitiş tarihi ne kadar olası? İş programı ve risk listesine dayalı Monte Carlo simülasyonu – P50/P80 tarihleri ve tarihi en çok etkileyen risklerle."),
            ("Risikobericht mit Wahrscheinlichkeiten", "Risk report with probabilities", "Olasılıklarla risk raporu"),
            ("Terminplan, Risikoregister", "Schedule, risk register", "İş programı, risk listesi"), F_FIXCAP),
    ]
    # ---------------------------------------------------------------- B
    group_b = [
        svc("L-06", ("Claim-Check", "Claim check", "Claim kontrolü"), FREE,
            ("Eine einseitige Ersteinschätzung, ob die terminliche Datenlage einen Anspruch trägt: tragfähig, gemischt oder schwach – mit Begründung und den Lücken, die zu schließen wären.",
             "A one-page first view of whether the schedule records support a claim: strong, mixed or weak – with reasons and the gaps to close.",
             "Zamana ilişkin kayıtların bir talebi destekleyip desteklemediğine dair tek sayfalık ilk değerlendirme: güçlü, karışık ya da zayıf – gerekçeleri ve kapatılması gereken eksiklerle."),
            ("Einseitige Ersteinschätzung", "One-page first view", "Tek sayfalık ilk değerlendirme"),
            ("Baseline, Fortschreibungen, kurze Ereignisbeschreibung", "Baseline, updates, short event description", "Baz program, güncellemeler, kısa olay açıklaması"),
            ("Kostenlos, nach Konfliktprüfung", "Free, after a conflict check", "Ücretsiz, çıkar çatışması kontrolünden sonra")),
        svc("L-07", ("Vorprüfung", "Preliminary review", "Ön inceleme"), None,
            ("Prüfung von Datenlage und Vertragsgrundlagen – etwa Behinderungsanzeigen nach § 6 Abs. 1 VOB/B oder Mitteilungen nach Klausel 20.2 FIDIC – und Empfehlung der passenden Methode, mit Kostenrahmen.",
             "Review of the records and contractual basis – for example notices of hindrance under § 6(1) VOB/B or notices under FIDIC Sub-Clause 20.2 – and a recommendation of the right method, with a fee estimate.",
             "Kayıtların ve sözleşme dayanağının incelenmesi – örneğin VOB/B § 6 (1) engel bildirimleri ya da FIDIC 20.2 bildirimleri – ve uygun yöntemin ücret çerçevesiyle önerilmesi."),
            ("Memo mit Empfehlung und Kostenrahmen", "Memo with recommendation and fee estimate", "Öneri ve ücret çerçevesi içeren not"),
            ("Terminpläne, Schriftverkehr, Vertrag (Auszüge)", "Schedules, correspondence, contract (extracts)", "İş programları, yazışmalar, sözleşme (ilgili kısımlar)"), F_FIXED),
        svc("L-08", ("Verzögerungsanalyse", "Delay analysis", "Gecikme analizi"), None,
            ("Analyse nach anerkannten Methoden: Time Impact Analysis, Windows- bzw. Fortschreibungsanalyse, As-planned vs. As-built oder Collapsed As-built. Jede Verzögerung wird vom Ereignis über die Behinderung bis zur Wirkung auf den kritischen Weg nachgewiesen.",
             "Analysis using recognised methods: time impact analysis, windows analysis, as-planned vs. as-built or collapsed as-built. Each delay is traced from the event through the hindrance to its effect on the critical path.",
             "Kabul görmüş yöntemlerle analiz: Time Impact Analysis, Windows (güncelleme) analizi, As-planned vs. As-built ya da Collapsed As-built. Her gecikme olaydan engele ve kritik yola etkisine kadar kanıtlanır."),
            ("Analysebericht mit Anlagen und Rechendateien", "Analysis report with appendices and calculation files", "Ekleri ve hesap dosyalarıyla analiz raporu"),
            ("Alle Fortschreibungen, Bautagesberichte, Schriftverkehr", "All updates, daily reports, correspondence", "Tüm güncellemeler, günlük raporlar, yazışmalar"), F_CAP),
        svc("L-09", ("Bauzeitnachtrag und Narrative Report", "Claim narrative and report", "Süre uzatım talebi ve narrative rapor"), None,
            ("Die bauablaufbezogene Darstellung für einen Bauzeitnachtrag nach VOB/B und BGB oder der Narrative Report für einen EOT-Anspruch nach FIDIC: Chronologie, Ereignisregister, Nachweise, Anlagenverzeichnis – auf Deutsch, Englisch oder Türkisch.",
             "The event-by-event account of the works required for claims under German law (VOB/B, BGB), or the narrative for an extension of time claim under FIDIC: chronology, event register, evidence, list of appendices – in German, English or Turkish.",
             "VOB/B ve BGB kapsamındaki bir süre uzatım talebi için iş akışına dayalı anlatım ya da FIDIC kapsamındaki bir EOT talebi için narrative rapor: kronoloji, olay listesi, kanıtlar, ek listesi – Almanca, İngilizce ya da Türkçe."),
            ("Einreichfähiger Bericht", "Report ready for submission", "Sunulmaya hazır rapor"),
            ("Ergebnisse der Analyse, Ihre Unterlagen", "Analysis results, your records", "Analiz sonuçları, kayıtlarınız"), F_CAP),
        svc("L-10", ("Terminliche Prüfung von Nachträgen", "Time review of claims received", "Gelen taleplerin zaman açısından incelenmesi"), None,
            ("Für Auftraggeber: Prüfung eingereichter Bauzeitnachträge und Behinderungsanzeigen aus terminlicher Sicht – ist die Wirkung auf den kritischen Weg nachgewiesen, sind Dauer und Kausalität plausibel? Ergebnis als kurze terminliche Stellungnahme.",
             "For employers: review of submitted time claims and notices of hindrance from a scheduling point of view – is the effect on the critical path shown, are duration and causation plausible? Delivered as a short time-related statement.",
             "İşveren için: sunulan süre uzatım taleplerinin ve engel bildirimlerinin zaman açısından incelenmesi – kritik yola etkisi gösterilmiş mi, süre ve nedensellik makul mü? Kısa bir zaman görüşü olarak."),
            ("Terminliche Stellungnahme", "Time-related statement", "Zamana ilişkin görüş"),
            ("Nachtrag mit Anlagen, Terminpläne", "Claim with appendices, schedules", "Ekleriyle talep, iş programları"), F_FIXCAP),
        svc("L-11", ("Belastbarkeitsprüfung", "Robustness review", "Dayanıklılık testi"), None,
            ("Eine fertige Analyse – eigene oder fremde – wird aus Sicht der Gegenseite geprüft: Wo würde ein Gegengutachter ansetzen, welche Behauptung ist nicht belegt, welche Zahl lässt sich nicht nachrechnen?",
             "A finished analysis – your own or someone else's – is reviewed from the other side's point of view: where would an opposing expert attack, which statement is unsupported, which figure cannot be recalculated?",
             "Hazır bir analiz – sizin ya da başkasının – karşı tarafın gözüyle incelenir: Karşı bilirkişi nereden saldırır, hangi iddia kanıtsız, hangi rakam yeniden hesaplanamıyor?"),
            ("Internes Memo mit Angriffspunkten und Empfehlungen", "Internal memo with points of attack and recommendations", "Saldırı noktaları ve öneriler içeren iç not"),
            ("Analyse oder Gutachten mit Quelldateien", "Analysis or report with source files", "Kaynak dosyalarıyla analiz ya da rapor"), F_FIXCAP),
        svc("L-12", ("Privatgutachten und Begleitung im Streitfall", "Expert reports and dispute support", "Taraf bilirkişi raporu ve uyuşmazlıkta destek"), None,
            ("Privatgutachten zu terminlichen Fragen und Unterstützung Ihrer Kanzlei in Verhandlung, Schlichtung, Adjudikation oder Schiedsverfahren.",
             "Party-appointed expert reports on time-related questions and support for your lawyers in negotiation, conciliation, adjudication or arbitration.",
             "Zamana ilişkin konularda taraf bilirkişi raporu ve müzakere, uzlaştırma, adjudikasyon ya da tahkimde hukuk büronuza destek."),
            ("Gutachten, Stellungnahmen, Präsentation der Analyse", "Expert report, responses, presentation of the analysis", "Rapor, görüş yazıları, analizin sunumu"),
            ("Nach Vorprüfung", "After a preliminary review", "Ön incelemeden sonra"), F_CAP),
    ]
    # ---------------------------------------------------------------- C
    group_c = [
        svc("L-13", ("Terminplan-Check (DCMA)", "Schedule check (DCMA)", "İş programı kontrolü (DCMA)"), FREE,
            ("Sie prüfen Ihren Terminplan selbst mit dem DCMA-Check auf dieser Website. Die Datei verlässt Ihr Gerät nicht.",
             "You check your schedule yourself with the DCMA check on this website. The file never leaves your device.",
             "İş programınızı bu sitedeki DCMA kontrolüyle kendiniz incelersiniz. Dosya cihazınızdan çıkmaz."),
            ("Bericht im Browser und als Excel-Datei", "Report in the browser and as an Excel file", "Tarayıcıda ve Excel dosyası olarak rapor"),
            ("XER- oder MS-Project-XML-Datei", "XER or MS Project XML file", "XER ya da MS Project XML dosyası"),
            ("Kostenlos, ohne Upload", "Free, no upload", "Ücretsiz, yükleme yok")),
        svc("L-14", ("Schulungen", "Training courses", "Eğitimler"), None,
            ("Primavera P6, Planung und Terminsteuerung, Verzögerungsanalyse und EOT, FIDIC und VOB/B in der Terminplanung – für Einzelpersonen, Gruppen und Unternehmen, online oder vor Ort.",
             "Primavera P6, planning and scheduling, delay analysis and EOT, FIDIC and VOB/B in scheduling – for individuals, groups and companies, online or on site.",
             "Primavera P6, planlama ve zaman yönetimi, gecikme analizi ve EOT, iş programında FIDIC ve VOB/B – bireyler, gruplar ve şirketler için, çevrim içi ya da yerinde."),
            ("Kursunterlagen und Übungsprojekt", "Course material and practice project", "Kurs materyali ve alıştırma projesi"),
            ("Ziele und Vorkenntnisse der Teilnehmenden", "Participants' goals and prior knowledge", "Katılımcıların hedefleri ve ön bilgisi"), F_COURSE),
        svc("L-15", ("Team-Befähigung am eigenen Projekt", "Team enablement on your own project", "Kendi projenizde ekip yetkinleştirme"), None,
            ("Schulung und Begleitung, damit Ihr Team Terminplanung oder Verzögerungsanalyse selbst durchführen kann – Schritt für Schritt an einem eigenen Projekt, bis die Arbeit sitzt.",
             "Training and coaching so your team can carry out scheduling or delay analysis itself – step by step on one of your own projects, until the work is in place.",
             "Ekibinizin planlamayı ya da gecikme analizini kendisi yapabilmesi için eğitim ve rehberlik – kendi projenizde adım adım, iş oturana kadar."),
            ("Schulungsplan, Arbeitsvorlagen, Begleitung", "Training plan, templates, coaching", "Eğitim planı, çalışma şablonları, rehberlik"),
            ("Ein Pilotprojekt, feste Ansprechpartner", "A pilot project, named contacts", "Bir pilot proje, belirli muhataplar"), F_FIXED),
    ]

    def group(kicker, title, lead, items):
        return f"""    <section class="section">
      <div class="container section-grid">
        <div class="section-intro">{t('p', kicker, cls='kicker')}{t('h2', title)}{t('p', lead)}</div>
        <ul class="steps coded">{''.join(items)}</ul>
      </div>
    </section>"""

    methods = [
        (("Methoden", "Methods", "Yöntemler"),
         ("AACE International Recommended Practice 29R-03 (Forensic Schedule Analysis), SCL Delay and Disruption Protocol (2. Auflage 2017).",
          "AACE International Recommended Practice 29R-03 (Forensic Schedule Analysis), SCL Delay and Disruption Protocol (2nd edition 2017).",
          "AACE International Recommended Practice 29R-03 (Forensic Schedule Analysis), SCL Delay and Disruption Protocol (2. baskı 2017).")),
        (("Terminplanqualität", "Schedule quality", "İş programı kalitesi"),
         ("DCMA 14-Point Assessment und GAO Schedule Assessment Guide als Prüfrahmen.",
          "DCMA 14-Point Assessment and the GAO Schedule Assessment Guide as review frameworks.",
          "İnceleme çerçevesi olarak DCMA 14-Point Assessment ve GAO Schedule Assessment Guide.")),
        (("Verträge", "Contracts", "Sözleşmeler"),
         ("VOB/B, BGB-Bauvertragsrecht, FIDIC (1999 und 2017) sowie individuell verhandelte Verträge.",
          "VOB/B, German construction contract law (BGB), FIDIC (1999 and 2017) and bespoke contracts.",
          "VOB/B, Alman Medeni Kanunu (BGB) inşaat sözleşmesi hükümleri, FIDIC (1999 ve 2017) ve özel sözleşmeler.")),
        (("Werkzeuge", "Tools", "Araçlar"),
         ("Primavera P6, MS Project und TILOS. Nachrechnungen mit einem offenen, versionierten Berechnungskern (cpp-cpm-engine, MIT-Lizenz), damit jedes Ergebnis reproduzierbar ist.",
          "Primavera P6, MS Project and TILOS. Recalculations with an open, versioned calculation engine (cpp-cpm-engine, MIT licence), so every result can be reproduced.",
          "Primavera P6, MS Project ve TILOS. Her sonucun yeniden üretilebilmesi için açık ve sürümlü bir hesaplama motoruyla (cpp-cpm-engine, MIT lisansı) kontrol hesapları.")),
    ]
    methods_html = "".join(f"<article>{t('h3', a)}{t('p', b)}</article>" for a, b in methods)

    body = f"""    <section class="page-hero">
      <div class="container">
        {t('p', ('Leistungen', 'Services', 'Hizmetler'), cls='kicker')}
        {t('h1', ('Leistungen und Ablauf', 'Services and process', 'Hizmetler ve süreç'))}
        {t('p', ('Fünfzehn Leistungen in drei Bereichen: Terminplanung, Verzögerung und Nachträge, Weiterbildung. Jede Leistung hat eine Nummer, einen klaren Umfang und eine vorab vereinbarte Abrechnung.', 'Fifteen services in three areas: scheduling, delay and claims, training. Each service has a number, a clear scope and a fee basis agreed in advance.', 'Üç alanda on beş hizmet: planlama, gecikme ve talepler, eğitim. Her hizmetin bir numarası, net bir kapsamı ve önceden kararlaştırılan ücretlendirmesi vardır.'), cls='lead')}
      </div>
    </section>

{group(('Bereich A', 'Area A', 'Alan A'), ('Terminplanung und Projektsteuerung', 'Scheduling and project controls', 'Planlama ve proje kontrol'), ('Vom ersten Terminplan bis zur Prognose, wie wahrscheinlich der Fertigstellungstermin ist.', 'From the first schedule to a forecast of how likely the completion date is.', 'İlk iş programından bitiş tarihinin ne kadar olası olduğuna dair tahmine kadar.'), group_a)}

{group(('Bereich B', 'Area B', 'Alan B'), ('Verzögerung und Nachträge', 'Delay and claims', 'Gecikme ve talepler'), ('Erst prüfen, dann entscheiden: Vom kostenlosen Claim-Check bis zum Gutachten. Für Auftragnehmer und Auftraggeber.', 'Check first, then decide: from the free claim check to an expert report. For contractors and employers.', 'Önce kontrol, sonra karar: ücretsiz claim kontrolünden bilirkişi raporuna kadar. Yükleniciler ve işverenler için.'), group_b)}

    <section class="section">
      <div class="container"><div class="note-box">{h('p', ('<strong>Keine Rechtsberatung.</strong> Ich liefere die terminliche Analyse und deren Darstellung. Ob und in welcher Höhe ein Anspruch rechtlich besteht, beurteilt Ihre Rechtsanwältin oder Ihr Rechtsanwalt; mit Ihrer Kanzlei arbeite ich gern zusammen.', '<strong>No legal advice.</strong> I provide the time-related analysis and its presentation. Whether a claim exists in law, and in what amount, is for your lawyer to assess; I am happy to work alongside your legal team.', '<strong>Hukuki danışmanlık değildir.</strong> Ben zamana ilişkin analizi ve sunumunu hazırlarım. Bir talebin hukuken var olup olmadığını ve tutarını avukatınız değerlendirir; hukuk büronuzla birlikte çalışmaktan memnuniyet duyarım.'))}</div></div>
    </section>

{group(('Bereich C', 'Area C', 'Alan C'), ('Werkzeuge und Weiterbildung', 'Tools and training', 'Araçlar ve eğitim'), ('Kostenlose Werkzeuge, offene Kurse und die Befähigung ganzer Teams.', 'Free tools, open courses and enabling whole teams.', 'Ücretsiz araçlar, açık kurslar ve tüm ekiplerin yetkinleştirilmesi.'), group_c)}

    <section class="section muted">
      <div class="container section-grid">
        <div class="section-intro">{t('p', ('Grundlagen', 'Basis', 'Dayanaklar'), cls='kicker')}{t('h2', ('Anerkannte Methoden, nachrechenbare Ergebnisse.', 'Recognised methods, results you can recalculate.', 'Kabul görmüş yöntemler, yeniden hesaplanabilir sonuçlar.'))}{h('p', ('Wie die Ergebnisse aussehen, zeigen die <a href="beispiele.html">Beispielberichte</a>.', 'The <a href="beispiele.html">sample reports</a> show what the results look like.', 'Sonuçların nasıl göründüğünü <a href="beispiele.html">örnek raporlar</a> gösterir.'))}</div>
        <div class="principles">{methods_html}</div>
      </div>
    </section>

    <section class="section">
      <div class="container section-grid">
        <div class="section-intro">{t('h2', ('Eine Leistung anfragen', 'Ask for a service', 'Bir hizmet talep edin'))}{t('p', ('Nennen Sie einfach die Nummer der Leistung. Am einfachsten beginnen Sie mit dem kostenlosen Claim-Check (L-06) oder Terminplan-Check (L-13).', 'Just quote the service number. The easiest start is the free claim check (L-06) or schedule check (L-13).', 'Hizmetin numarasını belirtmeniz yeterli. En kolay başlangıç ücretsiz claim kontrolü (L-06) ya da iş programı kontrolüdür (L-13).'))}</div>
        <div class="actions"><a class="button primary" href="index.html#contact" data-i18n="{p._put(('Anfrage stellen', 'Send an enquiry', 'Talep gönderin'))}">Anfrage stellen</a><a class="button" href="transparenz.html" data-i18n="{p._put(('Preise & Daten', 'Fees & data', 'Ücret ve veri'))}">Preise &amp; Daten</a></div>
      </div>
    </section>"""

    write_page(p, ("Leistungen | Dincer Kose", "Services | Dincer Kose", "Hizmetler | Dincer Kose"),
               "Fünfzehn Leistungen: Terminplanerstellung und -prüfung, Fortschreibungen und Reporting, Projektsteuerung, Terminrisikoanalyse, Claim-Check, Verzögerungsanalyse, Bauzeitnachtrag, Prüfung von Nachträgen, Gutachten, Schulungen.",
               body, current="leistungen.html")

from sitebuild import Page, write_page

TIA = """      <figure class="tia container" data-tia>
        <svg viewBox="0 0 1000 300" role="img" aria-labelledby="tia-cap">
          <defs>
            <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" class="hatch-bg"/><line x1="0" y1="0" x2="0" y2="8" class="hatch-line"/></pattern>
            <marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="arr-head"/></marker>
          </defs>
          <g class="grid">
            <line x1="40" y1="24" x2="40" y2="272"/><line x1="200" y1="24" x2="200" y2="272"/><line x1="360" y1="24" x2="360" y2="272"/><line x1="520" y1="24" x2="520" y2="272"/><line x1="680" y1="24" x2="680" y2="272"/><line x1="840" y1="24" x2="840" y2="272"/>
            <line x1="40" y1="272" x2="980" y2="272" class="axis"/>
          </g>
          <g class="bars">
            <g class="bar b1"><rect x="40" y="44" width="180" height="24" class="crit"/><text x="50" y="61" data-i18n="tia1">Planung</text></g>
            <path class="link l1" d="M220,56 h14 v28 h-6" marker-end="url(#arr)"/>
            <g class="bar b2"><rect x="220" y="80" width="160" height="24" class="crit"/><text x="230" y="97" data-i18n="tia2">Genehmigung</text></g>
            <g class="bar b3"><rect x="220" y="116" width="250" height="24" class="noncrit"/><text x="230" y="133" data-i18n="tia3">Beschaffung</text></g>
            <g class="delay"><rect x="380" y="80" width="70" height="24" fill="url(#hatch)" class="delay-rect"/><text x="388" y="74" class="note" data-i18n="tiaEvent">Behinderung</text></g>
            <g class="ghost"><path d="M840,236 l10,10 l-10,10 l-10,-10 z"/><text x="824" y="251" class="note end" data-i18n="tiaBaseline">Baseline</text></g>
            <g class="shift">
              <path class="link l2" d="M380,92 h14 v64 h-6" marker-end="url(#arr)"/>
              <g class="bar b4"><rect x="380" y="152" width="300" height="24" class="crit"/><text x="390" y="169" data-i18n="tia4">Bauausführung</text></g>
              <path class="link l3" d="M680,164 h14 v28 h-6" marker-end="url(#arr)"/>
              <g class="bar b5"><rect x="680" y="188" width="160" height="24" class="crit"/><text x="690" y="205" data-i18n="tia5">Inbetriebnahme</text></g>
              <g class="bar b6"><path d="M840,236 l10,10 l-10,10 l-10,-10 z" class="ms"/><text x="840" y="229" class="note strong mid" data-i18n="tiaFinish">Fertigstellung</text></g>
            </g>
            <g class="delta"><path d="M840,264 h70" marker-end="url(#arr)"/><text x="875" y="292" class="note strong mid" data-i18n="tiaDelta">+14 AT</text></g>
          </g>
          <g class="dd"><line x1="330" y1="16" x2="330" y2="272"/><text x="336" y="20" class="note" data-i18n="tiaDD">Datenstichtag</text></g>
        </svg>
        <figcaption><span id="tia-cap" data-i18n="tiaCap">Ein Ereignis, seine Wirkung auf den kritischen Weg und den Fertigstellungstermin – nachvollziehbar dargestellt.</span> <button type="button" class="replay" data-replay data-i18n="tiaReplay">Erneut abspielen</button></figcaption>
      </figure>"""


def build():
    p = Page("index", "ix")
    t, h = p.t, p.h

    focus = "".join(t("li", x) for x in [
        ("Terminplanerstellung und -prüfung", "Schedule development and review", "İş programı hazırlama ve inceleme"),
        ("Fortschreibungen, Reporting, Terminrisiko", "Updates, reporting, schedule risk", "Güncellemeler, raporlama, zaman riski"),
        ("Verzögerungsanalyse (TIA, Windows)", "Delay analysis (TIA, windows)", "Gecikme analizi (TIA, Windows)"),
        ("Bauzeitnachtrag & EOT", "Extension of time & claims", "Süre uzatımı (EOT) ve claim"),
        ("Bauablaufbezogene Darstellung", "Delay narrative reports", "Gecikme anlatım raporu (narrative)"),
        ("Weiterbildung Primavera P6", "Primavera P6 training", "Primavera P6 eğitimi"),
    ])

    steps = [
        (("Terminplan selbst prüfen", "Check your schedule yourself", "İş programınızı kendiniz kontrol edin"),
         ("Kostenloser DCMA-Check im Browser. Ihre Datei verlässt Ihr Gerät nicht.",
          "Free DCMA check in your browser. Your file never leaves your device.",
          "Tarayıcıda ücretsiz DCMA kontrolü. Dosyanız cihazınızdan çıkmaz.")),
        (("Claim-Check", "Claim check", "Claim kontrolü"),
         ("Eine Seite, ehrliche Ersteinschätzung: tragfähig, gemischt oder schwach. Die Gebühr wird bei Folgeauftrag angerechnet.",
          "One page, an honest first view: strong, mixed or weak. The fee is credited against any follow-on work.",
          "Tek sayfa, dürüst bir ilk değerlendirme: güçlü, karışık ya da zayıf. Ücret, devam eden işten düşülür.")),
        (("Vorprüfung mit Kostenrahmen", "Preliminary review with a fee cap", "Ücret tavanlı ön inceleme"),
         ("Datenlage, Vertragsgrundlagen, passende Methode – und eine klare Empfehlung, ob sich der nächste Schritt lohnt.",
          "Records, contract basis, the right method – and a clear recommendation whether the next step is worth it.",
          "Kayıtlar, sözleşme dayanağı, uygun yöntem – ve bir sonraki adımın değip değmeyeceğine dair net bir öneri.")),
        (("Analyse und Bericht", "Analysis and report", "Analiz ve rapor"),
         ("Verzögerungsanalyse nach anerkannten Methoden und ein Bericht, der den Bauablauf Schritt für Schritt nachweist.",
          "Delay analysis using recognised methods and a report that proves the course of the works step by step.",
          "Kabul görmüş yöntemlerle gecikme analizi ve iş akışını adım adım kanıtlayan bir rapor.")),
    ]
    steps_html = "".join(
        f"<li><div>{t('h3', a)}{t('p', b)}</div></li>" for a, b in steps)

    principles = [
        (("Methode offen gelegt", "Method disclosed", "Yöntem açık"),
         ("Jeder Bericht nennt Methode, Datenstichtage, Quelldateien und Werkzeugversion. Die Gegenseite kann jedes Ergebnis nachrechnen.",
          "Every report states the method, data dates, source files and tool version. The other side can recalculate every result.",
          "Her rapor yöntemi, veri tarihlerini, kaynak dosyaları ve araç sürümünü belirtir. Karşı taraf her sonucu yeniden hesaplayabilir.")),
        (("Ergebnisoffen", "No result promised", "Sonuç vaadi yok"),
         ("Trägt die Datenlage einen Anspruch nicht, sage ich das – bevor kostenpflichtige Arbeit beginnt.",
          "If the records do not support a claim, I say so – before any paid work starts.",
          "Kayıtlar bir talebi desteklemiyorsa bunu ücretli iş başlamadan söylerim.")),
        (("Kosten vorab begrenzt", "Fees capped in advance", "Ücret önceden sınırlı"),
         ("Jeder Auftrag hat einen schriftlichen Umfang und eine Obergrenze. Mehraufwand nur nach Ihrer Zustimmung.",
          "Every engagement has a written scope and a cap. Extra work only with your approval.",
          "Her işin yazılı bir kapsamı ve üst sınırı vardır. Ek iş yalnızca onayınızla yapılır.")),
        (("Keine Rechtsberatung", "No legal advice", "Hukuki danışmanlık değil"),
         ("Ich liefere den terminlichen Nachweis. Die rechtliche Bewertung bleibt bei Ihrer Rechtsanwältin oder Ihrem Rechtsanwalt.",
          "I provide the time-related evidence. The legal assessment stays with your lawyer.",
          "Ben zamana ilişkin kanıtı sunarım. Hukuki değerlendirme avukatınıza aittir.")),
    ]
    pr_html = "".join(f"<article>{t('h3', a)}{t('p', b)}</article>" for a, b in principles)

    cards = [
        ("bericht-terminplan.html",
         ("Terminplan-Gesundheitsbericht", "Schedule health report", "İş programı sağlık raporu"),
         ("DCMA-14 für Baseline und Fortschreibung – mit den Befunden, die in einem Streit zählen.",
          "DCMA 14 for the baseline and an update – with the findings that matter in a dispute.",
          "Baz program ve güncelleme için DCMA-14 – uyuşmazlıkta önemli olan bulgularla.")),
        ("bericht-windows.html",
         ("Windows-Analyse", "Windows analysis", "Windows analizi"),
         ("Drei Monatsfenster, Fortschritts- und Revisionseffekt getrennt, Verschiebung des kritischen Wegs.",
          "Three monthly windows, progress and revision effects separated, critical path movement.",
          "Üç aylık pencere, ilerleme ve revizyon etkileri ayrı, kritik yolun kayması.")),
        ("bericht-claim-check.html",
         ("Claim-Check", "Claim check", "Claim kontrolü"),
         ("Die einseitige Ersteinschätzung – am Beispiel.",
          "The one-page first view – shown on an example.",
          "Tek sayfalık ilk değerlendirme – bir örnek üzerinde.")),
    ]
    more = ("Bericht ansehen →", "View report →", "Raporu görün →")
    cards_html = "".join(
        f'<a class="card" href="{href}">{t("h3", a)}{t("p", b)}{t("span", more, cls="more")}</a>'
        for href, a, b in cards)

    courses = [
        (("Primavera P6", "Primavera P6", "Primavera P6"),
         ("Grundlagen, Projektstruktur, Logik, Baselines, Fortschrittsaktualisierung und Reporting.",
          "Foundations, project structure, logic, baselines, progress updating and reporting.",
          "Temeller, proje yapısı, mantık ilişkileri, baz program, ilerleme güncelleme ve raporlama.")),
        (("Planung & Terminsteuerung", "Planning & scheduling", "Planlama ve zaman çizelgeleme"),
         ("Vom Leistungsumfang bis zu einem belastbaren und nachvollziehbaren Terminplan.",
          "From scope to a robust, transparent and usable programme.",
          "Kapsamdan güvenilir, şeffaf ve kullanılabilir bir iş programına.")),
        (("Verzögerungsanalyse & EOT", "Delay analysis & EOT", "Gecikme analizi ve EOT"),
         ("Ereignisse, Nachweise, Kausalität und Auswirkungen auf den Terminplan – bis zur eigenen TIA.",
          "Events, records, causation and schedule impact – up to performing your own TIA.",
          "Olaylar, kayıtlar, nedensellik ve iş programına etkiler – kendi TIA'nızı yapabilecek düzeye kadar.")),
        (("FIDIC und VOB/B in der Terminplanung", "FIDIC and VOB/B in planning", "Planlamada FIDIC ve VOB/B"),
         ("Programm-, Anzeige- und Nachweispflichten und was sie für den Terminplan bedeuten.",
          "Programme, notice and record requirements and what they mean for the schedule.",
          "Program, bildirim ve kayıt yükümlülükleri ve bunların iş programı için anlamı.")),
    ]
    courses_html = "".join(f"<article>{t('h3', a)}{t('p', b)}</article>" for a, b in courses)

    topics = [
        ("Scheduling", ("Baseline-Terminplan / Terminplanprüfung", "Baseline schedule / schedule review", "Baz program / program incelemesi")),
        ("Claim check", ("Claim-Check", "Claim check", "Claim kontrolü")),
        ("Preliminary review", ("Vorprüfung / Verzögerungsanalyse", "Preliminary review / delay analysis", "Ön inceleme / gecikme analizi")),
        ("Narrative report", ("Bauzeitnachtrag / Narrative Report", "Claim narrative / report", "Narrative rapor / süre uzatım talebi")),
        ("Schedule review", ("Terminplanprüfung", "Schedule review", "İş programı incelemesi")),
        ("Training", ("Weiterbildung / Inhouse-Schulung", "Training / in-house course", "Eğitim / kurum içi eğitim")),
        ("Other", ("Sonstige Anfrage", "Other enquiry", "Diğer talep")),
    ]
    opts = "".join(f'<option value="{v}" data-i18n="{p._put(tri)}">{tri[0]}</option>' for v, tri in topics)

    body = f"""    <section class="hero" id="top">
      <div class="container hero-inner">
        <div>
          {t('p', ('Terminplanung · Verzögerungsanalyse · Weiterbildung', 'Planning · Delay analysis · Training', 'Planlama · Gecikme analizi · Eğitim'), cls='kicker')}
          {t('h1', ('Verzögerungen nachvollziehbar machen – vom Terminplan bis zum Nachweis.', 'Making delay traceable – from the schedule to the proof.', 'Gecikmeyi izlenebilir kılmak – iş programından kanıta.'))}
          {t('p', ('Terminplanprüfung, Verzögerungsanalyse und Unterstützung bei Bauzeitnachträgen und EOT-Ansprüchen nach VOB/B, BGB und FIDIC – mit offen gelegter Methode und nachrechenbaren Ergebnissen. Dazu praxisnahe Weiterbildung in Primavera P6.', 'Schedule review, delay analysis and support for extension of time claims under VOB/B, BGB and FIDIC – with a disclosed method and results anyone can recalculate. Plus practical Primavera P6 training.', 'İş programı incelemesi, gecikme analizi ve VOB/B, BGB ile FIDIC kapsamında süre uzatımı taleplerine destek – açık yöntem ve yeniden hesaplanabilir sonuçlarla. Ayrıca uygulamalı Primavera P6 eğitimi.'), cls='lead')}
          <div class="actions"><a class="button primary" href="leistungen.html" data-i18n="{p._put(('Leistungen ansehen', 'View services', 'Hizmetleri inceleyin'))}">Leistungen ansehen</a><a class="button" href="dcma.html" data-i18n="heroTool">Terminplan kostenlos prüfen</a></div>
        </div>
        <aside class="focus-card">
          <p data-i18n="focusTitle">Schwerpunkte</p>
          <ul>{focus}</ul>
        </aside>
      </div>
{TIA}
    </section>

    <section class="section" id="process">
      <div class="container section-grid">
        <div class="section-intro">{t('p', ('So arbeite ich', 'How I work', 'Nasıl çalışıyorum'), cls='kicker')}{t('h2', ('Erst prüfen, dann entscheiden.', 'Check first, then decide.', 'Önce kontrol, sonra karar.'))}{t('p', ('Jeder Schritt hat ein klares Ergebnis. Sie entscheiden nach jedem Schritt, ob es weitergeht.', 'Every step has a clear result. You decide after each step whether to continue.', 'Her adımın net bir sonucu vardır. Her adımdan sonra devam edip etmeyeceğinize siz karar verirsiniz.'))}<div class="actions"><a class="button" href="leistungen.html" data-i18n="{p._put(('Alle Leistungen und Schritte', 'All services and steps', 'Tüm hizmetler ve adımlar'))}">Alle Leistungen und Schritte</a></div></div>
        <ol class="steps">{steps_html}</ol>
      </div>
    </section>

    <section class="section muted" id="principles">
      <div class="container section-grid">
        <div class="section-intro">{t('p', ('Grundsätze', 'Principles', 'İlkeler'), cls='kicker')}{t('h2', ('Ein Nachweis muss der Gegenseite standhalten.', 'Evidence has to withstand the other side.', 'Kanıt karşı tarafa dayanabilmeli.'))}{h('p', ('Wie Preise, Daten und Unabhängigkeit geregelt sind, steht auf <a href="transparenz.html">Preise &amp; Daten</a>.', 'How fees, data and independence are handled is set out under <a href="transparenz.html">Fees &amp; data</a>.', 'Ücret, veri ve bağımsızlığın nasıl ele alındığı <a href="transparenz.html">Ücret ve veri</a> sayfasındadır.'))}</div>
        <div class="principles">{pr_html}</div>
      </div>
    </section>

    <section class="section" id="tools">
      <div class="container section-grid">
        <div class="section-intro"><p class="kicker" data-i18n="toolKicker">Kostenloses Werkzeug</p><h2 data-i18n="toolTitle">DCMA-14-Check für Ihren Terminplan.</h2><p data-i18n="toolLead">Laden Sie einen Primavera-P6-Export (XER) oder eine MS-Project-XML-Datei und erhalten Sie in Sekunden einen Gesundheitsbericht nach den 14 DCMA-Kriterien.</p></div>
        <div>
          <ul class="tool-points">
            <li><strong data-i18n="toolP1t">Lokal im Browser</strong><span data-i18n="toolP1">Ihre Datei wird nicht hochgeladen. Die Auswertung läuft vollständig auf Ihrem Gerät.</span></li>
            <li><strong data-i18n="toolP2t">P6 und MS Project</strong><span data-i18n="toolP2">XER-Export aus Primavera P6 sowie MS-Project-XML (MSPDI).</span></li>
            <li><strong data-i18n="toolP3t">Nachvollziehbar</strong><span data-i18n="toolP3">Jedes Kriterium mit Schwellenwert, Ergebnis und Liste der betroffenen Vorgänge – dazu weitere Prüfungen zu Logik, Fortschreibung und kritischem Pfad, als Excel-Bericht zum Herunterladen.</span></li>
          </ul>
          <div class="actions"><a class="button primary" href="dcma.html" data-i18n="toolCta">Zum DCMA-Check</a></div>
        </div>
      </div>
    </section>

    <section class="section muted" id="samples">
      <div class="container">
        <div class="section-intro">{t('p', ('Beispielberichte', 'Sample reports', 'Örnek raporlar'), cls='kicker')}{t('h2', ('So sehen die Ergebnisse aus.', 'This is what the results look like.', 'Sonuçlar böyle görünür.'))}{t('p', ('Alle drei Berichte beruhen auf demselben fiktiven Projekt: einer Baseline und drei Monatsfortschreibungen.', 'All three reports use the same fictitious project: one baseline and three monthly updates.', 'Üç rapor da aynı kurgusal projeye dayanır: bir baz program ve üç aylık güncelleme.'))}</div>
        <div class="cards">{cards_html}</div>
      </div>
    </section>

    <section class="section" id="training">
      <div class="container section-grid">
        <div class="section-intro"><p class="kicker" data-i18n="trainingKicker">Weiterbildung</p><h2 data-i18n="trainingTitle">Praxisnahes Wissen für Planung und Terminsteuerung.</h2><p data-i18n="trainingLead">Für Einzelpersonen, kleine Gruppen und Unternehmen – online, vor Ort oder als Inhouse-Schulung. Geübt wird an Beispielprojekten.</p></div>
        <div class="item-list">{courses_html}</div>
      </div>
    </section>

    <section class="section muted" id="profile">
      <div class="container profile-grid">
        <div><p class="kicker" data-i18n="profileKicker">Profil</p><h2>Dincer Kose</h2></div>
        <div class="profile-copy">{t('p', ('Seit über 25 Jahren arbeite ich als Terminplaner und Projektsteuerer auf Großprojekten in der Türkei, im Nahen Osten und in Deutschland: Hochhäuser, Wohnanlagen, Büro- und Gewerbebauten, Straßen- und Infrastrukturprojekte, eine Metro, eine Marina, Industrieanlagen, Kläranlagen und Energie-Infrastruktur. Auf mehreren dieser Projekte habe ich Planung und Kostencontrolling geleitet und Baseline-Terminpläne bis zur Freigabe durch den Auftraggeber erstellt.', 'For more than 25 years I have worked as a planner and project controls professional on major projects in Türkiye, the Middle East and Germany: high-rise buildings, residential developments, office and commercial buildings, road and infrastructure works, a metro line, a marina, industrial facilities, wastewater treatment plants and energy infrastructure. On several of these projects I led planning and cost control and prepared baseline schedules through to client approval.', '25 yılı aşkın süredir planlamacı ve proje kontrol uzmanı olarak Türkiye, Orta Doğu ve Almanya\'da büyük projelerde çalışıyorum: yüksek binalar, konut projeleri, ofis ve ticari binalar, yol ve altyapı işleri, metro, marina, endüstriyel tesisler, atık su arıtma tesisleri ve enerji altyapısı. Bu projelerin birçoğunda planlama ve maliyet kontrolünü yönettim, baz programları işveren onayına kadar hazırladım.'))}{t('p', ('Mein Schwerpunkt liegt auf belastbaren Terminplänen, der Prüfung von Fortschreibungen und dem Nachweis von Verzögerungen.', 'My focus is robust programmes, the review of schedule updates and proving delay.', 'Odak noktam güvenilir iş programları, güncellemelerin incelenmesi ve gecikmenin kanıtlanmasıdır.'))}{t('p', ('Weiterbildung', 'Training', 'Eğitimler'), cls='kicker')}<ul class="cert-list">{''.join(t('li', x) for x in [('International Construction Contracts and Claims Management – ITU, 2025', 'International Construction Contracts and Claims Management – ITU, 2025', 'International Construction Contracts and Claims Management – ITU, 2025'), ('TILOS – Weg-Zeit-Planung, 2024', 'TILOS – time-location planning, 2024', 'TILOS – zaman-mesafe planlaması, 2024'), ('4D-5D BIM – NIKA, 2021', '4D-5D BIM – NIKA, 2021', '4D-5D BIM – NIKA, 2021'), ('Contracts, Delays and Claims with Primavera P6 – CEM Solutions, 2020', 'Contracts, Delays and Claims with Primavera P6 – CEM Solutions, 2020', 'Contracts, Delays and Claims with Primavera P6 – CEM Solutions, 2020'), ('Time Impact Analysis (SCL/AACE) with Primavera, 2020', 'Time Impact Analysis (SCL/AACE) with Primavera, 2020', 'Time Impact Analysis (SCL/AACE) with Primavera, 2020')])}</ul></div>
      </div>
    </section>

    <section class="section contact" id="contact">
      <div class="container section-grid">
        <div class="section-intro"><p class="kicker" data-i18n="contactKicker">Kontakt</p>{t('h2', ('Kurze Anfrage genügt.', 'A short enquiry is enough.', 'Kısa bir talep yeterli.'))}{t('p', ('Beschreiben Sie in wenigen Sätzen Projekt, Vertragsart und Frage. Vor jeder Durchsicht von Unterlagen prüfe ich mögliche Interessenkonflikte.', 'Describe the project, contract type and question in a few sentences. Before I look at any documents, I check for conflicts of interest.', 'Projeyi, sözleşme türünü ve sorunuzu birkaç cümleyle anlatın. Herhangi bir belgeye bakmadan önce olası çıkar çatışmalarını kontrol ederim.'))}<p class="direct-mail"><span data-i18n="directMail">Direkt per E-Mail:</span> <a href="mailto:info@dincerkose.com">info@dincerkose.com</a></p></div>
        <form class="contact-form" data-form novalidate>
          <div class="field-row"><label><span data-i18n="nameLabel">Name</span><input name="name" type="text" autocomplete="name" required></label><label><span data-i18n="emailLabel">E-Mail</span><input name="email" type="email" autocomplete="email" required></label></div>
          <label><span data-i18n="topicLabel">Thema</span><select name="topic" required><option value="" data-i18n="topicSelect">Bitte auswählen</option>{opts}</select></label>
          <label><span data-i18n="messageLabel">Kurze Nachricht</span><textarea name="message" rows="4" maxlength="1200" required data-i18n-placeholder="messagePlaceholder" placeholder="Bitte nur eine kurze, nicht vertrauliche Beschreibung eingeben."></textarea></label>
          <p class="form-note" data-i18n="confidentiality">Bitte übermitteln Sie bei der ersten Kontaktaufnahme keine vertraulichen oder wirtschaftlich sensiblen Projektinformationen.</p>
          <label class="checkbox"><input type="checkbox" required><span data-i18n="acknowledgement">Ich verstehe, dass durch diese Anfrage noch keine Vereinbarung entsteht.</span></label>
          <button class="button primary" type="submit" data-i18n="submit">Anfrage vorbereiten</button><p class="form-status" role="status" aria-live="polite" data-status></p>
          <p class="fineprint"><span data-i18n="enquiryNotice">Eine Anfrage stellt keine Zusage dar. Anfragen können aus beruflichen, vertraglichen oder terminlichen Gründen abgelehnt werden.</span> <span data-i18n="privacyHint">Hinweise zur Verarbeitung Ihrer Angaben finden Sie in der</span> <a href="datenschutz.html" data-i18n="navPrivacy">Datenschutzerklärung</a>.</p>
        </form>
      </div>
    </section>"""

    write_page(p,
               ("Dincer Kose | Terminplanung, Verzögerungsanalyse & Primavera P6",
                "Dincer Kose | Planning, delay analysis & Primavera P6",
                "Dincer Kose | Planlama, gecikme analizi ve Primavera P6"),
               "Terminplanprüfung, Verzögerungsanalyse und Unterstützung bei Bauzeitnachträgen und EOT nach VOB/B, BGB und FIDIC. Kostenloser DCMA-14-Check und Weiterbildung in Primavera P6.",
               body, current="index.html")

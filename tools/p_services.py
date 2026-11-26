from sitebuild import Page, write_page

FREE = ("Kostenlos", "Free", "Ücretsiz")
FIXED = ("Pauschal", "Fixed fee", "Sabit ücret")
CAPPED = ("Stunden mit Obergrenze", "Hourly, capped", "Saatlik, tavanlı")


def build():
    p = Page("leistungen", "ls")
    t, h = p.t, p.h
    L_GET = ("Sie erhalten", "You receive", "Ne alırsınız")
    L_NEED = ("Benötigt", "Needed from you", "Sizden gereken")
    L_COST = ("Abrechnung", "Fee basis", "Ücretlendirme")

    def step(title, tag, text, get, need, cost):
        tg = t("span", tag, cls="tag") if tag else ""
        return f"""<li><div>
          <h3>{p.span(title)}{tg}</h3>
          {t('p', text)}
          <dl class="facts"><div><dt>{p.span(L_GET)}</dt><dd>{p.span(get)}</dd></div><div><dt>{p.span(L_NEED)}</dt><dd>{p.span(need)}</dd></div><div><dt>{p.span(L_COST)}</dt><dd>{p.span(cost)}</dd></div></dl>
        </div></li>"""

    steps = [
        step(("Terminplan-Check", "Schedule check", "İş programı kontrolü"), FREE,
             ("Sie prüfen Ihren Terminplan selbst mit dem DCMA-Check auf dieser Website – nach den 14 DCMA-Kriterien und weiteren Prüfungen zu Logik, Fortschreibung und kritischem Weg.",
              "You check your schedule yourself with the DCMA check on this website – against the 14 DCMA criteria plus further checks on logic, updating and the critical path.",
              "İş programınızı bu sitedeki DCMA kontrolüyle kendiniz incelersiniz – 14 DCMA kriteri ve mantık, güncelleme ile kritik yol üzerine ek kontroller."),
             ("Bericht im Browser und als Excel-Datei", "Report in the browser and as an Excel file", "Tarayıcıda ve Excel dosyası olarak rapor"),
             ("XER- oder MS-Project-XML-Datei", "XER or MS Project XML file", "XER ya da MS Project XML dosyası"),
             ("Kostenlos, ohne Upload", "Free, no upload", "Ücretsiz, yükleme yok")),
        step(("Claim-Check", "Claim check", "Claim kontrolü"), FREE,
             ("Eine einseitige Ersteinschätzung, ob die terminliche Datenlage einen Anspruch trägt: tragfähig, gemischt oder schwach – mit Begründung und den Lücken, die zu schließen wären.",
              "A one-page first view of whether the schedule records support a claim: strong, mixed or weak – with reasons and the gaps to close.",
              "Zamana ilişkin kayıtların bir talebi destekleyip desteklemediğine dair tek sayfalık ilk değerlendirme: güçlü, karışık ya da zayıf – gerekçeleri ve kapatılması gereken eksiklerle."),
             ("Einseitige Ersteinschätzung", "One-page first view", "Tek sayfalık ilk değerlendirme"),
             ("Baseline, Fortschreibungen, kurze Ereignisbeschreibung", "Baseline, updates, short event description", "Baz program, güncellemeler, kısa olay açıklaması"),
             ("Kostenlos, nach Konfliktprüfung", "Free, after a conflict check", "Ücretsiz, çıkar çatışması kontrolünden sonra")),
        step(("Vorprüfung", "Preliminary review", "Ön inceleme"), FIXED,
             ("Ich prüfe Datenlage und Vertragsgrundlagen – etwa Behinderungsanzeigen nach § 6 Abs. 1 VOB/B oder Mitteilungen nach Klausel 20.2 FIDIC – und empfehle die passende Methode. Sie erhalten eine klare Empfehlung, ob und wie es weitergeht, mit Kostenrahmen.",
              "I review the records and the contractual basis – for example notices of hindrance under § 6(1) VOB/B or notices under FIDIC Sub-Clause 20.2 – and recommend the right method. You receive a clear recommendation whether and how to proceed, with a fee estimate.",
              "Kayıtları ve sözleşme dayanağını incelerim – örneğin VOB/B § 6 (1) kapsamındaki engel bildirimleri ya da FIDIC 20.2 bildirimleri – ve uygun yöntemi öneririm. Devam edilip edilmeyeceğine ve nasıl edileceğine dair, ücret çerçevesiyle birlikte net bir öneri alırsınız."),
             ("Memo mit Empfehlung und Kostenrahmen", "Memo with recommendation and fee estimate", "Öneri ve ücret çerçevesi içeren not"),
             ("Terminpläne, Schriftverkehr, Vertrag (Auszüge)", "Schedules, correspondence, contract (extracts)", "İş programları, yazışmalar, sözleşme (ilgili kısımlar)"),
             ("Pauschal, vorab vereinbart", "Fixed fee, agreed in advance", "Önceden kararlaştırılan sabit ücret")),
        step(("Verzögerungsanalyse", "Delay analysis", "Gecikme analizi"), CAPPED,
             ("Analyse nach anerkannten Methoden: Time Impact Analysis, Windows- bzw. Fortschreibungsanalyse, As-planned vs. As-built oder Collapsed As-built. Jede Verzögerung wird vom Ereignis über die Behinderung bis zur Wirkung auf den kritischen Weg nachgewiesen.",
              "Analysis using recognised methods: time impact analysis, windows analysis, as-planned vs. as-built or collapsed as-built. Each delay is traced from the event through the hindrance to its effect on the critical path.",
              "Kabul görmüş yöntemlerle analiz: Time Impact Analysis, Windows (güncelleme) analizi, As-planned vs. As-built ya da Collapsed As-built. Her gecikme olaydan engele ve kritik yola etkisine kadar kanıtlanır."),
             ("Analysebericht mit Anlagen und Rechendateien", "Analysis report with appendices and calculation files", "Ekleri ve hesap dosyalarıyla analiz raporu"),
             ("Alle Fortschreibungen, Bautagesberichte, Schriftverkehr", "All updates, daily reports, correspondence", "Tüm güncellemeler, günlük raporlar, yazışmalar"),
             ("Stundensatz mit schriftlicher Obergrenze", "Hourly rate with a written cap", "Yazılı üst sınırlı saatlik ücret")),
        step(("Bauzeitnachtrag und Narrative Report", "Claim narrative and report", "Süre uzatım talebi ve narrative rapor"), CAPPED,
             ("Die bauablaufbezogene Darstellung für einen Bauzeitnachtrag nach VOB/B und BGB oder der Narrative Report für einen EOT-Anspruch nach FIDIC: Chronologie, Ereignisregister, Nachweise, Anlagenverzeichnis – auf Deutsch, Englisch oder Türkisch.",
              "The event-by-event account of the works required for claims under German law (VOB/B, BGB), or the narrative for an extension of time claim under FIDIC: chronology, event register, evidence, list of appendices – in German, English or Turkish.",
              "VOB/B ve BGB kapsamındaki bir süre uzatım talebi için iş akışına dayalı anlatım ya da FIDIC kapsamındaki bir EOT talebi için narrative rapor: kronoloji, olay listesi, kanıtlar, ek listesi – Almanca, İngilizce ya da Türkçe."),
             ("Einreichfähiger Bericht", "Report ready for submission", "Sunulmaya hazır rapor"),
             ("Ergebnisse der Analyse, Ihre Unterlagen", "Analysis results, your records", "Analiz sonuçları, kayıtlarınız"),
             ("Stundensatz mit schriftlicher Obergrenze", "Hourly rate with a written cap", "Yazılı üst sınırlı saatlik ücret")),
        step(("Belastbarkeitsprüfung", "Robustness review", "Dayanıklılık testi"), CAPPED,
             ("Eine fertige Analyse – eigene oder fremde – wird aus Sicht der Gegenseite geprüft: Wo würde ein Gegengutachter ansetzen, welche Behauptung ist nicht belegt, welche Zahl lässt sich nicht nachrechnen?",
              "A finished analysis – your own or someone else's – is reviewed from the other side's point of view: where would an opposing expert attack, which statement is unsupported, which figure cannot be recalculated?",
              "Hazır bir analiz – sizin ya da başkasının – karşı tarafın gözüyle incelenir: Karşı bilirkişi nereden saldırır, hangi iddia kanıtsız, hangi rakam yeniden hesaplanamıyor?"),
             ("Internes Memo mit Angriffspunkten und Empfehlungen", "Internal memo with points of attack and recommendations", "Saldırı noktaları ve öneriler içeren iç not"),
             ("Analyse oder Gutachten mit Quelldateien", "Analysis or report with source files", "Kaynak dosyalarıyla analiz ya da rapor"),
             ("Pauschal oder Stunden mit Obergrenze", "Fixed fee or hourly, capped", "Sabit ya da tavanlı saatlik ücret")),
        step(("Prüfung monatlicher Fortschreibungen", "Review of monthly updates", "Aylık güncellemelerin incelenmesi"), CAPPED,
             ("Laufende Prüfung der Terminplanfortschreibungen – für Auftraggeber oder Auftragnehmer: Datenstichtag, Fortschritt, Logikänderungen, Bewegung des kritischen Wegs und der Meilensteine, als kurzer Monatsbericht.",
              "Ongoing review of schedule updates – for employers or contractors: data date, progress, logic changes, movement of the critical path and milestones, as a short monthly report.",
              "İş programı güncellemelerinin düzenli incelenmesi – işveren ya da yüklenici için: veri tarihi, ilerleme, mantık değişiklikleri, kritik yol ve kilometre taşlarının hareketi, kısa aylık rapor olarak."),
             ("Monatsbericht", "Monthly report", "Aylık rapor"),
             ("Jede Fortschreibung als XER/XML", "Each update as XER/XML", "Her güncelleme XER/XML olarak"),
             ("Pauschal je Monat", "Fixed monthly fee", "Aylık sabit ücret")),
        step(("Begleitung im Streitfall", "Support in disputes", "Uyuşmazlıkta destek"), CAPPED,
             ("Privatgutachten zu terminlichen Fragen und Unterstützung Ihrer Kanzlei in Verhandlung, Schlichtung, Adjudikation oder Schiedsverfahren.",
              "Party-appointed expert reports on time-related questions and support for your lawyers in negotiation, conciliation, adjudication or arbitration.",
              "Zamana ilişkin konularda taraf bilirkişi raporu ve müzakere, uzlaştırma, adjudikasyon ya da tahkimde hukuk büronuza destek."),
             ("Gutachten, Stellungnahmen, Präsentation der Analyse", "Expert report, responses, presentation of the analysis", "Rapor, görüş yazıları, analizin sunumu"),
             ("Nach Vorprüfung", "After a preliminary review", "Ön incelemeden sonra"),
             ("Stundensatz mit schriftlicher Obergrenze", "Hourly rate with a written cap", "Yazılı üst sınırlı saatlik ücret")),
    ]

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
         ("Primavera P6 und MS Project. Nachrechnungen mit einem offenen, versionierten Berechnungskern (cpp-cpm-engine, MIT-Lizenz), damit jedes Ergebnis reproduzierbar ist.",
          "Primavera P6 and MS Project. Recalculations with an open, versioned calculation engine (cpp-cpm-engine, MIT licence), so every result can be reproduced.",
          "Primavera P6 ve MS Project. Her sonucun yeniden üretilebilmesi için açık ve sürümlü bir hesaplama motoruyla (cpp-cpm-engine, MIT lisansı) kontrol hesapları.")),
    ]
    methods_html = "".join(f"<article>{t('h3', a)}{t('p', b)}</article>" for a, b in methods)

    body = f"""    <section class="page-hero">
      <div class="container">
        {t('p', ('Leistungen', 'Services', 'Hizmetler'), cls='kicker')}
        {t('h1', ('Leistungen und Ablauf', 'Services and process', 'Hizmetler ve süreç'))}
        {t('p', ('Jeder Auftrag beginnt klein: erst prüfen, dann entscheiden. Vor jedem Schritt wissen Sie, was er kostet und was am Ende vorliegt.', 'Every engagement starts small: check first, then decide. Before each step you know what it costs and what you will have at the end.', 'Her iş küçük başlar: önce kontrol, sonra karar. Her adımdan önce maliyetini ve sonunda elinize ne geçeceğini bilirsiniz.'), cls='lead')}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <ol class="steps from-zero">{''.join(steps)}</ol>
        <div class="note-box">{h('p', ('<strong>Keine Rechtsberatung.</strong> Ich liefere die terminliche Analyse und deren Darstellung. Ob und in welcher Höhe ein Anspruch rechtlich besteht, beurteilt Ihre Rechtsanwältin oder Ihr Rechtsanwalt; mit Ihrer Kanzlei arbeite ich gern zusammen.', '<strong>No legal advice.</strong> I provide the time-related analysis and its presentation. Whether a claim exists in law, and in what amount, is for your lawyer to assess; I am happy to work alongside your legal team.', '<strong>Hukuki danışmanlık değildir.</strong> Ben zamana ilişkin analizi ve sunumunu hazırlarım. Bir talebin hukuken var olup olmadığını ve tutarını avukatınız değerlendirir; hukuk büronuzla birlikte çalışmaktan memnuniyet duyarım.'))}</div>
      </div>
    </section>

    <section class="section muted">
      <div class="container section-grid">
        <div class="section-intro">{t('p', ('Grundlagen', 'Basis', 'Dayanaklar'), cls='kicker')}{t('h2', ('Anerkannte Methoden, nachrechenbare Ergebnisse.', 'Recognised methods, results you can recalculate.', 'Kabul görmüş yöntemler, yeniden hesaplanabilir sonuçlar.'))}{h('p', ('Wie die Ergebnisse aussehen, zeigen die <a href="beispiele.html">Beispielberichte</a>.', 'The <a href="beispiele.html">sample reports</a> show what the results look like.', 'Sonuçların nasıl göründüğünü <a href="beispiele.html">örnek raporlar</a> gösterir.'))}</div>
        <div class="principles">{methods_html}</div>
      </div>
    </section>

    <section class="section">
      <div class="container section-grid">
        <div class="section-intro">{t('h2', ('Einen Schritt anfragen', 'Ask for a step', 'Bir adım talep edin'))}{t('p', ('Am einfachsten beginnen Sie mit dem kostenlosen Claim-Check. Eine kurze, nicht vertrauliche Beschreibung genügt.', 'The easiest start is the free claim check. A short, non-confidential description is enough.', 'En kolay başlangıç ücretsiz claim kontrolüdür. Kısa ve gizli bilgi içermeyen bir açıklama yeterli.'))}</div>
        <div class="actions"><a class="button primary" href="index.html#contact" data-i18n="{p._put(('Anfrage stellen', 'Send an enquiry', 'Talep gönderin'))}">Anfrage stellen</a><a class="button" href="transparenz.html" data-i18n="{p._put(('Preise & Daten', 'Fees & data', 'Ücret ve veri'))}">Preise &amp; Daten</a></div>
      </div>
    </section>"""

    write_page(p, ("Leistungen | Dincer Kose", "Services | Dincer Kose", "Hizmetler | Dincer Kose"),
               "Terminplan-Check, Claim-Check, Vorprüfung, Verzögerungsanalyse, Bauzeitnachtrag und Narrative Report, Belastbarkeitsprüfung, Prüfung monatlicher Fortschreibungen.",
               body, current="leistungen.html")

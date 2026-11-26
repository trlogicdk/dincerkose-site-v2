from sitebuild import Page, write_page, num, pct

FICT = ("Fiktives Beispiel – kein reales Projekt, keine realen Beteiligten.",
        "Fictitious example – not a real project, no real parties.",
        "Kurgusal örnek – gerçek bir proje ya da gerçek taraflar değildir.")
PROJECT = ("Musterprojekt Wohnanlage Lindenhof (fiktiv)", "Sample project Lindenhof residential (fictitious)", "Örnek proje Lindenhof konut sitesi (kurgusal)")
BACK = ("← Alle Beispielberichte", "← All sample reports", "← Tüm örnek raporlar")

# activity names follow the pattern: verb + building element / trade + location
ACT = {
    "V-1-5": ("Baugrube ausheben – Haus 1", "Excavate pit – Building 1", "Temel kazısını yap – Blok 1"),
    "V-1-20": ("Stahlbetonfundamente herstellen – Haus 1", "Construct RC foundations – Building 1", "Betonarme temelleri yap – Blok 1"),
    "V-1-30": ("Stützen EG betonieren – Haus 1", "Cast ground-floor columns – Building 1", "Zemin kat kolonlarını dök – Blok 1"),
    "V-1-40": ("Mauerwerk unter Bodenplatte herstellen – Haus 1", "Build masonry below slab – Building 1", "Döşeme altı duvarını ör – Blok 1"),
    "V-1-50": ("Abdichtung Fundamente aufbringen – Haus 1", "Apply foundation waterproofing – Building 1", "Temel yalıtımını uygula – Blok 1"),
    "V-1-60": ("Verfüllung unter Bodenplatte einbauen – Haus 1", "Place backfill below slab – Building 1", "Döşeme altı dolgusunu yap – Blok 1"),
    "V-2-280": ("Baugrube ausheben – Haus 2", "Excavate pit – Building 2", "Temel kazısını yap – Blok 2"),
    "V-3-280": ("Baugrube ausheben – Haus 3", "Excavate pit – Building 3", "Temel kazısını yap – Blok 3"),
    "A1200": ("Baustelle einrichten – Gesamtprojekt", "Mobilise site – whole project", "Şantiyeyi kur – tüm proje"),
    "A1210": ("Baustelle räumen – Gesamtprojekt", "Demobilise site – whole project", "Şantiyeyi boşalt – tüm proje"),
    "A1240": ("Projekt übergeben – Gesamtprojekt", "Hand over project – whole project", "Projeyi teslim et – tüm proje"),
}


def meta(p, items):
    out = "".join(f"<div><dt>{p.span(k)}</dt><dd>{p.span(v)}</dd></div>" for k, v in items)
    return f'<dl class="report-meta">{out}</dl>'


def hero(p, kicker, title, lead):
    t = p.t
    return f"""    <section class="page-hero">
      <div class="container">
        <a class="back-link" href="beispiele.html" data-i18n="{p._put(BACK)}">{BACK[0]}</a>
        {t('p', kicker, cls='kicker')}
        {t('h1', title)}
        {t('p', lead, cls='lead')}
        {t('p', FICT, cls='fictional')}
      </div>
    </section>"""


# ---------------------------------------------------------------- hub
def build_hub():
    p = Page("beispiele", "bs")
    t, h = p.t, p.h
    more = ("Bericht ansehen →", "View report →", "Raporu görün →")
    cards = [
        ("bericht-terminplan.html", ("Terminplan-Gesundheitsbericht", "Schedule health report", "İş programı sağlık raporu"),
         ("Die 14 DCMA-Kriterien für die Baseline und die dritte Fortschreibung – und fünf Befunde, die in einem Streit zählen.",
          "The 14 DCMA criteria for the baseline and the third update – and five findings that matter in a dispute.",
          "Baz program ve üçüncü güncelleme için 14 DCMA kriteri – ve uyuşmazlıkta önemli olan beş bulgu.")),
        ("bericht-windows.html", ("Windows-Analyse", "Windows analysis", "Windows analizi"),
         ("Drei Monatsfenster: Wann ist die Verzögerung entstanden, durch welche Vorgänge, und war es Fortschritt oder Umplanung?",
          "Three monthly windows: when did the delay arise, through which activities, and was it progress or re-planning?",
          "Üç aylık pencere: Gecikme ne zaman, hangi aktiviteler yüzünden oluştu; ilerleme mi, yeniden planlama mı?")),
        ("bericht-claim-check.html", ("Claim-Check", "Claim check", "Claim kontrolü"),
         ("Die kostenlose Ersteinschätzung auf einer Seite: Ergebnis „gemischt“ – mit Begründung und den fehlenden Nachweisen.",
          "The free first view on one page: result “mixed” – with reasons and the missing evidence.",
          "Tek sayfada ücretsiz ilk değerlendirme: sonuç “karışık” – gerekçeleri ve eksik kanıtlarla.")),
    ]
    cards_html = "".join(f'<a class="card" href="{u}">{t("h3", a)}{t("p", b)}{t("span", more, cls="more")}</a>' for u, a, b in cards)
    facts = meta(p, [
        (("Projekt", "Project", "Proje"), PROJECT),
        (("Umfang", "Scope", "Kapsam"), ("3 Wohngebäude, 96 Vorgänge", "3 residential buildings, 96 activities", "3 konut binası, 96 aktivite")),
        (("Terminpläne", "Schedules", "İş programları"), ("Baseline + 3 Monatsfortschreibungen", "Baseline + 3 monthly updates", "Baz program + 3 aylık güncelleme")),
        (("Vertragstermin", "Contract completion", "Sözleşme bitişi"), ("11.11.2027", "11.11.2027", "11.11.2027")),
    ])
    body = f"""    <section class="page-hero">
      <div class="container">
        {t('p', ('Beispielberichte', 'Sample reports', 'Örnek raporlar'), cls='kicker')}
        {t('h1', ('So sehen die Ergebnisse aus.', 'This is what the results look like.', 'Sonuçlar böyle görünür.'))}
        {t('p', ('Drei Berichte zu demselben fiktiven Projekt. Die Zahlen sind mit denselben Werkzeugen berechnet wie in einem echten Auftrag – nur das Projekt ist erfunden.', 'Three reports on the same fictitious project. The figures were calculated with the same tools as in a real engagement – only the project is invented.', 'Aynı kurgusal proje üzerine üç rapor. Rakamlar gerçek bir işteki araçlarla hesaplandı – yalnızca proje uydurmadır.'), cls='lead')}
        {facts}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cards">{cards_html}</div>
        <div class="note-box">{t('p', ('In den Terminplänen stecken absichtlich typische Fehler – etwa Istdaten in der Zukunft oder ein Vertragstermin, der in der Baseline fehlt. Die Berichte zeigen, wie solche Fehler auffallen und was sie für einen Anspruch bedeuten.', 'The schedules deliberately contain typical errors – such as actual dates in the future or a contract date missing from the baseline. The reports show how such errors are caught and what they mean for a claim.', 'İş programlarında bilerek tipik hatalar var – örneğin gelecekte tarihli gerçekleşmeler ya da baz programda olmayan bir sözleşme tarihi. Raporlar bu hataların nasıl yakalandığını ve bir talep için ne anlama geldiğini gösterir.'))}</div>
      </div>
    </section>"""
    write_page(p, ("Beispielberichte | Dincer Kose", "Sample reports | Dincer Kose", "Örnek raporlar | Dincer Kose"),
               "Drei Beispielberichte an einem fiktiven Projekt: Terminplan-Gesundheitsbericht, Windows-Analyse und Claim-Check.",
               body, current="beispiele.html")


# ---------------------------------------------------------------- health report
def build_health():
    p = Page("bericht-terminplan", "bt")
    t, h = p.t, p.h
    PASS = ("erfüllt", "pass", "uygun")
    WARN = ("Hinweis", "warning", "uyarı")
    FAIL = ("kritisch", "critical", "kritik")
    NA = ("nicht bewertet", "not assessed", "değerlendirilmedi")
    st = {"p": (PASS, "pass"), "w": (WARN, "warn"), "f": (FAIL, "fail"), "n": (NA, "na")}
    # criterion, threshold, baseline value, update 3 value, status BL, status U3
    rows = [
        (("01 Logik (fehlende Vorgänger/Nachfolger)", "01 Logic (missing links)", "01 Mantık (eksik bağlantı)"), ("≤ 5 %", "≤ 5%", "≤ %5"), pct(15.6), pct(14.8), "w", "w"),
        (("02 Negative Zeitabstände (Leads)", "02 Leads", "02 Negatif gecikmeler (lead)"), ("0", "0", "0"), ("0", "0", "0"), ("0", "0", "0"), "p", "p"),
        (("03 Positive Zeitabstände (Lags)", "03 Lags", "03 Pozitif gecikmeler (lag)"), ("≤ 5 %", "≤ 5%", "≤ %5"), pct(13.2), pct(13.2), "w", "w"),
        (("04 Anteil Ende-Anfang-Beziehungen", "04 Finish-to-start share", "04 Bitiş-başlangıç oranı"), ("≥ 90 %", "≥ 90%", "≥ %90"), pct(93.9), pct(93.9), "p", "p"),
        (("05 Harte Einschränkungen", "05 Hard constraints", "05 Katı kısıtlar"), ("≤ 5 %", "≤ 5%", "≤ %5"), pct(0.0), pct(0.0), "p", "p"),
        (("06 Hohe Gesamtpufferzeit (> 44 AT)", "06 High float (> 44 wd)", "06 Yüksek bolluk (> 44 iş günü)"), ("≤ 5 %", "≤ 5%", "≤ %5"), pct(46.9), pct(42.0), "w", "w"),
        (("07 Negative Gesamtpufferzeit", "07 Negative float", "07 Negatif bolluk"), ("0", "0", "0"), ("0", "0", "0"), ("37", "37", "37"), "p", "f"),
        (("08 Lange Dauern (> 44 AT)", "08 High duration (> 44 wd)", "08 Uzun süre (> 44 iş günü)"), ("≤ 5 %", "≤ 5%", "≤ %5"), pct(0.0), pct(0.0), "p", "p"),
        (("09 Ungültige Termine", "09 Invalid dates", "09 Geçersiz tarihler"), ("0", "0", "0"), ("0", "0", "0"), ("1", "1", "1"), "p", "f"),
        (("10 Ressourcen zugeordnet", "10 Resources assigned", "10 Kaynak atanmış"), ("≥ 80 %", "≥ 80%", "≥ %80"), pct(81.2), pct(81.2), "p", "p"),
        (("11 Verpasste Vorgänge", "11 Missed tasks", "11 Kaçırılan aktiviteler"), ("≤ 5 %", "≤ 5%", "≤ %5"), ("–", "–", "–"), pct(46.7), "n", "w"),
        (("12 Test des kritischen Wegs", "12 Critical path test", "12 Kritik yol testi"), ("–", "–", "–"), ("–", "–", "–"), ("–", "–", "–"), "n", "n"),
        (("13 CPLI", "13 CPLI", "13 CPLI"), ("≥ 0,95", "≥ 0.95", "≥ 0,95"), num(1.00, 2), num(0.90, 2), "p", "f"),
        (("14 BEI", "14 BEI", "14 BEI"), ("≥ 0,95", "≥ 0.95", "≥ 0,95"), ("–", "–", "–"), num(0.93, 2), "n", "w"),
    ]
    head = "".join(t("th", x, attrs=(' class="num"' if i in (1, 2, 4) else "")) for i, x in enumerate([
        ("Kriterium", "Criterion", "Kriter"), ("Schwelle", "Threshold", "Eşik"), ("Baseline", "Baseline", "Baz program"),
        ("", "", ""), ("Fortschreibung 3", "Update 3", "Güncelleme 3"), ("", "", "")]))
    body_rows = ""
    for name, thr, bl, u3, sb, su in rows:
        body_rows += "<tr>" + t("td", name) + t("td", thr, cls="num") + t("td", bl, cls="num") \
            + f'<td>{t("span", st[sb][0], cls="chip " + st[sb][1])}</td>' + t("td", u3, cls="num") \
            + f'<td>{t("span", st[su][0], cls="chip " + st[su][1])}</td></tr>'

    findings = [
        (("Die Baseline verfehlt den Vertragstermin schon am ersten Tag.", "The baseline misses the contract date on day one.", "Baz program sözleşme tarihini ilk günden kaçırıyor."),
         ("Geplante Übergabe 27.11.2027, Vertragstermin 11.11.2027 – 15,2 Arbeitstage später. Der Vertragstermin ist in der Baseline nicht hinterlegt; erst ab Fortschreibung 1 zeigt der Plan negative Pufferzeit. Wer mit dieser Baseline eine Verzögerung nachweisen will, muss diese 15,2 Tage zuerst erklären.",
          "Planned handover 27.11.2027, contract date 11.11.2027 – 15.2 working days later. The contract date is not entered in the baseline; negative float only appears from update 1. Anyone using this baseline to prove delay must first explain these 15.2 days.",
          "Planlanan teslim 27.11.2027, sözleşme tarihi 11.11.2027 – 15,2 iş günü sonra. Sözleşme tarihi baz programa girilmemiş; negatif bolluk ancak 1. güncellemeden itibaren görünüyor. Bu baz programla gecikme kanıtlamak isteyen önce bu 15,2 günü açıklamak zorunda.")),
        (("15 offene Enden (15,6 %).", "15 open ends (15.6%).", "15 açık uç (%15,6)."),
         ("Diese Vorgänge haben keinen Nachfolger. Verzögern sie sich, wirkt das im Terminplan auf nichts – auch dann nicht, wenn es auf der Baustelle sehr wohl Folgen hätte.",
          "These activities have no successor. If they slip, the schedule shows no effect – even where there would be one on site.",
          "Bu aktivitelerin ardılı yok. Gecikseler de iş programında hiçbir şeyi etkilemezler – sahada etkisi olsa bile.")),
        (("Interne Audits hängen an Zeitabständen bis 3.120 Stunden.", "Internal audits hang on lags of up to 3,120 hours.", "İç denetimler 3.120 saate varan lag'lere bağlı."),
         ("Drei Audit-Vorgänge sind mit Zeitabständen von 480 bis 3.120 Stunden an „Baustelle einrichten – Gesamtprojekt“ gekoppelt. Solche Zeitabstände ersetzen Logik durch Kalenderzeit; die Gegenseite wird fragen, wofür sie stehen.",
          "Three audit activities are tied to “Mobilise site – whole project” by lags of 480 to 3,120 hours. Lags like these replace logic with calendar time; the other side will ask what they represent.",
          "Üç denetim aktivitesi “Şantiyeyi kur – tüm proje” aktivitesine 480 ile 3.120 saat arası lag'lerle bağlı. Bu tür lag'ler mantığın yerine takvim süresini koyar; karşı taraf bunların neyi temsil ettiğini soracaktır.")),
        (("Istdaten in der Zukunft.", "Actual dates in the future.", "Gelecek tarihli gerçekleşmeler."),
         ("„Baustelle räumen – Gesamtprojekt“ ist in allen Fortschreibungen als abgeschlossen gemeldet – mit Ist-Terminen im November 2027, also nach dem Datenstichtag. Kein Einfluss auf das Ende, aber ein Glaubwürdigkeitsproblem für jeden Bericht, der auf diesen Daten aufbaut.",
          "“Demobilise site – whole project” is reported complete in every update – with actual dates in November 2027, after the data date. No effect on completion, but a credibility problem for any report built on these data.",
          "“Şantiyeyi boşalt – tüm proje” her güncellemede tamamlanmış görünüyor – Kasım 2027 tarihli gerçekleşmelerle, yani veri tarihinden sonra. Bitişe etkisi yok, ama bu verilere dayanan her rapor için bir güvenilirlik sorunu.")),
        (("Fortschreibung 1 lässt sich nicht nachrechnen.", "Update 1 cannot be recalculated.", "1. güncelleme yeniden hesaplanamıyor."),
         ("Die in der Datei gespeicherten Termine entstehen nicht aus ihren eigenen Eingaben: 83 Vorgänge liegen genau 30 Tage, 3 Vorgänge 60 Tage später als die Nachrechnung. Die Datei wurde offenbar nach der letzten Terminberechnung verändert. Für die Analyse wurden die nachgerechneten Termine verwendet.",
          "The dates stored in the file do not follow from its own inputs: 83 activities are exactly 30 days and 3 activities 60 days later than the recalculation. The file was apparently changed after it was last scheduled. The analysis uses the recalculated dates.",
          "Dosyada kayıtlı tarihler kendi girdilerinden üretilemiyor: 83 aktivite tam 30 gün, 3 aktivite 60 gün yeniden hesaplamadan sonra. Dosya son hesaplamadan sonra değiştirilmiş görünüyor. Analizde yeniden hesaplanan tarihler kullanıldı.")),
    ]
    find_html = "".join(f"<li>{t('strong', a)} {t('span', b)}</li>" for a, b in findings)

    body = hero(p, ("Beispielbericht 1", "Sample report 1", "Örnek rapor 1"),
                ("Terminplan-Gesundheitsbericht", "Schedule health report", "İş programı sağlık raporu"),
                ("Ist der Terminplan als Grundlage für einen Nachweis tauglich? Prüfung der Baseline und der dritten Fortschreibung nach den 14 DCMA-Kriterien.",
                 "Is the schedule fit to serve as the basis of proof? Review of the baseline and the third update against the 14 DCMA criteria.",
                 "İş programı bir kanıtın dayanağı olmaya uygun mu? Baz program ve üçüncü güncellemenin 14 DCMA kriterine göre incelenmesi.")) + f"""
    <section class="section">
      <div class="container prose">
        {meta(p, [(("Projekt", "Project", "Proje"), PROJECT),
                  (("Datenstichtage", "Data dates", "Veri tarihleri"), ("01.09.2026 (Baseline), 31.12.2026 (F3)", "01.09.2026 (baseline), 31.12.2026 (U3)", "01.09.2026 (baz), 31.12.2026 (G3)")),
                  (("Vorgänge", "Activities", "Aktiviteler"), ("96 (davon 81 offen in F3)", "96 (81 open in U3)", "96 (G3'te 81 açık)")),
                  (("Prüfrahmen", "Framework", "Çerçeve"), ("DCMA 14-Point Assessment", "DCMA 14-Point Assessment", "DCMA 14-Point Assessment"))])}
        {t('h2', ('Ergebnis in einem Satz', 'Result in one sentence', 'Tek cümlede sonuç'))}
        {t('p', ('Die Baseline ist formal ordentlich, trägt aber zwei Schwächen in jede spätere Analyse: Sie endet schon 15,2 Arbeitstage nach dem Vertragstermin, und zu viele Vorgänge hängen an offenen Enden oder Zeitabständen statt an Logik.', 'The baseline is formally sound but carries two weaknesses into any later analysis: it already finishes 15.2 working days after the contract date, and too many activities rely on open ends or lags instead of logic.', 'Baz program biçimsel olarak düzgün, ama sonraki her analize iki zayıflık taşıyor: Daha baştan sözleşme tarihinden 15,2 iş günü sonra bitiyor ve çok fazla aktivite mantık yerine açık uçlara ya da lag\'lere dayanıyor.'))}
        {t('h2', ('Die 14 Kriterien', 'The 14 criteria', '14 kriter'))}
      </div>
      <div class="container"><div class="table-wrap"><table class="data-table"><thead><tr>{head}</tr></thead><tbody>{body_rows}</tbody></table></div>
      {t('p', ('Kriterium 12 wurde in diesem Lauf nicht bewertet. Kriterium 11 und 14 sind für eine Baseline ohne Fortschritt nicht anwendbar.', 'Criterion 12 was not assessed in this run. Criteria 11 and 14 do not apply to a baseline without progress.', 'Kriter 12 bu çalışmada değerlendirilmedi. Kriter 11 ve 14 ilerlemesi olmayan bir baz program için uygulanamaz.'), cls='fineprint')}</div>
      <div class="container prose">
        {t('h2', ('Fünf Befunde, die in einem Streit zählen', 'Five findings that matter in a dispute', 'Uyuşmazlıkta önemli olan beş bulgu'))}
        <ol>{find_html}</ol>
        {t('h2', ('Empfehlung', 'Recommendation', 'Öneri'))}
        {t('p', ('Vor jeder Verzögerungsanalyse: offene Enden schließen oder begründen, die Audit-Zeitabstände durch Logik ersetzen, den Vertragstermin als Meilenstein mit Einschränkung hinterlegen und die Istdaten der Räumung korrigieren. Fortschreibung 1 sollte neu berechnet und neu exportiert werden.', 'Before any delay analysis: close or justify the open ends, replace the audit lags with logic, enter the contract date as a constrained milestone and correct the demobilisation actuals. Update 1 should be rescheduled and exported again.', 'Herhangi bir gecikme analizinden önce: açık uçları kapatın ya da gerekçelendirin, denetim lag\'lerini mantıkla değiştirin, sözleşme tarihini kısıtlı bir kilometre taşı olarak girin ve şantiye boşaltma gerçekleşmelerini düzeltin. 1. güncelleme yeniden hesaplanıp yeniden dışa aktarılmalı.'))}
        <div class="note-box">{t('p', ('Nachrechnung: Berechnungskern cpp-cpm-engine v2.10.13; DCMA-Auswertung mit cpp-critical-path-validator. Die Termine der Baseline sowie der Fortschreibungen 2 und 3 stimmen für alle offenen Vorgänge auf die Minute mit Primavera P6 überein.', 'Recalculation: cpp-cpm-engine v2.10.13; DCMA evaluation with cpp-critical-path-validator. For every open activity, the dates of the baseline and of updates 2 and 3 match Primavera P6 to the minute.', 'Yeniden hesaplama: cpp-cpm-engine v2.10.13; DCMA değerlendirmesi cpp-critical-path-validator ile. Baz program ile 2. ve 3. güncellemenin tüm açık aktivitelerinde tarihler Primavera P6 ile dakikası dakikasına aynı.'))}</div>
      </div>
    </section>"""
    write_page(p, ("Terminplan-Gesundheitsbericht (Beispiel) | Dincer Kose", "Schedule health report (sample) | Dincer Kose", "İş programı sağlık raporu (örnek) | Dincer Kose"),
               "Beispielbericht an einem fiktiven Projekt: DCMA-14-Prüfung von Baseline und Fortschreibung mit Befunden und Empfehlung.",
               body, current="beispiele.html")


# ---------------------------------------------------------------- windows report
def build_windows():
    p = Page("bericht-windows", "bw")
    t, h = p.t, p.h

    snap_head = "".join(t("th", x, attrs=(' class="num"' if i >= 2 else "")) for i, x in enumerate([
        ("Terminplan", "Schedule", "Program"), ("Datenstichtag", "Data date", "Veri tarihi"),
        ("Prognose Übergabe", "Forecast handover", "Tahmini teslim"), ("Verzug ggü. Vertragstermin (AT)", "Delay vs. contract date (wd)", "Sözleşmeye göre gecikme (iş günü)")]))
    snaps = [
        (("Baseline", "Baseline", "Baz program"), "01.09.2026", "27.11.2027", num(15.2), True),
        (("Fortschreibung 1", "Update 1", "Güncelleme 1"), "31.10.2026", "27.11.2027", num(15.2), False),
        (("Fortschreibung 2", "Update 2", "Güncelleme 2"), "30.11.2026", "18.12.2027", num(37.0), False),
        (("Fortschreibung 3", "Update 3", "Güncelleme 3"), "31.12.2026", "15.12.2027", num(34.0), False),
    ]
    snap_rows = "".join("<tr>" + t("td", a) + f"<td class=\"num\">{dd}</td><td class=\"num\">{fin}</td>" + t("td", d, cls="num") + "</tr>"
                        for a, dd, fin, d, _ in snaps)

    win_head = "".join(t("th", x, attrs=(' class="num"' if i >= 1 else "")) for i, x in enumerate([
        ("Fenster", "Window", "Pencere"), ("Fortschrittseffekt (AT)", "Progress effect (wd)", "İlerleme etkisi (iş günü)"),
        ("Revisionseffekt (AT)", "Revision effect (wd)", "Revizyon etkisi (iş günü)"), ("Summe (AT)", "Total (wd)", "Toplam (iş günü)")]))
    wins = [
        (("Okt. 2026 (Baseline → F1)", "Oct 2026 (baseline → U1)", "Eki 2026 (baz → G1)"), num(0.0), num(0.0), num(0.0)),
        (("Nov. 2026 (F1 → F2)", "Nov 2026 (U1 → U2)", "Kas 2026 (G1 → G2)"), ("+21,8", "+21.8", "+21,8"), num(0.0), ("+21,8", "+21.8", "+21,8")),
        (("Dez. 2026 (F2 → F3)", "Dec 2026 (U2 → U3)", "Ara 2026 (G2 → G3)"), ("−3,0", "−3.0", "−3,0"), num(0.0), ("−3,0", "−3.0", "−3,0")),
    ]
    win_rows = "".join("<tr>" + t("td", a) + t("td", b, cls="num") + t("td", c, cls="num") + t("td", d, cls="num") + "</tr>" for a, b, c, d in wins)
    win_rows += '<tr class="total">' + t("td", ("Gesamt", "Total", "Toplam")) + t("td", ("+18,8", "+18.8", "+18,8"), cls="num") + t("td", num(0.0), cls="num") + t("td", ("+18,8", "+18.8", "+18,8"), cls="num") + "</tr>"

    drv_head = "".join(t("th", x) for x in [
        ("Fenster", "Window", "Pencere"), ("Vorgang", "Activity", "Aktivite"), ("Prognose vorher", "Previous forecast", "Önceki tahmin"),
        ("Ist / neue Prognose", "Actual / new forecast", "Gerçekleşen / yeni tahmin"), ("Abweichung (KT)", "Variance (cd)", "Sapma (takvim günü)")])
    drivers = [
        (("Nov.", "Nov", "Kas"), "V-1-20", ("Ende 04.11.2026", "finish 04.11.2026", "bitiş 04.11.2026"), ("Ende 22.11.2026", "finish 22.11.2026", "bitiş 22.11.2026"), "+18"),
        (("Nov.", "Nov", "Kas"), "V-1-30", ("Beginn 05.11.2026", "start 05.11.2026", "başlangıç 05.11.2026"), ("Beginn 26.11.2026", "start 26.11.2026", "başlangıç 26.11.2026"), "+21"),
        (("Dez.", "Dec", "Ara"), "V-1-40", ("Ende 23.12.2026", "finish 23.12.2026", "bitiş 23.12.2026"), ("Ende 20.12.2026", "finish 20.12.2026", "bitiş 20.12.2026"), "−3"),
        (("Dez.", "Dec", "Ara"), "V-1-50", ("Ende 27.12.2026", "finish 27.12.2026", "bitiş 27.12.2026"), ("Ende 23.12.2026", "finish 23.12.2026", "bitiş 23.12.2026"), "−4"),
        (("Dez.", "Dec", "Ara"), "V-1-60", ("Ende 03.01.2027", "finish 03.01.2027", "bitiş 03.01.2027"), ("Ende 31.12.2026", "finish 31.12.2026", "bitiş 31.12.2026"), "−3"),
    ]
    drv_rows = "".join("<tr>" + t("td", w) + f'<td><span class="code">{c}</span> {p.span(ACT[c])}</td>' + t("td", a) + t("td", b) + f'<td class="num">{d}</td></tr>'
                       for w, c, a, b, d in drivers)

    # bar chart: delay vs contract date per snapshot (working days); 0–40 wd over 560 px
    bars = ""
    labels = [("Baseline", "Baseline", "Baz program"), ("Fortschreibung 1", "Update 1", "Güncelleme 1"), ("Fortschreibung 2", "Update 2", "Güncelleme 2"), ("Fortschreibung 3", "Update 3", "Güncelleme 3")]
    vals = [15.2, 15.2, 37.0, 34.0]
    for i, (lab, v) in enumerate(zip(labels, vals)):
        y = 20 + i * 46
        w = v / 40 * 560
        k = p._put(lab)
        vk = p._put(num(v))
        bars += (f'<text x="0" y="{y + 19}" class="lbl" data-i18n="{k}">{lab[0]}</text>'
                 f'<rect x="170" y="{y + 4}" width="{w:.1f}" height="22" fill="#b64f2c" opacity="{0.55 if i < 2 else 1}"/>'
                 f'<text x="{170 + w + 8:.1f}" y="{y + 19}" class="acc" data-i18n="{vk}">{num(v)[0]}</text>')
    axis = "".join(f'<line x1="{170 + x / 40 * 560:.1f}" y1="14" x2="{170 + x / 40 * 560:.1f}" y2="200" stroke="#dfe3e1"/><text x="{170 + x / 40 * 560:.1f}" y="216" text-anchor="middle">{x}</text>' for x in (0, 10, 20, 30, 40))
    chart_label = ("Verzug der Prognose gegenüber dem Vertragstermin 11.11.2027, in Arbeitstagen", "Forecast delay against the contract date 11.11.2027, in working days", "Tahminin 11.11.2027 sözleşme tarihine göre gecikmesi, iş günü")
    chart = f"""<figure class="chart"><svg viewBox="0 0 800 224" role="img" aria-label="{chart_label[0]}">{axis}{bars}</svg>{t('figcaption', chart_label)}</figure>"""

    body = hero(p, ("Beispielbericht 2", "Sample report 2", "Örnek rapor 2"),
                ("Windows-Analyse", "Windows analysis", "Windows analizi"),
                ("Wann ist die Verzögerung entstanden, durch welche Vorgänge – und lag es am Baufortschritt oder an Änderungen des Terminplans?",
                 "When did the delay arise, through which activities – and was it down to progress on site or to changes in the schedule?",
                 "Gecikme ne zaman, hangi aktiviteler yüzünden oluştu – sahadaki ilerleme mi, yoksa iş programındaki değişiklikler mi?")) + f"""
    <section class="section">
      <div class="container prose">
        {meta(p, [(("Projekt", "Project", "Proje"), PROJECT),
                  (("Methode", "Method", "Yöntem"), ("Fortschreibungsanalyse mit Zwischenschritt (AACE 29R-03, MIP 3.4)", "Windows analysis with half-step (AACE 29R-03, MIP 3.4)", "Ara adımlı güncelleme analizi (AACE 29R-03, MIP 3.4)")),
                  (("Fenster", "Windows", "Pencereler"), ("3 Monate (Okt.–Dez. 2026)", "3 months (Oct–Dec 2026)", "3 ay (Eki–Ara 2026)")),
                  (("Vertragstermin", "Contract completion", "Sözleşme bitişi"), ("11.11.2027", "11.11.2027", "11.11.2027"))])}
        {t('h2', ('Ergebnis', 'Result', 'Sonuç'))}
        {t('p', ('Die Übergabe hat sich in drei Monaten um 18,8 Arbeitstage verschoben. Der gesamte Verzug ist im November entstanden und geht vollständig auf den Baufortschritt zurück – der Terminplan selbst wurde zwischen den Fortschreibungen nicht verändert. Im Dezember wurden 3 Arbeitstage aufgeholt.', 'Handover moved by 18.8 working days in three months. All of the delay arose in November and is entirely due to progress on site – the schedule itself was not changed between updates. In December, 3 working days were recovered.', 'Teslim üç ayda 18,8 iş günü kaydı. Gecikmenin tamamı Kasım\'da oluştu ve tamamen sahadaki ilerlemeden kaynaklanıyor – güncellemeler arasında iş programının kendisi değiştirilmedi. Aralık\'ta 3 iş günü telafi edildi.'))}
        {chart}
        {t('p', ('Schon die Baseline endet 15,2 Arbeitstage nach dem Vertragstermin. Für einen Anspruch zählt nur die Verschiebung danach – hier 18,8 Arbeitstage.', 'The baseline itself already finishes 15.2 working days after the contract date. For a claim, only the movement after that counts – here 18.8 working days.', 'Baz programın kendisi zaten sözleşme tarihinden 15,2 iş günü sonra bitiyor. Bir talep için yalnızca ondan sonraki kayma önemlidir – burada 18,8 iş günü.'), cls='fineprint')}
        {t('h2', ('Terminpläne', 'Schedules', 'Programlar'))}
        <div class="table-wrap"><table class="data-table"><thead><tr>{snap_head}</tr></thead><tbody>{snap_rows}</tbody></table></div>
        {t('h2', ('Fenster: Fortschritt oder Umplanung?', 'Windows: progress or re-planning?', 'Pencereler: ilerleme mi, yeniden planlama mı?'))}
        {t('p', ('Für jedes Fenster wird ein Zwischenschritt berechnet: der alte Terminplan mit dem neuen Fortschritt und dem neuen Datenstichtag. Der Unterschied zum alten Plan ist der Fortschrittseffekt, der Rest bis zur neuen Fortschreibung ist der Revisionseffekt.', 'For each window, a half-step is calculated: the old schedule with the new progress and the new data date. The difference from the old schedule is the progress effect; the rest up to the new update is the revision effect.', 'Her pencere için bir ara adım hesaplanır: eski iş programı, yeni ilerleme ve yeni veri tarihiyle. Eski programdan fark ilerleme etkisidir; yeni güncellemeye kadar kalan kısım revizyon etkisidir.'))}
        <div class="table-wrap"><table class="data-table"><thead><tr>{win_head}</tr></thead><tbody>{win_rows}</tbody></table></div>
        {t('h2', ('Welche Vorgänge die Verschiebung verursacht haben', 'Which activities caused the movement', 'Kaymaya hangi aktiviteler neden oldu'))}
        <div class="table-wrap"><table class="data-table"><thead><tr>{drv_head}</tr></thead><tbody>{drv_rows}</tbody></table></div>
        {t('p', ('Im November dauerten die Fundamente von Haus 1 deutlich länger als prognostiziert, und die Stützen des Erdgeschosses begannen erst am 26.11., drei Tage nach deren Ende. Beide Vorgänge lagen auf dem kritischen Weg.', 'In November, the foundations of building 1 took much longer than forecast, and the ground-floor columns started only on 26.11, three days after they finished. Both activities were on the critical path.', 'Kasım\'da Blok 1 temelleri tahminden çok daha uzun sürdü ve zemin kat kolonları ancak 26.11\'de, temeller bittikten üç gün sonra başladı. İki aktivite de kritik yol üzerindeydi.'))}
        {t('h2', ('Wie sich der kritische Weg bewegt hat', 'How the critical path moved', 'Kritik yol nasıl hareket etti'))}
        {t('p', ('In der Baseline führt der kritische Weg durch Haus 1. In Fortschreibung 1 sah Haus 1 schneller aus als geplant; der kritische Weg sprang deshalb auf die Baugruben von Haus 2 und 3, die mit festen Zeitabständen von 640 Stunden an die Baugrube von Haus 1 gekoppelt sind. Diese Zeitabstände hielten die Übergabe im Oktober unverändert. Ab Fortschreibung 2 führt der kritische Weg wieder durch Haus 1.', 'In the baseline, the critical path runs through building 1. In update 1, building 1 looked faster than planned, so the critical path jumped to the excavations of buildings 2 and 3, which are tied to the building 1 excavation by fixed lags of 640 hours. These lags kept handover unchanged in October. From update 2, the critical path runs through building 1 again.', 'Baz programda kritik yol Blok 1\'den geçiyor. 1. güncellemede Blok 1 plandan hızlı göründüğü için kritik yol, Blok 1 kazısına 640 saatlik sabit lag\'lerle bağlı olan Blok 2 ve 3 kazılarına atladı. Bu lag\'ler Ekim\'de teslim tarihini sabit tuttu. 2. güncellemeden itibaren kritik yol yeniden Blok 1\'den geçiyor.'))}
        {t('h2', ('Was diese Analyse nicht sagt', 'What this analysis does not say', 'Bu analiz neyi söylemez'))}
        {t('p', ('Wer die 21,8 Arbeitstage im November zu verantworten hat, lässt sich aus den Terminplänen allein nicht ableiten. Dafür braucht es die Ereignisse und ihre Nachweise – Behinderungsanzeigen, Bautagesberichte, Schriftverkehr. Wie eine solche Zuordnung beginnt, zeigt der Claim-Check.', 'Who is responsible for the 21.8 working days in November cannot be derived from the schedules alone. That requires the events and their evidence – notices, daily reports, correspondence. The claim check shows how such an allocation starts.', 'Kasım\'daki 21,8 iş gününden kimin sorumlu olduğu yalnızca iş programlarından çıkarılamaz. Bunun için olaylar ve kanıtları gerekir – bildirimler, günlük raporlar, yazışmalar. Böyle bir dağılımın nasıl başladığını claim kontrolü gösteriyor.'))}
        <div class="note-box">{t('p', ('Nachrechnung: Berechnungskern cpp-cpm-engine v2.10.13. Arbeitstage nach dem Projektkalender (7-Tage-Woche, 8 Stunden, 41 Feiertage). Fortschreibung 1 wurde nachgerechnet, weil die gespeicherten Termine nicht reproduzierbar waren (siehe Gesundheitsbericht).', 'Recalculation: cpp-cpm-engine v2.10.13. Working days per the project calendar (7-day week, 8 hours, 41 holidays). Update 1 was recalculated because its stored dates could not be reproduced (see health report).', 'Yeniden hesaplama: cpp-cpm-engine v2.10.13. İş günleri proje takvimine göre (haftada 7 gün, 8 saat, 41 tatil). Kayıtlı tarihleri yeniden üretilemediği için 1. güncelleme yeniden hesaplandı (bkz. sağlık raporu).'))}</div>
      </div>
    </section>"""
    write_page(p, ("Windows-Analyse (Beispiel) | Dincer Kose", "Windows analysis (sample) | Dincer Kose", "Windows analizi (örnek) | Dincer Kose"),
               "Beispielbericht an einem fiktiven Projekt: Fortschreibungsanalyse über drei Monatsfenster mit Fortschritts- und Revisionseffekt.",
               body, current="beispiele.html")


# ---------------------------------------------------------------- claim check
def build_claim():
    p = Page("bericht-claim-check", "bc")
    t, h = p.t, p.h
    ev_head = "".join(t("th", x) for x in [("Nr.", "No.", "No"), ("Ereignis (fiktiv)", "Event (fictitious)", "Olay (kurgusal)"), ("Sphäre", "Risk sphere", "Sorumluluk alanı"), ("Nachweis", "Evidence", "Kanıt"), ("Einschätzung", "Assessment", "Değerlendirme")])
    evs = [
        ("E-01", ("Bewehrungspläne der Fundamente Haus 1 erst am 17.11.2026 freigegeben (vorgesehen: 28.10.2026)", "Reinforcement drawings for the building 1 foundations released only on 17.11.2026 (due: 28.10.2026)", "Blok 1 temellerinin donatı çizimleri ancak 17.11.2026'da onaylandı (öngörülen: 28.10.2026)"),
         ("Auftraggeber", "Employer", "İşveren"),
         ("Behinderungsanzeige vom 05.11.2026, Freigabevermerk", "Notice of hindrance dated 05.11.2026, release note", "05.11.2026 tarihli engel bildirimi, onay notu"),
         ("trägt", "supported", "destekleniyor"), "pass"),
        ("E-02", ("Schalungskolonne vom 09. bis 20.11.2026 von zwei auf eine reduziert", "Formwork crew reduced from two to one from 09 to 20.11.2026", "Kalıp ekibi 09–20.11.2026 arasında ikiden bire düşürüldü"),
         ("Auftragnehmer", "Contractor", "Yüklenici"),
         ("Bautagesberichte", "Daily reports", "Günlük raporlar"),
         ("gegenläufig", "against the claim", "talebin aleyhine"), "fail"),
        ("E-03", ("Stützen EG erst drei Tage nach Ende der Fundamente begonnen", "Ground-floor columns started three days after the foundations finished", "Zemin kat kolonları temeller bittikten üç gün sonra başladı"),
         ("ungeklärt", "unclear", "belirsiz"),
         ("keiner", "none", "yok"),
         ("offen", "open", "açık"), "warn"),
    ]
    ev_rows = "".join(f'<tr><td class="code">{n}</td>' + t("td", a) + t("td", b) + t("td", c) + f'<td>{t("span", d, cls="chip " + cl)}</td></tr>' for n, a, b, c, d, cl in evs)

    checks = [
        (("Terminliche Wirkung belegt?", "Time effect shown?", "Zamana etkisi gösterildi mi?"),
         ("Ja. Die Windows-Analyse zeigt +21,8 Arbeitstage im November, entstanden auf dem kritischen Weg in Haus 1.", "Yes. The windows analysis shows +21.8 working days in November, arising on the critical path in building 1.", "Evet. Windows analizi Kasım'da Blok 1'deki kritik yolda oluşan +21,8 iş günü gösteriyor.")),
        (("Anzeige rechtzeitig und schriftlich?", "Notice in time and in writing?", "Bildirim zamanında ve yazılı mı?"),
         ("Vorhanden (05.11.2026). Ob sie inhaltlich genügt, ist rechtlich zu bewerten.", "Present (05.11.2026). Whether its content is sufficient is a legal question.", "Mevcut (05.11.2026). İçeriğinin yeterli olup olmadığı hukuki bir sorudur.")),
        (("Gleichzeitige eigene Verzögerung?", "Concurrent own delay?", "Eşzamanlı kendi gecikmesi?"),
         ("Ja. E-02 fällt in denselben Zeitraum und betrifft dieselben Vorgänge.", "Yes. E-02 falls in the same period and affects the same activities.", "Evet. E-02 aynı döneme denk geliyor ve aynı aktiviteleri etkiliyor.")),
        (("Baseline als Grundlage tragfähig?", "Baseline fit as a basis?", "Baz program dayanak olarak uygun mu?"),
         ("Mit Einschränkung: Sie verfehlt den Vertragstermin bereits um 15,2 Arbeitstage und hat 15 offene Enden.", "With reservations: it already misses the contract date by 15.2 working days and has 15 open ends.", "Çekinceyle: Sözleşme tarihini zaten 15,2 iş günü kaçırıyor ve 15 açık ucu var.")),
    ]
    chk_html = "".join(f"<article>{t('h3', a)}{t('p', b)}</article>" for a, b in checks)

    body = hero(p, ("Beispielbericht 3", "Sample report 3", "Örnek rapor 3"),
                ("Claim-Check", "Claim check", "Claim kontrolü"),
                ("Die kostenlose Ersteinschätzung: Trägt die terminliche Datenlage einen Anspruch auf Bauzeitverlängerung für die Verzögerung im November 2026?",
                 "The free first view: do the schedule records support an extension of time for the delay in November 2026?",
                 "Ücretsiz ilk değerlendirme: Zamana ilişkin kayıtlar Kasım 2026'daki gecikme için bir süre uzatımı talebini destekliyor mu?")) + f"""
    <section class="section">
      <div class="container prose">
        {meta(p, [(("Projekt", "Project", "Proje"), PROJECT),
                  (("Vertrag", "Contract", "Sözleşme"), ("VOB/B (fiktiv)", "VOB/B (fictitious)", "VOB/B (kurgusal)")),
                  (("Zeitraum", "Period", "Dönem"), ("November 2026", "November 2026", "Kasım 2026")),
                  (("Unterlagen", "Documents", "Belgeler"), ("Baseline, 3 Fortschreibungen, 3 Schreiben", "Baseline, 3 updates, 3 letters", "Baz program, 3 güncelleme, 3 yazı"))])}
        <div class="verdict">{t('b', ('gemischt', 'mixed', 'karışık'))}{t('p', ('Die Verzögerung von 21,8 Arbeitstagen ist terminlich sauber belegt, und es gibt ein vom Auftraggeber zu vertretendes Ereignis mit rechtzeitiger Anzeige. Im selben Zeitraum liegt aber eine eigene Verzögerung des Auftragnehmers auf denselben Vorgängen. Ohne Trennung der beiden Ursachen ist der Anspruch angreifbar.', 'The 21.8 working-day delay is well evidenced in the schedules, and there is an employer-risk event with a timely notice. In the same period, however, there is a contractor delay on the same activities. Unless the two causes are separated, the claim is open to attack.', '21,8 iş günlük gecikme iş programlarında iyi belgelenmiş ve işveren riskinde, zamanında bildirilmiş bir olay var. Ancak aynı dönemde aynı aktivitelerde yüklenicinin kendi gecikmesi de var. İki neden ayrılmadıkça talep saldırıya açık.'))}</div>
        {t('h2', ('Ereignisse im Zeitraum', 'Events in the period', 'Dönemdeki olaylar'))}
      </div>
      <div class="container"><div class="table-wrap"><table class="data-table"><thead><tr>{ev_head}</tr></thead><tbody>{ev_rows}</tbody></table></div></div>
      <div class="container prose">
        {t('h2', ('Vier Prüffragen', 'Four questions', 'Dört soru'))}
        <div class="principles">{chk_html}</div>
        {t('h2', ('Was fehlt', 'What is missing', 'Eksik olanlar'))}
        <ul>{t('li', ('Ab wann die Bewehrungspläne die Arbeit tatsächlich aufgehalten haben – Bautagesberichte 28.10.–17.11.2026 mit Angabe der Tätigkeit an den Fundamenten.', 'When the reinforcement drawings actually held up the work – daily reports 28.10.–17.11.2026 showing the activity on the foundations.', 'Donatı çizimlerinin işi fiilen ne zamandan itibaren durdurduğu – temellerdeki faaliyeti gösteren 28.10.–17.11.2026 günlük raporları.'))}{t('li', ('Grund für die reduzierte Schalungskolonne (E-02) und ob sie ohne E-01 überhaupt kritisch gewesen wäre.', 'The reason for the reduced formwork crew (E-02) and whether it would have been critical without E-01.', 'Kalıp ekibinin azaltılma nedeni (E-02) ve E-01 olmasaydı bunun kritik olup olmayacağı.'))}{t('li', ('Erklärung der drei Tage zwischen Fundamenten und Stützen (E-03).', 'An explanation of the three days between foundations and columns (E-03).', 'Temeller ile kolonlar arasındaki üç günün açıklaması (E-03).'))}</ul>
        {t('h2', ('Empfehlung', 'Recommendation', 'Öneri'))}
        {t('p', ('Vorprüfung mit Fokus auf November 2026: Tagesgenaue Rekonstruktion des Ablaufs an den Fundamenten von Haus 1, um die Wirkung von E-01 und E-02 zu trennen. Erst danach lohnt sich eine vollständige Analyse.', 'Preliminary review focused on November 2026: day-by-day reconstruction of the work on the building 1 foundations, to separate the effects of E-01 and E-02. Only then is a full analysis worthwhile.', 'Kasım 2026\'ya odaklı ön inceleme: E-01 ve E-02\'nin etkilerini ayırmak için Blok 1 temellerindeki işin gün gün yeniden kurulması. Tam bir analiz ancak bundan sonra anlamlı olur.'))}
        <div class="note-box">{t('p', ('Diese Ersteinschätzung ist keine rechtliche Bewertung. Ob und in welcher Höhe ein Anspruch besteht, beurteilt Ihre Rechtsanwältin oder Ihr Rechtsanwalt.', 'This first view is not a legal assessment. Whether a claim exists, and in what amount, is for your lawyer to assess.', 'Bu ilk değerlendirme hukuki bir değerlendirme değildir. Bir talebin var olup olmadığını ve tutarını avukatınız değerlendirir.'))}</div>
      </div>
    </section>"""
    write_page(p, ("Claim-Check (Beispiel) | Dincer Kose", "Claim check (sample) | Dincer Kose", "Claim kontrolü (örnek) | Dincer Kose"),
               "Beispiel einer kostenlosen Ersteinschätzung an einem fiktiven Projekt: Ergebnis gemischt, mit Ereignissen, Prüffragen und Empfehlung.",
               body, current="beispiele.html")


def build():
    build_hub()
    build_health()
    build_windows()
    build_claim()

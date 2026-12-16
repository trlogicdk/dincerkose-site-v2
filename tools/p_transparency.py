from sitebuild import Page, write_page

PH = '<span class="placeholder">{}</span>'

# Richtwerte anzeigen? Für die Vorschau (Abstimmung mit dem Arbeitgeber) bewusst aus.
# Beim Veröffentlichen auf True setzen; die Werte stehen unten in `fees`.
SHOW_PRICES = False


def build():
    p = Page("transparenz", "tr")
    t, h = p.t, p.h

    def row(cells, html=False):
        f = h if html else t
        return "<tr>" + "".join(f("td", c) for c in cells) + "</tr>"

    cols = [("Leistung", "Service", "Hizmet"), ("Abrechnung", "Fee basis", "Ücretlendirme")]
    if SHOW_PRICES:
        cols.append(("Richtwert", "Guide price", "Gösterge ücret"))
    fees_head = "".join(t("th", x) for x in cols)
    E = (PH.format("[● €]"),) * 3
    HR = ("190 € / Std.", "€190 / hour", "190 € / saat")
    HRC = ("190 € / Std., Obergrenze je Auftrag", "€190 / hour, capped per engagement", "190 € / saat, iş başına tavan")
    def eur(de, en): return (de, en, de)
    CAP = ("Stundensatz, Obergrenze je Auftrag", "hourly rate, cap per engagement", "saatlik ücret, iş başına tavan")
    FIX = ("pauschal", "fixed fee", "sabit")
    FC = ("pauschal oder Stunden mit Obergrenze", "fixed fee or hourly, capped", "sabit ya da tavanlı saatlik")
    FREE = ("kostenlos", "free", "ücretsiz")
    D = ("–", "–", "–")
    fees = [
        (("L-01 Baseline-Terminplan", "L-01 Baseline schedule", "L-01 Baz program hazırlama"), ("pauschal, je nach Umfang", "fixed fee, depending on scope", "kapsama göre sabit"), eur("5.000–30.000 €", "€5,000–30,000")),
        (("L-02 Terminplanprüfung", "L-02 Schedule review", "L-02 İş programı incelemesi"), FIX, eur("1.500 €", "€1,500")),
        (("L-03 Prüfung einer Fortschreibung", "L-03 Review of an update", "L-03 Bir güncellemenin incelenmesi"), ("Auswertung kostenlos, Stellungnahme pauschal", "analysis free, written comment fixed", "analiz ücretsiz, yorum sabit"), ("Auswertung kostenlos · Stellungnahme 950 €", "Analysis free · written comment €950", "Analiz ücretsiz · yorum 950 €")),
        (("L-04 Terminrisikoanalyse", "L-04 Schedule risk analysis", "L-04 Zaman riski analizi"), FIX, eur("2.000–6.000 €", "€2,000–6,000")),
        (("L-05 Claim-Check", "L-05 Claim check", "L-05 Claim kontrolü"), ("pauschal, bei Folgeauftrag angerechnet", "fixed, credited against follow-on work", "sabit, devam eden işten düşülür"), eur("300 €", "€300")),
        (("L-06 Vorprüfung", "L-06 Preliminary review", "L-06 Ön inceleme"), FIX, eur("3.000 €", "€3,000")),
        (("L-07 Verzögerungsanalyse", "L-07 Delay analysis", "L-07 Gecikme analizi"), CAP, HR),
        (("L-08 Bauzeitnachtrag, Narrative Report", "L-08 Claim narrative, report", "L-08 Süre uzatım talebi, narrative rapor"), CAP, HR),
        (("L-09 Terminliche Prüfung von Nachträgen", "L-09 Time review of claims received", "L-09 Gelen taleplerin zaman incelemesi"), FC, HRC),
        (("L-10 Belastbarkeitsprüfung", "L-10 Robustness review", "L-10 Dayanıklılık testi"), FC, HRC),
        (("L-11 Privatgutachten, Streitfall", "L-11 Expert reports, disputes", "L-11 Bilirkişi raporu, uyuşmazlık"), CAP, HR),
        (("L-12 Terminplan-Check (DCMA)", "L-12 Schedule check (DCMA)", "L-12 İş programı kontrolü (DCMA)"), FREE, D),
        (("L-13 Schulungen", "L-13 Training courses", "L-13 Eğitimler"), ("Tagessatz, bis 8 Teilnehmende", "day rate, up to 8 participants", "günlük, en fazla 8 katılımcı"), ("1.520 € / Tag", "€1,520 / day", "1.520 € / gün")),
        (("L-14 Team-Befähigung", "L-14 Team enablement", "L-14 Ekip yetkinleştirme"), ("pauschal nach Angebot", "fixed fee by quote", "teklife göre sabit"), ("ab 1.520 € / Tag", "from €1,520 / day", "1.520 € / gün'den")),
    ]
    vat_note = h('p', ('<span class="placeholder">[Hinweis zur Umsatzsteuer prüfen: derzeit Kleinunternehmer nach § 19 UStG – keine Umsatzsteuer ausgewiesen.]</span>', '<span class="placeholder">[Check the VAT note: currently a small business under § 19 UStG – no VAT charged.]</span>', '<span class="placeholder">[KDV notunu kontrol edin: şu an § 19 UStG kapsamında küçük işletme – KDV gösterilmez.]</span>'))
    fees_rows = "".join(row(r if SHOW_PRICES else r[:2], html=True) for r in fees)
    on_request = t('p', ('Richtwerte und ein schriftliches Angebot erhalten Sie auf Anfrage – kostenlos und unverbindlich.', 'Guide prices and a written quote are available on request – free and without obligation.', 'Gösterge ücretleri ve yazılı teklifi talep üzerine, ücretsiz ve bağlayıcı olmadan alırsınız.'))

    data_head = "".join(t("th", x) for x in [("Daten", "Data", "Veri"), ("Wofür", "Purpose", "Amaç"), ("Wo verarbeitet", "Where processed", "Nerede işlenir"), ("Wie lange", "How long", "Ne kadar süre")])
    data = [
        (("Datei im DCMA-Check", "File in the DCMA check", "DCMA kontrolündeki dosya"),
         ("Auswertung", "Analysis", "Analiz"),
         ("nur in Ihrem Browser – keine Übertragung", "only in your browser – nothing is sent", "yalnızca tarayıcınızda – hiçbir şey gönderilmez"),
         ("nicht gespeichert", "not stored", "saklanmaz")),
        (("Kontaktanfrage (E-Mail)", "Enquiry (email)", "İletişim talebi (e-posta)"),
         ("Beantwortung", "Reply", "Yanıt"),
         ("E-Mail-Postfach bei Zoho Mail (Rechenzentrum in der EU)", "Mailbox at Zoho Mail (data centre in the EU)", "Zoho Mail e-posta kutusu (AB'deki veri merkezi)"),
         ("bis zur Erledigung; danach nach gesetzlichen Fristen", "until resolved; then as required by law", "sonuçlanana kadar; sonra yasal sürelere göre")),
        (("Projektunterlagen für Claim-Check", "Documents for a claim check", "Claim kontrolü için belgeler"),
         ("Ersteinschätzung", "First view", "İlk değerlendirme"),
         (PH.format("[festlegen: z. B. verschlüsselter Speicher auf eigenem Gerät]"), PH.format("[decide: e.g. encrypted storage on own device]"), PH.format("[belirleyin: örn. kendi cihazda şifreli depolama]")),
         (PH.format("[festlegen: z. B. Löschung 30 Tage nach Ersteinschätzung]"), PH.format("[decide: e.g. deleted 30 days after the first view]"), PH.format("[belirleyin: örn. ilk değerlendirmeden 30 gün sonra silinir]"))),
        (("Projektunterlagen im Auftrag", "Documents in an engagement", "İş kapsamındaki belgeler"),
         ("Analyse und Bericht", "Analysis and report", "Analiz ve rapor"),
         (PH.format("[festlegen]"), PH.format("[decide]"), PH.format("[belirleyin]")),
         (PH.format("[festlegen: Löschung oder Rückgabe nach Abschluss, Frist]"), PH.format("[decide: deletion or return after completion, period]"), PH.format("[belirleyin: iş bitince silme ya da iade, süre]"))),
        (("Einsatz von KI-Werkzeugen", "Use of AI tools", "Yapay zekâ araçlarının kullanımı"),
         ("Unterstützung bei Auswertung und Text", "Support with analysis and drafting", "Analiz ve metin yazımında destek"),
         (PH.format("[festlegen: Anbieter, Serverstandort, ob nur mit Ihrer schriftlichen Zustimmung und nur anonymisiert]"), PH.format("[decide: provider, server location, whether only with your written consent and anonymised]"), PH.format("[belirleyin: sağlayıcı, sunucu yeri, yalnızca yazılı onayınızla ve anonimleştirilmiş mi]")),
         (PH.format("[festlegen]"), PH.format("[decide]"), PH.format("[belirleyin]"))),
    ]
    data_rows = "".join(row(r, html=True) for r in data)

    body = f"""    <section class="page-hero">
      <div class="container">
        {t('p', ('Transparenz', 'Transparency', 'Şeffaflık'), cls='kicker')}
        {t('h1', ('Preise, Daten, Unabhängigkeit', 'Fees, data, independence', 'Ücret, veri, bağımsızlık'))}
        {t('p', ('Wie abgerechnet wird, wo Ihre Unterlagen bleiben und wie ich Interessenkonflikte ausschließe – bevor Sie mir eine Datei schicken.', 'How fees work, where your documents stay and how I rule out conflicts of interest – before you send me a single file.', 'Nasıl ücretlendirildiği, belgelerinizin nerede kaldığı ve çıkar çatışmasını nasıl önlediğim – bana tek bir dosya göndermeden önce.'), cls='lead')}
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        {t('h2', ('Preise', 'Fees', 'Ücretler'))}
        {t('p', ('Kein Auftrag ohne schriftlichen Umfang und Obergrenze. Wird mehr Aufwand nötig, frage ich vorher – ohne Ihre Zustimmung wird die Obergrenze nicht überschritten.', 'No engagement without a written scope and cap. If more work becomes necessary, I ask first – the cap is never exceeded without your approval.', 'Yazılı kapsam ve üst sınır olmadan iş yok. Daha fazla çalışma gerekirse önce sorarım – onayınız olmadan üst sınır aşılmaz.'))}
        <div class="table-wrap"><table class="data-table"><thead><tr>{fees_head}</tr></thead><tbody>{fees_rows}</tbody></table></div>
        {vat_note if SHOW_PRICES else on_request}

        {t('h2', ('Ihre Daten', 'Your data', 'Verileriniz'))}
        {t('p', ('Grundsatz: so wenig wie möglich, so kurz wie möglich. Auf Wunsch schließe ich vor der Übergabe von Unterlagen eine Vertraulichkeitsvereinbarung und einen Vertrag zur Auftragsverarbeitung.', 'Principle: as little as possible, for as short as possible. On request I sign a confidentiality agreement and a data processing agreement before documents are handed over.', 'İlke: olabildiğince az, olabildiğince kısa süre. İstenirse belgeler teslim edilmeden önce gizlilik sözleşmesi ve veri işleme sözleşmesi imzalarım.'))}
        <div class="table-wrap"><table class="data-table"><thead><tr>{data_head}</tr></thead><tbody>{data_rows}</tbody></table></div>
        {h('p', ('Für die Website selbst gilt die <a href="datenschutz.html">Datenschutzerklärung</a>: keine Cookies, keine Analyse- oder Tracking-Werkzeuge.', 'The website itself is covered by the <a href="datenschutz.html">privacy notice</a>: no cookies, no analytics or tracking tools.', 'Sitenin kendisi için <a href="datenschutz.html">gizlilik bildirimi</a> geçerlidir: çerez yok, analiz ya da izleme aracı yok.'))}

        {t('h2', ('Unabhängigkeit und Konfliktprüfung', 'Independence and conflict check', 'Bağımsızlık ve çıkar çatışması kontrolü'))}
        {t('p', ('Bevor ich Unterlagen öffne, prüfe ich anhand von Projekt und Beteiligten, ob ein Interessenkonflikt besteht. Besteht einer, lehne ich ab und sage Ihnen das – ohne die Unterlagen gelesen zu haben.', 'Before I open any documents, I check the project and the parties for conflicts of interest. If there is one, I decline and tell you so – without having read the documents.', 'Herhangi bir belgeyi açmadan önce proje ve taraflar üzerinden çıkar çatışması olup olmadığını kontrol ederim. Varsa, belgeleri okumadan reddeder ve size bildiririm.'))}
        {t('p', ('Meine Analysen folgen der Datenlage, nicht dem gewünschten Ergebnis. Auch im Auftrag einer Partei gilt: Was sich nicht belegen lässt, steht nicht im Bericht.', 'My analyses follow the records, not the desired outcome. Even when instructed by one party: what cannot be evidenced does not go into the report.', 'Analizlerim istenen sonucu değil kayıtları izler. Bir tarafın talimatıyla çalışırken de geçerlidir: Kanıtlanamayan şey rapora girmez.'))}

        {t('h2', ('Reproduzierbarkeit', 'Reproducibility', 'Yeniden üretilebilirlik'))}
        {t('p', ('Jeder Bericht nennt die Quelldateien mit Prüfsumme (SHA-256), die Datenstichtage, die Methode und die Version des Berechnungskerns. Die Gegenseite kann damit jedes Ergebnis selbst nachrechnen – und ich auch, Jahre später.', 'Every report lists the source files with checksum (SHA-256), the data dates, the method and the version of the calculation engine. The other side can recalculate every result – and so can I, years later.', 'Her rapor kaynak dosyaları sağlama toplamıyla (SHA-256), veri tarihlerini, yöntemi ve hesaplama motorunun sürümünü listeler. Karşı taraf her sonucu kendisi yeniden hesaplayabilir – ben de yıllar sonra.'))}
      </div>
    </section>"""

    write_page(p, ("Preise & Daten | Dincer Kose", "Fees & data | Dincer Kose", "Ücret ve veri | Dincer Kose"),
               "Preise mit schriftlicher Obergrenze, Umgang mit Projektunterlagen, Konfliktprüfung und Reproduzierbarkeit.",
               body, current="transparenz.html")

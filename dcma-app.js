/* DCMA-14 check – user interface. All processing happens locally in the browser. */
(function () {
  'use strict';

  const CRIT = {
    de: {
      1: ['Logik', 'Unvollständige Vorgänge ohne Vorgänger oder Nachfolger'],
      2: ['Leads', 'Beziehungen mit negativem Zeitabstand'],
      3: ['Lags', 'Beziehungen mit positivem Zeitabstand'],
      4: ['Beziehungsarten', 'Anteil Ende-Anfang-Beziehungen (FS)'],
      5: ['Harte Einschränkungen', 'Muss-Termine und „spätestens“-Einschränkungen'],
      6: ['Hohe Pufferzeit', 'Gesamtpuffer > 44 Arbeitstage'],
      7: ['Negative Pufferzeit', 'Gesamtpuffer < 0'],
      8: ['Hohe Dauer', 'Originaldauer > 44 Arbeitstage'],
      9: ['Ungültige Termine', 'Prognose vor bzw. Ist-Termin nach dem Datenstichtag'],
      10: ['Ressourcen', 'Vorgänge ohne Ressourcenzuordnung (informativ)'],
      11: ['Verpasste Vorgänge', 'Laut Baseline fällig, aber verspätet oder nicht beendet'],
      12: ['Critical-Path-Test', 'Reaktion des Endtermins auf eine Testverzögerung'],
      13: ['CPLI', 'Critical Path Length Index (Näherung)'],
      14: ['BEI', 'Baseline Execution Index'],
      B01: ["Offener Start", "Vorgänger vorhanden, aber keiner bestimmt den Anfang (kein FS/SS)"],
      B02: ["Offenes Ende", "Nachfolger vorhanden, aber keiner bindet das Ende (kein FS/FF)"],
      B03: ["Merge-Hotspots", "Vorgänge mit 6 oder mehr Vorgängern (informativ)"],
      B06: ["Zirkuläre Logik", "Vorgänge in einer Logikschleife"],
      B07: ["Doppelte Beziehungen", "Mehrere Beziehungen zwischen demselben Vorgangspaar"],
      B08: ["Start-to-Finish (SF)", "Beziehungen vom Typ SF"],
      B10: ["Logikdichte", "Beziehungen je offenem Vorgang (Richtwert 2–4)"],
      B11: ["Vorgänge ohne Dauer", "Dauer 0, aber kein Meilenstein"],
      B13: ["Weiche Einschränkungen", "SNET, FNET und ALAP (informativ)"],
      B14: ["LOE mit Nachfolgern", "Level-of-Effort-Vorgänge, die andere Vorgänge treiben"],
      C01: ["Außer Reihenfolge", "Begonnen, bevor der Vorgänger es laut Logik zulässt"],
      C02: ["Status inkonsistent", "Status passt nicht zu den Ist-Terminen"],
      C05: ["Nicht neu berechnet (F9)", "Gespeicherte Termine weichen von der Neuberechnung ab"],
      D01: ["Kritischer Pfad ab Datenstichtag", "Beginnt der treibende Pfad am Datenstichtag?"],
      D02: ["Endtermin durch Einschränkung", "Bestimmt eine Einschränkung statt der Logik das Projektende?"],
      D03: ["Anteil kritischer Vorgänge", "Offene Vorgänge mit Gesamtpuffer ≤ 0 (informativ)"],
      E01: ["Baseline-Zuordnung", "Anteil der Vorgänge mit Baseline-Terminen"],
      E02: ["Abweichung Endtermin", "Projektende gegenüber Baseline (Arbeitstage)"],
      E03: ["Terminabweichung je Vorgang", "Ende gegenüber Baseline: verspätete, pünktliche und frühere Vorgänge"],
      E04: ["Dauerabweichung", "Originaldauer gegenüber Baseline-Dauer geändert"],
      E05: ["Abweichung nach PSP/WBS", "In welchem Bereich sich die Verzögerung sammelt"]
    },
    en: {
      1: ['Logic', 'Incomplete activities missing a predecessor or successor'],
      2: ['Leads', 'Relationships with negative lag'],
      3: ['Lags', 'Relationships with positive lag'],
      4: ['Relationship types', 'Share of finish-to-start (FS) relationships'],
      5: ['Hard constraints', 'Mandatory and "no later than" constraints'],
      6: ['High float', 'Total float > 44 working days'],
      7: ['Negative float', 'Total float < 0'],
      8: ['High duration', 'Original duration > 44 working days'],
      9: ['Invalid dates', 'Forecast before or actual after the data date'],
      10: ['Resources', 'Activities without resource assignment (informative)'],
      11: ['Missed tasks', 'Due per baseline but late or not finished'],
      12: ['Critical path test', 'Response of the finish date to a test delay'],
      13: ['CPLI', 'Critical Path Length Index (approximation)'],
      14: ['BEI', 'Baseline Execution Index'],
      B01: ["Open start", "Has predecessors, but none drives the start (no FS/SS)"],
      B02: ["Open finish", "Has successors, but none ties the finish (no FS/FF)"],
      B03: ["Merge hotspots", "Activities with 6 or more predecessors (informative)"],
      B06: ["Circular logic", "Activities in a logic loop"],
      B07: ["Duplicate relationships", "More than one relationship between the same pair"],
      B08: ["Start-to-finish (SF)", "Relationships of type SF"],
      B10: ["Logic density", "Relationships per open activity (guideline 2–4)"],
      B11: ["Zero-duration tasks", "Duration 0 but not a milestone"],
      B13: ["Soft constraints", "SNET, FNET and ALAP (informative)"],
      B14: ["LOE with successors", "Level-of-effort activities driving other work"],
      C01: ["Out of sequence", "Started before its predecessor allows"],
      C02: ["Inconsistent status", "Status does not match the actual dates"],
      C05: ["Not recalculated (F9)", "Stored dates differ from the recalculation"],
      D01: ["Critical path from data date", "Does the driving path start at the data date?"],
      D02: ["Finish set by a constraint", "Does a constraint rather than logic set the finish?"],
      D03: ["Critical share", "Open activities with total float ≤ 0 (informative)"],
      E01: ["Baseline match", "Share of activities with baseline dates"],
      E02: ["Finish variance", "Project finish against baseline (working days)"],
      E03: ["Finish variance by activity", "Finish against baseline: late, on time and early activities"],
      E04: ["Duration variance", "Original duration changed against baseline duration"],
      E05: ["Variance by WBS", "Where the delay accumulates"]
    },
    tr: {
      1: ['Mantık', 'Öncülü veya ardılı olmayan tamamlanmamış aktiviteler'],
      2: ['Lead (negatif gecikme)', 'Negatif gecikmeli ilişkiler'],
      3: ['Lag (pozitif gecikme)', 'Pozitif gecikmeli ilişkiler'],
      4: ['İlişki tipleri', 'Bitiş-Başlangıç (FS) ilişkilerinin oranı'],
      5: ['Katı kısıtlar', 'Zorunlu ve "en geç" kısıtları'],
      6: ['Yüksek bolluk', 'Toplam bolluk > 44 iş günü'],
      7: ['Negatif bolluk', 'Toplam bolluk < 0'],
      8: ['Uzun süre', 'Orijinal süre > 44 iş günü'],
      9: ['Geçersiz tarihler', 'Veri tarihinden önce tahmin veya sonra gerçekleşen tarih'],
      10: ['Kaynaklar', 'Kaynak atanmamış aktiviteler (bilgi amaçlı)'],
      11: ['Kaçırılan aktiviteler', 'Baz programa göre vadesi gelmiş, geç biten veya bitmeyen'],
      12: ['Kritik yol testi', 'Bitiş tarihinin test gecikmesine tepkisi'],
      13: ['CPLI', 'Kritik Yol Uzunluk Endeksi (yaklaşık)'],
      14: ['BEI', 'Baz Program Gerçekleşme Endeksi'],
      B01: ["Açık başlangıç", "Öncülü var ama hiçbiri başlangıcı belirlemiyor (FS/SS yok)"],
      B02: ["Açık bitiş", "Ardılı var ama hiçbiri bitişi bağlamıyor (FS/FF yok)"],
      B03: ["Birleşme noktaları", "6 veya daha fazla öncülü olan aktiviteler (bilgi)"],
      B06: ["Döngüsel mantık", "Mantık döngüsü içindeki aktiviteler"],
      B07: ["Tekrarlanan ilişkiler", "Aynı aktivite çifti arasında birden fazla ilişki"],
      B08: ["Başlangıç-Bitiş (SF)", "SF tipindeki ilişkiler"],
      B10: ["Mantık yoğunluğu", "Açık aktivite başına ilişki (rehber değer 2–4)"],
      B11: ["Süresiz görevler", "Süresi 0 ama kilometre taşı değil"],
      B13: ["Yumuşak kısıtlar", "SNET, FNET ve ALAP (bilgi)"],
      B14: ["Ardıllı LOE", "Başka aktiviteleri süren LOE aktiviteleri"],
      C01: ["Sıra dışı ilerleme", "Öncülü izin vermeden başlamış"],
      C02: ["Tutarsız durum", "Durum gerçekleşen tarihlerle uyuşmuyor"],
      C05: ["Yeniden hesaplanmamış (F9)", "Kayıtlı tarihler yeniden hesaplamadan farklı"],
      D01: ["Kritik yol veri tarihinden", "Sürükleyici yol veri tarihinde mi başlıyor?"],
      D02: ["Bitişi kısıt belirliyor", "Bitişi mantık yerine bir kısıt mı belirliyor?"],
      D03: ["Kritik aktivite oranı", "Toplam bolluğu ≤ 0 olan açık aktiviteler (bilgi)"],
      E01: ["Baz program eşleşmesi", "Baz program tarihi olan aktivitelerin oranı"],
      E02: ["Bitiş sapması", "Proje bitişinin baz programa göre farkı (iş günü)"],
      E03: ["Aktivite bazında bitiş sapması", "Baz programa göre bitiş: geç, zamanında ve erken aktiviteler"],
      E04: ["Süre sapması", "Orijinal süre baz program süresinden farklı"],
      E05: ["WBS bazında sapma", "Gecikmenin hangi bölümde biriktiği"]
    }
  };

  window.I18N_EXTRA = {
    de: {
      e03Note: (c) => `${c.late} später, ${c.onTime} pünktlich, ${c.early} früher als die Baseline. Median ${c.median} AT, größte Verspätung ${c.max} AT (Arbeitstage Mo–Fr).`,
      xSheetVar: "Baseline-Abweichung",
      xSheetWbs: "Abweichung nach WBS",
      xBlStart: "BL Anfang",
      xBlFinish: "BL Ende",
      xVStart: "Abw. Anfang (AT)",
      xVFinish: "Abw. Ende (AT)",
      xBlDur: "BL Dauer (AT)",
      xDur: "Dauer (AT)",
      xVDur: "Abw. Dauer (AT)",
      xN: "Vorgänge",
      xLate: "verspätet",
      xMax: "max. Abw. (AT)",
      xMedian: "Median (AT)",
      dTrendSoon: "Hinweis: Hier wird ein Update mit seiner Baseline verglichen (Kriterien 11, 14, E01, E02). Der Vergleich zweier Updates (Trend: Terminverschiebung, Änderung des kritischen Pfads, Pufferabbau) folgt in Kürze.",
      titleDcma: 'DCMA-14-Check | Dincer Kose',
      dKicker: 'Kostenloses Werkzeug', dTitle: 'DCMA-14-Check für Terminpläne',
      dLead: "Ein schneller, nachvollziehbarer Gesundheitscheck Ihres Terminplans: die 14 DCMA-Kriterien und weitere Prüfungen zu Logik, Fortschreibung, kritischem Pfad und Baseline – mit Excel-Bericht. Für Primavera P6 (XER) und Microsoft Project (XML).",
      dPrivacy: 'Ihre Datei verlässt Ihr Gerät nicht. Die Auswertung erfolgt ausschließlich lokal in Ihrem Browser; es findet keine Übertragung an einen Server statt. Sie können die Seite nach dem Laden sogar offline verwenden.',
      dDrop: 'Datei hierher ziehen oder auswählen', dDropHint: '.xer (Primavera P6) oder .xml (MS Project MSPDI) · optional zusätzlich eine Baseline-Datei',
      dDemo: 'Beispieldatei laden', dDemoHint: 'Fiktive Kläranlage mit absichtlich eingebauten Schwächen.',
      dSelProject: 'Zu prüfendes Projekt / Update', dSelBaseline: 'Baseline für Kriterien 11 und 14 (optional)',
      dNoBaseline: '– keine Baseline –', dFileBaseline: 'Baseline 0 aus der Datei',
      dCsv: 'CSV exportieren', dPrint: 'Drucken / PDF', dClickHint: 'Zeile anklicken, um die betroffenen Vorgänge zu sehen.',
      dColCrit: 'Kriterium', dColCount: 'Anzahl', dColResult: 'Ergebnis', dColThr: 'Schwelle', dColStatus: 'Status',
      dCavTitle: 'Einordnung der Ergebnisse',
      dCav1: 'Die DCMA-Kriterien sind Indikatoren für die technische Qualität eines Terminplans – kein Gütesiegel und keine Aussage zur vertraglichen Angemessenheit oder zu Verantwortlichkeiten für Verzögerungen.',
      dCav2: 'Grundgesamtheit: unvollständige Vorgänge und Meilensteine; LOE- und WBS-Sammelvorgänge sind ausgeschlossen. Start- und Endmeilensteine dürfen ohne Vorgänger bzw. Nachfolger sein.',
      dCav3: '„Hoch“ bedeutet mehr als 44 Arbeitstage. Kriterium 13 (CPLI) ist eine Näherung auf Basis einer 5-Tage-Woche. Kriterium 12 (Critical Path Test) wird lokal mit der quelloffenen CPM-Engine cpp-cpm-engine (MIT, Critical Path Partners) neu berechnet.',
      dCav5: "Die weiteren Prüfungen (Ebenen B–E) setzen die Grundsätze des GAO Schedule Assessment Guide (GAO-16-89G) in messbare Kriterien um. Die GAO nennt keine Zahlenwerte; Schwellen wie „6 Vorgänger“ bei Merge-Hotspots sind Voreinstellungen dieses Werkzeugs.",
      dCav4: 'Kriterien 11 und 14 benötigen eine Baseline. Bei P6 wählen Sie dazu ein Baseline-Projekt aus derselben oder einer zweiten XER-Datei (Zuordnung über die Activity ID); bei MS Project wird die Baseline 0 aus der Datei verwendet.',
      dCta: "Ein DCMA-Ergebnis zeigt, wo genauer hingesehen werden sollte – nicht, warum. Wie man Terminpläne belastbar aufbaut, prüft und Verzögerungen nachvollziehbar analysiert, vermittle ich in praxisnahen Weiterbildungen und Inhouse-Schulungen.",
      dCtaBtn: "Weiterbildung anfragen",
      dDisclaimer: 'Dieses Werkzeug wird unentgeltlich und ohne Gewähr bereitgestellt. Die Ergebnisse sind automatisiert erzeugte Kennzahlen und ersetzen keine fachliche Prüfung. DCMA bezeichnet die Defense Contract Management Agency (USA); dieses Werkzeug steht in keiner Verbindung zu ihr. Primavera ist eine Marke der Oracle Corporation, Microsoft Project eine Marke der Microsoft Corporation.',
      sProject: 'Projekt', sDataDate: 'Datenstichtag', sActs: 'Vorgänge (offen / fertig)', sRels: 'Beziehungen', sFinish: 'Prognose Ende', sFormat: 'Format', sBaseline: 'Baseline', sLoe: 'LOE ausgeschlossen',
      yes: 'ja', no: 'nein',
      scoreText: n => `von ${n} automatisch bewerteten Kriterien erfüllt`,
      st: { pass: 'erfüllt', fail: 'nicht erfüllt', info: 'Info', na: 'n. a.', nobl: 'keine Baseline', manual: 'manuell', running: 'läuft …' },
      thrInfo: 'Info', thrManual: 'manuell',
      dId: 'ID', dName: 'Bezeichnung', dNote: 'Hinweis', dPred: 'Vorgänger', dSucc: 'Nachfolger', dType: 'Art', dLag: 'Abstand',
      noPred: 'kein Vorgänger', noSucc: 'kein Nachfolger',
      more: n => `… und ${n} weitere (vollständig im CSV-Export)`,
      none: 'Keine betroffenen Vorgänge.',
      nobl: "Keine Baseline gefunden. In P6 ist die Baseline ein eigenes Projekt: beim XER-Export Update und Baseline gemeinsam auswählen oder die Baseline als zweite Datei laden. In MS Project wird die Baseline 0 aus der Datei verwendet.",
      manual: 'Nicht automatisiert: Verzögern Sie einen kritischen Vorgang testweise (z. B. um 600 Tage) und prüfen Sie, ob sich der Endtermin entsprechend verschiebt.',
      noResAll: 'Der Terminplan enthält keine Ressourcenzuordnungen – Kriterium ist nur relevant, wenn der Plan ressourcenbelastet sein soll.',
      cpliNote: (a, cpl, tf) => `Bezugsvorgang ${a}: Restlänge ≈ ${cpl} AT, Gesamtpuffer ${tf}.`,
      beiNote: (c, d) => `${c} abgeschlossene Vorgänge / ${d} laut Baseline fällige Vorgänge.`,
      errFormat: 'Dateiformat nicht erkannt. Bitte eine .xer-Datei aus Primavera P6 oder eine MS-Project-XML-Datei (MSPDI) verwenden.',
      errP6xml: 'Primavera-P6-XML wird noch nicht unterstützt. Bitte als XER exportieren.',
      errXml: 'Die XML-Datei ist keine MS-Project-XML-Datei (MSPDI).',
      errXer: 'In der XER-Datei wurden keine Projekte oder Vorgänge gefunden.',
      errRead: 'Die Datei konnte nicht gelesen werden:',
      warnNoDD: 'Kein Statusdatum in der Datei gefunden – Kriterien 9, 11, 13 und 14 können nicht bewertet werden. Bitte in MS Project ein Statusdatum setzen.',
      warnDDLifted: 'Der Datenstichtag in der Datei liegt vor dem geplanten Projektstart. Wie P6 wird ab dem Projektstart gerechnet.',
      thrCpt: '600 AT', cptRunning: 'Kritischer-Pfad-Test wird lokal mit der CPM-Engine berechnet …',
      cptError: 'Die CPM-Engine konnte für diese Datei nicht ausgeführt werden.',
      cptStd5: 'MS Project: gerechnet mit einem 5-Tage-Kalender aus den Stunden pro Tag der Datei.',
      cptBlankLags: n => `${n} Beziehungen ohne Zeitabstand-Eintrag wurden wie in P6 mit 0 gerechnet.`,
      cptEngine: v => `Neuberechnung mit der CPM-Engine (Version ${v}):`,
      cptReason: {
        finishFollows: c => `Vorgang ${c.testCode} auf dem treibenden Pfad wurde testweise um 600 Arbeitstage verlängert. Das Projektende (${c.finishCode}) verschiebt sich entsprechend: +${c.finishShift} Kalendertage bei +${c.testShift} am Testvorgang. Der kritische Pfad ist durchgehend logisch verknüpft.`,
        finishDoesNotFollow: c => `Vorgang ${c.testCode} wurde um 600 Arbeitstage verlängert (+${c.testShift} Kalendertage), das Projektende (${c.finishCode}) aber nur um +${c.finishShift}. Der kritische Pfad ist nicht durchgehend verknüpft (Einschränkungen, offene Enden oder Unterbrechungen prüfen).`,
        finishNoPred: c => `Der Vorgang, der das Projektende bestimmt (${c.finishCode}), hat keinen Vorgänger. Keine Verzögerung davor kann das Ende verschieben – der Endtermin ist nicht logisch hergeleitet.`,
        finishNotDriven: c => `Das Projektende (${c.finishCode}) wird von keinem Vorgänger getrieben, sondern von einem Datum oder einer Einschränkung.`,
        noOpenWorkOnPath: c => `Auf dem treibenden Pfad zum Projektende (${c.finishCode}) liegt kein offener Vorgang mit Restdauer.`,
        noOpenWork: () => 'Keine offenen Vorgänge – Test nicht anwendbar.'
      },
      layer: {"A": "DCMA-14", "B": "Logikqualität", "C": "Fortschreibung", "D": "Kritischer Pfad und Puffer", "E": "Baseline"},
      noActFinish: "abgeschlossen ohne Ist-Ende",
      noActStart: "begonnen ohne Ist-Anfang",
      actualsNotStarted: "nicht begonnen, aber mit Ist-Terminen",
      finishBeforeStart: "Ist-Ende vor Ist-Anfang",
      inProgress: "in Arbeit",
      logicDriven: "durch Logik bestimmt",
      finishNoPred: "Endvorgang ohne Vorgänger",
      finishNotDriven: "nicht durch Logik getrieben",
      thrYes: "ja",
      thrNo: "nein",
      extScore: (n) => `der weiteren Prüfungen erfüllt (${n} bewertet)`,
      densityNote: (v) => `${v} Beziehungen je offenem Vorgang. Unter 2 deutet auf fehlende, über 4 auf redundante Logik hin.`,
      e02Note: (v, bl, cur) => `Projektende ${cur} gegenüber Baseline ${bl}: ${v} Arbeitstage.`,
      c05Msp: "Nur für P6-Dateien: MS Project speichert keine vergleichbaren frühen Termine.",
      dXlsx: "Excel-Bericht herunterladen",
      xBuilding: "Excel-Bericht wird lokal erstellt …",
      xTitle: "Terminplan-Prüfbericht",
      xGenerated: "Erstellt",
      xPrivacy: "Lokal im Browser erstellt; die Terminplandatei wurde nicht übertragen.",
      xDisclaimer: "Automatisch erzeugte Kennzahlen; sie ersetzen keine fachliche Prüfung.",
      xSheetOverview: "Übersicht",
      xSheetFindings: "Befunde",
      xSheetRels: "Beziehungen",
      xSheetCP: "Kritischer Pfad",
      xSheetMethod: "Methodik",
      xLayer: "Ebene",
      xFindings: "Befunde",
      xOpen: "öffnen",
      xWbs: "PSP/WBS",
      xActStatus: "Status",
      xTF: "Gesamtpuffer (AT)",
      xOD: "Originaldauer (AT)",
      xRD: "Restdauer (AT)",
      xStart: "Anfang",
      xFinish: "Ende",
      xSource: "Quelle",
      xDesc: "Beschreibung",
      xSeq: "Nr.",
      xES: "Früher Anfang",
      xEF: "Frühes Ende",
      xEngine: "CPM-Engine",
      actStatus: {"complete": "abgeschlossen", "inprogress": "in Arbeit", "notstarted": "nicht begonnen"},
      loading: 'Datei wird lokal ausgewertet …'
    },
    en: {
      e03Note: (c) => `${c.late} later, ${c.onTime} on time, ${c.early} earlier than the baseline. Median ${c.median} wd, largest delay ${c.max} wd (working days Mon–Fri).`,
      xSheetVar: "Baseline variance",
      xSheetWbs: "Variance by WBS",
      xBlStart: "BL start",
      xBlFinish: "BL finish",
      xVStart: "Start var. (wd)",
      xVFinish: "Finish var. (wd)",
      xBlDur: "BL duration (wd)",
      xDur: "Duration (wd)",
      xVDur: "Duration var. (wd)",
      xN: "Activities",
      xLate: "late",
      xMax: "max var. (wd)",
      xMedian: "median (wd)",
      dTrendSoon: "Note: this compares one update with its baseline (criteria 11, 14, E01, E02). Comparing two updates (trend: finish slip, critical path change, float erosion) is coming soon.",
      titleDcma: 'DCMA 14-Point Check | Dincer Kose',
      dKicker: 'Free tool', dTitle: 'DCMA 14-point schedule check',
      dLead: "A quick, traceable health check of your schedule: the 14 DCMA criteria plus further checks on logic, updating, critical path and baseline – with an Excel report. For Primavera P6 (XER) and Microsoft Project (XML).",
      dPrivacy: 'Your file never leaves your device. The analysis runs entirely in your browser; nothing is sent to a server. Once loaded, the page even works offline.',
      dDrop: 'Drop a file here or browse', dDropHint: '.xer (Primavera P6) or .xml (MS Project MSPDI) · optionally a separate baseline file',
      dDemo: 'Load sample file', dDemoHint: 'A fictitious wastewater treatment plant with deliberate weaknesses.',
      dSelProject: 'Project / update to check', dSelBaseline: 'Baseline for criteria 11 and 14 (optional)',
      dNoBaseline: '– no baseline –', dFileBaseline: 'Baseline 0 from the file',
      dCsv: 'Export CSV', dPrint: 'Print / PDF', dClickHint: 'Click a row to see the affected activities.',
      dColCrit: 'Criterion', dColCount: 'Count', dColResult: 'Result', dColThr: 'Threshold', dColStatus: 'Status',
      dCavTitle: 'How to read the results',
      dCav1: 'The DCMA criteria indicate the technical quality of a schedule. They are not a seal of approval and say nothing about contractual adequacy or responsibility for delay.',
      dCav2: 'Population: incomplete activities and milestones; LOE and WBS summary activities are excluded. Start and finish milestones may lack a predecessor or successor respectively.',
      dCav3: '"High" means more than 44 working days. Criterion 13 (CPLI) is an approximation based on a 5-day week. Criterion 12 (critical path test) is recalculated locally with the open-source CPM engine cpp-cpm-engine (MIT, Critical Path Partners).',
      dCav5: "The further checks (layers B–E) turn the principles of the GAO Schedule Assessment Guide (GAO-16-89G) into measurable criteria. GAO gives no numbers; thresholds such as \"6 predecessors\" for merge hotspots are this tool's defaults.",
      dCav4: 'Criteria 11 and 14 need a baseline. For P6, pick a baseline project from the same or a second XER file (matched by Activity ID); for MS Project, baseline 0 in the file is used.',
      dCta: "A DCMA result shows where to look more closely – not why. How to build and review robust schedules and analyse delays transparently is what I teach in practical training and in-house courses.",
      dCtaBtn: "Ask about training",
      dDisclaimer: 'This tool is provided free of charge and without warranty. Results are automatically generated metrics and do not replace a professional review. DCMA refers to the US Defense Contract Management Agency; this tool is not affiliated with it. Primavera is a trademark of Oracle Corporation, Microsoft Project a trademark of Microsoft Corporation.',
      sProject: 'Project', sDataDate: 'Data date', sActs: 'Activities (open / done)', sRels: 'Relationships', sFinish: 'Forecast finish', sFormat: 'Format', sBaseline: 'Baseline', sLoe: 'LOE excluded',
      yes: 'yes', no: 'no',
      scoreText: n => `of ${n} automatically assessed criteria met`,
      st: { pass: 'pass', fail: 'fail', info: 'info', na: 'n/a', nobl: 'no baseline', manual: 'manual', running: 'running …' },
      thrInfo: 'info', thrManual: 'manual',
      dId: 'ID', dName: 'Name', dNote: 'Note', dPred: 'Predecessor', dSucc: 'Successor', dType: 'Type', dLag: 'Lag',
      noPred: 'no predecessor', noSucc: 'no successor',
      more: n => `… and ${n} more (complete list in the CSV export)`,
      none: 'No affected activities.',
      nobl: "No baseline found. In P6 the baseline is a separate project: select the update and the baseline together when exporting the XER, or load the baseline as a second file. In MS Project, baseline 0 from the file is used.",
      manual: 'Not automated: delay a critical activity as a test (e.g. by 600 days) and check whether the finish date moves accordingly.',
      noResAll: 'The schedule contains no resource assignments – this criterion only matters if the schedule is meant to be resource-loaded.',
      cpliNote: (a, cpl, tf) => `Reference activity ${a}: remaining length ≈ ${cpl} wd, total float ${tf}.`,
      beiNote: (c, d) => `${c} completed activities / ${d} activities due per baseline.`,
      errFormat: 'File format not recognised. Please use a Primavera P6 .xer file or an MS Project XML (MSPDI) file.',
      errP6xml: 'Primavera P6 XML is not supported yet. Please export as XER.',
      errXml: 'The XML file is not an MS Project XML (MSPDI) file.',
      errXer: 'No projects or activities were found in the XER file.',
      errRead: 'The file could not be read:',
      warnNoDD: 'No status date found in the file – criteria 9, 11, 13 and 14 cannot be assessed. Please set a status date in MS Project.',
      warnDDLifted: 'The data date in the file is before the planned project start. As in P6, the project start is used instead.',
      thrCpt: '600 wd', cptRunning: 'Running the critical path test locally with the CPM engine …',
      cptError: 'The CPM engine could not run on this file.',
      cptStd5: 'MS Project: computed on a 5-day calendar using the file’s hours per day.',
      cptBlankLags: n => `${n} relationships with an empty lag were read as 0, as P6 does.`,
      cptEngine: v => `Recalculated with the CPM engine (version ${v}):`,
      cptReason: {
        finishFollows: c => `Activity ${c.testCode} on the driving path was extended by 600 working days as a test. The project finish (${c.finishCode}) moves accordingly: +${c.finishShift} calendar days against +${c.testShift} at the test activity. The critical path is logically continuous.`,
        finishDoesNotFollow: c => `Activity ${c.testCode} was extended by 600 working days (+${c.testShift} calendar days), but the project finish (${c.finishCode}) moved only +${c.finishShift}. The critical path is not continuous (check constraints, open ends or breaks).`,
        finishNoPred: c => `The activity that sets the project finish (${c.finishCode}) has no predecessor. No upstream delay can move the finish – the completion date is not logic-driven.`,
        finishNotDriven: c => `The project finish (${c.finishCode}) is not driven by a predecessor but by a date or a constraint.`,
        noOpenWorkOnPath: c => `There is no open activity with remaining work on the driving path to the finish (${c.finishCode}).`,
        noOpenWork: () => 'No open activities – test not applicable.'
      },
      layer: {"A": "DCMA-14", "B": "Logic quality", "C": "Update quality", "D": "Critical path and float", "E": "Baseline"},
      noActFinish: "complete without actual finish",
      noActStart: "started without actual start",
      actualsNotStarted: "not started but has actual dates",
      finishBeforeStart: "actual finish before actual start",
      inProgress: "in progress",
      logicDriven: "set by logic",
      finishNoPred: "finish activity has no predecessor",
      finishNotDriven: "not driven by logic",
      thrYes: "yes",
      thrNo: "no",
      extScore: (n) => `of the further checks met (${n} assessed)`,
      densityNote: (v) => `${v} relationships per open activity. Below 2 suggests missing logic, above 4 redundant logic.`,
      e02Note: (v, bl, cur) => `Project finish ${cur} against baseline ${bl}: ${v} working days.`,
      c05Msp: "P6 files only: MS Project does not store comparable early dates.",
      dXlsx: "Download Excel report",
      xBuilding: "Building the Excel report locally …",
      xTitle: "Schedule assessment report",
      xGenerated: "Generated",
      xPrivacy: "Generated locally in the browser; the schedule file was not transmitted.",
      xDisclaimer: "Automatically generated metrics; they do not replace a professional review.",
      xSheetOverview: "Overview",
      xSheetFindings: "Findings",
      xSheetRels: "Relationships",
      xSheetCP: "Critical path",
      xSheetMethod: "Method",
      xLayer: "Layer",
      xFindings: "Findings",
      xOpen: "open",
      xWbs: "WBS",
      xActStatus: "Status",
      xTF: "Total float (wd)",
      xOD: "Original duration (wd)",
      xRD: "Remaining duration (wd)",
      xStart: "Start",
      xFinish: "Finish",
      xSource: "Source",
      xDesc: "Description",
      xSeq: "No.",
      xES: "Early start",
      xEF: "Early finish",
      xEngine: "CPM engine",
      actStatus: {"complete": "complete", "inprogress": "in progress", "notstarted": "not started"},
      loading: 'Analysing the file locally …'
    },
    tr: {
      e03Note: (c) => `${c.late} geç, ${c.onTime} zamanında, ${c.early} baz programdan erken. Medyan ${c.median} iş günü, en büyük gecikme ${c.max} iş günü (Pzt–Cum iş günleri).`,
      xSheetVar: "Baz program sapması",
      xSheetWbs: "WBS bazında sapma",
      xBlStart: "BL başlangıç",
      xBlFinish: "BL bitiş",
      xVStart: "Başl. sapma (iş g.)",
      xVFinish: "Bitiş sapma (iş g.)",
      xBlDur: "BL süre (iş g.)",
      xDur: "Süre (iş g.)",
      xVDur: "Süre sapma (iş g.)",
      xN: "Aktivite",
      xLate: "geç",
      xMax: "maks. sapma (iş g.)",
      xMedian: "medyan (iş g.)",
      dTrendSoon: "Not: Burada bir güncelleme baz programıyla karşılaştırılır (kriter 11, 14, E01, E02). İki güncellemenin karşılaştırması (trend: bitiş kayması, kritik yol değişimi, bolluk erimesi) yakında geliyor.",
      titleDcma: 'DCMA-14 Kontrolü | Dincer Kose',
      dKicker: 'Ücretsiz araç', dTitle: 'İş programları için DCMA-14 kontrolü',
      dLead: "İş programınız için hızlı ve izlenebilir bir sağlık kontrolü: 14 DCMA kriteri ve mantık, güncelleme, kritik yol ve baz program üzerine ek kontroller – Excel raporuyla. Primavera P6 (XER) ve Microsoft Project (XML) için.",
      dPrivacy: 'Dosyanız cihazınızdan çıkmaz. Analiz tamamen tarayıcınızda çalışır; hiçbir veri sunucuya gönderilmez. Sayfa yüklendikten sonra çevrim dışı da kullanılabilir.',
      dDrop: 'Dosyayı buraya sürükleyin veya seçin', dDropHint: '.xer (Primavera P6) veya .xml (MS Project MSPDI) · isteğe bağlı ayrı bir baz program dosyası',
      dDemo: 'Örnek dosyayı yükle', dDemoHint: 'Bilerek zayıf noktalar eklenmiş kurgusal bir atık su arıtma tesisi projesi.',
      dSelProject: 'Kontrol edilecek proje / güncelleme', dSelBaseline: 'Kriter 11 ve 14 için baz program (isteğe bağlı)',
      dNoBaseline: '– baz program yok –', dFileBaseline: 'Dosyadaki Baseline 0',
      dCsv: 'CSV olarak dışa aktar', dPrint: 'Yazdır / PDF', dClickHint: 'İlgili aktiviteleri görmek için satıra tıklayın.',
      dColCrit: 'Kriter', dColCount: 'Adet', dColResult: 'Sonuç', dColThr: 'Eşik', dColStatus: 'Durum',
      dCavTitle: 'Sonuçların yorumlanması',
      dCav1: 'DCMA kriterleri bir iş programının teknik kalitesine ilişkin göstergelerdir; bir onay belgesi değildir ve sözleşmesel yeterlilik ya da gecikme sorumluluğu hakkında bir şey söylemez.',
      dCav2: 'Kapsam: tamamlanmamış aktiviteler ve kilometre taşları; LOE ve WBS özet aktiviteleri hariçtir. Başlangıç ve bitiş kilometre taşlarının öncülü/ardılı olmayabilir.',
      dCav3: '"Yüksek", 44 iş gününden fazla demektir. Kriter 13 (CPLI) 5 günlük haftaya dayalı bir yaklaşımdır. Kriter 12 (kritik yol testi), açık kaynaklı CPM motoru cpp-cpm-engine (MIT, Critical Path Partners) ile yerel olarak yeniden hesaplanır.',
      dCav5: "Ek kontroller (B–E katmanları) GAO Schedule Assessment Guide (GAO-16-89G) ilkelerini ölçülebilir kriterlere çevirir. GAO sayısal değer vermez; birleşme noktaları için \"6 öncül\" gibi eşikler bu aracın varsayılanlarıdır.",
      dCav4: 'Kriter 11 ve 14 bir baz program gerektirir. P6 için aynı veya ikinci bir XER dosyasından baz projeyi seçin (Activity ID ile eşleştirilir); MS Project için dosyadaki Baseline 0 kullanılır.',
      dCta: "DCMA sonucu nereye daha yakından bakılması gerektiğini gösterir – nedenini değil. Güvenilir iş programlarının nasıl kurulacağını, inceleneceğini ve gecikmelerin izlenebilir biçimde nasıl analiz edileceğini uygulamalı eğitimlerde ve kurum içi kurslarda anlatıyorum.",
      dCtaBtn: "Eğitim talep edin",
      dDisclaimer: 'Bu araç ücretsiz ve garanti verilmeksizin sunulmaktadır. Sonuçlar otomatik üretilen göstergelerdir ve profesyonel incelemenin yerini tutmaz. DCMA, ABD Defense Contract Management Agency kurumunu ifade eder; bu aracın kurumla bir bağlantısı yoktur. Primavera, Oracle Corporation\'ın; Microsoft Project, Microsoft Corporation\'ın ticari markasıdır.',
      sProject: 'Proje', sDataDate: 'Veri tarihi', sActs: 'Aktiviteler (açık / biten)', sRels: 'İlişkiler', sFinish: 'Tahmini bitiş', sFormat: 'Format', sBaseline: 'Baz program', sLoe: 'Hariç LOE',
      yes: 'evet', no: 'hayır',
      scoreText: n => `kriter karşılandı (otomatik değerlendirilen ${n} kriter içinden)`,
      st: { pass: 'uygun', fail: 'uygun değil', info: 'bilgi', na: 'yok', nobl: 'baz yok', manual: 'manuel', running: 'hesaplanıyor …' },
      thrInfo: 'bilgi', thrManual: 'manuel',
      dId: 'ID', dName: 'Ad', dNote: 'Not', dPred: 'Öncül', dSucc: 'Ardıl', dType: 'Tip', dLag: 'Gecikme',
      noPred: 'öncül yok', noSucc: 'ardıl yok',
      more: n => `… ve ${n} adet daha (tam liste CSV dosyasında)`,
      none: 'Etkilenen aktivite yok.',
      nobl: "Baz program bulunamadı. P6'da baz program ayrı bir projedir: XER dışa aktarırken güncellemeyi ve baz programı birlikte seçin ya da baz programı ikinci dosya olarak yükleyin. MS Project'te dosyadaki Baseline 0 kullanılır.",
      manual: 'Otomatik değil: kritik bir aktiviteyi test amaçlı geciktirin (ör. 600 gün) ve bitiş tarihinin buna uygun şekilde ötelenip ötelenmediğini kontrol edin.',
      noResAll: 'Programda hiç kaynak ataması yok – bu kriter yalnızca kaynak yüklü bir program bekleniyorsa anlamlıdır.',
      cpliNote: (a, cpl, tf) => `Referans aktivite ${a}: kalan uzunluk ≈ ${cpl} iş günü, toplam bolluk ${tf}.`,
      beiNote: (c, d) => `${c} tamamlanan aktivite / baz programa göre vadesi gelmiş ${d} aktivite.`,
      errFormat: 'Dosya formatı tanınmadı. Lütfen Primavera P6 .xer veya MS Project XML (MSPDI) dosyası kullanın.',
      errP6xml: 'Primavera P6 XML henüz desteklenmiyor. Lütfen XER olarak dışa aktarın.',
      errXml: 'XML dosyası bir MS Project XML (MSPDI) dosyası değil.',
      errXer: 'XER dosyasında proje veya aktivite bulunamadı.',
      errRead: 'Dosya okunamadı:',
      warnNoDD: 'Dosyada durum tarihi bulunamadı – kriter 9, 11, 13 ve 14 değerlendirilemez. Lütfen MS Project\'te bir durum tarihi belirleyin.',
      warnDDLifted: 'Dosyadaki veri tarihi planlanan proje başlangıcından önce. P6\'daki gibi proje başlangıcı esas alındı.',
      thrCpt: '600 iş günü', cptRunning: 'Kritik yol testi CPM motoruyla yerel olarak hesaplanıyor …',
      cptError: 'CPM motoru bu dosyada çalıştırılamadı.',
      cptStd5: 'MS Project: dosyadaki günlük saat bilgisiyle 5 günlük takvimde hesaplandı.',
      cptBlankLags: n => `Gecikme alanı boş olan ${n} ilişki, P6'daki gibi 0 kabul edildi.`,
      cptEngine: v => `CPM motoruyla yeniden hesaplandı (sürüm ${v}):`,
      cptReason: {
        finishFollows: c => `Sürükleyici yol üzerindeki ${c.testCode} aktivitesi test amaçlı 600 iş günü uzatıldı. Proje bitişi (${c.finishCode}) buna uygun şekilde kaydı: test aktivitesinde +${c.testShift}, bitişte +${c.finishShift} takvim günü. Kritik yol kesintisiz mantıkla bağlı.`,
        finishDoesNotFollow: c => `${c.testCode} aktivitesi 600 iş günü uzatıldı (+${c.testShift} takvim günü), ama proje bitişi (${c.finishCode}) yalnızca +${c.finishShift} kaydı. Kritik yol kesintisiz değil (kısıtları, açık uçları veya kopuklukları kontrol edin).`,
        finishNoPred: c => `Proje bitişini belirleyen aktivitenin (${c.finishCode}) öncülü yok. Önündeki hiçbir gecikme bitişi kaydıramaz – bitiş tarihi mantıkla türetilmiyor.`,
        finishNotDriven: c => `Proje bitişini (${c.finishCode}) bir öncül değil, bir tarih veya kısıt belirliyor.`,
        noOpenWorkOnPath: c => `Bitişe (${c.finishCode}) giden sürükleyici yolda kalan işi olan açık aktivite yok.`,
        noOpenWork: () => 'Açık aktivite yok – test uygulanamaz.'
      },
      layer: {"A": "DCMA-14", "B": "Mantık kalitesi", "C": "Güncelleme kalitesi", "D": "Kritik yol ve bolluk", "E": "Baz program"},
      noActFinish: "gerçekleşen bitişi olmadan tamamlanmış",
      noActStart: "gerçekleşen başlangıcı olmadan başlamış",
      actualsNotStarted: "başlamamış ama gerçekleşen tarihi var",
      finishBeforeStart: "gerçekleşen bitiş başlangıçtan önce",
      inProgress: "devam ediyor",
      logicDriven: "mantıkla belirleniyor",
      finishNoPred: "bitiş aktivitesinin öncülü yok",
      finishNotDriven: "mantıkla sürülmüyor",
      thrYes: "evet",
      thrNo: "hayır",
      extScore: (n) => `ek kontrol karşılandı (${n} kontrol değerlendirildi)`,
      densityNote: (v) => `Açık aktivite başına ${v} ilişki. 2'nin altı eksik, 4'ün üstü gereksiz mantığa işaret eder.`,
      e02Note: (v, bl, cur) => `Proje bitişi ${cur}, baz program ${bl}: ${v} iş günü fark.`,
      c05Msp: "Yalnızca P6 dosyaları: MS Project karşılaştırılabilir erken tarihleri saklamaz.",
      dXlsx: "Excel raporunu indir",
      xBuilding: "Excel raporu yerel olarak hazırlanıyor …",
      xTitle: "İş programı inceleme raporu",
      xGenerated: "Oluşturulma",
      xPrivacy: "Tarayıcıda yerel olarak oluşturuldu; iş programı dosyası aktarılmadı.",
      xDisclaimer: "Otomatik üretilmiş göstergelerdir; profesyonel incelemenin yerini tutmaz.",
      xSheetOverview: "Özet",
      xSheetFindings: "Bulgular",
      xSheetRels: "İlişkiler",
      xSheetCP: "Kritik yol",
      xSheetMethod: "Yöntem",
      xLayer: "Katman",
      xFindings: "Bulgu",
      xOpen: "aç",
      xWbs: "WBS",
      xActStatus: "Durum",
      xTF: "Toplam bolluk (iş günü)",
      xOD: "Orijinal süre (iş günü)",
      xRD: "Kalan süre (iş günü)",
      xStart: "Başlangıç",
      xFinish: "Bitiş",
      xSource: "Kaynak",
      xDesc: "Açıklama",
      xSeq: "No",
      xES: "Erken başlangıç",
      xEF: "Erken bitiş",
      xEngine: "CPM motoru",
      actStatus: {"complete": "tamamlandı", "inprogress": "devam ediyor", "notstarted": "başlamadı"},
      loading: 'Dosya yerel olarak analiz ediliyor …'
    }
  };

  const $ = s => document.querySelector(s);
  const state = { projects: [], current: null, baseline: '', result: null, ext: [], open: new Set(), texts: {}, cpt: null, runId: 0 };
  const allRows = () => (state.result ? state.result.results.concat(state.ext || []) : []);
  const layerOf = r => r.layer || 'A';
  const L = () => (window.siteI18n ? window.siteI18n.lang : 'de');
  const T = () => window.I18N_EXTRA[L()] || window.I18N_EXTRA.de;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nf = (v, d) => v === null || v === undefined ? '–' : v.toLocaleString(L() === 'en' ? 'en-GB' : L() === 'tr' ? 'tr-TR' : 'de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const days = v => v === null || v === undefined ? '–' : nf(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1) + ' d';
  const date = d => (window.DCMA ? DCMA.fmtDate(d) : '–');

  function showMsg(text, kind) {
    const m = $('[data-msg]');
    if (!text) { m.classList.add('hidden'); return; }
    m.textContent = text; m.className = 'msg ' + (kind || 'err');
  }

  function decode(buf) {
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
    catch (e) { return new TextDecoder('windows-1252').decode(buf); }
  }

  function errorText(e) {
    const t = T();
    const map = { UNKNOWN_FORMAT: t.errFormat, P6XML_UNSUPPORTED: t.errP6xml, XML_NOT_MSPDI: t.errXml, XER_NO_TASK: t.errXer };
    return map[e && e.message] || (t.errRead + ' ' + (e && e.message ? e.message : e));
  }

  function addProjects(list) {
    list.forEach(p => { state.projects = state.projects.filter(x => x.key !== p.key); state.projects.push(p); });
  }

  function chooseDefaults() {
    const ps = state.projects;
    if (!ps.length) return;
    const byDate = [...ps].sort((a, b) => (b.dataDate || 0) - (a.dataDate || 0));
    if (!state.current || !ps.find(p => p.key === state.current)) state.current = byDate[0].key;
    if (state.baseline && !ps.find(p => p.key === state.baseline)) state.baseline = '';
    if (!state.baseline && ps.length > 1) {
      const cur = ps.find(p => p.key === state.current);
      const ids = new Set(cur.activities.map(a => a.id));
      const cand = byDate.filter(p => p.key !== cur.key && p.format === cur.format && (p.dataDate || 0) < (cur.dataDate || Infinity) && p.activities.some(a => ids.has(a.id)));
      if (cand.length) state.baseline = cand[cand.length - 1].key;
    }
  }

  async function handleFiles(files) {
    showMsg(T().loading, 'warn');
    const added = [];
    for (const f of files) {
      try {
        const buf = await f.arrayBuffer();
        const txt = decode(buf);
        // Two files may share a name (e.g. both "export.xer"): keep both by making the name unique.
        let src = f.name, n = 2;
        while (state.texts[src] !== undefined) src = f.name.replace(/(\.[^.]*)?$/, ` (${n++})$1`);
        const list = DCMA.loadText(txt, src);
        state.texts[src] = txt;
        addProjects(list); added.push(...list);
      } catch (e) { showMsg(f.name + ': ' + errorText(e)); return; }
    }
    showMsg('');
    // A newly loaded file with a later (or equal) data date becomes the project under review;
    // an older one is offered as baseline.
    const cur = state.projects.find(p => p.key === state.current);
    const newest = [...added].sort((a, b) => (b.dataDate || 0) - (a.dataDate || 0))[0];
    if (newest && (!cur || (newest.dataDate || 0) >= (cur.dataDate || 0))) { state.current = newest.key; state.baseline = ''; }
    else if (newest && cur && newest.format === cur.format) state.baseline = newest.key;
    chooseDefaults(); renderSelects(); run();
  }

  async function loadDemo() {
    try {
      const r = await fetch('demo/demo-klaeranlage.xer');
      if (!r.ok) throw new Error(r.status);
      state.projects = []; state.current = null; state.baseline = '';
      const txt = decode(await r.arrayBuffer());
      state.texts = { 'demo-klaeranlage.xer': txt };
      addProjects(DCMA.loadText(txt, 'demo-klaeranlage.xer'));
      showMsg(''); chooseDefaults(); renderSelects(); run();
    } catch (e) { showMsg(errorText(e)); }
  }

  function renderSelects() {
    const t = T();
    const box = $('[data-selects]');
    if (!state.projects.length) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    const label = p => `${p.shortName} · ${date(p.dataDate)} · ${p.source}`;
    $('[data-sel-project]').innerHTML = state.projects.map(p => `<option value="${esc(p.key)}"${p.key === state.current ? ' selected' : ''}>${esc(label(p))}</option>`).join('');
    const cur = state.projects.find(p => p.key === state.current);
    let opts = `<option value="">${esc(cur && cur.format === 'MSPDI' ? t.dFileBaseline : t.dNoBaseline)}</option>`;
    opts += state.projects.filter(p => p.key !== state.current).map(p => `<option value="${esc(p.key)}"${p.key === state.baseline ? ' selected' : ''}>${esc(label(p))}</option>`).join('');
    $('[data-sel-baseline]').innerHTML = opts;
  }

  function run() {
    const pr = state.projects.find(p => p.key === state.current);
    if (!pr) return;
    const bl = state.projects.find(p => p.key === state.baseline) || null;
    state.result = DCMA.analyse(pr, { baseline: bl });
    state.open.clear();
    startCPT(pr);
    if (state.result.summary.dataDateMissing) showMsg(T().warnNoDD, 'warn');
    else if (state.result.summary.dataDateLifted) showMsg(T().warnDDLifted, 'warn');
    else showMsg('');
    render();
  }

  // ---- Criterion 12 with the CPM engine (loaded on demand from this site; nothing is sent anywhere) ----
  let enginePromise = null;
  function loadEngine() {
    if (window.CPMEngine) return Promise.resolve();
    if (!enginePromise) enginePromise = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = 'cpm-engine.js'; sc.async = true;
      sc.onload = () => (window.CPMEngine ? res() : rej(new Error('ENGINE_MISSING')));
      sc.onerror = () => { enginePromise = null; rej(new Error('ENGINE_LOAD')); };
      document.head.appendChild(sc);
    });
    return enginePromise;
  }
  function applyCPT() {
    if (!state.result) return;
    const r12 = state.result.results.find(r => r.id === 12);
    const c = state.cpt;
    if (!c) Object.assign(r12, { status: 'manual', value: null, threshold: 'manual', cpt: null });
    else if (c.running) Object.assign(r12, { status: 'running', value: null, threshold: 'cpt', cpt: c });
    else if (c.error) Object.assign(r12, { status: 'manual', value: null, threshold: 'manual', cpt: c });
    else Object.assign(r12, { status: c.status, value: null, threshold: 'cpt', cpt: c });
    const res = state.result.results;
    state.result.summary.passed = res.filter(r => r.status === 'pass').length;
    state.result.summary.assessed = res.filter(r => r.status === 'pass' || r.status === 'fail').length;
    try { state.ext = window.DCMA_EXT ? DCMA_EXT.run(state.result.project, state.result, state.cpt) : []; }
    catch (e) { state.ext = []; console.error(e); }
  }
  function startCPT(pr) {
    const id = ++state.runId;
    state.cpt = { running: true };
    applyCPT();
    loadEngine().then(() => new Promise(r => setTimeout(r, 30))).then(() => {
      if (id !== state.runId) return;
      try { state.cpt = DCMA_CPM.run(pr, state.texts[pr.source]); }
      catch (e) { state.cpt = { error: String(e && e.message || e) }; }
      applyCPT(); render();
    }).catch(e => { if (id !== state.runId) return; state.cpt = { error: String(e && e.message || e) }; applyCPT(); render(); });
  }

  function valueText(r) {
    if (r.unit === 'ratio') return r.value === null ? '–' : nf(r.value, 2);
    if (r.unit === 'wd') return r.value === null ? '–' : (r.value > 0 ? '+' : '') + nf(r.value, 0) + ' ' + (L() === 'de' ? 'AT' : L() === 'tr' ? 'iş g.' : 'wd');
    if (r.layer && r.unit === '') return '–';
    if (r.id === 12 && r.cpt && r.cpt.status && r.cpt.finishShift !== undefined) return '+' + r.cpt.finishShift + ' / ' + r.cpt.testShift + ' d';
    if (r.value === null || r.value === undefined) return '–';
    if (r.unit === 'idx') return nf(r.value, 2);
    if (r.unit === '% FS') return nf(r.value, 1) + ' % FS';
    return nf(r.value, 1) + ' %';
  }
  function thrText(r) {
    const t = T();
    if (r.threshold === 'info') return t.thrInfo;
    if (r.threshold === 'manual') return t.thrManual;
    if (r.threshold === 'cpt') return t.thrCpt;
    if (r.threshold === 'yes') return t.thrYes;
    if (r.threshold === 'no') return t.thrNo;
    return L() === 'en' ? r.threshold.replace(',', '.') : r.threshold;
  }
  function noteText(n) {
    const t = T();
    return String(n || '').split(',').map(x => t[x.trim()] || x.trim()).join(', ');
  }

  function detailHTML(r) {
    const t = T(), pr = state.result.project;
    if (r.status === 'nobl') return `<p class="more">${esc(t.nobl)}</p>`;
    if (r.id === 12 && r.cpt) {
      const c = r.cpt;
      if (c.running) return `<p class="more">${esc(t.cptRunning)}</p>`;
      if (c.error) return `<p class="more">${esc(t.cptError)}</p><p class="more">${esc(t.manual)}</p>`;
      let h = `<p class="more">${esc(t.cptReason[c.reason] ? t.cptReason[c.reason](c) : c.reason)}</p>`;
      if (c.calendarNote === 'std5') h += `<p class="more">${esc(t.cptStd5)}</p>`;
      if (c.blankLags) h += `<p class="more">${esc(t.cptBlankLags(c.blankLags))}</p>`;
      h += `<p class="more">${esc(t.cptEngine(c.engine))} <a href="https://github.com/danafitkowski/cpp-cpm-engine" rel="noopener" target="_blank">cpp-cpm-engine</a>, © Critical Path Partners, MIT.</p>`;
      return h;
    }
    if (r.status === 'manual') return `<p class="more">${esc(t.manual)}</p>`;
    if (r.status === 'running') return `<p class="more">${esc(t.cptRunning)}</p>`;
    if (r.id === 'C05' && r.reason === 'msp') return `<p class="more">${esc(t.c05Msp)}</p>`;
    if (r.id === 'B10') return r.value === null ? '' : `<p class="more">${esc(t.densityNote(nf(r.value, 2)))}</p>`;
    if (r.id === 'E05' && r.wbsRows) return `<table><thead><tr><th>WBS</th><th>${t.xN}</th><th>${t.xLate}</th><th>${t.xMax}</th><th>${t.xMedian}</th></tr></thead><tbody>` +
      r.wbsRows.map(w => `<tr><td>${esc(w.wbs)}</td><td>${w.n}</td><td>${w.late}</td><td>${w.max > 0 ? '+' : ''}${w.max}</td><td>${w.median}</td></tr>`).join('') + '</tbody></table>';
    if (r.id === 'E02') return r.value === null ? '' : `<p class="more">${esc(t.e02Note(nf(r.value, 0), date(r.blFin), date(r.curFin)))}</p>`;
    if (r.id === 13) return r.cpliNote ? `<p class="more">${esc(t.cpliNote(r.cpliNote.act.id, r.cpliNote.cpl, days(r.cpliNote.tf)))}</p>` : '';
    if (r.id === 14) return `<p class="more">${esc(t.beiNote(r.count, r.base))}</p>`;
    let pre = r.note === 'noResourcesAtAll' ? `<p class="more">${esc(t.noResAll)}</p>` : '';
    if (r.id === 'E03' && r.split) pre += `<p class="more">${esc(t.e03Note({ late: r.split.late, onTime: r.split.onTime, early: r.split.early, median: r.median, max: r.maxLate }))}</p>`;
    if (!r.items.length) return pre + `<p class="more">${esc(t.none)}</p>`;
    const MAX = 200, items = r.items.slice(0, MAX);
    let h;
    if (items[0].r) {
      h = `<table><thead><tr><th>${t.dPred}</th><th>${t.dSucc}</th><th>${t.dType}</th><th>${t.dLag}</th></tr></thead><tbody>` +
        items.map(({ r: x }) => { const p = pr.byKey[x.pred], s = pr.byKey[x.succ]; return `<tr><td>${esc(p.id)} <span class="desc">${esc(p.name)}</span></td><td>${esc(s.id)} <span class="desc">${esc(s.name)}</span></td><td>${x.type}</td><td>${days(x.lagDays)}</td></tr>`; }).join('') + '</tbody></table>';
    } else {
      h = `<table><thead><tr><th>${t.dId}</th><th>${t.dName}</th><th>${t.dNote}</th></tr></thead><tbody>` +
        items.map(({ a, note }) => `<tr><td>${esc(a.id)}</td><td>${esc(a.name)}</td><td>${esc(noteText(note))}</td></tr>`).join('') + '</tbody></table>';
    }
    if (r.items.length > MAX) h += `<p class="more">${esc(t.more(r.items.length - MAX))}</p>`;
    return pre + h;
  }

  function render() {
    if (!state.result) return;
    const t = T(), s = state.result.summary, crit = CRIT[L()] || CRIT.de;
    $('[data-results]').classList.remove('hidden');
    const cells = [
      [t.sProject, s.project], [t.sDataDate, date(s.dataDate)], [t.sActs, `${s.incomplete} / ${s.complete}`], [t.sRels, s.relationships],
      [t.sFinish, date(s.finish)], [t.sFormat, s.format === 'XER' ? 'Primavera P6 (XER)' : 'MS Project (XML)'], [t.sBaseline, s.hasBaseline ? t.yes : t.no], [t.sLoe, s.loe]
    ];
    $('[data-summary]').innerHTML = cells.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('[data-score]').textContent = `${s.passed} / ${s.assessed}`;
    $('[data-score-text]').textContent = t.scoreText(s.assessed);
    const ext = state.ext || [];
    const extAssessed = ext.filter(r => r.status === 'pass' || r.status === 'fail').length;
    $('[data-score-ext]').textContent = ext.length ? `${ext.filter(r => r.status === 'pass').length} / ${extAssessed} ${t.extScore(extAssessed)}` : '';
    let lastLayer = null;
    $('[data-tbody]').innerHTML = allRows().map(r => {
      const [name, desc] = crit[r.id];
      const countTxt = r.unit === 'idx' || r.unit === 'ratio' || r.unit === 'wd' || r.unit === '' || r.id === 12 || r.status === 'manual' || r.status === 'nobl' || r.status === 'running' ? '' : `${r.count} / ${r.base}`;
      const id = String(r.id);
      const open = state.open.has(id);
      const lay = layerOf(r);
      const head = lay !== lastLayer ? `<tr class="layer"><td colspan="6">${esc(t.layer[lay])}</td></tr>` : '';
      lastLayer = lay;
      return head + `<tr class="row" data-id="${id}" tabindex="0" aria-expanded="${open}"><td>${id}</td><td><span class="crit">${esc(name)}</span><span class="desc">${esc(desc)}</span></td><td class="num hide-sm">${countTxt}</td><td class="num">${valueText(r)}</td><td class="num hide-sm">${esc(thrText(r))}</td><td><span class="chip ${r.status}">${esc(t.st[r.status])}</span></td></tr>` +
        `<tr class="detail${open ? '' : ' hidden'}" data-detail="${id}"><td></td><td colspan="5">${detailHTML(r)}</td></tr>`;
    }).join('');
  }

  function toggle(id) {
    if (state.open.has(id)) state.open.delete(id); else state.open.add(id);
    const row = document.querySelector(`tr.row[data-id="${id}"]`), det = document.querySelector(`tr[data-detail="${id}"]`);
    if (row && det) { const o = state.open.has(id); det.classList.toggle('hidden', !o); row.setAttribute('aria-expanded', String(o)); }
  }

  function csv() {
    if (!state.result) return;
    const t = T(), crit = CRIT[L()] || CRIT.de, s = state.result.summary, pr = state.result.project;
    const q = v => { const x = String(v ?? ''); return /[;"\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
    const rows = [[t.sProject, s.project], [t.sDataDate, date(s.dataDate)], [], ['#', t.dColCrit, t.dColCount, t.dColResult, t.dColThr, t.dColStatus]];
    allRows().forEach(r => rows.push([r.id, crit[r.id][0], (r.unit === 'idx' || r.unit === 'ratio' || r.unit === 'wd' || r.unit === '' || r.id === 12 || r.status === 'nobl') ? '' : `${r.count}/${r.base}`, valueText(r), thrText(r), t.st[r.status]]));
    rows.push([], ['#', t.dColCrit, t.dId, t.dName, t.dNote]);
    allRows().forEach(r => r.items.forEach(it => {
      if (it.a) rows.push([r.id, crit[r.id][0], it.a.id, it.a.name, noteText(it.note)]);
      else { const p = pr.byKey[it.r.pred], su = pr.byKey[it.r.succ]; rows.push([r.id, crit[r.id][0], `${p.id} → ${su.id}`, `${p.name} → ${su.name}`, `${it.r.type} ${days(it.r.lagDays)}`]); }
    }));
    const blob = new Blob(['﻿' + rows.map(r => r.map(q).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `DCMA14_${(pr.shortName || 'schedule').replace(/[^\w.-]+/g, '_')}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---- Excel report (built in the browser, downloaded directly; nothing is sent or stored) ----
  const SOURCES = {
    1: 'DCMA 14-Point #1; GAO BP2', 2: 'DCMA 14-Point #2', 3: 'DCMA 14-Point #3', 4: 'DCMA 14-Point #4', 5: 'DCMA 14-Point #5; GAO BP2',
    6: 'DCMA 14-Point #6; GAO BP7', 7: 'DCMA 14-Point #7; GAO BP7', 8: 'DCMA 14-Point #8; GAO BP4', 9: 'DCMA 14-Point #9; GAO BP9',
    10: 'DCMA 14-Point #10; GAO BP3', 11: 'DCMA 14-Point #11; GAO BP10', 12: 'DCMA 14-Point #12; GAO BP5/BP6; cpp-cpm-engine', 13: 'DCMA 14-Point #13; GAO BP6',
    14: 'DCMA 14-Point #14; GAO BP10',
    B01: 'GAO BP2/BP5', B02: 'GAO BP2/BP5', B03: 'GAO BP8 (merge bias); threshold: dincerkose.com default', B06: 'GAO BP2', B07: 'GAO BP2',
    B08: 'GAO BP2', B10: 'Logic density, guideline 2–4', B11: 'GAO BP4', B13: 'GAO BP2', B14: 'GAO BP6',
    C01: 'GAO BP9', C02: 'GAO BP9', C05: 'GAO BP9; cpp-cpm-engine', D01: 'GAO BP6; cpp-cpm-engine', D02: 'GAO BP6; cpp-cpm-engine', D03: 'GAO BP6',
    E01: 'GAO BP10', E02: 'GAO BP10'
  };

  function xlsxReport() {
    if (!state.result || !window.XLSXW) return;
    const t = T(), crit = CRIT[L()] || CRIT.de, s = state.result.summary, pr = state.result.project, X = window.XLSXW, S = X.S;
    const H = v => ({ v, s: S.header });
    const used = new Set();
    const name = n => X.safeName(n, used);
    const statusStyle = st => (st === 'pass' ? S.pass : st === 'fail' ? S.fail : S.info);
    const num1 = v => (v === null || v === undefined || !isFinite(v) ? null : { v: Math.round(v * 10) / 10, s: S.num1 });
    const actRow = a => [a.id, a.name, a.wbs || '', t.actStatus[a.status] || a.status, num1(a.tfDays), num1(a.origDurDays), num1(a.remDurDays), a.start || null, a.finish || null];
    const actHead = [t.dId, t.dName, t.xWbs, t.xActStatus, t.xTF, t.xOD, t.xRD, t.xStart, t.xFinish];
    const relHead = [t.dPred, t.dName, t.dSucc, t.dName, t.dType, t.dLag];
    const relRow = x => { const p = pr.byKey[x.pred], q = pr.byKey[x.succ]; return [p ? p.id : x.pred, p ? p.name : '', q ? q.id : x.succ, q ? q.name : '', x.type, num1(x.lagDays)]; };
    const rows = allRows();
    const resultCell = r => {
      const v = r.value;
      if (r.id === 12 || v === null || v === undefined || !isFinite(v) || r.status === 'nobl') return valueText(r);
      if (r.unit === '%' || r.unit === '% FS') return { v: v / 100, s: S.pct };
      if (r.unit === 'idx' || r.unit === 'ratio') return { v: Math.round(v * 100) / 100, s: S.num2 };
      if (r.unit === 'wd') return v;
      return valueText(r);
    };

    const sheets = [];
    const overview = { name: name(t.xSheetOverview), cols: [26, 8, 34, 44, 12, 14, 14, 16, 12, 14], freezeRow: 0, rows: [], links: [], tabSelected: true };
    const findings = { name: name(t.xSheetFindings), cols: [8, 30, 16, 40, 22, 14, 12, 12, 12, 16, 16, 40], freezeRow: 1, autoFilterRow: 1, rows: [['ID', t.dColCrit].map(H).concat(actHead.map(H), [H(t.dNote)])] };
    const rels = { name: name(t.xSheetRels), cols: [8, 30, 16, 40, 16, 40, 8, 10, 30], freezeRow: 1, autoFilterRow: 1, rows: [['ID', t.dColCrit].map(H).concat(relHead.map(H), [H(t.dNote)])] };
    const perCheck = [];

    rows.forEach(r => {
      if (!r.items || !r.items.length) return;
      const [cname] = crit[r.id];
      const isRel = !!r.items[0].r;
      const sh = { name: name(String(r.id) + ' ' + cname), freezeRow: 1, autoFilterRow: 1, rows: [], cols: isRel ? [16, 40, 16, 40, 8, 10, 30] : [16, 40, 22, 14, 12, 12, 12, 16, 16, 40] };
      sh.rows.push((isRel ? relHead : actHead).map(H).concat([H(t.dNote)]));
      r.items.forEach(it => {
        const note = noteText(it.note);
        if (isRel) { sh.rows.push(relRow(it.r).concat([note])); rels.rows.push([String(r.id), cname].concat(relRow(it.r), [note])); }
        else { sh.rows.push(actRow(it.a).concat([note])); findings.rows.push([String(r.id), cname].concat(actRow(it.a), [note])); }
      });
      perCheck.push(sh);
      r._sheet = sh.name;
    });

    // baseline variance: full activity table and WBS summary (only when a baseline is matched)
    let varSheet = null, wbsSheet = null;
    if (pr.varianceRows && pr.varianceRows.length && s.hasBaseline) {
      const dt = d => (d ? { v: d, s: S.date } : null);
      varSheet = { name: name(t.xSheetVar), cols: [16, 40, 22, 14, 12, 12, 12, 12, 12, 12, 12, 12, 12], freezeRow: 1, autoFilterRow: 1,
        rows: [[t.dId, t.dName, t.xWbs, t.xActStatus, t.xBlStart, t.xBlFinish, t.xStart, t.xFinish, t.xVStart, t.xVFinish, t.xBlDur, t.xDur, t.xVDur].map(H)] };
      pr.varianceRows.slice().sort((x, y) => (y.vFinish ?? -1e9) - (x.vFinish ?? -1e9)).forEach(v => varSheet.rows.push([
        v.a.id, v.a.name, v.a.wbs || '', t.actStatus[v.a.status] || v.a.status, dt(v.blStart), dt(v.blFinish), dt(v.start), dt(v.finish),
        v.vStart, v.vFinish, num1(v.blDur), num1(v.dur), num1(v.vDur)]));
      const e05 = rows.find(r => r.id === 'E05');
      if (e05 && e05.wbsRows && e05.wbsRows.length) {
        wbsSheet = { name: name(t.xSheetWbs), cols: [44, 12, 12, 16, 14], freezeRow: 1, autoFilterRow: 1, rows: [['WBS', t.xN, t.xLate, t.xMax, t.xMedian].map(H)] };
        e05.wbsRows.forEach(w => wbsSheet.rows.push([w.wbs, w.n, w.late, w.max, w.median]));
        e05._sheet = wbsSheet.name;
      }
      const e03 = rows.find(r => r.id === 'E03');
      if (e03) e03._sheet = varSheet.name;
    }

    // overview
    const O = overview.rows;
    O.push([{ v: t.xTitle, s: S.title }]);
    O.push([{ v: t.xPrivacy, s: S.muted }]);
    O.push([]);
    [[t.sProject, s.project], [t.sFormat, s.format === 'XER' ? 'Primavera P6 (XER)' : 'MS Project (XML)'], [t.sDataDate, s.dataDate ? { v: s.dataDate, s: S.date } : '–'],
     [t.sFinish, s.finish ? { v: s.finish, s: S.date } : '–'], [t.sActs, `${s.incomplete} / ${s.complete}`], [t.sRels, s.relationships], [t.sBaseline, s.hasBaseline ? t.yes : t.no],
     [t.xGenerated, { v: new Date(), s: S.datetime }], ['DCMA-14', `${s.passed} / ${s.assessed}`],
     [t.xEngine, state.cpt && state.cpt.engine ? 'cpp-cpm-engine ' + state.cpt.engine + ' (MIT, Critical Path Partners)' : '–']]
      .forEach(([k, v]) => O.push([{ v: k, s: S.bold }, '', v]));
    O.push([]);
    const headRow = O.length + 1;
    O.push([t.xLayer, 'ID', t.dColCrit, t.xDesc, t.dColCount, t.dColResult, t.dColThr, t.dColStatus, t.xFindings, ''].map(H));
    overview.freezeRow = headRow;
    rows.forEach(r => {
      const [cname, cdesc] = crit[r.id];
      const countTxt = r.unit === 'idx' || r.unit === 'ratio' || r.unit === 'wd' || r.unit === '' || r.id === 12 || r.status === 'nobl' || r.status === 'manual' ? '' : `${r.count} / ${r.base}`;
      const line = [t.layer[layerOf(r)], String(r.id), cname, { v: cdesc, s: S.wrap }, countTxt, resultCell(r), thrText(r), { v: t.st[r.status], s: statusStyle(r.status) }, r.items ? r.items.length : 0, r._sheet ? { v: t.xOpen, s: S.link } : ''];
      O.push(line);
      if (r._sheet) overview.links.push({ ref: 'J' + O.length, sheet: r._sheet });
    });
    O.push([]);
    O.push([{ v: t.xDisclaimer, s: S.muted }]);

    // critical path (engine)
    const cp = { name: name(t.xSheetCP), cols: [6, 16, 40, 14, 18, 18, 12], freezeRow: 0, rows: [] };
    const c = state.cpt;
    if (c && c.base && c.chainActs) {
      cp.rows.push([{ v: crit[12][0], s: S.title }]);
      cp.rows.push([{ v: t.cptReason && t.cptReason[c.reason] ? t.cptReason[c.reason](c) : String(c.reason || ''), s: S.wrap }]);
      cp.rows.push([]);
      cp.rows.push([t.xSeq, t.dId, t.dName, t.xActStatus, t.xES, t.xEF, t.xTF].map(H));
      cp.freezeRow = cp.rows.length;
      c.chainActs.forEach((a, i) => {
        const n = c.nodeFor(a) || {};
        const toDate = v => { if (!v) return null; const m = /^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}):(\d{2}))?/.exec(v); return m ? { v: new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)), s: S.datetime } : v; };
        cp.rows.push([i + 1, a.id, a.name, t.actStatus[a.status] || a.status, toDate(n.early_start_dt), toDate(n.early_finish_dt), num1(n.tf_working_days)]);
      });
    }

    // method
    const m = { name: name(t.xSheetMethod), cols: [8, 30, 60, 14, 50], freezeRow: 1, rows: [['ID', t.dColCrit, t.xDesc, t.dColThr, t.xSource].map(H)] };
    rows.forEach(r => { const [cname, cdesc] = crit[r.id]; m.rows.push([String(r.id), cname, { v: cdesc, s: S.wrap }, thrText(r), SOURCES[r.id] || '']); });
    m.rows.push([]);
    m.rows.push([{ v: 'cpp-cpm-engine © Dana Fitkowski / Critical Path Partners – MIT License – github.com/danafitkowski/cpp-cpm-engine', s: S.muted }]);
    m.rows.push([{ v: 'DCMA = Defense Contract Management Agency (US); GAO = GAO-16-89G Schedule Assessment Guide. dincerkose.com is not affiliated with either.', s: S.muted }]);

    sheets.push(overview, findings);
    if (rels.rows.length > 1) sheets.push(rels);
    if (cp.rows.length) sheets.push(cp);
    if (varSheet) sheets.push(varSheet);
    if (wbsSheet) sheets.push(wbsSheet);
    sheets.push(...perCheck, m);
    if (findings.rows.length === 1) findings.rows.push([t.none]);

    const u8 = X.build(sheets, { title: t.xTitle + ' – ' + s.project, creator: 'dincerkose.com' });
    const blob = new Blob([u8], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a = document.createElement('a');
    const dd = s.dataDate ? `${s.dataDate.getFullYear()}-${String(s.dataDate.getMonth() + 1).padStart(2, '0')}-${String(s.dataDate.getDate()).padStart(2, '0')}` : 'report';
    a.href = URL.createObjectURL(blob);
    a.download = `Terminplanpruefung_${(pr.shortName || 'schedule').replace(/[^\w.-]+/g, '_')}_${dd}.xlsx`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    rows.forEach(r => { delete r._sheet; });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const drop = $('[data-drop]'), input = $('[data-file]');
    input.addEventListener('change', () => { if (input.files.length) handleFiles([...input.files]); input.value = ''; });
    ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
    drop.addEventListener('drop', e => { if (e.dataTransfer.files.length) handleFiles([...e.dataTransfer.files]); });
    $('[data-demo]').addEventListener('click', loadDemo);
    $('[data-sel-project]').addEventListener('change', e => { state.current = e.target.value; if (state.baseline === state.current) state.baseline = ''; renderSelects(); run(); });
    $('[data-sel-baseline]').addEventListener('change', e => { state.baseline = e.target.value; run(); });
    $('[data-csv]').addEventListener('click', csv);
    $('[data-xlsx]').addEventListener('click', xlsxReport);
    $('[data-print]').addEventListener('click', () => window.print());
    const tb = $('[data-tbody]');
    tb.addEventListener('click', e => { if (e.target.closest('a')) return; const row = e.target.closest('tr.row'); if (row) toggle(row.dataset.id); });
    tb.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('tr.row')) { e.preventDefault(); toggle(e.target.dataset.id); } });
  });
  document.addEventListener('site:lang', () => { renderSelects(); render(); });
})();

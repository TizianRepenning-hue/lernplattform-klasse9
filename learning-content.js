const S=[
['Deutsch','📚','lang','Sprache, Literatur und Texte','Argumentation|Eine Erörterung braucht eine klare These, passende Argumente und Beispiele sowie ein begründetes Fazit.|Was gehört zu einem guten Argument?|Behauptung, Begründung und Beispiel;Nur eine Meinung;Viele Fremdwörter|0','Kurzgeschichten|Achte bei Kurzgeschichten auf Figuren, Konflikt, Wendepunkt und einen möglichen offenen Schluss.|Was ist typisch für viele Kurzgeschichten?|Eine lange Vorgeschichte;Ein offener Schluss;Viele Kapitel|1','Grammatik|Nebensätze werden oft durch Konjunktionen oder Relativpronomen eingeleitet.|Welches Wort leitet häufig einen Kausalsatz ein?|weil;obwohl;damit|0'],
['Englisch','🇬🇧','lang','Grammar, vocabulary and writing','Tenses|The present perfect uses have/has + past participle for experiences or actions connected to the present.|She … never been to London.|have;has;was|1','If-clauses|First conditional: If + present simple, will + infinitive.|If it rains, we … at home.|stay;will stay;stayed|1','Comment writing|A good comment states an opinion, supports it with reasons and examples, and ends with a conclusion.|What supports your opinion?|Reasons and examples;Only repetition;Unrelated facts|0'],
['Französisch / 2. Fremdsprache','🗣️','lang','Wortschatz, Zeiten und Kommunikation','Passé composé|Das passé composé wird meist mit avoir oder être und dem participe passé gebildet.|Welche Form ist passé composé?|je mange;j’ai mangé;je mangerai|1','Wegbeschreibung|Nützliche Wendungen: tournez à gauche, continuez tout droit, près de.|Was bedeutet „à gauche“?|rechts;geradeaus;links|2'],
['Mathematik','➗','stem','Funktionen, Geometrie und Wahrscheinlichkeit','Lineare Funktionen|Eine lineare Funktion hat die Form y = mx + b. m ist die Steigung, b der y-Achsenabschnitt.|Bei y = 3x + 2 ist die Steigung …|2;3;5|1','Quadratische Funktionen|Die Normalparabel y = x² hat ihren Scheitelpunkt bei (0, 0) und ist nach oben geöffnet.|Was ist (-3)²?|-9;-6;9|2','Pythagoras|Im rechtwinkligen Dreieck gilt a² + b² = c². c ist die Hypotenuse.|Welche Seite ist c?|Hypotenuse;kürzeste Kathete;immer die Grundseite|0','Wahrscheinlichkeit|Bei gleich wahrscheinlichen Ergebnissen: günstige Ergebnisse geteilt durch mögliche Ergebnisse.|Chance für Kopf bei einer fairen Münze?|1/4;1/2;1|1'],
['Biologie','🧬','stem','Zellen, Genetik und Ökologie','DNA und Gene|Die DNA speichert Erbinformation. Ein Gen ist ein DNA-Abschnitt mit Information für ein funktionelles Produkt.|Wo liegt die Erbinformation?|In der DNA;In der Zellwand;Im Blutplasma|0','Ökosysteme|Ein Ökosystem besteht aus Biotop (Lebensraum) und Biozönose (Lebensgemeinschaft).|Was bezeichnet Biozönose?|Lebensraum;Lebensgemeinschaft;Klima|1'],
['Chemie','⚗️','stem','Atombau, Bindungen und Reaktionen','Atombau|Ein Atom besteht aus einem Kern mit Protonen und Neutronen sowie einer Elektronenhülle.|Welche Ladung hat ein Proton?|positiv;negativ;neutral|0','Chemische Reaktionen|Bei Reaktionen werden Atome neu angeordnet. In einem geschlossenen System bleibt die Gesamtmasse erhalten.|Was passiert mit den Atomen?|Sie verschwinden;Sie werden neu angeordnet;Sie werden zu nichts|1'],
['Physik','🔭','stem','Elektrizität, Energie und Bewegung','Elektrische Spannung|Die Spannung U gibt Energie pro Ladungsmenge an. Einheit: Volt (V).|In welcher Einheit misst man Spannung?|Ampere;Volt;Ohm|1','Kraft|Kräfte können Körper beschleunigen, abbremsen oder verformen. Einheit: Newton (N).|Wie heißt die Einheit der Kraft?|Joule;Watt;Newton|2'],
['Geschichte','🏛️','soc','Umbrüche, Demokratie und Zeitgeschichte','Industrialisierung|Maschinen und Fabriken steigerten die Produktion und veränderten Arbeit, Städte und Gesellschaft.|Was war typisch?|Mehr Fabrikarbeit;Weniger Städte;Keine technischen Neuerungen|0','Demokratie|Demokratische Ordnungen beruhen unter anderem auf Wahlen, Grundrechten und Gewaltenteilung.|Wozu dient Gewaltenteilung?|Macht konzentrieren;Macht aufteilen und kontrollieren;Wahlen abschaffen|1'],
['Erdkunde','🌍','soc','Klima, Globalisierung und Räume','Klimazonen|Klimazonen unterscheiden sich unter anderem durch Temperatur und Niederschlag im Jahresverlauf.|Was prägt das Klima?|Nur Sprache;Temperatur und Niederschlag;Einwohnerzahl|1','Globalisierung|Globalisierung beschreibt weltweite Verflechtungen von Wirtschaft, Politik, Kultur und Kommunikation.|Was ist ein Beispiel?|Internationale Lieferketten;Lokaler Spaziergang;Regentag|0'],
['Politik-Wirtschaft','⚖️','soc','Grundrechte, Staat und Wirtschaft','Grundgesetz|Das Grundgesetz ist die Verfassung Deutschlands. Grundrechte schützen zentrale Freiheiten und Menschenwürde.|Welcher Artikel schützt die Menschenwürde?|Artikel 1;Artikel 20;Artikel 100|0','Soziale Marktwirtschaft|Sie verbindet Wettbewerb mit sozialem Ausgleich und staatlichen Regeln.|Was ist ein Ziel?|Markt ohne Regeln;Markt und sozialer Ausgleich;Abschaffung aller Unternehmen|1'],
['Musik','🎵','other','Musik verstehen und gestalten','Dynamik|Dynamik bezeichnet die Lautstärke. Piano bedeutet leise, forte bedeutet laut.|Was bedeutet forte?|leise;laut;schnell|1','Instrumente|Orchesterinstrumente werden oft in Streicher, Holzbläser, Blechbläser und Schlagwerk eingeteilt.|Zu welcher Gruppe gehört die Trompete?|Blechbläser;Streicher;Holzbläser|0'],
['Kunst','🎨','other','Bildanalyse und Gestaltung','Komposition|Komposition meint die Anordnung der Bildelemente. Linien, Kontraste und Perspektive lenken den Blick.|Was meint Komposition?|Anordnung der Bildelemente;Bildgröße;Preis eines Bildes|0','Farbwirkung|Warme Farben wie Rot und Orange können Nähe oder Aktivität vermitteln.|Welche Farbe ist warm?|Blau;Orange;Türkis|1'],
['Informatik','💻','other','Algorithmen, Daten und digitale Systeme','Algorithmen|Ein Algorithmus ist eine eindeutige Schrittfolge zur Lösung einer Aufgabe.|Was kennzeichnet einen Algorithmus?|Klare Schrittfolge;Zufällige Idee;Ein einzelnes Gerät|0','Datenschutz|Personenbezogene Daten beziehen sich auf eine identifizierte oder identifizierbare Person.|Was ist personenbezogen?|Zahl ohne Bezug;Private E-Mail-Adresse;Farbe eines Baumes|1'],
['Religion / Werte und Normen','🕊️','soc','Ethik, Weltanschauungen und Verantwortung','Ethisches Urteil|Ein ethisches Urteil wägt Werte, Folgen und Perspektiven ab und begründet eine Entscheidung.|Was gehört dazu?|Bauchgefühl;Abwägung und Begründung;Mehrheit ungeprüft|1','Toleranz|Toleranz bedeutet, andere Überzeugungen zu respektieren, solange die Rechte anderer geachtet werden.|Was bedeutet Toleranz?|Jede Meinung teilen;Andere Überzeugungen respektieren;Nie Fragen stellen|1'],
['Sport','🏃','other','Bewegung, Training und Fairness','Ausdauer|Ausdauer ist die Fähigkeit, eine Belastung über längere Zeit aufrechtzuerhalten. Erholung gehört zu gesundem Training.|Was beschreibt Ausdauer?|Belastung länger aufrechterhalten;Nur Maximalkraft;Beweglichkeit|0','Fair Play|Fair Play bedeutet Regeln einzuhalten, andere zu respektieren und Verantwortung zu übernehmen.|Was passt dazu?|Regeln brechen;Respektvoll umgehen;Andere ausschließen|1']
];

S[0].push(
'Kommasetzung|Nebensätze werden durch Kommas abgetrennt.|Welcher Satz ist richtig?|Ich glaube dass du kommst.;Ich glaube, dass du kommst.;Ich, glaube dass du kommst.|1',
'Das oder dass?|„Das“ ist Artikel oder Pronomen; „dass“ leitet einen Nebensatz ein.|Welche Form stimmt?|Ich hoffe, dass du kommst.;Ich hoffe, das du kommst.;Ich hoffe dass, du kommst.|0',
'Großschreibung|Nomen und nominalisierte Verben werden großgeschrieben.|Welche Form ist richtig?|beim lesen;beim Lesen;Beim lesen|1',
'Direkte Rede|Wörtliche Rede wird mit Anführungszeichen und passender Zeichensetzung markiert.|Welche Form ist richtig?|Sie sagte: „Ich komme später.“;Sie sagte „Ich komme später“.;Sie sagte, „Ich komme später.“|0',
'Wortarten|Adjektive beschreiben Eigenschaften.|Welche Wortart ist „freundlich“?|Nomen;Verb;Adjektiv|2',
'Satzglieder|Die Umstellprobe hilft, Satzglieder zu erkennen.|Was ist das Subjekt in „Mia liest ein Buch“?|Mia;liest;ein Buch|0',
'Aktiv und Passiv|Im Passiv steht die Handlung im Vordergrund.|Welcher Satz ist Passiv?|Der Ball wird geworfen.;Mia wirft den Ball.;Mia wirft weit.|0',
'Textanalyse|Eine Analyse untersucht Inhalt, Aufbau und Sprache mit Textbelegen.|Was gehört in eine Analyse?|Nur Nacherzählung;Aussage mit Textbeleg;Meinung ohne Beleg|1',
'Stilmittel|Eine Metapher ist ein bildhafter Ausdruck.|Was ist eine Metapher?|Bildhafter Ausdruck;Frage;Reim|0',
'Argumentation|Ein Gegenargument berücksichtigt eine andere Position.|Wozu dient ein Gegenargument?|Andere Sicht berücksichtigen;Thema wechseln;Belege vermeiden|0'
);
S.push(['Spanisch','🇪🇸','lang','Vocabulario · gramática · lectura · conversación',
'Saludos|„Buenos días“ bedeutet Guten Morgen oder Guten Tag.|Was bedeutet „¿Cómo te llamas?“|Wie heißt du?;Wie alt bist du?;Wo wohnst du?|0',
'Ser und estar|Ser beschreibt oft Identität und Eigenschaften; estar häufig Ort oder Zustand.|Madrid ___ en España.|es;está;soy|1',
'Artikel|Spanische Nomen haben meist grammatisches Geschlecht.|Welcher Artikel passt zu „casa“?|el;la;los|1',
'Verben auf -ar|Bei yo endet das Präsens regelmäßiger -ar-Verben auf -o.|Wie heißt hablar für tú?|hablas;habla;hablo|0',
'Ser Formen|Soy, eres, es, somos, sois und son sind Formen von ser.|Nosotros ___ estudiantes.|son;somos;sois|1',
'Estar Formen|Estar wird oft für Aufenthaltsorte und Zustände verwendet.|Yo ___ en casa.|estoy;soy;estás|0',
'Gustar|Das Verb richtet sich nach der Sache, die gefällt.|Me ___ las películas.|gusta;gustan;gusto|1',
'Adjektive|Adjektive passen sich in Zahl und oft im Geschlecht an.|las chicas ___|alto;altos;altas|2',
'Fragewörter|Dónde fragt nach einem Ort, cuándo nach Zeit.|Welches Wort fragt nach einem Ort?|cuándo;dónde;quién|1',
'Verneinung|No steht direkt vor dem konjugierten Verb.|Wie sagst du „Ich spreche nicht“?|No hablo.;Hablo no.;No hablar.|0',
'Familia|Madre bedeutet Mutter, padre Vater, hermano Bruder.|Was bedeutet hermana?|Bruder;Schwester;Mutter|1',
'Uhrzeit|„¿Qué hora es?“ fragt nach der Uhrzeit.|Wie sagt man „Es ist ein Uhr“?|Son la una.;Es la una.;Está una.|1',
'Zukunft|Ir a + Infinitiv drückt eine nahe Zukunft oder Absicht aus.|„Voy a comer“ bedeutet …|Ich habe gegessen.;Ich werde essen.;Ich esse nie.|1',
'Leseverstehen|Schlüsselwörter und Kontext helfen beim Verstehen.|Was hilft zuerst?|Jedes Wort sofort nachschlagen;Aufgabe und Schlüsselwörter lesen;Text ignorieren|1',
'Alltag|„¿Cuánto cuesta?“ fragt nach dem Preis.|Was bedeutet „¿Cuánto cuesta?“|Wie spät ist es?;Wie viel kostet es?;Wo ist der Bahnhof?|1',
'Pretérito indefinido|Das pretérito indefinido beschreibt abgeschlossene Handlungen in einem abgeschlossenen Zeitraum, zum Beispiel ayer oder la semana pasada. Regelmäßige Endungen: hablar → hablé, hablaste, habló, hablamos, hablasteis, hablaron; comer/vivir → comí, comiste, comió, comimos, comisteis, comieron. Wichtige unregelmäßige Formen: ser/ir → fui, fuiste, fue, fuimos, fuisteis, fueron; tener → tuve; hacer → hice.|Wie lautet „ayer yo ___ (hablar) con Ana“ im indefinido?|hablé;hablo;he hablado|0'
]);

S[1].push(
'Passive voice|The passive focuses on the action or result. Form: be + past participle.|Choose the passive sentence.|The window was broken.;Someone broke the window.;They are breaking the window.|0',
'Reported speech|In reported speech, pronouns and often verb tenses change to fit the reporting context.|He said, “I am tired.” becomes …|He said he is tired.;He said he was tired.;He says he tired.|1',
'Relative clauses|Relative clauses give more information about a noun. Common relative pronouns are who, which and that.|A person ___ helps others is kind.|which;who;where|1',
'Linking words|Linking words show relationships such as contrast, reason or result.|Which word signals contrast?|because;however;therefore|1'
);
S[3].push(
'Steigung berechnen|Die Steigung zwischen zwei Punkten ist die Änderung von y geteilt durch die Änderung von x.|A(1, 2), B(3, 6): Wie groß ist m?|1;2;4|1',
'Terme vereinfachen|Gleichartige Terme dürfen zusammengefasst werden.|Vereinfache 3x + 2x - 4.|5x - 4;5x + 4;6x - 4|0',
'Binomische Formel|Die erste binomische Formel lautet (a+b)² = a² + 2ab + b².|Wie lautet (x+3)²?|x²+9;x²+6x+9;x²+3x+9|1',
'Prozentrechnung|Prozentwert = Grundwert · Prozentsatz / 100.|Wie viel sind 15 % von 80?|8;12;15|1'
);
S[4].push(
'Zellorganellen|Mitochondrien sind wichtige Orte der Zellatmung und stellen nutzbare Energie bereit.|Welche Funktion haben Mitochondrien?|Energieumwandlung;Fotosynthese;Speicherung der Erbinformation|0',
'Nahrungskette|Pflanzen sind Produzenten. Pflanzenfresser und Fleischfresser sind Konsumenten.|Was ist ein Produzent?|Fuchs;Gras;Pilz als Zersetzer|1',
'Natürliche Selektion|Individuen mit vorteilhaften erblichen Merkmalen können sich unter bestimmten Bedingungen häufiger fortpflanzen.|Was beeinflusst Selektion?|Umweltbedingungen;Wunsch eines Tieres;Absichtliche Veränderung einzelner Gene|0'
);
S[5].push(
'Periodensystem|Elemente sind nach steigender Ordnungszahl angeordnet.|Was gibt die Ordnungszahl an?|Zahl der Protonen;Zahl der Neutronen;Masse in Gramm|0',
'Teilchenmodell|Beim Erwärmen bewegen sich Teilchen im Allgemeinen schneller.|Was passiert beim Erwärmen eines Stoffes?|Teilchen bewegen sich schneller;Teilchen verschwinden;Atome werden größer|0'
);
S[6].push(
'Geschwindigkeit|Geschwindigkeit berechnet sich aus Strecke geteilt durch Zeit: v = s/t.|Ein Weg von 100 m dauert 20 s. Wie groß ist v?|2 m/s;5 m/s;20 m/s|1',
'Energieerhaltung|Energie wird nicht erzeugt oder vernichtet, sondern umgewandelt und übertragen.|Was gilt für Energie in einem abgeschlossenen System?|Sie bleibt erhalten;Sie verschwindet;Sie entsteht aus dem Nichts|0'
);
S[7].push(
'Quellenkritik|Historische Quellen müssen nach Urheber, Zeit, Absicht, Adressaten und Aussagewert untersucht werden.|Was ist eine wichtige Frage an eine Quelle?|Wer hat sie warum erstellt?;Ist sie schön gestaltet?;Wie lang ist sie?|0',
'Industriegesellschaft|Die Industrialisierung führte unter anderem zu Urbanisierung, neuen Arbeitsformen und sozialen Fragen.|Was bedeutet Urbanisierung?|Wachstum der Städte;Rückgang von Handel;Landwirtschaft ohne Maschinen|0'
);
S[8].push(
'Bevölkerungsentwicklung|Geburtenrate, Sterberate und Migration beeinflussen die Bevölkerungszahl.|Was bedeutet Migration?|Wanderung von Menschen;Wetterwechsel;Geburtenzahl|0',
'Nachhaltigkeit|Nachhaltige Entwicklung berücksichtigt ökologische, soziale und wirtschaftliche Folgen langfristig.|Welche Entscheidung ist eher nachhaltig?|Ressourcen verschwenden;Reparieren und wiederverwenden;Einwegprodukte bevorzugen|1'
);

S[2].push(
'Passé composé mit être|Einige Bewegungsverben bilden das passé composé mit être. Das Partizip stimmt dann häufig mit dem Subjekt überein.|Welche Form ist richtig?|Elle est allé.;Elle est allée.;Elle a allée.|1',
'Imparfait|Das imparfait beschreibt häufig Gewohnheiten oder andauernde Situationen in der Vergangenheit.|Welche Aussage passt zum imparfait?|Eine einmalige abgeschlossene Handlung;Eine frühere Gewohnheit;Eine feste Zukunftsabsicht|1',
'Pronomen|Direkte Objektpronomen wie le, la und les stehen meist vor dem konjugierten Verb.|Je vois Marie. → Je ___ vois.|la;le;les|0'
);
S[4].push(
'Zellatmung|Bei der Zellatmung wird Glucose mithilfe von Sauerstoff abgebaut. Dabei wird Energie für die Zelle verfügbar.|Wo findet ein wichtiger Teil der Zellatmung statt?|Mitochondrien;Zellwand;Chloroplasten|0',
'Ökologische Nische|Die ökologische Nische beschreibt die Ansprüche einer Art an ihre Umwelt und ihre Rolle im Ökosystem.|Was gehört zur ökologischen Nische?|Nur der Aufenthaltsort;Ansprüche und Rolle einer Art;Nur die Körpergröße|1',
'Natürliche Selektion|Individuen mit vorteilhaften erblichen Merkmalen können sich unter bestimmten Umweltbedingungen häufiger fortpflanzen.|Was beeinflusst Selektion?|Umweltbedingungen;Zufällige Schulnoten;Die Tageszeit allein|0'
);
S[5].push(
'Säuren und Basen|Säuren bilden in wässriger Lösung Oxonium-Ionen. Basische Lösungen enthalten Hydroxid-Ionen.|Welchen pH-Wert hat eine neutrale Lösung bei Raumtemperatur ungefähr?|0;7;14|1',
'Teilchenmodell|Stoffe bestehen aus Teilchen, die sich bewegen. Temperatur beeinflusst ihre Bewegungsenergie.|Was passiert beim Erwärmen meist?|Teilchen bewegen sich schneller;Teilchen verschwinden;Alle Stoffe werden fest|0'
);
S[6].push(
'Energieerhaltung|Energie wird nicht erzeugt oder vernichtet, sondern von einer Form in eine andere umgewandelt.|Was gilt für die Gesamtenergie in einem abgeschlossenen System?|Sie bleibt erhalten;Sie wird immer größer;Sie verschwindet|0',
'Optik|Bei der Reflexion wird Licht an einer Oberfläche zurückgeworfen. Einfallswinkel und Reflexionswinkel sind gleich groß.|Was gilt am Spiegel?|Einfallswinkel = Reflexionswinkel;Beide Winkel sind immer 90°;Licht wird vollständig geschluckt|0'
);
S[7].push(
'Industriegesellschaft|Die Industrialisierung veränderte Arbeitswelten, Städte, Verkehr und soziale Lebensbedingungen.|Welche Entwicklung gehört dazu?|Ausbau von Fabriken und Eisenbahnen;Vollständiger Verzicht auf Maschinen;Ende des Städtewachstums|0',
'Weimarer Republik|Die Weimarer Republik war die erste parlamentarische Demokratie in Deutschland und stand vor politischen und wirtschaftlichen Herausforderungen.|Was bedeutet parlamentarische Demokratie?|Regierung hängt vom Parlament ab;Eine Person entscheidet allein;Es gibt keine Wahlen|0'
);
S[8].push(
'Stadtklima|Städte können sich stärker erwärmen als ihr Umland. Versiegelte Flächen und wenig Grün verstärken den Effekt.|Was kann Städte abkühlen?|Mehr Bäume und Grünflächen;Mehr versiegelte Flächen;Weniger Schatten|0',
'Ressourcennutzung|Rohstoffe sind unterschiedlich verfügbar. Recycling und langlebige Produkte können den Ressourcenverbrauch senken.|Was schont Ressourcen?|Wegwerfprodukte;Reparieren und Wiederverwenden;Unnötiger Neukauf|1'
);
S[9].push(
'Wahlen|Allgemeine, unmittelbare, freie, gleiche und geheime Wahlen sind wichtige demokratische Wahlgrundsätze.|Was bedeutet „geheim“?|Niemand muss öffentlich zeigen, wen er wählt;Alle stimmen gemeinsam laut ab;Die Stimmen werden nicht gezählt|0',
'Inflation|Inflation beschreibt einen allgemeinen Anstieg des Preisniveaus. Dadurch sinkt die Kaufkraft des Geldes.|Was bedeutet Kaufkraftverlust?|Man kann für denselben Geldbetrag weniger kaufen;Alle Preise sinken;Geld wird schwerer|0'
);
S[12].push(
'Binärsystem|Computer verarbeiten Informationen intern unter anderem mit den Zuständen 0 und 1.|Welche Ziffern nutzt das Binärsystem?|0 und 1;1 und 2;0 bis 9|0',
'Quellenkritik|Digitale Informationen sollten auf Urheber, Datum, Belege und mögliche Interessen geprüft werden.|Was ist ein guter Faktencheck?|Mehrere verlässliche Quellen vergleichen;Nur Überschriften lesen;Unbekannte Posts ungeprüft teilen|0'
);
S.push(
['Latein','🏛️','lang','Grundlagen · Grammatik · Übersetzung',
'Deklination|Lateinische Nomen verändern ihre Endung je nach Kasus und Numerus.|Welcher Kasus bezeichnet häufig das Subjekt?|Nominativ;Akkusativ;Ablativ|0',
'Präsens|Die Verbform zeigt Person und Numerus an.|Welche Form bedeutet „du lobst“?|laudat;laudas;laudamus|1',
'Akkusativ|Der Akkusativ bezeichnet häufig das direkte Objekt.|Welcher Satzteil steht im Akkusativ: „Puella rosam videt“?|Puella;rosam;videt|1',
'Übersetzung|Beim Übersetzen helfen Prädikat, Kasusendungen und Satzbeziehungen.|Was sollte man zuerst suchen?|Prädikat;Längstes Wort;Satzzeichen allein|0'
],
['Wirtschaft & Verbraucherbildung','💶','soc','Geld · Konsum · Verträge · Nachhaltigkeit',
'Werbung|Werbung möchte Aufmerksamkeit erzeugen und Kaufentscheidungen beeinflussen.|Was ist ein typisches Werbeziel?|Produkt bekannt machen;Neutrale Berichterstattung;Preise grundsätzlich senken|0',
'Verbrauchervertrag|Verträge regeln Rechte und Pflichten. Vor einem Kauf sollte man Bedingungen und Kosten prüfen.|Worauf sollte man achten?|Preis und Vertragsbedingungen;Nur die Farbe;Nur die Werbung|0',
'Budget|Ein Budget stellt Einnahmen und Ausgaben gegenüber.|Was zeigt ein Haushaltsbudget?|Wie Geld eingeplant wird;Nur die Lieblingsmarke;Die Temperatur|0',
'Nachhaltiger Konsum|Langlebige, reparierbare Produkte können Ressourcen sparen.|Welche Wahl ist oft ressourcenschonender?|Reparieren statt sofort ersetzen;Jedes Jahr neu kaufen;Einweg statt Mehrweg|0'
],
['Medienbildung','🧠','other','Informationskompetenz · Datenschutz · digitale Kommunikation',
'Desinformation|Desinformation sind absichtlich verbreitete falsche oder irreführende Informationen.|Was hilft beim Prüfen einer Nachricht?|Quelle und Belege vergleichen;Nur Likes zählen;Ein Bild als Beweis nehmen|0',
'Passwörter|Lange, einzigartige Passwörter erhöhen die Sicherheit von Konten.|Was ist sinnvoll?|Ein Passwort überall;Für jedes Konto ein eigenes Passwort;Passwort öffentlich teilen|1',
'Urheberrecht|Geschützte Werke dürfen nicht einfach ohne Erlaubnis beliebig kopiert und veröffentlicht werden.|Was ist vor dem Teilen eines Bildes wichtig?|Nutzungsrechte prüfen;Urheber entfernen;Quelle verschweigen|0',
'Digitale Kommunikation|Nachrichten können missverständlich wirken. Respektvolle Sprache und Kontext helfen.|Was ist bei Konflikten im Chat sinnvoll?|Sachlich nachfragen;Sofort beleidigen;Private Inhalte weiterleiten|0'
]
);
// Zusatzmodule: drei vertiefende Lernpfade je Fach, zusätzlich zu den bisherigen Unterrichtsthemen.
const EXTRA_LEARNING_PATHS = {
 'Deutsch':[
  ['Satzbau und Satzgefüge','Ein Satz kann aus einem Hauptsatz und einem oder mehreren Nebensätzen bestehen. Hauptsätze können allein stehen; Nebensätze ergänzen Informationen und werden häufig durch weil, obwohl, dass oder Relativpronomen eingeleitet. Das finite Verb steht im deutschen Nebensatz normalerweise am Ende. Prüfe beim Bestimmen zuerst die finiten Verben und ordne ihnen die Satzteile zu.','Wo steht das finite Verb im typischen deutschen Nebensatz?',['Am Ende','Immer an erster Stelle','Direkt nach dem Subjekt'],0],
  ['Argumente überzeugend belegen','Ein überzeugender Argumentationsabsatz verbindet These, Begründung und Beispiel. Die These formuliert den Gedanken, die Begründung erklärt ihn und das Beispiel macht ihn überprüfbar. Ein Gegenargument sollte fair wiedergegeben und anschließend sachlich eingeordnet werden.','Welche Reihenfolge ist für einen Argumentationsabsatz besonders sinnvoll?',['These – Begründung – Beispiel','Beispiel – Schluss – Thema','Nur Behauptungen'],0],
  ['Gedichte untersuchen','Bei einer Gedichtanalyse untersuchst du Thema, Sprecher, Stimmung, Aufbau, Reim, Rhythmus und sprachliche Bilder. Entscheidend ist nicht das bloße Aufzählen von Stilmitteln, sondern ihre Wirkung im Zusammenhang. Belege Beobachtungen mit kurzen Zitaten und erkläre, wie sie die Aussage unterstützen.','Was gehört zu einer gelungenen Gedichtanalyse?',['Stilmittel nennen und ihre Wirkung erklären','Nur den Inhalt nacherzählen','Nur das Reimschema aufschreiben'],0]
 ],
 'Spanisch':[
  ['Pretérito perfecto','Das pretérito perfecto beschreibt häufig vergangene Handlungen mit Bezug zur Gegenwart. Es wird aus der Präsensform von haber und dem Partizip gebildet: he hablado, has comido, ha vivido. Regelmäßige Partizipien enden auf -ado bei -ar-Verben und -ido bei -er/-ir-Verben.','Wie lautet die Grundform des pretérito perfecto?',['haber im Präsens + participio','ser im Präteritum + Infinitiv','estar + gerundio'],0],
  ['Pretérito indefinido','Das indefinido verwendet man oft für abgeschlossene Ereignisse in einem abgeschlossenen Zeitraum. Regelmäßige Endungen unterscheiden sich nach -ar und -er/-ir: hablé, hablaste, habló; comí, comiste, comió. Häufige unregelmäßige Formen wie fui, tuve und hice musst du gesondert lernen.','Welche Form ist eine typische indefinido-Form von hablar für yo?',['hablé','hablo','he hablado'],0],
  ['Direkte und indirekte Objektpronomen','Direkte Objektpronomen ersetzen ein direktes Objekt: lo, la, los, las. Indirekte Objektpronomen stehen für die Person, der etwas gegeben oder gesagt wird: me, te, le, nos, os, les. Vor einem konjugierten Verb stehen sie normalerweise davor: Lo veo. Bei Infinitiv und Gerundium können sie angehängt werden.','Welches Pronomen ersetzt typischerweise „el libro“ als direktes Objekt?',['lo','le','me'],0]
 ],
 'Englisch':[
  ['Present perfect oder simple past?','Das simple past beschreibt abgeschlossene Ereignisse in einem vergangenen Zeitraum: I visited London last year. Das present perfect verbindet Vergangenheit und Gegenwart oder beschreibt Erfahrungen ohne genaue Zeitangabe: I have visited London. Signalwörter wie yesterday sprechen oft für simple past; ever und never treten häufig beim present perfect auf.','Welche Zeitform passt zu „yesterday“?',['Simple past','Present perfect','Will-future'],0],
  ['Relative clauses','Relative clauses geben zusätzliche Informationen zu Personen oder Dingen. who bezieht sich auf Personen, which auf Dinge und that kann in vielen Fällen beide ersetzen. Defining relative clauses grenzen ein Nomen genauer ein und werden nicht mit Kommas abgetrennt.','Welches Relativpronomen passt typischerweise zu einer Person?',['who','which','where'],0],
  ['Writing: linking words','Linking words machen Texte verständlich und logisch. First, furthermore und finally strukturieren; because und since nennen Gründe; however zeigt einen Gegensatz; therefore leitet eine Folge ein. Wähle Verknüpfungen passend zur Bedeutung statt sie nur möglichst oft einzusetzen.','Welches Wort signalisiert einen Gegensatz?',['however','therefore','because'],0]
 ],
 'Mathematik':[
  ['Terme umformen','Gleichartige Terme darfst du zusammenfassen: 3x + 5x = 8x. Klammern löst du mit dem Distributivgesetz auf: 2(x + 4) = 2x + 8. Achte auf Vorzeichen und darauf, dass nur gleichartige Variablenpotenzen addiert werden dürfen.','Was ergibt 4x + 3x?',['7x','7x²','12x'],0],
  ['Prozentrechnung','Grundwert G ist das Ganze, Prozentsatz p gibt den Anteil in Prozent an und Prozentwert W ist der Anteil. Es gilt W = G · p / 100. Beispiel: 15 % von 80 sind 80 · 15 / 100 = 12. Prüfe, ob dein Ergebnis zur Größenordnung passt.','Wie viel sind 20 % von 50?',['10','20','25'],0],
  ['Daten und Mittelwerte','Das arithmetische Mittel erhältst du, indem du alle Werte addierst und durch ihre Anzahl teilst. Der Median ist der mittlere Wert einer sortierten Liste. Ausreißer beeinflussen das arithmetische Mittel stärker als den Median.','Welcher Wert ist der Median von 2, 4, 9?',['4','5','9'],0]
 ],
 'Biologie':[
  ['Zellorganellen und Aufgaben','Die Zellmembran grenzt die Zelle ab und reguliert Stoffaustausch. Der Zellkern enthält den größten Teil der Erbinformation. Mitochondrien stellen bei der Zellatmung nutzbare Energie bereit. Pflanzenzellen besitzen zusätzlich unter anderem Zellwand, Chloroplasten und eine große Vakuole.','Welche Struktur enthält die Erbinformation?',['Zellkern','Zellwand','Ribosom'],0],
  ['Ökologische Beziehungen','In einem Ökosystem wirken Produzenten, Konsumenten und Destruenten zusammen. Nahrungsketten zeigen vereinfachte Energie- und Stoffbeziehungen; Nahrungsnetze bilden mehrere Verbindungen realistischer ab. Veränderungen einer Population können Folgen für viele andere Arten haben.','Welche Organismen bauen tote organische Stoffe ab?',['Destruenten','Produzenten','Pflanzenfresser'],0],
  ['Genetik: Gene und Merkmale','Gene sind Abschnitte der DNA. Allele sind Varianten eines Gens. Bei der Vererbung erhält ein Nachkomme je eine Erbanlage von jedem Elternteil. Ob ein Merkmal sichtbar wird, hängt vom Erbgang und teilweise auch von Umweltbedingungen ab.','Was ist ein Allel?',['Eine Variante eines Gens','Ein Zellorganell','Ein vollständiges Ökosystem'],0]
 ],
 'Chemie':[
  ['Atombau und Periodensystem','Ein Atom besteht aus einem positiv geladenen Kern mit Protonen und meist Neutronen sowie einer Elektronenhülle. Die Ordnungszahl gibt die Protonenzahl an. Im neutralen Atom ist sie gleich der Elektronenzahl. Die Position im Periodensystem liefert Hinweise auf den Atombau und ähnliche Eigenschaften.','Was gibt die Ordnungszahl an?',['Die Zahl der Protonen','Die Zahl der Neutronen allein','Die Masse des Moleküls'],0],
  ['Chemische Reaktionen','Bei einer chemischen Reaktion werden Atome neu angeordnet; es entstehen neue Stoffe mit anderen Eigenschaften. Die Atome selbst gehen nicht verloren. Deshalb muss eine Reaktionsgleichung auf beiden Seiten dieselbe Anzahl jeder Atomsorte enthalten.','Was muss beim Ausgleichen einer Reaktionsgleichung stimmen?',['Die Anzahl jeder Atomsorte auf beiden Seiten','Die Anzahl der Formeln muss gleich sein','Die Farben der Stoffe'],0],
  ['Säuren und Laugen','Saure Lösungen enthalten Oxonium-Ionen, alkalische Lösungen Hydroxid-Ionen. Der pH-Wert beschreibt, wie sauer oder alkalisch eine wässrige Lösung ist. Indikatoren zeigen den Bereich durch Farbänderung an. Beim Verdünnen verändern sich Konzentration und pH-Wert.','Welche Ionen kennzeichnen alkalische Lösungen?',['Hydroxid-Ionen','Oxonium-Ionen','Chlorid-Ionen allein'],0],
  ['Elementfamilien: Alkalimetalle und Halogene','Elementfamilien stehen im Periodensystem in denselben Hauptgruppen und besitzen deshalb gleich viele Außenelektronen. Alkalimetalle stehen in Gruppe 1 (Wasserstoff gehört nicht zu ihnen). Sie besitzen ein Außenelektron, geben es leicht ab und bilden einfach positiv geladene Ionen. Typische Vertreter sind Lithium, Natrium und Kalium; ihre Reaktivität nimmt von oben nach unten zu. Halogene stehen in Gruppe 17 und besitzen sieben Außenelektronen. Sie nehmen bei Reaktionen häufig ein Elektron auf und bilden einfach negativ geladene Halogenid-Ionen. Zu ihnen gehören Fluor, Chlor, Brom und Iod. Die Reaktivität der Halogene nimmt innerhalb der Gruppe von oben nach unten ab. Beispiel: Natrium gibt ein Elektron an Chlor ab. Es entstehen Na⁺ und Cl⁻, die sich aufgrund ihrer entgegengesetzten Ladungen anziehen und Natriumchlorid bilden. Reaktionsgleichung: 2 Na + Cl₂ → 2 NaCl.','Welche Ionen entstehen bei der Reaktion von Natrium mit Chlor?',['Na⁺ und Cl⁻','Na⁻ und Cl⁺','Na²⁺ und Cl²⁻'],0],
 ],
 'Physik':[
  ['Geschwindigkeit berechnen','Die mittlere Geschwindigkeit berechnest du mit v = s / t. Strecke s und Zeit t müssen in passenden Einheiten eingesetzt werden. Für km/h und m/s gilt: 1 m/s = 3,6 km/h. Unterscheide Durchschnittsgeschwindigkeit und momentane Geschwindigkeit.','Welche Formel beschreibt die mittlere Geschwindigkeit?',['v = s / t','v = s · t','v = t / s'],0],
  ['Elektrischer Stromkreis','Ein geschlossener Stromkreis ermöglicht Stromfluss. Die Stromstärke wird in Ampere, die Spannung in Volt und der Widerstand in Ohm gemessen. In einer Reihenschaltung ist die Stromstärke überall gleich; in einer Parallelschaltung liegt an jedem parallelen Zweig dieselbe Spannung an.','Welche Einheit hat die elektrische Spannung?',['Volt','Ampere','Ohm'],0],
  ['Kräfte und Wechselwirkungen','Kräfte können Bewegungen ändern oder Körper verformen. Die Einheit ist Newton. Kräfte treten als Wechselwirkung paarweise auf: Übt Körper A eine Kraft auf B aus, wirkt eine gleich große entgegengesetzte Kraft von B auf A.','In welcher Einheit misst man Kräfte?',['Newton','Joule','Watt'],0]
 ],
 'Geschichte':[
  ['Historische Quellen prüfen','Untersuche bei einer Quelle Urheber, Zeit, Ort, Adressaten, Anlass und Absicht. Trenne Quelleninhalt von deiner Deutung. Eine Quelle zeigt eine Perspektive und muss mit weiteren Belegen verglichen werden, bevor du allgemeine Aussagen ableitest.','Warum sollte man eine Quelle mit anderen Belegen vergleichen?',['Weil jede Quelle eine begrenzte Perspektive zeigt','Damit man den Urheber ignoriert','Damit man nur eine Meinung übernimmt'],0],
  ['Ursache und Folge','Historische Ereignisse haben meist mehrere langfristige und kurzfristige Ursachen. Unterscheide Anlass, strukturelle Bedingungen und Folgen. Vermeide einfache Ein-Ursachen-Erklärungen und prüfe, welche Gruppen unterschiedlich betroffen waren.','Was ist bei historischen Erklärungen sinnvoll?',['Mehrere Ursachen und Folgen unterscheiden','Nur den letzten Auslöser nennen','Alle Entwicklungen als unvermeidbar darstellen'],0],
  ['Zeitleisten und Epochen','Eine Zeitleiste ordnet Ereignisse chronologisch. Epochen sind nachträgliche Ordnungshilfen und haben keine überall exakt gleichen Grenzen. Achte auf Übergänge und darauf, dass Entwicklungen in verschiedenen Regionen unterschiedlich verlaufen können.','Was zeigt eine Zeitleiste vor allem?',['Die zeitliche Reihenfolge von Ereignissen','Die räumliche Entfernung','Die Wichtigkeit nach Meinung einer Person'],0]
 ],
 'Erdkunde':[
  ['Klimadiagramme auswerten','Ein Klimadiagramm zeigt meist monatliche Durchschnittstemperaturen und Niederschläge. Lies zuerst Ort und Zeitraum, beschreibe anschließend Temperaturverlauf und Niederschlagsverteilung und leite erst danach mögliche Klimamerkmale ab. Begründe jede Zuordnung mit Daten.','Welche Angaben zeigt ein typisches Klimadiagramm?',['Temperatur und Niederschlag','Nur Bevölkerungszahlen','Nur Höhenlinien'],0],
  ['Stadtentwicklung','Städte verändern sich durch Wohnungsbau, Verkehr, Wirtschaft und Bevölkerungsentwicklung. Begriffe wie Verdichtung, Suburbanisierung und Gentrifizierung beschreiben unterschiedliche Prozesse. Beurteile Maßnahmen anhand von Wohnraum, Umwelt, Erreichbarkeit und sozialer Teilhabe.','Was bedeutet Suburbanisierung?',['Verlagerung von Bevölkerung und Funktionen ins Umland','Rückgang aller Verkehrswege','Die Begrünung eines Daches'],0],
  ['Nachhaltigkeit und Ressourcen','Nachhaltige Entwicklung berücksichtigt ökologische, soziale und wirtschaftliche Folgen langfristig. Bei Rohstoffen sind Verfügbarkeit, Abbaufolgen, Recycling und Verbrauch wichtig. Eine Maßnahme ist nicht automatisch nachhaltig, nur weil sie in einem Bereich Vorteile bringt.','Welche drei Dimensionen werden häufig zusammen betrachtet?',['Ökologie, Soziales und Wirtschaft','Sport, Kunst und Musik','Wetter, Klima und Jahreszeit'],0]
 ],
 'Politik-Wirtschaft':[
  ['Demokratie und Gewaltenteilung','In einer Demokratie ist politische Macht begrenzt und kontrollierbar. Die Gewaltenteilung unterscheidet Legislative, Exekutive und Judikative. Parlamente beschließen Gesetze, Regierungen führen sie aus und unabhängige Gerichte kontrollieren die Rechtsanwendung.','Welche Gewalt spricht Recht?',['Judikative','Legislative','Exekutive'],0],
  ['Angebot und Nachfrage','Der Marktpreis entsteht durch das Zusammenspiel von Angebot und Nachfrage. Steigt bei gleichbleibenden Bedingungen die Nachfrage, kann der Preis steigen. Reale Märkte werden außerdem durch Wettbewerb, Regeln, Informationen und Marktmacht beeinflusst.','Was passiert tendenziell, wenn die Nachfrage steigt und das Angebot gleich bleibt?',['Der Preis kann steigen','Der Preis muss immer auf null fallen','Das Angebot verschwindet automatisch'],0],
  ['Werbung kritisch bewerten','Werbung möchte Aufmerksamkeit erzeugen und Kaufentscheidungen beeinflussen. Prüfe Zielgruppe, Botschaft, Bildsprache, Versprechen und mögliche Auslassungen. Unterscheide überprüfbare Fakten von emotionalen Aussagen und vergleiche Preise sowie Bedingungen.','Was ist ein sinnvoller erster Schritt bei einer Werbeanalyse?',['Zielgruppe und Werbeabsicht bestimmen','Jede Aussage ungeprüft glauben','Nur die Farben beschreiben'],0]
 ],
 'Französisch / 2. Fremdsprache':[
  ['Présent: regelmäßige Verben','Bei regelmäßigen Verben auf -er entfernst du -er und ergänzt -e, -es, -e, -ons, -ez, -ent: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Die Endungen werden teilweise gleich ausgesprochen.','Welche Form gehört zu nous für parler?',['parlons','parlez','parlent'],0],
  ['Artikel und Geschlecht','Französische Nomen haben ein grammatisches Geschlecht. Bestimmte Artikel sind le, la und l’ im Singular sowie les im Plural. Unbestimmte Artikel sind un, une und des. Lerne neue Nomen möglichst immer mit Artikel.','Welcher bestimmte Artikel steht vor einem weiblichen Nomen im Singular?',['la','le','les'],0],
  ['Fragen formulieren','Fragen können mit est-ce que, durch Inversion oder umgangssprachlich mit steigender Stimme gebildet werden. Fragewörter wie où, quand, pourquoi und comment fragen nach Ort, Zeit, Grund und Art und Weise.','Was bedeutet pourquoi?',['Warum','Wo','Wann'],0]
 ],
 'Latein':[
  ['Kasus erkennen','Kasus zeigen die Funktion eines Nomens im Satz. Nominativ bezeichnet häufig das Subjekt, Genitiv eine Zugehörigkeit, Dativ oft den Empfänger, Akkusativ häufig das direkte Objekt und Ablativ verschiedene Umstände. Endungen und Satzbau müssen gemeinsam betrachtet werden.','Welcher Kasus bezeichnet häufig das Subjekt?',['Nominativ','Akkusativ','Ablativ'],0],
  ['Verbformen bestimmen','Bestimme bei einer lateinischen Verbform zuerst Person, Numerus, Tempus, Modus und Genus verbi. Suche dann das Subjekt und ordne die Satzglieder zu. Übersetze nicht Wort für Wort, sondern achte auf die grammatische Funktion.','Was zeigt die Verbendung häufig an?',['Person und Numerus','Die Farbe des Gegenstands','Den Kasus jedes Nomens'],0],
  ['AcI verstehen','Beim accusativus cum infinitivo steht ein Akkusativ als logisches Subjekt eines Infinitivs. Im Deutschen wird die Konstruktion oft mit einem dass-Satz wiedergegeben. Achte darauf, wer die Handlung des Infinitivs ausführt.','Welche beiden Formen sind für den AcI kennzeichnend?',['Akkusativ und Infinitiv','Dativ und Partizip','Nominativ und Imperativ'],0]
 ],
 'Informatik':[
  ['Algorithmen und Bedingungen','Ein Algorithmus ist eine eindeutige Folge von Schritten zur Lösung einer Aufgabe. Bedingungen verzweigen den Ablauf, Schleifen wiederholen Anweisungen. Gute Algorithmen sind nachvollziehbar, endlich und lösen die gestellte Aufgabe korrekt.','Wozu dient eine Bedingung in einem Algorithmus?',['Sie wählt abhängig von einer Aussage einen Ablauf','Sie speichert automatisch Bilder','Sie ersetzt jede Eingabe'],0],
  ['Daten und Datenschutz','Personenbezogene Daten können eine Person direkt oder indirekt erkennbar machen. Gib nur notwendige Daten weiter, nutze sichere Passwörter und prüfe Berechtigungen. Ein starkes Passwort ist lang und für jeden Dienst einzigartig.','Was ist eine sinnvolle Schutzmaßnahme?',['Für jeden Dienst ein eigenes langes Passwort','Dasselbe Passwort überall nutzen','Zugangsdaten öffentlich teilen'],0],
  ['Binärsystem','Computer stellen Informationen mit Bits dar. Ein Bit hat zwei mögliche Zustände, meist 0 und 1. Im Binärsystem entsprechen die Stellenwerten den Potenzen von zwei: 1, 2, 4, 8 und so weiter.','Welche Ziffern verwendet das Binärsystem?',['0 und 1','0 bis 9','A bis F'],0]
 ],
 'Musik':[
  ['Notenwerte und Takt','Notenwerte geben an, wie lange Töne im Verhältnis zueinander dauern. Der Takt gruppiert Grundschläge; die Taktart zeigt, wie viele Zählzeiten zusammengefasst werden und welcher Notenwert den Grundschlag erhält.','Was zeigt die Taktart an?',['Die Gliederung der Zählzeiten','Die Lautstärke jedes Tons','Die Herkunft des Instruments'],0],
  ['Instrumentengruppen','Instrumente werden häufig nach der Art der Klangerzeugung geordnet: Saiten-, Holzblas-, Blechblas-, Schlag- und Tasteninstrumente. Klangfarbe, Tonhöhe und Spielweise helfen beim Erkennen.','Zu welcher Gruppe gehört eine Trompete?',['Blechblasinstrumente','Streichinstrumente','Tasteninstrumente'],0],
  ['Musik beschreiben','Beschreibe Musik anhand hörbarer Merkmale: Tempo, Dynamik, Rhythmus, Melodie, Besetzung und Klangfarbe. Begründe Eindrücke mit konkreten Beobachtungen, statt nur Wörter wie schön oder traurig zu verwenden.','Welche Angabe beschreibt die Lautstärkeentwicklung?',['Dynamik','Tempo','Taktart'],0]
 ],
 'Kunst':[
  ['Bildanalyse','Eine Bildanalyse beginnt mit einer sachlichen Beschreibung. Danach untersuchst du Komposition, Perspektive, Farbe, Licht und Material. In der Deutung verknüpfst du deine Beobachtungen mit einer möglichen Aussage und belegst sie am Bild.','Was gehört zuerst in eine sachliche Bildbeschreibung?',['Was tatsächlich zu sehen ist','Eine unbelegte Bewertung','Die Biografie aller Betrachtenden'],0],
  ['Farbe und Wirkung','Farben lassen sich nach Farbton, Helligkeit und Sättigung beschreiben. Kontraste können Aufmerksamkeit lenken und räumliche oder emotionale Wirkungen erzeugen. Die Wirkung hängt auch von Umgebung, Motiv und kulturellem Kontext ab.','Welche Eigenschaft beschreibt hell oder dunkel?',['Helligkeit','Sättigung','Perspektive'],0],
  ['Perspektive und Raum','Linearperspektive erzeugt räumliche Tiefe durch Fluchtlinien und Fluchtpunkte. Größenunterschiede, Überdeckung und Höhenlage können ebenfalls Raum darstellen. Prüfe, wie der Blick der Betrachtenden durch das Bild geführt wird.','Wozu dienen Fluchtpunkte?',['Sie unterstützen die Darstellung räumlicher Tiefe','Sie legen die Farbtemperatur fest','Sie zeigen den Bildtitel'],0]
 ],
 'Religion / Werte und Normen':[
  ['Ethisch argumentieren','Eine ethische Frage betrifft begründete Entscheidungen und Werte. Formuliere das Problem, benenne betroffene Personen, prüfe unterschiedliche Perspektiven und entwickle Kriterien für ein Urteil. Ein gutes Urteil nennt Gründe und berücksichtigt mögliche Folgen.','Was gehört zu einer begründeten ethischen Bewertung?',['Argumente, Werte und Folgen prüfen','Nur die eigene Meinung wiederholen','Andere Perspektiven ausblenden'],0],
  ['Religionen vergleichen','Vergleiche Religionen respektvoll und sachlich. Achte auf Selbstverständnis, zentrale Vorstellungen, Texte, Feste und gelebte Vielfalt. Vermeide Verallgemeinerungen: Innerhalb einer Religion gibt es unterschiedliche Traditionen und persönliche Überzeugungen.','Wie gelingt ein fairer Religionsvergleich?',['Gemeinsamkeiten und Unterschiede differenziert beschreiben','Alle Angehörigen als gleich darstellen','Wertungen statt Informationen sammeln'],0],
  ['Menschenwürde und Verantwortung','Menschenwürde bedeutet, dass jeder Mensch einen eigenen Wert besitzt. Daraus folgen Rechte und Verantwortung im Umgang miteinander. In Konflikten helfen Perspektivwechsel, faire Regeln und die Prüfung, ob Menschen respektiert und geschützt werden.','Was bedeutet Menschenwürde im Kern?',['Jeder Mensch besitzt einen eigenen Wert','Wert hängt nur von Leistung ab','Rechte gelten nur für manche Gruppen'],0]
 ],
 'Sport':[
  ['Trainingsprinzipien','Wirksames Training berücksichtigt Belastung, Erholung, Regelmäßigkeit und individuelle Voraussetzungen. Steigere Anforderungen schrittweise und achte auf Technik und Sicherheit. Erholung ist ein notwendiger Teil des Lern- und Anpassungsprozesses.','Warum ist Erholung wichtig?',['Der Körper verarbeitet Belastung und kann sich anpassen','Sie macht Aufwärmen überflüssig','Sie ersetzt jede Übung'],0],
  ['Bewegung und Koordination','Koordination umfasst das Zusammenspiel von Nervensystem und Muskulatur. Gleichgewicht, Reaktion, Orientierung und Rhythmus helfen, Bewegungen passend zu steuern. Übe Bewegungsabläufe zunächst kontrolliert und steigere die Schwierigkeit angemessen.','Welche Fähigkeit hilft, die Körperlage stabil zu halten?',['Gleichgewicht','Ausdauer','Maximalkraft'],0],
  ['Fair Play und Regeln','Regeln machen sportliche Wettbewerbe vergleichbar und schützen Beteiligte. Fair Play bedeutet, Regeln einzuhalten, andere zu respektieren und Verantwortung zu übernehmen – auch wenn niemand kontrolliert.','Was bedeutet Fair Play?',['Regeln und Mitspielende respektieren','Nur gewinnen wollen','Fehler anderer ausnutzen'],0]
 ],
 'Wirtschaft & Verbraucherbildung':[
  ['Einnahmen und Ausgaben planen','Ein Budget stellt regelmäßige Einnahmen und Ausgaben gegenüber. Unterscheide feste Kosten, variable Ausgaben und Rücklagen. Plane nicht mit Geld, das noch nicht sicher verfügbar ist, und prüfe Abos sowie laufende Verpflichtungen.','Wozu dient ein Budget?',['Einnahmen und Ausgaben zu überblicken','Alle Ausgaben zu verstecken','Garantiert mehr Geld zu bekommen'],0],
  ['Verträge und Kaufentscheidungen','Vor einem Kauf solltest du Preis, Qualität, Laufzeit, Kündigungsbedingungen und mögliche Zusatzkosten vergleichen. Lies wichtige Vertragsbedingungen aufmerksam und hole bei Unsicherheit Unterstützung von einer vertrauenswürdigen erwachsenen Person.','Was sollte man vor einem Vertragsabschluss prüfen?',['Kosten und Bedingungen','Nur die Werbefarbe','Nur den Produktnamen'],0],
  ['Konsum und Nachhaltigkeit','Kaufentscheidungen wirken sich auf Ressourcen, Arbeitsbedingungen und Abfall aus. Prüfe, ob ein Produkt wirklich benötigt wird, wie lange es hält, ob Reparatur möglich ist und wie es hergestellt und entsorgt wird.','Welche Frage hilft bei nachhaltigem Konsum?',['Kann ich es lange nutzen oder reparieren?','Ist die Verpackung besonders groß?','Wird es möglichst schnell ersetzt?'],0]
 ],
 'Medienbildung':[
  ['Informationen im Netz prüfen','Prüfe Autor, Veröffentlichungsdatum, Belege und Absicht einer Information. Vergleiche wichtige Aussagen mit unabhängigen verlässlichen Quellen. Ein professionelles Design oder viele Likes beweisen nicht, dass eine Behauptung stimmt.','Was ist ein guter Faktencheck-Schritt?',['Die Aussage mit unabhängigen Quellen vergleichen','Nur die Überschrift lesen','Likes als Beweis nehmen'],0],
  ['Urheberrecht und Quellen','Texte, Bilder und Musik können urheberrechtlich geschützt sein. Nutze nur Material, dessen Lizenz oder Erlaubnis die geplante Verwendung abdeckt, und nenne Quellen wie vorgeschrieben. Für eigene Lernnotizen ist es sinnvoll, Inhalte in eigenen Worten zusammenzufassen.','Was solltest du bei fremden Bildern beachten?',['Nutzungsrechte und Lizenz prüfen','Den Urheber entfernen','Jedes Bild ohne Prüfung veröffentlichen'],0],
  ['Privatsphäre und digitale Spuren','Beiträge, Fotos und Kommentare können weiterverbreitet und lange gespeichert werden. Überlege vor dem Teilen, welche Informationen andere daraus ableiten können. Schütze persönliche Daten und frage bei Bildern anderer Personen vorher um Erlaubnis.','Was hilft, die Privatsphäre zu schützen?',['Vor dem Teilen persönliche Angaben prüfen','Standort immer öffentlich posten','Passwörter im Profil notieren'],0]
 ]
};
for(const subject of S){
 const extras=EXTRA_LEARNING_PATHS[subject[0]]||[
  ['Fachbegriffe sicher anwenden','Erstelle zu jedem wichtigen Begriff eine kurze Definition, ein Beispiel und eine Gegenüberstellung mit einem ähnlichen Begriff. Prüfe, ob du den Begriff in einer neuen Aufgabe richtig einsetzen kannst.','Was hilft beim sicheren Lernen von Fachbegriffen?',['Definition, Beispiel und Anwendung verbinden','Nur das Wort abschreiben','Begriffe ohne Zusammenhang auswendig aufsagen'],0],
  ['Material auswerten und begründen','Arbeite bei Texten, Bildern, Tabellen oder Aufgaben systematisch: Beschreibe zuerst Beobachtungen, ordne sie ein und formuliere anschließend eine begründete Schlussfolgerung. Unterscheide Daten und eigene Vermutungen.','Wie sollte eine Auswertung aufgebaut sein?',['Beobachtung, Einordnung und begründete Schlussfolgerung','Nur eine spontane Meinung','Nur einzelne Wörter sammeln'],0],
  ['Wissen übertragen','Wirkliches Verständnis zeigt sich, wenn du eine bekannte Regel auf eine neue Situation übertragen kannst. Erkläre deinen Lösungsweg, prüfe Zwischenschritte und kontrolliere das Ergebnis mit einer passenden Gegenprobe.','Woran erkennst du, dass du ein Thema verstanden hast?',['Du kannst es auf neue Beispiele übertragen','Du erkennst nur die Überschrift wieder','Du kannst die Seite schnell überfliegen'],0]
 ];
 for(const [title,explanation,question,answers,correct] of extras)
  subject.push(title+'|'+explanation+'|'+question+'|'+answers.join(';')+'|'+correct);
}

const GRADE7_EXTRA={
'Mathe':[
['Zinsrechnung: Grundbegriffe und Prozentwert','Bei der Zinsrechnung wird berechnet, wie viel Geld für das Ausleihen oder Anlegen eines Kapitals anfällt. Das Kapital K ist der Anfangsbetrag, der Zinssatz p gibt die Zinsen in Prozent pro Jahr an und die Zinsen Z sind der Geldbetrag. Für ein Jahr gilt: Z = K · p / 100. Beispiel: 200 € zu 3 % ergeben 200 · 3 / 100 = 6 € Zinsen.','Wie viele Zinsen erhältst du für 300 € bei 2 % in einem Jahr?',['6 €','2 €','60 €'],0],
['Zinsrechnung: Kapital, Zinssatz und Zeit','Für ein Jahr gilt Z = K · p / 100. Bei mehreren Jahren mit gleichbleibendem Zinssatz und einfacher Verzinsung gilt Z = K · p · t / 100, wobei t die Anzahl der Jahre ist. Das Endkapital ist K + Z. Beispiel: 400 € zu 2 % für 3 Jahre ergeben 24 € Zinsen und 424 € Endkapital. In Aufgaben musst du genau prüfen, ob einfache Verzinsung oder Zinseszins gemeint ist.','Wie hoch sind die einfachen Zinsen für 500 € zu 4 % für 2 Jahre?',['40 €','20 €','400 €'],0],
['Zinsrechnung: Dreisatz und Sachaufgaben','Du kannst Zinsaufgaben auch mit dem Dreisatz lösen: Berechne zuerst 1 % des Kapitals und multipliziere dann mit dem Zinssatz. Achte auf die Zeitangabe: Bei Monaten wird in einfachen Schulaufgaben oft anteilig gerechnet, zum Beispiel 6 Monate = ein halbes Jahr. Schreibe immer Einheit und Rechenweg auf.','Wie viel sind 1 % von 800 €?',['8 €','80 €','0,80 €'],0],
['Natürliche Zahlen und Rechenregeln','Bei Punkt-vor-Strich rechnest du Multiplikationen und Divisionen vor Additionen und Subtraktionen. Klammern haben Vorrang. Beispiel: 8 + 3 · 4 = 20, nicht 44.','Wie lautet 8 + 3 · 4?',['20','44','32'],0],
['Brüche erweitern und kürzen','Beim Erweitern multiplizierst du Zähler und Nenner mit derselben Zahl. Beim Kürzen teilst du beide durch denselben gemeinsamen Teiler. Der Wert des Bruchs bleibt gleich.','Wie lautet 2/3 erweitert mit 4?',['6/7','8/12','8/3'],1],
['Dezimalzahlen vergleichen','Vergleiche Stellenwerte. Du kannst Nullen anhängen, ohne den Wert zu ändern: 0,7 = 0,70. Danach vergleichst du von links nach rechts.','Welche Zahl ist größer?',['0,56','0,6','Beide gleich'],1],
['Prozent als Hundertstel','Prozent bedeutet „von hundert“. 25 % sind 25/100 = 1/4. Für 25 % von 80 rechnest du 80 · 0,25 = 20.','Wie viel sind 10 % von 70?',['7','10','17'],0]
],
'Deutsch':[
['Wortarten erkennen','Nomen benennen Menschen, Dinge und Begriffe. Verben drücken Handlungen oder Zustände aus. Adjektive beschreiben Eigenschaften. Frage im Satz nach der Aufgabe des Wortes.','Welche Wortart ist „freundlich“?',['Nomen','Verb','Adjektiv'],2],
['Satzglieder mit der Umstellprobe','Satzglieder sind Wörter oder Wortgruppen, die gemeinsam verschoben werden können. Im Satz „Am Morgen liest Mia ein Buch“ ist „Am Morgen“ eine Zeitangabe.','Was ist „Mia“ in „Mia liest ein Buch“?',['Subjekt','Prädikat','Akkusativobjekt'],0],
['Erzählung spannend gestalten','Eine Erzählung hat Einleitung, Hauptteil und Schluss. Spannung entsteht durch passende Details, abwechslungsreiche Satzanfänge und einen Höhepunkt.','Wo liegt der Höhepunkt?',['Im spannendsten Moment','Immer im ersten Satz','Nur im Schluss'],0],
['Informationen aus Sachtexten','Überfliege zuerst Überschrift und Absätze. Lies dann gezielt, markiere Schlüsselbegriffe und fasse jeden Abschnitt in einem eigenen Satz zusammen.','Was ist eine gute Zusammenfassung?',['Eine Abschrift','Die wichtigsten Aussagen in eigenen Worten','Eine persönliche Bewertung'],1]
],
'Englisch':[
['Simple present','Das simple present nutzt du für Gewohnheiten und Fakten. Bei he, she und it bekommt das Verb meist -s oder -es: she watches, he plays.','Choose: He ___ to school.',['go','goes','going'],1],
['To be und to have','To be: I am, you are, he/she/it is. To have: I have, you have, he/she/it has. Lerne die Formen mit Beispielsätzen.','Choose: They ___ happy.',['is','am','are'],2],
['There is und there are','There is steht bei einer Sache im Singular. There are nutzt du bei mehreren Dingen. Beispiel: There is a desk. There are two chairs.','___ three books on the table.',['There is','There are','It are'],1],
['Fragen mit do und does','Im simple present nutzt du do für I, you, we, they und does für he, she, it. Das Vollverb bleibt in der Grundform.','___ she like music?',['Do','Does','Is'],1]
],
'Biologie':[
['Kennzeichen des Lebens','Lebewesen wachsen, entwickeln sich, nehmen Stoffe und Energie auf, reagieren auf Reize und pflanzen sich fort. Einzelne Merkmale allein reichen nicht immer zur Einordnung.','Welches ist ein Kennzeichen des Lebens?',['Wachstum','Rostbildung','Verdampfen'],0],
['Nahrungsketten','Eine Nahrungskette zeigt, wer von wem lebt. Pflanzen sind häufig Produzenten. Pflanzenfresser sind Konsumenten erster Ordnung; Räuber können weitere Konsumenten sein.','Wer ist meist Produzent?',['Grüne Pflanze','Fuchs','Regenwurm'],0],
['Wirbeltiere ordnen','Zu den Wirbeltieren gehören Fische, Amphibien, Reptilien, Vögel und Säugetiere. Sie besitzen eine Wirbelsäule und unterscheiden sich unter anderem in Körperbedeckung und Fortpflanzung.','Welche Gruppe gehört zu den Wirbeltieren?',['Insekten','Vögel','Würmer'],1],
['Pflanzenorgane','Wurzeln nehmen Wasser und Mineralstoffe auf. Der Spross trägt Blätter und Blüten. Blätter betreiben Fotosynthese und ermöglichen Gasaustausch.','Welches Organ nimmt Wasser aus dem Boden auf?',['Blüte','Wurzel','Frucht'],1]
],
'Erdkunde':[
['Karten lesen','Eine Legende erklärt die Zeichen einer Karte. Der Maßstab setzt Kartenstrecke und Wirklichkeit ins Verhältnis. Himmelsrichtungen helfen bei der Orientierung.','Wozu dient die Legende?',['Sie erklärt Kartensymbole','Sie zeigt nur Höhen','Sie ersetzt den Maßstab'],0],
['Wetter und Klima','Wetter beschreibt den aktuellen Zustand der Atmosphäre an einem Ort. Klima fasst typische Wetterverhältnisse über einen langen Zeitraum zusammen.','Was beschreibt Klima?',['Das Wetter einer Stunde','Langjährige typische Wetterverhältnisse','Nur die Temperatur heute'],1],
['Wasserkreislauf','Wasser verdunstet, steigt auf, kühlt ab und kondensiert zu Wolken. Niederschlag gelangt in Gewässer und Boden; der Kreislauf beginnt erneut.','Wie entstehen Wolken?',['Durch Kondensation','Durch das Gefrieren von Gestein','Durch Wind allein'],0],
['Nachhaltigkeit im Alltag','Nachhaltig handeln bedeutet, Ressourcen so zu nutzen, dass Umwelt und Lebensgrundlagen langfristig erhalten bleiben. Dazu gehören Reparieren, Wiederverwenden und Energie sparen.','Was ist ein nachhaltiges Beispiel?',['Einweg statt Mehrweg','Dinge reparieren','Licht unnötig anlassen'],1]
],
'Geschichte':[
['Zeitstrahl und Epochen','Ein Zeitstrahl ordnet Ereignisse chronologisch. Epochen sind größere Zeitabschnitte, die Historiker zur Orientierung verwenden. Übergänge sind nicht überall gleichzeitig.','Was bedeutet chronologisch?',['Nach Wichtigkeit','Nach zeitlicher Reihenfolge','Nach Größe'],1],
['Antikes Griechenland','Die griechische Welt bestand aus vielen Stadtstaaten, den Poleis. Athen entwickelte eine frühe Form direkter Demokratie, allerdings waren viele Menschen davon ausgeschlossen.','Wie nannte man einen griechischen Stadtstaat?',['Polis','Provinz','Republik'],0],
['Römisches Reich','Rom entwickelte sich von einer Stadt zu einem großen Reich. Straßen, Verwaltung und Recht halfen, große Gebiete zu verbinden.','Was verband viele Teile des Römischen Reiches?',['Straßennetze','Raumfahrt','Eisenbahn'],0],
['Quellen untersuchen','Bei einer Quelle fragst du: Wer hat sie wann erstellt? An wen richtet sie sich? Welche Absicht könnte dahinterstehen? Eine Quelle zeigt eine Perspektive, nicht automatisch die ganze Wahrheit.','Warum prüft man den Urheber?',['Um Perspektive und Absicht einzuordnen','Nur um die Länge zu kennen','Damit man nichts hinterfragt'],0]
],
'Chemie':[
['Stoffe und Eigenschaften','Stoffe lassen sich durch Eigenschaften wie Farbe, Dichte, Löslichkeit und Schmelztemperatur unterscheiden. Beobachtung und Deutung sollten getrennt werden.','Welche Angabe ist eine Stoffeigenschaft?',['Dichte','Lieblingsfarbe','Preis im Laden'],0],
['Reinstoffe und Gemische','Ein Reinstoff besteht aus einer Stoffart. Ein Gemisch enthält mehrere Stoffe. Gemische können homogen oder heterogen sein.','Was ist ein Gemisch?',['Destilliertes Wasser','Luft','Reines Kupfer'],1],
['Aggregatzustände','Stoffe können fest, flüssig oder gasförmig sein. Beim Schmelzen wird fest zu flüssig, beim Verdampfen flüssig zu gasförmig.','Wie heißt fest zu flüssig?',['Kondensieren','Erstarren','Schmelzen'],2],
['Trennverfahren','Filtrieren trennt unlösliche Feststoffe von Flüssigkeiten. Eindampfen gewinnt gelöste Feststoffe zurück. Sieben trennt Feststoffe unterschiedlicher Korngröße.','Welches Verfahren trennt Sand von Wasser?',['Filtrieren','Schmelzen','Magnetisieren'],0]
],
'Physik':[
['Messen und Einheiten','Messwerte bestehen aus Zahl und Einheit. Länge misst du zum Beispiel in Metern, Zeit in Sekunden und Masse in Kilogramm.','Welche Einheit gehört zur Länge?',['Sekunde','Meter','Kilogramm'],1],
['Geschwindigkeit','Die mittlere Geschwindigkeit berechnest du mit v = s/t. Teile die zurückgelegte Strecke durch die benötigte Zeit und achte auf passende Einheiten.','Ein Weg von 100 m dauert 20 s. Wie groß ist v?',['5 m/s','20 m/s','80 m/s'],0],
['Kräfte erkennen','Kräfte können Bewegungen ändern oder Körper verformen. Die Gewichtskraft wirkt durch die Anziehung der Erde nach unten.','Was kann eine Kraft bewirken?',['Bewegung ändern','Masse verschwinden lassen','Zeit anhalten'],0],
['Energieformen','Bewegte Körper besitzen Bewegungsenergie. Gespeicherte Energie kann zum Beispiel Lageenergie oder Spannenergie sein. Energie wird übertragen und umgewandelt.','Welche Energie hat ein rollender Ball?',['Bewegungsenergie','Nur Lageenergie','Keine Energie'],0]
],
'Politik & Werte':[
['Regeln und Fairness','Regeln machen Erwartungen klar und schützen die Rechte aller Beteiligten. Gute Regeln gelten nachvollziehbar und werden möglichst gemeinsam vereinbart.','Was macht eine faire Regel aus?',['Sie gilt nachvollziehbar für alle','Sie gilt nur für Freunde','Sie darf nie erklärt werden'],0],
['Kinderrechte','Kinder haben eigene Rechte, etwa auf Schutz, Bildung und Beteiligung. Erwachsene und staatliche Stellen tragen Verantwortung, diese Rechte zu achten.','Welches ist ein Kinderrecht?',['Recht auf Bildung','Recht auf Ausgrenzung','Pflicht zu gefährlicher Arbeit'],0],
['Demokratie in der Schule','In einer Klassensprecherwahl können Schülerinnen und Schüler mitbestimmen. Eine faire Wahl braucht klare Regeln und eine freie Entscheidung.','Was gehört zu einer fairen Wahl?',['Geheime und freie Stimmabgabe','Druck auf Wählende','Nur eine erlaubte Meinung'],0],
['Konflikte lösen','Bei Konflikten hilft es, einander ausreden zu lassen, Beobachtungen von Bewertungen zu trennen und gemeinsam nach Lösungen zu suchen.','Was hilft bei einem Konflikt?',['Zuhören und Ich-Botschaften','Beleidigen','Nicht ausreden lassen'],0]
],
'Kunst & Musik':[
['Farben mischen','Im klassischen Malfarbenunterricht gelten Rot, Gelb und Blau als Primärfarben. Durch Mischung entstehen Sekundärfarben wie Orange, Grün und Violett.','Welche Mischung ergibt Grün?',['Gelb und Blau','Rot und Gelb','Rot und Blau'],0],
['Bildgestaltung','Bildausschnitt, Perspektive, Kontrast und Anordnung lenken den Blick. Ein starker Hell-Dunkel-Kontrast kann ein Motiv hervorheben.','Was kann Kontrast bewirken?',['Ein Motiv hervorheben','Alle Formen entfernen','Farben unsichtbar machen'],0],
['Rhythmus in der Musik','Rhythmus ordnet Klänge und Pausen in der Zeit. Ein regelmäßiger Puls hilft, Musik gemeinsam und gleichmäßig auszuführen.','Was ist der Puls?',['Der gleichmäßige Grundschlag','Die Lautstärke','Die Tonhöhe'],0],
['Instrumentengruppen','Streichinstrumente erzeugen Töne durch schwingende Saiten, Blasinstrumente durch schwingende Luft. Schlaginstrumente werden angeschlagen oder geschüttelt.','Zu welcher Gruppe gehört die Geige?',['Streichinstrument','Blasinstrument','Schlaginstrument'],0]
],
'Spanisch':[
['Begrüßungen und Verabschiedungen','Hola heißt Hallo. Buenos días bedeutet Guten Morgen. Buenas tardes heißt Guten Tag oder Guten Abend. Hasta luego bedeutet Bis später.','Wie heißt „Bis später“?',['Hasta luego','Buenos días','Gracias'],0],
['Regelmäßige Verben auf -AR','Bei hablar lauten die Präsensformen: hablo, hablas, habla, hablamos, habláis, hablan. Die Endung passt zur Person.','Wie heißt „wir sprechen“?',['hablan','hablamos','hablas'],1],
['Ser und estar','Ser nutzt du oft für Identität, Herkunft und Eigenschaften. Estar verwendest du häufig für Orte und vorübergehende Zustände. Beispiel: Soy de Alemania. Estoy en casa.','Wie heißt „Ich bin zu Hause“?',['Soy en casa','Estoy en casa','Es en casa'],1],
['Fragen stellen','Qué fragt nach Dingen oder Informationen, dónde nach Orten, cuándo nach Zeit und quién nach Personen. Fragezeichen stehen im Spanischen am Anfang und Ende.','Welches Wort fragt nach einem Ort?',['Cuándo','Quién','Dónde'],2]
],
'Deutsch – Rechtschreibung':[
['Das oder dass','Das kann Artikel oder Pronomen sein. Prüfe, ob du dieses, jenes oder welches einsetzen kannst. Dass leitet einen Nebensatz ein und lässt sich nicht so ersetzen.','„Ich hoffe, ___ du kommst.“',['das','dass','daß'],1],
['Seit oder seid','Seit beschreibt Zeit: seit gestern. Seid ist eine Form von sein: Ihr seid pünktlich.','„Ihr ___ heute früh dran.“',['seit','seid','seidt'],1],
['Großschreibung','Nomen und nominalisierte Wörter schreibt man groß: das Lesen, beim Schwimmen, etwas Schönes. Ein Artikel oder eine Präposition mit Artikel kann ein Hinweis sein.','Welche Form ist richtig?',['beim laufen','beim Laufen','Beim laufen'],1],
['Kommas bei Nebensätzen','Nebensätze werden durch Kommas abgetrennt. Einleitewörter sind zum Beispiel weil, dass, obwohl und wenn.','Welcher Satz ist richtig?',['Ich lerne, weil morgen ein Test ist.','Ich lerne weil, morgen ein Test ist.','Ich lerne weil morgen, ein Test ist.'],0]
]
};
function grade7Subjects(){
 const subjects=G7.map(x=>[x.name,x.icon,x.category,x.desc,
   'Grundwissen|'+x.why+'|'+x.q+'|'+x.a.join(';')+'|'+x.c]);
 subjects.push(['Spanisch','🇪🇸','lang','Vokabeln, ser/estar, gustar und Alltagssprache',
   ...spanish7.map((x,i)=>'Übung '+(i+1)+'|'+x[3]+'|'+x[0]+'|'+x[1].join(';')+'|'+x[2])]);
 subjects.push(['Deutsch – Rechtschreibung','📚','lang','Das/dass, Großschreibung, Kommas und typische Rechtschreibfallen',
   ...spelling7.map((x,i)=>'Übung '+(i+1)+'|'+x[3]+'|'+x[0]+'|'+x[1].join(';')+'|'+x[2])]);
 subjects.forEach(subject=>{
  const additions=GRADE7_EXTRA[subject[0]]||[];
  additions.forEach(([title,explanation,question,choices,correct])=>{
   subject.push([title,explanation,question,choices.join(';'),correct].join('|'));
  });
 });
 return subjects;
}
const GRADE_LEVEL_EXTRA={
8:{
'Deutsch':[
'Satzreihe und Satzgefüge|Eine Satzreihe verbindet gleichrangige Hauptsätze. Ein Satzgefüge verbindet einen Hauptsatz mit mindestens einem Nebensatz. Nebensätze werden meist durch Kommas abgetrennt.|Welches Wort leitet häufig einen Nebensatz ein?|weil;und;oder|0',
'Sachtexte untersuchen|Lies Überschrift und Absätze, markiere Schlüsselbegriffe und unterscheide Fakten von Meinungen. Belege Antworten mit passenden Textstellen.|Was macht eine Aussage in einer Sachtextanalyse nachvollziehbar?|Ein passender Textbeleg;Eine Vermutung ohne Beleg;Eine Wiederholung der Überschrift|0'
],
'Englisch':[
'Past progressive|Das past progressive beschreibt eine Handlung, die zu einem Zeitpunkt in der Vergangenheit gerade ablief. Bildung: was/were + Verb-ing.|Choose: At eight yesterday, I ___ dinner.|was cooking;cooked;am cooking|0',
'Relative clauses|Relative clauses geben zusätzliche Informationen zu einem Nomen. who bezieht sich auf Personen, which auf Dinge; that kann häufig beide ersetzen.|Choose: The boy ___ lives next door is friendly.|who;where;when|0'
],
'Mathematik':[
'Lineare Gleichungssysteme|Bei zwei Gleichungen mit zwei Unbekannten suchst du ein Zahlenpaar, das beide Gleichungen erfüllt. Einsetzungs- und Additionsverfahren helfen dabei.|Gegeben: x + y = 10 und x - y = 2. Wie groß ist x?|4;6;8|1',
'Proportionale Zuordnungen|Bei einer proportionalen Zuordnung wächst oder sinkt y im gleichen Verhältnis wie x. Der Quotient y/x bleibt konstant.|Vier Hefte kosten 8 Euro. Was kosten sechs Hefte bei gleichem Stückpreis?|10 Euro;12 Euro;14 Euro|1'
],
'Biologie':[
'Nahrungsbeziehungen im Ökosystem|Produzenten stellen energiereiche Stoffe her, Konsumenten ernähren sich von anderen Lebewesen und Destruenten bauen totes Material ab.|Welche Gruppe baut tote organische Stoffe ab?|Destruenten;Produzenten;Pflanzenfresser|0',
'Angepasstheit von Lebewesen|Merkmale können das Überleben und die Fortpflanzung in einer bestimmten Umwelt begünstigen. Angepasstheit entsteht über viele Generationen.|Was beschreibt eine Angepasstheit am besten?|Ein Merkmal, das in einer Umwelt vorteilhaft sein kann;Eine bewusste Veränderung während eines Tages;Ein Merkmal, das immer überall nützlich ist|0'
],
'Chemie':[
'Teilchenmodell|Stoffe bestehen aus kleinsten Teilchen. Temperatur und Aggregatzustand hängen mit ihrer Bewegung und Anordnung zusammen.|Was passiert beim Erwärmen eines Stoffes im Teilchenmodell meist?|Die Teilchen bewegen sich schneller;Die Teilchen verschwinden;Die Teilchen werden zu neuen Elementen|0',
'Chemische Reaktion erkennen|Bei einer chemischen Reaktion entstehen neue Stoffe mit neuen Eigenschaften. Die Atome werden dabei neu angeordnet.|Woran erkennt man eine chemische Reaktion sicher?|Es entstehen Stoffe mit neuen Eigenschaften;Ein Stoff wird nur zerkleinert;Ein Stoff wechselt nur den Aggregatzustand|0'
],
'Physik':[
'Reihen- und Parallelschaltung|In einer Reihenschaltung gibt es einen gemeinsamen Stromweg. In einer Parallelschaltung liegen mehrere Zweige vor.|Was gilt in einer idealen Parallelschaltung für die Spannung an den Zweigen?|Sie ist gleich groß;Sie ist in jedem Zweig null;Sie ist immer verschieden|0',
'Elektrische Größen|Die Stromstärke wird in Ampere, die Spannung in Volt und der Widerstand in Ohm gemessen.|In welcher Einheit misst man die Stromstärke?|Volt;Ampere;Ohm|1'
],
'Geschichte':[
'Industrialisierung|Neue Maschinen, Fabriken, Verkehrswege und Energiequellen veränderten Produktion und Alltag. Viele Menschen zogen für Arbeit in Städte.|Welche Entwicklung hing eng mit der Industrialisierung zusammen?|Starkes Wachstum vieler Industriestädte;Das Ende aller Städte;Die Rückkehr zur reinen Selbstversorgung|0',
'Historische Veränderungen erklären|Historische Entwicklungen haben meist mehrere Ursachen. Unterscheide langfristige Bedingungen, konkrete Auslöser und Folgen.|Was ist eine Ursache und keine Folge der Industrialisierung?|Neue technische Erfindungen;Wachstum vieler Fabrikstädte;Zunahme industrieller Warenproduktion|0'
],
'Erdkunde':[
'Klimadiagramme lesen|Ein Klimadiagramm zeigt meist die monatlichen Durchschnittstemperaturen und Niederschläge eines Ortes.|Welche Information liest du an einer Niederschlagskurve oder -säule ab?|Monatliche Niederschlagsmenge;Bevölkerungsdichte;Höhe über dem Meeresspiegel|0',
'Klima und Wetter unterscheiden|Wetter beschreibt den aktuellen oder kurzfristigen Zustand der Atmosphäre. Klima beschreibt typische Bedingungen über einen langen Zeitraum.|Was beschreibt das Klima eines Ortes?|Langjährige typische Wetterverhältnisse;Das Wetter an einem einzelnen Nachmittag;Nur die Windrichtung heute|0'
],
'Politik-Wirtschaft':[
'Demokratische Wahlen|Demokratische Wahlen müssen unter anderem allgemein, unmittelbar, frei, gleich und geheim sein.|Welches Wahlgrundprinzip schützt davor, dass andere deine Stimmabgabe erfahren?|Geheim;Öffentlich;Ungleich|0',
'Interessen in einer Demokratie|In einer Demokratie können Menschen unterschiedliche Interessen vertreten. Parteien, Verbände, Medien und Bürgerinnen und Bürger wirken auf politische Entscheidungen ein.|Warum sind unterschiedliche Meinungen in einer Demokratie wichtig?|Sie ermöglichen Diskussion und Interessenvertretung;Sie verhindern jede Entscheidung;Sie machen Grundrechte überflüssig|0'
],
'Informatik':[
'Algorithmen und Ablaufpläne|Ein Algorithmus ist eine eindeutige Schrittfolge zur Lösung einer Aufgabe. Ablaufpläne stellen Schritte und Entscheidungen grafisch dar.|Was beschreibt eine Verzweigung in einem Algorithmus?|Eine Entscheidung abhängig von einer Bedingung;Eine Wiederholung ohne Ende;Eine zufällige Ausgabe|0',
'Schleifen in Programmen|Eine Schleife wiederholt Anweisungen. Sie kann eine feste Anzahl von Wiederholungen haben oder an eine Bedingung geknüpft sein.|Wozu dient eine Schleife?|Anweisungen wiederholen;Daten automatisch löschen;Einen Bildschirm einschalten|0'
]
},

9:{
'Mathematik':[
'Parabeln: Grundlagen und Funktionsgleichung|Eine quadratische Funktion hat die Form f(x)=ax²+bx+c mit a≠0. Ihr Graph heißt Parabel. Bei a>0 ist sie nach oben geöffnet, bei a<0 nach unten. Je größer abs(a) ist, desto schmaler ist die Parabel; für 0<abs(a)<1 ist sie breiter. Die einfachste Parabel ist f(x)=x². Ihre Symmetrieachse ist die y-Achse und ihr Scheitel liegt bei S(0; 0).|Welche Öffnungsrichtung hat f(x)=-2x²?|Nach unten;Nach oben;Sie ist eine Gerade|0',
'Parabeln: Scheitelpunktform und Verschiebung|Die Scheitelpunktform lautet f(x)=a(x-d)²+e. Der Scheitelpunkt ist S(d; e), die Symmetrieachse ist x=d. d verschiebt die Parabel nach rechts oder links, e nach oben oder unten. Achtung: In der Klammer steht das entgegengesetzte Vorzeichen zur x-Koordinate des Scheitels. Der Faktor a bestimmt Öffnungsrichtung und Breite.|Bestimme den Scheitel von f(x)=2(x-3)²-4.|S(3; -4);S(-3; -4);S(3; 4)|0',
'Parabeln: Scheitelpunkt aus der Normalform bestimmen|Bei f(x)=ax²+bx+c kann der Scheitel über xS=-b/(2a) berechnet werden. Danach setzt du xS in f(x) ein und erhältst yS=f(xS). Die Symmetrieachse lautet x=xS. Rechne sorgfältig mit Vorzeichen und Klammern.|Bestimme xS für f(x)=x²-6x+5.|3;-3;6|0',
'Parabeln: Nullstellen und Schnittpunkte mit der x-Achse|Nullstellen sind die x-Werte, für die f(x)=0 gilt. Sie entsprechen den Schnittpunkten der Parabel mit der x-Achse. Je nach Lage hat eine Parabel zwei, eine oder keine reelle Nullstelle. Bei geeigneten Aufgaben kannst du faktorisieren oder die quadratische Lösungsformel verwenden.|Was gilt an einer Nullstelle x0?|f(x0)=0;f(x0)=1;x0 ist immer 0|0',
'Parabeln: Funktionsgleichung aus Punkten und Anwendungen|Eine quadratische Funktion kann reale Zusammenhänge modellieren, etwa die Höhe eines geworfenen Balls in Abhängigkeit von der Zeit (in einem vereinfachten Modell). Der Scheitel beschreibt dabei den höchsten oder tiefsten Punkt. Zum Bestimmen einer Funktionsgleichung setzt du bekannte Punkte in einen passenden Ansatz ein und löst das entstehende Gleichungssystem.|Was beschreibt der Scheitel einer nach unten geöffneten Parabel in einem Höhenmodell?|Die maximale Höhe;Die minimale Höhe;Immer den Startwert|0',
'Quadratische Gleichungen lösen|Eine quadratische Gleichung enthält x². Bringe sie zunächst in die Form ax²+bx+c=0. Je nach Aufgabe helfen Wurzelziehen, Faktorisieren oder die p-q-Formel für x²+px+q=0. Prüfe gefundene Lösungen durch Einsetzen in die Ausgangsgleichung.|Welche Form benötigt die p-q-Formel?|x²+px+q=0;ax+b=0;x³+px+q=0|0'
],
'Deutsch':[
'Argumentation und materialgestütztes Schreiben|Eine überzeugende Argumentation entwickelt eine klare These, begründet sie mit nachvollziehbaren Argumenten und stützt diese durch Beispiele oder Materialbelege. Ordne Argumente sinnvoll, berücksichtige Gegenpositionen und formuliere ein abgewogenes Fazit.|Was macht ein Argument überzeugend?|Begründung und passender Beleg;Eine Behauptung ohne Erklärung;Viele Wiederholungen|0'
],
'Englisch':[
'Reported speech|Reported speech gibt wieder, was eine Person gesagt hat. Häufig verschieben sich die Zeitformen bei einer Einleitung in der Vergangenheit um eine Stufe zurück: present simple wird oft zu past simple. Pronomen und Zeitangaben müssen zur neuen Sprechsituation passen.|Wie wird „I am tired“ nach „She said …“ typischerweise wiedergegeben?|She said that she was tired.;She said that I am tired.;She says she tired.|0',
'Gerund oder infinitive|Nach bestimmten Verben folgt ein Gerundium mit -ing, nach anderen der Infinitiv mit to. Die passende Form hängt oft vom Verb ab: enjoy doing, want to do. Lerne typische Verbgruppen zusammen mit Beispielsätzen.|Welche Form folgt typischerweise auf enjoy?|Gerundium mit -ing;Infinitiv mit to;Simple past|0'
],
'Spanisch':[
'Pretérito indefinido: unregelmäßige Verben|Neben regelmäßigen Formen gibt es wichtige unregelmäßige Verben. Beispiele: tener → tuve, estar → estuve, hacer → hice, ir/ser → fui. Diese Formen haben teils besondere Stämme und Endungen. Lerne sie im Satz und achte auf den abgeschlossenen Zeitraum.|Welche Form ist das indefinido von yo für tener?|tuve;tengo;tenía|0',
'Ser und estar unterscheiden|Ser beschreibt häufig Identität, Eigenschaften, Herkunft oder Zeitangaben. Estar beschreibt oft Aufenthaltsorte und veränderliche Zustände. Die genaue Wahl hängt vom Sinn des Satzes ab.|Welches Verb passt zu „Madrid ___ en España“?|está;es;son|0'
],
'Biologie':[
'Genetik: dominant und rezessiv|Bei einem dominant-rezessiven Erbgang reicht ein dominantes Allel aus, damit das entsprechende Merkmal im Phänotyp sichtbar wird. Ein rezessives Merkmal zeigt sich bei diesem Modell nur, wenn beide Allele rezessiv sind. Buchstabenmodelle vereinfachen die Vererbung und gelten nicht für alle Merkmale.|Wann zeigt sich ein rezessives Merkmal in einem einfachen Modell?|Wenn beide Allele rezessiv sind;Wenn ein dominantes Allel vorhanden ist;Immer bei zwei verschiedenen Allelen|0'
],
'Chemie':[
'Atome, Ionen und Ionenbindung|Atome sind nach außen elektrisch neutral. Gibt ein Atom Elektronen ab, entsteht ein positiv geladenes Kation; nimmt es Elektronen auf, entsteht ein negativ geladenes Anion. Entgegengesetzt geladene Ionen ziehen sich an und bilden ein Ionengitter. Die Formel einer Ionenverbindung muss insgesamt elektrisch neutral sein.|Welches Ion entsteht, wenn ein Magnesiumatom zwei Elektronen abgibt?|Mg²⁺;Mg²⁻;Mg⁺|0'
],
'Physik':[
'Elektrische Leistung und Energie|Die elektrische Leistung berechnet sich mit P=U·I und wird in Watt gemessen. Die elektrische Energie ergibt sich bei konstanter Leistung aus E=P·t. Achte auf passende Einheiten: Watt und Sekunden ergeben Joule; Kilowatt und Stunden ergeben Kilowattstunden.|Welche Formel beschreibt elektrische Leistung?|P=U·I;P=U/I;P=I/U|0'
],
'Geschichte':[
'Industrialisierung: Ursachen und soziale Folgen|Technische Innovationen, neue Energiequellen, Kapital und Verkehrswege förderten die Industrialisierung. Sie veränderte Arbeitsbedingungen, Städte und soziale Strukturen. Historische Bewertungen sollten Chancen wie höhere Produktion ebenso untersuchen wie Belastungen und soziale Ungleichheit.|Nenne einen wichtigen sozialen Wandel der Industrialisierung.|Starkes Wachstum der Industriearbeiterschaft;Vollständiges Ende der Städte;Abschaffung aller Fabriken|0'
],
'Erdkunde':[
'Globalisierung: Chancen und Risiken|Weltweite Verflechtungen ermöglichen Handel, Spezialisierung und Zugang zu Produkten. Gleichzeitig können Abhängigkeiten, ungleiche Arbeitsbedingungen und Umweltbelastungen entstehen. Bewerte Lieferketten anhand wirtschaftlicher, sozialer und ökologischer Kriterien.|Was ist ein mögliches Risiko globaler Lieferketten?|Abhängigkeit von einzelnen Produktionsstandorten;Vollständige Unabhängigkeit aller Länder;Das Ende des internationalen Handels|0'
],
'Politik-Wirtschaft':[
'Soziale Marktwirtschaft und staatliche Aufgaben|Die soziale Marktwirtschaft verbindet Wettbewerb und Privateigentum mit Regeln und sozialer Sicherung. Der Staat schützt etwa Wettbewerb, setzt rechtliche Rahmenbedingungen und unterstützt Menschen bei bestimmten Lebensrisiken.|Welche Aufgabe passt zur sozialen Marktwirtschaft?|Wettbewerb schützen und soziale Härten abfedern;Alle Märkte vollständig abschaffen;Jede wirtschaftliche Entscheidung zentral festlegen|0'
],
'Informatik':[
'Datenschutz und Verschlüsselung|Personenbezogene Daten müssen zweckgebunden und geschützt verarbeitet werden. Verschlüsselung macht Inhalte ohne passenden Schlüssel nicht ohne Weiteres lesbar. Sichere Verfahren, Updates und sparsame Datenweitergabe ergänzen sich.|Was ist ein Ziel der Verschlüsselung?|Vertraulichkeit von Informationen schützen;Dateien automatisch öffentlich machen;Passwörter für alle sichtbar speichern|0'
],
'Deutsch':[
'Argumenttypen unterscheiden|Ein Argument kann auf Fakten, Beispielen, Regeln oder Folgen beruhen. Prüfe, ob die Begründung zur Behauptung passt und ob der Beleg zuverlässig ist.|Was stärkt ein Argument?|Ein passender Beleg;Eine Wiederholung;Eine unbegründete Behauptung|0',
'Textbelege richtig einbauen|Bei einer Analyse stützt du Aussagen mit kurzen Zitaten oder Zeilenangaben. Erkläre danach immer, was der Beleg zeigt und wie er deine Deutung unterstützt.|Was folgt auf einen Textbeleg?|Eine Erklärung seiner Bedeutung;Ein Themenwechsel;Eine zweite Einleitung|0',
'Kommas in komplexen Sätzen|Nebensätze werden durch Kommas abgetrennt. Bei Infinitivgruppen ist die Kommasetzung von der Konstruktion abhängig; prüfe insbesondere Einleitungen und Bezugswörter.|Welcher Satz ist richtig?|Ich lerne, weil morgen eine Arbeit ist.;Ich lerne weil, morgen eine Arbeit ist.;Ich lerne weil morgen, eine Arbeit ist.|0'
],
'Englisch':[
'Conditional sentences: first conditional|Das first conditional beschreibt eine reale oder mögliche Folge in der Zukunft. Im if-Satz steht simple present, im Hauptsatz meist will + infinitive: If it rains, we will stay home.|Welche Form steht typischerweise im if-Satz?|Simple present;Will-future;Past perfect|0',
'Passive voice: Bildung|Das passive wird mit einer Form von be und dem past participle gebildet. Die Zeitform steckt in be: is made, was built, will be opened.|Wie lautet das simple past passive von „They built the bridge“?|The bridge was built.;The bridge is build.;The bridge built was.|0',
'Vocabulary in context|Erschließe unbekannte Wörter aus Satz, Wortfamilie und Zusammenhang. Prüfe anschließend, ob die Bedeutung grammatisch und inhaltlich passt.|Was hilft beim Erschließen eines unbekannten Wortes?|Der Satzzusammenhang;Nur die Wortlänge;Die Farbe der Schrift|0'
],
'Spanisch':[
'Pretérito indefinido: regelmäßige Verben|Bei regelmäßigen -ar-Verben lauten die Endungen -é, -aste, -ó, -amos, -asteis, -aron. Bei -er/-ir-Verben: -í, -iste, -ió, -imos, -isteis, -ieron.|Welche Form ist yo von hablar im indefinido?|hablé;hablo;hablaba|0',
'Pretérito indefinido: Signalwörter|Zeitangaben wie ayer, anoche, la semana pasada oder el año pasado weisen häufig auf einen abgeschlossenen Zeitraum und damit auf das indefinido hin.|Welches Signalwort passt oft zum indefinido?|ayer;ahora mismo;siempre (ohne abgeschlossenen Zeitraum)|0',
'Unregelmäßige indefinido-Stämme|Wichtige Stämme sind tuv-, estuv-, pud-, pus-, sup-, quis-, vin- und dij-. Die Formen werden mit den passenden unregelmäßigen Endungen gebildet.|Wie lautet die yo-Form von tener?|tuve;tengo;tenía|0'
],
'Biologie':[
'Genotyp und Phänotyp|Der Genotyp beschreibt die Allelkombination eines Organismus. Der Phänotyp umfasst beobachtbare Merkmale, die durch Gene und Umwelt beeinflusst werden können.|Was beschreibt der Genotyp?|Die Allelkombination;Nur das äußere Erscheinungsbild;Nur den Lebensraum|0',
'Mitose und Zellteilung|Bei der Mitose wird das zuvor verdoppelte Erbgut so verteilt, dass zwei genetisch weitgehend gleiche Tochterzellen entstehen. Sie ist wichtig für Wachstum und Reparatur.|Was ist ein Ergebnis der Mitose?|Zwei Tochterzellen;Vier Keimzellen;Eine Zelle ohne Erbgut|0',
'Ökologie: Nahrungsketten und Energiefluss|Nahrungsketten zeigen, wie Energie über Produzenten und Konsumenten weitergegeben wird. Bei jeder Trophiestufe wird ein Teil der Energie für Lebensvorgänge genutzt und als Wärme abgegeben.|Warum nimmt die nutzbare Energie entlang einer Nahrungskette ab?|Weil Organismen Energie für Lebensvorgänge nutzen und Wärme abgeben;Weil Energie vollständig verschwindet;Weil Pflanzen keine Energie aufnehmen|0'
],
'Chemie':[
'Chemische Reaktionen und Massenerhaltung|In einem geschlossenen System bleibt bei einer chemischen Reaktion die Gesamtmasse erhalten. Atome werden neu angeordnet, aber nicht erzeugt oder vernichtet.|Was bleibt in einem geschlossenen System erhalten?|Die Gesamtmasse;Die Farbe aller Stoffe;Die Anzahl der Moleküle|0',
'Säuren und Basen: pH-Wert|Der pH-Wert charakterisiert wässrige Lösungen. Bei üblichen Schulmodellen ist pH kleiner 7 sauer, pH 7 neutral und pH größer 7 basisch.|Welche Lösung ist bei pH 3?|Sauer;Neutral;Basisch|0',
'Redox: Elektronenübertragung|Oxidation bedeutet Elektronenabgabe, Reduktion Elektronenaufnahme. Beide Vorgänge laufen bei einer Redoxreaktion gekoppelt ab.|Was bedeutet Reduktion?|Aufnahme von Elektronen;Abgabe von Elektronen;Abgabe von Protonen|0'
],
'Physik':[
'Ohmsches Gesetz|Für einen ohmschen Widerstand bei gleichbleibenden Bedingungen gilt U=R·I. Spannung U wird in Volt, Widerstand R in Ohm und Stromstärke I in Ampere angegeben.|Wie berechnest du die Spannung?|U=R·I;U=R/I;U=I/R|0',
'Reihenschaltung und Parallelschaltung|In einer Reihenschaltung ist die Stromstärke überall gleich und die Teilspannungen addieren sich. In einer idealen Parallelschaltung liegt an allen Zweigen dieselbe Spannung an.|Was ist in einer Reihenschaltung überall gleich?|Die Stromstärke;Die Spannung an jedem Bauteil;Der Widerstand jedes Bauteils|0',
'Energie und Leistung unterscheiden|Leistung beschreibt Energie pro Zeit: P=E/t. Energie wird in Joule oder Kilowattstunden, Leistung in Watt gemessen.|Welche Einheit gehört zur Leistung?|Watt;Joule;Kilowattstunde|0'
],
'Geschichte':[
'Industrialisierung: Soziale Frage|Die Soziale Frage umfasst Probleme wie lange Arbeitszeiten, geringe Löhne, unsichere Arbeitsbedingungen und beengte Wohnverhältnisse. Gewerkschaften, Vereine und Reformen reagierten darauf.|Welches Problem gehörte zur Sozialen Frage?|Unsichere Arbeitsbedingungen;Zu viele Freizeitmöglichkeiten;Das Ende der Städte|0',
'Quellenkritik: Perspektive und Absicht|Eine Quelle muss nach Urheber, Entstehungszeit, Adressaten, Anlass und Absicht untersucht werden. Persönliche Interessen und begrenztes Wissen beeinflussen die Darstellung.|Warum ist die Absicht eines Urhebers wichtig?|Sie hilft, Auswahl und Darstellung der Informationen zu verstehen;Sie macht die Quelle automatisch falsch;Sie ersetzt den historischen Kontext|0',
'Kontinuität und Wandel|Historische Entwicklungen enthalten Veränderungen und fortbestehende Strukturen. Vergleiche Zeiträume anhand konkreter Merkmale statt nur mit „früher“ und „heute“.|Was bedeutet Kontinuität?|Ein Merkmal bleibt über längere Zeit bestehen;Alles ändert sich gleichzeitig;Ein Ereignis hat keine Folgen|0'
],
'Erdkunde':[
'Globalisierung: Lieferketten|Ein Produkt durchläuft oft Rohstoffgewinnung, Verarbeitung, Transport und Verkauf in verschiedenen Ländern. Das schafft Verflechtungen und Abhängigkeiten.|Was ist ein Beispiel für eine globale Lieferkette?|Rohstoff, Produktion und Verkauf in unterschiedlichen Ländern;Ein Produkt ohne Transport;Nur lokaler Tausch ohne Zulieferer|0',
'Klimawandel: Ursachen und Folgen|Der aktuelle Klimawandel wird vor allem durch menschliche Treibhausgasemissionen verstärkt. Folgen betreffen unter anderem Temperatur, Niederschläge, Meeresspiegel und Ökosysteme.|Welches Gas trägt wesentlich zum menschengemachten Treibhauseffekt bei?|Kohlenstoffdioxid;Helium;Neon|0',
'Stadtentwicklung und Nutzungskonflikte|Stadtplanung muss Wohnen, Verkehr, Gewerbe, Grünflächen und soziale Bedürfnisse abwägen. Maßnahmen können Vorteile für eine Gruppe und Nachteile für eine andere haben.|Welcher Zielkonflikt ist typisch?|Wohnungsbau und Erhalt von Grünflächen;Mehr Schulwege und weniger Bildung;Mehr Parks und weniger Erholung|0'
],
'Politik-Wirtschaft':[
'Soziale Marktwirtschaft: Rolle des Staates|Der Staat setzt Regeln, schützt Wettbewerb und organisiert soziale Sicherung. Er greift ein, wenn Marktprozesse zu Problemen führen, die gesellschaftlich ausgeglichen werden sollen.|Welche Aufgabe passt dazu?|Wettbewerb schützen und soziale Risiken absichern;Alle Unternehmen abschaffen;Jede Ware selbst herstellen|0',
'Angebot und Nachfrage|Bei sonst gleichen Bedingungen führt eine steigende Nachfrage häufig zu einem höheren Gleichgewichtspreis. Reale Märkte hängen auch von Kosten, Wettbewerb und staatlichen Regeln ab.|Was kann bei steigender Nachfrage und gleichbleibendem Angebot passieren?|Der Preis steigt tendenziell;Der Preis fällt immer auf null;Das Gut wird automatisch kostenlos|0',
'Interessen und politische Entscheidungen|Politische Entscheidungen wägen unterschiedliche Interessen, Rechte, Kosten und Folgen ab. Ein Urteil sollte Kriterien offenlegen und Gegenargumente berücksichtigen.|Was macht ein politisches Urteil nachvollziehbar?|Kriterien und abgewogene Gründe;Eine unbelegte Behauptung;Nur die eigene Betroffenheit|0'
],
'Informatik':[
'Datenschutz und personenbezogene Daten|Personenbezogene Daten beziehen sich auf eine identifizierte oder identifizierbare Person. Sie sollen nur für einen klaren Zweck und im nötigen Umfang verarbeitet werden.|Was bedeutet Datensparsamkeit?|Nur notwendige Daten erheben;Möglichst viele Daten sammeln;Daten öffentlich teilen|0',
'Verschlüsselung und sichere Kommunikation|Verschlüsselung schützt Inhalte vor unbefugtem Mitlesen. Sie ersetzt nicht sichere Passwörter, Updates und einen vorsichtigen Umgang mit Links und Anhängen.|Was ist das Ziel der Verschlüsselung?|Vertraulichkeit schützen;Dateien öffentlich machen;Passwörter sichtbar speichern|0',
'Algorithmen testen|Teste einen Algorithmus mit normalen Eingaben, Grenzfällen und unerwarteten Werten. So findest du Fehler, die bei einem einzigen Beispiel verborgen bleiben.|Warum sind Grenzfälle wichtig?|Sie zeigen Fehler an besonderen Eingabewerten;Sie machen Tests überflüssig;Sie ändern automatisch den Algorithmus|0'
]

},

10:{
'Deutsch':[
'Rhetorische Mittel untersuchen|Metapher, Anapher, Vergleich und rhetorische Frage können Aussagen verstärken oder strukturieren. Entscheidend ist ihre konkrete Wirkung im Text.|Was gehört zu einer gelungenen Analyse eines Stilmittels?|Benennung, Textbeleg und Erklärung der Wirkung;Nur die Liste aller Stilmittel;Eine Inhaltsangabe ohne Textbeleg|0',
'Gedichte analysieren|Untersuche Sprecher, Situation, Aufbau, Klang, Bildsprache und sprachliche Mittel. Deute Form und Inhalt im Zusammenhang.|Was sollte eine Deutungsaussage stützen?|Ein konkreter Textbeleg;Nur die persönliche Vorliebe;Eine Vermutung ohne Bezug zum Gedicht|0'
],
'Englisch':[
'Passive voice|Das passive rückt die Handlung oder das betroffene Objekt in den Mittelpunkt. Bildung: Form von be + past participle.|Choose the passive: People speak English here.|English is spoken here;English speaks here;English was speak here|0',
'Comment writing|Ein comment formuliert eine klare Position und stützt sie mit Gründen und Beispielen. Ein Gegenargument sollte fair berücksichtigt werden.|Was macht einen überzeugenden comment aus?|Klare These, Begründungen und passende Beispiele;Viele Wiederholungen;Nur eine Überschrift|0'
],
'Mathematik':[
'Quadratische Funktionen|Eine quadratische Funktion hat die Form f(x)=ax²+bx+c mit a ungleich null. Ihr Graph ist eine Parabel.|Welche Form hat der Graph einer quadratischen Funktion?|Parabel;Gerade;Kreis|0',
'Wahrscheinlichkeit und Gegenereignis|Die Wahrscheinlichkeit eines Gegenereignisses ist 1 minus die Wahrscheinlichkeit des Ereignisses.|Ein Ereignis tritt mit Wahrscheinlichkeit 0,3 ein. Wie groß ist die Gegenwahrscheinlichkeit?|0,3;0,7;1,3|1'
],
'Biologie':[
'DNA und Erbinformation|Die DNA speichert Erbinformation. Gene sind Abschnitte der DNA, die an der Ausprägung von Merkmalen beteiligt sein können.|Wo befindet sich die Erbinformation bei menschlichen Körperzellen hauptsächlich?|Im Zellkern;In der Zellwand;Im Blutplasma|0',
'Genotyp und Phänotyp|Der Genotyp beschreibt die genetische Ausstattung. Der Phänotyp umfasst beobachtbare Merkmale, die auch von Umweltbedingungen beeinflusst werden können.|Was bezeichnet der Phänotyp?|Die beobachtbaren Merkmale;Nur die DNA-Sequenz;Ausschließlich die Zahl der Chromosomen|0'
],
'Chemie':[
'Säuren und Basen|Säuren geben in wässriger Lösung Protonen ab, Basen können Protonen aufnehmen. Der pH-Wert beschreibt, wie sauer oder basisch eine Lösung ist.|Welcher pH-Wert kennzeichnet eine saure wässrige Lösung typischerweise?|Kleiner als 7;Genau 7;Größer als 7|0',
'Chemische Bindungen|Atome können Elektronen teilen oder übertragen. Dadurch entstehen unter anderem Atombindungen und Ionenbindungen.|Was geschieht bei einer Ionenbindung typischerweise?|Es entstehen entgegengesetzt geladene Ionen;Alle Atome verlieren ihren Kern;Es werden keine Ladungen übertragen|0'
],
'Physik':[
'Arbeit und Energie|Mechanische Arbeit wird verrichtet, wenn eine Kraft einen Körper entlang eines Weges bewegt. Energie kann übertragen und umgewandelt werden.|Welche Einheit hat Energie im SI-System?|Joule;Newton;Watt pro Sekunde|0',
'Beschleunigung|Beschleunigung beschreibt die Änderung der Geschwindigkeit pro Zeit. Sie kann eine Änderung des Tempos oder der Bewegungsrichtung sein.|Was bedeutet eine konstante Beschleunigung?|Die Geschwindigkeit ändert sich pro Zeit gleichmäßig;Die Geschwindigkeit bleibt immer null;Die Strecke bleibt immer gleich|0'
],
'Geschichte':[
'Demokratie in der Weimarer Republik|Die Weimarer Republik war eine parlamentarische Demokratie mit einer Verfassung. Politische, wirtschaftliche und gesellschaftliche Krisen belasteten sie.|Was kennzeichnet eine parlamentarische Demokratie?|Die Regierung benötigt parlamentarische Unterstützung;Eine einzelne Person entscheidet allein;Wahlen sind grundsätzlich ausgeschlossen|0',
'Historische Quellen einordnen|Untersuche Urheber, Zeit, Anlass, Adressaten und Absicht einer Quelle. Vergleiche ihre Aussagen mit dem historischen Kontext.|Warum ist der Entstehungszeitpunkt einer Quelle wichtig?|Er hilft, Anlass und Perspektive einzuordnen;Er beweist automatisch jede Aussage;Er ersetzt die Quellenanalyse|0'
],
'Erdkunde':[
'Globalisierung|Globalisierung beschreibt zunehmende weltweite Verflechtungen von Wirtschaft, Politik, Kultur und Kommunikation.|Was ist ein Beispiel für wirtschaftliche Globalisierung?|Internationale Lieferketten;Ein ausschließlich lokaler Tausch ohne Außenbezug;Das Ende des Welthandels|0',
'Stadtentwicklung|Städte verändern sich durch Wohnungsbau, Verkehr, Wirtschaft, Migration und politische Planung.|Was ist ein möglicher Zielkonflikt in der Stadtplanung?|Mehr Wohnraum schaffen und gleichzeitig Grünflächen schützen;Alle Verkehrswege abschaffen;Jede Nutzung auf dieselbe Fläche legen|0'
],
'Politik-Wirtschaft':[
'Grundrechte|Grundrechte schützen zentrale Freiheiten und begrenzen staatliche Eingriffe. Die Menschenwürde steht unter besonderem Schutz.|Wen binden die Grundrechte der deutschen Verfassung unmittelbar?|Die staatliche Gewalt;Nur private Vereine;Ausschließlich Unternehmen|0',
'Soziale Marktwirtschaft|Die soziale Marktwirtschaft verbindet Wettbewerb und Privateigentum mit sozialem Ausgleich und staatlichen Regeln.|Was ist ein Ziel sozialer Sicherung?|Menschen gegen zentrale Lebensrisiken absichern;Jeden Wettbewerb abschaffen;Alle Preise dauerhaft festschreiben|0'
],
'Informatik':[
'Datenschutz und Datensparsamkeit|Personenbezogene Daten sollten nur für einen klaren Zweck und im nötigen Umfang verarbeitet werden.|Was bedeutet Datensparsamkeit?|Nur notwendige personenbezogene Daten erheben;Möglichst viele Daten sammeln;Passwörter öffentlich teilen|0',
'Bedingungen und Datenstrukturen|Programme nutzen Bedingungen für Entscheidungen und Datenstrukturen zum Speichern zusammengehöriger Werte.|Wofür eignet sich eine Liste oder ein Array?|Mehrere Werte geordnet speichern;Nur einen Kommentar schreiben;Eine Internetverbindung ersetzen|0'
]
},
11:{
'Deutsch':[
'Reden und Sachtexte analysieren|Untersuche Anlass, Adressaten, These, Argumentationsgang und sprachliche Mittel. Beurteile, wie diese Mittel die Überzeugungsabsicht unterstützen.|Was gehört zu einer fundierten Redeanalyse?|Argumentationsgang mit Textbelegen und Wirkungsanalyse;Nur die Länge der Rede;Eine persönliche Meinung ohne Belege|0',
'Literarische Deutungen begründen|Eine Interpretation entwickelt eine Deutungshypothese und prüft sie anhand von Sprache, Aufbau, Figuren und Textbelegen.|Was ist eine Deutungshypothese?|Eine begründbare Leitidee zur Bedeutung des Textes;Eine Inhaltsangabe ohne Fragestellung;Eine Behauptung ohne Textbezug|0'
],
'Englisch':[
'Argumentative essays|Ein argumentative essay entwickelt eine klare Position, ordnet Gründe logisch und bezieht Gegenargumente ein.|Was stärkt ein Argument am meisten?|Ein nachvollziehbarer Grund mit passendem Beispiel oder Beleg;Eine Wiederholung der These;Ein unverbundener Themenwechsel|0',
'Mediation|Bei einer mediation gibst du relevante Informationen sinngemäß für eine bestimmte Zielperson und Situation wieder. Du übersetzt nicht Wort für Wort.|Was ist bei einer mediation besonders wichtig?|Auswahl und sinngemäße Wiedergabe relevanter Informationen;Jeden Satz wörtlich übersetzen;Unwichtige Details ergänzen|0'
],
'Mathematik':[
'Ableitung als Änderungsrate|Die Ableitung beschreibt die momentane Änderungsrate einer Funktion. Anschaulich entspricht sie der Steigung der Tangente an den Graphen.|Was beschreibt f′(x) an einer Stelle?|Die momentane Änderungsrate;Den Flächeninhalt unter dem Graphen;Immer den Funktionswert selbst|0',
'Exponentielle Modelle|Bei exponentiellem Wachstum wird eine Größe in gleichen Zeitabständen mit demselben Faktor multipliziert.|Was passiert bei einem Wachstumsfaktor von 1,05 pro Jahr?|Die Größe steigt jährlich um 5 Prozent;Die Größe steigt jährlich um 50 Prozent;Die Größe sinkt jährlich um 5 Prozent|0'
],
'Biologie':[
'Proteinbiosynthese|Bei der Proteinbiosynthese wird genetische Information zunächst in RNA übertragen und anschließend bei der Translation in eine Aminosäurekette übersetzt.|Wo findet die Translation statt?|An Ribosomen;Im Zellkern an der DNA;An der Zellmembran|0',
'Evolution durch Selektion|Individuen unterscheiden sich in vererbbaren Merkmalen. Unter bestimmten Umweltbedingungen haben manche Varianten einen Fortpflanzungsvorteil.|Worauf wirkt natürliche Selektion unmittelbar?|Auf Unterschiede im Überlebens- und Fortpflanzungserfolg;Auf zielgerichtete Veränderungen einzelner Gene nach Bedarf;Auf die bewusste Entscheidung einer Art|0'
],
'Chemie':[
'Chemisches Gleichgewicht|In einem dynamischen Gleichgewicht laufen Hin- und Rückreaktion gleichzeitig und gleich schnell ab. Die Konzentrationen bleiben unter konstanten Bedingungen makroskopisch gleich.|Was gilt im dynamischen Gleichgewicht?|Hin- und Rückreaktion laufen gleich schnell;Beide Reaktionen kommen zum Stillstand;Alle Ausgangsstoffe sind verbraucht|0',
'Redoxreaktionen|Bei Redoxreaktionen werden Elektronen übertragen. Oxidation ist Elektronenabgabe, Reduktion ist Elektronenaufnahme.|Was bedeutet Oxidation im modernen Redoxbegriff?|Abgabe von Elektronen;Aufnahme von Elektronen;Abgabe von Neutronen|0'
],
'Physik':[
'Bewegung und Beschleunigung|Die Beschleunigung ist die zeitliche Änderung der Geschwindigkeit. Bei gleichmäßiger Beschleunigung ändert sich die Geschwindigkeit in gleichen Zeitabständen um gleiche Beträge.|Welche Einheit hat die Beschleunigung?|Meter pro Sekunde zum Quadrat;Meter;Sekunde pro Meter|0',
'Elektrische Felder|Ein elektrisches Feld beschreibt, welche elektrische Kraft auf eine Ladung an einem Ort wirken würde.|Woran erkennt man die Richtung des elektrischen Feldes?|An der Kraft auf eine positive Probeladung;An der Bewegungsrichtung eines Neutrons;An der Masse der Ladung|0'
],
'Geschichte':[
'Historische Deutungen vergleichen|Historische Darstellungen wählen Schwerpunkte und deuten Ereignisse aus bestimmten Perspektiven. Vergleiche Argumente, Quellenbasis und Entstehungskontext.|Was sollte man beim Vergleich historischer Darstellungen prüfen?|Perspektive, Belege und Deutungsabsicht;Nur die Seitenzahl;Nur das Erscheinungsbild|0',
'Kontinuität und Wandel|Historische Analyse fragt, was sich verändert und was über längere Zeit bestehen bleibt.|Was ist eine Kontinuität?|Ein Merkmal, das über einen Zeitraum bestehen bleibt;Ein Ereignis ohne Folgen;Eine Veränderung innerhalb eines Tages|0'
],
'Erdkunde':[
'Klimawandel als Systemfrage|Das Klimasystem umfasst Atmosphäre, Ozeane, Landflächen, Eis und Biosphäre. Veränderungen in einem Bereich können weitere Bereiche beeinflussen.|Warum ist das Klimasystem ein gekoppeltes System?|Weil seine Teilbereiche miteinander wechselwirken;Weil nur die Atmosphäre eine Rolle spielt;Weil jede Veränderung ohne Folgen bleibt|0',
'Entwicklungsindikatoren|Indikatoren wie Einkommen, Bildung, Gesundheit und Lebenserwartung beschreiben unterschiedliche Aspekte gesellschaftlicher Entwicklung.|Warum sollte Entwicklung mit mehreren Indikatoren betrachtet werden?|Weil ein einzelner Wert Lebensbedingungen nur unvollständig abbildet;Weil alle Länder identisch sind;Weil Daten grundsätzlich keine Aussage erlauben|0'
],
'Politik-Wirtschaft':[
'Politische Entscheidungen abwägen|Politische Urteile berücksichtigen Ziele, Interessen, Nebenfolgen und rechtliche Rahmenbedingungen.|Was macht ein politisches Urteil nachvollziehbar?|Offengelegte Kriterien und abgewogene Argumente;Nur die lauteste Meinung;Eine Behauptung ohne Begründung|0',
'Europäische Union|Die EU ist ein Zusammenschluss europäischer Staaten mit gemeinsamen Institutionen und Politikbereichen. Mitgliedstaaten behalten zugleich eigene Zuständigkeiten.|Was ist ein Grundgedanke der EU?|Zusammenarbeit bei gemeinsamen Aufgaben;Die vollständige Abschaffung aller Nationalstaaten;Ein Verbot nationaler Parlamente|0'
],
'Informatik':[
'Algorithmen bewerten|Ein Algorithmus sollte korrekt, nachvollziehbar und für die Problemgröße ausreichend effizient sein.|Was bedeutet Korrektheit bei einem Algorithmus?|Er liefert für zulässige Eingaben das vorgesehene Ergebnis;Er hat möglichst viele Programmzeilen;Er läuft nur auf einem Gerät|0',
'Daten modellieren|Ein Datenmodell beschreibt, welche Informationen gespeichert werden und wie sie zusammenhängen.|Warum sind klare Datenstrukturen wichtig?|Sie machen Beziehungen und Zugriffe nachvollziehbar;Sie verhindern jede Datensicherung;Sie ersetzen die Aufgabenstellung|0'
]
}
};

const G7=[
{icon:'➗',name:'Mathe',category:'stem',desc:'Brüche, Prozentrechnung und einfache Gleichungen',q:'Wie viel sind 3/4 von 20?',a:['5','15','16'],c:1,why:'20 : 4 = 5 und 5 · 3 = 15.'},
{icon:'📖',name:'Deutsch',category:'lang',desc:'Wortarten, Satzbau und Texte verstehen',q:'Welches Wort ist ein Verb?',a:['schnell','laufen','Tisch'],c:1,why:'„Laufen“ bezeichnet eine Tätigkeit und ist ein Verb.'},
{icon:'🇬🇧',name:'Englisch',category:'lang',desc:'Simple present und Grundwortschatz',q:'Choose the correct form: She ___ football.',a:['play','plays','playing'],c:1,why:'Bei he/she/it bekommt das Verb im simple present meist ein -s.'},
{icon:'🌱',name:'Biologie',category:'stem',desc:'Ökosysteme und Aufbau von Lebewesen',q:'Was brauchen Pflanzen für die Fotosynthese?',a:['Licht, Wasser und Kohlenstoffdioxid','Nur Sauerstoff','Nur Erde'],c:0,why:'Pflanzen nutzen Lichtenergie, Wasser und Kohlenstoffdioxid.'}
];
G7.push(
{icon:'🌍',name:'Erdkunde',category:'soc',desc:'Klimazonen, Karten und Nachhaltigkeit',q:'Was zeigt ein Maßstab auf einer Karte?',a:['Verhältnis von Karte zu Wirklichkeit','Die Höhe eines Berges','Die Einwohnerzahl'],c:0,why:'Der Maßstab zeigt, wie Kartenentfernungen in Wirklichkeitsentfernungen umgerechnet werden.'},
{icon:'🏛️',name:'Geschichte',category:'soc',desc:'Antike, Mittelalter und historische Quellen',q:'Was ist eine historische Quelle?',a:['Ein Zeugnis aus der Vergangenheit','Eine erfundene Zukunftsprognose','Ein Mathebuch'],c:0,why:'Quellen sind überlieferte Zeugnisse, die Informationen über die Vergangenheit geben.'},
{icon:'⚗️',name:'Chemie',category:'stem',desc:'Stoffe, Eigenschaften und Teilchen',q:'Was ist ein Reinstoff?',a:['Ein Stoff mit einheitlicher Zusammensetzung','Immer eine Mischung','Nur ein Gas'],c:0,why:'Ein Reinstoff besteht aus nur einer Stoffart.'},
{icon:'🔭',name:'Physik',category:'stem',desc:'Bewegung, Kräfte und Energie',q:'In welcher Einheit wird Zeit gemessen?',a:['Meter','Sekunde','Newton'],c:1,why:'Die SI-Einheit der Zeit ist die Sekunde.'},
{icon:'⚖️',name:'Politik & Werte',category:'soc',desc:'Regeln, Rechte und Zusammenleben',q:'Warum gibt es Regeln?',a:['Sie ermöglichen faires Zusammenleben','Sie verhindern jede Diskussion','Sie gelten nur für einzelne Personen'],c:0,why:'Gemeinsame Regeln schützen Rechte und helfen, Konflikte fair zu lösen.'},
{icon:'🎨',name:'Kunst & Musik',category:'other',desc:'Farben, Gestaltung und Klang',q:'Welche Farben sind Primärfarben im klassischen Farbkreis?',a:['Rot, Gelb und Blau','Grün, Orange und Violett','Schwarz, Weiß und Grau'],c:0,why:'Im klassischen Malfarbenmodell gelten Rot, Gelb und Blau als Primärfarben.'}
);

const spanish7=[
['Wie sagst du „Guten Morgen“?',['Buenas noches','Buenos días','Hasta luego'],1,'Buenos días heißt Guten Morgen.'],
['Was bedeutet hermano?',['Bruder','Schwester','Vater'],0,'Hermano bedeutet Bruder.'],
['Yo ___ español.',['hablas','hablo','habla'],1,'Bei yo endet hablar auf -o.'],
['___ libro',['la','el','las'],1,'Libro ist männlich: el libro.'],
['Was bedeutet dónde?',['wann','wo','wer'],1,'Dónde fragt nach einem Ort.'],
['Ella ___ simpática.',['es','soy','están'],0,'Ser beschreibt hier eine Eigenschaft.'],
['Was heißt gracias?',['Bitte','Danke','Hallo'],1,'Gracias bedeutet Danke.'],
['Me ___ la música.',['gustan','gusta','gusto'],1,'La música ist Singular: me gusta.'],
['Tengo trece años.',['Ich bin dreizehn Jahre alt.','Ich habe Bücher.','Ich wohne hier.'],0,'Das Alter wird mit tener ausgedrückt.'],
['Vivo en Alemania.',['Ich wohne in Deutschland.','Ich komme aus Spanien.','Ich lerne Deutsch.'],0,'Vivir en bedeutet wohnen in.']
];
const spelling7=[
['Wähle die richtige Schreibweise.',['Ich hoffe, das du kommst.','Ich hoffe, dass du kommst.'],1,'Dass leitet hier einen Nebensatz ein.'],
['Welche Form ist korrekt?',['beim lesen','beim Lesen'],1,'Nominalisierte Verben werden großgeschrieben.'],
['Welche Schreibweise stimmt?',['Fieleicht','Vielleicht'],1,'Richtig ist vielleicht.'],
['Wähle die richtige Form.',['wiedersehen','widersehen'],0,'Wiedersehen bedeutet erneut sehen.'],
['Welcher Satz hat das Komma richtig?',['Wenn es regnet, bleiben wir drin.','Wenn es regnet bleiben, wir drin.'],0,'Ein vorangestellter Nebensatz wird abgetrennt.'],
['Welche Form stimmt?',['Rhytmus','Rhythmus'],1,'Richtig ist Rhythmus.'],
['Wähle richtig.',['seid ihr fertig?','seit ihr fertig?'],0,'Seid ist eine Form von sein.'],
['Welche Form ist richtig?',['im Allgemeinen','im allgemeinen'],0,'Allgemeinen wird hier großgeschrieben.'],
['Wähle das richtige Wort.',['Das Fahrrad ist neu.','Dass Fahrrad ist neu.'],0,'Das ist hier ein Artikel.'],
['Welche Form stimmt?',['nähmlich','nämlich'],1,'Richtig ist nämlich.'],
['Wähle richtig.',['Ich weiß, dass du lernst.','Ich weiß das du lernst.'],0,'Vor dem dass-Nebensatz steht ein Komma.'],
['Welche Schreibweise stimmt?',['interessant','interesant'],0,'Interessant wird mit doppeltem s geschrieben.']
];

// Statement, truth value, and explanation (including the correction for false statements).
const SHARED_STATEMENTS = [
 ['Mathe', '25 % sind ein Viertel.', true, '25/100 lässt sich zu 1/4 kürzen.'],
 ['Mathe', 'Bei 3 + 4 · 2 ergibt sich 14.', false, 'Punktrechnung kommt zuerst. 3 + 8 ergibt 11.'],
 ['Deutsch', 'In „Beim Lesen vergeht die Zeit“ wird Lesen großgeschrieben.', true, '„Lesen“ wird hier wie ein Nomen gebraucht.'],
 ['Deutsch', 'Das Wort „weil“ leitet einen Hauptsatz ein.', false, '„Weil“ leitet einen Nebensatz ein. Das finite Verb steht darin normalerweise am Ende.'],
 ['Englisch', 'Im Simple Present heißt es „She plays football“.', true, 'Bei he, she und it kommt in dieser Form ein -s an das Verb.'],
 ['Biologie', 'Pflanzen nehmen für die Fotosynthese Kohlenstoffdioxid auf.', true, 'Aus Wasser und Kohlenstoffdioxid bilden sie mithilfe von Licht Zucker.'],
 ['Physik', 'Temperatur wird in Newton gemessen.', false, 'Newton ist die Einheit der Kraft. Temperatur kann in Kelvin oder Grad Celsius angegeben werden.'],
 ['Chemie', 'Luft ist ein Reinstoff.', false, 'Luft ist ein Gemisch aus mehreren Gasen, darunter Stickstoff und Sauerstoff.'],
 ['Erdkunde', 'Der Kartenmaßstab gibt das Verhältnis von Kartenstrecke zu tatsächlicher Strecke an.', true, 'Bei 1:100.000 entspricht 1 cm auf der Karte 1 km in Wirklichkeit.'],
 ['Geschichte', 'Ein erhaltener Brief aus dem Jahr 1815 kann eine historische Quelle sein.', true, 'Ein solcher Brief kann Auskunft über Erfahrungen und Sichtweisen aus der Zeit geben.']
];

const GRADE_STATEMENTS = {
 7: [
  ['Mathe', 'Beim Kürzen ändert sich der Wert des Bruchs.', false, 'Teilst du Zähler und Nenner durch dieselbe Zahl ungleich null, bleibt der Wert erhalten.'],
  ['Spanisch', '„Buenos días“ bedeutet „Guten Morgen“ oder „Guten Tag“.', true, 'Das ist eine übliche Begrüßung am Vormittag.']
 ],
 8: [
  ['Mathe', 'Eine proportionale Zuordnung hat einen Graphen durch den Ursprung.', true, 'Sie hat die Form y = k · x und deshalb bei x = 0 den Wert 0.'],
  ['Mathe', 'In y = 2x + 3 ist die Steigung 3.', false, 'Die Steigung ist 2. Die 3 gibt den Schnittpunkt mit der y-Achse an.']
 ],
 9: [
  ['Mathe', 'Der Satz des Pythagoras gilt in jedem Dreieck.', false, 'Er gilt für rechtwinklige Dreiecke. Dabei ist c die Hypotenuse in a² + b² = c².'],
  ['Physik', 'Bei doppelter Geschwindigkeit vervierfacht sich die Bewegungsenergie, wenn die Masse gleich bleibt.', true, 'Die Geschwindigkeit steht in E = ½ · m · v² im Quadrat.']
 ],
 10: [
  ['Mathe', 'Bei exponentiellem Wachstum wird pro Schritt derselbe Betrag addiert.', false, 'Bei exponentiellem Wachstum wird pro Schritt mit demselben Faktor multipliziert.'],
  ['Mathe', 'Der Scheitelpunkt von y = (x − 2)² + 3 liegt bei (2 | 3).', true, 'Bei x = 2 wird der quadratische Term null.']
 ],
 11: [
  ['Mathe', 'Aus f′(x) = 0 folgt immer ein Extrempunkt.', false, 'Eine waagerechte Tangente reicht nicht aus. Bei f(x) = x³ gibt es bei x = 0 keinen Extrempunkt.'],
  ['Mathe', 'Die Ableitung einer Konstanten ist null.', true, 'Eine konstante Funktion hat an jeder Stelle die Steigung null.']
 ]
};

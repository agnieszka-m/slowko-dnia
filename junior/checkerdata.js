// Dane pomocnicze sprawdzacza zdań (junior/checker.js): słowa funkcyjne i podstawowe słownictwo.
// Wszystko małymi literami. Tylko słowa spoza słówek aplikacji – te są brane z LANG_DATA.
window.CHECK_DATA = {
  de: {
    func: ("ich du er sie es wir ihr mich dich ihn uns euch ihnen ihm mir dir ihre ihren ihrem ihrer ihres " +
      "mein meine meinen meinem meiner meines dein deine deinen deinem deiner sein seine seinen seinem seiner " +
      "unser unsere unseren unserem unserer euer eure euren eurem eurer " +
      "der die das den dem des ein eine einen einem einer eines kein keine keinen keinem keiner " +
      "dieser diese dieses diesen diesem jeder jede jedes jeden jedem welche welcher welches welchen " +
      "in im ins an am ans auf aus bei beim mit nach von vom vor zu zum zur über unter um für gegen ohne durch " +
      "bis seit neben hinter zwischen auch nur noch schon sehr mal " +
      "und oder aber denn weil dass wenn als ob dann doch sondern " +
      "bin bist ist sind seid war waren warst wart gewesen habe hast hat haben habt hatte hatten hatten " +
      "werde wirst wird werden werdet wurde wurden kann kannst können könnt konnte könnte " +
      "muss musst müssen müsst will willst wollen wollt soll sollst sollen sollt darf darfst dürfen dürft " +
      "mag magst mögen möchte möchtest möchten möchtet " +
      "nicht kein nichts man was wer wo wie wann warum wohin woher wieso " +
      "hier da dort so zu viel viele mehr wenig alle alles allen aller jetzt nun").split(" "),
    common: ("heute morgen gestern abend nachmittag mittag nacht immer oft manchmal nie gern gerne lieber am " +
      "ja nein bitte danke hallo tschüss gut super toll schön groß klein neu alt nett lustig schnell langsam " +
      "ein eins zwei drei vier fünf sechs sieben acht neun zehn " +
      "montag dienstag mittwoch donnerstag freitag samstag sonntag " +
      "mutter vater mama papa bruder schwester oma opa eltern kind kinder freund freundin familie hund katze " +
      "gehe gehst geht gehen ging spiele spielst spielt spielen spielte mache machst macht machen " +
      "esse isst essen trinke trinkst trinkt trinken lese liest lesen schreibe schreibt schreiben " +
      "komme kommst kommt kommen sehe siehst sieht sehen höre hört hören lerne lernt lernen " +
      "laufe läuft laufen fahre fährt fahren habe finde findet finden heiße heißt wohne wohnt wohnen " +
      "lache lacht lachen singe singt singen tanze tanzt tanzen male malt malen koche kocht kochen " +
      "schwimme schwimmt schwimmen helfe hilft helfen brauche braucht brauchen liebe liebt lieben " +
      "kaufe kauft kaufen besuche besucht besuchen sage sagt sagen weiß weißt wissen " +
      "kino park strand schule haus wohnung zimmer garten stadt dorf auto bus zug fahrrad ball fußball " +
      "buch lied film musik spiel wasser brot apfel pizza kuchen eis milch saft tag woche jahr zeit " +
      "freunde lehrer lehrerin schüler klasse mann frau junge mädchen name wetter sonne regen " +
      "meistens leider vielleicht zusammen allein draußen drinnen zurück weg heim zuhause nachhause " +
      "ganz echt wirklich genau fast gleich dort links rechts geradeaus " +
      "nach hause und").split(" ")
  },
  en: {
    func: ("i you he she it we they me him her us them my your his its our their mine yours hers ours theirs " +
      "myself yourself himself herself itself ourselves themselves " +
      "a an the this that these those some any no every each all both many much more most few little " +
      "in on at to from of for with by about into onto over under between behind near after before during " +
      "through up down out off around across along without within like as than " +
      "and or but so because if when while then though although that " +
      "am is are was were be been being do does did done doing have has had having " +
      "will would shall should can could may might must " +
      "not no don't doesn't didn't isn't aren't wasn't weren't can't couldn't won't wouldn't shouldn't " +
      "haven't hasn't hadn't i'm you're he's she's it's we're they're i've you've we've they've " +
      "i'll you'll he'll she'll we'll they'll i'd you'd he'd she'd we'd they'd that's there's here's what's let's " +
      "who what where when why how which whose whom there here very too also just only still already " +
      "again always never often sometimes usually").split(" "),
    common: ("today tomorrow yesterday morning afternoon evening night now later soon " +
      "yes no please thanks thank hello hi bye goodbye good great nice big small new old fun funny happy sad " +
      "fast slow best better favourite favorite " +
      "one two three four five six seven eight nine ten " +
      "monday tuesday wednesday thursday friday saturday sunday weekend " +
      "mother father mom mum dad brother sister parents family friend friends kid kids child children dog cat " +
      "go goes going went play plays playing played make makes making made eat eats eating ate " +
      "drink drinks drinking read reads reading write writes writing come comes coming see sees seeing saw " +
      "watch watches watching listen listens learn learns learning run runs running swim swims swimming " +
      "live lives living love loves help helps get gets getting take takes want wants need needs " +
      "know knows think thinks say says tell visit visits visiting buy buys cook cooks sing sings dance dances " +
      "draw draws drawing walk walks walking ride rides riding speak speaks talk talks " +
      "cinema park beach school home house room garden city town car bus train bike ball football " +
      "book song movie music game water bread apple pizza cake milk juice day week year time " +
      "teacher class boy girl man woman people name weather sun rain guitar piano homework " +
      "swam swim went gone saw ate drank wrote read came took got gave made said told knew thought bought sang ran rode hand land " +
      "together alone outside inside back away home really maybe sorry okay ok").split(" ")
  }
};

/* Kolkretsen – data och ALL text appen SÄGER, inklusive ihopsatta meningar.
   generate.py läser denna fil med node och plockar ut exakt samma strängar som
   appen kommer att tala, så varje mening får en mp3-fil. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var FARG = ['#2F6E62', '#B4552D', '#3F6E9A'];

  /* ------------------------------------------------------------------
     NIVÅ 1 – naturen: fotosyntes, föda, andning, nedbrytning, havet
     ------------------------------------------------------------------ */
  var niva1 = {
    nr: 1, namn: 'Nivå 1', typ: 'natur', start: 0,
    stationer: ['Luften', 'Växten', 'Djuret', 'Jorden', 'Havet'],
    intro: 'Nivå 1. Naturen. Följ kolatomen från luften och runt i kretsloppet.',
    fel1: 'Inte dit. Tänk på vad som lever, andas eller bryter ner.',
    uppgifter: [
      { q: 'En växt tar upp koldioxid från luften och bygger socker med hjälp av solljus. Vart tar kolatomen vägen?',
        alt: ['In i växten', 'Ner i jorden', 'Ut i havet'],
        svar: 'In i växten', till: 1,
        bra: 'Rätt! Vid fotosyntesen blir koldioxiden till socker i växten. Syre lämnar växten.',
        fel2: 'Växten tar upp koldioxiden och bygger socker – kolet hamnar i växten.' },
      { q: 'En hare äter växten. Vart tar kolet från växten vägen?',
        alt: ['In i haren', 'Ut i luften', 'Ner i jorden'],
        svar: 'In i haren', till: 2,
        bra: 'Rätt! Kolet blir en del av harens kropp – i muskler, fett och ben.',
        fel2: 'Haren äter växten, så kolet blir en del av harens kropp.' },
      { q: 'Haren andas. Vad händer med kolet när haren andas ut?',
        alt: ['Det lämnar kroppen som koldioxid', 'Det stannar i harens päls', 'Det blir vatten i magen'],
        svar: 'Det lämnar kroppen som koldioxid', till: 0,
        bra: 'Rätt! Vid cellandningen bildas koldioxid som lämnar kroppen med utandningsluften.',
        fel2: 'Haren andas ut koldioxid, så kolet går tillbaka till luften.' },
      { q: 'Löv och grenar faller till marken och bryts ner av svampar och bakterier. Var finns en del av kolet då?',
        alt: ['I jorden som humus', 'I solen', 'I regnet'],
        svar: 'I jorden som humus', till: 3,
        bra: 'Rätt! En del av kolet stannar i jorden som humus. Resten andas nedbrytarna ut som koldioxid.',
        fel2: 'Nedbrytarna lämnar kvar kol i jorden som humus.' },
      { q: 'Havet tar upp koldioxid ur luften. Var finns kolatomen nu?',
        alt: ['I havet', 'I jorden', 'I växten'],
        svar: 'I havet', till: 4,
        bra: 'Rätt! Haven tar upp ungefär en fjärdedel av den koldioxid som människor släpper ut.',
        fel2: 'Koldioxiden löser sig i havet, så kolet hamnar i vattnet.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 2 – samhället: fossila bränslen, förbränning, cement, skog
     ------------------------------------------------------------------ */
  var niva2 = {
    nr: 2, namn: 'Nivå 2', typ: 'samhalle', start: 0,
    stationer: ['Luften', 'Skogen', 'Marken', 'Fabriken', 'Havet'],
    intro: 'Nivå 2. Samhället. Var har kolet legat, och vart tar det vägen när vi använder energi?',
    fel1: 'Inte dit. Tänk på var bränslet kommer ifrån och vad som kommer ut ur skorstenen.',
    uppgifter: [
      { q: 'Kol och olja bildades av växter och plankton för miljoner år sedan. Var har kolet legat sedan dess?',
        alt: ['I marken', 'I luften', 'I havet'],
        svar: 'I marken', till: 2,
        bra: 'Rätt! Fossila bränslen är kol som legat inlåst i marken i miljoner år.',
        fel2: 'Kolet i kol och olja har legat i marken i miljoner år.' },
      { q: 'Ett kraftverk eldar kol. Vart tar kolet vägen när kolet brinner?',
        alt: ['Ut i luften som koldioxid', 'Ner i marken igen', 'In i skogen'],
        svar: 'Ut i luften som koldioxid', till: 0,
        bra: 'Rätt! När kol brinner förenas kolet med syre och bildar koldioxid som går ut i luften.',
        fel2: 'Förbränning gör koldioxid av kolet, och den går ut i luften.' },
      { q: 'Cement görs av kalksten som hettas upp i en ugn. Var sker upphettningen?',
        alt: ['I fabriken', 'I skogen', 'I havet'],
        svar: 'I fabriken', till: 3,
        bra: 'Rätt! I cementfabriken hettas kalkstenen upp, och då frigörs koldioxid ur kalkstenen.',
        fel2: 'Kalkstenen hettas upp i fabriken, och där frigörs koldioxiden.' },
      { q: 'En skog får växa fritt och avverkas inte. Var lagras kolet?',
        alt: ['I träden och i skogens jord', 'I fabriken', 'I marken under oljan'],
        svar: 'I träden och i skogens jord', till: 1,
        bra: 'Rätt! Skogen lagrar kol i träd, rötter och jord. En växande skog tar upp mer koldioxid.',
        fel2: 'Träd och skogsjord lagrar kol, så skogen blir en kolsänka.' },
      { q: 'Haven tar upp koldioxid från luften. Vart tar en del av kolet från våra utsläpp vägen?',
        alt: ['Ner i havet', 'Upp i stratosfären', 'In i berget'],
        svar: 'Ner i havet', till: 4,
        bra: 'Rätt! Ungefär en fjärdedel av koldioxiden vi släpper ut tas upp av haven.',
        fel2: 'Haven tar upp ungefär en fjärdedel av koldioxiden, så kolet hamnar i vattnet.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 3 – kroppen: mat, blod, cellandning, lungor, luft
     ------------------------------------------------------------------ */
  var niva3 = {
    nr: 3, namn: 'Nivå 3', typ: 'kropp', start: 4,
    stationer: ['Maten', 'Blodet', 'Cellerna', 'Lungorna', 'Luften'],
    intro: 'Nivå 3. Kroppen. Följ kolatomen från maten ut i luften igen.',
    fel1: 'Inte dit. Tänk på hur maten färdas och var koldioxiden bildas.',
    uppgifter: [
      { q: 'Du äter en potatis. Var finns kolet från potatisen först?',
        alt: ['I maten', 'I blodet', 'I lungorna'],
        svar: 'I maten', till: 0,
        bra: 'Rätt! Potatisen innehåller kolhydrater, och kolet finns i maten.',
        fel2: 'Kolet finns i maten – potatis består mest av kolhydrater.' },
      { q: 'Kolet från maten tas upp i tarmen. Vart förs det vidare?',
        alt: ['Ut i blodet', 'Ut i lungorna', 'Ut i njurarna'],
        svar: 'Ut i blodet', till: 1,
        bra: 'Rätt! Socker och andra näringsämnen tas upp i blodet och förs till cellerna.',
        fel2: 'Näringen tas upp i blodet och transporteras vidare till cellerna.' },
      { q: 'Socker förbränns med syre och ger energi. Var bildas koldioxiden?',
        alt: ['I kroppens celler', 'I lungorna', 'I magsäcken'],
        svar: 'I kroppens celler', till: 2,
        bra: 'Rätt! Cellandningen sker i cellerna. Där bildas koldioxid och vatten, och energi frigörs.',
        fel2: 'Koldioxiden bildas i cellerna när sockret förbränns med syre.' },
      { q: 'Koldioxiden lämnar cellerna med blodet. Vart tar den vägen?',
        alt: ['Till lungorna', 'Till hjärnan', 'Till huden'],
        svar: 'Till lungorna', till: 3,
        bra: 'Rätt! Blodet bär koldioxiden till lungorna, där den byts mot syre.',
        fel2: 'Blodet för koldioxiden till lungorna.' },
      { q: 'Du andas ut. Var hamnar kolatomen till slut?',
        alt: ['I luften', 'I maten', 'I blodet'],
        svar: 'I luften', till: 4,
        bra: 'Rätt! Kolatomen lämnar kroppen som koldioxid i utandningsluften – samma kol som växterna en gång tog upp.',
        fel2: 'Utandningsluften bär koldioxiden ut i luften igen.' }
    ]
  };

  var nivaer = [niva1, niva2, niva3];

  function fraga(u) { return u.q; }
  function bra(u) { return u.bra; }
  function fel1(nv) { return nv.fel1; }
  function fel2(u) { return u.fel2; }

  /* Tre brickor: frågans egna alternativ, exakt ett rätt */
  function alternativ(u) {
    return u.alt.map(function (t, i) {
      return { t: t, k: t, farg: FARG[i % FARG.length], ratt: t === u.svar };
    });
  }

  var FRASER = {
    start: 'Välkommen! Följ en kolatom genom naturen, genom samhället och genom din kropp.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan kolets kretslopp!',
    saknasLjud: 'Ljudet är av. Du kan fortsätta tyst.'
  };

  G.KK = {
    nivaer: nivaer,
    fraga: fraga, bra: bra, fel1: fel1, fel2: fel2,
    alternativ: alternativ, FRASER: FRASER, FIGURER: 5
  };
})();

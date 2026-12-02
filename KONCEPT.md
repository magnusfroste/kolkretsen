# Kolkretsen – koncept

**Mål (en sak):** eleven ska kunna följa en kolatom genom kolets kretslopp i naturen, i samhället och i människokroppen.
**Målgrupp:** kemi åk 7–9.
**Kärnmekanik (touch först):** kretsloppet ritas som fem stationer runt en ring, och kolatomen (en mörk kula med C) står på en av dem. Varje fråga beskriver en process och eleven trycker på den station dit kolet tar vägen – atomen flyttar dit och den gångna vägen ritas upp. Rätt svar ger en stjärna och en förklaring som skrivs och läses upp. Fel kostar ingen stjärna: första felet ger en riktad ledtråd, andra felet visar rätt bricka med puls.
**Session:** 3 nivåer × 5 uppgifter ≈ 5 minuter, 15 stjärnor.
**Belöning barnet kan berätta om:** ”Jag följde en kolatom från luften in i en växt, in i en hare, ut i luften igen och hela vägen genom min egen kropp.”
**Vad barnet lär:** fotosyntes och cellandning som kolets väg in och ut ur levande varelser, nedbrytning och humus, havets upptag av koldioxid, fossila bränslen och förbränning, cementtillverkning, skogen som kolsänka, samt matens väg från tarm till blod till cellandning och ut med utandningsluften. Kolet förstörs aldrig – det byter plats.
**Lgr22:** KE.7-9.1.5 – ”Kolatomens egenskaper och kretslopp i naturen, i samhället och i människokroppen.”
**iPad:** allt ritas i kod på en canvas, tre tryckytor ≥ 44 px (brickorna 76 px höga), inga bildfiler, mp3-röst (55 filer, sv-SE-Sofie), fungerar med ljudet av.

## Testplan (mätbar)
1. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` i 1024×768, 768×1024, 390×844, 1440×900.
2. Spelbart med bara fingrar: hela rundan 15/15 med `Input.dispatchTouchEvent`.
3. Varje fråga har exakt tre olika brickor och exakt ett rätt svar (verify.cjs mot handskrivet facit).
4. Frågan avslöjar aldrig svaret; varje mening har en mp3-fil; ingen `speechSynthesis`.
5. Felvägen: första felet = ledtråd utan stjärnförlust, andra felet = rätt bricka pulserar.
6. Kottens hörn (80×80 uppe till vänster) tomt i start, spel och slut.

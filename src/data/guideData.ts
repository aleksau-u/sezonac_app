import type { CountryCode, CountryGuide, FaqItem } from './types';

export const COUNTRY_GUIDES: CountryGuide[] = [
  {
    code: 'bih',
    name: 'Bosna i Hercegovina',
    shortLabel: 'BiH',
    summary:
      'Državljani BiH u Hrvatskoj najčešće rade na osnovu dozvole za boravak i rad koju poslodavac pokreće elektronskim putem u nadležnoj policijskoj upravi (MUP RH).',
    avgTimeline: 'Okvirno 15 do 30 radnih dana od predaje potpune dokumentacije',
    consulateNote:
      'Tačan rok izdavanja dozvole i eventualnog termina za vizu ili prijavu boravka zavisi od konkretne policijske uprave (npr. Dubrovnik, Split, Pula) i opterećenja nadležnog konzulata.',
    documents: [
      'Važeći biometrijski pasoš BiH (preporučeno da važi najmanje 6 mjeseci duže od planiranog ugovora)',
      'Uvjerenje o nekažnjavanju izdato u BiH (ne starije od 6 mjeseci, sa apostille/prijevodom ako ga traži MUP)',
      'Potvrda o prebivalištu (CIPS) i kopije lične karte po zahtjevu poslodavca',
      'Liječničko uvjerenje za rad i sanitarna knjižica (za ugostiteljstvo i rad s hranom)',
      'Potpisan nacrt ugovora o radu i dokaz o obezbijeđenom smještaju (osigurava poslodavac)',
      'Fotografija u boji 35×45 mm za boravišnu iskaznicu po dolasku u Hrvatsku',
    ],
    steps: [
      {
        title: '1. Dogovor uslova i slanje skena dokumenata',
        duration: 'Dan 1–2',
        detail:
          'Nakon razgovora s poslodavcem putem WhatsApp-a ili Vibera, tražite pismenu potvrdu neto plate, smještaja i datuma početka, pa šaljete čitak sken pasoša i uvjerenje o nekažnjavanju.',
      },
      {
        title: '2. Poslodavac podnosi zahtjev za radnu dozvolu',
        duration: 'Dan 3–5',
        detail:
          'Za zanimanja sa liste deficitarnih zanimanja (konobar, kuvar, sobarica, pomoćni kuhar) test tržišta rada kod HZZ-a najčešće nije potreban, pa postupak ide brže.',
      },
      {
        title: '3. Odobrenje MUP-a i izdavanje potvrde',
        duration: '15–30 dana',
        detail:
          'Nadležna policijska uprava u Hrvatskoj izdaje odobrenje dozvole za boravak i rad. Poslodavac vam šalje kopiju rješenja i dogovara tačan datum dolaska.',
      },
      {
        title: '4. Dolazak, prijava boravišta i preuzimanje iskaznice',
        duration: 'Prva sedmica rada',
        detail:
          'Po prelasku granice poslodavac vas u roku od 48 sati prijavljuje na adresu smještaja, obavlja se prijava na mirovinsko/zdravstveno (HZMO/HZZO) i preuzima biometrijska dozvola.',
      },
    ],
    contractTips: [
      'Provjerite da u ugovoru ili pismenom dogovoru stoji tačan iznos neto plate ili bruto osnovice i način isplate dodatka.',
      'Provjerite naziv firme na Sudskom registru RH (sudreg.pravosudje.hr) i pitajte za OIB prije slanja dokumenata.',
      'Tražite fotografije smještaja u kojem ćete boraviti i potvrdu koliko osoba dijeli sobu.',
      'Prvog radnog dana tražite kopiju prijave na HZMO (e-Mirovinsko) — to je dokaz da niste na crno.',
    ],
    redFlags: [
      'Poslodavac ili "agencija" traži novac unaprijed za izradu radne dozvole — zakonske takse u pravilu snosi poslodavac.',
      'Odbijanje da vam pošalju naziv firme, OIB ili adresu objekta prije vašeg polaska na put.',
      'Poziv da "dođete turistički i počnete odmah, a papire ćemo riješiti usput" — rad bez dozvole nosi zabranu ulaska u EU.',
      'Nejasnoće oko odbitaka od plate za smještaj, struju, vodu ili "polog za opremu".',
    ],
    packingList: [
      'Originalni pasoš, uvjerenje o nekažnjavanju i kopije svih dokumenata u folderu i na telefonu',
      'Udobna neklizajuća radna obuća (crne patike ili cipele za duge smjene)',
      'Lagana pamučna odjeća, kupaći kostim i jedna toplija jakna za proljetne/jesenje večeri',
      'Produžni kabl sa više utičnica (često nedostaje u zajedničkim sobama)',
      'Osnovna putna apoteka (flasteri za žuljeve, magnezij, krema za sunce)',
    ],
  },
  {
    code: 'srb',
    name: 'Srbija',
    shortLabel: 'Srbija',
    summary:
      'Za radnike iz Srbije vrijedi pojednostavljena procedura za deficitarna sezonska zanimanja u turizmu i ugostiteljstvu, uz obavezno važeće uvjerenje o nekažnjavanju iz MUP-a Srbije.',
    avgTimeline: 'Okvirno 15 do 35 radnih dana zavisno od županije',
    consulateNote:
      'Tačni rokovi obrade predmeta i eventualnog preuzimanja vize D (ukoliko je primjenjivo na duži boravak) zavise od konkretne policijske uprave u Hrvatskoj i nadležnog konzulata RH u Beogradu ili Subotici.',
    documents: [
      'Važeći biometrijski pasoš Republike Srbije',
      'Uvjerenje iz kaznene evidencije MUP-a Srbije (za svrhu zapošljavanja u inostranstvu, ne starije od 6 mjeseci)',
      'Sken diplome ili potvrde o stručnoj spremi (za pozicije poput kuvara ili recepcionera ako MUP zatraži)',
      'Sanitarna knjižica i liječnički pregled za rad (uglavnom se obavlja po dolasku u Hrvatsku na trošak poslodavca)',
      'Ugovor o radu i potvrda poslodavca o smještaju (priprema poslodavac)',
    ],
    steps: [
      {
        title: '1. Vađenje uvjerenja o nekažnjavanju u Srbiji',
        duration: '3–7 dana',
        detail:
          'U policijskoj stanici po mjestu prebivališta podnosite zahtjev za uvjerenje iz kaznene evidencije. Uvjerite se da je čitko i bez grešaka u podacima.',
      },
      {
        title: '2. Predaja zahtjeva poslodavca u Hrvatskoj',
        duration: 'Dan 5–8',
        detail:
          'Poslodavac elektronski predaje zahtjev MUP-u RH. Provjerite da li vam je poslao potvrdu o podnesenom zahtjevu (broj predmeta).',
      },
      {
        title: '3. Čekanje odobrenja i organizacija prevoza',
        duration: '15–30 dana',
        detail:
          'Kada MUP odobri dozvolu za boravak i rad, dogovarate datum polaska i pitate da li poslodavac refundira kartu ili organizuje transfer.',
      },
      {
        title: '4. Prijava boravišta, OIB i početak rada',
        duration: 'Prva sedmica rada',
        detail:
          'Po dolasku dobijate hrvatski OIB (ako ga već nemate), prijavljujete se na adresu i potpisujete primjerak ugovora na hrvatskom jeziku.',
      },
    ],
    contractTips: [
      'Uskladite valutu i način isplate: od 2023. u Hrvatskoj je jedina službena valuta euro (€) i plata se isplaćuje na hrvatski tekući račun.',
      'Ako već imate hrvatski OIB iz ranijih sezona, sačuvajte taj broj — ubrzava prijavu.',
      'Pitajte unaprijed kako je regulisan prekovremeni rad u špici jula i augusta (slobodni sati ili novčani dodatak).',
      'Sačuvajte svu WhatsApp/Viber prepisku o dogovorenoj neto plati i slobodnom danu.',
    ],
    redFlags: [
      'Poslodavac zadržava vaš pasoš "na čuvanju" — dokument uvijek mora ostati kod vas lično.',
      'Obećanja o plati "2.500 € za pomoćnog radnika bez iskustva" — nerealne cifre često kriju 14-satne smjene bez prijave.',
      'Nejasno ko plaća sanitarni pregled i liječničko uvjerenje.',
      'Smještaj bez klime ili osnovne privatnosti u ljetnim mjesecima na obali.',
    ],
    packingList: [
      'Pasoš, originalno uvjerenje o nekažnjavanju i eventualna potvrda o ranijem OIB-u',
      'Crne radne pantalone / majice ako poslodavac daje samo dio uniforme',
      'Lična kartica za bankomat (dok ne otvorite račun u hrvatskoj banci za prvu platu)',
      'Čepići za uši i maska za spavanje ako dijelite smještaj s kolegama u različitim smjenama',
    ],
  },
  {
    code: 'mk',
    name: 'Sjeverna Makedonija',
    shortLabel: 'S. Makedonija',
    summary:
      'Radnici iz Sjeverne Makedonije su izuzetno traženi širom Jadrana, a zbog udaljenosti putovanja posebno je važno unaprijed provjeriti proceduru vize za dugotrajni boravak (viza D) ili sezonske dozvole.',
    avgTimeline: 'Okvirno 20 do 45 dana uključujući konzulat i putovanje',
    consulateNote:
      'Tačno trajanje postupka, potreba za vizom D i termini u Ambasadi Republike Hrvatske u Skoplju zavise od dužine sezonske dozvole (do 90 dana vs. duže od 90 dana) te od nadležne policijske uprave u Hrvatskoj.',
    documents: [
      'Važeći pasoš Sjeverne Makedonije (provjeriti rok važenja prije polaska)',
      'Uvjerenje o nekažnjavanju iz nadležnog suda u S. Makedoniji sa propisnim apostille pečatom i prevodom po potrebi',
      'Putno zdravstveno osiguranje za period ulaska dok ne krene hrvatsko HZZO osiguranje',
      'Odobrena dozvola za boravak i rad od strane MUP-a RH i ugovor o radu',
      'Za ugovore duže od 90 dana: dokumentacija za vizu D u Ambasadi RH u Skoplju (ako je zatražena)',
    ],
    steps: [
      {
        title: '1. Priprema dokumenata i apostille pečata u Skoplju / matičnom gradu',
        duration: '5–10 dana',
        detail:
          'Pribavite uvjerenje da niste osuđivani i provjerite s poslodavcem da li je potreban prevod sudskog tumača na hrvatski jezik.',
      },
      {
        title: '2. Poslodavac pokreće dozvolu u Hrvatskoj',
        duration: '15–30 dana',
        detail:
          'Poslodavac podnosi zahtjev MUP-u. Dobre kuće iz Dalmacije i Istre sezonu za kandidate iz Makedonije planiraju već od januara ili februara.',
      },
      {
        title: '3. Provjera ulaska i eventualni termin u Ambasadi RH u Skoplju',
        duration: '5–14 dana',
        detail:
          'Za rad duži od 3 mjeseca (npr. maj–oktobar) najčešće je potrebno podići vizu D u Skoplju nakon odobrenja dozvole, kako ne biste imali problem sa boravkom preko 90 dana.',
      },
      {
        title: '4. Organizovan dolazak na sezonu i povrat putnih troškova',
        duration: 'Dan dolaska',
        detail:
          'Unaprijed dogovorite ko plaća autobusku ili avionsku kartu (Skoplje – Split/Dubrovnik/Zagreb) i sačuvajte kartu radi refundacije ako je tako dogovoreno.',
      },
    ],
    contractTips: [
      'Insistirajte na dogovoru za sezonu od najmanje 5–6 mjeseci ako putujete iz Makedonije, kako bi se put i priprema maksimalno isplatili.',
      'Provjerite da li poslodavac snosi troškove vize, prevoda dokumenata i putnog troška dolaska.',
      'Dogovorite tačan datum otvaranja bankovnog računa u Hrvatskoj kako prva plata ne bi kasnila.',
    ],
    redFlags: [
      'Posrednici koji naplaćuju "garantovano mjesto i vizu" po 300–500 € — na Sezoncu komunicirate direktno s poslodavcem bez naknade.',
      'Obećanje da ćete "izaći na granicu svakih 90 dana" umjesto uredne dozvole za cijelu sezonu.',
      'Nedostatak pisanog dokaza o smještaju prije nego što krenete na put od 800+ km.',
    ],
    packingList: [
      'Originalni dokumenti, prevedeno uvjerenje o nekažnjavanju i odštampana dozvola MUP-a',
      'Polisa putnog osiguranja za prve dane putovanja',
      'Kartica s aktivnim roamingom ili eSIM za navigaciju i WhatsApp kontakt po dolasku',
      'Radna obuća i osnovna garderoba za toplu obalu',
    ],
  },
];

export const COUNTRY_GUIDE_MAP: Record<CountryCode, CountryGuide> = COUNTRY_GUIDES.reduce(
  (acc, guide) => {
    acc[guide.code] = guide;
    return acc;
  },
  {} as Record<CountryCode, CountryGuide>
);

export const GUIDE_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Šta tačno znači "plata neto" i kako se isplaćuje u Hrvatskoj?',
    answer:
      'Plata neto je iznos koji vama ostaje "na ruke", odnosno ono što sjeda na vaš tekući račun u banci nakon što poslodavac plati poreze i doprinose. Na Sezoncu su svi poslodavci obavezni navesti jasan raspon neto plate u eurima, kao i informaciju da li ste prijavljeni na puni iznos ili na osnovicu + stimulaciju.',
  },
  {
    id: 'faq-2',
    question: 'Kako funkcioniše bakšiš (napojnica) i da li se dijeli s kuhinjom?',
    answer:
      'U Hrvatskoj gosti najčešće ostavljaju bakšiš u gotovini ili putem kartice (od 2024. postoji i neoporezivi dio za kartične napojnice). Pravila podjele zavise od objekta: negdje konobar i šanker zadržavaju većinu, dok u većim restoranima postoji "kasica" koja se dijeli procentualno s kuhinjom. To uvijek pitajte prije prihvatanja posla — u oglasima na Sezoncu ta stavka je jasno navedena.',
  },
  {
    id: 'faq-3',
    question: 'Koliko ranije treba poslati papire za sezonu 2027?',
    answer:
      'Idealno je da se dogovorite s poslodavcem između januara i marta za sezonu koja počinje u aprilu ili maju. Iako policijske uprave za deficitarna zanimanja rade brže, u proljeće dolazi do najvećih gužvi u MUP-u i konzulatima pa obrada može potrajati od 2 do 5 sedmica.',
  },
  {
    id: 'faq-4',
    question: 'Ko plaća troškove radne dozvole, sanitarne knjižice i liječničkog pregleda?',
    answer:
      'Zakonsku taksu za radnu dozvolu u pravilu snosi poslodavac. Trošak liječničkog pregleda i sanitarne knjižice (oko 40–80 €) ozbiljni i provjereni poslodavci preuzimaju na sebe ili refundiraju na prvoj plati. Na svakom oglasu kod nas jasno piše ko snosi te troškove.',
  },
  {
    id: 'faq-5',
    question: 'Na šta posebno obratiti pažnju kod obezbijeđenog smještaja?',
    answer:
      'Prije polaska tražite fotografije sobe i kupatila te pitajte: koliko osoba je u sobi (idealno 1–2, maksimalno 3 za veće apartmane), da li soba ima klimu i stabilan Wi-Fi, koliko je udaljena od posla i da li se išta odbija od plate za režije.',
  },
  {
    id: 'faq-6',
    question: 'Mogu li preći granicu dok čekam radnu dozvolu?',
    answer:
      'Ne preporučuje se odlazak i početak rada dok dozvola nije odobrena. Dok traje procedura, vi ste kod kuće i ne trošite novac na boravak. Tek kada poslodavac pošalje potvrdu odobrenja (ili kada preuzmete vizu D ako je potrebna), krećete na put s važećim dokumentima.',
  },
  {
    id: 'faq-7',
    question: 'Da li mi treba pasoš EU da bih radio na moru u Hrvatskoj?',
    answer:
      'Ne treba! Velika većina poslodavaca na Jadranu uredno sređuje radne dozvole za državljane BiH, Srbije i Sjeverne Makedonije. Na našoj pretrazi poslova jednim klikom možete uključiti filter "Sređuju radnu dozvolu".',
  },
  {
    id: 'faq-8',
    question: 'Šta ako mi poslodavac ne isplati dogovorenu platu ili smještaj nije kao na slikama?',
    answer:
      'Ako imate pisanu prijavu na HZMO i ugovor o radu, zaštićeni ste hrvatskim Zakonom o radu i možete se obratiti Državnom inspektoratu. Takođe, takvog poslodavca odmah prijavite na podrska@sezonac.app kako bismo ga trajno uklonili s platforme i zaštitili druge radnike.',
  },
];

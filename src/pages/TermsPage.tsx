import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Info, Scale } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const TermsPage: React.FC = () => {
  useDocumentTitle('Uslovi korištenja');

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-card sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD8CE] bg-[#F3EFE8] px-3 py-1 text-xs font-semibold text-navy">
          <Scale className="h-3.5 w-3.5 text-terracotta" />
          Pravila platforme • {BRAND.domain}
        </span>

        <h1 className="mt-3 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
          Uslovi korištenja
        </h1>
        <p className="mt-2 text-sm text-muted">
          Pravila i odgovornosti pri korištenju platforme {BRAND.name} ({BRAND.domain}) za radnike
          i poslodavce.
        </p>

        <div className="mt-8 space-y-7 text-sm leading-relaxed text-navy/90 sm:text-base">
          <section>
            <h2 className="font-display text-xl font-bold text-navy">
              1. Uloga platforme {BRAND.name}
            </h2>
            <p className="mt-2 text-muted">
              {BRAND.name} je informativna platforma za oglašavanje sezonskih poslova i direktnu
              povezanost kandidata iz Bosne i Hercegovine, Srbije i Sjeverne Makedonije sa
              poslodavcima u Hrvatskoj. <strong className="text-navy">{BRAND.name} nije agencija
              za posredovanje pri zapošljavanju</strong>, ne sklapa ugovore o radu u ime
              poslodavaca i <strong className="text-navy">ne naplaćuje proviziju radnicima</strong>.
            </p>
          </section>

          <section className="rounded-2xl border border-[#BDDEDD] bg-[#E4F2F1] p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
              <CheckCircle2 className="h-5 w-5 text-[#146362]" />
              2. Odgovornost poslodavaca za tačnost podataka
            </h2>
            <p className="mt-2 text-sm text-navy/85">
              Svaki poslodavac koji objavljuje oglas na {BRAND.domain} obavezuje se da navede
              istinite, potpune i provjerljive uslove rada:
            </p>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-navy/85">
              <li>tačan raspon neto plate u eurima (bez obmanjujućih oglasa “plata u inbox”);</li>
              <li>realan opis radnih sati, slobodnih dana i statusa prijave (HZMO/HZZO);</li>
              <li>istinit status radne dozvole i ko snosi troškove vize ili liječničkog pregleda;</li>
              <li>tačne uslove smještaja (cijena ili besplatan smještaj, broj osoba u sobi, klima).</li>
            </ul>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy">
              <AlertTriangle className="h-5 w-5 text-terracotta" />
              3. Zabranjeni sadržaj i moderacija
            </h2>
            <p className="mt-2 text-muted">
              Strogo je zabranjeno objavljivanje lažnih oglasa, traženje novca unaprijed od
              kandidata za izradu radne dozvole ili rezervaciju posla, rad bez odgovarajuće
              dozvole za boravak i rad, kao i svaki oblik diskriminacije ili uvredljivog sadržaja.
              Administratorski tim zadržava pravo da bez prethodne najave ukloni oglas ili profil
              koji krši ova pravila ili na osnovu provjerenih prijava korisnika.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-navy">
              4. Odgovornost ugovornih strana
            </h2>
            <p className="mt-2 text-muted">
              Ugovorni odnos, isplata zarade, prijava boravišta i izdavanje dozvola putem MUP-a RH
              odvijaju se isključivo između radnika i poslodavca. Savjetujemo svim kandidatima da
              prije polaska na put prouče naš{' '}
              <Link to="/vodic" className="font-semibold text-terracotta underline">
                Vodič za radne dozvole
              </Link>{' '}
              i zatraže pisanu potvrdu uslova.
            </p>
          </section>
        </div>

        <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-[#DFD8CE] bg-[#FAF8F4] p-4 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy" />
          <span>
            Napomena za vlasnika platforme: Ovaj tekst predstavlja polazni okvir pravila korištenja;
            prije komercijalnog lansiranja preporučuje se završni pregled sa pravnim savjetnikom.
          </span>
        </div>
      </div>
    </div>
  );
};

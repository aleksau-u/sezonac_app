import React from 'react';
import { Link } from 'react-router-dom';
import { Info, Lock, PhoneOff, ShieldCheck, Trash2 } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const PrivacyPage: React.FC = () => {
  useDocumentTitle('Politika privatnosti');

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-card sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Zaštita podataka • {BRAND.domain}
        </span>

        <h1 className="mt-3 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
          Politika privatnosti
        </h1>
        <p className="mt-2 text-sm text-muted">
          Jednostavan pregled kako platforma {BRAND.name} ({BRAND.domain}) postupa s vašim
          podacima, u skladu s općim standardima zaštite privatnosti (GDPR).
        </p>

        <div className="mt-8 space-y-7 text-sm leading-relaxed text-navy/90 sm:text-base">
          <section>
            <h2 className="font-display text-xl font-bold text-navy">
              1. Koje podatke prikupljamo
            </h2>
            <p className="mt-2 text-muted">
              Pregled oglasa za sezonske poslove na {BRAND.domain} je u potpunosti otvoren i ne
              zahtijeva kreiranje korisničkog naloga. Podatke prikupljamo samo kada ih sami
              dobrovoljno unesete u sljedećim situacijama:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
              <li>
                <strong className="text-navy">Opcionalni profil radnika:</strong> ime ili inicijali,
                godine, država i grad, željene pozicije, iskustvo, status papira, dostupnost,
                jezici/vještine, kratak opis i broj telefona (WhatsApp/Viber).
              </li>
              <li>
                <strong className="text-navy">Dojave za nove oglase:</strong> odabrana regija,
                pozicija i vaš kontakt kanal (WhatsApp, Viber ili email) za slanje obavijesti.
              </li>
              <li>
                <strong className="text-navy">Objava oglasa poslodavca:</strong> naziv firme ili
                objekta, grad, kontakt osoba, broj telefona, opcionalni OIB i uslovi rada.
              </li>
              <li>
                <strong className="text-navy">Prijave nepravilnosti i kontakt poruke:</strong>{' '}
                razlog prijave oglasa ili upit poslan našem timu za podršku.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-[#DFD8CE] bg-[#F3EFE8] p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
              <Lock className="h-4 w-4 text-[#146362]" />
              2. Kako se koriste brojevi telefona i pravilo privatnosti
            </h2>
            <p className="mt-2 text-sm text-muted">
              Brojevi telefona (WhatsApp, Viber i direktan poziv) koriste se{' '}
              <strong className="text-navy">isključivo za direktnu komunikaciju</strong> između
              sezonskog radnika i poslodavca povodom konkretnog posla. {BRAND.name} nikada ne
              prodaje, ne iznajmljuje niti dijeli brojeve telefona marketinškim agencijama ili
              trećim stranama.
            </p>
            <p className="mt-2.5 text-sm text-muted">
              Ako pri kreiranju profila uključite opciju{' '}
              <strong className="text-navy">
                “Prikaži broj samo provjerenim poslodavcima”
              </strong>
              , vaš broj ostaje skriven iza sigurnosnog prozora dok poslodavac ne unese naziv svoje
              firme i ne potvrdi namjeru zapošljavanja.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-navy">
              3. Lokalna pohrana u pregledniku
            </h2>
            <p className="mt-2 text-muted">
              U ovoj verziji platforme sačuvani oglasi, dojave, checklista dokumenata i testni
              unosi čuvaju se lokalno u vašem pregledniku (<code className="text-xs">localStorage</code>)
              kako biste mogli koristiti aplikaciju bez prijave i lozinke. Ne koristimo invazivne
              oglašivačke kolačiće.
            </p>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Trash2 className="h-5 w-5 text-terracotta" />
              4. Vaša prava i zahtjev za brisanje podataka
            </h2>
            <p className="mt-2 text-muted">
              U svakom trenutku imate pravo zatražiti uvid, izmjenu ili potpuno uklanjanje vašeg
              profila radnika, oglasa ili prijave za dojavu. Zahtjev za brisanje pošaljite direktno
              na{' '}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-semibold text-terracotta underline"
              >
                {BRAND.email}
              </a>{' '}
              ili putem{' '}
              <Link to="/kontakt" className="font-semibold text-navy underline">
                kontakt forme
              </Link>
              , a mi ćemo podatke ukloniti u najkraćem roku (najkasnije unutar 48 sati).
            </p>
          </section>
        </div>

        <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-[#DFD8CE] bg-[#FAF8F4] p-4 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy" />
          <span>
            Napomena za vlasnika platforme: Ovaj tekst služi kao jasan informativni predložak;
            prije komercijalnog lansiranja preporučuje se završna provjera s pravnim savjetnikom
            radi usklađivanja s važećim propisima RH i EU.
          </span>
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-muted">
          <PhoneOff className="h-4 w-4 text-[#146362]" />
          <span>Zero-spam garancija: bez automatizovanih poziva i neželjenih poruka.</span>
        </div>
      </div>
    </div>
  );
};

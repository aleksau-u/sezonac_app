import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BRAND } from '../config/brand';
import { buildTelUrl, buildViberUrl, buildWhatsAppUrl } from '../services/dataService';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <Logo variant="dark" showApp size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-white/75">
              Direktna platforma koja spaja sezonske radnike iz BiH, Srbije i Sjeverne
              Makedonije s provjerenim poslodavcima u Hrvatskoj. Bez agencija, bez skrivenih
              troškova i uz unaprijed poznatu neto platu.
            </p>
            <div className="inline-flex items-start gap-2 rounded-xl border border-white/15 bg-white/5 p-3 text-xs text-white/85">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-tint" />
              <span>
                Svaki oglas sadrži jasan raspon neto plate, detalje smještaja i status radne
                dozvole.
              </span>
            </div>
          </div>

          {/* 2. Za radnike */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/60">
              Za radnike
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  to="/poslovi"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Pretraga poslova
                </Link>
              </li>
              <li>
                <Link
                  to="/vodic"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Vodič za radne dozvole
                </Link>
              </li>
              <li>
                <Link
                  to="/kalkulator"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Kalkulator zarade
                </Link>
              </li>
              <li>
                <Link
                  to="/kreiraj-profil"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Kreiraj brzi profil (60s)
                </Link>
              </li>
              <li>
                <Link
                  to="/sacuvani"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Sačuvani oglasi i dojava
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Za poslodavce */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/60">
              Za poslodavce
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  to="/poslodavci"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Za poslodavce
                </Link>
              </li>
              <li>
                <Link
                  to="/objavi-oglas"
                  className="inline-flex min-h-[36px] items-center font-medium text-terracotta-tint transition-colors hover:text-white"
                >
                  Objavi oglas za sezonu
                </Link>
              </li>
              <li>
                <Link
                  to="/radnici"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Baza radnika (BiH, SRB, MK)
                </Link>
              </li>
              <li>
                <Link
                  to="/poslovi?dozvola=employer_handles"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Oglasi s radnom dozvolom
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex min-h-[36px] items-center text-white/65 transition-colors hover:text-white"
                >
                  Admin moderacija
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Informacije */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/60">
              Informacije
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  to="/uslovi"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Uslovi korištenja
                </Link>
              </li>
              <li>
                <Link
                  to="/privatnost"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Politika privatnosti
                </Link>
              </li>
              <li>
                <Link
                  to="/kontakt"
                  className="inline-flex min-h-[36px] items-center text-white/80 transition-colors hover:text-white"
                >
                  Kontakt i podrška
                </Link>
              </li>
            </ul>

            <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex min-h-[32px] items-center gap-2 text-white/80 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-terracotta" />
                <span>{BRAND.email}</span>
              </a>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(
                    BRAND.supportWhatsApp,
                    'Pozdrav Sezonac tim, imam pitanje vezano za sezonu 2027.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/80 hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-teal-tint" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={buildViberUrl(BRAND.supportViber)}
                  className="inline-flex items-center gap-1.5 text-white/80 hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-white/70" />
                  <span>Viber</span>
                </a>
                <a
                  href={buildTelUrl(BRAND.supportPhone)}
                  className="inline-flex items-center gap-1.5 text-white/80 tabular-nums hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-white/70" />
                  <span>{BRAND.supportPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/60 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {BRAND.seasonYear} {BRAND.name} ({BRAND.domain}). Sva prava zadržana.
          </p>
          <p>
            Napomena: {BRAND.name} nije agencija za posredovanje i ne naplaćuje proviziju
            radnicima.
          </p>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Tag,
} from 'lucide-react';
import { CustomSelect } from '../components/CustomSelect';
import { BRAND } from '../config/brand';
import { useAppData } from '../context/AppDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../hooks/useToast';
import { buildTelUrl, buildViberUrl, buildWhatsAppUrl } from '../services/dataService';

const TOPIC_OPTIONS = [
  { value: 'objava', label: 'Pomoć oko objave oglasa (poslodavci)' },
  { value: 'prijava', label: 'Prijava sumnjivog oglasa ili poslodavca' },
  { value: 'profil', label: 'Izmjena ili brisanje profila radnika' },
  { value: 'papiri', label: 'Pitanje o radnim dozvolama i ugovorima' },
  { value: 'ostalo', label: 'Ostalo / saradnja' },
];

export const ContactPage: React.FC = () => {
  useDocumentTitle('Kontakt i podrška');
  const { submitContactMessage } = useAppData();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('objava');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Unesite vaše ime ili naziv firme.';
    if (contact.trim().length < 5) {
      next.contact = 'Unesite email ili WhatsApp/Viber broj kako bismo vam odgovorili.';
    }
    if (message.trim().length < 10) {
      next.message = 'Napišite kratku poruku (najmanje 10 znakova).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    await submitContactMessage({
      id: `msg-${Date.now()}`,
      name: name.trim(),
      contact: contact.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });

    setSent(true);
    setName('');
    setContact('');
    setMessage('');
    showToast({
      title: 'Poruka je poslana!',
      description: 'Tim Sezonac će vam odgovoriti u najkraćem roku.',
      variant: 'success',
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDDEDD] bg-[#E4F2F1] px-3 py-1 text-xs font-semibold text-[#146362]">
          <MessageCircle className="h-3.5 w-3.5" />
          Podrška radnicima i poslodavcima
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl">
          Kontakt i podrška
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Imate pitanje o objavi oglasa, radnim dozvolama ili želite prijaviti nepravilnost?
          Javite nam se direktno ili pošaljite poruku putem obrasca.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Direct Contact Card */}
        <aside className="space-y-4 rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-card lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-navy">Direktni kanali</h2>
          <p className="text-sm text-muted">
            Odgovaramo radnim danima i subotom, obično unutar nekoliko sati.
          </p>

          <div className="space-y-3 pt-1 text-sm">
            <a
              href={`mailto:${BRAND.email}`}
              className="flex min-h-[48px] items-center gap-3 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-4 py-3 font-medium text-navy transition-colors hover:border-navy/35"
            >
              <Mail className="h-4 w-4 shrink-0 text-terracotta" />
              <span>{BRAND.email}</span>
            </a>

            <a
              href={buildWhatsAppUrl(
                BRAND.supportWhatsApp,
                'Pozdrav Sezonac podrška, imam pitanje.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center gap-3 rounded-xl border border-[#BDDEDD] bg-[#E4F2F1] px-4 py-3 font-semibold text-[#146362] transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>WhatsApp podrška ({BRAND.supportPhone})</span>
            </a>

            <a
              href={buildViberUrl(BRAND.supportViber)}
              className="flex min-h-[48px] items-center gap-3 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-4 py-3 font-medium text-navy transition-colors hover:border-navy/35"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-navy" />
              <span>Viber podrška</span>
            </a>

            <a
              href={buildTelUrl(BRAND.supportPhone)}
              className="flex min-h-[48px] items-center gap-3 rounded-xl border border-[#DFD8CE] bg-[#F3EFE8] px-4 py-3 font-medium text-navy tabular-nums transition-colors hover:border-navy/35"
            >
              <Phone className="h-4 w-4 shrink-0 text-navy" />
              <span>{BRAND.supportPhone}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 border-t border-[#EAE3D9] pt-4 text-xs text-muted">
            <Clock className="h-4 w-4 shrink-0 text-terracotta" />
            <span>Radno vrijeme podrške: Pon – Sub, 09:00 – 19:00</span>
          </div>
        </aside>

        {/* Contact Form */}
        <div className="rounded-2xl border border-[#DFD8CE] bg-white p-6 shadow-card sm:p-8 lg:col-span-7">
          {sent ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F2F1] text-[#146362]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-navy">
                Hvala vam na poruci!
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                Vaš upit je zaprimljen. Javit ćemo vam se na ostavljeni kontakt u najkraćem roku.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-soft"
              >
                Pošalji novu poruku
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h2 className="font-display text-xl font-bold text-navy">Pošaljite nam poruku</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Ime ili naziv firme *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="npr. Marko / Konoba Val"
                    className="mt-1.5 h-12 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3.5 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/25"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-terracotta">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="c-contact"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Email ili WhatsApp / Viber *
                  </label>
                  <input
                    id="c-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="email@primjer.com ili +387..."
                    className="mt-1.5 h-12 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] px-3.5 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/25"
                  />
                  {errors.contact && (
                    <p className="mt-1 text-xs font-medium text-terracotta">{errors.contact}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-topic"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Tema poruke
                </label>
                <div className="mt-1.5">
                  <CustomSelect
                    id="c-topic"
                    ariaLabel="Tema poruke"
                    value={topic}
                    onChange={setTopic}
                    leftIcon={<Tag className="h-4 w-4" />}
                    options={TOPIC_OPTIONS}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-msg"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Poruka *
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Opišite vaše pitanje ili prijedlog..."
                  className="mt-1.5 w-full rounded-xl border border-[#DDD6CC] bg-[#FAF8F4] p-3.5 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/25"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-terracotta">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-terracotta-hover"
              >
                <Send className="h-4 w-4" />
                <span>Pošalji poruku</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

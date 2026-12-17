import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const NotFoundPage: React.FC = () => {
  useDocumentTitle('Stranica nije pronađena');
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <span className="inline-flex rounded-full border border-sand bg-white px-3.5 py-1 font-display text-xs font-bold text-terracotta tabular-nums">
        Greška 404
      </span>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl">
        Stranica nije pronađena
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        Link koji ste otvorili ne postoji ili je premješten. Vratite se na početnu ili pregledajte
        sve otvorene sezonske poslove.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-sand bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-limestone-inset"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Početna stranica</span>
        </Link>
        <Link
          to="/poslovi"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
        >
          <Search className="h-4 w-4" />
          <span>Pretraži poslove</span>
        </Link>
      </div>
    </div>
  );
};

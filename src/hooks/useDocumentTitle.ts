import { useEffect } from 'react';
import { BRAND } from '../config/brand';

const DEFAULT_TITLE = `${BRAND.name} — Provjereni sezonski poslovi u Hrvatskoj | ${BRAND.domain}`;

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} | ${BRAND.name}` : DEFAULT_TITLE;
    return () => {
      document.title = prev;
    };
  }, [title]);
}

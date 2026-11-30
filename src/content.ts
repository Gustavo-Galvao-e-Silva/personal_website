import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type Project = CollectionEntry<'projects'>;
export type Note = CollectionEntry<'notes'>;

export const slugOf = (e: { id: string }) => e.id.split('/').slice(1).join('/');
export const langOf = (e: { id: string }) => e.id.split('/')[0] as Lang;

export async function getProjects(lang: Lang) {
  const all = await getCollection('projects', (e) => langOf(e) === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getNotes(lang: Lang) {
  const all = await getCollection(
    'notes',
    (e) => langOf(e) === lang && (import.meta.env.DEV || !e.data.draft),
  );
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingMinutes(note: Note) {
  const words = (note.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

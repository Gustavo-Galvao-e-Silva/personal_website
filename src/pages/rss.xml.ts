import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../consts';
import { getNotes, slugOf } from '../content';
import { l, t } from '../i18n';

export async function GET(context: APIContext) {
  const notes = await getNotes('en');
  return rss({
    title: `${SITE.name} · ${t('en', 'notes.title')}`,
    description: t('en', 'notes.lede'),
    site: context.site!,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.summary,
      pubDate: n.data.date,
      link: l('en', `/notes/${slugOf(n)}`),
    })),
    customData: '<language>en</language>',
  });
}

import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

const ID = 'flyotlin-content';
const asList = (value) => value == null ? [] : Array.isArray(value) ? value : [value];
const termSlug = (term) => term.toLowerCase().replace(/\s+/g, '-');

function collectTerms(content, key) {
  const groups = new Map();
  for (const entry of content) {
    for (const term of entry[key]) {
      const slug = termSlug(term);
      if (!groups.has(slug)) groups.set(slug, {label: term, slug, posts: []});
      groups.get(slug).posts.push(entry.post);
    }
  }
  return [...groups.values()].sort((a, b) => a.label.localeCompare(b.label, 'zh-TW'));
}

export default function contentPlugin({siteDir, siteConfig}) {
  const postsDir = path.join(siteDir, 'content/posts');
  const siteUrl = siteConfig.url;

  return {
    name: ID,
    getPathsToWatch: () => [path.join(postsDir, '**/*.md')],
    async loadContent() {
      const filenames = (await readdir(postsDir)).filter((file) => file.endsWith('.md'));
      const posts = await Promise.all(filenames.map(async (filename) => {
        const source = await readFile(path.join(postsDir, filename), 'utf8');
        const {data, content} = matter(source);
        if (data.draft) return null;
        if (!data.title || !data.date) throw new Error(`Missing title or date in ${filename}`);
        const publishedAt = data.date instanceof Date ? data.date.toISOString() : String(data.date);
        const date = publishedAt.slice(0, 10);
        const slug = data.slug ?? filename.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
        if (!slug || slug === '.' || slug === '..' || /[\\/?#]/.test(slug) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
          throw new Error(`Invalid slug or date in ${filename}`);
        }
        const encoded = encodeURIComponent(slug);
        return {
          publishedAt,
          slug,
          post: {title: data.title, date, url: `/posts/${encodeURI(slug)}/`, textUrl: `/txt/${encoded}.txt`},
          tags: asList(data.tags),
          categories: asList(data.categories),
          body: content.replace(/^\s*<!-- truncate -->\s*$/gm, '\n').trim(),
        };
      }));
      const published = posts.filter(Boolean).sort((a, b) =>
        Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.slug.localeCompare(b.slug));
      if (new Set(published.map(({slug}) => slug)).size !== published.length) {
        throw new Error('Duplicate article slugs');
      }
      return published;
    },

    async contentLoaded({content, actions: {setGlobalData, addRoute, createData}}) {
      setGlobalData({posts: content.map(({post}) => post)});
      const searchData = content.map(({post, body, tags, categories}) => ({
        ...post,
        body,
        terms: [...tags, ...categories].join(' '),
      }));
      addRoute({
        path: '/search/',
        component: '@site/src/components/SearchPage',
        exact: true,
        modules: {data: await createData('search.json', JSON.stringify(searchData))},
      });
      for (const key of ['tags', 'categories']) {
        const groups = collectTerms(content, key);
        const title = key === 'tags' ? '標籤' : '分類';
        const indexData = {title, groups: groups.map(({label, slug, posts}) => ({
          label, url: `/${key}/${encodeURIComponent(slug)}/`, count: posts.length,
        }))};
        addRoute({
          path: `/${key}/`,
          component: '@site/src/components/Taxonomy',
          exact: true,
          modules: {data: await createData(`${key}.json`, JSON.stringify(indexData))},
        });
        for (const group of groups) {
          addRoute({
            path: `/${key}/${group.slug}/`,
            component: '@site/src/components/Taxonomy',
            exact: true,
            modules: {data: await createData(`${key}-${group.slug}.json`,
              JSON.stringify({title: group.label, posts: group.posts, back: `/${key}/`}))},
          });
        }
      }
    },

    async postBuild({content, outDir}) {
      const textDir = path.join(outDir, 'txt');
      await mkdir(textDir, {recursive: true});
      await Promise.all(content.map(({slug, post, body}) => writeFile(
        path.join(textDir, `${slug}.txt`),
        `${post.title}\n${post.date}\n${siteUrl}${post.url}\n\n${body}\n\n© Poru · 非商業全文轉載須保留署名、來源及使用聲明。\n內容使用政策：${siteUrl}/copyright/\n`,
      )));
      const pages = Math.ceil(content.length / 15);
      const redirects = [['draft', '/archives/']];
      for (let page = 2; page <= pages; page++) redirects.push([`page/${page}`, `/posts/page/${page}/`]);
      await Promise.all(redirects.map(async ([old, target]) => {
        const dir = path.join(outDir, old);
        await mkdir(dir, {recursive: true});
        await writeFile(path.join(dir, 'index.html'), `<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${siteUrl}${target}"><meta http-equiv="refresh" content="0;url=${target}"><title>頁面已移動</title><p><a href="${target}">前往新頁面</a></p></html>\n`);
      }));
    },
  };
}

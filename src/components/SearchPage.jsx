import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {useHistory, useLocation} from '@docusaurus/router';

const normalize = (text) => text.normalize('NFKC').toLowerCase();

function findPosts(posts, query) {
  const keywords = normalize(query).trim().split(/\s+/).filter(Boolean);
  if (!keywords.length) return [];

  return posts.flatMap((post) => {
    const title = normalize(post.title);
    const terms = normalize(post.terms);
    const body = normalize(post.body);
    let score = 0;
    for (const word of keywords) {
      if (title.includes(word)) score += 5;
      else if (terms.includes(word)) score += 3;
      else if (body.includes(word)) score++;
      else return [];
    }

    const match = body.indexOf(keywords[0]);
    const start = Math.max(0, match - 25);
    const snippet = post.body.slice(start, start + 135).replace(/\s+/g, ' ').trim();
    return [{post, score, snippet}];
  }).sort((a, b) => b.score - a.score);
}

export default function SearchPage({data}) {
  const {search} = useLocation();
  const history = useHistory();
  const browser = useIsBrowser();
  const [draft, setDraft] = useState(null);
  const fromUrl = browser ? new URLSearchParams(search).get('q') ?? '' : '';
  const query = draft ?? fromUrl;
  const results = useMemo(() => findPosts(data, query), [data, query]);

  return (
    <Layout title="搜尋">
      <main className="site-shell standard-page">
        <h1>搜尋</h1>
        <form className="search-form" role="search" action="/search/" onSubmit={(event) => {
          event.preventDefault();
          history.replace(query.trim() ? `/search/?q=${encodeURIComponent(query.trim())}` : '/search/');
          setDraft(null);
        }}>
          <label htmlFor="post-search">搜尋文章</label>
          <div>
            <input id="post-search" type="search" name="q" value={query} placeholder="標題、標籤或內文"
              onChange={(event) => setDraft(event.target.value)} />
            <button type="submit">搜尋</button>
          </div>
        </form>
        {query.trim() && <p role="status">找到 {results.length} 篇文章</p>}
        <ol className="search-results">
          {results.map(({post, snippet}) => (
            <li key={post.url}>
              <Link to={post.url}>{post.title}</Link>
              {snippet && <p>{snippet}</p>}
            </li>
          ))}
        </ol>
      </main>
    </Layout>
  );
}

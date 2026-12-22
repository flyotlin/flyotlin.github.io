import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import PostList, {postPathKey} from '../../components/PostList';

export default function BlogListPage({items, metadata}) {
  const {posts} = usePluginData('flyotlin-content');
  const byUrl = new Map(posts.map((post) => [postPathKey(post.url), post]));
  const current = items.map(({content: {metadata: item}}) =>
    byUrl.get(postPathKey(item.permalink)) ?? {
      title: item.title, date: item.date?.slice(0, 10) ?? '', url: item.permalink,
    });
  return (
    <Layout title="所有文章">
      <main className="site-shell standard-page">
        <h1>所有文章</h1>
        <p>共 {posts.length} 篇文章</p>
        <PostList posts={current} />
        <nav className="post-pagination" aria-label="文章分頁">
          {metadata.previousPage && <Link to={metadata.previousPage}>← 上一頁</Link>}
          {metadata.nextPage && <Link to={metadata.nextPage}>下一頁 →</Link>}
        </nav>
      </main>
    </Layout>
  );
}

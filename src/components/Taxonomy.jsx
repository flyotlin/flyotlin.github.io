import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import PostList from './PostList';

export default function Taxonomy({data: {title, groups, posts, back}}) {
  return (
    <Layout title={title}>
      <main className="site-shell standard-page">
        <h1>{title}</h1>
        {back && <p><Link to={back}>返回列表</Link></p>}
        {posts ? <PostList posts={posts} /> : (
          <ul className="term-list">
            {groups.map(({label, url, count}) => (
              <li key={url}><Link to={url}>{label}</Link><span>{count} 篇</span></li>
            ))}
          </ul>
        )}
      </main>
    </Layout>
  );
}

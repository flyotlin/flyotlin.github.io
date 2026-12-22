import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import PostList from '../components/PostList';

export default function Home() {
  const {posts} = usePluginData('flyotlin-content');
  const {siteConfig: {title, tagline}} = useDocusaurusContext();
  return (
    <Layout description={tagline}>
      <main className="site-shell">
        <section className="home-intro" aria-labelledby="site-title">
          <h1 id="site-title">{title}<span aria-hidden="true" className="accent">_</span></h1>
          <p>{tagline}</p>
          <ul className="profile-links" aria-label="個人連結">
            <li><a href="https://github.com/flyotlin">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/flyotlin">LinkedIn</a></li>
            <li><a href="mailto:flyotlin@gmail.com">flyotlin@gmail.com</a></li>
            <li><a href="/index.xml">RSS</a></li>
          </ul>
        </section>
        <section aria-labelledby="recent">
          <h2 className="section-title" id="recent"><span aria-hidden="true" className="accent">./ </span>近期文章</h2>
          <PostList posts={posts.slice(0, 8)} />
          <Link className="all-posts-link" to="/posts/">所有文章 →</Link>
        </section>
      </main>
    </Layout>
  );
}

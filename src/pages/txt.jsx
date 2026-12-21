import React from 'react';
import Layout from '@theme/Layout';
import {usePluginData} from '@docusaurus/useGlobalData';
import PostList from '../components/PostList';

export default function TextIndex() {
  const {posts} = usePluginData('flyotlin-content');
  return (
    <Layout title="純文字版">
      <main className="site-shell standard-page">
        <h1>純文字版</h1>
        <PostList posts={posts} showTextLinks />
      </main>
    </Layout>
  );
}

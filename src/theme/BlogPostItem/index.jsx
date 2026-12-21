import React from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import OriginalBlogPostItem from '@theme-original/BlogPostItem';
import {usePluginData} from '@docusaurus/useGlobalData';
import {postPathKey} from '../../components/PostList';

export default function BlogPostItem(props) {
  const {metadata, isBlogPostPage} = useBlogPost();
  const {posts} = usePluginData('flyotlin-content');
  const post = posts.find(({url}) => postPathKey(url) === postPathKey(metadata.permalink));
  return (
    <>
      <OriginalBlogPostItem {...props} />
      {isBlogPostPage && post && (
        <div className="post-text-link"><a href={post.textUrl}>閱讀純文字版 (.txt)</a></div>
      )}
    </>
  );
}

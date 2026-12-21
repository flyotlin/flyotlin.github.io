import React from 'react';
import Link from '@docusaurus/Link';

export const postPathKey = (url) => decodeURIComponent(url).replace(/\/$/, '');

export default function PostList({posts, showTextLinks = false}) {
  return (
    <ol className="post-list">
      {posts.map(({title, date, url, textUrl}) => (
        <li key={url}>
          <time dateTime={date}>{date}</time>
          {showTextLinks ? <a href={textUrl}>{title}</a> : <Link to={url}>{title}</Link>}
        </li>
      ))}
    </ol>
  );
}

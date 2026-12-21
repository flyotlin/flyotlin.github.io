import React from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';

const dateFormatter = new Intl.DateTimeFormat('zh-TW', {
  timeZone: 'Asia/Taipei',
  dateStyle: 'long',
});

export default function PostInfo({className}) {
  const {metadata: {date, readingTime}} = useBlogPost();
  return (
    <div className={className ? `post-info ${className}` : 'post-info'}>
      <time dateTime={date}>{dateFormatter.format(new Date(date))}</time>
      {Number.isFinite(readingTime) && <> · 約 {Math.ceil(readingTime)} 分鐘</>}
    </div>
  );
}

import {readFile, writeFile} from 'node:fs/promises';

const feed = await readFile('build/posts/rss.xml', 'utf8');
await Promise.all([
  writeFile('build/index.xml', feed.replaceAll('/posts/rss.xml', '/index.xml')),
  writeFile('build/posts/index.xml', feed.replaceAll('/posts/rss.xml', '/posts/index.xml')),
]);

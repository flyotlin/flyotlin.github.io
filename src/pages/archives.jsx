import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import {usePluginData} from '@docusaurus/useGlobalData';
import PostList from '../components/PostList';

const dayLength = 86400000;
const weekdays = ['日', '一', '二', '三', '四', '五', '六'];

function makeCalendar(year) {
  const first = Date.UTC(year, 0, 1);
  const last = Date.UTC(year + 1, 0, 1);
  const padding = new Date(first).getUTCDay();
  const cells = Array.from({length: padding}, () => null);
  const months = [];
  for (let timestamp = first; timestamp < last; timestamp += dayLength) {
    const day = new Date(timestamp);
    if (day.getUTCDate() === 1) months.push({
      label: `${day.getUTCMonth() + 1}月`,
      column: Math.floor(cells.length / 7) + 1,
    });
    cells.push(day.toISOString().slice(0, 10));
  }
  return {cells, months, weeks: Math.ceil(cells.length / 7)};
}

function Heatmap({year, posts, selected, onSelect}) {
  const {cells, months, weeks} = useMemo(() => makeCalendar(year), [year]);
  const byDay = new Map();
  for (const {date} of posts) byDay.set(date, (byDay.get(date) ?? 0) + 1);

  return (
    <>
      <div className="calendar-scroller" tabIndex={0} role="region" aria-label={`${year} 年文章熱力圖`}>
        <div className="calendar" style={{'--week-count': weeks}}>
          <div className="month-labels" aria-hidden="true">
            {months.map(({label, column}) => <span key={label} style={{gridColumn: column}}>{label}</span>)}
          </div>
          <div className="weekday-labels" aria-hidden="true">
            {weekdays.map((day) => <span key={day}>{day}</span>)}
          </div>
          <div className="calendar-grid">
            {cells.map((date, index) => {
              if (!date) return <span key={`padding-${index}`} aria-hidden="true" />;
              const count = byDay.get(date) ?? 0;
              const label = `${date} · ${count} 篇`;
              return count ? (
                <button key={date} type="button" className="day-cell" data-level={Math.min(count, 4)}
                  aria-pressed={date === selected} aria-label={label} title={label}
                  onClick={() => onSelect(date === selected ? null : date)} />
              ) : <span key={date} className="day-cell" data-level="0" title={label} aria-hidden="true" />;
            })}
          </div>
        </div>
      </div>
      <div className="calendar-legend" aria-label="顏色由淺到深代表發文篇數">
        <span>少</span>
        {[0, 1, 2, 3, 4].map((level) => <i key={level} className="day-cell" data-level={level} />)}
        <span>多</span>
      </div>
    </>
  );
}

export default function Archives() {
  const {posts} = usePluginData('flyotlin-content');
  const years = [...new Set(posts.map(({date}) => date.slice(0, 4)))];
  const [year, setYear] = useState(years[0] ?? '2025');
  const [selected, setSelected] = useState(null);
  const yearPosts = posts.filter(({date}) => date.startsWith(year));
  const visible = selected ? yearPosts.filter(({date}) => date === selected) : yearPosts;

  return (
    <Layout title="文章歸檔">
      <main className="site-shell standard-page">
        <h1>文章歸檔</h1>
        <div className="archive-controls">
          <label htmlFor="archive-year">年份</label>
          <select id="archive-year" value={year} onChange={(event) => {
            setYear(event.target.value);
            setSelected(null);
          }}>
            {(years.length ? years : [year]).map((value) => <option key={value}>{value}</option>)}
          </select>
          <span>{yearPosts.length} 篇</span>
        </div>
        <Heatmap year={Number(year)} posts={yearPosts} selected={selected} onSelect={setSelected} />
        <div className="archive-heading">
          <h2 aria-live="polite">{selected ? `${selected} · ${visible.length} 篇` : year}</h2>
          {selected && <button type="button" onClick={() => setSelected(null)}>顯示全年</button>}
        </div>
        <PostList posts={visible} />
      </main>
    </Layout>
  );
}

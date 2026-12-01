#!/usr/bin/env node
// Usage: put raw .mp4/.mov files in source-videos/, then run `npm run optimize`.
// For each file it creates:
//   public/videos/<name>.mp4       compressed, 720x1280 (1280x720 if landscape), faststart
//   public/thumbnails/<name>.jpg   poster image
//   public/previews/<name>.mp4     4-second muted preview
// Needs ffmpeg + ffprobe on your PATH. Add --force to redo files already processed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { basename, extname, join } from 'node:path';

const SRC = 'source-videos';
const OUT = { videos: 'public/videos', thumbs: 'public/thumbnails', previews: 'public/previews' };
const force = process.argv.includes('--force');

try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); } catch {
  console.error('ffmpeg was not found. Install it from https://ffmpeg.org and try again.');
  process.exit(1);
}
Object.values(OUT).forEach((d) => mkdirSync(d, { recursive: true }));
if (!existsSync(SRC)) mkdirSync(SRC, { recursive: true });

const files = readdirSync(SRC).filter((f) => /\.(mp4|mov|m4v|webm)$/i.test(f));
if (!files.length) { console.log(`No videos found in ${SRC}/. Add some and run again.`); process.exit(0); }

const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
const slug = (f) => basename(f, extname(f)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const fit = (w, h) => `scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`;

for (const file of files) {
  const input = join(SRC, file);
  const name = slug(file);
  const video = join(OUT.videos, `${name}.mp4`);
  const thumb = join(OUT.thumbs, `${name}.jpg`);
  const preview = join(OUT.previews, `${name}.mp4`);

  const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', input]).toString());
  const { width, height } = probe.streams[0];
  const duration = parseFloat(probe.format.duration);
  const landscape = width > height;
  const [w, h] = landscape ? [1280, 720] : [720, 1280];
  const vf = fit(w, h);

  if (force || !existsSync(video)) {
    console.log(`→ ${file}: compressing to ${w}x${h}`);
    ff(['-i', input, '-vf', vf, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', video]);
  }
  if (force || !existsSync(thumb)) {
    ff(['-ss', String(Math.min(1, duration / 2)), '-i', input, '-vf', vf, '-frames:v', '1', '-q:v', '3', thumb]);
  }
  if (force || !existsSync(preview)) {
    ff(['-i', input, '-t', '4', '-an', '-vf', fit(landscape ? 640 : 360, landscape ? 360 : 640), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', preview]);
  }

  console.log(`
  {
    id: '${name}',
    title: '${name}',
    category: 'Video Editing',
    tags: [],
    description: '',
    contribution: '',
    tools: [],
    thumbnail: '/thumbnails/${name}.jpg',
    video: '/videos/${name}.mp4',
    preview: '/previews/${name}.mp4',${landscape ? "\n    aspect: '16/9'," : ''}
    featured: false,
    details: { format: '${landscape ? '16:9 landscape' : '9:16 vertical'}', duration: '${mmss(duration)}' },
  },`);
}

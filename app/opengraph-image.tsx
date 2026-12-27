import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Suteemon Yodying, Full-Stack Developer in Bangkok';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Rendered once at build time, so the fonts are not needed at runtime.
export default async function OpengraphImage() {
  const font = (name: string) => readFile(join(process.cwd(), 'scripts/resume-fonts', name));
  const [regular, semiBold] = await Promise.all([font('Prompt-Regular.ttf'), font('Prompt-SemiBold.ttf')]);
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#f5f7fb', color: '#15243b', fontFamily: 'Prompt' }}>
      <div style={{ display: 'flex', fontSize: 30, color: '#53637a' }}>Bangkok, Thailand</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 96, fontWeight: 600, lineHeight: 1.15 }}>Suteemon Yodying</div>
        <div style={{ fontSize: 52, fontWeight: 600, color: '#08786e', marginTop: 12 }}>Full-Stack Developer</div>
      </div>
      <div style={{ display: 'flex', fontSize: 30, color: '#53637a' }}>React · TypeScript · Node.js · SQL Server · Flutter</div>
    </div>,
    { ...size, fonts: [{ name: 'Prompt', data: regular, weight: 400 }, { name: 'Prompt', data: semiBold, weight: 600 }] },
  );
}

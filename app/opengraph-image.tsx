import { ImageResponse } from 'next/og';
import { MONOGRAM_MD_PATH, MONOGRAM_P_PATH } from '@/components/BrandMark';

export const alt = 'MDP Solutions — Flutter apps and websites, built end to end.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FBFCF8',
          color: '#17231D',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '18px',
                backgroundColor: '#103B2B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="48"
                height="32"
                viewBox="25 10 640 400"
                fill="#EAF8EF"
                fillRule="evenodd"
              >
                <path d={MONOGRAM_P_PATH} />
                <path d={MONOGRAM_MD_PATH} />
              </svg>
            </div>
            <span
              style={{
                fontSize: '30px',
                fontWeight: 700,
                letterSpacing: '-0.02em',
              }}
            >
              MDP Solutions
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              borderRadius: '999px',
              border: '2px solid #D8EBDD',
              backgroundColor: '#EAF8EF',
              color: '#103B2B',
              padding: '10px 22px',
              fontSize: '20px',
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '999px',
                backgroundColor: '#159B55',
              }}
            />
            <span>Kerala, India</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              maxWidth: '940px',
              color: '#17231D',
            }}
          >
            Flutter apps and websites, built end to end.
          </div>
          <div
            style={{
              fontSize: '28px',
              color: '#103B2B',
            }}
          >
            Mohammed Dilshad P · Mobile apps, websites &amp; admin dashboards
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

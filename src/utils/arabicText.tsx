import React from 'react';

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toArabicDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)] ?? d);
}

interface RichArabicTextProps {
  text: string;
  onFootnoteClick?: (num: string) => void;
  activeFootnote?: string | null;
  className?: string;
}

/**
 * Renders original Arabic scholarly prose faithfully without altering any word:
 * - Quranic verses inside ﴿...﴾ automatically use KFGQPC Uthmanic Script HAFS & PDF cyan.
 * - Inline footnote references like (١) or (٢) render as subtle clickable superscripts.
 * - Honorifics (رضي الله عنه/عنها/عنهم، رحمه الله تعالى، ﷺ) receive authentic olive-gold accent.
 */
export function RichArabicText({
  text,
  onFootnoteClick,
  activeFootnote,
  className = '',
}: RichArabicTextProps) {
  // Split first by Quranic verses ﴿...﴾
  const quranSegments = text.split(/(﴿[^﴾]+﴾)/g);

  return (
    <span className={className}>
      {quranSegments.map((segment, qIdx) => {
        if (segment.startsWith('﴿') && segment.endsWith('﴾')) {
          return (
            <span
              key={`q-${qIdx}`}
              className="font-quran text-[#0D7E8C] dark:text-[#4AD7E8] font-normal text-[1.08em] px-0.5"
            >
              {segment}
            </span>
          );
        }

        // Split by honorifics and footnote markers like (١) .. (١٥)
        const tokenRegex =
          /(\([٠-٩]{1,2}\)|رضي الله عنهما|رضي الله عنهم|رضي الله عنها|رضي الله عنه|رحمه الله تعالى|رحمه الله|ﷺ)/g;
        const tokens = segment.split(tokenRegex);

        return (
          <React.Fragment key={`s-${qIdx}`}>
            {tokens.map((tok, tIdx) => {
              if (!tok) return null;

              // Footnote reference marker like (١)
              if (/^\([٠-٩]{1,2}\)$/.test(tok)) {
                const numOnly = tok.slice(1, -1);
                const isActive = activeFootnote === numOnly;
                if (onFootnoteClick) {
                  return (
                    <button
                      key={`fn-${tIdx}`}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onFootnoteClick(numOnly);
                      }}
                      title={`عرض الحاشية (${numOnly})`}
                      className={`inline-flex items-center justify-center align-super text-[0.72em] font-tajawal font-bold mx-0.5 px-1 rounded transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#1497A6] text-white dark:bg-[#38C6D6] dark:text-[#0B161B]'
                          : 'text-[#1497A6] dark:text-[#4AD7E8] hover:bg-[#E5F6F8] dark:hover:bg-[#183842]'
                      }`}
                    >
                      ({numOnly})
                    </button>
                  );
                }
                return (
                  <sup
                    key={`fn-${tIdx}`}
                    className="text-[0.72em] font-tajawal font-bold text-[#1497A6] dark:text-[#4AD7E8] mx-0.5"
                  >
                    ({numOnly})
                  </sup>
                );
              }

              // Honorifics
              if (
                tok === 'ﷺ' ||
                tok.startsWith('رضي الله') ||
                tok.startsWith('رحمه الله')
              ) {
                return (
                  <span
                    key={`hon-${tIdx}`}
                    className="text-[#8F9919] dark:text-[#C5D142] font-medium"
                  >
                    {tok}
                  </span>
                );
              }

              return <React.Fragment key={`t-${tIdx}`}>{tok}</React.Fragment>;
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
}

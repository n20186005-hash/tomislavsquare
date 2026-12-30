import { getLocale, getTranslations } from 'next-intl/server';

export default async function WeatherSection() {
  const t = await getTranslations('weather');
  const locale = await getLocale();
  const forecastUrl = locale === 'hr'
    ? 'https://meteo.hr/prognoze.php?param=zgdanas&section=prognoze_metp'
    : 'https://meteo.hr/prognoze_e.php?param=zgdanas&section=prognoze_metp';

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <p className="mb-8" style={{ color: 'var(--text-muted)' }}>{t('subtitle')}</p>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div
          className="rounded-xl p-6 mb-6"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
        >
          <a
            href={forecastUrl}
            hrefLang={locale === 'hr' ? 'hr' : 'en'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4 focus-visible:outline-offset-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('forecast')} <span className="ml-2" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

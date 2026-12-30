import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import copy from './guide.json';

type Props = { params: Promise<{ locale: Locale }> };
const url = (language: string) => 'https://tomislavsquare.com/' + language + '/zagreb-route-map';

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const { title, description } = copy[locale];
  return {
    title, description,
    alternates: {
      canonical: url(locale),
      languages: { ...Object.fromEntries(routing.locales.map(l => [l, url(l)])), 'x-default': url('hr') },
    },
    openGraph: { title, description, url: url(locale), type: 'article', locale },
  };
}

const routes = [
  { time: '90–120', color: '#993a32', points: [[259,182],[259,127],[211,80]], stays: ['15–20','25–35','10–15'], walks: ['5–10','10–20'], links: ['ban-jelacic-square','dolac-market','stone-gate'] },
  { time: '90–120', color: '#176046', points: [[402,165],[400,108],[396,51]], stays: ['5–10','25–35','15–20'], walks: ['5–10','10–15'], links: ['maksimir-park'] },
  { time: '90–120', color: '#135f91', points: [[213,433],[295,457],[397,462]], stays: ['10–15','20–25','25–35'], walks: ['10–20','10–15'], links: [] },
  { time: '150–210', color: '#804800', points: [[143,307],[261,317],[261,262]], stays: ['90–120','10–15','10–15'], walks: ['25–35','5–10'], links: ['technical-museum','zagreb-main-station','king-tomislav-monument'] },
  { time: '300–420', color: '#693f89', points: [[149,200],[94,200],[39,213]], stays: ['25–40','15–20','30–45'], walks: ['5–10','10–20'], links: [] },
];

const sources = [
  ['ZET', 'https://www.zet.hr/'],
  ['Maksimir · PDF', 'https://park-maksimir.hr/wp-content/uploads/2022/06/PU-MAKSIMIR-prijedlog-PU.pdf#page=43'],
  ['Bundek', 'https://www.sportskiobjekti.hr/o-bundeku/1504'],
  ['Tehnički muzej · ①', 'https://www.tmnt.hr/hr/posjetite-nas/radno-vrijeme/'],
  ['Tehnički muzej · ②', 'https://www.tmnt.hr/hr/posjetite-nas/cijena-ulaznica/'],
  ['Autoturist · 151', 'https://autoturist.com.hr/vozni-red/'],
  ['Samobor', 'https://visitzagrebcounty.hr/en/zagrebacka-zupanija/samobor-sveta-nedelja/'],
  ['112', 'https://gov.hr/en/112-jedinstveni-europski-broj-za-hitne-sluzbe/1184'],
];

function Sketch({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 480 530" role="img" aria-label={title} className="w-full rounded-2xl">
      <rect width="480" height="530" fill="#fff6df" />
      <path d="M0 135Q55 83 130 120T166 241L0 273ZM322 0H480V187Q322 219 322 0" fill="#dce9c9"/>
      <path d="M-5 356Q128 408 222 385T490 404" fill="none" stroke="#89cbdf" strokeWidth="19"/>
      <path d="M212 356V435" stroke="#b6a489" strokeWidth="10"/>
      <ellipse cx="295" cy="457" rx="39" ry="29" fill="#98d6df"/>
      <ellipse cx="403" cy="460" rx="62" ry="38" fill="#98d6df"/>
      {[35,80,345,452].map(x => <path key={x} transform={'translate('+x+' '+(x<100?127:60)+')'} d="M0 -20L-14 10H-4V19H4V10H14Z" fill="#719675"/>)}
      <path fill="#c88764" d="M44 331V310L73 290L102 310V331H90V312H80V331H66V312H56V331Z"/>
      <g fontSize="20" fontWeight="bold" textAnchor="middle" fill="#283f42">
        <text x="40" y="35">N</text><path d="M40 43L29 78L40 69L51 78Z"/>
        <text x="94" y="170">Samobor</text><text x="265" y="42">Zagreb</text>
        <text x="398" y="219">Maksimir</text><text x="70" y="360">Sava</text><text x="342" y="519">Bundek</text>
      </g>
      {routes.map(({ color, points }, i) => (
        <g key={color}>
          <polyline points={points.map(p => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth="5" strokeDasharray="6 5"/>
          {points.map(([x,y], j) => (
            <g key={j}>
              <circle cx={x} cy={y} r="21" fill={color}/>
              <text x={x} y={y+6} fill="white" fontWeight="bold" fontSize="18" textAnchor="middle">{'ABCDE'[i]}{j+1}</text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export default async function RouteMap({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = copy[locale];
  const link = 'underline underline-offset-4';
  return (
    <>
      <Header />
      <main style={{ color: 'var(--text-primary)', overflowWrap: 'anywhere' }}>
        <div className="pt-28 pb-10 px-5 text-white" style={{ background: '#163e39' }}>
          <div className="max-w-4xl mx-auto">
            <a className={link} href={'/'+locale}>← Trg Kralja Tomislava</a>
            <h1 className="font-display text-4xl sm:text-5xl my-5">{t.title}</h1>
            <p className="leading-7">{t.intro}</p>
          </div>
        </div>
        <article className="mx-auto max-w-4xl px-5 py-10 leading-7">
          <div className="grid md:grid-cols-2 items-center gap-6">
            <figure>
              <Sketch title={t.title+' • '+t.caption}/>
              <figcaption className="mt-3 text-sm">{t.caption}</figcaption>
            </figure>
            <nav aria-label={t.title}>
              {routes.map(({time,color}, i) => (
                <a href={'#route-'+i} key={color} className="block my-2 p-4 rounded-xl text-white hover:underline" style={{background:color,color:'white'}}>
                  <strong>{'ABCDE'[i]} · {t.routes[i].name}</strong><br/>{time} min
                </a>
              ))}
              <a className={link} href={'/'+locale+'/green-horseshoe-walking-route'}>{t.other}</a>
            </nav>
          </div>
          {routes.map(({color,time,stays,walks,links},i) => (
            <section key={color} id={'route-'+i} className="scroll-mt-24 mt-12">
              <h2 className="font-display text-3xl mb-3">{'ABCDE'[i]} · {t.routes[i].name} · {time} min</h2>
              <p>{t.routes[i].note}</p>
              <ol>
                {t.routes[i].stops.map(({name,note},j) => (
                  <li key={name} className="pl-4 my-6" style={{borderLeft:'4px solid '+color}}>
                    <h3 className="font-semibold text-xl">{'ABCDE'[i]}{j+1} · {links[j] ? <a className={link} href={'/'+locale+'/'+links[j]}>{name}</a> : name}</h3>
                    <p className="text-sm my-2">{j>0 && t.walk+' '+walks[j-1]+' min · '}{t.stay} {stays[j]} min{i!==3 || j!==0 ? ' · '+t.free : ''}</p>
                    <p>{note}</p>
                  </li>
                ))}
              </ol>
              {i===0 && (
                <aside className="p-5 rounded-2xl" style={{background:'var(--bg-secondary)'}}>
                  <p>{t.tour}</p>
                  <p className="my-3 text-sm">{t.disclosure}</p>
                  <p className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <a className={link} href="https://www.viator.com/support/privacyPolicy" rel="noreferrer">{t.platformPrivacy}</a>
                    <a className={link} href={`/${locale}/privacy-policy`}>{t.sitePrivacy}</a>
                  </p>
                  <a href={'https://www.viator.com/en-GB/tours/Zagreb/Best-Private-Zagreb-City-Walking-Tour/d5391-425121P1?pid=P00339361&mcid=42383&medium=link&campaign=tomislavsquare-com'}
                    rel="sponsored nofollow noopener noreferrer" target="_blank"
                    style={{background:'#903118',color:'#fff',minHeight:64}}
                    className="flex w-full items-center justify-center px-3 py-2 rounded-xl font-bold text-center hover:underline focus-visible:outline-4 focus-visible:outline-offset-4">{t.cta} ↗</a>
                </aside>
              )}
            </section>
          ))}
          <h2 className="font-display text-3xl mt-12 mb-4">{t.tips}</h2>
          {t.advice.map(p => <p className="mb-3" key={p}>{p}</p>)}
          <h2 className="font-display text-3xl mt-10 mb-4">{t.faqTitle}</h2>
          {t.faq.map(([q,a]) => <details key={q} className="py-3 border-b"><summary className="cursor-pointer font-semibold">{q}</summary><p>{a}</p></details>)}
          <h2 className="font-display text-3xl mt-10 mb-4">{t.sources}</h2>
          <ul className="flex flex-wrap gap-5">{sources.map(([label,href]) => <li key={href}><a href={href} className={link}>{label.replace('①', t.hours).replace('②', t.prices)}</a></li>)}</ul>
        </article>
      </main>
      <Footer />
    </>
  );
}

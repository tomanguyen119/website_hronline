import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../../i18n/context';
import { site } from '../../config/site';
import { customerLogos } from '../../content/customerLogos';
import { Container } from '../ui';

type Logo = (typeof customerLogos)[number];
const tile = 'flex h-[72px] w-[168px] shrink-0 items-center justify-center rounded-xl border border-line bg-white px-4 py-2 sm:h-20 sm:w-[184px]';
const img = (l: Logo, hidden = false) => (
  <img src={`/images/customers/${l.file}`} width={480} height={240} alt={hidden ? '' : l.name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
);

/** One auto-scrolling row; the list is rendered twice for a seamless loop (second copy hidden from assistive tech). */
function Row({ logos, reverse = false }: { logos: Logo[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`flex w-max ${reverse ? 'marquee-rev' : 'marquee'}`}>
        {[0, 1].map(copy => (
          <ul key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1 ? true : undefined}>
            {logos.map(l => <li key={l.file} className={tile}>{img(l, copy === 1)}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function LogoMarquee({ moreLabel }: { moreLabel: string }) {
  const { locale, path } = useLocale();
  const half = Math.ceil(customerLogos.length / 2);
  return (
    <section className="relative bg-white pb-14 pt-10 sm:pb-20 sm:pt-12" aria-labelledby="h-trusted">
      <Container>
        <h2 id="h-trusted" className="text-center text-[19px] font-semibold tracking-[-0.015em] text-ink sm:text-[22px]">{site.customersClaim[locale]}</h2>
      </Container>
      {/* Animated: two rows in opposite directions, paused on hover / focus */}
      <div className="marquee-paused mx-auto mt-9 grid max-w-[1440px] gap-3 motion-reduce:hidden">
        <Row logos={customerLogos.slice(0, half)} />
        <Row logos={customerLogos.slice(half)} reverse />
      </div>
      {/* Reduced motion: static grid with every logo */}
      <Container className="hidden motion-reduce:block">
        <ul className="mx-auto mt-9 grid max-w-6xl grid-cols-2 gap-3 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {customerLogos.map(l => <li key={l.file} className={`${tile} !w-auto`}>{img(l)}</li>)}
        </ul>
      </Container>
      <p className="mt-9 text-center"><Link to={path('customers')} className="-my-[11px] inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-brand-700 hover:underline">{moreLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
    </section>
  );
}

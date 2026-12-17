import { Metadata } from 'next';
import { draftMode } from 'next/headers';
import Script from 'next/script';
import { getSchedulePage } from '~/api/schedule';
import { Container } from '~/components/container';
import { IconLink } from '~/components/ui/link';
import { PageHeader } from '~/components/ui/page-header';
import { text } from '~/components/ui/text';
import { BOOKING_EMBED_SRC } from '~/constants/booking.constants';
import { PATHS } from '~/constants/paths.constants';
import { getMetadataFromSeo } from '~/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  const preview = (await draftMode()).isEnabled;
  try {
    const data = await getSchedulePage(preview);
    const { seo } = data.schedulePage ?? {};
    return getMetadataFromSeo(`${PATHS.absolute}${PATHS.schedule}`, seo);
  } catch (_error) {
    console.error('Error generating metadata for schedule page');

    return {};
  }
}

export default function Schedule() {
  return (
    <Container>
      <main>
        <div className="items-center pb-7 pt-6 stack-y-4">
          <PageHeader className="text-center">All Schedules</PageHeader>
          <p className={text({ type: 'body', className: 'text-center text-xl' })}>
            For individual neutral schedules, vist the{' '}
            <IconLink
              href={PATHS.team}
              className="text-brand-toffee underline stack-x-[4px]/inline"
            >
              team page
            </IconLink>
            .
          </p>
          <div className="w-full">
            <div data-adr-booking />
            <Script src={BOOKING_EMBED_SRC} strategy="afterInteractive" />
          </div>
        </div>
      </main>
    </Container>
  );
}

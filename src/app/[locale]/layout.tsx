import { PrivacyDialog } from "@/app/_components/privacy-dialog";
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {Footer} from '@/app/_components/footer';
import {HomeIntro} from '@/app/_components/home-intro';
import {HomeIntroScript} from '@/app/_components/home-intro-script';
import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Metadata');
  return {title: t('title'), description: t('description')};
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{children: React.ReactNode; params: Promise<{locale: string}>}>) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Only these namespaces are used by Client Components.
  const {Header, Language, Contact, Reviews} = await getMessages();

  // The intro script sets an attribute on html before React hydrates.
  return (
    <html lang={locale} suppressHydrationWarning>
      <head><HomeIntroScript locale={locale} /></head>
      <body>
        <NextIntlClientProvider messages={{Header, Language, Contact, Reviews}}>
          <HomeIntro />
          {children}
          <Footer />
          <PrivacyDialog locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useTitleFormatter} from '@docusaurus/theme-common/internal';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Metadata from '@theme-original/DocItem/Metadata';

export default function MetadataWrapper(props) {
  const {siteConfig} = useDocusaurusContext();
  const {metadata, toc} = useDoc();
  const titleFormatter = useTitleFormatter();

  const hasSteps =
    metadata.permalink.startsWith('/tutorials/') &&
    toc.some((item) => item.level === 2 && /^\d+\.\s+/.test(item.value));

  const formattedTitle = titleFormatter.format(metadata.title);
  const pageUrl = `${siteConfig.url}${metadata.permalink}`;
  const description = metadata.description || siteConfig.tagline;

  const techArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: metadata.title,
    description,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      '@id': 'https://docs.ratspeak.org/#website',
      name: siteConfig.title,
      url: `${siteConfig.url}/`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://ratspeak.org/#organization',
      name: 'Ratspeak',
      url: 'https://ratspeak.org/',
    },
  };

  return (
    <>
      <Metadata {...props} />
      <Head>
        {hasSteps && <html data-rs-has-steps="" />}
        <meta name="twitter:title" content={formattedTitle} />
        {description && <meta name="twitter:description" content={description} />}
        <script type="application/ld+json">
          {JSON.stringify(techArticleSchema)}
        </script>
      </Head>
    </>
  );
}

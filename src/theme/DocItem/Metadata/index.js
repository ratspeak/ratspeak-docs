import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useTitleFormatter} from '@docusaurus/theme-common/internal';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Metadata from '@theme-original/DocItem/Metadata';

export default function MetadataWrapper(props) {
  const {siteConfig} = useDocusaurusContext();
  const {metadata} = useDoc();
  const titleFormatter = useTitleFormatter();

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
      name: siteConfig.title,
      url: `${siteConfig.url}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Ratspeak',
      url: 'https://ratspeak.org/',
    },
  };

  return (
    <>
      <Metadata {...props} />
      <Head>
        <meta name="twitter:title" content={formattedTitle} />
        {description && <meta name="twitter:description" content={description} />}
        <script type="application/ld+json">
          {JSON.stringify(techArticleSchema)}
        </script>
      </Head>
    </>
  );
}

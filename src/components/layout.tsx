import { Fragment, type ReactNode } from 'react';
import { useStaticQuery, graphql } from 'gatsby';

import Footer from 'components/footer';
import Header from 'components/header';

interface SiteTitleData {
  site: { siteMetadata: { title: string } };
}

export default function Layout({ children }: { children: ReactNode }) {
  const data = useStaticQuery<SiteTitleData>(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `);

  return (
    <Fragment>
      <Header siteTitle={data.site.siteMetadata.title} />
      <main className="mt-3">{children}</main>
      <Footer />
    </Fragment>
  );
}

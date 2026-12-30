import PropTypes from 'prop-types';
import { useStaticQuery, graphql } from 'gatsby';
import { Fragment } from 'react';

function SEO({ description, title }) {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          author
        }
      }
    }
  `);

  const metaDescription = description || site.siteMetadata.description;

  return (
    <Fragment>
      <title>
        {title} | {site.siteMetadata.title}
      </title>
      <meta name="description" content={metaDescription} />
      <meta name="og:title" content={title} />
      <meta name="og:description" content={metaDescription} />
      <meta name="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:creator" content={site.siteMetadata.author} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={metaDescription} />
    </Fragment>
  );
}

SEO.defaultProps = {
  description: ``
};

SEO.propTypes = {
  description: PropTypes.string,
  title: PropTypes.string.isRequired
};

export default SEO;

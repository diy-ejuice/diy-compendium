import { graphql, type PageProps } from 'gatsby';
import { Container, Row, Col } from 'react-bootstrap';

import SEO from 'components/seo';
import NotFoundPage from 'pages/404';
import Layout from 'components/layout';

interface ArticleData {
  markdownRemark: {
    html: string;
    frontmatter: {
      author?: string | null;
      title: string;
      description?: string | null;
    };
  } | null;
}

export default function Article({ data }: PageProps<ArticleData>) {
  if (!data || !data.markdownRemark) {
    return <NotFoundPage />;
  }

  const {
    markdownRemark: {
      html,
      frontmatter: { author, title, description }
    }
  } = data;

  return (
    <Layout>
      <SEO title={title} description={description} />
      <Container>
        <Row>
          {title && (
            <Col md="12">
              <h1>{title}</h1>
            </Col>
          )}
          {author && (
            <Col md="12">
              <h2 className="mt-0 mb-4">
                by{' '}
                <a
                  href={`https://reddit.com/user/${author}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  /u/{author}
                </a>
              </h2>
            </Col>
          )}
          <Col md="12" dangerouslySetInnerHTML={{ __html: html }} />
        </Row>
      </Container>
    </Layout>
  );
}

export const pageQuery = graphql`
  query ($path: String!) {
    markdownRemark(frontmatter: { path: { eq: $path } }) {
      html
      frontmatter {
        author
        title
        description
      }
    }
  }
`;

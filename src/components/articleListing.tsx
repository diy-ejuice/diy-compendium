import { Link, graphql, type PageProps } from 'gatsby';
import { Container, Row, Col, Table } from 'react-bootstrap';

import SEO from 'components/seo';
import NotFoundPage from 'pages/404';
import Layout from 'components/layout';

interface ArticleListingData {
  articlesJson: {
    author: string;
    title: string;
    description: string;
  };
  allMarkdownRemark: {
    nodes: {
      id: string;
      frontmatter: { date: string; path: string; title: string };
    }[];
  };
}

export default function ArticleListing({
  data
}: PageProps<ArticleListingData>) {
  if (!data || !data.allMarkdownRemark) {
    return <NotFoundPage />;
  }

  const {
    articlesJson,
    allMarkdownRemark: { nodes }
  } = data;

  const { title, description, author } = articlesJson;

  return (
    <Layout>
      <SEO title={title} description={description} />
      <Container>
        <Row>
          <Col md="12">
            <h1>{title}</h1>
            <h2>by {author}</h2>
            <Table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Title</th>
                </tr>
              </thead>
              <tbody>
                {nodes.map((node) => (
                  <tr key={node.id}>
                    <td>{node.frontmatter.date}</td>
                    <td>
                      <Link to={node.frontmatter.path}>
                        {node.frontmatter.title}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}

export const pageQuery = graphql`
  query ($pathPrefix: String!, $articleName: String!) {
    articlesJson(name: { eq: $articleName }) {
      author
      title
      description
    }

    allMarkdownRemark(
      filter: { frontmatter: { path: { glob: $pathPrefix } } }
      sort: [{ frontmatter: { date: ASC } }]
    ) {
      nodes {
        id
        frontmatter {
          date
          path
          title
        }
      }
    }
  }
`;

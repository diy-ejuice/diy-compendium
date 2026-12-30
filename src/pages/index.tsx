import {
  faArrowCircleRight,
  faArrowCircleLeft
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { graphql, type PageProps } from 'gatsby';
import {
  GatsbyImage,
  getImage,
  type IGatsbyImageData
} from 'gatsby-plugin-image';
import { Container, Row, Col, Carousel } from 'react-bootstrap';

import SEO from 'components/seo';
import Layout from 'components/layout';
import FeaturedPost from 'components/featuredPost';

interface IndexData {
  articles: {
    nodes: {
      children: {
        frontmatter: { author: string; path: string; title: string };
        excerpt: string;
        parent: { relativeDirectory: string };
      }[];
    }[];
  };
  images: {
    nodes: {
      relativePath: string;
      childImageSharp: { gatsbyImageData: IGatsbyImageData } | null;
    }[];
  };
}

export default function IndexPage({ data }: PageProps<IndexData>) {
  const {
    articles: { nodes: articles },
    images: { nodes: images }
  } = data;
  const findImage = (articleName: string) =>
    getImage(
      images.find(
        (image) => image.relativePath === `articles/${articleName}.png`
      )?.childImageSharp?.gatsbyImageData ?? null
    );

  return (
    <Layout>
      <SEO title="Recent Articles" />
      <Container>
        <h4 className="display-4">Recent Articles</h4>
        <Row className="justify-content-center">
          <Col md={10}>
            <Carousel
              indicators={false}
              className="mt-5"
              nextIcon={
                <FontAwesomeIcon icon={faArrowCircleRight} color="black" />
              }
              prevIcon={
                <FontAwesomeIcon icon={faArrowCircleLeft} color="black" />
              }
            >
              {articles.map(({ children: [article] }) => {
                const image = findImage(article.parent.relativeDirectory);

                return (
                  <Carousel.Item key={article.frontmatter.title}>
                    <FeaturedPost
                      {...article.frontmatter}
                      image={
                        image && (
                          <GatsbyImage
                            image={image}
                            alt={article.frontmatter.title}
                          />
                        )
                      }
                      excerpt={article.excerpt}
                    />
                  </Carousel.Item>
                );
              })}
            </Carousel>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}

export const query = graphql`
  query {
    articles: allFile(
      filter: { sourceInstanceName: { eq: "articles" } }
      sort: { childrenMarkdownRemark: { frontmatter: { date: DESC } } }
      limit: 5
    ) {
      nodes {
        children {
          ... on MarkdownRemark {
            frontmatter {
              author
              path
              title
            }
            excerpt(pruneLength: 400)
            parent {
              ... on File {
                relativeDirectory
              }
            }
          }
        }
      }
    }

    images: allFile(
      filter: { absolutePath: { regex: "/.*images/articles/.*.png/" } }
    ) {
      nodes {
        relativePath
        childImageSharp {
          gatsbyImageData(layout: CONSTRAINED, width: 800)
        }
      }
    }
  }
`;

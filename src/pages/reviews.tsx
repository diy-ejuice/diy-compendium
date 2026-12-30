import { Fragment } from 'react';
import { graphql, Link, type PageProps } from 'gatsby';
import { Container, Row, Col, ListGroup, ListGroupItem } from 'react-bootstrap';

import SEO from 'components/seo';
import NotFoundPage from 'pages/404';
import Layout from 'components/layout';
import type { Review } from 'types';
import { getReviewUrl } from 'utils';

type ReviewSummary = Pick<Review, 'title' | 'vendor'>;

interface ReviewsData {
  allReviewsJson: { edges: { node: ReviewSummary }[] };
}

export default function ReviewsPage({ data }: PageProps<ReviewsData>) {
  if (!data || !data.allReviewsJson) {
    return <NotFoundPage />;
  }
  const vendors: Review['vendor'][] = [];
  const reviews = new Map<string, ReviewSummary[]>();

  for (const { node } of data.allReviewsJson.edges) {
    const {
      vendor: { code }
    } = node;

    if (!vendors.find((vendor) => vendor.code === code)) {
      vendors.push(node.vendor);
      reviews.set(code, []);
    }

    reviews.get(code)?.push(node);
  }

  return (
    <Layout>
      <SEO title="Flavor Reviews" />
      <Container>
        <Row>
          <Col md="12">
            <h1>Flavor Reviews</h1>
          </Col>
        </Row>
        <Row>
          <Col md="12">
            {vendors.map((vendor) => (
              <Fragment key={vendor.code}>
                <h2>{vendor.name}</h2>
                <ListGroup>
                  {reviews.get(vendor.code)?.map((review) => (
                    <ListGroupItem
                      key={`${review.vendor.code}-${review.title}`}
                    >
                      <Link to={getReviewUrl(review)}>{review.title}</Link>
                    </ListGroupItem>
                  ))}
                </ListGroup>
              </Fragment>
            ))}
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}

export const pageQuery = graphql`
  query {
    allReviewsJson {
      edges {
        node {
          title
          vendor {
            name
            code
          }
        }
      }
    }
  }
`;

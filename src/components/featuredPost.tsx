import { Link } from 'gatsby';
import type { ReactNode } from 'react';
import { Row, Col } from 'react-bootstrap';

interface FeaturedPostProps {
  author?: string;
  image?: ReactNode;
  path: string;
  title: string;
  excerpt?: string;
}

export default function FeaturedPost({
  author,
  image,
  path,
  title,
  excerpt
}: FeaturedPostProps) {
  return (
    <Row>
      <Col md={1}></Col>
      <Col md={5}>{image}</Col>
      <Col md={5}>
        <div className="mt-5">
          <Link to={path}>
            <h5>{title}</h5>
          </Link>
          <p>by {author}</p>
          <p>{excerpt}</p>
        </div>
      </Col>
      <Col md={1}></Col>
    </Row>
  );
}

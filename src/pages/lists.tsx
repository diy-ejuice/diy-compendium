import { graphql, Link, type PageProps } from 'gatsby';
import { Container, Table } from 'react-bootstrap';

import SEO from 'components/seo';
import Layout from 'components/layout';
import type { FlavorList } from 'types';
import { getListUrl } from 'utils';

interface ListsData {
  allListsJson: {
    edges: {
      node: Pick<FlavorList, 'name' | 'code' | 'author' | 'dateAdded'>;
    }[];
  };
}

export default function Lists({ data }: PageProps<ListsData>) {
  const lists = data.allListsJson.edges.map(({ node }) => node);

  return (
    <Layout>
      <SEO title="Flavor Lists" />
      <Container>
        <h1>Flavor Lists</h1>
        <Table striped hover>
          <thead>
            <tr>
              <th>List Name</th>
              <th>Author</th>
              <th>Date Added</th>
            </tr>
          </thead>
          <tbody>
            {lists.map((list) => (
              <tr key={list.code}>
                <td>
                  <Link to={getListUrl(list)}>{list.name}</Link>
                </td>
                <td>
                  <a
                    href={`https://reddit.com/u/${list.author}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {list.author}
                  </a>
                </td>
                <td>{list.dateAdded}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
    </Layout>
  );
}

export const pageQuery = graphql`
  query {
    allListsJson {
      edges {
        node {
          name
          code
          author
          dateAdded
        }
      }
    }
  }
`;

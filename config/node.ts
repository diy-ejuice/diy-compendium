import { resolve } from 'path';
import type { CreatePagesArgs, GatsbyNode } from 'gatsby';

import type { FlavorList, Review } from '../src/types';
import { getListUrl, getReviewUrl } from '../src/utils';

interface ListsQuery {
  allListsJson: { nodes: Pick<FlavorList, 'code'>[] };
}

interface ArticlesQuery {
  allMarkdownRemark: {
    edges: {
      node: {
        frontmatter: { path: string | null; title: string };
        headings: { value: string }[];
        html: string;
      };
    }[];
  };
}

interface ArticleDirectoriesQuery {
  allDirectory: { edges: { node: { relativePath: string } }[] };
}

interface ReviewsQuery {
  allReviewsJson: { edges: { node: Pick<Review, 'title' | 'vendor'> }[] };
}

const createListPages = async ({
  actions,
  graphql,
  reporter
}: CreatePagesArgs) => {
  const component = resolve(`src/components/list.tsx`);
  const { createPage } = actions;
  const result = await graphql<ListsQuery>(`
    query {
      allListsJson {
        nodes {
          code
        }
      }
    }
  `);

  if (result.errors || !result.data) {
    reporter.panicOnBuild('Error while running GraphQL query.');
    return;
  }

  let counter = 0;

  result.data.allListsJson.nodes.forEach((node) => {
    const path = getListUrl(node);

    reporter.info(`Created page for ${path}`);
    counter++;
    createPage({
      context: node,
      component,
      path
    });
  });

  reporter.info(`Created ${counter} list pages!`);
};
const createArticlePages = async ({
  actions,
  graphql,
  reporter
}: CreatePagesArgs) => {
  const component = resolve('src/components/article.tsx');
  const { createPage } = actions;
  const result = await graphql<ArticlesQuery>(`
    {
      allMarkdownRemark {
        edges {
          node {
            frontmatter {
              path
              title
            }
            headings(depth: h1) {
              value
            }
            html
          }
        }
      }
    }
  `);

  if (result.errors || !result.data) {
    reporter.panicOnBuild('Error while running GraphQL markdown query.');
    return;
  }

  let counter = 0;

  result.data.allMarkdownRemark.edges.forEach(({ node }) => {
    const {
      frontmatter: { path, title },
      headings,
      html
    } = node;

    if (!path) {
      reporter.warn(
        `Did not find a path in the frontmatter of ${
          headings.length ? headings[0].value : 'unknown page'
        }`
      );
      return;
    }

    counter++;
    createPage({
      context: {
        html,
        title
      },
      component,
      path
    });
  });

  reporter.info(`Created ${counter} markdown pages!`);
};
const createArticleListings = async ({
  actions,
  graphql,
  reporter
}: CreatePagesArgs) => {
  const component = resolve('src/components/articleListing.tsx');
  const { createPage } = actions;
  const result = await graphql<ArticleDirectoriesQuery>(`
    {
      allDirectory(
        filter: {
          sourceInstanceName: { eq: "articles" }
          relativePath: { ne: "" }
        }
      ) {
        edges {
          node {
            relativePath
          }
        }
      }
    }
  `);

  if (result.errors || !result.data) {
    reporter.panicOnBuild('Error while running GraphQL markdown query.');
    return;
  }

  let counter = 0;

  result.data.allDirectory.edges.forEach(({ node }) => {
    const { relativePath } = node;

    counter++;
    createPage({
      context: {
        pathPrefix: `/${relativePath}/*`,
        articleName: relativePath
      },
      component,
      path: `/${relativePath}`
    });
  });

  reporter.info(`Created ${counter} article index pages!`);
};
const createReviewPages = async ({
  actions,
  graphql,
  reporter
}: CreatePagesArgs) => {
  const component = resolve('src/components/review.tsx');
  const { createPage } = actions;
  const result = await graphql<ReviewsQuery>(`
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
  `);

  if (result.errors || !result.data) {
    reporter.panicOnBuild('Error while running GraphQL markdown query.');
    return;
  }

  let counter = 0;

  result.data.allReviewsJson.edges.forEach(({ node }) => {
    const {
      title,
      vendor: { code }
    } = node;
    const path = getReviewUrl(node);

    reporter.info(`creating page @ ${path}`);

    counter++;
    createPage({
      context: {
        code,
        title
      },
      component,
      path
    });
  });

  reporter.info(`Created ${counter} review pages!`);
};

export const createPages: GatsbyNode['createPages'] = async (options) => {
  await createArticleListings(options);
  await createArticlePages(options);
  await createReviewPages(options);
  await createListPages(options);
};

export const onCreateWebpackConfig: GatsbyNode['onCreateWebpackConfig'] = ({
  actions
}) => {
  actions.setWebpackConfig({
    resolve: {
      modules: [resolve('src'), 'node_modules']
    }
  });
};

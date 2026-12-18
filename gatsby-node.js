/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');
const axios = require('axios');
require('dotenv').config();

const { createFilePath } = require('gatsby-source-filesystem');

const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const arrayToRE = (a) =>
  a ? '/^' + a.map((str) => `(${escapeRegExp(str)})`).join('|') + '$/i' : ''; // eslint-disable-line

const setPagination = (queryResult) => {
  if (
    !queryResult ||
    !queryResult.data ||
    !queryResult.data.paginatedCollection ||
    !queryResult.data.paginatedCollection.id
  ) {
    throw new Error(
      'Invalid query result: paginatedCollection or id is missing',
    );
  }
  const collection = queryResult.data.paginatedCollection;
  const dir = path.join(__dirname, 'public', 'paginated-data', collection.id);
  fs.mkdirSync(dir, { recursive: true });
  collection.pages.forEach((page) =>
    fs.writeFileSync(
      path.resolve(dir, `${page.id}.json`),
      JSON.stringify(page),
    ),
  );
};

const paginatedCollectionQuery = (paginatedName) => {
  return `{
    paginatedCollection(name: { eq: "${paginatedName}" }) {
      id
      pages {
        id
        nodes
        hasNextPage
        nextPage {
          id
        }
      }
    }
  }`;
};

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions;

  const tagSuggestions = await graphql(`
    {
      allMarkdownRemark {
        group(field: { frontmatter: { tags: SELECT } }) {
          fieldValue
        }
      }
    }
  `);
  if (tagSuggestions.errors) {
    throw tagSuggestions.errors;
  }
  const tags = tagSuggestions.data.allMarkdownRemark.group
    .map(({ fieldValue }) => fieldValue)
    .filter((tag) => typeof tag === 'string' && tag.length > 0)
    .sort((a, b) => a.localeCompare(b));
  const adminDir = path.join(__dirname, 'public', 'admin');
  fs.mkdirSync(adminDir, { recursive: true });
  fs.writeFileSync(
    path.join(adminDir, 'tag-suggestions.json'),
    JSON.stringify(tags),
  );

  // Try to fetch special badges, but continue if service is unavailable
  try {
    // eslint-disable-next-line
    const specialBadgesApi = `${process.env.GATSBY_WORKSHOPCHALLENGE_API_ENDPOINT}/api/special-badges`;
    const getSpecialBadges = await axios({
      method: 'GET',
      url: specialBadgesApi,
      timeout: 5000, // 5 second timeout
    });

    getSpecialBadges.data.forEach(({ id, title, description, badgeImg }) => {
      createPage({
        path: `/hackshack/workshops/${id - 1}/special-badge`,
        component:
          require.resolve('./src/pages/hackshack/workshops/template.js'),
        context: {
          specialBadgeId: id,
          title,
          description,
          badgeImg,
        },
      });
      // console.log(
      //   `Create pages /hackshack/workshops/${id - 1}/special-badge from ${id}`,
      // );
      // console.log('------------------------------');
    });
  } catch (error) {
    console.log(
      'Warning: Could not connect to workshop challenge API for special badges. Skipping special badge pages.',
    );
    console.log(
      'Error details:',
      error.code === 'ECONNREFUSED' ? 'API service not running' : error.message,
    );
  }

  // Try to fetch workshops (replays data is now part of workshops), but continue if service is unavailable
  try {
    // eslint-disable-next-line max-len
    const workshopsApi = `${process.env.GATSBY_WORKSHOPCHALLENGE_API_ENDPOINT}/api/workshops?active=true`;
    const getWorkshops = await axios({
      method: 'GET',
      url: workshopsApi,
      timeout: 5000, // 5 second timeout
    });

    getWorkshops.data
      .filter((workshop) => workshop.replayLink && workshop.replayId)
      .forEach(({ replayId, name, description, workshopImg, badgeImg }) => {
        createPage({
          path: `/hackshack/replays/${replayId}`,
          component:
            require.resolve('./src/pages/hackshack/replays/template.js'),
          context: {
            workshopId: replayId,
            workshopTitle: name,
            workshopDesc: description,
            workshopImg,
          },
        });

        createPage({
          path: `/hackshack/workshop/${replayId}`,
          component:
            require.resolve('./src/pages/hackshack/replays/template.js'),
          context: {
            workshopId: replayId,
            workshopTitle: name,
            workshopDesc: description,
            workshopImg,
          },
        });

        createPage({
          path: `/hackshack/workshop/${replayId}/finisher-badge`,
          component:
            require.resolve('./src/pages/hackshack/replays/template.js'),
          context: {
            workshopId: replayId,
            workshopTitle: name,
            workshopDesc: description,
            workshopImg: badgeImg,
          },
        });
      });
  } catch (error) {
    console.log(
      'Warning: Could not connect to workshop challenge API for workshops. Skipping replay pages.',
    );
    console.log(
      'Error details:',
      error.code === 'ECONNREFUSED' ? 'API service not running' : error.message,
    );
  }

  const blogPost = path.resolve('./src/templates/blog-post.js');
  const platform = path.resolve('./src/templates/platform.js');
  const event = path.resolve('./src/templates/event.js');
  const developerDayEvent = path.resolve('./src/templates/developerDayEvent.js');
  const developerDayRegister = path.resolve(
    './src/templates/developerDayRegister.js',
  );
  const newsletter = path.resolve('./src/templates/newsletter.js');
  const tagTemplate = path.resolve('./src/templates/tags.js');
  const campaignTemplate = path.resolve('./src/templates/campaign.js');
  const roleTemplate = path.resolve('./src/templates/role.js');
  const useCasesTemplate = path.resolve('./src/templates/use-case.js');
  const topicTemplate = path.resolve('./src/templates/topic.js');

  const allQueryResult = await graphql(paginatedCollectionQuery('blog-posts'));
  const openSourceQueryResult = await graphql(
    paginatedCollectionQuery('opensource-blog-posts'),
  );
  const ezmeralRuntimeQueryResult = await graphql(
    paginatedCollectionQuery('ezmeral-blog-posts'),
  );
  const spiffeQueryResult = await graphql(
    paginatedCollectionQuery('spiffe-blog-posts'),
  );
  const greenLakeQueryResult = await graphql(
    paginatedCollectionQuery('greenlake-posts'),
  );
  const aiQueryResult = await graphql(paginatedCollectionQuery('ai-posts'));
  const featuredQueryResult = await graphql(
    paginatedCollectionQuery('featured-posts'),
  );
  const chapelQueryResult = await graphql(
    paginatedCollectionQuery('chapel-posts'),
  );
  const grommetQueryResult = await graphql(
    paginatedCollectionQuery('grommet-posts'),
  );
  const alletraQueryResult = await graphql(
    paginatedCollectionQuery('alletra-posts'),
  );
  const deepLearningQueryResult = await graphql(
    paginatedCollectionQuery('deep-learning-posts'),
  );
  const threeParQueryResult = await graphql(
    paginatedCollectionQuery('3par-posts'),
  );
  const nimbleQueryResult = await graphql(
    paginatedCollectionQuery('nimble-posts'),
  );
  const oneviewQueryResult = await graphql(
    paginatedCollectionQuery('oneview-posts'),
  );
  const oneviewDashboardQueryResult = await graphql(
    paginatedCollectionQuery('oneview-dashboard-posts'),
  );
  const iloQueryResult = await graphql(paginatedCollectionQuery('ilo-posts'));
  const determinedQueryResult = await graphql(
    paginatedCollectionQuery('determined-ai-posts'),
  );
  const projectDataMapQueryResult = await graphql(
    paginatedCollectionQuery('project-data-map-posts'),
  );
  // const zertoQueryResult = await graphql(
  //   paginatedCollectionQuery('zerto-posts'),
  // );
  const arubaQueryResult = await graphql(
    paginatedCollectionQuery('aruba-posts'),
  );
  const kubeDirectorQueryResult = await graphql(
    paginatedCollectionQuery('kubedirector-posts'),
  );
  const simplivityQueryResult = await graphql(
    paginatedCollectionQuery('simplivity-posts'),
  );
  const smartsimQueryResult = await graphql(
    paginatedCollectionQuery('smartsim-posts'),
  );

  const crayQueryResult = await graphql(paginatedCollectionQuery('cray-posts'));

  const swarmQueryResult = await graphql(
    paginatedCollectionQuery('swarm-posts'),
  );
  const dragonhpcQueryResult = await graphql(
    paginatedCollectionQuery('dragonhpc-posts'),
  );

  const hpeNonStopQueryResult = await graphql(
    paginatedCollectionQuery('hpe-nonstop-posts'),
  );

  // const hpeOpsrampQueryResult = await graphql(
  //   paginatedCollectionQuery('hpe-opsramp'),
  // );

  // const hpeMorpheusQueryResult = await graphql(
  //   paginatedCollectionQuery('morpheus'),
  // );

  const othersQueryResult = await graphql(
    paginatedCollectionQuery('others-posts'),
  );

  setPagination(allQueryResult);
  setPagination(openSourceQueryResult);
  setPagination(ezmeralRuntimeQueryResult);
  setPagination(spiffeQueryResult);
  setPagination(greenLakeQueryResult);
  setPagination(aiQueryResult);
  setPagination(featuredQueryResult);
  setPagination(chapelQueryResult);
  setPagination(grommetQueryResult);
  setPagination(alletraQueryResult);
  setPagination(deepLearningQueryResult);
  setPagination(threeParQueryResult);
  setPagination(nimbleQueryResult);
  setPagination(oneviewQueryResult);
  setPagination(oneviewDashboardQueryResult);
  setPagination(iloQueryResult);
  setPagination(determinedQueryResult);
  setPagination(projectDataMapQueryResult);
  // setPagination(zertoQueryResult);
  setPagination(arubaQueryResult);
  setPagination(kubeDirectorQueryResult);
  setPagination(simplivityQueryResult);
  setPagination(smartsimQueryResult);
  setPagination(crayQueryResult);
  setPagination(swarmQueryResult);
  setPagination(dragonhpcQueryResult);
  setPagination(hpeNonStopQueryResult);
  // setPagination(hpeOpsrampQueryResult);
  // setPagination(hpeMorpheusQueryResult);
  setPagination(othersQueryResult);

  // Build a folder -> subheader config map from category landing pages
  // (e.g. HPE Storage, HPE Compute, HPE Networking) whose quickLinks are
  // flagged subNav: true. Every platform page whose folder is either the
  // category page itself or one of its subNav siblings picks up the same
  // subheader config, so it persists across product detail pages too.
  const subNavQueryResult = await graphql(`
    {
      allMarkdownRemark(
        filter: {
          fields: { sourceInstanceName: { eq: "platform" } }
          frontmatter: { quickLinks: { elemMatch: { subNav: { eq: true } } } }
        }
      ) {
        edges {
          node {
            fields {
              slug
            }
            frontmatter {
              title
              quickLinks {
                label
                url
                subNav
              }
            }
          }
        }
      }
    }
  `);

  if (subNavQueryResult.errors) {
    throw subNavQueryResult.errors;
  }

  const folderToSubNav = {};
  const ownCategoryFolders = new Set();

  // Pass 1: every category page always keeps its own subheader config, even
  // if another category page also lists it as one of its subNav siblings.
  subNavQueryResult.data.allMarkdownRemark.edges.forEach(({ node }) => {
    const categoryFolder = node.fields.slug.split('/')[1];
    const siblings = (node.frontmatter.quickLinks || [])
      .filter((link) => link.subNav)
      .map((link) => ({ title: link.label, href: link.url }));

    if (!siblings.length) return;

    folderToSubNav[categoryFolder] = {
      title: node.frontmatter.title,
      parentHref: '/platforms',
      homeHref: `/platform${node.fields.slug}`,
      navLinks: siblings,
    };
    ownCategoryFolders.add(categoryFolder);
  });

  // Pass 2: have each sibling inherit its category's subheader, unless that
  // sibling is itself a category page with its own config from pass 1.
  Object.keys(folderToSubNav).forEach((categoryFolder) => {
    const subNavConfig = folderToSubNav[categoryFolder];
    subNavConfig.navLinks.forEach((sibling) => {
      // Siblings can live under either /platform/ or /greenlake/ (e.g. HPE
      // Compute Ops Management is sourced from content/greenlake but still
      // needs to inherit the HPE Compute subheader).
      const match = sibling.href.match(/^\/(?:platform|greenlake)\/([^/]+)\//);
      if (match && !ownCategoryFolders.has(match[1])) {
        folderToSubNav[match[1]] = subNavConfig;
      }
    });
  });

  return graphql(`
    {
      allMarkdownRemark(
        filter: { frontmatter: { disable: { ne: true } } }
        sort: { frontmatter: { date: DESC } }
        limit: 3000
      ) {
        edges {
          node {
            fields {
              slug
              sourceInstanceName
            }
            frontmatter {
              title
              disable
              tags
              isAside
              category
              showDetailLayout
            }
          }
        }
      }
      tagsGroup: allMarkdownRemark(
        limit: 2000
        filter: { frontmatter: { disable: { ne: true } } }
      ) {
        group(field: { frontmatter: { tags: SELECT } }) {
          fieldValue
        }
      }
    }
  `).then((result) => {
    if (result.errors) {
      throw result.errors;
    }

    // Create blog posts pages.
    const posts = result.data.allMarkdownRemark.edges;

    posts.forEach((post, index) => {
      // Skip nodes where onCreateNode did not set fields (e.g. no filesystem parent).
      if (!post.node.fields) return;
      // Don't create a page for any markdown file which are asides.
      if (!post.node.frontmatter.isAside) {
        if (post.node.fields.sourceInstanceName === 'blog') {
          const previous =
            index === posts.length - 1 ? null : posts[index + 1].node;
          const next = index === 0 ? null : posts[index - 1].node;
          const { sourceInstanceName, slug } = post.node.fields;
          // console.log(
          //   `Create pages /${sourceInstanceName}${slug} from ${slug}`,
          // );
          // console.log('------------------------------');
          createPage({
            path: `/${sourceInstanceName}${slug}`,
            component: blogPost,
            context: {
              slug: post.node.fields.slug,
              tagRE: arrayToRE(post.node.frontmatter.tags),
              previous,
              next,
            },
          });
        } else if (post.node.fields.sourceInstanceName === 'platform') {
          const { sourceInstanceName, slug } = post.node.fields;
          // console.log(
          //   `Create pages /${sourceInstanceName}${slug} from ${slug}`,
          // );
          // console.log('------------------------------');
          createPage({
            path: `/${sourceInstanceName}${slug}`,
            component: platform,
            context: {
              slug: post.node.fields.slug,
              tagRE: arrayToRE(post.node.frontmatter.tags),
              subNavConfig: folderToSubNav[slug.split('/')[1]] || null,
            },
          });
        } else if (post.node.fields.sourceInstanceName === 'greenlake') {
          const { sourceInstanceName, slug } = post.node.fields;
          // console.log(
          //   `Create pages /${sourceInstanceName}${slug} from ${slug}`,
          // );
          // console.log('------------------------------');
          createPage({
            path: `/${sourceInstanceName}${slug}`,
            component: platform,
            context: {
              slug: post.node.fields.slug,
              tagRE: arrayToRE(post.node.frontmatter.tags),
              subNavConfig: folderToSubNav[slug.split('/')[1]] || null,
            },
          });
        } else if (post.node.fields.sourceInstanceName === 'event') {
          const { sourceInstanceName, slug } = post.node.fields;
          // console.log(
          //   `Create pages /${sourceInstanceName}${slug} from ${slug}`,
          // );
          // console.log('------------------------------');
          const isDeveloperDayDetail =
            post.node.frontmatter.category === 'HPE AI Developer Day' &&
            post.node.frontmatter.showDetailLayout === true;
          createPage({
            path: `/${sourceInstanceName}${slug}`,
            component: isDeveloperDayDetail ? developerDayEvent : event,
            context: {
              slug: post.node.fields.slug,
              tags: post.node.frontmatter.tags || [],
            },
          });
          if (isDeveloperDayDetail) {
            createPage({
              path: `/${sourceInstanceName}${slug}register/`,
              component: developerDayRegister,
              context: {
                slug: post.node.fields.slug,
              },
            });
          }
        } else if (post.node.fields.sourceInstanceName === 'newsletter') {
          const { sourceInstanceName, slug } = post.node.fields;
          // console.log(
          //   `Create pages /${sourceInstanceName}${slug} from ${slug}`,
          // );
          // console.log('------------------------------');
          createPage({
            path: `/${sourceInstanceName}${slug}`,
            component: newsletter,
            context: {
              slug: post.node.fields.slug,
              tags: post.node.frontmatter.tags || [],
            },
          });
        } else if (post.node.fields.sourceInstanceName === 'campaign') {
          const { sourceInstanceName, slug } = post.node.fields;
          // console.log(
          //   `Create pages /${sourceInstanceName}${slug} from ${slug}`,
          // );
          // console.log('------------------------------');
          createPage({
            path: `/${sourceInstanceName}${slug}`,
            component: campaignTemplate,
            context: {
              slug: post.node.fields.slug,
              tags: post.node.frontmatter.tags || [],
            },
          });
        } else if (post.node.fields.sourceInstanceName === 'role') {
          const { sourceInstanceName, slug } = post.node.fields;
          // console.log(
          //   `Create pages /${sourceInstanceName}${slug} from ${slug}`,
          // );
          // console.log('------------------------------');
          createPage({
            path: `/${sourceInstanceName}${slug}`,
            component: roleTemplate,
            context: {
              slug: post.node.fields.slug,
              tagRE: arrayToRE(post.node.frontmatter.tags),
            },
          });
        } else if (post.node.fields.sourceInstanceName === 'use-cases') {
          const { sourceInstanceName, slug } = post.node.fields;
          createPage({
            path: `/${sourceInstanceName}${slug}`,
            component: useCasesTemplate,
            context: {
              slug: post.node.fields.slug,
              tagRE: arrayToRE(post.node.frontmatter.tags),
            },
          });
        } else if (post.node.fields.sourceInstanceName === 'topic') {
          const { slug } = post.node.fields;
          createPage({
            path: `/topic${slug}`,
            component: topicTemplate,
            context: {
              slug: post.node.fields.slug,
              tagRE: arrayToRE(post.node.frontmatter.tags),
            },
          });
        }
      }
    });
    const tags = result.data.tagsGroup.group;
    tags.forEach((tag) => {
      // console.log(`Create pages /blog/tag/${tag.fieldValue.toLowerCase()}/`);
      // console.log('------------------------------');
      createPage({
        path: `/blog/tag/${tag.fieldValue.toLowerCase()}/`,
        component: tagTemplate,
        context: {
          tag: tag.fieldValue,
          tagRE: `/^${escapeRegExp(tag.fieldValue)}$/i`,
        },
      });
    });
    return null;
  });
};

exports.onCreatePage = ({ page, actions }) => {
  const { deletePage, createPage } = actions;

  // console.log(`onCreatePage ${page.componentPath}`);
  return new Promise((resolve) => {
    // if the page component is the index page component
    if (page.componentPath.indexOf('/src/pages/Home/index.js') >= 0) {
      deletePage(page);
      // create a new page but with '/' as path
      createPage({
        ...page,
        path: '/',
      });
    }

    resolve();
  });
};

exports.onCreateNode = ({ node, actions, getNode }) => {
  const { createNodeField } = actions;

  if (node.internal.type === 'MarkdownRemark') {
    const parent = getNode(node.parent);
    if (!parent) return; // skip nodes without a filesystem parent
    const { sourceInstanceName } = parent;
    // console.log(`==== onCreateNode ${sourceInstanceName}`);
    const value = createFilePath({ node, getNode });
    const date = new Date(node.frontmatter.date);
    const year = date.getFullYear();
    createNodeField({ node, name: 'year', value: year });
    createNodeField({
      name: 'slug',
      node,
      value,
    });
    createNodeField({
      name: 'sourceInstanceName',
      node,
      value: sourceInstanceName,
    });
  }
};

// Filter the events based on the end date
exports.createSchemaCustomization = ({ actions, schema }) => {
  actions.createTypes(`
    type TopicVideo {
      id: String
      title: String
      author: String
      authorimage: String
    }
    type MarkdownRemarkFrontmatter {
      ctaLabel: String
      ctaLink: String
      learnMoreLink: String
      keyword: String
      videos: [TopicVideo]
      cta: String
      href: String
      bgImage: String
      bgColor: String
      overlay: String
      isDark: Boolean
      active: Boolean
      youtubeid: String
      youtubelink: String
    }
  `);
  actions.createTypes([
    schema.buildObjectType({
      name: 'MarkdownRemark',
      interfaces: ['Node'],
      fields: {
        isUpcoming: {
          type: 'Boolean!',
          resolve: (source) =>
            new Date(source.frontmatter.dateEnd) > new Date() &&
            !(
              new Date() >= new Date(source.frontmatter.dateStart) &&
              new Date() <= new Date(source.frontmatter.dateEnd)
            ),
        },
        isOngoing: {
          type: 'Boolean!',
          resolve: (source) =>
            new Date() >= new Date(source.frontmatter.dateStart) &&
            new Date() <= new Date(source.frontmatter.dateEnd),
        },
        isPast: {
          type: 'Boolean!',
          resolve: (source) =>
            new Date(source.frontmatter.dateEnd) < new Date(),
        },
      },
    }),
  ]);
};

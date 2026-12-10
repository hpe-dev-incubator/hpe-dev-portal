import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { graphql, navigate } from 'gatsby';
import { Tab, Tabs } from 'grommet';
import styled from 'styled-components';
import { Layout, SEO, NewsletterCard } from '../../components';
import { SignupSection } from '../../components/SignupPage/styles';
import { EmailCapture } from '../../containers';
import { useSiteMetadata } from '../../hooks/use-site-metadata';

const Archive = styled.section`
  background: #f5f7f7;
`;

const ArchiveContent = styled(SignupSection).attrs({ as: 'div' })`
  padding-top: 64px;

  h2 {
    margin: 0 0 24px;
    color: #292d3a;
    font-size: 40px;
    line-height: 48px;
    font-weight: 500;
  }

  [role='tablist'] {
    max-width: 100%;
    gap: 24px;
    overflow-x: auto !important;
  }

  [role='tab'] {
    flex: none;
    min-height: 32px;
    color: #3e4550;
  }

  [role='tab'] > div {
    font-size: 16px;
    font-weight: 400;
  }

  [role='tab']:focus-visible {
    outline: 2px solid #006750;
    outline-offset: -2px;
  }

  [role='tab'][aria-selected='true'] {
    color: #006750;
    font-weight: 600;
    text-decoration: underline;
  }

  [role='tab'][aria-selected='true'] > div {
    font-weight: 600;
  }

  [role='tabpanel'] {
    width: 100%;
  }

  @media (max-width: 767px) {
    padding-top: 48px;

    h2 {
      font-size: 32px;
      line-height: 40px;
    }
  }
`;

const YearHint = styled.p`
  display: none;
  margin: 0 0 24px;
  color: #3e4550;
  font-size: 14px;
  line-height: 20px;

  @media (max-width: 767px) {
    display: block;
  }
`;

const ArchiveGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 24px;
  margin-top: 24px;

  @media (max-width: 767px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
function NewsletterSignup({ data, location }) {
  const newsletters = data.allMarkdownRemark.group.sort((a, b) =>
    a.fieldValue < b.fieldValue ? 1 : -1,
  );
  const [index, setIndex] = useState(0);
  const onActive = (nextIndex) => setIndex(nextIndex);
  const onTabKeyDown = (event) => {
    if (event.target.getAttribute('role') !== 'tab') return;

    const tabs = Array.from(
      event.currentTarget.querySelectorAll('[role="tab"]'),
    );
    const currentIndex = tabs.indexOf(event.target);
    let nextIndex;
    if (event.key === 'ArrowRight')
      nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === 'ArrowLeft')
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    setIndex(nextIndex);
    tabs[nextIndex].focus();
  };
  const siteMetadata = useSiteMetadata();
  const siteTitle = siteMetadata.title;

  useEffect(() => {
    if (location.state && location.state.isNewsletterHeaderClicked) {
      navigate('/newsletter-signup', { replace: true });
      localStorage.removeItem('newsletterData');
    }
  }, [location]);

  useEffect(() => {
    const newsletterLocalStorage = JSON.parse(
      localStorage.getItem('newsletterData'),
    );

    if (newsletterLocalStorage && newsletterLocalStorage.index) {
      setIndex(newsletterLocalStorage.index);
    }
    if (newsletterLocalStorage && newsletterLocalStorage.position) {
      setTimeout(() => {
        window.scrollTo({
          top: newsletterLocalStorage.position,
          left: 0,
          behavior: 'smooth',
        });
      }, 100);
    }
  }, []);

  return (
    <Layout title={siteTitle} fullWidth>
      <SEO title="Newsletter-Signup" />
      <SignupSection>
        <EmailCapture
          signup
          heading="Newsletter"
          bodyCopy1="Subscribe to our HPE Developer Newsletter 
          to stay up-to-date on the 
          newest HPE Dev Community activities, posts, and tutorials."
        />
      </SignupSection>
      <Archive>
        <ArchiveContent>
          <h2>Newsletter Archive</h2>
          <YearHint>Scroll to see more years</YearHint>
          <Tabs
            activeIndex={index}
            onActive={onActive}
            onKeyDown={onTabKeyDown}
            justify="start"
          >
            {newsletters.map((newsletter, i) => (
              <Tab
                key={newsletter.fieldValue}
                title={newsletter.fieldValue}
                tabIndex={i === index ? 0 : -1}
                plain
              >
                <ArchiveGrid>
                  {newsletter.edges.map(({ node }) => (
                    <NewsletterCard
                      key={node.id}
                      title={node.frontmatter.title}
                      description={node.frontmatter.description}
                      link={node.frontmatter.link}
                      stars={false}
                      date={node.frontmatter.date}
                      monthly={node.frontmatter.monthly}
                      newsletter
                      index={index}
                      signup
                    />
                  ))}
                </ArchiveGrid>
              </Tab>
            ))}
          </Tabs>
        </ArchiveContent>
      </Archive>
    </Layout>
  );
}

NewsletterSignup.propTypes = {
  data: PropTypes.shape({
    allMarkdownRemark: PropTypes.shape({
      group: PropTypes.arrayOf(
        PropTypes.shape({
          fieldValue: PropTypes.string,
          totalcount: PropTypes.number,
          edges: PropTypes.arrayOf(
            PropTypes.shape({
              node: PropTypes.shape({
                frontmatter: PropTypes.shape({
                  title: PropTypes.string.isRequired,
                }).isRequired,
                excerpt: PropTypes.string.isRequired,
                fields: PropTypes.shape({
                  slug: PropTypes.string.isRequired,
                  sourceInstanceName: PropTypes.string.isRequired,
                }),
              }).isRequired,
            }).isRequired,
          ).isRequired,
        }).isRequired,
      ).isRequired,
    }).isRequired,
  }).isRequired,
  location: PropTypes.shape({
    state: PropTypes.shape({
      isNewsletterHeaderClicked: PropTypes.bool,
    }),
  }),
};

export default NewsletterSignup;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(
      filter: { fields: { sourceInstanceName: { eq: "newsletter" } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      group(field: { fields: { year: SELECT } }) {
        fieldValue
        totalCount
        edges {
          node {
            id
            rawMarkdownBody
            fields {
              slug
              sourceInstanceName
              year
            }
            excerpt
            frontmatter {
              title
              date
              description
              link
              monthly
            }
          }
        }
      }
    }
  }
`;

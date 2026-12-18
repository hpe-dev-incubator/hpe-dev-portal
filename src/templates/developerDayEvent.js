import React from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'gatsby';
import styled from 'styled-components';

import {
  HeroCtaButton,
  Layout,
  Link,
  ReusableHeroSection,
  SEO,
} from '../components';
import { FONT } from '../components/BlogListCard';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import {
  formatAgendaDate,
  formatHeroDate,
  parseAgenda,
  shortCityName,
} from '../utils/developerDayContent';

const SIDE_PADDING = 'max(24px, 8.33%, calc((100% - 1600px) / 2))';

// Generic, brand-level copy shown on every HPE AI Developer Day detail
// page regardless of city, matching the Figma design (node 3130:661).
// Only the venue, date, speakers and agenda below are event-specific.
const OVERVIEW_PARAGRAPHS = [
  'Join us for an immersive, hands-on workshop where you\u2019ll learn how ' +
    'to design and deploy real-world generative AI use cases on HPE ' +
    'Private Cloud AI, powered by NVIDIA AI Enterprise Software.',
  'Designed for developers, data scientists, and business innovators who ' +
    'want to see how enterprise-grade AI solutions are built, scaled, and ' +
    'applied to real business challenges.',
];

const TAKEAWAYS = [
  {
    title: 'See AI in action',
    description:
      'Watch live demos of advanced AI models solving real-world problems ' +
      'with speed and accuracy.',
  },
  {
    title: 'Get hands-on experience',
    description:
      'Explore the HPE AI Essentials stack, navigate the development ' +
      'environment, and build practical solutions.',
  },
  {
    title: 'Work on enterprise scenarios',
    description:
      'Explore unified analytics, workflow optimization, data engineering ' +
      'at scale, ML pipelines, and intelligent automation.',
  },
  {
    title: 'Build your own AI agents',
    description:
      'Design AI workflows and enhance them into enterprise-ready ' +
      'solutions using LangFlow and HPE Private Cloud AI.',
  },
  {
    title: 'Walk away with practical skills',
    description:
      'Gain applied knowledge you can use immediately in your organization.',
  },
];

const HeroEventDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const HeroDateLine = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-weight: 500;
  font-size: 18px;
  line-height: 26px;
  color: #ffffff;
`;

const HeroVenueLine = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-size: 16px;
  line-height: 24px;
  color: #ffffff;
`;

const Section = styled.section`
  background: ${(props) => props.background || '#ffffff'};
  padding: 80px ${SIDE_PADDING};
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: 768px) {
    padding: 48px 24px;
  }
`;

const SectionTitle = styled.h2`
  margin: 0;
  font-family: ${FONT};
  font-weight: 300;
  font-size: 40px;
  line-height: 48px;
  letter-spacing: -1.04px;
  color: #292d3a;
`;

const BodyText = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-size: 20px;
  line-height: 30px;
  color: #3d454f;
`;

const LaptopReminder = styled.div`
  background: #f0f7f5;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  p {
    margin: 0;
    font-family: ${FONT};
  }

  p:first-child {
    font-weight: 500;
    font-size: 18px;
    line-height: 26px;
    color: #292d3a;
  }

  p:last-child {
    font-size: 16px;
    line-height: 24px;
    color: #3d454f;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: #d1d9d9;
  width: 100%;
`;

const Takeaway = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h3 {
    margin: 0;
    font-family: ${FONT};
    font-weight: 500;
    font-size: 20px;
    line-height: 28px;
    color: #292d3a;
  }

  p {
    margin: 0;
    font-family: ${FONT};
    font-size: 18px;
    line-height: 27px;
    color: #3d454f;
  }
`;

const AgendaSubtitle = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-size: 18px;
  line-height: 27px;
  color: #3d454f;
`;

const AgendaRow = styled.div`
  display: flex;
  gap: 24px;
  padding: 24px 0;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 6px;
  }
`;

const AgendaTime = styled.p`
  margin: 0;
  flex: 0 0 160px;
  font-family: ${FONT};
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  color: #00664f;
`;

const AgendaSessionDetails = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;

  p {
    margin: 0;
    font-family: ${FONT};
  }

  p:first-child {
    font-weight: 500;
    font-size: 20px;
    line-height: 28px;
    color: #292d3a;
  }

  p:last-child {
    font-size: 16px;
    line-height: 24px;
    color: #3d454f;
  }
`;

const VenueImage = styled.div`
  height: 320px;
  width: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const VenueName = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-weight: 500;
  font-size: 24px;
  line-height: 32px;
  color: #292d3a;
`;

const VenueAddress = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-size: 18px;
  line-height: 27px;
  color: #3d454f;
`;

const ContactLink = styled(Link)`
  font-family: ${FONT};
  font-weight: 500;
  font-size: 18px;
  line-height: 27px;
  color: #00664f;
`;

// Dedicated detail-page template for the "HPE AI Developer Day" event
// series (see gatsby-node.js), matching Figma node 3130:661. Every other
// event category keeps using the generic ../templates/event.js template.
function DeveloperDayEventTemplate({ data }) {
  const post = data.markdownRemark;
  const siteMetadata = useSiteMetadata();
  const siteTitle = siteMetadata.title;
  const { excerpt, rawMarkdownBody } = post;
  const {
    title,
    dateStart,
    cityLabel,
    venueName,
    venueAddress,
    image,
    timezone,
  } = post.frontmatter;

  const agenda = parseAgenda(rawMarkdownBody);
  const heroDate = formatHeroDate(dateStart, timezone);
  const agendaDate = formatAgendaDate(dateStart, timezone);
  const venueLine = [venueName, venueAddress].filter(Boolean).join(', ');
  const city = shortCityName(cityLabel);

  return (
    <Layout title={siteTitle} fullWidth>
      <SEO title={title} description={excerpt} />
      <ReusableHeroSection
        image="/img/events/events-hero-bg.jpg"
        title="HPE AI Developer Days"
        alt="HPE AI Developer Days background"
        backgroundPosition="50% 33%"
        showRightMidGradient
        height="auto"
        titleSize="56px"
        eyebrow={
          cityLabel ? `HPE AI Developer Days  /  ${cityLabel}` : null
        }
        logos={[
          {
            src: '/img/events/developer-days/hpe-logo-light.svg',
            alt: 'HPE',
            height: '30px',
          },
          {
            src: '/img/events/developer-days/nvidia-logo.svg',
            alt: 'NVIDIA',
            height: '28px',
          },
        ]}
      >
        <p style={{ margin: 0, fontSize: '22px', lineHeight: '32px' }}>
          Build and deploy real-world generative AI solutions with HPE
          Private Cloud AI and NVIDIA AI Enterprise Software.
        </p>
        <HeroEventDetails style={{ marginTop: '24px' }}>
          {heroDate && <HeroDateLine>{heroDate}</HeroDateLine>}
          {venueLine && <HeroVenueLine>{venueLine}</HeroVenueLine>}
        </HeroEventDetails>
        <div
          style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
            marginTop: '24px',
          }}
        >
          <HeroCtaButton
            to={`/event${post.fields.slug}register/`}
            label="Register"
            plain={false}
            round="full"
            pad={{ horizontal: '36px', vertical: '20px' }}
            alignSelf="start"
          />
          <HeroCtaButton
            to="/events/ai-developer-days/"
            label="Explore upcoming events"
            plain={false}
            round="full"
            pad={{ horizontal: '36px', vertical: '20px' }}
            alignSelf="start"
          />
        </div>
      </ReusableHeroSection>

      <Section>
        <SectionTitle>From AI ambition to real-world results</SectionTitle>
        {OVERVIEW_PARAGRAPHS.map((paragraph) => (
          <BodyText key={paragraph}>{paragraph}</BodyText>
        ))}
        <LaptopReminder>
          <p>Bring your laptop</p>
          <p>
            We&rsquo;ll provide full access to HPE Private Cloud AI during
            the day.
          </p>
        </LaptopReminder>
      </Section>

      <Section background="#f6f8f8">
        <SectionTitle>What you&rsquo;ll gain</SectionTitle>
        {TAKEAWAYS.map((takeaway, index) => (
          <React.Fragment key={takeaway.title}>
            <Takeaway>
              <h3>{takeaway.title}</h3>
              <p>{takeaway.description}</p>
            </Takeaway>
            {index < TAKEAWAYS.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </Section>

      {agenda.length > 0 && (
        <Section style={{ gap: '16px' }}>
          <SectionTitle>Agenda</SectionTitle>
          {(agendaDate || city) && (
            <AgendaSubtitle>
              {[agendaDate, cityLabel].filter(Boolean).join('  \u2022  ')}
            </AgendaSubtitle>
          )}
          <Divider />
          {agenda.map((item, index) => (
            <React.Fragment key={`${item.time}-${item.session}-${index}`}>
              <AgendaRow>
                <AgendaTime>{item.time}</AgendaTime>
                <AgendaSessionDetails>
                  <p>{item.session}</p>
                  <p>{item.detail}</p>
                </AgendaSessionDetails>
              </AgendaRow>
              <Divider />
            </React.Fragment>
          ))}
        </Section>
      )}

      <Section>
        <SectionTitle>{city ? `${city} event` : 'Event details'}</SectionTitle>
        {image && (
          <VenueImage>
            <img src={image} alt="" />
          </VenueImage>
        )}
        {venueName && <VenueName>{venueName}</VenueName>}
        {venueAddress && <VenueAddress>{venueAddress}</VenueAddress>}
        <ContactLink to="/community">Questions? Contact us.</ContactLink>
      </Section>
    </Layout>
  );
}

DeveloperDayEventTemplate.propTypes = {
  data: PropTypes.shape({
    markdownRemark: PropTypes.shape({
      rawMarkdownBody: PropTypes.string.isRequired,
      excerpt: PropTypes.string,
      fields: PropTypes.shape({
        slug: PropTypes.string.isRequired,
      }).isRequired,
      frontmatter: PropTypes.shape({
        title: PropTypes.string,
        dateStart: PropTypes.string,
        dateEnd: PropTypes.string,
        image: PropTypes.string,
        cityLabel: PropTypes.string,
        venueName: PropTypes.string,
        venueAddress: PropTypes.string,
        timezone: PropTypes.string,
      }).isRequired,
    }).isRequired,
  }).isRequired,
};

export default DeveloperDayEventTemplate;

export const pageQuery = graphql`
  query DeveloperDayEventBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      id
      excerpt(pruneLength: 260)
      rawMarkdownBody
      fields {
        slug
      }
      frontmatter {
        title
        dateStart
        dateEnd
        image
        cityLabel
        venueName
        venueAddress
        timezone
      }
    }
  }
`;

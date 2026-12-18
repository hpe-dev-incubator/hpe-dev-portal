import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { graphql, navigate } from 'gatsby';
import styled from 'styled-components';
import axios from 'axios';

import { Layout, Link, SEO } from '../components';
import { FONT } from '../components/BlogListCard';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { formatHeroDate } from '../utils/developerDayContent';

const SIDE_PADDING = 'max(24px, 8.33%, calc((100% - 1600px) / 2))';
const API_BASE = process.env.GATSBY_WORKSHOPCHALLENGE_API_ENDPOINT;

const EventHeader = styled.div`
  background: #1f2b3a;
  padding: 30px ${SIDE_PADDING} 46px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #ffffff;

  p {
    margin: 0;
    font-family: ${FONT};
  }
`;

const Breadcrumb = styled.p`
  font-weight: 500;
  font-size: 14px;
`;

const HeaderTitle = styled.p`
  font-weight: 500;
  font-size: 40px;
  line-height: 52px;
`;

const HeaderContext = styled.p`
  font-size: 18px;
`;

const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 352px;
  gap: 48px;
  padding: 48px ${SIDE_PADDING} 96px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const BackLink = styled(Link)`
  font-family: ${FONT};
  font-weight: 500;
  font-size: 14px;
  color: #006750;
  text-decoration: underline;
`;

const PageHeading = styled.h1`
  margin: 24px 0 0;
  font-family: ${FONT};
  font-weight: 300;
  font-size: 36px;
  color: #232a37;
`;

const Introduction = styled.p`
  margin: 16px 0 0;
  font-family: ${FONT};
  font-size: 18px;
  color: #495362;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 40px;
  max-width: 760px;
`;

const FieldRow = styled.div`
  display: flex;
  gap: 24px;
  flex-wrap: wrap;

  & > * {
    flex: 1 1 340px;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabel = styled.label`
  font-family: ${FONT};
  font-weight: 500;
  font-size: 12px;
  color: #292d3a;
`;

const FieldInput = styled.input`
  min-height: 36px;
  padding: 6px 13px;
  border-radius: 8px;
  border: 1px solid ${(props) => (props.$error ? '#c22625' : '#b1b9be')};
  font-family: ${FONT};
  font-size: 16px;
  color: #292d3a;
  background: #ffffffb8;

  &:focus {
    outline: 2px solid #01a982;
    outline-offset: 1px;
  }
`;

const FieldError = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-size: 13px;
  color: #c22625;
`;

const PrivacyNote = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-size: 15px;
  color: #495362;
`;

const RequiredNote = styled.p`
  margin: 0;
  font-family: ${FONT};
  font-size: 14px;
  color: #495362;
`;

const SubmitButton = styled.button`
  align-self: flex-start;
  min-height: 64px;
  padding: 20px 36px;
  border: none;
  border-radius: 9999px;
  background: #292d3a;
  color: #ffffff;
  font-family: ${FONT};
  font-weight: 500;
  font-size: 20px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled(SubmitButton)`
  background: #292d3a;
`;

const TextLink = styled(Link)`
  font-family: ${FONT};
  font-weight: 500;
  font-size: 16px;
  color: #006750;
`;

const StateHeading = styled.h1`
  margin: 24px 0 0;
  font-family: ${FONT};
  font-weight: 300;
  font-size: 36px;
  color: #232a37;
`;

const StateBody = styled.p`
  margin: 16px 0 0;
  font-family: ${FONT};
  font-size: 18px;
  color: #495362;
  max-width: 650px;
`;

const StateActions = styled.div`
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
`;

const EventSummary = styled.div`
  background: #f1f6f5;
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  p {
    margin: 0;
    font-family: ${FONT};
  }
`;

const SummaryTitle = styled.p`
  font-weight: 500;
  font-size: 22px;
  color: #232a37;
`;

const SummaryEventName = styled.p`
  font-weight: 500;
  font-size: 18px;
  color: #232a37;
`;

const SummaryLine = styled.p`
  font-size: 16px;
  color: #495362;
`;

const FIELDS = [
  { name: 'firstName', label: 'First name', required: true },
  { name: 'lastName', label: 'Last name', required: true },
  { name: 'email', label: 'Email address', required: true, type: 'email' },
  { name: 'company', label: 'Company', required: false },
  { name: 'jobTitle', label: 'Job title', required: false },
  { name: 'country', label: 'Country', required: false },
  {
    name: 'inviteeName',
    label: 'Name of invitee',
    required: false,
    hint: 'If someone from HPE invited you, enter their name.',
  },
  { name: 'city', label: 'City', required: false, hint: 'Your city.' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildIcsHref({ title, description, location, dateStart, dateEnd }) {
  const toIcsDate = (value) =>
    `${new Date(value).toISOString().replace(/[-:]/g, '').split('.')[0]  }Z`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location || ''}`,
    `DTSTART:${toIcsDate(dateStart)}`,
    `DTEND:${toIcsDate(dateEnd || dateStart)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  return `data:text/calendar;charset=utf8,${encodeURIComponent(lines)}`;
}

// post.fields.slug is like "/hpe-ai-developer-day-manila-philippines/";
// the eventSlug stored with each registration is the bare slug used
// elsewhere in the portal (e.g. in content/event file names and URLs).
function shortSlug(slug) {
  return slug.replace(/^\/|\/$/g, '');
}

function DeveloperDayRegisterTemplate({ data }) {
  const post = data.markdownRemark;
  const siteMetadata = useSiteMetadata();
  const siteTitle = siteMetadata.title;
  const { title, dateStart, dateEnd, cityLabel, venueName, venueAddress } =
    post.frontmatter;
  const eventSlug = shortSlug(post.fields.slug);
  const eventDetailPath = `/event${post.fields.slug}`;
  const venueLine = [venueName, venueAddress].filter(Boolean).join(', ');
  const heroDate = formatHeroDate(dateStart);

  const [view, setView] = useState('form');
  const [submitting, setSubmitting] = useState(false);
  const [registration, setRegistration] = useState(null);
  const [errors, setErrors] = useState({});
  const [values, setValues] = useState({});

  const handleChange = (name) => (event) => {
    setValues((prev) => ({ ...prev, [name]: event.target.value }));
  };

  const validate = () => {
    const nextErrors = {};
    FIELDS.forEach((field) => {
      const value = (values[field.name] || '').trim();
      if (field.required && !value) {
        nextErrors[field.name] = 'This field is required.';
      } else if (
        field.type === 'email' &&
        value &&
        !EMAIL_PATTERN.test(value)
      ) {
        nextErrors[field.name] = 'Enter a valid email address.';
      }
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    axios({
      method: 'POST',
      url: `${API_BASE}/api/event-registrations`,
      data: {
        eventSlug,
        eventName: title,
        firstName: values.firstName,
        lastName: values.lastName,
        email: (values.email || '').toLowerCase(),
        company: values.company,
        jobTitle: values.jobTitle,
        country: values.country,
        inviteeName: values.inviteeName,
        city: values.city,
      },
    })
      .then((response) => {
        setRegistration(response.data);
        setView(
          response.status === 202 ? 'already-registered' : 'confirmation',
        );
      })
      .catch(() => {
        setView('submission-error');
      })
      .finally(() => setSubmitting(false));
  };

  const handleCancel = () => {
    if (!registration || !registration.id) return;
    setSubmitting(true);
    axios({
      method: 'PUT',
      url: `${API_BASE}/api/event-registrations/${registration.id}/cancel`,
      data: { email: registration.email },
    })
      .then(() => setView('cancelled'))
      .catch(() => setView('submission-error'))
      .finally(() => setSubmitting(false));
  };

  return (
    <Layout title={siteTitle} fullWidth>
      <SEO title={`Register - ${title}`} />
      <EventHeader>
        <Breadcrumb>HPE AI Developer Days / Registration</Breadcrumb>
        <HeaderTitle>HPE AI Developer Days</HeaderTitle>
        <HeaderContext>Workshop registration</HeaderContext>
      </EventHeader>
      <Body>
        <div>
          <BackLink to={eventDetailPath}>Back to event details</BackLink>

          {view === 'form' && (
            <>
              <PageHeading>Register for this workshop</PageHeading>
              <Introduction>
                Complete the fields below to reserve your place.
              </Introduction>
              <Form onSubmit={handleSubmit} noValidate>
                <FieldRow>
                  {FIELDS.slice(0, 2).map((field) => (
                    <Field key={field.name}>
                      <FieldLabel htmlFor={field.name}>
                        {field.label}
                        {field.required && ' *'}
                      </FieldLabel>
                      <FieldInput
                        id={field.name}
                        type="text"
                        $error={!!errors[field.name]}
                        value={values[field.name] || ''}
                        onChange={handleChange(field.name)}
                      />
                      {errors[field.name] && (
                        <FieldError>{errors[field.name]}</FieldError>
                      )}
                    </Field>
                  ))}
                </FieldRow>
                <FieldRow>
                  {FIELDS.slice(2).map((field) => (
                    <Field key={field.name}>
                      <FieldLabel htmlFor={field.name}>
                        {field.label}
                        {field.required && ' *'}
                      </FieldLabel>
                      <FieldInput
                        id={field.name}
                        type={field.type || 'text'}
                        $error={!!errors[field.name]}
                        value={values[field.name] || ''}
                        onChange={handleChange(field.name)}
                      />
                      {field.hint && !errors[field.name] && (
                        <RequiredNote>{field.hint}</RequiredNote>
                      )}
                      {errors[field.name] && (
                        <FieldError>{errors[field.name]}</FieldError>
                      )}
                    </Field>
                  ))}
                </FieldRow>
                <PrivacyNote>
                  Your information will be used to manage this event. Read
                  the{' '}
                  <a
                    href="https://www.hpe.com/us/en/legal/privacy.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    HPE Privacy Statement
                  </a>
                  .
                </PrivacyNote>
                <SubmitButton type="submit" disabled={submitting}>
                  {submitting ? 'Registering…' : 'Register'}
                </SubmitButton>
                <RequiredNote>* Required fields</RequiredNote>
              </Form>
            </>
          )}

          {view === 'confirmation' && (
            <>
              <StateHeading>You&rsquo;re registered</StateHeading>
              <StateBody>Your registration is confirmed.</StateBody>
              <StateBody>
                A confirmation will be sent to the email address you
                provided, with your event details.
              </StateBody>
              <StateActions>
                <SecondaryButton
                  as="a"
                  href={buildIcsHref({
                    title,
                    description: venueLine,
                    location: venueLine,
                    dateStart,
                    dateEnd,
                  })}
                  download={`${eventSlug}.ics`}
                >
                  Add to calendar
                </SecondaryButton>
                <TextLink to={eventDetailPath}>
                  Return to event details
                </TextLink>
                <TextLink
                  as="button"
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                  onClick={() => setView('manage')}
                >
                  Manage or cancel registration
                </TextLink>
              </StateActions>
            </>
          )}

          {view === 'manage' && (
            <>
              <StateHeading>Manage your registration</StateHeading>
              <StateBody>
                Cancelling will release your place for this workshop.
              </StateBody>
              <StateActions>
                <SubmitButton
                  type="button"
                  disabled={submitting}
                  onClick={handleCancel}
                >
                  {submitting ? 'Cancelling…' : 'Cancel registration'}
                </SubmitButton>
                <TextLink
                  as="button"
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                  }}
                  onClick={() => setView('confirmation')}
                >
                  Keep my registration
                </TextLink>
              </StateActions>
            </>
          )}

          {view === 'cancelled' && (
            <>
              <StateHeading>Your registration is cancelled</StateHeading>
              <StateBody>
                Your place for this workshop has been released.
              </StateBody>
              <StateActions>
                <SecondaryButton
                  as="a"
                  href={eventDetailPath}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(eventDetailPath);
                  }}
                >
                  View event details
                </SecondaryButton>
              </StateActions>
            </>
          )}

          {view === 'already-registered' && (
            <>
              <StateHeading>You&rsquo;re already registered</StateHeading>
              <StateBody>
                This email address is already registered for this workshop.
              </StateBody>
              <StateBody>
                Check your inbox for your confirmation, or contact the event
                team for help.
              </StateBody>
              <StateActions>
                <SecondaryButton as="a" href="/community">
                  Contact event team
                </SecondaryButton>
                <TextLink
                  as="button"
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                  }}
                  onClick={() => setView('form')}
                >
                  Use a different email address
                </TextLink>
              </StateActions>
            </>
          )}

          {view === 'submission-error' && (
            <>
              <StateHeading>
                We couldn&rsquo;t complete your registration
              </StateHeading>
              <StateBody>
                Your registration was not submitted. Try again or contact the
                event team.
              </StateBody>
              <StateBody>Please review your details and try again.</StateBody>
              <StateActions>
                <SubmitButton type="button" onClick={() => setView('form')}>
                  Try again
                </SubmitButton>
                <TextLink to="/community">Contact event team</TextLink>
              </StateActions>
            </>
          )}
        </div>

        <EventSummary>
          <SummaryTitle>Event details</SummaryTitle>
          <SummaryEventName>{title}</SummaryEventName>
          {cityLabel && <SummaryLine>{cityLabel}</SummaryLine>}
          {heroDate && <SummaryLine>{heroDate}</SummaryLine>}
          {venueLine && <SummaryLine>{venueLine}</SummaryLine>}
        </EventSummary>
      </Body>
    </Layout>
  );
}

DeveloperDayRegisterTemplate.propTypes = {
  data: PropTypes.shape({
    markdownRemark: PropTypes.shape({
      fields: PropTypes.shape({
        slug: PropTypes.string.isRequired,
      }).isRequired,
      frontmatter: PropTypes.shape({
        title: PropTypes.string,
        dateStart: PropTypes.string,
        dateEnd: PropTypes.string,
        cityLabel: PropTypes.string,
        venueName: PropTypes.string,
        venueAddress: PropTypes.string,
      }).isRequired,
    }).isRequired,
  }).isRequired,
};

export default DeveloperDayRegisterTemplate;

export const pageQuery = graphql`
  query DeveloperDayRegisterBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      id
      fields {
        slug
      }
      frontmatter {
        title
        dateStart
        dateEnd
        cityLabel
        venueName
        venueAddress
      }
    }
  }
`;

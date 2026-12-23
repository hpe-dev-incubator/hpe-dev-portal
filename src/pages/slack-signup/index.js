import React, { useState, useContext } from 'react';
import Swal from 'sweetalert2';
import { Button, TextInput } from 'grommet';
import PropTypes from 'prop-types';
import { graphql } from 'gatsby';
import styled from 'styled-components';
import { Layout, SEO } from '../../components';
import {
  SignupSection,
  SignupGrid,
  SignupIntro,
  SignupEyebrow,
  SignupHeading,
  SignupForm,
} from '../../components/SignupPage/styles';
import { AppContext } from '../../providers/AppProvider';

const SlackForm = styled(SignupForm)`
  max-width: 520px;

  form {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  label {
    display: block;
    margin-bottom: 4px;
  }

  form > div {
    width: 100%;
  }
`;

const SlackVisual = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
`;

const CommunityPhoto = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 464 / 310;
  object-fit: cover;
`;

const SlackIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: #292d3a;
  font-size: 18px;
  font-weight: 500;

  img {
    width: 40px;
    height: 40px;
    flex: none;
  }
`;

const CommunityStats = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;

  li {
    padding: 20px 24px;
    background: #f7f7f7;
    color: #292d3a;
    font-size: 18px;
    line-height: 26px;
    font-weight: 500;
  }

  @media (max-width: 767px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-top: 32px;
  }
`;

export default function Slacksignup() {
  const slackInviteApi = `${process.env.GATSBY_WORKSHOPCHALLENGE_API_ENDPOINT}/api/slack/invite`;
  const { user: userDetails } = useContext(AppContext);
  const [email, setEmail] = useState(userDetails?.email || '');

  const onsubmit = async (evt) => {
    evt.preventDefault();

    if (!email) {
      Swal.fire({
        html: `Failed! your email is required.`,
        icon: 'info',
      });
      return;
    }

    try {
      const response = await fetch(slackInviteApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const res = await response.json();

      if (response.ok) {
        Swal.fire({
          title: 'Success!',
          html: `Please check <b>${email}</b> for an invite from Slack.`,
          icon: 'success',
        });
      } else {
        const { error } = res;

        let htmlContent = '';
        if (error === 'already_invited' || error === 'already_in_team') {
          htmlContent = `It looks like you're already a member. Visit <a href="https://hpedev.slack.com" target="_blank"><b>HPE Developer Community</b></a> on Slack.`;
        } else if (error === 'already_in_team_invited_user') {
          htmlContent = `An invite was already sent to <b>${email}</b>. Please check your inbox.<br>Visit <a href="https://developer.hpe.com/" target="_blank">HPE Developer Community</a>.`;
        } else if (error === 'invalid_email') {
          htmlContent = 'The email you entered is invalid.';
        } else {
          htmlContent =
            error || 'Something went wrong. Please try again later.';
        }

        Swal.fire({
          title: 'Slack Invite Info',
          html: htmlContent,
          icon: 'info',
        });
      }
    } catch (err) {
      Swal.fire({
        title: 'Error!',
        html: err.message || 'Unknown error occurred.',
        icon: 'error',
      });
    } finally {
      setTimeout(() => {
        setEmail('');
      }, 2500);
    }
  };
  const handleChange = (event) => {
    setEmail(event.target.value);
  };
  return (
    <Layout fullWidth>
      <SEO title="Slack-signup" />
      <SignupSection>
        <SignupGrid>
          <SignupIntro>
            <SignupEyebrow>Sign up for</SignupEyebrow>
            <SignupHeading>HPE Developer Community Slack</SignupHeading>
            <p>
              <strong>
                Unlock your developer potential with the HPE Developer Community
                Slack!
              </strong>
            </p>
            <p>
              Join a vibrant, dynamic space where innovation, collaboration, and
              learning thrive! The HPE Developer Community Slack workspace is
              your go-to hub for connecting with fellow developers, sharing
              ideas, and staying ahead of the latest technologies.
            </p>
            <p>
              Don’t miss out on the power of community. Get involved today and
              elevate your development journey!
            </p>
            <SlackForm>
              <form id="join-form" onSubmit={onsubmit}>
                <div>
                  <label htmlFor="slack-email">Email *</label>
                  <TextInput
                    id="slack-email"
                    type="email"
                    placeholder="example@my.com"
                    value={email}
                    name="email"
                    autoComplete="email"
                    onChange={handleChange}
                    required
                  />
                </div>
                <Button
                  label="Join us on Slack"
                  primary
                  size="large"
                  type="submit"
                />
              </form>
            </SlackForm>
          </SignupIntro>
          <SlackVisual>
            <CommunityPhoto
              src="/images/hero-pic2.png"
              alt="Developers working together at their computers"
            />
            <SlackIdentity>
              <img src="/img/community/slack.svg" alt="" />
              <span>HPE Developer Community on Slack</span>
            </SlackIdentity>
          </SlackVisual>
        </SignupGrid>
        <CommunityStats aria-label="Community at a glance">
          <li>50+ Channels</li>
          <li>Over 9,000 members</li>
          <li>8 Years+ Community</li>
        </CommunityStats>
      </SignupSection>
    </Layout>
  );
}

Slacksignup.propTypes = {
  data: PropTypes.shape({
    site: PropTypes.shape({
      siteMetadata: PropTypes.shape({
        title: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
    markdownRemark: PropTypes.shape({
      frontmatter: PropTypes.shape({
        title: PropTypes.string.isRequired,
        image: PropTypes.string,
      }).isRequired,
      rawMarkdownBody: PropTypes.string,
    }).isRequired,
  }),
};
export const slack = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
    markdownRemark(fields: { slug: { eq: "/" } }) {
      excerpt
      frontmatter {
        title
        image
      }
      rawMarkdownBody
    }
  }
`;

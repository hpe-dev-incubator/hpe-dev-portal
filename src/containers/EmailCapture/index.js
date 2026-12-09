import React, { useState, useContext, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Heading,
  Anchor,
  Text,
  Form,
  FormField,
  TextInput,
  Button,
  Paragraph,
} from 'grommet';

import { Link } from '../../components';
import {
  SignupEyebrow,
  SignupForm,
  SignupGrid,
  SignupHeading,
  SignupIntro,
} from '../../components/SignupPage/styles';
import { AppContext } from '../../providers/AppProvider';

const emailValidation = [
  {
    regexp: new RegExp('[^@ \\t\\r\\n]+@'),
    message: 'Enter a valid email address.',
    status: 'error',
  },
  {
    regexp: new RegExp('[^@ \\t\\r\\n]+@[^@ \\t\\r\\n]+\\.[^@ \\t\\r\\n]+'),
    message: 'Enter a valid email address.',
    status: 'error',
  },
  {
    regexp: new RegExp('[^@ \\t\\r\\n]+@[^@ \\t\\r\\n]+\\.[^@ \\t\\r\\n]+'),
    message: 'Enter a valid email address.',
    status: 'error',
  },
];

export const EmailCapture = ({
  children,
  heading,
  bodyCopy1,
  bodyCopy2,
  signup,
}) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { user: userDetails } = useContext(AppContext);
  const [formData, setFormData] = useState({
    email: userDetails?.email || '',
  });

  useEffect(() => {
    if (userDetails?.email) {
      setFormData((prevFormData) => ({
        ...prevFormData,
        email: userDetails.email,
      }));
    }
  }, [userDetails?.email]);

  const onSubmit = () => {
    if (loading) return;
    setErrorMsg('');
    setSuccess(false);
    setLoading(true);
    const { email } = formData;
    const listId = 14530343;
    return fetch(process.env.GATSBY_NEWSLETTER_API, {
      method: 'POST',
      headers: new Headers({
        'content-type': 'application/json',
      }),
      body: JSON.stringify({ email, listId }),
      json: true,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Newsletter subscription request failed.');
        }
        return res.json();
      })
      .then((res) => {
        if (res.error_count !== 0) {
          setErrorMsg('There was an error processing your request.');
        } else if (res.new_count === 1) {
          setSuccess(true);
        } else if (res.new_count === 0) {
          setErrorMsg('You have already signed up for our newsletter.');
        } else {
          setErrorMsg('There was an error processing your request.');
        }
      })
      .catch((err) => {
        console.error(err);
        setErrorMsg('There was an error processing your request.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const resetForm = () => {
    setFormData({
      email: '',
    });
    setSuccess(false);
  };

  const introduction =
    !children &&
    (signup ? (
      <SignupIntro>
        <SignupEyebrow>HPE Developer Community</SignupEyebrow>
        <SignupHeading>{heading}</SignupHeading>
        <p>{bodyCopy1}</p>
      </SignupIntro>
    ) : (
      <Box>
        <Box size="large">
          <Heading margin="none">{heading}</Heading>
        </Box>
        <Box>
          <Paragraph margin="none">{bodyCopy1}</Paragraph>
          {bodyCopy2 && (
            <Text>
              Sign up for the HPE Developer Newsletter or visit the{' '}
              <Link to="/newsletter-archive">Newsletter Archive</Link> to see
              past content.
            </Text>
          )}
        </Box>
      </Box>
    ));

  const form = (
    <>
      <Form
        validate="blur"
        value={formData}
        onChange={setFormData}
        onSubmit={() => onSubmit()}
      >
        <FormField
          name="email"
          className={signup ? 'signup-field' : undefined}
          htmlFor={signup ? 'newsletter-signup-email' : undefined}
          label={signup ? 'Email Address *' : 'Email Address'}
          required
          width={signup ? undefined : 'medium'}
          validate={emailValidation}
        >
          <TextInput
            id={signup ? 'newsletter-signup-email' : undefined}
            type={signup ? 'email' : undefined}
            autoComplete="email"
            placeholder="example@my.com"
            name="email"
            required={signup}
          />
        </FormField>
        <Box margin={{ top: 'medium' }} gap="medium">
          <Paragraph
            className={signup ? 'signup-legal' : undefined}
            margin="none"
          >
            By clicking on “Subscribe Now”, I agree to HPE sending me
            personalized email communication about HPE and select HPE-Partner
            products, services, offers and events. I understand that my email
            address will be used in accordance with{' '}
            <Anchor
              label="HPE Privacy Statement"
              href="https://www.hpe.com/us/en/legal/privacy.html"
              target="_blank"
              rel="noreferrer noopener"
            />
            . You may unsubscribe from receiving HPE and HPE-Partner news and
            offers at any time by clicking on the Unsubscribe button at the
            bottom of the newsletter.
          </Paragraph>
          <Button
            alignSelf="start"
            label="Subscribe Now"
            primary
            size={signup ? 'large' : undefined}
            type="submit"
            aria-disabled={loading}
          />
          <Paragraph
            className={signup ? 'signup-legal' : undefined}
            margin="none"
          >
            For more information on how HPE manages, uses, and protects your
            personal data please refer to{' '}
            <Anchor
              label="HPE Privacy Statement"
              href="https://www.hpe.com/us/en/legal/privacy.html"
              target="_blank"
              rel="noreferrer noopener"
            />
            .
          </Paragraph>
          {errorMsg && (
            <Text color="status-critical" role="alert">
              {errorMsg}
            </Text>
          )}
        </Box>
      </Form>
      <Box role="status">
        {loading && <Text>Loading...</Text>}
        {success && <Text>Thanks! You are subscribed to the newsletter.</Text>}
      </Box>
      {success && (
        <Box>
          <Text>
            <Anchor onClick={resetForm}>Reset entry form</Anchor>
          </Text>
        </Box>
      )}
    </>
  );

  if (signup) {
    return (
      <SignupGrid $newsletter>
        {introduction}
        <SignupForm>{form}</SignupForm>
      </SignupGrid>
    );
  }

  return (
    <Box align="start" gap="medium">
      {introduction}
      <Box>{form}</Box>
    </Box>
  );
};

EmailCapture.defaultProps = {
  heading: 'HPE Developer Newsletter',
  bodyCopy1: 'Stay in the loop.',
};

EmailCapture.propTypes = {
  children: PropTypes.node,
  heading: PropTypes.string,
  bodyCopy1: PropTypes.string,
  bodyCopy2: PropTypes.bool,
  signup: PropTypes.bool,
};

export default EmailCapture;

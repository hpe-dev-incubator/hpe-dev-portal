import React from 'react';
import PropTypes from 'prop-types';
import { Box, Text, Card as GrommetCard, CardHeader, Image } from 'grommet';
import { Link as GatsbyLink, navigate } from 'gatsby';
import { Star } from 'grommet-icons';
import styled from 'styled-components';

const dateFormat = Intl.DateTimeFormat('default', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

const SignupCard = styled(GatsbyLink)`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 24px;
  border: 1px solid #d1d9d9;
  background: #fff;
  color: #3e4550;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid #006750;
    outline-offset: 3px;
  }

  time {
    color: #292d3a;
    font-size: 14px;
    line-height: 22px;
    font-weight: 500;
  }

  h3 {
    margin: 0;
    color: #292d3a;
    font-size: 24px;
    line-height: 32px;
    font-weight: 500;
  }

  p {
    margin: 0;
    font-size: 20px;
    line-height: 30px;
  }

  span {
    color: #006750;
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    text-decoration: underline;
  }
`;

const NewsletterCard = ({
  image,
  title,
  link,
  description,
  category,
  stars,
  date,
  monthly,
  newsletter,
  index,
  signup,
}) =>
  signup ? (
    <SignupCard
      to={link}
      aria-label={`Read newsletter: ${title}`}
      onClick={() => {
        localStorage.setItem(
          'newsletterData',
          JSON.stringify({ index, position: window.scrollY }),
        );
      }}
    >
      <time dateTime={date}>
        {dateFormat.format(new Date(date))} · Monthly #{monthly}
      </time>
      <h3>{title}</h3>
      <p>{description}</p>
      <span aria-hidden="true">Read newsletter →</span>
    </SignupCard>
  ) : (
    <GrommetCard
      pad="large"
      elevation="medium"
      onClick={
        link
          ? (e) => {
              navigate(link);
              localStorage.setItem(
                'newsletterData',
                JSON.stringify({
                  index,
                  position: e.nativeEvent.pageY - e.nativeEvent.clientY,
                }),
              );
            }
          : undefined
      }
    >
      <CardHeader justify="between" pad={{ top: 'none', bottom: 'medium' }}>
        {date && (
          <Text weight="bold">{`${dateFormat.format(new Date(date))}`}</Text>
        )}
        {
          <Text color="text-weak">
            {newsletter ? `Monthly #${monthly}` : category}
          </Text>
        }
      </CardHeader>
      <Box gap="small" direction="row-responsive" wrap>
        <Box alignSelf="center">
          {image && (
            <Image
              width="216px"
              height="216px"
              fit="contain"
              src={image}
              alt="opensource logo"
            />
          )}
          {stars && (
            <Box direction="row" gap="xsmall" pad={{ top: 'xsmall' }}>
              <Star color="yellow" />
              <Text size="large" weight="bold">
                123
              </Text>
            </Box>
          )}
        </Box>
        <Box alignSelf="center">
          <Text size="large" weight="bold">
            {title}
          </Text>
          <Text margin="none" size="large">
            {!newsletter ? description.substring(0, 200) : description}
          </Text>
        </Box>
      </Box>
    </GrommetCard>
  );

NewsletterCard.propTypes = {
  image: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  link: PropTypes.string,
  category: PropTypes.string,
  date: PropTypes.string,
  stars: PropTypes.bool,
  monthly: PropTypes.number,
  newsletter: PropTypes.bool,
  index: PropTypes.number,
  signup: PropTypes.bool,
};

export default NewsletterCard;

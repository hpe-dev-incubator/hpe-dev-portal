import { Box, Heading } from 'grommet';
import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { ButtonLink } from '../Link';

const HeroInner = styled(Box)`
  padding: 96px max(160px, calc((100% - 1600px) / 2));

  @media (max-width: 768px) {
    padding-left: 32px;
    padding-right: 32px;
  }
`;

const HeroTitle = styled(Heading)`
  font-size: ${(props) => props.$titleSize || '72px'};

  @media (max-width: 768px) {
    font-size: clamp(40px, 8vw, ${(props) => props.$titleSize || '72px'});
  }
`;

const HeroEyebrow = styled.p`
  margin: 0;
  font-family: 'HPE Graphik', 'Metric', Arial, sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 22px;
  color: #ffffff;
`;

// Pill-shaped CTA button matching the primary hero buttons used on the
// Home page (HeroBannerSection) and product pages, kept here so any page
// built on ReusableHeroSection gets a visually consistent CTA for free.
export const HeroCtaButton = styled(ButtonLink)`
  min-height: 64px;
  border-radius: 9999px;
  background: #ffffff;
  color: #292d3a;
  text-decoration: none;
  transition:
    background-color 0.2s,
    color 0.2s,
    opacity 0.2s;

  &:hover {
    opacity: 0.9;
    background: #ffffff;
    color: #292d3a;
    text-decoration: none;
  }
`;

const ReusableHeroSection = ({
  title,
  children,
  image,
  alt,
  backgroundPosition,
  showRightMidGradient,
  height,
  overlayGradient,
  logos,
  eyebrow,
  titleSize,
}) => {
  return (
    <Box
      fill="horizontal"
      height={height}
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition,
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        width: '100%',
      }}
    >
      {/* Gradient Overlay */}
      <Box
        fill
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          background: overlayGradient,
          pointerEvents: 'none',
        }}
      />

      {showRightMidGradient && (
        <Box
          fill
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              'linear-gradient(270deg, rgba(41, 45, 58, 0.62) 0%, rgba(41, 45, 58, 0.34) 28%, rgba(41, 45, 58, 0.12) 44%, rgba(41, 45, 58, 0) 50%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Content */}
      <HeroInner
        fill="horizontal"
        height="100%"
        align="start"
        justify="center"
        direction="column"
        style={{
          position: 'relative',
          zIndex: 1,
          boxSizing: 'border-box',
          minWidth: 0,
        }}
      >
        <Box
          gap="36px"
          width="100%"
          style={{ maxWidth: '1152px' }}
          direction="column"
        >
          {logos && logos.length > 0 && (
            <Box direction="row" gap="36px" align="center">
              {logos.map((logo) => (
                <img
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  height={logo.height || '30px'}
                  style={{ display: 'block' }}
                />
              ))}
            </Box>
          )}
          {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
          <HeroTitle
            level="1"
            margin="0"
            color="white"
            $titleSize={titleSize}
            style={{
              fontFamily: "'HPE Graphik', 'Metric', Arial, sans-serif",
              fontWeight: 500,
              lineHeight: 'normal',
              letterSpacing: '-1.04px',
            }}
          >
            {title}
          </HeroTitle>
          <Box
            style={{
              fontFamily: "'HPE Graphik', 'Metric', Arial, sans-serif",
              fontWeight: 400,
              fontStyle: 'normal',
              fontSize: '32px',
              lineHeight: '43px',
              letterSpacing: '-0.2px',
              verticalAlign: 'middle',
              color: '#e6e8e9',
            }}
          >
            {children}
          </Box>
        </Box>
      </HeroInner>
    </Box>
  );
};

ReusableHeroSection.propTypes = {
  image: PropTypes.string,
  title: PropTypes.string,
  children: PropTypes.node,
  alt: PropTypes.string,
  backgroundPosition: PropTypes.string,
  showRightMidGradient: PropTypes.bool,
  height: PropTypes.string,
  overlayGradient: PropTypes.string,
  logos: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      alt: PropTypes.string,
      height: PropTypes.string,
    }),
  ),
  eyebrow: PropTypes.node,
  titleSize: PropTypes.string,
};

ReusableHeroSection.defaultProps = {
  image: null,
  title: '',
  children: null,
  alt: '',
  backgroundPosition: 'center',
  showRightMidGradient: false,
  height: '583px',
  overlayGradient:
    'linear-gradient(-42.143deg, rgba(41, 45, 58, 0.75) 10.197%, rgb(41, 45, 58) 89.615%)',
  logos: null,
  eyebrow: null,
  titleSize: null,
};

export default ReusableHeroSection;

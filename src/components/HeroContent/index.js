import styled from 'styled-components';
import { Box } from 'grommet';

// Aligns page content below a full-width ReusableHeroSection with the hero's left/right edges.
const HeroContent = styled(Box)`
  padding: 64px max(160px, calc((100% - 1600px) / 2));
  min-width: 0;

  @media (max-width: 768px) {
    padding-left: 32px;
    padding-right: 32px;
  }
`;

export default HeroContent;

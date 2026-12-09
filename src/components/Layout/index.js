import { Box, Grommet, Main } from 'grommet';
import React from 'react';
import PropTypes from 'prop-types';
import styled, { css } from 'styled-components';
import theme from './theme';
import './reset.css';

const PageMain = styled(Main)`
  min-width: 0;

  ${({ $fullWidth }) =>
    !$fullWidth &&
    css`
      @media (max-width: 768px) {
        padding-left: 32px;
        padding-right: 32px;

        & > * {
          margin-left: 0;
          margin-right: 0;
          padding-left: 0;
          padding-right: 0;
        }
      }
    `}
`;

const Layout = ({ children, fullWidth = false }) => {
  return (
    <Grommet theme={theme}>
      <Box direction="row" justify={fullWidth ? undefined : 'center'}>
        <Box
          basis={fullWidth ? undefined : 'xxlarge'}
          flex="shrink"
          fill={fullWidth ? 'horizontal' : undefined}
        >
          <PageMain
            $fullWidth={fullWidth}
            flex={false}
            fill={undefined}
            overflow="visible"
          >
            {children}
          </PageMain>
        </Box>
      </Box>
    </Grommet>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  fullWidth: PropTypes.bool,
};

export default Layout;

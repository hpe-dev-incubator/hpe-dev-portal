import React from 'react';
import { Grommet } from 'grommet';
import { deepMerge } from 'grommet/utils';
import PropTypes from 'prop-types';
import { hpeTheme } from '../../Layout/theme';

const customHpe = deepMerge(hpeTheme, {
  global: {
    breakpoints: {
      small: {
        value: 900,
      },
    },
  },
});

const GrommetThemeWrapper = ({ children }) => {
  return (
    <Grommet
      className="Test-abc-123"
      theme={customHpe}
      themeMode="dark"
      background="#151d29"
      style={{ overflowX: 'hidden' }}
    >
      {children}
    </Grommet>
  );
};

GrommetThemeWrapper.propTypes = {
  children: PropTypes.node.isRequired,
};

export default GrommetThemeWrapper;

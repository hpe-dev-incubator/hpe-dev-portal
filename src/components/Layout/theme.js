import { hpe } from 'grommet-theme-hpe';
import { deepMerge } from 'grommet/utils';

export const paragraphStyles = {
  fontSize: '20px',
  lineHeight: '30px',
};

export const hpeTheme = deepMerge(hpe, {
  paragraph: {
    medium: {
      size: paragraphStyles.fontSize,
      height: paragraphStyles.lineHeight,
    },
  },
});

const theme = deepMerge(hpeTheme, {
  global: {
    // Prefer new brand font while preserving existing HPE Metric fallback.
    font: {
      family: "'HPE Graphik', 'Metric', Arial, sans-serif",
    },
  },
});

export default theme;

import { deepMerge } from 'grommet/utils';
import { hpeTheme } from '../Layout/theme';

const theme = deepMerge(hpeTheme, {
  global: {
    font: {
      family: 'HPE Graphik, Metric, sans-serif',
    },
  },
});

export default theme;

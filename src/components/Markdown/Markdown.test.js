import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Grommet, Paragraph } from 'grommet';
import { ServerStyleSheet } from 'styled-components';
import { GrommetMarkdown } from './Markdown';
import { agendaTableOverrides } from '../AgendaTable';
import Markdown from './index';
import theme, { hpeTheme } from '../Layout/theme';
import sidebarTheme from '../LayoutSideBar/theme';

jest.mock('react-syntax-highlighter', () => ({ Prism: 'pre' }));

const renderMarkdown = (content, options) =>
  renderToStaticMarkup(
    <Grommet>
      <GrommetMarkdown options={options}>{content}</GrommetMarkdown>
    </Grommet>,
  );

describe('Markdown tables', () => {
  it.each([undefined, { overrides: agendaTableOverrides }])(
    'keeps markdown tables semantic and keyboard-scrollable with overrides %s',
    (options) => {
      const html = renderMarkdown(
        '| Date | Title |\n| --- | --- |\n| Today | Talk |',
        options,
      );
      expect(html).toMatch(
        /role="region" aria-label="Scrollable table" tabindex="0"/,
      );
      expect(html.match(/<th[^>]*scope="col"/g)).toHaveLength(2);
      expect(html).toMatch(/<td[^>]*>Today<\/td>/);
    },
  );

  it('preserves explicit header scope in HTML tables', () => {
    const html = renderMarkdown(
      '<table><tbody><tr><th scope="row">Name</th>' +
        '<td>Value</td></tr></tbody></table>',
    );
    expect(html).toMatch(/<th[^>]*scope="row"/);
  });
});

describe('Paragraph typography', () => {
  it.each([theme, sidebarTheme, hpeTheme])(
    'uses the shared default while retaining explicitly sized paragraphs',
    (paragraphTheme) => {
      const sheet = new ServerStyleSheet();
      const html = renderToStaticMarkup(
        sheet.collectStyles(
          <Grommet theme={paragraphTheme}>
            <Paragraph>Default paragraph</Paragraph>
            <Paragraph size="large">Large paragraph</Paragraph>
            <Markdown>{'Markdown paragraph\n\nAnother paragraph'}</Markdown>
          </Grommet>,
        ),
      );
      const styles = sheet.getStyleTags();
      sheet.seal();
      const classes = [...html.matchAll(/<p class="[^"]* ([^" ]+)"/g)].map(
        (match) => match[1],
      );

      expect(styles).toMatch(
        new RegExp(`\\.${classes[0]}\\{[^}]*font-size:20px;line-height:30px;`),
      );
      expect(styles).toMatch(
        new RegExp(`\\.${classes[1]}\\{[^}]*font-size:22px;line-height:28px;`),
      );
      expect(html).toMatch(
        /style="font-size:20px;line-height:30px;[^"]*"[^>]*>Markdown paragraph/,
      );
    },
  );
});

import React from 'react';
import { act, create } from 'react-test-renderer';
import NewsletterSignup from './index';

jest.mock('gatsby', () => ({
  graphql: () => '',
  navigate: jest.fn(),
}));
jest.mock('grommet', () => ({
  Tabs: ({ children, onKeyDown }) => (
    <div role="tablist" onKeyDown={onKeyDown}>
      {children}
    </div>
  ),
  Tab: ({ title, tabIndex }) => (
    <button role="tab" tabIndex={tabIndex} type="button">
      {title}
    </button>
  ),
}));
jest.mock('../../components', () => ({
  Layout: ({ children }) => <main>{children}</main>,
  SEO: () => null,
  NewsletterCard: () => null,
}));
jest.mock('../../containers', () => ({ EmailCapture: () => null }));
jest.mock('../../hooks/use-site-metadata', () => ({
  useSiteMetadata: () => ({ title: 'Test' }),
}));

describe('newsletter archive keyboard navigation', () => {
  beforeEach(() => {
    global.localStorage = { getItem: jest.fn(() => null) };
  });

  afterEach(() => {
    delete global.localStorage;
  });

  it('moves focus and selection with arrows, Home and End', () => {
    const data = {
      allMarkdownRemark: {
        group: [
          { fieldValue: '2025', edges: [] },
          { fieldValue: '2026', edges: [] },
          { fieldValue: '2024', edges: [] },
        ],
      },
    };
    let tree;
    act(() => {
      tree = create(<NewsletterSignup data={data} location={{}} />);
    });
    const tablist = tree.root.findByProps({ role: 'tablist' });
    const tabs = Array.from({ length: 3 }, () => ({
      focus: jest.fn(),
      getAttribute: () => 'tab',
    }));
    const keyDown = (key, target) => {
      const preventDefault = jest.fn();
      act(() => {
        tablist.props.onKeyDown({
          key,
          target: tabs[target],
          currentTarget: { querySelectorAll: () => tabs },
          preventDefault,
        });
      });
      expect(preventDefault).toHaveBeenCalled();
    };

    keyDown('ArrowLeft', 0);
    expect(tabs[2].focus).toHaveBeenCalledTimes(1);
    expect(tree.root.findAllByProps({ role: 'tab' })[2].props.tabIndex).toBe(0);
    keyDown('Home', 2);
    expect(tabs[0].focus).toHaveBeenCalledTimes(1);
    keyDown('ArrowRight', 0);
    expect(tabs[1].focus).toHaveBeenCalledTimes(1);
    keyDown('End', 1);
    expect(tabs[2].focus).toHaveBeenCalledTimes(2);
  });
});

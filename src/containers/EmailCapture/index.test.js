import React from 'react';
import { act, create } from 'react-test-renderer';
import { EmailCapture } from './index';

jest.mock('grommet', () => {
  const React = require('react');
  const element =
    (tag) =>
    ({ children, ...props }) =>
      React.createElement(tag, props, children);
  return {
    Box: element('div'),
    Heading: element('h2'),
    Anchor: element('a'),
    Text: element('span'),
    Form: element('form'),
    FormField: element('div'),
    TextInput: element('input'),
    Button: element('button'),
    Paragraph: element('p'),
  };
});
jest.mock('../../components', () => ({ Link: () => null }));
jest.mock('../../providers/AppProvider', () => ({
  AppContext: require('react').createContext({
    user: { email: 'prefilled@example.com' },
  }),
}));

describe('newsletter signup', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    delete global.fetch;
  });

  it('prevents duplicate submissions while loading and announces success', async () => {
    let resolveRequest;
    global.fetch = jest.fn(
      () => new Promise((resolve) => (resolveRequest = resolve)),
    );
    let tree;
    act(() => {
      tree = create(<EmailCapture signup />);
    });
    const form = tree.root.findByType('form');
    await act(async () => {
      form.props.onSubmit();
    });
    expect(JSON.parse(global.fetch.mock.calls[0][1].body).email).toBe(
      'prefilled@example.com',
    );
    expect(tree.root.findByType('button').props['aria-disabled']).toBe(true);
    await act(async () => {
      form.props.onSubmit();
    });
    expect(global.fetch).toHaveBeenCalledTimes(1);
    await act(async () => {
      resolveRequest({
        ok: true,
        json: async () => ({ error_count: 0, new_count: 1 }),
      });
    });
    expect(
      tree.root.findByProps({ role: 'status' }).findByType('span').children,
    ).toEqual(['Thanks! You are subscribed to the newsletter.']);
  });

  it('shows an error when the request fails', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('Network failed'));
    jest.spyOn(console, 'error').mockImplementation(() => {});
    let tree;
    act(() => {
      tree = create(<EmailCapture signup />);
    });
    await act(async () => {
      await tree.root.findByType('form').props.onSubmit();
    });
    expect(
      tree.root.findByProps({ role: 'alert' }).findByType('span').children,
    ).toEqual(['There was an error processing your request.']);
  });
});

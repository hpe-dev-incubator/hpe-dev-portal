import styled from 'styled-components';

export const SignupSection = styled.section`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 72px clamp(32px, 11.111vw, 160px) 80px;

  @media (max-width: 767px) {
    padding: 48px 32px 56px;
  }
`;

export const SignupGrid = styled.div`
  display: grid;
  grid-template-columns: ${({ $newsletter }) =>
    $newsletter
      ? 'minmax(0, 496fr) minmax(0, 560fr)'
      : 'minmax(0, 592fr) minmax(0, 464fr)'};
  gap: 64px;
  align-items: start;

  @media (max-width: 767px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`;

export const SignupIntro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  color: #3e4550;
  font-size: 20px;
  line-height: 30px;

  p {
    margin: 0;
  }

  strong {
    color: #292d3a;
    font-weight: 500;
  }
`;

export const SignupEyebrow = styled.p`
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
`;

export const SignupHeading = styled.h1`
  margin: 0;
  color: #292d3a;
  font-size: 48px;
  line-height: 56px;
  font-weight: 500;

  @media (max-width: 767px) {
    font-size: 36px;
    line-height: 44px;
  }
`;

export const SignupForm = styled.div`
  width: 100%;
  min-width: 0;

  label {
    color: #292d3a;
    font-size: 12px;
    line-height: 18px;
    font-weight: 500;
  }

  .signup-field > div {
    margin: 4px 0 0;
    border: 0;
  }

  .signup-legal {
    max-width: none;
    color: #3e4550;
    font-size: 16px;
    line-height: 24px;
  }

  .signup-legal a {
    color: #006750;
    text-decoration: underline;
  }

  input[type='email'] {
    width: 100%;
    min-width: 0;
    height: 36px;
    padding: 8px 12px;
    border: 1px solid #767676;
    border-radius: 8px;
    color: #292d3a;
    font-size: 16px;
    line-height: 20px;
  }

  input[type='email']:focus-visible,
  button[type='submit']:focus-visible {
    outline: 2px solid #006750;
    outline-offset: 2px;
  }

  input[type='email']::placeholder {
    color: #606a70;
    opacity: 1;
  }

  button[type='submit'] {
    min-height: 48px;
    padding: 0 24px;
    border: 0;
    border-radius: 100px;
    background: #292d3a;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
  }

  button[type='submit']:hover {
    background: #3e4550;
  }

  @media (max-width: 767px) {
    button[type='submit'] {
      width: 100%;
    }
  }
`;

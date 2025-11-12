import styled from "styled-components";

const withFallback = (variable: string, fallback: string) =>
  `var(${variable}, ${fallback})`;

export const FooterContainer = styled.footer`
  background: ${withFallback("--primary-color", "#00303f")};
  padding: 20px 23px;
  color: ${withFallback("--on-primary-color", "#ffffff")};
  text-align: center;
  transition: background-color 0.3s ease, color 0.3s ease;
  font-family: "Poppins", sans-serif;
`;

export const FooterText = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
`;

export const FooterLink = styled.a`
  color: ${withFallback("--accent-color", "#00a01d")};
  text-decoration: none;

  &:hover,
  &:focus-visible {
    text-decoration: underline;
    outline: none;
  }
`;


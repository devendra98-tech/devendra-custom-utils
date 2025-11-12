import styled from "styled-components";

const withFallback = (variable: string, fallback: string) =>
  `var(${variable}, ${fallback})`;

export const ServicesSectionContainer = styled.section`
  padding: 60px 0;
  background-color: ${withFallback("--surface-color", "#f9f9f9")};
  transition: background-color 0.3s ease;
  font-family: "Poppins", sans-serif;
`;

export const ServicesSectionWrapper = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 80px;

  @media (max-width: 991px) {
    padding: 0 50px;
  }

  @media (max-width: 690px) {
    padding: 0 23px;
  }
`;

export const SectionTitle = styled.h2<{ $subtitle?: string }>`
  position: relative;
  text-align: center;
  font-size: clamp(2.25rem, 4vw, 2.75rem);
  font-weight: 500;
  margin-bottom: 60px;
  padding-bottom: 20px;
  font-family: "Ubuntu", sans-serif;
  color: ${withFallback("--text-color", "#1a1a1a")};

  &::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 180px;
    height: 3px;
    background: ${withFallback("--divider-color", "rgba(0, 0, 0, 0.12)")};
    transform: translateX(-50%);
  }

  &::after {
    content: ${({ $subtitle }) => ($subtitle ? `"${$subtitle}"` : '""')};
    position: absolute;
    bottom: -8px;
    left: 50%;
    font-size: 20px;
    color: ${withFallback("--accent-color", "#00a01d")};
    padding: 0 5px;
    background: ${withFallback("--surface-color", "#f9f9f9")};
    transform: translateX(-50%);
  }
`;

export const ServicesGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 20px;
`;


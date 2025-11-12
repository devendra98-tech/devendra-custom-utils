import styled from "styled-components";

const withFallback = (variable: string, fallback: string) =>
  `var(${variable}, ${fallback})`;

export const HeroSectionContainer = styled.section<{
  $backgroundImage?: string;
  $overlayColor?: string;
}>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 500px;
  height: 100vh;
  color: ${withFallback("--on-primary-color", "#ffffff")};
  font-family: "Ubuntu", sans-serif;
  background: ${({ $backgroundImage }) =>
      $backgroundImage
        ? `url("${$backgroundImage}") no-repeat center / cover`
        : `linear-gradient(135deg, ${withFallback(
            "--primary-color",
            "#00303f"
          )}, ${withFallback("--accent-color", "#00a01d")})`}
    fixed;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: ${({ $overlayColor }) =>
      $overlayColor ??
      "linear-gradient(120deg, rgba(0, 48, 63, 0.6), rgba(0, 160, 29, 0.4))"};
  }
`;

export const HeroSectionWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 1300px;
  padding: 0 80px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  z-index: 1;

  @media (max-width: 991px) {
    padding: 0 50px;
  }

  @media (max-width: 690px) {
    padding: 0 23px;
  }
`;

export const HeroSectionPrimaryTitle = styled.p`
  font-size: clamp(1.25rem, 2vw, 1.7rem);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${withFallback("--on-primary-color", "#ffffff")};
  opacity: 0.92;
  margin: 0;
`;

export const HeroSectionSecondaryTitle = styled.h1`
  font-size: clamp(3rem, 6vw, 4.5rem);
  font-weight: 600;
  margin: 0;
  letter-spacing: -0.02em;

  > span {
    color: ${withFallback("--accent-color", "#00a01d")};
    transition: color 0.3s ease;
  }
`;

export const HeroSectionTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 500;
  margin: 0;
  color: ${withFallback("--on-primary-color", "#ffffff")};

  > span {
    color: ${withFallback("--accent-color", "#00a01d")};
    font-weight: 600;
  }
`;

export const HeroSectionTagline = styled.p`
  font-size: clamp(1rem, 1.6vw, 1.25rem);
  color: ${withFallback("--on-primary-muted", "rgba(255, 255, 255, 0.85)")};
  max-width: 680px;
  line-height: 1.6;
  margin: 0;
`;

export const HeroActions = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 32px;
`;

export const HeroActionButton = styled.a`
  padding: 14px 26px;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease,
    background 0.3s ease, color 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-decoration: none;
  border: 1px solid transparent;
  background: ${withFallback("--accent-color", "#00a01d")};
  color: ${withFallback("--on-primary-color", "#ffffff")};

  &:hover,
  &:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
    outline: none;
  }

  &.secondary {
    background: transparent;
    border-color: ${withFallback("--on-primary-color", "#ffffff")};
  }
`;

export const HeroSkeletonLine = styled.div`
  height: 24px;
  width: 60%;
  border-radius: 8px;
  background: ${withFallback("--skeleton-base", "#e3e7eb")};
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    transform: translateX(-100%);
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0%,
      ${withFallback("--skeleton-highlight", "rgba(255, 255, 255, 0.6)")} 50%,
      rgba(255, 255, 255, 0) 100%
    );
    animation: skeletonShimmer 1.4s ease-in-out infinite;
  }

  @keyframes skeletonShimmer {
    100% {
      transform: translateX(100%);
    }
  }
`;


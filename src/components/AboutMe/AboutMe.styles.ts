import styled from "styled-components";

const withFallback = (variable: string, fallback: string) =>
  `var(${variable}, ${fallback})`;

export const AboutSectionContainer = styled.section`
  font-family: "Poppins", sans-serif;
  padding: 100px 0 40px;
  background-color: ${withFallback("--surface-color", "#f9f9f9")};
  transition: background-color 0.3s ease;
`;

export const AboutSectionWrapper = styled.div`
  max-width: 1300px;
  padding: 0 80px;
  margin: auto;

  @media (max-width: 991px) {
    padding: 0 50px;
  }

  @media (max-width: 947px) {
    max-width: 930px;
  }

  @media (max-width: 690px) {
    padding: 0 23px;
  }
`;

export const Title = styled.h2<{ $subtitle?: string }>`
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

export const AboutSectionContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 48px;
`;

export const MyProfileContainer = styled.div`
  width: clamp(260px, 30vw, 400px);
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 18px 38px rgba(15, 23, 42, 0.12);
  background: ${withFallback("--surface-elevated", "#ffffff")};

  > img,
  > picture {
    height: 100%;
    width: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 947px) {
    margin: 0 auto 60px;
    width: 100%;
    max-width: 420px;
  }
`;

export const AboutMeContentContainer = styled.div`
  width: min(55%, 640px);
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media (max-width: 947px) {
    flex: 100% 1;
    width: 100%;
  }
`;

export const AboutMeContent = styled.p`
  text-align: left;
  line-height: 1.75;
  color: ${withFallback("--text-color", "#1a1a1a")};
  letter-spacing: 0.015em;
  font-size: 1.05rem;
  margin: 0;
`;

export const SkeletonPortrait = styled.div`
  width: 100%;
  padding-top: 125%;
  border-radius: 10px;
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

export const AboutSkeletonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const SkeletonLine = styled.div<{ $height?: number; $width?: string }>`
  height: ${({ $height }) => $height ?? 16}px;
  width: ${({ $width }) => $width ?? "100%"};
  border-radius: 6px;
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
`;


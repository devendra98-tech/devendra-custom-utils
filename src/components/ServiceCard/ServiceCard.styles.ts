import styled from "styled-components";

const withFallback = (variable: string, fallback: string) =>
  `var(${variable}, ${fallback})`;

export const CardContainer = styled.div`
  background: ${withFallback("--surface-elevated", "#ffffff")};
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
  overflow: hidden;
  padding: 30px;
  position: relative;
  z-index: 1;
  flex: 0 1 calc(29.7% - 20px);
  margin: 10px;
  text-align: center;
  transition: all 0.35s ease-in-out;
  border-radius: 12px;
  color: ${withFallback("--text-color", "#1a1a1a")};

  @media (min-width: 768px) and (max-width: 1024px) {
    flex: 0 1 calc(45% - 20px);
  }

  @media (max-width: 947px) {
    flex: 0 1 100%;
    margin: 10px 32px;
  }

  &:hover::after {
    left: 0;
  }

  &:hover i,
  &:hover h4,
  &:hover p {
    color: ${withFallback("--on-primary-color", "#ffffff")} !important;
  }

  &::after {
    background: ${withFallback("--primary-color", "#00303f")};
    content: "";
    height: 100%;
    left: -100%;
    position: absolute;
    top: 0;
    transition: all 0.35s ease-in-out;
    width: 100%;
    z-index: -1;
  }
`;

export const CardContent = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
`;

export const CardIconWrapper = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 20px;
  display: grid;
  place-items: center;
  font-size: 32px;
  color: ${withFallback("--accent-color", "#00a01d")};
  background: rgba(0, 160, 29, 0.1);
  transition: all 0.35s ease-in-out;
`;

export const CardTitle = styled.h4`
  margin: 0;
  font-weight: 600;
  font-size: 1.45rem;
  text-transform: capitalize;
  color: ${withFallback("--text-color", "#1a1a1a")};
  transition: all 0.35s ease-in-out;
`;

export const CardDescription = styled.p`
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
  color: ${withFallback("--text-muted", "#4b5563")};
  transition: all 0.35s ease-in-out;
`;

export const SkeletonBlock = styled.div`
  width: 100%;
  height: 20px;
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

export const SkeletonIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 16px;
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


import styled from "styled-components";
import {
  AboutSectionContainer,
  AboutSectionWrapper,
} from "../AboutMe/AboutMe.styles";

const withFallback = (variable: string, fallback: string) =>
  `var(${variable}, ${fallback})`;

export const SkillsSectionContainer = AboutSectionContainer;
export const SkillsSectionWrapper = AboutSectionWrapper;

export const SkillsTitle = styled.h2<{ $subtitle?: string }>`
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

export const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 32px;
  justify-items: center;
`;

export const SkillItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  position: relative;
  cursor: default;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-6px);
    outline: none;
  }
`;

export const SkillImageWrapper = styled.div`
  width: 86px;
  height: 86px;
  border-radius: 20px;
  background: ${withFallback("--surface-elevated", "#ffffff")};
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.12);
  display: grid;
  place-items: center;
  position: relative;
  overflow: hidden;

  img {
    width: 60%;
    height: 60%;
    object-fit: contain;
  }
`;

export const SkillLabel = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: ${withFallback("--text-color", "#1a1a1a")};
`;

export const SkillSkeleton = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

export const SkeletonCircle = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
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

export const SkeletonLine = styled.div`
  width: 60px;
  height: 14px;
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

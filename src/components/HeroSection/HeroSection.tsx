import { FC, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import {
  HeroActionButton,
  HeroActions,
  HeroSectionContainer,
  HeroSectionPrimaryTitle,
  HeroSectionSecondaryTitle,
  HeroSectionTagline,
  HeroSectionTitle,
  HeroSectionWrapper,
  HeroSkeletonLine,
} from "./HeroSection.styles";
import { useGsapReveal } from "../../hooks";

export type HeroSectionAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  onClick?: () => void;
  rel?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
};

export type HeroSectionProps = {
  greeting?: ReactNode;
  name?: ReactNode;
  titlePrefix?: ReactNode;
  roles?: string[];
  tagline?: ReactNode;
  actions?: HeroSectionAction[];
  backgroundImage?: string;
  overlayColor?: string;
  isLoading?: boolean;
  roleChangeInterval?: number;
  className?: string;
};

const DEFAULT_ROLES = [
  "Frontend Developer",
  "Web Developer",
  "Shopify Developer",
  "React Developer",
];

const defaultName = (
  <>
    <span>D</span>evendra <span>G</span>olakoti
  </>
);

export const HeroSection: FC<HeroSectionProps> = ({
  greeting = "Hello, This is",
  name = defaultName,
  titlePrefix = "And I'm a",
  roles = DEFAULT_ROLES,
  tagline = "I build modern, high-performance web experiences with clean code and delightful interactions.",
  actions = [],
  backgroundImage,
  overlayColor,
  isLoading = false,
  roleChangeInterval = 4000,
  className,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useGsapReveal(containerRef, { y: 20 }, !isLoading);

  useEffect(() => {
    if (!roles.length || isLoading) {
      return;
    }

    const interval = window.setInterval(() => {
      setCurrentRoleIndex((previous) => (previous + 1) % roles.length);
    }, roleChangeInterval);

    return () => {
      window.clearInterval(interval);
    };
  }, [roles, roleChangeInterval, isLoading]);

  const currentRole = useMemo(() => {
    if (!roles.length) {
      return "";
    }
    return roles[currentRoleIndex % roles.length];
  }, [currentRoleIndex, roles]);

  return (
    <HeroSectionContainer
      ref={containerRef}
      id="hero"
      className={className}
      $backgroundImage={backgroundImage}
      $overlayColor={overlayColor}
    >
      <HeroSectionWrapper>
        {isLoading ? (
          <>
            <HeroSkeletonLine style={{ width: "35%" }} aria-hidden />
            <HeroSkeletonLine
              style={{ width: "65%", height: 56 }}
              aria-hidden
            />
            <HeroSkeletonLine
              style={{ width: "55%", height: 48 }}
              aria-hidden
            />
            <HeroSkeletonLine style={{ width: "45%" }} aria-hidden />
            <HeroSkeletonLine style={{ width: "30%" }} aria-hidden />
          </>
        ) : (
          <>
            <HeroSectionPrimaryTitle data-animate="fade">
              {greeting}
            </HeroSectionPrimaryTitle>
            <HeroSectionSecondaryTitle data-animate="fade">
              {name}
            </HeroSectionSecondaryTitle>
            <HeroSectionTitle data-animate="fade">
              {titlePrefix} <span className="typing">{currentRole}</span>
            </HeroSectionTitle>
            {tagline ? (
              <HeroSectionTagline data-animate="fade">
                {tagline}
              </HeroSectionTagline>
            ) : null}
            {actions.length ? (
              <HeroActions>
                {actions.map((action) => (
                  <HeroActionButton
                    key={action.label}
                    data-animate="fade"
                    href={action.href}
                    className={
                      action.variant === "secondary" ? "secondary" : ""
                    }
                    target={action.target}
                    rel={action.rel}
                    onClick={action.onClick}
                  >
                    {action.icon}
                    <span>{action.label}</span>
                  </HeroActionButton>
                ))}
              </HeroActions>
            ) : null}
          </>
        )}
      </HeroSectionWrapper>
    </HeroSectionContainer>
  );
};

export default HeroSection;

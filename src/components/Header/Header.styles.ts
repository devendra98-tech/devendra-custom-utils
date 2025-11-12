import styled from "styled-components";

const withFallback = (variable: string, fallback: string) =>
  `var(${variable}, ${fallback})`;

export const NavBar = styled.nav`
  position: fixed;
  width: 100%;
  z-index: 999;
  padding: 30px 0;
  font-family: "Ubuntu", sans-serif;
  transition: all 0.3s ease;
  background: ${withFallback("--primary-color", "#00303f")};
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);

  &.sticky {
    padding: 15px 0;
    background: ${withFallback("--primary-color", "#00303f")};
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
  }
`;

export const NavBarContentContainer = styled.div`
  max-width: 1300px;
  padding: 0 80px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;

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

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;

  > a,
  > span {
    font-size: 35px;
    font-weight: 600;
    background: linear-gradient(
      120deg,
      ${withFallback("--accent-color", "#00a01d")} 0%,
      color-mix(
        in srgb,
        ${withFallback("--accent-color", "#00a01d")} 35%,
        ${withFallback("--on-primary-color", "#ffffff")}
      ) 60%,
      color-mix(
        in srgb,
        ${withFallback("--accent-color", "#00a01d")} 20%,
        ${withFallback("--on-primary-color", "#ffffff")}
      ) 100%
    );
    background-size: 600vw 600vw;
    -webkit-text-fill-color: transparent;
    background-clip: border-box;
    -webkit-background-clip: text;
    animation: slide 8s linear infinite forwards;
    color: ${withFallback("--on-primary-color", "#ffffff")};
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  &.sticky-logo > a,
  &.sticky-logo > span {
    background: ${withFallback("--on-primary-color", "#ffffff")};
    -webkit-text-fill-color: transparent;
    background-clip: border-box;
    -webkit-background-clip: text;
  }

  @keyframes slide {
    0% {
      background-position-x: 0%;
    }

    100% {
      background-position-x: 600vw;
    }
  }
`;

export const MenuContainer = styled.ul`
  display: flex;
  align-items: center;

  > li {
    list-style: none;
    display: inline-block;
  }

  > li > a,
  > li > button {
    display: block;
    color: ${withFallback("--on-primary-color", "#ffffff")};
    font-size: 18px;
    font-weight: 500;
    margin-left: 25px;
    transition: color 0.3s ease;
    background: none;
    border: none;
    cursor: pointer;
  }

  > li > a:hover,
  > li > button:hover,
  > li > a:focus-visible,
  > li > button:focus-visible {
    color: ${withFallback("--accent-color", "#00a01d")};
    outline: none;
  }

  &.active {
    left: 0;
    width: 80%;
    border-radius: 6px;
  }

  @media (max-width: 947px) {
    position: fixed;
    height: 100vh;
    width: 100%;
    left: -100%;
    top: 0;
    background: ${withFallback("--mobile-nav-background", "#111111")};
    text-align: center;
    padding-top: 80px;
    transition: all 0.3s ease;
    flex-direction: column;
    gap: 20px;

    > li {
      display: block;
    }

    > li > a,
    > li > button {
      display: inline-block;
      margin: 20px 0;
      font-size: 25px;
    }
  }
`;

export const MenuItem = styled.li`
  > a {
    color: ${withFallback("--on-primary-color", "#ffffff")};
    font-size: 23px;
    cursor: pointer;
    display: none;
  }
`;

export const ControlsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
`;

export const ThemeToggleButton = styled.button`
  width: 42px;
  height: 42px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: transparent;
  color: ${withFallback("--on-primary-color", "#ffffff")};
  transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease,
    transform 0.3s ease;
  cursor: pointer;

  @media (max-width: 947px) {
    order: -1;
  }

  &:hover,
  &:focus-visible {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.5);
    color: ${withFallback("--accent-color", "#00a01d")};
    transform: translateY(-2px);
    outline: none;
  }
`;

export const MobileMenuButton = styled.button`
  width: 44px;
  height: 44px;
  border: none;
  background: transparent;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  position: relative;

  span {
    display: block;
    width: 26px;
    height: 2px;
    background: ${withFallback("--on-primary-color", "#ffffff")};
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  &.open span:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }

  &.open span:nth-child(2) {
    opacity: 0;
  }

  &.open span:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }
`;

export const SkeletonLogo = styled.div`
  width: 200px;
  height: 32px;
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

  @keyframes skeletonShimmer {
    100% {
      transform: translateX(100%);
    }
  }
`;

export const SkeletonPill = styled.span`
  display: inline-block;
  width: 86px;
  height: 18px;
  border-radius: 999px;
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

export const SkeletonCircle = styled.span`
  width: 42px;
  height: 42px;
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


import { FC, ReactNode, useCallback, useMemo, useState } from "react";
import {
  ControlsWrapper,
  LogoContainer,
  MenuContainer,
  MenuItem,
  MobileMenuButton,
  NavBar,
  NavBarContentContainer,
  SkeletonCircle,
  SkeletonLogo,
  SkeletonPill,
  ThemeToggleButton,
} from "./Header.styles";

export type HeaderTheme = "light" | "dark";

export type HeaderMenuItem = {
  id?: string;
  label: string;
  href?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
  onClick?: () => void;
  icon?: ReactNode;
  render?: ReactNode;
  ariaLabel?: string;
};

export type HeaderLogo =
  | {
      text: string;
      href?: string;
      prefix?: ReactNode;
      suffix?: ReactNode;
    }
  | {
      element: ReactNode;
    };

export type HeaderProps = {
  theme: HeaderTheme;
  onToggleTheme: () => void;
  logo?: HeaderLogo;
  menuItems?: HeaderMenuItem[];
  isSticky?: boolean;
  isLoading?: boolean;
  className?: string;
  menuAriaLabel?: string;
  themeAriaLabel?: string;
  renderThemeIcon?: (theme: HeaderTheme) => ReactNode;
};

const DEFAULT_MENU_SKELETON_COUNT = 4;

const defaultLogo: HeaderLogo = {
  text: "Devendra Golakoti",
  href: "#home",
};

const defaultMenuItems: HeaderMenuItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const defaultThemeIcon = (theme: HeaderTheme) => (
  <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden />
);

export const Header: FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  logo = defaultLogo,
  menuItems = defaultMenuItems,
  isSticky = false,
  isLoading = false,
  className,
  menuAriaLabel = "Toggle navigation menu",
  themeAriaLabel,
  renderThemeIcon = defaultThemeIcon,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggleMenu = useCallback(() => {
    setIsMenuOpen((previous) => !previous);
  }, []);

  const handleMenuItemClick = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const themeButtonLabel = useMemo(
    () =>
      themeAriaLabel ??
      `Switch to ${theme === "light" ? "dark" : "light"} theme`,
    [theme, themeAriaLabel]
  );

  const renderLogo = () => {
    if ("element" in logo) {
      return <span>{logo.element}</span>;
    }

    const { text, href, prefix, suffix } = logo;

    const content = (
      <>
        {prefix}
        <span>{text}</span>
        {suffix}
      </>
    );

    if (href) {
      return (
        <a href={href} aria-label={typeof text === "string" ? text : undefined}>
          {content}
        </a>
      );
    }

    return <span>{content}</span>;
  };

  const renderMenuItemContent = (item: HeaderMenuItem) => {
    if (item.render) {
      return item.render;
    }

    const children = (
      <>
        {item.icon}
        <span>{item.label}</span>
      </>
    );

    if (item.href) {
      return (
        <a
          href={item.href}
          target={item.target}
          rel={item.rel}
          onClick={item.onClick ?? handleMenuItemClick}
          aria-label={item.ariaLabel ?? item.label}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          item.onClick?.();
          handleMenuItemClick();
        }}
        aria-label={item.ariaLabel ?? item.label}
      >
        {children}
      </button>
    );
  };

  return (
    <NavBar className={`${isSticky ? "sticky" : ""} ${className ?? ""}`.trim()}>
      <NavBarContentContainer>
        <LogoContainer className={isSticky ? "sticky-logo" : ""}>
          {isLoading ? <SkeletonLogo aria-hidden /> : renderLogo()}
        </LogoContainer>

        <ControlsWrapper>
          <MenuContainer className={isMenuOpen ? "active" : ""}>
            {isLoading
              ? Array.from({ length: DEFAULT_MENU_SKELETON_COUNT }).map(
                  (_, index) => (
                    <MenuItem key={`skeleton-${index}`}>
                      <SkeletonPill aria-hidden />
                    </MenuItem>
                  )
                )
              : menuItems.map((item) => (
                  <MenuItem key={item.id ?? item.label}>
                    {renderMenuItemContent(item)}
                  </MenuItem>
                ))}
          </MenuContainer>

          {isLoading ? (
            <SkeletonCircle aria-hidden />
          ) : (
            <ThemeToggleButton
              type="button"
              onClick={onToggleTheme}
              aria-label={themeButtonLabel}
              aria-pressed={theme === "dark"}
            >
              {renderThemeIcon(theme)}
            </ThemeToggleButton>
          )}

          <MobileMenuButton
            type="button"
            className={`menu-btn ${isMenuOpen ? "open" : ""}`}
            onClick={handleToggleMenu}
            aria-label={menuAriaLabel}
            aria-expanded={isMenuOpen}
          >
            <span />
            <span />
            <span />
          </MobileMenuButton>
        </ControlsWrapper>
      </NavBarContentContainer>
    </NavBar>
  );
};

export default Header;

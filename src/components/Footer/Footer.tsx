import { FC, ReactNode } from "react";
import { FooterContainer, FooterLink, FooterText } from "./Footer.styles";

export type FooterLinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterProps = {
  owner?: ReactNode;
  startYear?: number;
  links?: FooterLinkItem[];
  className?: string;
};

const getYearRange = (startYear?: number) => {
  const currentYear = new Date().getFullYear();
  if (!startYear || startYear >= currentYear) {
    return `${currentYear}`;
  }
  return `${startYear}–${currentYear}`;
};

export const Footer: FC<FooterProps> = ({
  owner = "All Rights Reserved.",
  startYear,
  links = [],
  className,
}) => {
  const yearRange = getYearRange(startYear);

  return (
    <FooterContainer className={className}>
      <FooterText>
        <span aria-hidden className="far fa-copyright" />
        {yearRange} {owner}
        {links.length
          ? links.map((link) => (
              <FooterLink
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer noopener" : undefined}
              >
                {link.label}
              </FooterLink>
            ))
          : null}
      </FooterText>
    </FooterContainer>
  );
};

export default Footer;


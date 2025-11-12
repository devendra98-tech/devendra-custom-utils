import { FC, ReactNode, useMemo, useRef } from "react";
import { useGsapReveal } from "../../hooks";
import { ServiceCard } from "../ServiceCard";
import {
  SectionTitle,
  ServicesGrid,
  ServicesSectionContainer,
  ServicesSectionWrapper,
} from "./ServicesSection.styles";

export type ServiceItem = {
  title: string;
  description: string;
  icon?: ReactNode;
};

export type ServicesSectionProps = {
  title?: string;
  subtitle?: string;
  services?: ServiceItem[];
  isLoading?: boolean;
  skeletonCount?: number;
  id?: string;
  className?: string;
};

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    icon: <i className="fas fa-code" aria-hidden />,
    title: "Web Development",
    description:
      "I build fast, interactive websites using React.js, HTML, CSS, and JavaScript.",
  },
  {
    icon: <i className="fas fa-paint-brush" aria-hidden />,
    title: "UI/UX Design",
    description:
      "Creating visually appealing and user-friendly interfaces to enhance user experience.",
  },
  {
    icon: <i className="fas fa-store" aria-hidden />,
    title: "Shopify Development",
    description:
      "Developing and customizing Shopify stores to meet your e-commerce needs.",
  },
  {
    icon: <i className="fas fa-mobile-alt" aria-hidden />,
    title: "PWA Development",
    description:
      "Building Progressive Web Apps that provide a native app experience on the web.",
  },
  {
    icon: <i className="fas fa-server" aria-hidden />,
    title: "Backend Integration",
    description:
      "Integrating backend services and APIs to create dynamic and robust applications.",
  },
  {
    icon: <i className="fas fa-headset" aria-hidden />,
    title: "24/7 Support",
    description:
      "Providing round-the-clock support to ensure your website or app runs smoothly.",
  },
];

export const ServicesSection: FC<ServicesSectionProps> = ({
  title = "My Services",
  subtitle,
  services = DEFAULT_SERVICES,
  isLoading = false,
  skeletonCount = 6,
  id = "services",
  className,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGsapReveal(containerRef, undefined, !isLoading);

  const items = useMemo(() => services, [services]);

  return (
    <ServicesSectionContainer id={id} ref={containerRef} className={className}>
      <ServicesSectionWrapper>
        <SectionTitle data-animate="fade" $subtitle={subtitle}>
          {title}
        </SectionTitle>
        <ServicesGrid>
          {isLoading
            ? Array.from({ length: skeletonCount }).map((_, index) => (
                <ServiceCard
                  key={`service-skeleton-${index}`}
                  title="Loading"
                  description="Loading"
                  isLoading
                />
              ))
            : items.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
        </ServicesGrid>
      </ServicesSectionWrapper>
    </ServicesSectionContainer>
  );
};

export default ServicesSection;

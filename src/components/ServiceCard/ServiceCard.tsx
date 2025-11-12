import { FC, ReactNode } from "react";
import {
  CardContainer,
  CardContent,
  CardDescription,
  CardIconWrapper,
  CardTitle,
  SkeletonBlock,
  SkeletonIcon,
} from "./ServiceCard.styles";

export type ServiceCardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  isLoading?: boolean;
  className?: string;
  animate?: boolean;
};

export const ServiceCard: FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  isLoading = false,
  className,
  animate = true,
}) => {
  return (
    <CardContainer className={className}>
      <CardContent data-animate={animate ? "fade" : undefined}>
        {isLoading ? (
          <>
            <SkeletonIcon aria-hidden />
            <SkeletonBlock style={{ width: "60%" }} aria-hidden />
            <SkeletonBlock aria-hidden />
          </>
        ) : (
          <>
            {icon ? <CardIconWrapper>{icon}</CardIconWrapper> : null}
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </>
        )}
      </CardContent>
    </CardContainer>
  );
};

export default ServiceCard;


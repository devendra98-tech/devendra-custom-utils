import { FC, ReactNode, useMemo, useRef } from "react";
import { useGsapReveal } from "../../hooks";
import {
  SkillImageWrapper,
  SkillItem,
  SkillLabel,
  SkillSkeleton,
  SkillsGrid,
  SkillsSectionContainer,
  SkillsSectionWrapper,
  SkillsTitle,
  SkeletonCircle,
  SkeletonLine,
} from "./SkillsSection.styles";

export type SkillItemData =
  | {
      label: string;
      icon: ReactNode;
    }
  | {
    label: string;
    src: string;
    alt: string;
    loading?: "lazy" | "eager";
  };

export type SkillsSectionProps = {
  title?: string;
  subtitle?: string;
  skills?: SkillItemData[];
  isLoading?: boolean;
  skeletonCount?: number;
  id?: string;
  className?: string;
};

const DEFAULT_SKILLS: SkillItemData[] = [
  {
    label: "HTML",
    src: "https://cdn.worldvectorlogo.com/logos/html-1.svg",
    alt: "HTML5 logo",
  },
  {
    label: "CSS",
    src: "https://cdn.worldvectorlogo.com/logos/css-3.svg",
    alt: "CSS3 logo",
  },
  {
    label: "JavaScript",
    src: "https://cdn.worldvectorlogo.com/logos/javascript-1.svg",
    alt: "JavaScript logo",
  },
  {
    label: "React",
    src: "https://cdn.worldvectorlogo.com/logos/react-2.svg",
    alt: "React logo",
  },
  {
    label: "Redux",
    src: "https://cdn.worldvectorlogo.com/logos/redux.svg",
    alt: "Redux logo",
  },
  {
    label: "Git",
    src: "https://cdn.worldvectorlogo.com/logos/git-icon.svg",
    alt: "Git logo",
  },
  {
    label: "GitHub",
    src: "https://cdn.worldvectorlogo.com/logos/github-icon-1.svg",
    alt: "GitHub logo",
  },
  {
    label: "CodePen",
    src: "https://cdn.worldvectorlogo.com/logos/codepen-icon.svg",
    alt: "CodePen logo",
  },
  {
    label: "Figma",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Figma-logo.svg/1667px-Figma-logo.svg.png",
    alt: "Figma logo",
  },
  {
    label: "Windows",
    src: "https://cdn.worldvectorlogo.com/logos/microsoft-windows-22.svg",
    alt: "Microsoft Windows logo",
  },
  {
    label: "macOS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
    alt: "Apple logo",
  },
  {
    label: "VS Code",
    src: "https://cdn.worldvectorlogo.com/logos/visual-studio-code-1.svg",
    alt: "Visual Studio Code logo",
  },
  {
    label: "Slack",
    src: "https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg",
    alt: "Slack logo",
  },
];

const renderSkillIcon = (skill: SkillItemData) => {
  if ("icon" in skill) {
    return skill.icon;
  }

  return (
    <img
      src={skill.src}
      alt={skill.alt}
      loading={skill.loading ?? "lazy"}
      width={64}
      height={64}
    />
  );
};

export const SkillsSection: FC<SkillsSectionProps> = ({
  title = "My Skills Are",
  subtitle,
  skills = DEFAULT_SKILLS,
  isLoading = false,
  skeletonCount = 8,
  id = "skills",
  className,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGsapReveal(containerRef, undefined, !isLoading);

  const items = useMemo(() => skills, [skills]);

  return (
    <SkillsSectionContainer id={id} ref={containerRef} className={className}>
      <SkillsSectionWrapper>
        <SkillsTitle data-animate="fade" $subtitle={subtitle}>
          {title}
        </SkillsTitle>
        <SkillsGrid>
          {isLoading
            ? Array.from({ length: skeletonCount }).map((_, index) => (
                <SkillSkeleton key={`skill-skeleton-${index}`}>
                  <SkeletonCircle aria-hidden />
                  <SkeletonLine aria-hidden />
                </SkillSkeleton>
              ))
            : items.map((skill) => (
                <SkillItem key={skill.label} data-animate="fade">
                  <SkillImageWrapper>{renderSkillIcon(skill)}</SkillImageWrapper>
                  <SkillLabel>{skill.label}</SkillLabel>
                </SkillItem>
              ))}
        </SkillsGrid>
      </SkillsSectionWrapper>
    </SkillsSectionContainer>
  );
};

export default SkillsSection;


import { FC, ReactNode, useMemo, useRef } from "react";
import { useGsapReveal } from "../../hooks";
import {
  AboutMeContentContainer,
  AboutSectionContainer,
  AboutSectionContent,
  AboutSectionWrapper,
  AboutSkeletonWrapper,
  MyProfileContainer,
  SkeletonLine,
  SkeletonPortrait,
  Title,
} from "./AboutMe.styles";
import { AnimatedText, AnimatedTextMode } from "./AnimatedText";

export type AboutMeParagraph =
  | string
  | {
      text: string;
      mode?: AnimatedTextMode;
      delay?: number;
    };

export type AboutMeImage =
  | {
      src: string;
      alt: string;
      loading?: "lazy" | "eager";
    }
  | {
      element: ReactNode;
    };

export type AboutMeProps = {
  isLoading?: boolean;
  title?: string;
  subtitle?: string;
  paragraphs?: AboutMeParagraph[];
  profileImage?: AboutMeImage;
  id?: string;
  className?: string;
};

const DEFAULT_PARAGRAPHS: AboutMeParagraph[] = [
  "Hey there! I’m Devendra, a passionate Frontend Developer dedicated to transforming ideas into elegant, responsive, and high-performing web experiences.",
  "I specialize in React.js, Next.js, and Redux, creating modern, scalable interfaces that are both visually stunning and lightning-fast. With a solid foundation in HTML5, CSS3, JavaScript, and JSON, I bring designs to life with creativity, precision, and clean code.",
  "My focus lies in building reusable and optimized components, leveraging Next.js features like Server-Side Rendering (SSR) and Static Site Generation (SSG) to enhance performance and SEO. I often use frameworks like Tailwind CSS, Bootstrap, and PrimeFlex to deliver consistent, responsive, and pixel-perfect designs.",
  "Beyond development, I enjoy crafting seamless user journeys by integrating front-end applications with back-end systems, ensuring every interaction feels intuitive and effortless.",
  "I believe in writing maintainable, performance-driven code, staying curious about emerging web technologies, and constantly refining my craft.",
];

const DEFAULT_IMAGE: AboutMeImage = {
  src: "https://res.cloudinary.com/dsjin99km/image/upload/v1723194116/developer_hkd2pt.png",
  alt: "Developer sitting at a laptop",
};

const normalizeParagraph = (paragraph: AboutMeParagraph, index: number) => {
  if (typeof paragraph === "string") {
    return {
      text: paragraph,
      mode: index === 0 ? "chars" : "words",
      delay: index * 0.12,
    };
  }

  return {
    text: paragraph.text,
    mode: paragraph.mode ?? (index === 0 ? "letters" : "words"),
    delay:
      paragraph.delay ??
      (paragraph.mode && paragraph.mode !== "letters"
        ? index * 0.12
        : index * 0.12),
  };
};

const renderProfileImage = (image: AboutMeImage) => {
  if ("element" in image) {
    return image.element;
  }

  const { src, alt, loading = "lazy" } = image;
  return <img src={src} alt={alt} loading={loading} />;
};

export const AboutMe: FC<AboutMeProps> = ({
  isLoading = false,
  title = "About me",
  subtitle = "who I am",
  paragraphs = DEFAULT_PARAGRAPHS,
  profileImage = DEFAULT_IMAGE,
  id = "about",
  className,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGsapReveal(containerRef, undefined, !isLoading);

  const normalizedParagraphs = useMemo(
    () => paragraphs.map(normalizeParagraph),
    [paragraphs]
  );

  return (
    <AboutSectionContainer id={id} ref={containerRef} className={className}>
      <AboutSectionWrapper>
        <Title data-animate="fade" $subtitle={subtitle}>
          {title}
        </Title>
        <AboutSectionContent>
          <MyProfileContainer data-animate="fade">
            {isLoading ? (
              <SkeletonPortrait aria-hidden />
            ) : (
              renderProfileImage(profileImage)
            )}
          </MyProfileContainer>
          <AboutMeContentContainer data-animate="fade">
            {isLoading ? (
              <AboutSkeletonWrapper>
                <SkeletonLine $height={24} $width="60%" aria-hidden />
                <SkeletonLine aria-hidden />
                <SkeletonLine aria-hidden />
                <SkeletonLine aria-hidden />
                <SkeletonLine $width="40%" aria-hidden />
              </AboutSkeletonWrapper>
            ) : (
              normalizedParagraphs.map((paragraph) => (
                <AnimatedText
                  key={paragraph.text.slice(0, 24)}
                  text={paragraph.text}
                  delay={paragraph.delay}
                  mode="words"
                />
              ))
            )}
          </AboutMeContentContainer>
        </AboutSectionContent>
      </AboutSectionWrapper>
    </AboutSectionContainer>
  );
};

export default AboutMe;

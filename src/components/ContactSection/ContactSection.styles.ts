import styled, { css, keyframes } from "styled-components";

const withFallback = (variable: string, fallback: string) =>
  `var(${variable}, ${fallback})`;

const shimmer = keyframes`
  100% {
    transform: translateX(100%);
  }
`;

const skeletonStyle = css`
  position: relative;
  overflow: hidden;
  background: ${withFallback("--skeleton-base", "#e3e7eb")};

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
    animation: ${shimmer} 1.4s ease-in-out infinite;
  }
`;

export const ContactContainer = styled.section`
  padding: 80px 0;
  background-color: ${withFallback("--surface-color", "#f9f9f9")};
  color: ${withFallback("--text-color", "#1a1a1a")};
  transition: background-color 0.3s ease, color 0.3s ease;
  font-family: "Poppins", sans-serif;
`;

export const ContactWrapper = styled.div`
  max-width: 1300px;
  margin: auto;
  padding: 0 80px;

  @media (max-width: 991px) {
    padding: 0 50px;
  }

  @media (max-width: 690px) {
    padding: 0 23px;
  }
`;

export const ContactTitle = styled.h2<{ $subtitle?: string }>`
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

export const ContactContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  justify-content: center;
`;

export const Column = styled.div`
  flex: 1 1 420px;
  max-width: 560px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: ${withFallback("--text-color", "#1a1a1a")};

  &.left {
    padding-right: 12px;
  }

  &.right {
    padding-left: 12px;
  }

  @media (max-width: 947px) {
    padding: 0;
  }
`;

export const ColumnTitle = styled.div`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
  color: ${withFallback("--text-color", "#1a1a1a")};
`;

export const ColumnDescription = styled.p`
  color: ${withFallback("--text-muted", "#4b5563")};
  line-height: 1.6;
  margin: 0;
`;

export const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 65px;
`;

export const InfoIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(0, 160, 29, 0.12);
  display: grid;
  place-items: center;
  font-size: 22px;
  color: ${withFallback("--accent-color", "#00a01d")};
`;

export const InfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const InfoHeading = styled.span`
  font-weight: 600;
  color: ${withFallback("--text-color", "#1a1a1a")};
`;

export const InfoSubtitle = styled.span`
  color: ${withFallback("--text-muted", "#4b5563")};
`;

export const FormContainer = styled.div`
  position: relative;
  background: ${withFallback("--surface-elevated", "#ffffff")};
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 18px 38px rgba(15, 23, 42, 0.12);
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media (max-width: 690px) {
    padding: 24px;
  }
`;

export const FieldsRow = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

export const FieldWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const StyledField = styled.div`
  position: relative;

  input,
  textarea {
    width: 100%;
    border-radius: 10px;
    border: 1px solid ${withFallback("--border-color", "rgba(0, 0, 0, 0.08)")};
    background-color: ${withFallback("--surface-elevated", "#ffffff")};
    color: ${withFallback("--text-color", "#1a1a1a")};
    font-size: 1rem;
    font-family: "Poppins", sans-serif;
    padding: 12px 16px;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
    resize: none;
  }

  input::placeholder,
  textarea::placeholder {
    color: ${withFallback("--text-muted", "#4b5563")};
    opacity: 0.8;
  }

  input:focus,
  textarea:focus {
    border-color: ${withFallback("--accent-color", "#00a01d")};
    box-shadow: 0 0 0 1px ${withFallback("--focus-ring-color", "rgba(0, 48, 63, 0.2)")};
    outline: none;
  }
`;

export const ErrorText = styled.div`
  color: ${withFallback("--error-color", "#dc2626")};
  font-size: 0.875rem;
`;

export const ButtonRow = styled.div`
  display: flex;
  align-items: center;
  margin-top: 12px;

  &.disabled {
    pointer-events: none;
    opacity: 0.6;
  }
`;

export const SubmitButton = styled.button`
  color: ${withFallback("--on-primary-color", "#ffffff")};
  width: 180px;
  height: 48px;
  outline: none;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 999px;
  cursor: pointer;
  background: ${withFallback("--accent-color", "#00a01d")};
  border: 2px solid ${withFallback("--accent-color", "#00a01d")};
  transition: all 0.3s ease;

  &:hover,
  &:focus-visible {
    color: ${withFallback("--accent-color", "#00a01d")};
    background: transparent;
    outline: none;
  }
`;

export const LoaderOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.35);
  display: grid;
  place-items: center;
  border-radius: 16px;
  z-index: 2;
  backdrop-filter: blur(2px);
`;

export const StatusMessage = styled.div<{ $status: "success" | "error" }>`
  margin-top: 12px;
  padding: 14px 18px;
  border-radius: 12px;
  font-weight: 500;
  color: ${({ $status }) =>
    $status === "success"
      ? withFallback("--success-color", "#16a34a")
      : withFallback("--error-color", "#dc2626")};
  background: ${({ $status }) =>
    $status === "success"
      ? "rgba(22, 163, 74, 0.12)"
      : "rgba(220, 38, 38, 0.12)"};
`;

export const SkeletonBlock = styled.div<{ $height?: number; $width?: string }>`
  ${skeletonStyle};
  height: ${({ $height }) => ($height ? `${$height}px` : "16px")};
  width: ${({ $width }) => $width ?? "100%"};
  border-radius: 8px;
`;

export const SkeletonIcon = styled.div`
  ${skeletonStyle};
  width: 48px;
  height: 48px;
  border-radius: 14px;
`;

export const SkeletonField = styled.div`
  ${skeletonStyle};
  height: 48px;
  border-radius: 12px;
`;

export const SkeletonTextArea = styled.div`
  ${skeletonStyle};
  height: 120px;
  border-radius: 16px;
`;

export const SkeletonButton = styled.div`
  ${skeletonStyle};
  width: 160px;
  height: 48px;
  border-radius: 999px;
`;


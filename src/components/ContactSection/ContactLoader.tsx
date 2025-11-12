import { keyframes, styled } from "styled-components";

const pulse = keyframes`
  0%, 80%, 100% { transform: scale(0); opacity: 0.6; }
  40% { transform: scale(1); opacity: 1; }
`;

const LoaderWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const Dot = styled.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--on-primary-color, #ffffff);
  animation: ${pulse} 1.4s infinite ease-in-out both;

  &:nth-child(2) {
    animation-delay: -0.2s;
  }

  &:nth-child(3) {
    animation-delay: -0.4s;
  }
`;

const ContactLoader = () => (
  <LoaderWrapper role="status" aria-live="polite">
    <Dot />
    <Dot />
    <Dot />
  </LoaderWrapper>
);

export default ContactLoader;


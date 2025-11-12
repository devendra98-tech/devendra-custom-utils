import { FC, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import type { AnyObjectSchema } from "yup";
import { useGsapReveal } from "../../hooks";
import ContactLoader from "./ContactLoader";
import FeedbackToast, { ToastType } from "./FeedbackToast";
import contactFormValidationSchema from "./contactValidation";
import {
  ButtonRow,
  Column,
  ColumnDescription,
  ColumnTitle,
  ContactContainer,
  ContactContent,
  ContactTitle,
  ContactWrapper,
  ErrorText,
  FieldWrapper,
  FieldsRow,
  FormContainer,
  InfoContent,
  InfoHeading,
  InfoIcon,
  InfoList,
  InfoRow,
  InfoSubtitle,
  LoaderOverlay,
  SkeletonBlock,
  SkeletonButton,
  SkeletonField,
  SkeletonIcon,
  SkeletonTextArea,
  StatusMessage,
  StyledField,
  SubmitButton,
} from "./ContactSection.styles";

export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactInfoRow = {
  icon?: ReactNode;
  heading: string;
  subtitle: string;
};

export type ContactSubmitResult = {
  success: boolean;
  message?: string;
  toastType?: ToastType;
  resetForm?: boolean;
};

export type ContactSectionProps = {
  title?: string;
  subtitle?: string;
  leftTitle?: ReactNode;
  leftDescription?: ReactNode;
  infoRows?: ContactInfoRow[];
  onSubmit?: (
    values: ContactFormValues,
    helpers: FormikHelpers<ContactFormValues>
  ) => Promise<ContactSubmitResult | void> | ContactSubmitResult | void;
  initialValues?: ContactFormValues;
  validationSchema?: AnyObjectSchema;
  isLoading?: boolean;
  successMessage?: string;
  errorMessage?: string;
  toastDuration?: number | null;
  toastOptions?: {
    autoClose?: number | false;
  };
  showToast?: boolean;
  id?: string;
  className?: string;
};

const DEFAULT_INFO_ROWS: ContactInfoRow[] = [
  {
    icon: <i className="fas fa-user" aria-hidden />,
    heading: "Name",
    subtitle: "Devendra Golakoti",
  },
  {
    icon: <i className="fas fa-map-marker-alt" aria-hidden />,
    heading: "Address",
    subtitle: "Hyderabad",
  },
  {
    icon: <i className="fas fa-envelope" aria-hidden />,
    heading: "Email",
    subtitle: "mrgolakoti@gmail.com",
  },
];

const DEFAULT_INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

type SubmissionStatus = "idle" | "success" | "error";

export const ContactSection: FC<ContactSectionProps> = ({
  title = "Contact me",
  subtitle = "get in touch",
  leftTitle = "Don't be shy",
  leftDescription = (
    <>
      Feel free to get in touch with me. I am always open to discussing new
      projects, creative ideas or opportunities to be part of your visions.
    </>
  ),
  infoRows = DEFAULT_INFO_ROWS,
  onSubmit,
  initialValues = DEFAULT_INITIAL_VALUES,
  validationSchema = contactFormValidationSchema,
  isLoading = false,
  successMessage = "Thank you! I’ll reach out shortly to continue the conversation.",
  errorMessage = "Something went wrong. Please try again or contact me directly.",
  toastDuration = 3500,
  toastOptions,
  showToast = true,
  id = "contact",
  className,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | undefined>();
  const [toastType, setToastType] = useState<ToastType>("success");
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("idle");

  useGsapReveal(containerRef, undefined, !isLoading);

  useEffect(() => {
    if (!toastMessage) {
      return;
    }

    if (toastDuration === null) {
      return;
    }

    if (typeof window === "undefined" || typeof toastDuration !== "number") {
      return;
    }

    const timeout = window.setTimeout(
      () => setToastMessage(undefined),
      toastDuration
    );

    return () => window.clearTimeout(timeout);
  }, [toastDuration, toastMessage]);

  const handleSubmit = async (
    values: ContactFormValues,
    helpers: FormikHelpers<ContactFormValues>
  ) => {
    setLoading(true);
    setSubmissionStatus("idle");

    try {
      const result = await onSubmit?.(values, helpers);
      const isSuccess = result ? result.success : true;

      if (isSuccess) {
        if (result ?? true) {
          helpers.resetForm();
        }
        setSubmissionStatus("success");
        if (showToast) {
          setToastMessage("Message sent successfully!");
          setToastType("success");
        }
      } else {
        setSubmissionStatus("error");
        if (showToast) {
          setToastMessage("Unable to send message right now.");
          setToastType("error");
        }
      }
    } catch (error) {
      console.error("Contact form submission failed", error);
      setSubmissionStatus("error");
      if (showToast) {
        setToastMessage(
          error instanceof Error
            ? error.message
            : "Unable to send message right now. Please try again."
        );
        setToastType("error");
      }
    } finally {
      setLoading(false);
    }
  };

  const infoItems = useMemo(() => infoRows, [infoRows]);

  return (
    <ContactContainer id={id} ref={containerRef} className={className}>
      <ContactWrapper>
        <ContactTitle data-animate="fade" $subtitle={subtitle}>
          {title}
        </ContactTitle>
        <ContactContent>
          <Column className="left" data-animate="fade">
            {isLoading ? (
              <>
                <SkeletonBlock $height={24} $width="50%" aria-hidden />
                <SkeletonBlock aria-hidden />
                <SkeletonBlock aria-hidden />
                <SkeletonBlock $width="70%" aria-hidden />
                <InfoList>
                  {Array.from({ length: 3 }).map((_, index) => (
                    <InfoRow key={`info-skeleton-${index}`}>
                      <SkeletonIcon aria-hidden />
                      <InfoContent>
                        <SkeletonBlock $width="40%" aria-hidden />
                        <SkeletonBlock $width="60%" aria-hidden />
                      </InfoContent>
                    </InfoRow>
                  ))}
                </InfoList>
              </>
            ) : (
              <>
                <ColumnTitle>{leftTitle}</ColumnTitle>
                <ColumnDescription>{leftDescription}</ColumnDescription>
                <InfoList>
                  {infoItems.map((row) => (
                    <InfoRow key={`${row.heading}-${row.subtitle}`}>
                      {row.icon ? (
                        <InfoIcon>{row.icon}</InfoIcon>
                      ) : (
                        <InfoIcon aria-hidden>
                          <i className="fas fa-circle" />
                        </InfoIcon>
                      )}
                      <InfoContent>
                        <InfoHeading>{row.heading}</InfoHeading>
                        <InfoSubtitle>{row.subtitle}</InfoSubtitle>
                      </InfoContent>
                    </InfoRow>
                  ))}
                </InfoList>
              </>
            )}
          </Column>
          <Column className="right" data-animate="fade">
            {isLoading ? (
              <FormContainer aria-hidden>
                <SkeletonBlock $height={24} $width="50%" />
                <SkeletonField />
                <SkeletonField />
                <SkeletonTextArea />
                <SkeletonButton />
              </FormContainer>
            ) : (
              <Formik
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => {
                  const isBusy = loading || isSubmitting;

                  return (
                    <FormContainer className={isBusy ? "opacity-on-load" : ""}>
                      {isBusy ? (
                        <LoaderOverlay>
                          <ContactLoader />
                        </LoaderOverlay>
                      ) : null}
                      <ColumnTitle>Message me</ColumnTitle>
                      <Form noValidate>
                        <FieldsRow>
                          <FieldWrapper>
                            <StyledField>
                              <Field
                                type="text"
                                name="name"
                                placeholder="Name*"
                                disabled={isBusy}
                              />
                            </StyledField>
                            <ErrorMessage name="name" component={ErrorText} />
                          </FieldWrapper>
                          <FieldWrapper>
                            <StyledField>
                              <Field
                                type="email"
                                name="email"
                                placeholder="Email*"
                                disabled={isBusy}
                              />
                            </StyledField>
                            <ErrorMessage name="email" component={ErrorText} />
                          </FieldWrapper>
                        </FieldsRow>
                        <FieldWrapper>
                          <StyledField>
                            <Field
                              type="text"
                              name="subject"
                              placeholder="Subject*"
                              disabled={isBusy}
                            />
                          </StyledField>
                          <ErrorMessage name="subject" component={ErrorText} />
                        </FieldWrapper>
                        <FieldWrapper>
                          <StyledField>
                            <Field
                              as="textarea"
                              name="message"
                              placeholder="Message*"
                              rows={6}
                              disabled={isBusy}
                            />
                          </StyledField>
                          <ErrorMessage name="message" component={ErrorText} />
                        </FieldWrapper>
                        <ButtonRow className={isBusy ? "disabled" : ""}>
                          <SubmitButton type="submit" disabled={isBusy}>
                            Send message
                          </SubmitButton>
                        </ButtonRow>
                      </Form>
                      {submissionStatus === "success" ? (
                        <StatusMessage $status="success">
                          {successMessage}
                        </StatusMessage>
                      ) : null}
                      {submissionStatus === "error" && !toastMessage ? (
                        <StatusMessage $status="error">
                          {errorMessage}
                        </StatusMessage>
                      ) : null}
                    </FormContainer>
                  );
                }}
              </Formik>
            )}
          </Column>
        </ContactContent>
      </ContactWrapper>
      {showToast && toastMessage ? (
        <FeedbackToast
          message={toastMessage}
          type={toastType}
          options={toastOptions}
        />
      ) : null}
    </ContactContainer>
  );
};

export default ContactSection;

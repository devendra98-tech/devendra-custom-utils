import { useEffect } from "react";
import { toast, ToastContainer, ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styled from "styled-components";

export type ToastType = "success" | "warning" | "error" | "info";

const ToastWrapper = styled.div`
  .Toastify__toast-container {
    padding: 12px;
  }

  .Toastify__toast {
    border-radius: 10px;
  }
`;

export type FeedbackToastProps = {
  message?: string;
  type?: ToastType;
  options?: ToastOptions;
};

const FeedbackToast = ({
  message,
  type = "success",
  options,
}: FeedbackToastProps) => {
  useEffect(() => {
    if (message) {
      toast[type](message, options);
    }
  }, [message, options, type]);

  return (
    <ToastWrapper>
      <ToastContainer
        position="top-right"
        autoClose={options?.autoClose ?? 3000}
        hideProgressBar={options?.hideProgressBar ?? true}
        newestOnTop={false}
        closeOnClick
        rtl={options?.rtl ?? false}
        draggable
        pauseOnHover
        theme={options?.theme ?? "colored"}
        closeButton={options?.closeButton ?? false}
      />
    </ToastWrapper>
  );
};

export default FeedbackToast;

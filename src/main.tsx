import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { attachErrorInterceptor } from "./helpers/config";
import "./style.css";

const ErrorInterceptor = attachErrorInterceptor((errorMessage: string) => {
  console.error(errorMessage);
});

const container = document.getElementById("app");

if (!container) {
  throw new Error("App root element was not found.");
}

createRoot(container).render(
  <StrictMode>
    <ErrorInterceptor>
      <App />
    </ErrorInterceptor>
  </StrictMode>,
);

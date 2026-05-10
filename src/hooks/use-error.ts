import type { ViewModel } from "../types";
import { useErrorInterceptor } from "../helpers/config";

function normalizeError(error: unknown): Error {
  if (error instanceof Error) return error;
  if (typeof error === "string") return new Error(error);

  return new Error("Unknown error");
}

export function useErrorLogger(componentName: string) {
  const { handleError, trace } = useErrorInterceptor();

  function sendErrorLog(error: unknown, errorSource = "event handler") {
    const componentTrace =
      trace[0] === componentName ? trace : [componentName, ...trace];

    handleError(
      normalizeError(error),
      { name: componentName, stack: componentTrace } satisfies ViewModel,
      errorSource,
    );
  }

  return { sendErrorLog };
}

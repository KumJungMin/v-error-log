import {
  Component,
  createContext,
  createElement,
  useContext,
  type ErrorInfo,
  type PropsWithChildren,
  type ReactNode,
} from "react";
import type { InterceptorHandler, ViewModel } from "../types";
import { beautifyError } from "./error";

const ErrorHandlerContext = createContext<InterceptorHandler | null>(null);
const ErrorTraceContext = createContext<string[]>([]);

interface ErrorBoundaryProps extends PropsWithChildren {
  errorHandler: InterceptorHandler;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    this.props.errorHandler(
      beautifyError(error, { stack: info.componentStack } satisfies ViewModel, "render"),
    );
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        this.props.fallback ??
        createElement(
          "section",
          { className: "panel panel-alert" },
          createElement("p", { className: "eyebrow" }, "Render failure captured"),
          createElement("h2", null, "컴포넌트 렌더링 에러를 감지했습니다."),
          createElement(
            "p",
            { className: "muted" },
            "콘솔에서 포맷된 에러 메시지와 컴포넌트 스택을 확인할 수 있습니다.",
          ),
        )
      );
    }

    return this.props.children;
  }
}

interface ErrorInterceptorProps extends PropsWithChildren {
  fallback?: ReactNode;
}

export const attachErrorInterceptor =
  (errorHandler: InterceptorHandler) =>
  ({ children, fallback }: ErrorInterceptorProps): ReactNode =>
    createElement(
      ErrorHandlerContext.Provider,
      { value: errorHandler },
      createElement(ErrorBoundary, { errorHandler, fallback }, children),
    );

export function ErrorTrace({
  children,
  name,
}: PropsWithChildren<{ name: string }>): ReactNode {
  const parentTrace = useContext(ErrorTraceContext);

  return createElement(
    ErrorTraceContext.Provider,
    { value: [name, ...parentTrace] },
    children,
  );
}

export function useErrorInterceptor() {
  const errorHandler = useContext(ErrorHandlerContext);
  const trace = useContext(ErrorTraceContext);

  function handleError(error: Error, vm?: ViewModel, errorSource?: string | null) {
    const errorMessage = beautifyError(error, vm, errorSource);

    if (errorHandler) {
      errorHandler(errorMessage);
      return;
    }

    console.error(errorMessage);
  }

  return { handleError, trace };
}

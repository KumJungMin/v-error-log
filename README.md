# v-error-log

React 버전 에러 로그 추적 예제입니다.

## 사용 예시

```tsx
// main.tsx

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import App from "./App";
import { attachErrorInterceptor } from "./helpers/config";

const ErrorInterceptor = attachErrorInterceptor((errorMessage: string) => {
  console.error(errorMessage);
});

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <ErrorInterceptor>
      <App />
    </ErrorInterceptor>
  </StrictMode>,
);
```

이벤트 핸들러나 비동기 작업은 React Error Boundary가 직접 잡지 못하므로, 컴포넌트 내부에서는 `useErrorLogger`를 같이 사용합니다.

```tsx
import { ErrorTrace } from "./helpers/config";
import { useErrorLogger } from "./hooks/use-error";

function Sample() {
  const { sendErrorLog } = useErrorLogger("Sample");

  function handleClick() {
    try {
      throw new Error("Sample click handler failed.");
    } catch (error) {
      sendErrorLog(error, "event handler");
    }
  }

  return (
    <ErrorTrace name="Sample">
      <button onClick={handleClick}>Track click error</button>
    </ErrorTrace>
  );
}
```

## 콘솔 예시

<img src="./public/example_2.png" />

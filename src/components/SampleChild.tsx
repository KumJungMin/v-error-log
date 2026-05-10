import { useState } from "react";
import { ErrorTrace } from "../helpers/config";
import { useErrorLogger } from "../hooks/use-error";

export default function SampleChild() {
  const [count, setCount] = useState(0);
  const { sendErrorLog } = useErrorLogger("SampleChild");

  function handleAsyncError() {
    window.setTimeout(() => {
      try {
        throw new Error("SampleChild async task failed.");
      } catch (error) {
        sendErrorLog(error, "async callback");
      }
    }, 150);
  }

  return (
    <ErrorTrace name="SampleChild">
      <section className="panel panel-contrast">
        <p className="eyebrow">Manual trace demo</p>
        <h2>이벤트와 비동기 에러는 훅으로 직접 추적합니다.</h2>
        <p className="muted">
          Error Boundary가 잡지 못하는 영역은 <code>useErrorLogger</code>로 동일한
          포맷의 로그를 남길 수 있습니다.
        </p>

        <div className="actions">
          <button type="button" onClick={handleAsyncError}>
            Track async error
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setCount((value) => value + 1);
            }}
          >
            Count is: {count}
          </button>
        </div>
      </section>
    </ErrorTrace>
  );
}

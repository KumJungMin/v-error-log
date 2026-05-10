import { ErrorTrace } from "../helpers/config";
import { useErrorLogger } from "../hooks/use-error";

interface SampleProps {
  onItemClicked: () => void;
  shouldCrash: boolean;
}

export default function Sample({ onItemClicked, shouldCrash }: SampleProps) {
  const { sendErrorLog } = useErrorLogger("Sample");

  if (shouldCrash) {
    throw new Error("Sample component render crashed after parent update.");
  }

  function handleTrackedClickError() {
    try {
      throw new Error("Sample click handler failed.");
    } catch (error) {
      sendErrorLog(error);
    }
  }

  return (
    <ErrorTrace name="Sample">
      <div className="card">
        <h3>Sample Component</h3>
        <p className="muted">
          첫 번째 버튼은 클릭 에러를 수동 기록하고, 두 번째 버튼은 렌더링 에러를
          발생시킵니다.
        </p>

        <div className="actions">
          <button type="button" onClick={handleTrackedClickError}>
            Track click error
          </button>
          <button type="button" className="secondary" onClick={onItemClicked}>
            Trigger render crash
          </button>
        </div>
      </div>
    </ErrorTrace>
  );
}

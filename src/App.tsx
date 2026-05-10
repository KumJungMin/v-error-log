import TreeParent from "./components/TreeParent";
import SampleChild from "./components/SampleChild";
import { ErrorTrace } from "./helpers/config";

export default function App() {
  return (
    <ErrorTrace name="App">
      <main className="shell">
        <section className="hero">
          <p className="eyebrow">React Error Trace</p>
          <h1>렌더링 에러와 이벤트 에러를 같은 포맷으로 추적합니다.</h1>
          <p className="lead">
            Error Boundary는 렌더링 실패를 잡고, <code>useErrorLogger</code>는 클릭과
            비동기 작업에서 발생한 예외를 수동으로 기록합니다.
          </p>
        </section>

        <div className="grid">
          <TreeParent />
          <SampleChild />
        </div>
      </main>
    </ErrorTrace>
  );
}

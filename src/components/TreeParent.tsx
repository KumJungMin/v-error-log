import { useState } from "react";
import Sample from "./Sample";
import { ErrorTrace } from "../helpers/config";

export default function TreeParent() {
  const [shouldCrash, setShouldCrash] = useState(false);

  return (
    <ErrorTrace name="TreeParent">
      <section className="panel">
        <p className="eyebrow">Boundary demo</p>
        <h2>부모 컴포넌트에서 자식 렌더링 에러를 유도합니다.</h2>
        <p className="muted">
          두 번째 버튼을 누르면 상태 변경 후 자식 컴포넌트가 렌더링 중 에러를
          발생시키고, Error Boundary가 컴포넌트 스택과 함께 로그를 남깁니다.
        </p>

        <Sample
          shouldCrash={shouldCrash}
          onItemClicked={() => {
            setShouldCrash(true);
          }}
        />
      </section>
    </ErrorTrace>
  );
}

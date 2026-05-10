import { describe, expect, it } from "vitest";
import {
  formatComponentName,
  generateComponentTrace,
} from "@/helpers/component";
import type { ViewModel } from "@/types";

const createMockViewModel = (overrides?: Partial<ViewModel>): ViewModel => ({
  ...overrides,
});

describe("formatComponentName 함수", () => {
  it("만약 vm이 undefined이면 <Anonymous>를 반환해야 합니다", () => {
    expect(formatComponentName(undefined)).toBe("<Anonymous>");
  });

  it("만약 vm이 root이면 <Root>를 반환해야 합니다", () => {
    const vm = createMockViewModel({ isRoot: true });

    expect(formatComponentName(vm)).toBe("<Root>");
  });

  it("만약 vm이 name을 가지고 있으면 해당 이름을 반환해야 합니다", () => {
    const vm = createMockViewModel({
      name: "MyComponent",
    });

    expect(formatComponentName(vm)).toBe("<MyComponent>");
  });

  it("컴포넌트 스택만 있으면 첫 번째 항목에서 이름을 추출해야 합니다", () => {
    const vm = createMockViewModel({
      stack: `
        at AnotherComponent (/src/components/AnotherComponent.tsx:10:5)
        at App (/src/App.tsx:8:3)
      `,
    });

    expect(formatComponentName(vm)).toBe("<AnotherComponent>");
  });

  it("파일 경로만 있으면 파일명으로 컴포넌트 이름을 추론해야 합니다", () => {
    const vm = createMockViewModel({
      filePath: "/path/to/TagComponent.tsx",
    });

    expect(formatComponentName(vm)).toBe(
      "<TagComponent> at /path/to/TagComponent.tsx",
    );
  });

  it("name과 filePath가 모두 있으면 name을 우선하여 반환해야 합니다", () => {
    const vm = createMockViewModel({
      name: "MyComponent",
      filePath: "/path/to/FileName.tsx",
    });

    expect(formatComponentName(vm)).toBe("<MyComponent> at /path/to/FileName.tsx");
  });

  it("이름 정보가 전혀 없으면 <Anonymous>를 반환해야 합니다", () => {
    const vm = createMockViewModel();
    expect(formatComponentName(vm)).toBe("<Anonymous>");
  });

  it("includeFile이 false인 경우 파일 경로를 포함하지 않아야 합니다", () => {
    const vm = createMockViewModel({
      name: "MyComponent",
      filePath: "/path/to/MyComponent.tsx",
    });

    expect(formatComponentName(vm, false)).toBe("<MyComponent>");
  });
});

describe("generateComponentTrace 함수", () => {
  it("만약 vm이 undefined이면 <Anonymous>를 반환해야 합니다", () => {
    expect(generateComponentTrace(undefined)).toBe("\n\n(found in <Anonymous>)");
  });

  it("만약 vm이 root이면 <Root>를 반환해야 합니다", () => {
    const vm = createMockViewModel({
      isRoot: true,
    });

    expect(generateComponentTrace(vm)).toBe("\n\n(found in <Root>)");
  });

  it("배열 스택이 있으면 컴포넌트 트리를 포맷해야 합니다", () => {
    const vm = createMockViewModel({
      stack: ["ChildComponent", "ParentComponent", "App"],
    });

    const expectedTrace = `

found in

---> <ChildComponent>
       <ParentComponent>
         <App>`;

    expect(generateComponentTrace(vm)).toBe(expectedTrace);
  });

  it("React componentStack 문자열을 파싱해야 합니다", () => {
    const vm = createMockViewModel({
      stack: `
        at ChildComponent (/src/components/ChildComponent.tsx:14:5)
        at ParentComponent (/src/components/ParentComponent.tsx:20:3)
        at App (/src/App.tsx:12:3)
      `,
    });

    const expectedTrace = `

found in

---> <ChildComponent>
       <ParentComponent>
         <App>`;

    expect(generateComponentTrace(vm)).toBe(expectedTrace);
  });
});

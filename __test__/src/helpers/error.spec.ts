import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import { beautifyError } from "@/helpers/error";
import {
  formatComponentName,
  generateComponentTrace,
} from "@/helpers/component";
import type { ViewModel } from "@/types";

vi.mock("@/helpers/component", () => ({
  formatComponentName: vi.fn(),
  generateComponentTrace: vi.fn(),
}));

describe("beautifyError", () => {
  const mockedFormatComponentName = formatComponentName as unknown as Mock;
  const mockedGenerateComponentTrace = generateComponentTrace as unknown as Mock;

  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("에러만 제공된 경우 에러 메시지와 스택만 포함해야 합니다", () => {
    const error = new Error("Test error");
    error.stack = "Error stack trace";

    const result = beautifyError(error);

    expect(result).toBe(`Error: Test error\n\n\nError stack trace`);
  });

  it("ViewModel이 제공된 경우 컴포넌트 이름과 컴포넌트 트레이스가 포함되어야 합니다", () => {
    const componentName = "TestComponent";
    const error = new Error("Test error");
    const vm: ViewModel = {
      name: componentName,
    };

    mockedFormatComponentName.mockReturnValue(componentName);
    mockedGenerateComponentTrace.mockReturnValue("Component Trace");

    const result = beautifyError(error, vm);

    expect(result).toContain("Error: Test error");
    expect(result).toContain(`Component: ${componentName}`);
    expect(result).toContain("Component Trace");
  });

  it("스택 트레이스가 없는 에러를 처리해야 합니다", () => {
    const error = new Error("Test error");
    Object.defineProperty(error, "stack", { value: undefined, writable: true });

    const result = beautifyError(error);

    expect(result).toBe("Error: Test error");
  });

  it("errorSource가 제공된 경우 해당 정보가 메시지에 포함되어야 합니다", () => {
    const error = new Error("Test error");
    const vm: ViewModel = {
      name: "TestComponent",
    };
    const errorSource = "event handler";

    mockedFormatComponentName.mockReturnValue("TestComponent");
    mockedGenerateComponentTrace.mockReturnValue("Component Trace");

    const result = beautifyError(error, vm, errorSource);

    expect(result).toContain("Error: Test error");
    expect(result).toContain("Component: TestComponent");
    expect(result).toContain(`Error Source: ${errorSource}`);
    expect(result).toContain("Component Trace");
  });

  it("errorSource가 null인 경우 해당 부분이 생략되어야 합니다", () => {
    const error = new Error("Test error");
    const vm: ViewModel = {
      name: "TestComponent",
    };

    mockedFormatComponentName.mockReturnValue("TestComponent");
    mockedGenerateComponentTrace.mockReturnValue("Component Trace");

    const result = beautifyError(error, vm, null);

    expect(result).toContain("Error: Test error");
    expect(result).toContain("Component: TestComponent");
    expect(result).toContain("Component Trace");
    expect(result).not.toContain("Error Source:");
  });

  it("ViewModel 없이 errorSource가 제공된 경우 해당 정보가 무시되어야 합니다", () => {
    const error = new Error("Test error");
    const errorSource = "render";

    const result = beautifyError(error, undefined, errorSource);

    expect(result).toContain("Error: Test error");
    expect(result).not.toContain("Error Source:");
  });
});

import type { ViewModel } from "../types";

const ROOT_COMPONENT_NAME = "<Root>";
const ANONYMOUS_COMPONENT_NAME = "<Anonymous>";

export function generateComponentTrace(vm?: ViewModel): string {
  const tree = normalizeComponentStack(vm);

  if (tree.length > 0) {
    return formatTree(tree);
  }

  return `\n\n(found in ${formatComponentName(vm)})`;
}

export function formatComponentName(
  vm?: ViewModel,
  includeFile = true,
): string {
  if (!vm) return ANONYMOUS_COMPONENT_NAME;
  if (vm.isRoot) return ROOT_COMPONENT_NAME;

  const name =
    vm.name?.trim() || extractComponentName(vm.stack) || extractFileName(vm.filePath);
  const componentName = name ? `<${name}>` : ANONYMOUS_COMPONENT_NAME;
  const filePath = vm.filePath && includeFile ? `at ${vm.filePath}` : "";

  return filePath ? `${componentName} ${filePath}` : componentName;
}

function normalizeComponentStack(vm?: ViewModel): string[] {
  if (!vm?.stack) return [];

  const entries = Array.isArray(vm.stack) ? vm.stack : vm.stack.split("\n");

  return entries
    .map((entry) => extractComponentName(entry))
    .filter((name): name is string => Boolean(name));
}

function formatTree(tree: string[]) {
  const result = tree
    .map((componentName, index) => {
      const prefix = index === 0 ? "--->" : " ".repeat(4 + index * 2);
      return `${prefix} ${formatComponentName({ name: componentName }, false)}`;
    })
    .join("\n");

  return `\n\nfound in\n\n${result}`;
}

function extractComponentName(stack?: string | string[] | null): string | null {
  if (!stack) return null;

  const firstEntry = Array.isArray(stack)
    ? stack[0]
    : stack
        .split("\n")
        .map((line) => line.trim())
        .find(Boolean);

  if (!firstEntry) return null;

  const reactMatch =
    firstEntry.match(/^at\s+([A-Za-z0-9_$.]+)/) ??
    firstEntry.match(/^in\s+([A-Za-z0-9_$.]+)/);

  if (reactMatch?.[1]) return reactMatch[1];
  if (firstEntry.startsWith("<") && firstEntry.endsWith(">")) {
    return firstEntry.slice(1, -1);
  }

  return firstEntry.trim();
}

function extractFileName(filePath?: string): string | null {
  if (!filePath) return null;

  const match = filePath.match(/([^/\\]+)\.[a-z0-9]+$/i);
  return match?.[1] ?? null;
}

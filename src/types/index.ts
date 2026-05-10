export type InterceptorHandler = (errorMessage: string) => void;

export interface ViewModel {
  name?: string;
  stack?: string | string[] | null;
  filePath?: string;
  isRoot?: boolean;
}

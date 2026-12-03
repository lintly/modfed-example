/// <reference types="vite/client" />

declare module 'operator_app/Operator' {
  import type { ComponentType } from 'react';

  export interface OperatorProps {
    count?: number;
    onCountChange?: (nextCount: number) => void;
  }

  export const Operator: ComponentType<OperatorProps>;
  export default Operator;
}

declare module 'diagnostics_app/Diagnostics' {
  import type { ComponentType } from 'react';

  export interface DiagnosticsProps {
    count?: number;
    onCountChange?: (nextCount: number) => void;
  }

  export const Diagnostics: ComponentType<DiagnosticsProps>;
  export default Diagnostics;
}

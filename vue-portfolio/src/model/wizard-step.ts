import type { WizardStepStatus } from "./wizard-step-status"

export type WizardStep = {
  key?: string;
  name: string;
  component: any;
  visible: boolean;
  status?: WizardStepStatus;
}

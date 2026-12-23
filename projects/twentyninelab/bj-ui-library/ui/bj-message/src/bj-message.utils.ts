import { UiMessageSeverity } from '@twentyninelab/bj-ui-library/models/ui';

export const MESSAGE_ICONS: Record<UiMessageSeverity, string> = {
  info: 'fas fa-circle-info',
  success: 'fas fa-circle-check',
  warning: 'fas fa-triangle-exclamation',
  error: 'fas fa-circle-exclamation',
};

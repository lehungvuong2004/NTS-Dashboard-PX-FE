export interface GenerralToast {
  type: "success" | "error" | "warning" | "info";
  message: string;
}
  
export interface GenerralConfirmation {
  title: string;
  description: string;
  onConfirm?: () => void;
}

export interface GenerralCategory {
  id: string;
  pid: string | null;
  label: string;
  path: string;
  icon: string;
  template: string;
}
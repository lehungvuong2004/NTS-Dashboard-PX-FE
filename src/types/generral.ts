export interface GenerralToast {
  type: "success" | "error" | "warning" | "info";
  message: string;
}
  
export interface GenerralConfirmation {
  title: string;
  description: string;
  onConfirm?: () => void;
}

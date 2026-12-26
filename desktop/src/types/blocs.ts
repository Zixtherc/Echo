export type BlockCategory = "trigger" | "media" | "system" | "delay" | "danger";

export type BlockData = {
  id: string;
  type: string;
  category: BlockCategory;
  title: string;
  subtitle?: string;
  delaySec?: number;
  cancelable?: boolean;
  isTrigger?: boolean;
};

export type Importance = "必須" | "準必須" | "選択";
export type ItemStatus = "未" | "URLあり" | "保留" | "兼用" | "購入済";

export type SubCategory = {
  id: string;
  name: string;
  importance: Importance;
  urls: string[];
  purchased: boolean;
  onHold?: boolean;
  memo?: string;
  tags?: string[];
};

export type Category = {
  id: string;
  name: string;
  subCategories: SubCategory[];
};

export type AppState = {
  philosophy: string;
  categories: Category[];
  updatedAt: string;
};

export type ProgressRate = {
  total: number;
  done: number;
  pct: number;
};

export type DuplicateInfo = {
  categoryName: string;
  subCategoryName: string;
};


export interface Category {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
}

export interface Theme {
  id: string;
  name: string;
  description: string | null;
  category_id: string | null;
  created_at: string;
}

export interface Formation {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  duration: number;
  level: string;
  price: number;
  category_id: string | null;
  theme_id: string | null;
  status: string;
  type: string;
  scheduled_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface FormationWithDetails extends Formation {
  categories?: Category | null;
  themes?: Theme | null;
}

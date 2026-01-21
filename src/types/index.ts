export interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface ApiResponse<T> {
  data: T;
  timestamp: string;
  cached: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

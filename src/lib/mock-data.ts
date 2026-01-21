import type { Post, Product, User } from '@/types';

// Simulate database with in-memory data
let posts: Post[] = [
  {
    id: 1,
    title: 'Getting Started with Next.js',
    content: 'Next.js is a React framework that enables server-side rendering and static site generation.',
    author: 'Jane Doe',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 2,
    title: 'Understanding Server Components',
    content: 'React Server Components allow you to render components on the server, reducing client-side JavaScript.',
    author: 'John Smith',
    createdAt: '2024-01-16T14:30:00Z',
  },
  {
    id: 3,
    title: 'Caching Strategies in Next.js',
    content: 'Learn about the different caching mechanisms in Next.js including data cache and full route cache.',
    author: 'Alice Johnson',
    createdAt: '2024-01-17T09:15:00Z',
  },
];

const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    description: 'High-quality wireless headphones with noise cancellation.',
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    price: 149.99,
    description: 'RGB mechanical keyboard with Cherry MX switches.',
    category: 'Electronics',
  },
  {
    id: 3,
    name: 'Coffee Mug',
    price: 14.99,
    description: 'Ceramic mug with heat-resistant handle.',
    category: 'Kitchen',
  },
  {
    id: 4,
    name: 'Desk Lamp',
    price: 39.99,
    description: 'LED desk lamp with adjustable brightness.',
    category: 'Office',
  },
];

const users: User[] = [
  { id: 1, name: 'Jane Doe', email: 'jane@example.com', role: 'Admin' },
  { id: 2, name: 'John Smith', email: 'john@example.com', role: 'Editor' },
  { id: 3, name: 'Alice Johnson', email: 'alice@example.com', role: 'User' },
];

// Simulate network delay
export async function delay(ms: number = 1000): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Posts
export async function getPosts(delayMs: number = 500): Promise<Post[]> {
  await delay(delayMs);
  return [...posts];
}

export async function getPost(id: number): Promise<Post | null> {
  await delay(300);
  return posts.find((p) => p.id === id) || null;
}

export async function createPost(data: Omit<Post, 'id' | 'createdAt'>): Promise<Post> {
  await delay(500);
  const newPost: Post = {
    ...data,
    id: Math.max(...posts.map((p) => p.id)) + 1,
    createdAt: new Date().toISOString(),
  };
  posts = [...posts, newPost];
  return newPost;
}

// Products
export async function getProducts(delayMs: number = 500): Promise<Product[]> {
  await delay(delayMs);
  return [...products];
}

export async function getProduct(id: number): Promise<Product | null> {
  await delay(300);
  return products.find((p) => p.id === id) || null;
}

// Users
export async function getUsers(): Promise<User[]> {
  await delay(400);
  return [...users];
}

export async function getUser(id: number): Promise<User | null> {
  await delay(200);
  return users.find((u) => u.id === id) || null;
}

// Generate random data for demonstrations
export function generateRandomNumber(): number {
  return Math.floor(Math.random() * 1000);
}

export function generateTimestamp(): string {
  return new Date().toISOString();
}

// For ISR demonstration - data that changes
let visitorCount = 100;
export function getVisitorCount(): number {
  visitorCount += Math.floor(Math.random() * 10) + 1;
  return visitorCount;
}

// For revalidation demonstration
let lastUpdated = new Date().toISOString();
export function getLastUpdated(): string {
  return lastUpdated;
}

export function updateTimestamp(): string {
  lastUpdated = new Date().toISOString();
  return lastUpdated;
}

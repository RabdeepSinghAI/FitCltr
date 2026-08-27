import { apiClient } from './client';

export type ClothingCategory = 'TOP' | 'BOTTOM' | 'SHOES' | 'OUTERWEAR' | 'ACCESSORY';

export interface ClothingItem {
  id: string;
  imageUrl: string;
  category: ClothingCategory;
  color: string | null;
  occasion: string | null;
  isGymItem: boolean;
  performanceTags: string[];
  aiLabels: string[];
  createdAt: string;
}

export interface CreateClothingItemInput {
  image: File;
  category: ClothingCategory;
  color?: string;
  occasion?: string;
  isGymItem?: boolean;
  performanceTags?: string[];
}

export async function listClosetItems(gymOnly = false) {
  const { data } = await apiClient.get<ClothingItem[]>('/closet', { params: gymOnly ? { gymOnly } : {} });
  return data;
}

export async function createClosetItem(input: CreateClothingItemInput) {
  const formData = new FormData();
  formData.append('image', input.image);
  formData.append('category', input.category);
  if (input.color) formData.append('color', input.color);
  if (input.occasion) formData.append('occasion', input.occasion);
  if (input.isGymItem !== undefined) formData.append('isGymItem', String(input.isGymItem));
  if (input.performanceTags) formData.append('performanceTags', JSON.stringify(input.performanceTags));

  const { data } = await apiClient.post<ClothingItem>('/closet', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function deleteClosetItem(id: string) {
  await apiClient.delete(`/closet/${id}`);
}

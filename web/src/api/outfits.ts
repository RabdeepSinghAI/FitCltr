import { apiClient } from './client';
import type { ClothingItem } from './closet';

export interface Outfit {
  id: string;
  name: string;
  occasion: string | null;
  rating: number | null;
  createdAt: string;
  items: { clothingItem: ClothingItem }[];
}

export interface CreateOutfitInput {
  name: string;
  occasion?: string;
  clothingItemIds: string[];
  rating?: number;
}

export async function listOutfits(gymOnly = false) {
  const { data } = await apiClient.get<Outfit[]>('/outfits', { params: gymOnly ? { gymOnly } : {} });
  return data;
}

export async function createOutfit(input: CreateOutfitInput) {
  const { data } = await apiClient.post<Outfit>('/outfits', input);
  return data;
}

export async function deleteOutfit(id: string) {
  await apiClient.delete(`/outfits/${id}`);
}

import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createClosetItem,
  deleteClosetItem,
  listClosetItems,
  type ClothingCategory,
} from '../api/closet';

const CATEGORIES: ClothingCategory[] = ['TOP', 'BOTTOM', 'SHOES', 'OUTERWEAR', 'ACCESSORY'];
const PERFORMANCE_TAGS = ['compression', 'breathable', 'moisture-wicking'];

export function ClosetPage() {
  const queryClient = useQueryClient();
  const [gymOnly, setGymOnly] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [category, setCategory] = useState<ClothingCategory>('TOP');
  const [color, setColor] = useState('');
  const [occasion, setOccasion] = useState('');
  const [isGymItem, setIsGymItem] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const { data: items, isLoading } = useQuery({
    queryKey: ['closet', gymOnly],
    queryFn: () => listClosetItems(gymOnly),
  });

  const createMutation = useMutation({
    mutationFn: createClosetItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['closet'] });
      setFile(null);
      setColor('');
      setOccasion('');
      setIsGymItem(false);
      setSelectedTags([]);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteClosetItem,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['closet'] }),
  });

  function toggleTag(tag: string) {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!file) return;
    createMutation.mutate({
      image: file,
      category,
      color: color || undefined,
      occasion: occasion || undefined,
      isGymItem,
      performanceTags: selectedTags,
    });
  }

  return (
    <div className="closet-page">
      <h1>My Closet</h1>

      <form className="upload-form" onSubmit={handleSubmit}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          required
        />
        <select value={category} onChange={(e) => setCategory(e.target.value as ClothingCategory)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input placeholder="Color (optional)" value={color} onChange={(e) => setColor(e.target.value)} />
        <input
          placeholder="Occasion (optional)"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        />
        <label className="checkbox">
          <input type="checkbox" checked={isGymItem} onChange={(e) => setIsGymItem(e.target.checked)} />
          Gym item
        </label>
        {isGymItem && (
          <div className="tag-picker">
            {PERFORMANCE_TAGS.map((tag) => (
              <label key={tag} className="checkbox">
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag)}
                  onChange={() => toggleTag(tag)}
                />
                {tag}
              </label>
            ))}
          </div>
        )}
        <button type="submit" disabled={createMutation.isPending || !file}>
          {createMutation.isPending ? 'Uploading…' : 'Add to closet'}
        </button>
        {createMutation.isError && <p className="error">Upload failed. Check API image storage config.</p>}
      </form>

      <label className="checkbox">
        <input type="checkbox" checked={gymOnly} onChange={(e) => setGymOnly(e.target.checked)} />
        Gym fits only
      </label>

      {isLoading && <p>Loading closet…</p>}

      <div className="closet-grid">
        {items?.map((item) => (
          <div key={item.id} className="closet-item">
            <img src={item.imageUrl} alt={item.category} />
            <p>{item.category}</p>
            {item.color && <p className="muted">{item.color}</p>}
            {item.isGymItem && <span className="badge">Gym</span>}
            {item.performanceTags.length > 0 && (
              <p className="muted">{item.performanceTags.join(', ')}</p>
            )}
            <button onClick={() => deleteMutation.mutate(item.id)}>Remove</button>
          </div>
        ))}
        {items?.length === 0 && <p>No items yet — upload your first piece above.</p>}
      </div>
    </div>
  );
}

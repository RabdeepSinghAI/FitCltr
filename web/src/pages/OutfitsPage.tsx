import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { listClosetItems } from '../api/closet';
import { createOutfit, deleteOutfit, listOutfits } from '../api/outfits';

export function OutfitsPage() {
  const queryClient = useQueryClient();
  const [gymOnly, setGymOnly] = useState(false);
  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState('');
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);

  const { data: closetItems } = useQuery({ queryKey: ['closet', false], queryFn: () => listClosetItems() });
  const { data: outfits, isLoading } = useQuery({
    queryKey: ['outfits', gymOnly],
    queryFn: () => listOutfits(gymOnly),
  });

  const createMutation = useMutation({
    mutationFn: createOutfit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['outfits'] });
      setName('');
      setOccasion('');
      setSelectedItemIds([]);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteOutfit,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['outfits'] }),
  });

  function toggleItem(id: string) {
    setSelectedItemIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (selectedItemIds.length === 0) return;
    createMutation.mutate({ name, occasion: occasion || undefined, clothingItemIds: selectedItemIds });
  }

  return (
    <div className="outfits-page">
      <h1>Outfit Builder</h1>

      <form className="outfit-form" onSubmit={handleSubmit}>
        <input placeholder="Outfit name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input
          placeholder="Occasion (optional)"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        />

        <p>Select items:</p>
        <div className="item-picker">
          {closetItems?.map((item) => (
            <label key={item.id} className="item-picker-option">
              <input
                type="checkbox"
                checked={selectedItemIds.includes(item.id)}
                onChange={() => toggleItem(item.id)}
              />
              <img src={item.imageUrl} alt={item.category} />
              <span>{item.category}</span>
            </label>
          ))}
        </div>

        <button type="submit" disabled={createMutation.isPending || selectedItemIds.length === 0}>
          {createMutation.isPending ? 'Saving…' : 'Save outfit'}
        </button>
      </form>

      <label className="checkbox">
        <input type="checkbox" checked={gymOnly} onChange={(e) => setGymOnly(e.target.checked)} />
        Gym fits only
      </label>

      {isLoading && <p>Loading outfits…</p>}

      <div className="outfit-grid">
        {outfits?.map((outfit) => (
          <div key={outfit.id} className="outfit-card">
            <h3>{outfit.name}</h3>
            {outfit.occasion && <p className="muted">{outfit.occasion}</p>}
            <div className="outfit-thumbs">
              {outfit.items.map(({ clothingItem }) => (
                <img key={clothingItem.id} src={clothingItem.imageUrl} alt={clothingItem.category} />
              ))}
            </div>
            <button onClick={() => deleteMutation.mutate(outfit.id)}>Delete</button>
          </div>
        ))}
        {outfits?.length === 0 && <p>No outfits saved yet.</p>}
      </div>
    </div>
  );
}

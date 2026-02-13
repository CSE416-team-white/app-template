import { useState } from 'react';

// Feature-specific hooks go here.
// This is an example — delete it when you start building real features.

export function useExampleFilter() {
  const [search, setSearch] = useState('');

  const filter = <T extends { title: string }>(items: T[]) =>
    items.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()),
    );

  return { search, setSearch, filter };
}

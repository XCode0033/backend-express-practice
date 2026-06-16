// In-memory data store
// TODO Week 4+: Replace with real database connection

type BaseRecord = { id: number; createdAt: string; updatedAt?: string };

type InternalStore<T extends BaseRecord> = { records: T[]; nextId: number };

const stores: Record<string, InternalStore<BaseRecord>> = {};

function createStore<T extends BaseRecord>(name: string) {
  if (!stores[name]) {
    stores[name] = { records: [], nextId: 1 };
  }

  const store = stores[name] as InternalStore<T>;

  return {
    getAll(): T[] {
      return [...store.records];
    },

    getById(id: string | number): T | null {
      return store.records.find(r => r.id === Number(id)) ?? null;
    },

    insert(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): T {
      const record = { id: store.nextId++, ...data, createdAt: new Date().toISOString() } as T;
      store.records.push(record);
      return record;
    },

    update(id: string | number, data: Partial<Omit<T, 'id' | 'createdAt'>>): T | null {
      const index = store.records.findIndex(r => r.id === Number(id));
      if (index === -1) return null;
      store.records[index] = { ...store.records[index], ...data, updatedAt: new Date().toISOString() };
      return store.records[index];
    },

    delete(id: string | number): T | null {
      const index = store.records.findIndex(r => r.id === Number(id));
      if (index === -1) return null;
      const [deleted] = store.records.splice(index, 1);
      return deleted;
    },
  };
}

export { createStore, BaseRecord };

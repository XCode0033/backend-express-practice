"use strict";
// In-memory data store
// TODO Week 4+: Replace with real database connection
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStore = createStore;
const stores = {};
function createStore(name) {
    if (!stores[name]) {
        stores[name] = { records: [], nextId: 1 };
    }
    const store = stores[name];
    return {
        getAll() {
            return [...store.records];
        },
        getById(id) {
            return store.records.find(r => r.id === Number(id)) ?? null;
        },
        insert(data) {
            const record = { id: store.nextId++, ...data, createdAt: new Date().toISOString() };
            store.records.push(record);
            return record;
        },
        update(id, data) {
            const index = store.records.findIndex(r => r.id === Number(id));
            if (index === -1)
                return null;
            store.records[index] = { ...store.records[index], ...data, updatedAt: new Date().toISOString() };
            return store.records[index];
        },
        delete(id) {
            const index = store.records.findIndex(r => r.id === Number(id));
            if (index === -1)
                return null;
            const [deleted] = store.records.splice(index, 1);
            return deleted;
        },
    };
}

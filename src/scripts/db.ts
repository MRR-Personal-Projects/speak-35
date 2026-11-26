// Recordings are saved in the browser (IndexedDB), on this device only.

export interface Recording {
  key: string; // "day-0" … "day-35"
  blob: Blob;
  seconds: number;
  date: string;
}

const DB = 'speak35';
const STORE = 'recordings';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'key' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => {
      db.close();
      resolve(req.result);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
    tx.onabort = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export const saveRecording = (r: Recording) => run('readwrite', (s) => s.put(r));
export const getRecording = (key: string) => run<Recording | undefined>('readonly', (s) => s.get(key));
export const allRecordings = () => run<Recording[]>('readonly', (s) => s.getAll());
export const deleteRecording = (key: string) => run('readwrite', (s) => s.delete(key));
export const clearRecordings = () => run('readwrite', (s) => s.clear());

export function dayOfKey(key: string): number {
  return Number(key.replace('day-', ''));
}

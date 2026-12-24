/* Delays that belong to a round. Leaving the round cancels them all, so
   nothing speaks or changes screen after the child has gone back. */
export function makeTimers(){
  const ids = new Set();
  return {
    after(ms, fn){
      const id = setTimeout(() => { ids.delete(id); fn(); }, ms);
      ids.add(id);
    },
    clear(){ ids.forEach(clearTimeout); ids.clear(); }
  };
}

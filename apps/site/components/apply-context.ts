import { CONTEXTS } from '@bezel-labs/tritium';
import { CONTEXT_STORAGE_KEY } from '@/lib/site';

/** Apply only bundled themes before paint. Live themes need Bezel's validated stylesheet first. */
export function contextScript() {
  return `(function(){
    try {
      var params = new URLSearchParams(location.search);
      var global = (params.get('globals') || '').match(/(?:^|[,;])context:([^,;]+)/);
      if (window.parent !== window && global) return;
      var name = params.get('context') || (global && global[1]) || localStorage.getItem(${JSON.stringify(CONTEXT_STORAGE_KEY)});
      if (name !== 'default' && ${JSON.stringify(CONTEXTS)}.includes(name)) document.documentElement.classList.add(name);
    } catch(e) {}
  })()`;
}

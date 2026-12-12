/* Read appearance before first paint, without touching existing personal data. */
(()=>{if(typeof document==='undefined')return;const keys=['washi','editorial','liquid','frost','aurora','modern','seiran'];let value='editorial';try{const saved=localStorage.getItem('lifestart-theme-v1');if(keys.includes(saved))value=saved;}catch{}document.documentElement.dataset.theme=value;})();

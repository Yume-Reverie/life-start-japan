'use strict';

// Keep the original keys so opening a previous version never requires a migration.
const LifeRecords=(()=>{
  const seen=new Map(), failed=new Map();
  function read(key){
    const raw=localStorage.getItem(key);
    const value=JSON.parse(raw??'{}');
    if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid local record');
    seen.set(key,raw);
    return value;
  }
  // A page visit changes recents even when no user record has changed.
  function current(key,raw){
    const before=seen.get(key);
    if(raw===before)return true;
    if(key!==V15_KEY||!raw||!before)return false;
    const withoutRecent=s=>{const data=JSON.parse(s);delete data.recent;return JSON.stringify(data);};
    return withoutRecent(raw)===withoutRecent(before);
  }
  function status(){
    if(typeof v26L!=='function'||!document.body)return;
    let bar=document.getElementById('record-alert');
    if(!failed.size){bar?.remove();return;}
    if(!bar){
      bar=el('aside','record-alert');
      bar.id='record-alert';
      bar.setAttribute('role','alert');
      document.body.append(bar);
    }
    const warning=[...failed.values()].includes('stale')?
      v26L('其他标签页已修改记录。本页更改未保存，请先导出再刷新。|別タブで変更されました。未保存の内容を出力して再読込してください。|Another tab changed your records. Export unsaved edits before reloading.|다른 탭에서 변경했습니다. 새로고침 전에 저장되지 않은 내용을 내보내세요.|Thẻ khác vừa thay đổi dữ liệu. Xuất bản chưa lưu trước khi tải lại.|အခြားတဘ်တွင် ပြောင်းလဲထားသည်။ ပြန်မတင်မီ ထုတ်ယူပါ။'):
      v26L('本机记录无法读写。请检查存储空间和浏览器权限。|端末に読み書きできません。空き容量と権限を確認してください。|Local records unavailable. Check free space and browser permissions.|저장 공간과 브라우저 권한을 확인하세요.|Kiểm tra dung lượng và quyền trình duyệt.|သိုလှောင်မှုနှင့် ခွင့်ပြုချက်ကို စစ်ပါ။');
    const a=el('a','',v26L('设置与备份|設定とバックアップ|Settings & backup|설정 및 백업|Cài đặt và sao lưu|ဆက်တင်နှင့် အရန်သိမ်း'));
    a.href='#my-life-settings';
    bar.replaceChildren(el('span','',warning),a);
  }
  function commit(entries){
    const old=new Map(),changed=[];
    for(const [key] of entries){
      const raw=localStorage.getItem(key);
      if(seen.has(key)&&!current(key,raw))throw Error('stale');
      old.set(key,raw);
    }
    try{
      for(const [key,value] of entries){
        if(value===old.get(key))continue;
        localStorage.setItem(key,value);
        changed.push(key);
      }
    }catch(err){
      let partial=false;
      for(const key of changed.reverse()){
        try{if(old.get(key)===null)localStorage.removeItem(key);else localStorage.setItem(key,old.get(key));}
        catch{partial=true;}
      }
      if(partial)throw Error('partial');
      throw err;
    }
    for(const [key,value] of entries){
      if(seen.has(key))seen.set(key,value);
      failed.delete(key);
    }
  }
  function write(key,value){
    try{
      if(!seen.has(key))throw Error('unreadable');
      commit([[key,JSON.stringify(value)]]);
    }catch(err){failed.set(key,err.message);status();throw err;}
    status();
  }
  function counts(personal,site){
    return [
      [v26L('待办|予定|Tasks|할 일|Việc cần làm|လုပ်စရာ'),personal.tasks.length],
      [v26L('工时记录|勤務記録|Shifts|근무 기록|Ca làm|အလုပ်ချိန်'),personal.hours.length],
      [v26L('收支记录|家計簿|Transactions|거래|Giao dịch|ငွေစာရင်း'),personal.center.ledger.length],
      [v26L('收藏|お気に入り|Favorites|즐겨찾기|Yêu thích|အကြိုက်ဆုံး'),site.favorites?.length||0]
    ];
  }
  function preview(name,personal,site){
    const next=counts(personal,site);
    return [name,...counts(v15State,state).map(([k,n],i)=>k+'   '+n+' → '+next[i][1])].join('\n')+'\n\n';
  }
  if(typeof window!=='undefined')window.addEventListener('load',()=>{
    if(v2400Locked)failed.set(V15_KEY,'unreadable');
    if(!seen.has(KEY))failed.set(KEY,'unreadable');
    status();
  });
  return {read,write,commit,counts,preview};
})();

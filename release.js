'use strict';
// Current release copy is separate from the preserved historical release notes.
const RELEASE_COPY={
 zh:['个人项目 · 请以官方资料为准。译文为辅助说明。','使用说明','个人开发 · v1.2.1','本项目使用生成式 AI 辅助开发和整理资料，未获学校或行政机构认证。','可作为辅助参考；使用机构应核对适用性，不能替代学校或主管机关的正式指导。','行政条件、费用与期限可能变化。译文未经官方认证；重要事项请核对原文和主管窗口。','专题指南'],
 'zh-Hant':['個人專案 · 請以官方資料為準。譯文為輔助說明。','使用說明','個人開發 · v1.2.1','本專案使用生成式 AI 協助開發與整理資料，未獲學校或行政機關認證。','可作為輔助參考；使用機構應核對適用性，不能取代學校或主管機關的正式指導。','行政條件、費用與期限可能變動。譯文未經官方認證；重要事項請核對原文與主管窗口。','主題指南'],
 ja:['個人プロジェクト · 公式情報を優先し、翻訳は理解の補助としてご利用ください。','利用上の注意','個人開発 · v1.2.1','生成AIを開発・資料整理の補助に利用しています。学校や行政機関による認証は受けていません。','補助資料としてご利用ください。利用機関で適用条件を確認し、学校や担当機関の正式な指導に代わるものとして扱わないでください。','制度・費用・期限は変更される場合があります。翻訳は公的認証を受けていません。重要事項は原文と担当窓口で確認してください。','テーマ別ガイド'],
 en:['Independent project · Official information takes priority; translations are reading aids.','Use & disclaimer','Independent project · v1.2.1','Generative AI assists development and content organization. No school or government agency certifies this project.','Use as supplementary reference after checking applicability. It does not replace official guidance from schools or responsible authorities.','Requirements, fees and deadlines can change. Translations are not officially certified. Check the original source and responsible office for important matters.','Topic guides'],
 ko:['개인 프로젝트 · 공식 자료를 우선하며 번역은 이해를 돕기 위한 것입니다.','이용 안내','개인 개발 · v1.2.1','개발과 자료 정리에 생성형 AI를 활용합니다. 학교나 행정기관의 인증을 받지 않았습니다.','적용 여부를 확인한 뒤 보조 자료로 이용하세요. 학교나 담당 기관의 공식 안내를 대신하지 않습니다.','제도·비용·기한은 바뀔 수 있습니다. 번역은 공식 인증을 받지 않았습니다. 중요한 사항은 원문과 담당 창구에서 확인하세요.','주제별 안내'],
 vi:['Dự án cá nhân · Ưu tiên nguồn chính thức; bản dịch chỉ hỗ trợ đọc hiểu.','Lưu ý sử dụng','Dự án cá nhân · v1.2.1','AI tạo sinh hỗ trợ phát triển và tổ chức nội dung. Dự án không được trường học hay cơ quan nhà nước chứng nhận.','Dùng làm tài liệu bổ trợ sau khi kiểm tra tính phù hợp; không thay thế hướng dẫn chính thức của trường hoặc cơ quan phụ trách.','Điều kiện, phí và hạn có thể thay đổi. Bản dịch chưa được chứng nhận chính thức. Xác nhận việc quan trọng bằng bản gốc và cơ quan phụ trách.','Hướng dẫn theo chủ đề'],
 my:['ကိုယ်ပိုင်စီမံကိန်း · တရားဝင်အချက်အလက်ကို ဦးစားပေးပါ။ ဘာသာပြန်သည် နားလည်ရန်အကူအညီဖြစ်သည်။','အသုံးပြုရန်သတိပြုချက်','ကိုယ်ပိုင်စီမံကိန်း · v1.2.1','ဖွံ့ဖြိုးရေးနှင့် အချက်အလက်စုစည်းရာတွင် AI ကို အကူအညီအဖြစ်သုံးသည်။ ကျောင်း သို့မဟုတ် အစိုးရဌာန၏ အသိအမှတ်ပြုမှု မရရှိထားပါ။','သက်ဆိုင်မှုစစ်ပြီး အထောက်အကူရင်းမြစ်အဖြစ် သုံးပါ။ ကျောင်း သို့မဟုတ် တာဝန်ရှိဌာန၏ တရားဝင်လမ်းညွှန်ကို အစားမထိုးပါ။','သတ်မှတ်ချက်၊ အခနှင့် နောက်ဆုံးရက် ပြောင်းနိုင်သည်။ ဘာသာပြန်ကို တရားဝင်အသိအမှတ် မပြုထားပါ။ အရေးကြီးအချက်ကို မူရင်းနှင့် တာဝန်ရှိဌာနတွင် စစ်ပါ။','အကြောင်းအရာအလိုက် လမ်းညွှန်']
};
function releaseCopy(){return RELEASE_COPY[activeLocale()]||RELEASE_COPY.en;}
const RELEASE_STORAGE={zh:'本地记录无法读取或保存；当前更改可能在刷新后丢失。','zh-Hant':'本機紀錄無法讀取或儲存；目前變更可能在重新整理後遺失。',ja:'保存データを読み書きできません。現在の変更は再読み込みで失われる場合があります。',en:'Saved data could not be read or written. Current changes may be lost on reload.',ko:'저장 데이터를 읽거나 쓸 수 없습니다. 새로고침하면 현재 변경 사항이 사라질 수 있습니다.',vi:'Không thể đọc hoặc lưu dữ liệu. Thay đổi hiện tại có thể mất khi tải lại.',my:'သိမ်းထားသောဒေတာကို ဖတ်ခြင်း သို့မဟုတ် သိမ်းခြင်း မရပါ။ ပြန်ဖွင့်လျှင် လက်ရှိပြောင်းလဲမှုများ ပျောက်နိုင်သည်။'};
function renderStorageNotice(){let status=$('release-storage-status');if(!status){status=el('p','release-storage-status');status.id='release-storage-status';status.setAttribute('role','status');document.querySelector('.release-notice').after(status);}status.hidden=storageOK;status.textContent=storageOK?'':RELEASE_STORAGE[activeLocale()];}
KINDS.career=['专题指南','テーマ別ガイド'];
KINDS.housing=['住房指南','住まいのガイド'];
TEXT_MAP.set('专题指南',['Topic guides','주제별 안내','Hướng dẫn theo chủ đề','အကြောင်းအရာအလိုက် လမ်းညွှန်']);
for(const [code,data] of Object.entries(B42_PROJECT)){
 data.about.sections[2][1]=RELEASE_COPY[code][3];
 data.schools.sections[2][1]=RELEASE_COPY[code][4];
 data.disclaimer.sections.at(-1)[1]=RELEASE_COPY[code][5];
}
for(const [i,code] of ['zh','ja'].entries()){
 PROJECT_COPY.about.sections[2][i+2]=RELEASE_COPY[code][3];
 PROJECT_COPY.schools.sections[2][i+2]=RELEASE_COPY[code][4];
 PROJECT_COPY.disclaimer.sections.at(-1)[i+2]=RELEASE_COPY[code][5];
}
// The older English introduction described incomplete translations; preserve the caveat accurately.
B42_PROJECT.en.about.sections[1][1]='Seven languages, Japanese reading aids, practical conversations and personal roadmaps support understanding and independent action. Translations are not officially certified. Official sources and individual guidance take priority.';
PROJECT_COPY.about.sections[1][3]='7言語、ふりがな、場面別会話、個別ロードマップで理解と行動を支援します。翻訳は公的認証を受けていません。行政窓口や学校の個別指導を優先してください。';
RELEASES.unshift(['1.0','正式版：七语言响应式优化、完整租房流程与官方资源、升学分类调整。','正式版：7言語の表示改善、部屋探しの手順と公式情報、進学ガイドの分類見直し。']);
RELEASES.unshift(['1.1','燕麦奶油品牌设计、汉字与姓名读音工具。','オートミールとアイボリーのブランドデザイン・漢字音と中国語氏名の読み方ツール。']);
function renderReleaseChrome(){
 renderStorageNotice();
 const c=releaseCopy();$('release-message').textContent=c[0];$('release-more').textContent=c[1];$('footer-note').textContent=c[2];
 const status=document.querySelector('.project-status');if(status)status.textContent=c[2];
 if(activeLocale()==='zh-Hant'&&['about','schools','disclaimer'].includes(page)){
  const rows=document.querySelectorAll('.project-section p');if(rows.length)rows[rows.length-1].textContent=c[page==='about'?3:page==='schools'?4:5];
 }
 const feedback=$('feedback-template');if(page==='feedback'&&feedback)feedback.value=feedback.value.replace(/(?:v1\.0\s*)?(?:v1\.0\s*)?(?:RC\s*1|Beta[^\n]*)/gi,'v1.2.1');
 // Resource names are trademarks; do not run the Traditional Chinese converter over them.
 for(const h of document.querySelectorAll('.app-tile h3'))h.lang='ja';
 if(page==='home'&&activeLocale()==='ja')document.querySelector('.d2-major.guide h2').replaceChildren(el('span','hero-title-part','日本の'),el('span','hero-title-part','生活ガイド'));
 if(activeLocale()==='zh-Hant')document.querySelectorAll('.app-tile').forEach((tile,i)=>{const at=i-(LIFE_APPS.length-HOUSING_RESOURCES.length);if(at>=0)tile.querySelector('p').textContent=HOUSING_COPY['zh-Hant'].descriptions[at];});
}

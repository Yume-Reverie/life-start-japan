'use strict';
// RC1 review: dated core claims, not certification of each local document or service.
const RC_SOURCE_REVIEW={
 visa:['外務省｜一般査証：留学','https://www.mofa.go.jp/mofaj/toko/visa/chouki/visa6.html','direct'],
 housing:['国土交通省｜外国人の賃貸住宅入居','https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000017.html','direct'],
 travel:['税関｜海外旅行者の免税範囲','https://www.customs.go.jp/kaigairyoko/menzei.htm','direct'],
 school:['Study in Japan｜留学スケジュール','https://www.studyinjapan.go.jp/ja/planning/flow-chart/schedule.html','variable'],
 card:['入管｜在留カードQ&A','https://www.moj.go.jp/isa/publications/faq/newimmiact_4_q-and-a_page2.html','direct'],
 address:['入管｜新規入国者向けガイダンス','https://www.moj.go.jp/isa/support/guidance/','direct'],
 insurance:['厚生労働省｜国民健康保険の加入資格','https://www.mhlw.go.jp/stf/newpage_21539.html','direct'],
 pension:['日本年金機構｜大学生の国民年金','https://www.nenkin.go.jp/section/faq/kokunen/seido/kanyu/20_gakusei/20120625-01.html','direct'],
 phone:['入管｜外国人生活支援ポータル','https://www.moj.go.jp/isa/support/portal/','variable'],
 bank:['金融庁｜銀行口座・送金','https://www.fsa.go.jp/en/user/livinginjapan.html','variable'],
 rules:['入管｜外国人生活支援ポータル','https://www.moj.go.jp/isa/support/portal/','variable'],
 work:['入管｜留学の資格外活動許可','https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00003.html','direct'],
 renew:['入管｜在留期間更新許可申請','https://www.moj.go.jp/isa/applications/procedures/16-3.html','direct'],
 health:['厚生労働省｜医療情報ネットFAQ','https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S3870/initialize','direct'],
 exam:['Study in Japan｜学校を知る','https://www.studyinjapan.go.jp/ja/planning/learn-about-schools/','direct'],
 job:['JASSO｜就活ガイド','https://www.jasso.go.jp/ryugaku/after_study_j/job/guide.html','direct'],
 status:['入管｜卒業後の継続就職活動','https://www.moj.go.jp/isa/applications/status/designatedactivities14.html','direct'],
 gakutoku:['日本年金機構｜学生納付特例','https://www.nenkin.go.jp/service/kokunen/menjo/20150514.html','direct'],
 mynumber:['入管｜新規入国者向けガイダンス','https://www.moj.go.jp/isa/support/guidance/','variable'],
 electric:['東京電力｜引越し電気手続き','https://www.tepco.co.jp/ep/private/moving/ad/index-j.html','direct'],
 gas:['東京ガス｜ガス・電気の使用開始','https://home.tokyo-gas.co.jp/gas_power/procedure/moving/khsn_k_nagare.html','direct'],
 water:['東京都水道局｜使用開始・中止','https://www.waterworks.metro.tokyo.lg.jp/tetsuduki/shiyou','direct'],
 internet:['入管｜外国人生活支援ポータル','https://www.moj.go.jp/isa/support/portal/','variable'],
 moving:['デジタル庁｜引越し手続FAQ','https://www.digital.go.jp/policies/moving_onestop_service/faq-01','direct'],
 rentcontract:['国土交通省｜外国人の賃貸住宅入居','https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000017.html','direct'],
 commute:['JR東日本｜通学定期券','https://www.jreast.co.jp/railway/teiki/school.html/','direct'],
 bicycle:['警察庁｜自転車交通ルール','https://www.npa.go.jp/bureau/traffic/bicycle/portal/rule.html','direct'],
 disaster:['気象庁｜新たな防災気象情報','https://www.jma.go.jp/jma/kishou/know/bosai/keiho-update2026/','direct'],
 reentry:['入管｜在留カード・再入国Q&A','https://www.moj.go.jp/isa/publications/faq/newimmiact_4_q-and-a_page2.html','direct'],
 schoolchange:['入管｜所属（活動）機関届出','https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00014.html','direct'],
 workcontract:['厚生労働省｜労働条件の明示','https://www.mhlw.go.jp/bunya/roudoukijun/faq_kijyunhou_4.html','direct'],
 tax:['国税庁｜給与所得者で確定申告が必要な人','https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm','direct'],
 scholarship:['Study in Japan｜奨学金の概要','https://www.studyinjapan.go.jp/ja/planning/scholarships/about-scholarships/','variable'],
 hospital:['厚生労働省｜医療情報ネットFAQ','https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S3870/initialize','direct'],
 cardfollow:['中野区｜在留期間変更に伴うマイナンバーカード手続（自治体例）','https://www.city.tokyo-nakano.lg.jp/kurashi/koseki/mynumber/0972306420240211143306245.html','direct'],
 lostcard:['入管｜紛失等による在留カード再交付','https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00010.html','direct'],
 attendance:['入管｜留学生受入れガイドライン','https://www.moj.go.jp/isa/applications/resources/nyuukokukanri10_00187.html','variable'],
 tests:['JASSO｜EJU 出願方法','https://www.jasso.go.jp/ryugaku/eju/examinee/procedure/application.html','direct'],
 return:['国税庁｜出国時などの納税管理人の届出','https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/07.htm','variable'],
 withdrawal:['日本年金機構｜脱退一時金','https://www.nenkin.go.jp/service/jukyu/seido/sonota-kyufu/dattai-ichiji/20150406.html','direct'],
 payment:['入管｜外国人生活支援ポータル','https://www.moj.go.jp/isa/support/portal/','variable']
};
for(const [id,[label,url]] of Object.entries(RC_SOURCE_REVIEW)){const a=GUIDE_EXTRA[id]??(GUIDE_EXTRA[id]=[]);if(![GUIDE_SOURCES[GUIDE[id].source],...a].some(x=>x?.[1]===url))a.push([label,url]);}
function rcExtra(id,ref){const a=GUIDE_EXTRA[id]??(GUIDE_EXTRA[id]=[]);if(!a.some(x=>x[1]===ref[1]))a.push(ref);}
rcExtra('visa',['厚生労働省｜入国前結核スクリーニング','https://jpets.mhlw.go.jp/jp/']);
rcExtra('renew',['入管｜2026年10月からの在留許可手数料','https://www.moj.go.jp/isa/28_00123.html']);
rcExtra('tests',['JLPT｜日本で受験する','https://jlpt.jp/sp/application/domestic_index.html']);
rcExtra('scholarship',['Study in Japan｜奨学金・授業料減免検索','https://www.studyinjapan.go.jp/ja/search-for-scholarships/tuition-reduction_search.php?lang=ja']);
rcExtra('work',['入管｜資格外活動許可の一般原則','https://www.moj.go.jp/isa/applications/guide/nyuukokukanri07_00045.html']);
rcExtra('hospital',['消防庁｜119番の多言語対応','https://www.fdma.go.jp/mission/enrichment/gaikokujin_syougaisya_torikumi/sanshakan-douji-tsuuyaku.html']);
// A narrow, consistent correction in all seven locale renderers (six source languages).
const RC_NOTES={
 visa:['部分国籍及申请类别可能须提交入境前结核筛查证明；各国启动日期与例外不同，申请前查看官方 JPETS。','国籍・申請区分によって入国前結核スクリーニングの証明が必要な場合がある。開始日・対象外要件はJPETSの公式案内を確認。','Pre-entry tuberculosis screening may be required depending on nationality and application type. Check the official JPETS site for start dates and exceptions.','국적·신청 유형에 따라 입국 전 결핵검사 증명서가 필요할 수 있습니다. 시작일과 예외는 JPETS 공식 안내를 확인하세요.','Có thể phải nộp giấy chứng nhận sàng lọc lao trước nhập cảnh tùy quốc tịch và loại hồ sơ. Xem ngày áp dụng và ngoại lệ trên JPETS.','နိုင်ငံသားနှင့် လျှောက်လွှာအမျိုးအစားအလိုက် ဝင်ရောက်မီ တီဘီစစ်ဆေးချက် လိုနိုင်သည်။ စတင်ရက်နှင့် ခြွင်းချက်များကို JPETS တွင် စစ်ပါ။'],
 bicycle:['日本2026年已实施新的自行车交通违规处理制度，请查看警察厅现行规则。防犯登记及保险办理方式以当地规定为准。','2026年からの自転車交通反則通告制度について警察庁の最新ルールを確認。防犯登録・保険は地域の案内に従う。','Consult the police agency’s current bicycle rules, including the traffic violation system introduced in 2026. Registration and insurance procedures vary locally.','2026년 시행된 자전거 교통범칙통고제 등 경찰청 최신 규칙을 확인하세요. 방범등록·보험은 지역 안내를 따르세요.','Xem quy tắc xe đạp mới của cảnh sát, gồm cơ chế xử lý vi phạm áp dụng từ 2026. Đăng ký và bảo hiểm theo hướng dẫn địa phương.','၂၀၂၆ မှ စတင်သော စက်ဘီးယာဉ်စည်းကမ်းချိုးဖောက်မှုစနစ် အပါအဝင် ရဲဌာန၏ လက်ရှိစည်းမျဉ်းကို စစ်ပါ။ မှတ်ပုံတင်နှင့် အာမခံမှာ ဒေသအလိုက် ကွာသည်။'],
 cardfollow:['在留期间获准更新不会自动延长My Number卡；若在该卡期限前已申请在留更新但尚未获批，符合条件时向市区町村咨询最长2个月的特例延长。','在留期間の更新だけではマイナンバーカードは自動延長されない。期限前に在留更新等を申請済みで審査中の場合、要件を満たせば最長2か月の特例延長を市区町村に相談。','Residence renewal does not automatically extend your My Number card. If a timely immigration application is pending, ask your municipality about the special extension of up to two months if eligible.','재류 갱신만으로 마이넘버카드가 자동 연장되지 않습니다. 기한 내 신청 후 심사 중이면 요건에 따라 시구정촌에서 최대 2개월 특례 연장을 문의하세요.','Gia hạn lưu trú không tự gia hạn thẻ My Number. Nếu đã nộp hồ sơ đúng hạn và đang chờ, hỏi chính quyền địa phương về gia hạn đặc biệt tối đa hai tháng nếu đủ điều kiện.','နေထိုင်ခွင့်သက်တမ်းတိုးရုံဖြင့် My Number ကတ် အလိုအလျောက် မတိုးပါ။ သတ်မှတ်ရက်မီ လျှောက်ထားပြီး စစ်ဆေးဆဲဆိုပါက အရည်အချင်းပြည့်မီလျှင် အများဆုံး နှစ်လ အထူးတိုးနိုင်မှုကို မြို့နယ်တွင် မေးပါ။']
};
for(const [id,notes] of Object.entries(RC_NOTES)){GUIDE[id].cautionZh+=' '+notes[0];GUIDE[id].cautionJa+=' '+notes[1];for(const [i,l] of ['en','ko','vi','my'].entries())B4_GUIDES[l][id][4]+=' '+notes[i+2];}
function rcReviewText(id){const direct=RC_SOURCE_REVIEW[id]?.[2]==='direct';return careerText(direct?['主要依据复核：2026-12-08。材料、适用资格与当地要求仍以官方为准。','主要根拠確認：2026-12-08。個別の書類・適用条件は公式窓口へ。','Core source reviewed: 2026-12-08. Confirm individual documents and eligibility with the responsible authority.','주요 근거 확인: 2026-12-08. 개별 서류와 요건은 담당 기관에 확인하세요.','Đã đối chiếu nguồn chính: 2026-12-08. Xác nhận hồ sơ và điều kiện cụ thể với cơ quan phụ trách.','အဓိကရင်းမြစ် စစ်ဆေးရက် 2026-12-08။ တစ်ဦးချင်းစာရွက်နှင့် သတ်မှတ်ချက်ကို တာဝန်ရှိဌာနတွင် စစ်ပါ။']:['一般指南复核：2026-12-08。具体学校、地区或服务商规定须另行确认。','一般案内確認：2026-12-08。学校・地域・事業者ごとの詳細は個別確認が必要。','General guide reviewed: 2026-12-08. Check specific school, local or provider requirements separately.','일반 안내 확인: 2026-12-08. 학교·지역·사업자별 요건은 별도 확인이 필요합니다.','Đã rà soát hướng dẫn chung: 2026-12-08. Kiểm tra riêng yêu cầu của trường, địa phương hoặc nhà cung cấp.','ယေဘုယျလမ်းညွှန် စစ်ဆေးရက် 2026-12-08။ ကျောင်း၊ ဒေသနှင့် ဝန်ဆောင်သူ၏ သတ်မှတ်ချက်ကို သီးခြားစစ်ပါ။']);}

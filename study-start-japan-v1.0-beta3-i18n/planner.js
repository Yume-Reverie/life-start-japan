'use strict';
// Recommendations are planning prompts, not legal eligibility determinations.
const PROFILE_FIELDS=[
 ['stage','当前阶段','現在の段階',[['before','尚未来日','来日前'],['arrival','刚抵达日本','来日直後'],['study','正在日本留学','在学中'],['future','准备毕业或转换方向','卒業・進路準備']]],
 ['school','学校类型','学校の種類',[['unknown','尚未决定 / 其他','未定・その他'],['language','日本语学校','日本語学校'],['vocational','专门学校','専門学校'],['university','大学・大学院','大学・大学院']]],
 ['age','年龄范围（可不回答）','年齢層（回答任意）',[['unknown','不回答','回答しない'],['under20','未满20岁','20歳未満'],['20to59','20–59岁','20～59歳'],['60plus','60岁及以上','60歳以上']]],
 ['work','打工计划','アルバイトの予定',[['unknown','尚未决定','未定'],['yes','计划打工 / 正在打工','予定あり・就労中'],['no','暂时不打工','今は予定なし']]],
 ['housing','住宿方式','住まい',[['unknown','尚未决定 / 其他','未定・その他'],['rent','自行租房','賃貸住宅'],['dorm','学校宿舍','学生寮']]],
 ['goal','下一步计划','今後の進路',[['unknown','尚未决定','未定'],['study','升学','進学'],['job','在日本就业','日本で就職'],['return','毕业后离境','卒業後に出国']]]
];
const DEFAULT_PROFILE={stage:'arrival',school:'unknown',age:'unknown',work:'unknown',housing:'unknown',goal:'unknown'};
function normalizeProfile(p){return Object.fromEntries(PROFILE_FIELDS.map(([key,,,opts])=>[key,opts.some(o=>o[0]===p?.[key])?p[key]:DEFAULT_PROFILE[key]]));}
const PRIORITY={essential:['优先确认','優先して確認'],conditional:['视情况办理','条件に応じて確認'],recommended:['建议准备','準備を推奨'],later:['暂不列入计划','現在は計画外']};
function recommend(id,p){
 const r=(level,zh,ja)=>({level,zh,ja}); const before=p.stage==='before',arrival=p.stage==='arrival',future=p.stage==='future';
 const later=r('later','当前阶段不优先安排；仍可查阅或手动加入。','現在の段階では優先しません。閲覧・手動追加は可能です。');
 if(id==='visa'||id==='travel')return before?r(id==='visa'?'essential':'recommended','出发前确认行程与入境准备。','渡航前に必要な準備を確認しましょう。'):later;
 if(id==='housing')return before||arrival?r('recommended',p.housing==='dorm'?'向学校确认宿舍入住时间、规则及费用。':p.housing==='rent'?'核对租约、初期费用及入住安排。':'先确认住宿方式及入住条件。',p.housing==='dorm'?'学校に入寮日・規則・費用を確認しましょう。':p.housing==='rent'?'賃貸契約・初期費用・入居日を確認しましょう。':'住まいと入居条件を確認しましょう。'):later;
 if(id==='school')return before||arrival?r('essential',p.school==='language'?'核对日本语学校的报到及入学通知。':'确认学校的入学及报到要求。',p.school==='language'?'日本語学校の入学・登校案内を確認しましょう。':'学校の入学案内を確認しましょう。'):later;
 if(['card','address','insurance'].includes(id))return before||arrival?r('essential',before?'抵达后优先核实适用条件和手续。':'优先核实适用条件及是否已办妥。',before?'来日後、対象と手続きを優先確認しましょう。':'対象と手続きの完了状況を優先確認しましょう。'):later;
 if(id==='pension')return p.age==='under20'?r('later','目前未满20岁；接近20岁时重新确认。','現在20歳未満です。20歳が近づいたら再確認しましょう。'):p.age==='60plus'?r('later','不在一般20–59岁年龄范围内；个别情况请咨询年金机构。','一般的な20～59歳の範囲外です。個別事情は年金機構に確認してください。'):r(p.age==='20to59'?'essential':'conditional','确认在日居住期间的年金覆盖类别及缴费或减免条件。','日本での年金加入区分・納付・猶予等を確認しましょう。');
 if(['phone','bank','rules'].includes(id))return before||arrival?r('recommended','为日常生活提前做好准备。','日常生活に向けて準備しましょう。'):later;
 if(id==='work')return p.work==='no'?r('later','目前没有打工计划；改变计划时请先确认许可。','現在予定なし。予定が変わったら就労前に許可を確認しましょう。'):r(p.work==='yes'?'essential':'conditional','如以留学资格从事有报酬活动，开始前确认许可和限制。','留学の在留資格で報酬を得る活動をする場合は事前に許可・制限を確認しましょう。');
 if(id==='renew')return before?later:r('essential','确认在留期限；是否需要更新取决于个人情况。','在留期限を確認し、更新の要否は個別に確認しましょう。');
 if(id==='health')return r('recommended','提前了解就医与咨询渠道。','医療機関や相談先を事前に確認しましょう。');
 if(id==='exam'||id==='job'){if(p.goal==='return'||(id==='exam'&&p.goal==='job')||(id==='job'&&p.goal==='study'))return later;return future||(!before&&!arrival&&p.goal!=='unknown')?r(p.goal==='unknown'?'conditional':'recommended',id==='exam'?'根据升学方向核对考试和申请条件。':'根据就业方向了解学校支援及应聘材料。',id==='exam'?'進学先に合わせて試験・出願条件を確認しましょう。':'就職先に合わせて学校の支援・応募書類を確認しましょう。'):later;}
 if(id==='status')return future?r('essential','毕业、升学、就业或离境前确认适用的在留手续。','卒業・進学・就職・出国に応じた在留手続きを確認しましょう。'):later;
 const cond=(z,j)=>r('conditional',z,j), rec=(z,j)=>r('recommended',z,j);
 if(id==='gakutoku')return p.age==='under20'||p.age==='60plus'?later:cond('如属于第1号被保险者且学校及所得符合条件，可申请学生缴费延期。','第1号被保険者で対象校・所得要件を満たす場合に申請を検討。');
 if(id==='mynumber')return before||arrival?rec('住民登记后确认号码及卡的申请。','住民登録後、番号・カードを確認。'):later;
 if(['electric','gas','water','internet','rentcontract'].includes(id))return (before||arrival)&&p.housing!=='dorm'?cond('确认租约是否包含相关费用或服务，再决定是否单独签约。','契約に料金・サービスが含まれるか確認。'):later;
 if(['commute','disaster','payment'].includes(id))return before||arrival?rec('为日常生活提前准备。','日常生活の準備。'):later;
 if(['bicycle','moving','reentry','schoolchange','lostcard'].includes(id))return later; // event-driven, manual add only
 if(['workcontract','tax'].includes(id))return !before&&p.work==='yes'?cond('根据实际工作及收入确认相关手续。','勤務・所得に応じて確認。'):later;
 if(id==='scholarship')return !before&&!future?rec('查看校内外支援条件及募集期限。','学内外の支援条件・募集時期を確認。'):later;
 if(id==='hospital')return arrival||p.stage==='study'?rec('了解就诊流程和语言支持。','受診方法・言語対応を確認。'):later;
 if(id==='cardfollow')return !before?cond('如果更新在留期限，随后确认各机构信息及证件有效期。','更新した場合は各機関の情報・証明書期限を確認。'):later;
 if(id==='attendance')return !before&&!future?rec('定期确认出勤记录和证明申请。','出席記録・証明書の申請を確認。'):later;
 if(id==='tests')return p.goal==='study'&&!before?rec('按志愿校要求准备考试。','志望校の要件に合わせて受験準備。'):later;
 if(['return','withdrawal'].includes(id))return future&&p.goal==='return'?cond('离境前确认适用条件及合同结算。','出国前に対象要件・精算を確認。'):later;
 return later;
}

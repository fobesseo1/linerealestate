// /visitor 통계 계산 시험. 인터넷·DB 없이 돈다.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {botSource,isRobot,postTag,visitSource} from '../lib/visits/source.ts';
import {buildStats} from '../lib/visits/stats.ts';

const own='sanbon.lineestate.co.kr';
test('visit source: search, blog, AI, sister site, own site and unknown',()=>{
 assert.equal(visitSource('https://m.search.naver.com/search',null,own),'naver');
 assert.equal(visitSource('https://m.blog.naver.com/x/1',null,own),'naver-blog');
 assert.equal(visitSource('https://chatgpt.com/',null,own),'chatgpt');
 assert.equal(visitSource('https://lineestate.co.kr/map',null,own),'lineestate.co.kr');
 assert.equal(visitSource(`https://${own}/listings`,null,own),null);
 assert.equal(visitSource('',null,own),'direct');
 assert.equal(visitSource('',"naver_blog",own),'naver-blog','꼬리표가 먼저');
});
test('robots are named and never counted as visitors',()=>{
 assert.equal(botSource('Mozilla/5.0 (compatible; ChatGPT-User/1.0)'),'chatgpt-user');
 assert.equal(botSource('Mozilla/5.0 (compatible; Yeti/1.1)'),'naver-yeti');
 assert.ok(isRobot('curl/8.0'));assert.ok(isRobot(null));
 for(const person of ['Mozilla/5.0 (Windows NT 10.0) Chrome/140 Safari/537.36','Mozilla/5.0 (iPhone) KAKAOTALK 11','Mozilla/5.0 (Linux; Android 16) NAVER(inapp) DaumApps/1'])assert.equal(isRobot(person),false,person);
});
test('post tag: content first, odd values dropped',()=>{
 assert.equal(postTag(new URLSearchParams('utm_campaign=a&utm_content=1216 산본')),'1216-산본');
 assert.equal(postTag(new URLSearchParams('utm_campaign=<b>')),null);
});

const raw=(more={})=>({today:'2026-12-16',start:'2026-12-09',end:'2026-12-15',prev_start:'2026-12-02',chart_start:'2026-11-16',since:'2026-11-20',
 people:[['2026-12-03',10],['2026-12-14',6],['2026-12-15',4],['2026-12-16',3]],bots:[['2026-12-15','gptbot',5],['2026-12-15','chatgpt-user',2],['2026-12-15','googlebot',9],['2026-12-16','gptbot',1]],
 bot_paths:[['gptbot','/',5],['googlebot','/',9]],pages:[['/property/SUN-1001',7]],inquiries:[['2026-12-15',1]],
 totals:[['naver',8,4],['direct',2,0]],devices:[['naver','phone',8]],hours:[['naver',14,8]],campaigns:[],tops:[['naver','/',8,'12.15 14:00']],names:{'SUN-1001':'산본 상가'},...more});
test('stats: period excludes today, AI and search robots are separate, names are filled',()=>{
 const s=buildStats(raw());
 assert.deepEqual(s.kpis.map(k=>[k.n,k.prev,k.today]),[[10,10,3],[1,0,0],[7,0,1]]);
 assert.equal(s.liveAsks,2);
 assert.deepEqual(s.searchBots.map(b=>[b.label,b.n]),[['구글',9]]);
 assert.equal(s.aiPaths[0].n,5);
 assert.equal(s.pages[0].label,'SUN-1001 · 산본 상가');
 assert.deepEqual(s.groups.map(g=>[g.label,g.n]),[['검색',8],['출처 모름',2]]);
 assert.equal(s.chart.length,31);
 assert.equal(s.chart[0].people,null,'세기 전 날은 0이 아니라 비움');
});
test('stats: no comparison while the earlier period was not fully counted',()=>{
 const s=buildStats(raw({since:'2026-12-02'}));
 assert.equal(s.kpis[0].prev,null);assert.equal(s.kpis[1].prev,0);
});
test('stats: works with no rows at all',()=>{
 const s=buildStats(raw({since:null,people:[],bots:[],bot_paths:[],pages:[],inquiries:[],totals:[],devices:[],hours:[],tops:[]}));
 assert.equal(s.kpis[0].n,0);assert.equal(s.alert,null);assert.equal(s.groups.length,0);
});
test('alert: only when yesterday is under half of the seven days before',()=>{
 const week=n=>['08','09','10','11','12','13','14'].map(d=>[`2026-12-${d}`,n]);
 assert.match(buildStats(raw({people:[...week(10),['2026-12-15',4]]})).alert,/4명/);
 assert.equal(buildStats(raw({people:[...week(10),['2026-12-15',5]]})).alert,null);
 assert.equal(buildStats(raw({people:[...week(4),['2026-12-15',0]]})).alert,null,'하루 5명보다 적으면 조용히');
});

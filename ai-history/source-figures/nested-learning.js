/* Original HOPE architecture, separate from the authored scalar and EMA examples. */
window.AtlasPaperArchitecture.register([{workId:'nested-learning',key:'nested-learning-2025-hope',paper:{
  title:'Nested Learning 원문 Figure 5 · HOPE와 Transformer의 구조 비교',
  image:'assets/papers/nested-learning-2025-figure5-hope.png',width:1470,height:519,
  alt:'Nested Learning 전체 원문 Figure 5의 네 패널. HOPE를 중첩 학습 수준과 일반 층 구조로 나란히 표현하고, Transformer도 두 관점으로 비교한다. HOPE의 층 구조에는 self-modifying Titans와 high·mid·low frequency FFN이 순서대로 연결된다. Transformer 쪽에는 q·k·v 선형 투영, attention, FFN이 표시된다.',
  caption:'같은 HOPE를 왼쪽 두 패널은 서로 다른 갱신 주기를 가진 학습 수준과 실제 블록 연결로 표현한다. 오른쪽 두 패널은 비교 대상 Transformer다. HOPE의 self-modifying Titans 뒤에 갱신 주기가 다른 FFN이 이어지는 부분을 보세요. 원문이 정규화와 일부 세부를 생략해 그린 비교 도식이다.',
  source:'Ali Behrouz·Meisam Razaviyayn·Peilin Zhong·Vahab Mirrokni · Nested Learning · arXiv v1',
  url:'https://arxiv.org/pdf/2512.24695v1#page=30',
  credit:'52쪽 arXiv v1(2025-12-31)의 PDF p.30, Figure 5. 도판 영역 [72,68,562,241]pt를 216dpi로 발췌했다. 원래의 색·기호·라벨·화살표와 청크 길이 표기를 보존했으며 번역을 덧씌우지 않았다. 원문 라이선스 CC BY 4.0: https://creativecommons.org/licenses/by/4.0/ . NeurIPS의 35쪽 요약판과 쪽수·그림 번호를 섞지 않는다.',
  distinction:'원도판은 실제 HOPE 설계다. 아래에서 직접 정한 독립 스칼라 두 기억의 평균 기울기·주기와 정규화 EMA는 갱신 시점과 기울기 이력을 읽기 위한 별도 계산이다. 기본 CMS의 MLP 연쇄, 초기 상태 메타학습, 자기 수정 Titans, 논문 성능을 실행하거나 재현하지 않는다.'
}}]);

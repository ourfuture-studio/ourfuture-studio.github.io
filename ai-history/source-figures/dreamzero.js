/* Original DreamZero training/execution architecture, independent of the authored view. */
window.AtlasPaperArchitecture.register([{workId:'dreamzero',key:'dreamzero-2026-architecture',paper:{
  title:'DreamZero 원문 Figure 4 · 영상·행동 공동 학습과 실제 실행',
  image:'assets/papers/dreamzero-2026-figure4-architecture.png',width:1419,height:480,
  alt:'DreamZero 원논문 Figure 4. 왼쪽은 VAE의 영상 잠재 표현과 인코딩한 행동에 잡음을 넣고, 로봇 상태·언어를 조건으로 공유 Causal DiT에서 joint video-action flow matching을 학습한다. 오른쪽은 미래 영상과 행동 청크를 생성하고, 비동기 실제 실행 뒤 Real Observation으로 KV Cache와 과거 문맥을 갱신하는 연결이다.',
  caption:'왼쪽에서 영상과 행동은 같은 모델의 학습 대상이다. 오른쪽의 행동 청크는 로봇에서 실행되고, 아래쪽 초록 선을 따라 실제 관측이 다음 입력으로 돌아온다. 영상 디코더와 행동 디코더가 따로 있어도, 두 모델을 차례로 실행하는 구조는 아니라는 점을 함께 보세요.',
  source:'Seonghyeon Ye 등 36명 · World Action Models are Zero-shot Policies · 2026 v1',
  url:'https://arxiv.org/pdf/2602.15922v1#page=6',
  credit:'원문 PDF p.6, Figure 4. 도판 영역 [62,80,535,240]pt를 216dpi로 발췌했다. 색·기호·라벨·화살표를 보존했으며 다시 그리거나 번역을 덧씌우지 않았다. arXiv 표기 라이선스 CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); 원문에는 ©2026 NVIDIA. All rights reserved.도 표기되어 있다.',
  distinction:'원도판은 실제 DreamZero의 학습과 추론 설계다. 아래의 작은 벡터·잡음·이동 규칙은 직접 작성한 계산이며, 학습된 가중치·원문의 영상 생성·로봇 실험을 실행한 화면이 아니다.'
}}]);

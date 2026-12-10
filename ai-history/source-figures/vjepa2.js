/* Original 2025 multistage architecture. Authored interactive diagrams remain separate. */
window.AtlasPaperArchitecture.register([{workId:'vjepa2',key:'vjepa2-2025-multistage',paper:{
  title:'V-JEPA 2 원문 Figure 2 · 영상에서 배운 표현을 행동 예측에 쓰다',
  image:'assets/papers/vjepa2-2025-figure2-multistage.png',width:1191,height:582,
  alt:'V-JEPA 2 원논문 Figure 2. 왼쪽은 가린 영상의 encoder·predictor가 EMA encoder의 표적 표현을 예측하는 사전학습, 오른쪽은 고정 encoder의 영상 표현과 로봇 행동·말단 상태로 미래 표현을 예측하는 V-JEPA 2-AC 후학습이다. 왼쪽에는 가린 위치의 L1 손실과 stop-gradient·EMA 연결이 표시된다.',
  caption:'왼쪽은 행동 정보 없이 영상·이미지에서 표현을 배우는 단계이고, 오른쪽은 로봇의 행동·상태를 추가해 다음 표현을 예측하는 단계다. 왼쪽의 EMA encoder와 오른쪽의 frozen encoder를 구분해 보세요. 미래 이미지의 모든 픽셀을 그리는 구조가 아니라 특징 벡터의 예측을 비교하는 구조입니다.',
  source:'Mahmoud Assran 등 29명 · V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning · 2025',
  url:'https://arxiv.org/pdf/2506.09985v1#page=4',
  credit:'원문 PDF p.4, Figure 2. 도판 영역 [105,59,502,253]pt를 216dpi로 발췌했다. 원래 색·라벨·화살표를 보존했으며 번역·재채색·덧그림을 하지 않았다. 원문 라이선스 CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).',
  distinction:'원도판은 2025년 V-JEPA 2·V-JEPA 2-AC의 학습 구조다. 아래 좌표·등속 예측·유한 행동열 비교는 직접 작성한 별도 사례이며, 실제 가중치 학습·원문의 연속 행동 탐색·로봇 실험을 실행한 결과가 아니다. 2026년 V-JEPA 2.1의 구조는 별도 후속 절과 원문 링크에서 비교한다.'
}}]);

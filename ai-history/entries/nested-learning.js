/* Nested Learning / HOPE: methods follow the pinned 52-page arXiv v1. */
(function(){
  'use strict';
  const paper='https://arxiv.org/pdf/2512.24695v1';
  const blog='https://research.google/blog/introducing-nested-learning-a-new-ml-paradigm-for-continual-learning/';
  const conference='https://proceedings.neurips.cc/paper_files/paper/2025/hash/4309616aaed8e848009bc4a7ef73b493-Abstract-Conference.html';
  const source=(page,title)=>({title:'Behrouz 외 · Nested Learning · '+title,url:paper+'#page='+page});
  window.AtlasEntries.register({
    id:'nested-learning',
    record:{
      year:2025,track:'neural',
      title:'Nested Learning·HOPE · 서로 다른 주기로 기억을 갱신하며 배우다',
      subtitle:'Nested Learning: The Illusion of Deep Learning Architectures',
      dateLabel:'2025 · NeurIPS / 11-07 · 공식 해설 / 12-31 · arXiv v1',
      people:['Ali Behrouz','Meisam Razaviyayn','Peilin Zhong','Vahab Mirrokni'],
      authorNote:'Ali Behrouz·Meisam Razaviyayn·Peilin Zhong·Vahab Mirrokni 네 명의 공동연구다. NeurIPS 논문의 첫쪽은 네 저자를 Google Research 소속으로 기록한다. 2025-11-07 공식 해설과 12-31에 제출된 52쪽 arXiv v1의 날짜를 구분하며, 아래 방법·수식·도판의 쪽수는 arXiv v1을 기준으로 한다.',
      summary:'새 입력에 바로 적응할 부분과 더 긴 기록을 반영할 부분을 같은 주기로만 바꾸지 않으려 했다. 모델의 구성요소와 학습 규칙을 각자의 입력·목표·갱신 주기를 가진 학습 문제로 보고, HOPE에서는 문맥에 맞춰 바뀌는 기억과 여러 주기의 기억 블록을 연결했다.',
      detail:'Nested Learning의 학습 수준, 기울기를 기억하는 최적화기, 서로 다른 경계에서 갱신하는 CMS와 이를 결합한 HOPE 구조를 살펴본다. 직접 정한 두 스칼라 기억과 모멘텀 계산에서 갱신 시점·변경 전후·새 입력 반응을 비교한다.',
      question:'지금의 경험에 빠르게 적응하면서, 더 오래 쌓인 지식도 쓰려면 어느 부분을 언제 갱신해야 할까?',
      visual:'network',
      related:['backprop','lstm','transformer','maml'],
      sources:[
        {title:'Behrouz 외 · Nested Learning · 52쪽 arXiv v1',url:paper},
        {title:'NeurIPS 2025 · 공식 논문 기록',url:conference},
        {title:'Google Research · 2025-11-07 공식 해설',url:blog}
      ],
      caveat:'아래의 스칼라 기억·평균 제곱 손실·주기·모멘텀 값은 직접 정한 계산이다. 실제 HOPE의 신경망·자기 수정 Titans·바깥 수준의 메타학습이나 논문 성능을 재현하지 않는다. Nested Learning은 연구진이 제안한 해석·설계 틀이며, 이 실습이나 제한된 논문 평가가 모든 망각·장기 학습 문제의 해결을 뜻하지 않는다.'
    },
    content:{
      article:{
        question:`새 경험을 빨리 반영하면서,
오래 쓸 지식도 남기려면 무엇을 바꿔야 할까?`,
        opening:[
          '처음 들은 규칙을 바로 따라 하는 일과, 그 경험을 이후에도 쓸 지식으로 남기는 일은 다르다. 원문이 비교하는 표준 Transformer 설정에서는 입력 문맥을 참고해 답을 바꿀 수 있지만, 추론 중 피드포워드 블록의 가중치는 고정된다. 연구진은 이 둘 사이를 짧은 기억과 긴 기억 두 칸으로만 나누지 않고, 여러 속도로 정보를 반영하는 학습 구조를 만들 수 있는지 물었다.',
          'Nested Learning은 신경망의 층 수에 더해 “무엇을 보고, 어떤 목표로, 얼마나 자주 바꾸는가”를 구분한다. 어떤 부분은 현재 문맥의 토큰 관계를 반영하고, 다른 부분은 여러 입력에서 온 학습 신호를 모아 가중치를 바꾼다. 최적화기가 과거 기울기를 모아 다음 갱신 방향을 만드는 과정도 하나의 기억 문제로 해석한다.',
          '이 관점으로 제안한 Continuum Memory System(CMS)은 갱신 주기가 다른 기억 블록을 둔다. 매 입력에서 빠르게 바뀌는 부분과 더 긴 구간을 모아 바뀌는 부분이 함께 정보를 처리하도록 설계한다. HOPE는 문맥에 맞춰 자신의 기억 갱신에 필요한 값을 만드는 self-modifying Titans와 CMS를 연결한 구체적인 모델이다.',
          '아래에서는 원논문의 HOPE 구조를 먼저 읽고, 같은 입력을 매번 반영할 때와 묶어서 반영할 때 값을 비교한다. 이 작은 계산에서 자주 갱신하는 기억은 변화에 빨리 반응할 수 있고, 드물게 갱신하는 기억은 이전 값을 더 오래 유지할 수 있다. 어느 쪽이 유리한지는 입력과 평가 기준에 달려 있다. 주기를 나누었다는 사실만으로 새 지식과 기존 지식이 모두 보존되는 것은 아니다.'
        ],
        visual:{
          id:'nested-learning-memory',
          navLabel:'기억의 갱신 주기 비교',
          title:'같은 입력도, 언제 기억을 바꾸는지에 따라 다른 값이 남는다',
          caption:'원문 Figure 5는 HOPE와 Transformer를 층 구조와 학습 수준의 두 관점에서 비교한다. 아래 두 스칼라 기억·입력·손실·주기는 직접 정의한 별도 계산이다. 실제 CMS의 MLP 연쇄나 HOPE 학습을 실행한 화면이 아니다.',
          reading:{sources:{
            levels:{...source(4,'Figure 2 · 층 구조와 중첩 학습 수준'),location:'PDF p.4 · Figure 2 / pp.10–12 · §3.2'},
            optimizer:{...source(19,'기울기를 기억하는 최적화기'),location:'PDF pp.16–20 · §4.2–4.4 / 식(33), (48)–(50)'},
            cms:{...source(27,'CMS의 연쇄와 갱신 경계'),location:'PDF pp.27–29 · §7 / 식(70)–(74)'},
            hope:{...source(30,'Figure 5 · HOPE 구조'),location:'PDF p.30 · Figure 5 / pp.31–33 · §8'},
            evaluation:{...source(34,'지속 학습·장문 과제의 평가 범위'),location:'PDF pp.33–40 · §9'}
          }},
          scope:'실습은 독립적인 스칼라 두 개에 평균 제곱 손실을 정하고, 매 입력 또는 4·8개 입력의 경계에서 평균 기울기로 갱신한다. 평균을 쓰는 정규화·초깃값·학습률·입력은 직접 정했다. 구간 길이를 바꾸면 갱신 주기와 한 번에 모으는 입력 범위가 함께 달라지므로 주기만의 효과를 분리한 성능 비교가 아니다. 원문 기본 CMS는 여러 MLP의 연쇄이며, 식(74)의 독립/head-wise 구성은 별도 변형이다. 실제 초기 상태 메타학습·수준 간 지식 전달·자기 수정 Titans·논문의 망각 성능은 이 계산에 포함하지 않는다. 모멘텀 보기도 직접 정한 정규화된 지수이동평균이다.'
        },
        takeaway:{
          title:'모델의 깊이에 더해, 학습할 정보와 갱신 주기를 설계 대상으로 삼았다',
          text:'Nested Learning은 토큰·기울기·기억 갱신 신호가 각각 어느 수준에서 처리되는지 드러내려 했다. HOPE는 문맥에 적응하는 기억과 여러 주기의 CMS를 결합한다. 빨리 바꾸는 부분과 오래 유지하는 부분을 함께 설계하되, 실제 지식 유지와 적응의 효과는 과제별 평가로 확인해야 한다.'
        },
        technical:{
          title:'원논문의 학습 수준·CMS·자기 수정 기억과 실험을 더 읽기',
          paragraphs:[
            '어떤 지능의 문제를 다뤘나 — 원문은 사전학습에서 얻은 지식과 현재 입력 문맥에서의 적응 사이에 더 많은 학습 수준을 두려 했다. 논문의 뇌·기억 공고화 논의는 설계의 동기다. 생물학적 뇌의 기전을 그대로 구현했거나, 뇌파의 물리적 주파수를 이 모델의 실제 갱신 주기로 측정했다는 뜻은 아니다.',
            '학습 수준은 신경망의 층 번호와 다르다 — §3.2는 각 구성요소의 단위 시간당 갱신 횟수와 계산 의존성으로 수준을 구분한다. 여기서 시간 단위는 데이터를 처리하는 갱신 단계다. 같은 신경망 층 안에도 빠르게 바뀌는 상태와 드물게 바뀌는 가중치가 있을 수 있으며, 서로 다른 층이 같은 주기로 학습할 수도 있다. 더 많은 학습 수준을 두는 것과 같은 층을 더 쌓는 것은 다른 설계다.',
            '각 부분은 무엇을 보고 배우나 — 원문은 각 최적화 문제가 받는 정보의 흐름을 context flow라고 부른다. 문맥의 토큰을 압축하는 기억과, 학습 중 생기는 기울기를 모으는 최적화기의 입력은 다르다. 읽어 온 자료, 내부 목표, 바뀌는 상태를 함께 적어야 어떤 부분이 어떤 경험을 반영했는지 설명할 수 있다.',
            '구조와 학습 규칙을 같은 틀에서 해석한다 — 연구진은 키와 값의 관계를 저장하고 꺼내는 연합 기억 관점으로 신경망과 최적화기를 기술한다. 이는 모든 구조와 알고리즘의 실행이 물리적으로 같다는 주장이 아니라, 서로 다른 구성요소의 입력·목표·갱신을 하나의 최적화 표현으로 분석하려는 관점이다. 어떤 등가 관계가 성립하는지는 원문에서 정한 함수·손실·갱신 조건에 따른다.',
            '최적화기도 기울기의 기록을 갖는다 — 보통 신경망 가중치가 지식을 저장한다고 생각하지만, 모멘텀도 과거 기울기의 정보를 내부 상태에 모은다. 그 상태가 다음 가중치 갱신에 영향을 주므로, 원문은 최적화기 안에도 빠른 기억과 더 느린 가중치의 관계가 있다고 설명한다. 화면의 지수이동평균은 이 역할을 읽기 위한 별도 수치 사례이며 Adam 전체의 재현이 아니다.',
            'Deep Optimizers는 기억의 목표와 표현을 바꾸는 제안이다 — §4.4는 모멘텀의 내부 관계를 점곱으로 적는 데서 나아가 L2 회귀 목표를 쓰거나, 행렬 대신 MLP 기억을 쓰는 변형을 제시한다. 다른 내부 목적과 기억 용량으로 기울기의 이력을 처리하려는 설계다. 특정 옵티마이저가 모든 모델·자료·계산 예산에서 항상 우수하다고 결론 내릴 수는 없다.',
            'CMS는 갱신 주기가 다른 MLP를 연결한다 — §7.1 식(70)의 기본 CMS는 여러 MLP 블록을 순차적으로 통과시켜 출력을 만든다. 식(71)은 각 블록이 자신의 청크 경계에 도달했을 때 모아 둔 학습 신호로 가중치를 바꾸고, 그 사이에는 유지하는 갱신을 적는다. 같은 시점에 모든 블록을 같은 크기로 바꾸는 설계와 구분된다.',
            '초기 상태와 수준 간 연결도 설계의 일부다 — §7.1은 한 수준에서 다른 수준의 초기 상태를 메타학습하는 nested 구성, 가장 드물게 갱신되는 수준에서 블록들의 초기 상태를 함께 학습하는 sequential 구성, 독립적인 블록의 출력을 모으는 head-wise 구성을 나눈다. 따라서 단지 빠른 저장소와 느린 저장소를 나란히 둔 것만으로 HOPE 전체를 구현했다고 할 수 없다. 각 수준이 어디서 시작하고 언제 재초기화되는지까지 정해야 한다.',
            '지금의 예제가 보여 주는 범위 — 스칼라 기억의 손실을 ℓ(θ;x)=½(θ−x)²로 직접 정하면 기울기는 θ−x다. 입력을 매번 반영하는 경우와 여러 입력을 모아 평균 기울기로 반영하는 경우의 값·손실·갱신 횟수를 비교할 수 있다. 이 평균 정규화와 독립적인 두 기억은 직접 정한 선택이며, 원문 식(71)의 일반적인 누적 갱신이나 MLP 연쇄·메타학습을 그대로 실행한 것은 아니다.',
            'Self-modifying Titans는 갱신에 쓰는 값도 문맥에서 만든다 — §8.1–8.2는 키·값과 학습률·유지 계수, 기억 자체를 다루는 적응 가능한 메모리들을 구성한다. 현재 문맥으로 각 기억이 사용할 표적 값을 만들고, 그것을 자신의 갱신에 다시 사용하는 구조다. 프로그램의 임의 코드를 스스로 고쳐 실행하거나, 외부 정답 없이 모든 지식을 검증한다는 뜻은 아니다.',
            'HOPE에서는 두 기억 설계를 결합한다 — §8.3은 self-modifying Titans가 만든 출력에 CMS의 MLP 연쇄를 적용한다. Figure 5의 비교에서 self-modifying Titans는 어텐션에 대응하는 위치를, CMS는 고정된 피드포워드 블록에 대응하는 위치를 차지한다. 정규화와 일부 구성요소를 생략한 도식이므로 원문 수식과 구현 조건도 함께 읽어야 한다.',
            'HOPE와 Hope-Attention을 구분한다 — 원문에는 self-modifying Titans 대신 전역 softmax attention을 넣은 Hope-Attention 변형도 있다. CMS를 결합하는 아이디어와 토큰을 처리하는 sequence 모델을 별개로 바꿀 수 있게 한 구성이다. 기존 사전학습 Transformer의 MLP 일부를 적응 가능하게 바꿔 평가한 설정과, 새 HOPE 모델을 처음부터 학습한 설정의 결과를 합치지 않는다.',
            '무엇을 평가했나 — §9는 언어모델링·상식 추론, 장문에서의 정보 검색, 순차적인 텍스트 분류, 새 언어를 차례로 배워 번역하는 과제, 최적화기 비교 등을 나누어 보고한다. 기존 Llama 계열에 CMS를 결합하는 평가와 처음부터 학습하는 평가에는 서로 다른 모델·자료·학습량이 있다. 결과는 각 표·그림의 모델 크기·학습 자료·기준 방법 조건 안에서 읽는다.',
            '어느 기억이 더 좋다는 판단에는 기준이 필요하다 — 자주 갱신하면 새 값에 빨리 반응할 수 있지만 입력의 잡음도 빨리 반영할 수 있다. 드물게 갱신하면 이전 값이 오래 유지되지만 새로운 변화를 늦게 반영할 수 있다. 이 실습은 그 차이를 보여 줄 뿐, 한 숫자가 오래 남은 것을 곧바로 유용한 지식의 보존으로 측정하지 않는다. 여러 과제의 지식 유지와 새 과제 적응은 별도로 시험해야 한다.',
            '날짜와 연구 범위를 구분한다 — 2025-11-07은 Google Research 공식 해설의 날짜이고, NeurIPS 공식 기록의 학회 연도는 2025년이다. 이 카드가 방법·수식·도판에 사용한 arXiv v1은 2025-12-31 제출판이다. 학회 요약판과 52쪽 전체판의 쪽수·그림 번호·내용을 섞지 않는다. 블로그의 강한 기대 표현과 실험에서 확인한 제한된 결과도 구분한다.'
          ],
          formula:'원문의 설계 관점\n구성요소마다: 받는 정보 + 내부 목표 + 갱신 주기\n토큰을 반영하는 기억 / 기울기를 모으는 기억 / 더 느린 가중치\n\nCMS 기본 구조 · arXiv v1 식(70)–(71)\nyₜ = MLP(fₖ)(…MLP(f₁)(xₜ))\n각 블록은 자신의 C개 입력 경계에서 학습 신호로 갱신\n그 사이에는 그 블록의 가중치를 유지\n\nHOPE · 식(94)–(97)\n입력 → self-modifying Titans의 기억 출력 oₜ\n→ 여러 주기의 CMS 블록 → 출력 yₜ\n\n화면에서 직접 정한 별도 계산\nℓ(θ;x) = ½(θ − x)²\n매 입력 갱신: θ ← θ − η(θ − x)\n구간 갱신: θ ← θ − η(θ − 구간 평균 x)\n구간 경계가 아니면 θ 유지\n정규화된 모멘텀 예: mₜ = βmₜ₋₁ + (1−β)gₜ\n\n갱신 주기가 다름 ≠ 모든 지식의 보존 보장\n이 스칼라 계산 ≠ 실제 HOPE 모델 학습'
        }
      },
      keyIdeas:[
        {title:'얼마나 자주 바꿀지도 모델의 설계다',text:'입력·목표와 함께 각 상태·가중치의 갱신 주기를 구분한다. 층을 더 쌓는 것 외에, 어떤 학습 수준을 둘지 묻는 관점이다.'},
        {title:'토큰뿐 아니라 기울기도 기억의 입력이다',text:'최적화기의 모멘텀은 과거 기울기의 정보를 저장해 다음 갱신에 사용한다. 연구진은 이 과정도 학습 가능한 기억 문제로 읽었다.'},
        {title:'CMS는 여러 주기의 기억을 연결한다',text:'한 종류의 짧은 기억과 한 종류의 긴 기억으로만 나누지 않고, 서로 다른 경계에서 갱신되는 블록들을 둔다. 블록 간 초기 상태와 학습 신호의 연결도 설계에 포함한다.'},
        {title:'HOPE는 자기 수정 기억과 CMS를 결합한 모델이다',text:'문맥에 맞춰 갱신에 쓸 값을 만드는 self-modifying Titans와, 더 다양한 주기로 정보를 반영하는 CMS를 결합했다. Nested Learning이라는 틀과 이를 시험한 구체적 모델 HOPE를 구분한다.'}
      ],
      videos:[{title:'Ali Behrouz · Nested Learning 저자 인터뷰 (2026 · 영어)',url:'https://www.youtube.com/watch?v=bBvfozmEAGw'}],
      references:[
        {title:'Behrouz·Razaviyayn·Zhong·Mirrokni · 전체 원문 arXiv v1',url:paper,location:'arXiv:2512.24695v1, 2025-12-31 제출, 52쪽. 이 카드의 방법·쪽수·도판 기준 판본. 연구 틀의 제안과 HOPE 평가를 구분한다.'},
        {title:'학습 수준과 서로 다른 정보의 흐름',url:paper+'#page=4',location:'Figure 2(PDF p.4), §3의 예시와 §3.2(PDF pp.10–12). 구성요소의 갱신 빈도·계산 의존성과 context flow의 구분.'},
        {title:'모멘텀을 기억으로 보는 관점과 Deep Optimizers',url:paper+'#page=19',location:'§4.2–4.4, PDF pp.16–20. 식(33)의 모멘텀과 기울기 이력의 압축, L2 회귀 기반 Delta Momentum 식(48)–(49), MLP를 쓰는 Deep Momentum 식(50). 화면의 정규화 EMA는 직접 정의한 별도 예다.'},
        {title:'CMS의 연쇄·경계 갱신·연결 방식',url:paper+'#page=27',location:'§7.1, PDF pp.27–29. 식(70)–(71)의 MLP 연쇄·주기별 갱신, 식(72)–(74)의 nested·sequential·independent/head-wise 변형과 수준 간 초기 상태.'},
        {title:'Figure 5 · HOPE와 Transformer의 구조 비교',url:paper+'#page=30',location:'PDF p.30, Figure 5. self-modifying Titans와 여러 주기의 FFN을 결합한 HOPE; 정규화 등 일부 세부를 생략한 비교 도식.'},
        {title:'Self-modifying Titans와 HOPE의 계산',url:paper+'#page=31',location:'§§8.1–8.3, PDF pp.31–33. 문맥에서 갱신용 값을 생성하는 식(83)–(85), 갱신 규칙과 HOPE 식(94)–(97). Hope-Attention 변형도 별도 설명된다.'},
        {title:'지속 학습·장문·언어모델·최적화기 평가',url:paper+'#page=33',location:'§9, PDF pp.33–40. 순차 텍스트 분류·새 언어 번역, 장문 검색과 질의, 언어모델링, 최적화기별 결과와 비용. 설정별 결과를 일반적 망각 해결로 확대하지 않는다.'},
        {title:'NeurIPS 2025 · 공식 논문 서지와 학회판',url:conference,location:'네 저자·NeurIPS 2025 기록. 35쪽 camera-ready는 요약판으로, 이 카드의 52쪽 전체판과 쪽수·그림 번호가 다르다. 학회판 첫쪽의 Peiling 표기와 공식 서지의 Peilin Zhong을 구분했다.'},
        {title:'Google Research · 공식 해설',url:blog,location:'2025-11-07. Ali Behrouz·Vahab Mirrokni의 해설과 네 공동연구자에 대한 acknowledgement. 뇌의 기억 비유는 설계 동기로 읽으며 생물학적 검증 결과로 사용하지 않는다.'},
        {title:'Ali Behrouz · 공식 연구 소개와 인터뷰 링크',url:'https://alibehrouz.com/',location:'공식 개인 홈페이지의 Nested Learning 출판 기록과 Podcasts의 2026년 1월 저자 인터뷰 링크. 영상 본문의 연구 주장·재생 상태는 별도 검증하지 않았다.'}
      ]
    }
  });
})();

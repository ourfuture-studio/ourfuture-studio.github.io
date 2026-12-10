/* AlphaEvolve 2025 whitepaper. The 2026 impact report is a separate dated follow-up. */
(function(){
  'use strict';
  const paper='https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/AlphaEvolve.pdf';
  const announcement='https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/';
  const followup='https://deepmind.google/blog/alphaevolve-impact/';
  const source=(page,title)=>({title:'Novikov 외 · AlphaEvolve · '+title,url:paper+'#page='+page});
  window.AtlasEntries.register({
    id:'alphaevolve',
    record:{
      year:2025,track:'hybrid',
      title:'AlphaEvolve · 프로그램을 실행·평가하며 더 나은 알고리즘을 찾다',
      subtitle:'AlphaEvolve: A coding agent for scientific and algorithmic discovery',
      dateLabel:'2025-05-14 · 최초 공식 발표 / 2026-05-07 · 별도 후속 적용 보고',
      people:['Alexander Novikov','Matej Balog','Pushmeet Kohli'],
      authorNote:'2025년 Google DeepMind 백서의 공동저자는 18명이며 이 카드에는 세 교신저자 Alexander Novikov·Matej Balog·Pushmeet Kohli를 연결한다. 원문 pp.22–23은 Novikov와 Balog가 초기 버전을 설계·구현했고, Kohli가 연구 프로그램을 감독·조정했다고 명시한다. 최종 버전과 각 응용에는 다른 공동연구자들도 참여했다. 세 인물만의 단독 발명으로 표시하지 않는다.',
      summary:'언어모델이 기존 프로그램과 실행 결과를 읽고 코드 수정을 제안한다. 수정한 프로그램을 실제로 실행·평가하고 그 결과를 후보 모음에 저장해, 다음 제안과 탐색에 다시 사용했다.',
      detail:'사람이 초기 프로그램과 평가 기준을 제공하고, Gemini의 후보 생성·외부 실행 평가·다양한 프로그램 보존을 반복한다. 화면에서는 직접 작성한 x⁴ 계산 후보를 실행해 결과의 일치와 곱셈 횟수를 비교한다.',
      question:'좋은 알고리즘을 사람이 모두 적어 주는 대신, 기계가 후보를 만들고 검사하며 더 나은 계산 절차를 찾게 할 수 있을까?',
      visual:'network',
      related:['dreamcoder','alphaproof','transformer'],
      sources:[{title:'Novikov 외 · AlphaEvolve 2025 원문 백서',url:paper},{title:'Google DeepMind · 2025-05-14 최초 발표',url:announcement},{title:'Google DeepMind · 2026-05-07 후속 적용 보고',url:followup}],
      caveat:'이 화면은 직접 작성한 유한 후보를 실행·검사하며 곱셈 횟수를 센다. Gemini 호출, 원래 AlphaEvolve의 분산 탐색·후보 생성, 원문 행렬곱·Google 인프라 실험은 실행하지 않으며 모델 가중치도 갱신하지 않는다. 검사한 입력에서 맞았다는 사실과 모든 입력에서의 정확성은 구분한다. 결합 연구 태그는 신경망의 코드 제안과 실행 가능한 프로그램 탐색의 연결을 뜻하며, 모든 평가가 형식 증명이라는 뜻은 아니다.'
    },
    content:{
      article:{
        question:'같은 답을 내는 프로그램들 중에서,\n더 적은 계산으로 푸는 방법을 기계가 찾을 수 있을까?',
        opening:[
          'x⁴을 구하려면 x 네 개를 곱할 수 있다. ((x×x)×x)×x에는 곱셈이 세 번 필요하다. 먼저 y=x×x를 구하고 y×y를 계산하면 곱셈 두 번으로 같은 값을 얻는다. 답을 계산하는 것에 더해, 답을 구하는 절차 자체를 바꾸는 문제다. AlphaEvolve는 이런 알고리즘 개선의 후보를 언어모델이 제안하고 실행 결과로 선택하게 하려 했다.',
          '사람은 해결할 문제, 출발 프로그램, 무엇을 좋은 결과로 볼지 정하는 평가 코드를 제공한다. 언어모델은 현재 프로그램만 보지 않는다. 이전 후보와 점수, 실행 결과, 문제의 배경을 함께 읽고 어느 코드를 어떻게 바꿀지 제안한다. 제안이 그럴듯한지는 출발점일 뿐이다. 수정한 프로그램을 실행하고, 정해 둔 검사와 평가를 통과하는지 확인해야 다음 탐색에 쓸 근거가 생긴다.',
          '이 반복에서 쌓이는 것은 프로그램과 실행 경험이다. 좋은 후보를 다음 제안의 재료로 사용하되, 서로 다른 아이디어도 남겨 탐색이 한 방식에만 갇히지 않게 한다. 여기서 반복되는 외부 탐색을 언어모델 가중치가 매번 다시 학습되는 과정으로 해석하지 않는다. 아래에서는 같은 x⁴ 문제로 후보의 결과·계산량·검사 기준을 직접 비교한다.'
        ],
        visual:{
          id:'alphaevolve-search',
          navLabel:'프로그램 후보 실행·평가',
          title:'후보의 답을 검사하고, 맞는 후보끼리 계산량을 비교한다',
          caption:'위 원문 도판의 생성–실행–평가–후보 보존 구조를 따라 읽습니다. 아래 x⁴ 후보와 입력은 직접 작성했으며 원논문의 발견 결과가 아닙니다. 표시되는 값과 곱셈 횟수는 실제로 실행해 계산합니다.',
          reading:{sources:{
            overview:{...source(3,'Fig.1 · 사람이 정하는 목표와 자동 탐색'),location:'PDF p.3 · Figure 1 / §2 개요'},
            loop:{...source(4,'Fig.2 · 후보 생성·실행·저장 순환'),location:'PDF p.4 · Figure 2'},
            prompt:{...source(5,'이전 후보와 피드백을 다음 제안에 사용'),location:'PDF pp.5–7 · §§2.2–2.3'},
            evaluate:{...source(7,'평가 코드와 단계별 검사'),location:'PDF pp.7–8 · §2.4'},
            population:{...source(8,'다양한 후보를 보존하는 데이터베이스'),location:'PDF p.8 · §2.5'}
          }},
          scope:'직접 작성한 작은 곱셈 프로그램만 제한된 해석기로 실행한다. x⁴의 세 번 곱셈, 중간값을 재사용하는 두 번 곱셈, 결과가 틀릴 수 있는 x² 후보를 비교한다. 곱셈 횟수는 이 해석기의 연산 수이며 실제 CPU 시간·에너지·원문 성능 수치가 아니다. 적은 검사 입력에서의 통과를 함수 전체의 동치 증명으로 표시하지 않는다.'
        },
        takeaway:{
          title:'AI의 제안과 실행 결과가 서로 다음 탐색을 바꾼다',
          text:'언어모델은 해볼 만한 코드 수정을 제안하고, 실행기는 실제 결과를 만든다. 평가 기준은 어떤 후보를 남길지 결정한다. 남은 프로그램과 피드백이 다음 제안의 재료가 되면서, 답뿐 아니라 답을 구하는 계산 절차를 탐색한다.'
        },
        technical:{
          title:'원문의 탐색 절차·발견 결과와 이 화면의 실행 범위',
          paragraphs:[
            '문제를 정하는 사람의 역할 — §2.1과 Figure 2에서 사용자는 완성된 출발 프로그램, 바꿔도 되는 코드 구역, 후보를 점수로 바꿀 평가 함수를 제공한다. 출발 구현은 단순할 수 있지만 실행 가능한 형태여야 한다. 어떤 결과를 원하는지와 무엇을 비교할지는 시스템 밖에서 정해 준다. 평가 지표가 빠뜨린 요구가 있으면 그 지표만 개선한 프로그램이 실제 목적에도 좋은지는 따로 확인해야 한다.',
            '다음 후보를 만드는 입력 — §2.2의 프롬프트에는 데이터베이스에서 뽑은 기존 해법, 바꿀 부모 프로그램, 평가 결과가 들어간다. 사람이 적은 문제 설명·수식·참고 자료를 보탤 수 있다. 원문은 여러 표현 형식과 메타 프롬프트의 변화도 설명한다. 같은 한 문장을 반복해 질문하는 방식보다, 탐색에서 얻은 구체적인 기록을 다음 제안에 되돌려 주는 구조다.',
            '모델은 코드 수정을 제안한다 — §§2.3–2.4와 Figure 3은 SEARCH/REPLACE 형태의 수정 블록을 원래 코드에 적용한 뒤 새 프로그램을 평가하는 흐름을 설명한다. 짧은 코드는 전체 코드를 다시 받는 설정도 가능하다. 2025년 백서의 구성은 Gemini 2.0 Flash와 Pro를 함께 사용하며, 많은 후보를 내는 처리량과 더 강한 제안을 얻을 기회를 조절한다. 이 판본의 모델 이름을 이후 모든 AlphaEvolve 적용의 고정 구성으로 확대하지 않는다.',
            '가장 가까운 선행연구에서 넓힌 범위 — 원문은 AlphaEvolve를 FunSearch의 확장으로 설명한다. Table 1은 단일 Python 함수를 바꾸던 방식에서 더 큰 코드 파일과 여러 구성요소를 바꾸는 방식으로, 단일 지표에서 여러 평가 지표로, 이전 해법 위주의 맥락에서 더 풍부한 배경과 실행 피드백으로 범위를 넓혔다고 비교한다. 언어모델과 진화 탐색의 결합 자체를 이 연구가 처음 발명했다고 설명하지 않는다.',
            '평가는 한 번의 참·거짓 검사에만 한정되지 않는다 — §2.4는 작은 검사에서 실패한 후보를 먼저 거르고, 앞 단계를 통과한 후보만 더 비싼 평가로 보내는 선택적 evaluation cascade를 설명한다. 여러 수치 지표와 실행 피드백을 반환할 수 있고, 일부 속성에는 별도 LLM 평가를 추가할 수도 있다. 수치 실험·테스트 통과·모델의 평점·형식 증명은 같은 강도의 근거가 아니다. 이 화면은 유한 정수 입력에서 출력 일치 여부를 먼저 검사하고 곱셈 횟수를 따로 센다.',
            '후보 모음은 최고점 한 개만 보관하는 상자가 아니다 — §2.5는 MAP-Elites와 island-based population에서 영감을 받은 데이터베이스를 설명한다. 이미 좋은 해법을 더 개선하는 일과 다른 방식의 해법을 찾아보는 일 사이의 균형을 다룬다. 화면의 작은 후보 비교는 이 원리를 읽기 위한 실행 사례이며 원문의 다양성 보존 알고리즘 전체를 구현한 것은 아니다.',
            '실패한 검사를 다음 시도의 정보로 사용한다 — §2.6의 비동기 파이프라인은 프롬프트 구성, 모델 호출, 평가 작업을 병렬로 진행한다. 이 순환은 주어진 계산 예산 안에서 제안하고 평가할 아이디어 수를 늘리는 데 초점을 둔다. 프로그램 데이터베이스가 달라지는 것과 모델의 연결값을 역전파·강화학습으로 갱신하는 것은 다른 과정이다. 이 카드의 반복 실행도 가중치 학습으로 표시하지 않는다.',
            '행렬곱의 48은 어떤 수인가 — §3.1과 Table 2의 4×4 행렬 사례는 두 복소수 행렬의 정확한 곱을 나타내는 텐서 분해에서 스칼라 곱셈 수의 상계를 49에서 48로 낮춘 결과다. 49는 Strassen 방법을 재귀적으로 적용한 비교 수이며, 48이 가능한 최솟값이라고 증명한 결과는 아니다. 모든 크기의 행렬이 빨라졌다거나 실행 시간이 곧 49분의 48이 됐다는 뜻도 아니다. 원문의 GF(2)에서 얻은 이전 AlphaTensor 결과와 수의 체계를 섞지 않는다.',
            'x⁴ 사례에서 실제로 보는 것 — x=0이나 1에서는 x²과 x⁴이 같다. 이 두 입력만 검사하면 틀린 의도의 프로그램이 통과할 수 있다. x=2에서는 기대값 16과 x²의 출력 4가 달라져 차이가 드러난다. 검사 입력을 늘려도 그것만으로 모든 입력에서의 동치를 증명한 것은 아니다. 이 작은 사례는 무엇을 검사하고 어떤 비용을 최적화하는지가 결과 해석을 바꾼다는 점을 보여 준다.',
            '2025년 연구와 2026년 후속 기록 — 2025-05-14는 최초 공식 발표일이다. 이 카드의 방법 설명과 Figure 1·2는 2025년 백서에 근거한다. 2026-05-07 공식 후속 글은 유전체 분석·전력망·계산 인프라 등으로 적용이 넓어진 사례를 보고한다. 후속 적용 기록을 최초 백서의 동일 실험이나 독립 재현으로 합치지 않는다.',
            '공동연구와 기존 카드의 연결 — 표제의 공동저자는 18명이며 9명은 동등 기여로 표시된다. pp.22–23의 기여 설명은 초기 설계·최종 구현·인프라·수학·커널·회로 응용 등의 역할을 나눈다. DreamCoder와는 프로그램 탐색을, AlphaProof와는 후보 생성과 외부 검사를 비교해 읽을 수 있다. 이는 함께 읽는 비교 연결이며 두 연구에서 직접 계승했다는 역사적 관계를 뜻하지 않는다.'
          ],
          formula:'원문 Figure 2의 순환\n부모 프로그램·참고 후보 선택\n→ 프롬프트 구성\n→ 언어모델의 코드 수정 제안\n→ 수정 적용·프로그램 실행·평가\n→ 결과를 후보 데이터베이스에 저장\n→ 다음 후보 선택\n\n이 화면의 별도 x⁴ 사례\n출발: ((x × x) × x) × x   곱셈 3회\n재사용: y = x × x; y × y   곱셈 2회\n틀릴 수 있는 후보: x × x  곱셈 1회\n\n0·1에서 출력 일치 ≠ 모든 입력에서 동치\n연산 수 감소 ≠ 측정한 실행 시간 감소'
        }
      },
      keyIdeas:[
        {title:'좋은 답을 만드는 계산 절차도 탐색의 대상이 된다',text:'후보는 완성된 답만이 아니라 답을 구성하거나 찾는 프로그램일 수 있다. 프로그램을 바꾸고 실행해 결과를 얻으므로, 새로운 해법을 찾는 알고리즘 자체도 개선할 수 있다.'},
        {title:'검사 결과가 다음 제안에 쓸 구체적인 정보가 된다',text:'언어모델이 작성한 코드를 그대로 채택하지 않는다. 실행 결과와 점수를 돌려주고, 이전 후보들과 함께 다음 수정의 맥락으로 사용한다. 평가 기준을 어떻게 정했는지가 어떤 개선을 찾는지 결정한다.'},
        {title:'좋은 후보를 재사용하면서 다른 접근도 남긴다',text:'한 번 높은 점수를 받은 프로그램만 계속 고치면 다른 해법을 놓칠 수 있다. 원문의 데이터베이스는 서로 다른 후보를 보존하며 개선과 탐색을 함께 이어가도록 설계됐다.'},
        {title:'2026년에는 과학·계산 인프라의 후속 적용을 공개했다',text:'2025년 백서는 생성·실행 평가·프로그램 탐색의 방법과 초기 응용을 설명했다. 2026년 5월 7일 공식 후속 보고는 유전체 분석, 전력망 최적화, 수학과 계산 인프라로 넓힌 적용 사례를 소개했다. 새로운 모델 구조의 최초 발표나 이 화면의 실행 결과로 합치지 않고, 같은 연구가 어디에 쓰였는지 보여 주는 별도 기록으로 읽는다.'}
      ],
      videos:[],
      references:[
        {title:'Novikov 외 · AlphaEvolve 2025 원문 백서',url:paper,location:'44쪽 공식 백서. 표제·18명 공동저자·초록은 PDF p.1. 방법 §§2.1–2.6은 pp.3–8. 이 카드의 방법 설명에 사용한 판본.'},
        {title:'Figure 1 · 사람이 정하는 목표와 네 구성요소',url:paper+'#page=3',location:'PDF p.3 / 인쇄 p.3. Prompt sampler·LLMs ensemble·Evaluators pool·Program database의 관계와 Human defines What / AlphaEvolve figures out How.'},
        {title:'Figure 2 · 실제 제어 순환의 개요',url:paper+'#page=4',location:'PDF p.4 / 인쇄 p.4. database.sample → prompt_sampler.build → llm.generate → apply_diff → evaluator.execute → database.add. 설명 그림과 의사코드의 순서를 함께 확인했다.'},
        {title:'FunSearch와 비교한 연구 범위',url:paper+'#page=2',location:'PDF p.2, Introduction·Table 1; 관련 연구는 PDF p.19 / §5. 단일 함수와 전체 코드 파일, 지표 수, 평가 비용·맥락 범위의 비교. 결합 자체를 최초 기여로 표시하지 않았다.'},
        {title:'프롬프트·코드 수정·실행 평가',url:paper+'#page=5',location:'PDF pp.5–8, §§2.2–2.4와 Figure 3. 과거 후보·평가 결과·배경 지식, SEARCH/REPLACE, 2025 Gemini 구성, 단계별 평가·병렬 평가·다중 점수.'},
        {title:'다양성 보존과 비동기 파이프라인',url:paper+'#page=8',location:'PDF p.8, §§2.5–2.6. MAP-Elites-inspired·island-based population, exploration/exploitation, 비동기 처리량 최적화.'},
        {title:'행렬곱의 스칼라 곱셈 수',url:paper+'#page=9',location:'PDF pp.9–10, §3.1·Table 2와 관련 설명. 4×4 복소수 행렬 사례의 49→48 상계와 수의 체계·정확성 조건. 실행 시간 감소율로 바꾸지 않았다.'},
        {title:'공동저자 기여와 교신저자',url:paper+'#page=22',location:'PDF pp.22–23, Author information / Contributions / Corresponding authors. 초기 버전·최종 버전·각 응용·연구 감독의 역할을 구분했다.'},
        {title:'Google DeepMind · 최초 공식 발표',url:announcement,location:'2025-05-14. AlphaEvolve의 최초 공식 공개 날짜와 생성·평가·진화 탐색의 목적.'},
        {title:'Google DeepMind · 별도 후속 적용 보고',url:followup,location:'2026-05-07. 최초 발표 이후 적용 사례에 대한 조직의 후속 보고. 2025년 백서 실험·방법과 시점을 구분하며 새 성능 수치는 이 카드의 계산값으로 사용하지 않는다.'}
      ]
    }
  });
})();

/* A standalone canonical work; integration is handled by the foundations catalog. */
(function(){
  'use strict';
  const paper='https://userpages.cs.umbc.edu/nicholas/676/papers/p613-salton.pdf';
  const reference={title:'Salton·Wong·Yang (1975) · A Vector Space Model for Automatic Indexing',url:paper,location:'§1, 인쇄 pp.613–615 / PDF pp.1–3: 색인 용어별 가중 벡터, 내적·각도, 단위 길이 정규화. Fig.1은 PDF p.2 / 인쇄 p.614. §2, PDF p.3 / 인쇄 p.615: term-frequency weighting과 IDF.'};
  window.AtlasVectorSpaceCard={
    id:'vector-space-model',year:1975,track:'foundations',
    title:'문서와 질문을, 같은 용어의 좌표에 놓다',
    subtitle:'Vector Space Model · 문서 검색의 벡터 공간 모델',
    dateLabel:'1975-11 · Communications of the ACM 18(11), 613–620',
    people:['Gerard Salton','A. Wong','C. S. Yang'],
    summary:'문서와 질의를 색인 용어의 가중 벡터로 나타내고, 공통 용어의 비중과 벡터 사이의 방향으로 검색할 문서를 비교한다.',
    detail:'',question:'',related:['distributional-hypothesis','word2vec','neural-language-model'],
    sources:[{title:reference.title,url:paper}],
    caveat:'직접 작성한 한국어 문서 세 개의 본문에서 두 용어를 세어 계산한다. 논문의 자료·성능을 재현하지 않는다. 아래 코사인 식은 각도 비교를 명시한 것이며 원문의 번호가 붙은 식을 옮긴 것이 아니다.',
    content:{article:{
      question:'질문과 완전히 같은 문장이 없어도,\n어느 문서를 먼저 보여 줄지 계산할 수 있을까?',
      opening:[
        '검색어와 똑같은 문장만 찾으면 표현이 조금 다른 자료는 놓친다. 문서를 용어별 숫자로 나타내면, 얼마나 겹치는지뿐 아니라 어떤 용어에 비중이 실렸는지도 비교할 수 있다.',
        'Salton·Wong·Yang의 1975년 논문은 각 색인 용어를 좌표축으로 두고, 문서를 그 용어들의 가중 벡터로 나타낸다. 내적과 벡터 사이 각도를 유사성의 방법으로 설명한다. 문서와 질의를 같은 축에 놓으면, 검색은 질문의 방향과 가까운 문서를 찾는 계산이 된다.',
        '이것은 문서가 무엇을 말하는지 전부 이해하는 모형이 아니다. 어떤 용어를 축으로 삼고 얼마나 무게를 줄지에 따라 비교가 달라진다. 아래에서 “로봇”과 “검색”의 비중을 바꾸며 좌표·계산·순위를 함께 확인한다.'
      ],
      visual:{id:'document-vector-space',navLabel:'문서에서 검색 순위로',title:'같은 두 축에서, 질문의 방향을 바꾸다',
        caption:'Fig.1의 벡터 기하를 참고해 새로 그린 도식입니다. 직접 작성한 문서 세 개와 두 색인 용어를 사용합니다.',
        stages:[
          {id:'coordinates',label:'01 용어를 좌표로',text:'본문의 두 색인 용어를 센 횟수(TF)가 좌표가 된다. 질의도 같은 용어 순서로 적는다.'},
          {id:'cosine',label:'02 내적·길이·각도',text:'좌표끼리 곱해 더한 뒤 두 벡터 길이로 나눈다. 작은 각도일수록 코사인이 크다.'},
          {id:'ranking',label:'03 검색 순위와 한계',text:'질의의 비중을 바꾸면 순위가 바뀐다. 문서 전체를 같은 배수로 늘려도 방향과 코사인은 유지된다.'}
        ],
        example:{terms:['로봇','검색'],baselineQuery:[1,1],weights:'본문의 정확히 같은 용어 출현 횟수(TF). 제목과 다른 단어는 계산에서 제외한다.'},
        source:{title:'원문 §1·Fig.1 ↗',url:paper+'#page=2'},
        scope:'한국어 문서와 질의는 직접 정했다. 문서 전체를 두 번 반복하는 조작은 A의 두 좌표를 함께 두 배로 한다. IDF·신경망 학습·형태소 분석은 사용하지 않는다.'
      },
      takeaway:{title:'가까움의 기준은, 어떤 축과 비교식을 고르는가에 달렸다',text:'코사인은 두 용어의 비중이 닮았는지를 비교한다. 순위가 높다는 것은 이 좌표와 식에서 질의에 가깝다는 뜻이다. 실제로 유용한 문서인지는 이용자의 관련성 판단과 별도로 확인해야 한다.'},
      technical:{title:'원문과 현재 계산의 관계',paragraphs:[
        '원문 §1은 용어별 가중 벡터와 내적·각도 비교, 단위 길이 정규화를 설명한다. §2는 TF를 기준 가중법으로 놓고 IDF를 함께 검토한다. 이 화면은 TF만 사용한다.',
        '코사인 식은 벡터 내적의 기하학적 관계를 계산한 것이다. 길이가 0이면 분모가 0이므로 값과 순위를 미정의로 표시한다. 같은 점수의 문서는 공동 순위로 둔다.',
        '용어의 횟수만 남기므로 어순·부정·관계는 좌표에서 사라진다. 단어 임베딩의 학습된 좌표와도 다르다. 이 사례에서 각 축의 뜻은 사람이 고른 색인 용어다.'
      ],formula:'d = (TF(로봇), TF(검색)), q = (q₁, q₂)\nd·q = d₁q₁ + d₂q₂\n‖d‖ = √(d₁² + d₂²)\ncos(d,q) = (d·q)/(‖d‖‖q‖)\ncos(kd,q) = cos(d,q), k>0\n‖q‖=0 또는 ‖d‖=0 → 미정의'},
      referencesLabel:'원문·그림 확인 위치'
    },keyIdeas:[
      {title:'문서와 질의를 같은 축에서 비교한다',text:'색인 용어의 순서를 공유해야 각 성분의 곱이 같은 용어끼리 대응한다.'},
      {title:'길이와 방향은 다른 정보다',text:'내적은 크기의 영향을 받는다. 코사인은 길이로 나누어 용어 비중의 방향을 비교한다.'},
      {title:'숫자로 남기지 않은 정보는 비교할 수 없다',text:'이 두 축에는 선택하지 않은 단어와 어순이 들어 있지 않다. 높은 점수만으로 문장 의미의 일치를 보장하지 않는다.'}
    ],sourceNotes:[reference],references:[reference],videos:[]}
  };
})();

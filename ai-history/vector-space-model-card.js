/* A standalone canonical work; integration is handled by the foundations catalog. */
(function(){
  'use strict';
  const paper='https://userpages.cs.umbc.edu/nicholas/676/papers/p613-salton.pdf';
  const reference={title:'Salton·Wong·Yang (1975) · A Vector Space Model for Automatic Indexing',url:paper,location:'§1, 인쇄 pp.613–615 / PDF pp.1–3: 색인 용어별 가중 벡터, 내적·각도, 단위 길이 정규화. Fig.1은 PDF p.2 / 인쇄 p.614. §2, PDF p.3 / 인쇄 p.615: term-frequency weighting과 IDF.'};
  window.AtlasVectorSpaceCard={
    id:'vector-space-model',year:1975,track:'foundations',
    title:'벡터 공간 모델 · 문서의 단어 사용을 비교해 검색 결과를 고르다',
    subtitle:'Vector Space Model · 문서 검색의 벡터 공간 모델',
    dateLabel:'1975-11 · Communications of the ACM 18(11), 613–620',
    people:['Gerard Salton','A. Wong','C. S. Yang'],
    summary:'문서와 검색 질문에서 각 용어에 준 가중치를 비교해 검색 순위를 계산한다. 같은 용어 순서로 숫자를 모은 것을 벡터라고 한다.',
    detail:'',question:'',related:['distributional-hypothesis','word2vec','neural-language-model'],
    sources:[{title:reference.title,url:paper}],
    caveat:'직접 작성한 한국어 문서 세 개의 본문에서 두 용어를 세어 계산한다. 논문의 자료·성능을 재현하지 않는다. 아래 코사인 식은 각도 비교를 명시한 것이며 원문의 번호가 붙은 식을 옮긴 것이 아니다.',
    content:{article:{
      question:'질문과 완전히 같은 문장이 없어도,\n어느 문서를 먼저 보여 줄지 계산할 수 있을까?',
      opening:[
        '“로봇 검색”을 찾을 때 세 문서 중 무엇을 먼저 보여 줄까? 문서마다 검색에 쓸 용어를 고르고 각 용어에 숫자로 가중치를 준다. 검색 질문에도 같은 용어별 가중치를 주면, 어느 문서의 단어 사용이 질문과 가까운지 계산할 수 있다.',
        'Salton·Wong·Yang의 1975년 논문은 검색에 사용할 용어별 가중치를 문서 벡터로 나타내고, 내적이나 각도로 유사성을 비교한다. 그림의 가로·세로축은 비교할 용어를 뜻하고, 각 문서의 위치는 그 용어에 준 가중치로 정한다. 검색 질문도 같은 용어 순서의 벡터로 나타낸다.',
        '아래 문서 A에는 “로봇”이 3번, “검색”이 1번 나온다. 질문의 두 가중치를 (3, 1)로 바꾸면 A가 1위가 된다. 두 용어의 비율이 질문과 같기 때문이다. 이 실습은 출현 횟수를 가중치로 사용하며, 문장의 뜻 전체를 이해하는 계산은 아니다.'
      ],
      visual:{id:'document-vector-space',navLabel:'단어 사용과 검색 순위',title:'검색 질문을 바꾸면 어떤 문서가 먼저 나올까?',
        caption:'Fig.1의 벡터 기하를 참고해 새로 그린 도식입니다. 직접 작성한 문서 세 개와 두 색인 용어를 사용합니다.',
        stages:[
          {id:'coordinates',label:'01 문서에서 용어 세기',text:'본문에서 “로봇”과 “검색”이 나온 횟수를 센다. 이 실습에서는 그 횟수를 두 좌표의 가중치로 쓴다. 검색 질문도 (로봇, 검색) 순서로 적는다.'},
          {id:'cosine',label:'02 검색 점수 계산하기',text:'같은 용어의 가중치끼리 곱해 더하고, 문서와 질문의 벡터 길이로 나눈다. 두 벡터가 모두 0이 아니고 용어 비율이 같으면 코사인 점수는 1이다.'},
          {id:'ranking',label:'03 순위 변화 확인하기',text:'질문을 (로봇 3, 검색 1)로 바꾸면 A가 1위가 된다. A의 본문을 두 번 반복하면 횟수는 두 배지만, 두 용어의 비율과 코사인 점수는 그대로다.'}
        ],
        example:{terms:['로봇','검색'],baselineQuery:[1,1],weights:'본문의 정확히 같은 용어 출현 횟수(TF). 제목과 다른 단어는 계산에서 제외한다.'},
        source:{title:'원문 §1·Fig.1 ↗',url:paper+'#page=2'},
        scope:'한국어 문서와 질의는 직접 정했다. 문서 전체를 두 번 반복하는 조작은 A의 두 좌표를 함께 두 배로 한다. IDF·신경망 학습·형태소 분석은 사용하지 않는다.'
      },
      takeaway:{title:'무엇을 검색에 쓸지와 점수 계산법이 순위를 정한다',text:'이 실습에서 “로봇 3·검색 1”인 A는 같은 가중치의 질문에 코사인 1을 받는다. 두 용어의 비율이 일치한다는 뜻이다. 실제로 유용한 문서인지는 사용자가 찾으려던 내용과 비교해 따로 확인해야 한다.'},
      technical:{title:'원문과 현재 계산의 관계',paragraphs:[
        '원문 §1은 용어별 가중 벡터와 내적·각도 비교, 단위 길이 정규화를 설명한다. §2는 TF를 기준 가중법으로 놓고 IDF를 함께 검토한다. 이 화면은 TF만 사용한다.',
        '코사인 식은 벡터 내적의 기하학적 관계를 계산한 것이다. 길이가 0이면 분모가 0이므로 값과 순위를 미정의로 표시한다. 같은 점수의 문서는 공동 순위로 둔다.',
        '용어의 횟수만 남기므로 어순·부정·관계는 좌표에서 사라진다. 단어 임베딩의 학습된 좌표와도 다르다. 이 사례에서 각 축의 뜻은 사람이 고른 색인 용어다.'
      ],formula:'d = (TF(로봇), TF(검색)), q = (q₁, q₂)\nd·q = d₁q₁ + d₂q₂\n‖d‖ = √(d₁² + d₂²)\ncos(d,q) = (d·q)/(‖d‖‖q‖)\ncos(kd,q) = cos(d,q), k>0\n‖q‖=0 또는 ‖d‖=0 → 미정의'},
      referencesLabel:'원문·그림 확인 위치'
    },keyIdeas:[
      {title:'문서와 검색 질문에 같은 용어 목록을 쓴다',text:'색인 용어의 순서를 공유해야 각 성분의 곱이 같은 용어끼리 대응한다.'},
      {title:'문서·질의 벡터가 0이 아니면 본문 반복에도 코사인은 유지된다',text:'내적은 크기의 영향을 받는다. 코사인은 길이로 나누어 용어 비중의 방향을 비교한다.'},
      {title:'세지 않은 단어와 어순은 이 점수에 들어가지 않는다',text:'이 두 축에는 선택하지 않은 단어와 어순이 들어 있지 않다. 높은 점수만으로 문장 의미의 일치를 보장하지 않는다.'}
    ],sourceNotes:[reference],references:[reference],videos:[]}
  };
})();

/* Source locations describe Harris's argument. Korean sentence collections below are authored examples. */
(function(){
  'use strict';
  const paper='https://corpus.bfsu.edu.cn/Zellig_Harris_Distributional_Structure_Word_1954.pdf';
  const source={title:'Harris (1954), Distributional Structure · §2.3, 인쇄 pp.155–157',url:paper+'#page=11',location:'§2.3 pp.155–157'};
  const row=(id,label,group,left,right)=>({id,label,group,sentences:[left,right]});
  window.AtlasDistributionalCard={
    id:'distributional-hypothesis',year:1954,track:'foundations',
    title:'분포 가설 · 말이 쓰이는 자리에서 의미의 단서를 찾다',
    subtitle:'Zellig S. Harris · Distributional Structure',dateLabel:'1954 · 언어의 분포와 의미',
    people:['Zellig S. Harris'],
    summary:'뜻을 미리 목록으로 주는 대신, 언어 요소가 함께 나타나는 환경을 비교한다. 닮은 환경은 의미 관계의 단서가 되지만 동의어를 보장하지 않는다.',
    detail:'',question:'말이 쓰이는 자리를 비교하면, 그 말의 의미를 어디까지 알 수 있을까?',
    related:['vector-space-model','word2vec'],
    sources:[{title:'Harris (1954), Distributional Structure · WORD 10(2–3), 146–162',url:paper,location:'§1 p.146; §2.1 pp.151–152; §2.3 pp.155–157'},{title:'논문 출판 정보 · DOI',url:'https://doi.org/10.1080/00437956.1954.11659520',location:'1954년 출판'}],
    caveat:'이 논의는 신경망 구조나 현대의 단어 임베딩 알고리즘이 아니다. 아래 한국어 문장들은 직접 구성한 작은 예문 묶음이며, 원논문의 자료·실험·통계치를 재현하지 않는다.',
    content:{
      article:{
        question:'뜻을 설명하는 사전이 없어도, 단어가 쓰이는 자리에서 단서를 얻을 수 있을까?',
        opening:[
          '모르는 말을 들었을 때 우리는 그 말이 누구와 무엇에 붙어 나오는지 살펴본다. 밥을 먹고, 뛰고, 돌봄을 받는 대상이라면 생물에 관한 말일 가능성을 생각할 수 있다. 이 관찰만으로 정확한 뜻까지 정해지는 것은 아니다.',
          'Harris는 언어 요소가 다른 요소들과 어떤 위치에서 함께 나타나는지를 분포로 다루었다. 1954년 논문에서는 분포의 차이가 의미의 차이와 어떤 관계를 갖는지 검토했다. 지능을 구현한 신경망을 제시한 연구가 아니라, 언어의 구조와 의미를 관찰할 근거를 찾는 논의다.'
        ],
        visual:{
          id:'distributional-environments',navLabel:'말이 쓰이는 자리 비교',title:'같이 쓰이는 말이 닮았다면, 뜻도 같을까?',
          caption:'두 말을 고르고, 관찰할 환경의 범위를 바꾸세요. 선택한 문장틀에서 무엇이 함께 보이고 무엇이 다르게 보이는지 비교한 뒤, 말할 수 있는 결론의 범위를 확인합니다.',
          stages:[{id:'sentences',label:'01 쓰인 자리를 본다',text:'같은 문장틀에 두 말이 놓이는지 살펴본다. 비어 있는 칸은 이번 예문 묶음에 그 문장이 없다는 표시다.'},{id:'environments',label:'02 환경을 비교한다',text:'단어 자체를 가리고 남은 자리를 비교한다. 연결선은 이 예문 묶음에 들어 있는 문장만 연결하며, 확률이나 의미 거리를 나타내지 않는다.'},{id:'interpretation',label:'03 의미의 단서를 읽는다',text:'공통 환경과 차이를 함께 읽는다. 환경이 닮았다는 관찰에서 동의어라는 결론으로 곧바로 넘어갈 수는 없다.'}],
          example:{
            initialPair:'pets',initialScope:'common',
            scope:'직접 구성한 한국어 예문이다. 환경의 공통점과 차이를 드러내도록 문장을 골랐으며, 실제 말뭉치에서 빈도나 자연스러움을 측정한 자료가 아니다.',
            scopes:[{id:'common',label:'공통점이 보이는 환경'},{id:'distinctive',label:'차이를 보이는 환경'},{id:'all',label:'두 환경을 함께'}],
            pairs:[
              {id:'pets',label:'고양이 · 강아지',words:['고양이','강아지'],relation:'서로 다른 동물',
                interpretation:'먹기·뛰기·돌봄의 환경이 겹친다는 점에서 두 대상의 공통점을 읽을 수 있다. 울음 표현을 더하면 차이도 드러난다. 공통 환경은 같은 동물이라는 뜻이 아니다.',
                commonConclusion:'이 묶음에서는 두 말이 같은 세 문장틀에 들어 있다. 비슷한 행동의 주체라는 단서는 얻지만, 두 말의 뜻이 같다고 판정할 수는 없다.',
                distinctConclusion:'울음에 관한 두 문장을 더 보니 각각에 연결된 환경이 나뉜다. 공통 행동과 구별되는 특징을 함께 읽을 수 있다.',
                rows:[row('pets-eat','[대상]가 밥을 먹었다.','common','고양이가 밥을 먹었다.','강아지가 밥을 먹었다.'),row('pets-run','[대상]가 공원에서 뛰었다.','common','고양이가 공원에서 뛰었다.','강아지가 공원에서 뛰었다.'),row('pets-care','나는 [대상]를 돌보았다.','common','나는 고양이를 돌보았다.','나는 강아지를 돌보았다.'),row('pets-meow','[대상]가 야옹하고 울었다.','distinctive','고양이가 야옹하고 울었다.',null),row('pets-bark','[대상]가 멍멍하고 짖었다.','distinctive',null,'강아지가 멍멍하고 짖었다.')]},
              {id:'opposites',label:'크다 · 작다',words:['크다','작다'],relation:'크기의 반대 방향',
                interpretation:'크다와 작다는 같은 대상의 크기를 말하는 자리에 올 수 있다. 공통된 환경이 많은 반의어 사례이므로, 환경의 유사성을 동의어의 증거로만 읽을 수 없다.',
                commonConclusion:'두 말이 같은 세 문장틀에 놓여도 크기를 말하는 방향은 반대다. 환경이 닮은 반의어가 동의어 보장의 반례가 된다.',
                distinctConclusion:'통과하지 못함과 쉽게 통과함이라는 다른 상황을 더했다. 같은 크기라는 주제를 말하면서도 서로 반대 방향의 조건을 나타낸다는 차이를 읽는다.',
                rows:[row('size-box','그 상자는 [크기 표현].','common','그 상자는 크다.','그 상자는 작다.'),row('size-house','사진 속 집은 [크기 표현].','common','사진 속 집은 크다.','사진 속 집은 작다.'),row('size-bag','이 가방은 [크기 표현].','common','이 가방은 크다.','이 가방은 작다.'),row('size-blocked','상자가 [커서] 문을 통과하지 못했다.','distinctive','상자가 커서 문을 통과하지 못했다.',null),row('size-pass','상자가 [작아서] 문을 쉽게 통과했다.','distinctive',null,'상자가 작아서 문을 쉽게 통과했다.')]},
              {id:'professions',label:'안과 의사 · 변호사',words:['안과 의사','변호사'],relation:'일반 직업 환경과 분야별 환경',
                interpretation:'직업이나 상담이라는 넓은 환경에서는 함께 나타날 수 있다. 눈 검사와 법률 상담처럼 환경을 더 구체적으로 잡으면 분야의 차이가 보인다.',
                commonConclusion:'직업·상담·사무실의 환경만 보면 두 말의 차이가 잘 드러나지 않는다. 어떤 범위의 환경을 고르는지가 관찰에 영향을 준다.',
                distinctConclusion:'검사와 법률 상담의 구체적인 환경을 추가하니 분야가 갈린다. 이 작은 묶음에 없는 문장이 현실에서도 불가능하다고 주장하는 것은 아니다.',
                rows:[row('job-role','그 사람은 [직업]이다.','common','그 사람은 안과 의사이다.','그 사람은 변호사이다.'),row('job-consult','나는 [직업]와 상담했다.','common','나는 안과 의사와 상담했다.','나는 변호사와 상담했다.'),row('job-office','[직업]가 사무실에 도착했다.','common','안과 의사가 사무실에 도착했다.','변호사가 사무실에 도착했다.'),row('job-eyes','[직업]가 내 눈을 검사했다.','distinctive','안과 의사가 내 눈을 검사했다.',null),row('job-law','[직업]가 소송을 맡았다.','distinctive',null,'변호사가 소송을 맡았다.')]}
            ]
          },
          source,
          scope:'위 SVG는 Harris의 분포 비교 논의를 바탕으로 직접 구성한 도식이다. 원문의 oculist·eye-doctor·lawyer 사례와 화면의 한국어 예문을 구분한다. 연결 개수는 선택한 예문의 문장틀 수이며, 원문의 수치·신경망 연결·코사인 유사도가 아니다.'
        },
        takeaway:{title:'공통점과 차이를 함께 읽는다',text:'다른 말들과 함께 쓰이는 환경을 비교하면 의미 관계의 단서를 관찰할 수 있다. 다만 어떤 환경을 얼마나 보았는지에 따라 관찰의 범위도 달라진다.'},
        technical:{title:'분포를 비교한다는 말의 범위',paragraphs:['Harris의 분포는 언어 요소가 다른 요소들과 맺는 위치 관계와 등장 환경을 다룬다. 논문 §2.3은 oculist와 eye-doctor, lawyer를 비교하며 상대적인 등장 환경을 논의한다.','§2.1은 언어 구조와 독립적인 의미 구조가 일대일로 대응하지 않는다고 구분한다. §2.3도 함께 나타나는 말을 모두 나열하거나 그것만으로 의미를 완전히 정의할 수는 없다고 적는다. 화면의 반의어 사례는 이 한계를 살펴보도록 직접 구성한 대조다.'],formula:'이 화면의 관찰 표기\n공통 환경: 선택한 예문에서 두 말이 모두 놓인 문장틀\n개별 환경: 선택한 예문에서 한쪽만 놓인 문장틀\n문장틀 수 ≠ 의미 거리·확률·동의어 판정'}
      },
      keyIdeas:[{title:'말이 함께 나타나는 자리를 본다',text:'단어의 뜻을 설명하는 문장만 찾기보다, 다른 말과 어떤 위치에서 결합하는지 관찰한다.'},{title:'환경의 범위를 바꿔 비교한다',text:'넓은 환경에서 보이는 공통점과 구체적인 환경에서 보이는 차이를 함께 살핀다.'},{title:'같은 환경이 같은 뜻을 보장하지 않는다',text:'반의어도 같은 문장틀에 놓일 수 있다. 관찰과 의미 해석 사이에 남는 판단을 구분한다.'}],
      references:[{title:'Harris (1954), Distributional Structure · 원논문',url:paper,location:'§1 p.146: 분포와 환경; §2.1 인쇄 pp.151–152: 의미와 언어 구조의 비일대일 관계; §2.3 인쇄 pp.155–157: 선택 환경과 의미 차이.'},{title:'논문 서지·DOI',url:'https://doi.org/10.1080/00437956.1954.11659520',location:'WORD 10(2–3), 146–162. 1954년 출판. 화면의 SVG와 한국어 문장은 원문의 도해·실험자료를 복제한 것이 아니라 개념을 직접 재구성한 것이다.'}],
      sourceNotes:[{title:'Harris 원문',text:'1954년 WORD 10(2–3), 146–162. PDF의 온라인 게시 연도와 원논문 출판 연도를 구분했다.',url:paper},{title:'비교의 근거',text:'§2.1 인쇄 pp.151–152의 비일대일 관계, §2.3 인쇄 pp.155–157의 분포와 의미 논의를 참고했다.',url:paper+'#page=7'},{title:'직접 구성한 부분',text:'한국어 예문·범위 선택·관찰 개수·SVG·반의어 대조는 이 화면을 위해 제작했다. 원문의 실험 결과나 현대 임베딩 모형의 계산이 아니다.',url:paper+'#page=12'}]
    }
  };
})();

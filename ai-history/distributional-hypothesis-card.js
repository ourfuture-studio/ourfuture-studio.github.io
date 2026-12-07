/* Source locations describe Harris's argument. Korean sentence collections below are authored examples. */
(function(){
  'use strict';
  const paper='https://corpus.bfsu.edu.cn/Zellig_Harris_Distributional_Structure_Word_1954.pdf';
  const source={title:'Harris (1954), Distributional Structure · §2.3, 인쇄 pp.155–157',url:paper+'#page=11',location:'§2.3 pp.155–157'};
  const row=(id,label,group,left,right)=>({id,label,group,sentences:[left,right]});
  window.AtlasDistributionalCard={
    id:'distributional-hypothesis',year:1954,track:'foundations',
    title:'분포 가설 · 함께 쓰이는 말을 비교해 단어의 의미 관계를 살피다',
    subtitle:'Zellig S. Harris · Distributional Structure',dateLabel:'1954 · 언어의 분포와 의미',
    people:['Zellig S. Harris'],
    summary:'두 단어가 어떤 말들과 함께 쓰이는지 비교해 의미의 공통점과 차이를 살핀다. 함께 쓰이는 말이 비슷해도 두 단어의 뜻이 같다고 결론 낼 수는 없다.',
    detail:'',question:'두 단어와 함께 쓰인 말들을 비교하면, 뜻의 공통점과 차이를 알 수 있을까?',
    related:['vector-space-model','word2vec'],
    sources:[{title:'Harris (1954), Distributional Structure · WORD 10(2–3), 146–162',url:paper,location:'§1 p.146; §2.1 pp.151–152; §2.3 pp.155–157'},{title:'논문 출판 정보 · DOI',url:'https://doi.org/10.1080/00437956.1954.11659520',location:'1954년 출판'}],
    caveat:'이 논의는 신경망 구조나 현대의 단어 임베딩 알고리즘이 아니다. 아래 한국어 문장들은 직접 구성한 작은 예문 묶음이며, 원논문의 자료·실험·통계치를 재현하지 않는다.',
    content:{
      article:{
        question:'고양이와 강아지에 같은 행동 표현이 쓰이면, 두 말의 뜻도 같을까?',
        opening:[
          '“고양이가 밥을 먹었다”와 “강아지가 밥을 먹었다”에서 두 동물 이름을 빼면 “___가 밥을 먹었다”가 남는다. 이렇게 두 말이 들어갈 수 있는 문장틀을 비교하면 공통된 행동을 찾을 수 있다. 하지만 고양이와 강아지는 서로 다른 동물이다.',
          'Harris는 어떤 말이 다른 말들과 함께 나타나는 위치와 범위를 분포로 다루었다. 1954년 논문에서는 그 차이가 의미의 차이와 어떻게 관련되는지 검토했다. 아래 한국어 예문은 이 관점을 살펴보려고 직접 만든 것이며, Harris가 신경망으로 학습한 결과는 아니다.'
        ],
        visual:{
          id:'distributional-environments',navLabel:'함께 쓰인 문장 비교',title:'같은 문장틀에 각각 넣어 쓸 수 있으면, 같은 뜻일까?',
          caption:'먼저 두 단어를 고르세요. 두 단어를 각각 넣은 공통 문장틀만 볼지, 한쪽 예문만 있는 문장틀도 볼지 바꿔 보세요. 각 예문을 비교해 의미의 공통점과 차이에 관해 말할 수 있는 범위를 확인합니다.',
          stages:[{id:'sentences',label:'01 두 단어가 들어간 문장 읽기',text:'같은 문장틀에 두 말이 놓이는지 살펴본다. 비어 있는 칸은 이번 예문 묶음에 그 문장이 없다는 표시다.'},{id:'environments',label:'02 공통·개별 문장 연결 보기',text:'단어 자체를 가리고 남은 자리를 비교한다. 연결선은 이 예문 묶음에 들어 있는 문장만 연결하며, 확률이나 의미 거리를 나타내지 않는다.'},{id:'interpretation',label:'03 뜻에 대해 말할 수 있는 범위',text:'공통 환경과 차이를 함께 읽는다. 환경이 닮았다는 관찰에서 동의어라는 결론으로 곧바로 넘어갈 수는 없다.'}],
          example:{
            initialPair:'pets',initialScope:'common',
            scope:'직접 구성한 한국어 예문이다. 환경의 공통점과 차이를 드러내도록 문장을 골랐으며, 실제 말뭉치에서 빈도나 자연스러움을 측정한 자료가 아니다.',
            scopes:[{id:'common',label:'두 단어를 각각 넣은 공통 문장틀'},{id:'distinctive',label:'한쪽 예문만 있는 문장틀'},{id:'all',label:'모든 예문 함께 보기'}],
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
        takeaway:{title:'공통으로 쓰인 문장만으로 같은 뜻이라 정하지 않는다',text:'다른 말들과 함께 쓰이는 환경을 비교하면 의미 관계의 단서를 관찰할 수 있다. 다만 어떤 환경을 얼마나 보았는지에 따라 관찰의 범위도 달라진다.'},
        technical:{title:'분포를 비교한다는 말의 범위',paragraphs:['Harris의 분포는 언어 요소가 다른 요소들과 맺는 위치 관계와 등장 환경을 다룬다. 논문 §2.3은 oculist와 eye-doctor, lawyer를 비교하며 상대적인 등장 환경을 논의한다.','§2.1은 언어 구조와 독립적인 의미 구조가 일대일로 대응하지 않는다고 구분한다. §2.3도 함께 나타나는 말을 모두 나열하거나 그것만으로 의미를 완전히 정의할 수는 없다고 적는다. 화면의 반의어 사례는 이 한계를 살펴보도록 직접 구성한 대조다.'],formula:'이 화면의 관찰 표기\n공통 환경: 선택한 예문에서 두 말이 모두 놓인 문장틀\n개별 환경: 선택한 예문에서 한쪽만 놓인 문장틀\n문장틀 수 ≠ 의미 거리·확률·동의어 판정'}
      },
      keyIdeas:[{title:'말이 함께 나타나는 자리를 본다',text:'단어의 뜻을 설명하는 문장만 찾기보다, 다른 말과 어떤 위치에서 결합하는지 관찰한다.'},{title:'공통 문장틀과 한쪽 예문만 있는 틀을 함께 본다',text:'넓은 환경에서 보이는 공통점과 구체적인 환경에서 보이는 차이를 함께 살핀다.'},{title:'같은 환경이 같은 뜻을 보장하지 않는다',text:'반의어도 같은 문장틀에 놓일 수 있다. 관찰과 의미 해석 사이에 남는 판단을 구분한다.'}],
      references:[{title:'Harris (1954), Distributional Structure · 원논문',url:paper,location:'§1 p.146: 분포와 환경; §2.1 인쇄 pp.151–152: 의미와 언어 구조의 비일대일 관계; §2.3 인쇄 pp.155–157: 선택 환경과 의미 차이.'},{title:'논문 서지·DOI',url:'https://doi.org/10.1080/00437956.1954.11659520',location:'WORD 10(2–3), 146–162. 1954년 출판. 화면의 SVG와 한국어 문장은 원문의 도해·실험자료를 복제한 것이 아니라 개념을 직접 재구성한 것이다.'}],
      sourceNotes:[{title:'Harris 원문',text:'1954년 WORD 10(2–3), 146–162. PDF의 온라인 게시 연도와 원논문 출판 연도를 구분했다.',url:paper},{title:'비교의 근거',text:'§2.1 인쇄 pp.151–152의 비일대일 관계, §2.3 인쇄 pp.155–157의 분포와 의미 논의를 참고했다.',url:paper+'#page=7'},{title:'직접 구성한 부분',text:'한국어 예문·범위 선택·관찰 개수·SVG·반의어 대조는 이 화면을 위해 제작했다. 원문의 실험 결과나 현대 임베딩 모형의 계산이 아니다.',url:paper+'#page=12'}]
    }
  };
})();

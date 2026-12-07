/* Primary-source NLP representation catalogue. A hypothesis, IR weighting, static word vectors and contextual models are kept distinct. */
(function(){
  'use strict';
  window.AtlasNlpThemeData=Object.freeze({
  "models": [
    {
      "id": "distributional-hypothesis",
      "label": "분포 가설 · 함께 쓰인 말 비교",
      "year": 1954,
      "dateLabel": "1954 · Harris의 분포 구조 논의",
      "category": "foundations",
      "track": "foundations",
      "family": "분포와 의미",
      "glyph": "distribution",
      "idea": "언어 요소의 의미 차이를 조사할 때, 그 요소가 어떤 다른 요소들과 어떤 위치에 나타나는지 비교한다. Harris는 등장 환경의 차이와 의미 차이 사이의 연관을 논의했다.",
      "representation": "언어 요소가 나타나는 환경과 상대적 분포",
      "architecture": "언어 요소 → 등장 환경을 모음 → 서로 바꾸어 쓸 수 있는 환경과 차이를 비교",
      "stages": [
        {
          "label": "언어 요소",
          "kind": "input"
        },
        {
          "label": "등장 환경",
          "kind": "context"
        },
        {
          "label": "분포 비교",
          "kind": "comparison"
        },
        {
          "label": "의미와의 연관",
          "kind": "output"
        }
      ],
      "limitation": "신경망 구조나 완성된 의미 정의가 아니다. Harris도 언어의 분포 구조와 의미가 일대일로 대응하지 않는다고 구분했다.",
      "sources": [
        {
          "title": "Harris (1954), Distributional Structure",
          "url": "https://corpus.bfsu.edu.cn/Zellig_Harris_Distributional_Structure_Word_1954.pdf",
          "location": "WORD 10(2–3), §1 p146; §2.1 pp151–152; §2.3 pp156–157"
        }
      ],
      "aliases": [
        "distributional hypothesis",
        "분포가설",
        "Harris"
      ],
      "mapLabel": "분포 가설",
      "targetId": "distributional-hypothesis"
    },
    {
      "id": "tf-idf",
      "label": "IDF → TF–IDF",
      "year": 1972,
      "dateLabel": "1972 IDF 원문 · 1975 TF×IDF 사례",
      "category": "foundations",
      "track": "foundations",
      "family": "문서의 용어 가중치",
      "glyph": "tfidf",
      "idea": "문서 안에서 자주 나오는 정도(TF)와 전체 문서 중 몇 문서에 나오는지(df)를 구분한다. 많은 문서에 흔한 용어의 비중을 낮추는 IDF를 TF와 곱해 문서의 좌표를 만든다.",
      "representation": "TF×IDF로 가중한 용어별 문서 좌표",
      "architecture": "문서 안 빈도 TF · 문서 빈도 df → 역문서빈도 IDF → TF×IDF",
      "stages": [
        {
          "label": "문서 안 TF",
          "kind": "input"
        },
        {
          "label": "문서 집합의 df",
          "kind": "context"
        },
        {
          "label": "IDF 가중",
          "kind": "weighting"
        },
        {
          "label": "TF×IDF 좌표",
          "kind": "output"
        }
      ],
      "limitation": "1972년 논문은 IDF의 근거를 제시한다. 여기서 연결한 TF×IDF 사례는 1975년 논문이다. 가중치가 단어 의미 자체를 학습하는 것은 아니다.",
      "sources": [
        {
          "title": "Spärck Jones (1972), A statistical interpretation of term specificity and its application in retrieval",
          "url": "https://dmice.ohsu.edu/bedricks/courses/cs606-ir/papers/sparck_jones_1972.pdf",
          "location": "1972 원문의 2004 재수록본; Specificity and matching; Weighting by specificity"
        },
        {
          "title": "Salton, Wong & Yang (1975), A Vector Space Model for Automatic Indexing",
          "url": "https://userpages.cs.umbc.edu/nicholas/676/papers/p613-salton.pdf",
          "location": "§2 p615: IDF와 f_i^k×IDF_k; 참고문헌[3] p620"
        }
      ],
      "aliases": [
        "TF-IDF",
        "IDF",
        "inverse document frequency",
        "역문서빈도"
      ]
    },
    {
      "id": "vector-space-model",
      "label": "벡터 공간 모델 · 용어별 가중치로 검색",
      "year": 1975,
      "dateLabel": "1975 · Salton · Wong · Yang",
      "category": "foundations",
      "track": "foundations",
      "family": "기하학적 문서 검색",
      "glyph": "space",
      "idea": "문서를 용어별 가중치의 벡터로 놓는다. 문서와 검색 질문에 같은 용어 목록을 쓰고, 가중치의 내적이나 각도로 유사도를 계산한다.",
      "representation": "각 축이 색인 용어인 가중 벡터 D=(w₁,…,wₜ)",
      "architecture": "공통 용어 축 → 문서·질의 벡터 → 정규화·내적/각도 → 유사도",
      "stages": [
        {
          "label": "공통 용어 축",
          "kind": "input"
        },
        {
          "label": "가중 벡터",
          "kind": "vector"
        },
        {
          "label": "각도·내적",
          "kind": "comparison"
        },
        {
          "label": "검색 유사도",
          "kind": "output"
        }
      ],
      "limitation": "문서 검색의 표현 틀이다. 벡터를 사용한다는 사실만으로 단어의 의미나 문장 순서가 학습되지는 않는다. 신경망의 단어 임베딩과 구분해 읽는다.",
      "sources": [
        {
          "title": "Salton, Wong & Yang (1975), A Vector Space Model for Automatic Indexing",
          "url": "https://userpages.cs.umbc.edu/nicholas/676/papers/p613-salton.pdf",
          "location": "§1 p613; Fig1 p614; §2 p615"
        }
      ],
      "aliases": [
        "VSM",
        "vector space model",
        "벡터 스페이스 모델",
        "벡터스페이스모델",
        "문서 벡터"
      ],
      "mapLabel": "벡터 공간 모델",
      "targetId": "vector-space-model"
    },
    {
      "id": "latent-semantic-analysis",
      "label": "LSA / LSI · 용어·문서의 통계 패턴으로 검색",
      "year": 1990,
      "dateLabel": "1990 · Deerwester 외 JASIS 논문",
      "category": "foundations",
      "track": "foundations",
      "family": "통계적 저차원 표현",
      "glyph": "lsa",
      "idea": "같은 단어가 겹쳐야 찾을 수 있는 검색의 한계를 다루려 했다. 용어×문서 행렬을 낮은 차원으로 근사해, 여러 용어와 문서 사이에 함께 나타나는 통계적 패턴을 표현한다.",
      "representation": "저차원 공간의 용어·문서 좌표",
      "architecture": "용어×문서 행렬 X → 특잇값 분해(SVD) → 큰 특잇값 k개 유지 → 잠재 좌표에서 검색",
      "stages": [
        {
          "label": "용어×문서 X",
          "kind": "matrix"
        },
        {
          "label": "SVD",
          "kind": "projection"
        },
        {
          "label": "낮은 차원 k",
          "kind": "vector"
        },
        {
          "label": "잠재 공간 검색",
          "kind": "output"
        }
      ],
      "limitation": "원문에서 의미 구조는 문서 집합의 단어 상관 구조라는 범위로 사용된다. 신경망이나 출현 문맥마다 달라지는 단어 표현은 아니며, 유지할 차원 k의 선택도 필요하다.",
      "sources": [
        {
          "title": "Deerwester et al. (1990), Indexing by latent semantic analysis",
          "url": "https://www.stat.cmu.edu/~cshalizi/350/2008/readings/Deerwester-et-al.pdf",
          "location": "Introduction·각주1 p391; Fig1·Table2 pp395–397; Technical Details pp397–398"
        }
      ],
      "aliases": [
        "LSA",
        "LSI",
        "latent semantic analysis",
        "잠재 의미 분석"
      ],
      "mapLabel": "LSA / LSI"
    },
    {
      "id": "lstm",
      "label": "LSTM",
      "year": 1997,
      "dateLabel": "1997 · Neural Computation 논문",
      "category": "sequence",
      "family": "순환 신경망의 기억 유지",
      "glyph": "recurrent",
      "idea": "앞에서 본 정보를 뒤의 판단까지 남기려면, 나중의 오차가 이전 시점까지 전달되어야 한다. 기억 상태의 경로를 유지하고 입력·출력 게이트로 무엇을 쓰고 읽을지 학습하려 했다.",
      "architecture": "입력 후보 × 입력 게이트 → 고정 자기 연결을 가진 기억 셀(CEC) → 출력 게이트 × 기억의 변환. 같은 연결값을 시간에 걸쳐 사용한다.",
      "stages": [
        {
          "label": "입력 후보",
          "kind": "token"
        },
        {
          "label": "입력 게이트",
          "kind": "recurrent"
        },
        {
          "label": "기억 상태 · CEC",
          "kind": "recurrent"
        },
        {
          "label": "출력 게이트",
          "kind": "recurrent"
        },
        {
          "label": "시간별 출력",
          "kind": "output"
        }
      ],
      "limitation": "1997년 원래 셀을 설명한다. 이후의 forget gate를 이 구조에 소급해 넣지 않는다. 이 논문의 인공 순차 과제를 문장 이해 성능의 검증으로 바꾸지 않는다.",
      "sources": [
        {
          "title": "Hochreiter·Schmidhuber · Long Short-Term Memory · 1997",
          "url": "https://web.stanford.edu/class/psych209/Readings/HochreiterSchmidthuber97LSTM.pdf",
          "location": "§4.1–4.3 · Fig.1–2 · PDF pp.9–11(인쇄 pp.1743–1745). 원래 입력·출력 게이트와 CEC의 구조."
        }
      ],
      "targetId": "lstm"
    },
    {
      "id": "neural-language-model",
      "label": "신경 확률 언어모형",
      "year": 2003,
      "dateLabel": "2003-02 · JMLR 출판",
      "category": "representation",
      "family": "단어 표현과 예측의 공동 학습",
      "glyph": "feedforward",
      "idea": "단어를 서로 무관한 번호로만 두면 처음 보는 조합에 경험을 나누기 어렵다. 단어 벡터와 다음 단어 확률을 함께 학습해, 비슷한 표현을 가진 단어 조합 사이에 학습 신호가 공유되게 하려 했다.",
      "architecture": "앞선 n−1개 단어 → 같은 표 C에서 벡터 조회 → 벡터를 순서대로 연결 → 비선형 은닉층 → 어휘 전체의 다음 단어 확률. 표현 표와 확률 모형을 함께 조정한다.",
      "stages": [
        {
          "label": "앞선 단어들",
          "kind": "token"
        },
        {
          "label": "공유 lookup C",
          "kind": "embedding"
        },
        {
          "label": "순서대로 연결",
          "kind": "embedding"
        },
        {
          "label": "은닉층",
          "kind": "objective"
        },
        {
          "label": "다음 단어 확률",
          "kind": "output"
        }
      ],
      "limitation": "이 노드는 원문의 고정 길이 문맥을 쓰는 순전파 구성을 다룬다. 단어마다 공유하는 벡터와 문장 전체를 담는 문맥 표현은 다르다.",
      "sources": [
        {
          "title": "Bengio·Ducharme·Vincent·Jauvin · A Neural Probabilistic Language Model · JMLR 2003",
          "url": "https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf",
          "location": "§2 · Fig.1 · PDF pp.5–6(인쇄 pp.1141–1142). 공유 lookup C, 확률 모형 g, 공동 학습 목적."
        }
      ],
      "targetId": "neural-language-model",
      "aliases": [
        "NNLM"
      ]
    },
    {
      "id": "word2vec",
      "label": "Word2Vec",
      "year": 2013,
      "dateLabel": "2013 · 초기 CBOW·Skip-gram 원고와 NIPS 후속",
      "category": "representation",
      "family": "중심·주변 단어 예측",
      "glyph": "embedding",
      "idea": "문맥에 놓인 단어를 맞히거나, 한 단어로 주변 단어를 맞히는 과제에서 단어 표현을 배우려 했다. 복잡한 문장 예측기를 모두 만들지 않고도 큰 말뭉치에서 함께 쓰이는 관계를 벡터에 담는 접근이다.",
      "architecture": "CBOW: 주변 단어 벡터의 평균 → 중심 단어 예측. Skip-gram: 중심 단어 벡터 → 주변 위치의 단어 예측. 두 예측 방향을 하나로 섞지 않는다.",
      "stages": [
        {
          "label": "주변 ↔ 중심 단어",
          "kind": "token"
        },
        {
          "label": "공유 단어 벡터",
          "kind": "embedding"
        },
        {
          "label": "CBOW 또는 Skip-gram",
          "kind": "objective"
        },
        {
          "label": "단어 문맥 예측",
          "kind": "output"
        }
      ],
      "limitation": "기본 표현은 단어형마다 하나이므로 같은 단어의 문장별 의미를 별도로 출력하지 않는다. CBOW의 평균은 주변 순서를 보존하지 않는다. Negative sampling은 같은 해 후속 논문의 확장이다.",
      "sources": [
        {
          "title": "Mikolov·Chen·Corrado·Dean · Efficient Estimation of Word Representations in Vector Space · 2013",
          "url": "https://arxiv.org/pdf/1301.3781v3",
          "location": "§1.2·2.1·3.1–3.2 · Fig.1 · PDF pp.2–5. CBOW·Skip-gram 예측 방향, 초기 hierarchical softmax 설정."
        },
        {
          "title": "Mikolov 외 · Distributed Representations of Words and Phrases and their Compositionality · NIPS 2013",
          "url": "https://arxiv.org/pdf/1310.4546",
          "location": "§2 · PDF pp.2–3. 같은 해 후속 논문의 negative sampling·subsampling을 초기 원고와 구분."
        }
      ],
      "targetId": "word2vec"
    },
    {
      "id": "glove",
      "label": "GloVe",
      "year": 2014,
      "dateLabel": "2014 · EMNLP 출판",
      "category": "representation",
      "family": "함께 나온 단어 횟수 활용",
      "glyph": "global-cooccurrence",
      "idea": "문맥 창에서 집계한 단어–단어 동시출현 통계 전체를 표현 학습에 이용하려 했다. 어떤 문맥 단어와 얼마나 함께 나타나는지의 차이를 단어 벡터의 관계에 담도록 학습 목적을 구성했다.",
      "architecture": "말뭉치의 단어–단어 동시출현 행렬 X → log X의 값을 두 벡터의 내적과 편향으로 근사 → 동시출현 횟수별 가중 최소제곱 오차를 줄여 단어 벡터 학습.",
      "stages": [
        {
          "label": "단어–단어 집계",
          "kind": "matrix"
        },
        {
          "label": "log 동시출현 횟수",
          "kind": "matrix"
        },
        {
          "label": "가중 회귀 목적",
          "kind": "objective"
        },
        {
          "label": "단어 벡터",
          "kind": "embedding"
        }
      ],
      "limitation": "원시 행렬에 SVD만 적용하는 방법이 아니다. 기본 단어형 벡터는 문맥에 따라 직접 바뀌지 않으며, 벡터의 가까움이 모든 의미·용법을 같은 정도로 담는 것은 아니다.",
      "sources": [
        {
          "title": "Pennington·Socher·Manning · GloVe: Global Vectors for Word Representation · EMNLP 2014",
          "url": "https://aclanthology.org/D14-1162.pdf",
          "location": "§1–3 · 특히 Eq.(8), PDF pp.3–4. 단어–단어 동시출현 횟수, log-count와 가중 최소제곱 목적."
        }
      ]
    },
    {
      "id": "seq2seq",
      "label": "Seq2Seq",
      "year": 2014,
      "dateLabel": "2014 · NIPS 출판",
      "category": "sequence",
      "family": "문장을 읽고 다른 문장으로",
      "glyph": "seq2seq",
      "idea": "길이와 단어 순서가 다른 두 문장을 어떻게 연결할까? 입력 문장을 읽어 얻은 상태에서 출력 문장을 차례로 생성하도록 두 순환망을 함께 학습했다.",
      "architecture": "역순 입력 토큰 → 4층 LSTM 인코더 → 마지막 상태의 고정 차원 표현 → 별도 4층 LSTM 디코더 → 출력 토큰과 종료 기호.",
      "stages": [
        {
          "label": "역순 입력 문장",
          "kind": "token"
        },
        {
          "label": "LSTM 인코더 ×4",
          "kind": "encoder"
        },
        {
          "label": "고정 차원 표현",
          "kind": "embedding"
        },
        {
          "label": "LSTM 디코더 ×4",
          "kind": "decoder"
        },
        {
          "label": "출력 문장",
          "kind": "output"
        }
      ],
      "limitation": "2014년 Sutskever 외 구성이며 어텐션이 없는 고정 표현 경로다. 입력을 뒤집는 선택과 출력을 뒤집는 것은 다르다. 이 설계만으로 모든 긴 문장을 처리하지 못한다고 단정하지 않는다.",
      "sources": [
        {
          "title": "Sutskever·Vinyals·Le · Sequence to Sequence Learning with Neural Networks · NIPS 2014",
          "url": "https://arxiv.org/pdf/1409.3215v3",
          "location": "§2 · Fig.1 · PDF pp.2–3. 별도 4층 LSTM 인코더·디코더, 고정 길이 표현, 입력 순서 뒤집기."
        }
      ],
      "targetId": "seq2seq"
    },
    {
      "id": "bahdanau-attention",
      "label": "정렬·번역 어텐션",
      "year": 2015,
      "dateLabel": "2014-09 초고 · ICLR 2015",
      "category": "sequence",
      "family": "출력마다 입력을 다시 참고",
      "glyph": "cross-attention",
      "idea": "입력 문장의 모든 정보를 한 벡터에만 모으기보다, 다음 말을 만들 때 관련 있는 입력 위치들을 다시 참고하려 했다. 정렬 점수와 가중합을 번역 오차로 함께 학습한다.",
      "architecture": "양방향 RNN이 입력 위치별 annotation을 만듦 → 이전 디코더 상태와 각 annotation의 정렬 점수 → softmax 비중 → 위치별 표현의 가중합 cᵢ → 다음 출력.",
      "stages": [
        {
          "label": "입력 위치별 표현",
          "kind": "encoder"
        },
        {
          "label": "정렬 점수",
          "kind": "attention"
        },
        {
          "label": "비중·가중합 cᵢ",
          "kind": "attention"
        },
        {
          "label": "순환 디코더",
          "kind": "decoder"
        },
        {
          "label": "다음 단어",
          "kind": "output"
        }
      ],
      "limitation": "원문의 실험은 GRU형 gated hidden unit을 사용한다. Seq2Seq의 LSTM을 그대로 그린 구조가 아니다. Soft alignment 비중을 사람의 주의나 의미의 정답으로 해석하지 않는다.",
      "sources": [
        {
          "title": "Bahdanau·Cho·Bengio · Neural Machine Translation by Jointly Learning to Align and Translate · ICLR 2015",
          "url": "https://arxiv.org/pdf/1409.0473",
          "location": "§2.1·3 · Fig.1·Eqs.(4)–(6), PDF pp.2–4; Appendix A.1.1(PDF p.12)의 GRU형 gated hidden unit."
        }
      ]
    },
    {
      "id": "transformer",
      "label": "Transformer",
      "year": 2017,
      "dateLabel": "2017 · NIPS 출판",
      "category": "transformer",
      "family": "단어끼리 참고해 정보 모으기",
      "glyph": "transformer",
      "idea": "문장의 위치들이 순환 상태를 차례로 넘기지 않고 서로를 직접 참고해 표현을 만들게 하려 했다. 여러 어텐션 head가 다른 관계를 모으고, 위치별 변환을 반복해 번역의 입력과 출력을 연결한다.",
      "architecture": "토큰·위치 표현 → 인코더의 self-attention·FFN ×6 → 디코더의 masked self-attention·encoder–decoder attention·FFN ×6 → 다음 출력 확률. 각 하위층에 잔차 연결·LayerNorm.",
      "stages": [
        {
          "label": "토큰 + 위치",
          "kind": "embedding"
        },
        {
          "label": "인코더 self-attention",
          "kind": "encoder"
        },
        {
          "label": "출력의 causal mask",
          "kind": "attention"
        },
        {
          "label": "입력 참고 cross-attention",
          "kind": "decoder"
        },
        {
          "label": "출력 확률",
          "kind": "output"
        }
      ],
      "limitation": "학습에서 위치 계산을 병렬화하는 것과 자기회귀 생성이 순차적으로 진행되는 것은 구분한다. 이 노드의 전체 encoder–decoder와 GPT의 decoder-only, BERT의 encoder-only는 같은 구조가 아니다.",
      "sources": [
        {
          "title": "Vaswani 외 · Attention Is All You Need · NIPS 2017",
          "url": "https://arxiv.org/pdf/1706.03762",
          "location": "§2–3 · Fig.1–2, PDF pp.2–5. 6층 인코더/디코더, self-/cross-attention, causal mask와 위치 표현."
        }
      ],
      "targetId": "transformer"
    },
    {
      "id": "elmo",
      "label": "ELMo",
      "year": 2018,
      "dateLabel": "2018 · NAACL 출판",
      "category": "sequence",
      "family": "문맥에 따라 달라지는 토큰 표현",
      "glyph": "contextual",
      "idea": "같은 단어라도 문장에 따라 쓰임이 달라진다. 따로 계산한 앞방향·뒷방향 언어모형의 여러 층을 함께 활용해, 문장 속 각 토큰에 맞는 표현을 만들려 했다.",
      "architecture": "문자의 CNN 표현 → 순·역방향 두 층 LSTM 언어모형 → 각 층의 두 방향 상태를 연결 → 과제별로 학습한 가중합 → 기존 과제 모형의 특징으로 사용.",
      "stages": [
        {
          "label": "문자 CNN 표현",
          "kind": "embedding"
        },
        {
          "label": "앞방향 LSTM",
          "kind": "recurrent"
        },
        {
          "label": "뒷방향 LSTM",
          "kind": "recurrent"
        },
        {
          "label": "층별 과제 가중합",
          "kind": "objective"
        },
        {
          "label": "문맥별 토큰 벡터",
          "kind": "output"
        }
      ],
      "limitation": "두 방향 언어모형은 방향별로 계산한다. 모든 층에서 두 방향이 함께 self-attention하는 BERT와 다르다. 원문의 전이 설정은 biLM 가중치를 고정하고 과제 모형·결합 비중을 학습한다.",
      "sources": [
        {
          "title": "Peters 외 · Deep Contextualized Word Representations · NAACL 2018",
          "url": "https://aclanthology.org/N18-1202.pdf",
          "location": "§1–3.4 · PDF pp.1–4. 문자 CNN, 두 층의 순·역방향 LSTM, 층별 표현의 과제별 가중 결합과 biLM 고정."
        }
      ]
    },
    {
      "id": "gpt1",
      "label": "GPT-1",
      "year": 2018,
      "dateLabel": "2018-06 · 연구 보고서",
      "category": "transformer",
      "family": "사전학습 후 지도 미세조정",
      "glyph": "decoder",
      "idea": "정답 라벨이 적은 과제를 위해 먼저 많은 글에서 다음 토큰 예측을 배우려 했다. 그 표현을 출발점으로 과제 입력을 토큰 흐름으로 바꾸고, 정답 라벨로 언어모형과 출력층을 함께 미세조정했다.",
      "architecture": "BPE 토큰·학습한 위치 표현 → 12층 masked self-attention decoder-only Transformer → 다음 토큰 사전학습 → 과제별 입력 변환과 지도 출력층·전체 모형 미세조정.",
      "stages": [
        {
          "label": "BPE + 위치",
          "kind": "embedding"
        },
        {
          "label": "causal decoder ×12",
          "kind": "decoder"
        },
        {
          "label": "다음 토큰 사전학습",
          "kind": "objective"
        },
        {
          "label": "지도 미세조정",
          "kind": "objective"
        },
        {
          "label": "과제 출력",
          "kind": "output"
        }
      ],
      "limitation": "GPT-1은 2018년 연구를 구분하는 후대 이름이다. GPT-3의 가중치 고정 few-shot 설정이나 ChatGPT의 대화 학습을 이 단계에 소급하지 않는다.",
      "sources": [
        {
          "title": "Radford·Narasimhan·Salimans·Sutskever · Improving Language Understanding by Generative Pre-Training · 2018",
          "url": "https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf",
          "location": "§3.1–3.3·Fig.1(PDF pp.3–4), 모델 설정(PDF p.5). 12층 decoder-only와 언어모형 사전학습 후 지도 미세조정."
        }
      ],
      "targetId": "gpt1"
    },
    {
      "id": "bert",
      "label": "BERT",
      "year": 2018,
      "dateLabel": "2018-10 초고 · NAACL 2019 출판",
      "category": "transformer",
      "family": "앞뒤 단어로 가린 토큰 맞히기",
      "glyph": "encoder",
      "idea": "한 단어의 쓰임을 표현할 때 왼쪽과 오른쪽 문맥을 여러 층에서 함께 참고하게 하려 했다. 일부 입력 토큰의 원래 값을 맞히는 사전학습으로 양방향 encoder를 배우고 과제별로 미세조정했다.",
      "architecture": "WordPiece·구간·위치 임베딩의 합 → 양방향 Transformer encoder → 원래 토큰 예측(MLM)·다음 구간 여부(NSP) 사전학습 → 과제별 출력층과 전체 모형 조정.",
      "stages": [
        {
          "label": "토큰 + 구간 + 위치",
          "kind": "embedding"
        },
        {
          "label": "양방향 encoder",
          "kind": "encoder"
        },
        {
          "label": "MLM + NSP",
          "kind": "objective"
        },
        {
          "label": "과제별 미세조정",
          "kind": "objective"
        },
        {
          "label": "분류·토큰 출력",
          "kind": "output"
        }
      ],
      "limitation": "기존 상세의 연표 연도는 2018년 초고이며 구조·그림은 2019년 출판본으로 확인했다. 일반적인 왼쪽→오른쪽 생성기와 다르며, 앞뒤 문맥을 읽는 것만으로 의미 이해를 보장한다고 말하지 않는다.",
      "sources": [
        {
          "title": "Devlin·Chang·Lee·Toutanova · BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding · NAACL 2019",
          "url": "https://aclanthology.org/N19-1423.pdf",
          "location": "§2–3·Figs.1–2(PDF pp.2–5), Appendix A.4·Fig.3(PDF pp.13–14). 양방향 encoder, MLM·NSP, ELMo/GPT와의 구조·전이 비교."
        }
      ],
      "targetId": "bert"
    },
    {
      "id": "gpt2",
      "label": "GPT-2",
      "year": 2019,
      "dateLabel": "2019-02 · 연구 보고서",
      "category": "transformer",
      "family": "다음 토큰 학습과 과제 문맥",
      "glyph": "decoder",
      "idea": "다음 토큰 예측으로 학습한 한 모델이 글의 형식·질문·번역 예시를 읽고 다른 언어 과제도 수행할 수 있는지 살폈다. 과제마다 미세조정하지 않고 입력 문맥을 바꿔 같은 모델의 응답을 평가했다.",
      "architecture": "byte-level BPE·위치 표현 → GPT 계열 causal decoder 블록(하위 블록 앞 LayerNorm) → 다음 토큰 확률. 문서·질문·과제 단서가 포함된 문맥에 조건을 걸어 이어 쓴다.",
      "stages": [
        {
          "label": "문서·질문·과제 단서",
          "kind": "token"
        },
        {
          "label": "causal decoder",
          "kind": "decoder"
        },
        {
          "label": "다음 토큰 학습",
          "kind": "objective"
        },
        {
          "label": "가중치 고정 과제 평가",
          "kind": "output"
        }
      ],
      "limitation": "새로운 encoder–decoder 구조의 제안이라기보다 GPT 계열의 구조 수정·규모·자료와 전이 설정을 함께 다룬다. 논문의 zero-shot 평가가 모든 과제에서 전문 모델보다 좋았다는 뜻은 아니다.",
      "sources": [
        {
          "title": "Radford 외 · Language Models are Unsupervised Multitask Learners · 2019",
          "url": "https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf",
          "location": "§2·2.3·Table 2(PDF pp.2–4), §3의 과제별 평가. GPT 기반 구조와 pre-LN 변경, 다음 토큰 학습 및 별도 미세조정 없는 과제 평가."
        }
      ],
      "targetId": "gpt2"
    },
    {
      "id": "gpt3",
      "label": "GPT-3",
      "year": 2020,
      "dateLabel": "2020-05 초고 · NeurIPS 2020",
      "category": "transformer",
      "family": "가중치 변경 없이 입력 예시 참고",
      "glyph": "decoder",
      "idea": "새 과제의 예시를 가중치 학습에 쓰지 않고 입력 문맥에 넣으면 무엇을 할 수 있을까? 지시·완성 예시·새 입력을 함께 읽고 이어 쓰는 few-shot 능력을 모델 크기와 함께 살폈다.",
      "architecture": "과제 설명 + K개의 입출력 예시 + 새 입력 → GPT-2 기반 자기회귀 Transformer → 답 이어쓰기. 원문은 dense·국소 sparse attention을 층마다 교대하며 추론 중 가중치를 갱신하지 않는다.",
      "stages": [
        {
          "label": "지시 + K개 예시",
          "kind": "token"
        },
        {
          "label": "새 입력",
          "kind": "token"
        },
        {
          "label": "causal decoder",
          "kind": "decoder"
        },
        {
          "label": "가중치 고정 이어쓰기",
          "kind": "output"
        }
      ],
      "limitation": "문맥을 읽으며 활성 표현이 달라지는 것과 모델 파라미터를 업데이트하는 것은 다르다. 별도 새 구조의 발명이나 모든 문제의 추론 성공으로 일반화하지 않으며 오염·평가 조건도 함께 읽는다.",
      "sources": [
        {
          "title": "Brown 외 · Language Models are Few-Shot Learners · 2020",
          "url": "https://arxiv.org/pdf/2005.14165v4",
          "location": "§2·Fig.2.1(PDF pp.6–7), §2.1·Table 2.1(PDF p.8). 가중치 갱신 없는 문맥 예시; GPT-2 기반 구조와 dense/local sparse attention 교대."
        }
      ],
      "targetId": "gpt3"
    }
  ],
  "edges": [
    {
      "id": "distribution-vsm-comparison",
      "fromId": "distributional-hypothesis",
      "toId": "vector-space-model",
      "kind": "comparison",
      "label": "단어가 쓰인 문장과 문서의 용어 가중치 비교",
      "description": "등장 환경과 의미의 연관을 논의한 관점과, 문서를 용어 축에 놓는 검색 표현을 비교한다. 직접 계승 관계를 뜻하지 않는다.",
      "sources": [
        {
          "title": "Harris (1954)",
          "url": "https://corpus.bfsu.edu.cn/Zellig_Harris_Distributional_Structure_Word_1954.pdf",
          "location": "§1 p146; §2.3 pp156–157"
        },
        {
          "title": "Salton, Wong & Yang (1975)",
          "url": "https://userpages.cs.umbc.edu/nicholas/676/papers/p613-salton.pdf",
          "location": "§1 p613; Fig1 p614"
        }
      ]
    },
    {
      "id": "idf-vsm-citation",
      "fromId": "tf-idf",
      "toId": "vector-space-model",
      "kind": "citation",
      "label": "IDF를 용어 가중치로",
      "description": "1975년 논문은 Spärck Jones1972를 인용하고 TF×IDF 가중치를 설명한다.",
      "sources": [
        {
          "title": "Salton, Wong & Yang (1975)",
          "url": "https://userpages.cs.umbc.edu/nicholas/676/papers/p613-salton.pdf",
          "location": "§2 p615; 참고문헌[3] p620"
        }
      ]
    },
    {
      "id": "vsm-lsa-comparison",
      "fromId": "vector-space-model",
      "toId": "latent-semantic-analysis",
      "kind": "comparison",
      "label": "용어별 가중치와 차원을 줄인 문서 비교",
      "description": "용어별 좌표와, 용어×문서 행렬을 낮은 차원으로 근사한 좌표를 비교한다.",
      "sources": [
        {
          "title": "Salton, Wong & Yang (1975)",
          "url": "https://userpages.cs.umbc.edu/nicholas/676/papers/p613-salton.pdf",
          "location": "§1 p613"
        },
        {
          "title": "Deerwester et al. (1990)",
          "url": "https://www.stat.cmu.edu/~cshalizi/350/2008/readings/Deerwester-et-al.pdf",
          "location": "Technical Details pp397–398"
        }
      ]
    },
    {
      "id": "lsa-neural-language-model-citation",
      "fromId": "latent-semantic-analysis",
      "toId": "neural-language-model",
      "kind": "citation",
      "label": "검색용 좌표와 예측용 표현",
      "description": "Bengio 외2003은 LSI를 인용하고, 단어 표현과 다음 단어 확률을 함께 학습하는 목적의 차이를 설명한다.",
      "sources": [
        {
          "title": "Bengio et al. (2003), A Neural Probabilistic Language Model",
          "url": "https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf",
          "location": "§1.1 p1139; §1.2 p1141; §2·Fig1 pp1141–1142"
        }
      ]
    },
    {
      "id": "distribution-word2vec-comparison",
      "fromId": "distributional-hypothesis",
      "toId": "word2vec",
      "kind": "comparison",
      "label": "등장 환경 ↔ 문맥 예측",
      "description": "환경을 비교하는 관점과, 주변 단어를 예측하는 과제로 단어 좌표를 학습하는 방법을 비교한다. Harris의 직접 인용 관계로 표시하지 않는다.",
      "sources": [
        {
          "title": "Harris (1954)",
          "url": "https://corpus.bfsu.edu.cn/Zellig_Harris_Distributional_Structure_Word_1954.pdf",
          "location": "§2.3 pp156–157"
        },
        {
          "title": "Mikolov et al. (2013), Efficient Estimation of Word Representations in Vector Space",
          "url": "https://arxiv.org/pdf/1301.3781",
          "location": "§3.1–3.2; Fig1 pp4–5, v3"
        }
      ]
    },
    {
      "id": "lsa-word2vec-comparison",
      "fromId": "latent-semantic-analysis",
      "toId": "word2vec",
      "kind": "comparison",
      "label": "행렬 근사 ↔ 문맥 예측",
      "description": "용어×문서 행렬의 저차원 근사와 CBOW·Skip-gram의 예측 과제를 비교한다.",
      "sources": [
        {
          "title": "Deerwester et al. (1990)",
          "url": "https://www.stat.cmu.edu/~cshalizi/350/2008/readings/Deerwester-et-al.pdf",
          "location": "Technical Details pp397–398"
        },
        {
          "title": "Mikolov et al. (2013), Efficient Estimation of Word Representations in Vector Space",
          "url": "https://arxiv.org/pdf/1301.3781",
          "location": "§2 p2; §3.1–3.2; Fig1 pp4–5, v3"
        }
      ]
    },
    {
      "id": "lsa-glove-citation",
      "fromId": "latent-semantic-analysis",
      "toId": "glove",
      "kind": "citation",
      "label": "전역 통계와 단어 벡터",
      "description": "GloVe는 LSA를 직접 인용한다. LSA의 용어×문서 행렬과 GloVe의 단어×단어 동시출현 통계는 구분한다.",
      "sources": [
        {
          "title": "Pennington, Socher & Manning (2014), GloVe: Global Vectors for Word Representation",
          "url": "https://aclanthology.org/D14-1162.pdf",
          "location": "§1–2 pp1532–1533; §3 pp1533–1535"
        }
      ]
    },
    {
      "id": "nnlm-word2vec",
      "fromId": "neural-language-model",
      "toId": "word2vec",
      "kind": "citation",
      "label": "표현과 확률의 공동 학습에서 단순한 문맥 예측으로",
      "description": "Word2Vec §1.2·2.1은 Bengio 외의 lookup·은닉층 언어모형을 선행 구조로 설명하고 계산량을 대비한다. Word2Vec의 단어 벡터 학습을 완전한 문장 언어모형과 동일시하지 않는다.",
      "sources": [
        {
          "title": "Mikolov·Chen·Corrado·Dean · Efficient Estimation of Word Representations in Vector Space · 2013",
          "url": "https://arxiv.org/pdf/1301.3781v3",
          "location": "§1.2·2.1·3.1–3.2 · Fig.1 · PDF pp.2–5. CBOW·Skip-gram 예측 방향, 초기 hierarchical softmax 설정."
        }
      ]
    },
    {
      "id": "word2vec-glove",
      "fromId": "word2vec",
      "toId": "glove",
      "kind": "comparison",
      "label": "국소 예측과 전역 동시출현 통계",
      "description": "GloVe §1–3이 대비한 local context-window와 global matrix 관점이다. GloVe를 Word2Vec의 단순 후속 구조나 원시 행렬의 SVD로 표시하지 않는다.",
      "sources": [
        {
          "title": "Pennington·Socher·Manning · GloVe: Global Vectors for Word Representation · EMNLP 2014",
          "url": "https://aclanthology.org/D14-1162.pdf",
          "location": "§1–3 · 특히 Eq.(8), PDF pp.3–4. 단어–단어 동시출현 횟수, log-count와 가중 최소제곱 목적."
        },
        {
          "title": "Mikolov·Chen·Corrado·Dean · Efficient Estimation of Word Representations in Vector Space · 2013",
          "url": "https://arxiv.org/pdf/1301.3781v3",
          "location": "§1.2·2.1·3.1–3.2 · Fig.1 · PDF pp.2–5. CBOW·Skip-gram 예측 방향, 초기 hierarchical softmax 설정."
        }
      ]
    },
    {
      "id": "lstm-seq2seq",
      "fromId": "lstm",
      "toId": "seq2seq",
      "kind": "citation",
      "label": "기억 셀을 문장 인코더·디코더로",
      "description": "Seq2Seq §2는 LSTM을 사용해 입력을 표현하고 출력을 생성한다고 명시한다. 그 구현은 Graves의 후속 LSTM 구성을 사용하므로 1997 셀을 그대로 복사한 것으로 읽지 않는다.",
      "sources": [
        {
          "title": "Sutskever·Vinyals·Le · Sequence to Sequence Learning with Neural Networks · NIPS 2014",
          "url": "https://arxiv.org/pdf/1409.3215v3",
          "location": "§2 · Fig.1 · PDF pp.2–3. 별도 4층 LSTM 인코더·디코더, 고정 길이 표현, 입력 순서 뒤집기."
        },
        {
          "title": "Hochreiter·Schmidhuber · Long Short-Term Memory · 1997",
          "url": "https://web.stanford.edu/class/psych209/Readings/HochreiterSchmidthuber97LSTM.pdf",
          "location": "§4.1–4.3 · Fig.1–2 · PDF pp.9–11(인쇄 pp.1743–1745). 원래 입력·출력 게이트와 CEC의 구조."
        }
      ]
    },
    {
      "id": "seq2seq-alignment",
      "fromId": "seq2seq",
      "toId": "bahdanau-attention",
      "kind": "citation",
      "label": "문장을 하나의 벡터로 요약하기와 출력마다 입력 상태 참고하기",
      "description": "Bahdanau 외 §2.1은 Sutskever·Cho의 encoder–decoder를 명시한 뒤 위치별 annotation의 가중합을 제안한다. 실험 단위는 GRU형이고 Sutskever의 LSTM을 그대로 확장한 동일 실험은 아니다.",
      "sources": [
        {
          "title": "Bahdanau·Cho·Bengio · Neural Machine Translation by Jointly Learning to Align and Translate · ICLR 2015",
          "url": "https://arxiv.org/pdf/1409.0473",
          "location": "§2.1·3 · Fig.1·Eqs.(4)–(6), PDF pp.2–4; Appendix A.1.1(PDF p.12)의 GRU형 gated hidden unit."
        }
      ]
    },
    {
      "id": "alignment-transformer",
      "fromId": "bahdanau-attention",
      "toId": "transformer",
      "kind": "citation",
      "label": "정렬 어텐션과 self-attention 중심의 구성",
      "description": "Transformer §2–3은 어텐션을 사용하는 encoder–decoder 연구와 additive attention을 논의한다. Transformer는 순환망을 덜어낸 별도 구조로, Bahdanau의 정렬 점수식을 그대로 쓴 것은 아니다.",
      "sources": [
        {
          "title": "Vaswani 외 · Attention Is All You Need · NIPS 2017",
          "url": "https://arxiv.org/pdf/1706.03762",
          "location": "§2–3 · Fig.1–2, PDF pp.2–5. 6층 인코더/디코더, self-/cross-attention, causal mask와 위치 표현."
        }
      ]
    },
    {
      "id": "word2vec-elmo",
      "fromId": "word2vec",
      "toId": "elmo",
      "kind": "comparison",
      "label": "단어마다 같은 벡터와 문장에 따라 달라지는 벡터",
      "description": "ELMo §1–2는 기존 단어 임베딩과 문맥 의존 표현을 대비한다. 두 방법의 벡터를 같은 입력 문장에서 얻은 동일 종류의 값으로 섞지 않는다.",
      "sources": [
        {
          "title": "Peters 외 · Deep Contextualized Word Representations · NAACL 2018",
          "url": "https://aclanthology.org/N18-1202.pdf",
          "location": "§1–3.4 · PDF pp.1–4. 문자 CNN, 두 층의 순·역방향 LSTM, 층별 표현의 과제별 가중 결합과 biLM 고정."
        }
      ]
    },
    {
      "id": "transformer-gpt1",
      "fromId": "transformer",
      "toId": "gpt1",
      "kind": "citation",
      "label": "전체 번역 구조에서 decoder-only 언어모형으로",
      "description": "GPT-1 §3.1과 모델 설정은 Transformer decoder 계열을 명시한다. 번역 인코더와 encoder–decoder attention까지 그대로 가져온 구조는 아니다.",
      "sources": [
        {
          "title": "Radford·Narasimhan·Salimans·Sutskever · Improving Language Understanding by Generative Pre-Training · 2018",
          "url": "https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf",
          "location": "§3.1–3.3·Fig.1(PDF pp.3–4), 모델 설정(PDF p.5). 12층 decoder-only와 언어모형 사전학습 후 지도 미세조정."
        }
      ]
    },
    {
      "id": "transformer-bert",
      "fromId": "transformer",
      "toId": "bert",
      "kind": "citation",
      "label": "양방향 encoder의 사전학습",
      "description": "BERT §3은 Vaswani 외의 Transformer encoder 구현을 따른다고 설명한다. 이 연결은 BERT를 GPT의 causal decoder와 동일한 구조로 표시하지 않는다.",
      "sources": [
        {
          "title": "Devlin·Chang·Lee·Toutanova · BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding · NAACL 2019",
          "url": "https://aclanthology.org/N19-1423.pdf",
          "location": "§2–3·Figs.1–2(PDF pp.2–5), Appendix A.4·Fig.3(PDF pp.13–14). 양방향 encoder, MLM·NSP, ELMo/GPT와의 구조·전이 비교."
        }
      ]
    },
    {
      "id": "elmo-bert",
      "fromId": "elmo",
      "toId": "bert",
      "kind": "comparison",
      "label": "방향별 LSTM 결합과 층마다 양방향 참고",
      "description": "BERT §2·Appendix A.4·Fig.3은 ELMo의 feature-based 전이와 자기 양방향 encoder를 명시적으로 비교한다. 같은 데이터·계산량의 통제 실험이나 단일 원인의 성능 향상으로 읽지 않는다.",
      "sources": [
        {
          "title": "Devlin·Chang·Lee·Toutanova · BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding · NAACL 2019",
          "url": "https://aclanthology.org/N19-1423.pdf",
          "location": "§2–3·Figs.1–2(PDF pp.2–5), Appendix A.4·Fig.3(PDF pp.13–14). 양방향 encoder, MLM·NSP, ELMo/GPT와의 구조·전이 비교."
        },
        {
          "title": "Peters 외 · Deep Contextualized Word Representations · NAACL 2018",
          "url": "https://aclanthology.org/N18-1202.pdf",
          "location": "§1–3.4 · PDF pp.1–4. 문자 CNN, 두 층의 순·역방향 LSTM, 층별 표현의 과제별 가중 결합과 biLM 고정."
        }
      ]
    },
    {
      "id": "gpt1-bert",
      "fromId": "gpt1",
      "toId": "bert",
      "kind": "comparison",
      "label": "왼쪽 문맥 예측과 가린 토큰의 앞뒤 문맥",
      "description": "BERT 원문은 GPT와 가까운 설정에서 사전학습 방향·목표를 비교하려 했다고 명시한다. GPT-1과 BERT는 구조와 목표가 갈라지는 비교 경로이며 하나의 성능 순위 화살표가 아니다.",
      "sources": [
        {
          "title": "Devlin·Chang·Lee·Toutanova · BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding · NAACL 2019",
          "url": "https://aclanthology.org/N19-1423.pdf",
          "location": "§2–3·Figs.1–2(PDF pp.2–5), Appendix A.4·Fig.3(PDF pp.13–14). 양방향 encoder, MLM·NSP, ELMo/GPT와의 구조·전이 비교."
        },
        {
          "title": "Radford·Narasimhan·Salimans·Sutskever · Improving Language Understanding by Generative Pre-Training · 2018",
          "url": "https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf",
          "location": "§3.1–3.3·Fig.1(PDF pp.3–4), 모델 설정(PDF p.5). 12층 decoder-only와 언어모형 사전학습 후 지도 미세조정."
        }
      ]
    },
    {
      "id": "gpt1-gpt2",
      "fromId": "gpt1",
      "toId": "gpt2",
      "kind": "citation",
      "label": "지도 미세조정에서 문맥 조건의 과제 평가로",
      "description": "GPT-2 §2.3은 GPT 구조를 대체로 따르며 pre-LN 등 수정점을 설명한다. 지도 미세조정과 별도 미세조정 없는 평가의 차이가 이 지도의 핵심 비교다.",
      "sources": [
        {
          "title": "Radford 외 · Language Models are Unsupervised Multitask Learners · 2019",
          "url": "https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf",
          "location": "§2·2.3·Table 2(PDF pp.2–4), §3의 과제별 평가. GPT 기반 구조와 pre-LN 변경, 다음 토큰 학습 및 별도 미세조정 없는 과제 평가."
        }
      ]
    },
    {
      "id": "gpt2-gpt3",
      "fromId": "gpt2",
      "toId": "gpt3",
      "kind": "citation",
      "label": "모델 크기와 입력에 넣은 예시의 효과 비교",
      "description": "GPT-3 §2.1은 GPT-2 기반 구조 및 dense·국소 sparse attention 교대를 명시한다. 핵심 평가 변화는 few-shot 예시를 입력에 두고 가중치를 고정하는 설정이다.",
      "sources": [
        {
          "title": "Brown 외 · Language Models are Few-Shot Learners · 2020",
          "url": "https://arxiv.org/pdf/2005.14165v4",
          "location": "§2·Fig.2.1(PDF pp.6–7), §2.1·Table 2.1(PDF p.8). 가중치 갱신 없는 문맥 예시; GPT-2 기반 구조와 dense/local sparse attention 교대."
        }
      ]
    }
  ]
});
})();

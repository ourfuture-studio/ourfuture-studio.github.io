/* Representative CNN structures. Miniatures summarize the cited architecture, not model execution.
 * Map years use the conference/publication year; dateLabel preserves earlier preprints.
 * Comparison edges are reading guides, never an inferred historical line of descent. */
(function(){
  'use strict';
  const ref=(title,url,location)=>({title,url,location});
  const stage=(label,kind,repeat)=>repeat?{label,kind,repeat}:{label,kind};
  const S={
    early:ref('LeCun 외 · Handwritten Digit Recognition with a Back-Propagation Network · NIPS 1989','https://proceedings.neurips.cc/paper_files/paper/1989/file/53c3bce66e43be4f209556518c2fcb54-Paper.pdf','§4 · 인쇄 pp.399–402, PDF pp.4–7 · Fig.4(PDF p.6). 기존 상세의 원문·도판 검토 기록을 재사용한다.'),
    lenet:ref('LeCun·Bottou·Bengio·Haffner · Gradient-Based Learning Applied to Document Recognition · 1998','https://leon.bottou.org/publications/pdf/ieee-1998.pdf','§II.A–B · 저자 원고 PDF pp.6–8 · Fig.2의 LeNet-5와 서브샘플링·출력 설명.'),
    alexnet:ref('Krizhevsky·Sutskever·Hinton · ImageNet Classification with Deep Convolutional Neural Networks · NIPS 2012','https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf','§3.2·3.5, Fig.2 · PDF pp.3–5. 합성곱 5층·완전연결 3층, GPU 사이의 부분 연결.'),
    vgg:ref('Simonyan·Zisserman · Very Deep Convolutional Networks for Large-Scale Image Recognition · ICLR 2015','https://arxiv.org/pdf/1409.1556','v6 · §2.1–2.3·Table 1, PDF pp.2–3. VGG-16은 구성 D; 2014년 첫 원고와 2015년 학회 발표를 구분한다.'),
    inception:ref('Szegedy 외 · Going Deeper with Convolutions · CVPR 2015','https://arxiv.org/pdf/1409.4842','§4·5·Fig.2(b)·Table 1, PDF pp.3–6. 1×1 축소를 둔 병렬 경로와 9개 Inception 모듈.'),
    resnet:ref('He·Zhang·Ren·Sun · Deep Residual Learning for Image Recognition · CVPR 2016','https://arxiv.org/pdf/1512.03385','§3·Fig.2·3·5·Table 1, PDF pp.2–6. 잔차 덧셈과 ResNet-50 병목 블록·단계별 반복 수.'),
    yolo:ref('Redmon·Divvala·Girshick·Farhadi · You Only Look Once · CVPR 2016','https://data.pjreddie.com/files/papers/yolo_1.pdf','§2·2.1·Fig.3, PDF pp.2–3. 24 합성곱·2 완전연결층과 7×7×30 출력, GoogLeNet에서의 구조적 영감을 명시.'),
    dense:ref('Huang·Liu·van der Maaten·Weinberger · Densely Connected Convolutional Networks · CVPR 2017','https://arxiv.org/pdf/1608.06993','v5 · §1·3·Fig.1·Table 1, PDF pp.1–4. 앞선 특징의 연결은 덧셈이 아닌 채널 연결(concatenation)이다.'),
    mobile:ref('Howard 외 · MobileNets: Efficient Convolutional Neural Networks for Mobile Vision Applications · 2017','https://arxiv.org/pdf/1704.04861','§3.1–3.3·Figs.2–3·Table 1, PDF pp.2–4. MobileNet v1의 depthwise·pointwise 분리와 폭·해상도 조절.'),
    efficient:ref('Tan·Le · EfficientNet: Rethinking Model Scaling for Convolutional Neural Networks · ICML 2019','https://arxiv.org/pdf/1905.11946','§3.3·4·Table 1, PDF pp.4–5. B0의 MBConv·SE, 깊이·폭·해상도의 복합 확장. §5.1에서 기존 MobileNets·ResNet에도 확장을 시험.'),
    convnext:ref('Liu 외 · A ConvNet for the 2020s · CVPR 2022','https://arxiv.org/pdf/2201.03545','§2·Figs.2–4·Table 9, PDF pp.2–6·11. ResNet을 출발점으로 한 현대화, 7×7 depthwise·역병목·LayerNorm과 ConvNeXt-T 단계.')
  };
  const models=[
    {
      id:'lecun-handwritten-1989',label:'1989 CNN',year:1989,dateLabel:'NIPS 1989 · LeNet-5와 다른 초기 망',task:'classification',family:'초기 구조',glyph:'early',targetId:'lecun-handwritten-1989',
      idea:'손글씨의 특징을 사람이 모두 정하기보다, 작은 영역을 같은 필터로 보고 그 반응을 조합하는 구조 안에서 특징을 배우게 했다.',
      architecture:'28×28 입력 → H1 4×24×24 → H2 4×12×12 → H3 12×8×8 → H4 12×4×4 → 숫자 출력 10개.',
      stages:[stage('H1 · 5×5 국소 필터','conv'),stage('H2 · 평균·부분표본화','pool'),stage('H3 · 특징 조합','conv'),stage('H4 · 평균·부분표본화','pool'),stage('숫자 10개','output')],
      limitation:'이 노드는 NIPS 1989 논문이다. 같은 해의 Neural Computation 논문이나 1998년 LeNet-5의 층 크기와 합치지 않는다. 입력 숫자의 사전 분할·정규화도 필요했다.',sources:[S.early]
    },
    {
      id:'lenet-5',label:'LeNet-5',year:1998,dateLabel:'1998 · 문서 인식 종합 논문',task:'classification',family:'초기 구조',glyph:'lenet',targetId:'lenet',
      idea:'시각계의 국소 수용장과 특징 계층에서 얻은 단서를 국소 연결·공유 필터·서브샘플링으로 옮기고, 글자 정답의 오차로 그 안의 특징을 학습했다.',
      architecture:'32×32 → C1 6×28×28 → S2 6×14×14 → C3 16×10×10 → S4 16×5×5 → C5 120 → F6 84 → 출력 10.',
      stages:[stage('C1 · 합성곱','conv'),stage('S2 · 서브샘플링','pool'),stage('C3 · 합성곱','conv'),stage('S4 · 서브샘플링','pool'),stage('C5 · 120','conv'),stage('F6 · 84','fc'),stage('RBF 출력 · 10','output')],
      limitation:'원래 S층은 학습 계수가 있는 서브샘플링이며 최대 풀링이 아니다. C3는 부분 연결이고 마지막은 RBF 출력이다. 현대 CNN의 softmax 구조로 바꾸어 읽지 않는다.',sources:[S.lenet]
    },
    {
      id:'alexnet',label:'AlexNet',year:2012,dateLabel:'NIPS 2012',task:'classification',family:'층을 더 깊게 쌓기',glyph:'alexnet',targetId:'alexnet',
      idea:'작은 시각 단서를 깊고 넓은 층에서 결합하고, 많은 자연사진의 사물 라벨로 필터와 분류기를 함께 학습하려 했다. GPU·ReLU·증강·dropout이 그 규모의 학습을 뒷받침했다.',
      architecture:'합성곱 5층과 완전연결 3층. C1 11×11 → C2 5×5 → C3–5 3×3, FC 4096 → 4096 → 1000; C1·C2·C5 뒤 최대 풀링.',
      stages:[stage('C1 · 11×11','conv'),stage('최대 풀링','pool'),stage('C2 · 5×5','conv'),stage('최대 풀링','pool'),stage('C3–C5 · 3×3','conv',3),stage('최대 풀링','pool'),stage('FC · 4096','fc',2),stage('FC · 1000·softmax','output')],
      limitation:'원문은 두 GPU 사이에서 일부 층만 연결한다. 작은 구조도는 그 세부 배선·정규화·학습 설정을 모두 그리지 않으며 실제 활성값이나 새 입력의 분류 결과도 아니다.',sources:[S.alexnet]
    },
    {
      id:'vgg-16',label:'VGG-16',year:2015,dateLabel:'2014-09 초고 · ICLR 2015',task:'classification',family:'층을 더 깊게 쌓기',glyph:'vgg',
      idea:'작은 3×3 필터를 반복해 쌓으면 더 넓은 영역의 단서와 여러 비선형 변환을 조합할 수 있다. 다른 설계 원칙을 유지하며 깊이의 효과를 비교했다.',
      architecture:'구성 D: 3×3 합성곱 2·2·3·3·3개를 다섯 단계로 쌓고 각 단계 뒤 2×2 최대 풀링. 마지막 FC 4096 → 4096 → 1000.',
      stages:[stage('3×3 · 64','conv',2),stage('최대 풀링','pool'),stage('3×3 · 128','conv',2),stage('최대 풀링','pool'),stage('3×3 · 256','conv',3),stage('최대 풀링','pool'),stage('3×3 · 512','conv',3),stage('최대 풀링','pool'),stage('3×3 · 512','conv',3),stage('최대 풀링','pool'),stage('FC · 4096','fc',2),stage('1000개 분류','output')],
      limitation:'이 그림은 16개 가중치 층의 구성 D다. VGG-19와 구분한다. 층을 깊게 할수록 어떤 데이터·연산 예산에서도 계속 좋아진다는 결론은 아니다.',sources:[S.vgg]
    },
    {
      id:'googlenet',label:'GoogLeNet',year:2015,dateLabel:'2014-09 초고 · CVPR 2015',task:'classification',family:'여러 필터 경로를 함께 사용',glyph:'inception',
      idea:'같은 입력을 서로 다른 크기의 필터와 풀링 경로에서 본 뒤 합친다. 비싼 합성곱 앞에 1×1 축소를 두어, 연산 예산 안에서 여러 규모의 단서를 함께 다루려 했다.',
      architecture:'초기 합성곱·풀링 → Inception 모듈 2개 → 풀링 → 모듈 5개 → 풀링 → 모듈 2개 → 평균 풀링·분류. 모듈의 네 경로 출력은 채널로 이어 붙인다.',
      stages:[stage('초기 합성곱·풀링','conv'),stage('Inception 3a–3b','branch',2),stage('최대 풀링','pool'),stage('Inception 4a–4e','branch',5),stage('최대 풀링','pool'),stage('Inception 5a–5b','branch',2),stage('평균 풀링','pool'),stage('1000개 분류','output')],
      limitation:'22층은 가중치 층을 세는 원문의 기준이다. Inception 분기는 특징을 더하는 ResNet의 잔차 덧셈과 다르다. 보조 분류기는 학습에 사용하며 위의 주 추론 경로에는 생략했다.',sources:[S.inception]
    },
    {
      id:'resnet',label:'ResNet',year:2016,dateLabel:'2015-12 초고 · CVPR 2016',task:'classification',family:'잔차 연결',glyph:'residual',
      idea:'여러 층이 원하는 변환 전체를 다시 만들게 하기보다, 입력에서 얼마나 바꿀지 F(x)를 배우고 입력 x를 더해 준다. 더 깊은 망의 최적화 문제를 다루려는 선택이다.',
      architecture:'대표 ResNet-50: stem → 병목 잔차 블록 3·4·6·3개 → 평균 풀링·분류. 병목은 1×1 축소 → 3×3 → 1×1 확장, 그 출력에 shortcut을 더한다.',
      stages:[stage('7×7 stem','conv'),stage('최대 풀링','pool'),stage('잔차 단계 2','skip',3),stage('잔차 단계 3','skip',4),stage('잔차 단계 4','skip',6),stage('잔차 단계 5','skip',3),stage('평균 풀링','pool'),stage('1000개 분류','output')],
      limitation:'50층 병목 구성을 대표로 그렸다. 18·34층의 기본 블록과 구분한다. 크기·채널이 달라지는 shortcut에는 정합이 필요하며 모든 shortcut이 단순 identity인 것은 아니다.',sources:[S.resnet]
    },
    {
      id:'yolo-v1',label:'YOLO v1',year:2016,dateLabel:'2015-06 초고 · CVPR 2016',task:'detection',family:'물체 탐지',glyph:'detection',targetId:'yolo-v1',
      idea:'이미지 전체에서 물체의 종류와 위치를 함께 예측하게 하여, 탐지를 하나의 신경망 학습 문제로 구성했다. 사진에 무엇이 있는지를 넘어 어디에 있는지도 구한다.',
      architecture:'448×448 RGB → 합성곱 24층·중간 최대 풀링 → 완전연결 4096 → 예측 출력 7×7×30. 1×1 축소와 3×3 합성곱을 번갈아 쓴다.',
      stages:[stage('전체 이미지','input'),stage('합성곱 24층·중간 풀링','conv',24),stage('FC · 4096','fc'),stage('7×7×30 · 종류와 상자','output')],
      limitation:'PASCAL VOC의 20종류·칸별 상자 2개를 쓰는 초기 YOLO다. 분류 모델의 정답률과 탐지 mAP를 한 척도로 비교하지 않으며 Fast YOLO·후속 YOLO의 구조와도 구분한다.',sources:[S.yolo]
    },
    {
      id:'densenet',label:'DenseNet',year:2017,dateLabel:'2016-08 초고 · CVPR 2017',task:'classification',family:'앞선 층의 특징을 다시 사용',glyph:'dense',
      idea:'같은 블록 안의 앞선 특징 지도를 각 다음 층에 함께 제공해, 특징을 다시 만들기보다 재사용하게 한다. 짧은 정보·기울기 경로를 촘촘한 채널 연결로 만든다.',
      architecture:'대표 DenseNet-121: stem → 네 dense block에서 (1×1 → 3×3) 병목 묶음을 각각 6·12·24·16회 반복한다. 블록 사이에는 1×1 합성곱·평균 풀링 전이를 두고, 마지막은 전역 평균 풀링·분류로 잇는다.',
      stages:[stage('초기 합성곱·풀링','conv'),stage('Dense block 1','dense',6),stage('전이·평균 풀링','pool'),stage('Dense block 2','dense',12),stage('전이·평균 풀링','pool'),stage('Dense block 3','dense',24),stage('전이·평균 풀링','pool'),stage('Dense block 4','dense',16),stage('전역 평균 풀링','pool'),stage('1000개 분류','output')],
      limitation:'앞선 특징을 채널로 이어 붙이는 concatenation이며 ResNet의 덧셈이 아니다. 여기서는 ImageNet용 121층 구성을 대표로 하며 촘촘한 연결에 따른 메모리 비용도 함께 고려한다.',sources:[S.dense]
    },
    {
      id:'mobilenet-v1',label:'MobileNet v1',year:2017,dateLabel:'2017-04 · arXiv 기술보고서',task:'classification',family:'효율화',glyph:'depthwise',
      idea:'모바일에서도 영상을 처리하려면 연산을 어떻게 줄일까? 채널별 공간 필터링과 채널을 섞는 계산을 분리하고, 폭·해상도로 필요한 모델 크기를 고르게 했다.',
      architecture:'일반 합성곱 stem → (3×3 depthwise → 1×1 pointwise) 묶음 13개 → 평균 풀링·분류. 각 합성곱 뒤 BN·ReLU, 끝의 FC 뒤 softmax.',
      stages:[stage('일반 합성곱 stem','conv'),stage('Depthwise → Pointwise 묶음','depthwise',13),stage('평균 풀링','pool'),stage('1000개 분류','output')],
      limitation:'초기 MobileNet v1이다. MobileNetV2의 역잔차·선형 병목과 합치지 않는다. 연산량 감소가 모든 장치에서 같은 비율의 지연 감소를 보장하지는 않는다.',sources:[S.mobile]
    },
    {
      id:'efficientnet',label:'EfficientNet',year:2019,dateLabel:'ICML 2019',task:'classification',family:'깊이·채널 수·입력 크기 함께 조절',glyph:'compound',
      idea:'모델의 깊이·채널 폭·입력 해상도 중 하나만 늘리기보다, 주어진 계산량에서 세 축을 함께 조절한다. 찾은 작은 기준 망을 균형 있게 확장하려 했다.',
      architecture:'B0: 합성곱 stem → MBConv 단계(반복 1·2·2·3·3·4·1) → 1×1 합성곱·평균 풀링·분류. MBConv에 SE를 더하고, B1–B7은 깊이·폭·해상도를 함께 확장한다.',
      stages:[stage('3×3 stem','conv'),stage('MBConv1 · 3×3','mbconv'),stage('MBConv6 · 3×3','mbconv',2),stage('MBConv6 · 5×5','mbconv',2),stage('MBConv6 · 3×3','mbconv',3),stage('MBConv6 · 5×5','mbconv',3),stage('MBConv6 · 5×5','mbconv',4),stage('MBConv6 · 3×3','mbconv'),stage('1×1·평균 풀링·분류','output')],
      limitation:'B0는 NAS로 찾은 기준 망이며 MobileNet v1을 그대로 키운 모형이 아니다. MBConv는 MobileNetV2·MnasNet 계열을 인용한다. 복합 확장의 효과는 기준 망·학습·연산 예산에 따른다.',sources:[S.efficient]
    },
    {
      id:'convnext',label:'ConvNeXt',year:2022,dateLabel:'2022-01 초고 · CVPR 2022',task:'classification',family:'ResNet의 구조·학습 설정 수정',glyph:'convnext',
      idea:'Transformer 시대에 바뀐 구조와 학습 설계를 합성곱 망에서도 검토했다. ResNet을 출발점으로 큰 depthwise 필터·역병목·LayerNorm 등을 조합해 CNN의 가능성을 다시 살폈다.',
      architecture:'대표 ConvNeXt-T: 4×4 stride-4 stem → 블록 3·3·9·3개, 단계 사이 별도 축소 → 평균 풀링·분류. 블록은 7×7 depthwise → LN → 1×1 확장 → GELU → 1×1 축소와 잔차 연결.',
      stages:[stage('4×4 패치형 stem','conv'),stage('ConvNeXt 단계 1','skip',3),stage('별도 공간 축소','conv'),stage('ConvNeXt 단계 2','skip',3),stage('별도 공간 축소','conv'),stage('ConvNeXt 단계 3','skip',9),stage('별도 공간 축소','conv'),stage('ConvNeXt 단계 4','skip',3),stage('평균 풀링·분류','output')],
      limitation:'자기어텐션을 넣은 망이 아니라 합성곱으로 구성한 모델이다. 그림은 T 구성을 대표로 하며 구조 변화와 현대 학습 설정을 함께 바꾼 실험을 한 요소의 효과로 단정하지 않는다.',sources:[S.convnext]
    }
  ];
  const edges=[
    {id:'early-lenet',fromId:'lecun-handwritten-1989',toId:'lenet-5',kind:'comparison',label:'초기 CNN과 LeNet-5 비교',description:'공유 필터와 특징 계층을 두 논문의 서로 다른 망에서 비교한다. 1989년 구조의 층 크기를 LeNet-5에 옮겨 붙이는 선이 아니다.',sources:[S.early,S.lenet]},
    {id:'lenet-alexnet',fromId:'lenet-5',toId:'alexnet',kind:'comparison',label:'공유 필터를 쓰는 구조와 학습 규모 비교',description:'국소 연결·공유 필터를 유지하면서 글자 인식과 대규모 자연사진 인식의 깊이·폭·학습 조건이 어떻게 달라지는지 읽는 경로다.',sources:[S.lenet,S.alexnet]},
    {id:'alexnet-vgg',fromId:'alexnet',toId:'vgg-16',kind:'citation',label:'기존 CNN 설계에서 깊이 실험',description:'VGG §2는 Krizhevsky 외(2012) 등의 설계에서 영감을 얻은 공통 원칙을 밝히고, 작은 3×3 필터로 깊이를 비교한다. VGG가 AlexNet의 모든 층을 그대로 늘렸다는 뜻은 아니다.',sources:[S.vgg]},
    {id:'alexnet-inception',fromId:'alexnet',toId:'googlenet',kind:'comparison',label:'층·채널을 늘리는 방법과 연산량 비교',description:'큰 단일 경로 CNN과, 여러 필터 경로를 1×1 축소로 묶는 Inception의 구조를 대비한다. 정확도·연산·매개변수 조건을 함께 읽는 비교선이다.',sources:[S.alexnet,S.inception]},
    {id:'vgg-resnet',fromId:'vgg-16',toId:'resnet',kind:'comparison',label:'깊게 쌓기와 잔차 학습',description:'ResNet 원문 Fig.3의 VGG-19·plain·residual 구조를 바탕으로, 층을 쌓는 설계와 입력을 더하는 우회 경로를 비교한다. 연도만으로 직접 계승을 추정한 선이 아니다.',sources:[S.resnet]},
    {id:'inception-yolo',fromId:'googlenet',toId:'yolo-v1',kind:'citation',label:'구조적 영감 → 단일 망 탐지',description:'초기 YOLO §2.1은 GoogLeNet에서 구조적 영감을 받았다고 명시한다. Inception 모듈을 그대로 쓰지 않고 1×1 축소·3×3 합성곱으로 바꾸며 종류와 상자를 함께 예측한다.',sources:[S.yolo]},
    {id:'resnet-dense',fromId:'resnet',toId:'densenet',kind:'citation',label:'잔차 더하기와 앞선 특징 이어 붙이기 비교',description:'DenseNet §1은 ResNet 등의 짧은 연결 경로를 선행연구로 논의한다. DenseNet은 앞선 특징을 합산하지 않고 채널로 연결하는 다른 설계를 택한다.',sources:[S.dense]},
    {id:'alexnet-mobile',fromId:'alexnet',toId:'mobilenet-v1',kind:'comparison',label:'더 큰 망과 모바일 연산의 비교',description:'대규모 인식 망과 모바일용 망이 계산을 어디에 쓰는지 비교한다. 공간 필터링과 채널 결합을 나누는 MobileNet을 AlexNet의 단순 축소판으로 읽지 않는다.',sources:[S.alexnet,S.mobile]},
    {id:'mobile-efficient',fromId:'mobilenet-v1',toId:'efficientnet',kind:'comparison',label:'연산 줄이기와 깊이·채널 수·입력 크기 조절',description:'분리 합성곱으로 연산을 줄이는 선택과 깊이·폭·해상도를 함께 조절하는 선택을 비교한다. EfficientNet-B0의 MBConv는 MobileNetV2·MnasNet 계열이므로 v1의 직접 후속 구조라고 표시하지 않는다.',sources:[S.mobile,S.efficient]},
    {id:'resnet-convnext',fromId:'resnet',toId:'convnext',kind:'citation',label:'ResNet을 출발점으로 현대화',description:'ConvNeXt 원문 Fig.2는 ResNet을 출발점으로, 계층형 시각 Transformer의 설계 관점을 검토하는 실험을 명시한다. 최종 망에는 자기어텐션 모듈을 넣지 않는다.',sources:[S.convnext]}
  ];
  const freeze=value=>{if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
  window.AtlasCnnThemeData=freeze({models,edges});
})();

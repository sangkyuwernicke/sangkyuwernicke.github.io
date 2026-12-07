---
title: Glass Box Machine Learning and Cooperate Bond Returns
tags:
  - paper
  - quant
emoji: >
modified: 2026-12-08
---

### 요약
본 논문은 머신러닝의 우수한 예측 성능과 모델의 투명성이 상충한다는 기존의 **'정확도-해석 가능성 절충(Accuracy–Interpretability Trade-off)'** 관념을 깨고, 구조 자체가 투명한 **'유리 상자(Glass Box)' 머신러닝 모델인 설명 가능한 부스팅 머신(EBM, Explainable Boosting Machine)**을 회사채 초과 수익률 예측에 적용하여 블랙박스 모델 수준의 높은 예측 성능과 완벽한 전역적 가해성(Inherent Interpretability)을 동시에 달성할 수 있음을 주장합니다. 연구진은 고차원 금융 데이터에서 수익률을 결정짓는 핵심 동인이 **거시경제 불확실성**과 **기간구조 요인**의 비선형적 관계 및 변수 간 상호작용에 있음을 밝혀내고, 사전적으로 완벽히 설명 가능한 유리 상자 모델이 포트폴리오 구축 및 실증 자산 가격 결정(Empirical Asset Pricing) 연구의 새로운 표준이 될 수 있음을 입증합니다.

### 1. 대표 방법론 (Representative Methodology)
* **설명 가능한 부스팅 머신 (EBM)**: Hastie & Tibshirani(1986)의 일반화 가법 모델(GAM)에 1차 변수 상호작용(first-order interactions)을 추가하여 확장한 분리 가능한(separable) 가법적 모델 구조입니다.
* **비닝(Binning) 및 순환적 부스팅(Cyclic Boosting)**: 연속형 입력 변수들을 동일 빈도의 구간(bin)으로 나눈 뒤, 모든 개별 변수에 대해 얕은 결정 트리(shallow decision tree)를 순차적·순환적으로 적합시켜 잔차(residual)를 업데이트하는 정밀한 학습을 진행합니다.
* **FAST 알고리즘 및 Bagging**: 탐색적 헤우스틱인 **FAST 알고리즘**을 통해 예측 정확도를 가장 높이는 2변량 상호작용 쌍을 선별하고, 부트스트래핑 기반 **Bagging** 기법을 적용하여 예측값의 표준오차와 신뢰구간을 정밀하게 산출합니다.

### 2. 주요 변수 (Key Variables)
* **금융 및 거시경제 불확실성 변화량 (\\(\Delta UNCf\\), \\(\Delta UNC\\))**: Jurado et al.(2015)과 Ludvigson et al.(2021)의 불확실성 지수 변화량으로, 본 연구에서 회사채 수익률 예측에 가장 크게 기여하는 핵심 예측 변수로 확인되었습니다.
* **기간구조 요인 (\\(TERM\\))**: Fama & French(1993)의 장기 국채 수익률과 1개월 단기 Treasury bill 금리 간의 차이로, 모델 전체 적합도(\\(\Delta R^2\\))에 가장 큰 영향을 미치는 단일 변수입니다.
* **회사채 및 기업 고유 특성 변수**: 옵션 조정 채권 스프레드(\\(\text{spread}\\)), 장기 채권 반전 요인(\\(\text{LTREVB}\\)), 스프레드와 신용등급의 곱(\\(\text{sprxrtg}\\)) 등이 포함됩니다.
* **핵심 상호작용 항**: 금융 불확실성 변화량과 채권 스프레드의 결합(\\(\Delta UNCf \times \text{spread}\\)) 및 스프레드-신용등급의 결합(\\(\Delta UNCf \times \text{sprxrtg}\\))이 주요 변수로 작용합니다.

### 3. 실험 및 실증 결과 (Empirical Results)
* **우수한 예측 성능 (Out-of-sample \\(R^2\\))**: EBM은 아웃오브샘플 \\(R_{OOS}^2\\) **12.10%**를 기록하여, 전통적 선형 모델(OLS -2.34%, LASSO 7.99%)을 압도하고 복잡한 블랙박스 모델인 Random Forest(13.34%), XGBoost(11.97%)와 동등한 성과를 거두었습니다.
* **비선형성 및 비대칭성 규명**: \\(TERM\\) 변수는 극단적인 우측 꼬리 구간에서만 약 100bps의 수익률 상승을 유발하였으며, 금융 불확실성(\\(\Delta UNCf\\))은 불확실성이 급증하거나 급감하는 양 끝단에서만 계단식 형태의 비대칭적 반응을 보였습니다.
* **기업 이질성 포착**: 소형주 기업, 만기가 긴 채권, 신용위험이 높은(높은 스프레드/낮은 신용등급) 채권일수록 불확실성 증가 시 수익률 하락 폭이 훨씬 크게 나타나는 민감도를 보였습니다.
* **포트폴리오 성과 및 SHAP 기법 비교**: EBM 예측치 기반 Long-Short 포트폴리오는 연간 샤프 지수(Sharpe Ratio) **1.32 (월간 0.38)** 및 월 0.55%의 알파를 달성했습니다. 또한, SHAP 등 사후 해석(Post-hoc) 기법은 상호작용의 크기와 방향성을 왜곡하거나 노이즈를 포함하는 한계가 있는 반면, EBM은 데이터 생성 과정(DGP)의 실제 상호작용 구조를 왜곡 없이 복원함을 입증했습니다.

### 4. 향후 연구 방향 및 시사점 (Future Directions & Implications)
* **자산 가격 결정 분야의 방법론적 확장**: 사후적 근사(Post-hoc)의 오차 위험이 있는 블랙박스 모델을 대체하여, EBM과 같은 **자체 구조적 투명성을 가진 유리 상자 머신러닝**을 주식, 옵션, 파생상품 등 다른 자산군 가격 결정 연구로 확장 적용할 수 있는 패러다임을 제안합니다.
* **사전적 투명성을 갖춘 실무 퀀트 운용**: 투자자 및 정량적 자산 운용가가 포트폴리오의 종목 편입 사유와 위험 노출 구조를 사전적(Ex-ante)으로 완벽하게 이해하고 해명할 수 있는 투명한 퀀트 투자 전략 체계를 구축할 수 있습니다.


### 서지 정보
* **논문 제목**: Glass Box Machine Learning and Corporate Bond Returns
* **저자**: Sebastian Bell, Ali Kakhbod, Martin Lettau, Abdolreza Nazemi
* **게재 학술지**: *Journal of Financial Economics* (Volume 181, 2026년, Article 104294)
* **DOI**: [10.1016/j.jfineco.2026.104294](https://doi.org/10.1016/j.jfineco.2026.104294)
* https://notebook.google.com/notebook/c3912a8c-6eb9-4fa4-80a4-bf82b6513790

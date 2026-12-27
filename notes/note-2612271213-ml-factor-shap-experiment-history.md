---
title: ML 팩터 SHAP 실험 버전별 이력
tags:
  - paper
  - quant
emoji: >
modified: 2026-12-27
---

# ML 팩터 SHAP 실험 버전별 이력

**작성일:** 2026-12-27
**범위:** `ml-factor-shap` 실험 `results/` 아래 버전 (v2~v20 및 보조 실험)
**주의:** 탐색적 결과입니다. 버전마다 기간·유니버스·설정이 달라 직접 비교에는 한계가 있습니다.

---

## 요약

- **벤치마크(MARKET)도 버전마다 다릅니다.** CAGR이 0.09~0.235 사이로, 같은 버전 안의 모델끼리 비교하는 것이 더 안전합니다.
- **벤치마크 대비 우위가 일관되지 않습니다.** 일부 버전(v2, v4, v11 등)은 MARKET Sharpe를 넘지만, v14는 MARKET보다 CAGR이 낮습니다.
- **AUC는 대부분 0.50~0.54입니다.** 보고서의 검정력 계산에 따르면 월 36개 검정 구간에서는 약 0.03 미만의 AUC 차이를 잡음과 구분하기 어렵습니다.
- **반복된 수치가 있습니다.** v8/v9/v10, v5/v6/v7은 동일한 수치가 반복되어, 같은 입력을 다른 이름으로 재실행했을 가능성이 있습니다. 독립 실험으로 세지 않았습니다.

---

## 1. 버전별 최고 Sharpe 결과

각 실험에서 Sharpe가 가장 높은 행만 옮겼습니다. 이 방식은 선택 편향이 있습니다.

| 실험 | 최고 Sharpe 모델/피처셋 | AUC | CAGR | Sharpe | MDD | MARKET CAGR | MARKET Sharpe |
|---|---|---|---|---|---|---|---|
| q_base | catboost/firm | 0.496 | 27.7% | 1.19 | -20.5% | 23.5% | 1.15 |
| q_ext | catboost/full | 0.510 | 24.8% | 1.12 | -18.8% | 23.5% | 1.15 |
| smoke | catboost/firm | 0.586 | 42.8% | 2.94 | -4.7% | 13.8% | 1.16 |
| synth_gated | macro_gated/gated | 0.603 | 24.6% | 1.65 | -9.0% | 0.2% | 0.08 |
| v2_direction_feature | lgbm/full | 0.523 | 28.6% | 1.42 | -20.6% | 23.5% | 1.15 |
| v2_direction_gating | lgbm/firm | 0.498 | 17.8% | 1.02 | -12.9% | 23.5% | 1.15 |
| v3_marcap_feature | lgbm/full | 0.483 | 19.7% | 1.11 | -20.5% | 23.5% | 1.15 |
| v3_marcap_gating | logit/firm | 0.503 | 18.8% | 0.92 | -19.6% | 23.5% | 1.15 |
| v4_kospi_all_feature | logit/firm | 0.533 | 14.9% | 0.75 | -27.6% | 11.5% | 0.61 |
| v4_kospi_all_gating | macro_gated/gated | 0.528 | 15.4% | 0.76 | -26.3% | 11.5% | 0.61 |
| v5_kospi_all_2020_feature | logit/firm | 0.534 | 8.2% | 0.54 | -22.4% | 9.0% | 0.49 |
| v5_kospi_all_2020_gating | logit/firm | 0.534 | 8.2% | 0.54 | -22.4% | 9.0% | 0.49 |
| v6_top200_2020_feature | logit/firm | 0.534 | 7.0% | 0.48 | -21.4% | 9.0% | 0.49 |
| v6_top200_2020_gating | logit/firm | 0.534 | 7.0% | 0.48 | -21.4% | 9.0% | 0.49 |
| v7_top200_official_feature | logit/firm | 0.534 | 7.0% | 0.48 | -21.4% | 9.0% | 0.49 |
| v7_top200_official_gating | logit/firm | 0.534 | 7.0% | 0.48 | -21.4% | 9.0% | 0.49 |
| v8_2016_top200_feature | logit/firm | 0.535 | 11.1% | 0.59 | -28.0% | 11.5% | 0.61 |
| v8_2016_top200_gating | macro_gated/gated | 0.530 | 12.5% | 0.63 | -28.3% | 11.5% | 0.61 |
| v9_2016_top200_ew_feature | logit/firm | 0.535 | 11.1% | 0.59 | -28.0% | 11.5% | 0.61 |
| v9_2016_top200_ew_gating | macro_gated/gated | 0.530 | 12.5% | 0.63 | -28.3% | 11.5% | 0.61 |
| v10_2016_top200_ewbm_feature | logit/firm | 0.535 | 11.1% | 0.59 | -28.0% | 11.5% | 0.61 |
| v10_2016_top200_ewbm_gating | macro_gated/gated | 0.530 | 12.5% | 0.63 | -28.3% | 11.5% | 0.61 |
| v11_2016_top10_feature | catboost/firm | 0.534 | 17.2% | 0.65 | -32.5% | 11.5% | 0.61 |
| v11_2016_top10_gating | catboost/firm | 0.534 | 17.2% | 0.65 | -32.5% | 11.5% | 0.61 |
| v12_monthlyauc_top200_feature | logit/full | 0.512 | 11.0% | 0.58 | -28.0% | 11.5% | 0.61 |
| v12_monthlyauc_top200_gating | macro_gated/gated | 0.526 | 12.1% | 0.61 | -27.5% | 11.5% | 0.61 |
| v13_labels_top200_feature | logit/full | 0.512 | 11.0% | 0.58 | -28.0% | 11.5% | 0.61 |
| v13_labels_top200_gating | macro_gated/gated | 0.526 | 12.1% | 0.61 | -27.5% | 11.5% | 0.61 |
| v14_to2026_top200_feature | logit/full | 0.499 | 9.1% | 0.49 | -28.5% | 15.2% | 0.61 |
| v14_to2026_top200_gating | macro_gated/gated | 0.527 | 10.2% | 0.52 | -28.0% | 15.2% | 0.61 |

---

## 2. 백테스트 지표가 없는 실험

- **주간 분류(narrow_v1~v3, 005930):** `metrics.csv`에 AUC·IC만 있고 CAGR/Sharpe가 없습니다.
- **지표 파일 없음(예측·SHAP만 존재):** v15_sent_finbert/lexicon/none_quick, v16_fulluniv_sentfinbert/sentnone, v20_from2018_top200_feature/gating, agents, pilot, base_vs_ext, factor_ic(요약 CSV는 별도 존재).

---

## 3. 보조 실험 요약

- **pilot (A/B/C 레짐):** 모델별 월 AUC가 0.48~0.50입니다. 샘플이 작아 판단하기 어렵습니다.
- **base_vs_ext:** catboost·full에서 확장 피처의 Net Sharpe가 0.64 높았습니다(bootstrap 95% CI 0.21~1.06). 다만 월 AUC 차이는 유의하지 않았습니다(p≈0.12). 확인이 필요합니다.
- **factor_ic:** 1~6개월 수익률 팩터의 평균 IC가 음수입니다(RET_6M -0.047, t_NW -3.98). 부호를 뒤집은 해석은 가설 단계입니다.

---

## 4. 해석 주의

- 여러 버전에서 최고 성과를 골라 보고했으므로 다중 비교로 인한 낙관 편향이 있습니다.
- 거래비용(0.2%)과 상위 분위 선택 등 설정이 버전마다 같은지 확인하지 않았습니다. 세부 내용은 각 버전의 `report.md`를 확인해야 합니다.
- 이 노트는 결과를 취합한 기록입니다. 전략의 유효성 근거로 쓰면 안 됩니다.

---

## 5. 입력 피처 시계열 (삼성전자)

![삼성전자 종가와 거시·재무 피처 시계열](/images/samsung-feature-panels.png)

*삼성전자 종가(검정)와 거시 변수(주황), 재무 변수(파랑)의 시계열. 빨간 점선은 평가 시작 시점 2021-03-26입니다. 각 패널은 원값이며 정규화하지 않았습니다.*

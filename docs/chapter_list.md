# Foundation Model Engineering

### **Chapter 1: The Evolution of Intelligence**

* **1.1 Symbolism vs. Connectionism:** 규칙 기반 AI와 통계적 학습의 역사적 대립.
* **1.2 The Power of Representation:** 왜 Feature Engineering에서 Deep Learning으로 전환되었는가.
* **1.3 Deep Learning Paradigms:** 영화평으로 자기지도 학습·지도 미세 조정·강화 학습을 비교하고, 토큰 횟수에서 예측 확률과 손실을 계산합니다.
* **1.4 The Bitter Lesson:** 리처드 서튼의 '쓴 교훈'—연산량의 압도적 중요성 분석.
* **1.5 Learning Paths and Evidence of Mastery:** 학습 경로와 숙련도 입증.
* **Summary:** AI가 '사람이 가르친 규칙'에서 '데이터에서 스스로 찾는 패턴'으로 진화해 온 과정을 공학적 관점에서 정리합니다.

### **Chapter 2: The Sequence Modeling Era**

* **2.1 Markov Chains to RNNs:** 같은 두 단어로 끝나는 녹음을 트라이그램과 PyTorch 순환 신경망에 넣어 예측에 쓰이는 정보를 비교합니다.
* **2.2 Vanishing & Exploding Gradients:** RNN의 고질적 문제와 LSTM/GRU의 해결책.
* **2.3 The Dawn of Attention:** red fox의 프랑스어 번역에서 가산 어텐션과 점곱의 원문 가중치·문맥 벡터를 계산하고 PyTorch로 검산.
* **2.4 CNNs for NLP:** 일곱 토큰을 읽는 TextCNN 필터로 어순과 최대 풀링의 관계를 살펴보고 패딩이 섞인 배치를 PyTorch로 검증.
* **Summary:** Transformer 이전의 시퀀스 모델들이 가졌던 한계와 'Attention'이라는 개념이 왜 필연적이었는지 다룹니다.

### **Chapter 3: The Transformer Deep Dive**

* **3.1 Self-Attention Mathematics:** $Q, K, V$로 한 토큰의 출력을 구하고, 길이가 다른 두 요청의 패딩 값 하나를 바꿔 마스크의 축이 맞는지 검산.
* **3.2 Multi-head Attention (MHA):** 다양한 관점에서 특징을 추출하는 병렬 어텐션 구조.
* **3.3 Position Encoding Strategy:** 위치·차원별 사인과 코사인 값을 PyTorch로 검산하고 RoPE 점곱에서 상대 위치의 역할을 계산.
* **3.4 Layer Normalization & Residuals:** 두 특성값으로 LayerNorm·RMSNorm과 엡실론의 효과를 검산하고, 잔차 분기를 0으로 둘 때 Pre-LN과 Post-LN의 출력 비교.
* **3.5 Attention Compute and KV Cache Memory:** 프롬프트 길이를 두 배로 늘려 어텐션 점수와 KV 캐시의 크기를 비교하고, 프리필과 디코딩의 연산량을 구분합니다.
* **Summary:** Transformer 계열 Foundation Model의 내부 로직을 수학적, 구조적으로 파헤칩니다.

### **Chapter 4: LLM Architectures & Paradigms**

* **4.1 Encoder-only (BERT-style):** 한 문장에서 어텐션이 읽는 위치와 MLM이 채점하는 위치를 구분하고 두 손실값을 PyTorch로 검산.
* **4.2 Decoder-only (GPT-style):** Causal Language Modeling과 차세대 생성 모델의 주류화.
* **4.3 Encoder-Decoder (T5/BART):** 원문과 출력의 길이가 다를 때 교차 어텐션의 마스크를 검산하고 T5와 BART의 복원 정답을 비교.
* **4.4 Hybrid & Prefix LM:** 다양한 입출력 구조에 따른 학습 효율성 비교.
* **4.5 다양한 LLM 아키텍처와 최신 트렌드:** Hybrid/linear/sparse attention, MLA, MoE, MTP와 Causal Encoder-Decoder·조건부 메모리를 공개 범위와 함께 비교.
* **Summary:** 목적에 따라 달라지는 모델 아키텍처의 유형과 생성형 AI에서 Decoder-only가 널리 쓰이는 이유를 분석합니다.

### **Chapter 5: Scaling Mixture of Experts (MoE)**

* **5.1 Sparse vs Dense Models:** Top-k 경로와 가중합을 계산하고, 토큰당 활성 가중치와 전체 가중치의 저장 공간을 구분하는 실습.
* **5.2 Routing Algorithms:** Top-k routing, Noisy Top-k, Expert choice routing.
* **5.3 Expert Parallelism:** 전문가 배치와 토큰 전송을 구분하고, CPU 프로세스 두 개에서 여섯 토큰이 원래 순서로 돌아오는지 검산.
* **5.4 Collapsing & Load Balancing:** 특정 전문가에게 연산이 쏠리는 문제와 해결책(Auxiliary Loss).
* **5.5 MoE Routing in Mixtral, DBRX, and DeepSeek:** Mixtral, DBRX, DeepSeek-V3, GLM-5.2와 DeepSeek-V4.1-Flash의 단계별 연산까지 MoE 라우팅, sparse attention, MTP, post-training/serving pipeline을 뜯어보기.
* **Summary:** 거대 모델을 효율적으로 운영하기 위한 핵심 기술인 MoE의 라우팅 매커니즘과 분산 처리 기법을 정리합니다.

### **Chapter 6: Foundation Model Pre-training (The Engineering)**

* **6.1 Data Engineering at Scale:** Common Crawl 정제, Deduplication, 중복 제거 알고리즘.
* **6.2 Tokenization Science:** 바이트 수준 BPE와 WordPiece, 어휘 크기의 비용. SmolLM2에서 한글 한 글자의 토큰과 원문 위치, BOS·EOS·UNK가 ID를 공유할 때의 검사 방법을 확인.
* **6.3 Large-scale Training Stability:** Loss Spike 대응, Gradient Clipping, z-loss 등 학습 기법.
* **6.4 Training Cluster Networks and GPU Interconnects:** GPU·TPU 클러스터의 연결 구조, 집단 통신, 전력과 냉각이 학습 속도에 주는 제약을 살펴봅니다.
* **6.5 Synthetic Data for Pre-training:** 데이터 고갈 문제와 AI 생성 데이터의 활용 가능성.
* **6.6 Optimization Mechanics and Fair Experiments:** 최적화의 원리와 공정한 실험.
* **Summary:** 수조 개의 토큰을 안정적으로 학습시키기 위한 데이터 전처리와 인프라 엔지니어링의 정수를 담습니다.

### **Chapter 7: Training Optimization & Systems**

* **7.1 Data Parallelism (DP/DDP):** 가장 기본적인 병렬화와 통신 오버헤드.
* **7.2 ZeRO (Zero Redundancy Optimizer):** 메모리 최적화의 혁명 (Stage 1, 2, 3).
* **7.3 Model & Pipeline Parallelism:** 거대 모델을 쪼개어 학습하는 텐서 병렬화와 파이프라인 스케줄링.
* **7.4 FlashAttention 1–4: From Memory Traffic to Kernel Scheduling:** 타일 단위 소프트맥스와 세대별 GPU 병목을 살펴보고, B200 커널의 속도 향상이 요청 전체의 지연을 얼마나 줄일지 계산합니다.
* **7.5 Build, Break, and Resume a Tiny Decoder:** 작은 디코더 실습과 재개 검증.
* **Summary:** 한 대의 GPU에 담을 수 없는 모델을 학습시키기 위한 최신 분산 학습 소프트웨어 기술을 다룹니다.

### **Chapter 8: Scaling Laws & Compute Optimality**

* **8.1 Neural Scaling Laws and Loss Forecasts:** 모델 크기와 데이터 양에 따른 성능 예측.
* **8.2 Chinchilla Optimality:** 주어진 연산 자원 내에서 가장 효율적인 파라미터-데이터 비율.
* **8.3 Over-training vs Optimal-training:** Llama 3처럼 가이드라인 이상으로 학습시키는 이유.
* **8.4 Transfer Learning & Generalization:** 사전 학습 지식이 전이되는 원리.
* **8.5 Continued Pre-training & Domain Adaptation:** 기존 체크포인트의 도메인 적응과 에이전트 중간 학습, 데이터 혼합, 후속 SFT 탐침, 복구·능력 보존 실무.
* **Summary:** 무작정 키우는 것이 아닌, 수학적 근거를 바탕으로 자원을 배분하는 '스케일링의 과학'을 설명합니다.

### **Chapter 9: Post-training: SFT & Instruction Tuning**

* **9.1 Instruction Following:** 모델이 사용자의 의도를 이해하게 만드는 과정.
* **9.2 Dataset Quality vs Quantity:** 'LIMA' 논문이 시사하는 고품질 데이터의 힘.
* **9.3 Parameter-Efficient Fine-Tuning (PEFT):** 직사각형 가중치의 LoRA 파라미터 수, PyTorch 병합·복원 검증, QLoRA 메모리와 어댑터 배포.
* **9.4 Prompting, ICL, and Prompt Optimization:** ICL의 최적화 비유, 추론 예산, DSPy/GEPA 탐색과 봉인 평가.
* **9.5 Synthetic Instructions & Self-Instruct:** 모델을 이용한 고품질 인스트럭션 데이터 생성.
* **Summary:** 사전 학습된 모델에 '말귀'를 알아먹게 하는 기술과 효율적인 미세 조정 기법을 정리합니다.

### **Chapter 10: Alignment: RLHF & Direct Preference**

* **10.1 Human Feedback Loop:** 비교 데이터 수집과 리워드 모델(Reward Model) 학습.
* **10.2 PPO (Proximal Policy Optimization):** 전통적인 RLHF의 핵심 알고리즘과 불안정성.
* **10.3 DPO (Direct Preference Optimization):** 리워드 모델 없이 직접 최적화하는 혁신적 방법.
* **10.4 KTO & IPO:** 다양한 Preference Optimization 알고리즘의 등장과 비교.
* **10.5 Alignment Tax:** 정렬 학습이 모델의 창의성이나 일반 성능에 미치는 부작용.
* **Summary:** AI가 인간의 가치관과 안전 가이드라인에 맞게 행동하도록 길들이는 정렬(Alignment) 기술을 다룹니다.

### **Chapter 11: Multimodal Learning**

* **11.1 Vision-Language Models: CLIP, Projectors, and Cross-Attention:** CLIP 검색, 패치 투영, 교차 어텐션의 시각 토큰 예산. 합계만 바꾼 영수증 이미지 세 장으로 SmolVLM의 금액 판독과 근거 줄 복사를 평가.
* **11.2 Audio & Speech Integration:** 코덱·RVQ·연속 잠재 표현과 스트리밍 음성의 예산·중단·행동 권한 계약.
* **11.3 Unified Multimodal (Any-to-Any):** 입출력 지원 범위, 시간 정렬, 공개된 표현·생성 경로와 native의 의미.
* **11.4 Image Diffusion Models:** 확산(Diffusion) 모델의 원리와 Stable Diffusion, Flux 등 대표적인 이미지 생성 모델 소개.
* **11.5 Video Generation Foundations:** Diffusion Transformer (DiT)와 공간-시간 어텐션.
* **11.6 Commercial Video Models & Future Directions:** Google Veo 3.1, ByteDance Seedance 2.5의 공개 기능과 Sora API 종료를 확인하고, 물리·공간 일관성 평가와 향후 방향을 정리.
* **Summary:** 텍스트를 넘어 시각, 청각 등 다양한 감각을 통합하는 멀티모달 인공지능의 원리를 분석하고, 최신 상업 모델의 현황과 앞으로의 발전 방향을 정리합니다.

### **Chapter 12: LLM Inference Optimization (Deep Tech)**

* **12.1 KV Cache: How It Works and Memory Use:** KV 캐시의 원리와 GQA 메모리 공식. 한영 CPU 노트북으로 SmolLM2의 키·값 텐서와 로짓을 검사하고, 3토큰·11토큰 요청을 함께 처리할 때와 따로 처리할 때의 캐시 크기를 실측.
* **12.2 PagedAttention (vLLM):** 다섯 토큰의 블록 주소를 따라가며 어텐션을 검산하고, 블록 재사용·꼬리 슬롯 낭비·쓰기 시 복사를 비교.
* **12.3 Continuous Batching: Request Scheduling and Chunked Prefill:** 여섯 요청의 실행 순서로 연속 배칭을 따라가고 청크 프리필이 첫 토큰 지연과 토큰 간 지연에 미치는 영향을 비교.
* **12.4 Speculative Decoding:** 작은 모델로 초안을 잡고 큰 모델로 검수하여 속도를 올리는 기법.
* **12.5 Long Context Serving:** StreamingLLM, YaRN 등 컨텍스트 윈도우 확장을 위한 시스템 최적화.
* **12.6 Serving Policies, SLOs, and Fallbacks:** 실제 서비스에서 admission control, latency budget, fairness, 그리고 장애 시 폴백 전략을 어떻게 설계하는지 정리.
* **12.7 Length Bucketing and Peak KV Memory:** 프롬프트 여섯 개를 도착 순서와 길이 순서로 두 개씩 묶어, 패딩이 줄어도 가장 큰 배치의 KV 캐시 크기가 같은 이유를 확인합니다.
* **Summary:** 실제 서비스 환경에서 수만 명의 요청을 처리하기 위한 최첨단 추론 가속화 기술을 다룹니다.

### **Chapter 13: Model Compression & Quantization**

* **13.1 PTQ vs QAT:** 훈련 후 양자화와 양자화 인지 학습을 비교하고, 3비트 격자에서 반올림 오차와 기울기를 검산.
* **13.2 Quantization Methods:** GPTQ·AWQ와 GGUF의 역할을 구분하고, 가중치 반올림과 활성값이 출력 오차에 미치는 영향을 계산.
* **13.3 Weight Sparsification:** 불필요한 가중치를 제거하는 Pruning 기술.
* **13.4 Knowledge Distillation:** 거대 모델(Teacher)의 지식을 작은 모델(Student)로 전수하기.
* **13.5 Advanced Quantization:** Sub-4-bit quantization, ternary weights, and the hardware assumptions required for real speedups.
* **Summary:** 모델의 크기를 줄여 온디바이스 AI나 저사양 GPU에서도 동작하게 만드는 경량화 기술입니다.

### **Chapter 14: RAG (Retrieval Augmented Generation)**

* **14.1 From Lexical to Semantic Search:** 지원 문서 네 개에서 동의어와 식별자를 검색해 BM25와 코사인 점수를 비교하고 문서 분할의 영향을 확인.
* **14.2 Vector Indexing & DB Solutions:** HNSW, ScaNN 등 벡터 인덱싱 알고리즘 비교 및 상용 벡터 DB 솔루션.
* **14.3 Advanced Retrieval & Reranking:** 하이브리드 검색, Bi-encoder와 Cross-encoder를 이용한 리랭킹(BERT와의 연결), 쿼리 변환(HyDE 등).
* **14.4 RAG Orchestration:** 약관과 개인 갱신 기록을 조회하는 예로 라우팅, 문맥 예산, 검색 종료 조건을 살펴봅니다.
* **14.5 GraphRAG & Ontology:** 그래프 탐색에서 동점을 받은 CEO와 거래처를 구분하고, 답을 뒷받침하는 관계와 원문을 추적.
* **14.6 RAG Failure Modes and Operational Design:** 검색 실패, 오래된 문서, 라우팅 불확실성, 리랭커 타임아웃 같은 운영 이슈와 방어 설계.
* **Summary:** 외부 지식을 실시간으로 참조하여 모델의 할루시네이션(환각)을 줄이는 검색 증강 생성 기술을 다룹니다.

### **Chapter 15: Reasoning & Search-time Scaling**

* **15.1 Chain of Thought (CoT):** 단계적 추론이 성능에 미치는 영향.
* **15.2 Tree/Graph of Thoughts:** 탐색 알고리즘(DFS/BFS)을 결합한 복합 추론.
* **15.3 Search-time Compute:** 모델·sampler·verifier·예산의 시스템으로 추론 연산을 배분하고 고정 비용에서 평가하는 법.
* **15.4 Verifiers & Reward Models:** 추론 과정의 정답 유무를 판단하는 프로세스 보상 모델(PRM).
* **15.5 Reasoning Post-training with Verifiable Rewards:** GRPO/RLVR, 길이 정규화, 구성적 일반화, 힌트 의존, rollout 복구와 출시 계약.
* **Summary:** 단순한 다음 단어 예측을 넘어, 논리적인 '생각'과 '검색'을 통해 정답에 도달하는 추론 최적화 기술입니다.

### **Chapter 16: Agentic AI & Tools**

* **16.1 Function Calling & Tool Use:** 모델이 외부 API, 계산기, 코드를 실행하는 법.
* **16.2 Autonomous Agents:** 목표 설정, 계획 수립, 실행, 피드백 루프 자동화.
* **16.3 Self-Improving Agents:** 에이전트가 반복 실패를 평가해 도구, 메모리, 프롬프트, 검증 절차를 개선하는 방법.
* **16.4 Multi-agent Collaboration:** 서로 다른 역할을 가진 모델들의 협업 시스템.
* **16.5 Long-term Memory for Agents:** 유저와의 대화 이력을 기억하고 활용하는 아키텍처.
* **16.6 Agent Reliability, Recovery, and Guardrails:** 에이전트 루프의 실패 복구, 체크포인팅, human-in-the-loop, destructive action guardrail 설계.
* **16.7 Decision Models and Selective Prediction:** Jev·Decisions·open d1·LemonDecider의 출력 계약, 확률 보정, 판단 보류, 오판 비용과 실행 권한을 연결.
* **Summary:** AI가 단순 챗봇을 넘어 스스로 도구를 사용하고 과업을 수행하는 '에이전트'로 진화하는 과정을 다룹니다.

### **Chapter 17: AI Evaluation & Benchmarking**

* **17.1 Academic Benchmarks:** MMLU·GSM8K·HumanEval의 측정 조건을 살펴보고, pass@k의 실패 확률과 문제별 평균을 검산.
* **17.2 LLM-as-a-Judge:** 강력한 모델을 이용해 다른 모델의 정성적 답변 평가하기.
* **17.3 Elo Rating & Leaderboards:** LMSYS Chatbot Arena와 같은 인간 선호도 기반 평가.
* **17.4 Contamination Issues:** 학습 데이터에 평가셋이 포함되는 문제와 검증법.
* **17.5 Production Evaluation and Release Gates:** 오프라인 평가와 평가자 보정, 점진 배포, 롤백을 연결하고 목표 점수가 올랐어도 배포를 막아야 하는 사례를 검산.
* **17.6 Commercial and Open-weight Model Benchmarks:** 2026-12-09에 종량제 단가를 확인한 GLM-5.4·GPT-6.2 Astra/Sol·Gemini 4 Neon/Carbon 등을 포함한 45개 프로필. 공개 상태·평가 설정·가격 가정을 구분하고 Python 예제로 긴 문맥 비용을 계산.
* **17.7 Experimental Design and Uncertainty:** 실험 설계와 불확실성.
* **Summary:** 모델의 '진짜 실력'을 객관적이고 공정하게 측정하기 위한 평가 방법론과 지표를 다룹니다.

### **Chapter 18: AI Safety & Alignment Research**

* **18.1 Red Teaming:** 모델의 취약점을 찾아내기 위한 공격적 테스트.
* **18.2 Jailbreaking & Defense:** 시스템 프롬프트 우회 공격과 이를 방어하기 위한 가드레일.
* **18.3 Hallucination Detection:** 환각 현상을 측정하고 완화하는 최신 연구.
* **18.4 Scalable Oversight:** 인간이 이해하기 힘든 복잡한 지능을 가진 AI를 감독하는 법.
* **Summary:** AI가 인간에게 해를 끼치지 않도록 안전성을 확보하고 윤리적 가이드라인을 준수하게 만드는 연구 분야입니다.

### **Chapter 19: Interpretability & Science of LLMs**

* **19.1 Mechanistic Interpretability:** 네 토큰으로 귀납 헤드의 읽기 위치를 추적하고, SmolLM2에서 헤드 하나의 출력을 끈 뒤 예측이 얼마나 달라지는지 CPU로 측정.
* **19.2 Logit Lens & Attention Visualization:** 내부 상태가 어떻게 최종 토큰을 결정하는지 시각화.
* **19.3 Probing Classifiers:** 모델 내부에 특정 지식이 저장되어 있는지 테스트하는 법.
* **19.4 Sparse Autoencoders (SAE):** 겹쳐진 특징(Superposition)을 분리하여 해석하는 최신 기술.
* **Summary:** '블랙박스'로 불리는 신경망 내부에서 어떤 논리적 과정이 일어나는지 과학적으로 규명하는 시도들입니다.

### **Chapter 20: Next Generation: SSM & Beyond**

* **20.1 State Space Models (SSM):** 시퀀스 길이에 선형적으로 대응하는 $O(n)$ 모델링.
* **20.2 Mamba & S6:** Mamba의 선택적 상태 전이와 SSD를 살펴보고, 길이 2인 청크의 경계에서 상태를 지우면 세 번째 출력이 어떻게 달라지는지 분수로 검산.
* **20.3 Linear Attention:** Softmax를 제거하여 연산량을 줄인 어텐션 변형 모델들.
* **20.4 Neural Networks as Programs:** AI가 논리적 프로그램을 직접 생성하고 실행하는 미래.
* **20.5 Multi-Token Prediction:** 시퀀스 생성 속도와 표현력을 높이기 위한 병렬 예측 기법.
* **20.6 Diffusion-based LLMs:** Autoregressive 방식의 한계를 넘어설 수 있는 대안으로 연구되는 Diffusion 기반 텍스트 생성 패러다임과 그 가능성, 한계를 정리.
* **20.7 Path to AGI & World Models:** AGI로 가기 위해 필요한 근본적 발전. 얀 르쿤(Yann LeCun)의 JEPA 아키텍처와 Google Genie 3 등 물리적 세계의 법칙을 시뮬레이션하는 World Model 및 체화된 에이전트(Embodied Agent) 비전.
* **Summary:** Transformer의 한계를 넘어서려는 시도들과 포스트-트랜스포머 시대의 핵심 기술, 그리고 AGI(인공일반지능) 달성을 위한 World Model 및 차세대 모델링 접근법들을 살펴봅니다.

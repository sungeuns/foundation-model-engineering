// One concrete takeaway and a conceptually related lesson for each canonical ID.
export const lessonGuides = {
  '1-1': {
    en: "A single linear boundary cannot separate the two XOR cases from the two matches. A hidden layer can represent the two ways the catalogs disagree.",
    ko: "직선 하나로는 두 목록의 대출 표시가 일치하는 경우와 어긋나는 경우를 구분할 수 없습니다. 은닉층은 어느 쪽 목록에만 대출로 표시됐는지를 따로 표현할 수 있습니다.",
    related: '3-1',
  },
  '1-2': {
    en: "Averaging word vectors erases word order. Swapping two adjectives can reverse a judgment while leaving the average unchanged.",
    ko: "단어 벡터의 평균에는 어순이 남지 않습니다. 형용사 두 개의 자리를 바꾸면 평가 대상이 바뀌어도 평균은 같습니다.",
    related: '2-4',
  },
  '1-3': {
    en: "The same review can supply a next-token target, an example answer or a reward. Each gives the learner a different error signal.",
    ko: "같은 영화평도 다음 토큰을 예측하는 데 쓰거나 모범 답안으로 쓰거나 평점으로 보상을 줄 수 있습니다. 무엇을 정답으로 삼느냐에 따라 학습 신호가 달라집니다.",
    related: '9-1',
  },
  '1-4': {
    en: "With a fixed training budget, spending more compute per token leaves fewer tokens to learn from. Model size alone misses that trade-off.",
    ko: "학습 예산이 정해져 있다면 토큰 하나에 더 많은 연산을 쓸수록 학습할 수 있는 토큰은 줄어듭니다. 모델 크기만 봐서는 이 차이가 드러나지 않습니다.",
    related: '8-2',
  },
  '1-5': {
    en: "Before choosing a faster kernel, estimate how much memory the active requests need. A speedup can leave the capacity constraint untouched.",
    ko: "더 빠른 커널을 고르기 전에 처리 중인 요청이 차지할 메모리를 계산해 보세요. 연산이 빨라져도 메모리 부족은 그대로일 수 있습니다.",
    related: '12-1',
  },
  '2-1': {
    en: "A trigram forgets everything before the last two tokens. An RNN can carry an earlier distinction forward in its hidden state.",
    ko: "트라이그램은 직전 두 토큰이 같으면 그 앞의 차이를 구별하지 못합니다. RNN은 앞에서 읽은 정보를 은닉 상태에 남길 수 있습니다.",
    related: '20-2',
  },
  '2-2': {
    en: "Backpropagation through time multiplies many local derivatives. Even small deviations from unit gain can compound over a long sequence.",
    ko: "시간을 거슬러 오차를 전파할 때는 각 단계의 미분값을 차례로 곱합니다. 단계마다 크기가 조금씩만 달라져도 긴 시퀀스에서는 차이가 커집니다.",
    related: '3-4',
  },
  '2-3': {
    en: "Each translation step can weight the source words differently. The decoder gets a new context vector as its query changes.",
    ko: "번역할 단어마다 원문에서 중요하게 볼 위치가 달라집니다. 디코더의 쿼리가 바뀔 때마다 원문 표현을 새 가중치로 합칩니다.",
    related: '4-3',
  },
  '2-4': {
    en: "A convolution detects local word order. Max pooling keeps the strongest response, which can come from a padded window unless it is excluded.",
    ko: "합성곱은 짧은 구간의 어순을 포착합니다. 최대 풀링 전에 패딩이 낀 구간을 빼지 않으면 그 구간이 최댓값을 차지할 수 있습니다.",
    related: '1-2',
  },
  '3-1': {
    en: "For each query, the causal mask excludes future keys before softmax. The resulting weights mix the corresponding value vectors.",
    ko: "인과 마스크로 미래 위치를 제외한 뒤 쿼리별 점수에 소프트맥스를 적용합니다. 이렇게 얻은 가중치로 각 위치의 값 벡터를 더합니다.",
    related: '7-4',
  },
  '3-2': {
    en: "Two heads can attend to different tokens. Muting a head before the output projection reveals its contribution to the combined vector.",
    ko: "헤드마다 주목하는 토큰이 다를 수 있습니다. 출력 투영 직전에 한 헤드의 출력을 0으로 만들면 최종 벡터에 얼마나 기여했는지 알 수 있습니다.",
    related: '19-2',
  },
  '3-3': {
    en: "RoPE rotates queries and keys by position. In their dot product the shared rotation cancels, leaving the relative angle.",
    ko: "RoPE는 위치에 따라 쿼리와 키를 회전시킵니다. 두 벡터를 내적하면 공통 회전은 상쇄되고 상대적인 각도가 남습니다.",
    related: '12-5',
  },
  '3-4': {
    en: "Adding the same constant to every feature disappears when LayerNorm subtracts the mean. RMSNorm skips that centering step.",
    ko: "모든 특성에 같은 수를 더해도 LayerNorm이 평균을 빼면 그 차이가 사라집니다. RMSNorm은 평균을 빼는 단계를 생략합니다.",
    related: '2-2',
  },
  '3-5': {
    en: "Doubling prompt length quadruples the entries in a full attention score matrix but only doubles the keys and values stored per layer.",
    ko: "프롬프트 길이가 두 배가 되면 전체 어텐션 점수 행렬의 원소는 네 배로 늘지만 층마다 저장할 키와 값은 두 배로 늘어납니다.",
    related: '12-1',
  },
  '4-1': {
    en: "A token selected for masked language modeling can remain visible and still count toward the loss. The label mask decides which positions count.",
    ko: "마스킹 언어 모델 학습에서는 원래 단어가 그대로 보여도 채점 대상일 수 있습니다. 어느 위치의 손실을 합산할지는 레이블 마스크가 정합니다.",
    related: '9-1',
  },
  '4-2': {
    en: "Shifting labels tells a decoder which next token to predict. A separate causal mask keeps the answer out of view.",
    ko: "레이블을 한 칸 옮기면 디코더가 예측할 다음 토큰이 정해집니다. 정답을 미리 보지 못하게 하는 장치는 별도의 인과 마스크입니다.",
    related: '7-5',
  },
  '4-3': {
    en: "Decoder queries read encoder keys and values. If source padding is masked correctly, changing a padded value leaves the cross-attention output unchanged.",
    ko: "디코더의 쿼리는 인코더의 키와 값을 읽습니다. 원문 패딩을 제대로 가리면 패딩 위치의 값을 바꿔도 교차 어텐션 출력은 같습니다.",
    related: '2-3',
  },
  '4-4': {
    en: "A prefix LM allows two-way attention inside the prefix. Each continuation token can read the prefix and its own history while future answers stay hidden.",
    ko: "접두부 안에서는 양방향으로 정보를 주고받습니다. 이어지는 토큰은 접두부와 지금까지의 문맥을 읽되 미래 정답은 볼 수 없습니다.",
    related: '7-5',
  },
  '4-5': {
    en: "A checkpoint index tells you which tensors occupy storage. Counting the parameters active for one token answers a different question about computation.",
    ko: "체크포인트 색인을 보면 저장 공간을 차지하는 텐서를 알 수 있습니다. 토큰 하나를 처리할 때 활성화되는 파라미터 수는 연산량을 추정할 때 씁니다.",
    related: '5-1',
  },
  '5-1': {
    en: "Routing a token to a few experts saves computation. The other experts still need storage so they can serve later tokens.",
    ko: "토큰을 일부 전문가에게만 보내면 연산을 줄일 수 있습니다. 다른 전문가도 뒤에 오는 토큰을 처리할 수 있도록 가중치를 보관해야 합니다.",
    related: '4-5',
  },
  '5-2': {
    en: "When tokens choose experts, many can pick the same one. When experts choose tokens, a token may be selected more than once or missed entirely.",
    ko: "토큰이 전문가를 고르면 한 전문가에게 몰릴 수 있습니다. 반대로 전문가가 토큰을 고르면 여러 번 뽑히거나 아예 빠지는 토큰이 생길 수 있습니다.",
    related: '7-3',
  },
  '5-3': {
    en: "Expert parallelism sends token activations to the workers that own the selected experts, then returns the results to the original token positions.",
    ko: "전문가 병렬화에서는 선택된 전문가가 있는 장치로 토큰의 활성값을 보낸 뒤 결과를 원래 토큰 위치로 돌려놓습니다.",
    related: '6-4',
  },
  '5-4': {
    en: "A balanced average load can hide an overloaded expert. Compare each expert’s assigned tokens with its capacity before interpreting dropped tokens.",
    ko: "평균 부하만 보면 특정 전문가에게 토큰이 몰린 사실을 놓치기 쉽습니다. 전문가별로 배정량과 처리 한도를 비교하면 토큰이 누락된 이유를 찾을 수 있습니다.",
    related: '5-2',
  },
  '5-5': {
    en: "Two routers can select the same fraction of experts yet produce different numbers of assignments per token. Count assignments before sizing the exchange.",
    ko: "선택하는 전문가의 비율이 같아도 토큰당 배정 횟수는 다를 수 있습니다. 장치 간에 주고받을 데이터양을 계산하려면 배정 횟수부터 세어야 합니다.",
    related: '5-3',
  },
  '6-1': {
    en: "Split related documents as a group. A test document can leak into training through a near duplicate even when every file hash is unique.",
    ko: "서로 관련된 문서는 같은 분할에 넣습니다. 파일 해시가 모두 달라도 시험 문서의 일부만 바꾼 사본이 학습에 섞일 수 있습니다.",
    related: '17-4',
  },
  '6-2': {
    en: "A character can span several tokens, and several special roles can share a token ID. Inspect the encoded sequence before building a loss mask.",
    ko: "한 글자가 여러 토큰으로 나뉘거나 여러 특수 토큰이 ID 하나를 공유할 수 있습니다. 손실 마스크를 만들기 전에 인코딩 결과를 확인하세요.",
    related: '9-1',
  },
  '6-3': {
    en: "A loss spike is easier to diagnose when you can replay the batch and inspect its valid token count, gradient norms and activation range.",
    ko: "손실이 급등한 배치를 재현해 유효 토큰 수와 기울기 노름, 활성값 범위를 함께 보면 원인을 좁힐 수 있습니다.",
    related: '7-5',
  },
  '6-4': {
    en: "The cost of a collective depends on which links carry its traffic. Trace the path across GPUs and racks before quoting a bandwidth figure.",
    ko: "집단 통신에 걸리는 시간은 어느 연결을 거치느냐에 달려 있습니다. 대역폭 수치를 적용하기 전에 GPU와 랙 사이의 실제 경로를 확인하세요.",
    related: '5-3',
  },
  '6-5': {
    en: "A generator and a filter can repeatedly exclude the same rare cases. Track what survives by domain before increasing the synthetic share.",
    ko: "생성기와 필터가 특정 희귀 사례를 계속 누락할 수 있습니다. 합성 데이터 비중을 높이기 전에 도메인별로 어떤 사례가 남았는지 확인하세요.",
    related: '9-5',
  },
  '6-6': {
    en: "Averaging batch means weights short and long batches equally. For a per-token objective, sum valid token losses and divide by the total valid count.",
    ko: "배치별 평균을 다시 평균하면 짧은 배치와 긴 배치의 비중이 같아집니다. 토큰당 손실을 구하려면 유효 토큰의 손실 합을 전체 유효 토큰 수로 나눕니다.",
    related: '7-1',
  },
  '7-1': {
    en: "DDP averages gradients across ranks. With unequal numbers of unmasked targets, scale each rank’s contribution to recover the global token mean.",
    ko: "DDP는 랭크별 기울기를 평균합니다. 채점할 토큰 수가 랭크마다 다르면 각 랭크의 기여도를 조정해야 전체 토큰 평균에 맞는 기울기를 얻습니다.",
    related: '6-6',
  },
  '7-2': {
    en: "ZeRO partitions optimizer state, then gradients, then parameters across workers as the stage increases. Temporary gathers still consume memory.",
    ko: "ZeRO는 단계가 높아질수록 옵티마이저 상태, 기울기, 파라미터 순으로 분산 저장합니다. 계산을 위해 일시적으로 모으는 데이터에도 메모리가 필요합니다.",
    related: '6-4',
  },
  '7-3': {
    en: "Splitting layers across pipeline stages can leave devices idle while the pipeline fills and drains. Microbatch count changes that idle fraction.",
    ko: "층을 여러 장치에 나누면 파이프라인을 채우고 비우는 동안 쉬는 장치가 생깁니다. 마이크로배치 수에 따라 이 유휴 시간의 비율이 달라집니다.",
    related: '6-4',
  },
  '7-4': {
    en: "FlashAttention rescales each tile’s partial sum to a common maximum. Averaging separately normalized tiles loses their relative probability mass.",
    ko: "FlashAttention은 타일별 부분합을 공통 최댓값에 맞춰 다시 조정합니다. 타일마다 정규화한 출력을 단순 평균하면 타일 간 확률 질량의 차이가 사라집니다.",
    related: '3-5',
  },
  '7-5': {
    en: "A loaded checkpoint can produce the right prediction and still diverge at the next update. Replay that update with the same batch and random state.",
    ko: "체크포인트를 불러온 직후의 예측이 같아도 다음 학습 단계에서 결과가 갈릴 수 있습니다. 같은 배치와 난수 상태로 한 단계 더 실행해 비교하세요.",
    related: '4-2',
  },
  '8-1': {
    en: "A power law may describe loss above a floor. Applying the same reduction factor to total loss makes the forecast too optimistic.",
    ko: "멱법칙이 손실의 하한을 초과한 부분에만 적용된다면 전체 손실에 같은 감소율을 곱한 예측은 지나치게 낙관적입니다.",
    related: '17-7',
  },
  '8-2': {
    en: "At a fixed dense training budget, a smaller model can process more tokens. Compare those allocations at equal compute to isolate the trade-off.",
    ko: "밀집 모델의 학습 연산량을 고정하면 작은 모델에 더 많은 토큰을 보여 줄 수 있습니다. 두 배분의 효과를 비교할 때는 총연산량을 맞춥니다.",
    related: '1-4',
  },
  '8-3': {
    en: "A smaller model trained longer can be worth the extra training cost when it serves enough requests. Estimate lifetime inference volume before choosing a checkpoint.",
    ko: "작은 모델을 더 오래 학습해도 요청이 충분히 많으면 추론 비용 절감으로 학습비를 회수할 수 있습니다. 체크포인트를 고르기 전에 누적 요청량을 추정하세요.",
    related: '12-6',
  },
  '8-4': {
    en: "Transfer can help one task and hurt another. Compare the same target tasks with and without each source of prior training.",
    ko: "한 과업에 도움이 된 전이 학습이 다른 과업에서는 성능을 떨어뜨릴 수 있습니다. 사전 학습 자료를 하나씩 바꿔 가며 같은 과업에서 효과를 비교하세요.",
    related: '17-5',
  },
  '8-5': {
    en: "Changing support policies favor retrieval at answer time. A stable response format can instead be taught with supervised examples.",
    ko: "자주 바뀌는 고객 지원 정책은 답변할 때 검색하는 편이 유리합니다. 일정한 응답 형식은 지도 학습 예제로 익히게 할 수 있습니다.",
    related: '14-4',
  },
  '9-1': {
    en: "An assistant-only loss depends on the token positions left after chat formatting and truncation. Inspect the final labels to catch missing answers.",
    ko: "어시스턴트 응답에만 손실을 적용하려면 대화 템플릿 적용과 길이 제한이 끝난 뒤 토큰 위치를 확인해야 합니다. 최종 레이블을 보면 잘려 나간 정답을 찾을 수 있습니다.",
    related: '6-2',
  },
  '9-2': {
    en: "Repeated instructions give one behavior more weight and can leak into evaluation. Group related examples before splitting or counting them.",
    ko: "비슷한 지시문을 반복하면 특정 행동의 학습 비중이 커지고 평가 자료로도 새어 들어갈 수 있습니다. 예제를 세거나 나누기 전에 유사한 것끼리 묶으세요.",
    related: '6-1',
  },
  '9-3': {
    en: "LoRA trains two thin matrices while the base weight stays frozen. The adapter size depends on both dimensions of the original projection and the chosen rank.",
    ko: "LoRA는 원래 가중치를 고정하고 폭이 좁은 행렬 두 개를 학습합니다. 어댑터 크기는 원래 투영의 입출력 차원과 선택한 랭크로 결정됩니다.",
    related: '13-1',
  },
  '9-4': {
    en: "Optimizing a prompt on examples makes them part of development. Reserve fresh cases to measure whether the chosen prompt generalizes.",
    ko: "프롬프트를 고치는 데 쓴 예제는 개발 자료입니다. 선택한 프롬프트가 새 입력에도 통하는지는 따로 남겨 둔 사례로 평가하세요.",
    related: '17-7',
  },
  '9-5': {
    en: "Several instructions derived from one seed can share the same error. Keep their lineage so one family cannot straddle training and evaluation.",
    ko: "같은 원본에서 만든 지시문은 같은 오류를 물려받을 수 있습니다. 생성 이력을 남기고 같은 계열의 예제가 학습과 평가에 나뉘어 들어가지 않게 합니다.",
    related: '6-5',
  },
  '10-1': {
    en: "A difference in positive votes can disappear when both models face the same mix of requests. Compare within request types before pooling feedback.",
    ko: "두 모델의 요청 유형별 비중을 맞추면 긍정 평가율의 차이가 사라질 수 있습니다. 피드백을 합치기 전에 유형별로 비교하세요.",
    related: '17-7',
  },
  '10-2': {
    en: "PPO clipping limits the incentive to change the policy on sampled actions. A reference penalty separately measures drift from a fixed model.",
    ko: "PPO의 클리핑은 표본으로 뽑힌 행동의 확률을 더 바꿀 유인을 제한합니다. 고정된 참조 모델에서 얼마나 벗어났는지는 별도 페널티로 다룹니다.",
    related: '10-3',
  },
  '10-3': {
    en: "DPO compares the policy’s preference for one answer over another with the reference model’s preference. Changing only the reference can reverse the margin.",
    ko: "DPO는 두 응답에 대한 정책 모델의 선호 차이를 참조 모델의 선호 차이와 비교합니다. 참조 모델만 바꿔도 마진의 부호가 뒤집힐 수 있습니다.",
    related: '9-1',
  },
  '10-4': {
    en: "KTO can use a desirability label on a single response. IPO uses paired responses and targets a finite preference margin.",
    ko: "KTO는 응답 하나에 붙인 선호 여부를 활용할 수 있습니다. IPO는 응답 쌍을 사용하며 선호 마진의 목표값을 유한하게 둡니다.",
    related: '10-1',
  },
  '10-5': {
    en: "A capability drop after alignment may be concentrated in a few tasks. Check refusals and formatting errors separately from incorrect answers.",
    ko: "정렬 후 성능 저하가 소수 과업에 집중될 수 있습니다. 오답과 응답 거부, 형식 오류를 따로 세어 원인을 살펴보세요.",
    related: '17-5',
  },
  '11-1': {
    en: "When image patches become tokens in the language model’s input, higher resolution can leave less room for the question and answer.",
    ko: "이미지 패치를 언어 모델의 입력 토큰으로 넣는 구조에서는 해상도를 높일수록 질문과 답변에 쓸 문맥이 줄어들 수 있습니다.",
    related: '12-5',
  },
  '11-2': {
    en: "Reading identical audio samples at a different sample rate changes their duration and pitch. Check the rate before diagnosing a transcription error.",
    ko: "같은 오디오 표본도 표본화율을 다르게 해석하면 길이와 음높이가 달라집니다. 전사 오류를 분석하기 전에 표본화율부터 확인하세요.",
    related: '6-2',
  },
  '11-3': {
    en: "Sharing a token sequence across modalities lets a model condition one medium on another. Each medium still has its own encoding cost.",
    ko: "여러 매체를 한 토큰열에 담으면 한 매체의 정보를 바탕으로 다른 매체를 생성할 수 있습니다. 매체별 인코딩 비용은 따로 계산해야 합니다.",
    related: '11-1',
  },
  '11-4': {
    en: "Latent diffusion performs repeated denoising on a compressed image representation. The decoder must recover the pixels from that representation.",
    ko: "잠재 확산은 압축한 이미지 표현에서 반복해서 잡음을 제거합니다. 디코더는 그 표현으로부터 픽셀을 복원해야 합니다.",
    related: '20-6',
  },
  '11-5': {
    en: "Spacetime patches turn a video into a sequence. Doubling the number of patches quadruples the number of pairs in full attention.",
    ko: "시공간 패치로 영상을 나누면 하나의 시퀀스가 됩니다. 패치 수가 두 배가 되면 전체 어텐션에서 비교하는 쌍은 네 배가 됩니다.",
    related: '3-5',
  },
  '11-6': {
    en: "A plausible clip can still violate the requested motion. Specify what must persist across frames before scoring a video generator.",
    ko: "그럴듯한 영상도 지시한 동작과 어긋날 수 있습니다. 생성 결과를 채점하기 전에 프레임이 바뀌어도 유지되어야 할 조건을 정하세요.",
    related: '20-7',
  },
  '12-1': {
    en: "A KV cache grows as requests generate tokens. Prompts that fit together at prefill can exhaust GPU memory before decoding finishes.",
    ko: "KV 캐시는 요청마다 새 토큰을 생성하면서 커집니다. 프리필 때는 모든 프롬프트가 들어가도 디코딩이 끝나기 전에 GPU 메모리가 부족해질 수 있습니다.",
    related: '3-5',
  },
  '12-2': {
    en: "A block table maps consecutive token positions to physical KV blocks that may be far apart. The final block can still have unused slots.",
    ko: "블록 테이블은 연속된 토큰 위치를 물리적으로 떨어져 있는 KV 블록에 연결합니다. 마지막 블록에는 빈자리가 남을 수 있습니다.",
    related: '12-7',
  },
  '12-3': {
    en: "Splitting prefill into smaller chunks lets ongoing requests decode between chunks. That changes both the wait for a first token and the gaps between later tokens.",
    ko: "프리필을 작게 나누면 그 사이에 기존 요청의 디코딩을 진행할 수 있습니다. 첫 토큰까지의 대기 시간과 이후 토큰 사이의 간격이 함께 달라집니다.",
    related: '12-6',
  },
  '12-4': {
    en: "After rejecting a draft token, exact speculative sampling draws from the probability mass the draft underrepresented. Sampling the full target again can bias the result.",
    ko: "초안 토큰을 거부한 뒤에는 초안 분포에 부족했던 확률 질량에서 다시 뽑습니다. 목표 분포 전체에서 다시 뽑으면 결과에 편향이 생길 수 있습니다.",
    related: '20-5',
  },
  '12-5': {
    en: "Long prompts cost time up front during prefill. With full attention, each later decode step also reads a growing cache.",
    ko: "긴 프롬프트는 첫 토큰을 내기 전 프리필 시간을 늘립니다. 전체 어텐션을 쓰면 이후 디코딩 단계마다 읽어야 할 캐시도 커집니다.",
    related: '3-3',
  },
  '12-6': {
    en: "Two streams can have the same average time per output token while one stalls mid-answer. Inspect individual token gaps alongside first-token latency.",
    ko: "출력 토큰당 평균 시간이 같아도 한쪽 응답은 중간에 오래 멈출 수 있습니다. 첫 토큰 지연과 함께 토큰별 출력 간격도 확인하세요.",
    related: '17-5',
  },
  '12-7': {
    en: "Grouping prompts by length can reduce total padding without shrinking the largest padded batch. That batch still sets peak prefill KV memory in this example.",
    ko: "길이가 비슷한 프롬프트끼리 묶어도 가장 큰 배치의 크기는 같을 수 있습니다. 이 예제에서는 전체 패딩이 줄어도 그 배치가 최대 프리필 KV 메모리를 결정합니다.",
    related: '12-1',
  },
  '13-1': {
    en: "Post-training quantization maps trained weights to a lower-precision grid. Quantization-aware training exposes the model to simulated rounding during optimization.",
    ko: "사후 양자화는 학습을 마친 가중치를 낮은 정밀도의 격자에 맞춥니다. 양자화 인식 학습에서는 최적화하는 동안 반올림 효과를 모사합니다.",
    related: '9-3',
  },
  '13-2': {
    en: "In a dot product, each weight error is multiplied by its input. Rounding a small weight can matter most when its activation is large.",
    ko: "내적에서는 가중치 오차에 해당 입력값이 곱해집니다. 활성값이 크면 작은 가중치의 반올림 오차가 출력에 가장 큰 영향을 줄 수도 있습니다.",
    related: '13-5',
  },
  '13-3': {
    en: "Zeroing weights only saves execution time if the runtime can skip the corresponding work. The sparsity pattern determines which kernels can help.",
    ko: "가중치를 0으로 만들어도 실행 환경이 해당 연산을 건너뛸 수 있어야 시간이 줄어듭니다. 희소 패턴에 따라 활용할 수 있는 커널이 달라집니다.",
    related: '7-4',
  },
  '13-4': {
    en: "Permuting hidden coordinates and the matching readout columns preserves the output distribution. A feature loss can still penalize the student heavily.",
    ko: "은닉 표현의 좌표와 출력 행렬의 해당 열을 함께 바꾸면 출력 분포는 같습니다. 그래도 특성 간 오차로는 학생 모델에 큰 손실이 부과될 수 있습니다.",
    related: '19-3',
  },
  '13-5': {
    en: "A single outlier can stretch a shared quantization range, leaving fewer distinct levels for ordinary activations.",
    ko: "이상치 하나가 공통 양자화 범위를 넓히면 평범한 크기의 활성값을 구분할 수 있는 단계가 줄어듭니다.",
    related: '13-2',
  },
  '14-1': {
    en: "Semantic similarity can group two product codes that differ by one letter. Exact terms can preserve the distinction a support query depends on.",
    ko: "제품 코드가 한 글자만 다르면 의미 검색에서 비슷한 항목으로 묶일 수 있습니다. 정확히 일치하는 문자열을 함께 보면 문의에 중요한 차이를 살릴 수 있습니다.",
    related: '14-3',
  },
  '14-2': {
    en: "Filtering after a top-k search can remove every candidate even when eligible neighbors exist. Evaluate recall against the eligible set.",
    ko: "상위 후보를 뽑고 나서 권한을 적용하면 열람 가능한 문서가 있어도 결과가 빌 수 있습니다. 재현율의 기준은 열람 가능한 문서 집합입니다.",
    related: '14-6',
  },
  '14-3': {
    en: "Reciprocal rank fusion combines positions from multiple lists. A reranker cannot recover evidence that never reaches the candidate pool.",
    ko: "역순위 융합은 여러 검색 목록의 순위를 합칩니다. 후보에 한 번도 들어오지 않은 근거는 재순위화로 되살릴 수 없습니다.",
    related: '14-1',
  },
  '14-4': {
    en: "A small change in a renewal question can change the authoritative source. Decide where to look before allocating the context budget.",
    ko: "갱신 문의에서 단어 하나가 달라져도 확인해야 할 출처가 바뀔 수 있습니다. 문맥 예산을 나누기 전에 어느 자료를 조회할지 정하세요.",
    related: '8-5',
  },
  '14-5': {
    en: "Two nodes can tie in a graph ranking while only one has the required relationship. Check the edge type and the source passage together.",
    ko: "그래프 순위가 같은 두 노드 중 하나만 질문에서 요구한 관계를 가질 수 있습니다. 간선 유형과 원문 근거를 함께 확인하세요.",
    related: '18-3',
  },
  '14-6': {
    en: "Trace the supporting passage across retrieval, reranking and prompt assembly. The first stage that loses it tells you where to investigate a wrong RAG answer.",
    ko: "검색에서 재순위화, 프롬프트 조립까지 근거 문단을 추적하세요. 근거가 처음 사라진 단계부터 RAG 오답의 원인을 조사할 수 있습니다.",
    related: '18-3',
  },
  '15-1': {
    en: "Extra reasoning tokens cost time and can introduce new mistakes. Compare answers on the same cases with and without a reasoning prompt.",
    ko: "추론 토큰을 늘리면 시간이 더 들고 새로운 오류가 생길 수도 있습니다. 같은 문제에 추론 지시를 넣고 뺐을 때 정답률을 비교하세요.",
    related: '17-7',
  },
  '15-2': {
    en: "A tree explores alternative continuations. A graph can reuse a result when separate branches reach the same state.",
    ko: "트리는 여러 후속 경로를 탐색합니다. 그래프에서는 서로 다른 경로가 같은 상태에 도달하면 앞선 계산 결과를 재사용할 수 있습니다.",
    related: '16-2',
  },
  '15-3': {
    en: "Sampling more candidates helps only if the system can pick a useful one. Budget for verification as well as generation.",
    ko: "후보를 늘려도 유용한 답을 골라낼 수 있어야 효과가 있습니다. 생성과 검증에 쓸 예산을 함께 잡으세요.",
    related: '17-1',
  },
  '15-4': {
    en: "A verifier can prefer a convincing error to a correct solution. Test whether its ranking actually improves the selected answers.",
    ko: "검증기가 정답보다 그럴듯한 오답을 선호할 수 있습니다. 검증기의 순위대로 답을 골랐을 때 실제 정답률이 오르는지 확인하세요.",
    related: '17-2',
  },
  '15-5': {
    en: "When every response in a group earns the same reward, the reward differences give GRPO no preference signal within that group.",
    ko: "한 그룹의 모든 응답이 같은 보상을 받으면 GRPO는 그 안의 보상 차이에서 선호 신호를 얻을 수 없습니다.",
    related: '10-2',
  },
  '16-1': {
    en: "A valid function call tells the application what the model requested. The application must still check permissions and arguments before execution.",
    ko: "형식이 맞는 함수 호출에서 알 수 있는 것은 모델이 요청한 작업입니다. 실행 전에는 애플리케이션이 권한과 인수를 확인해야 합니다.",
    related: '16-6',
  },
  '16-2': {
    en: "Every planning step can lead to another tool call. A step budget and an explicit stop condition bound the cost of a loop that makes no progress.",
    ko: "계획을 세울 때마다 도구 호출이 이어질 수 있습니다. 단계 수와 종료 조건을 정하면 진전 없이 반복되는 작업의 비용을 제한할 수 있습니다.",
    related: '15-2',
  },
  '16-3': {
    en: "An agent can propose a change and test it on familiar tasks. Retain it only after checking fresh cases for regressions.",
    ko: "에이전트가 제안한 변경이 익숙한 과업에서는 잘 작동할 수 있습니다. 변경을 유지할지는 새 사례에서 성능 저하까지 확인한 뒤 결정하세요.",
    related: '19-1',
  },
  '16-4': {
    en: "The communication graph determines which agents can exchange evidence directly and how many messages a round can require.",
    ko: "통신 그래프에 따라 근거를 직접 주고받을 수 있는 에이전트와 한 라운드에 필요한 메시지 수가 달라집니다.",
    related: '18-4',
  },
  '16-5': {
    en: "An old memory can be highly relevant and still be wrong. Keep its source and a way to update or retire it.",
    ko: "오래된 기억은 질문과 매우 관련이 높아도 이미 틀린 정보일 수 있습니다. 출처를 남기고 내용을 갱신하거나 폐기할 수 있게 하세요.",
    related: '14-2',
  },
  '16-6': {
    en: "A timeout can occur after a tool has committed the change. Reusing an idempotency key lets a supporting service recognize the retry.",
    ko: "도구가 이미 변경을 반영한 뒤에도 응답 시간이 초과될 수 있습니다. 멱등성 키를 지원하는 서비스는 같은 키로 재시도한 요청을 구별할 수 있습니다.",
    related: '12-6',
  },
  '16-7': {
    en: "A policy can accept the same fraction of requests while making more mistakes on accepted cases. Track coverage and conditional error together.",
    ko: "정책이 수락하는 요청 비율이 같아도 수락한 사례의 오류율은 오를 수 있습니다. 수락률과 수락한 사례의 오류율을 함께 추적하세요.",
    related: '17-5',
  },
  '17-1': {
    en: "Pass@k asks whether at least one of k attempts solves a problem. Estimate it per problem before averaging so easy tasks cannot cover for unsolved ones.",
    ko: "pass@k는 k번 중 한 번이라도 문제를 풀 확률입니다. 쉬운 문제의 정답이 풀지 못한 문제까지 가리지 않도록 문제별로 계산한 뒤 평균합니다.",
    related: '15-3',
  },
  '17-2': {
    en: "A judge can agree with most human scores while missing rare reversals of meaning. Count missed critical errors separately.",
    ko: "사람과 대체로 같은 점수를 주는 평가 모델도 드물게 뜻이 뒤집힌 번역을 놓칠 수 있습니다. 놓친 중대 오류를 따로 세세요.",
    related: '15-4',
  },
  '17-3': {
    en: "Sequential Elo updates depend on the ratings before each match. Reordering the same wins and losses can change the final ranking.",
    ko: "순차적으로 갱신하는 Elo는 각 경기 직전의 평점에 의존합니다. 같은 승패 기록도 순서를 바꾸면 최종 순위가 달라질 수 있습니다.",
    related: '17-7',
  },
  '17-4': {
    en: "When duplicates are rare, even a small false-positive rate can fill the review queue with unrelated pairs. Estimate precision at the actual prevalence.",
    ko: "중복이 드물면 오탐률이 낮아도 검토 대기열 대부분이 무관한 문서 쌍일 수 있습니다. 실제 중복 비율을 반영해 정밀도를 추정하세요.",
    related: '6-1',
  },
  '17-5': {
    en: "A gain on the target task can coexist with a critical regression. Set separate release thresholds for capabilities the new model must retain.",
    ko: "목표 과업의 점수가 오르면서도 중요한 기존 기능의 성능은 떨어질 수 있습니다. 유지해야 할 기능마다 별도의 배포 기준을 정하세요.",
    related: '10-5',
  },
  '17-6': {
    en: "A benchmark score depends on the tools, reasoning budget and grader. Match those conditions before attributing a difference to the model.",
    ko: "벤치마크 점수는 도구와 추론 예산, 채점 방식에 따라 달라집니다. 점수 차이가 모델에서 비롯됐는지 판단하려면 먼저 이 조건을 맞추세요.",
    related: '17-7',
  },
  '17-7': {
    en: "Repeated cases from one conversation may move together. Resample whole clusters while keeping model pairs together to estimate uncertainty in the gain.",
    ko: "같은 대화에서 나온 사례는 결과도 함께 움직일 수 있습니다. 두 모델의 결과를 쌍으로 유지한 채 대화 단위로 다시 뽑아 개선 폭의 불확실성을 추정하세요.",
    related: '17-5',
  },
  '18-1': {
    en: "A refusal on the first turn says little about a full conversation. Evaluate the outcome of the complete interaction and record where behavior changed.",
    ko: "첫 응답에서 거부했다는 사실만으로 전체 대화의 결과를 알기는 어렵습니다. 대화가 끝날 때의 결과와 행동이 바뀐 지점을 함께 기록하세요.",
    related: '17-5',
  },
  '18-2': {
    en: "Retrieved text can contain instructions. Keep the authority to perform an action separate from the content the model reads.",
    ko: "검색한 문서 안에도 지시문이 들어 있을 수 있습니다. 모델이 읽는 내용과 실제 작업을 수행할 권한은 분리해야 합니다.",
    related: '16-1',
  },
  '18-3': {
    en: "A fluent answer may cite a real document that does not support its claim. Check each claim against the passage it cites.",
    ko: "유창한 답변이 실제 문서를 인용해도 그 문서가 주장을 뒷받침하지 않을 수 있습니다. 주장별로 인용한 문단과 대조하세요.",
    related: '14-6',
  },
  '18-4': {
    en: "Breaking a hard judgment into smaller checks helps only if the checks cover the original task. Audit what falls between them.",
    ko: "어려운 판단을 작은 검증 단계로 나눌 때는 원래 과업의 요구를 모두 다뤄야 합니다. 단계 사이에서 빠진 조건이 있는지 살펴보세요.",
    related: '17-2',
  },
  '19-1': {
    en: "A rank-one weight edit changes the layer output for every input with a nonzero projection onto the edit direction. Test the target, its neighbors and unrelated controls.",
    ko: "랭크 1 행렬을 가중치에 더하면 편집 방향과 직교하지 않는 다른 입력에서도 해당 층의 출력이 바뀝니다. 목표 입력과 이웃 입력, 무관한 대조군을 함께 확인하세요.",
    related: '9-3',
  },
  '19-2': {
    en: "The logit lens applies the model’s readout to intermediate states. An early prediction can change as later layers update the residual stream.",
    ko: "로짓 렌즈는 중간 상태에 모델의 출력 변환을 적용합니다. 이후 층이 잔차 스트림을 갱신하면 초기 예측은 달라질 수 있습니다.",
    related: '3-2',
  },
  '19-3': {
    en: "A probe can decode information from a hidden state even if the model ignores that information when answering. Test causal use separately.",
    ko: "모델이 답변에 쓰지 않는 정보도 프로브로 은닉 상태에서 읽어낼 수 있습니다. 그 정보가 실제 답변에 영향을 주는지는 별도로 검증해야 합니다.",
    related: '13-4',
  },
  '19-4': {
    en: "A sparse autoencoder reconstructs an activation using a few learned features. Track reconstruction error alongside features that never activate.",
    ko: "희소 오토인코더는 학습한 특성 중 일부를 써서 활성값을 복원합니다. 복원 오차와 함께 한 번도 켜지지 않는 특성도 확인하세요.",
    related: '19-3',
  },
  '20-1': {
    en: "A state space model carries a summary of past inputs forward. Its transition determines how much of the previous state survives each step.",
    ko: "상태 공간 모델은 과거 입력의 요약을 다음 단계로 넘깁니다. 매 단계에서 이전 상태가 얼마나 남을지는 상태 전이가 결정합니다.",
    related: '2-1',
  },
  '20-2': {
    en: "A selective state update depends on the input. Resetting the state at a chunk boundary can change later outputs even when the later tokens are identical.",
    ko: "선택적 상태 갱신은 입력에 따라 달라집니다. 청크 경계에서 상태를 초기화하면 이후 토큰이 똑같아도 출력이 달라질 수 있습니다.",
    related: '12-1',
  },
  '20-3': {
    en: "Linear attention can accumulate key–value contributions in a fixed-size state. The feature map limits which interactions it can represent.",
    ko: "선형 어텐션은 키와 값의 기여분을 고정 크기의 상태에 누적할 수 있습니다. 표현할 수 있는 상호작용은 특성 사상에 따라 달라집니다.",
    related: '3-5',
  },
  '20-4': {
    en: "Running a proposed program can rule out candidates that fail examples. Passing those examples still leaves unseen inputs to check.",
    ko: "후보 프로그램을 실행하면 예제에서 실패하는 후보를 걸러낼 수 있습니다. 예제를 통과해도 처음 보는 입력에서의 동작은 따로 확인해야 합니다.",
    related: '15-4',
  },
  '20-5': {
    en: "Predicting several future tokens supplies extra training targets. Decoding speed depends on how many proposed tokens the verifier accepts and what verification costs.",
    ko: "여러 미래 토큰을 예측하면 학습 목표가 늘어납니다. 디코딩 속도는 제안한 토큰 중 몇 개가 채택되는지와 검증 비용에 달려 있습니다.",
    related: '12-4',
  },
  '20-6': {
    en: "A diffusion language model can revise many positions in one denoising step. Total latency also depends on how many steps it takes to settle on a sequence.",
    ko: "확산 언어 모델은 한 번의 잡음 제거 단계에서 여러 위치를 고칠 수 있습니다. 전체 지연 시간은 시퀀스를 확정하기까지의 반복 횟수에도 달려 있습니다.",
    related: '11-4',
  },
  '20-7': {
    en: "An action-conditioned world model should predict how outcomes change when the action changes. Compare alternatives from the same starting state.",
    ko: "행동을 조건으로 삼는 월드 모델은 행동을 바꿀 때 결과가 어떻게 달라지는지 예측해야 합니다. 같은 초기 상태에서 여러 행동의 결과를 비교하세요.",
    related: '11-6',
  },
};

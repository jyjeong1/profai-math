// 확률과 통계 (probstat) 과목 설정
const SUBJECT_CONFIG = {
  id: 'probstat',
  title: '확률과 통계',
  color: '#a855f7',
  icon: '🎲'
};

const ALL_TYPES = ['permutation','combination','repeated','binomial','prob_basic','cond_prob','discrete_dist','normal_dist','estimation','killer'];

function getPrompts() { return {
  permutation: `한국 수능 수학 확률과통계 영역의 순열 문제를 1개 생성하세요.
${getDifficultyPrompt('permutation')}
★ 규칙:
- 서로 다른 n개에서 r개를 선택하여 나열하는 문제
- 계산이 정확해야 함
- KaTeX 수식 사용: $, $$, \\frac, \\binom, _nP_r 등
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"permutation","type":"순열","problem":"문제 본문 (KaTeX 수식 포함)","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스(choice) 또는 정수(short),"explanation":"풀이 (KaTeX 수식 포함)"}`,

  combination: `한국 수능 수학 확률과통계 영역의 조합 문제를 1개 생성하세요.
${getDifficultyPrompt('combination')}
★ 규칙:
- 서로 다른 n개에서 r개를 선택하는 문제
- 조건이 있는 조합 문제 (특정 원소 포함/제외 등)
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"combination","type":"조합","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  repeated: `한국 수능 수학 확률과통계 영역의 중복순열 또는 중복조합 문제를 1개 생성하세요.
${getDifficultyPrompt('repeated')}
★ 규칙:
- 중복을 허용하여 선택/나열하는 문제
- $_n\\Pi_r$ 또는 $_nH_r$ 활용
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"repeated","type":"중복순열·조합","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  binomial: `한국 수능 수학 확률과통계 영역의 이항정리 문제를 1개 생성하세요.
${getDifficultyPrompt('binomial')}
★ 규칙:
- $(a+b)^n$ 전개에서 특정 항의 계수, 이항계수의 성질 활용
- KaTeX 수식 사용: \\binom{n}{r}, $(x+y)^n$ 등
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"binomial","type":"이항정리","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  prob_basic: `한국 수능 수학 확률과통계 영역의 확률 덧셈/곱셈 문제를 1개 생성하세요.
${getDifficultyPrompt('prob_basic')}
★ 규칙:
- 확률의 덧셈정리, 곱셈정리, 여사건, 배반사건 활용
- $P(A \\cup B)$, $P(A \\cap B)$, $P(A^c)$ 등
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"prob_basic","type":"확률 덧셈·곱셈","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  cond_prob: `한국 수능 수학 확률과통계 영역의 조건부 확률 문제를 1개 생성하세요.
${getDifficultyPrompt('cond_prob')}
★ 규칙:
- 조건부 확률 $P(B|A) = \\frac{P(A \\cap B)}{P(A)}$
- 베이즈 정리 활용 가능
- 표 또는 트리 다이어그램으로 풀 수 있는 문제
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"cond_prob","type":"조건부 확률","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  discrete_dist: `한국 수능 수학 확률과통계 영역의 이산확률분포 문제를 1개 생성하세요.
${getDifficultyPrompt('discrete_dist')}
★ 규칙:
- 확률변수 X의 확률분포표, 기댓값 $E(X)$, 분산 $V(X)$, 표준편차 $\\sigma(X)$
- 이항분포 $B(n,p)$: $E(X)=np$, $V(X)=npq$
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"discrete_dist","type":"이산확률분포","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  normal_dist: `한국 수능 수학 확률과통계 영역의 정규분포 문제를 1개 생성하세요.
${getDifficultyPrompt('normal_dist')}
★ 규칙:
- 정규분포 $N(m, \\sigma^2)$와 표준정규분포 $N(0,1)$
- 표준화: $Z = \\frac{X-m}{\\sigma}$
- 표준정규분포표 활용 ($P(0 \\leq Z \\leq z)$ 값 제시)
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"normal_dist","type":"정규분포","problem":"문제 본문 (표준정규분포표 값 포함)","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  estimation: `한국 수능 수학 확률과통계 영역의 통계적 추정 문제를 1개 생성하세요.
${getDifficultyPrompt('estimation')}
★ 규칙:
- 모평균의 추정, 신뢰구간, 표본평균의 분포
- $\\bar{X} \\sim N(m, \\frac{\\sigma^2}{n})$
- 신뢰도 95%, 99% 등 활용
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"estimation","type":"통계적 추정","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  killer: `한국 수능 수학 확률과통계 영역의 고난도 복합 문제를 1개 생성하세요.
${getDifficultyPrompt('killer')}
★ 규칙:
- 여러 개념이 복합적으로 출제 (순열+확률, 조합+분포 등)
- 수능 29~30번 수준의 킬러 문항
- 다단계 풀이가 필요
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"killer","type":"복합 킬러","problem":"문제 본문","answerType":"short","choices":null,"answer":정수,"explanation":"풀이 (단계별)"}`,
};
}


const TYPE_NAMES = {
  permutation: '순열', combination: '조합',
  repeated: '중복순열·조합', binomial: '이항정리',
  prob_basic: '확률 덧셈·곱셈', cond_prob: '조건부 확률',
  discrete_dist: '이산확률분포', normal_dist: '정규분포',
  estimation: '통계적 추정', killer: '복합 킬러'
};

const TYPE_INSTRUCTIONS = {
  permutation: '다음 순열 문제를 풀어보세요.',
  combination: '다음 조합 문제를 풀어보세요.',
  repeated: '다음 중복순열/중복조합 문제를 풀어보세요.',
  binomial: '다음 이항정리 문제를 풀어보세요.',
  prob_basic: '다음 확률 문제를 풀어보세요.',
  cond_prob: '다음 조건부 확률 문제를 풀어보세요.',
  discrete_dist: '다음 확률분포 문제를 풀어보세요.',
  normal_dist: '다음 정규분포 문제를 풀어보세요.',
  estimation: '다음 통계적 추정 문제를 풀어보세요.',
  killer: '다음 고난도 문제를 풀어보세요.'
};

// 수열 (sequence) 과목 설정
const SUBJECT_CONFIG = {
  id: 'sequence',
  title: '수열',
  color: '#10b981',
  icon: '📈'
};

const ALL_TYPES = ['arith_seq','geom_seq','seq_sum','recurrence','math_induction','sigma','series_conv','partial_sum','seq_applied','killer'];

function getPrompts() { return {
  arith_seq: `한국 수능 수학 수열 영역의 등차수열 문제를 1개 생성하세요.
${getDifficultyPrompt('arith_seq')}
★ 규칙:
- 등차수열의 일반항 $a_n = a_1 + (n-1)d$
- 공차 구하기, 특정 항 구하기, 조건을 만족하는 항 찾기
- 등차중항: $b = \\frac{a+c}{2}$
- KaTeX 수식 사용: $, $$, \\frac, a_n 등
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"arith_seq","type":"등차수열","problem":"문제 본문 (KaTeX 수식 포함)","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스(choice) 또는 정수(short),"explanation":"풀이 (KaTeX 수식 포함)"}`,

  geom_seq: `한국 수능 수학 수열 영역의 등비수열 문제를 1개 생성하세요.
${getDifficultyPrompt('geom_seq')}
★ 규칙:
- 등비수열의 일반항 $a_n = a_1 \\cdot r^{n-1}$
- 공비 구하기, 특정 항 구하기
- 등비중항: $b^2 = ac$
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"geom_seq","type":"등비수열","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  seq_sum: `한국 수능 수학 수열 영역의 수열의 합 문제를 1개 생성하세요.
${getDifficultyPrompt('seq_sum')}
★ 규칙:
- 등차급수: $S_n = \\frac{n(a_1 + a_n)}{2}$
- 등비급수: $S_n = \\frac{a_1(r^n - 1)}{r - 1}$
- 급수의 합 계산
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"seq_sum","type":"수열의 합","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  recurrence: `한국 수능 수학 수열 영역의 점화식 문제를 1개 생성하세요.
${getDifficultyPrompt('recurrence')}
★ 규칙:
- $a_{n+1} = f(a_n)$ 형태의 점화 관계
- 점화식으로 일반항 구하기
- 계차수열, 등비형 점화식
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"recurrence","type":"점화식","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  math_induction: `한국 수능 수학 수열 영역의 수학적 귀납법 문제를 1개 생성하세요.
${getDifficultyPrompt('math_induction')}
★ 규칙:
- 수학적 귀납법의 단계: (i) n=1 확인, (ii) n=k 가정 → n=k+1 증명
- 등식/부등식 증명
- 귀납법 과정에서 빈칸 채우기
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"math_induction","type":"수학적 귀납법","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  sigma: `한국 수능 수학 수열 영역의 시그마 계산 문제를 1개 생성하세요.
${getDifficultyPrompt('sigma')}
★ 규칙:
- $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$, $\\sum_{k=1}^{n} k^2$, $\\sum_{k=1}^{n} k^3$
- 시그마 기호의 성질 활용
- 복잡한 시그마 식의 계산
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"sigma","type":"시그마 계산","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  series_conv: `한국 수능 수학 수열 영역의 급수의 수렴 문제를 1개 생성하세요.
${getDifficultyPrompt('series_conv')}
★ 규칙:
- 무한급수의 수렴/발산 판정
- 무한등비급수: $|r| < 1$일 때 $\\sum_{n=1}^{\\infty} ar^{n-1} = \\frac{a}{1-r}$
- 수렴 조건과 급수의 합 계산
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"series_conv","type":"급수의 수렴","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  partial_sum: `한국 수능 수학 수열 영역의 부분합과 일반항 문제를 1개 생성하세요.
${getDifficultyPrompt('partial_sum')}
★ 규칙:
- $a_n = S_n - S_{n-1}$ (단, $n \\geq 2$), $a_1 = S_1$
- 부분합 $S_n$이 주어졌을 때 일반항 $a_n$ 구하기
- $S_n$과 $a_n$의 관계 활용
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"partial_sum","type":"부분합과 일반항","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  seq_applied: `한국 수능 수학 수열 영역의 수열 응용 문제를 1개 생성하세요.
${getDifficultyPrompt('seq_applied')}
★ 규칙:
- 규칙성 찾기, 수열의 패턴 분석
- 실생활 상황에서 수열 모델링
- 도형에서의 수열 (정삼각형 개수, 둘레, 넓이 패턴 등)
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"seq_applied","type":"수열 응용","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  killer: `한국 수능 수학 수열 영역의 고난도 복합 문제를 1개 생성하세요.
${getDifficultyPrompt('killer')}
★ 규칙:
- 여러 개념이 복합적으로 출제 (점화식+급수, 귀납법+부분합 등)
- 수능 29~30번 수준의 킬러 문항
- 다단계 풀이가 필요
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"killer","type":"복합 킬러","problem":"문제 본문","answerType":"short","choices":null,"answer":정수,"explanation":"풀이 (단계별)"}`,
};
}


const TYPE_NAMES = {
  arith_seq:'등차수열', geom_seq:'등비수열', seq_sum:'수열의 합',
  recurrence:'점화식', math_induction:'수학적 귀납법', sigma:'시그마 계산',
  series_conv:'급수의 수렴', partial_sum:'부분합과 일반항', seq_applied:'수열 응용', killer:'복합 킬러'
};

const TYPE_INSTRUCTIONS = {
  arith_seq:'다음 등차수열 문제를 풀어보세요.', geom_seq:'다음 등비수열 문제를 풀어보세요.',
  seq_sum:'다음 수열의 합 문제를 풀어보세요.', recurrence:'다음 점화식 문제를 풀어보세요.',
  math_induction:'다음 수학적 귀납법 문제를 풀어보세요.', sigma:'다음 시그마 계산 문제를 풀어보세요.',
  series_conv:'다음 급수의 수렴 문제를 풀어보세요.', partial_sum:'다음 부분합과 일반항 문제를 풀어보세요.',
  seq_applied:'다음 수열 응용 문제를 풀어보세요.', killer:'다음 고난도 문제를 풀어보세요.'
};

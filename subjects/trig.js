// 삼각함수 (trig) 과목 설정
const SUBJECT_CONFIG = {
  id: 'trig',
  title: '삼각함수',
  color: '#f97316',
  icon: '🔺'
};

const ALL_TYPES = ['basic_trig','graph_period','addition_formula','double_angle','synthesis','equation','sine_cosine_law'];

function getPrompts() { return {
  basic_trig: `한국 수능 수학 삼각함수 영역의 기본 문제를 1개 생성하세요.
${getDifficultyPrompt('basic_trig')}
★ 규칙:
- 삼각함수의 정의, 삼각비, 특수각, 호도법, 부채꼴
- $\\sin^2\\theta + \\cos^2\\theta = 1$ 등 기본 항등식
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"basic_trig","type":"삼각함수 기본","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  graph_period: `한국 수능 수학 삼각함수 그래프·주기 문제를 1개 생성하세요.
${getDifficultyPrompt('graph_period')}
★ 규칙:
- $y = a\\sin(bx+c)+d$의 진폭, 주기, 위상이동, 최댓값·최솟값
- 삼각함수 그래프의 대칭, 이동
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"graph_period","type":"그래프·주기","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  addition_formula: `한국 수능 수학 삼각함수 덧셈정리 문제를 1개 생성하세요.
${getDifficultyPrompt('addition_formula')}
★ 규칙:
- $\\sin(\\alpha \\pm \\beta)$, $\\cos(\\alpha \\pm \\beta)$, $\\tan(\\alpha \\pm \\beta)$
- 두 각의 삼각함수 값으로 합·차의 값 계산
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"addition_formula","type":"덧셈정리","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  double_angle: `한국 수능 수학 삼각함수 배각·반각 문제를 1개 생성하세요.
${getDifficultyPrompt('double_angle')}
★ 규칙:
- $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$, $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$
- 반각 공식, 3배각 활용
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"double_angle","type":"배각·반각","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  synthesis: `한국 수능 수학 삼각함수 합성 문제를 1개 생성하세요.
${getDifficultyPrompt('synthesis')}
★ 규칙:
- $a\\sin\\theta + b\\cos\\theta = \\sqrt{a^2+b^2}\\sin(\\theta+\\phi)$
- 합차 공식, 곱→합 변환
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"synthesis","type":"삼각함수 합성","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  equation: `한국 수능 수학 삼각방정식·부등식 문제를 1개 생성하세요.
${getDifficultyPrompt('equation')}
★ 규칙:
- 삼각방정식의 해 구하기, 삼각부등식
- 단위원 활용, 그래프 활용
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"equation","type":"삼각방정식","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  sine_cosine_law: `한국 수능 수학 사인법칙·코사인법칙 문제를 1개 생성하세요.
${getDifficultyPrompt('sine_cosine_law')}
★ 규칙:
- $\\frac{a}{\\sin A} = 2R$, $a^2 = b^2 + c^2 - 2bc\\cos A$
- 삼각형의 변·각·넓이 관계
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"sine_cosine_law","type":"사인·코사인법칙","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,
};
}


const TYPE_NAMES = {
  basic_trig:'삼각함수 기본', graph_period:'그래프·주기', addition_formula:'덧셈정리',
  double_angle:'배각·반각', synthesis:'삼각함수 합성', equation:'삼각방정식',
  sine_cosine_law:'사인·코사인법칙'
};

const TYPE_INSTRUCTIONS = {
  basic_trig:'다음 삼각함수 기본 문제를 풀어보세요.', graph_period:'다음 그래프·주기 문제를 풀어보세요.',
  addition_formula:'다음 덧셈정리 문제를 풀어보세요.', double_angle:'다음 배각·반각 문제를 풀어보세요.',
  synthesis:'다음 삼각함수 합성 문제를 풀어보세요.', equation:'다음 삼각방정식 문제를 풀어보세요.',
  sine_cosine_law:'다음 사인·코사인법칙 문제를 풀어보세요.'
};

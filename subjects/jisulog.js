// 지수와 로그 (jisulog) 과목 설정
const SUBJECT_CONFIG = {
  id: 'jisulog',
  title: '지수와 로그',
  color: '#06b6d4',
  icon: '🔢'
};

const ALL_TYPES = ['exp_basic','log_basic','exp_func','log_func','exp_eq','log_eq','exp_log_calc','exp_log_app','common_log','killer'];

function getPrompts() { return {
  exp_basic: `한국 수능 수학 지수와 로그 영역의 지수법칙 문제를 1개 생성하세요.
${getDifficultyPrompt('exp_basic')}
★ 규칙:
- 거듭제곱: $a^m \\cdot a^n = a^{m+n}$, $(a^m)^n = a^{mn}$
- 거듭제곱근: $a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$
- 지수 확장: $a^0 = 1$, $a^{-n} = \\frac{1}{a^n}$
- KaTeX 수식 사용: $, $$, \\frac, a^n 등
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"exp_basic","type":"지수법칙","problem":"문제 본문 (KaTeX 수식 포함)","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스(choice) 또는 정수(short),"explanation":"풀이 (KaTeX 수식 포함)"}`,

  log_basic: `한국 수능 수학 지수와 로그 영역의 로그 기본 문제를 1개 생성하세요.
${getDifficultyPrompt('log_basic')}
★ 규칙:
- 로그 정의: $\\log_a b = c \\Leftrightarrow a^c = b$
- 로그 성질: $\\log_a (MN) = \\log_a M + \\log_a N$
- $\\log_a \\frac{M}{N} = \\log_a M - \\log_a N$, $\\log_a M^k = k \\log_a M$
- 밑변환: $\\log_a b = \\frac{\\log_c b}{\\log_c a}$
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"log_basic","type":"로그 기본","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  exp_func: `한국 수능 수학 지수와 로그 영역의 지수함수 문제를 1개 생성하세요.
${getDifficultyPrompt('exp_func')}
★ 규칙:
- 지수함수 $y = a^x$ ($a > 0, a \\neq 1$)의 그래프
- $a > 1$: 증가, $0 < a < 1$: 감소
- 지수함수의 평행이동, 대칭이동
- 그래프의 점근선, 지나는 점
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"exp_func","type":"지수함수","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  log_func: `한국 수능 수학 지수와 로그 영역의 로그함수 문제를 1개 생성하세요.
${getDifficultyPrompt('log_func')}
★ 규칙:
- 로그함수 $y = \\log_a x$ ($a > 0, a \\neq 1$)의 그래프
- 지수함수의 역함수 관계
- 정의역, 치역, 점근선
- 로그함수의 평행이동, 대칭이동
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"log_func","type":"로그함수","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  exp_eq: `한국 수능 수학 지수와 로그 영역의 지수방정식/부등식 문제를 1개 생성하세요.
${getDifficultyPrompt('exp_eq')}
★ 규칙:
- 밑 통일 후 지수 비교: $a^{f(x)} = a^{g(x)} \\Rightarrow f(x) = g(x)$
- 치환을 이용한 풀이: $t = a^x$로 치환
- 지수부등식: 밑에 따라 부등호 방향 주의
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"exp_eq","type":"지수방정식","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  log_eq: `한국 수능 수학 지수와 로그 영역의 로그방정식/부등식 문제를 1개 생성하세요.
${getDifficultyPrompt('log_eq')}
★ 규칙:
- $\\log_a f(x) = \\log_a g(x) \\Rightarrow f(x) = g(x)$ (진수조건 확인)
- 치환을 이용한 풀이: $t = \\log_a x$
- 로그부등식: 밑에 따라 부등호 방향 주의
- 진수조건: $f(x) > 0$ 반드시 확인
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"log_eq","type":"로그방정식","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  exp_log_calc: `한국 수능 수학 지수와 로그 영역의 지수로그 복합 계산 문제를 1개 생성하세요.
${getDifficultyPrompt('exp_log_calc')}
★ 규칙:
- 지수와 로그가 혼합된 식의 값 계산
- $a^{\\log_a x} = x$ 활용
- 지수법칙과 로그성질 복합 적용
- 복잡한 식의 간소화
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"exp_log_calc","type":"지수로그 계산","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  exp_log_app: `한국 수능 수학 지수와 로그 영역의 지수로그 응용 문제를 1개 생성하세요.
${getDifficultyPrompt('exp_log_app')}
★ 규칙:
- 지수적 성장/감소 모델: 인구, 반감기, 복리
- $N(t) = N_0 \\cdot a^t$ 형태
- 로그를 이용한 시간 역산
- 실생활 맥락 문제
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"exp_log_app","type":"지수로그 응용","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  common_log: `한국 수능 수학 지수와 로그 영역의 상용로그 문제를 1개 생성하세요.
${getDifficultyPrompt('common_log')}
★ 규칙:
- 상용로그 $\\log_{10} x = \\log x$
- 자릿수: $n$자리 수 ↔ $n-1 \\leq \\log N < n$
- 정수부분(지표)과 소수부분(가수)
- $\\log 2 = 0.3010$, $\\log 3 = 0.4771$ 활용
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"common_log","type":"상용로그","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  killer: `한국 수능 수학 지수와 로그 영역의 고난도 복합 문제를 1개 생성하세요.
${getDifficultyPrompt('killer')}
★ 규칙:
- 여러 개념이 복합적으로 출제 (지수함수+로그방정식, 상용로그+지수부등식 등)
- 수능 29~30번 수준의 킬러 문항
- 다단계 풀이가 필요
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"killer","type":"복합 킬러","problem":"문제 본문","answerType":"short","choices":null,"answer":정수,"explanation":"풀이 (단계별)"}`,
};
}


const TYPE_NAMES = {
  exp_basic:'지수법칙', log_basic:'로그 기본', exp_func:'지수함수',
  log_func:'로그함수', exp_eq:'지수방정식', log_eq:'로그방정식',
  exp_log_calc:'지수로그 계산', exp_log_app:'지수로그 응용',
  common_log:'상용로그', killer:'복합 킬러'
};

const TYPE_INSTRUCTIONS = {
  exp_basic:'다음 지수법칙 문제를 풀어보세요.', log_basic:'다음 로그 기본 문제를 풀어보세요.',
  exp_func:'다음 지수함수 문제를 풀어보세요.', log_func:'다음 로그함수 문제를 풀어보세요.',
  exp_eq:'다음 지수방정식 문제를 풀어보세요.', log_eq:'다음 로그방정식 문제를 풀어보세요.',
  exp_log_calc:'다음 지수로그 계산 문제를 풀어보세요.', exp_log_app:'다음 지수로그 응용 문제를 풀어보세요.',
  common_log:'다음 상용로그 문제를 풀어보세요.', killer:'다음 고난도 문제를 풀어보세요.'
};

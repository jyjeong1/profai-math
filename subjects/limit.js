// 극한과 연속 (limit) 과목 설정
const SUBJECT_CONFIG = {
  id: 'limit',
  title: '극한과 연속',
  color: '#10b981',
  icon: '∞'
};

const ALL_TYPES = ['limit_basic','limit_calc','indeterminate','limit_infinity','trig_limit','continuity','continuity_prop','coeff_determine','limit_applied','killer'];

function getPrompts() { return {
  limit_basic: `한국 수능 수학 함수의 극한과 연속 영역의 극한 기본 문제를 1개 생성하세요.
${getDifficultyPrompt('limit_basic')}
★ 규칙:
- 함수의 극한의 정의: $\\lim_{x \\to a} f(x) = L$
- 좌극한, 우극한: $\\lim_{x \\to a^-} f(x)$, $\\lim_{x \\to a^+} f(x)$
- 극한의 존재 조건: 좌극한 = 우극한
- KaTeX 수식 사용: $, $$, \\lim, \\frac 등
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"limit_basic","type":"극한 기본","problem":"문제 본문 (KaTeX 수식 포함)","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스(choice) 또는 정수(short),"explanation":"풀이 (KaTeX 수식 포함)"}`,

  limit_calc: `한국 수능 수학 함수의 극한과 연속 영역의 극한값 계산 문제를 1개 생성하세요.
${getDifficultyPrompt('limit_calc')}
★ 규칙:
- 극한값 계산: 대입, 인수분해, 유리화
- 극한의 성질: $\\lim_{x \\to a}[f(x) \\pm g(x)]$, $\\lim_{x \\to a}[f(x) \\cdot g(x)]$
- 다항함수, 분수함수의 극한값 계산
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"limit_calc","type":"극한값 계산","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  indeterminate: `한국 수능 수학 함수의 극한과 연속 영역의 부정형 문제를 1개 생성하세요.
${getDifficultyPrompt('indeterminate')}
★ 규칙:
- $\\frac{0}{0}$ 꼴 부정형: 인수분해, 유리화로 해결
- $\\frac{\\infty}{\\infty}$ 꼴 부정형: 최고차항으로 나누기
- $0 \\cdot \\infty$, $\\infty - \\infty$ 등 부정형 변환
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"indeterminate","type":"부정형","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  limit_infinity: `한국 수능 수학 함수의 극한과 연속 영역의 무한대 극한 문제를 1개 생성하세요.
${getDifficultyPrompt('limit_infinity')}
★ 규칙:
- $\\lim_{x \\to \\infty} f(x)$ 형태의 극한
- 최고차항의 계수로 수렴값 결정
- $\\lim_{x \\to \\infty} \\frac{a_n x^n + \\cdots}{b_m x^m + \\cdots}$
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"limit_infinity","type":"무한대 극한","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  trig_limit: `한국 수능 수학 함수의 극한과 연속 영역의 삼각함수 극한 문제를 1개 생성하세요.
${getDifficultyPrompt('trig_limit')}
★ 규칙:
- $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$
- $\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1$
- 삼각함수 극한의 다양한 변형
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"trig_limit","type":"삼각함수 극한","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  continuity: `한국 수능 수학 함수의 극한과 연속 영역의 함수의 연속 문제를 1개 생성하세요.
${getDifficultyPrompt('continuity')}
★ 규칙:
- 연속의 정의: (i) $f(a)$ 존재, (ii) $\\lim_{x \\to a} f(x)$ 존재, (iii) $\\lim_{x \\to a} f(x) = f(a)$
- 연속/불연속 판정
- 구간에서의 연속
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"continuity","type":"함수의 연속","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  continuity_prop: `한국 수능 수학 함수의 극한과 연속 영역의 연속함수 성질 문제를 1개 생성하세요.
${getDifficultyPrompt('continuity_prop')}
★ 규칙:
- 중간값 정리: 연속함수 $f$에서 $f(a) \\cdot f(b) < 0$이면 근이 존재
- 최대·최소 정리
- 연속함수의 합, 곱, 합성함수의 연속성
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"continuity_prop","type":"연속함수 성질","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  coeff_determine: `한국 수능 수학 함수의 극한과 연속 영역의 미정계수 결정 문제를 1개 생성하세요.
${getDifficultyPrompt('coeff_determine')}
★ 규칙:
- 극한이 존재하기 위한 미정계수 $a, b$ 결정
- 연속이 되기 위한 상수 결정
- $\\lim_{x \\to a} \\frac{f(x)}{g(x)}$에서 $\\frac{0}{0}$ 꼴 조건 활용
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"coeff_determine","type":"미정계수 결정","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  limit_applied: `한국 수능 수학 함수의 극한과 연속 영역의 극한 활용 문제를 1개 생성하세요.
${getDifficultyPrompt('limit_applied')}
★ 규칙:
- 극한을 활용한 함수의 성질 분석
- 그래프와 극한의 관계
- 실생활 상황에서의 극한 모델링
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"limit_applied","type":"극한 활용","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  killer: `한국 수능 수학 함수의 극한과 연속 영역의 고난도 복합 문제를 1개 생성하세요.
${getDifficultyPrompt('killer')}
★ 규칙:
- 여러 개념이 복합적으로 출제 (부정형+연속, 삼각극한+미정계수 등)
- 수능 29~30번 수준의 킬러 문항
- 다단계 풀이가 필요
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"killer","type":"복합 킬러","problem":"문제 본문","answerType":"short","choices":null,"answer":정수,"explanation":"풀이 (단계별)"}`,
};
}


const TYPE_NAMES = {
  limit_basic:'극한 기본', limit_calc:'극한값 계산', indeterminate:'부정형',
  limit_infinity:'무한대 극한', trig_limit:'삼각함수 극한', continuity:'함수의 연속',
  continuity_prop:'연속함수 성질', coeff_determine:'미정계수 결정', limit_applied:'극한 활용', killer:'복합 킬러'
};

const TYPE_INSTRUCTIONS = {
  limit_basic:'다음 극한 기본 문제를 풀어보세요.', limit_calc:'다음 극한값 계산 문제를 풀어보세요.',
  indeterminate:'다음 부정형 문제를 풀어보세요.', limit_infinity:'다음 무한대 극한 문제를 풀어보세요.',
  trig_limit:'다음 삼각함수 극한 문제를 풀어보세요.', continuity:'다음 함수의 연속 문제를 풀어보세요.',
  continuity_prop:'다음 연속함수 성질 문제를 풀어보세요.', coeff_determine:'다음 미정계수 결정 문제를 풀어보세요.',
  limit_applied:'다음 극한 활용 문제를 풀어보세요.', killer:'다음 고난도 문제를 풀어보세요.'
};

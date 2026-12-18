// 미분법 (diff) 과목 설정
const SUBJECT_CONFIG = {
  id: 'diff',
  title: '미분법',
  color: '#f97316',
  icon: '📐'
};

const ALL_TYPES = ['limit','continuity','derivative_coeff','derivative_func','tangent','increasing_decreasing','max_min','equation_ineq','velocity','killer'];

function getPrompts() { return {
  limit: `한국 수능 수학 미적분(미분법) 영역의 함수의 극한 문제를 1개 생성하세요.
${getDifficultyPrompt('limit')}
★ 규칙:
- $\\lim_{x \\to a} f(x)$, 부정형 극한, 극한의 성질 활용
- 다항함수·유리함수의 극한, $\\frac{0}{0}$ 꼴 처리
- KaTeX 수식 사용: $, $$, \\lim, \\frac 등
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"limit","type":"극한","problem":"문제 본문 (KaTeX 수식 포함)","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스(choice) 또는 정수(short),"explanation":"풀이 (KaTeX 수식 포함)"}`,

  continuity: `한국 수능 수학 미적분(미분법) 영역의 연속성 문제를 1개 생성하세요.
${getDifficultyPrompt('continuity')}
★ 규칙:
- 함수의 연속, 불연속 판정, 연속함수의 성질
- $\\lim_{x \\to a} f(x) = f(a)$ 조건 확인
- 미정계수 결정, 구간별 정의된 함수의 연속 조건
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"continuity","type":"연속성","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  derivative_coeff: `한국 수능 수학 미적분(미분법) 영역의 미분계수 문제를 1개 생성하세요.
${getDifficultyPrompt('derivative_coeff')}
★ 규칙:
- 미분계수의 정의: $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}$
- 미분계수를 이용한 극한 계산
- 미분가능성과 연속성의 관계
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"derivative_coeff","type":"미분계수","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  derivative_func: `한국 수능 수학 미적분(미분법) 영역의 도함수 문제를 1개 생성하세요.
${getDifficultyPrompt('derivative_func')}
★ 규칙:
- 다항함수의 미분: $(x^n)' = nx^{n-1}$
- 합·차·곱·몫의 미분법, 합성함수 미분
- $f'(x)$ 구하기, 특정 점에서의 도함수 값
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"derivative_func","type":"도함수","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  tangent: `한국 수능 수학 미적분(미분법) 영역의 접선의 방정식 문제를 1개 생성하세요.
${getDifficultyPrompt('tangent')}
★ 규칙:
- 곡선 $y=f(x)$ 위의 점 $(a, f(a))$에서의 접선: $y - f(a) = f'(a)(x - a)$
- 곡선 밖의 점에서 접선 구하기
- 두 곡선의 공통 접선
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"tangent","type":"접선","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  increasing_decreasing: `한국 수능 수학 미적분(미분법) 영역의 함수의 증가·감소 문제를 1개 생성하세요.
${getDifficultyPrompt('increasing_decreasing')}
★ 규칙:
- $f'(x) > 0$ 이면 증가, $f'(x) < 0$ 이면 감소
- 극대·극소 판정, 극값 구하기
- 삼차함수의 그래프 개형
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"increasing_decreasing","type":"함수증감","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  max_min: `한국 수능 수학 미적분(미분법) 영역의 최대·최소 문제를 1개 생성하세요.
${getDifficultyPrompt('max_min')}
★ 규칙:
- 닫힌 구간에서 연속함수의 최댓값·최솟값
- $f'(x)=0$인 점과 구간 양 끝점에서 비교
- 실생활 최적화 문제 (넓이, 부피 등)
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"max_min","type":"최대최소","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  equation_ineq: `한국 수능 수학 미적분(미분법) 영역의 방정식·부등식 문제를 1개 생성하세요.
${getDifficultyPrompt('equation_ineq')}
★ 규칙:
- 방정식의 실근의 개수: $f(x) = k$의 교점 분석
- 삼차방정식의 근의 분리
- 부등식의 증명 (미분 이용)
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"equation_ineq","type":"방정식·부등식","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  velocity: `한국 수능 수학 미적분(미분법) 영역의 속도·가속도 문제를 1개 생성하세요.
${getDifficultyPrompt('velocity')}
★ 규칙:
- 위치 $x(t)$, 속도 $v(t) = x'(t)$, 가속도 $a(t) = v'(t)$
- 운동 방향 변화, 속력, 이동 거리
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"velocity","type":"속도·가속도","problem":"문제 본문","answerType":"choice 또는 short","choices":["①...","②...","③...","④...","⑤..."] 또는 null,"answer":정답인덱스 또는 정수,"explanation":"풀이"}`,

  killer: `한국 수능 수학 미적분(미분법) 영역의 고난도 복합 문제를 1개 생성하세요.
${getDifficultyPrompt('killer')}
★ 규칙:
- 여러 개념이 복합적으로 출제 (극한+미분, 접선+최대최소 등)
- 수능 29~30번 수준의 킬러 문항
- 다단계 풀이가 필요
- KaTeX 수식 사용
- 고등학교 ${state.grade}학년 수준

반드시 아래 JSON으로만 출력:
{"_type":"killer","type":"복합 킬러","problem":"문제 본문","answerType":"short","choices":null,"answer":정수,"explanation":"풀이 (단계별)"}`,
};
}


const TYPE_NAMES = {
  limit:'극한', continuity:'연속성', derivative_coeff:'미분계수',
  derivative_func:'도함수', tangent:'접선', increasing_decreasing:'함수증감',
  max_min:'최대최소', equation_ineq:'방정식·부등식', velocity:'속도·가속도', killer:'복합 킬러'
};

const TYPE_INSTRUCTIONS = {
  limit:'다음 극한 문제를 풀어보세요.', continuity:'다음 연속성 문제를 풀어보세요.',
  derivative_coeff:'다음 미분계수 문제를 풀어보세요.', derivative_func:'다음 도함수 문제를 풀어보세요.',
  tangent:'다음 접선 문제를 풀어보세요.', increasing_decreasing:'다음 함수의 증감 문제를 풀어보세요.',
  max_min:'다음 최대최소 문제를 풀어보세요.', equation_ineq:'다음 방정식/부등식 문제를 풀어보세요.',
  velocity:'다음 속도·가속도 문제를 풀어보세요.', killer:'다음 고난도 문제를 풀어보세요.'
};

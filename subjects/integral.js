// 적분법 (integral) 과목 설정
const SUBJECT_CONFIG = {
  id: 'integral',
  title: '적분법',
  color: '#ef4444',
  icon: '∫'
};

const ALL_TYPES = ['indefinite','definite','area','velocity_dist','integral_basic','integral_app'];

function getPrompts() { return {
  indefinite: `한국 수능 수학 부정적분 문제 1개. ${getDifficultyPrompt('indefinite')}
단원: 부정적분, 거듭제곱 적분, 삼각/지수/로그함수 적분, 치환적분, 부분적분
JSON만 출력:
{"_type":"indefinite","type":"부정적분","problem":"문제 (KaTeX)","answerType":"choice","choices":["① ..","② ..","③ ..","④ ..","⑤ .."],"answer":0,"explanation":"풀이","difficulty":"${getDifficultyPrompt('indefinite')}"}`,

  definite: `한국 수능 수학 정적분 문제 1개. ${getDifficultyPrompt('definite')}
단원: 정적분 계산, 정적분 성질, 우함수·기함수 적분, 구분구적법, 급수와 정적분
JSON만 출력:
{"_type":"definite","type":"정적분","problem":"문제 (KaTeX)","answerType":"choice","choices":["① ..","② ..","③ ..","④ ..","⑤ .."],"answer":0,"explanation":"풀이","difficulty":"${getDifficultyPrompt('definite')}"}`,

  area: `한국 수능 수학 넓이 문제 1개. ${getDifficultyPrompt('area')}
단원: 곡선과 x축 사이 넓이, 두 곡선 사이 넓이, 1/6공식, y축 기준 넓이
JSON만 출력:
{"_type":"area","type":"넓이","problem":"문제 (KaTeX)","answerType":"choice","choices":["① ..","② ..","③ ..","④ ..","⑤ .."],"answer":0,"explanation":"풀이","difficulty":"${getDifficultyPrompt('area')}"}`,

  velocity_dist: `한국 수능 수학 속도·거리 문제 1개. ${getDifficultyPrompt('velocity_dist')}
단원: 속도→위치 적분, 이동거리(절대값 적분), 가속도→속도, 변위와 이동거리 비교
JSON만 출력:
{"_type":"velocity_dist","type":"속도·거리","problem":"문제 (KaTeX)","answerType":"choice","choices":["① ..","② ..","③ ..","④ ..","⑤ .."],"answer":0,"explanation":"풀이","difficulty":"${getDifficultyPrompt('velocity_dist')}"}`,

  integral_basic: `한국 수능 수학 적분 기본 문제 1개. ${getDifficultyPrompt('integral_basic')}
단원: 적분 기본 계산, 상수배·합차 적분, 다항함수 적분, 적분과 미분의 관계
JSON만 출력:
{"_type":"integral_basic","type":"적분 기본","problem":"문제 (KaTeX)","answerType":"choice","choices":["① ..","② ..","③ ..","④ ..","⑤ .."],"answer":0,"explanation":"풀이","difficulty":"${getDifficultyPrompt('integral_basic')}"}`,

  integral_app: `한국 수능 수학 정적분 활용 문제 1개. ${getDifficultyPrompt('integral_app')}
단원: 정적분으로 정의된 함수, 정적분 방정식, 넓이 최솟값, 복합 활용
JSON만 출력:
{"_type":"integral_app","type":"정적분 활용","problem":"문제 (KaTeX)","answerType":"choice","choices":["① ..","② ..","③ ..","④ ..","⑤ .."],"answer":0,"explanation":"풀이","difficulty":"${getDifficultyPrompt('integral_app')}"}`,
};
}


const TYPE_NAMES = {
  indefinite:'부정적분', definite:'정적분', area:'넓이',
  velocity_dist:'속도·거리', integral_basic:'적분 기본', integral_app:'정적분 활용'
};

const TYPE_INSTRUCTIONS = {
  indefinite:'다음 부정적분 문제를 풀어보세요.', definite:'다음 정적분 문제를 풀어보세요.',
  area:'다음 넓이 문제를 풀어보세요.', velocity_dist:'다음 속도·거리 문제를 풀어보세요.',
  integral_basic:'다음 적분 기본 문제를 풀어보세요.', integral_app:'다음 정적분 활용 문제를 풀어보세요.'
};

// 수능수학 확률과통계 문제은행 — 351문제 (정밀검증+학생용해설 완료)
const QUESTION_BANK = [
  {
    "_qid": "R-0001",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "서로 다른 5개의 공을 일렬로 나열하는 경우의 수를 구하시오.",
    "choices": [
      "① 110",
      "② 115",
      "③ 118",
      "④ 120",
      "⑤ 125"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n빈칸 5개에 공을 하나씩 채운다고 생각하자. 공의 위치를 바꾸면 다른 나열이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 칸에는 5개, 둘째에는 남은 4개, 셋째는 3개, 넷째는 2개, 마지막은 1개가 가능하다.\n차례로 곱하면 5×4×3×2×1=120이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n공을 뽑기만 하는 것이 아니라 놓이는 순서까지 구별한다.\n\n<strong class=\"final-answer\">정답: ④ 120</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0002",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "6명의 학생이 원형 탁자에 앉는 경우의 수는?",
    "choices": [
      "① 24",
      "② 60",
      "③ 120",
      "④ 240",
      "⑤ 720"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n원형에서는 모든 사람이 함께 한 자리씩 이동한 배열은 새 배열로 세지 않는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n한 학생의 자리를 기준으로 고정한다.\n그 학생부터 시계 방향으로 나머지 5명을 배열하면 모든 원형 배열이 정확히 한 번씩 나타난다.\n5!=5×4×3×2×1=120이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n6!로 계산하면 같은 원형 배열을 여섯 번 세게 된다.\n\n<strong class=\"final-answer\">정답: ③ 120</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0003",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "남학생 3명과 여학생 2명이 일렬로 설 때, 여학생 2명이 이웃하도록 서는 경우의 수는?",
    "choices": [
      "① 24",
      "② 36",
      "③ 48",
      "④ 60",
      "⑤ 72"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n여학생 두 명이 반드시 붙어 있으므로 두 사람을 하나의 덩어리로 취급한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n남학생 3명과 여학생 묶음 1개, 총 4개 단위를 배열하면 4!=24이다.\n여학생 묶음 안에서는 두 사람이 서로 자리를 바꿀 수 있어 2가지이므로 24×2=48이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n묶음 내부의 순서를 빠뜨리지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 48</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0004",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "1, 2, 3, 4, 5의 숫자가 하나씩 적힌 5장의 카드 중에서 3장을 뽑아 세 자리 자연수를 만들 때, 짝수인 것의 개수를 구하시오.",
    "choices": [
      "① 19",
      "② 20",
      "③ 24",
      "④ 28",
      "⑤ 34"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 자리 수가 짝수인지 여부는 오직 일의 자리 숫자가 결정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n일의 자리를 2 또는 4 중 하나로 정한다(2가지). 각 경우 남은 4개 카드 중 백의 자리에 하나, 십의 자리에 또 하나를 고르므로 4×3=12가지이다.\n두 경우를 합하면 2×12=24이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n먼저 백의 자리부터 정하면 마지막 자리가 짝수인 조건을 처리하기 번거롭다.\n\n<strong class=\"final-answer\">정답: ③ 24</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0005",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "A, B를 포함한 7명이 일렬로 설 때, A와 B 사이에 정확히 2명이 서는 경우의 수는?",
    "choices": [
      "① 480",
      "② 720",
      "③ 960",
      "④ 1200",
      "⑤ 1440"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\"A와 B 사이에 정확히 2명\"이란, 일렬로 세울 때 A와 B가 양 끝에 있고 그 사이에 2개의 자리가 있다는 뜻입니다.\n예를 들어 A□□B처럼 A와 B 사이에 칸이 2개인 배치입니다.\n이때 A와 B의 자리 번호 차이는 3이 됩니다 (사이의 2명 + 1).\n\n<strong class=\"step-label\">2. A와 B의 위치 정하기</strong>\n7개의 자리에서 번호 차가 3인 쌍을 찾습니다.\n(1,4), (2,5), (3,6), (4,7) → <strong>4가지</strong>\n\n<strong class=\"step-label\">3. A와 B의 배치</strong>\n각 쌍에서 누가 왼쪽이고 누가 오른쪽인지 정합니다.\n예: (1,4)라면 A가 1번·B가 4번 또는 A가 4번·B가 1번\n→ <strong>2가지</strong>\n\n<strong class=\"step-label\">4. 나머지 5명 배치</strong>\nA와 B가 차지한 2자리를 제외하면 5자리가 남습니다.\n나머지 5명을 이 5자리에 배치하는 경우의 수는\n$$5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$$\n\n<strong class=\"step-label\">5. 최종 계산</strong>\n$$4 \\times 2 \\times 120 = 960$$\n\n<strong class=\"step-label caution\">6. 실수 방지</strong>\n\"사이에 2명\" → 자리 번호 차이는 <strong>3</strong>입니다 (2가 아님!).\n번호 차이를 2로 잡으면 사이에 1명만 있는 경우를 세게 되어 오답이 됩니다.\n\n<strong class=\"step-label\">7. 오답 분석</strong>\n① 480: 위치 쌍을 2가지만 센 경우 (2×2×120)\n② 720: A,B 순서를 고려하지 않고 3을 곱한 경우\n④ 1200: 위치 쌍을 5가지로 잘못 센 경우\n⑤ 1440: 번호 차 2인 경우(5쌍)까지 포함한 경우\n\n<strong class=\"final-answer\">정답: ③ 960</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0006",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "8명의 학생 중 부부 2쌍(A-B 부부, C-D 부부)이 포함되어 있다. 8명이 원형 탁자에 앉을 때, 각 부부가 이웃하되 A-B 부부와 C-D 부부는 서로 이웃하지 않는 경우의 수를 구하시오.",
    "choices": [
      "① 278",
      "② 283",
      "③ 285",
      "④ 288",
      "⑤ 290"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n각 부부를 먼저 묶고 두 부부 묶음이 붙는 금지 사례만 빼자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n부부 두 묶음과 나머지 4명은 6단위이므로 원순열은 5!=120이다.\n두 묶음이 붙으면 다시 하나로 묶어 5단위가 되고 4!×2=48이다.\n따라서 묶음 배치는 72가지이다.\n각 부부의 내부 순서는 각각 2가지이므로 72×4=288이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n원형에서 맨 처음과 맨 마지막 자리는 서로 이웃함에 유의한다.\n\n<strong class=\"final-answer\">정답: ④ 288</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0007",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "1, 2, 3, 4, 5, 6, 7의 숫자를 모두 사용하여 일곱 자리 수를 만든다. 홀수는 홀수 번째 자리에만, 짝수는 짝수 번째 자리에만 오도록 배열하는 경우의 수를 구하시오.",
    "choices": [
      "① 134",
      "② 140",
      "③ 142",
      "④ 144",
      "⑤ 145"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n일곱 자리의 위치를 홀수 번째와 짝수 번째로 나누면 서로 영향을 주지 않는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n홀수 1,3,5,7을 1,3,5,7번째 자리에 배치하는 방법은 4!=24이다.\n짝수 2,4,6을 2,4,6번째 자리에 배치하는 방법은 3!=6이다.\n두 배치를 결합하면 24×6=144이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n홀수와 짝수의 자리 위치 자체는 이미 정해져 있다.\n\n<strong class=\"final-answer\">정답: ④ 144</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0008",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "10명이 원형 탁자에 앉는데, 특정 3명 A, B, C가 연속하여 앉되 시계 방향으로 A, B, C의 순서가 되도록 앉는 경우의 수를 구하시오.",
    "choices": [
      "① 5030",
      "② 5038",
      "③ 5039",
      "④ 5040",
      "⑤ 5042"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n연속한 세 사람을 순서가 정해진 하나의 묶음으로 본다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA,B,C 외에는 7명이 있으므로 묶음과 합쳐 총 8단위이다.\n원형에서 한 단위를 고정하면 나머지 7단위의 배열은 7!=5040이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nA,B,C의 상대 순서가 고정되어 있으므로 3!을 곱하지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 5040</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0081",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "서로 다른 7개의 색연필 중 3개를 선택하여 일렬로 나열하는 경우의 수를 구하시오.",
    "choices": [
      "① 35",
      "② 120",
      "③ 210",
      "④ 240",
      "⑤ 5040"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n선택한 색연필의 순서가 다르면 다른 결과이므로 조합이 아닌 순열이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫째 자리에 7가지, 둘째 자리에 남은 6가지, 셋째 자리에 남은 5가지가 가능하다.\n7×6×5=210이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n${}_{7}C_{3}$=35는 고르기만 하는 경우이므로 배열을 세는 답과 다르다.\n\n<strong class=\"final-answer\">정답: ③ 210</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0083",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "$_9P_2$의 값을 구하시오.",
    "choices": [
      "① 62",
      "② 71",
      "③ 72",
      "④ 73",
      "⑤ 82"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n${}_{9}P_{2}$는 서로 다른 9개에서 2개를 골라 순서를 정하는 방법의 수이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 자리는 9가지이고 첫 자리에 고른 원소는 둘째 자리에 다시 쓸 수 없다.\n둘째는 8가지이므로 9×8=72이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조합과 달리 순서를 구별하므로 2!로 나누지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 72</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0084",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "10명의 육상 선수가 100m 달리기를 합니다. 동점이 없다고 할 때, 금메달·은메달·동메달 수상자를 정하는 경우의 수를 구하시오.",
    "choices": [
      "① 120",
      "② 360",
      "③ 504",
      "④ 720",
      "⑤ 1000"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n금메달과 은메달을 서로 바꾸면 다른 결과이므로 수상 순위가 있는 선택이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n금메달 수상자 10가지, 은메달은 남은 9가지, 동메달은 남은 8가지이다.\n10×9×8=720이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n동점이 없다는 전제에서 한 선수가 두 메달을 받지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 720</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0085",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "알파벳 A, B, C, D 중 서로 다른 2개를 택하여 만들 수 있는 문자열의 개수를 구하시오.",
    "choices": [
      "① 6",
      "② 8",
      "③ 12",
      "④ 16",
      "⑤ 24"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nAB와 BA를 서로 다른 문자열로 센다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 글자는 A,B,C,D 중 4가지이고 두 글자가 달라야 하므로 둘째는 남은 3가지이다.\n4×3=12이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n문자 중복 허용 문제가 아니므로 4²=16이 아니다.\n\n<strong class=\"final-answer\">정답: ③ 12</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0086",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "8명의 학생 중 회장 1명, 부회장 1명을 뽑는 경우의 수를 구하시오.",
    "choices": [
      "① 28",
      "② 40",
      "③ 56",
      "④ 64",
      "⑤ 72"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n회장과 부회장은 직책이 다르므로 같은 두 사람이 뽑혀도 직책에 따라 다른 경우이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n회장을 먼저 8명 중 고르면 부회장 후보는 나머지 7명이다.\n8×7=56이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n${}_{8}C_{2}$=28은 직책 구분 없이 두 명을 선발할 때의 값이다.\n\n<strong class=\"final-answer\">정답: ③ 56</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0087",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "서로 다른 6권의 책을 책꽂이에 일렬로 꽂는 경우의 수를 구하시오.",
    "choices": [
      "① 716",
      "② 719",
      "③ 720",
      "④ 723",
      "⑤ 724"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n책 6권을 빈 책꽂이 자리에 차례대로 넣어 보자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 위치에 6가지, 다음에 5가지, 이후 4,3,2,1가지이다.\n서로 다른 책이므로 모든 배치가 구별되어 6!=720이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n같은 제목이나 동일한 책으로 취급할 조건이 없다.\n\n<strong class=\"final-answer\">정답: ③ 720</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0088",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "4명의 친구에게 서로 다른 선물 4개를 하나씩 주는 경우의 수를 구하시오.",
    "choices": [
      "① 12",
      "② 16",
      "③ 24",
      "④ 32",
      "⑤ 64"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n받는 사람 4명을 순서대로 정해 두면 선물 배정은 네 개의 자리 채우기와 같다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 친구에게 줄 선물 4가지, 둘째 3가지, 셋째 2가지, 마지막 1가지이다.\n4×3×2×1=24이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n각 친구에게 한 개씩이므로 선물의 중복 배정은 허용하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 24</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0090",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "6명의 학생이 일렬로 설 때, 특정 학생 A가 맨 앞 또는 맨 뒤에 서는 경우의 수를 구하시오.",
    "choices": [
      "① 48",
      "② 120",
      "③ 240",
      "④ 360",
      "⑤ 480"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA가 설 수 있는 위치는 맨 앞과 맨 뒤 두 곳뿐이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA가 맨 앞이면 나머지 5명은 5!=120가지로 배치된다.\n맨 뒤인 경우도 120가지이며 두 경우는 겹치지 않아 합이 240이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nA의 위치가 두 곳뿐이므로 6가지로 세지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 240</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0091",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "0, 1, 2, 3, 4 다섯 개의 숫자를 중복 없이 사용하여 만들 수 있는 세 자리 자연수의 개수를 구하시오.",
    "choices": [
      "① 43",
      "② 46",
      "③ 48",
      "④ 52",
      "⑤ 53"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 자리 자연수의 백의 자리는 0일 수 없고 다른 자리는 0이어도 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n백의 자리는 1,2,3,4 중 4가지이다.\n사용한 숫자 하나를 제외한 4개에서 십의 자리, 남은 3개에서 일의 자리를 정한다.\n4×4×3=48이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n0을 무조건 제외하면 십의 자리와 일의 자리의 가능한 경우까지 잃는다.\n\n<strong class=\"final-answer\">정답: ③ 48</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0092",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "남학생 3명과 여학생 3명이 일렬로 서는데, 양 끝에 남학생이 서는 경우의 수를 구하시오.",
    "choices": [
      "① 72",
      "② 108",
      "③ 144",
      "④ 216",
      "⑤ 288"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n제한된 양 끝을 먼저 채우고 나머지는 자유롭게 배치하자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n왼쪽 끝에 남학생 3명 중 하나, 오른쪽 끝에 남은 남학생 2명 중 하나를 정한다.\n가운데는 남학생 1명과 여학생 3명, 총 4명을 4!=24가지로 배열한다.\n3×2×24=144이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n양 끝의 남학생이 누구인지와 어느 쪽에 서는지 모두 구별한다.\n\n<strong class=\"final-answer\">정답: ③ 144</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0093",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "5명이 일렬로 서는데 A와 B가 이웃하지 않는 경우의 수를 구하시오.",
    "choices": [
      "① 36",
      "② 48",
      "③ 60",
      "④ 72",
      "⑤ 84"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA와 B가 붙지 않는 배열을 직접 세기보다 전체에서 붙는 것만 제외한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n5명의 전체 배열은 5!=120이다.\nA,B를 한 묶음으로 보면 4개 단위의 배열 4!=24, 내부 순서 2가지로 붙는 경우는 48이다.\n120−48=72이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n금지 사례를 전체에서 한 번만 빼면 된다.\n\n<strong class=\"final-answer\">정답: ④ 72</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0094",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "영어 소문자 a, b, c, d, e에서 서로 다른 3개를 선택해 만든 문자열 중, a로 시작하는 것의 개수를 구하시오.",
    "choices": [
      "① 9",
      "② 11",
      "③ 12",
      "④ 14",
      "⑤ 16"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n첫 글자 a는 이미 고정되었으므로 두 번째와 세 번째 자리만 결정하면 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nb,c,d,e 네 글자 중 두 번째 자리에 4가지, 세 번째에 남은 3가지가 있어 4×3=12이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n첫 글자를 다시 나열하거나 a를 뒤에서 다시 사용하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 12</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0096",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "MISSISSIPPI의 11개 글자를 모두 사용하여 나열하는 경우의 수를 구하시오.\n(단, M=1개, I=4개, S=4개, P=2개)",
    "choices": [
      "① 17325",
      "② 34650",
      "③ 69300",
      "④ 138600",
      "⑤ 277200"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n같은 글자를 임시로 서로 다른 글자로 표시한 뒤 중복 횟수를 나눈다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n11개 모두 구별하면 11!이다.\nI 네 개는 4!가지 서로 바꾸어도 같은 문자열이고 S도 4!, P는 2!가지이다.\n실제 문자열 수는 11!/(4!×4!×2!)=34650이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n동일한 글자마다 각각의 팩토리얼로 나누어야 한다.\n\n<strong class=\"final-answer\">정답: ② 34650</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0097",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "남학생 4명과 여학생 3명이 일렬로 서는데, 여학생끼리 이웃하지 않는 경우의 수를 구하시오.",
    "choices": [
      "① 720",
      "② 1440",
      "③ 2160",
      "④ 2880",
      "⑤ 4320"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n여학생을 서로 떨어뜨리려면 남학생을 먼저 배치해 빈틈을 만든다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n남학생 4명의 배열은 4!=24이다.\n양 끝을 포함해 빈틈은 5곳이다.\n그중 3곳을 ${}_{5}C_{3}$=10가지로 고르고 여학생 3명을 3!=6가지로 배치한다.\n24×10×6=1440이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n한 빈틈에 여학생 두 명을 넣으면 서로 이웃하므로 한 명씩만 넣는다.\n\n<strong class=\"final-answer\">정답: ② 1440</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0098",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "숫자 0, 1, 2, 3, 4, 5를 중복 없이 사용하여 만들 수 있는 네 자리 짝수의 개수를 구하시오.",
    "choices": [
      "① 151",
      "② 154",
      "③ 155",
      "④ 156",
      "⑤ 161"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n일의 자리 숫자가 0인지 2 또는 4인지에 따라 천의 자리 선택 수가 달라진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n일의 자리가 0이면 천의 자리 5가지, 백의 자리 4가지, 십의 자리 3가지로 60개이다.\n일의 자리가 2 또는 4이면 각 경우 천의 자리 4가지(0 제외), 백의 자리 4가지, 십의 자리 3가지이다.\n60+2×48=156이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n0과 다른 짝수를 같은 경우로 처리하면 천의 자리 조건을 놓친다.\n\n<strong class=\"final-answer\">정답: ④ 156</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0100",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "6명이 일렬로 서는데, A는 B보다 왼쪽에 서고, B는 C보다 왼쪽에 서는 경우의 수를 구하시오.",
    "choices": [
      "① 60",
      "② 80",
      "③ 100",
      "④ 120",
      "⑤ 180"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA,B,C의 상대적 순서만 정해져 있으며 세 사람이 연속할 필요는 없다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n여섯 명을 배열하는 6!가지에서 A,B,C가 차지하는 세 자리만 고정해 보면 세 사람의 순서는 3!=6가지이다.\n그중 A,B,C 순서 하나만 허용되므로 720/6=120이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nA,B,C를 묶음으로 보면 연속하는 배열만 세게 된다.\n\n<strong class=\"final-answer\">정답: ④ 120</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0101",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "5개의 문자 a, a, b, b, c를 모두 사용하여 만들 수 있는 문자열의 개수를 구하시오.",
    "choices": [
      "① 20",
      "② 25",
      "③ 30",
      "④ 33",
      "⑤ 35"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n동일한 a 두 개와 b 두 개를 각각 구별하지 않는 중복 배열이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n모두 다르다고 가정한 5!가지 중 a 두 개의 교환 2!, b 두 개의 교환 2!은 결과가 같다.\n중복을 제거하면 120/4=30이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n같은 글자 두 종류의 중복을 모두 보정한다.\n\n<strong class=\"final-answer\">정답: ③ 30</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0102",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "부부 4쌍(총 8명)이 원형 탁자에 앉되, 모든 부부가 이웃하여 앉는 경우의 수를 구하시오.",
    "choices": [
      "① 48",
      "② 96",
      "③ 192",
      "④ 384",
      "⑤ 768"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n모든 부부가 이웃해야 하므로 네 부부 전체를 각각 한 단위로 본다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n4개 묶음의 원순열은 (4−1)!=6이다.\n각 부부는 묶음 안에서 2가지 순서이므로 내부 배치는 2⁴=16이다.\n6×16=96이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n묶음 자체는 원형 배치이므로 4!가 아니라 3!이다.\n\n<strong class=\"final-answer\">정답: ② 96</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0103",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "1부터 7까지의 숫자를 모두 사용하여 일곱 자리 수를 만들 때, 모든 홀수가 모든 짝수보다 왼쪽에 오는 경우의 수를 구하시오.",
    "choices": [
      "① 142",
      "② 144",
      "③ 145",
      "④ 147",
      "⑤ 149"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n모든 홀수가 모든 짝수보다 먼저 오므로 홀수 네 자리와 짝수 세 자리가 확정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n앞의 네 칸에 1,3,5,7을 4!=24가지로, 뒤 세 칸에 2,4,6을 3!=6가지로 배열할 수 있다.\n24×6=144이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n홀수 블록과 짝수 블록의 위치를 서로 교환할 수 없다.\n\n<strong class=\"final-answer\">정답: ② 144</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0104",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "A, B, C, D, E 5명이 원형 탁자에 앉되, A와 B는 이웃하고 C와 D는 이웃하지 않는 경우의 수를 구하시오.",
    "choices": [
      "① 4",
      "② 6",
      "③ 8",
      "④ 12",
      "⑤ 16"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA,B가 붙는 전체 원순열에서 C,D도 붙는 금지 배열을 제거한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA,B 묶음과 C,D,E는 4단위이므로 3!×2=12가지이다.\nC,D도 묶으면 3단위이므로 2!×2×2=8가지이다.\n12−8=4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n각 묶음 내부의 순서는 모두 고려한다.\n\n<strong class=\"final-answer\">정답: ① 4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0105",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "1, 2, 3, 4, 5, 6을 일렬로 나열할 때, 1이 2보다 왼쪽에, 2가 3보다 왼쪽에, 그리고 4가 5보다 왼쪽에 있는 경우의 수를 구하시오.",
    "choices": [
      "① 50",
      "② 55",
      "③ 56",
      "④ 60",
      "⑤ 62"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n서로 다른 상대 순서 조건 두 개가 동시에 주어졌다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1,2,3의 상대 순서는 3!=6가지 중 하나이고 4,5의 상대 순서는 2가지 중 하나이다.\n같은 자리 선택 아래 모든 6×2 순서가 균등하므로 전체 6!/12=60이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n상대적 순서는 반드시 연속하여 나열한다는 뜻이 아니다.\n\n<strong class=\"final-answer\">정답: ④ 60</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0106",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "8명을 A, B 두 방에 배정하되, A방에 3명, B방에 5명이 들어가고, 특정 2명 P, Q는 같은 방에 배정되는 경우의 수를 구하시오.",
    "choices": [
      "① 16",
      "② 21",
      "③ 26",
      "④ 36",
      "⑤ 42"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nP,Q가 A방에 함께 있거나 B방에 함께 있는 두 가지 경우를 나누자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA방에 있으면 P,Q 외의 6명 중 1명을 A방에 보낸다(${}_{6}C_{1}$=6). B방에 있으면 B방의 남은 세 자리를 6명 중 정한다(${}_{6}C_{3}$=20). 두 경우는 겹치지 않아 26이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n방 이름이 다르므로 두 경우를 합한 뒤 나누지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 26</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0107",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "$_nP_2 = 6$을 만족시키는 자연수 $n$의 값을 구하시오. (단, $n \\geq 2$)",
    "choices": [
      "① 3",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n순열 공식을 대입하면 자연수 n에 대한 이차방정식이 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nnP2=n(n−1)=6이므로 n²−n−6=0이다.\n인수분해하면 (n−3)(n+2)=0이고 후보는 3,−2이다.\nn≥2를 만족하는 것은 3뿐이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n음의 근은 순열의 원소 개수가 될 수 없다.\n\n<strong class=\"final-answer\">정답: ① 3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0110",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "숫자 1, 1, 2, 2, 3을 모두 사용하여 다섯 자리 수를 만들 때, 30000 이상인 수의 개수를 구하시오.",
    "choices": [
      "① 1",
      "② 2",
      "③ 6",
      "④ 11",
      "⑤ 16"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n30000 이상이 되려면 가장 높은 자리에 3이 와야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 자리를 3으로 고정하면 남은 숫자는 1,1,2,2이다.\n모두 다른 숫자로 가정한 4!가지에서 1끼리의 교환과 2끼리의 교환을 각각 제거하면 24/(2×2)=6이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n첫 자리에 1 또는 2가 오면 30000보다 작다.\n\n<strong class=\"final-answer\">정답: ③ 6</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0111",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "7명의 학생이 일렬로 서는데, 학생 A는 왼쪽에서 3번째 이내에, 학생 B는 오른쪽에서 3번째 이내에 서는 경우의 수를 구하시오.",
    "choices": [
      "① 1080",
      "② 1200",
      "③ 1320",
      "④ 1440",
      "⑤ 1560"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA의 가능한 위치는 1~3번, B의 가능한 위치는 5~7번이므로 겹치지 않는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA의 위치 3가지, B의 위치 3가지인 9개의 선택마다 나머지 다섯 명은 5!=120가지로 배열된다.\n9×120=1080이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 사람의 자리 조건이 서로 겹치지 않는지 먼저 확인한다.\n\n<strong class=\"final-answer\">정답: ① 1080</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0112",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "자연수 1, 2, 3, 4, 5, 6, 7 중 서로 다른 4개를 택하여 만든 네 자리 수 중, 각 자릿수가 왼쪽에서 오른쪽으로 갈수록 증가하거나 감소하는 수의 개수를 구하시오.",
    "choices": [
      "① 60",
      "② 67",
      "③ 70",
      "④ 73",
      "⑤ 75"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n서로 다른 네 숫자를 고르면 오름차순과 내림차순 배열은 각 하나씩만 존재한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n7개 중 네 개를 고르는 방법은 ${}_{7}C_{4}$=35이다.\n예를 들어 1,3,5,7을 고르면 1357과 7531만 가능하다.\n모든 선택에 두 배열이 있으므로 2×35=70이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n고른 숫자를 자유롭게 4!가지로 배열해서는 안 된다.\n\n<strong class=\"final-answer\">정답: ③ 70</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0009",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "10명의 학생 중에서 3명의 대표를 뽑는 경우의 수를 구하시오.",
    "choices": [
      "① 115",
      "② 117",
      "③ 120",
      "④ 121",
      "⑤ 122"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n대표 세 명은 직책과 순서가 없으므로 10명 중 3명을 고르는 조합이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n순서 있게 뽑으면 10×9×8=720이지만 같은 세 명을 고르는 순서는 3!=6가지이다.\n720/6=120이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n대표의 이름 순서는 결과를 바꾸지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 120</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0010",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "평면 위에 어느 세 점도 한 직선 위에 있지 않은 8개의 점이 있다. 이 점들 중 2개를 이어 만들 수 있는 선분의 개수를 구하시오.",
    "choices": [
      "① 24",
      "② 26",
      "③ 28",
      "④ 29",
      "⑤ 30"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n선분의 두 끝점을 고르면 선분 하나가 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n8개 점 중 첫째 끝점 8가지, 둘째 7가지이지만 AB와 BA는 같은 선분이므로 56/2=28이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n직선을 그리는 경우와 달리 선분은 두 끝점으로 결정된다.\n\n<strong class=\"final-answer\">정답: ③ 28</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0011",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "남학생 5명, 여학생 4명 중에서 남학생 2명, 여학생 2명을 뽑아 4명의 위원회를 구성하는 경우의 수는?",
    "choices": [
      "① 30",
      "② 40",
      "③ 50",
      "④ 60",
      "⑤ 70"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n남학생 선발과 여학생 선발을 각각 계산한 다음 결합한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n남학생 두 명은 ${}_{5}C_{2}$=5×4/2=10가지이고 여학생 두 명은 ${}_{4}C_{2}$=4×3/2=6가지이다.\n남학생 선택 하나마다 여학생 선택 여섯 가지가 가능하여 10×6=60이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n남녀 인원 제한이 있으므로 전체 9명에서 4명을 고르는 ${}_{9}C_{4}$가 아니다.\n\n<strong class=\"final-answer\">정답: ④ 60</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0012",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "평면 위에 어느 세 점도 한 직선 위에 있지 않은 10개의 점이 있다. 이 점들을 꼭짓점으로 하는 삼각형의 개수는?",
    "choices": [
      "① 45",
      "② 60",
      "③ 90",
      "④ 120",
      "⑤ 150"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n삼각형의 꼭짓점은 서로 다른 점 3개로 결정되고 세 점이 일직선이면 안 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n문제에서 세 점이 일직선 위에 있지 않으므로 10개 중 고른 모든 세 점이 삼각형이 된다.\n${}_{10}C_{3}$=10×9×8/(3×2×1)=120이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n꼭짓점을 고르는 순서는 삼각형의 개수를 바꾸지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 120</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0014",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "12명의 선수를 4명, 4명, 4명의 3팀으로 나눈 후, 각 팀에 A, B, C 코트를 배정하는 경우의 수를 구하시오.",
    "choices": [
      "① 34649",
      "② 34650",
      "③ 34652",
      "④ 34653",
      "⑤ 34655"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA,B,C 코트로 팀을 구별할 수 있으므로 코트별 인원을 직접 선발한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA 코트 4명은 ${}_{12}C_{4}$=495, B 코트 4명은 남은 8명 중 ${}_{8}C_{4}$=70가지이다.\n남은 4명은 C 코트에 자동 배정된다.\n495×70=34650이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n팀 이름이 코트로 결정되므로 3!로 나누지 않는다.\n\n<strong class=\"final-answer\">정답: ② 34650</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0015",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "정십이각형의 꼭짓점 12개 중 4개를 선택하여 만들 수 있는 사각형 중에서, 정십이각형과 변을 공유하지 않는 사각형의 개수를 구하시오.",
    "choices": [
      "① 102",
      "② 105",
      "③ 107",
      "④ 109",
      "⑤ 110"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n정십이각형의 변을 공유하지 않으려면 선택한 네 꼭짓점 중 서로 이웃하는 꼭짓점이 없어야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n출발 꼭짓점을 정하고 시계 방향으로 선택된 꼭짓점 사이의 미선택 점 수를 각각 a,b,c,d라 하자. 모두 1 이상이고 합은 8이다.\n각각 1을 빼면 합 4인 음이 아닌 정수해로 ${}_{7}C_{3}$=35개이다.\n출발점 12가지, 사각형마다 출발점이 4개이므로 12×35/4=105이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n원형의 마지막 간격도 반드시 1 이상이어야 한다.\n\n<strong class=\"final-answer\">정답: ② 105</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0113",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "$\\binom{8}{3}$의 값을 구하시오.",
    "choices": [
      "① 46",
      "② 55",
      "③ 56",
      "④ 57",
      "⑤ 58"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n8개에서 3개를 순서 없이 고르므로 조합 공식을 사용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n순서를 정해서 고르면 8×7×6이다.\n같은 세 원소에 대해 3×2×1가지 순서가 있으므로 그 수로 나눈다.\n336/6=56이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분모는 선택한 원소의 수 3의 팩토리얼이다.\n\n<strong class=\"final-answer\">정답: ③ 56</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0114",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "10명의 학생 중 대표 4명을 뽑는 경우의 수를 구하시오.",
    "choices": [
      "① 120",
      "② 150",
      "③ 180",
      "④ 210",
      "⑤ 5040"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n어떤 네 사람이 대표가 되는지만 중요하므로 선택 순서를 무시한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n${}_{10}C_{4}$=10×9×8×7/(4×3×2×1)=5040/24=210이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n${}_{10}P_{4}$=5040은 대표 네 명에 네 직책이 따로 있을 때의 계산이다.\n\n<strong class=\"final-answer\">정답: ④ 210</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0115",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "서로 다른 9개의 과일 중 2개를 고르는 경우의 수를 구하시오.",
    "choices": [
      "① 18",
      "② 27",
      "③ 36",
      "④ 45",
      "⑤ 72"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n서로 다른 과일 두 개를 선택하는 문제이므로 두 과일의 선택 순서는 무관하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 과일 9가지, 다음 8가지인 72개에서 같은 두 과일을 두 번씩 센 것을 제거한다.\n72/2=36이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n과일 두 개를 뽑는 것은 9번 중복 선택과 다르다.\n\n<strong class=\"final-answer\">정답: ③ 36</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0116",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "평면 위의 서로 다른 6개의 점으로 만들 수 있는 삼각형의 개수를 구하시오. (단, 어떤 세 점도 일직선 위에 있지 않습니다.)",
    "choices": [
      "① 16",
      "② 18",
      "③ 20",
      "④ 22",
      "⑤ 25"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 점을 고르면 삼각형이 만들어지며 문제 조건이 일직선인 경우를 배제한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n${}_{6}C_{3}$=6×5×4/(3×2×1)=120/6=20이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n선택한 세 점 사이의 연결 순서를 추가로 곱할 필요가 없다.\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0117",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "$\\binom{7}{3} + \\binom{7}{4}$의 값을 구하시오.",
    "choices": [
      "① 56",
      "② 70",
      "③ 84",
      "④ 105",
      "⑤ 126"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n7개 중 3개를 고르는 것과 남길 4개를 고르는 것은 서로 일대일 대응한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n${}_{7}C_{3}$=35이며 ${}_{7}C_{4}$=${}_{7}C_{3}$=35이다.\n두 조합은 서로 다른 크기의 부분집합을 세는 항이므로 더하면 70이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 항이 같더라도 둘 중 하나만 쓰는 것이 아니라 합을 구한다.\n\n<strong class=\"final-answer\">정답: ② 70</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0118",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "12명의 축구 선수 중 11명을 선발하는 경우의 수를 구하시오.",
    "choices": [
      "① 11",
      "② 12",
      "③ 22",
      "④ 66",
      "⑤ 132"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n11명을 뽑는 방법은 반대로 뽑히지 않을 한 사람을 결정하는 문제로 바꿀 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n탈락할 학생은 12명 중 한 명이므로 12가지이다.\n조합 공식으로도 ${}_{12}C_{11}$=${}_{12}C_{1}$=12이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조합의 대칭성을 사용하면 큰 팩토리얼 계산을 피할 수 있다.\n\n<strong class=\"final-answer\">정답: ② 12</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0119",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "한 평면 위의 서로 다른 5개의 점으로 만들 수 있는 서로 다른 직선의 개수를 구하시오. (단, 어떤 세 점도 일직선 위에 있지 않습니다.)",
    "choices": [
      "① 5",
      "② 8",
      "③ 10",
      "④ 14",
      "⑤ 15"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n서로 다른 두 점을 잇는 직선은 하나로 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n세 점이 같은 직선 위에 없으므로 서로 다른 점의 쌍은 서로 다른 직선을 정한다.\n${}_{5}C_{2}$=5×4/2=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n세 점이 일직선이라면 여러 점의 쌍이 한 직선을 중복 결정할 수 있다.\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0120",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "동아리 부원 15명 중 활동비를 낼 3명을 뽑는 경우의 수를 구하시오.",
    "choices": [
      "① 445",
      "② 450",
      "③ 451",
      "④ 452",
      "⑤ 455"
    ],
    "answer": 4,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n활동비를 낼 사람은 순서 없이 세 명을 정하면 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n${}_{15}C_{3}$=15×14×13/(3×2×1)=2730/6=455이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n활동비를 낼 순서는 문제에서 구별하지 않는다.\n\n<strong class=\"final-answer\">정답: ⑤ 455</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0122",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "8명의 학생 중 반장 후보 3명을 뽑는데, 특정 학생 A가 반드시 포함되는 경우의 수를 구하시오.",
    "choices": [
      "① 7",
      "② 14",
      "③ 21",
      "④ 28",
      "⑤ 35"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA는 선발된 것이 확정되어 있으므로 나머지 두 자리만 생각한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA를 제외한 7명 중 다른 후보 두 명을 뽑는다.\n${}_{7}C_{2}$=7×6/2=21이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nA까지 다시 선택 대상으로 포함하면 중복 계산된다.\n\n<strong class=\"final-answer\">정답: ③ 21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0123",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "10명 중 5명을 뽑되, 특정 2명 P, Q가 동시에 포함되지 않는 경우의 수를 구하시오.",
    "choices": [
      "① 126",
      "② 168",
      "③ 196",
      "④ 210",
      "⑤ 252"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nP,Q가 동시에 포함되지 않는다는 것은 둘 다 포함한 경우만 금지된다는 뜻이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 ${}_{10}C_{5}$=252에서 P,Q를 모두 고정하고 남은 8명 중 세 명을 고른 ${}_{8}C_{3}$=56을 뺀다.\n252−56=196이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nP만 포함하거나 Q만 포함하거나 둘 다 제외하는 경우는 허용된다.\n\n<strong class=\"final-answer\">정답: ③ 196</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0124",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "빨간 공 3개, 파란 공 5개, 노란 공 4개가 있습니다. 색이 같은 공은 구별하지 않을 때, 공 3개를 택하는 경우의 수를 구하시오.",
    "choices": [
      "① 8",
      "② 10",
      "③ 11",
      "④ 13",
      "⑤ 20"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n같은 색끼리는 구별하지 않으므로 색별 공 개수만 결정하면 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n빨강, 파랑, 노랑의 수를 x,y,z라 하면 x+y+z=3이고 각 변수는 0 이상이다.\n공 세 개와 구분선 두 개를 배열하는 방법 ${}_{5}C_{2}$=10이다.\n각 색에 최소 3개씩 있으므로 추가 제한은 없다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n공 개체가 아닌 색 종류별 수량을 세는 문제이다.\n\n<strong class=\"final-answer\">정답: ② 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0125",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "정육각형의 6개의 꼭짓점 중 2개를 이어 만들 수 있는 대각선의 개수를 구하시오.",
    "choices": [
      "① 6",
      "② 8",
      "③ 9",
      "④ 12",
      "⑤ 15"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n모든 꼭짓점 쌍을 연결한 뒤 정육각형의 변을 제외하면 대각선이 남는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n${}_{6}C_{2}$=15개 연결선 중 서로 이웃한 두 꼭짓점을 잇는 변이 6개이다.\n15−6=9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n대각선에는 다각형의 변이 포함되지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 9</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0126",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "방정식 $x + y + z = 10$을 만족시키는 음이 아닌 정수해 $(x, y, z)$의 개수를 구하시오.",
    "choices": [
      "① 61",
      "② 62",
      "③ 66",
      "④ 67",
      "⑤ 76"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n방정식의 해는 동일한 10개의 물건을 세 구역으로 나누는 것과 같다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n구분선 두 개 사이와 양쪽의 물건 수를 x,y,z로 놓는다.\n물건 10개와 구분선 2개를 배열하면 12자리 중 구분선 위치를 고르는 ${}_{12}C_{2}$=66이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n변수가 0인 해도 포함하므로 구분선이 연속해도 된다.\n\n<strong class=\"final-answer\">정답: ③ 66</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0127",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "11명 중 특정 3명 A, B, C를 모두 제외하고 위원 4명을 뽑는 경우의 수를 구하시오.",
    "choices": [
      "① 35",
      "② 56",
      "③ 70",
      "④ 84",
      "⑤ 120"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA,B,C는 아예 후보에서 제거하므로 남은 인원만 센다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n11−3=8명 중 4명을 순서 없이 선발하면 ${}_{8}C_{4}$=8×7×6×5/(4×3×2×1)=70이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n제외해야 할 세 명을 뽑지 않는다는 조건을 먼저 반영한다.\n\n<strong class=\"final-answer\">정답: ③ 70</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0128",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "12명 중 5명을 선발하되 A를 포함하고 B를 제외하는 경우의 수를 구하시오.",
    "choices": [
      "① 200",
      "② 205",
      "③ 209",
      "④ 210",
      "⑤ 212"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA는 선택된 상태로 두고 B는 후보에서 제외한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA와 B를 제외하면 10명이 남는다.\n전체 5자리 중 A 자리가 채워져 남은 네 명을 10명 중 뽑으면 ${}_{10}C_{4}$=210이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n포함 조건과 제외 조건을 먼저 반영한 뒤 남은 자리 수를 세자.\n\n<strong class=\"final-answer\">정답: ④ 210</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0129",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "남학생 6명, 여학생 5명 중에서 5명의 위원을 뽑을 때, 남학생이 적어도 2명 포함되는 경우의 수를 구하시오.",
    "choices": [
      "① 401",
      "② 411",
      "③ 421",
      "④ 431",
      "⑤ 441"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n남학생이 적어도 2명인 경우는 남학생 0명 또는 1명인 경우의 여사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 ${}_{11}C_{5}$=462이다.\n남학생 0명은 ${}_{5}C_{5}$=1, 남학생 1명은 ${}_{6}C_{1}$×${}_{5}C_{4}$=30이다.\n462−1−30=431이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n'적어도 두 명'은 정확히 두 명만 뜻하지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 431</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0130",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "서로 다른 10개의 점이 원 위에 놓여 있습니다. 이 점들을 꼭짓점으로 하는 삼각형의 개수와 사각형의 개수의 합을 구하시오.",
    "choices": [
      "① 210",
      "② 280",
      "③ 330",
      "④ 420",
      "⑤ 630"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n원의 서로 다른 세 점은 일직선 위에 놓이지 않으므로 선택한 점들이 다각형을 정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n삼각형은 ${}_{10}C_{3}$=120, 사각형은 ${}_{10}C_{4}$=210이다.\n서로 다른 도형 종류이므로 두 값을 더해 330을 얻는다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n사각형의 꼭짓점 순서는 원을 따라 정해지므로 추가 순열이 없다.\n\n<strong class=\"final-answer\">정답: ③ 330</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0131",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "9명의 학생을 3명, 3명, 3명의 세 조로 나누는 경우의 수를 구하시오. (조에 이름이 없습니다.)",
    "choices": [
      "① 276",
      "② 278",
      "③ 279",
      "④ 280",
      "⑤ 281"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n조에 이름이 없으므로 조 속의 순서와 조끼리의 순서 모두 제거한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n9명 중 첫 3명을 ${}_{9}C_{3}$=84가지, 다음 3명을 ${}_{6}C_{3}$=20가지로 정하면 나머지 조가 결정된다.\n조의 순서만 다른 3!=6가지가 같은 분할이므로 84×20/6=280이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n6으로 나누지 않으면 동일한 세 조를 여섯 번 센 것이다.\n\n<strong class=\"final-answer\">정답: ④ 280</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0132",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "방정식 $x + y + z = 8$을 만족시키는 양의 정수해 $(x, y, z)$의 개수를 구하시오.",
    "choices": [
      "① 15",
      "② 21",
      "③ 28",
      "④ 36",
      "⑤ 45"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n양의 정수라는 조건 때문에 x,y,z가 각각 최소 1을 가져야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx'=x−1, y'=y−1, z'=z−1로 놓으면 세 변수는 0 이상이고 합이 8−3=5이다.\n다섯 개와 구분선 두 개의 배열 ${}_{7}C_{2}$=21이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n원래 합 8에서 최소값의 합 3을 빼는 것이 핵심이다.\n\n<strong class=\"final-answer\">정답: ② 21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0133",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "가로줄 5개, 세로줄 4개로 이루어진 격자에서 만들 수 있는 직사각형의 개수를 구하시오.",
    "choices": [
      "① 30",
      "② 40",
      "③ 50",
      "④ 60",
      "⑤ 80"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n직사각형은 위·아래 가로선과 왼쪽·오른쪽 세로선으로 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n가로선 5개에서 2개는 ${}_{5}C_{2}$=10가지, 세로선 4개에서 2개는 ${}_{4}C_{2}$=6가지이다.\n10×6=60이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n정사각형도 직사각형에 포함되고 크기가 다른 직사각형도 모두 센다.\n\n<strong class=\"final-answer\">정답: ④ 60</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0134",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "8개의 서로 다른 구슬을 3개, 3개, 2개의 세 묶음으로 나누는 경우의 수를 구하시오. (묶음에 이름이 없습니다.)",
    "choices": [
      "① 278",
      "② 280",
      "③ 281",
      "④ 284",
      "⑤ 285"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 개짜리 묶음은 크기로 구별되지만 나머지 두 묶음은 같은 크기이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n먼저 2개짜리 묶음은 ${}_{8}C_{2}$=28가지, 남은 6개에서 한 3개 묶음은 ${}_{6}C_{3}$=20가지이다.\n두 3개 묶음의 교환은 같은 분할이므로 28×20/2=280이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n크기가 다른 2개 묶음까지 교환한다고 3!로 나누면 안 된다.\n\n<strong class=\"final-answer\">정답: ② 280</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0135",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "평면 위에 10개의 점이 있고, 이 중 4개의 점이 한 직선 위에 있습니다. 이 네 점에서 세 점을 선택한 경우를 제외하면 어떤 세 점도 일직선 위에 있지 않을 때, 이 10개의 점으로 만들 수 있는 삼각형의 개수를 구하시오.",
    "choices": [
      "① 112",
      "② 113",
      "③ 116",
      "④ 117",
      "⑤ 118"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 점을 고르는 전체 경우에서 삼각형이 되지 않는 공선인 세 점을 제외한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 ${}_{10}C_{3}$=120이다.\n지정된 네 점 중 세 점을 고르면 ${}_{4}C_{3}$=4개의 퇴화 삼각형이 생긴다.\n그 밖에는 공선인 세 점이 없으므로 120−4=116이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n네 점 전부를 고르는 것이 아니라 그중 세 점을 고르는 수를 빼야 한다.\n\n<strong class=\"final-answer\">정답: ③ 116</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0136",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "수학 동아리 12명 중 4명의 임원(회장 1명, 부회장 1명, 총무 1명, 서기 1명)을 뽑는 경우의 수와, 같은 12명 중 대표 4명(직책 구분 없음)을 뽑는 경우의 수의 차이를 구하시오.",
    "choices": [
      "① 10890",
      "② 11385",
      "③ 11880",
      "④ 12375",
      "⑤ 12870"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n임원 4명은 서로 다른 직책을 가지지만 대표 네 명은 직책이 없는 차이에 집중한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n임원 선발은 ${}_{12}P_{4}$=12×11×10×9=11880이다.\n대표 선발은 ${}_{12}C_{4}$=11880/24=495이다.\n따라서 차는 11880−495=11385이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n직책 구분 여부가 순열과 조합을 결정한다.\n\n<strong class=\"final-answer\">정답: ② 11385</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0137",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "집합 $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$의 부분집합 중 원소가 3개이고, 연속하는 두 자연수를 포함하지 않는 부분집합의 개수를 구하시오.",
    "choices": [
      "① 10",
      "② 15",
      "③ 20",
      "④ 25",
      "⑤ 30"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n연속하지 않는 세 수를 오름차순 a&lt;b&lt;c로 쓰면 두 간격이 각각 2 이상이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\na,b−1,c−2로 바꾸면 1≤a&lt;b−1&lt;c−2≤6이고 서로 다른 세 수를 고르는 문제이다.\n역으로 세 수에 0,1,2를 더하면 원래 조건이 복원된다.\n따라서 ${}_{6}C_{3}$=20이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n한 칸씩 간격을 제거하는 변환이 일대일 대응인지 확인한다.\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0139",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "좌표 평면에서 원점 $(0,0)$에서 점 $(5,4)$까지 최단 거리로 이동하되, 점 $(2,2)$를 반드시 지나는 경로의 수를 구하시오. (격자선을 따라 한 번에 오른쪽 또는 위쪽으로 한 칸씩 이동)",
    "choices": [
      "① 30",
      "② 40",
      "③ 60",
      "④ 80",
      "⑤ 90"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n최단 경로는 오른쪽 5회, 위쪽 4회를 어떤 순서로 이동하는지에 따라 정해진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n(0,0)에서 (2,2)까지 오른쪽 2회, 위쪽 2회이므로 ${}_{4}C_{2}$=6이다.\n(2,2)에서 (5,4)까지 오른쪽 3회, 위쪽 2회이므로 ${}_{5}C_{2}$=10이다.\n경유점에서 두 경로를 이어 6×10=60이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 구간의 경우의 수를 더하는 것이 아니라 곱한다.\n\n<strong class=\"final-answer\">정답: ③ 60</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0140",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "$\\binom{n}{4} = \\binom{n}{6}$을 만족시키는 자연수 $n$의 값을 구하시오. (단, $n\\geq 6$)",
    "choices": [
      "① 5",
      "② 7",
      "③ 10",
      "④ 11",
      "⑤ 15"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n조합의 비를 이용하면 n이 들어 있는 팩토리얼을 모두 전개할 필요가 없다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nn≥6에서 C(n,6)/C(n,4)=(n−4)(n−5)/(6×5)이다.\n이 비가 1이므로 n²−9n−10=0, (n−10)(n+1)=0이다.\nn=10만 허용된다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n자연수 조건과 조합의 정의 범위를 확인한다.\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0141",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "1부터 20까지의 자연수 중 서로 다른 3개를 택하여 곱했을 때, 그 곱이 짝수인 경우의 수를 구하시오.",
    "choices": [
      "① 1016",
      "② 1018",
      "③ 1019",
      "④ 1020",
      "⑤ 1023"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n곱이 짝수인 것은 세 수 중 하나 이상 짝수가 있는 경우이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 세 수 선택은 ${}_{20}C_{3}$=1140이다.\n반대로 곱이 홀수이려면 세 수 모두 홀수여야 하고 홀수는 10개이므로 ${}_{10}C_{3}$=120이다.\n1140−120=1020이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n짝수가 정확히 한 개뿐인 경우만 세면 두 개 이상인 경우를 빠뜨린다.\n\n<strong class=\"final-answer\">정답: ④ 1020</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0142",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "10명을 A조 5명, B조 5명으로 나눌 때, 특정 2명 P, Q가 같은 조에 속하는 경우의 수를 구하시오.",
    "choices": [
      "① 92",
      "② 102",
      "③ 112",
      "④ 122",
      "⑤ 132"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nP,Q가 A조에 같이 있거나 B조에 같이 있는 두 경우를 나누자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP,Q를 A조에 고정하면 나머지 8명 중 A조에 들어갈 3명은 ${}_{8}C_{3}$=56가지이다.\nB조에 고정하는 경우도 56가지이다.\n조에 이름이 있으므로 두 경우를 더해 112이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조가 서로 구별된다는 조건이 중요하다.\n\n<strong class=\"final-answer\">정답: ③ 112</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0143",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "좌표 평면에서 원점 $(0,0)$에서 점 $(4,3)$까지 최단 거리로 이동하되, 점 $(1,1)$과 $(2,2)$ 중 어느 점도 지나지 않는 경로의 수를 구하시오. (격자선을 따라 한 번에 오른쪽 또는 위쪽으로 한 칸씩 이동)",
    "choices": [
      "① -1",
      "② 7",
      "③ 9",
      "④ 12",
      "⑤ 19"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 금지점을 피하는 조건은 전체에서 각 금지점을 지나는 경로를 제외하는 포함배제로 처리한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 ${}_{7}C_{3}$=35이다.\n(1,1) 경유는 ${}_{2}C_{1}$×${}_{5}C_{2}$=20, (2,2) 경유는 ${}_{4}C_{2}$×${}_{3}C_{1}$=18이다.\n두 점 모두 경유는 ${}_{2}C_{1}$×${}_{2}C_{1}$×${}_{3}C_{1}$=12로 두 번 빠졌으므로 되돌린다.\n35−20−18+12=9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 금지점을 모두 지나는 경로의 중복 차감을 반드시 복원한다.\n\n<strong class=\"final-answer\">정답: ③ 9</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0144",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "집합 $\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$에서 원소 4개를 택하여 만든 부분집합 중, 최댓값과 최솟값의 차이가 7 이상인 부분집합의 개수를 구하시오.",
    "choices": [
      "① 95",
      "② 105",
      "③ 115",
      "④ 125",
      "⑤ 135"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n최솟값 m, 최댓값 m+d를 먼저 고정하면 사이의 두 수만 선택하면 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nd=7이면 m은 1~3, 가운데 후보는 6개이므로 3×${}_{6}C_{2}$=45이다.\nd=8이면 2×${}_{7}C_{2}$=42, d=9이면 1×${}_{8}C_{2}$=28이다.\n합은 45+42+28=115이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최솟값과 최댓값이 결정되면 나머지 수 두 개는 반드시 그 사이에서 고른다.\n\n<strong class=\"final-answer\">정답: ③ 115</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0536",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "8명의 학생 중에서 대표 3명을 뽑는 경우의 수를 구하시오.",
    "choices": [
      "① 46",
      "② 54",
      "③ 56",
      "④ 58",
      "⑤ 60"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n대표 세 명은 서로 다른 직책이 없으므로 조합이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n8명 중 순서 있게 세 명을 뽑는 8×7×6에서 동일한 세 대표의 순서 3!=6을 나눈다.\n336/6=56이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n순서를 구별하는 ${}_{8}P_{3}$과 혼동하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 56</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0538",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "서로 다른 과일 5개와 서로 다른 과자 4개 중에서 과일 2개 이상을 포함하여 총 4개를 선택하는 경우의 수를 구하시오.",
    "choices": [
      "① 101",
      "② 102",
      "③ 103",
      "④ 104",
      "⑤ 105"
    ],
    "answer": 4,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n과일을 적어도 2개 선택하므로 과일의 수가 2,3,4인 경우로 나눈다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n과일 2개·과자 2개는 ${}_{5}C_{2}$×${}_{4}C_{2}$=60, 과일 3개·과자 1개는 ${}_{5}C_{3}$×${}_{4}C_{1}$=40, 과일 4개·과자 0개는 ${}_{5}C_{4}$×${}_{4}C_{0}$=5이다.\n합은 105이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n과자를 하나도 선택하지 않는 경우도 가능하다.\n\n<strong class=\"final-answer\">정답: ⑤ 105</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0017",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "집합 $X = \\{1, 2, 3\\}$에서 집합 $Y = \\{1, 2, 3, 4\\}$로의 함수의 개수를 구하시오.",
    "choices": [
      "① 59",
      "② 62",
      "③ 63",
      "④ 64",
      "⑤ 68"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n함수는 정의역의 각 원소에 공역의 원소를 정확히 하나 지정하면 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nf(1), f(2), f(3)은 각각 1~4 중 하나를 자유롭게 선택할 수 있어 4가지씩이다.\n같은 함숫값도 허용되므로 4×4×4=64이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n일대일함수라는 조건이 없으므로 함숫값의 중복을 허용한다.\n\n<strong class=\"final-answer\">정답: ④ 64</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0018",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "서로 다른 3개의 주사위를 동시에 던질 때, 나오는 눈의 수의 모든 경우의 수는?",
    "choices": [
      "① 18",
      "② 36",
      "③ 108",
      "④ 216",
      "⑤ 720"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n주사위가 서로 다르므로 결과를 첫째·둘째·셋째 주사위의 눈으로 기록한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 주사위의 눈은 1부터 6까지 6가지이다.\n첫 눈을 정해도 나머지 주사위의 가능한 눈은 줄어들지 않으므로 6×6×6=216이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n(1,2,3)과 (3,2,1)은 다른 주사위에 나온 결과이다.\n\n<strong class=\"final-answer\">정답: ④ 216</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0019",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "같은 종류의 사탕 8개를 3명의 학생에게 남김없이 나누어 주는 경우의 수는? (한 개도 받지 못하는 학생이 있을 수 있다.)",
    "choices": [
      "① 36",
      "② 45",
      "③ 55",
      "④ 66",
      "⑤ 78"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 학생이 받는 사탕 수를 각각 x,y,z로 두면 합이 8인 음이 아닌 정수해가 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n사탕 8개를 일렬로 놓고 구분선 2개를 삽입하면 앞·중간·뒤 구역의 사탕 수로 세 학생의 몫이 결정된다.\n10자리 중 2자리를 구분선으로 고르면 ${}_{10}C_{2}$=45이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n아무것도 못 받는 학생이 허용되므로 구분선 두 개가 연속할 수도 있다.\n\n<strong class=\"final-answer\">정답: ② 45</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0020",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $x + y + z = 7$을 만족시키는 양의 정수 $x, y, z$의 모든 순서가 있는 튜플 $(x, y, z)$의 개수는?",
    "choices": [
      "① 10",
      "② 15",
      "③ 20",
      "④ 21",
      "⑤ 28"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx,y,z는 양의 정수이므로 각각 1 이상을 먼저 배정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx'=x−1, y'=y−1, z'=z−1이면 모두 0 이상이고 합이 7−3=4이다.\n4개의 물건과 2개의 구분선을 배열하는 ${}_{6}C_{2}$=15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n음이 아닌 정수해 공식은 최소 1을 반영한 후에 사용한다.\n\n<strong class=\"final-answer\">정답: ② 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0021",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $x + y + z = 10$을 만족시키는 $1 \\leq x \\leq 4$, $y \\geq 2$, $z \\geq 3$인 정수 순서가 있는 튜플 $(x, y, z)$의 개수를 구하시오.",
    "choices": [
      "① 4",
      "② 11",
      "③ 12",
      "④ 14",
      "⑤ 24"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx의 범위가 1~4로 좁으므로 각각의 값을 고정하는 것이 간단하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\ny'=y−2, z'=z−3으로 놓으면 y'+z'=5−x이고 두 수는 0 이상이다.\nx=1,2,3,4일 때 각각 5,4,3,2개씩 존재하므로 5+4+3+2=14이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\ny와 z에는 이미 최소값 2와 3을 배정했으므로 다시 더하지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 14</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0022",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $x + y + z + w = 12$를 만족시키는 음이 아닌 짝수 정수 $(x, y, z, w)$의 순서가 있는 튜플의 개수를 구하시오.",
    "choices": [
      "① 82",
      "② 83",
      "③ 84",
      "④ 88",
      "⑤ 94"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n음이 아닌 짝수는 2의 배수이므로 각 변수를 2로 나누어 보자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx=2a,y=2b,z=2c,w=2d라 하면 a+b+c+d=6이며 모든 변수는 0 이상이다.\n6개의 물건과 구분선 3개를 놓는 ${}_{9}C_{3}$=84이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n짝수에는 0도 포함되어 있으므로 변수에 최소 1을 배정할 필요가 없다.\n\n<strong class=\"final-answer\">정답: ③ 84</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0023",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "부등식 $x_1 + x_2 + x_3 + x_4 \\leq 15$를 만족시키는 음이 아닌 정수 순서가 있는 튜플 $(x_1, x_2, x_3, x_4)$의 개수를 구하시오.",
    "choices": [
      "① 3871",
      "② 3873",
      "③ 3875",
      "④ 3876",
      "⑤ 3877"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n부등식의 남은 여유를 하나의 변수로 두면 등식으로 바꿀 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx5=15−(x1+x2+x3+x4)라 놓으면 x5≥0이고 다섯 변수의 합은 15이다.\nx5는 기존 네 변수가 주어지면 유일하게 결정된다.\n따라서 ${}_{19}C_{4}$=3876이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n등식을 풀 때 추가 변수는 새로 자유롭게 고르는 것이 아니다.\n\n<strong class=\"final-answer\">정답: ④ 3876</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0024",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "집합 $A = \\{1, 2, 3, 4, 5\\}$에서 집합 $B = \\{1, 2, 3, 4, 5\\}$로의 함수 $f$ 중에서 $f(1) \\leq f(2) \\leq f(3) \\leq f(4) \\leq f(5)$를 만족시키는 함수 $f$의 개수를 구하시오.",
    "choices": [
      "① 116",
      "② 126",
      "③ 128",
      "④ 130",
      "⑤ 136"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n함숫값이 비내림차순이면 어떤 값이 몇 번 나타나는지만 알면 함수가 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n공역 1~5 중 5개의 값을 중복 선택한 뒤 작은 순서대로 놓으면 f(1)≤…≤f(5)를 만족한다.\n중복조합은 ${}_{5}H_{5}$=${}_{9}C_{5}$=126이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n선택된 값들의 순서가 정해져 있으므로 다시 5!을 곱하지 않는다.\n\n<strong class=\"final-answer\">정답: ② 126</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0145",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "서로 다른 4개의 문자 a, b, c, d에서 중복을 허락하여 3개를 택해 일렬로 나열하는 경우의 수를 구하시오.",
    "choices": [
      "① 54",
      "② 63",
      "③ 64",
      "④ 68",
      "⑤ 69"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n중복을 허용한다는 것은 앞에서 사용한 문자를 뒤에서도 선택할 수 있다는 뜻이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 자리 4가지, 둘째 자리 4가지, 셋째 자리 4가지이다.\n순서를 구별하므로 중복순열 4³=64이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n서로 다른 세 문자만 고르는 4×3×2와 다르다.\n\n<strong class=\"final-answer\">정답: ③ 64</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0146",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "3가지 종류의 음료에서 중복을 허락하여 5잔을 선택하는 경우의 수는?",
    "choices": [
      "① 15",
      "② 21",
      "③ 35",
      "④ 56",
      "⑤ 243"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n음료 종류별 주문량이 중요하고 주문한 순서는 결과를 바꾸지 않는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n세 종류의 잔 수를 x,y,z라 하면 합이 5인 음이 아닌 정수해이다.\n구분선 2개를 다섯 잔과 함께 놓는 ${}_{7}C_{2}$=21이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n음료 종류가 반복될 수 있지만 정렬 순서를 따질 필요는 없다.\n\n<strong class=\"final-answer\">정답: ② 21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0148",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "0, 1, 2의 세 숫자를 사용하여 만들 수 있는 네 자리 양의 정수의 개수를 구하시오. (중복 사용 가능)",
    "choices": [
      "① 44",
      "② 51",
      "③ 52",
      "④ 54",
      "⑤ 64"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n첫째 자리 0은 네 자리 양의 정수를 만들지 못하므로 첫째 자리만 선택지가 다르다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n천의 자리는 1 또는 2의 2가지이다.\n나머지 백·십·일의 자리는 0,1,2를 각각 독립적으로 선택할 수 있어 3가지씩이다.\n2×3³=54이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n중복 허용이므로 한번 쓴 숫자를 다시 쓸 수 있다.\n\n<strong class=\"final-answer\">정답: ④ 54</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0149",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "$2^5$의 값을 중복순열의 관점에서 해석할 때, 이에 해당하는 상황은?",
    "choices": [
      "① 2개에서 5개를 택하는 중복조합",
      "② 5개에서 2개를 택하는 중복순열",
      "③ 2개에서 5개를 택하는 중복순열",
      "④ 5개에서 2개를 택하는 중복조합",
      "⑤ 2개에서 5개를 택하는 조합"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n거듭제곱의 밑은 각 자리의 선택 수, 지수는 선택하는 자리 수이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n두 개의 원소 중 하나를 선택하는 일을 5번 하면 각 자리의 선택이 2가지이고, 중복을 허용하므로 2×2×2×2×2=2⁵이다.\n따라서 2개에서 5개를 택하는 중복순열이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n${}_{2}H_{5}$는 순서를 무시하는 중복조합이므로 다른 의미이다.\n\n<strong class=\"final-answer\">정답: ③ 2개에서 5개를 택하는 중복순열</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0150",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "같은 종류의 공 6개를 서로 다른 3개의 상자에 넣는 경우의 수는?",
    "choices": [
      "① 18",
      "② 21",
      "③ 28",
      "④ 56",
      "⑤ 729"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n같은 종류의 공은 개별 구별하지 않고 세 상자에 들어가는 공 개수만 기록한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx+y+z=6, x,y,z≥0의 정수해는 공 6개와 구분선 2개를 배열하는 방법과 같다.\n${}_{8}C_{2}$=28이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n상자는 서로 다르므로 (1,2,3)과 (3,2,1)은 다른 배분이다.\n\n<strong class=\"final-answer\">정답: ③ 28</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0152",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "$_5H_2$의 값은?",
    "choices": [
      "① 6",
      "② 10",
      "③ 15",
      "④ 20",
      "⑤ 25"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n중복조합 nHr의 공식은 C(n+r−1,r)이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n5가지에서 2개를 중복 선택하므로 ${}_{5}H_{2}$=${}_{6}C_{2}$=6×5/2=15이다.\n다른 두 종류를 고르는 ${}_{5}C_{2}$=10에 같은 종류 두 개를 고르는 5가지를 더해도 일치한다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n같은 종류를 두 번 고르는 경우까지 포함한다.\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0153",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $x + y + z = 7$의 음이 아닌 정수해의 개수를 구하시오.",
    "choices": [
      "① 34",
      "② 36",
      "③ 39",
      "④ 41",
      "⑤ 46"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n음이 아닌 정수 세 개의 합이 7이라는 조건은 일곱 물건을 세 곳에 배분하는 문제이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n구분선은 두 개 필요하다.\n7개와 구분선 두 개를 배치하는 9자리 중 구분선 위치를 고르면 ${}_{9}C_{2}$=36이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n0을 포함할 수 있으므로 양의 정수해 공식 ${}_{6}C_{2}$를 사용하지 않는다.\n\n<strong class=\"final-answer\">정답: ② 36</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0154",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $x + y + z = 5$를 만족하는 양의 정수 해 $(x, y, z)$의 개수는?",
    "choices": [
      "① 3",
      "② 6",
      "③ 10",
      "④ 15",
      "⑤ 21"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n모든 변수에 1씩 배정하면 5−3=2가 남는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx'=x−1, y'=y−1, z'=z−1의 합은 2이고 모두 0 이상이다.\n물건 2개와 구분선 2개를 놓는 ${}_{4}C_{2}$=6이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최소값을 빼고 남은 양에 중복조합 공식을 적용한다.\n\n<strong class=\"final-answer\">정답: ② 6</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0157",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "빨강, 파랑, 노랑 3색의 구슬 중에서 중복을 허락하여 4개를 선택하되, 빨간 구슬을 적어도 1개 포함하는 경우의 수를 구하시오.",
    "choices": [
      "① 0",
      "② 8",
      "③ 10",
      "④ 11",
      "⑤ 20"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n빨간 구슬이 적어도 하나 있어야 하므로 빨간 구슬 한 개를 미리 포함한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n총 네 개 중 이미 한 개를 선택했으므로 나머지 세 개를 색 3종류에서 중복 선택한다.\n색별 수량의 합이 3인 음이 아닌 정수해로 ${}_{5}C_{2}$=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n미리 선택한 빨강과 나머지 빨강은 같은 색이므로 중복 계산되지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0158",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "1, 2, 3, 4의 숫자를 중복 사용하여 만들 수 있는 세 자리 자연수 중 짝수의 개수는?",
    "choices": [
      "① 16",
      "② 24",
      "③ 32",
      "④ 48",
      "⑤ 64"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n짝수의 일의 자리는 2 또는 4이어야 하고 앞의 두 자리는 아무 숫자나 가능하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n백의 자리 4가지, 십의 자리 4가지, 일의 자리 2가지이다.\n중복 사용 가능하므로 4×4×2=32이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n앞에서 사용한 숫자를 제외하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 32</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0161",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $x + y + z = 10$을 만족하는 음이 아닌 정수 해 중에서 $x \\leq 3$인 해의 개수를 구하시오.",
    "choices": [
      "① 28",
      "② 34",
      "③ 37",
      "④ 38",
      "⑤ 39"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx가 0~3 중 하나이므로 고정한 x에 대해 y,z의 합을 구하는 방식이 유용하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx=0이면 y+z=10의 해 11개, x=1이면 10개, x=2이면 9개, x=3이면 8개이다.\n11+10+9+8=38이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n각 경우의 x가 다르므로 해들이 겹치지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 38</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0164",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "같은 종류의 사탕 10개를 3명의 학생에게 나누어 줄 때, 각 학생이 적어도 2개씩 받는 경우의 수를 구하시오.",
    "choices": [
      "① 14",
      "② 15",
      "③ 17",
      "④ 19",
      "⑤ 25"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n각 학생에게 적어도 두 개씩이므로 사탕 6개는 먼저 배정해 놓는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n남은 사탕 4개를 세 학생에게 자유롭게 나누면 된다.\n구분선 2개와 함께 6자리 중 구분선 위치를 정하는 ${}_{6}C_{2}$=15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최소 배정량을 두 번 빼거나 세 학생에게 모두 1개씩만 배정해서는 안 된다.\n\n<strong class=\"final-answer\">정답: ② 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0165",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "집합 $\\{1, 2, 3, 4\\}$에서 집합 $\\{1, 2, 3, 4\\}$로의 함수 $f$ 중에서 $f(1) + f(2) + f(3) + f(4) = 10$을 만족하는 함수의 개수는?",
    "choices": [
      "① 44",
      "② 56",
      "③ 64",
      "④ 80",
      "⑤ 84"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n각 함숫값이 1~4라는 제한이 있으므로 1씩 빼서 0~3으로 바꾼다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\na_i=f(i)−1이면 네 변수의 합은 6이다.\n상한 없이 세면 ${}_{9}C_{3}$=84이다.\n한 변수가 4 이상이면 그 변수에서 4를 빼 합 2인 ${}_{5}C_{3}$=10개가 된다.\n이러한 경우가 네 변수마다 있고 둘 이상이 4일 수 없어 84−4×10=44이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n각 함숫값의 상한 4를 잊으면 전체 84개를 답하게 된다.\n\n<strong class=\"final-answer\">정답: ① 44</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0167",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "1 이상 4 이하의 정수를 원소로 가지는 길이 5인 비내림차순 수열 $(a_1, a_2, a_3, a_4, a_5)$ (즉, $a_1 \\leq a_2 \\leq a_3 \\leq a_4 \\leq a_5$)의 개수를 구하시오.",
    "choices": [
      "① 55",
      "② 56",
      "③ 59",
      "④ 60",
      "⑤ 61"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n비내림차순에서는 같은 수의 반복을 허용하되 선택된 수들의 순서가 유일하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n길이 5 수열을 구성하는 1,2,3,4의 등장 횟수를 각각 a,b,c,d라 하자. 합은 5이고 모두 0 이상이다.\n구분선 3개를 놓는 ${}_{8}C_{3}$=56이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n같은 수를 여러 번 사용할 수 있다.\n\n<strong class=\"final-answer\">정답: ② 56</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0168",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $x + y + z + w = 9$를 만족하는 양의 짝수 해 $(x, y, z, w)$의 개수는? (단, $x, y, z, w$는 모두 양의 짝수)",
    "choices": [
      "① 불가능 (해 없음)",
      "② 1",
      "③ 4",
      "④ 10",
      "⑤ 20"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n양의 짝수라는 조건만으로 합의 홀짝 성질을 판단할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 변수는 2,4,6,… 중 하나로 모두 2의 배수이다.\n따라서 네 수의 합은 반드시 2의 배수여야 한다.\n우변 9는 홀수이므로 어떤 조합도 등식을 만족할 수 없다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n복잡한 중복조합 계산 전에 가능한 해가 있는지 확인하자.\n\n<strong class=\"final-answer\">정답: ① 불가능 (해 없음)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0169",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $x + y + z = 10$을 만족하는 음이 아닌 정수 해 중에서 $x \\leq 5,\\, y \\leq 5,\\, z \\leq 5$인 해의 개수는?",
    "choices": [
      "① 12",
      "② 18",
      "③ 21",
      "④ 27",
      "⑤ 36"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n각 변수의 상한이 모두 5라는 점을 이용해 5에서의 부족량으로 바꿔 보자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\na=5−x,b=5−y,c=5−z로 놓으면 a,b,c≥0이고 합은 15−10=5이다.\n합이 5이므로 각 변수는 자동으로 5 이하이다.\n${}_{7}C_{2}$=21개이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n변환한 해에서 원래 해로 되돌아갈 수 있으며 상한도 자동으로 만족한다.\n\n<strong class=\"final-answer\">정답: ③ 21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0170",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "집합 $X = \\{1, 2, 3, 4\\}$에서 집합 $X$로의 함수 $f$ 중에서 $f(1) \\leq f(2) \\leq f(3) \\leq f(4)$이고 $f(1) + f(4) = 5$를 만족하는 함수의 개수를 구하시오.",
    "choices": [
      "① 10",
      "② 13",
      "③ 16",
      "④ 17",
      "⑤ 23"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nf(1)과 f(4)는 각각 최솟값과 최댓값이므로 합이 5인 가능한 조합만 찾자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nf(1),f(4)=(1,4)일 때 가운데 두 값은 1~4에서 중복 선택하므로 ${}_{4}H_{2}$=${}_{5}C_{2}$=10개이다.\n(2,3)이면 ${}_{2}H_{2}$=${}_{3}C_{2}$=3개이다.\n10+3=13이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n(4,1)과 (3,2)는 비내림차순 조건에 어긋난다.\n\n<strong class=\"final-answer\">정답: ② 13</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0171",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "양의 정수 $n$에 대하여, $a + b + c + d = n$을 만족하는 음이 아닌 정수 해의 수가 $120$일 때, $n$의 값은?",
    "choices": [
      "① 7",
      "② 8",
      "③ 9",
      "④ 10",
      "⑤ 11"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n네 개의 음이 아닌 정수 합이 n인 경우, 구분선은 세 개 필요하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n해의 수는 C(n+3,3)이다.\nC(9,3)=84, C(10,3)=120, C(11,3)=165로 n이 커질수록 조합은 증가한다.\n따라서 n+3=10이고 n=7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n구분선 수는 변수 수보다 하나 작다.\n\n<strong class=\"final-answer\">정답: ① 7</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0172",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "$x + y + z = 15$를 만족하는 음이 아닌 정수 해 중에서 $x, y, z$가 모두 짝수인 해의 개수를 구하시오.",
    "choices": [
      "① -10",
      "② -5",
      "③ -2",
      "④ 0",
      "⑤ 1"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n각 변수는 모두 짝수이므로 합의 홀짝을 먼저 검사한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx=2a,y=2b,z=2c로 놓으면 2(a+b+c)=15가 된다.\n왼쪽은 짝수이고 오른쪽은 홀수이므로 정수 a,b,c가 존재할 수 없다.\n해의 수는 0이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n0도 짝수이지만 홀수 합을 만들 수 없는 것은 마찬가지다.\n\n<strong class=\"final-answer\">정답: ④ 0</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0173",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "집합 $\\{1, 2, 3, 4, 5\\}$에서 집합 $\\{1, 2, 3, 4, 5\\}$로의 함수 $f$ 중에서 $f(1) \\leq f(2) \\leq f(3)$이고 $f(3) < f(4) < f(5)$를 만족하는 함수의 개수는?",
    "choices": [
      "① 15",
      "② 18",
      "③ 21",
      "④ 24",
      "⑤ 30"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nf(3)을 고정하면 앞 두 값의 상한과 뒤 두 값의 하한이 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nf(3)=1이면 앞 1개와 뒤 ${}_{4}C_{2}$=6개, 2이면 앞 ${}_{3}C_{2}$=3개와 뒤 ${}_{3}C_{2}$=3개, 3이면 앞 ${}_{4}C_{2}$=6개와 뒤 ${}_{2}C_{2}$=1개이다.\n6+9+6=21이다.\nf(3)이 4 이상이면 더 큰 두 값이 없다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n앞의 약한 부등식은 중복조합, 뒤의 엄격한 부등식은 일반 조합을 쓴다.\n\n<strong class=\"final-answer\">정답: ③ 21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0174",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "다항식 $(x_1 + x_2 + x_3)^4$를 전개할 때, 서로 다른 항의 개수는?",
    "choices": [
      "① 10",
      "② 12",
      "③ 15",
      "④ 20",
      "⑤ 81"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n다항식의 항 하나는 각 변수의 지수 세 개가 결정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx1^a x2^b x3^c에서 a+b+c=4인 음이 아닌 정수해를 세면 서로 다른 항의 수가 된다.\n구분선 두 개를 이용하여 ${}_{6}C_{2}$=15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n항의 개수와 각 항의 계수는 서로 다른 개념이다.\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0176",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $2x + y + z = 10$을 만족하는 음이 아닌 정수 해 $(x, y, z)$의 개수는?",
    "choices": [
      "① 18",
      "② 24",
      "③ 30",
      "④ 36",
      "⑤ 42"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n2x가 10 이하이므로 x는 0부터 5까지 가능하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 x에 대해 y+z=10−2x이고 두 변수는 0 이상이다.\nx=0,1,2,3,4,5의 해의 수는 각각 11,9,7,5,3,1이다.\n모두 더하면 36이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nx=5일 때 y=z=0인 해도 포함해야 한다.\n\n<strong class=\"final-answer\">정답: ④ 36</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0025",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(x + 2)^5$의 전개식에서 $x^3$의 계수를 구하시오.",
    "choices": [
      "① 36",
      "② 37",
      "③ 38",
      "④ 40",
      "⑤ 50"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n다섯 개의 (x+2) 인수에서 x를 세 번 골라야 x³이 생긴다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx를 고를 인수는 ${}_{5}C_{3}$=10가지이며 나머지 두 인수에서 상수 2를 골라 2²=4가 곱해진다.\n따라서 계수는 10×4=40이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n이항계수뿐 아니라 상수의 거듭제곱도 함께 곱한다.\n\n<strong class=\"final-answer\">정답: ④ 40</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0026",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1 + x)^8$의 전개식에서 $x^3$의 계수는?",
    "choices": [
      "① 28",
      "② 42",
      "③ 56",
      "④ 70",
      "⑤ 84"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n전개식에서 x³이 되려면 여덟 인수 중 정확히 세 개에서 x를 고른다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n다른 다섯 인수는 상수 1을 선택하므로 각 선택의 계수는 1이다.\nx를 택하는 인수의 조합 ${}_{8}C_{3}$=8×7×6/6=56이 계수이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nx³의 계수이므로 x³ 자체를 답하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 56</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0027",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$\\left(x + \\frac{1}{x}\\right)^6$의 전개식에서 상수항을 구하시오.",
    "choices": [
      "① 10",
      "② 19",
      "③ 20",
      "④ 23",
      "⑤ 25"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n상수항은 x의 지수가 0인 항이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1/x를 k번 고르면 x는 6−k번 선택되어 지수 합은 6−k−k=6−2k이다.\n6−2k=0이면 k=3이다.\n1/x를 고르는 인수 3개의 조합 ${}_{6}C_{3}$=20이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분수항이 있으므로 지수를 더할 때 음의 지수를 고려한다.\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0028",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(2x - 1)^4$의 전개식에서 $x^2$의 계수는?",
    "choices": [
      "① 8",
      "② 16",
      "③ 24",
      "④ 32",
      "⑤ 48"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx²을 만들려면 네 인수 중 두 개에서 2x를 선택한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n나머지 두 인수는 −1을 선택한다.\n두 2x의 곱은 4x², 두 −1의 곱은 1이다.\n선택 방법은 ${}_{4}C_{2}$=6가지이므로 계수는 6×4=24이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n음수 상수 두 개의 곱은 양수이다.\n\n<strong class=\"final-answer\">정답: ③ 24</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0029",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$\\left(x^2 + \\frac{1}{x}\\right)^6$의 전개식에서 $x^3$의 계수는?",
    "choices": [
      "① 6",
      "② 10",
      "③ 15",
      "④ 20",
      "⑤ 30"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx²와 1/x의 지수가 서로 다르므로 먼저 일반항의 지수를 세운다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx²를 k개, 1/x를 6−k개 고르면 지수는 2k−(6−k)=3k−6이다.\n이 값이 3이면 k=3이다.\n따라서 ${}_{6}C_{3}$=20이 계수이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n인수의 거듭제곱 지수를 정확하게 계산한다.\n\n<strong class=\"final-answer\">정답: ④ 20</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0030",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1+x)^{10}$의 전개식에서 $x^4$의 계수와 $x^5$의 계수의 비를 가장 간단한 정수비 $a:b$로 나타낼 때, $a + b$의 값을 구하시오.",
    "choices": [
      "① 6",
      "② 8",
      "③ 11",
      "④ 14",
      "⑤ 16"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 항의 계수를 각각 조합으로 표현한 후 정수비를 약분한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx⁴의 계수는 ${}_{10}C_{4}$=210, x⁵의 계수는 ${}_{10}C_{5}$=252이다.\n공약수 42로 나누면 5:6이고 a+b=5+6=11이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n210+252가 아니라 가장 간단한 비의 두 수를 더한다.\n\n<strong class=\"final-answer\">정답: ③ 11</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0031",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1 + x + x^2)^8$의 전개식에서 $x^4$의 계수를 구하시오.",
    "choices": [
      "① 261",
      "② 263",
      "③ 265",
      "④ 266",
      "⑤ 276"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx⁴을 만들기 위해 x²을 몇 번 선택하는지 기준으로 경우를 나눈다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx² 0번이면 x 4번·1 4번: ${}_{8}C_{4}$=70. x² 1번이면 x 2번·1 5번: 8×${}_{7}C_{2}$=168. x² 2번이면 x 0번·1 6번: ${}_{8}C_{2}$=28. 세 항의 기여를 합하여 266이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n같은 차수의 항이 서로 다른 선택으로 생기므로 모두 더한다.\n\n<strong class=\"final-answer\">정답: ④ 266</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0032",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "다항식 $(1+x)^n$의 전개에서 $x^3$의 계수가 $x^2$의 계수의 3배일 때, 자연수 $n$의 값을 구하시오. (단, $n\\geq 2$)",
    "choices": [
      "① 6",
      "② 9",
      "③ 11",
      "④ 12",
      "⑤ 16"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx³의 계수 C(n,3)과 x²의 계수 C(n,2)의 비가 3이라는 조건을 식으로 쓴다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nn≥2에서 C(n,2)&gt;0이다.\nC(n,3)/C(n,2)=(n−2)/3=3이므로 n−2=9, n=11이다.\n${}_{11}C_{3}$=165, ${}_{11}C_{2}$=55로 조건을 확인할 수 있다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분모가 0이 아닌 자연수 범위를 확인하고 약분한다.\n\n<strong class=\"final-answer\">정답: ③ 11</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0177",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1 + x)^5$를 전개할 때, $x^3$의 계수를 구하시오.",
    "choices": [
      "① 5",
      "② 9",
      "③ 10",
      "④ 13",
      "⑤ 15"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx³은 다섯 인수 가운데 세 인수에서 x를 고르면 만들어진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n나머지 두 개에서는 1을 선택한다.\n계수 ${}_{5}C_{3}$=5×4×3/(3×2×1)=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n지수 3은 x를 선택하는 횟수이다.\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0178",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(a + b)^6$의 전개식에서 $a^4b^2$의 계수는?",
    "choices": [
      "① 6",
      "② 10",
      "③ 15",
      "④ 20",
      "⑤ 30"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\na⁴b²의 지수 합이 6이므로 여섯 인수에서 a를 네 번, b를 두 번 골라야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n어느 두 인수에서 b를 고를지만 정하면 나머지는 a로 결정된다.\n경우의 수 ${}_{6}C_{2}$=15가 계수이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\na와 b 각각의 선택 수를 따로 곱하면 같은 항을 중복 센다.\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0179",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$_7C_0 + _7C_1 + _7C_2 + \\cdots + _7C_7$의 값을 구하시오.",
    "choices": [
      "① 118",
      "② 123",
      "③ 128",
      "④ 130",
      "⑤ 133"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항정리의 계수 전체 합은 전개식에 x=1을 대입하면 얻어진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n(1+x)⁷의 전개에 x=1을 넣으면 각 x의 거듭제곱이 1이 된다.\n따라서 C(7,0)+…+C(7,7)=(1+1)⁷=128이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n각 계수를 일일이 계산할 필요가 없다.\n\n<strong class=\"final-answer\">정답: ③ 128</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0181",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1-x)^4$의 전개식에서 $x^3$의 계수는?",
    "choices": [
      "① -4",
      "② -1",
      "③ 1",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx³을 얻는 선택에서는 −x를 정확히 세 번 고른다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n−x 세 개의 곱이 −x³이므로 부호는 음수이다.\n네 인수 중 세 군데를 고르는 방법은 ${}_{4}C_{3}$=4이다.\n따라서 계수는 −4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n홀수 번의 음수 곱은 음수라는 점을 확인한다.\n\n<strong class=\"final-answer\">정답: ① -4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0184",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(a - b)^5$의 전개식에서 $a^2b^3$의 계수는?",
    "choices": [
      "① -20",
      "② -10",
      "③ 5",
      "④ 10",
      "⑤ 20"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\na²b³의 지수에 맞추어 −b를 세 번, a를 두 번 선택한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n−b를 고르는 위치는 ${}_{5}C_{3}$=10가지이다.\n각 선택의 부호는 (−1)³=−1이므로 계수는 −10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조합 값만 계산하면 부호를 잃는다.\n\n<strong class=\"final-answer\">정답: ② -10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0185",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(2x + 3)^5$의 전개식에서 $x^3$의 계수를 구하시오.",
    "choices": [
      "① 717",
      "② 718",
      "③ 720",
      "④ 721",
      "⑤ 722"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n2x를 세 번 고르면 x³이 만들어지고, 나머지 두 인수에서는 3을 고른다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n위치 선택 ${}_{5}C_{3}$=10, 수치 계수 2³×3²=8×9=72이다.\n총 계수는 10×72=720이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nx의 계수 2 및 상수 3의 거듭제곱을 모두 반영한다.\n\n<strong class=\"final-answer\">정답: ③ 720</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0186",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1+x)^8$의 전개식에서 $x^3$의 계수와 $x^4$의 계수의 비 $\\frac{_8C_3}{_8C_4}$는?",
    "choices": [
      "① $\\frac{4}{5}$",
      "② $\\frac{5}{6}$",
      "③ $\\frac{7}{8}$",
      "④ $1$",
      "⑤ $\\frac{8}{5}$"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n계수의 비는 이항계수 두 개의 비와 같다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n${}_{8}C_{3}$=56이고 ${}_{8}C_{4}$=70이다.\n따라서 비는 56/70=4/5이다.\n또는 연속 계수의 비 4/(8−3)=4/5를 이용할 수 있다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n기약분수로 약분한다.\n\n<strong class=\"final-answer\">정답: ① $\\frac{4}{5}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0188",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$_8C_0 - _8C_1 + _8C_2 - _8C_3 + \\cdots + _8C_8$의 값은?",
    "choices": [
      "① $-1$",
      "② $0$",
      "③ $1$",
      "④ $128$",
      "⑤ $256$"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n짝수 번째 항은 양수, 홀수 번째 항은 음수인 이항계수의 교대 합이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n이항정리 (1+x)⁸에 x=−1을 대입한다.\n결과는 (1−1)⁸=0이며 주어진 모든 항을 정확히 포함한다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n교대 부호를 유지해서 대입해야 한다.\n\n<strong class=\"final-answer\">정답: ② $0$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0190",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1 + 2x)^6$의 전개식에서 $x^4$의 계수를 구하시오.",
    "choices": [
      "① 237",
      "② 239",
      "③ 240",
      "④ 243",
      "⑤ 245"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx⁴을 만들려면 6개 인수에서 2x를 네 번 골라야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n나머지 두 인수는 1이다.\n고르는 방법 ${}_{6}C_{4}$=15이고 수치 계수 2⁴=16이므로 전체는 15×16=240이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조합 15는 항을 만드는 선택 수일 뿐 계수 자체는 아니다.\n\n<strong class=\"final-answer\">정답: ③ 240</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0191",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1+x)^{10}$의 전개식에서 $x^4$의 계수를 $a$, $x^6$의 계수를 $b$라 할 때, $a + b$의 값은?",
    "choices": [
      "① 210",
      "② 330",
      "③ 420",
      "④ 462",
      "⑤ 504"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항계수는 C(n,r)=C(n,n−r)의 대칭성을 가진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx⁴와 x⁶은 각각 C(10,4)와 C(10,6)으로 서로 같다.\n${}_{10}C_{4}$=210이므로 a+b=210+210=420이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n차수가 다른 두 항이라도 계수는 같을 수 있다.\n\n<strong class=\"final-answer\">정답: ③ 420</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0192",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(x^2 + 1)^5$의 전개식에서 $x^6$의 계수는?",
    "choices": [
      "① 1",
      "② 5",
      "③ 10",
      "④ 20",
      "⑤ 40"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx²을 k번 선택하면 지수는 2k이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx⁶을 얻으려면 2k=6에서 k=3이다.\n다섯 인수 중 세 개를 골라 x²을 선택하고 나머지는 1을 선택한다.\n${}_{5}C_{3}$=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nx⁶이라고 해서 여섯 개의 인수에서 x를 골라야 하는 것은 아니다.\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0193",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(x + \\frac{2}{x})^8$의 전개식에서 $x^2$의 계수를 구하시오.",
    "choices": [
      "① 443",
      "② 444",
      "③ 445",
      "④ 447",
      "⑤ 448"
    ],
    "answer": 4,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n2/x를 선택한 횟수를 k로 놓고 항의 지수를 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx를 8−k번 고르고 2/x를 k번 고르면 지수는 8−2k이다.\n8−2k=2이므로 k=3. 선택 ${}_{8}C_{3}$=56과 수치 계수 2³=8을 곱하여 448이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n음의 지수와 숫자 2의 거듭제곱을 모두 고려한다.\n\n<strong class=\"final-answer\">정답: ⑤ 448</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0194",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1+x)^{12}$의 전개식에서 계수가 최대인 항의 $x$의 차수는?",
    "choices": [
      "① 4",
      "② 5",
      "③ 6",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항계수는 중앙으로 갈수록 커지고 중앙을 지난 뒤 작아진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nC(12,r+1)/C(12,r)=(12−r)/(r+1)이다.\nr≤5에서는 1보다 크고 r≥6에서는 1보다 작다.\n그러므로 r=6일 때 계수가 가장 크다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최댓값인 계수를 계산하는 것이 아니라 그 항의 차수를 구한다.\n\n<strong class=\"final-answer\">정답: ③ 6</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0196",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1+x)^{10}$의 전개식에서 $_{10}C_0 + _{10}C_2 + _{10}C_4 + \\cdots + _{10}C_{10}$의 값을 구하시오.",
    "choices": [
      "① 509",
      "② 511",
      "③ 512",
      "④ 515",
      "⑤ 516"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n짝수 차수의 계수만 남기기 위해 x=1과 x=−1의 두 전개를 이용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n두 전개를 더하면 홀수 차수 항은 서로 소거되고 짝수 차수의 계수만 두 배로 남는다.\n따라서 짝수 계수의 합은 (2¹⁰+0¹⁰)/2=512이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n전체 계수 합 1024와 짝수 차수 계수 합을 구별한다.\n\n<strong class=\"final-answer\">정답: ③ 512</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0197",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1 + x + x^2)^4$의 전개식에서 $x^4$의 계수는?",
    "choices": [
      "① 13",
      "② 15",
      "③ 19",
      "④ 24",
      "⑤ 31"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx⁴을 이루는 방식은 x²을 고르는 횟수에 따라 달라진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx²을 0번 고르면 x 4개로 1가지, 1번 고르면 x 2개·1 한 개로 4×3=12가지, 2번 고르면 나머지 두 개는 1이므로 ${}_{4}C_{2}$=6가지이다.\n합 1+12+6=19이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n가능한 지수 조합을 모두 세고 서로 더한다.\n\n<strong class=\"final-answer\">정답: ③ 19</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0198",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$11^5$을 $100$으로 나눈 나머지를 구하시오.",
    "choices": [
      "① 47",
      "② 51",
      "③ 53",
      "④ 55",
      "⑤ 56"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n11=10+1로 쓰면 100의 배수 항을 쉽게 찾아낼 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n(10+1)⁵=1+5×10+C(5,2)×10²+…이다.\n10² 이상의 거듭제곱을 포함한 항은 모두 100으로 나누어떨어진다.\n남은 1+50=51이 나머지이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n큰 수 11⁵을 직접 계산할 필요가 없다.\n\n<strong class=\"final-answer\">정답: ② 51</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0199",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1+x)^n$의 전개식에서 $x^2$의 계수가 $x$의 계수의 4배일 때, 자연수 $n$의 값은?",
    "choices": [
      "① 7",
      "② 8",
      "③ 9",
      "④ 10",
      "⑤ 11"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx²의 계수는 C(n,2), x의 계수는 n이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nC(n,2)=4n이므로 n(n−1)/2=4n이다.\nn은 양의 정수라 양변을 n으로 나눌 수 있다.\n(n−1)/2=4에서 n=9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nn=0은 자연수 범위와 주어진 조건을 만족하는 후보로 보지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 9</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0200",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(x - \\frac{1}{x})^9$의 전개식에서 $x^3$의 계수는?",
    "choices": [
      "① $-84$",
      "② $-36$",
      "③ $36$",
      "④ $84$",
      "⑤ $126$"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n−1/x를 k번 고르면 x는 9−k번 선택된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n일반항의 지수는 9−2k이다.\n지수가 3이려면 k=3이다. −1/x를 세 번 고르므로 부호는 음수이며 계수는 −${}_{9}C_{3}$=−84이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n지수를 맞춘 후 부호를 따로 확인한다.\n\n<strong class=\"final-answer\">정답: ① $-84$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0201",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1 + x)^{20}$의 전개식에서 $_{20}C_r$이 최대가 되는 $r$의 값을 구하시오.",
    "choices": [
      "① 0",
      "② 10",
      "③ 13",
      "④ 15",
      "⑤ 20"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n연속하는 이항계수의 크기 비를 조사하면 최댓값의 위치를 알 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nC(20,r+1)/C(20,r)=(20−r)/(r+1). r≤9에서 1보다 크고 r≥10에서는 1보다 작으므로 C(20,10)까지 증가한 뒤 감소한다.\nr=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최댓값이 되는 r을 구한다.\n\n<strong class=\"final-answer\">정답: ② 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0202",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$\\sum_{k=0}^{10} k \\cdot _{10}C_k$의 값은?",
    "choices": [
      "① $2560$",
      "② $5120$",
      "③ $10240$",
      "④ $15360$",
      "⑤ $20480$"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nkC(10,k)는 열 명 중 k명을 뽑고 그중 한 명을 특별히 지정하는 수로 볼 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n특별한 한 명을 먼저 10가지로 고른 뒤 남은 9명 중 k−1명을 선택하면 10C(9,k−1)이다.\n합은 10×(1+1)⁹=10×512=5120이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nk=0인 항은 0이다.\n\n<strong class=\"final-answer\">정답: ② $5120$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0204",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1+x)^{20}$의 전개식에서 $x^{10}$의 계수를 구하시오.",
    "choices": [
      "① 184753",
      "② 184754",
      "③ 184755",
      "④ 184756",
      "⑤ 184760"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nx¹⁰을 만들려면 20개 인수 중 10개에서 x를 골라야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n계수는 C(20,10)=20!/(10!×10!)이다.\n20×19×…×11을 10×9×…×1로 나누어 184756을 얻는다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n이항정리의 중앙계수에 해당한다.\n\n<strong class=\"final-answer\">정답: ④ 184756</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0205",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$3^{20}$을 $8$로 나눈 나머지를 구하시오.",
    "choices": [
      "① -9",
      "② -2",
      "③ 1",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n3의 거듭제곱을 8로 나눈 나머지의 규칙을 찾는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n3²=9=8+1이므로 3²를 8로 나누면 나머지가 1이다.\n3²⁰=(3²)¹⁰이므로 나머지는 1¹⁰=1이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n거듭제곱 전체를 직접 계산할 필요가 없다.\n\n<strong class=\"final-answer\">정답: ③ 1</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0206",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(1+x)^n$의 전개식에서 $_{n}C_0 + 2\\cdot_{n}C_1 + 2^2\\cdot_{n}C_2 + \\cdots + 2^n\\cdot_{n}C_n = 729$일 때, $n$의 값은?",
    "choices": [
      "① 4",
      "② 5",
      "③ 6",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n주어진 합은 이항정리에서 x의 자리에 2를 대입한 형태이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nC(n,0)+2C(n,1)+…+2ⁿC(n,n)=(1+2)ⁿ=3ⁿ이다.\n729=3⁶이므로 n=6이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n밑 3의 거듭제곱은 자연수 n에서 서로 다르다.\n\n<strong class=\"final-answer\">정답: ③ 6</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0207",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(x + y + z)^5$의 전개식에서 서로 다른 항의 개수는?",
    "choices": [
      "① 15",
      "② 21",
      "③ 35",
      "④ 56",
      "⑤ 125"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n서로 다른 항은 x,y,z에 붙는 지수의 조합으로 구별된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n항 xᵃyᵇzᶜ에서 a+b+c=5이고 세 지수는 0 이상이다.\n물건 5개와 구분선 두 개의 배열 ${}_{7}C_{2}$=21이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n동일한 지수 조합으로 만들어지는 여러 선택은 한 항으로 합쳐진다.\n\n<strong class=\"final-answer\">정답: ② 21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0208",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$\\sum_{k=0}^{10} k^2 \\cdot _{10}C_k$의 값은?",
    "choices": [
      "① $15360$",
      "② $25600$",
      "③ $28160$",
      "④ $30720$",
      "⑤ $51200$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nk²를 k(k−1)+k로 바꾸면 이항계수의 유용한 관계를 두 번 활용할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nk(k−1)C(10,k)=10×9C(8,k−2)이므로 그 합은 90×2⁸=23040이다.\nkC(10,k)의 합은 10×2⁹=5120이다.\n두 값을 합하면 28160이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nk²의 합을 (k의 합)²로 바꾸면 안 된다.\n\n<strong class=\"final-answer\">정답: ③ $28160$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0033",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 던질 때, 3 이상의 눈이 나올 확률은?",
    "choices": [
      "① $\\frac{1}{6}$",
      "② $\\frac{1}{3}$",
      "③ $\\frac{1}{2}$",
      "④ $\\frac{2}{3}$",
      "⑤ $\\frac{5}{6}$"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n공정한 주사위의 전체 결과는 1~6의 여섯 가지로 같은 확률이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n3 이상의 눈은 3,4,5,6의 네 가지이다.\n조건을 만족하는 결과의 수를 전체 결과 수로 나누면 4/6=2/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n'이상'이므로 3 자체를 포함한다.\n\n<strong class=\"final-answer\">정답: ④ $\\frac{2}{3}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0034",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 동전을 3번 던질 때, 적어도 1번 앞면이 나올 확률은?",
    "choices": [
      "① $\\frac{1}{8}$",
      "② $\\frac{3}{8}$",
      "③ $\\frac{1}{2}$",
      "④ $\\frac{5}{8}$",
      "⑤ $\\frac{7}{8}$"
    ],
    "answer": 4,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n적어도 한 번 앞면이 나오는 사건은 한 번도 앞면이 나오지 않는 사건의 여사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n동전을 세 번 던지면 2³=8개의 같은 가능성 결과가 있다.\n모두 뒷면인 결과 하나의 확률은 1/8이다.\n따라서 1−1/8=7/8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n앞면이 정확히 한 번인 경우만 계산하면 부족하다.\n\n<strong class=\"final-answer\">정답: ⑤ $\\frac{7}{8}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0035",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 20까지의 자연수가 하나씩 적힌 20장의 카드에서 한 장을 뽑을 때, 3의 배수 또는 5의 배수가 적힌 카드를 뽑을 확률은?",
    "choices": [
      "① $\\frac{3}{10}$",
      "② $\\frac{7}{20}$",
      "③ $\\frac{2}{5}$",
      "④ $\\frac{9}{20}$",
      "⑤ $\\frac{1}{2}$"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n3의 배수와 5의 배수를 각각 세면 두 조건을 모두 만족하는 수가 중복된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n3의 배수는 3,6,9,12,15,18의 6개이고 5의 배수는 5,10,15,20의 4개이다.\n공통인 15 하나를 빼면 9개이다.\n전체 20장 중 9장이므로 9/20이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n합집합에서는 교집합을 한 번 빼야 한다.\n\n<strong class=\"final-answer\">정답: ④ $\\frac{9}{20}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0036",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "A 주머니에는 빨간 공 2개, 파란 공 3개가 있고, B 주머니에는 빨간 공 4개, 파란 공 1개가 있다. 각 주머니에서 공을 1개씩 꺼낼 때, 두 공의 색이 같을 확률은?",
    "choices": [
      "① $\\frac{7}{25}$",
      "② $\\frac{9}{25}$",
      "③ $\\frac{11}{25}$",
      "④ $\\frac{13}{25}$",
      "⑤ $\\frac{3}{5}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 공의 색이 같다는 조건을 빨강 두 개와 파랑 두 개로 나눈다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n빨강 두 개의 확률은 (2/5)(4/5)=8/25이고 파랑 두 개의 확률은 (3/5)(1/5)=3/25이다.\n두 사건은 동시에 일어나지 않으므로 합은 11/25이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n주머니마다 빨강·파랑의 비율이 서로 다르다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{11}{25}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0037",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "주머니에 흰 공 4개, 검은 공 3개가 들어 있다. 2개의 공을 동시에 꺼낼 때, 2개 모두 흰 공일 확률을 구하시오. (기약분수의 분자와 분모의 합을 답하시오.)",
    "choices": [
      "① 4",
      "② 8",
      "③ 9",
      "④ 12",
      "⑤ 14"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 공을 동시에 꺼내므로 순서 없이 선택하는 조합으로 확률을 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 7개 중 2개는 ${}_{7}C_{2}$=21가지, 두 공이 흰색인 선택은 ${}_{4}C_{2}$=6가지이다.\n6/21=2/7이다.\n문제는 확률 자체가 아니라 기약분수의 합이므로 2+7=9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분자와 분모의 합은 반드시 약분한 뒤 구한다.\n\n<strong class=\"final-answer\">정답: ③ 9</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0039",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "빨간 공 3개, 흰 공 4개, 파란 공 5개가 들어 있는 주머니에서 공을 하나씩 3개 꺼낸다(비복원). 꺼낸 3개의 공이 모두 다른 색일 확률을 구하시오. (기약분수의 분모를 답하시오.)",
    "choices": [
      "① 11",
      "② 14",
      "③ 15",
      "④ 16",
      "⑤ 21"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n서로 다른 색 세 개를 뽑으려면 빨강·흰색·파랑을 하나씩 선택해야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 12개 중 세 공을 고르는 방법은 ${}_{12}C_{3}$=220, 각 색 한 개씩은 3×4×5=60가지이다.\n순서 없는 선택으로 계산해도 동일한 확률 60/220=3/11을 얻는다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n비복원 추출이고 문제는 기약분수의 분모 11을 요구한다.\n\n<strong class=\"final-answer\">정답: ① 11</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0040",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "상자 안에 1부터 9까지의 자연수가 적힌 공이 하나씩 들어 있다. 이 중 3개를 동시에 꺼낼 때, 꺼낸 세 수의 곱이 짝수일 확률은?",
    "choices": [
      "① $\\frac{31}{42}$",
      "② $\\frac{37}{42}$",
      "③ $\\frac{5}{6}$",
      "④ $\\frac{41}{42}$",
      "⑤ $\\frac{20}{21}$"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n곱이 짝수라면 적어도 하나의 짝수가 선택되었다는 뜻이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 세 공의 조합은 ${}_{9}C_{3}$=84이다.\n모두 홀수인 경우만 실패이며 홀수 1,3,5,7,9에서 3개를 고른 ${}_{5}C_{3}$=10가지이다.\n1−10/84=37/42이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n합의 짝수 조건과 곱의 짝수 조건을 혼동하지 않는다.\n\n<strong class=\"final-answer\">정답: ② $\\frac{37}{42}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0209",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 한 번 던질 때, 3의 배수의 눈이 나올 확률은?",
    "choices": [
      "① 1/6",
      "② 1/3",
      "③ 1/2",
      "④ 2/3",
      "⑤ 5/6"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n주사위에는 1,2,3,4,5,6의 결과가 각각 같은 확률로 나타난다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n3의 배수는 3,6 두 가지이다.\n따라서 6개 중 성공한 결과가 2개로 2/6=1/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n3의 배수에는 6도 포함한다.\n\n<strong class=\"final-answer\">정답: ② 1/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0210",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "52장의 트럼프 카드에서 1장을 뽑을 때, 하트가 나올 확률은?",
    "choices": [
      "① 1/13",
      "② 1/4",
      "③ 1/2",
      "④ 3/4",
      "⑤ 4/13"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n52장의 일반 트럼프는 네 종류의 무늬가 각각 13장이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n하트가 나오는 사건의 결과 수는 13이다.\n모든 카드가 같은 가능성을 갖고 선택되므로 13/52=1/4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조커가 없는 52장이라는 조건을 사용한다.\n\n<strong class=\"final-answer\">정답: ② 1/4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0211",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "동전 한 개를 두 번 던질 때, 두 번 모두 앞면이 나올 확률은?",
    "choices": [
      "① 1/8",
      "② 1/4",
      "③ 1/3",
      "④ 1/2",
      "⑤ 3/4"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 번의 동전 던지기를 HH, HT, TH, TT로 나타낼 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n독립인 두 시행의 네 결과는 같은 확률을 갖는다.\n두 번 모두 앞면인 HH는 하나뿐이므로 1/4이다.\n곱셈으로도 (1/2)²=1/4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nHT와 TH는 시행 순서가 다르므로 구별한다.\n\n<strong class=\"final-answer\">정답: ② 1/4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0212",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 한 번 던질 때, 짝수 또는 5 이상의 눈이 나올 확률은?",
    "choices": [
      "① 1/3",
      "② 1/2",
      "③ 2/3",
      "④ 5/6",
      "⑤ 1"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n짝수인 눈과 5 이상인 눈을 각각 집합으로 기록한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n짝수는 2,4,6, 5 이상은 5,6이다.\n공통인 6을 한 번만 포함하면 2,4,5,6의 네 개이다.\n확률은 4/6=2/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n짝수 3개와 5 이상 2개를 그대로 더하면 6을 두 번 센다.\n\n<strong class=\"final-answer\">정답: ③ 2/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0213",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 한 번 던질 때, 홀수의 눈이 나올 확률은?",
    "choices": [
      "① 1/6",
      "② 1/3",
      "③ 1/2",
      "④ 2/3",
      "⑤ 5/6"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n한 주사위에서 홀수인 눈과 짝수인 눈이 각각 몇 개인지 센다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n홀수는 1,3,5의 세 가지이고 전체 눈은 6가지이다.\n3/6=1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n공정한 주사위라는 전제가 있어 경우의 수 비율로 계산한다.\n\n<strong class=\"final-answer\">정답: ③ 1/2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0214",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 10까지 자연수가 적힌 카드 10장에서 1장을 뽑을 때, 소수가 적힌 카드를 뽑을 확률을 구하시오. (답을 기약분수로 나타낼 때, 분자와 분모의 합을 구하시오.)",
    "choices": [
      "① 5",
      "② 7",
      "③ 9",
      "④ 11",
      "⑤ 12"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n소수는 1보다 크고 1과 자기 자신으로만 나누어떨어지는 자연수이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1~10 중 소수는 2,3,5,7의 네 개이다.\n확률은 4/10=2/5이므로 문제에서 요구한 합은 2+5=7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n1은 소수가 아니고 2는 소수이다.\n\n<strong class=\"final-answer\">정답: ② 7</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0215",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "빨간 공 3개와 파란 공 2개가 들어 있는 주머니에서 1개를 꺼낼 때, 빨간 공이 나올 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 4",
      "② 6",
      "③ 8",
      "④ 10",
      "⑤ 13"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n주머니에는 빨간 공 3개와 파란 공 2개, 총 5개가 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n모든 공을 같은 확률로 꺼내므로 빨간 공 사건은 5개 중 3개이다.\n확률 3/5는 이미 기약분수이므로 p+q=8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\np와 q는 약분한 분자와 분모이다.\n\n<strong class=\"final-answer\">정답: ③ 8</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0216",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "동전 한 개를 3번 던질 때, 앞면이 정확히 1번 나올 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 8",
      "② 9",
      "③ 11",
      "④ 15",
      "⑤ 21"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n앞면이 정확히 한 번이면 세 시행 중 앞면이 나온 위치만 정하면 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nH,T,T 또는 T,H,T 또는 T,T,H의 3가지이다.\n전체는 2³=8개 결과로 확률 3/8이다.\n합은 3+8=11이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n앞면이 적어도 한 번인 경우와 다르다.\n\n<strong class=\"final-answer\">정답: ③ 11</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0217",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 한 번 던질 때, 2 이하 또는 5 이상의 눈이 나올 확률은?",
    "choices": [
      "① 1/3",
      "② 1/2",
      "③ 2/3",
      "④ 5/6",
      "⑤ 1"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n조건이 두 구간으로 나뉘지만 서로 겹치는 눈은 없다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n2 이하의 눈은 1,2이고 5 이상의 눈은 5,6이다.\n네 결과 모두 조건을 만족한다.\n확률은 4/6=2/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n중간 눈 3,4는 포함되지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 2/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0219",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 한 번 던질 때, 4 이하의 눈이 나오지 않을 확률은?",
    "choices": [
      "① 1/6",
      "② 1/3",
      "③ 1/2",
      "④ 2/3",
      "⑤ 5/6"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n4 이하의 눈이 나오지 않는다는 것은 4보다 큰 눈이 나온다는 뜻이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n가능한 결과 중 5,6 두 개만 성공이다.\n확률은 2/6=1/3이다.\n여사건 공식을 이용해 1−4/6으로 구해도 같다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n4는 '4 이하' 사건에 들어 있으므로 그 여사건에 포함되지 않는다.\n\n<strong class=\"final-answer\">정답: ② 1/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0220",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "주사위 두 개를 동시에 던질 때, 두 눈의 합이 4가 될 확률은?",
    "choices": [
      "① 1/18",
      "② 1/12",
      "③ 1/9",
      "④ 1/6",
      "⑤ 5/36"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 주사위는 서로 구별하여 순서쌍으로 표현하는 것이 편리하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n합 4를 만드는 순서쌍은 (1,3),(2,2),(3,1)이다.\n전체 순서쌍은 6×6=36개이고 성공은 3개이므로 3/36=1/12이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n(1,3)과 (3,1)은 서로 다른 결과이다.\n\n<strong class=\"final-answer\">정답: ② 1/12</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0221",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "두 사건 $A$, $B$가 서로 배반이고 $P(A) = 0.3$, $P(B) = 0.5$일 때, $P(A \\cup B)$의 값은?",
    "choices": [
      "① 0.15",
      "② 0.5",
      "③ 0.65",
      "④ 0.8",
      "⑤ 1"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n배반이라는 말은 A와 B가 동시에 발생할 수 없다는 의미이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=0이다.\n합집합은 P(A)+P(B)−P(A∩B)이므로 0.3+0.5−0=0.8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n배반과 독립은 다른 조건이다.\n\n<strong class=\"final-answer\">정답: ④ 0.8</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0222",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "주사위 두 개를 동시에 던질 때, 적어도 하나가 6인 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 43",
      "② 44",
      "③ 47",
      "④ 48",
      "⑤ 57"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n적어도 하나가 6인 경우는 두 주사위 모두 6이 아닌 경우의 여사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 주사위가 6이 아닐 확률은 5/6이고 독립이므로 함께 실패할 확률은 25/36이다.\n따라서 1−25/36=11/36이다.\np+q=47이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 주사위 모두 6인 결과도 성공에 포함해야 한다.\n\n<strong class=\"final-answer\">정답: ③ 47</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0223",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "두 사건 $A$, $B$에 대해 $P(A) = 0.4$, $P(B) = 0.5$, $P(A \\cap B) = 0.2$일 때, $P(A \\cup B)$의 값에 10을 곱한 값을 구하시오.",
    "choices": [
      "① 3",
      "② 6",
      "③ 7",
      "④ 8",
      "⑤ 10"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 사건의 합집합에는 교집합이 포함되므로 중복 계산에 유의한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∪B)=0.4+0.5−0.2=0.7이다.\n마지막에 문제에서 요구한 대로 10을 곱하면 7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n교집합을 빼기 전 두 확률의 합만 사용하는 것은 오류이다.\n\n<strong class=\"final-answer\">정답: ③ 7</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0224",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "동전 한 개를 4번 던질 때, 앞면이 적어도 1번 나올 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 26",
      "② 31",
      "③ 34",
      "④ 35",
      "⑤ 36"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n한 번 이상 앞면이 나오는 여러 경우를 직접 세기보다 모두 뒷면인 하나의 경우를 제외한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n네 번 모두 뒷면 확률은 (1/2)⁴=1/16이다.\n여사건은 15/16이다.\n분자와 분모의 합은 15+16=31이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n네 번째 결과까지 모두 고려한다.\n\n<strong class=\"final-answer\">정답: ② 31</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0225",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "주머니에 빨간 공 4개, 파란 공 3개, 노란 공 2개가 들어 있다. 이 주머니에서 공을 하나씩 비복원으로 2개를 꺼낼 때, 2개가 같은 색일 확률은?",
    "choices": [
      "① 5/18",
      "② 2/9",
      "③ 1/3",
      "④ 11/36",
      "⑤ 7/18"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n같은 색인 쌍은 빨강 두 개, 파랑 두 개, 노랑 두 개로 나눌 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 ${}_{9}C_{2}$=36가지, 빨강 ${}_{4}C_{2}$=6, 파랑 ${}_{3}C_{2}$=3, 노랑 ${}_{2}C_{2}$=1이다.\n순서 없이 세어도 비복원 확률은 같으므로 (6+3+1)/36=5/18이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n색마다 공의 개수가 다르므로 세 색의 확률이 같다고 가정하지 않는다.\n\n<strong class=\"final-answer\">정답: ① 5/18</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0228",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "흰 공 5개, 검은 공 4개가 들어 있는 주머니에서 비복원으로 3개를 꺼낼 때, 흰 공이 2개이고 검은 공이 1개일 확률은?",
    "choices": [
      "① 10/21",
      "② 5/14",
      "③ 3/7",
      "④ 20/63",
      "⑤ 4/9"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n흰 공 두 개와 검은 공 한 개를 고르는 조건부 수량 조합 문제이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 9개 중 세 개는 ${}_{9}C_{3}$=84가지이다.\n흰 공 5개 중 2개를 ${}_{5}C_{2}$=10가지, 검은 공 4개 중 1개를 4가지로 고르면 40가지이다.\n40/84=10/21이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n꺼내는 순서가 아니라 선택한 공의 집합을 기준으로 센다.\n\n<strong class=\"final-answer\">정답: ① 10/21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0229",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "두 사건 $A$, $B$가 독립이고 $P(A^c) = \\frac{2}{3}$, $P(A \\cup B) = \\frac{5}{6}$일 때, $P(B)$의 값은?",
    "choices": [
      "① 5/12",
      "② 1/2",
      "③ 3/4",
      "④ 13/20",
      "⑤ 11/12"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n합집합의 여사건은 A도 B도 발생하지 않는 사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP((A∪B)^c)=1−5/6=1/6이다.\n독립 사건의 여사건도 독립이므로 (2/3)(1−P(B))=1/6이다.\n1−P(B)=1/4, 따라서 P(B)=3/4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nP(A)=1−2/3=1/3이라는 점을 대입해 합집합 공식으로 검산해도 된다.\n\n<strong class=\"final-answer\">정답: ③ 3/4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0230",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "A 주머니에 빨간 공 2개, 흰 공 3개가 있고, B 주머니에 빨간 공 4개, 흰 공 1개가 있다. 동전을 던져 앞면이면 A에서, 뒷면이면 B에서 공 1개를 꺼낼 때, 빨간 공이 나올 확률을 $\\frac{p}{q}$라 하자. $p \\times q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 10",
      "② 11",
      "③ 14",
      "④ 15",
      "⑤ 20"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n동전 결과에 따라 선택한 주머니가 달라지므로 주머니별 확률을 가중 평균한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA를 선택해 빨간 공을 뽑는 확률은 (1/2)(2/5)=1/5이고 B에서는 (1/2)(4/5)=2/5이다.\n합은 3/5이다.\n요구한 p×q=15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 주머니 중 하나를 선택하는 확률 1/2를 곱해야 한다.\n\n<strong class=\"final-answer\">정답: ④ 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0231",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "10명의 학생 중에서 4명의 대표를 뽑을 때, 특정 2명이 모두 대표에 포함될 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 7",
      "② 15",
      "③ 17",
      "④ 19",
      "⑤ 22"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n특정 두 명이 대표에 모두 포함된 상태에서 남은 두 자리를 정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 대표 구성은 ${}_{10}C_{4}$=210이다.\n두 명을 고정하면 남은 8명 중 두 명을 선택하는 ${}_{8}C_{2}$=28가지이다.\n확률 28/210=2/15이며 합은 17이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n정답은 대표 구성의 수가 아니라 확률의 기약분수 두 수의 합이다.\n\n<strong class=\"final-answer\">정답: ③ 17</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0232",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 3번 던질 때, 나온 눈의 최댓값이 5일 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 272",
      "② 274",
      "③ 277",
      "④ 280",
      "⑤ 287"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n최댓값이 정확히 5가 되려면 모든 눈이 5 이하여야 하고 적어도 하나가 5여야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n5 이하인 세 눈의 순서 있는 결과는 5³=125개, 4 이하인 것은 4³=64개이다.\n차 61개를 전체 6³=216으로 나누면 61/216이다.\n합은 277이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최댓값이 5인 경우에는 모두 4 이하인 경우가 포함되지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 277</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0233",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 9까지의 자연수가 하나씩 적힌 9장의 카드에서 비복원으로 3장을 뽑을 때, 뽑은 세 수의 합이 짝수일 확률은?",
    "choices": [
      "① 11/21",
      "② 13/21",
      "③ 2/3",
      "④ 5/7",
      "⑤ 17/21"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 정수의 합이 짝수이려면 홀수 개수가 0개 또는 2개여야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1~9에는 홀수 5개, 짝수 4개가 있다.\n홀수 0개인 경우 ${}_{4}C_{3}$=4, 홀수 2개인 경우 ${}_{5}C_{2}$×${}_{4}C_{1}$=40이다.\n전체 ${}_{9}C_{3}$=84 중 44가지이므로 44/84=11/21이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n홀수 개수가 1개나 3개인 경우 합은 홀수이다.\n\n<strong class=\"final-answer\">정답: ① 11/21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0234",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "A, B, C 세 사람이 각각 독립적으로 과녁을 한 번씩 쏜다. A가 맞힐 확률은 $\\frac{1}{2}$, B가 맞힐 확률은 $\\frac{1}{3}$, C가 맞힐 확률은 $\\frac{1}{4}$일 때, 적어도 한 명이 맞힐 확률은?",
    "choices": [
      "① 1/2",
      "② 7/12",
      "③ 2/3",
      "④ 3/4",
      "⑤ 11/12"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n적어도 한 명이 맞히는 사건의 여사건은 세 사람 모두 빗맞히는 사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n세 사람의 실패 확률은 각각 1/2,2/3,3/4이다.\n독립이므로 모두 실패할 확률은 (1/2)(2/3)(3/4)=1/4이다.\n따라서 성공은 1−1/4=3/4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n각 사람의 성공 확률을 그냥 더하면 여러 명이 맞히는 경우를 중복 계산한다.\n\n<strong class=\"final-answer\">정답: ④ 3/4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0236",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "주사위 2개를 동시에 던지는 시행을 2번 반복할 때, 두 눈의 합이 7인 경우가 적어도 1번 나올 확률은?",
    "choices": [
      "① 1/6",
      "② 5/18",
      "③ 11/36",
      "④ 1/3",
      "⑤ 91/216"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n한 번의 시행에서 두 주사위 합이 7인 확률을 먼저 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n합이 7인 순서쌍은 (1,6)부터 (6,1)까지 6개로 6/36=1/6이다.\n두 시행 모두 실패할 확률은 (5/6)²=25/36이다.\n적어도 한 번 성공할 확률은 11/36이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n시행 하나는 주사위 두 개를 동시에 던지는 사건 전체이다.\n\n<strong class=\"final-answer\">정답: ③ 11/36</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0237",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "검은 공 5개, 흰 공 4개가 들어 있는 주머니에서 비복원으로 공을 하나씩 꺼낸다. 3번째로 꺼낸 공이 처음으로 흰 공일 확률은?",
    "choices": [
      "① 5/21",
      "② 10/63",
      "③ 4/21",
      "④ 10/21",
      "⑤ 20/63"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 번째가 처음 흰 공이라는 말은 앞 두 공이 모두 검은 공이어야 한다는 뜻이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 검은 공은 5/9, 그다음 검은 공은 4/8, 마지막 흰 공은 4/7이다.\n비복원이라 분모와 남은 검은 공 수가 감소한다.\n곱은 80/504=10/63이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n세 번째에 흰 공이 나오는 확률과 처음 흰 공이 세 번째인 확률은 다르다.\n\n<strong class=\"final-answer\">정답: ② 10/63</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0238",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "A, B 두 팀이 시합을 하여 먼저 3승을 하는 팀이 우승한다. 매 시합에서 A가 이길 확률이 $\\frac{2}{3}$이고 비기는 것은 없다고 할 때, A가 정확히 4번째 시합에서 우승할 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수, 각 시합은 독립)",
    "choices": [
      "① 33",
      "② 35",
      "③ 38",
      "④ 39",
      "⑤ 45"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA가 네 번째 경기에서 우승하려면 첫 세 경기에서 정확히 두 번 이기고 마지막에 이겨야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 세 경기 중 A의 두 승리 위치는 ${}_{3}C_{2}$=3가지이다.\n각 경로의 확률은 A 승리 세 번과 패배 한 번을 곱한 (2/3)³(1/3)=8/81이다.\n전체 24/81=8/27이고 합은 35이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n네 경기 중 임의의 세 승리를 고르는 ${}_{4}C_{3}$은 세 번째 경기에서 이미 끝나는 경우를 포함한다.\n\n<strong class=\"final-answer\">정답: ② 35</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0239",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 10까지 자연수가 적힌 카드 10장에서 비복원으로 3장을 뽑을 때, 뽑은 세 수가 연속하는 세 자연수일 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 11",
      "② 13",
      "③ 16",
      "④ 21",
      "⑤ 26"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n연속 세 자연수는 가장 작은 수를 알면 나머지 두 수가 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n가능한 집합은 {1,2,3}부터 {8,9,10}까지 8개이다.\n전체 ${}_{10}C_{3}$=120가지이므로 8/120=1/15이다.\n합은 16이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n비복원으로 뽑은 세 카드 자체를 세므로 순서는 필요 없다.\n\n<strong class=\"final-answer\">정답: ③ 16</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0240",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "세 개의 주사위를 동시에 던질 때, 나온 세 눈이 모두 다를 확률을 $\\frac{p}{q}$라 하자. $p \\times q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 43",
      "② 45",
      "③ 47",
      "④ 49",
      "⑤ 55"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 주사위의 눈을 구별하고 앞서 나온 눈이 다시 나오지 않도록 세자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 눈은 6가지, 둘째는 첫 눈을 제외한 5가지, 셋째는 앞 두 눈을 제외한 4가지이다.\n성공 120개를 전체 216개로 나누면 5/9이다.\n곱은 45이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최종 답은 기약분수의 분자와 분모의 곱이다.\n\n<strong class=\"final-answer\">정답: ② 45</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0502",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 10까지의 자연수가 하나씩 적힌 10장의 카드 중에서 한 장을 뽑을 때, 짝수가 적힌 카드를 뽑을 확률을 구하시오.",
    "choices": [
      "① \\(\\dfrac{1}{5}\\)",
      "② \\(\\dfrac{3}{10}\\)",
      "③ \\(\\dfrac{2}{5}\\)",
      "④ \\(\\dfrac{1}{2}\\)",
      "⑤ \\(\\dfrac{3}{5}\\)"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n1부터 10까지 중 짝수는 2로 나누어떨어지는 수이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n2,4,6,8,10의 5장이 조건을 만족한다.\n전체 카드가 10장이므로 확률은 5/10=1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n짝수 카드의 수를 전체 카드 수로 나누어야 한다.\n\n<strong class=\"final-answer\">정답: ④ \\(\\dfrac{1}{2}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0503",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "흰 공 4개, 검은 공 6개가 들어 있는 주머니에서 공 1개를 꺼낼 때, 흰 공이 나올 확률을 구하시오.",
    "choices": [
      "① \\(\\dfrac{1}{5}\\)",
      "② \\(\\dfrac{3}{10}\\)",
      "③ \\(\\dfrac{2}{5}\\)",
      "④ \\(\\dfrac{1}{2}\\)",
      "⑤ \\(\\dfrac{3}{5}\\)"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n전체 공은 흰 공과 검은 공을 더한 10개이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n모든 공 하나를 꺼낼 가능성이 같으므로 흰 공 4개가 성공이다.\n확률은 4/10=2/5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n4/6은 흰 공과 검은 공의 개수 비이지 전체에 대한 확률이 아니다.\n\n<strong class=\"final-answer\">정답: ③ \\(\\dfrac{2}{5}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0504",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "두 개의 동전을 동시에 던질 때, 적어도 한 개가 앞면이 나올 확률을 구하시오.",
    "choices": [
      "① \\(\\dfrac{1}{4}\\)",
      "② \\(\\dfrac{1}{2}\\)",
      "③ \\(\\dfrac{3}{4}\\)",
      "④ \\(\\dfrac{1}{3}\\)",
      "⑤ 1"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n동전 두 개 중 적어도 한 개 앞면이 나오는 사건의 여사건은 모두 뒷면이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nHH,HT,TH,TT 네 결과 중 TT만 제외한다.\n따라서 3/4이다.\n또는 1−(1/2)²=3/4로 계산한다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 개 모두 앞면인 경우도 포함된다.\n\n<strong class=\"final-answer\">정답: ③ \\(\\dfrac{3}{4}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0507",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "서로 독립인 두 사건 \\(A\\), \\(B\\)에 대하여 \\(P(A) = \\dfrac{1}{3}\\), \\(P(B) = \\dfrac{1}{4}\\)일 때, \\(P(A \\cap B)\\)의 값은?",
    "choices": [
      "① \\(\\dfrac{1}{12}\\)",
      "② \\(\\dfrac{1}{7}\\)",
      "③ \\(\\dfrac{1}{6}\\)",
      "④ \\(\\dfrac{7}{12}\\)",
      "⑤ \\(\\dfrac{1}{2}\\)"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 사건이 독립이라는 것은 한 사건의 발생이 다른 사건 확률을 바꾸지 않는다는 의미이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n따라서 교집합 확률은 P(A∩B)=P(A)P(B)=(1/3)(1/4)=1/12이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n서로 배반이라고 잘못 해석하면 0을 답하게 된다.\n\n<strong class=\"final-answer\">정답: ① \\(\\dfrac{1}{12}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0508",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "주머니에 빨간 공 3개, 파란 공 5개, 노란 공 2개가 들어 있다. 이 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 2개 모두 파란 공일 확률은?",
    "choices": [
      "① \\(\\dfrac{1}{9}\\)",
      "② \\(\\dfrac{2}{9}\\)",
      "③ \\(\\dfrac{1}{4}\\)",
      "④ \\(\\dfrac{5}{18}\\)",
      "⑤ \\(\\dfrac{1}{3}\\)"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n동시에 공 두 개를 고르는 전체 경우와 둘 다 파란 경우를 조합으로 세자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 공은 3+5+2=10개이며 ${}_{10}C_{2}$=45가지이다.\n파란 공 5개 중 두 개는 ${}_{5}C_{2}$=10가지이므로 확률 10/45=2/9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n비복원 추출에서는 같은 공을 두 번 선택할 수 없다.\n\n<strong class=\"final-answer\">정답: ② \\(\\dfrac{2}{9}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0509",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 두 번 던질 때, 나오는 눈의 합이 8인 경우의 수를 구하시오.",
    "choices": [
      "① 1",
      "② 2",
      "③ 5",
      "④ 7",
      "⑤ 10"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n첫 번째 눈 a를 정하면 합이 8이 되기 위한 두 번째 눈 b=8−a가 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n두 눈이 모두 1~6이어야 하므로 가능한 쌍은 (2,6),(3,5),(4,4),(5,3),(6,2)의 다섯 개이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n(1,7),(7,1)은 주사위 눈의 범위를 벗어난다.\n\n<strong class=\"final-answer\">정답: ③ 5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0510",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "서로 독립인 두 사건 \\(A\\), \\(B\\)에 대하여 \\(P(A) = \\dfrac{2}{5}\\), \\(P(B) = \\dfrac{1}{3}\\)일 때, \\(P(A^c \\cap B^c)\\)의 값은?",
    "choices": [
      "① \\(\\dfrac{1}{5}\\)",
      "② \\(\\dfrac{4}{15}\\)",
      "③ \\(\\dfrac{2}{5}\\)",
      "④ \\(\\dfrac{7}{15}\\)",
      "⑤ \\(\\dfrac{8}{15}\\)"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n한 사건이 일어나지 않을 확률은 1에서 그 사건 확률을 뺀 값이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A^c)=3/5, P(B^c)=2/3이다.\nA,B가 독립이면 여사건들도 독립이므로 두 확률의 곱 (3/5)(2/3)=2/5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n교집합을 합집합으로 혼동하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ \\(\\dfrac{2}{5}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0512",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "주머니에 1부터 6까지의 자연수가 하나씩 적힌 6개의 공이 들어 있다. 이 주머니에서 임의로 하나의 공을 꺼내어 적힌 수를 확인한 후 다시 넣는 시행을 3번 반복할 때, 꺼낸 공에 적힌 세 수의 합이 짝수인 경우의 수를 구하시오.",
    "choices": [
      "① 103",
      "② 106",
      "③ 107",
      "④ 108",
      "⑤ 109"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 수의 합이 짝수가 되려면 홀수가 0개 또는 2개이어야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n매 추출마다 홀수 3개, 짝수 3개 중 선택한다.\n모두 짝수인 경우 3³=27개, 홀수 위치 두 개는 ${}_{3}C_{2}$=3가지로 3×3³=81개이다.\n합은 108이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n복원추출이라 동일한 수가 다시 나올 수 있다.\n\n<strong class=\"final-answer\">정답: ④ 108</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0513",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 5까지의 자연수가 하나씩 적힌 5장의 카드를 일렬로 나열할 때, 양 끝에 놓인 카드에 적힌 수가 모두 홀수일 확률은?",
    "choices": [
      "① \\(\\dfrac{1}{10}\\)",
      "② \\(\\dfrac{3}{20}\\)",
      "③ \\(\\dfrac{3}{10}\\)",
      "④ \\(\\dfrac{2}{5}\\)",
      "⑤ \\(\\dfrac{1}{2}\\)"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n양 끝의 두 자리만 조건의 영향을 받으므로 두 위치를 먼저 채우자.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n홀수는 1,3,5 세 개이다.\n왼쪽 끝 홀수는 3가지, 오른쪽 끝은 남은 홀수 2가지이다.\n전체 양 끝 선택은 5×4=20가지로 확률 6/20=3/10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n가운데 세 자리의 배열 수 3!은 분자와 분모에서 서로 소거된다.\n\n<strong class=\"final-answer\">정답: ③ \\(\\dfrac{3}{10}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0514",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "흰 공 3개, 검은 공 4개가 들어 있는 주머니에서 임의로 3개의 공을 동시에 꺼낼 때, 흰 공 1개, 검은 공 2개가 나올 확률과 흰 공 2개, 검은 공 1개가 나올 확률의 합을 \\(\\dfrac{p}{35}\\)라 하자. \\(p\\)의 값을 구하시오.",
    "choices": [
      "① 20",
      "② 29",
      "③ 30",
      "④ 32",
      "⑤ 35"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n흰 공과 검은 공이 모두 들어가는 두 경우의 수를 합친다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 ${}_{7}C_{3}$=35이다.\n흰 공 1개·검은 공 2개는 ${}_{3}C_{1}$×${}_{4}C_{2}$=18, 흰 공 2개·검은 공 1개는 ${}_{3}C_{2}$×${}_{4}C_{1}$=12이다.\n합 30이므로 확률 30/35에서 p=30이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\np/35는 기약분수 조건이 아니므로 약분한 분자를 답하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 30</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0543",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 8까지의 자연수가 하나씩 적힌 8장의 카드 중에서 3장을 동시에 뽑을 때, 뽑은 카드에 적힌 세 수의 합이 짝수일 확률은?",
    "choices": [
      "① $\\frac{5}{14}$",
      "② $\\frac{3}{7}$",
      "③ $\\frac{1}{2}$",
      "④ $\\frac{4}{7}$",
      "⑤ $\\frac{9}{14}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n합이 짝수인 조건은 홀수 개수가 0개 또는 2개이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1~8에 짝수 4개, 홀수 4개가 있다.\n짝수 세 개는 ${}_{4}C_{3}$=4, 홀수 두 개와 짝수 한 개는 ${}_{4}C_{2}$×4=24이다.\n전체 ${}_{8}C_{3}$=56 중 28개이므로 1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n동시 추출이므로 세 카드의 위치를 순열로 계산할 필요가 없다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{2}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0041",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 A, B에 대하여 $P(A) = \\frac{1}{2}$, $P(A \\cap B) = \\frac{1}{5}$일 때, $P(B|A)$의 값은?",
    "choices": [
      "① $\\frac{1}{5}$",
      "② $\\frac{3}{10}$",
      "③ $\\frac{2}{5}$",
      "④ $\\frac{1}{2}$",
      "⑤ $\\frac{3}{5}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA가 일어났다는 조건에서는 전체 표본공간을 A로 좁혀야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(B∣A)=P(A∩B)/P(A)이다.\n주어진 1/5를 1/2로 나누면 (1/5)×2=2/5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분모로 P(B)를 사용하면 조건의 방향이 뒤바뀐다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{2}{5}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0042",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 A, B가 서로 독립이고 $P(A) = \\frac{1}{3}$, $P(B) = \\frac{1}{4}$일 때, $P(A \\cup B)$의 값은?",
    "choices": [
      "① $\\frac{1}{4}$",
      "② $\\frac{1}{3}$",
      "③ $\\frac{1}{2}$",
      "④ $\\frac{7}{12}$",
      "⑤ $\\frac{3}{4}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n독립 사건의 합집합을 구할 때 먼저 교집합 확률을 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=(1/3)(1/4)=1/12이다.\n따라서 P(A∪B)=1/3+1/4−1/12=(4+3−1)/12=1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 사건이 독립이어도 교집합이 0이라는 뜻은 아니다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{2}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0043",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "주머니에 1부터 10까지의 자연수가 적힌 공 10개가 있다. 한 개를 꺼냈을 때, 꺼낸 공에 적힌 수가 4 이상인 것을 알았다. 이때 그 수가 짝수일 확률은?",
    "choices": [
      "① $\\frac{2}{7}$",
      "② $\\frac{3}{7}$",
      "③ $\\frac{4}{7}$",
      "④ $\\frac{5}{7}$",
      "⑤ $\\frac{6}{7}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n꺼낸 공이 4 이상이라고 알려졌으므로 가능한 수는 4부터 10까지로 줄어든다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n조건 표본공간 4,5,6,7,8,9,10에는 7개의 수가 있고 그중 짝수는 4,6,8,10 네 개이다.\n조건부확률은 4/7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n전체 공 10개가 아니라 조건을 만족하는 7개를 분모로 한다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{4}{7}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0044",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 A, B에 대하여 $P(A) = \\frac{2}{5}$, $P(B|A) = \\frac{1}{3}$, $P(B|A^c) = \\frac{2}{3}$일 때, $P(B)$의 값을 구하시오. (기약분수의 분자를 답하시오.)",
    "choices": [
      "① -2",
      "② 5",
      "③ 8",
      "④ 9",
      "⑤ 13"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n사건 B는 A가 발생한 경우와 발생하지 않은 경우로 나눌 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A^c)=3/5이다.\nP(A∩B)=(2/5)(1/3)=2/15, P(A^c∩B)=(3/5)(2/3)=6/15이다.\n합은 8/15이므로 분자 8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조건부확률을 더할 때 각 조건 사건의 확률을 곱한다.\n\n<strong class=\"final-answer\">정답: ③ 8</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0046",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 A, B에 대하여 $P(A) = \\frac{1}{3}$, $P(B) = \\frac{1}{2}$, $P(A|B) = \\frac{1}{4}$일 때, $P(A \\cup B)$의 값은?",
    "choices": [
      "① $\\frac{5}{12}$",
      "② $\\frac{1}{2}$",
      "③ $\\frac{7}{12}$",
      "④ $\\frac{2}{3}$",
      "⑤ $\\frac{17}{24}$"
    ],
    "answer": 4,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n합집합을 구하려면 주어진 조건부확률에서 교집합을 복원한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=P(A∣B)P(B)=(1/4)(1/2)=1/8이다.\n합집합은 1/3+1/2−1/8=(8+12−3)/24=17/24이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nP(A∣B)는 교집합 P(A∩B) 그 자체가 아니다.\n\n<strong class=\"final-answer\">정답: ⑤ $\\frac{17}{24}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0047",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "세 상자 A, B, C가 있다. A에는 흰 공 3개, 검은 공 2개, B에는 흰 공 1개, 검은 공 4개, C에는 흰 공 4개, 검은 공 1개가 들어 있다. 주사위를 던져 1, 2가 나오면 A에서, 3, 4가 나오면 B에서, 5, 6이 나오면 C에서 공 1개를 꺼낸다. 꺼낸 공이 흰 공일 때, 그것이 B 상자에서 나왔을 확률을 구하시오. (기약분수의 분자를 답하시오.)",
    "choices": [
      "① -9",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 11"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n흰 공이 나왔다는 조건에서 상자 B가 선택되었을 확률을 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 상자의 선택 확률은 1/3이다.\n흰 공을 뽑는 조건부확률은 각각 3/5,1/5,4/5이다.\n전체 흰 공 확률은 (1/3)(8/5)=8/15이고 B에서 흰 공일 확률은 1/15이다.\n비는 1/8이므로 분자 1이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n상자 선택 확률이 같더라도 흰 공이 나올 확률은 다르다.\n\n<strong class=\"final-answer\">정답: ② 1</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0048",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "양성 판정의 민감도가 99%, 특이도가 95%인 검사가 있다. 전체 인구의 0.1%가 해당 질병에 걸려 있을 때, 양성 판정을 받은 사람이 실제로 질병에 걸렸을 확률을 구하시오. (소수 셋째 자리에서 반올림하여 소수 둘째 자리까지 구한 후, 100을 곱하여 정수로 답하시오.)",
    "choices": [
      "① -8",
      "② -3",
      "③ 2",
      "④ 5",
      "⑤ 12"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n양성 판정은 실제 질병이 있는 사람의 양성과 질병이 없는 사람의 거짓 양성으로 나뉜다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n십만 명으로 생각하면 환자 100명 중 양성은 99명이다.\n비환자 99900명 중 특이도 95%의 반대인 5%가 거짓 양성이어서 4995명이다.\n전체 양성 5094명 중 환자는 99명, 비율은 약 0.01943이다.\n0.02로 반올림하고 100을 곱해 2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n민감도 99%는 양성일 때 환자일 확률과 방향이 반대이다.\n\n<strong class=\"final-answer\">정답: ③ 2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0241",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "한 개의 주사위를 한 번 던질 때, 짝수의 눈이 나왔다는 조건 하에서 4 이상의 눈이 나올 확률은?",
    "choices": [
      "① 1/6",
      "② 1/3",
      "③ 2/3",
      "④ 1/2",
      "⑤ 5/6"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n짝수 눈이 나왔다는 사실을 통해 가능한 눈을 2,4,6으로 제한한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n그중 4 이상인 눈은 4와 6의 두 가지이다.\n조건 표본공간 세 개 중 두 개가 성공이므로 2/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n원래 주사위 전체 6가지가 분모가 아니다.\n\n<strong class=\"final-answer\">정답: ③ 2/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0243",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 $A$, $B$에 대해 $P(A) = \\frac{1}{2}$, $P(A \\cap B) = \\frac{1}{6}$일 때, $P(B|A)$의 값은?",
    "choices": [
      "① 1/6",
      "② 1/4",
      "③ 1/3",
      "④ 1/2",
      "⑤ 2/3"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nB의 조건부확률을 구할 때 A가 조건이므로 A의 확률을 분모로 둔다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(B∣A)=P(A∩B)/P(A)=(1/6)/(1/2)이다.\n분수 나눗셈을 역수의 곱으로 바꾸면 (1/6)×2=1/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nP(A∩B)만 답하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 1/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0244",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "주사위를 한 번 던져 3 이상의 눈이 나왔다고 한다. 이 눈이 홀수일 확률은?",
    "choices": [
      "① 1/4",
      "② 1/3",
      "③ 1/2",
      "④ 2/3",
      "⑤ 3/4"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n3 이상의 눈이 되었다는 조건에 맞추어 표본공간을 재설정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n가능한 눈은 3,4,5,6 넷이고 홀수는 3,5 둘이다.\n조건부확률은 2/4=1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조건에 맞지 않는 홀수 1은 분자에 포함되지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 1/2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0246",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 $A$, $B$에 대해 $P(A) = \\frac{2}{5}$, $P(B|A) = \\frac{3}{4}$일 때, $P(A \\cap B)$의 값을 구하시오. 답을 $\\frac{p}{q}$ (기약분수)로 나타낼 때, $p+q$의 값을 구하시오.",
    "choices": [
      "① 13",
      "② 14",
      "③ 16",
      "④ 17",
      "⑤ 18"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n조건부확률 공식을 교집합 확률을 구하는 형태로 바꾼다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=P(A)P(B∣A)=(2/5)(3/4)=6/20=3/10이다.\np=3,q=10이므로 p+q=13이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분자·분모의 합을 구하기 전에 반드시 약분한다.\n\n<strong class=\"final-answer\">정답: ① 13</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0247",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "동전을 두 번 던졌을 때, 적어도 한 번은 앞면이 나왔다. 두 번 모두 앞면일 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① -1",
      "② 4",
      "③ 5",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 번 던진 동전 중 적어도 한 번 앞면이라는 조건으로 TT를 제외한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n남은 가능성 HH,HT,TH는 모두 같은 확률이다.\n두 번 모두 앞면인 것은 HH 하나여서 1/3이고 합은 4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조건을 무시한 확률 1/4와 다르다.\n\n<strong class=\"final-answer\">정답: ② 4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0248",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "주머니에 1, 2, 3, 4, 5가 적힌 공이 하나씩 들어 있다. 1개를 꺼냈더니 홀수였다. 이 공에 적힌 수가 3 이상일 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, $\\frac{p}{q}$는 기약분수)",
    "choices": [
      "① 3",
      "② 5",
      "③ 6",
      "④ 7",
      "⑤ 9"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n홀수라는 조건으로 가능한 공의 숫자는 1,3,5로 줄어든다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n그중 3 이상인 것은 3,5 두 개이다.\n조건부확률은 2/3이고 p+q=5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n1~5 전체를 분모로 쓰지 않는다.\n\n<strong class=\"final-answer\">정답: ② 5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0249",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 $A$, $B$가 독립이고 $P(A) = \\frac{1}{3}$, $P(B) = \\frac{1}{2}$일 때, $P(A|B)$의 값은?",
    "choices": [
      "① 1/6",
      "② 1/4",
      "③ 1/3",
      "④ 1/2",
      "⑤ 2/3"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n독립사건에서는 B가 일어났다는 사실이 A의 확률을 바꾸지 않는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=P(A)P(B)=1/6이다.\nP(A∣B)=(1/6)/(1/2)=1/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조건부확률이 항상 원래 확률과 같은 것이 아니라 독립일 때에만 그렇다.\n\n<strong class=\"final-answer\">정답: ③ 1/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0251",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "주사위 두 개를 던질 때, 두 눈의 합이 8 이상이라는 조건 하에서, 두 눈이 모두 짝수일 확률은?",
    "choices": [
      "① 1/5",
      "② 4/15",
      "③ 1/3",
      "④ 2/5",
      "⑤ 7/15"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n합이 8 이상인 순서쌍을 조건 표본공간으로 잡는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n합이 8,9,10,11,12인 경우는 각각 5,4,3,2,1개로 총 15개이다.\n그중 두 눈 모두 짝수인 쌍은 (2,6),(4,4),(4,6),(6,2),(6,4),(6,6)으로 6개이다.\n6/15=2/5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 눈이 모두 짝수더라도 합이 8 미만이면 제외한다.\n\n<strong class=\"final-answer\">정답: ④ 2/5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0252",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "$P(A) = 0.5$, $P(B) = 0.4$, $P(A \\cup B) = 0.7$일 때, $P(B|A)$의 값은?",
    "choices": [
      "① 0.2",
      "② 0.3",
      "③ 0.4",
      "④ 0.5",
      "⑤ 0.6"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n조건부확률에 필요한 교집합 확률을 합집합 공식에서 역으로 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=0.5+0.4−0.7=0.2이다.\nP(B∣A)=0.2/0.5=0.4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n이 수치에서는 P(A∩B)=P(A)P(B)이므로 독립도 확인된다. 그러나 주어진 확률에서 교집합을 먼저 구한 후 판단한다.\n\n<strong class=\"final-answer\">정답: ③ 0.4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0253",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 $A$, $B$에 대해 $P(A) = \\frac{2}{3}$, $P(B|A) = \\frac{1}{4}$, $P(B|A^c) = \\frac{1}{2}$일 때, $P(B)$의 값은?",
    "choices": [
      "① 1/4",
      "② 1/3",
      "③ 5/12",
      "④ 1/2",
      "⑤ 7/12"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nB 발생은 A에서 발생하거나 A의 여사건에서 발생하는 두 배반 부분으로 분리된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A^c)=1/3이다.\nP(B)=(2/3)(1/4)+(1/3)(1/2)=1/6+1/6=1/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조건부확률만 더하지 않고 각 조건의 발생 비율로 가중한다.\n\n<strong class=\"final-answer\">정답: ② 1/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0254",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 $A$, $B$에 대해 $P(A \\cap B) = \\frac{1}{5}$, $P(B|A) = \\frac{2}{5}$일 때, $P(A)$의 값을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, 기약분수)",
    "choices": [
      "① -2",
      "② -1",
      "③ 0",
      "④ 3",
      "⑤ 13"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n주어진 조건부확률은 교집합 확률을 A의 확률로 나눈 값이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n2/5=(1/5)/P(A)이다.\n양변에 P(A)를 곱한 뒤 2/5로 나누면 P(A)=(1/5)/(2/5)=1/2이다.\n합은 3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n원하는 미지수가 조건 사건의 확률임을 확인한다.\n\n<strong class=\"final-answer\">정답: ④ 3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0255",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "상자에 흰 공 4개, 빨간 공 6개가 있다. 비복원으로 2개를 꺼낼 때, 첫 번째가 흰 공이었다는 조건 하에 두 번째도 흰 공일 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, 기약분수)",
    "choices": [
      "① -6",
      "② 0",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n첫 번째 흰 공이 이미 뽑힌 상태에서 두 번째 추출만 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 공 10개에서 한 개를 제거하여 9개, 흰 공 4개에서 한 개를 제거하여 3개가 남는다.\n두 번째 흰 공 확률은 3/9=1/3이다.\n합은 4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n첫 번째 흰 공의 확률을 다시 곱하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0256",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 $A$, $B$에 대해 $P(A) = 0.6$, $P(A|B) = 0.8$, $P(B) = 0.5$일 때, $P(A \\cup B)$를 구하고 10을 곱한 값을 구하시오.",
    "choices": [
      "① 6",
      "② 7",
      "③ 9",
      "④ 10",
      "⑤ 12"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n조건부확률 P(A∣B)로 P(A∩B)를 구한 후 합집합 공식에 대입한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n교집합 확률은 0.8×0.5=0.4이다.\n합집합은 0.6+0.5−0.4=0.7이며 10을 곱하면 7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조건부확률 0.8을 교집합 확률로 직접 사용하면 안 된다.\n\n<strong class=\"final-answer\">정답: ② 7</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0257",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "공장 A에서 60%, 공장 B에서 40%의 제품을 생산한다. A의 불량률은 3%, B의 불량률은 5%이다. 임의로 한 제품을 뽑았더니 불량이었을 때, 이 제품이 A에서 생산되었을 확률은?",
    "choices": [
      "① 7/19",
      "② 9/19",
      "③ 10/19",
      "④ 3/7",
      "⑤ 12/19"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n불량 제품이라는 조건에서 A 공장 출신의 비율을 계산하는 역확률 문제이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 생산을 1000개라 생각하면 A 600개 중 불량 18개, B 400개 중 불량 20개이다.\n불량 38개 중 A 제품은 18개이므로 18/38=9/19이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nA의 불량률 3%와 불량품이 A에서 생산되었을 확률은 다르다.\n\n<strong class=\"final-answer\">정답: ② 9/19</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0260",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "주머니에 빨간 공 4개, 파란 공 6개가 있다. 비복원으로 2개를 꺼낼 때, 첫 번째가 빨간 공이고 두 번째가 파란 공일 확률과 첫 번째가 파란 공이고 두 번째가 빨간 공일 확률의 합은?",
    "choices": [
      "① 4/15",
      "② 8/15",
      "③ 2/5",
      "④ 7/15",
      "⑤ 1/3"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 사건의 순서가 달라 서로 겹치지 않으므로 각각 계산하여 더한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n빨강 후 파랑은 (4/10)(6/9)=4/15, 파랑 후 빨강은 (6/10)(4/9)=4/15이다.\n총 8/15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n비복원이므로 두 번째 추출의 전체 공 수는 9개이다.\n\n<strong class=\"final-answer\">정답: ② 8/15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0262",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "주사위를 두 번 던져 첫 번째 눈을 $a$, 두 번째 눈을 $b$라 하자. $a + b \\ge 10$이 되었을 때, $a \\ge 5$일 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, 기약분수)",
    "choices": [
      "① 1",
      "② 10",
      "③ 11",
      "④ 13",
      "⑤ 21"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n합이 10 이상인 여섯 순서쌍을 먼저 나열해 조건 표본공간을 정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n(4,6),(5,5),(5,6),(6,4),(6,5),(6,6) 중 첫째 눈 a가 5 이상인 것은 첫 쌍을 제외한 5개이다.\n확률은 5/6이고 합은 11이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\na와 b를 바꾸면 조건 만족 여부가 달라질 수 있다.\n\n<strong class=\"final-answer\">정답: ③ 11</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0263",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "빨간 카드 3장, 파란 카드 2장이 있다. 이 5장에서 비복원으로 2장을 뽑을 때, 2장 모두 빨간색이라는 조건 하에서, 특정 빨간 카드 R₁이 포함되어 있을 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, 기약분수)",
    "choices": [
      "① 0",
      "② 1",
      "③ 5",
      "④ 6",
      "⑤ 8"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n빨간 카드 두 장만 뽑혔다는 조건에서 빨간 카드 3장의 선택으로 범위를 좁힌다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nR1,R2,R3 중 두 장을 고르는 쌍은 R1R2,R1R3,R2R3이다.\n특정 R1이 포함된 쌍은 두 개이므로 조건부확률 2/3, 합 5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n파란 카드는 조건 이미 제외했으므로 분모에 포함하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0264",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 $A$, $B$에 대해 $P(A|B) = \\frac{1}{3}$, $P(B|A) = \\frac{1}{2}$, $P(A \\cup B) = \\frac{4}{5}$일 때, $P(A)$의 값을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, 기약분수)",
    "choices": [
      "① 4",
      "② 5",
      "③ 7",
      "④ 8",
      "⑤ 17"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n미지수 P(A)를 x로 두고 두 조건부확률로 교집합과 P(B)를 표현한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=x/2이고 P(A∣B)=1/3이므로 P(B)=3x/2이다.\n합집합은 x+3x/2−x/2=2x이다.\n2x=4/5에서 x=2/5, 합 7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n교집합은 두 조건부확률에서 공통으로 등장하는 값이다.\n\n<strong class=\"final-answer\">정답: ③ 7</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0265",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "3개의 동전을 동시에 던진다. 앞면이 적어도 2개 나왔다는 조건 하에서, 3개 모두 앞면일 확률은?",
    "choices": [
      "① 1/8",
      "② 1/4",
      "③ 1/3",
      "④ 3/8",
      "⑤ 1/2"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n앞면이 적어도 두 개라는 조건에서는 HHH, HHT, HTH, THH만 가능하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n네 가지 결과 중 세 개 모두 앞면인 것은 HHH 하나이다.\n결과의 가능성이 균등하므로 1/4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n처음 표본공간 8개가 아니라 조건을 만족하는 4개를 사용한다.\n\n<strong class=\"final-answer\">정답: ② 1/4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0266",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 자녀의 성별이 각각 독립적이며 아들과 딸일 확률이 각각 1/2이라고 하자. 적어도 한 명이 아들이라는 조건에서 두 명 모두 아들일 확률은?",
    "choices": [
      "① 1/4",
      "② 1/3",
      "③ 1/2",
      "④ 2/3",
      "⑤ 3/4"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 자녀의 성별을 출생 순서에 따라 구분하고 독립·균등을 가정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n아들·아들, 아들·딸, 딸·아들, 딸·딸은 각각 1/4이다.\n적어도 한 아들이라는 조건에서 딸·딸을 제거하면 세 경우가 남는다.\n두 아들은 그중 하나라 1/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n특정 자녀가 아들이라는 별도 정보와 적어도 한 명이 아들이라는 정보는 서로 다르다.\n\n<strong class=\"final-answer\">정답: ② 1/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0267",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "1부터 6까지 적힌 카드 6장에서 비복원으로 2장을 뽑았다. 뽑은 두 수의 합이 짝수라는 조건 하에서, 두 수의 차가 2일 확률은?",
    "choices": [
      "① 1/3",
      "② 2/5",
      "③ 2/3",
      "④ 4/5",
      "⑤ 7/15"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 수의 합이 짝수이면 둘 다 홀수이거나 둘 다 짝수이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n홀수 세 개 중 2개, 짝수 세 개 중 2개는 각각 ${}_{3}C_{2}$=3으로 총 6쌍이다.\n차가 2인 것은 (1,3),(3,5),(2,4),(4,6) 네 쌍이다.\n4/6=2/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 수의 차는 큰 수와 작은 수의 차로 양수로 센다.\n\n<strong class=\"final-answer\">정답: ③ 2/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0268",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "상자 A에 흰 공 2개, 검은 공 1개, 상자 B에 흰 공 1개, 검은 공 2개가 있다. 주사위를 던져 3 이하면 A에서, 4 이상이면 B에서 공 1개를 꺼낸다. 꺼낸 공이 흰 공이었을 때, 상자 A에서 꺼냈을 확률은?",
    "choices": [
      "① 1/3",
      "② 2/5",
      "③ 1/2",
      "④ 2/3",
      "⑤ 4/5"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n흰 공을 꺼낸 원인을 상자 A와 B로 나누고 흰 공이라는 관측을 사용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n상자 선택 확률은 각각 1/2. A에서 흰 공인 확률은 (1/2)(2/3)=1/3, B에서 흰 공은 (1/2)(1/3)=1/6이다.\n전체 흰 공은 1/2이므로 A의 조건부확률은 (1/3)/(1/2)=2/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n상자를 먼저 고른 확률과 흰 공이 나오는 확률을 모두 곱한다.\n\n<strong class=\"final-answer\">정답: ④ 2/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0269",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "주머니에 빨간 공 3개, 파란 공 2개가 있다. 비복원으로 2개를 꺼냈을 때 모두 빨간색이었다. 남은 3개에서 1개를 더 꺼낼 때 빨간 공일 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, 기약분수)",
    "choices": [
      "① -6",
      "② 0",
      "③ 4",
      "④ 5",
      "⑤ 9"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n빨간 공 두 개가 이미 제거되었다는 상태 정보가 주어진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n처음 빨간 공은 3개였으므로 하나가 남고 파란 공은 그대로 두 개이다.\n남은 세 공 중 빨강을 뽑을 확률은 1/3이다.\n합은 4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n이전에 빨간 공 두 개를 뽑을 확률을 다시 곱할 필요가 없다.\n\n<strong class=\"final-answer\">정답: ③ 4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0270",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "세 개의 주머니 I, II, III이 있다. I에는 흰 공 2개, 검은 공 1개, II에는 흰 공 1개, 검은 공 2개, III에는 흰 공 3개가 들어 있다. 주사위를 던져 1, 2가 나오면 I, 3, 4가 나오면 II, 5, 6이 나오면 III에서 공을 1개 꺼낸다. 꺼낸 공이 흰 공일 때, III에서 꺼냈을 확률은?",
    "choices": [
      "① 1/2",
      "② 1/3",
      "③ 3/7",
      "④ 9/19",
      "⑤ 3/5"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 주머니 중 흰 공이 나오는 가능성이 가장 큰 III의 조건부확률을 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n주머니 선택 확률은 모두 1/3이고 흰 공 확률은 I=2/3, II=1/3, III=1이다.\n전체 흰 공 확률은 (1/3)(2/3+1/3+1)=2/3이다.\nIII와 흰 공의 교집합은 1/3이므로 1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nIII에서 흰 공이 나올 확률 1과 전체 흰 공 중 III의 비율은 다르다.\n\n<strong class=\"final-answer\">정답: ① 1/2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0271",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "어느 공장에서 기계 A, B, C가 각각 전체 생산량의 50%, 30%, 20%를 생산한다. 불량률은 A: 2%, B: 3%, C: 5%이다. 임의로 한 제품을 뽑았더니 불량품이었을 때, 이것이 C에서 생산되었을 확률을 $\\frac{p}{q}$라 하자. $p \\times q$의 값을 구하시오. (단, 기약분수)",
    "choices": [
      "① 287",
      "② 290",
      "③ 294",
      "④ 295",
      "⑤ 300"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n전체 불량품 중 C 제품의 비율을 계산하려면 생산 비율에 각 불량률을 곱한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1000개 생산을 기준으로 A 불량 500×0.02=10개, B 불량 300×0.03=9개, C 불량 200×0.05=10개이다.\n전체 불량 29개 중 10개가 C이므로 10/29이다.\n요구한 곱은 290이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n불량률 5%를 2%+3%+5%로 나누는 방식은 생산량 차이를 반영하지 못한다.\n\n<strong class=\"final-answer\">정답: ② 290</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0272",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "항아리에 빨간 공 $r$개, 흰 공 $w$개가 들어 있다 (총 $r+w$개). 비복원으로 2개를 꺼낼 때, 첫 번째가 빨간 공이고 두 번째가 흰 공일 확률과 첫 번째가 흰 공이고 두 번째가 빨간 공일 확률이 같음을 이용하여 다음을 구하시오: $r=4$, $w=6$일 때, 두 번째로 꺼낸 공이 빨간색일 확률을 $\\frac{p}{q}$라 하자. $p+q$의 값을 구하시오. (단, 기약분수)",
    "choices": [
      "① 3",
      "② 7",
      "③ 9",
      "④ 11",
      "⑤ 12"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 번째 공이 빨간 경우는 첫 번째 공의 색에 따라 두 경우로 나뉜다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 빨강 후 빨강은 (4/10)(3/9)=12/90이고 첫 흰색 후 빨강은 (6/10)(4/9)=24/90이다.\n합은 36/90=2/5이다.\n일반적으로도 r/(r+w)가 되고 합은 7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n비복원이지만 두 번째 위치의 주변 확률은 첫 번째와 같다.\n\n<strong class=\"final-answer\">정답: ② 7</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0532",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "어느 학교 학생 중 남학생의 비율이 60%이고, 남학생 중 안경을 쓴 학생의 비율이 30%, 여학생 중 안경을 쓴 학생의 비율이 20%이다. 이 학교에서 임의로 뽑은 한 학생이 안경을 쓴 학생일 때, 이 학생이 남학생일 확률은?",
    "choices": [
      "① \\(\\dfrac{4}{13}\\)",
      "② \\(\\dfrac{9}{13}\\)",
      "③ \\(\\dfrac{3}{5}\\)",
      "④ \\(\\dfrac{9}{26}\\)",
      "⑤ \\(\\dfrac{3}{4}\\)"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n안경을 쓴 학생 중 남학생의 비율은 전체 인원을 기준으로 두 집단을 비교하면 명확해진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n100명 중 남학생 60명의 안경 착용자는 18명이고 여학생 40명 중 착용자는 8명이다.\n전체 착용자 26명 중 남학생 18명이므로 18/26=9/13이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n남학생 안경 착용률 30%와 안경 착용자 중 남학생 비율은 다른 값이다.\n\n<strong class=\"final-answer\">정답: ② \\(\\dfrac{9}{13}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0533",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 \\(A\\), \\(B\\)에 대하여 \\(P(A|B) = \\dfrac{1}{3}\\), \\(P(B|A) = \\dfrac{2}{5}\\), \\(P(A \\cup B) = \\dfrac{3}{4}\\)일 때, \\(P(A)\\)의 값은?",
    "choices": [
      "① \\(\\dfrac{1}{4}\\)",
      "② \\(\\dfrac{5}{16}\\)",
      "③ \\(\\dfrac{3}{8}\\)",
      "④ \\(\\dfrac{5}{12}\\)",
      "⑤ \\(\\dfrac{1}{2}\\)"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nP(A)=x로 두고 두 조건부확률을 하나의 교집합으로 연결한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=2x/5이다.\nP(A∣B)=1/3이므로 P(B)=3×2x/5=6x/5이다.\n합집합 x+6x/5−2x/5=9x/5=3/4이다.\n양변을 9/5로 나누면 x=5/12이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조건부확률의 방향에 따라 분모가 달라진다.\n\n<strong class=\"final-answer\">정답: ④ \\(\\dfrac{5}{12}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0534",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "어느 공장의 생산 라인 A, B에서 전체 제품의 70%, 30%를 생산하며, 각 라인의 불량률은 2%, 5%이다. 생산된 제품 중 임의로 하나를 택했을 때 불량이었다. 이 불량품이 라인 A에서 생산되었을 확률을 \\(\\dfrac{p}{29}\\)라 하자. \\(p\\)의 값을 구하시오.",
    "choices": [
      "① 11",
      "② 14",
      "③ 15",
      "④ 18",
      "⑤ 19"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n불량품 전체에서 라인 A 출신이 어느 정도인지 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1000개 생산을 기준으로 A는 700개 중 14개, B는 300개 중 15개가 불량이다.\n전체 불량 29개 중 A는 14개이므로 14/29이고 p=14이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\np/29는 전체 불량에 대한 비율이다.\n\n<strong class=\"final-answer\">정답: ② 14</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0535",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "주머니에 1이 적힌 공 3개, 2가 적힌 공 2개, 3이 적힌 공 1개가 들어 있다. 이 주머니에서 임의로 2개의 공을 동시에 꺼낸다. 꺼낸 공에 적힌 수의 합이 3 이상일 때, 두 공에 적힌 수의 곱이 짝수일 확률을 \\(\\alpha\\)라 하자. \\(12\\alpha\\)의 값을 구하시오.",
    "choices": [
      "① 5",
      "② 7",
      "③ 9",
      "④ 10",
      "⑤ 19"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n공에 적힌 숫자의 합이 3 이상인 쌍을 분모로, 그 안에서 곱이 짝수인 쌍을 분자로 삼는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 ${}_{6}C_{2}$=15쌍 중 합이 2인 (1,1)은 ${}_{3}C_{2}$=3쌍이라 조건 분모는 12이다.\n곱이 짝수이려면 숫자 2가 적힌 공이 반드시 들어가며 해당 쌍은 전체 15에서 홀수 공 4개의 ${}_{4}C_{2}$=6을 뺀 9개이다.\n모두 합 3 이상이므로 α=9/12, 12α=9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n공에 적힌 수가 같아도 실제 공은 서로 다른 개체로 세어야 한다.\n\n<strong class=\"final-answer\">정답: ③ 9</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0049",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, 상수 $a$의 값은?\n\n| $X$ | 1 | 2 | 3 | 4 |\n|-----|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{6}$ | $a$ | $\\frac{1}{3}$ | $\\frac{1}{4}$ |",
    "choices": [
      "① $\\frac{1}{12}$",
      "② $\\frac{1}{6}$",
      "③ $\\frac{1}{4}$",
      "④ $\\frac{1}{3}$",
      "⑤ $\\frac{5}{12}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n확률분포표에서 가능한 모든 값의 확률을 더하면 반드시 1이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1/6+a+1/3+1/4=1이다.\n알려진 세 분수를 분모 12로 통일하면 2/12+4/12+3/12=9/12=3/4이다.\n따라서 a=1−3/4=1/4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n구한 a가 0 이상이며 네 확률의 합이 1인지 확인한다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{4}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0050",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(100, \\frac{1}{5})$을 따를 때, $V(X)$의 값은?",
    "choices": [
      "① 4",
      "② 8",
      "③ 12",
      "④ 16",
      "⑤ 20"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항분포 B(n,p)의 분산은 시행 횟수 n과 성공확률 p로 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nn=100,p=1/5이고 실패확률은 1−p=4/5이다.\nV(X)=np(1−p)=100×(1/5)×(4/5)=16이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nnp=20은 기댓값이지 분산이 아니다.\n\n<strong class=\"final-answer\">정답: ④ 16</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0051",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$에 대하여 $E(X) = 3$, $V(X) = 2$일 때, $E(3X + 5)$와 $V(3X + 5)$의 값의 합을 구하시오.",
    "choices": [
      "① 28",
      "② 31",
      "③ 32",
      "④ 36",
      "⑤ 37"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n기댓값과 분산은 일차변환에 대해 서로 다른 규칙을 적용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(3X+5)=3E(X)+5=3×3+5=14이다.\n상수 덧셈은 분산을 바꾸지 않고 3배 스케일은 분산을 9배 하므로 V(3X+5)=9×2=18이다.\n합은 32이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분산 계산에 +5를 포함하거나 3을 한 번만 곱하면 안 된다.\n\n<strong class=\"final-answer\">정답: ③ 32</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0052",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "한 개의 동전을 8번 던질 때, 앞면이 나오는 횟수를 확률변수 $X$라 하자. $P(X = 2)$의 값은?",
    "choices": [
      "① $\\frac{1}{32}$",
      "② $\\frac{1}{16}$",
      "③ $\\frac{7}{64}$",
      "④ $\\frac{7}{32}$",
      "⑤ $\\frac{1}{4}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n앞면이 나온 횟수는 독립적인 8회 시행의 성공 횟수이므로 이항분포이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n앞면 두 번의 위치는 ${}_{8}C_{2}$=28가지, 각 위치 조합의 확률은 (1/2)²(1/2)⁶=1/256이다.\n성공 두 번 확률은 28/256=7/64이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n8번의 시행 중 정확히 2번이어야 한다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{7}{64}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0053",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(n, p)$를 따르고 $E(X) = 6$, $V(X) = 2$일 때, $n$의 값을 구하시오.",
    "choices": [
      "① 6",
      "② 9",
      "③ 11",
      "④ 12",
      "⑤ 13"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n평균과 분산 공식은 각각 np와 np(1−p)이므로 두 식의 공통인 np를 이용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nnp=6, np(1−p)=2이다.\n두 번째 식을 첫 번째 식으로 나누면 1−p=2/6=1/3이다.\np=2/3이고 n=6/(2/3)=9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nn은 양의 정수이고 p는 0과 1 사이인지 확인한다.\n\n<strong class=\"final-answer\">정답: ② 9</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0054",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "주머니에 1이 적힌 공 1개, 2가 적힌 공 2개, 3이 적힌 공 1개가 있다. 이 주머니에서 2개의 공을 동시에 꺼내어 꺼낸 공에 적힌 수의 합을 확률변수 $X$라 할 때, $E(X)$의 값을 구하시오. (답을 6배 하여 정수로 답하시오.)",
    "choices": [
      "① 19",
      "② 23",
      "③ 24",
      "④ 25",
      "⑤ 34"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 공의 합의 평균은 각 공의 기댓값을 더하면 되고 두 공의 독립성은 필요하지 않다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 추출 위치에서 공 하나의 평균은 (1+2+2+3)/4=2이다.\nE(X)=2+2=4이다.\n실제 쌍의 합도 3,3,4,4,5,5로 평균 4이다.\n요구한 6배는 24이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n같은 숫자 2의 공 두 개도 서로 다른 물리적 공이다.\n\n<strong class=\"final-answer\">정답: ③ 24</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0055",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률질량함수가 $P(X = k) = c \\cdot k^2$ ($k = 1, 2, 3, 4$)일 때, $P(X \\geq 3)$의 값은?",
    "choices": [
      "① $\\frac{1}{6}$",
      "② $\\frac{5}{6}$",
      "③ $\\frac{1}{3}$",
      "④ $\\frac{2}{3}$",
      "⑤ $\\frac{11}{15}$"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n확률 전체의 합이 1이므로 비례상수 c를 먼저 구해야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nc(1²+2²+3²+4²)=30c=1이므로 c=1/30이다.\nX≥3은 3 또는 4이므로 P(X≥3)=c(9+16)=25/30=5/6이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nk=3 하나의 확률만 구하면 안 된다.\n\n<strong class=\"final-answer\">정답: ② $\\frac{5}{6}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0056",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같다.\n\n| $X$ | $-1$ | $0$ | $1$ | $2$ |\n|-----|------|-----|-----|-----|\n| $P$ | $a$ | $b$ | $b$ | $a$ |\n\n$E(X) = \\frac{1}{2}$, $V(X) = \\frac{5}{4}$일 때, $a$의 값을 구하시오. (기약분수의 분모를 답하시오.)",
    "choices": [
      "① -6",
      "② 0",
      "③ 1",
      "④ 4",
      "⑤ 8"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n평균 1/2 주위에서 각 값의 거리 제곱을 이용하면 분산을 쉽게 구할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n확률합에서 a+b=1/2이다. −1,2는 평균에서 거리 3/2, 0,1은 거리 1/2이므로 분산은 2a×9/4+2b×1/4=(9a+b)/2이다.\n(9a+b)/2=5/4에 b=1/2−a를 넣으면 a=1/4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n문제는 a의 기약분수 분모를 요구하므로 4이다.\n\n<strong class=\"final-answer\">정답: ④ 4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0273",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, $E(X)$의 값은?\n\n| $X$ | 1 | 2 | 3 |\n|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{6}$ | $\\frac{1}{2}$ | $\\frac{1}{3}$ |",
    "choices": [
      "① 1",
      "② 11/6",
      "③ 13/6",
      "④ 7/3",
      "⑤ 5/2"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n기댓값은 각 확률변수의 값에 그 확률을 곱하여 합한 가중 평균이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=1×(1/6)+2×(1/2)+3×(1/3)=1/6+1+1=13/6이다.\n평균은 가능한 값 1과 3 사이에 있다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n세 값의 단순 평균 2는 확률이 같을 때만 사용할 수 있다.\n\n<strong class=\"final-answer\">정답: ③ 13/6</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0274",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, 상수 $a$의 값은?\n\n| $X$ | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{4}$ | $a$ | $\\frac{1}{4}$ | $\\frac{1}{8}$ |",
    "choices": [
      "① 1/8",
      "② 1/4",
      "③ 3/8",
      "④ 1/2",
      "⑤ 5/8"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n확률분포표의 모든 항의 확률 합이 1이라는 조건을 사용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1/4+a+1/4+1/8=1이다.\n알려진 확률의 합은 2/8+2/8+1/8=5/8이다.\n따라서 a=3/8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\na를 구한 후 5/8+3/8=1인지 확인한다.\n\n<strong class=\"final-answer\">정답: ③ 3/8</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0275",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 $1, 2, 3, 4$의 값을 같은 확률로 가질 때, $E(X)$의 값은?",
    "choices": [
      "① 2",
      "② 5/2",
      "③ 3",
      "④ 7/2",
      "⑤ 4"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n네 값의 확률이 모두 같으므로 각각 1/4이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=1/4+2/4+3/4+4/4=(1+2+3+4)/4=10/4=5/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n확률변수가 정수만 가질 수 있어도 기댓값은 정수가 아닐 수 있다.\n\n<strong class=\"final-answer\">정답: ② 5/2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0276",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, $P(X \\leq 2)$의 값은?\n\n| $X$ | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| $P(X=x)$ | $0.1$ | $0.3$ | $0.4$ | $0.2$ |",
    "choices": [
      "① 0.1",
      "② 0.3",
      "③ 0.4",
      "④ 0.5",
      "⑤ 0.6"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nX≤2는 X가 1 또는 2라는 사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표에서 P(X=1)=0.1, P(X=2)=0.3이고 두 사건은 함께 발생할 수 없으므로 더한다.\n0.1+0.3=0.4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n'이하'는 경계값 2를 포함한다.\n\n<strong class=\"final-answer\">정답: ③ 0.4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0277",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, $E(2X)$의 값은?\n\n| $X$ | 1 | 2 | 3 |\n|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{3}$ | $\\frac{1}{3}$ | $\\frac{1}{3}$ |",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n상수배의 기댓값 공식 E(aX)=aE(X)를 적용할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nX의 평균은 (1+2+3)/3=2이다.\n따라서 E(2X)=2×2=4이다.\n직접 2,4,6의 평균을 구해도 4가 된다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분산의 상수배 공식과 달리 기댓값에는 2를 한 번만 곱한다.\n\n<strong class=\"final-answer\">정답: ③ 4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0278",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, $E(X)$의 값을 구하시오.\n\n| $X$ | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{10}$ | $\\frac{2}{10}$ | $\\frac{3}{10}$ | $\\frac{3}{10}$ | $\\frac{1}{10}$ |\n\n(답을 $\\frac{p}{q}$ (기약분수)로 나타낼 때, $p+q$의 값을 구하시오.)",
    "choices": [
      "① 27",
      "② 28",
      "③ 31",
      "④ 33",
      "⑤ 35"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n분포표에 적힌 각 값과 그 확률을 곱해 기댓값을 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=0×1/10+1×2/10+2×3/10+3×3/10+4×1/10=(0+2+6+9+4)/10=21/10이다.\n이미 기약분수이므로 p+q=31이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n0에 해당하는 항은 확률은 있지만 기댓값에 기여하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 31</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0279",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같다.\n\n| $X$ | $-1$ | $0$ | $1$ | $2$ |\n|---|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{4}$ | $a$ | $\\frac{1}{4}$ | $\\frac{1}{8}$ |\n\n이때 $E(X)$의 값을 $\\frac{p}{q}$ (기약분수)로 나타낼 때, $p+q$의 값을 구하시오.",
    "choices": [
      "① 2",
      "② 5",
      "③ 8",
      "④ 10",
      "⑤ 15"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n미지수 a는 X=0의 확률이므로 기댓값에는 0×a로 나타난다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=−1×1/4+0×a+1×1/4+2×1/8=0+1/4=1/4이다.\n두 수의 합은 5이다.\n확률합으로 a=3/8임도 알 수 있다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\na를 반드시 구해야 평균을 계산할 수 있다고 생각할 필요는 없다.\n\n<strong class=\"final-answer\">정답: ② 5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0280",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, $E(3X+1)$의 값을 구하시오.\n\n| $X$ | 1 | 2 | 3 |\n|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{2}$ | $\\frac{1}{3}$ | $\\frac{1}{6}$ |",
    "choices": [
      "① 2",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 8"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표의 값과 확률로 E(X)를 먼저 계산한 뒤 일차변환한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=1/2+2/3+3/6=3/6+4/6+3/6=10/6=5/3이다.\nE(3X+1)=3×5/3+1=6이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n상수 1을 기댓값에 정확히 더한다.\n\n<strong class=\"final-answer\">정답: ④ 6</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0281",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, $V(X)$의 값은?\n\n| $X$ | 1 | 2 | 3 |\n|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{4}$ | $\\frac{1}{2}$ | $\\frac{1}{4}$ |",
    "choices": [
      "① 1/4",
      "② 1/2",
      "③ 3/4",
      "④ 1",
      "⑤ 5/4"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n분산은 평균으로부터 떨어진 거리의 제곱의 기댓값이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n평균은 1/4+2×1/2+3/4=2이다.\n1과 3은 거리 1, 2는 거리 0이다.\nV(X)=1²×1/4+0²×1/2+1²×1/4=1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n평균으로부터 거리의 절댓값이 아니라 제곱을 사용한다.\n\n<strong class=\"final-answer\">정답: ② 1/2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0283",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$에 대해 $E(X) = 3$, $V(X) = 4$일 때, $E(2X + 5)$와 $V(2X + 5)$의 값은 각각?",
    "choices": [
      "① 11, 16",
      "② 11, 8",
      "③ 11, 4",
      "④ 6, 16",
      "⑤ 6, 8"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n기댓값의 일차변환 공식과 분산의 일차변환 공식을 따로 적용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(2X+5)=2×3+5=11이다.\n분산은 상수 5에 영향을 받지 않고 2의 제곱이 곱해져 V(2X+5)=4×4=16이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n'각각'이라는 물음에 두 값의 순서를 맞춰 답한다.\n\n<strong class=\"final-answer\">정답: ① 11, 16</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0285",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$에 대해 $E(X) = 5$, $E(X^2) = 29$일 때, $V(3X - 2)$의 값은?",
    "choices": [
      "① 4",
      "② 12",
      "③ 36",
      "④ 27",
      "⑤ 34"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nV(X)=E(X²)−[E(X)]²를 사용하여 먼저 X의 분산을 구해야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nV(X)=29−5²=4이다.\n상수 −2는 분산을 변화시키지 않으므로 V(3X−2)=3²×4=36이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nE(X²)와 [E(X)]²를 서로 혼동하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 36</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0286",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$에 대해 $E(X) = 4$, $V(X) = 5$일 때, $E(X^2)$의 값을 구하시오.",
    "choices": [
      "① 16",
      "② 17",
      "③ 19",
      "④ 21",
      "⑤ 22"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n분산을 정의한 식을 E(X²)에 대해 정리한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nV(X)=E(X²)−[E(X)]²이므로 E(X²)=V(X)+[E(X)]²이다.\n주어진 값으로 5+4²=21이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n기댓값을 단순히 더하는 것이 아니라 그 제곱을 더한다.\n\n<strong class=\"final-answer\">정답: ④ 21</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0287",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$에 대해 $E(X) = 2$, $V(X) = 3$일 때, $E\\left((X-1)^2\\right)$의 값을 구하시오.",
    "choices": [
      "① -1",
      "② 3",
      "③ 4",
      "④ 8",
      "⑤ 9"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n(X−1)²의 평균을 구하기 위해 분산과 평균의 관계를 이용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nY=X−1이면 E(Y)=2−1=1, V(Y)=V(X)=3이다.\nE(Y²)=V(Y)+[E(Y)]²=3+1²=4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nE((X−1)²)는 [E(X−1)]²만으로 계산할 수 없다.\n\n<strong class=\"final-answer\">정답: ③ 4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0288",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$에 대해 $E(2X+1) = 9$, $V(2X+1) = 16$일 때, $E(X) + V(X)$의 값을 구하시오.",
    "choices": [
      "① -2",
      "② 8",
      "③ 9",
      "④ 12",
      "⑤ 13"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n일차변환 후의 기댓값과 분산을 이용하여 원래 X의 값을 역으로 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n2E(X)+1=9에서 E(X)=4이다.\n4V(X)=16에서 V(X)=4이다.\n따라서 E(X)+V(X)=8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분산을 역으로 구할 때는 2가 아니라 2²로 나눈다.\n\n<strong class=\"final-answer\">정답: ② 8</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0289",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(10, 0.3)$을 따를 때, $E(X)$의 값은?",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 7"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항분포 B(n,p)는 n번의 독립 시행에서 성공 횟수를 나타낸다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 시행의 성공 횟수 평균은 p=0.3이다.\n열 번의 시행이므로 E(X)=np=10×0.3=3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n기댓값은 성공 횟수의 장기적인 평균이다.\n\n<strong class=\"final-answer\">정답: ③ 3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0290",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(20, \\frac{1}{4})$를 따를 때, $V(X)$의 값은?",
    "choices": [
      "① 5/4",
      "② 5/2",
      "③ 15/4",
      "④ 5",
      "⑤ 15/2"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항분포의 분산은 np(1−p)로 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nn=20,p=1/4이고 실패확률은 3/4이다.\n20×1/4×3/4=15/4이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표준편차를 요구한 것이 아니므로 제곱근을 취하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 15/4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0291",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(n, \\frac{1}{3})$을 따르고 $V(X) = 4$일 때, $n$의 값은?",
    "choices": [
      "① 12",
      "② 15",
      "③ 18",
      "④ 24",
      "⑤ 36"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n분산이 4이고 성공확률이 1/3이므로 시행 횟수 n에 대한 방정식을 세운다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nV(X)=n×(1/3)×(2/3)=2n/9이다.\n2n/9=4에서 n=4×9/2=18이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n시행 횟수는 자연수라는 조건을 만족한다.\n\n<strong class=\"final-answer\">정답: ③ 18</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0292",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(6, \\frac{1}{2})$을 따를 때, $P(X = 2)$의 값은?",
    "choices": [
      "① 3/32",
      "② 15/64",
      "③ 5/16",
      "④ 1/4",
      "⑤ 3/8"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n6번의 독립 시행에서 성공한 위치 두 개를 고르고 나머지 네 번은 실패해야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n성공 위치는 ${}_{6}C_{2}$=15가지이다.\np=1/2이므로 특정 결과의 확률은 (1/2)²(1/2)⁴=1/64이다.\n총 15/64이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조합의 값은 확률이 아니라 성공 위치 수이다.\n\n<strong class=\"final-answer\">정답: ② 15/64</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0293",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(8, \\frac{1}{4})$를 따를 때, $E(X^2)$의 값은?",
    "choices": [
      "① 5/2",
      "② 11/2",
      "③ 17/4",
      "④ 21/4",
      "⑤ 11/4"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n제곱의 기댓값은 평균과 분산을 각각 계산한 뒤 결합한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=8×1/4=2이고 V(X)=8×1/4×3/4=3/2이다.\nE(X²)=3/2+2²=11/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n평균의 제곱만 구하면 분산 3/2가 빠진다.\n\n<strong class=\"final-answer\">정답: ② 11/2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0295",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "한 개의 동전을 12번 던져서 앞면이 나오는 횟수를 $X$라 할 때, $E(X^2) - E(X)$의 값을 구하시오.",
    "choices": [
      "① 32",
      "② 33",
      "③ 34",
      "④ 38",
      "⑤ 43"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nE(X²)−E(X)를 평균과 분산을 이용하여 직접 구할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nX는 B(12,1/2)이다.\nE(X)=6,V(X)=12×1/2×1/2=3이다.\nE(X²)=3+6²=39이므로 39−6=33이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n복잡한 새로운 공식 없이 이항분포 공식과 분산 정의로 충분하다.\n\n<strong class=\"final-answer\">정답: ② 33</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0296",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(100, 0.4)$를 따를 때, $2X - 10$의 표준편차을 구하시오. (답이 $a\\sqrt{b}$ 형태일 때, $a+b$의 값을 구하시오. 단, $b$는 제곱인수를 갖지 않는 자연수)",
    "choices": [
      "① 6",
      "② 7",
      "③ 8",
      "④ 10",
      "⑤ 20"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표준편차는 분산의 양의 제곱근이고 일차변환에서 배율의 절댓값을 곱한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nV(X)=100×0.4×0.6=24이다.\nY=2X−10이면 V(Y)=4×24=96이고 표준편차 √96=4√6이다.\na=4,b=6으로 a+b=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n상수 −10은 표준편차를 변화시키지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0298",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "서로 독립인 확률변수 $X$, $Y$에 대해 $X \\sim B(10, \\frac{1}{3})$, $Y \\sim B(20, \\frac{1}{3})$일 때, $V(X + Y)$의 값은?",
    "choices": [
      "① 40/9",
      "② 20/3",
      "③ 50/9",
      "④ 70/9",
      "⑤ 80/9"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n서로 독립인 변수의 합에서는 분산이 단순히 더해진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nV(X)=10×1/3×2/3=20/9, V(Y)=20×1/3×2/3=40/9이다.\nV(X+Y)=60/9=20/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n독립 조건 덕분에 공분산을 따로 계산할 필요가 없다.\n\n<strong class=\"final-answer\">정답: ② 20/3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0299",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률분포표가 다음과 같을 때, $E\\left(\\frac{1}{X+1}\\right)$의 값은?\n\n| $X$ | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| $P(X=x)$ | $\\frac{1}{4}$ | $\\frac{1}{4}$ | $\\frac{1}{4}$ | $\\frac{1}{4}$ |",
    "choices": [
      "① 1/4",
      "② 12/25",
      "③ 25/48",
      "④ 7/12",
      "⑤ 3/4"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n함수의 기댓값은 X의 각 가능한 값을 함수에 대입한 뒤 확률을 곱한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(1/(X+1))=(1/4)(1+1/2+1/3+1/4)=(1/4)(25/12)=25/48이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n1/(E(X)+1)로 계산하면 일반적으로 같은 값이 나오지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 25/48</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0300",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "서로 독립인 확률변수 $X \\sim B(5, \\frac{1}{2})$, $Y \\sim B(3, \\frac{1}{2})$에 대해 $E((X-Y)^2)$의 값은?",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nY를 빼더라도 독립인 확률변수의 차의 분산은 두 분산의 합이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X−Y)=5/2−3/2=1이다.\nV(X−Y)=5/4+3/4=2이다.\n따라서 E((X−Y)²)=2+1²=3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n차의 분산을 V(X)−V(Y)로 계산하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0302",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 $P(X=k) = \\frac{k}{15}$ ($k = 1, 2, 3, 4, 5$)를 만족할 때, $V(X)$의 값을 $\\frac{p}{q}$ (기약분수)로 나타내자. $p+q$의 값을 구하시오.",
    "choices": [
      "① 18",
      "② 21",
      "③ 23",
      "④ 27",
      "⑤ 33"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n확률질량함수에 따라 E(X)와 E(X²)를 각각 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=Σk²/15=(1+4+9+16+25)/15=11/3이다.\nE(X²)=Σk³/15=(1+8+27+64+125)/15=15이다.\n분산은 15−121/9=14/9, 합은 23이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n기댓값 계산에서 확률 k/15를 반드시 곱한다.\n\n<strong class=\"final-answer\">정답: ③ 23</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0303",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "독립인 확률변수 $X_1, X_2, \\ldots, X_9$가 각각 이항분포 $B(4, \\frac{1}{2})$를 따를 때, $Y = X_1 + X_2 + \\cdots + X_9$의 분산을 구하시오.",
    "choices": [
      "① -1",
      "② 9",
      "③ 13",
      "④ 14",
      "⑤ 19"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n독립인 아홉 확률변수의 분산은 합의 분산으로 그대로 더할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 X_i는 B(4,1/2)로 분산이 4×1/2×1/2=1이다.\n독립인 9개의 분산이 모두 1이므로 V(Y)=9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nV(Y)를 (9×표준편차)²로 계산하면 독립성을 반영하지 못한다.\n\n<strong class=\"final-answer\">정답: ② 9</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0304",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(n, p)$를 따르고 $E(X) = 8$, $E(X^2) = 68$일 때, $n$의 값을 구하시오.",
    "choices": [
      "① 12",
      "② 16",
      "③ 18",
      "④ 19",
      "⑤ 21"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항분포의 평균과 둘째 모멘트가 주어져 있으므로 먼저 분산을 복원한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nV(X)=68−8²=4이다.\nnp=8이고 np(1−p)=4이므로 1−p=1/2, p=1/2이다.\nn=8/(1/2)=16이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nE(X²)=68을 바로 분산으로 대입하지 않는다.\n\n<strong class=\"final-answer\">정답: ② 16</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0539",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 \\(X\\)의 확률분포표가 다음과 같을 때, \\(E(2X + 4)\\)의 값을 구하시오.\n\n| \\(X\\) | 1 | 2 | 3 | 4 | 합계 |\n|---|---|---|---|---|---|\n| \\(P(X=x)\\) | \\(\\dfrac{1}{4}\\) | \\(a\\) | \\(\\dfrac{1}{4}\\) | \\(\\dfrac{1}{4}\\) | 1 |",
    "choices": [
      "① 4",
      "② 5",
      "③ 8",
      "④ 9",
      "⑤ 10"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n분포표의 미지 확률 a는 전체 합이 1이라는 성질로 결정할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n나머지 확률 세 개가 모두 1/4이므로 a=1/4이다.\nE(X)=(1+2+3+4)/4=5/2이다.\nE(2X+4)=2×5/2+4=9이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n확률의 합을 확인하고 변환 기댓값을 구한다.\n\n<strong class=\"final-answer\">정답: ④ 9</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0540",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 \\(X\\)의 확률질량함수가 \\(P(X = k) = \\dfrac{k}{10}\\) (\\(k = 1, 2, 3, 4\\))일 때, \\(V(X)\\)의 값을 구하시오.",
    "choices": [
      "① -9",
      "② -3",
      "③ -2",
      "④ 1",
      "⑤ 11"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n분산 계산에는 X의 평균뿐 아니라 X²의 기댓값이 필요하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(X=k)=k/10이므로 E(X)=(1²+2²+3²+4²)/10=30/10=3이다.\nE(X²)=(1³+2³+3³+4³)/10=100/10=10이다.\nV(X)=10−9=1이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분산은 음이 될 수 없으며 확률의 합 (1+2+3+4)/10=1이다.\n\n<strong class=\"final-answer\">정답: ④ 1</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0057",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(50, 5^2)$을 따를 때, $P(X \\geq 55)$를 표준정규분포표를 이용하여 구한 값은? (단, $P(0 \\leq Z \\leq 1) = 0.3413$)",
    "choices": [
      "① 0.0228",
      "② 0.0668",
      "③ 0.1587",
      "④ 0.2514",
      "⑤ 0.3413"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n정규분포를 표준정규분포로 바꾸기 위해 평균을 빼고 표준편차로 나눈다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n55에 대응하는 값은 z=(55−50)/5=1이다.\n오른쪽 절반의 넓이 0.5 중 0~1 넓이 0.3413을 빼면 P(X≥55)=0.1587이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n정규분포 N(50,5²)의 표준편차는 25가 아니라 5이다.\n\n<strong class=\"final-answer\">정답: ③ 0.1587</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0058",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(m, \\sigma^2)$을 따르고, $P(X \\leq 14) = P(X \\geq 26)$일 때, $m$의 값은?",
    "choices": [
      "① 16",
      "② 18",
      "③ 20",
      "④ 22",
      "⑤ 24"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n정규분포는 평균을 중심으로 대칭이고 누적확률은 엄격하게 증가한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(X≤14)=P(X≥26)이므로 14와 26은 평균에서 같은 거리만큼 양쪽에 놓인다.\n따라서 m−14=26−m, 2m=40, m=20이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표준편차를 몰라도 대칭성만으로 평균을 구할 수 있다.\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0059",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(70, 10^2)$을 따를 때, $P(50 \\leq X \\leq 80)$의 값은? (단, $P(0 \\leq Z \\leq 1) = 0.3413$, $P(0 \\leq Z \\leq 2) = 0.4772$)",
    "choices": [
      "① 0.6826",
      "② 0.7745",
      "③ 0.8185",
      "④ 0.8664",
      "⑤ 0.9544"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n양 끝값을 평균 70과 표준편차 10으로 표준화한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n50의 z는 (50−70)/10=−2, 80의 z는 (80−70)/10=1이다. −2~0의 넓이는 대칭에 따라 0~2의 넓이 0.4772와 같다.\n0~1의 0.3413을 더하면 0.8185이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n서로 다른 양쪽 넓이를 더하는 문제이다.\n\n<strong class=\"final-answer\">정답: ③ 0.8185</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0062",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "어느 학교 전체 학생의 수학 성적은 정규분포 $N(60, 10^2)$을 따른다. 이 학교에서 임의로 25명을 뽑아 조사한 표본평균을 $\\bar{X}$라 할 때, $P(\\bar{X} \\geq 64)$의 값은? (단, $P(0 \\leq Z \\leq 2) = 0.4772$)",
    "choices": [
      "① 0.0228",
      "② 0.0456",
      "③ 0.1587",
      "④ 0.3413",
      "⑤ 0.4772"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n개별 학생 점수가 아니라 25명 점수의 표본평균을 다룬다는 점이 중요하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표본평균은 평균 60, 표준편차 10/√25=2인 정규분포를 따른다.\n64의 z값은 2이다.\n표에서 0~2의 넓이 0.4772를 0.5에서 빼면 0.0228이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표본평균의 표준편차로 모표준편차 10을 그대로 사용하면 틀린다.\n\n<strong class=\"final-answer\">정답: ① 0.0228</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0063",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(100, 15^2)$을 따를 때, $P(70 \\leq X \\leq 130) - P(85 \\leq X \\leq 115)$의 값을 구하시오. (소수 넷째 자리까지 구한 후, 10000을 곱하여 정수로 답하시오.) (단, $P(0 \\leq Z \\leq 1) = 0.3413$, $P(0 \\leq Z \\leq 2) = 0.4772$)",
    "choices": [
      "① 2708",
      "② 2713",
      "③ 2718",
      "④ 2721",
      "⑤ 2723"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 확률 구간은 평균 100을 중심으로 각각 두 표준편차, 한 표준편차에 해당한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n70~130은 −2~2라서 2×0.4772=0.9544, 85~115는 −1~1이라서 2×0.3413=0.6826이다.\n차는 0.2718이다.\n10000을 곱하면 2718이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n전체 확률에서 가운데 구간을 빼는 것이 아니라 주어진 두 구간의 차를 구한다.\n\n<strong class=\"final-answer\">정답: ③ 2718</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0064",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "두 확률변수 $X$와 $Y$가 서로 독립이고 $X \\sim N(10, 3^2)$, $Y \\sim N(5, 4^2)$이다. $W = X - Y$일 때, $P(W \\geq 10)$의 값은? (단, $P(0 \\leq Z \\leq 1) = 0.3413$)",
    "choices": [
      "① 0.0228",
      "② 0.1587",
      "③ 0.3413",
      "④ 0.5",
      "⑤ 0.8413"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n독립인 정규확률변수의 차도 정규분포이며 평균과 분산을 따로 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(W)=10−5=5, V(W)=3²+4²=25이다.\nW의 표준편차는 5이고 10의 z=(10−5)/5=1이다.\n따라서 오른쪽 꼬리 0.5−0.3413=0.1587이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n차의 분산은 두 분산을 더한다.\n\n<strong class=\"final-answer\">정답: ② 0.1587</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0305",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(50, 4^2)$을 따를 때, $X = 58$을 표준화한 값 $Z$는?",
    "choices": [
      "① 1",
      "② 1.5",
      "③ 2",
      "④ 2.5",
      "⑤ 3"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표준화한 값은 평균과의 차가 표준편차 몇 배인지를 나타낸다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nX=58은 평균 50보다 8 크고 표준편차는 4이다.\nZ=(58−50)/4=2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분모에 분산 4²을 넣지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0306",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(70, 5^2)$을 따를 때, $P(X \\leq 70)$의 값은?",
    "choices": [
      "① 0.25",
      "② 0.3413",
      "③ 0.5",
      "④ 0.6827",
      "⑤ 0.9772"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n정규분포는 평균을 중심으로 좌우 대칭인 연속확률분포이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n평균이 70이므로 70보다 왼쪽과 오른쪽의 넓이는 각각 전체 1의 절반이다.\nP(X≤70)=0.5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n연속분포에서 P(X=70)=0이므로 포함 여부는 확률에 영향을 주지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 0.5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0308",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(60, 3^2)$을 따를 때, $X = 54$의 표준화된 값 $Z$는?",
    "choices": [
      "① $-3$",
      "② $-2$",
      "③ $-1$",
      "④ $1$",
      "⑤ $2$"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n54는 평균 60보다 작으므로 표준화 결과는 음수가 되어야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준편차는 3이다.\nz=(54−60)/3=−6/3=−2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n부호는 원래 값이 평균의 어느 쪽에 놓이는지 나타낸다.\n\n<strong class=\"final-answer\">정답: ② $-2$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0309",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $Z$가 표준정규분포 $N(0, 1)$을 따를 때, $P(Z \\geq 0)$의 값은?",
    "choices": [
      "① 0",
      "② 0.25",
      "③ 0.5",
      "④ 0.75",
      "⑤ 1"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표준정규분포는 평균이 0이고 전체 넓이가 1인 대칭 분포이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n0을 경계로 오른쪽과 왼쪽의 넓이가 같으므로 오른쪽 확률 P(Z≥0)=1/2=0.5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n0이라는 값 자체의 확률이 0.5라는 뜻은 아니다.\n\n<strong class=\"final-answer\">정답: ③ 0.5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0314",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(100, 15^2)$을 따를 때, $P(X \\geq 130)$의 값은?\n\n[표준정규분포표]\n| $z$ | $P(0 \\leq Z \\leq z)$ |\n|---|---|\n| 1.0 | 0.3413 |\n| 2.0 | 0.4772 |\n| 3.0 | 0.4987 |",
    "choices": [
      "① 0.0013",
      "② 0.0228",
      "③ 0.1587",
      "④ 0.3413",
      "⑤ 0.4772"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n130을 평균 100과 표준편차 15를 이용해 표준화한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nz=(130−100)/15=2이다.\nP(Z≥2)는 오른쪽 절반 0.5에서 표의 P(0≤Z≤2)=0.4772를 뺀 값이므로 0.0228이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n정규분포표 값 자체는 0~2 사이의 넓이다.\n\n<strong class=\"final-answer\">정답: ② 0.0228</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0315",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(\\mu, \\sigma^2)$을 따르고 $P(X \\leq 40) = P(X \\geq 60)$, $P(X \\geq 55) = 0.1587$일 때, $\\sigma$의 값은?\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$]",
    "choices": [
      "① 3",
      "② 5",
      "③ 7",
      "④ 10",
      "⑤ 15"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n첫 번째 확률 조건에서 평균을 구하고 두 번째 조건에서 표준편차를 구하는 순서로 진행한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n40과 60의 꼬리 확률이 같으므로 μ=(40+60)/2=50이다.\n55 이상의 확률 0.1587은 z=1 이상과 같으므로 (55−50)/σ=1이다. σ=5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n평균이 정해져야 55에 대한 표준화 식을 세울 수 있다.\n\n<strong class=\"final-answer\">정답: ② 5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0316",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(60, 4^2)$을 따를 때, $P(52 \\leq X \\leq 68)$의 값은?\n\n[표준정규분포표]\n| $z$ | $P(0 \\leq Z \\leq z)$ |\n|---|---|\n| 1.0 | 0.3413 |\n| 2.0 | 0.4772 |",
    "choices": [
      "① 0.3413",
      "② 0.6827",
      "③ 0.9544",
      "④ 0.9772",
      "⑤ 0.4772"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n52~68의 범위가 평균 60에 대해 좌우 대칭인지 확인한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n52와 68의 표준화 값은 각각 −2,2이다.\n따라서 가운데 구간 확률은 2×P(0≤Z≤2)=2×0.4772=0.9544이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n0~2의 넓이를 한 번만 쓰면 절반이 빠진다.\n\n<strong class=\"final-answer\">정답: ③ 0.9544</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0317",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(70, 10^2)$을 따를 때, $P(X \\leq 50)$의 값은?\n\n[표준정규분포표]\n| $z$ | $P(0 \\leq Z \\leq z)$ |\n|---|---|\n| 1.0 | 0.3413 |\n| 2.0 | 0.4772 |",
    "choices": [
      "① 0.0013",
      "② 0.0228",
      "③ 0.1587",
      "④ 0.3413",
      "⑤ 0.4772"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n50은 평균보다 20 작고 표준편차가 10이므로 z=−2이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n왼쪽 −2 이하의 확률은 대칭에 따라 오른쪽 2 이상의 확률과 같다.\n0.5−0.4772=0.0228이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n음수 z에 대해 표의 양수 넓이를 사용할 때 대칭성을 활용한다.\n\n<strong class=\"final-answer\">정답: ② 0.0228</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0318",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(200, 20^2)$을 따를 때, $P(180 \\leq X \\leq 240)$의 값을 소수 넷째 자리까지 구하시오. (답에 10000을 곱하여 정수로 답하시오.)\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$, $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① 8175",
      "② 8183",
      "③ 8184",
      "④ 8185",
      "⑤ 8186"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n180과 240을 표준화하면 각각 (180−200)/20=−1과 (240−200)/20=2이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n−1~0의 넓이는 0.3413, 0~2의 넓이는 0.4772이다.\n합은 0.8185이다.\n요구한 정수형 답은 0.8185×10000=8185이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n확률값을 계산한 뒤 지정된 답안 형식으로 변환한다.\n\n<strong class=\"final-answer\">정답: ④ 8185</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0320",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(\\mu, \\sigma^2)$을 따르고, $P(X \\leq 65) = 0.8413$일 때, $\\mu = 50$이면 $\\sigma$의 값을 구하시오.\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$]",
    "choices": [
      "① 12",
      "② 14",
      "③ 15",
      "④ 17",
      "⑤ 25"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n누적확률 0.8413을 평균 왼쪽 0.5와 오른쪽 0.3413으로 나눈다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표에서 0.3413은 z=1에 대응한다.\n따라서 (65−50)/σ=1이다.\n15/σ=1이므로 σ=15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분산이 아니라 표준편차 σ를 구한다.\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0321",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 이항분포 $B(100, 0.5)$를 따를 때, 연속성 보정을 하지 않는 정규근사를 이용하여 $P(40 \\leq X \\leq 60)$의 값은?\n\n[표준정규분포표: $P(0 \\leq Z \\leq z)$]\n| $z$ | $P(0 \\leq Z \\leq z)$ |\n|---|---|\n| 1.0 | 0.3413 |\n| 2.0 | 0.4772 |",
    "choices": [
      "① 0.6827",
      "② 0.8413",
      "③ 0.9544",
      "④ 0.9772",
      "⑤ 0.4772"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n시행 횟수가 큰 이항분포를 평균과 분산이 같은 정규분포로 근사한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=100×0.5=50, V(X)=100×0.5×0.5=25이고 표준편차는 5이다.\n연속성 보정 없이 40,60의 z값은 −2,2이다.\n2×0.4772=0.9544이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n정규근사는 정확한 이항확률이 아니며 주어진 보정 기준을 따른다.\n\n<strong class=\"final-answer\">정답: ③ 0.9544</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0322",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 이항분포 $B(400, 0.5)$를 따를 때, 연속성 보정을 하지 않는 정규근사를 이용하여 $P(X \\geq 220)$의 값은?\n\n[표준정규분포표: $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① 0.0013",
      "② 0.0228",
      "③ 0.1587",
      "④ 0.4772",
      "⑤ 0.9772"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항분포를 정규근사하기 전에 평균과 표준편차부터 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nnp=400×0.5=200, np(1−p)=100이므로 표준편차 10이다.\n연속성 보정 없이 z=(220−200)/10=2이다.\n오른쪽 확률 0.5−0.4772=0.0228이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n근사 구간이 오른쪽 꼬리인지 확인한다.\n\n<strong class=\"final-answer\">정답: ② 0.0228</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0323",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "어느 공장에서 생산되는 제품의 무게 $X$가 정규분포 $N(500, 20^2)$ (단위: g)을 따른다. 무게가 $460\\text{g}$ 이상 $540\\text{g}$ 이하인 제품을 합격으로 할 때, 합격률은?\n\n[표준정규분포표: $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① 68.27%",
      "② 90.00%",
      "③ 95.00%",
      "④ 95.44%",
      "⑤ 99.74%"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n합격 범위를 평균과 표준편차 단위로 바꾸어 표준정규분포의 구간 넓이를 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n460은 z=−2, 540은 z=2이다.\n구간 확률은 2×0.4772=0.9544이다.\n백분율로 나타내면 95.44%이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n합격률이므로 확률을 100배하여 % 단위로 표현한다.\n\n<strong class=\"final-answer\">정답: ④ 95.44%</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0325",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(50, 10^2)$을 따를 때, $P(X \\leq k) = 0.9772$를 만족하는 $k$의 값은?\n\n[표준정규분포표: $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① 60",
      "② 65",
      "③ 70",
      "④ 75",
      "⑤ 80"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n누적확률 0.9772의 z값을 표에서 역으로 찾아야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n0.9772−0.5=0.4772이므로 z=2이다.\nk는 평균보다 표준편차 두 배만큼 크다.\nk=50+2×10=70이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n왼쪽 누적확률을 평균부터의 넓이와 혼동하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 70</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0326",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 이항분포 $B(450, \\frac{1}{3})$을 따를 때, 연속성 보정을 하지 않는 정규근사를 이용하여 $P(140 \\leq X \\leq 170)$의 값을 소수 넷째 자리까지 구하면? (답에 10000을 곱하여 정수로 답하시오.)\n\n[표준정규분포표: $P(0 \\leq Z \\leq z)$]\n| $z$ | $P(0 \\leq Z \\leq z)$ |\n|---|---|\n| 1.0 | 0.3413 |\n| 2.0 | 0.4772 |",
    "choices": [
      "① 8183",
      "② 8185",
      "③ 8186",
      "④ 8188",
      "⑤ 8190"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항분포의 평균과 분산으로 대응하는 정규분포를 설정한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n평균 450×1/3=150, 분산 450×1/3×2/3=100으로 표준편차 10이다.\n연속성 보정 없이 140의 z는 −1, 170의 z는 2이다.\n확률 0.3413+0.4772=0.8185에 10000을 곱하면 8185이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최종 답은 근사값의 정수형 환산값이다.\n\n<strong class=\"final-answer\">정답: ② 8185</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0327",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "A 회사 직원의 월급은 $N(300, 50^2)$ (단위: 만원), B 회사 직원의 월급은 $N(400, 100^2)$ (단위: 만원)을 따른다. A 회사에서 월급 상위 $2.28\\%$에 해당하는 최소 금액과 B 회사에서 월급 상위 $2.28\\%$에 해당하는 최소 금액의 차이를 구하시오. (단위: 만원)\n\n[표준정규분포표: $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① 195",
      "② 196",
      "③ 200",
      "④ 202",
      "⑤ 210"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 회사에서 상위 2.28%는 모두 평균보다 표준편차 두 배 높은 경계에 해당한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n상위 꼬리 0.0228은 z=2이다.\nA 회사 경계는 300+2×50=400만원, B 회사 경계는 400+2×100=600만원이다.\n차는 200만원이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 회사는 평균과 표준편차가 모두 다르므로 각각 계산한다.\n\n<strong class=\"final-answer\">정답: ③ 200</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0328",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 이항분포 $B(1200, \\frac{1}{4})$를 따를 때, 연속성 보정을 하지 않는 정규근사를 이용하여 $P(X \\leq 285)$의 값을 소수 넷째 자리까지 구하면? (답에 10000을 곱하여 정수로 답하시오.)\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$, $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① 1586",
      "② 1587",
      "③ 1591",
      "④ 1592",
      "⑤ 1597"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항분포를 정규근사한 다음 285의 표준화 값을 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nnp=1200×1/4=300이고 분산은 1200×1/4×3/4=225, 표준편차 15이다.\n연속성 보정 없이 z=(285−300)/15=−1이다.\nP(Z≤−1)=0.5−0.3413=0.1587이므로 1587이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n왼쪽 꼬리의 넓이를 구해야 한다.\n\n<strong class=\"final-answer\">정답: ② 1587</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0329",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "독립인 확률변수 $X \\sim N(30, 4^2)$, $Y \\sim N(20, 3^2)$에 대해, $W = X + Y$의 분포와 $P(W \\leq 55)$의 값은?\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$]",
    "choices": [
      "① $N(50, 7)$, $0.6587$",
      "② $N(50, 7)$, $0.8413$",
      "③ $N(50, 25)$, $0.8413$",
      "④ $N(50, 25)$, $0.6587$",
      "⑤ $N(50, 49)$, $0.8413$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n독립 정규확률변수의 합은 평균의 합과 분산의 합을 갖는 정규분포이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(W)=30+20=50, V(W)=16+9=25이므로 W~N(50,25)이다.\n표준편차가 5이므로 55의 z=1이다.\nP(W≤55)=0.5+0.3413=0.8413이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n정규분포 표기의 두 번째 인수 25는 분산이다.\n\n<strong class=\"final-answer\">정답: ③ $N(50, 25)$, $0.8413$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0331",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "어느 시험의 점수 $X$가 정규분포 $N(60, 10^2)$을 따른다. 상위 $15.87\\%$ 이내인 학생에게 A등급을 주고, 하위 $2.28\\%$ 이하인 학생에게 F등급을 줄 때, A등급의 최저 점수와 F등급의 최고 점수의 차는?\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$, $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① 20",
      "② 25",
      "③ 30",
      "④ 35",
      "⑤ 40"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n상위 등급과 하위 등급의 경계를 각각 표준화 값으로 찾아야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n상위 15.87%는 z=1이므로 A 최저 점수는 60+10=70이다.\n하위 2.28%는 z=−2이므로 F 최고 점수는 60−20=40이다.\n차는 30점이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n상위 꼬리와 하위 꼬리는 z의 부호가 다르다.\n\n<strong class=\"final-answer\">정답: ③ 30</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0332",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X \\sim N(\\mu, \\sigma^2)$에 대해 $P(X \\leq 20) = 0.1587$이고 $P(X \\leq 40) = 0.8413$일 때, $\\mu$와 $\\sigma$의 값은?\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$, $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① $\\mu = 25, \\sigma = 5$",
      "② $\\mu = 30, \\sigma = 5$",
      "③ $\\mu = 30, \\sigma = 10$",
      "④ $\\mu = 35, \\sigma = 5$",
      "⑤ $\\mu = 40, \\sigma = 10$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 누적확률에 대응하는 z값이 −1과 1임을 표에서 읽는다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n(20−μ)/σ=−1, (40−μ)/σ=1이다.\n두 식을 더해 μ=30, 두 경계 간격 40−20=2σ에서 σ=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 확률에 해당하는 표준화 지점을 함께 사용해 평균과 표준편차를 찾아야 한다.\n\n<strong class=\"final-answer\">정답: ③ $\\mu = 30, \\sigma = 10$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0333",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "독립인 확률변수 $X \\sim N(40, 4^2)$, $Y \\sim N(40, 4^2)$에 대해, $P(X \\geq 46) + P(Y \\leq 32)$의 값은?\n\n[표준정규분포표]\n| $z$ | $P(0 \\leq Z \\leq z)$ |\n|---|---|\n| 1.0 | 0.3413 |\n| 1.5 | 0.4332 |\n| 2.0 | 0.4772 |\n| 2.5 | 0.4938 |",
    "choices": [
      "① 0.0210",
      "② 0.0456",
      "③ 0.0625",
      "④ 0.0896",
      "⑤ 0.1131"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n각 확률을 따로 표준화해 두 꼬리의 넓이를 더한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nX≥46은 z≥(46−40)/4=1.5라서 0.5−0.4332=0.0668이다.\nY≤32는 z≤−2라서 0.5−0.4772=0.0228이다.\n합은 0.0896이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n서로 독립이더라도 확률의 합을 묻는 경우 곱하지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 0.0896</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0334",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "독립인 확률변수 $X_1, X_2, X_3, X_4$가 모두 $N(10, 2^2)$을 따를 때, $\\bar{X} = \\frac{X_1+X_2+X_3+X_4}{4}$의 분포는 $N(a, b)$이다. $a + b$의 값을 구하시오.",
    "choices": [
      "① 6",
      "② 7",
      "③ 11",
      "④ 13",
      "⑤ 15"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표본평균은 네 변수의 합을 4로 나눈 확률변수이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(평균)=(4×10)/4=10이다.\n독립이므로 합의 분산은 4×4=16이고 1/4배의 제곱이 적용되어 분산은 16/16=1이다.\n평균의 분포는 N(10,1)이며 a+b=11이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표본평균의 분산은 모분산을 표본 수로 나눈 값이다.\n\n<strong class=\"final-answer\">정답: ③ 11</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0335",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X \\sim N(\\mu, \\sigma^2)$에 대해 $P(\\mu - 2\\sigma \\leq X \\leq \\mu + \\sigma) = a$이다. $a$의 값을 소수 넷째 자리까지 구하면? (답에 10000을 곱하여 정수로 답하시오.)\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$, $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① 8184",
      "② 8185",
      "③ 8187",
      "④ 8188",
      "⑤ 8189"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n모평균과 표준편차를 이용하여 양끝을 표준화하면 수치가 단순해진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nμ−2σ는 z=−2, μ+σ는 z=1이다. −2~0의 넓이는 0.4772, 0~1은 0.3413이므로 a=0.8185이다.\n10000을 곱하면 8185이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n왼쪽과 오른쪽 넓이를 함께 더한다.\n\n<strong class=\"final-answer\">정답: ② 8185</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0336",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X \\sim N(50, 10^2)$이고, $Y = 2X + 10$이다. $P(Y \\leq 130)$의 값을 소수 넷째 자리까지 구하면? (답에 10000을 곱하여 정수로 답하시오.)\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$]",
    "choices": [
      "① 8403",
      "② 8411",
      "③ 8412",
      "④ 8413",
      "⑤ 8418"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nY의 부등식을 원래 X의 조건으로 변환한 후 X의 정규분포를 이용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n2X+10≤130에서 2X≤120, X≤60이다.\n60의 z=(60−50)/10=1이다.\n누적확률 0.5+0.3413=0.8413에 10000을 곱하면 8413이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n양수 2로 나누므로 부등호 방향은 바뀌지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 8413</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0542",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "어느 공장에서 생산하는 제품의 무게는 평균 200g, 표준편차 10g인 정규분포를 따른다. 이 공장에서 생산한 제품 중 무게가 185g 이상 215g 이하인 제품의 비율을 구하시오. (단, \\(P(0 \\leq Z \\leq 1.5) = 0.4332\\))",
    "choices": [
      "① 0.7745",
      "② 0.8185",
      "③ 0.8664",
      "④ 0.9332",
      "⑤ 0.9544"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n185g과 215g은 평균 200g을 기준으로 각각 15g 낮거나 높다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준화하면 −1.5와 1.5이다.\n대칭을 이용하면 P(185≤X≤215)=2×P(0≤Z≤1.5)=2×0.4332=0.8664이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n양끝이 평균과 같은 거리에 있으므로 한쪽 넓이의 두 배이다.\n\n<strong class=\"final-answer\">정답: ③ 0.8664</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0065",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "모평균 $m$, 모표준편차 $\\sigma = 6$인 정규분포를 따르는 모집단에서 크기 36인 표본을 임의추출할 때, 표본평균 $\\bar{X}$의 표준편차는?",
    "choices": [
      "① $\\frac{1}{2}$",
      "② 1",
      "③ $\\frac{3}{2}$",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표본평균은 여러 개별 관측값을 평균하므로 개별값보다 변동이 작아진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n모표준편차 6, 표본의 크기 36에서 표준오차는 σ/√n=6/√36=6/6=1이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n모표준편차를 표본 크기 n으로 나누는 것이 아니라 √n으로 나눈다.\n\n<strong class=\"final-answer\">정답: ② 1</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0066",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "모표준편차 $\\sigma = 8$인 정규모집단에서 크기 $n = 64$인 표본을 추출했을 때, 표본평균 $\\bar{X}$의 분포를 구하면 $\\bar{X} \\sim N(m, a^2)$이다. $a$의 값은?",
    "choices": [
      "① $\\frac{1}{2}$",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 8"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n정규모집단에서 독립적인 크기 n 표본의 평균은 N(m,σ²/n)을 따른다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n여기서 σ=8,n=64이다.\n표본평균의 분산은 8²/64=1이며 표준편차 a=√1=1이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nN(m,a²)에서 a는 분산이 아니라 표준편차이다.\n\n<strong class=\"final-answer\">정답: ② 1</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0067",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 4^2)$을 따르는 모집단에서 크기 64인 표본을 임의추출하여 구한 표본평균이 25일 때, 모평균 $m$에 대한 신뢰도 95%의 신뢰구간은? (단, $P(|Z| \\leq 1.96) = 0.95$)",
    "choices": [
      "① $24.02 \\leq m \\leq 25.98$",
      "② $24.51 \\leq m \\leq 25.49$",
      "③ $23.04 \\leq m \\leq 26.96$",
      "④ $24.00 \\leq m \\leq 26.00$",
      "⑤ $23.50 \\leq m \\leq 26.50$"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n모평균 신뢰구간의 중심은 표본평균이고 양쪽 폭은 임계값과 표준오차의 곱이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차 4/√64=0.5, 95% 오차한계 1.96×0.5=0.98이다.\n표본평균 25에서 빼고 더하면 24.02≤m≤25.98이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n신뢰구간 길이와 오차한계는 두 배 차이가 있다.\n\n<strong class=\"final-answer\">정답: ① $24.02 \\leq m \\leq 25.98$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0068",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "모표준편차가 $\\sigma$인 정규모집단에서 크기 100인 표본을 추출하여 신뢰도 95%의 신뢰구간을 구했더니 $[18.04, 21.96]$이었다. $\\sigma$의 값은? (단, $P(|Z| \\leq 1.96) = 0.95$)",
    "choices": [
      "① 5",
      "② 8",
      "③ 10",
      "④ 12",
      "⑤ 15"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n주어진 신뢰구간에서 상한과 하한의 차를 이용해 오차한계를 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n길이는 21.96−18.04=3.92, 오차한계는 절반인 1.96이다.\n95% 오차한계 공식 1.96σ/√100=1.96을 풀면 σ/10=1, σ=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n구간 전체 길이를 오차한계로 쓰지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0069",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "모표준편차가 $\\sigma = 10$인 정규분포를 따르는 모집단에서 표본을 임의추출하여 신뢰도 95%로 모평균을 추정하려 한다. 신뢰구간의 길이가 4 이하가 되려면 표본의 크기 $n$의 최솟값을 구하시오. (단, $P(|Z| \\leq 1.96) = 0.95$)",
    "choices": [
      "① 92",
      "② 93",
      "③ 96",
      "④ 97",
      "⑤ 99"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n신뢰구간 길이는 오차한계 1.96σ/√n의 두 배이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nσ=10이므로 길이 39.2/√n≤4를 풀면 √n≥9.8, n≥96.04이다.\n표본 수는 정수이며 96은 조건을 만족하지 못하므로 최소 97이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n부등식의 최소 정수는 반올림이 아닌 올림으로 구한다.\n\n<strong class=\"final-answer\">정답: ④ 97</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0070",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "모표준편차가 $12$인 정규모집단에서 크기 $n = 144$인 표본을 추출하여 표본평균 $\\bar{x} = 80$을 얻었다. 모평균 $m$에 대한 신뢰도 99%의 신뢰구간의 길이를 구하시오. (소수 둘째 자리까지 구한 후 100을 곱하여 정수로 답하시오.) (단, $P(|Z| \\leq 2.58) = 0.99$)",
    "choices": [
      "① 506",
      "② 514",
      "③ 516",
      "④ 519",
      "⑤ 521"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n신뢰도 99%의 임계값은 2.58이고 표준오차를 먼저 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nσ/√144=12/12=1이다.\n오차한계는 2.58, 구간 길이는 2×2.58=5.16이다.\n100배하면 516이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표본평균 80은 구간 중심에는 필요하지만 길이에는 필요하지 않다.\n\n<strong class=\"final-answer\">정답: ③ 516</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0071",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "모표준편차가 $\\sigma$인 정규모집단에서 크기 $n$인 표본을 추출하여 신뢰도 95%로 모평균을 추정한다. 표본의 크기를 4배로 늘리면, 신뢰구간의 길이는 원래의 몇 배가 되는가?",
    "choices": [
      "① $\\frac{1}{4}$배",
      "② $\\frac{1}{2}$배",
      "③ 1배 (변하지 않음)",
      "④ 2배",
      "⑤ 4배"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n모표준편차와 신뢰도가 같으면 신뢰구간 길이는 1/√n에 비례한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n원래 길이 L=2×1.96σ/√n이다.\n새 표본 크기가 4n이면 L'=2×1.96σ/√(4n)=L/2이다.\n원래의 1/2배가 된다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표본 크기를 네 배 늘려도 오차는 네 배가 아니라 두 배 감소한다.\n\n<strong class=\"final-answer\">정답: ② $\\frac{1}{2}$배</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0338",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 6^2)$을 따르는 모집단에서 크기 36인 표본을 임의추출하여 표본평균을 구했더니 $\\bar{X} = 72$이었다. 모평균 $m$에 대한 신뢰도 99%의 신뢰구간을 구하면? (단, $z_{0.005} = 2.58$)",
    "choices": [
      "① 69.42 ≤ m ≤ 74.58",
      "② 70.71 ≤ m ≤ 73.29",
      "③ 71.14 ≤ m ≤ 72.86",
      "④ 70.04 ≤ m ≤ 73.96",
      "⑤ 69.96 ≤ m ≤ 74.04"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n99% 신뢰구간은 표본평균 72에서 임계값 2.58에 해당하는 폭을 좌우로 두는 것이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차 6/√36=1, 오차한계 2.58×1=2.58이다.\n하한 72−2.58=69.42, 상한 72+2.58=74.58이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n95% 임계값인 1.96을 사용하는 문제와 구분한다.\n\n<strong class=\"final-answer\">정답: ① 69.42 ≤ m ≤ 74.58</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0339",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 10^2)$을 따르는 모집단에서 크기 $n = 25$인 표본을 임의추출하여 표본평균을 구했더니 $\\bar{X} = 80$이었다. 모평균 $m$에 대한 신뢰도 95%의 신뢰구간을 구하면? (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 76.08 ≤ m ≤ 83.92",
      "② 78.04 ≤ m ≤ 81.96",
      "③ 77.22 ≤ m ≤ 82.78",
      "④ 79.02 ≤ m ≤ 80.98",
      "⑤ 76.84 ≤ m ≤ 83.16"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n95%의 임계값 1.96과 모표준편차 10, 표본 크기 25를 이용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차는 10/5=2이다.\n오차한계는 1.96×2=3.92이고 중심은 80이다.\n따라서 76.08≤m≤83.92이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n구간 중심은 모평균의 추정값인 표본평균 80이다.\n\n<strong class=\"final-answer\">정답: ① 76.08 ≤ m ≤ 83.92</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0342",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 12^2)$을 따르는 모집단에서 크기 $n = 144$인 표본을 임의추출하여 표본평균을 구했더니 $\\bar{X} = 100$이었다. 모평균 $m$에 대한 신뢰도 95%의 신뢰구간의 오차한계를 구하시오. (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 0.98",
      "② 1.29",
      "③ 1.96",
      "④ 2.58",
      "⑤ 3.92"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n오차한계란 신뢰구간 중심에서 상한 또는 하한까지의 거리이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차는 12/√144=1이다.\n신뢰도 95%의 임계값 1.96을 곱하면 E=1.96이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n구간 전체 길이 3.92와 구별한다.\n\n<strong class=\"final-answer\">정답: ③ 1.96</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0343",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 5^2)$을 따르는 모집단에서 크기 $n = 100$인 표본을 임의추출하여 표본평균을 구했더니 $\\bar{X} = 60$이었다. 모평균 $m$에 대한 신뢰도 95%의 신뢰구간의 길이를 구하시오. (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 0.98",
      "② 1.96",
      "③ 2.58",
      "④ 3.92",
      "⑤ 5.16"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n신뢰구간의 길이는 중심에서 양쪽으로 같은 오차한계를 가지므로 2E이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차 5/√100=0.5이고 E=1.96×0.5=0.98이다.\n전체 길이는 2×0.98=1.96이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표본평균 60은 길이에 영향을 미치지 않는다.\n\n<strong class=\"final-answer\">정답: ② 1.96</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0344",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 2^2)$을 따르는 모집단에서 크기 $n = 49$인 표본을 임의추출하여 표본평균을 구했더니 $\\bar{X} = 35$이었다. 모평균 $m$에 대한 신뢰도 99%의 신뢰구간의 상한값을 구하시오. (단, $z_{0.005} = 2.58$, 소수점 셋째 자리에서 반올림)",
    "choices": [
      "① 35.56",
      "② 35.74",
      "③ 35.84",
      "④ 36.02",
      "⑤ 36.16"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n99% 신뢰구간의 상한은 표본평균에 2.58×표준오차를 더한 값이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차 2/√49=2/7이다.\n상한은 35+2.58×2/7=35+0.737142…=35.737142…이다.\n소수점 셋째 자리에서 반올림하면 35.74이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n마지막 단계에서 반올림해야 오차가 누적되지 않는다.\n\n<strong class=\"final-answer\">정답: ② 35.74</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0345",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 6^2)$을 따르는 모집단에서 모평균 $m$을 신뢰도 95%로 추정할 때, 오차한계가 $1.2$ 이하가 되도록 하려면 표본의 크기 $n$은 최소 얼마이어야 하는가? (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 64",
      "② 81",
      "③ 97",
      "④ 100",
      "⑤ 121"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n오차한계가 지정된 값 이하가 되도록 표본 수에 대한 부등식을 세운다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1.96×6/√n≤1.2이므로 √n≥11.76/1.2=9.8이다.\n따라서 n≥96.04이고 가장 작은 정수는 97이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최소 크기를 구할 때는 정수로 올림하여 기준을 만족시켜야 한다.\n\n<strong class=\"final-answer\">정답: ③ 97</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0347",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 8^2)$을 따르는 모집단에서 크기 $n$인 표본을 임의추출하여 모평균 $m$에 대한 신뢰도 99%의 신뢰구간의 길이가 $4$ 이하가 되도록 하려면 $n$의 최솟값은? (단, $z_{0.005} = 2.58$)",
    "choices": [
      "① 100",
      "② 107",
      "③ 144",
      "④ 160",
      "⑤ 170"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n99%의 신뢰구간 길이가 4 이하이므로 전체 길이 공식에 2.58을 사용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n2×2.58×8/√n≤4에서 √n≥10.32이다.\n제곱하면 n≥106.5024이다.\n따라서 표본 크기의 최솟값은 107이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n99% 임계값과 길이의 2배를 빠뜨리지 않는다.\n\n<strong class=\"final-answer\">정답: ② 107</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0348",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 4^2)$을 따르는 모집단에서 크기 $n_1 = 64$인 표본과 크기 $n_2 = 256$인 표본을 각각 임의추출하여 모평균 $m$에 대한 신뢰도 95%의 신뢰구간을 구한다. 두 신뢰구간의 길이의 비 $L_1 : L_2$를 구하면? (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 1 : 2",
      "② 2 : 1",
      "③ 1 : 4",
      "④ 4 : 1",
      "⑤ 1 : 1"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n신뢰도와 모표준편차가 두 표본에서 같으므로 비교할 때 공통 상수를 소거한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nL1=2×1.96×4/√64, L2=2×1.96×4/√256이다.\n따라서 L1/L2=16/8=2이다.\n길이의 비는 2:1이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표본 크기가 큰 쪽의 신뢰구간이 더 짧아야 한다.\n\n<strong class=\"final-answer\">정답: ② 2 : 1</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0350",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, \\sigma^2)$을 따르는 모집단에서 크기 $n = 64$인 표본을 임의추출하여 모평균 $m$에 대한 신뢰도 95%의 신뢰구간을 구했더니 길이가 $4.9$이었다. 모표준편차 $\\sigma$의 값을 구하시오. (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 0",
      "② 6",
      "③ 7",
      "④ 10",
      "⑤ 20"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n길이가 주어졌으므로 신뢰구간 길이 공식을 모표준편차에 대해 정리한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n4.9=2×1.96×σ/√64=3.92σ/8이다.\n양변에 8을 곱하고 3.92로 나누면 σ=4.9×8/3.92=10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n모표준편차는 양수이므로 결과가 양수인지 확인한다.\n\n<strong class=\"final-answer\">정답: ④ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0351",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 6^2)$을 따르는 모집단에서 크기 $n = 36$인 표본을 임의추출하여 모평균 $m$에 대한 신뢰도 99%의 신뢰구간을 구했을 때, 오차한계를 $E_1$이라 하자. 같은 모집단에서 크기 $n = 36$인 표본으로 신뢰도 95%의 신뢰구간을 구했을 때의 오차한계를 $E_2$라 하자. $E_1 - E_2$의 값을 구하시오. (단, $z_{0.025} = 1.96$, $z_{0.005} = 2.58$)",
    "choices": [
      "① 0.31",
      "② 0.62",
      "③ 1.24",
      "④ 1.96",
      "⑤ 2.58"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표본 크기와 모표준편차가 같아서 표준오차는 동일하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차 6/√36=1이다.\nE1=2.58×1=2.58이고 E2=1.96×1=1.96이다.\n차는 0.62이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n오차한계를 비교하는 문제이므로 2를 추가로 곱하지 않는다.\n\n<strong class=\"final-answer\">정답: ② 0.62</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0355",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, \\sigma^2)$을 따르는 모집단에서 크기 $n_1$인 표본을 임의추출하여 신뢰도 95%의 신뢰구간을 구한 것과, 크기 $n_2$인 표본을 임의추출하여 신뢰도 99%의 신뢰구간을 구한 것의 길이가 같다고 한다. $\\frac{n_2}{n_1}$의 근삿값은? (단, $z_{0.025} = 1.96$, $z_{0.005} = 2.58$, 소수점 셋째 자리에서 반올림)",
    "choices": [
      "① 1.33",
      "② 1.56",
      "③ 1.73",
      "④ 1.96",
      "⑤ 2.58"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표본 크기가 달라도 두 신뢰구간 길이가 같다는 조건이 핵심이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n2×1.96σ/√n1=2×2.58σ/√n2에서 공통인 2σ를 소거한다. √(n2/n1)=2.58/1.96이다.\n제곱하면 약 1.733이므로 소수 둘째 자리까지 1.73이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n99% 신뢰구간은 같은 길이를 얻으려면 더 많은 표본이 필요하다.\n\n<strong class=\"final-answer\">정답: ③ 1.73</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0357",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, \\sigma^2)$을 따르는 모집단에서 크기 $n$인 표본을 임의추출하여 신뢰도 95%의 신뢰구간을 구한다. 현재 $n = 400$이고, 표본 크기를 증가시켜 신뢰구간의 길이를 현재의 $\\frac{1}{3}$로 줄이려면 표본 크기를 얼마로 해야 하는가? (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 1200",
      "② 1600",
      "③ 2400",
      "④ 3600",
      "⑤ 4800"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n같은 신뢰도와 모표준편차에서는 길이와 표본 크기의 제곱근이 반비례한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n현재 L=상수/√400이다.\n새 길이를 L/3으로 하려면 분모 √n이 3배가 되어야 한다.\n따라서 n=3²×400=3600이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표본 크기를 3배가 아니라 9배로 늘려야 한다.\n\n<strong class=\"final-answer\">정답: ④ 3600</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0358",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 4^2)$을 따르는 모집단에서 크기 $n = 64$인 표본을 임의추출하여 표본평균 $\\bar{X}$를 구한다. 신뢰도 95%의 신뢰구간의 길이를 $L_{95}$, 신뢰도 99%의 신뢰구간의 길이를 $L_{99}$라 할 때, $L_{99} - L_{95}$의 값을 구하시오. (단, $z_{0.025} = 1.96$, $z_{0.005} = 2.58$)",
    "choices": [
      "① 0.31",
      "② 0.62",
      "③ 1.24",
      "④ 1.86",
      "⑤ 2.48"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표준오차가 동일한 두 신뢰구간의 길이 차는 임계값 차이로 계산할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차는 4/8=0.5이다.\nL95=2×1.96×0.5=1.96, L99=2×2.58×0.5=2.58이다.\n차는 0.62이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n길이 공식은 오차한계의 두 배이다.\n\n<strong class=\"final-answer\">정답: ② 0.62</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0359",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, \\sigma^2)$을 따르는 모집단에서 크기 $n = 400$인 표본을 임의추출하여 모평균 $m$에 대한 신뢰도 95%의 신뢰구간을 구했더니 $a \\leq m \\leq b$이었다. $b - a = 3.92$이고, 같은 모집단에서 크기 $n' = 100$인 표본을 임의추출하여 신뢰도 99%의 신뢰구간을 구할 때, 이 신뢰구간의 길이를 구하시오. (단, $z_{0.025} = 1.96$, $z_{0.005} = 2.58$)",
    "choices": [
      "① 7.84",
      "② 8.24",
      "③ 10.32",
      "④ 12.90",
      "⑤ 15.48"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n첫 신뢰구간의 길이로 모표준편차부터 복원하고 새 표본의 길이를 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n3.92=2×1.96σ/20에서 σ=20이다.\n새 표본 100개의 표준오차는 20/10=2이다.\n99% 구간 길이는 2×2.58×2=10.32이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n처음과 나중의 표본 크기 및 신뢰도가 모두 다르다.\n\n<strong class=\"final-answer\">정답: ③ 10.32</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0361",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "어느 지역에서 특정 정책에 대한 찬성 비율을 조사하기 위해 400명을 임의추출하여 조사했더니 찬성한 사람이 240명이었다. 모비율 $p$에 대한 정규근사 및 표본비율을 이용한 신뢰도 95%의 신뢰구간을 구하면? (양 끝값은 소수 셋째 자리까지 반올림한다.) (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 0.552 ≤ p ≤ 0.648",
      "② 0.540 ≤ p ≤ 0.660",
      "③ 0.512 ≤ p ≤ 0.688",
      "④ 0.560 ≤ p ≤ 0.640",
      "⑤ 0.575 ≤ p ≤ 0.625"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n찬성 비율의 점추정치는 표본비율이고 큰 표본에 대한 정규근사 신뢰구간을 사용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표본비율 240/400=0.6이다.\n표준오차는 √(0.6×0.4/400)=√0.0006≈0.024495이다.\n95% 오차한계는 1.96×0.024495≈0.04801이다.\n하한 0.552, 상한 0.648이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n모비율을 모르므로 표준오차 계산에는 표본비율을 사용한다.\n\n<strong class=\"final-answer\">정답: ① 0.552 ≤ p ≤ 0.648</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0363",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, \\sigma^2)$을 따르는 모집단에서 크기 $n = 100$인 표본을 임의추출하여 모평균 $m$에 대한 신뢰도 95%의 신뢰구간을 구했더니 $a \\leq m \\leq b$이었다. 같은 표본을 사용하여 신뢰도 99%의 신뢰구간을 구했더니 $c \\leq m \\leq d$이었다. $d - b$의 값이 $0.93$일 때, $\\sigma$의 값은? (단, $z_{0.025} = 1.96$, $z_{0.005} = 2.58$)",
    "choices": [
      "① 10",
      "② 15",
      "③ 20",
      "④ 25",
      "⑤ 30"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n같은 표본을 사용했으므로 두 신뢰구간 중심이 같아 상한 차이에서 표본평균이 소거된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nb=표본평균+1.96σ/10, d=표본평균+2.58σ/10이다.\nd−b=(2.58−1.96)σ/10=0.062σ이다.\n0.93/0.062=15이므로 σ=15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n상한 차이를 구간 길이 차로 착각하면 안 된다.\n\n<strong class=\"final-answer\">정답: ② 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0366",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "각각 정규분포를 따르는 두 모집단 $A$, $B$가 있다. $A$의 모표준편차는 $\\sigma_A = 6$, $B$의 모표준편차는 $\\sigma_B = 9$이다. $A$에서 크기 $n_A$, $B$에서 크기 $n_B$인 표본을 각각 임의추출하여 신뢰도 95%의 신뢰구간을 구할 때, 두 신뢰구간의 길이가 같으려면 $\\frac{n_B}{n_A}$의 값은? (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 1.50",
      "② 2.00",
      "③ 2.25",
      "④ 3.00",
      "⑤ 4.00"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 모집단의 모표준편차는 다르지만 신뢰도는 동일하다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n길이 공식을 같게 놓으면 2×1.96×6/√n_A=2×1.96×9/√n_B이다.\n공통 상수를 소거해 √(n_B/n_A)=9/6을 얻는다.\n제곱하면 2.25이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표준편차 비를 그대로 쓰지 않고 제곱하여 표본 크기의 비를 구한다.\n\n<strong class=\"final-answer\">정답: ③ 2.25</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0368",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, \\sigma^2)$을 따르는 모집단에서 크기 $n$인 표본을 임의추출하여 모평균 $m$에 대한 신뢰도 95%의 신뢰구간 $[a, b]$와 신뢰도 99%의 신뢰구간 $[c, d]$를 같은 표본으로 구한다. $d - b = 1.86$일 때 $\\frac{\\sigma}{\\sqrt{n}}$의 값을 구하시오. (단, $z_{0.025} = 1.96$, $z_{0.005} = 2.58$)",
    "choices": [
      "① -2",
      "② -1",
      "③ 1",
      "④ 3",
      "⑤ 6"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n동일 표본에 대한 두 신뢰구간의 상한 차이를 이용한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차를 s=σ/√n이라 두면 b=표본평균+1.96s, d=표본평균+2.58s이다.\n따라서 d−b=0.62s=1.86이므로 s=1.86/0.62=3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n길이 비 정보 없이도 같은 표본이라는 조건에서 상한 차이로 바로 구할 수 있다.\n\n<strong class=\"final-answer\">정답: ④ 3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0073",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "1부터 6까지의 자연수가 하나씩 적힌 6장의 카드에서 3장을 동시에 뽑아 세 수의 합이 짝수인 경우의 수를 구하시오.",
    "choices": [
      "① 0",
      "② 8",
      "③ 9",
      "④ 10",
      "⑤ 13"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 수의 합이 짝수이려면 홀수의 개수가 짝수이어야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n카드 1~6에 홀수 3개와 짝수 3개가 있다.\n홀수가 0개면 짝수 3장을 고르는 ${}_{3}C_{3}$=1가지, 홀수가 2개면 ${}_{3}C_{2}$×${}_{3}C_{1}$=9가지이다.\n두 경우의 합은 10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n3장이므로 홀수는 0개 또는 2개만 가능하다.\n\n<strong class=\"final-answer\">정답: ④ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0074",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "흰 공 5개, 검은 공 3개가 들어 있는 주머니에서 3개를 동시에 꺼낼 때, 흰 공이 적어도 2개 포함되어 있을 확률은?",
    "choices": [
      "① $\\frac{13}{28}$",
      "② $\\frac{15}{28}$",
      "③ $\\frac{5}{7}$",
      "④ $\\frac{23}{28}$",
      "⑤ $\\frac{25}{28}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n흰 공이 적어도 2개라는 조건을 흰 공 2개와 3개인 경우로 나눈다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 공 8개 중 3개는 ${}_{8}C_{3}$=56가지이다.\n흰 공 2개·검은 공 1개는 ${}_{5}C_{2}$×${}_{3}C_{1}$=30, 흰 공 3개는 ${}_{5}C_{3}$=10이다.\n확률은 (30+10)/56=40/56=5/7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n흰 공 3개인 경우를 빼먹지 않는다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{5}{7}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0075",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "확률변수 $X$가 이항분포 $B(n, p)$를 따르고 $E(X) = 6$, $V(X) = 2$일 때, $n + p$의 값을 구하시오. (답을 3배 하여 정수로 답하시오.)",
    "choices": [
      "① 24",
      "② 25",
      "③ 27",
      "④ 29",
      "⑤ 31"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항분포의 기댓값과 분산은 n,p의 연립방정식으로 바꿀 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nnp=6, np(1−p)=2를 나누면 1−p=1/3이다.\np=2/3, n=9이다.\n그러므로 n+p=9+2/3=29/3이며 문제에서 정수로 답하도록 3을 곱하면 29이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\np를 실패확률 1/3으로 잘못 대입하지 않는다.\n\n<strong class=\"final-answer\">정답: ④ 29</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0077",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "정규분포 $N(m, 10^2)$을 따르는 모집단에서 크기 25인 표본을 임의추출하여 표본평균 $\\bar{x}$를 구한다. 모평균에 대한 95% 신뢰구간이 수 47을 포함하도록 하는 $\\bar{x}$의 범위의 길이를 구하시오. (소수 둘째 자리까지 구한 후 100을 곱하여 정수로 답하시오. 단, $P(|Z|\\leq 1.96)\\approx 0.95$)",
    "choices": [
      "① 774",
      "② 780",
      "③ 784",
      "④ 785",
      "⑤ 794"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n수 47이 신뢰구간 안에 들어가도록 하려면 표본평균과 47의 차가 오차한계 이하여야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표준오차는 10/√25=2, 95% 오차한계는 1.96×2=3.92이다.\n신뢰구간 [표본평균−3.92, 표본평균+3.92]가 47을 포함하면 43.08≤표본평균≤50.92이다.\n범위의 길이는 50.92−43.08=7.84이고 100배하면 784이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n신뢰구간의 중심이 표본평균이라는 점과 범위의 길이를 묻는다는 점을 구분한다.\n\n<strong class=\"final-answer\">정답: ③ 784</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0078",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "흰 공 $n$개, 검은 공 2개가 들어 있는 주머니에서 2개를 동시에 꺼낸다. 꺼낸 공이 모두 같은 색일 확률이 $\\frac{7}{15}$일 때, $n$의 값을 구하시오.",
    "choices": [
      "① 1",
      "② 4",
      "③ 6",
      "④ 7",
      "⑤ 14"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n같은 색 두 공은 두 흰 공 또는 두 검은 공인 사건으로 나뉜다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 선택은 C(n+2,2), 같은 색은 C(n,2)+C(2,2)이다.\n비가 7/15이므로 15[n(n−1)+2]=7(n+2)(n+1). 정리하면 4n²−18n+8=0=(2n−1)(2n−8). n=1/2 또는 4인데 공의 수는 정수이므로 4이다.\n검산하면 7/15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n양의 정수 조건을 사용하여 분수 근을 제외한다.\n\n<strong class=\"final-answer\">정답: ② 4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0079",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "A, B 두 사람이 각각 주사위를 한 번씩 던진다. A가 나온 눈의 수만큼 점수를 얻고, B도 나온 눈의 수만큼 점수를 얻는다. A의 점수가 B의 점수보다 높을 확률을 구하시오. (기약분수의 분모를 답하시오.)",
    "choices": [
      "① 7",
      "② 10",
      "③ 12",
      "④ 16",
      "⑤ 22"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 사람의 주사위 눈을 서로 바꾸는 대칭성을 이용하면 직접 나열할 필요가 없다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 순서쌍은 36개이다.\n1=1부터 6=6까지 동점은 6개이다.\n나머지 30개는 A가 이기는 결과와 B가 이기는 결과가 정확히 절반씩이다.\n확률 15/36=5/12의 분모는 12이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n동점은 누구의 승리에도 포함되지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 12</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0080",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "주머니에 1부터 $n$까지의 자연수가 적힌 공이 하나씩 들어 있다. 이 중 2개를 동시에 꺼내어 큰 수에서 작은 수를 뺀 값을 확률변수 $X$라 하자. $n = 5$일 때, $E(X)$의 값을 구하시오. (답을 10배 하여 정수로 답하시오.)",
    "choices": [
      "① 10",
      "② 15",
      "③ 20",
      "④ 22",
      "⑤ 23"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 공에서 큰 수−작은 수는 1,2,3,4 중 하나이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n차가 1인 쌍은 (1,2),(2,3),(3,4),(4,5) 4개, 차가 2는 3개, 3은 2개, 4는 1개이다.\n전체 ${}_{5}C_{2}$=10쌍이므로 E(X)=(1×4+2×3+3×2+4×1)/10=2이다.\n10배하면 20이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n차의 값마다 발생 횟수가 다르므로 1,2,3,4의 단순 평균이 아니다.\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0370",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "주머니에 빨간 공 3개, 파란 공 4개가 들어 있다. 이 중 3개를 동시에 꺼낼 때, 빨간 공이 2개 이상 포함될 확률은?",
    "choices": [
      "① $\\frac{1}{7}$",
      "② $\\frac{2}{7}$",
      "③ $\\frac{13}{35}$",
      "④ $\\frac{18}{35}$",
      "⑤ $\\frac{22}{35}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n빨간 공이 두 개 이상이면 빨강 두 개와 세 개인 경우를 세면 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 조합 ${}_{7}C_{3}$=35이다.\n빨강 2개·파랑 1개는 ${}_{3}C_{2}$×${}_{4}C_{1}$=12, 빨강 3개는 ${}_{3}C_{3}$=1이다.\n합 13을 35로 나누면 13/35이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n공의 추출 순서는 구별하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{13}{35}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0371",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "숫자 1, 2, 3, 4, 5에서 서로 다른 3개를 선택하여 세 자리 수를 만든다. 이 세 자리 수가 짝수일 확률은?",
    "choices": [
      "① $\\frac{1}{5}$",
      "② $\\frac{3}{10}$",
      "③ $\\frac{2}{5}$",
      "④ $\\frac{1}{2}$",
      "⑤ $\\frac{3}{5}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n짝수인 세 자리 수는 끝자리가 2 또는 4로 정해져야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 배열은 ${}_{5}P_{3}$=5×4×3=60가지이다.\n끝자리를 2가지 중 정하면 앞의 두 자리를 4×3=12가지로 정할 수 있다.\n따라서 성공은 24가지이고 확률은 24/60=2/5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n짝수 카드만 골라 세 자리를 채우는 문제가 아니다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{2}{5}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0372",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "A, B 두 사람이 각각 독립적으로 가위·바위·보를 같은 확률로 내어 1회 경기할 때, A가 이길 확률을 $p$라 하자. 5명이 원형으로 앉는 경우의 수를 $n$이라 할 때, $n \\times p$의 값은?",
    "choices": [
      "① 4",
      "② 6",
      "③ 8",
      "④ 10",
      "⑤ 12"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n가위바위보 확률과 원순열 경우의 수를 독립적인 두 계산으로 나눈다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각각 가위·바위·보를 독립적으로 같은 확률로 낸다면 결과 3×3=9개 중 A의 승리는 3개로 p=1/3이다.\n원형에 5명이 앉는 경우는 한 명을 고정한 4!=24이므로 n×p=24/3=8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n무승부도 전체 가능한 결과에 포함하고, 원순열은 회전을 중복 세지 않는다.\n\n<strong class=\"final-answer\">정답: ③ 8</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0373",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "주사위를 2번 던져 나온 눈의 수를 차례로 $a$, $b$라 하자. 순서쌍 $(a, b)$에서 $a + b \\leq 4$인 경우의 수를 $k$라 할 때, $\\frac{k}{36}$의 값을 구하시오.",
    "choices": [
      "① $\\frac{1}{12}$",
      "② $\\frac{1}{9}$",
      "③ $\\frac{1}{6}$",
      "④ $\\frac{1}{4}$",
      "⑤ $\\frac{1}{3}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n문제에서 k는 경우의 수이고 최종적으로 묻는 것은 k/36이라는 확률이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n합이 2: (1,1); 합이 3: (1,2),(2,1); 합이 4: (1,3),(2,2),(3,1)이다.\n합이 4 이하인 순서쌍은 1+2+3=6개이다.\n전체 36개 중 6개이므로 k/36=1/6이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n6은 중간 결과이며, 수정된 정답은 1/6이다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{6}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0374",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "집합 $S = \\{1, 2, 3, 4, 5\\}$에서 서로 다른 2개의 원소를 선택하는 조합의 수를 $m$이라 하자. 한 개의 동전을 $m$번 던질 때, 앞면이 정확히 5번 나올 확률을 $P$라 할 때, $2^{m} \\times P$의 값을 구하시오.",
    "choices": [
      "① 247",
      "② 248",
      "③ 252",
      "④ 255",
      "⑤ 257"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n집합에서 두 원소를 고르는 조합으로 동전 시행 횟수 m이 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nm=${}_{5}C_{2}$=10이다.\n열 번 중 앞면 다섯 번의 위치는 ${}_{10}C_{5}$=252가지이고 각 특정 결과는 (1/2)¹⁰이다.\nP=252/2¹⁰이다.\n2^m×P=2¹⁰×252/2¹⁰=252이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n2^m을 곱하면 이항확률의 공통 분모가 소거된다.\n\n<strong class=\"final-answer\">정답: ③ 252</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0375",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "6명의 학생을 2명씩 이름이 없는 3개 조로 나누는 경우의 수를 구하시오.",
    "choices": [
      "① 5",
      "② 12",
      "③ 15",
      "④ 18",
      "⑤ 25"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n6명을 두 명씩 조로 나누는 경우에는 같은 조 내부와 조끼리의 순서를 모두 무시한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n6명을 일렬로 놓고 앞에서부터 두 명씩 묶으면 6!가지가 출발점이다.\n각 조의 내부 교환은 2!³, 이름 없는 세 조의 교환은 3!가지이다.\n따라서 720/(8×6)=15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조에 이름이 없다면 조의 순서로 중복된 배열을 나눈다.\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0376",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "빨간 공 2개, 흰 공 3개가 들어 있는 주머니에서 2개를 동시에 꺼낼 때, 꺼낸 공이 같은 색일 확률은?",
    "choices": [
      "① $\\frac{1}{10}$",
      "② $\\frac{1}{5}$",
      "③ $\\frac{3}{10}$",
      "④ $\\frac{2}{5}$",
      "⑤ $\\frac{1}{2}$"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 공이 같은 색일 경우를 각각 빨간 공 두 개와 흰 공 두 개로 구분한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체는 ${}_{5}C_{2}$=10가지이다.\n빨간 공 두 개는 ${}_{2}C_{2}$=1가지, 흰 공 두 개는 ${}_{3}C_{2}$=3가지이다.\n성공 4가지의 비율은 4/10=2/5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n빨강 하나·흰색 하나를 고르는 경우는 제외한다.\n\n<strong class=\"final-answer\">정답: ④ $\\frac{2}{5}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0377",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "어느 공장에서 생산되는 제품의 불량률은 $0.1$이다. 이 공장에서 생산된 제품 중 10개를 서로 독립적으로 임의로 선택한다고 가정할 때, 불량품이 2개 이상일 확률을 $P$라 하자. $P = 1 - \\left(\\frac{9}{10}\\right)^{10} - {}_{10}C_1 \\left(\\frac{1}{10}\\right) \\left(\\frac{9}{10}\\right)^{9}$일 때, $P$의 값에 가장 가까운 것은? (단, $0.9^{10} \\approx 0.349$, $0.9^{9} \\approx 0.387$로 계산한다.)",
    "choices": [
      "① 0.164",
      "② 0.194",
      "③ 0.224",
      "④ 0.264",
      "⑤ 0.314"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n불량품이 적어도 두 개라는 사건은 불량품이 0개 또는 1개인 사건의 여사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n독립 추출의 이항모형에서 0개 불량 확률은 0.9¹⁰≈0.349, 1개 불량은 10×0.1×0.9⁹≈0.387이다.\n주어진 근삿값으로 1−0.349−0.387=0.264이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n제시된 근삿값에 따라 가장 가까운 선택지를 고른다.\n\n<strong class=\"final-answer\">정답: ④ 0.264</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0378",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "주머니에 1부터 10까지의 자연수가 적힌 공이 하나씩 들어 있다. 임의로 한 개를 꺼낼 때, 짝수가 적힌 공이 나오는 사건을 $A$, 3의 배수가 적힌 공이 나오는 사건을 $B$라 하자. $P(A|B) + P(B|A)$의 값은?",
    "choices": [
      "① $\\frac{1}{3}$",
      "② $\\frac{8}{15}$",
      "③ $\\frac{11}{15}$",
      "④ $\\frac{13}{15}$",
      "⑤ $1$"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 조건부확률은 교집합이 같더라도 조건 사건이 다르다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA={2,4,6,8,10}, B={3,6,9}이다.\n공통인 수는 6 하나이다.\nB가 조건일 때는 1/3, A가 조건일 때는 1/5이다.\nP(A∣B)+P(B∣A)=1/3+1/5=8/15이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n각 조건부확률의 분모를 별도로 판단한다.\n\n<strong class=\"final-answer\">정답: ② $\\frac{8}{15}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0379",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "확률변수 $X$가 이항분포 $B(n, p)$를 따르고, $E(X) = 6$, $V(X) = 2$일 때, $n$과 $p$의 값을 각각 구한 후, ${}_nC_2 \\times p$의 값은?",
    "choices": [
      "① 9",
      "② 12",
      "③ 18",
      "④ 24",
      "⑤ 27"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n기댓값과 분산에서 n,p를 구하고 나서 주어진 조합식을 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nnp=6, np(1−p)=2를 나누면 p=2/3이고 n=6/(2/3)=9이다.\n${}_{9}C_{2}$=36이므로 ${}_{9}C_{2}$×p=36×2/3=24이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\np와 n을 구한 뒤 문제에서 실제 요구하는 식을 계산해야 한다.\n\n<strong class=\"final-answer\">정답: ④ 24</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0380",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "흰 공 5개, 검은 공 3개가 들어 있는 주머니에서 공을 하나씩 비복원추출한다. 첫 번째 공이 흰 공이었을 때, 두 번째 공도 흰 공일 조건부확률을 $P_1$, 첫 번째 공이 검은 공이었을 때 두 번째 공이 흰 공일 조건부확률을 $P_2$라 하자. $P_1 + P_2$의 값은?",
    "choices": [
      "① $\\frac{5}{7}$",
      "② $\\frac{34}{49}$",
      "③ $\\frac{9}{7}$",
      "④ $\\frac{39}{49}$",
      "⑤ $\\frac{41}{49}$"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n첫 번째 공의 색에 따라 남아 있는 흰 공 개수가 달라진다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n첫 흰색이면 전체는 7개, 흰 공 4개로 P1=4/7이다.\n첫 검은색이면 전체는 7개, 흰 공 5개로 P2=5/7이다.\n합은 9/7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n서로 다른 조건부확률의 합은 1을 넘을 수 있으며 단일 확률 사건인 것은 아니다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{9}{7}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0383",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "어떤 시험에서 각각 정답이 하나인 5지선다 문제 4개에서 독립적으로 각 선택지를 같은 확률로 찍어 맞힌 문제의 수를 $X$라 하자. $E(X^2)$의 값을 구하시오. (답에 25를 곱한 값을 답하시오.)",
    "choices": [
      "① 30",
      "② 31",
      "③ 32",
      "④ 35",
      "⑤ 36"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n문제별 정답을 독립적으로 균등하게 찍으면 맞힌 문제 수 X는 B(4,1/5)를 따른다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nE(X)=4×1/5=4/5, V(X)=4×1/5×4/5=16/25이다.\nE(X²)=16/25+(4/5)²=32/25이다.\n요구한 25배는 32이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nE(X²)와 E(X)²의 차이가 분산이다.\n\n<strong class=\"final-answer\">정답: ③ 32</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0384",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "A, B 두 상자가 있다. A에는 1, 2, 3이 적힌 카드가, B에는 4, 5, 6이 적힌 카드가 하나씩 들어 있다. 각 상자에서 카드를 1장씩 꺼내어 두 수의 곱이 짝수일 확률을 구하시오. (답은 분모가 9인 기약분수의 분자를 답하시오.)",
    "choices": [
      "① 3",
      "② 5",
      "③ 7",
      "④ 8",
      "⑤ 11"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 수의 곱이 짝수인 것은 적어도 한 카드에 짝수가 적혀 있는 사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nA와 B에서 각각 한 장을 뽑는 전체는 3×3=9가지이다.\n곱이 홀수인 경우는 A의 1 또는 3과 B의 5를 조합한 2가지뿐이다.\n짝수인 경우는 7가지로 확률 7/9이며 분자는 7이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 수 모두 짝수여야 한다는 뜻이 아니다.\n\n<strong class=\"final-answer\">정답: ③ 7</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0387",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "어느 학교의 전체 학생 중 남학생의 비율은 $60\\%$이다. 남학생 중 안경 착용 비율은 $40\\%$, 여학생 중 안경 착용 비율은 $30\\%$이다. 이 학교에서 임의로 선택한 1명이 안경을 착용하고 있을 때, 이 학생이 남학생일 확률은? (답은 기약분수로 나타내시오.)",
    "choices": [
      "① $\\frac{1}{3}$",
      "② $\\frac{2}{5}$",
      "③ $\\frac{1}{2}$",
      "④ $\\frac{2}{3}$",
      "⑤ $\\frac{3}{4}$"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n안경 착용자라는 조건에서 남학생의 비율을 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n100명을 가정하면 남학생 60명 중 안경 착용자는 24명, 여학생 40명 중 착용자는 12명이다.\n전체 착용자 36명 중 남학생이 24명이므로 24/36=2/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n남학생의 안경 착용률 40%를 답하는 것은 조건의 방향이 반대인 것이다.\n\n<strong class=\"final-answer\">정답: ④ $\\frac{2}{3}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0388",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "집합 $\\{1, 2, 3, 4, 5, 6, 7\\}$에서 서로 다른 3개의 수를 선택하여 만든 집합을 $A$라 하자. $A$의 원소의 합이 12 이상이면서 $A$에 연속하는 두 자연수가 포함되지 않을 확률은?",
    "choices": [
      "① $\\frac{2}{35}$",
      "② $\\frac{3}{35}$",
      "③ $\\frac{4}{35}$",
      "④ $\\frac{6}{35}$",
      "⑤ $\\frac{8}{35}$"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 수를 a&lt;b&lt;c로 정렬하면 연속하는 두 수를 포함하지 않으려면 b−a와 c−b가 모두 2 이상이어야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n합 12 이상을 만족하는 집합은 {1,4,7},{1,5,7},{2,4,6},{2,4,7},{2,5,7},{3,5,7}의 여섯 개이다.\n전체는 ${}_{7}C_{3}$=35개이므로 확률 6/35이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n원소의 합과 비연속 조건을 모두 만족해야 한다.\n\n<strong class=\"final-answer\">정답: ④ $\\frac{6}{35}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0389",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "확률변수 $X$가 이항분포 $B(100,p)$를 따른다. 연속성 보정을 하지 않고 정규근사를 했을 때 경계 $X=55$에 대응하는 표준화 값이 $1$이라고 한다. $p$와 $V(X)$를 구하고, 선택지에서 $V(X)$의 값을 고르시오.",
    "choices": [
      "① 16",
      "② 20",
      "③ 24",
      "④ 25",
      "⑤ 30"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n연속성 보정 없는 정규근사에서 55의 표준화 값이 1이라는 조건을 방정식으로 표현한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n평균 100p, 분산 100p(1−p)이므로 (55−100p)/√(100p(1−p))=1이고 p&lt;0.55이다.\n제곱하여 10100p²−11100p+3025=0을 얻는다.\n두 근은 1/2와 121/202이며 후자는 p&lt;0.55를 만족하지 못한다.\np=1/2이고 분산은 100×1/2×1/2=25이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n제곱할 때 부호 정보가 사라지므로 반드시 원래 식에 맞는 근인지 확인한다.\n\n<strong class=\"final-answer\">정답: ④ 25</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0390",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "두 사건 $A$, $B$가 독립이고 $P(A) = \\frac{1}{3}$, $P(A \\cup B) = \\frac{3}{5}$일 때, $P(B)$의 값을 구한 후, $30 \\times P(A^c \\cap B)$의 값을 구하시오.",
    "choices": [
      "① 3",
      "② 5",
      "③ 7",
      "④ 8",
      "⑤ 10"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n독립조건을 이용하여 합집합 식에서 P(B)를 먼저 구한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx=P(B)라 하면 P(A∩B)=x/3이다.\n1/3+x−x/3=3/5에서 2x/3=4/15, x=2/5이다.\nA의 여사건과 B도 독립이므로 P(A^c∩B)=(2/3)(2/5)=4/15이다.\n30배는 8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n최초에 구한 P(B)=2/5가 최종 답은 아니다.\n\n<strong class=\"final-answer\">정답: ④ 8</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0394",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "확률변수 $X$는 정규분포 $N(\\mu, \\sigma^2)$을 따른다. $n$개의 표본평균 $\\bar{X}$에 대하여 $P(\\bar{X} \\geq \\mu + 1) = P(Z \\geq 2)$이 성립하고, $\\sigma = 4$일 때, 표본의 크기 $n$의 값을 구한 후, 서로 다른 $n$명을 원형으로 배열하는 경우의 수를 $m!$로 표현하시오. ($m$의 값을 답하시오.)",
    "choices": [
      "① 31",
      "② 47",
      "③ 55",
      "④ 63",
      "⑤ 79"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n표본평균의 꼬리확률 비교로 n을 먼저 결정하고 원순열을 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n표본평균의 표준오차는 4/√n이다. μ+1에 대한 표준화 값은 1/(4/√n)=√n/4이다.\n이것이 2이므로 √n=8,n=64이다.\n64명의 원순열은 (64−1)!=63!이므로 m=63이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n표본 수 n이 정해진 다음 원순열에서 한 명을 고정한다.\n\n<strong class=\"final-answer\">정답: ④ 63</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0395",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "자연수 $n$에 대하여 $f(n) = \\sum_{k=1}^{n} {}_nC_k \\cdot k \\cdot (-1)^{k+1}$이라 하자. $f(1) + f(2) + f(3) + \\cdots + f(10)$의 값은?",
    "choices": [
      "① 0",
      "② 1",
      "③ 5",
      "④ 10",
      "⑤ 55"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n이항계수에 붙어 있는 k를 다른 이항계수로 바꾸면 교대 합으로 정리할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nkC(n,k)=nC(n−1,k−1)이다.\nj=k−1로 두면 f(n)=nΣ_{j=0}^{n−1}C(n−1,j)(−1)^j이다.\nn≥2이면 n(1−1)^(n−1)=0이다.\nn=1은 직접 계산하면 f(1)=1이므로 합은 1이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nn=1에서는 0의 0제곱을 사용하지 않고 원래 식으로 계산한다.\n\n<strong class=\"final-answer\">정답: ② 1</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0396",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "주사위를 $n$번 던져서 나온 눈의 합을 $S_n$이라 하자. $P(S_3 = 10)$을 구한 후, 이 값에 $216$을 곱한 값은?",
    "choices": [
      "① 21",
      "② 25",
      "③ 27",
      "④ 30",
      "⑤ 36"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 주사위 눈의 합이 10인 순서쌍의 수를 상한이 있는 정수해로 센다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 눈에서 1을 빼면 세 음이 아닌 변수의 합이 7, 각 변수는 5 이하이다.\n상한을 무시하면 ${}_{9}C_{2}$=36개이다.\n어느 한 변수가 6 이상이면 그 변수에서 6을 빼 합 1인 ${}_{3}C_{2}$=3개이며 세 변수 중 두 개가 동시에 6 이상일 수 없다.\n36−3×3=27이다.\n확률 27/216에 216을 곱하면 27이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n주사위의 눈은 1~6이므로 정수해의 상한과 하한을 모두 적용한다.\n\n<strong class=\"final-answer\">정답: ③ 27</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0397",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "확률변수 $X$의 확률질량함수가 $P(X = k) = \\frac{{}_5C_k \\cdot {}_5C_{3-k}}{{{}_{10}C_3}}$ ($k = 0, 1, 2, 3$)일 때, $E(X)$의 값을 구한 후 $E(X)$에 $8$을 곱한 값을 구하시오. (단, ${}_5C_k = 0$ ($k > 5$))",
    "choices": [
      "① 6",
      "② 8",
      "③ 10",
      "④ 12",
      "⑤ 15"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n주어진 분포는 열 개 중 다섯 개가 성공인 집단에서 세 개를 비복원으로 고르는 성공 횟수로 해석할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n각 추출 위치에서 성공인 공이 나타날 주변 확률은 5/10=1/2이다.\n기댓값의 선형성으로 E(X)=3×1/2=3/2이다.\n직접 계산하면 각 k의 가중합도 같다.\n요구한 8배는 12이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n기댓값의 선형성은 추출들이 독립이 아니어도 성립한다.\n\n<strong class=\"final-answer\">정답: ④ 12</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0516",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "1, 2, 3, 4, 5의 숫자가 하나씩 적힌 5장의 카드에서 임의로 2장을 동시에 뽑아 두 수의 곱을 구할 때, 그 곱이 짝수일 확률은?",
    "choices": [
      "① \\(\\dfrac{3}{10}\\)",
      "② \\(\\dfrac{2}{5}\\)",
      "③ \\(\\dfrac{1}{2}\\)",
      "④ \\(\\dfrac{7}{10}\\)",
      "⑤ \\(\\dfrac{4}{5}\\)"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n두 수의 곱이 짝수라는 것은 두 수 중 하나 이상 짝수라는 뜻이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 카드 5장 중 두 장은 ${}_{5}C_{2}$=10쌍이다.\n여사건인 모두 홀수는 1,3,5 중 두 장을 고른 ${}_{3}C_{2}$=3쌍이다.\n따라서 (10−3)/10=7/10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n짝수 둘을 뽑는 경우뿐 아니라 한 장만 짝수인 경우도 성공이다.\n\n<strong class=\"final-answer\">정답: ④ \\(\\dfrac{7}{10}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0517",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "주머니에 1부터 5까지의 자연수가 하나씩 적힌 5개의 공이 들어 있다. 이 주머니에서 임의로 2개의 공을 동시에 꺼내어 큰 수에서 작은 수를 뺀 값을 \\(X\\)라 할 때, \\(X \\geq 3\\)일 확률은?",
    "choices": [
      "① \\(\\dfrac{1}{5}\\)",
      "② \\(\\dfrac{3}{10}\\)",
      "③ \\(\\dfrac{2}{5}\\)",
      "④ \\(\\dfrac{1}{2}\\)",
      "⑤ \\(\\dfrac{3}{5}\\)"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n큰 수에서 작은 수를 빼므로 가능한 차는 1~4이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n차가 3인 쌍은 (1,4),(2,5), 차가 4인 쌍은 (1,5)로 총 3개이다.\n전체 ${}_{5}C_{2}$=10쌍이므로 P(X≥3)=3/10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n두 공을 동시에 꺼내므로 (1,4)와 (4,1)을 중복 세지 않는다.\n\n<strong class=\"final-answer\">정답: ② \\(\\dfrac{3}{10}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0518",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "6명의 학생을 3명, 3명의 이름이 없는 두 조로 나누는 경우의 수를 구한 후, 이 중에서 특정 2명이 같은 조에 속할 확률을 \\(\\dfrac{a}{b}\\) (기약분수)라 하자. \\(a\\)의 값을 구하시오.",
    "choices": [
      "① -2",
      "② 2",
      "③ 3",
      "④ 5",
      "⑤ 7"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n조에 이름이 없으므로 전체 두 조의 분할과 특정 두 명이 함께 있는 경우를 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체는 ${}_{6}C_{3}$/2=10이다.\n특정 두 명 A,B를 한 조에 고정하면 남은 네 명 중 한 명을 그 조에 보낼 수 있어 4가지이고 나머지 조는 결정된다.\n확률은 4/10=2/5, 분자는 2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n특정 조를 이미 A,B가 속한 조로 정했으므로 성공 경우에는 다시 2로 나누지 않는다.\n\n<strong class=\"final-answer\">정답: ② 2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0519",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "A, B를 포함한 5명의 학생이 원형으로 앉을 때, A와 B가 이웃할 확률은?",
    "choices": [
      "① \\(\\dfrac{1}{4}\\)",
      "② \\(\\dfrac{1}{3}\\)",
      "③ \\(\\dfrac{1}{2}\\)",
      "④ \\(\\dfrac{2}{3}\\)",
      "⑤ \\(\\dfrac{3}{4}\\)"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nA와 B가 서로 이웃하려면 두 사람을 하나의 묶음으로 보아 원순열을 계산한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n전체 다섯 명의 원순열은 4!=24이다.\nA,B 묶음과 나머지 세 명은 4단위의 원순열 3!=6, 묶음 내부 순서는 2가지이다.\n이웃하는 배열은 12개라 확률 12/24=1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n원형에서는 첫 번째 자리와 마지막 자리의 이웃 관계도 포함한다.\n\n<strong class=\"final-answer\">정답: ③ \\(\\dfrac{1}{2}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0521",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "주사위를 4번 던질 때, 1의 눈이 정확히 2번 나올 확률을 \\(\\dfrac{q}{p}\\) (기약분수)라 하자. \\(p\\)의 값을 구하시오.",
    "choices": [
      "① 211",
      "② 214",
      "③ 216",
      "④ 217",
      "⑤ 218"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n주사위를 네 번 던지는 서로 독립인 시행에서 정확히 두 번 1이 나오는 사건이다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1의 위치 선택은 ${}_{4}C_{2}$=6개이다.\n각각의 경로 확률은 (1/6)²(5/6)²이다.\n전체 확률은 6×25/6⁴=150/1296=25/216이고 기약분수의 분모는 216이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\nq/p로 표현되어 있으므로 p는 분모이다.\n\n<strong class=\"final-answer\">정답: ③ 216</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0523",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "두 사건 \\(A\\), \\(B\\)에 대하여 \\(P(A) = \\dfrac{1}{2}\\), \\(P(B|A) = \\dfrac{2}{5}\\), \\(P(A^c \\cap B) = \\dfrac{1}{5}\\)일 때, \\(P(B)\\)의 값은?",
    "choices": [
      "① \\(\\dfrac{1}{5}\\)",
      "② \\(\\dfrac{3}{10}\\)",
      "③ \\(\\dfrac{2}{5}\\)",
      "④ \\(\\dfrac{9}{20}\\)",
      "⑤ \\(\\dfrac{1}{2}\\)"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\nB 사건을 A와 함께 발생한 부분과 A 없이 발생한 부분으로 분할한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nP(A∩B)=P(A)P(B∣A)=(1/2)(2/5)=1/5이다.\n이미 주어진 P(A^c∩B)=1/5와 합하면 P(B)=2/5이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n교집합 확률을 계산한 후 이미 주어진 다른 교집합을 더한다.\n\n<strong class=\"final-answer\">정답: ③ \\(\\dfrac{2}{5}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0524",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "두 사건 \\(A\\), \\(B\\)가 서로 독립이고, \\(P(A \\cup B) = \\dfrac{7}{12}\\), \\(P(A) = \\dfrac{1}{3}\\)일 때, \\(P(B)\\)의 값은?",
    "choices": [
      "① \\(\\dfrac{1}{6}\\)",
      "② \\(\\dfrac{1}{4}\\)",
      "③ \\(\\dfrac{1}{3}\\)",
      "④ \\(\\dfrac{3}{8}\\)",
      "⑤ \\(\\dfrac{5}{12}\\)"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n독립 조건으로 교집합을 P(A)P(B)로 표현할 수 있다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nx=P(B)라 하면 7/12=1/3+x−x/3=1/3+2x/3이다.\n2x/3=7/12−4/12=1/4이므로 x=(1/4)(3/2)=3/8이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n독립이라는 조건은 합집합 공식의 교집합에 사용한다.\n\n<strong class=\"final-answer\">정답: ④ \\(\\dfrac{3}{8}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0525",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "주머니에 1부터 8까지의 자연수가 하나씩 적힌 8개의 공이 들어 있다. 이 주머니에서 임의로 3개의 공을 동시에 꺼낼 때, 꺼낸 공에 적힌 세 수 중 가장 큰 수가 6일 확률을 \\(\\dfrac{p}{56}\\)이라 하자. \\(p\\)의 값을 구하시오.",
    "choices": [
      "① 5",
      "② 9",
      "③ 10",
      "④ 14",
      "⑤ 20"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n가장 큰 수가 6이 되려면 6은 반드시 뽑고 나머지 두 수는 모두 6보다 작아야 한다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n1~5 중 서로 다른 두 수를 뽑으면 ${}_{5}C_{2}$=10가지가 된다.\n전체 8개 중 3개를 뽑는 ${}_{8}C_{3}$=56개이므로 확률은 10/56이다.\n문제의 p는 10이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n6보다 큰 7,8 또는 최댓값이 5 이하인 선택은 모두 제외한다.\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0526",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "흰 공 3개, 검은 공 2개가 들어 있는 주머니에서 임의로 1개의 공을 꺼낸 후 다시 넣지 않고 또 1개의 공을 꺼낸다. 첫 번째에 꺼낸 공이 흰 공이었을 때, 두 번째에 꺼낸 공도 흰 공일 확률은?",
    "choices": [
      "① \\(\\dfrac{1}{4}\\)",
      "② \\(\\dfrac{3}{10}\\)",
      "③ \\(\\dfrac{1}{2}\\)",
      "④ \\(\\dfrac{3}{5}\\)",
      "⑤ \\(\\dfrac{2}{3}\\)"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n첫 번째 흰 공이 이미 뽑혔다는 사실을 반영하여 남은 공을 센다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n처음 전체 공 5개 중 흰색 3개였다.\n흰 공 한 개를 제거하면 전체 4개 중 흰색 2개가 남는다.\n두 번째도 흰 공일 조건부확률은 2/4=1/2이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n조건부확률이므로 첫 번째에 흰 공을 뽑는 확률은 곱하지 않는다.\n\n<strong class=\"final-answer\">정답: ③ \\(\\dfrac{1}{2}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0527",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "집합 \\(\\{1, 2, 3, 4, 5\\}\\)에서 집합 \\(\\{1, 2, 3, 4, 5\\}\\)로의 함수 \\(f\\) 중에서 임의로 하나를 택할 때, \\(f(1) + f(2)\\)가 짝수일 확률을 \\(\\dfrac{p}{25}\\)라 하자. \\(p\\)의 값을 구하시오.",
    "choices": [
      "① 10",
      "② 12",
      "③ 13",
      "④ 16",
      "⑤ 23"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n함수는 정의역 각 원소의 함숫값을 공역에서 자유롭게 선택하는 것으로 결정된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nf(1),f(2)의 값은 각각 5가지로 총 25쌍이다.\n합이 짝수인 것은 홀수 3개에서 두 번 선택하거나 짝수 2개에서 두 번 선택하는 경우이므로 3²+2²=13이다.\n나머지 함숫값은 분자·분모에서 소거되어 p=13이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n같은 함숫값을 여러 번 사용해도 되는 일반 함수이다.\n\n<strong class=\"final-answer\">정답: ③ 13</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0528",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "1부터 6까지의 자연수가 하나씩 적힌 6장의 카드 중에서 3장을 택하여 일렬로 나열하여 세 자리 자연수를 만들 때, 만들어진 수가 500 이상일 확률은?",
    "choices": [
      "① \\(\\dfrac{1}{6}\\)",
      "② \\(\\dfrac{1}{4}\\)",
      "③ \\(\\dfrac{3}{10}\\)",
      "④ \\(\\dfrac{1}{3}\\)",
      "⑤ \\(\\dfrac{5}{12}\\)"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n세 자리 자연수가 500 이상인지 여부는 백의 자리만 보면 된다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n백의 자리는 5 또는 6의 2가지이다.\n각 경우 남은 다섯 장 중 십의 자리 5가지, 일의 자리 4가지로 성공은 40가지이다.\n전체 ${}_{6}P_{3}$=120가지이므로 40/120=1/3이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n500 자체가 만들어지지 않아도 5로 시작하는 모든 가능한 수는 500 이상이다.\n\n<strong class=\"final-answer\">정답: ④ \\(\\dfrac{1}{3}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0530",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "집합 \\(X = \\{1, 2, 3, 4, 5, 6\\}\\)에서 \\(X\\)로의 함수 \\(f\\) 중에서 임의로 하나를 택한다. \\(f(1) \\leq f(2) \\leq f(3)\\)이고 \\(f(1) \\times f(2) \\times f(3)\\)이 짝수일 확률을 \\(\\dfrac{q}{p}\\) (기약분수)라 하자. \\(p + q\\)의 값을 구하시오.",
    "choices": [
      "① 126",
      "② 127",
      "③ 129",
      "④ 131",
      "⑤ 133"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong class=\"step-label\">1. 풀이 방향</strong>\n앞 세 함숫값만 조건에 영향을 주고 나머지 함숫값은 자유롭다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\nf(1)≤f(2)≤f(3)인 비내림차순 값은 6종류에서 중복 3개 선택한 ${}_{6}H_{3}$=${}_{8}C_{3}$=56개이다.\n곱이 홀수인 것은 1,3,5만 사용한 ${}_{3}H_{3}$=${}_{5}C_{3}$=10개이다.\n조건에 맞는 경우 46개이고 앞 세 값의 전체는 6³=216개로 확률 46/216=23/108이다.\np+q=131이다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n분모는 비내림차순 경우 56개가 아니라 모든 가능한 앞 세 함숫값 216개이다.\n\n<strong class=\"final-answer\">정답: ④ 131</strong>",
    "_source": "original"
  }
];

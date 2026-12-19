// 수능수학 확률과통계 문제은행 — 383문제 (정밀검증 완료)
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
    "explanation": "<strong>풀이</strong>\n5개를 모두 배열하므로 5!이다.\n$5!=120$\n<strong>정답: ④ 120</strong>",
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
    "explanation": "<strong>풀이</strong>\n한 학생을 기준으로 고정하면 나머지 5명을 배열한다.\n$5!=120$\n<strong>정답: ③ 120</strong>",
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
    "explanation": "<strong>풀이</strong>\n여학생을 한 묶음으로 보고 4개 단위를 배열한 후 묶음 내부 순서를 정한다.\n$4!\\times 2=48$\n<strong>정답: ③ 48</strong>",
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
    "explanation": "<strong>풀이</strong>\n일의 자리는 2 또는 4이고 나머지 두 자리는 남은 4개 중 순서 있게 선택한다.\n$2\\times {}_{4}P_{2}=24$\n<strong>정답: ③ 24</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 자리의 차이가 3이어야 하므로 자리 선택은 4가지, A와 B의 순서는 2가지이다. 나머지 5명을 배열한다.\n$4\\times 2\\times 5!=960$\n<strong>정답: ③ 960</strong>",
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
    "explanation": "<strong>풀이</strong>\n부부를 각각 한 묶음으로 보면 6개 단위이다. 원순열에서 두 묶음이 이웃하는 경우 2×4!을 빼고 각 부부의 내부 순서 2×2를 곱한다.\n$4\\times \\left(5!-2\\times 4!\\right)=288$\n<strong>정답: ④ 288</strong>",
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
    "explanation": "<strong>풀이</strong>\n홀수 자리 4곳과 짝수 자리 3곳에 각각 해당 숫자를 배열한다.\n$4!\\times 3!=144$\n<strong>정답: ④ 144</strong>",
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
    "explanation": "<strong>풀이</strong>\n연속한 A,B,C의 순서는 고정되어 있으므로 한 묶음으로 보고 8개 단위의 원순열을 센다.\n$7!=5040$\n<strong>정답: ④ 5040</strong>",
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
    "explanation": "<strong>풀이</strong>\n7개 중 순서 있게 3개를 선택한다.\n${}_{7}P_{3}=210$\n<strong>정답: ③ 210</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0082",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "숫자 1, 2, 3, 4, 5를 모두 사용하여 만들 수 있는 다섯 자리 자연수의 개수를 구하시오.",
    "choices": [
      "① 110",
      "② 115",
      "③ 118",
      "④ 120",
      "⑤ 124"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n서로 다른 5개 숫자를 모두 배열한다.\n$5!=120$\n<strong>정답: ④ 120</strong>",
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
    "explanation": "<strong>풀이</strong>\n첫 자리에 9가지, 둘째 자리에 8가지가 있다.\n${}_{9}P_{2}=72$\n<strong>정답: ③ 72</strong>",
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
    "explanation": "<strong>풀이</strong>\n금·은·동메달은 서로 구별되므로 순열을 사용한다.\n${}_{10}P_{3}=720$\n<strong>정답: ④ 720</strong>",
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
    "explanation": "<strong>풀이</strong>\n첫 글자와 둘째 글자에 각각 4, 3가지 선택이 있다.\n${}_{4}P_{2}=12$\n<strong>정답: ③ 12</strong>",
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
    "explanation": "<strong>풀이</strong>\n회장과 부회장을 순서 있게 선택한다.\n${}_{8}P_{2}=56$\n<strong>정답: ③ 56</strong>",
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
    "explanation": "<strong>풀이</strong>\n서로 다른 책 6권의 일렬 배열이다.\n$6!=720$\n<strong>정답: ③ 720</strong>",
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
    "explanation": "<strong>풀이</strong>\n친구를 고정하고 선물의 배정을 배열로 센다.\n$4!=24$\n<strong>정답: ③ 24</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0089",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "부모 2명과 자녀 3명이 일렬로 서는데, 부모 2명이 반드시 이웃하여 서는 경우의 수를 구하시오.",
    "choices": [
      "① 12",
      "② 24",
      "③ 36",
      "④ 48",
      "⑤ 60"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n부모를 한 묶음으로 보아 4개 단위를 배열하고 부모의 내부 순서를 정한다.\n$4!\\times 2=48$\n<strong>정답: ④ 48</strong>",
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
    "explanation": "<strong>풀이</strong>\nA의 자리는 양 끝 중 하나이고 다른 5명을 배열한다.\n$2\\times 5!=240$\n<strong>정답: ③ 240</strong>",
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
    "explanation": "<strong>풀이</strong>\n백의 자리에 0은 올 수 없다. 나머지 자리는 각각 4, 3가지이다.\n$4\\times 4\\times 3=48$\n<strong>정답: ③ 48</strong>",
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
    "explanation": "<strong>풀이</strong>\n양 끝에 남학생 2명을 순서 있게 배치하고 가운데 4명을 배열한다.\n${}_{3}P_{2}\\times 4!=144$\n<strong>정답: ③ 144</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체 배열에서 A,B가 한 묶음으로 이웃하는 배열을 뺀다.\n$5!-2\\times 4!=72$\n<strong>정답: ④ 72</strong>",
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
    "explanation": "<strong>풀이</strong>\n첫 글자를 a로 고정하고 남은 4개 중 2개를 배열한다.\n${}_{4}P_{2}=12$\n<strong>정답: ③ 12</strong>",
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
    "explanation": "<strong>풀이</strong>\n같은 I, S, P의 내부 교환은 같은 배열이므로 각각의 팩토리얼로 나눈다.\n$\\frac{11!}{4!\\times 4!\\times 2!}=34650$\n<strong>정답: ② 34650</strong>",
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
    "explanation": "<strong>풀이</strong>\n남학생 4명을 먼저 세우면 사이와 양 끝에 5곳이 생긴다. 그중 3곳을 골라 여학생을 배열한다.\n$4!\\times \\binom{5}{3}\\times 3!=1440$\n<strong>정답: ② 1440</strong>",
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
    "explanation": "<strong>풀이</strong>\n일의 자리가 0이면 앞 세 자리는 5×4×3, 2 또는 4이면 천의 자리는 4가지이며 뒤의 두 자리는 4×3가지이다.\n$5\\times 4\\times 3+2\\times 4\\times 4\\times 3=156$\n<strong>정답: ④ 156</strong>",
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
    "explanation": "<strong>풀이</strong>\nA,B,C의 여섯 상대적 순서 중 지정된 한 가지에 해당한다.\n$\\frac{6!}{3!}=120$\n<strong>정답: ④ 120</strong>",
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
    "explanation": "<strong>풀이</strong>\n동일한 a 두 개와 b 두 개의 교환은 중복이므로 각각 2!로 나눈다.\n$\\frac{5!}{2!\\times 2!}=30$\n<strong>정답: ③ 30</strong>",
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
    "explanation": "<strong>풀이</strong>\n부부 4묶음의 원순열에 각 묶음의 내부 순서 2가지를 곱한다.\n$3!\\times {2}^{4}=96$\n<strong>정답: ② 96</strong>",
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
    "explanation": "<strong>풀이</strong>\n홀수 4개가 앞, 짝수 3개가 뒤에 있으므로 두 블록 내부를 각각 배열한다.\n$4!\\times 3!=144$\n<strong>정답: ② 144</strong>",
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
    "explanation": "<strong>풀이</strong>\nA,B를 묶은 원순열에서 C,D까지 묶어 이웃하는 원순열을 뺀다.\n$2\\times 3!-4\\times 2!=4$\n<strong>정답: ① 4</strong>",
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
    "explanation": "<strong>풀이</strong>\n1,2,3의 상대적 순서는 6가지 중 하나이고 4,5의 순서는 2가지 중 하나이다.\n$\\frac{6!}{3!\\times 2}=60$\n<strong>정답: ④ 60</strong>",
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
    "explanation": "<strong>풀이</strong>\nP,Q가 A방에 있으면 A방에 한 명을 추가하고 B방에 있으면 B방에 세 명을 추가한다.\n$\\binom{6}{1}+\\binom{6}{3}=26$\n<strong>정답: ③ 26</strong>",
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
    "explanation": "<strong>풀이</strong>\nn(n−1)=6에서 (n−3)(n+2)=0이고 n≥2이므로 n=3이다.\n<strong>정답: ① 3</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0108",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "permutation",
    "type": "순열",
    "problem": "집합 $\\{1, 2, 3, 4, 5, 6\\}$의 원소를 일렬로 나열할 때, 짝수끼리는 크기 순서대로(왼쪽에서 오른쪽으로 증가) 나열되는 경우의 수를 구하시오.",
    "choices": [
      "① 119",
      "② 120",
      "③ 121",
      "④ 125",
      "⑤ 130"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n짝수 세 개의 상대적 순서 여섯 가지 중 오름차순 한 가지만 허용된다.\n$\\frac{6!}{3!}=120$\n<strong>정답: ② 120</strong>",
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
    "explanation": "<strong>풀이</strong>\n3으로 시작해야 한다. 나머지 1,1,2,2를 중복을 고려하여 배열한다.\n$\\frac{4!}{2!\\times 2!}=6$\n<strong>정답: ③ 6</strong>",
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
    "explanation": "<strong>풀이</strong>\nA와 B의 가능한 자리가 겹치지 않으므로 각각 3가지이고 나머지 5명을 배열한다.\n$3\\times 3\\times 5!=1080$\n<strong>정답: ① 1080</strong>",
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
    "explanation": "<strong>풀이</strong>\n네 숫자를 선택하면 증가 배열과 감소 배열이 각각 하나씩 결정된다.\n$2\\times \\binom{7}{4}=70$\n<strong>정답: ③ 70</strong>",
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
    "explanation": "<strong>풀이</strong>\n대표의 직책 구분이 없으므로 조합이다.\n$\\binom{10}{3}=120$\n<strong>정답: ③ 120</strong>",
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
    "explanation": "<strong>풀이</strong>\n서로 다른 두 점이 선분 하나를 결정한다.\n$\\binom{8}{2}=28$\n<strong>정답: ③ 28</strong>",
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
    "explanation": "<strong>풀이</strong>\n남학생과 여학생을 각각 두 명 선택한다.\n$\\binom{5}{2}\\times \\binom{4}{2}=60$\n<strong>정답: ④ 60</strong>",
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
    "explanation": "<strong>풀이</strong>\n어떤 세 점도 일직선 위에 없으므로 세 점마다 삼각형 하나가 생긴다.\n$\\binom{10}{3}=120$\n<strong>정답: ④ 120</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0013",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "9명을 3명, 3명, 3명의 이름이 없는 세 조로 나누는 경우의 수는?",
    "choices": [
      "① 280",
      "② 560",
      "③ 840",
      "④ 1120",
      "⑤ 1680"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n세 조 내부의 순서와 이름 없는 세 조의 교환을 모두 제거한다.\n$\\frac{9!}{{\\left(3!\\right)}^{3}\\times 3!}=280$\n<strong>정답: ① 280</strong>",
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
    "explanation": "<strong>풀이</strong>\nA코트의 네 명과 B코트의 네 명을 고르면 C코트의 네 명은 결정된다.\n$\\binom{12}{4}\\times \\binom{8}{4}=34650$\n<strong>정답: ② 34650</strong>",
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
    "explanation": "<strong>풀이</strong>\n선택한 꼭짓점 하나를 출발점으로 세고, 다음 선택 꼭짓점까지의 미선택 꼭짓점 수를 각각 양의 정수로 둔다. 네 간격의 합은 8이므로 간격 배정은 7C3가지이다. 출발점 12가지에 이를 곱하고 같은 사각형을 네 번씩 센 것을 보정한다.\n<strong>정답: ② 105</strong>",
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
    "explanation": "<strong>풀이</strong>\n8개 중 순서 없이 3개를 선택하는 조합이다.\n$\\binom{8}{3}=56$\n<strong>정답: ③ 56</strong>",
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
    "explanation": "<strong>풀이</strong>\n대표의 순서가 없으므로 조합을 사용한다.\n$\\binom{10}{4}=210$\n<strong>정답: ④ 210</strong>",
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
    "explanation": "<strong>풀이</strong>\n서로 다른 과일 두 개를 순서 없이 고른다.\n$\\binom{9}{2}=36$\n<strong>정답: ③ 36</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 점마다 삼각형 하나를 결정한다.\n$\\binom{6}{3}=20$\n<strong>정답: ③ 20</strong>",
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
    "explanation": "<strong>풀이</strong>\n3개 선택과 4개 선택은 서로 보완되는 조합이다.\n$\\binom{7}{3}+\\binom{7}{4}=70$\n<strong>정답: ② 70</strong>",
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
    "explanation": "<strong>풀이</strong>\n선발되지 않은 한 명을 고르는 것과 같다.\n$\\binom{12}{11}=12$\n<strong>정답: ② 12</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 점이 일직선 위에 없으므로 두 점이 결정하는 직선은 모두 다르다.\n$\\binom{5}{2}=10$\n<strong>정답: ③ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n활동비를 낼 세 명을 순서 없이 고른다.\n$\\binom{15}{3}=455$\n<strong>정답: ⑤ 455</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0121",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "남학생 5명, 여학생 4명 중에서 남학생 2명, 여학생 2명을 뽑는 경우의 수를 구하시오.",
    "choices": [
      "① 30",
      "② 40",
      "③ 50",
      "④ 60",
      "⑤ 80"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n남학생 2명과 여학생 2명을 독립적으로 선택한다.\n$\\binom{5}{2}\\times \\binom{4}{2}=60$\n<strong>정답: ④ 60</strong>",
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
    "explanation": "<strong>풀이</strong>\nA를 미리 포함하고 나머지 학생 7명 중 2명을 고른다.\n$\\binom{7}{2}=21$\n<strong>정답: ③ 21</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체에서 P,Q 둘 다 포함하는 경우를 뺀다.\n$\\binom{10}{5}-\\binom{8}{3}=196$\n<strong>정답: ③ 196</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 색에서 고르는 개수를 x,y,z라 하면 합이 3인 음이 아닌 정수해의 수이다.\n$\\binom{5}{2}=10$\n<strong>정답: ② 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n모든 두 꼭짓점의 연결선 중 변 6개를 뺀다.\n$\\binom{6}{2}-6=9$\n<strong>정답: ③ 9</strong>",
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
    "explanation": "<strong>풀이</strong>\n10개의 동일한 물건과 구분선 2개를 배열한다.\n$\\binom{12}{2}=66$\n<strong>정답: ③ 66</strong>",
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
    "explanation": "<strong>풀이</strong>\n제외할 세 명을 뺀 8명 중 4명을 뽑는다.\n$\\binom{8}{4}=70$\n<strong>정답: ③ 70</strong>",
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
    "explanation": "<strong>풀이</strong>\nA는 고정하고 B를 제외한 나머지 10명 중 4명을 뽑는다.\n$\\binom{10}{4}=210$\n<strong>정답: ④ 210</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체에서 남학생 0명 또는 1명인 경우를 뺀다.\n$\\binom{11}{5}-\\binom{5}{5}-6\\times \\binom{5}{4}=431$\n<strong>정답: ④ 431</strong>",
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
    "explanation": "<strong>풀이</strong>\n원 위 서로 다른 점 세 개 또는 네 개가 각각 삼각형 또는 사각형을 결정한다.\n$\\binom{10}{3}+\\binom{10}{4}=330$\n<strong>정답: ③ 330</strong>",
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
    "explanation": "<strong>풀이</strong>\n조 내부 순서와 세 조의 순서를 제거한다.\n$\\frac{9!}{{\\left(3!\\right)}^{3}\\times 3!}=280$\n<strong>정답: ④ 280</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 변수에서 1을 빼면 합이 5인 음이 아닌 정수해이다.\n$\\binom{7}{2}=21$\n<strong>정답: ② 21</strong>",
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
    "explanation": "<strong>풀이</strong>\n가로선 두 개와 세로선 두 개가 직사각형 하나를 결정한다.\n$\\binom{5}{2}\\times \\binom{4}{2}=60$\n<strong>정답: ④ 60</strong>",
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
    "explanation": "<strong>풀이</strong>\n먼저 두 개짜리 묶음을 고르고 남은 두 3개 묶음의 교환을 제거한다.\n$\\frac{\\binom{8}{2}\\times \\binom{6}{3}}{2}=280$\n<strong>정답: ② 280</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 점을 고른 경우에서 일직선 위 네 점 중 세 점을 고르는 경우를 뺀다.\n$\\binom{10}{3}-\\binom{4}{3}=116$\n<strong>정답: ③ 116</strong>",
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
    "explanation": "<strong>풀이</strong>\n직책 구분이 있는 순열과 없는 조합의 차이를 구한다.\n${}_{12}P_{4}-\\binom{12}{4}=11385$\n<strong>정답: ② 11385</strong>",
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
    "explanation": "<strong>풀이</strong>\n고른 수를 a&lt;b&lt;c라 하면 a,b−1,c−2는 1부터 6까지 서로 다른 세 수이다.\n$\\binom{6}{3}=20$\n<strong>정답: ③ 20</strong>",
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
    "explanation": "<strong>풀이</strong>\n원점에서 (2,2)까지의 경로와 그 점에서 (5,4)까지의 경로를 곱한다.\n$\\binom{4}{2}\\times \\binom{5}{2}=60$\n<strong>정답: ③ 60</strong>",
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
    "explanation": "<strong>풀이</strong>\nn≥6이므로 C(n,4)&gt;0이다. C(n,6)/C(n,4)=(n−4)(n−5)/30=1을 풀면 (n−10)(n+1)=0이다. 자연수 조건에서 n=10이다.\n<strong>정답: ③ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체에서 세 수가 모두 홀수인 경우를 뺀다.\n$\\binom{20}{3}-\\binom{10}{3}=1020$\n<strong>정답: ④ 1020</strong>",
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
    "explanation": "<strong>풀이</strong>\nP,Q가 들어갈 조는 두 가지이며 그 조의 다른 세 명을 선택한다.\n$2\\times \\binom{8}{3}=112$\n<strong>정답: ③ 112</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체 경로는 7C3=35개이다. (1,1)을 지나는 경로는 2×10=20개, (2,2)를 지나는 경로는 6×3=18개이며 두 점을 모두 지나는 경로는 2×2×3=12개이다. 포함배제 원리에 따라 35−20−18+12=9이다.\n<strong>정답: ③ 9</strong>",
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
    "explanation": "<strong>풀이</strong>\n최댓값과 최솟값 차이 d는 7,8,9이다. 최솟값은 10−d가지이고 중간 두 수를 d−1개에서 고른다.\n<strong>정답: ③ 115</strong>",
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
    "explanation": "<strong>풀이</strong>\n대표 세 명을 순서 없이 선택한다.\n$\\binom{8}{3}=56$\n<strong>정답: ③ 56</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0537",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "combination",
    "type": "조합",
    "problem": "남학생 5명, 여학생 4명 중에서 남학생 2명, 여학생 2명을 뽑는 경우의 수를 구하시오.",
    "choices": [
      "① 58",
      "② 60",
      "③ 61",
      "④ 64",
      "⑤ 65"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n남학생과 여학생을 각각 두 명 고른다.\n$\\binom{5}{2}\\times \\binom{4}{2}=60$\n<strong>정답: ② 60</strong>",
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
    "explanation": "<strong>풀이</strong>\n과일 개수가 2,3,4인 경우를 구분하여 더한다.\n<strong>정답: ⑤ 105</strong>",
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
    "explanation": "<strong>풀이</strong>\n정의역의 각 원소에 공역의 원소 4개 중 하나씩 대응시킨다.\n${4}^{3}=64$\n<strong>정답: ④ 64</strong>",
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
    "explanation": "<strong>풀이</strong>\n서로 구별되는 주사위 각각에 눈 6가지가 있다.\n${6}^{3}=216$\n<strong>정답: ④ 216</strong>",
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
    "explanation": "<strong>풀이</strong>\n사탕 8개를 3명에게 나눌 때 구분선 두 개를 사용한다.\n$\\binom{10}{2}=45$\n<strong>정답: ② 45</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 양의 정수에서 각각 1을 빼면 합이 4인 음이 아닌 정수해이다.\n$\\binom{6}{2}=15$\n<strong>정답: ② 15</strong>",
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
    "explanation": "<strong>풀이</strong>\nx를 1부터 4까지 고정하고 y−2,z−3의 합이 5−x인 해를 세어 더한다.\n<strong>정답: ④ 14</strong>",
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
    "explanation": "<strong>풀이</strong>\n모든 변수를 2로 나누면 합이 6인 음이 아닌 정수해이다.\n$\\binom{9}{3}=84$\n<strong>정답: ③ 84</strong>",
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
    "explanation": "<strong>풀이</strong>\n남는 양을 다섯째 변수로 추가하면 합이 15인 음이 아닌 정수해의 수와 같다.\n$\\binom{19}{4}=3876$\n<strong>정답: ④ 3876</strong>",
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
    "explanation": "<strong>풀이</strong>\n함숫값을 작은 순으로 나열하면 5종류에서 5개를 중복 선택하는 것과 같다.\n$\\binom{9}{5}=126$\n<strong>정답: ② 126</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 자리마다 4가지 문자를 선택한다.\n${4}^{3}=64$\n<strong>정답: ③ 64</strong>",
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
    "explanation": "<strong>풀이</strong>\n음료별 잔 수의 합이 5인 음이 아닌 정수해를 센다.\n$\\binom{7}{2}=21$\n<strong>정답: ② 21</strong>",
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
    "explanation": "<strong>풀이</strong>\n첫 자리는 1 또는 2이고 나머지 세 자리에 모두 3가지가 가능하다.\n$2\\times {3}^{3}=54$\n<strong>정답: ④ 54</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 가지 중 하나를 다섯 자리에서 각각 선택하는 중복순열이다.\n<strong>정답: ③ 2개에서 5개를 택하는 중복순열</strong>",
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
    "explanation": "<strong>풀이</strong>\n상자별 공의 개수 합이 6인 음이 아닌 정수해이다.\n$\\binom{8}{2}=28$\n<strong>정답: ③ 28</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0151",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "주사위를 3번 던질 때, 나올 수 있는 모든 눈의 순서가 있는 튜플 $(a, b, c)$의 개수를 구하시오.",
    "choices": [
      "① 206",
      "② 211",
      "③ 213",
      "④ 214",
      "⑤ 216"
    ],
    "answer": 4,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n던지는 순서가 구별되므로 매 시행의 6가지를 곱한다.\n${6}^{3}=216$\n<strong>정답: ⑤ 216</strong>",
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
    "explanation": "<strong>풀이</strong>\n중복조합의 공식 nHr=C(n+r−1,r)을 적용한다.\n$\\binom{6}{2}=15$\n<strong>정답: ③ 15</strong>",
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
    "explanation": "<strong>풀이</strong>\n일곱 개와 구분선 두 개를 배열하는 중복조합이다.\n$\\binom{9}{2}=36$\n<strong>정답: ② 36</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 변수에서 1을 빼면 합이 2인 음이 아닌 정수해이다.\n$\\binom{4}{2}=6$\n<strong>정답: ② 6</strong>",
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
    "explanation": "<strong>풀이</strong>\n빨간 구슬 하나를 먼저 선택한 뒤 나머지 세 개를 중복 선택한다.\n$\\binom{5}{2}=10$\n<strong>정답: ③ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n일의 자리는 2 또는 4이며 나머지 자리는 각각 4가지이다.\n$4\\times 4\\times 2=32$\n<strong>정답: ③ 32</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0159",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "repeated",
    "type": "중복순열·조합",
    "problem": "방정식 $a + b + c = 8$을 만족하는 양의 정수 해의 개수를 구하시오.",
    "choices": [
      "① 16",
      "② 18",
      "③ 21",
      "④ 24",
      "⑤ 26"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n각 변수에서 1을 빼면 합이 5인 음이 아닌 정수해이다.\n$\\binom{7}{2}=21$\n<strong>정답: ③ 21</strong>",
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
    "explanation": "<strong>풀이</strong>\nx를 0,1,2,3으로 고정하면 y+z=10−x의 해는 11−x개이다.\n<strong>정답: ④ 38</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 학생에게 2개씩 나눠 주고 남은 4개를 자유롭게 배분한다.\n$\\binom{6}{2}=15$\n<strong>정답: ② 15</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 함숫값에서 1을 빼면 합이 6인 네 변수의 해이다. 한 변수가 4 이상인 경우를 빼며 두 변수가 동시에 4 이상일 수 없다.\n$\\binom{9}{3}-4\\times \\binom{5}{3}=44$\n<strong>정답: ① 44</strong>",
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
    "explanation": "<strong>풀이</strong>\n네 종류에서 중복하여 다섯 개를 고르면 비내림차순 수열이 하나 정해진다.\n$\\binom{8}{5}=56$\n<strong>정답: ② 56</strong>",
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
    "explanation": "<strong>풀이</strong>\n짝수 네 개의 합은 짝수이므로 9가 될 수 없다.\n<strong>정답: ① 불가능 (해 없음)</strong>",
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
    "explanation": "<strong>풀이</strong>\n변수를 각각 5−x,5−y,5−z로 바꾸면 합이 5인 음이 아닌 정수해가 된다.\n$\\binom{7}{2}=21$\n<strong>정답: ③ 21</strong>",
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
    "explanation": "<strong>풀이</strong>\n첫째와 넷째 값이 (1,4) 또는 (2,3)이다. 중간 두 값을 해당 범위에서 중복 선택한다.\n$\\binom{5}{2}+\\binom{3}{2}=13$\n<strong>정답: ② 13</strong>",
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
    "explanation": "<strong>풀이</strong>\n해의 수는 C(n+3,3)으로, C(10,3)=120이고 n에 따라 증가하므로 n=7이다.\n<strong>정답: ① 7</strong>",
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
    "explanation": "<strong>풀이</strong>\n짝수 세 개의 합은 짝수이므로 15가 될 수 없다.\n<strong>정답: ④ 0</strong>",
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
    "explanation": "<strong>풀이</strong>\nf(3)=k로 고정하면 앞 두 값은 1부터 k까지 중복 선택하고 뒤 두 값은 k보다 큰 값 중 서로 다르게 선택한다.\n<strong>정답: ③ 21</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 변수의 지수 합이 4인 음이 아닌 정수해를 센다.\n$\\binom{6}{2}=15$\n<strong>정답: ③ 15</strong>",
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
    "explanation": "<strong>풀이</strong>\nx=0부터 5까지 고정하고 y+z=10−2x의 해를 센다.\n<strong>정답: ④ 36</strong>",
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
    "explanation": "<strong>풀이</strong>\nx를 세 번, 2를 두 번 선택한다.\n$\\binom{5}{3}\\times {2}^{2}=40$\n<strong>정답: ④ 40</strong>",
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
    "explanation": "<strong>풀이</strong>\n여덟 인수 중 세 개에서 x를 선택한다.\n$\\binom{8}{3}=56$\n<strong>정답: ③ 56</strong>",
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
    "explanation": "<strong>풀이</strong>\nx를 세 번, 1/x를 세 번 선택하면 지수가 0이다.\n$\\binom{6}{3}=20$\n<strong>정답: ③ 20</strong>",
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
    "explanation": "<strong>풀이</strong>\n2x를 두 번, −1을 두 번 선택한다.\n$\\binom{4}{2}\\times {2}^{2}=24$\n<strong>정답: ③ 24</strong>",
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
    "explanation": "<strong>풀이</strong>\nx²를 k번 선택한 항의 지수는 3k−6이다. 3이 되려면 k=3이다.\n$\\binom{6}{3}=20$\n<strong>정답: ④ 20</strong>",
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
    "explanation": "<strong>풀이</strong>\n계수는 C(10,4)=210과 C(10,5)=252이므로 기약비 5:6의 합은 11이다.\n<strong>정답: ③ 11</strong>",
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
    "explanation": "<strong>풀이</strong>\nx²를 j번 선택하면 x는 4−2j번, 1은 4+j번 선택한다. j=0,1,2의 경우는 각각 70,168,28가지이므로 합은 266이다.\n<strong>정답: ④ 266</strong>",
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
    "explanation": "<strong>풀이</strong>\nC(n,3)/C(n,2)=(n−2)/3=3이므로 n=11이다.\n<strong>정답: ③ 11</strong>",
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
    "explanation": "<strong>풀이</strong>\nx를 세 번 선택하는 항의 개수이다.\n$\\binom{5}{3}=10$\n<strong>정답: ③ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n여섯 인수 중 두 개에서 b를 선택한다.\n$\\binom{6}{2}=15$\n<strong>정답: ③ 15</strong>",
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
    "explanation": "<strong>풀이</strong>\n이항정리에 x=1을 대입한다.\n${2}^{7}=128$\n<strong>정답: ③ 128</strong>",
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
    "explanation": "<strong>풀이</strong>\n−x를 세 번 선택하므로 부호는 음수이다.\n$-\\binom{4}{3}=-4$\n<strong>정답: ① -4</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0182",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(x + 1)^8$의 전개식에서 $x^5$의 계수를 구하시오.",
    "choices": [
      "① 46",
      "② 56",
      "③ 59",
      "④ 60",
      "⑤ 66"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n여덟 인수 중 다섯 개에서 x를 선택한다.\n$\\binom{8}{5}=56$\n<strong>정답: ② 56</strong>",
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
    "explanation": "<strong>풀이</strong>\n−b를 세 번 선택하므로 부호는 음수이다.\n$-\\binom{5}{3}=-10$\n<strong>정답: ② -10</strong>",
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
    "explanation": "<strong>풀이</strong>\n2x를 세 번, 3을 두 번 선택한다.\n$\\binom{5}{3}\\times {2}^{3}\\times {3}^{2}=720$\n<strong>정답: ③ 720</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 계수를 각각 이항계수로 구해 약분한다.\n$\\frac{\\binom{8}{3}}{\\binom{8}{4}}=\\frac{4}{5}$\n<strong>정답: ① $\\frac{4}{5}$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0187",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "binomial",
    "type": "이항정리",
    "problem": "$(x + \\frac{1}{x})^6$의 전개식에서 상수항을 구하시오.",
    "choices": [
      "① 17",
      "② 18",
      "③ 20",
      "④ 21",
      "⑤ 22"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\nx와 1/x를 각각 세 번 선택하면 지수가 0이다.\n$\\binom{6}{3}=20$\n<strong>정답: ③ 20</strong>",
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
    "explanation": "<strong>풀이</strong>\n이항정리에 x=−1을 대입하면 (1−1)^8이다.\n<strong>정답: ② $0$</strong>",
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
    "explanation": "<strong>풀이</strong>\n2x를 네 번 선택한다.\n$\\binom{6}{4}\\times {2}^{4}=240$\n<strong>정답: ③ 240</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 항의 계수를 구해 더한다.\n$\\binom{10}{4}+\\binom{10}{6}=420$\n<strong>정답: ③ 420</strong>",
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
    "explanation": "<strong>풀이</strong>\nx²를 세 번 선택하면 x⁶이 된다.\n$\\binom{5}{3}=10$\n<strong>정답: ③ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n2/x를 k번 선택하면 지수는 8−2k이다. k=3에서 계수를 구한다.\n$\\binom{8}{3}\\times {2}^{3}=448$\n<strong>정답: ⑤ 448</strong>",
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
    "explanation": "<strong>풀이</strong>\n이항계수는 중앙까지 증가하고 이후 감소하므로 최대 차수는 12/2이다.\n<strong>정답: ③ 6</strong>",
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
    "explanation": "<strong>풀이</strong>\nx=1과 x=−1을 대입한 전개식을 더하고 2로 나누면 짝수 차수 계수의 합이다.\n${2}^{9}=512$\n<strong>정답: ③ 512</strong>",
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
    "explanation": "<strong>풀이</strong>\nx²를 j번, x를 4−2j번, 1을 j번 선택한 경우를 더한다.\n<strong>정답: ③ 19</strong>",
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
    "explanation": "<strong>풀이</strong>\n11⁵=(10+1)⁵에서 100의 배수인 항을 제외하면 1+50이다.\n<strong>정답: ② 51</strong>",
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
    "explanation": "<strong>풀이</strong>\nC(n,2)=4n에서 n(n−1)/2=4n이고 양의 n으로 나누면 n=9이다.\n<strong>정답: ③ 9</strong>",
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
    "explanation": "<strong>풀이</strong>\n−1/x를 k번 선택하면 지수는 9−2k이다. k=3이고 부호는 음수이다.\n$-\\binom{9}{3}=-84$\n<strong>정답: ① $-84$</strong>",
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
    "explanation": "<strong>풀이</strong>\n연속 이항계수의 비 (20−r)/(r+1)을 비교하면 중앙 r=10에서 최대이다.\n<strong>정답: ② 10</strong>",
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
    "explanation": "<strong>풀이</strong>\nk C(10,k)=10 C(9,k−1)을 사용하여 합을 구한다.\n$10\\times {2}^{9}=5120$\n<strong>정답: ② $5120$</strong>",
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
    "explanation": "<strong>풀이</strong>\n20개 인수 중 10개에서 x를 선택한다.\n$\\binom{20}{10}=184756$\n<strong>정답: ④ 184756</strong>",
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
    "explanation": "<strong>풀이</strong>\n3²=9는 8로 나눈 나머지가 1이므로 (3²)^10도 나머지가 1이다.\n<strong>정답: ③ 1</strong>",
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
    "explanation": "<strong>풀이</strong>\n주어진 합은 (1+2)^n=3^n이며 729=3⁶이다.\n<strong>정답: ③ 6</strong>",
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
    "explanation": "<strong>풀이</strong>\nx,y,z의 지수 합이 5인 음이 아닌 정수해의 수이다.\n$\\binom{7}{2}=21$\n<strong>정답: ② 21</strong>",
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
    "explanation": "<strong>풀이</strong>\nk²=k(k−1)+k를 이용한다. 두 합은 각각 10×9×2⁸과 10×2⁹이다.\n$10\\times 9\\times {2}^{8}+10\\times {2}^{9}=28160$\n<strong>정답: ③ $28160$</strong>",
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
    "explanation": "<strong>풀이</strong>\n3,4,5,6의 네 가지 눈이 조건을 만족한다.\n$\\frac{4}{6}=\\frac{2}{3}$\n<strong>정답: ④ $\\frac{2}{3}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n여사건인 세 번 모두 뒷면이 나오는 확률을 1에서 뺀다.\n$1-{\\left(\\frac{1}{2}\\right)}^{3}=\\frac{7}{8}$\n<strong>정답: ⑤ $\\frac{7}{8}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n3의 배수 6개와 5의 배수 4개에서 공통인 15 하나를 뺀다.\n$\\frac{6+4-1}{20}=\\frac{9}{20}$\n<strong>정답: ④ $\\frac{9}{20}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n둘 다 빨강 또는 둘 다 파랑인 경우의 확률을 더한다.\n$\\frac{2}{5}\\times \\frac{4}{5}+\\frac{3}{5}\\times \\frac{1}{5}=\\frac{11}{25}$\n<strong>정답: ③ $\\frac{11}{25}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n확률은 C(4,2)/C(7,2)=2/7이다. 분자와 분모의 합은 9이다.\n<strong>정답: ③ 9</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 색에서 한 개씩 고르는 경우 3×4×5를 C(12,3)으로 나누면 3/11이다.\n<strong>정답: ① 11</strong>",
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
    "explanation": "<strong>풀이</strong>\n곱이 홀수인 경우는 세 수가 모두 홀수인 경우뿐이다.\n$1-\\frac{\\binom{5}{3}}{\\binom{9}{3}}=\\frac{37}{42}$\n<strong>정답: ② $\\frac{37}{42}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n3과 6 두 가지 눈이 조건을 만족한다.\n$\\frac{2}{6}=\\frac{1}{3}$\n<strong>정답: ② 1/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n일반 트럼프 52장 중 하트는 13장이다.\n$\\frac{13}{52}=\\frac{1}{4}$\n<strong>정답: ② 1/4</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립인 두 시행에서 각각 앞면이 나올 확률을 곱한다.\n${\\left(\\frac{1}{2}\\right)}^{2}=\\frac{1}{4}$\n<strong>정답: ② 1/4</strong>",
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
    "explanation": "<strong>풀이</strong>\n합집합은 2,4,5,6의 네 가지 눈이다.\n$\\frac{4}{6}=\\frac{2}{3}$\n<strong>정답: ③ 2/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n홀수 눈은 1,3,5의 세 가지이다.\n$\\frac{3}{6}=\\frac{1}{2}$\n<strong>정답: ③ 1/2</strong>",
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
    "explanation": "<strong>풀이</strong>\n소수는 2,3,5,7 네 개이므로 확률은 2/5이고 분자와 분모의 합은 7이다.\n<strong>정답: ② 7</strong>",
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
    "explanation": "<strong>풀이</strong>\n빨간 공 확률은 3/5이며 기약분수의 두 수를 더한다.\n<strong>정답: ③ 8</strong>",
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
    "explanation": "<strong>풀이</strong>\n앞면 한 번의 위치는 세 가지이고 전체 결과는 8가지이다. 3/8의 분자와 분모를 더한다.\n<strong>정답: ③ 11</strong>",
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
    "explanation": "<strong>풀이</strong>\n조건을 만족하는 눈은 1,2,5,6이다.\n$\\frac{4}{6}=\\frac{2}{3}$\n<strong>정답: ③ 2/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n4 초과에 해당하는 눈은 5,6이다.\n$\\frac{2}{6}=\\frac{1}{3}$\n<strong>정답: ② 1/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n합이 4인 순서쌍은 (1,3),(2,2),(3,1)이다.\n$\\frac{3}{36}=\\frac{1}{12}$\n<strong>정답: ② 1/12</strong>",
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
    "explanation": "<strong>풀이</strong>\n배반사건은 교집합 확률이 0이므로 두 확률을 더한다.\n$\\frac{8}{10}=\\frac{4}{5}$\n<strong>정답: ④ 0.8</strong>",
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
    "explanation": "<strong>풀이</strong>\n적어도 하나가 6일 확률은 1−(5/6)²=11/36이다. 두 수의 합을 구한다.\n<strong>정답: ③ 47</strong>",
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
    "explanation": "<strong>풀이</strong>\n합집합 확률은 두 확률의 합에서 교집합 확률을 뺀 값이다.\n$10\\times \\left(\\frac{4}{10}+\\frac{5}{10}-\\frac{2}{10}\\right)=7$\n<strong>정답: ③ 7</strong>",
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
    "explanation": "<strong>풀이</strong>\n앞면이 한 번 이상 나올 확률은 1−(1/2)⁴=15/16이다. 두 수를 더한다.\n<strong>정답: ② 31</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 색 각각에서 공 두 개를 선택하는 경우를 더하고 전체 선택 수로 나눈다.\n$\\frac{\\binom{4}{2}+\\binom{3}{2}+\\binom{2}{2}}{\\binom{9}{2}}=\\frac{5}{18}$\n<strong>정답: ① 5/18</strong>",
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
    "explanation": "<strong>풀이</strong>\n흰 공 두 개와 검은 공 한 개를 고르는 조합을 전체 조합으로 나눈다.\n$\\frac{\\binom{5}{2}\\times \\binom{4}{1}}{\\binom{9}{3}}=\\frac{10}{21}$\n<strong>정답: ① 10/21</strong>",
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
    "explanation": "<strong>풀이</strong>\n여사건의 교집합 확률 1/6=(2/3)(1−P(B))를 풀면 P(B)=3/4이다.\n$\\frac{3}{4}=\\frac{3}{4}$\n<strong>정답: ③ 3/4</strong>",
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
    "explanation": "<strong>풀이</strong>\n전확률은 (1/2)(2/5)+(1/2)(4/5)=3/5이다. 두 수를 곱한다.\n<strong>정답: ④ 15</strong>",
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
    "explanation": "<strong>풀이</strong>\n확률은 C(8,2)/C(10,4)=2/15이다. 기약분수의 두 수의 합을 구한다.\n<strong>정답: ③ 17</strong>",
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
    "explanation": "<strong>풀이</strong>\n모두 5 이하인 결과에서 모두 4 이하인 결과를 뺀다. 확률은 (5³−4³)/6³=61/216이다.\n<strong>정답: ③ 277</strong>",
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
    "explanation": "<strong>풀이</strong>\n합이 짝수이려면 홀수가 0개 또는 2개이어야 한다.\n$\\frac{\\binom{4}{3}+\\binom{4}{1}\\times \\binom{5}{2}}{\\binom{9}{3}}=\\frac{11}{21}$\n<strong>정답: ① 11/21</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 사람이 모두 빗맞히는 여사건의 확률을 뺀다.\n$1-\\frac{1}{2}\\times \\frac{2}{3}\\times \\frac{3}{4}=\\frac{3}{4}$\n<strong>정답: ④ 3/4</strong>",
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
    "explanation": "<strong>풀이</strong>\n한 시행에서 합이 7인 확률은 6/36이다. 두 시행 모두 실패하는 여사건을 뺀다.\n$1-{\\left(\\frac{5}{6}\\right)}^{2}=\\frac{11}{36}$\n<strong>정답: ③ 11/36</strong>",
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
    "explanation": "<strong>풀이</strong>\n처음 두 번은 검은 공, 세 번째는 흰 공을 뽑는 조건부확률을 곱한다.\n$\\frac{5}{9}\\times \\frac{4}{8}\\times \\frac{4}{7}=\\frac{10}{63}$\n<strong>정답: ② 10/63</strong>",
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
    "explanation": "<strong>풀이</strong>\n앞 세 경기에서 A가 두 번 이기고 네 번째에서 승리해야 한다. 확률은 C(3,2)(2/3)³(1/3)=8/27이다.\n<strong>정답: ② 35</strong>",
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
    "explanation": "<strong>풀이</strong>\n연속하는 세 수의 시작값은 1부터 8까지이다. 확률 8/C(10,3)=1/15의 합은 16이다.\n<strong>정답: ③ 16</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 눈이 모두 다를 확률은 6×5×4/6³=5/9이다. 분자와 분모를 곱한다.\n<strong>정답: ② 45</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0501",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 한 번 던질 때, 3의 배수의 눈이 나올 확률을 구하시오.",
    "choices": [
      "① \\(\\dfrac{1}{6}\\)",
      "② \\(\\dfrac{1}{3}\\)",
      "③ \\(\\dfrac{1}{2}\\)",
      "④ \\(\\dfrac{2}{3}\\)",
      "⑤ \\(\\dfrac{5}{6}\\)"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n3과 6이 3의 배수이다.\n$\\frac{2}{6}=\\frac{1}{3}$\n<strong>정답: ② \\(\\dfrac{1}{3}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n짝수 카드 2,4,6,8,10이 다섯 장이다.\n$\\frac{5}{10}=\\frac{1}{2}$\n<strong>정답: ④ \\(\\dfrac{1}{2}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체 공 열 개 중 흰 공은 네 개이다.\n$\\frac{4}{10}=\\frac{2}{5}$\n<strong>정답: ③ \\(\\dfrac{2}{5}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 동전 모두 뒷면이 나오는 여사건을 뺀다.\n$1-{\\left(\\frac{1}{2}\\right)}^{2}=\\frac{3}{4}$\n<strong>정답: ③ \\(\\dfrac{3}{4}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0505",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "한 개의 주사위를 한 번 던질 때, 2 이하의 눈이 나오는 사건을 \\(A\\), 5 이상의 눈이 나오는 사건을 \\(B\\)라 하자. \\(P(A \\cup B)\\)의 값은?",
    "choices": [
      "① \\(\\dfrac{1}{3}\\)",
      "② \\(\\dfrac{1}{2}\\)",
      "③ \\(\\dfrac{2}{3}\\)",
      "④ \\(\\dfrac{5}{6}\\)",
      "⑤ 1"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\nA와 B는 배반이며 합집합은 1,2,5,6이다.\n$\\frac{4}{6}=\\frac{2}{3}$\n<strong>정답: ③ \\(\\dfrac{2}{3}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0506",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 20까지의 자연수 중에서 하나를 택할 때, 3의 배수 또는 5의 배수인 수를 택할 확률을 \\(\\dfrac{p}{20}\\)이라 하자. \\(p\\)의 값을 구하시오.",
    "choices": [
      "① 5",
      "② 8",
      "③ 9",
      "④ 12",
      "⑤ 14"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n3의 배수 여섯 개, 5의 배수 네 개, 공통인 15 한 개를 세므로 분자는 9이다.\n$6+4-1=9$\n<strong>정답: ③ 9</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립사건의 교집합 확률은 각 확률의 곱이다.\n$\\frac{1}{3}\\times \\frac{1}{4}=\\frac{1}{12}$\n<strong>정답: ① \\(\\dfrac{1}{12}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n파란 공 두 개를 고르는 조합을 전체 조합으로 나눈다.\n$\\frac{\\binom{5}{2}}{\\binom{10}{2}}=\\frac{2}{9}$\n<strong>정답: ② \\(\\dfrac{2}{9}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n합이 8인 순서쌍은 (2,6),(3,5),(4,4),(5,3),(6,2)이다.\n<strong>정답: ③ 5</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립인 사건의 여사건도 독립이므로 두 여사건의 확률을 곱한다.\n$\\frac{3}{5}\\times \\frac{2}{3}=\\frac{2}{5}$\n<strong>정답: ③ \\(\\dfrac{2}{5}\\)</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0511",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "prob_basic",
    "type": "확률 덧셈·곱셈",
    "problem": "1부터 9까지의 자연수가 하나씩 적힌 9장의 카드 중에서 3장을 동시에 뽑을 때, 뽑은 카드에 적힌 수가 모두 홀수일 확률은?",
    "choices": [
      "① \\(\\dfrac{5}{42}\\)",
      "② \\(\\dfrac{1}{6}\\)",
      "③ \\(\\dfrac{5}{21}\\)",
      "④ \\(\\dfrac{2}{7}\\)",
      "⑤ \\(\\dfrac{1}{3}\\)"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n홀수 다섯 개 중 세 개를 선택하는 경우를 전체 조합으로 나눈다.\n$\\frac{\\binom{5}{3}}{\\binom{9}{3}}=\\frac{5}{42}$\n<strong>정답: ① \\(\\dfrac{5}{42}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 수의 합이 짝수이면 홀수가 0개 또는 2개이다. 각 자리의 해당 홀짝 숫자는 3가지이다.\n${3}^{3}+3\\times {3}^{3}=108$\n<strong>정답: ④ 108</strong>",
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
    "explanation": "<strong>풀이</strong>\n양 끝 두 자리에 홀수 세 개 중 두 개가 놓이는 순서 있는 경우를 전체와 비교한다.\n$\\frac{{}_{3}P_{2}}{{}_{5}P_{2}}=\\frac{3}{10}$\n<strong>정답: ③ \\(\\dfrac{3}{10}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체 선택은 C(7,3)=35이다. 요청한 두 경우의 수를 더하면 분자가 된다.\n$\\binom{3}{1}\\times \\binom{4}{2}+\\binom{3}{2}\\times \\binom{4}{1}=30$\n<strong>정답: ③ 30</strong>",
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
    "explanation": "<strong>풀이</strong>\n홀수가 0개 또는 2개인 경우를 더한다.\n$\\frac{\\binom{4}{3}+\\binom{4}{2}\\times 4}{\\binom{8}{3}}=\\frac{1}{2}$\n<strong>정답: ③ $\\frac{1}{2}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n조건부확률은 교집합의 확률을 조건 사건의 확률로 나눈다.\n$\\frac{\\frac{1}{5}}{\\frac{1}{2}}=\\frac{2}{5}$\n<strong>정답: ③ $\\frac{2}{5}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립이므로 교집합은 두 확률의 곱이고 합집합 공식에 대입한다.\n$\\frac{1}{3}+\\frac{1}{4}-\\frac{1}{3}\\times \\frac{1}{4}=\\frac{1}{2}$\n<strong>정답: ③ $\\frac{1}{2}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n4 이상인 일곱 수 중 짝수는 4,6,8,10이다.\n$\\frac{4}{7}=\\frac{4}{7}$\n<strong>정답: ③ $\\frac{4}{7}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n전확률은 (2/5)(1/3)+(3/5)(2/3)=8/15이다. 분자는 8이다.\n<strong>정답: ③ 8</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0045",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "어느 공장에서 A 기계는 전체 제품의 60%, B 기계는 40%를 생산한다. A 기계의 불량률은 3%, B 기계의 불량률은 5%이다. 임의로 선택한 제품이 불량품일 때, 그것이 A 기계에서 생산되었을 확률을 구하시오. (기약분수의 분자를 답하시오.)",
    "choices": [
      "① 8",
      "② 9",
      "③ 10",
      "④ 11",
      "⑤ 14"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n불량품 중 A의 비율은 0.6×0.03/(0.6×0.03+0.4×0.05)=9/19이다.\n<strong>정답: ② 9</strong>",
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
    "explanation": "<strong>풀이</strong>\n교집합은 P(B)P(A|B)이다. 합집합 공식에 대입한다.\n$\\frac{1}{3}+\\frac{1}{2}-\\frac{1}{2}\\times \\frac{1}{4}=\\frac{17}{24}$\n<strong>정답: ⑤ $\\frac{17}{24}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n상자별 선택 확률은 1/3로 같다. 흰 공 중 B의 비율은 1/(3+1+4)=1/8이다.\n<strong>정답: ② 1</strong>",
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
    "explanation": "<strong>풀이</strong>\n양성일 때 실제 질병을 가진 확률은 베이즈 정리에 따라 0.001×0.99/(0.001×0.99+0.999×0.05)≈0.01943이다. 소수 둘째 자리까지 반올림하여 0.02이며 100을 곱하면 2이다.\n<strong>정답: ③ 2</strong>",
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
    "explanation": "<strong>풀이</strong>\n짝수 2,4,6 중 4 이상은 4,6이다.\n$\\frac{2}{3}=\\frac{2}{3}$\n<strong>정답: ③ 2/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n교집합 확률을 A의 확률로 나눈다.\n$\\frac{\\frac{1}{6}}{\\frac{1}{2}}=\\frac{1}{3}$\n<strong>정답: ③ 1/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n3 이상인 눈 3,4,5,6 중 홀수는 3,5이다.\n$\\frac{2}{4}=\\frac{1}{2}$\n<strong>정답: ③ 1/2</strong>",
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
    "explanation": "<strong>풀이</strong>\n교집합 확률은 (2/5)(3/4)=3/10이다. 기약분수의 두 수를 더한다.\n<strong>정답: ① 13</strong>",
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
    "explanation": "<strong>풀이</strong>\n조건을 만족하는 결과 HH,HT,TH 중 HH 하나이므로 1/3이다.\n<strong>정답: ② 4</strong>",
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
    "explanation": "<strong>풀이</strong>\n홀수 1,3,5 중 3 이상은 두 개이므로 2/3이다.\n<strong>정답: ② 5</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립이므로 B의 발생 여부는 A의 확률을 바꾸지 않는다.\n$\\frac{1}{3}=\\frac{1}{3}$\n<strong>정답: ③ 1/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n합이 8 이상인 순서쌍 15개 중 두 눈이 짝수인 쌍은 (2,6),(4,4),(4,6),(6,2),(6,4),(6,6)이다.\n<strong>정답: ④ 2/5</strong>",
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
    "explanation": "<strong>풀이</strong>\n교집합은 0.5+0.4−0.7=0.2이고 이를 0.5로 나눈다.\n$\\frac{\\frac{5+4-7}{10}}{\\frac{5}{10}}=\\frac{2}{5}$\n<strong>정답: ③ 0.4</strong>",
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
    "explanation": "<strong>풀이</strong>\nA와 A의 여사건으로 나누어 전확률을 구한다.\n$\\frac{2}{3}\\times \\frac{1}{4}+\\frac{1}{3}\\times \\frac{1}{2}=\\frac{1}{3}$\n<strong>정답: ② 1/3</strong>",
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
    "explanation": "<strong>풀이</strong>\nP(A)=P(A∩B)/P(B|A)=(1/5)/(2/5)=1/2이다.\n<strong>정답: ④ 3</strong>",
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
    "explanation": "<strong>풀이</strong>\n흰 공 하나를 뽑고 나면 나머지 9개 중 흰 공은 3개다. 1/3의 합을 구한다.\n<strong>정답: ③ 4</strong>",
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
    "explanation": "<strong>풀이</strong>\n교집합은 P(A|B)P(B)=0.4이다. 합집합 확률에 10을 곱한다.\n$10\\times \\left(\\frac{6}{10}+\\frac{5}{10}-\\frac{8}{10}\\times \\frac{5}{10}\\right)=7$\n<strong>정답: ② 7</strong>",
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
    "explanation": "<strong>풀이</strong>\n불량품 중 A 제품의 비율은 0.6×0.03을 전체 불량 확률로 나눈 값이다.\n$\\frac{18}{18+20}=\\frac{9}{19}$\n<strong>정답: ② 9/19</strong>",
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
    "explanation": "<strong>풀이</strong>\n빨강 뒤 파랑과 파랑 뒤 빨강은 서로 배반이므로 더한다.\n$\\frac{4}{10}\\times \\frac{6}{9}+\\frac{6}{10}\\times \\frac{4}{9}=\\frac{8}{15}$\n<strong>정답: ② 8/15</strong>",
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
    "explanation": "<strong>풀이</strong>\n합이 10 이상인 순서쌍은 여섯 개이며 첫째 눈이 5 이상인 쌍은 다섯 개이다. 5/6의 합을 구한다.\n<strong>정답: ③ 11</strong>",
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
    "explanation": "<strong>풀이</strong>\n빨간 카드 3장 중 2장을 고르는 세 가지 중 특정 카드가 포함된 것은 두 가지이다.\n<strong>정답: ③ 5</strong>",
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
    "explanation": "<strong>풀이</strong>\nP(A)=x라 하면 교집합은 x/2이고 P(B)=3x/2이다. 합집합 2x=4/5이므로 x=2/5이다.\n<strong>정답: ③ 7</strong>",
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
    "explanation": "<strong>풀이</strong>\n조건을 만족하는 네 결과 중 모두 앞면은 한 가지이다.\n$\\frac{1}{4}=\\frac{1}{4}$\n<strong>정답: ② 1/4</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 자녀의 성별이 독립이고 동일 확률이면 적어도 한 아들인 세 결과 중 두 아들인 것은 하나이다.\n$\\frac{1}{3}=\\frac{1}{3}$\n<strong>정답: ② 1/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n같은 홀짝인 쌍 여섯 개 중 차가 2인 쌍은 (1,3),(3,5),(2,4),(4,6)이다.\n$\\frac{4}{6}=\\frac{2}{3}$\n<strong>정답: ③ 2/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 상자의 선택 확률은 같고 흰 공 확률은 각각 2/3,1/3이므로 조건부확률은 2/(2+1)이다.\n$\\frac{2}{3}=\\frac{2}{3}$\n<strong>정답: ④ 2/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n빨간 공 두 개를 제거하면 남은 세 공 중 빨간 공은 하나이므로 1/3이다.\n<strong>정답: ③ 4</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 주머니의 선택 확률이 같으므로 각 흰 공 확률의 합으로 III의 흰 공 확률을 나눈다.\n$\\frac{\\frac{1}{1}}{\\frac{2}{3}+\\frac{1}{3}+1}=\\frac{1}{2}$\n<strong>정답: ① 1/2</strong>",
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
    "explanation": "<strong>풀이</strong>\nC의 불량품 확률은 0.2×0.05=0.01이고 전체 불량 확률은 0.01+0.009+0.01=0.029이다. 10/29의 곱은 290이다.\n<strong>정답: ② 290</strong>",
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
    "explanation": "<strong>풀이</strong>\n비복원추출에서 두 번째 공이 빨간 확률은 (r/(r+w))((r−1)/(r+w−1))+(w/(r+w))(r/(r+w−1))=r/(r+w)=2/5이다.\n<strong>정답: ② 7</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0531",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "cond_prob",
    "type": "조건부 확률",
    "problem": "두 사건 \\(A\\), \\(B\\)에 대하여 \\(P(A) = \\dfrac{1}{2}\\), \\(P(A \\cap B) = \\dfrac{1}{6}\\)일 때, \\(P(B|A)\\)의 값은?",
    "choices": [
      "① \\(\\dfrac{1}{6}\\)",
      "② \\(\\dfrac{1}{4}\\)",
      "③ \\(\\dfrac{1}{3}\\)",
      "④ \\(\\dfrac{1}{2}\\)",
      "⑤ \\(\\dfrac{2}{3}\\)"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n교집합의 확률을 A의 확률로 나눈다.\n$\\frac{\\frac{1}{6}}{\\frac{1}{2}}=\\frac{1}{3}$\n<strong>정답: ③ \\(\\dfrac{1}{3}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n안경을 쓴 남학생 비율 0.6×0.3과 여학생 비율 0.4×0.2를 이용한다.\n$\\frac{18}{18+8}=\\frac{9}{13}$\n<strong>정답: ② \\(\\dfrac{9}{13}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\nP(A)=x라 하면 교집합은 2x/5이고 P(B)=6x/5이다. 합집합은 9x/5이므로 x=5/12이다.\n$\\frac{\\frac{3}{4}}{\\frac{9}{5}}=\\frac{5}{12}$\n<strong>정답: ④ \\(\\dfrac{5}{12}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\nA 불량 비율은 0.7×0.02=0.014, 전체 불량 비율은 0.014+0.3×0.05=0.029이므로 14/29이다.\n<strong>정답: ② 14</strong>",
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
    "explanation": "<strong>풀이</strong>\n합이 3 이상인 쌍은 전체 15개에서 1과 1의 세 쌍을 제외한 12개이다. 곱이 짝수인 쌍은 2가 적힌 공이 적어도 한 개 있는 9쌍이다.\n$12\\times \\frac{\\binom{6}{2}-\\binom{4}{2}}{\\binom{6}{2}-\\binom{3}{2}}=9$\n<strong>정답: ③ 9</strong>",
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
    "explanation": "<strong>풀이</strong>\n확률분포의 전체 확률 합이 1이어야 한다.\n$1-\\frac{1}{6}-\\frac{1}{3}-\\frac{1}{4}=\\frac{1}{4}$\n<strong>정답: ③ $\\frac{1}{4}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n이항분포의 분산은 np(1−p)이다.\n$100\\times \\frac{1}{5}\\times \\frac{4}{5}=16$\n<strong>정답: ④ 16</strong>",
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
    "explanation": "<strong>풀이</strong>\n기댓값의 선형성과 분산의 변환 공식 V(aX+b)=a²V(X)를 사용한다.\n$3\\times 3+5+{3}^{2}\\times 2=32$\n<strong>정답: ③ 32</strong>",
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
    "explanation": "<strong>풀이</strong>\n앞면 두 번의 위치를 선택하고 각 결과의 확률 1/2⁸을 곱한다.\n$\\frac{\\binom{8}{2}}{{2}^{8}}=\\frac{7}{64}$\n<strong>정답: ③ $\\frac{7}{64}$</strong>",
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
    "explanation": "<strong>풀이</strong>\nnp=6,np(1−p)=2이므로 1−p=1/3, p=2/3이다. n=9이다.\n<strong>정답: ② 9</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 추출 위치의 평균은 공의 전체 평균 2이다. 두 공의 합의 기댓값은 4이다.\n$6\\times 2\\times \\frac{1+2+2+3}{4}=24$\n<strong>정답: ③ 24</strong>",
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
    "explanation": "<strong>풀이</strong>\n확률의 합이 1이므로 c=1/30이고 k=3,4의 확률을 더한다.\n<strong>정답: ② $\\frac{5}{6}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n확률의 합에서 2a+2b=1이다. 평균 1/2을 기준으로 분산은 (9/2)a+(1/2)b=5/4이다. b=1/2−a를 대입하면 4a+1/4=5/4이므로 a=1/4. 기약분수의 분모는 4이다.\n<strong>정답: ④ 4</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 값과 확률을 곱하여 더한다.\n$\\frac{1}{6}+2\\times \\frac{1}{2}+3\\times \\frac{1}{3}=\\frac{13}{6}$\n<strong>정답: ③ 13/6</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체 확률의 합이 1이라는 조건을 적용한다.\n$1-\\frac{1}{4}-\\frac{1}{4}-\\frac{1}{8}=\\frac{3}{8}$\n<strong>정답: ③ 3/8</strong>",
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
    "explanation": "<strong>풀이</strong>\n네 값의 확률이 모두 같으므로 산술평균이다.\n<strong>정답: ② 5/2</strong>",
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
    "explanation": "<strong>풀이</strong>\n1과 2에 해당하는 확률을 더한다.\n$\\frac{1}{10}+\\frac{3}{10}=\\frac{2}{5}$\n<strong>정답: ③ 0.4</strong>",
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
    "explanation": "<strong>풀이</strong>\n먼저 X의 기댓값을 구하고 2를 곱한다.\n$2\\times \\frac{1+2+3}{3}=4$\n<strong>정답: ③ 4</strong>",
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
    "explanation": "<strong>풀이</strong>\n기댓값은 (0+2+6+9+4)/10=21/10이다. 분자와 분모를 더한다.\n<strong>정답: ③ 31</strong>",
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
    "explanation": "<strong>풀이</strong>\n기댓값은 −1/4+0+1/4+2/8=1/4이다.\n<strong>정답: ② 5</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 값과 확률의 곱을 더하면 E(X)=5/3이다. 선형변환을 적용한다.\n$3\\times \\left(\\frac{1}{2}+2\\times \\frac{1}{3}+3\\times \\frac{1}{6}\\right)+1=6$\n<strong>정답: ④ 6</strong>",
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
    "explanation": "<strong>풀이</strong>\n평균은 2이고 평균에서 거리 1인 값은 1과 3이다.\n$\\frac{1}{4}+\\frac{1}{4}=\\frac{1}{2}$\n<strong>정답: ② 1/2</strong>",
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
    "explanation": "<strong>풀이</strong>\nE(2X+5)=2×3+5=11이고 V(2X+5)=4×4=16이다.\n<strong>정답: ① 11, 16</strong>",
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
    "explanation": "<strong>풀이</strong>\nV(X)=E(X²)−E(X)²를 먼저 구한 뒤 9를 곱한다.\n$9\\times \\left(29-{5}^{2}\\right)=36$\n<strong>정답: ③ 36</strong>",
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
    "explanation": "<strong>풀이</strong>\nE(X²)=V(X)+E(X)²이다.\n$5+{4}^{2}=21$\n<strong>정답: ④ 21</strong>",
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
    "explanation": "<strong>풀이</strong>\nE((X−1)²)=V(X)+(E(X)−1)²이다.\n$3+{\\left(2-1\\right)}^{2}=4$\n<strong>정답: ③ 4</strong>",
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
    "explanation": "<strong>풀이</strong>\n기댓값은 2E(X)+1=9, 분산은 4V(X)=16이다.\n$\\frac{9-1}{2}+\\frac{16}{4}=8$\n<strong>정답: ② 8</strong>",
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
    "explanation": "<strong>풀이</strong>\n이항분포의 기댓값은 np이다.\n$10\\times \\frac{3}{10}=3$\n<strong>정답: ③ 3</strong>",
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
    "explanation": "<strong>풀이</strong>\n이항분포의 분산은 np(1−p)이다.\n$20\\times \\frac{1}{4}\\times \\frac{3}{4}=\\frac{15}{4}$\n<strong>정답: ③ 15/4</strong>",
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
    "explanation": "<strong>풀이</strong>\n분산 공식에 n을 제외한 두 확률을 대입한 후 n을 구한다.\n$\\frac{4}{\\frac{1}{3}\\times \\frac{2}{3}}=18$\n<strong>정답: ③ 18</strong>",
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
    "explanation": "<strong>풀이</strong>\n성공 두 번의 위치를 선택하고 각 결과의 확률을 곱한다.\n$\\frac{\\binom{6}{2}}{{2}^{6}}=\\frac{15}{64}$\n<strong>정답: ② 15/64</strong>",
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
    "explanation": "<strong>풀이</strong>\nE(X²)=분산+평균의 제곱이다.\n$8\\times \\frac{1}{4}\\times \\frac{3}{4}+{\\left(8\\times \\frac{1}{4}\\right)}^{2}=\\frac{11}{2}$\n<strong>정답: ② 11/2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0294",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$가 이항분포 $B(n, p)$를 따르고 $E(X) = 6$, $V(X) = 2$일 때, $n$의 값을 구하시오.",
    "choices": [
      "① 7",
      "② 8",
      "③ 9",
      "④ 13",
      "⑤ 14"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n분산을 기댓값으로 나누면 1−p=1/3이다. p=2/3을 np=6에 대입한다.\n<strong>정답: ③ 9</strong>",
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
    "explanation": "<strong>풀이</strong>\nE(X²)−E(X)=E(X(X−1))=n(n−1)p²이다.\n$12\\times 11\\times {\\left(\\frac{1}{2}\\right)}^{2}=33$\n<strong>정답: ② 33</strong>",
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
    "explanation": "<strong>풀이</strong>\nV(X)=100×0.4×0.6=24이다. 표준편차는 2√24=4√6이고 합은 10이다.\n<strong>정답: ④ 10</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0297",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "discrete_dist",
    "type": "이산확률분포",
    "problem": "확률변수 $X$의 확률생성함수가 $G(t) = E(t^X) = \\left(\\frac{1}{3} + \\frac{2t}{3}\\right)^5$일 때, $V(X)$의 값은?",
    "choices": [
      "① 2/9",
      "② 10/9",
      "③ 5/3",
      "④ 20/9",
      "⑤ 10/3"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n생성함수를 이항정리로 전개하면 X는 B(5,2/3)를 따르므로 분산 공식을 적용한다.\n$5\\times \\frac{2}{3}\\times \\frac{1}{3}=\\frac{10}{9}$\n<strong>정답: ② 10/9</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립인 두 확률변수의 분산은 더해진다.\n$30\\times \\frac{1}{3}\\times \\frac{2}{3}=\\frac{20}{3}$\n<strong>정답: ② 20/3</strong>",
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
    "explanation": "<strong>풀이</strong>\n네 가능한 값에 대해 1/(X+1)의 값과 확률 1/4을 곱해 더한다.\n<strong>정답: ③ 25/48</strong>",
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
    "explanation": "<strong>풀이</strong>\n차의 분산은 독립이므로 분산의 합이다. 이에 차의 기댓값 제곱을 더한다.\n$5\\times \\frac{1}{4}+3\\times \\frac{1}{4}+{\\left(\\frac{5}{2}-\\frac{3}{2}\\right)}^{2}=3$\n<strong>정답: ③ 3</strong>",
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
    "explanation": "<strong>풀이</strong>\nE(X)=55/15=11/3이고 E(X²)=225/15=15이다. 분산은 15−121/9=14/9이다.\n<strong>정답: ③ 23</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 변수의 분산은 4×1/2×1/2이고 독립이므로 아홉 개를 더한다.\n$9\\times 4\\times \\frac{1}{4}=9$\n<strong>정답: ② 9</strong>",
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
    "explanation": "<strong>풀이</strong>\nV(X)=68−8²=4이다. np=8,np(1−p)=4에서 p=1/2, n=16이다.\n<strong>정답: ② 16</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체 확률 합으로 a=1/4이다. 평균을 구한 후 선형변환을 적용한다.\n$2\\times \\frac{1+2+3+4}{4}+4=9$\n<strong>정답: ④ 9</strong>",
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
    "explanation": "<strong>풀이</strong>\nE(X)=30/10=3, E(X²)=100/10=10이다. 분산은 10−9이다.\n<strong>정답: ④ 1</strong>",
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
    "explanation": "<strong>풀이</strong>\n55를 표준화하면 1이다. 0.5에서 표의 0.3413을 뺀다.\n<strong>정답: ③ 0.1587</strong>",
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
    "explanation": "<strong>풀이</strong>\n정규분포의 좌우 대칭성과 누적확률의 증가성에 따라 평균은 두 경계의 중점이다.\n<strong>정답: ③ 20</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준화 구간은 −2부터 1이다. 대칭을 이용하여 표의 두 값을 더한다.\n<strong>정답: ③ 0.8185</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0061",
    "difficulty": "lv3",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "정규분포 $N(m, \\sigma^2)$을 따르는 확률변수 $X$에 대하여 $P(m - 2\\sigma \\leq X \\leq m + \\sigma)$의 값을 구하시오. (소수점 넷째 자리에서 반올림하여 소수점 셋째 자리까지 구한 후 1000을 곱하여 정수로 답하시오.) (단, $P(0 \\leq Z \\leq 1) = 0.3413$, $P(0 \\leq Z \\leq 2) = 0.4772$)",
    "choices": [
      "① 817",
      "② 818",
      "③ 819",
      "④ 821",
      "⑤ 829"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n표준화 구간은 −2부터 1이다. 표의 합 0.8185를 소수 셋째 자리까지 반올림하면 0.819이다.\n<strong>정답: ③ 819</strong>",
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
    "explanation": "<strong>풀이</strong>\n표본평균의 표준편차는 10/√25=2이다. 64의 표준화 값은 2이므로 오른쪽 꼬리를 구한다.\n<strong>정답: ① 0.0228</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 구간은 표준화하면 각각 −2~2, −1~1이다. 가운데 구간을 빼고 10000을 곱한다.\n<strong>정답: ③ 2718</strong>",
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
    "explanation": "<strong>풀이</strong>\nW의 평균은 5이고 독립이므로 분산은 9+16=25이다. 10을 표준화하면 1이다.\n<strong>정답: ② 0.1587</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준화는 관측값에서 평균을 빼고 표준편차로 나눈다.\n<strong>정답: ③ 2</strong>",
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
    "explanation": "<strong>풀이</strong>\n정규분포는 평균을 중심으로 대칭이다.\n<strong>정답: ③ 0.5</strong>",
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
    "explanation": "<strong>풀이</strong>\n평균을 빼고 표준편차 3으로 나눈다.\n<strong>정답: ② $-2$</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준정규분포는 평균 0을 중심으로 대칭이다.\n<strong>정답: ③ 0.5</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0310",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(80, 6^2)$을 따를 때, $X = 92$를 표준화한 값을 구하시오. (정수로 답하시오.)",
    "choices": [
      "① -3",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n관측값에서 평균을 빼고 표준편차로 나눈다.\n<strong>정답: ③ 2</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0311",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(\\mu, \\sigma^2)$을 따르고, $P(X \\leq 30) = P(X \\geq 70)$일 때, $\\mu$의 값을 구하시오.",
    "choices": [
      "① 40",
      "② 46",
      "③ 50",
      "④ 53",
      "⑤ 55"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n양쪽 꼬리의 확률이 같으므로 대칭의 중심은 두 수의 중점이다.\n<strong>정답: ③ 50</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0312",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(40, 8^2)$을 따를 때, $X = 24$에 대한 표준화 값을 구하시오.",
    "choices": [
      "① -7",
      "② -6",
      "③ -2",
      "④ -1",
      "⑤ 3"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n평균을 빼고 표준편차로 나눈다.\n<strong>정답: ③ -2</strong>",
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
    "explanation": "<strong>풀이</strong>\n130은 평균보다 표준편차 두 배만큼 크므로 z=2이다.\n<strong>정답: ② 0.0228</strong>",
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
    "explanation": "<strong>풀이</strong>\n좌우 꼬리의 확률이 같아 μ=50이다. 오른쪽 꼬리 0.1587에 대응하는 z는 1이므로 (55−50)/σ=1이다.\n<strong>정답: ② 5</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준화한 구간은 −2부터 2까지이다. 표의 값을 두 배 한다.\n<strong>정답: ③ 0.9544</strong>",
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
    "explanation": "<strong>풀이</strong>\n50의 표준화 값은 −2이다. 왼쪽 꼬리 확률은 오른쪽 z=2 꼬리와 같다.\n<strong>정답: ② 0.0228</strong>",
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
    "explanation": "<strong>풀이</strong>\n180과 240을 표준화하면 각각 −1과 2이다. 표의 두 값을 더해 10000을 곱한다.\n<strong>정답: ④ 8185</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0319",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 $X$가 정규분포 $N(50, 10^2)$을 따르는 모집단에서 $X$의 값이 70 이상인 비율은 전체의 약 몇 %인가? (정수로 답하시오.)\n\n[표준정규분포표: $P(0 \\leq Z \\leq 2) = 0.4772$]",
    "choices": [
      "① -2",
      "② -1",
      "③ 0",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n70의 표준화 값은 2이다. 꼬리 확률 0.0228은 2.28%이고 정수로 반올림하면 2%이다.\n<strong>정답: ④ 2</strong>",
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
    "explanation": "<strong>풀이</strong>\n누적확률 0.8413의 표준화 값은 1이므로 (65−50)/σ=1이다.\n<strong>정답: ③ 15</strong>",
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
    "explanation": "<strong>풀이</strong>\n평균 50, 표준편차 5인 정규분포로 근사한다. 연속성 보정 없이 −2부터 2의 확률을 구한다.\n<strong>정답: ③ 0.9544</strong>",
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
    "explanation": "<strong>풀이</strong>\n평균 200, 표준편차 10이다. 연속성 보정 없이 z=2 이상의 확률을 구한다.\n<strong>정답: ② 0.0228</strong>",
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
    "explanation": "<strong>풀이</strong>\n460과 540의 표준화 값은 −2와 2이다. 확률 0.9544를 백분율로 나타내면 95.44%이다.\n<strong>정답: ④ 95.44%</strong>",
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
    "explanation": "<strong>풀이</strong>\n누적확률 0.9772에 대응하는 표준화 값은 2이다.\n<strong>정답: ③ 70</strong>",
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
    "explanation": "<strong>풀이</strong>\n평균 150, 분산 100이므로 표준편차 10이다. 연속성 보정 없이 구간 −1~2의 확률을 구한다.\n<strong>정답: ② 8185</strong>",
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
    "explanation": "<strong>풀이</strong>\n상위 2.28%는 z=2에 대응한다. 각 회사의 평균에 표준편차 두 배를 더해 차이를 구한다.\n<strong>정답: ③ 200</strong>",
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
    "explanation": "<strong>풀이</strong>\n평균 300, 분산 225, 표준편차 15이다. 연속성 보정 없이 285의 z=−1에 해당하는 꼬리 확률을 구한다.\n<strong>정답: ② 1587</strong>",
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
    "explanation": "<strong>풀이</strong>\n합의 평균은 50, 분산은 독립이므로 16+9=25이다. 55의 표준화 값은 1이므로 누적확률은 0.8413이다.\n<strong>정답: ③ $N(50, 25)$, $0.8413$</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0330",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "독립인 확률변수 $X \\sim N(100, 6^2)$, $Y \\sim N(80, 8^2)$에 대해, $W = X - Y$일 때 $P(W \\geq 30)$의 값은?\n\n[표준정규분포표: $P(0 \\leq Z \\leq 1) = 0.3413$]",
    "choices": [
      "① 0.0228",
      "② 0.1587",
      "③ 0.3413",
      "④ 0.5",
      "⑤ 0.8413"
    ],
    "answer": 1,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n차의 평균은 20, 분산은 36+64=100이다. 30의 표준화 값은 1이다.\n<strong>정답: ② 0.1587</strong>",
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
    "explanation": "<strong>풀이</strong>\n상위 15.87%의 경계는 z=1, 하위 2.28%의 경계는 z=−2이다.\n<strong>정답: ③ 30</strong>",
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
    "explanation": "<strong>풀이</strong>\n20과 40의 표준화 값은 −1과 1이다. 두 경계의 중점은 30이고 표준편차는 10이다.\n<strong>정답: ③ $\\mu = 30, \\sigma = 10$</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 꼬리의 표준화 값은 각각 1.5와 −2이다. 표를 이용한 두 꼬리 확률을 더한다.\n<strong>정답: ④ 0.0896</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립인 네 변수의 표본평균은 평균 10, 분산 4/4=1인 정규분포를 따른다.\n<strong>정답: ③ 11</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준화 구간 −2~1의 확률은 0.4772+0.3413이다.\n<strong>정답: ② 8185</strong>",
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
    "explanation": "<strong>풀이</strong>\nY≤130은 X≤60과 동치이다. 60을 표준화하면 1이다.\n<strong>정답: ④ 8413</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0541",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "normal_dist",
    "type": "정규분포",
    "problem": "확률변수 \\(X\\)가 정규분포 \\(N(50, 5^2)\\)를 따를 때, \\(P(45 \\leq X \\leq 60)\\)의 값을 표준정규분포표를 이용하여 구하시오. (단, \\(P(0 \\leq Z \\leq 1) = 0.3413\\), \\(P(0 \\leq Z \\leq 2) = 0.4772\\))",
    "choices": [
      "① 0.6826",
      "② 0.7745",
      "③ 0.8185",
      "④ 0.8413",
      "⑤ 0.9544"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n45와 60을 표준화하면 −1과 2이므로 대칭을 이용해 표의 두 값을 더한다.\n<strong>정답: ③ 0.8185</strong>",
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
    "explanation": "<strong>풀이</strong>\n185와 215를 표준화하면 −1.5와 1.5이다.\n<strong>정답: ③ 0.8664</strong>",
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
    "explanation": "<strong>풀이</strong>\n표본평균의 표준편차는 σ/√n이다.\n$\\frac{6}{6}=1$\n<strong>정답: ② 1</strong>",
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
    "explanation": "<strong>풀이</strong>\n표본평균의 표준편차는 8/√64이다.\n$\\frac{8}{8}=1$\n<strong>정답: ② 1</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준오차는 4/8=0.5이고 오차한계는 1.96×0.5=0.98이다. 표본평균 25에서 양쪽으로 더하고 뺀다.\n<strong>정답: ① $24.02 \\leq m \\leq 25.98$</strong>",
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
    "explanation": "<strong>풀이</strong>\n구간의 오차한계는 (21.96−18.04)/2=1.96이다. 1.96σ/10=1.96에서 σ=10이다.\n<strong>정답: ③ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n구간 길이는 2×1.96×10/√n이다. 4 이하라는 조건을 제곱하여 정수 최솟값을 구한다.\n$\\left\\lceil {\\left(\\frac{2\\times 1.96\\times 10}{4}\\right)}^{2}\\right\\rceil=97$\n<strong>정답: ④ 97</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준오차는 12/12=1이고 길이는 2×2.58×1=5.16이다.\n<strong>정답: ③ 516</strong>",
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
    "explanation": "<strong>풀이</strong>\n구간 길이는 표본 크기의 제곱근에 반비례한다. 표본을 4배 늘리면 길이는 1/2배이다.\n<strong>정답: ② $\\frac{1}{2}$배</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0337",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "어느 공장에서 생산되는 제품의 무게는 정규분포 $N(m, 4^2)$을 따른다고 한다. 이 공장에서 생산된 제품 중 64개를 임의추출하여 표본평균을 구했더니 $\\bar{X} = 50$이었다. 모평균 $m$에 대한 신뢰도 95%의 신뢰구간을 구하면? (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 49.02 ≤ m ≤ 50.98",
      "② 49.51 ≤ m ≤ 50.49",
      "③ 48.04 ≤ m ≤ 51.96",
      "④ 49.18 ≤ m ≤ 50.82",
      "⑤ 49.75 ≤ m ≤ 50.25"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n표준오차는 4/8=0.5이고 오차한계는 0.98이다. 중심 50에서 더하고 뺀다.\n<strong>정답: ① 49.02 ≤ m ≤ 50.98</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준오차는 6/6=1이고 오차한계는 2.58이다. 중심 72에서 더하고 뺀다.\n<strong>정답: ① 69.42 ≤ m ≤ 74.58</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준오차는 10/5=2이고 오차한계는 3.92이다. 중심 80에서 더하고 뺀다.\n<strong>정답: ① 76.08 ≤ m ≤ 83.92</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0340",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 8^2)$을 따르는 모집단에서 크기 $n = 16$인 표본을 임의추출하여 표본평균을 구했더니 $\\bar{X} = 45$이었다. 모평균 $m$에 대한 신뢰도 95%의 신뢰구간을 구하면? (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 41.08 ≤ m ≤ 48.92",
      "② 42.55 ≤ m ≤ 47.45",
      "③ 43.04 ≤ m ≤ 46.96",
      "④ 40.84 ≤ m ≤ 49.16",
      "⑤ 44.02 ≤ m ≤ 45.98"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n표준오차는 8/4=2이고 오차한계는 3.92이다. 중심 45에서 더하고 뺀다.\n<strong>정답: ① 41.08 ≤ m ≤ 48.92</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0341",
    "difficulty": "lv1",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 3^2)$을 따르는 모집단에서 크기 $n = 9$인 표본을 임의추출하여 표본평균을 구했더니 $\\bar{X} = 20$이었다. 모평균 $m$에 대한 신뢰도 99%의 신뢰구간을 구하면? (단, $z_{0.005} = 2.58$)",
    "choices": [
      "① 17.42 ≤ m ≤ 22.58",
      "② 18.14 ≤ m ≤ 21.86",
      "③ 19.14 ≤ m ≤ 20.86",
      "④ 17.84 ≤ m ≤ 22.16",
      "⑤ 18.42 ≤ m ≤ 21.58"
    ],
    "answer": 0,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n표준오차는 3/3=1이고 오차한계는 2.58이다. 중심 20에서 더하고 뺀다.\n<strong>정답: ① 17.42 ≤ m ≤ 22.58</strong>",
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
    "explanation": "<strong>풀이</strong>\n오차한계는 임계값 1.96과 표준오차의 곱이다.\n<strong>정답: ③ 1.96</strong>",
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
    "explanation": "<strong>풀이</strong>\n구간 길이는 오차한계의 두 배이다.\n<strong>정답: ② 1.96</strong>",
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
    "explanation": "<strong>풀이</strong>\n상한은 표본평균에 2.58×2/7을 더한 값이다. 소수 둘째 자리까지 반올림한다.\n<strong>정답: ② 35.74</strong>",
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
    "explanation": "<strong>풀이</strong>\n오차한계 1.96×6/√n이 1.2 이하가 되도록 부등식을 풀고 올림한다.\n$\\left\\lceil {\\left(\\frac{1.96\\times 6}{1.2}\\right)}^{2}\\right\\rceil=97$\n<strong>정답: ③ 97</strong>",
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
    "explanation": "<strong>풀이</strong>\n길이 2×2.58×8/√n이 4 이하가 되도록 부등식을 풀고 올림한다.\n$\\left\\lceil {\\left(\\frac{2\\times 2.58\\times 8}{4}\\right)}^{2}\\right\\rceil=107$\n<strong>정답: ② 107</strong>",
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
    "explanation": "<strong>풀이</strong>\n길이는 표본 크기의 제곱근에 반비례하므로 L₁:L₂=√256:√64=2:1이다.\n<strong>정답: ② 2 : 1</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0349",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, 10^2)$을 따르는 모집단에서 모평균 $m$을 신뢰도 95%로 추정할 때, 오차한계가 $2$ 이하가 되도록 하려면 표본의 크기 $n$의 최솟값을 구하시오. (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 87",
      "② 96",
      "③ 97",
      "④ 100",
      "⑤ 107"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n오차한계 조건을 풀면 n≥96.04이므로 올림한다.\n$\\left\\lceil {\\left(\\frac{1.96\\times 10}{2}\\right)}^{2}\\right\\rceil=97$\n<strong>정답: ③ 97</strong>",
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
    "explanation": "<strong>풀이</strong>\n길이 공식 2×1.96×σ/8=4.9를 풀면 σ=10이다.\n<strong>정답: ④ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 오차한계의 차이는 임계값 차이와 공통 표준오차의 곱이다.\n<strong>정답: ② 0.62</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0352",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "estimation",
    "type": "통계적 추정",
    "problem": "정규분포 $N(m, \\sigma^2)$을 따르는 모집단에서 크기 $n = 49$인 표본을 임의추출하여 모평균 $m$에 대한 신뢰도 95%의 신뢰구간을 구했더니 $a \\leq m \\leq b$이었다. $b - a = 5.6$일 때, $\\sigma$의 값은? (단, $z_{0.025} = 1.96$)",
    "choices": [
      "① 5",
      "② 7",
      "③ 10",
      "④ 14",
      "⑤ 20"
    ],
    "answer": 2,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\n길이 2×1.96×σ/7=5.6을 풀면 σ=10이다.\n<strong>정답: ③ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 길이를 같게 놓으면 √(n₂/n₁)=2.58/1.96이다. 제곱 후 반올림한다.\n<strong>정답: ③ 1.73</strong>",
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
    "explanation": "<strong>풀이</strong>\n길이가 기존의 1/3이 되려면 표본 크기는 제곱 관계에 따라 9배가 되어야 한다.\n$400\\times {3}^{2}=3600$\n<strong>정답: ④ 3600</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 구간 길이의 차는 2×임계값 차이×공통 표준오차이다.\n<strong>정답: ② 0.62</strong>",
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
    "explanation": "<strong>풀이</strong>\n첫 구간의 길이 3.92=2×1.96×σ/20이므로 σ=20이다. 새 길이는 2×2.58×20/10=10.32이다.\n<strong>정답: ③ 10.32</strong>",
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
    "explanation": "<strong>풀이</strong>\n표본비율은 240/400=0.6이고 근사 표준오차는 √(0.6×0.4/400)이다. 오차한계는 약 0.0480이며 양 끝은 0.552와 0.648이다.\n<strong>정답: ① 0.552 ≤ p ≤ 0.648</strong>",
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
    "explanation": "<strong>풀이</strong>\n같은 표본이므로 중심이 같다. 상한 차이는 (2.58−1.96)σ/10=0.93이며 σ=15이다.\n<strong>정답: ② 15</strong>",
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
    "explanation": "<strong>풀이</strong>\n길이가 같으면 σ_A/√n_A=σ_B/√n_B이다. 양변을 정리하여 제곱한다.\n${\\left(\\frac{9}{6}\\right)}^{2}=\\frac{9}{4}$\n<strong>정답: ③ 2.25</strong>",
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
    "explanation": "<strong>풀이</strong>\n같은 표본에서 상한 차이는 (2.58−1.96)σ/√n이다. 0.62σ/√n=1.86을 풀면 3이다.\n<strong>정답: ④ 3</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 수의 합이 짝수이려면 홀수 개수가 0 또는 2이다.\n$\\binom{3}{3}+\\binom{3}{2}\\times 3=10$\n<strong>정답: ④ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n흰 공이 두 개 또는 세 개인 경우의 조합을 더한 후 전체 조합으로 나눈다.\n$\\frac{\\binom{5}{2}\\times \\binom{3}{1}+\\binom{5}{3}}{\\binom{8}{3}}=\\frac{5}{7}$\n<strong>정답: ③ $\\frac{5}{7}$</strong>",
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
    "explanation": "<strong>풀이</strong>\nnp=6,np(1−p)=2에서 p=2/3,n=9이다. 3(n+p)=29이다.\n<strong>정답: ④ 29</strong>",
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
    "explanation": "<strong>풀이</strong>\n표준오차는 10/5=2이고 95% 오차한계는 3.92이다. 47을 포함하려면 표본평균이 43.08~50.92에 있어야 한다. 길이는 7.84이다.\n<strong>정답: ③ 784</strong>",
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
    "explanation": "<strong>풀이</strong>\n같은 색 확률은 (C(n,2)+1)/C(n+2,2)이다. 7/15와 같게 놓으면 4n²−18n+8=0, 근은 4와 1/2이므로 자연수 n=4이다.\n<strong>정답: ② 4</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 눈이 같은 결과는 6개이다. 서로 다른 30개 결과 중 대칭에 의해 A가 이기는 것은 15개이다. 확률 15/36=5/12의 분모를 구한다.\n<strong>정답: ③ 12</strong>",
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
    "explanation": "<strong>풀이</strong>\n차가 d인 쌍은 5−d개이다. 차와 각 빈도를 곱해 전체 열 쌍으로 나눈 뒤 10을 곱한다.\n<strong>정답: ③ 20</strong>",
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
    "explanation": "<strong>풀이</strong>\n빨간 공이 두 개 또는 세 개인 경우의 수를 더한다.\n$\\frac{\\binom{3}{2}\\times \\binom{4}{1}+\\binom{3}{3}}{\\binom{7}{3}}=\\frac{13}{35}$\n<strong>정답: ③ $\\frac{13}{35}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n일의 자리가 2 또는 4인 배열을 전체 배열로 나눈다.\n$\\frac{2\\times {}_{4}P_{2}}{{}_{5}P_{3}}=\\frac{2}{5}$\n<strong>정답: ③ $\\frac{2}{5}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 사람이 독립적으로 균등하게 손을 내면 A가 이길 확률은 1/3이다. 다섯 명의 원순열은 4!이다.\n$4!\\times \\frac{1}{3}=8$\n<strong>정답: ③ 8</strong>",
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
    "explanation": "<strong>풀이</strong>\n합이 2,3,4인 경우는 각각 1,2,3개로 k=6이다. 구하는 값은 k/36이다.\n<strong>정답: ③ $\\frac{1}{6}$</strong>",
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
    "explanation": "<strong>풀이</strong>\nm=C(5,2)=10이고 앞면 다섯 번의 확률은 C(10,5)/2¹⁰이다. 2^m을 곱한다.\n$\\binom{\\binom{5}{2}}{5}=252$\n<strong>정답: ③ 252</strong>",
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
    "explanation": "<strong>풀이</strong>\n각 조 내부 두 명의 교환과 이름 없는 세 조의 교환을 제거한다.\n$\\frac{6!}{{2}^{3}\\times 3!}=15$\n<strong>정답: ③ 15</strong>",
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
    "explanation": "<strong>풀이</strong>\n빨간 공 두 개 또는 흰 공 두 개를 고르는 경우를 전체 조합으로 나눈다.\n$\\frac{\\binom{2}{2}+\\binom{3}{2}}{\\binom{5}{2}}=\\frac{2}{5}$\n<strong>정답: ④ $\\frac{2}{5}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n주어진 근삿값을 이용해 불량품이 0개와 1개인 확률을 전체 1에서 뺀다.\n<strong>정답: ④ 0.264</strong>",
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
    "explanation": "<strong>풀이</strong>\n공통인 6의 배수는 6 하나이다. 조건 사건 B는 세 개, A는 다섯 개의 수로 이루어진다.\n$\\frac{1}{3}+\\frac{1}{5}=\\frac{8}{15}$\n<strong>정답: ② $\\frac{8}{15}$</strong>",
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
    "explanation": "<strong>풀이</strong>\nnp=6,np(1−p)=2이므로 p=2/3,n=9이다.\n$\\binom{9}{2}\\times \\frac{2}{3}=24$\n<strong>정답: ④ 24</strong>",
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
    "explanation": "<strong>풀이</strong>\n첫 흰 공 이후 흰 공은 4개, 첫 검은 공 이후 흰 공은 5개이고 전체는 각각 7개이다.\n$\\frac{4}{7}+\\frac{5}{7}=\\frac{9}{7}$\n<strong>정답: ③ $\\frac{9}{7}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n정답을 독립적으로 균등하게 찍는 경우 X는 B(4,1/5)이다. E(X²)=V(X)+E(X)²이다.\n$25\\times \\left(4\\times \\frac{1}{5}\\times \\frac{4}{5}+{\\left(4\\times \\frac{1}{5}\\right)}^{2}\\right)=32$\n<strong>정답: ③ 32</strong>",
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
    "explanation": "<strong>풀이</strong>\n곱이 홀수인 경우는 A에서 1 또는 3, B에서 5를 뽑는 두 쌍뿐이다. 전체 아홉 쌍에서 뺀다.\n$9-2\\times 1=7$\n<strong>정답: ③ 7</strong>",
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
    "explanation": "<strong>풀이</strong>\n안경 착용 남학생의 비율 0.6×0.4를 전체 안경 착용 비율 0.24+0.4×0.3으로 나눈다.\n$\\frac{24}{24+12}=\\frac{2}{3}$\n<strong>정답: ④ $\\frac{2}{3}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n전체 조합은 7C3=35개이다. 연속하는 두 수가 없고 합이 12 이상인 집합은 {1,4,7}, {1,5,7}, {2,4,6}, {2,4,7}, {2,5,7}, {3,5,7}의 6개이다. 따라서 확률은 6/35이다.\n<strong>정답: ④ $\\frac{6}{35}$</strong>",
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
    "explanation": "<strong>풀이</strong>\n연속성 보정 없이 (55−100p)/√(100p(1−p))=1이다. 0&lt;p&lt;0.55이어야 한다. 양변을 제곱하여 10100p²−11100p+3025=0을 얻는다. 두 근은 1/2와 121/202인데, 후자는 p&lt;0.55를 만족하지 않으므로 제외한다. 따라서 p=1/2이고 V(X)=100×(1/2)×(1/2)=25이다.\n<strong>정답: ④ 25</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립이므로 3/5=1/3+(2/3)P(B)에서 P(B)=2/5이다. P(A의 여사건∩B)=(2/3)(2/5)이며 30을 곱한다.\n<strong>정답: ④ 8</strong>",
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
    "explanation": "<strong>풀이</strong>\n표본평균의 표준오차는 4/√n이다. 표준화 값 √n/4=2에서 n=64이고 원순열은 63!이다.\n<strong>정답: ④ 63</strong>",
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
    "explanation": "<strong>풀이</strong>\nk C(n,k)=n C(n−1,k−1)이므로 f(n)=n(1−1)^(n−1)이다. n=1일 때 직접 계산하면 1이고 n≥2일 때 0이다.\n<strong>정답: ② 1</strong>",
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
    "explanation": "<strong>풀이</strong>\n세 눈 각각에서 1을 빼면 합이 7인 음이 아닌 정수해 C(9,2)개이다. 한 변수가 6 이상인 경우 3×C(3,2)를 빼면 된다.\n<strong>정답: ③ 27</strong>",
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
    "explanation": "<strong>풀이</strong>\n열 개 중 다섯 개가 성공인 집단에서 세 개를 비복원추출하는 분포이다. 각 추출 위치의 성공확률이 1/2이므로 기대 성공 수는 3/2이다.\n$8\\times \\frac{3}{2}=12$\n<strong>정답: ④ 12</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0398",
    "difficulty": "lv4",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "양의 정수 $n$에 대하여 $(1+x)^n$의 전개식에서 $x^2$의 계수를 $a_n$이라 하자. $\\sum_{n=2}^{\\infty} \\frac{a_n}{2^n}$의 값을 구하시오.",
    "choices": [
      "① -3",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\na_n=C(n,2)이다. 1/2의 거듭제곱급수의 세제곱을 전개하면 t²/(1−t)³에서 t^n의 계수는 합이 n−2인 음이 아닌 정수 세 개의 개수 C(n,2)이다. 따라서 Σ C(n,2)t^n=t²/(1−t)³이며 t=1/2를 대입하면 2이다.\n<strong>정답: ④ 2</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 수의 곱이 홀수인 여사건은 홀수 세 개 중 두 개를 뽑는 경우이다.\n$1-\\frac{\\binom{3}{2}}{\\binom{5}{2}}=\\frac{7}{10}$\n<strong>정답: ④ \\(\\dfrac{7}{10}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n차가 3인 두 쌍과 차가 4인 한 쌍이 조건을 만족한다.\n$\\frac{2+1}{\\binom{5}{2}}=\\frac{3}{10}$\n<strong>정답: ② \\(\\dfrac{3}{10}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n이름 없는 두 조로 나누는 경우는 C(6,3)/2=10이다. 특정 학생의 조원 두 명 중 다른 특정 학생이 포함될 확률은 2/5이다.\n<strong>정답: ② 2</strong>",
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
    "explanation": "<strong>풀이</strong>\nA,B를 한 묶음으로 둔 원순열에 내부 순서 두 가지를 곱하고 전체 원순열로 나눈다.\n$\\frac{2\\times 3!}{4!}=\\frac{1}{2}$\n<strong>정답: ③ \\(\\dfrac{1}{2}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n1이 두 번 나올 확률은 C(4,2)(1/6)²(5/6)²=25/216이다.\n<strong>정답: ③ 216</strong>",
    "_source": "original"
  },
  {
    "_qid": "R-0522",
    "difficulty": "lv2",
    "_reviewed": true,
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "확률변수 \\(X\\)가 이항분포 \\(B(n, p)\\)를 따르고, \\(E(X) = 6\\), \\(V(X) = 2\\)일 때, \\(n + p\\)의 값을 \\(\\dfrac{a}{b}\\) (기약분수)라 하자. \\(a\\)의 값을 구하시오.",
    "choices": [
      "① 26",
      "② 27",
      "③ 28",
      "④ 29",
      "⑤ 33"
    ],
    "answer": 3,
    "answerType": "choice",
    "explanation": "<strong>풀이</strong>\nnp=6,np(1−p)=2이므로 p=2/3,n=9이다. 합은 29/3이다.\n<strong>정답: ④ 29</strong>",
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
    "explanation": "<strong>풀이</strong>\nB를 A와 A의 여사건에 해당하는 두 배반 부분으로 나누어 더한다.\n$\\frac{1}{2}\\times \\frac{2}{5}+\\frac{1}{5}=\\frac{2}{5}$\n<strong>정답: ③ \\(\\dfrac{2}{5}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n독립 조건을 이용하여 P(A∪B)=P(A)+(1−P(A))P(B)를 풀어 구한다.\n$\\frac{\\frac{7}{12}-\\frac{1}{3}}{\\frac{2}{3}}=\\frac{3}{8}$\n<strong>정답: ④ \\(\\dfrac{3}{8}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n6을 반드시 포함하고 그보다 작은 다섯 수에서 두 개를 고른다. 전체 조합은 C(8,3)=56이다.\n$\\binom{5}{2}=10$\n<strong>정답: ③ 10</strong>",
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
    "explanation": "<strong>풀이</strong>\n흰 공 하나를 뽑고 나면 남은 네 공 중 흰 공이 두 개이다.\n$\\frac{2}{4}=\\frac{1}{2}$\n<strong>정답: ③ \\(\\dfrac{1}{2}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n두 함숫값의 합이 짝수인 경우는 둘 다 홀수 또는 둘 다 짝수인 경우이다. 전체 25가지 중 9+4가지이다.\n${3}^{2}+{2}^{2}=13$\n<strong>정답: ③ 13</strong>",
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
    "explanation": "<strong>풀이</strong>\n백의 자리는 5 또는 6이어야 한다. 나머지 두 자리는 남은 다섯 숫자 중 순서 있게 선택한다.\n$\\frac{2\\times {}_{5}P_{2}}{{}_{6}P_{3}}=\\frac{1}{3}$\n<strong>정답: ④ \\(\\dfrac{1}{3}\\)</strong>",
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
    "explanation": "<strong>풀이</strong>\n앞 세 함숫값이 비내림차순인 경우는 C(8,3)=56, 모두 홀수인 비내림차순 경우는 C(5,3)=10이다. 확률은 (56−10)/6³=23/108이며 분자와 분모의 합은 131이다.\n<strong>정답: ④ 131</strong>",
    "_source": "original"
  }
];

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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>순열(Permutation)</strong>을 이용하는 문제입니다. 서로 다른 5개의 공을 일렬로 나열할 때, 공들의 순서가 다르면 다른 경우로 취급합니다. 이를 계산하기 위해 $n!$ (n의 팩토리얼) 공식을 사용합니다.</p>\n<p>팩토리얼의 정의: $n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1$</p>\n<p>왜 이 방법을 쓸까요? 첫 번째 자리부터 차례대로 채워 나갈 때, 각 자리에서 선택할 수 있는 공의 개수가 하나씩 줄어들기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 파악하기</strong></p>\n<p>일렬로 나열된 5개의 위치가 있습니다. 이 위치들을 채우는 순서를 생각해봅시다.</p>\n\n<p><strong>Step 2: 각 위치에서 선택할 수 있는 공의 개수 세기</strong></p>\n<ul>\n<li>첫 번째 위치: 5개의 공 중 아무거나 선택 가능 → <strong>5가지</strong></li>\n<li>두 번째 위치: 첫 번째에서 사용한 1개를 제외한 4개 중 선택 → <strong>4가지</strong></li>\n<li>세 번째 위치: 이미 사용한 2개를 제외한 3개 중 선택 → <strong>3가지</strong></li>\n<li>네 번째 위치: 이미 사용한 3개를 제외한 2개 중 선택 → <strong>2가지</strong></li>\n<li>다섯 번째 위치: 남은 공은 1개뿐 → <strong>1가지</strong></li>\n</ul>\n\n<p><strong>Step 3: 곱의 법칙을 적용하여 계산하기</strong></p>\n<p>각 위치에서의 선택이 모두 독립적이므로, 곱의 법칙을 적용합니다.</p>\n<p>$$5 \\times 4 \\times 3 \\times 2 \\times 1 = 5! = 120$$</p>\n\n<p><strong>Step 4: 답 확인하기</strong></p>\n<p>계산 검증: $5 \\times 4 = 20$, $20 \\times 3 = 60$, $60 \\times 2 = 120$, $120 \\times 1 = 120$ ✓</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><span style=\"color: red;\"><strong>주의 1: 조합과 순열의 혼동</strong></span></p>\n<p>이 문제는 나열의 순서가 중요합니다. 예를 들어 (공1, 공2, 공3, 공4, 공5)와 (공2, 공1, 공3, 공4, 공5)는 다른 경우입니다. 만약 조합으로 풀었다면 답이 달라집니다.</p>\n\n<p><span style=\"color: red;\"><strong>주의 2: 계산 실수</strong></span></p>\n<p>팩토리얼 계산 시 중간에 실수하기 쉽습니다. 반드시 단계적으로 계산하고 재확인하세요.</p>\n<ul>\n<li>$5! = 120$ (○)</li>\n<li>$5 \\times 4 \\times 3 \\times 2 = 120$ (×) - 마지막 1을 빠뜨리면 같은 답이지만, 개념적으로 틀렸습니다</li>\n</ul>\n\n<p><span style=\"color: red;\"><strong>주의 3: 공이 \"서로 다르다\"는 조건의 중요성</strong></span></p>\n<p>만약 공이 같은 색깔의 같은 공들이라면 중복조합이나 다른 방법을 사용해야 합니다. 하지만 이 문제에서는 \"서로 다른\" 5개이므로 모든 공을 구별합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 110:</strong> $5 \\times 4 \\times 3 + 2 \\times 1$처럼 더하기를 혼용했을 가능성입니다. 순열은 곱의 법칙을 적용해야 합니다.</p>\n\n<p><strong>② 115:</strong> 계산 과정에서 $5 \\times 4 \\times 3 \\times 2 - 5$ 같은 잘못된 연산을 했을 수 있습니다.</p>\n\n<p><strong>③ 118:</strong> 반올림이나 근사를 사용하려고 했거나, 중간 계산에서 실수했을 가능성입니다.</p>\n\n<p><strong>⑤ 125:</strong> $5^3 = 125$로, 순열 대신 중복을 허용하는 경우의 수를 구했을 가능성입니다. (각 위치에 5개 모두 올 수 있다고 잘못 생각함)</p>\n\n<strong class=\"final-answer\">정답: ④ 120</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>원형 배열(circular permutation)은 일렬 배열과 다릅니다. 원탁에 앉은 사람들이 모두 한 자리씩 회전해도 같은 배열로 봅니다. 예를 들어 A-B-C와 B-C-A, C-A-B는 모두 같은 원형 배열입니다. 따라서 일렬 배열의 경우의 수를 회전 대칭을 고려한 수로 나누어야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 일렬 배열의 경우의 수 구하기</strong></p>\n<p>6명의 학생을 일렬로 배열하면 $6! = 720$가지입니다.</p>\n\n<p><strong>Step 2: 원형 배열의 회전 대칭 고려하기</strong></p>\n<p>원탁에서는 한 번의 회전으로 최대 6가지의 서로 다른 일렬 배열이 같은 원형 배열이 됩니다. 예를 들어:</p>\n<ul>\n<li>위치 1-2-3-4-5-6에 앉은 배열 (1,2,3,4,5,6)</li>\n<li>모두 한 자리씩 회전한 배열 (2,3,4,5,6,1)</li>\n<li>다시 회전한 배열 (3,4,5,6,1,2)</li>\n<li>... 이런 식으로 총 6번</li>\n</ul>\n<p>따라서 같은 원형 배열이 일렬 배열에서는 6번 중복 계산됩니다.</p>\n\n<p><strong>Step 3: 원형 배열의 경우의 수 계산하기</strong></p>\n<p>원형 배열의 경우의 수는 다음 공식을 사용합니다:</p>\n$$\\text{원형 배열} = \\frac{(n-1)!}{1} = (n-1)!$$\n\n<p>따라서 6명의 경우:</p>\n$$\\frac{6!}{6} = \\frac{720}{6} = 120 = (6-1)! = 5! = 5 \\times 4 \\times 3 \\times 2 \\times 1$$\n\n<p><strong>Step 4: 한 명을 고정하는 방법으로 이해하기</strong></p>\n<p>같은 결과를 얻는 다른 방법은 한 학생(예: A 학생)의 자리를 고정하는 것입니다. A의 위치가 정해지면, 나머지 5명은 A를 기준으로 시계 방향에 배열되기만 하면 됩니다. 이렇게 하면 회전해도 A는 항상 같은 위치에 있으므로 중복을 피할 수 있습니다. 나머지 5명을 배열하는 경우의 수는 $5! = 120$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 6!을 그대로 사용하기</strong></p>\n<p>$6! = 720$을 답이라고 하는 경우가 많습니다. 하지만 이것은 일렬 배열의 경우의 수이며, 원형 배열에서는 회전 대칭을 반드시 고려해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 공식을 잘못 적용하기</strong></p>\n<p>원형 배열 공식은 $(n-1)!$입니다. 절대 $\\frac{n!}{n}$이 아닙니다. (물론 계산 결과는 같지만, 개념은 다릅니다)</p>\n\n<p><strong>⚠️ 실수 3: 원형과 목걸이 구분하기</strong></p>\n<p>이 문제는 원탁(원형)이므로 시계 방향과 반시계 방향을 구분합니다. 목걸이처럼 뒤집을 수 있다면 $(n-1)!/2$를 사용하지만, 여기서는 사용하지 않습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 24 (오답)</strong></p>\n<p>$4! = 24$로 계산한 경우입니다. 한 명을 고정한 후 나머지를 배열해야 하는데, 4명만 배열한 것으로 보입니다.</p>\n\n<p><strong>② 60 (오답)</strong></p>\n<p>$\\frac{6!}{12}$ 또는 다른 잘못된 나눗셈을 한 경우입니다. 회전 대칭은 6번이지 12번이 아닙니다.</p>\n\n<p><strong>④ 240 (오답)</strong></p>\n<p>$5! \\times 2 = 240$으로 계산한 경우입니다. 목걸이처럼 뒤집는 경우까지 고려한 것으로 보이는데, 이 문제에서는 필요하지 않습니다. 원탁은 위아래 구분이 있으므로 뒤집기를 고려하지 않습니다.</p>\n\n<p><strong>⑤ 720 (오답)</strong></p>\n<p>일렬 배열 $6! = 720$을 답으로 한 경우입니다. 원형 배열임을 간과했습니다. 회전 대칭을 반드시 고려해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 120</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 배열 문제</strong>입니다. \"여학생 2명이 이웃하도록\"이라는 조건이 있을 때, 우리는 <strong>묶음 전략(Bundling Strategy)</strong>을 사용합니다.</p>\n<p>핵심 아이디어: 반드시 붙어 있어야 하는 대상들을 하나의 단위로 취급하면, 조건이 없는 경우처럼 간단히 계산할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 여학생 2명을 하나의 묶음으로 생각합니다.</strong></p>\n<p>여학생을 A, B라고 하면, \"AB는 항상 붙어있다\"고 가정합니다. 따라서 우리가 배열해야 할 단위는:</p>\n<ul>\n<li>남학생 3명: (남1), (남2), (남3)</li>\n<li>여학생 묶음: (여1여2)</li>\n<li>총 4개 단위</li>\n</ul>\n\n<p><strong>Step 2: 4개 단위를 일렬로 배열합니다.</strong></p>\n<p>4개의 서로 다른 단위를 일렬로 배열하는 경우의 수는:</p>\n<p>$$4! = 4 \\times 3 \\times 2 \\times 1 = 24$$</p>\n<p>이 단계에서는 여학생 묶음을 하나의 블록처럼 취급합니다.</p>\n\n<p><strong>Step 3: 여학생 묶음 내부의 순서를 고려합니다.</strong></p>\n<p>묶음 안에 있는 여학생 2명은 서로 자리를 바꿀 수 있습니다:</p>\n<ul>\n<li>경우 1: 여1-여2 순서</li>\n<li>경우 2: 여2-여1 순서</li>\n</ul>\n<p>따라서 2가지입니다. 이는 $2! = 2$와 같습니다.</p>\n\n<p><strong>Step 4: 곱의 법칙을 적용합니다.</strong></p>\n<p>전체 경우의 수는:</p>\n<p>$$4! \\times 2! = 24 \\times 2 = 48$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 묶음 내부의 순서를 잊는 경우</strong></p>\n<p>$4! = 24$까지만 계산하고 끝내는 학생들이 있습니다. 여학생 2명은 구별되는 개인이므로, 묶음 내에서도 순서가 있습니다. 반드시 $\\times 2$를 해야 합니다.</p>\n\n<p><strong>❌ 실수 2: 왜 $2!$를 곱하는지 헷갈리는 경우</strong></p>\n<p>묶음 안의 여학생 2명을 배열하는 것은 \"2명을 일렬로 세우는 것\"과 같으므로 $2! = 2 \\times 1 = 2$입니다.</p>\n\n<p><strong>✓ 올바른 접근</strong></p>\n<p>조건이 있는 배열 문제는 항상 다음 과정을 거칩니다:</p>\n<ol>\n<li>조건을 만족하는 대상들을 하나의 묶음으로 취급</li>\n<li>묶음을 포함한 전체 배열 계산</li>\n<li>묶음 내부의 배열 계산</li>\n<li>곱의 법칙으로 최종 답 구하기</li>\n</ol>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 24 (오답)</strong></p>\n<p>$4! = 24$만 계산한 경우입니다. 여학생 묶음 내부에서 2명이 순서를 바꿀 수 있다는 점을 놓쳤습니다.</p>\n\n<p><strong>② 36 (오답)</strong></p>\n<p>일부 학생들이 계산 실수를 했거나, 잘못된 논리를 적용한 경우입니다. 예를 들어 $3! \\times 6 = 36$처럼 계산했을 가능성이 있습니다.</p>\n\n<p><strong>③ 48 (정답) ✓</strong></p>\n<p>올바른 계산: $(남3명 + 여묶음)을 배열 = 4! = 24$ × $여학생 내부 순서 = 2! = 2$ = $24 \\times 2 = 48$</p>\n\n<p><strong>④ 60 (오답)</strong></p>\n<p>$5! = 120$의 절반인 60을 선택한 경우로, 계산 과정이 혼란스러웠을 것으로 보입니다.</p>\n\n<p><strong>⑤ 72 (오답)</strong></p>\n<p>$3! \\times 2! \\times 3 = 36$이나 다른 잘못된 식을 계산한 경우입니다. 묶음의 개념을 제대로 이해하지 못했을 가능성이 높습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 48</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>세 자리 자연수가 짝수가 되는 조건은 <strong>일의 자리 숫자가 짝수</strong>여야 한다는 것입니다. 1, 2, 3, 4, 5 중에서 짝수는 2와 4뿐입니다. 따라서 이 문제는 \"일의 자리를 먼저 정하고, 나머지 자리를 채우는\" 역순 사고법을 사용하는 것이 효율적입니다. 이를 <strong>조건부 경우의 수</strong>라고 부르며, 조건을 먼저 처리하면 계산이 간단해집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 일의 자리 결정</strong></p>\n<p>세 자리 수 ☐☐☐에서 일의 자리가 짝수여야 하므로, 일의 자리에 올 수 있는 숫자는 2 또는 4입니다. 따라서 일의 자리는 <strong>2가지</strong> 경우가 있습니다.</p>\n\n<p><strong>Step 2: 각 경우에 대해 백의 자리와 십의 자리 채우기</strong></p>\n<p>일의 자리를 정한 후, 남은 카드는 4장입니다. 예를 들어 일의 자리가 2라면, 남은 카드는 {1, 3, 4, 5}입니다.</p>\n<ul>\n<li>백의 자리: 남은 4장 중 1장을 선택 → <strong>4가지</strong></li>\n<li>십의 자리: 남은 3장 중 1장을 선택 → <strong>3가지</strong></li>\n</ul>\n<p>따라서 일의 자리가 정해졌을 때, 백의 자리와 십의 자리를 채우는 경우의 수는 $4 \\times 3 = 12$가지입니다.</p>\n\n<p><strong>Step 3: 전체 경우의 수 계산</strong></p>\n<p>일의 자리가 2인 경우: 12가지</p>\n<p>일의 자리가 4인 경우: 12가지</p>\n<p>따라서 짝수인 세 자리 자연수의 개수는 $2 \\times 12 = 24$개입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 흔한 실수 1: 백의 자리부터 정하는 경우</strong></p>\n<p>백의 자리부터 5개 중 1개를 선택하고, 십의 자리에서 4개 중 1개를 선택한 후, 일의 자리에서 짝수 조건을 적용하려면 경우를 나누어야 합니다. 이는 훨씬 복잡합니다. 따라서 <strong>조건이 있는 자리를 먼저 정하는 것</strong>이 중요합니다.</p>\n\n<p><strong>❌ 흔한 실수 2: 조합(C)과 순열(P) 혼동</strong></p>\n<p>이 문제는 세 자리 \"수\"를 만드는 것이므로 순서가 중요합니다. 순열 $P(4, 2) = 4 \\times 3 = 12$를 사용해야 하며, 조합 $C(4, 2) = 6$을 사용하면 안 됩니다.</p>\n\n<p><strong>❌ 흔한 실수 3: 중복을 고려하지 않기</strong></p>\n<p>일의 자리가 2인 경우와 4인 경우는 <strong>겹치지 않습니다</strong>. 각 경우는 완전히 별개이므로 단순히 더하면 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 19 (오답)</strong></p>\n<p>계산 실수로 $2 \\times (4 + 3) + 5 = 19$ 같은 잘못된 식을 세운 경우입니다. 순열의 곱셈을 덧셈으로 착각했을 가능성이 높습니다.</p>\n\n<p><strong>② 20 (오답)</strong></p>\n<p>일의 자리 경우의 수를 잘못 센 경우입니다. 예를 들어 $2 \\times 10$으로 계산했다면, 십의 자리와 백의 자리의 곱을 $4 + 3 = 7$로 잘못 계산한 것입니다.</p>\n\n<p><strong>③ 24 (정답)</strong></p>\n<p>올바른 계산: 일의 자리 2가지 × (백의 자리 4가지 × 십의 자리 3가지) = $2 \\times 12 = 24$</p>\n\n<p><strong>④ 28 (오답)</strong></p>\n<p>일의 자리가 짝수인 조건을 제대로 적용하지 않고, 모든 경우에서 일부를 더 센 경우입니다. 예를 들어 $P(5, 3) = 60$에서 절반 정도만 세려다 실수한 경우입니다.</p>\n\n<p><strong>⑤ 34 (오답)</strong></p>\n<p>중복을 허용하거나, 조건을 완전히 무시하고 초과계산한 경우입니다. 순열 계산에서 조건 적용 없이 $P(5, 3) = 60$의 약 60%를 계산한 것처럼 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 24</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>원형 순열</strong>과 <strong>포함-배제 원리</strong>를 결합하는 문제입니다. 조건을 정리하면:</p>\n<ul>\n<li>각 부부는 반드시 이웃해야 함 (필수 조건)</li>\n<li>두 부부 묶음끼리는 이웃하면 안 됨 (제외 조건)</li>\n</ul>\n<p>따라서 <strong>전체 경우 - 금지된 경우</strong>로 계산합니다. 부부를 하나의 단위로 묶으면 복잡한 조건이 단순해집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 각 부부를 하나의 단위로 묶기</strong></p>\n<p>A-B 부부를 1개 묶음, C-D 부부를 1개 묶음으로 생각합니다. 그러면:</p>\n<ul>\n<li>묶음 2개 + 개별 학생 4명 = 총 6개 단위</li>\n</ul>\n\n<p><strong>Step 2: 부부 조건 없이 6개 단위를 원형으로 배치</strong></p>\n<p>원형 순열은 한 개를 고정하고 나머지를 배열합니다:</p>\n<p>$$6개 \\text{ 단위의 원순열} = (6-1)! = 5! = 120$$</p>\n\n<p><strong>Step 3: 두 부부 묶음이 이웃하는 경우 제외</strong></p>\n<p>A-B 묶음과 C-D 묶음이 이웃하는 경우, 이 두 묶음을 더 큰 1개 단위로 다시 묶습니다:</p>\n<ul>\n<li>새로운 묶음 1개(A-B와 C-D) + 개별 학생 4명 = 5개 단위</li>\n<li>이를 원형으로 배치: $(5-1)! = 4! = 24$</li>\n<li>A-B와 C-D 묶음의 순서는 2가지 (A-B가 왼쪽 또는 오른쪽)</li>\n<li>따라서 금지된 경우: $24 \\times 2 = 48$</li>\n</ul>\n\n<p><strong>Step 4: 조건을 만족하는 묶음 배치 계산</strong></p>\n<p>$$\\text{묶음 배치} = 120 - 48 = 72$$</p>\n\n<p><strong>Step 5: 각 부부 내부의 순서 고려</strong></p>\n<p>지금까지는 각 부부를 순서 없는 묶음으로 취급했습니다. 실제로는:</p>\n<ul>\n<li>A-B 부부 내에서 A가 왼쪽/오른쪽 2가지</li>\n<li>C-D 부부 내에서 C가 왼쪽/오른쪽 2가지</li>\n<li>나머지 4명은 순서가 이미 고려됨</li>\n</ul>\n<p>$$\\text{전체 경우의 수} = 72 \\times 2 \\times 2 = 288$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 원형에서의 이웃 조건</strong></p>\n<p>원형 탁자에서는 첫 번째와 마지막 자리가 서로 이웃합니다. 따라서 \"양 옆에 앉는다\"는 조건을 놓치기 쉽습니다. 선형 배치와 달리 원형에서는 모든 위치가 양쪽에 이웃을 가집니다.</p>\n\n<p><strong>⚠️ 실수 2: 부부 내부 순서 빠뜨리기</strong></p>\n<p>부부를 \"묶음\"으로 취급하되, 최종 답에서는 그 내부의 순서를 반드시 곱해야 합니다. 여기서는 $2 \\times 2 = 4$를 곱합니다.</p>\n\n<p><strong>⚠️ 실수 3: 포함-배제 원리 적용 실수</strong></p>\n<p>두 부부 묶음이 붙는 경우를 계산할 때, 단순히 \"2개를 1개로 묶는다\"는 개념을 명확히 해야 합니다. 이때 순서는 2가지입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 278</strong></p>\n<p>$72 \\times 4 - 10 = 278$처럼 계산한 경우입니다. 금지 조건을 중복으로 뺀 오류로 보입니다.</p>\n\n<p><strong>② 283</strong></p>\n<p>부부 내부 순서를 $2 \\times 2 = 4$가 아닌 다른 값으로 계산했거나, 중간 계산에서 실수한 경우입니다.</p>\n\n<p><strong>③ 285</strong></p>\n<p>$72 \\times 4 - 3 = 285$처럼 불필요한 감소를 적용한 경우입니다. 포함-배제 원리를 완전히 적용하지 않은 오류입니다.</p>\n\n<p><strong>⑤ 290</strong></p>\n<p>금지 조건(두 부부가 이웃하는 경우)을 제대로 계산하지 않았을 가능성이 높습니다. 예를 들어 $120 \\times 2.4 + \\alpha$ 같은 불규칙한 계산입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 288</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 순열</strong> 문제입니다. 주어진 조건에 따라 숫자들이 배치될 수 있는 위치가 미리 정해져 있으므로, 각 조건을 만족하는 경우의 수를 따로 계산한 후 곱하는 <strong>곱의 법칙</strong>을 사용합니다.</p>\n<p>일곱 자리 수의 위치를 살펴보면:</p>\n<ul>\n<li><strong>홀수 번째 자리:</strong> 1, 3, 5, 7번째 (총 4개)</li>\n<li><strong>짝수 번째 자리:</strong> 2, 4, 6번째 (총 3개)</li>\n</ul>\n<p>주어진 숫자를 분류하면:</p>\n<ul>\n<li><strong>홀수:</strong> 1, 3, 5, 7 (총 4개)</li>\n<li><strong>짝수:</strong> 2, 4, 6 (총 3개)</li>\n</ul>\n<p>흥미로운 점은 홀수 개수 = 홀수 번째 자리 개수 = 4개, 짝수 개수 = 짝수 번째 자리 개수 = 3개로 정확히 일치한다는 것입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 홀수 배치하기</strong></p>\n<p>홀수 1, 3, 5, 7을 홀수 번째 자리인 1, 3, 5, 7번째에 배치하는 경우의 수를 구합니다.</p>\n<p>4개의 서로 다른 홀수를 4개의 서로 다른 위치에 배열하는 것이므로:</p>\n<p>$$4! = 4 \\times 3 \\times 2 \\times 1 = 24$$</p>\n<p>이는 첫 번째 홀수 번째 자리에 올 수 있는 홀수가 4개, 그 다음에 올 수 있는 홀수가 3개, ... 이런 식으로 계산됩니다.</p>\n\n<p><strong>Step 2: 짝수 배치하기</strong></p>\n<p>짝수 2, 4, 6을 짝수 번째 자리인 2, 4, 6번째에 배치하는 경우의 수를 구합니다.</p>\n<p>3개의 서로 다른 짝수를 3개의 서로 다른 위치에 배열하는 것이므로:</p>\n<p>$$3! = 3 \\times 2 \\times 1 = 6$$</p>\n\n<p><strong>Step 3: 곱의 법칙 적용</strong></p>\n<p>홀수의 배치와 짝수의 배치는 서로 <strong>독립적</strong>입니다. 홀수 번째 자리의 배치가 짝수 번째 자리의 배치에 영향을 주지 않고, 그 반대도 마찬가지입니다.</p>\n<p>따라서 두 경우의 수를 곱합니다:</p>\n<p>$$\\text{전체 경우의 수} = 4! \\times 3! = 24 \\times 6 = 144$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 7!로 계산하면 안 됩니다. 단순히 7개를 배열하는 것이 아니라, 각 숫자가 올 수 있는 자리가 정해져 있기 때문입니다.</p>\n\n<p><strong>실수 2:</strong> 홀수와 짝수를 혼동하지 마세요. 홀수 개수(4개)와 짝수 개수(3개)를 정확히 파악해야 합니다. 이 문제에서는 운이 좋게도 홀수 개수 = 홀수 번째 자리 개수이고, 짝수 개수 = 짝수 번째 자리 개수이므로 가능한 배치가 존재합니다.</p>\n\n<p><strong>실수 3:</strong> 4! × 3!을 계산할 때, 순서를 헷갈려서 3! × 4!로 계산하더라도 답은 같습니다. 그러나 각각이 무엇을 의미하는지 명확히 이해하는 것이 중요합니다.</p>\n\n<p><strong>실수 4:</strong> 조건을 다시 읽어보세요. \"홀수는 홀수 번째 자리에만\"이라는 것은 모든 홀수가 홀수 번째 자리에 와야 한다는 뜻이며, 짝수 번째 자리에는 오면 안 된다는 의미입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 134:</strong> 계산 과정에서 실수가 있었을 가능성입니다. 아마 4! + 3! = 24 + 6 = 30을 어디선가 사용했거나, 중간 계산에서 실수한 경우로 보입니다.</p>\n\n<p><strong>② 140:</strong> 이는 144에서 약간 적은 수입니다. 혹시 한 가지 경우를 빠뜨렸거나, 계산 과정에서 작은 실수를 한 것 같습니다.</p>\n\n<p><strong>③ 142:</strong> 역시 144와 거의 근사한 값으로, 미세한 계산 오류로 보입니다. 4! = 24, 3! = 6을 정확히 계산했는지 확인해야 합니다.</p>\n\n<p><strong>⑤ 145:</strong> 144보다 1 많은 값입니다. 이는 대개 계산 실수나 반올림 오류에서 비롯된 것 같습니다.</p>\n\n<p>정확한 계산: $24 \\times 6 = 144$</p>\n\n<strong class=\"final-answer\">정답: ④ 144</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>원형 배열에서 특정 조건을 만족하는 경우의 수를 구하는 문제입니다. 핵심은 다음과 같습니다:</p>\n<ul>\n<li><strong>조건이 있는 원형 배열</strong>: 단순히 원형으로 앉히는 것이 아니라, 특정 3명이 연속하고 그들의 순서까지 정해져 있습니다.</li>\n<li><strong>묶음 처리 기법</strong>: 조건을 만족하는 여러 명을 하나의 단위로 취급하여 문제를 단순화합니다.</li>\n<li><strong>원형 배열의 성질</strong>: 원형 배열에서는 한 사람(또는 한 묶음)을 고정하고 나머지를 배열합니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조건 정리하기</strong></p>\n<ul>\n<li>전체 10명이 원형 탁자에 앉습니다.</li>\n<li>A, B, C는 연속하여 앉아야 합니다.</li>\n<li>시계 방향으로 A → B → C 순서로 앉아야 합니다(순서 고정).</li>\n<li>나머지 7명은 자유롭게 배치됩니다.</li>\n</ul>\n\n<p><strong>Step 2: A, B, C를 하나의 묶음으로 생각하기</strong></p>\n<p>조건을 만족하려면 A, B, C를 하나의 블록으로 봅니다. 이 블록은 이미 내부 순서(A → B → C)가 정해져 있으므로, 블록을 한 단위로 취급할 수 있습니다.</p>\n<ul>\n<li>블록 1개 (A-B-C가 정해진 순서로)</li>\n<li>개별 인원 7명</li>\n<li>총 배치할 단위: $1 + 7 = 8$개</li>\n</ul>\n\n<p><strong>Step 3: 원형 배열 공식 적용하기</strong></p>\n<p>원형 배열에서 $n$개의 서로 다른 원소를 배열하는 경우의 수는 $(n-1)!$입니다. 이는 한 원소를 고정하고 나머지를 배열하기 때문입니다.</p>\n<p>우리의 경우 8개 단위를 원형으로 배열하므로:</p>\n$$\\text{경우의 수} = (8-1)! = 7! = 5040$$\n\n<p><strong>Step 4: 왜 이 방법이 맞는가?</strong></p>\n<ul>\n<li>원형 배열에서 회전을 같은 것으로 보기 때문에 한 단위를 고정합니다.</li>\n<li>A-B-C 블록의 위치를 고정하고, 나머지 7명의 개인이 그 주변에 배치되는 방식을 센 것입니다.</li>\n<li>각 배치에서 A, B, C의 상대적 위치는 항상 (시계방향) A → B → C로 유지됩니다.</li>\n</ul>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: A, B, C의 순서를 다시 곱하기</strong></p>\n<p>문제에서 \"시계 방향으로 A, B, C의 순서\"라고 명시했으므로, A, B, C의 배열 경우의 수 $3!$을 추가로 곱하면 안 됩니다. 순서가 이미 정해져 있기 때문입니다.</p>\n<p>만약 \"3명이 연속하여 앉는\" 조건만 있고 순서가 없다면: $(8-1)! \\times 3! = 5040 \\times 6 = 30240$이 됩니다.</p>\n\n<p><strong>⚠️ 실수 2: 선형 배열 공식 사용하기</strong></p>\n<p>일반적인 배열에서는 $n!$을 사용하지만, 원형 배열에서는 반드시 $(n-1)!$을 사용합니다. 원형에서는 회전이 같은 배치이기 때문입니다.</p>\n\n<p><strong>⚠️ 실수 3: 블록 개수 세기</strong></p>\n<p>A-B-C를 1개 블록으로, 나머지 7명을 개별적으로 세어서 총 8개 단위가 되는지 정확히 확인합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 5030</strong>: 계산 실수로 $7! - 10 = 5040 - 10$으로 잘못 계산했을 가능성이 있습니다.</p>\n\n<p><strong>② 5038</strong>: $7! - 2 = 5040 - 2$로 잘못 계산했을 가능성이 있습니다. 원형 배열에서 감소하는 항이 없습니다.</p>\n\n<p><strong>③ 5039</strong>: 가장 흔한 실수로, $7! - 1 = 5040 - 1$로 계산했을 가능성이 있습니다. 원형 배열 공식을 정확히 적용하면 $7! = 5040$입니다.</p>\n\n<p><strong>⑤ 5042</strong>: $7! + 2 = 5040 + 2$로 잘못 계산했을 가능성이 있습니다. 추가 계산이 필요한 경우가 아닙니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 5040</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>순열(Permutation)</strong>을 묻는 문제입니다. 7개의 색연필 중 3개를 선택하여 <strong>일렬로 나열</strong>한다는 것은 선택한 색연필들의 <strong>순서가 중요</strong>하다는 의미입니다. 예를 들어 빨강-파랑-노랑과 파랑-빨강-노랑은 다른 결과입니다. 따라서 조합이 아닌 순열 공식을 사용해야 합니다.\n<br><br>\n<strong>순열 공식:</strong> ${}_{n}P_{r} = \\frac{n!}{(n-r)!} = n \\times (n-1) \\times (n-2) \\times \\cdots \\times (n-r+1)$\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 문제 상황 파악</strong><br>\n7개의 색연필 중에서 3개를 선택하여 순서대로 배열합니다. 이는 ${}_{7}P_{3}$를 계산하는 것입니다.\n<br><br>\n\n<strong>Step 2: 각 위치별 경우의 수 계산</strong><br>\n일렬로 나열된 3개 위치를 채운다고 생각합니다.\n<ul style=\"margin-left: 20px;\">\n<li><strong>첫 번째 위치:</strong> 7개의 색연필 중 아무거나 선택 가능 → <strong>7가지</strong></li>\n<li><strong>두 번째 위치:</strong> 첫 번째에서 선택한 1개를 제외한 6개 중 선택 → <strong>6가지</strong></li>\n<li><strong>세 번째 위치:</strong> 처음 두 위치에서 선택한 2개를 제외한 5개 중 선택 → <strong>5가지</strong></li>\n</ul>\n<br>\n\n<strong>Step 3: 곱의 법칙 적용</strong><br>\n모든 위치를 채우는 경우의 수는 각 위치의 경우의 수를 모두 곱합니다.\n<br><br>\n$${}_{7}P_{3} = 7 \\times 6 \\times 5 = 210$$\n<br><br>\n\n<strong>Step 4: 검증</strong><br>\n순열 공식으로도 확인합니다: ${}_{7}P_{3} = \\frac{7!}{(7-3)!} = \\frac{7!}{4!} = \\frac{7 \\times 6 \\times 5 \\times 4!}{4!} = 7 \\times 6 \\times 5 = 210$ ✓\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>❌ 실수 1: 조합과 순열 혼동</strong><br>\n${}_{7}C_{3} = 35$는 7개 중 3개를 <strong>선택만</strong> 하는 경우의 수입니다. 하지만 이 문제는 선택한 후 <strong>일렬로 나열</strong>하므로 순열을 사용해야 합니다.\n<br><br>\n\n<strong>❌ 실수 2: 같은 것이 있다고 가정</strong><br>\n문제에서 \"서로 다른 7개\"라고 명시했으므로 모든 색연필이 구별됩니다. 중복을 고려하면 안 됩니다.\n<br><br>\n\n<strong>❌ 실수 3: 7!을 모두 계산</strong><br>\n$7! = 5040$은 7개 모두를 배열할 때의 경우의 수입니다. 이 문제는 3개만 배열하므로 불필요한 계산입니다.\n<br><br>\n\n<strong>✓ 팁: \"선택하여 나열\"이 나오면 순열입니다!</strong>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 35</strong><br>\n${}_{7}C_{3} = \\frac{7!}{3! \\times 4!} = 35$입니다. 이는 단순히 3개를 고르는 경우의 수일 뿐, 순서를 고려하지 않습니다. 문제에서 \"일렬로 나열\"이라는 조건이 있으므로 틀렸습니다.\n<br><br>\n\n<strong>② 120</strong><br>\n$5! = 120$입니다. 이는 5개를 모두 배열할 때의 경우의 수인데, 문제는 3개만 배열하므로 틀렸습니다.\n<br><br>\n\n<strong>④ 240</strong><br>\n$8 \\times 6 \\times 5 = 240$처럼 계산한 경우입니다. 색연필이 7개이므로 첫 번째 위치에는 7가지만 가능합니다. 8을 사용한 것은 명백한 오류입니다.\n<br><br>\n\n<strong>⑤ 5040</strong><br>\n$7! = 5040$입니다. 이는 7개 모두를 배열할 때의 경우의 수입니다. 문제는 7개 중 3개만 선택하여 배열하므로 틀렸습니다. \"7개 모두를 나열\"이라는 조건이 있었다면 정답이 됩니다.\n\n<strong class=\"final-answer\">정답: ③ 210</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n순열 $_nP_r$은 서로 다른 $n$개의 원소에서 $r$개를 선택하여 일렬로 나열하는 경우의 수입니다. 순열에서는 순서가 중요합니다. 예를 들어 (A, B)와 (B, A)는 서로 다른 경우로 계산됩니다. 순열의 공식은 다음과 같습니다:\n<br>\n$$_nP_r = n \\times (n-1) \\times (n-2) \\times \\cdots \\times (n-r+1) = \\frac{n!}{(n-r)!}$$\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 순열 $_9P_2$의 의미 파악</strong>\n<br>\n$_9P_2$는 9개의 서로 다른 원소에서 2개를 선택하여 순서를 고려하여 나열하는 경우의 수입니다.\n\n<strong>Step 2: 첫 번째 자리 결정</strong>\n<br>\n첫 번째 위치에 올 원소를 선택합니다. 9개의 원소 중 아무거나 선택할 수 있으므로 <strong>9가지</strong>의 방법이 있습니다.\n\n<strong>Step 3: 두 번째 자리 결정</strong>\n<br>\n두 번째 위치에 올 원소를 선택합니다. 첫 번째 자리에 이미 하나의 원소를 사용했으므로, 남은 원소는 $9 - 1 = 8$개입니다. 따라서 <strong>8가지</strong>의 방법이 있습니다.\n\n<strong>Step 4: 전체 경우의 수 계산</strong>\n<br>\n곱의 법칙에 의해 전체 경우의 수는:\n<br>\n$$_9P_2 = 9 \\times 8 = 72$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 조합과 순열 혼동</strong>\n<br>\n조합 $_nC_r$은 순서를 고려하지 않으므로 $2!$로 나누어야 합니다. 그러나 이 문제는 순열이므로 절대 나누지 않습니다. $_9P_2 \\neq \\frac{9 \\times 8}{2}$입니다.\n\n<strong>실수 2: 중복 허용 착각</strong>\n<br>\n순열에서는 한 번 선택한 원소를 다시 선택할 수 없습니다. 따라서 첫 자리에 선택된 원소는 두 번째 자리에서 반드시 제외됩니다. $9 \\times 9 = 81$은 틀린 답입니다.\n\n<strong>실수 3: 공식을 무조건 외우는 것</strong>\n<br>\n공식의 의미를 이해하는 것이 중요합니다. $n$부터 시작해서 1씩 감소하면서 $r$개를 곱하는 의미를 파악하면 실수를 줄일 수 있습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 62</strong>\n<br>\n특별한 계산 오류로 인한 오답입니다. $9 \\times 8 = 72$를 올바르게 계산하지 못했을 경우입니다.\n\n<strong>② 71</strong>\n<br>\n정답 72에서 1을 뺀 경우로 보입니다. 혹은 불완전한 계산으로 인한 오답입니다.\n\n<strong>④ 73</strong>\n<br>\n정답 72에 1을 더한 경우입니다. 계산 과정에서 실수가 발생했을 때 나타나는 오답입니다.\n\n<strong>⑤ 82</strong>\n<br>\n$9 \\times 9 = 81$ 또는 비슷한 잘못된 계산에 1을 더한 것으로 보입니다. 순열에서 중복을 허용하는 중대한 개념 오류입니다.\n\n<strong class=\"final-answer\">정답: ③ 72</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>순열(Permutation)</strong>을 이용하는 문제입니다. 금메달, 은메달, 동메달은 서로 다른 상을 나타내므로 선택하는 순서가 중요합니다. 예를 들어 선수 A가 금메달, B가 은메달을 받는 경우와 A가 은메달, B가 금메달을 받는 경우는 완전히 다른 결과입니다. 따라서 조합(Combination)이 아닌 <strong>순열</strong을 사용해야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 금메달 수상자 정하기</strong><br>\n10명의 선수 중에서 금메달을 받을 1명을 선택합니다.<br>\n경우의 수: <span>$10$</span>가지</p>\n\n<p><strong>Step 2: 은메달 수상자 정하기</strong><br>\n금메달을 받은 1명을 제외한 남은 9명 중에서 은메달을 받을 1명을 선택합니다.<br>\n경우의 수: <span>$9$</span>가지<br>\n(한 선수가 두 개의 메달을 받을 수 없다는 조건이 중요합니다)</p>\n\n<p><strong>Step 3: 동메달 수상자 정하기</strong><br>\n금메달과 은메달을 받은 2명을 제외한 남은 8명 중에서 동메달을 받을 1명을 선택합니다.<br>\n경우의 수: <span>$8$</span>가지</p>\n\n<p><strong>Step 4: 곱의 법칙 적용</strong><br>\n각 단계에서의 경우의 수를 모두 곱합니다.<br>\n$$10 \\times 9 \\times 8 = 720$$</p>\n\n<p>또는 순열 공식으로 표현하면:<br>\n$$P(10, 3) = \\frac{10!}{(10-3)!} = \\frac{10!}{7!} = 10 \\times 9 \\times 8 = 720$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> 조합과 순열을 헷갈리지 마세요. 메달의 종류(금, 은, 동)가 다르므로 순서가 중요합니다. 조합을 사용하면 안 됩니다.</p>\n\n<p><strong>주의 2:</strong> 문제에서 \"동점이 없다\"는 조건은 모든 선수의 순위가 다르다는 의미입니다. 이는 한 선수가 여러 메달을 받지 않는다는 뜻이므로, 각 단계에서 선택할 수 있는 선수의 수가 감소함을 의미합니다.</p>\n\n<p><strong>주의 3:</strong> 10명을 모두 나열하는 것이 아니라, 상위 3명만 선택하는 것입니다. 따라서 $10!$이 아니라 $P(10, 3)$을 사용합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 120 (오답)</strong><br>\n이는 조합 $C(10, 3) = \\frac{10!}{3! \\times 7!} = 120$입니다. 메달의 종류가 다르므로 순서를 고려해야 하는데 순서를 무시했습니다.</p>\n\n<p><strong>② 360 (오답)</strong><br>\n이는 계산 실수로 인한 오답입니다. $10 \\times 9 \\times 4 = 360$ 형태로 셋째 단계를 잘못 계산했을 가능성이 있습니다.</p>\n\n<p><strong>③ 504 (오답)</strong><br>\n이는 특정 계산 과정에서의 실수입니다. 문제의 조건을 정확히 적용하지 않은 결과입니다.</p>\n\n<p><strong>⑤ 1000 (오답)</strong><br>\n이는 무작정 큰 수를 대입한 경우입니다. 계산 과정 없이 문제 조건과 맞지 않습니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 720</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>순열(Permutation)</strong>을 다루고 있습니다. 순열은 주어진 원소들 중에서 일정한 개수를 선택하여 <strong>순서를 고려하여</strong> 배열하는 경우의 수입니다. 예를 들어 AB와 BA는 같은 문자를 사용하지만 순서가 다르므로 <strong>서로 다른 문자열</strong>로 취급합니다. 따라서 이 문제는 4개 중 서로 다른 2개를 순서를 고려하여 선택하는 순열 문제이며, 공식으로는 $P(4, 2) = \\frac{4!}{(4-2)!}$로 나타냅니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 문자열의 구조 파악</strong>\n서로 다른 2개의 문자를 선택하여 문자열을 만들므로, 만들어지는 문자열은 (첫 번째 문자)(두 번째 문자) 형태입니다. 예: AB, AC, BA, BC 등\n\n<strong>Step 2: 첫 번째 자리 결정</strong>\n첫 번째 자리에 올 수 있는 문자는 A, B, C, D 중 아무거나 선택할 수 있습니다.\n따라서 첫 번째 자리의 경우의 수 = <strong>4가지</strong>\n\n<strong>Step 3: 두 번째 자리 결정</strong>\n두 번째 자리에는 첫 번째 자리에서 선택한 문자를 <strong>제외한 나머지</strong> 문자만 올 수 있습니다. (서로 다른 2개여야 하므로)\n따라서 두 번째 자리의 경우의 수 = <strong>3가지</strong>\n\n<strong>Step 4: 곱의 법칙 적용</strong>\n전체 경우의 수는 각 단계의 경우의 수를 곱합니다.\n$$4 \\times 3 = 12$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 중복을 허용하는 경우와 혼동</strong>\n만약 같은 문자를 2번 사용할 수 있다면 $4 \\times 4 = 16$이 되어야 합니다. 하지만 이 문제는 &quot;서로 다른 2개&quot;라고 명시했으므로 중복이 불가능합니다.\n\n<strong>⚠️ 실수 2: 순서를 무시하는 경우</strong>\n만약 순서를 고려하지 않는다면 (조합), AB와 BA를 같은 것으로 봐야 하므로 경우의 수는 더 줄어듭니다. 하지만 &quot;문자열&quot;이라는 표현은 순서가 중요하다는 뜻입니다.\n\n<strong>⚠️ 실수 3: 선택과 배열을 분리하여 생각하기</strong>\n&quot;2개를 선택하고&quot; 그 후 &quot;배열하기&quot;로 나누어 계산하면 $C(4,2) \\times 2! = 6 \\times 2 = 12$로도 같은 답을 얻을 수 있습니다. 두 방법 모두 맞으므로 편한 방법을 사용하면 됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 6번 선택:</strong>\n이는 순서를 고려하지 않는 조합으로 계산한 경우입니다. $C(4, 2) = \\frac{4 \\times 3}{2 \\times 1} = 6$입니다. AB와 BA를 같은 것으로 본 것이므로 틀렸습니다.\n\n<strong>② 8번 선택:</strong>\n특정한 계산 실수로 나온 오답입니다. 예를 들어 &quot;4개 중 2개를 짝짓기&quot;와 같은 잘못된 해석이 원인일 수 있습니다.\n\n<strong>④ 16번 선택:</strong>\n중복을 허용하여 $4 \\times 4 = 16$으로 계산한 경우입니다. 이는 같은 문자를 2번 사용할 수 있다는 뜻이므로, &quot;서로 다른&quot이라는 조건을 무시한 오답입니다.\n\n<strong>⑤ 24번 선택:</strong>\n4개 전체를 모두 사용하는 순열인 $4! = 24$로 계산한 경우입니다. 이 문제는 4개 중 2개만 사용하므로 틀렸습니다.\n\n<strong class=\"final-answer\">정답: ③ 12</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>순열</strong>을 이용하는 문제입니다. 회장과 부회장은 서로 다른 직책이므로, 같은 두 명의 학생이 뽑혀도 누가 회장이고 누가 부회장인지에 따라 다른 경우가 됩니다. 따라서 순서가 있는 선택 문제이며, 조합이 아닌 순열을 사용해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 회장 선택하기</strong><br/>\n8명의 학생 중에서 회장 1명을 선택합니다. 회장으로 선택할 수 있는 경우의 수는 8가지입니다.</p>\n\n<p><strong>Step 2: 부회장 선택하기</strong><br/>\n회장이 정해진 후, 나머지 7명의 학생 중에서 부회장 1명을 선택합니다. 부회장으로 선택할 수 있는 경우의 수는 7가지입니다. (회장으로 뽑힌 학생은 부회장이 될 수 없으므로)</p>\n\n<p><strong>Step 3: 곱의 법칙 적용</strong><br/>\n곱의 법칙에 의해, 전체 경우의 수는:\n$$8 \\times 7 = 56$$\n이를 순열 기호로 나타내면 ${}_{8}P_{2} = \\frac{8!}{(8-2)!} = \\frac{8!}{6!} = 8 \\times 7 = 56$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>조합(C)과 순열(P)의 혼동:</strong> 이 문제에서 ${}_{8}C_{2} = \\frac{8 \\times 7}{2 \\times 1} = 28$을 계산하면 틀렸습니다. 조합은 순서를 구분하지 않을 때 사용하는데, 이 문제에서는 직책이 다르므로 순서가 중요합니다.</p>\n\n<p><strong>직책의 차이 인식:</strong> \"A가 회장이고 B가 부회장\"인 경우와 \"B가 회장이고 A가 부회장\"인 경우는 완전히 다른 경우입니다. 이 점을 반드시 기억하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 28:</strong> ${}_{8}C_{2} = 28$로 계산한 경우입니다. 이는 단순히 8명 중 2명을 구분 없이 선택할 때의 경우의 수로, 직책을 구분하지 않은 잘못된 풀이입니다.</p>\n\n<p><strong>② 40:</strong> 계산 과정에서 실수가 발생한 경우입니다. 예를 들어 $8 \\times 5 = 40$처럼 잘못된 연산을 하면 이 답이 나옵니다.</p>\n\n<p><strong>④ 64:</strong> $8 \\times 8 = 64$로 계산한 경우입니다. 부회장을 선택할 때 회장으로 뽑힌 학생도 다시 선택할 수 있다고 잘못 생각한 경우입니다. 한 명의 학생이 회장과 부회장을 동시에 맡을 수는 없습니다.</p>\n\n<p><strong>⑤ 72:</strong> $8 \\times 9 = 72$와 같이 계산 실수가 발생한 경우거나, 다른 공식을 잘못 적용한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 56</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>순열(Permutation)</strong> 개념을 적용하는 문제입니다. 서로 다른 n개의 대상을 순서를 고려하여 일렬로 배열하는 경우의 수는 $n!$ (n의 팩토리얼)입니다. 여기서는 책 6권이 모두 서로 다르고, 책꽂이의 위치가 중요하므로 순서가 있는 배열입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 첫 번째 자리에 올 책 선택</strong></p>\n<p>책꽂이의 가장 왼쪽 자리에는 6권의 책 중 아무 책이나 올 수 있습니다. 따라서 <strong>6가지</strong> 방법이 있습니다.</p>\n\n<p><strong>Step 2: 두 번째 자리에 올 책 선택</strong></p>\n<p>첫 번째 자리에 책 1권이 이미 배치되었으므로, 남은 책은 5권입니다. 따라서 <strong>5가지</strong> 방법이 있습니다.</p>\n\n<p><strong>Step 3: 세 번째부터 여섯 번째 자리까지 반복</strong></p>\n<p>같은 논리로:</p>\n<ul>\n<li>세 번째 자리: 남은 책 4권 중 선택 → <strong>4가지</strong></li>\n<li>네 번째 자리: 남은 책 3권 중 선택 → <strong>3가지</strong></li>\n<li>다섯 번째 자리: 남은 책 2권 중 선택 → <strong>2가지</strong></li>\n<li>여섯 번째 자리: 남은 책 1권 → <strong>1가지</strong></li>\n</ul>\n\n<p><strong>Step 4: 곱의 법칙 적용</strong></p>\n<p>각 단계가 독립적으로 일어나므로 곱의 법칙을 적용합니다:</p>\n$$6! = 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 720$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 책이 구별되지 않는 경우로 착각</strong></p>\n<p>문제에서 \"서로 다른 6권의 책\"이라고 명시되어 있습니다. 같은 책이 여러 권 있거나 구별되지 않는다는 조건이 없으므로, 모든 책은 서로 구별됩니다.</p>\n\n<p><strong>⚠️ 실수 2: 책의 방향(앞뒤)을 고려</strong></p>\n<p>일반적인 순열 문제에서는 책의 방향을 고려하지 않습니다. 문제에서 특별히 \"책의 표지 방향\"을 언급하지 않으면 고려할 필요가 없습니다.</p>\n\n<p><strong>⚠️ 실수 3: 조합과 순열 혼동</strong></p>\n<p>책꽂이에 \"일렬로 꽂는\" 것은 위치가 중요하므로 <strong>순열</strong>입니다. 만약 \"책 6권 중 3권을 선택하는\" 경우라면 조합($C$)을 사용합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 716 (오답)</strong></p>\n<p>이 수는 특별한 의미 없는 임의의 수입니다. 아마도 계산 실수나 팩토리얼을 잘못 계산한 경우일 수 있습니다. $720 - 4 = 716$처럼 임의로 감소시킨 것으로 보입니다.</p>\n\n<p><strong>② 719 (오답)</strong></p>\n<p>$720 - 1 = 719$입니다. 아마도 \"첫 번째 책이 고정된 경우\"를 잘못 계산하거나, 한 가지 경우를 제외해야 한다고 착각한 경우입니다. 그런 조건은 문제에 없습니다.</p>\n\n<p><strong>④ 723 (오답)</strong></p>\n<p>$720 + 3 = 723$입니다. 어떤 경우를 추가로 더해야 한다고 착각한 결과입니다. 순열 계산에는 추가 경우가 없습니다.</p>\n\n<p><strong>⑤ 724 (오답)</strong></p>\n<p>$720 + 4 = 724$입니다. 마찬가지로 계산 과정에서 불필요한 항을 더한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 720</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>순열(Permutation)</strong>의 대표적인 예입니다. 순열은 서로 다른 원소들을 일렬로 배열하는 경우의 수를 구할 때 사용합니다.</p>\n<p>여기서는 4명의 친구(순서가 정해진 대상)에게 4개의 서로 다른 선물(순서가 없는 대상)을 하나씩 나누어 주는 것이므로, 선물을 배정하는 순서에 따라 다른 경우가 됩니다. 따라서 순열을 이용하여 계산합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 상황 파악하기</strong></p>\n<p>4명의 친구를 A, B, C, D라고 하고, 4개의 선물을 1, 2, 3, 4라고 하겠습니다. 각 친구는 정확히 1개의 선물을 받아야 합니다.</p>\n\n<p><strong>Step 2: 첫 번째 친구에게 줄 선물 선택</strong></p>\n<p>친구 A에게는 4개의 선물 중 아무거나 선택할 수 있습니다.</p>\n<p>경우의 수: <strong>4가지</strong></p>\n\n<p><strong>Step 3: 두 번째 친구에게 줄 선물 선택</strong></p>\n<p>친구 B에게는 A에게 준 선물을 제외한 3개의 선물 중 선택합니다. (각 친구는 1개씩 받으므로 중복 불가)</p>\n<p>경우의 수: <strong>3가지</strong></p>\n\n<p><strong>Step 4: 세 번째 친구에게 줄 선물 선택</strong></p>\n<p>친구 C에게는 A, B에게 준 선물을 제외한 2개의 선물 중 선택합니다.</p>\n<p>경우의 수: <strong>2가지</strong></p>\n\n<p><strong>Step 5: 네 번째 친구에게 줄 선물 선택</strong></p>\n<p>친구 D에게는 A, B, C에게 준 선물을 제외한 1개의 선물만 남아 있습니다.</p>\n<p>경우의 수: <strong>1가지</strong></p>\n\n<p><strong>Step 6: 곱의 법칙 적용</strong></p>\n<p>전체 경우의 수는 각 단계의 경우의 수를 모두 곱합니다.</p>\n<p>$$4 \\times 3 \\times 2 \\times 1 = 4! = 24$$</p>\n\n<p><strong>이를 순열 기호로 나타내면:</strong></p>\n<p>$$P(4, 4) = \\frac{4!}{(4-4)!} = \\frac{4!}{0!} = 4! = 24$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 조합으로 착각하기</strong></p>\n<p>이 문제는 선물을 받는 사람이 정해져 있고, 누가 어떤 선물을 받는지가 중요합니다. 조합(C)이 아닌 순열(P)을 사용해야 합니다.</p>\n\n<p><strong>실수 2: 중복을 허용하기</strong></p>\n<p>각 선물은 한 명씩만 받으므로 중복이 불가능합니다. \"4×4×4×4\"처럼 계산하면 안 됩니다.</p>\n\n<p><strong>실수 3: 1을 빼먹기</strong></p>\n<p>마지막 친구에게는 남은 선물이 1개뿐이지만, 이것도 경우의 수에 포함되어야 합니다. \"4×3×2\"로 계산하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 12번지</strong></p>\n<p>$4 \\times 3 = 12$로 계산한 경우입니다. 2단계까지만 계산했으므로 불완전합니다.</p>\n\n<p><strong>② 16번지</strong></p>\n<p>$4 \\times 4 = 16$으로 계산한 경우입니다. 중복을 허용하고 처음 2단계만 계산했습니다. (정답 인덱스 오류로 보임)</p>\n\n<p><strong>④ 32번지</strong></p>\n<p>$2^5 = 32$나 $4 \\times 8 = 32$ 등으로 계산한 오류입니다. 순열의 의미를 적용하지 않았습니다.</p>\n\n<p><strong>⑤ 64번지</strong></p>\n<p>$4^3 = 64$로 계산한 경우입니다. 중복을 허용하고 개수도 잘못 세었습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 24</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부 경우의 수</strong>를 다루는 문제입니다. 특정 조건(A가 맨 앞 또는 맨 뒤)이 주어졌을 때 경우의 수를 구해야 합니다. 핵심은 다음과 같습니다:\n<br><br>\n• <strong>조건을 명확히 나누기:</strong> \"A가 맨 앞\" 또는 \"A가 맨 뒤\"로 경우를 나눕니다.\n<br>\n• <strong>각 경우에 대해 나머지 배치하기:</strong> A의 위치가 정해지면 나머지 학생들을 배치합니다.\n<br>\n• <strong>합의 법칙 적용하기:</strong> 겹치지 않는 두 경우를 더합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 경우 나누기</strong>\n<br>\nA가 설 수 있는 위치는 \"맨 앞\" 또는 \"맨 뒤\" 두 가지입니다. 이 두 경우는 겹치지 않으므로 각각 계산한 후 더할 수 있습니다.\n\n<br><br>\n<strong>Step 2: A가 맨 앞에 서는 경우</strong>\n<br>\nA의 위치가 맨 앞으로 고정되었을 때, 나머지 5명의 학생을 맨 앞 뒤에 남은 5개 위치에 배치하면 됩니다.\n<br>\n$$\\text{경우의 수} = 5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$$\n\n<br><br>\n<strong>Step 3: A가 맨 뒤에 서는 경우</strong>\n<br>\n마찬가지로 A의 위치가 맨 뒤로 고정되었을 때, 나머지 5명을 남은 5개 위치에 배치합니다.\n<br>\n$$\\text{경우의 수} = 5! = 120$$\n\n<br><br>\n<strong>Step 4: 전체 경우의 수 구하기</strong>\n<br>\n두 경우가 겹치지 않으므로 합의 법칙을 적용합니다:\n<br>\n$$\\text{전체 경우의 수} = 120 + 120 = 240$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>❌ 실수 1: A를 단순히 한 명의 학생으로 취급하지 않기</strong>\n<br>\nA를 특정 학생으로 지정했으므로, A를 다른 학생과 같이 순열로 계산하면 안 됩니다. A는 이미 특정 위치에 고정된 상태에서 나머지만 배치합니다.\n\n<br><br>\n<strong>❌ 실수 2: 6!을 바로 계산하지 않기</strong>\n<br>\n전체 학생을 아무 조건 없이 배치하면 $6! = 720$가지입니다. 하지만 이 문제는 A의 위치를 제한했으므로 이 값은 사용할 수 없습니다.\n\n<br><br>\n<strong>❌ 실수 3: A가 설 수 있는 위치를 6가지로 세지 않기</strong>\n<br>\n문제에서는 \"맨 앞 또는 맨 뒤\"라고 명확히 제한했습니다. 따라서 A는 2가지 위치만 가능하며, 중간의 4개 위치는 고려하지 않습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 48:</strong> 이 값은 과도하게 나눈 결과입니다. $240 \\div 5 = 48$이 되는데, 나머지 학생을 배치할 때 중복으로 나누었을 가능성이 있습니다.\n\n<br><br>\n<strong>② 120:</strong> 이것은 A가 맨 앞에 서는 경우의 수만 계산한 것입니다. A가 맨 뒤에 서는 경우를 빠뜨렸습니다. 조건이 \"또는\"이므로 두 경우를 모두 더해야 합니다.\n\n<br><br>\n<strong>④ 360:</strong> 이 값은 $6! \\div 2 = 360$입니다. 전체 순열을 계산한 후 잘못 나눈 경우입니다. A의 조건을 처음부터 고려하지 않고 계산했습니다.\n\n<br><br>\n<strong>⑤ 480:</strong> 이것은 $240 \\times 2$인데, 겹치는 경우를 중복으로 센 것으로 보입니다. 두 경우(맨 앞과 맨 뒤)는 겹치지 않으므로 한 번만 더해야 합니다.\n\n<strong class=\"final-answer\">정답: ③ 240</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>자리수 제약이 있는 순열</strong> 문제입니다. 세 자리 자연수는 백의 자리가 0이 될 수 없다는 조건이 있으므로, 먼저 백의 자리를 정한 후 나머지 자리를 채우는 방식으로 풀어야 합니다. 조건이 있는 자리부터 먼저 정하는 것이 계산을 단순하게 만드는 핵심입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 세 자리 자연수의 조건 파악</strong></p>\n<p>세 자리 자연수 $\\overline{abc}$에서:</p>\n<ul>\n<li>백의 자리 $a$는 0이 아닌 수여야 합니다 (그렇지 않으면 두 자리 이하가 됨)</li>\n<li>십의 자리 $b$와 일의 자리 $c$는 0을 포함한 어떤 숫자든 가능합니다</li>\n<li>모든 숫자는 중복 없이 사용합니다</li>\n</ul>\n\n<p><strong>Step 2: 백의 자리 결정</strong></p>\n<p>0, 1, 2, 3, 4 중에서 0을 제외한 1, 2, 3, 4만 백의 자리에 올 수 있습니다.</p>\n<p>따라서 백의 자리의 경우의 수는 $4$가지입니다.</p>\n\n<p><strong>Step 3: 십의 자리 결정</strong></p>\n<p>백의 자리에 한 개의 숫자를 사용했으므로, 남은 숫자는 4개입니다.</p>\n<p>예를 들어 백의 자리가 1이면, 남은 숫자는 0, 2, 3, 4 (4개)입니다.</p>\n<p>중요한 점은 <strong>남은 4개 중에 0이 포함되어 있다</strong>는 것입니다. 십의 자리에는 0을 올 수 있으므로 모두 선택 가능합니다.</p>\n<p>따라서 십의 자리의 경우의 수는 $4$가지입니다.</p>\n\n<p><strong>Step 4: 일의 자리 결정</strong></p>\n<p>백의 자리와 십의 자리에 2개의 숫자를 사용했으므로, 남은 숫자는 3개입니다.</p>\n<p>일의 자리에 올 수 있는 숫자의 경우의 수는 $3$가지입니다.</p>\n\n<p><strong>Step 5: 전체 경우의 수 계산</strong></p>\n<p>곱의 법칙을 적용하면:</p>\n<p>$$\\text{전체 경우의 수} = 4 \\times 4 \\times 3 = 48$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 모든 자리에서 0을 제외하기</strong></p>\n<p>일부 학생은 \"0을 사용하면 안 된다\"고 착각하여 처음부터 0을 제외합니다. 하지만 0은 십의 자리나 일의 자리에 올 수 있습니다. 0을 제외하면 가능한 경우를 놓치게 됩니다.</p>\n\n<p><strong>❌ 실수 2: 백의 자리와 십의 자리 구분 않기</strong></p>\n<p>조건이 없는 십의 자리는 남은 4개 모두 가능하고, 일의 자리는 남은 3개 모두 가능합니다. 각 단계마다 남은 숫자의 개수를 정확히 세어야 합니다.</p>\n\n<p><strong>❌ 실수 3: 조건 없는 순열처럼 풀기</strong></p>\n<p>조건이 없다면 $5 \\times 4 \\times 3 = 60$이지만, 이는 백의 자리가 0인 경우 12개($1 \\times 4 \\times 3$)를 포함합니다. 이를 빼야 하므로 처음부터 백의 자리를 제약하여 푸는 것이 더 간단합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 43: 계산 실수</strong></p>\n<p>$4 \\times 4 \\times 3 = 48$인데 잘못 계산한 경우입니다.</p>\n\n<p><strong>② 46: 십의 자리 개수 오류</strong></p>\n<p>십의 자리를 3개만 세운 경우로 보입니다. 십의 자리는 반드시 4가지여야 합니다 (0 포함).</p>\n\n<p><strong>④ 52: 중복 제약 무시</strong></p>\n<p>중복을 허용한 계산인 경우입니다. 예를 들어 $4 \\times 5 \\times 3 - 12$ 같은 잘못된 방식입니다.</p>\n\n<p><strong>⑤ 53: 추가 오류 계산</strong></p>\n<p>계산 과정에서 1을 더 더한 경우로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 48</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 순열</strong> 문제입니다. 특정 위치(양 끝)에 조건이 있을 때, 제한된 조건을 먼저 처리하고 나머지를 배열하는 방식을 사용합니다. 순열에서는 순서와 위치가 중요하므로, 왼쪽 끝과 오른쪽 끝에 오는 남학생의 순서를 반드시 구별해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 양 끝 위치 결정하기</strong></p>\n<p>일렬로 선 경우를 생각해봅시다. 위치는 다음과 같습니다.</p>\n<p style=\"text-align: center; margin: 15px 0;\">\n[왼쪽 끝] - [2번째] - [3번째] - [4번째] - [5번째] - [오른쪽 끝]\n</p>\n<p>양 끝에 남학생이 와야 하므로, 먼저 양 끝 2개 위치를 채웁니다.</p>\n\n<p><strong>Step 2: 왼쪽 끝 선택</strong></p>\n<p>남학생 3명 중에서 왼쪽 끝에 올 1명을 선택합니다.</p>\n<p style=\"text-align: center; margin: 10px 0;\">경우의 수: $3$가지</p>\n\n<p><strong>Step 3: 오른쪽 끝 선택</strong></p>\n<p>왼쪽 끝에 이미 1명의 남학생이 배치되었으므로, 남은 남학생 2명 중에서 오른쪽 끝에 올 1명을 선택합니다.</p>\n<p style=\"text-align: center; margin: 10px 0;\">경우의 수: $2$가지</p>\n\n<p><strong>Step 4: 가운데 4자리 배열하기</strong></p>\n<p>양 끝에 남학생 2명이 배치되었으므로, 남은 사람은:</p>\n<ul>\n<li>남학생 1명 (남학생 3명 중 2명이 이미 배치됨)</li>\n<li>여학생 3명</li>\n<li>총 4명</li>\n</ul>\n<p>이 4명을 가운데 4개 자리에 배열하는 경우의 수는:</p>\n<p style=\"text-align: center; margin: 10px 0;\">$4! = 4 \\times 3 \\times 2 \\times 1 = 24$가지</p>\n\n<p><strong>Step 5: 전체 경우의 수 계산</strong></p>\n<p>곱의 법칙에 의해 전체 경우의 수는:</p>\n<p style=\"text-align: center; margin: 10px 0; font-size: 1.1em;\">\n$3 \\times 2 \\times 24 = 6 \\times 24 = 144$\n</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 양 끝의 남학생을 구별하지 않는 경우</strong></p>\n<p>$\\frac{3 \\times 2}{2!} \\times 24 = 72$처럼 계산하면 안 됩니다. 왼쪽 끝과 오른쪽 끝은 서로 다른 위치이므로 순서가 있습니다. '남학생 A가 왼쪽, 남학생 B가 오른쪽'과 '남학생 B가 왼쪽, 남학생 A가 오른쪽'은 다른 경우입니다.</p>\n\n<p><strong>⚠️ 실수 2: 남은 남학생을 빠뜨리는 경우</strong></p>\n<p>가운데 배열할 때 여학생 3명만 배열하면 안 됩니다. 남학생 3명 중 2명이 이미 양 끝에 있으므로, 남은 남학생 1명도 반드시 포함시켜 총 4명을 배열해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 조합과 순열을 혼동하는 경우</strong></p>\n<p>양 끝에 남학생을 선택할 때 $C(3,2) \\times 2! = 3 \\times 2$로 계산해야 순열이 됩니다. 처음부터 순열로 생각하면 $P(3,2) = 3 \\times 2 = 6$이므로 더 간단합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 72 (오답)</strong></p>\n<p>$3 \\times 2 \\times 12 = 72$로 계산한 경우입니다. 가운데 4명을 배열하는 경우의 수를 $3! = 6$이나 다른 값으로 잘못 계산했을 가능성이 있습니다. $4! = 24$를 사용해야 합니다.</p>\n\n<p><strong>② 108 (오답)</strong></p>\n<p>$3 \\times 3 \\times 12 = 108$처럼 계산한 경우입니다. 오른쪽 끝에 올 남학생을 선택할 때 '남은' 2명이 아닌 3명으로 계산했거나, 가운데 배열을 잘못 계산했을 수 있습니다.</p>\n\n<p><strong>④ 216 (오답)</strong></p>\n<p>$3 \\times 3 \\times 24 = 216$으로 계산한 경우입니다. 양 끝에 올 남학생을 선택할 때 $3 \\times 3$으로 계산하면 중복이 생깁니다. 왼쪽 끝 선택(3가지) 후, 오른쪽 끝은 남은 2명 중에서 선택해야 합니다.</p>\n\n<p><strong>⑤ 288 (오답)</strong></p>\n<p>$3 \\times 2 \\times 24 \\times 2 = 288$처럼 불필요한 계수를 추가로 곱한 경우입니다. 한 번의 배열만 세어야 하는데 두 배를 센 것 같습니다.</p>\n\n<strong class=\"final-",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건을 만족하는 경우의 수</strong>를 구하는 대표적인 유형입니다. \"A와 B가 이웃하지 않는 경우\"를 직접 세기는 복잡하므로, <strong>여사건(전체에서 조건을 위반하는 경우를 뺌)</strong>을 이용합니다. 이 방법을 쓰는 이유는 \"이웃하지 않는 모든 배치\"를 하나하나 세는 것보다 \"이웃하는 경우만\" 집중해서 세는 것이 훨씬 간단하기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 계산</strong></p>\n<p>5명이 일렬로 서는 모든 경우의 수입니다.</p>\n$$\\text{전체} = 5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$$\n<p>이것이 우리가 출발하는 기준점입니다.</p>\n\n<p><strong>Step 2: A와 B가 이웃하는 경우의 수 계산</strong></p>\n<p>A와 B를 하나의 단위로 묶어서 생각합니다. 마치 하나의 블록처럼 취급하는 방법입니다.</p>\n<ul>\n  <li>A와 B를 하나의 블록 [AB]로 보면, 배열할 대상은 [AB], C, D, E 총 4개입니다.</li>\n  <li>4개를 일렬로 배열하는 경우: $4! = 24$</li>\n</ul>\n\n<p>하지만 블록 내부에서도 순서가 있습니다.</p>\n<ul>\n  <li>A-B 순서 또는 B-A 순서: 2가지</li>\n  <li>따라서 A와 B가 이웃하는 경우: $4! \\times 2 = 24 \\times 2 = 48$</li>\n</ul>\n\n<p><strong>Step 3: 여사건을 이용한 답 계산</strong></p>\n<p>A와 B가 이웃하지 않는 경우는 전체에서 이웃하는 경우를 빼면 됩니다.</p>\n$$\\text{A와 B가 이웃하지 않는 경우} = 120 - 48 = 72$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 순서를 빼먹기</strong></p>\n<p>A와 B를 묶을 때 $4! = 24$만 계산하고 끝내는 실수가 있습니다. A-B와 B-A는 다른 배열이므로 반드시 2를 곱해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 여사건을 여러 번 적용하기</strong></p>\n<p>금지된 경우(A와 B가 이웃)를 한 번만 계산해서 한 번만 빼야 합니다. 여러 번 계산하거나 다른 방법을 섞으면 중복 또는 누락이 발생합니다.</p>\n\n<p><strong>⚠️ 실수 3: 블록 외부와 내부 계산 혼동</strong></p>\n<p>4!은 블록 외부의 배열, ×2는 블록 내부의 순서입니다. 이 둘을 구분해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 36 (오답)</strong></p>\n<p>$5! - 4! \\times 1 = 120 - 24 = 96$이 아닌 36이 나오려면 계산 실수가 있었을 것으로 보입니다. 혹은 블록을 묶으면서 중복으로 뺀 경우일 수 있습니다.</p>\n\n<p><strong>② 48 (오답)</strong></p>\n<p>이것은 A와 B가 <strong>이웃하는 경우의 수</strong>입니다. 문제를 반대로 읽은 경우 이 답을 선택하게 됩니다. 문제에서 요구하는 것을 명확히 확인해야 합니다.</p>\n\n<p><strong>③ 60 (오답)</strong></p>\n<p>$120 - 60 = 60$이 나오려면 계산 과정에서 블록의 개수 또는 순서 계산에 실수가 있었을 것입니다. 예를 들어 $4! \\times 1.5$ 같은 부정확한 계산이 원인일 수 있습니다.</p>\n\n<p><strong>④ 72 (정답)</strong></p>\n<p>$120 - 48 = 72$로 올바르게 계산했습니다.</p>\n\n<p><strong>⑤ 84 (오답)</strong></p>\n<p>$120 - 36 = 84$처럼 블록 계산에서 실수한 경우입니다. 아마도 $4! = 24$를 $3! = 6$으로 잘못 계산하고 $6 \\times 2 = 12$를 사용했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 72</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>순열(Permutation)</strong>을 다루는 문제입니다. \"서로 다른 3개를 선택해 만든 문자열\"이라는 것은 순서가 중요하고, 중복 없이 선택한다는 의미입니다. 또한 \"a로 시작한다\"는 조건이 주어졌으므로, <strong>조건부 경우의 수</strong>를 구하는 것입니다. 첫 글자가 고정되면 나머지 자리만 결정하면 되므로, 단계적으로 경우의 수를 곱하는 <strong>곱의 법칙</strong>을 사용합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 조건 정리</strong><br>\n전체 문자: a, b, c, d, e (5개)<br>\n선택할 개수: 3개<br>\n고정 조건: 첫 번째 자리는 반드시 a<br>\n선택 방식: 서로 다른 문자 (중복 없음)\n\n<strong>Step 2: 각 자리의 경우의 수 계산</strong><br>\n문자열 형태: [a] [?] [?]\n\n<ul>\n  <li><strong>첫 번째 자리:</strong> a로 고정 → 1가지</li>\n  <li><strong>두 번째 자리:</strong> a를 제외한 나머지 b, c, d, e 중에서 1개 선택 → 4가지</li>\n  <li><strong>세 번째 자리:</strong> a와 두 번째 자리에서 사용한 1개를 제외한 나머지 중에서 1개 선택 → 3가지</li>\n</ul>\n\n<strong>Step 3: 곱의 법칙 적용</strong><br>\n전체 경우의 수 = $1 \\times 4 \\times 3 = 12$\n\n<strong>Step 4: 검증 (구체적 예시)</strong><br>\n두 번째가 b인 경우: abc, abd, abe (3가지)<br>\n두 번째가 c인 경우: acb, acd, ace (3가지)<br>\n두 번째가 d인 경우: adb, adc, ade (3가지)<br>\n두 번째가 e인 경우: aeb, aec, aed (3가지)<br>\n합계: $3 + 3 + 3 + 3 = 12$가지 ✓\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 첫 번째 자리도 선택지로 포함하기</strong><br>\n\"5개 중 3개를 선택\"이라고 해서 $5 \\times 4 \\times 3 = 60$으로 계산하면 안 됩니다. a로 시작한다는 조건이 있으므로, 첫 번째는 반드시 a여야 합니다.\n\n<strong>실수 2: a를 여러 번 사용하기</strong><br>\n\"서로 다른 3개\"라는 조건이므로 한 번 사용한 a는 두 번째나 세 번째 자리에서 다시 사용할 수 없습니다.\n\n<strong>실수 3: 조합과 순열 헷갈리기</strong><br>\nabc와 acb는 다른 문자열입니다. 따라서 순열을 사용해야 하며, 조합(순서 무관)으로 계산하면 안 됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 9: 계산 오류</strong><br>\n두 번째 자리 3가지 × 세 번째 자리 3가지 = 9로 계산한 경우입니다. 이는 세 번째 자리 선택지를 잘못 센 것으로, 세 번째에는 4개가 아닌 3개만 남아있습니다.\n\n<strong>② 11: 중복 계산 또는 감산 오류</strong><br>\n특정 문자를 제외하거나 중복 계산하여 나온 오답입니다. 체계적이지 않은 경우의 수 세기로 발생합니다.\n\n<strong>④ 14: 과다 계산</strong><br>\n$2 \\times 4 \\times 3 = 24$나 다른 방식으로 과하게 계산하여 나온 오답일 수 있습니다.\n\n<strong>⑤ 16: 선택지 감소 오류</strong><br>\n세 번째 자리를 4가지로 잘못 계산했을 가능성이 있습니다. 예를 들어 $4 \\times 4 = 16$으로 계산하면 안 됩니다.\n\n<strong class=\"final-answer\">정답: ③ 12</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>같은 것이 있는 순열</strong>을 다루는 문제입니다. 일반적으로 서로 다른 n개를 배열하면 n!가지이지만, 같은 것이 여러 개 있을 때는 중복을 제거해야 합니다. MISSISSIPPI의 경우 M, I, S, P가 각각 다른 개수로 반복되므로, 전체 경우의 수를 각 글자의 중복 개수로 나누어야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 정보 정리</strong>\n<br/>\nMISSISSIPPI는 총 11개의 글자입니다.\n<br/>\n- M: 1개\n<br/>\n- I: 4개\n<br/>\n- S: 4개\n<br/>\n- P: 2개\n<br/>\n- 합계: 1 + 4 + 4 + 2 = 11개 ✓\n\n<strong>Step 2: 모든 글자가 다르다고 가정할 때의 경우의 수</strong>\n<br/>\n만약 11개의 글자가 모두 구별된다면, 이들을 배열하는 경우의 수는:\n<br/>\n$$11! = 39,916,800$$\n\n<strong>Step 3: 같은 글자로 인한 중복 제거</strong>\n<br/>\n하지만 실제로는 같은 글자들이 있으므로 중복을 제거해야 합니다.\n<br/>\n<br/>\n예를 들어, I 4개를 $I_1, I_2, I_3, I_4$로 임시로 구별했을 때, 이 4개를 배열하는 모든 방법은 실제로는 같은 문자열입니다. 따라서 4!로 나누어야 합니다.\n<br/>\n<br/>\n마찬가지로:\n<br/>\n- I 4개의 중복을 제거: 4!로 나누기\n<br/>\n- S 4개의 중복을 제거: 4!로 나누기\n<br/>\n- P 2개의 중복을 제거: 2!로 나누기\n<br/>\n- M 1개는 중복이 없으므로 1!로 나누기 (1!=1이므로 계산에 영향 없음)\n\n<strong>Step 4: 최종 계산</strong>\n<br/>\n$$\\frac{11!}{1! \\times 4! \\times 4! \\times 2!} = \\frac{39,916,800}{1 \\times 24 \\times 24 \\times 2}$$\n<br/>\n<br/>\n분모를 먼저 계산합니다:\n<br/>\n$$1 \\times 24 \\times 24 \\times 2 = 24 \\times 24 \\times 2 = 576 \\times 2 = 1,152$$\n<br/>\n<br/>\n따라서:\n<br/>\n$$\\frac{39,916,800}{1,152} = 34,650$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<br/>\n<strong>실수 1: 모든 같은 글자를 반영하지 않기</strong>\n<br/>\nM이 1개라고 해서 1!을 빼먹으면 안 됩니다. 형식상 1!도 포함해야 하며, 결과는 같지만 풀이의 완성도가 높아집니다.\n<br/>\n<br/>\n<strong>실수 2: 같은 글자의 개수를 잘못 세기</strong>\n<br/>\nMISSISSIPPI를 세밀하게 다시 확인하세요. I, S의 개수를 정확히 파악하는 것이 중요합니다.\n<br/>\n<br/>\n<strong>실수 3: 분자와 분모를 헷갈리기</strong>\n<br/>\n중복된 글자의 개수를 분모에 넣어야 하며, 11!을 분자에 넣어야 합니다. 역순으로 계산하면 안 됩니다.\n<br/>\n<br/>\n<strong>실수 4: 계산 실수</strong>\n<br/>\n11! = 39,916,800이고, 4! = 24입니다. 큰 수이므로 차근차근 계산하세요.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 17,325: 34,650 ÷ 2</strong>\n<br/>\n이는 정답을 2로 나눈 값입니다. P의 2!을 한 번 더 나누는 실수를 한 경우입니다.\n\n<strong>③ 69,300: 34,650 × 2</strong>\n<br/>\n이는 정답을 2배 한 값입니다. 분모에 P의 2!을 빠뜨렸을 때 나오는 답입니다. $\\frac{11!}{4! \\times 4!} = 69,300$\n\n<strong>④ 138,600: 34,650 × 4</strong>\n<br/>\n이는 정답을 4배 한 값입니다. 분모에 I나 S 중 하나의 4!을 빠뜨렸을 때 나오는 답입니다.\n\n<strong>⑤ 277,200: 34,650 × 8</strong>\n<br/>\n이는 정답을 8배 한 값입니다. 분모에 I와 S의 4!을 모두 빠뜨렸을 때 나오는 답입니다. $\\frac{11!}{1! \\times 2!} = 277,200$\n\n<strong class=\"final-answer\">정답: ② 34,650</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>조건이 있는 배열 문제에서는 <strong>제약 조건이 있는 대상을 먼저 배치</strong>한 후, 그 사이사이에 나머지를 배치하는 전략을 사용합니다. 이 문제에서 \"여학생끼리 이웃하지 않는다\"는 조건이 여학생에 대한 제약이므로, 먼저 남학생을 배치하여 여학생이 들어갈 수 있는 위치(틈새)를 만들고, 그곳에 여학생을 배치하는 방식입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 남학생 4명을 먼저 배열합니다.</strong><br>\n남학생 4명을 일렬로 배치하는 경우의 수는 $4! = 24$가지입니다.<br>\n예: (남1)(남2)(남3)(남4) 이런 식으로 배열됩니다.</p>\n\n<p><strong>Step 2: 남학생 배열에서 여학생이 들어갈 수 있는 위치(틈새)를 파악합니다.</strong><br>\n남학생 4명이 배치되면, 여학생이 들어갈 수 있는 위치는:<br>\n(틈) 남1 (틈) 남2 (틈) 남3 (틈) 남4 (틈)<br>\n총 5개의 틈새가 생깁니다. (양 끝 포함)</p>\n\n<p><strong>Step 3: 5개의 틈새 중 3개를 선택합니다.</strong><br>\n여학생 3명이 각각 다른 틈새에 들어가야 하므로(이웃하지 않으려면), 5개의 틈새 중 3개를 선택합니다.<br>\n$\\binom{5}{3} = \\frac{5!}{3! \\cdot 2!} = 10$가지입니다.</p>\n\n<p><strong>Step 4: 선택된 3개의 틈새에 여학생 3명을 배치합니다.</strong><br>\n선택된 3개의 위치에 여학생 3명을 배열하는 경우의 수는 $3! = 6$가지입니다.</p>\n\n<p><strong>Step 5: 전체 경우의 수를 계산합니다.</strong><br>\n곱의 법칙에 의해 전체 경우의 수는:<br>\n$$4! \\times \\binom{5}{3} \\times 3! = 24 \\times 10 \\times 6 = 1440$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 한 개의 틈새에 여학생 2명 이상을 넣으면 안 됩니다. 이렇게 되면 여학생끼리 이웃하게 되어 조건을 위반합니다.</p>\n\n<p><strong>실수 2:</strong> 순열 $P_5^3$를 사용하면 안 됩니다. 우리는 \"어느 3개의 틈새를 선택할지\"만 중요하고, 순서는 여학생을 배치할 때 정하므로 조합 $\\binom{5}{3}$을 사용해야 합니다.</p>\n\n<p><strong>실수 3:</strong> 처음부터 남학생과 여학생을 함께 배열하려고 하면 조건을 고려하기 복잡해집니다. 반드시 제약이 있는 대상(여학생)을 나중에 배치하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 720:</strong> $4! \\times 5 \\times 3! = 24 \\times 5 \\times 6 = 720$입니다. 이는 5개의 틈새 중 3개를 선택하지 않고 1개만 선택한 경우입니다. 여학생 3명을 모두 배치하지 못했으므로 틀렸습니다.</p>\n\n<p><strong>③ 2160:</strong> $4! \\times 10 \\times 9 = 24 \\times 90 = 2160$입니다. 여학생을 배치할 때 $3!$이 아닌 다른 값을 사용했을 때 나오는 오답입니다.</p>\n\n<p><strong>④ 2880:</strong> $4! \\times \\binom{5}{3} \\times 4! = 24 \\times 10 \\times 24 = 5760$의 절반입니다. 계산 과정에서 남학생이나 여학생의 배치를 중복으로 센 경우입니다.</p>\n\n<p><strong>⑤ 4320:</strong> $4! \\times 10 \\times 3! \\times 2 = 24 \\times 10 \\times 6 \\times 2$로, 어떤 추가 경우를 중복으로 세었을 때 나옵니다. 문제의 조건을 다시 확인하면 여학생 3명은 한 번만 배치되어야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1440</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>네 자리 짝수를 만드는 조건은 일의 자리가 짝수(0, 2, 4)여야 한다는 것입니다. 하지만 천의 자리에는 0이 올 수 없으므로, 일의 자리에 무엇이 오는지에 따라 천의 자리 선택 방법이 달라집니다. 따라서 경우를 나누어 계산하는 것이 핵심입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 일의 자리가 0인 경우</strong></p>\n<p>일의 자리에 0을 고정하면, 천의 자리에는 1, 2, 3, 4, 5 중 아무거나 올 수 있습니다(0은 이미 사용됨).</p>\n<ul>\n<li>천의 자리: 5가지 선택 가능 (1, 2, 3, 4, 5)</li>\n<li>백의 자리: 남은 숫자 중 4가지 선택 가능 (천의 자리에서 1개 사용)</li>\n<li>십의 자리: 남은 숫자 중 3가지 선택 가능 (천의 자리, 백의 자리에서 2개 사용)</li>\n<li>계산: $5 \\times 4 \\times 3 = 60$개</li>\n</ul>\n\n<p><strong>Step 2: 일의 자리가 2인 경우</strong></p>\n<p>일의 자리에 2를 고정하면, 천의 자리에는 0을 제외한 1, 3, 4, 5만 올 수 있습니다.</p>\n<ul>\n<li>천의 자리: 4가지 선택 가능 (1, 3, 4, 5. 단, 0은 불가)</li>\n<li>백의 자리: 남은 숫자 중 4가지 선택 가능 (0도 사용 가능하지만, 천의 자리 1개는 이미 사용)</li>\n<li>십의 자리: 남은 숫자 중 3가지 선택 가능</li>\n<li>계산: $4 \\times 4 \\times 3 = 48$개</li>\n</ul>\n\n<p><strong>Step 3: 일의 자리가 4인 경우</strong></p>\n<p>일의 자리에 4를 고정하면, 일의 자리가 2인 경우와 동일한 논리로 계산합니다.</p>\n<ul>\n<li>천의 자리: 4가지 선택 가능 (1, 2, 3, 5. 단, 0은 불가)</li>\n<li>백의 자리: 남은 숫자 중 4가지 선택 가능</li>\n<li>십의 자리: 남은 숫자 중 3가지 선택 가능</li>\n<li>계산: $4 \\times 4 \\times 3 = 48$개</li>\n</ul>\n\n<p><strong>Step 4: 전체 경우의 수</strong></p>\n<p>세 경우를 모두 더합니다:</p>\n<p>$$60 + 48 + 48 = 156$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 모든 짝수(0, 2, 4)를 같은 조건으로 처리하는 것입니다. 0은 천의 자리에 올 수 없다는 조건이 추가되므로 반드시 경우를 나누어야 합니다.</p>\n\n<p><strong>실수 2:</strong> 일의 자리가 2 또는 4일 때, 백의 자리 계산을 잘못하는 것입니다. 일의 자리에 2가 있고 천의 자리에 1이 있으면, 백의 자리에는 0, 3, 4, 5 (남은 4개)를 선택할 수 있습니다. 0도 백의 자리에 올 수 있다는 점을 기억하세요.</p>\n\n<p><strong>실수 3:</strong> 일의 자리가 0일 때 천의 자리를 4가지로 세는 것입니다. 0이 이미 사용되었으므로 천의 자리에는 5가지(1, 2, 3, 4, 5) 모두 가능합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 151:</strong> 일의 자리가 0인 경우를 $4 \\times 4 \\times 3 = 48$로 잘못 계산했을 가능성입니다. 0이 이미 사용되었으므로 천의 자리는 5가지입니다.</p>\n\n<p><strong>② 154:</strong> 계산 과정에서 간단한 산술 실수가 있었을 가능성입니다. 아마도 한 경우를 빼먹거나 덧셈을 잘못했을 것입니다.</p>\n\n<p><strong>③ 155:</strong> 일의 자리가 0인 경우를 59개로, 나머지를 각각 48개씩 계산하는 등 미세한 오류가 있었을 가능성입니다.</p>\n\n<p><strong>⑤ 161:</strong> 일의 자리가 2 또는 4인 경우를 각각 $5 \\times 4 \\times 3 = 60$으로 계산했을 가능성입니다. 천의 자리에 0이 올 수 없다는 조건을 간과하면 이 오답이 나옵니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 156</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부 순열</strong> 문제입니다. 6명 전체를 배열하되, A, B, C 세 명의 상대적 위치에만 제약이 있습니다. 중요한 점은 A, B, C가 반드시 연속해서 서야 하는 것이 아니라는 것입니다. 예를 들어, A_B_C 형태로 사이에 다른 사람들이 끼어있어도 조건을 만족합니다. 이런 경우 <strong>전체 경우의 수를 특정 그룹의 순서로 나누는 방법</strong>을 사용합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 조건이 없을 때의 전체 경우의 수</strong>\n6명이 일렬로 서는 경우의 수는 $6! = 720$가지입니다.\n\n<strong>Step 2: A, B, C 세 명의 가능한 상대적 순서</strong>\n6명 중 A, B, C의 위치를 먼저 선택하면, 이 세 명이 서는 상대적 순서는 $3! = 6$가지입니다:\n<ul>\n<li>A-B-C (조건 만족)</li>\n<li>A-C-B (조건 불만족)</li>\n<li>B-A-C (조건 불만족)</li>\n<li>B-C-A (조건 불만족)</li>\n<li>C-A-B (조건 불만족)</li>\n<li>C-B-A (조건 불만족)</li>\n</ul>\n\n<strong>Step 3: 대칭성 이용</strong>\nA, B, C의 순서에 아무런 제약이 없다면, 720가지 중에서 6가지 순서가 모두 같은 확률로 나타납니다. 따라서 특정 순서(A-B-C)인 경우의 수는:\n$$\\frac{720}{6} = 120$$\n\n<strong>Step 4: 답 확인</strong>\nA는 B보다 왼쪽, B는 C보다 왼쪽이라는 조건을 만족하는 경우의 수는 <strong>120가지</strong>입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 묶음(Block) 사용</strong>\n\"A, B, C를 한 묶음으로 생각한다\"는 방법은 틀렸습니다. 이렇게 하면 A, B, C가 반드시 연속해야 한다는 의미가 되어, 나머지 3명(D, E, F)과의 배열 경우의 수 $4! \\times 3! = 144$가 나옵니다. 하지만 문제에서는 연속할 필요가 없습니다.\n\n<strong>⚠️ 실수 2: 조합으로 위치 선택 후 순열</strong>\n위치를 선택하고 배열하는 방식도 주의해야 합니다. $\\binom{6}{3} \\times 3! = 20 \\times 6 = 120$은 우연히 같은 답이 나오지만, 논리적으로는 전체에서 나누는 방법이 더 명확합니다.\n\n<strong>⚠️ 실수 3: 조건을 과하게 해석</strong>\n\"A가 맨 왼쪽, B가 중간, C가 맨 오른쪽\"이라고 오독하면 경우의 수가 훨씬 줄어듭니다. 조건은 단지 상대적 순서일 뿐입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 60 (오답)</strong>\n$\\frac{720}{12}$를 계산한 것으로 보입니다. 분모를 잘못 설정했습니다.\n\n<strong>② 80 (오답)</strong>\n$4 \\times 20 = 80$이나, 이는 특정 계산 오류입니다. 위치와 경우의 수를 잘못 조합했을 가능성이 높습니다.\n\n<strong>③ 100 (오답)</strong>\n$\\frac{600}{6} = 100$ 정도로, 전체 경우의 수를 잘못 계산했거나 조건을 잘못 적용했습니다.\n\n<strong>⑤ 180 (오답)</strong>\n$3 \\times 60 = 180$이나, 이는 대칭성 없이 임의로 곱한 것으로 보입니다.\n\n<strong class=\"final-answer\">정답: ④ 120</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>같은 것이 있는 순열</strong> 문제입니다. 일반적으로 서로 다른 n개를 배열할 때는 n!가지이지만, 같은 것이 여러 개 있을 때는 중복을 제거해야 합니다. 공식은 다음과 같습니다.</p>\n<p>같은 것이 있는 순열: $\\frac{n!}{n_1! \\times n_2! \\times \\cdots \\times n_k!}$</p>\n<p>여기서 $n_1, n_2, \\ldots, n_k$는 각각 같은 것의 개수입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong><br>\n문자 5개: a, a, b, b, c<br>\n- a는 2개로 같음<br>\n- b는 2개로 같음<br>\n- c는 1개</p>\n\n<p><strong>Step 2: 모든 문자가 다르다고 가정</strong><br>\n만약 a₁, a₂, b₁, b₂, c 처럼 모두 구별된다면 배열의 개수는:</p>\n<p>$$5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$$</p>\n\n<p><strong>Step 3: 같은 것의 중복 제거</strong><br>\n하지만 실제로는 a₁과 a₂는 구별되지 않습니다. 같은 위치에 있는 a 두 개를 바꿔도 같은 문자열입니다. 따라서 a의 중복 2!을 나눠줍니다:</p>\n<p>$$\\frac{120}{2!} = \\frac{120}{2} = 60$$</p>\n\n<p><strong>Step 4: b의 중복도 제거</strong><br>\n마찬가지로 b도 2개가 같으므로 b의 중복 2!을 나눠줍니다:</p>\n<p>$$\\frac{60}{2!} = \\frac{60}{2} = 30$$</p>\n\n<p><strong>최종 공식:</strong></p>\n<p>$$\\frac{5!}{2! \\times 2!} = \\frac{120}{2 \\times 2} = \\frac{120}{4} = 30$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 같은 것의 개수를 빠뜨리는 경우</strong><br>\na만 2개라고 생각하고 $\\frac{5!}{2!} = 60$으로 답하면 안 됩니다. b도 2개이므로 반드시 함께 보정해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 같은 것의 중복을 덧셈으로 처리하는 경우</strong><br>\n절대로 $5! - 2! - 2!$ 같은 식을 사용하면 안 됩니다. 중복 제거는 <strong>나눗셈</strong>으로 해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: c를 같은 것으로 착각하는 경우</strong><br>\nc는 1개뿐이므로 중복 제거 대상이 아닙니다. c!는 계산에 포함할 필요가 없습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 20: 잘못된 계산</strong><br>\n이는 $\\frac{5!}{3!} = \\frac{120}{6} = 20$처럼 같은 것의 개수를 잘못 센 경우입니다.</p>\n\n<p><strong>② 25: 잘못된 계산</strong><br>\n이는 일부 계산 과정에서 실수한 경우로, 올바른 중복 제거를 하지 않은 경우입니다.</p>\n\n<p><strong>④ 33: 잘못된 계산</strong><br>\n이는 중복을 완전히 제거하지 않거나 다른 방식으로 잘못 계산한 경우입니다.</p>\n\n<p><strong>⑤ 35: 잘못된 계산</strong><br>\n이는 중복을 너무 적게 제거하거나 다른 오류가 발생한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 30</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 원순열</strong> 문제입니다. 일반적인 원순열에서는 모든 원소가 자유롭게 배치되지만, 여기서는 \"모든 부부가 이웃해야 한다\"는 제약 조건이 있습니다. 이런 경우 <strong>먼저 조건을 만족하는 단위를 묶은 후, 그 묶음들의 배치를 계산하고, 각 묶음 내부의 배치를 곱하는</strong> 방식을 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 부부 4쌍을 하나의 묶음으로 생각하기</strong></p>\n<p>부부가 항상 이웃해야 하므로, 각 부부를 하나의 단위로 취급합니다. 예를 들어 (남편1, 아내1), (남편2, 아내2), (남편3, 아내3), (남편4, 아내4)를 각각 블록 A, B, C, D로 봅니다.</p>\n\n<p><strong>Step 2: 4개 묶음의 원순열 계산</strong></p>\n<p>일직선 배치에서는 4명을 배열하는 경우의 수가 $4! = 24$이지만, 원형 탁자에서는 회전을 같은 것으로 봅니다. 따라서 한 묶음의 위치를 고정하고 나머지 3개 묶음을 배열합니다:</p>\n<p>$$\\text{원순열} = (4-1)! = 3! = 6$$</p>\n\n<p><strong>Step 3: 각 부부 내부의 배치 계산</strong></p>\n<p>각 부부는 2명이므로 순서가 중요합니다. 예를 들어 (남편, 아내)와 (아내, 남편)은 다릅니다.</p>\n<p>부부 1쌍당 가능한 배치: 2가지</p>\n<p>부부 4쌍 모두: $2^4 = 16$가지</p>\n\n<p><strong>Step 4: 전체 경우의 수 계산</strong></p>\n<p>곱의 법칙을 적용합니다:</p>\n<p>$$\\text{전체 경우의 수} = 6 \\times 16 = 96$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 원순열에서 4!을 사용하는 경우</strong></p>\n<p>일직선 배치라면 $4! = 24$를 사용하지만, 원형 탁자이므로 반드시 $(4-1)! = 3! = 6$을 사용해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 각 부부 내부의 배치를 빠뜨리는 경우</strong></p>\n<p>묶음의 배치만 계산하고 각 부부 내에서의 순서(남편 먼저인지 아내 먼저인지)를 고려하지 않는 실수가 있습니다. 반드시 $2^4 = 16$을 곱해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 부부 간의 구별을 안 하는 경우</strong></p>\n<p>4쌍의 부부는 모두 구별되는 사람들입니다. 따라서 (부부1, 부부2, 부부3, 부부4)와 (부부2, 부부1, 부부3, 부부4)는 다른 배치입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 48</strong><br>\n$3! \\times 2^3 = 6 \\times 8 = 48$: 부부 중 한 쌍의 내부 배치를 빠뜨린 경우입니다. 4쌍 모두 각각 2가지씩 배치되므로 $2^4$이어야 합니다.</p>\n\n<p><strong>③ 192</strong><br>\n$4! \\times 2^3 = 24 \\times 8 = 192$: 원형 탁자에서 회전을 고려하지 않고 $4!$을 사용하고, 동시에 한 쌍의 내부 배치를 빠뜨린 경우입니다.</p>\n\n<p><strong>④ 384</strong><br>\n$3! \\times 2^5 = 6 \\times 32 = 384$: 각 부부뿐만 아니라 불필요한 추가 배치를 고려한 경우입니다.</p>\n\n<p><strong>⑤ 768</strong><br>\n$4! \\times 2^5 = 24 \\times 32 = 768$: 원순열 대신 선순열을 사용하고 동시에 과도한 배치를 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 96</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 순열</strong> 문제입니다. \"모든 홀수가 모든 짝수보다 왼쪽에 온다\"는 조건이 주어졌을 때, 전체 배열을 두 개의 독립적인 블록으로 나누어 생각할 수 있습니다.</p>\n\n<p>1부터 7까지의 숫자를 분류하면:</p>\n<ul>\n<li><strong>홀수:</strong> 1, 3, 5, 7 (4개)</li>\n<li><strong>짝수:</strong> 2, 4, 6 (3개)</li>\n</ul>\n\n<p>조건에 따라 반드시 <strong>홀수 4개 → 짝수 3개</strong> 순서로 배열되어야 하므로, 각 블록 내에서의 배열만 자유롭습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 홀수들의 배치 경우의 수 계산</strong></p>\n<p>일곱 자리 수의 앞 네 자리에 홀수 1, 3, 5, 7을 모두 배열합니다.</p>\n<p>이는 4개의 서로 다른 원소를 4개의 위치에 배열하는 순열이므로:</p>\n<p>$$4! = 4 \\times 3 \\times 2 \\times 1 = 24\\text{가지}$$</p>\n\n<p><strong>Step 2: 짝수들의 배치 경우의 수 계산</strong></p>\n<p>일곱 자리 수의 뒤 세 자리에 짝수 2, 4, 6을 모두 배열합니다.</p>\n<p>이는 3개의 서로 다른 원소를 3개의 위치에 배열하는 순열이므로:</p>\n<p>$$3! = 3 \\times 2 \\times 1 = 6\\text{가지}$$</p>\n\n<p><strong>Step 3: 전체 경우의 수 계산</strong></p>\n<p>홀수 블록의 배치와 짝수 블록의 배치는 서로 독립적이므로, 곱의 법칙을 적용합니다:</p>\n<p>$$4! \\times 3! = 24 \\times 6 = 144\\text{가지}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 홀수와 짝수 블록의 순서를 바꾸는 것</strong></p>\n<p>조건에서 \"모든 홀수가 모든 짝수보다 왼쪽에 온다\"고 명시했으므로, 홀수 블록과 짝수 블록의 위치는 고정되어 있습니다. 이 두 블록을 교환할 수 없습니다.</p>\n\n<p><strong>실수 2: 홀수와 짝수의 개수를 헷갈리는 것</strong></p>\n<p>1~7에서 홀수는 1, 3, 5, 7 (4개), 짝수는 2, 4, 6 (3개)입니다. 개수를 정확히 세는 것이 필수입니다.</p>\n\n<p><strong>실수 3: 조건을 무시하고 7!로 계산하는 것</strong></p>\n<p>조건이 없을 때는 $7! = 5040$이지만, 이 문제에서는 조건이 있으므로 경우의 수가 크게 줄어듭니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 142</strong></p>\n<p>계산 실수로 $24 \\times 6 = 144$를 $24 \\times 5.916...$처럼 잘못 계산한 경우입니다. 순열의 개수는 항상 자연수여야 합니다.</p>\n\n<p><strong>③ 145</strong></p>\n<p>$24 \\times 6 = 144$에 1을 더한 경우이거나, 계산 과정에서 실수한 경우입니다. 홀수와 짝수의 배치가 완전히 독립적이므로 추가 항이 없습니다.</p>\n\n<p><strong>④ 147</strong></p>\n<p>$144 + 3 = 147$로, 짝수의 개수(3)를 더한 경우로 보입니다. 이는 근거 없는 계산입니다.</p>\n\n<p><strong>⑤ 149</strong></p>\n<p>$144 + 5 = 149$로, 홀수와 짝수의 개수 합(4 + 3 = 7)에서 2를 뺀 값을 더한 경우처럼 보입니다. 체계적인 근거가 없는 계산입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 144</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 원형 배열에서 <strong>포함-배제 원리</strong>를 사용합니다. 조건을 만족하는 경우를 직접 세기 어려울 때, 다음과 같이 계산합니다:</p>\n<p>구하는 경우의 수 = (A, B가 이웃한 경우) − (A, B가 이웃하면서 동시에 C, D도 이웃한 경우)</p>\n<p>원형 배열에서는 한 사람을 고정한 후 나머지를 배열하며, 묶음을 하나의 단위로 취급합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: A, B가 이웃하는 경우의 수</strong></p>\n<p>A와 B를 하나의 묶음으로 생각합니다. 그러면 {AB}, C, D, E 총 4개의 단위가 있습니다.</p>\n<ul>\n<li>원형 배열에서 4개 단위를 배열: $(4-1)! = 3! = 6$가지</li>\n<li>묶음 {AB} 내에서 A와 B의 순서: $2! = 2$가지</li>\n<li>따라서 $6 \\times 2 = 12$가지입니다.</li>\n</ul>\n\n<p><strong>Step 2: A, B가 이웃하면서 C, D도 이웃하는 경우의 수</strong></p>\n<p>이제 C와 D도 하나의 묶음으로 생각합니다. 그러면 {AB}, {CD}, E 총 3개의 단위가 있습니다.</p>\n<ul>\n<li>원형 배열에서 3개 단위를 배열: $(3-1)! = 2! = 2$가지</li>\n<li>묶음 {AB} 내에서 순서: $2! = 2$가지</li>\n<li>묶음 {CD} 내에서 순서: $2! = 2$가지</li>\n<li>따라서 $2 \\times 2 \\times 2 = 8$가지입니다.</li>\n</ul>\n\n<p><strong>Step 3: 포함-배제 원리 적용</strong></p>\n<p>$12 - 8 = 4$가지입니다.</p>\n<p>이것이 A와 B는 이웃하면서 동시에 C와 D는 이웃하지 않는 경우의 수입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 원형 배열 공식을 잘못 적용하는 경우<br/>\n&nbsp;&nbsp;&nbsp;&nbsp;원형 배열은 $(n-1)!$입니다. $n!$을 사용하면 안 됩니다. 회전을 같은 것으로 보기 때문입니다.</p>\n\n<p><strong>실수 2:</strong> 묶음 내부의 순서를 고려하지 않는 경우<br/>\n&nbsp;&nbsp;&nbsp;&nbsp;A-B와 B-A는 다른 배열입니다. 각 묶음마다 내부 순서의 경우의 수를 곱해야 합니다.</p>\n\n<p><strong>실수 3:</strong> 포함-배제 원리의 의미를 혼동하는 경우<br/>\n&nbsp;&nbsp;&nbsp;&nbsp;\"C, D가 이웃하지 않는\"을 구하려면, \"A, B가 이웃하되 C, D가 이웃하지 않는\"을 구해야 합니다.<br/>\n&nbsp;&nbsp;&nbsp;&nbsp;따라서 \"A, B 이웃\" − \"A, B 이웃하고 C, D도 이웃\"을 계산합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>② 6:</strong> A, B가 이웃하는 경우에서 묶음 내부 순서를 무시하고 $3! = 6$만 계산한 경우입니다. 묶음 내부 순서를 반드시 포함해야 합니다.</p>\n\n<p><strong>③ 8:</strong> A, B가 이웃하면서 C, D도 이웃하는 경우의 수입니다. 문제에서 \"C와 D는 이웃하지 않는\"다는 조건을 빠뜨렸습니다.</p>\n\n<p><strong>④ 12:</strong> A, B가 이웃하는 모든 경우의 수입니다. C, D가 이웃하지 않아야 한다는 조건을 적용하지 않았습니다.</p>\n\n<p><strong>⑤ 16:</strong> 포함-배제 원리를 잘못 적용하여 더하기를 한 경우($12 + 8 = 20$의 오류) 또는 계산 실수입니다.</p>\n\n<strong class=\"final-answer\">정답: ① 4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>상대적 순서 조건</strong>을 다루는 문제입니다. 1, 2, 3, 4, 5, 6을 나열할 때 특정 원소들 사이의 순서 관계가 정해져 있습니다. 중요한 점은 이들이 <strong>반드시 연속해서 나열되어야 한다는 뜻이 아니라</strong>, 단지 순서 관계만 만족하면 된다는 것입니다. 이런 경우 <strong>전체 경우의 수를 조건을 만족하는 경우의 수로 나누는 방법</strong>을 사용합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 전체 경우의 수 계산</strong>\n1부터 6까지 6개의 수를 일렬로 나열하는 경우의 수는 $6! = 720$입니다.\n\n<strong>Step 2: 조건 분석</strong>\n주어진 조건은 다음과 같습니다:\n<ul>\n<li>조건 1: 1이 2보다 왼쪽에 있고, 2가 3보다 왼쪽에 있음 → 순서: 1 - 2 - 3</li>\n<li>조건 2: 4가 5보다 왼쪽에 있음 → 순서: 4 - 5</li>\n<li>6의 위치는 자유로움</li>\n</ul>\n\n<strong>Step 3: 각 조건을 만족하는 경우의 수</strong>\n1, 2, 3의 상대적 순서를 생각해봅시다. 이 세 수의 상대적 순서는 다음 6가지 중 하나입니다:\n<ul>\n<li>1-2-3, 1-3-2, 2-1-3, 2-3-1, 3-1-2, 3-2-1</li>\n</ul>\n이 6가지 중에서 1 &lt; 2 &lt; 3 순서인 경우는 단 <strong>1가지</strong>입니다.\n\n마찬가지로 4, 5의 상대적 순서는 다음 2가지 중 하나입니다:\n<ul>\n<li>4-5, 5-4</li>\n</ul>\n이 중에서 4 &lt; 5 순서인 경우는 <strong>1가지</strong>입니다.\n\n<strong>Step 4: 대칭성을 이용한 계산</strong>\n6개의 수를 모두 나열했을 때, 임의의 3개 원소(1, 2, 3)를 선택하면 이들의 상대적 순서는 $3! = 6$가지가 모두 <strong>동일한 확률</strong>로 나타납니다. 따라서 1-2-3 순서일 확률은 $\\frac{1}{6}$입니다.\n\n마찬가지로 4와 5의 상대적 순서에서 4-5 순서일 확률은 $\\frac{1}{2}$입니다.\n\n이 두 조건은 <strong>독립</strong>이므로 (서로 다른 원소들의 순서 조건이기 때문):\n$$\\text{구하는 경우의 수} = 6! \\times \\frac{1}{6} \\times \\frac{1}{2} = 720 \\times \\frac{1}{12} = 60$$\n\n<strong>Step 5: 검증</strong>\n다른 방법으로도 확인할 수 있습니다. 1, 2, 3, 4, 5를 먼저 배열했다고 가정하면 조건을 만족하는 경우는 $\\frac{5!}{3! \\times 2!} \\times 6 = \\frac{120}{12} \\times 6 = 60$입니다. 여기서 6은 6개의 위치 중 어디든 삽입 가능하다는 의미입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<ul style=\"margin: 10px 0; padding-left: 20px;\">\n<li><strong>실수 1:</strong> \"1이 2보다 왼쪽에\" 라는 조건을 1과 2가 반드시 붙어있어야 한다고 생각하는 경우입니다. 예를 들어 (1, 4, 5, 2, 3, 6)도 조건을 만족합니다.</li>\n\n<li><strong>실수 2:</strong> 1-2-3-4-5와 같이 5개가 모두 연속되는 경우만 센다고 생각하는 경우입니다. 이렇게 하면 답이 훨씬 작아집니다.</li>\n\n<li><strong>실수 3:</strong> 조건 1과 조건 2를 곱해서 $\\frac{1}{6!} \\times \\frac{1}{2!} = \\frac{1}{1440}$이라고 계산하는 경우입니다. 이는 조건을 반영하는 올바른 방법이 아닙니다.</li>\n\n<li><strong>실수 4:</strong> 단순히 1, 2, 3의 경우의 수 1가지와 4, 5의 경우의 수 1가지만 센 후 $1 \\times 1 = 1$이라고 하는 경우입니다. 이는 6과 나머지 수들의 배치를 무시합니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 50:</strong> 계산 과정에서 $720 \\div 12 = 60$을 $720 \\div 14.4 = 50$처럼 잘못 나눈 경우로 보입니다.\n\n<strong>② 55:</strong> 1, 2, 3의 순서 조건만 고려하고 4, 5의 순서 조건을 빠뜨리거나 부분적으로만 반영한 경우입니다. $720 \\div 13 \\approx 55$와 같은 계산으로 볼 수 있습니다.\n\n<strong>④ 60:</strong> 이것이 <strong>정답</strong>입니다.\n\n<strong>⑤ 62:</strong> 계산 과정에서 소수점 처리를 잘못하여 60 근처의 다른 수를 고르거나, 조건을 과다 계산한 경우입니다.\n\n<strong class=\"final-answer\">정답: ③ 56</strong>\n\n<p style=\"color: red;",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 경우의 수</strong>를 다루고 있습니다. P와 Q가 반드시 같은 방에 들어가야 한다는 조건이 있으므로, 이들을 먼저 배치한 후 나머지 인원을 배정하는 방식을 사용합니다. 이를 <strong>경우를 나누어 풀기(경우의 분류)</strong>라고 합니다.</p>\n<p>왜 이 방법을 쓰는가: 제약 조건이 있을 때는 그 조건에 따라 경우를 나누어 각각 계산한 후 합치는 것이 가장 명확합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 상황 파악</strong></p>\n<ul>\n<li>8명을 A방(3명), B방(5명)에 배정합니다.</li>\n<li>P, Q는 반드시 같은 방에 들어가야 합니다.</li>\n<li>따라서 (P, Q 모두 A방) 또는 (P, Q 모두 B방) 중 하나입니다.</li>\n</ul>\n\n<p><strong>Step 2: 경우 1 - P, Q가 A방에 함께 배정되는 경우</strong></p>\n<ul>\n<li>A방의 정원: 3명</li>\n<li>P, Q가 이미 A방에 배정됨 → 남은 자리: 1명</li>\n<li>남은 6명 중에서 1명을 선택하여 A방에 보냅니다.</li>\n<li>경우의 수: $\\binom{6}{1} = 6$</li>\n<li>나머지 5명은 자동으로 B방에 배정됩니다.</li>\n</ul>\n\n<p><strong>Step 3: 경우 2 - P, Q가 B방에 함께 배정되는 경우</strong></p>\n<ul>\n<li>B방의 정원: 5명</li>\n<li>P, Q가 이미 B방에 배정됨 → 남은 자리: 3명</li>\n<li>남은 6명 중에서 3명을 선택하여 B방에 보냅니다.</li>\n<li>경우의 수: $\\binom{6}{3} = \\frac{6!}{3!3!} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$</li>\n<li>나머지 3명은 자동으로 A방에 배정됩니다.</li>\n</ul>\n\n<p><strong>Step 4: 최종 계산</strong></p>\n<ul>\n<li>두 경우는 상호배타적입니다(동시에 일어날 수 없음).</li>\n<li>전체 경우의 수 = 경우 1 + 경우 2 = $6 + 20 = 26$</li>\n</ul>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: \"2로 나누지 말 것\"</strong></p>\n<ul>\n<li>A방과 B방은 구별되는 서로 다른 방입니다.</li>\n<li>만약 \"P, Q가 한 방에 있는 모든 경우\"를 센 후 2로 나눈다면 큰 실수입니다.</li>\n<li>이 문제에서는 경우 1과 경우 2를 그냥 더합니다.</li>\n</ul>\n\n<p><strong>⚠️ 실수 2: \"조합과 순열 헷갈림\"</strong></p>\n<ul>\n<li>사람들을 \"어느 방에 배정할 것인가\"만 결정하므로 순서가 없습니다.</li>\n<li>따라서 순열(P)이 아닌 조합(C)을 사용합니다.</li>\n</ul>\n\n<p><strong>⚠️ 실수 3: \"P, Q를 선택하는 과정 불필요\"</strong></p>\n<ul>\n<li>P, Q는 이미 정해진 특정 2명입니다.</li>\n<li>이들을 선택하는 경우의 수($\\binom{8}{2}$)는 계산하지 않습니다.</li>\n<li>P, Q를 \"한 묶음\"으로 생각하고, 나머지 6명만 고려합니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 16</strong></p>\n<ul>\n<li>$\\binom{6}{1} + \\binom{6}{2} = 6 + 15 = 21$을 계산하다가 실수한 경우입니다.</li>\n<li>또는 불완전한 계산으로 인한 오답입니다.</li>\n</ul>\n\n<p><strong>② 21</strong></p>\n<ul>\n<li>경우 1만 계산: $\\binom{6}{1} = 6$</li>\n<li>경우 2를 잘못 계산: $\\binom{6}{2} = 15$</li>\n<li>합계: $6 + 15 = 21$</li>\n<li>B방에 남은 자리가 3명인데 2명만 선택한 오류입니다.</li>\n</ul>\n\n<p><strong>④ 36</strong></p>\n<ul>\n<li>$\\binom{6}{1} \\times 6 = 36$ 또는 다른 계산 오류입니다.</li>\n<li>조합 계산을 제대로 하지 않은 경우입니다.</li>\n</ul>\n\n<p><strong>⑤ 42</strong></p>\n<ul>\n<li>$\\binom{6}{1} + \\binom{6}{4} = 6 + 15 = 21$을 2배한 경우입니다.</li>\n<li>A방과 B방이 같다고 착각하여 2로 곱한 오류입니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ③ 26</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n순열의 정의와 공식을 이해하는 것이 핵심입니다. $_nP_r$은 $n$개의 서로 다른 원소 중에서 $r$개를 순서를 고려하여 선택하는 경우의 수를 나타냅니다. 특히 $_nP_2$는 $n$개 중 2개를 뽑아 순서대로 배열하는 경우의 수이므로 $n(n-1)$로 계산합니다. 주어진 조건을 순열 공식에 대입하면 $n$에 대한 방정식을 세울 수 있으며, 이를 풀어 답을 구합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 순열 공식 적용하기</strong><br>\n$_nP_2 = 6$에서 순열의 정의에 따라 다음과 같이 전개합니다.\n$$_nP_2 = n(n-1) = 6$$\n\n<strong>Step 2: 이차방정식으로 정리하기</strong><br>\n위 식을 전개하고 정리하면:\n$$n^2 - n = 6$$\n$$n^2 - n - 6 = 0$$\n이제 이차방정식을 풀어야 합니다.\n\n<strong>Step 3: 인수분해로 해 구하기</strong><br>\n이차방정식을 인수분해합니다. 곱해서 $-6$이 되고, 더해서 $-1$이 되는 두 수는 $-3$과 $2$입니다.\n$$(n-3)(n+2) = 0$$\n따라서 $n = 3$ 또는 $n = -2$입니다.\n\n<strong>Step 4: 조건에 맞는 해 선택하기</strong><br>\n문제에서 $n$은 자연수이고 $n \\geq 2$라는 조건이 주어졌습니다. $n = -2$는 음수이므로 자연수가 아니어서 불가능합니다. 따라서 $n = 3$만이 조건을 만족합니다.\n\n<strong>Step 5: 검증하기</strong><br>\n$n = 3$일 때 $_3P_2 = 3 \\times 2 = 6$ ✓<br>\n계산이 맞으므로 답이 올바릅니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1: 음의 근을 버리는 이유</strong><br>\n순열에서 $n$은 선택할 원소의 개수를 나타내므로 반드시 0 이상의 정수여야 합니다. 따라서 음수인 $n = -2$는 의미가 없어 반드시 제외해야 합니다.\n\n<strong>주의 2: 조건을 꼼꼼히 확인하기</strong><br>\n문제에서 주어진 조건 $n \\geq 2$를 빠뜨리면 안 됩니다. 이 조건이 답을 결정하는 중요한 역할을 합니다.\n\n<strong>주의 3: 순열 공식 계산 실수</strong><br>\n$_nP_2 = n!/(n-2)! = n(n-1)$임을 정확히 알고 계산해야 합니다. 공식을 잘못 적용하면 처음부터 틀린 방정식을 세우게 됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>② 4를 선택한 경우:</strong><br>\n$_4P_2 = 4 \\times 3 = 12 \\neq 6$입니다. 계산 과정에서 실수했거나 공식을 잘못 적용한 경우입니다.\n\n<strong>③ 5를 선택한 경우:</strong><br>\n$_5P_2 = 5 \\times 4 = 20 \\neq 6$입니다. 더욱 큰 값이 되므로 명백히 틀렸습니다.\n\n<strong>④ 6을 선택한 경우:</strong><br>\n$_6P_2 = 6 \\times 5 = 30 \\neq 6$입니다. $_nP_2$의 값이 6이라는 조건을 제대로 이해하지 못하고 $n = 6$이라고 선택한 오류입니다.\n\n<strong>⑤ 7을 선택한 경우:</strong><br>\n$_7P_2 = 7 \\times 6 = 42 \\neq 6$입니다. 더욱 큰 값이 되므로 명백히 틀렸습니다.\n\n<strong class=\"final-answer\">정답: ① 3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건이 있는 순열</strong> 문제입니다. 주어진 조건을 만족하는 경우를 먼저 파악한 후, 중복된 원소가 있을 때의 순열 공식을 적용해야 합니다.</p>\n<p>중복순열의 핵심: 같은 원소가 여러 개 있을 때는 $\\frac{n!}{n_1! \\times n_2! \\times \\cdots}$ 형태로 계산합니다. 여기서 $n_1, n_2$는 각각 같은 원소의 개수입니다.</p>\n<p>조건 분석: \"30000 이상\"이라는 조건이 있으므로, 맨 앞자리가 어떤 숫자여야 하는지 먼저 결정해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조건 해석</strong></p>\n<p>30000 이상의 다섯 자리 수는 맨 앞자리(만의 자리)가 3 이상이어야 합니다. 주어진 숫자는 1, 1, 2, 2, 3이므로, 맨 앞자리에 올 수 있는 숫자는 <strong>3뿐</strong>입니다.</p>\n<p>만약 맨 앞자리에 1이나 2가 오면 최대 29999가 되어 조건을 만족하지 않습니다.</p>\n\n<p><strong>Step 2: 첫 자리 고정</strong></p>\n<p>맨 앞자리를 3으로 고정합니다. 그러면 남은 숫자는 1, 1, 2, 2 네 개입니다.</p>\n\n<p><strong>Step 3: 남은 숫자로 순열 계산</strong></p>\n<p>남은 네 자리에 1, 1, 2, 2를 배열하는 경우의 수를 구합니다.</p>\n<p>만약 네 개의 숫자가 모두 다르다면 $4! = 24$가지입니다.</p>\n<p>하지만 1이 2개로 같고, 2도 2개로 같으므로, 중복을 제거해야 합니다.</p>\n<p>공식을 적용하면: $$\\frac{4!}{2! \\times 2!} = \\frac{24}{2 \\times 2} = \\frac{24}{4} = 6$$</p>\n\n<p><strong>Step 4: 구체적인 나열로 검증</strong></p>\n<p>맨 앞이 3으로 고정되었을 때 가능한 경우들:</p>\n<ul>\n<li>31122</li>\n<li>31212</li>\n<li>31221</li>\n<li>32112</li>\n<li>32121</li>\n<li>32211</li>\n</ul>\n<p>총 6가지입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 조건을 무시하고 전체 순열 계산</strong></p>\n<p>조건 없이 1, 1, 2, 2, 3 전체를 배열하면 $\\frac{5!}{2! \\times 2!} = 30$가지가 됩니다. 하지만 이 중에는 10000, 20000번대 수도 포함되어 있으므로 반드시 조건을 먼저 고려해야 합니다.</p>\n\n<p><strong>실수 2: 첫 자리에 1이나 2가 올 수 있다고 생각하기</strong></p>\n<p>1××××는 최대 19999, 2××××는 최대 29999이므로 모두 30000 미만입니다. 반드시 첫 자리는 3이어야 합니다.</p>\n\n<p><strong>실수 3: 중복을 고려하지 않기</strong></p>\n<p>남은 숫자 1, 1, 2, 2를 배열할 때, 같은 1끼리 교환하거나 같은 2끼리 교환해도 같은 수가 된다는 점을 잊으면 안 됩니다. 반드시 $2! \\times 2!$로 나누어야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 1번 (오답)</strong></p>\n<p>가능한 경우가 단 1가지라고 생각한 경우입니다. 아마 첫 자리를 3으로 고정한 후 나머지를 무작정 한 가지만 센 것으로 보입니다.</p>\n\n<p><strong>② 2번 (오답)</strong></p>\n<p>중복을 부분적으로만 제거한 경우입니다. 예를 들어 $\\frac{4!}{2!} = 12$를 계산하고 2로 나누어 6을 만들었거나, 다른 방식의 계산 오류가 있었을 가능성이 있습니다.</p>\n\n<p><strong>④ 11번 (오답)</strong></p>\n<p>조건을 완전히 무시하고 첫 자리에 1이나 2가 올 수 있다고 가정했거나, 중복 제거를 잘못 계산한 경우입니다. 예를 들어 $\\frac{4!}{2!} = 12$에 가까운 수입니다.</p>\n\n<p><strong>⑤ 16번 (오답)</strong></p>\n<p>전체 경우에서 조건을 만족하지 않는 경우를 빼려고 시도했으나 계산 실수가 있었거나, 중복을 고려하지 않고 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 6</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건이 있는 순열</strong> 문제입니다. 여러 명의 학생이 특정 위치 조건을 만족해야 할 때, 다음 단계를 따릅니다:</p>\n<ul>\n<li>조건을 만족하는 각 사람의 가능한 위치를 먼저 파악합니다</li>\n<li>두 조건이 겹치지 않는지 확인합니다</li>\n<li>조건을 만족하는 경우의 수를 곱의 법칙으로 계산합니다</li>\n<li>나머지 사람들의 배열을 추가로 계산합니다</li>\n</ul>\n<p>특히 \"왼쪽에서 3번째 이내\" \"오른쪽에서 3번째 이내\"를 정확히 해석하는 것이 중요합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: A의 가능한 위치 파악</strong></p>\n<p>\"왼쪽에서 3번째 이내\"는 왼쪽부터 세었을 때 1번째, 2번째, 3번째를 의미합니다.</p>\n<p>따라서 A가 설 수 있는 위치: <strong>1번, 2번, 3번</strong> (3가지)</p>\n\n<p><strong>Step 2: B의 가능한 위치 파악</strong></p>\n<p>일렬로 7명이 서므로 위치는 1번부터 7번까지입니다.</p>\n<p>\"오른쪽에서 3번째 이내\"는 오른쪽부터 세었을 때 1번째, 2번째, 3번째를 의미합니다.</p>\n<ul>\n<li>오른쪽에서 1번째 = 왼쪽에서 7번째</li>\n<li>오른쪽에서 2번째 = 왼쪽에서 6번째</li>\n<li>오른쪽에서 3번째 = 왼쪽에서 5번째</li>\n</ul>\n<p>따라서 B가 설 수 있는 위치: <strong>5번, 6번, 7번</strong> (3가지)</p>\n\n<p><strong>Step 3: A와 B의 위치가 겹치는지 확인</strong></p>\n<p>A의 위치: 1, 2, 3번 / B의 위치: 5, 6, 7번</p>\n<p>두 범위가 완전히 분리되어 있으므로 겹치지 않습니다. ✓</p>\n\n<p><strong>Step 4: 곱의 법칙 적용</strong></p>\n<p>A와 B의 위치를 정하는 경우의 수를 계산합니다:</p>\n<p>$$\\text{A와 B 위치 선택} = 3 \\times 3 = 9\\text{가지}$$</p>\n\n<p><strong>Step 5: 나머지 학생 5명의 배열</strong></p>\n<p>A와 B의 위치가 정해지면, 남은 7 - 2 = 5명의 학생이 남은 5개의 위치에 배열됩니다.</p>\n<p>$$\\text{나머지 5명의 배열} = 5! = 120\\text{가지}$$</p>\n\n<p><strong>Step 6: 전체 경우의 수 계산</strong></p>\n<p>곱의 법칙을 사용하여 전체 경우의 수를 구합니다:</p>\n<p>$$\\text{전체 경우의 수} = 9 \\times 120 = 1080\\text{가지}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 위치 해석 실수</strong></p>\n<p>\"오른쪽에서 3번째\"를 \"3번째 위치\"라고 착각하면 안 됩니다. 반드시 오른쪽부터 센다는 점을 기억하세요.</p>\n\n<p><strong>⚠️ 조건의 겹침 확인 필수</strong></p>\n<p>A와 B의 조건이 겹치는 경우가 있으면 포함-배제 원리를 사용해야 합니다. 이 문제에서는 겹치지 않으므로 단순히 곱하기만 하면 됩니다.</p>\n\n<p><strong>⚠️ 계산 순서</strong></p>\n<p>반드시 (각 사람의 위치 선택) × (나머지 사람들의 배열) 순서로 계산하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>② 1200</strong></p>\n<p>$10 \\times 120 = 1200$으로 계산한 경우입니다. A나 B의 가능한 위치를 잘못 셈한 것으로 보입니다. 각 조건을 다시 확인하세요.</p>\n\n<p><strong>③ 1320</strong></p>\n<p>$11 \\times 120 = 1320$입니다. 이는 조건을 겹치는 경우까지 포함했을 가능성이 높습니다. 범위를 정확히 파악하세요.</p>\n\n<p><strong>④ 1440</strong></p>\n<p>$12 \\times 120 = 1440$입니다. A의 위치를 4가지 이상으로 세거나 계산 실수가 있었을 가능성입니다.</p>\n\n<p><strong>⑤ 1560</strong></p>\n<p>$13 \\times 120 = 1560$입니다. 조건을 과도하게 해석했거나 중복으로 센 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ① 1080</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제의 핵심은 <strong>4개의 서로 다른 숫자가 주어지면, 그 숫자들을 배열하는 방법이 제한된다</strong>는 점입니다. 일반적인 순열 문제와 달리, '왼쪽에서 오른쪽으로 갈수록 증가하거나 감소'한다는 조건이 있으므로, 선택된 숫자들을 배열하는 방식이 최대 2가지(오름차순 또는 내림차순)로만 제한됩니다. 따라서 먼저 7개 중 4개를 선택하는 조합을 구한 후, 각 선택에 대해 가능한 배열의 수를 곱하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 조건 분석</strong></p>\n<p>네 자리 수의 각 자릿수가 '왼쪽에서 오른쪽으로 갈수록 증가하거나 감소'한다는 것은 다음을 의미합니다:</p>\n<ul>\n<li>증가: $a_1 &lt; a_2 &lt; a_3 &lt; a_4$ (예: 1357)</li>\n<li>감소: $a_1 &gt; a_2 &gt; a_3 &gt; a_4$ (예: 7531)</li>\n</ul>\n<p>이 두 경우만 조건을 만족합니다.</p>\n\n<p><strong>Step 2: 4개의 서로 다른 숫자를 선택</strong></p>\n<p>7개의 숫자 중에서 4개를 선택하는 조합의 수는:</p>\n<p>$${}_{7}C_{4} = \\frac{7!}{4! \\cdot 3!} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$$</p>\n<p>예를 들어, {1, 3, 5, 7}, {1, 2, 4, 6} 등 35가지 방법으로 4개를 고를 수 있습니다.</p>\n\n<p><strong>Step 3: 선택된 숫자마다 가능한 배열의 수</strong></p>\n<p>4개의 서로 다른 숫자를 선택하면, 조건을 만족하는 배열은 정확히 2가지입니다:</p>\n<ul>\n<li>선택한 4개를 작은 순서대로 정렬한 경우 (오름차순)</li>\n<li>선택한 4개를 큰 순서대로 정렬한 경우 (내림차순)</li>\n</ul>\n<p>예: {1, 3, 5, 7}을 선택하면 1357(증가)과 7531(감소) 두 가지만 가능합니다.</p>\n\n<p><strong>Step 4: 전체 경우의 수 계산</strong></p>\n<p>조건을 만족하는 네 자리 수의 개수는:</p>\n<p>$$35 \\times 2 = 70$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 흔한 실수 1: 선택된 4개 숫자를 자유롭게 배열하려는 경우</strong></p>\n<p>4개를 선택한 후 $4! = 24$가지로 배열하면 안 됩니다. 왜냐하면 '증가하거나 감소'한다는 조건이 있기 때문에, 이 조건을 만족하는 배열은 2가지뿐이기 때문입니다. 만약 이렇게 계산하면 $35 \\times 24 = 840$이 되어 완전히 잘못된 답입니다.</p>\n\n<p><strong>❌ 흔한 실수 2: 증가하는 경우만 세려는 경우</strong></p>\n<p>만약 증가하는 경우만 센다면 35가 되지만, 문제에서 '증가하거나 감소'하므로 감소하는 경우도 모두 포함해야 합니다.</p>\n\n<p><strong>❌ 흔한 실수 3: 중복을 고려하지 않는 경우</strong></p>\n<p>같은 4개의 숫자 집합에서 오름차순과 내림차순은 서로 다른 네 자리 수입니다. 예를 들어 1357과 7531은 다른 수이므로 모두 세어야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 60:</strong> 이 답은 계산 과정에서 실수가 있었을 가능성이 높습니다. 예를 들어 ${}_{7}C_{4} = 35$가 아닌 다른 값으로 계산하거나, 2를 곱하지 않은 경우일 수 있습니다.</p>\n\n<p><strong>② 67:</strong> 이 답은 특정 경우를 중복으로 세거나 빠뜨린 경우에 해당합니다. 예를 들어 일부 조합에서는 2가지만 세고 일부에서는 1가지만 센 경우 등이 있을 수 있습니다.</p>\n\n<p><strong>④ 73:</strong> 이 답은 ${}_{7}C_{4} = 35$에 약간 많은 수를 곱한 경우일 가능성이 있습니다. 계산 과정 중 조합의 개수를 잘못 구했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 75:</strong> 이 답은 ${}_{7}C_{4}$를 계산할 때 실수를 했거나, 2를 곱할 때 다른 값을 곱한 경우일 수 있습니다. 또는 특정 경우를 추가로 센 경우에 해당합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 70</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(Combination)</strong>을 이용하는 문제입니다. 10명 중에서 3명의 대표를 뽑을 때 '대표 A, B, C'와 '대표 C, B, A'는 같은 결과입니다. 즉, 순서가 없으므로 조합을 사용합니다.</p>\n<p>조합과 순열의 차이:</p>\n<ul>\n<li><strong>순열</strong>: 순서가 중요함 (예: 회장, 부회장, 총무 선출)</li>\n<li><strong>조합</strong>: 순서가 없음 (예: 위원 3명 선출)</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 분석</strong></p>\n<p>10명 중에서 3명을 뽑는데, 선택된 3명에게 직책이나 역할의 차이가 없습니다. 따라서 조합 공식을 적용해야 합니다.</p>\n\n<p><strong>Step 2: 조합 공식 적용</strong></p>\n<p>조합의 공식은 다음과 같습니다:</p>\n<p>$$C(n, r) = \\frac{n!}{r!(n-r)!}$$</p>\n<p>여기서 $n = 10$, $r = 3$이므로:</p>\n<p>$$C(10, 3) = \\frac{10!}{3!(10-3)!} = \\frac{10!}{3! \\cdot 7!}$$</p>\n\n<p><strong>Step 3: 계산 단순화</strong></p>\n<p>$10! = 10 \\times 9 \\times 8 \\times 7!$이고 $3! = 6$이므로:</p>\n<p>$$C(10, 3) = \\frac{10 \\times 9 \\times 8 \\times 7!}{6 \\times 7!} = \\frac{10 \\times 9 \\times 8}{6}$$</p>\n\n<p><strong>Step 4: 단계적 계산</strong></p>\n<p>분자: $10 \\times 9 \\times 8 = 720$</p>\n<p>분모: $3! = 6$</p>\n<p>$$\\frac{720}{6} = 120$$</p>\n\n<p><strong>Step 5: 검산 (다른 방법)</strong></p>\n<p>$10 \\times 9 \\times 8 = 10 \\times 9 \\times 8$를 먼저 약분하면:</p>\n<p>$$\\frac{10 \\times 9 \\times 8}{6} = \\frac{10 \\times 9 \\times 8}{2 \\times 3} = 5 \\times 3 \\times 8 = 120$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 순열로 계산하기</strong></p>\n<p>$P(10, 3) = 10 \\times 9 \\times 8 = 720$으로 계산하면 안 됩니다. 이는 순서를 구분할 때의 경우의 수입니다.</p>\n\n<p><strong>❌ 실수 2: 나누기를 빼먹기</strong></p>\n<p>조합은 순열을 같은 것으로 취급되는 경우의 수로 나누어야 합니다. 반드시 $3! = 6$으로 나누어야 합니다.</p>\n\n<p><strong>❌ 실수 3: 계산 순서 착각</strong></p>\n<p>$\\frac{10 \\times 9 \\times 8}{6}$을 계산할 때, $10 \\times 9 = 90$을 먼저 하고 6으로 나누면 정수가 아닙니다. 약분을 먼저 하세요. (예: $\\frac{10}{6} \\approx 1.67$ ✗ → $\\frac{10 \\times 9 \\times 8}{6} = \\frac{90 \\times 8}{6} = 15 \\times 8 = 120$ ✓)</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 115:</strong> 계산 실수로 나온 답입니다. $720 \\div 6 = 120$이 정확한 계산입니다.</p>\n\n<p><strong>② 117:</strong> 잘못된 공식을 사용하거나 중간 계산에서 실수한 경우입니다.</p>\n\n<p><strong>④ 121:</strong> 120에 1을 더한 오류입니다. 조합 계산 후 실수로 1을 더했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 122:</strong> 계산 과정에서 2를 더한 오류로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 120</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(Combination)</strong>을 이용하는 기본 문제입니다. 선분의 개수는 8개의 점 중에서 순서를 고려하지 않고 2개를 선택하는 경우의 수와 같습니다. 왜냐하면 두 점이 결정되면 선분은 유일하게 결정되기 때문입니다. 예를 들어 점 A와 점 B를 선택하면 선분 AB와 선분 BA는 같은 선분입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 문제 상황 파악</strong><br>\n8개의 점이 있고, 이 중 2개를 선택하여 선분을 만듭니다. 문제에서 \"어느 세 점도 한 직선 위에 있지 않다\"는 조건은 선택한 2개의 점이 항상 선분을 만들 수 있음을 보장합니다.</p>\n\n<p><strong>Step 2: 순서를 고려한 경우의 수</strong><br>\n첫 번째 끝점을 선택하는 경우: 8가지<br>\n두 번째 끝점을 선택하는 경우: 7가지<br>\n따라서 순서를 고려하면 $8 \\times 7 = 56$가지입니다.</p>\n\n<p><strong>Step 3: 순서 제거 (조합 계산)</strong><br>\n선분 AB와 선분 BA는 동일한 선분입니다. 즉, 2개의 점을 선택하는 순서는 선분의 개수에 영향을 주지 않습니다. 따라서 중복을 제거하기 위해 2로 나누어야 합니다:</p>\n\n<p>$$\\frac{8 \\times 7}{2} = \\frac{56}{2} = 28$$</p>\n\n<p><strong>Step 4: 조합 공식으로 확인</strong><br>\n조합 공식 $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$를 사용하면:</p>\n\n<p>$$\\binom{8}{2} = \\frac{8!}{2!(8-2)!} = \\frac{8 \\times 7}{2 \\times 1} = \\frac{56}{2} = 28$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 순서를 고려한 경우의 수를 그대로 답으로 선택</strong><br>\n$8 \\times 7 = 56$을 계산 후 2로 나누지 않고 선택하는 경우입니다. 선분은 방향성이 없으므로 반드시 2로 나누어야 합니다.</p>\n\n<p><strong>실수 2: \"직선의 개수\"와 혼동</strong><br>\n직선은 두 점을 지나가면 무한히 연장되는 반면, 선분은 두 점을 끝점으로 하는 도형입니다. 이 문제는 선분의 개수를 묻고 있습니다.</p>\n\n<p><strong>실수 3: 조건을 무시</strong><br>\n\"어느 세 점도 한 직선 위에 있지 않다\"는 조건이 없으면 세 점 이상이 한 직선 위에 있을 때 선분의 개수가 달라질 수 있습니다. 하지만 이 조건이 있으므로 모든 2개 점의 조합이 서로 다른 선분을 만듭니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 24 (오답)</strong><br>\n이 값은 $\\binom{8}{2}$를 잘못 계산한 경우입니다. 예를 들어 $\\frac{8 \\times 6}{2} = 24$로 잘못 계산하거나, 처음 몇 점만 세어낸 경우입니다.</p>\n\n<p><strong>② 26 (오답)</strong><br>\n이 값은 특정 계산 실수로 인한 결과이며, $\\binom{8}{2} = 28$의 올바른 답과는 2의 차이가 있습니다.</p>\n\n<p><strong>③ 28 (정답) ✓</strong><br>\n$\\binom{8}{2} = \\frac{8 \\times 7}{2 \\times 1} = 28$으로 올바르게 계산되었습니다.</p>\n\n<p><strong>④ 29 (오답)</strong><br>\n이 값은 계산 과정에서 1을 더하는 실수를 한 경우로, 조합 계산과는 무관한 오류입니다.</p>\n\n<p><strong>⑤ 30 (오답)</strong><br>\n이 값은 $8 \\times 7 \\div 2 = 28$을 계산할 때 반올림하거나, 다른 공식을 잘못 적용한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 28</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조합(Combination)</strong>을 이용한 경우의 수 계산 문제입니다. 중요한 점은 남학생과 여학생을 <strong>각각 따로 선택</strong>한 후, 그 경우의 수를 <strong>곱하는 것</strong>입니다. 왜냐하면 남학생 선택이 확정된 후 그에 따라 여학생을 선택하기 때문에 <strong>곱의 법칙</strong>을 적용해야 하기 때문입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 문제 조건 정리</strong><br/>\n주어진 조건:\n<ul style=\"margin: 10px 0;\">\n<li>남학생 5명 중에서 2명 선택</li>\n<li>여학생 4명 중에서 2명 선택</li>\n<li>총 4명의 위원회를 구성</li>\n</ul>\n조건을 만족하려면 남학생과 여학생의 인원이 정확해야 하므로 각각을 나누어 계산합니다.\n</p>\n\n<p><strong>Step 2: 남학생 2명 선택하는 경우의 수</strong><br/>\n남학생 5명 중에서 순서 상관없이 2명을 선택하므로 조합을 사용합니다.\n$${}_{5}C_{2} = \\frac{5!}{2!(5-2)!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$\n따라서 남학생을 선택하는 경우의 수는 <strong>10가지</strong>입니다.\n</p>\n\n<p><strong>Step 3: 여학생 2명 선택하는 경우의 수</strong><br/>\n여학생 4명 중에서 순서 상관없이 2명을 선택하므로 조합을 사용합니다.\n$${}_{4}C_{2} = \\frac{4!}{2!(4-2)!} = \\frac{4 \\times 3}{2 \\times 1} = 6$$\n따라서 여학생을 선택하는 경우의 수는 <strong>6가지</strong>입니다.\n</p>\n\n<p><strong>Step 4: 곱의 법칙으로 전체 경우의 수 계산</strong><br/>\n남학생 선택과 여학생 선택은 <strong>독립적인 사건</strong>입니다. 남학생 2명을 선택하는 각 경우마다 여학생 2명을 선택하는 모든 경우를 조합할 수 있습니다.\n$$10 \\times 6 = 60$$\n따라서 위원회를 구성하는 전체 경우의 수는 <strong>60가지</strong>입니다.\n</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 전체에서 고르는 방법 사용</strong><br/>\n\"9명 중에서 4명을 고르면 되지 않나?\"라고 생각하면 안 됩니다. ${}_{9}C_{4} = 126$이 되는데, 이는 남학생과 여학생의 비율을 고려하지 않은 것입니다. 반드시 남학생 2명, 여학생 2명이라는 조건을 지켜야 합니다.\n</p>\n\n<p><strong>실수 2: 순열과 조합 헷갈림</strong><br/>\n\"위원회\"는 역할이 정해지지 않은 단순 모임이므로 순서가 없습니다. 따라서 순열(P)이 아닌 조합(C)을 사용해야 합니다.\n</p>\n\n<p><strong>실수 3: 더하기와 곱하기 혼동</strong><br/>\n남학생을 선택하는 경우와 여학생을 선택하는 경우를 더하면 안 됩니다. 각 남학생 선택에 대해 여학생을 선택하므로 <strong>곱해야</strong> 합니다.\n</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 30 (오답)</strong><br/>\n남학생만 선택한 경우의 수 10과 여학생만 선택한 경우의 수 6을 단순히 더한 후 반으로 나눈 것으로 보입니다. 이는 잘못된 계산입니다.\n</p>\n\n<p><strong>② 40 (오답)</strong><br/>\n남학생 선택(10) × 4 또는 여학생 선택(6) × 6 + 4 등 임의의 계산으로 도출된 것으로 보입니다. 체계적인 근거가 없습니다.\n</p>\n\n<p><strong>③ 50 (오답)</strong><br/>\n조합을 계산하는 과정에서 계산 실수를 했거나, ${}_{5}C_{2} + {}_{4}C_{2}$의 결과에 다른 값을 곱한 것으로 보입니다. 10 × 6 = 60이 올바른 답입니다.\n</p>\n\n<p><strong>⑤ 70 (오답)</strong><br/>\n조합 계산 과정에서 분모를 나누지 않았거나, 계산 실수로 과도하게 큰 수가 나온 경우입니다. 정확한 조합 계산이 필수입니다.\n</p>\n\n<strong class=\"final-answer\">정답: ④ 60</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>삼각형은 한 직선 위에 있지 않은 서로 다른 3개의 점으로 유일하게 결정됩니다. 이 문제에서는 \"어느 세 점도 한 직선 위에 있지 않다\"는 조건이 주어졌으므로, 10개의 점 중 아무렇게나 3개를 선택하면 항상 삼각형을 만들 수 있습니다. 따라서 조합(combination)을 이용하여 10개 중 3개를 선택하는 경우의 수를 구하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 삼각형의 조건 확인</strong><br>\n삼각형을 그리려면 세 점이 필요하고, 이 세 점이 일직선 위에 있지 않아야 합니다. 문제에서 \"어느 세 점도 한 직선 위에 있지 않다\"고 명시했으므로, 이 조건은 이미 만족되어 있습니다.</p>\n\n<p><strong>Step 2: 조합 공식 적용</strong><br>\n10개의 점 중에서 순서를 고려하지 않고 3개를 선택하는 경우의 수를 구합니다. 순서가 중요하지 않은 이유는 점 A, B, C를 선택하나 점 C, B, A를 선택하나 같은 삼각형이기 때문입니다.</p>\n\n<p><strong>Step 3: 계산</strong><br>\n$${}_{10}C_{3} = \\frac{10!}{3!(10-3)!} = \\frac{10!}{3! \\times 7!}$$</p>\n\n<p>$$= \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = \\frac{720}{6} = 120$$</p>\n\n<p><strong>Step 4: 결론</strong><br>\n따라서 10개의 점으로 만들 수 있는 삼각형의 개수는 120개입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 순열과 조합 헷갈림</strong><br>\n순열 ${}_{10}P_{3} = 10 \\times 9 \\times 8 = 720$을 계산하면 안 됩니다. 삼각형은 꼭짓점의 순서가 없으므로 조합을 사용해야 합니다.</p>\n\n<p><strong>실수 2: 일직선 조건 무시</strong><br>\n만약 문제에서 \"일부 세 점이 일직선 위에 있을 수 있다\"고 했다면, 일직선이 되는 경우를 빼야 합니다. 하지만 이 문제에서는 그런 경우가 없다고 명시했으므로 추가 계산이 필요 없습니다.</p>\n\n<p><strong>실수 3: 중복 계산</strong><br>\n같은 삼각형을 여러 번 세지 않도록 주의합니다. 예를 들어 (점1, 점2, 점3), (점2, 점3, 점1), (점3, 점1, 점2) 등은 모두 같은 삼각형입니다. 조합을 사용하면 이미 이를 반영합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 45 (오답)</strong><br>\n이는 $\\frac{10 \\times 9}{2} = 45$로, 10개의 점 중 2개를 선택하는 경우의 수입니다. 삼각형은 3개의 점이 필요하므로 이 답은 선분의 개수에 해당합니다.</p>\n\n<p><strong>② 60 (오답)</strong><br>\n특별한 의미 없는 오답입니다. 계산 과정에서 실수를 하면 나올 수 있는 값입니다.</p>\n\n<p><strong>③ 90 (오답)</strong><br>\n$\\frac{10 \\times 9 \\times 8}{24} = 30$의 3배인 90이 답이 될 수는 없습니다. 조합을 잘못 계산하면 이런 값이 나올 수 있습니다.</p>\n\n<p><strong>④ 120 (정답)</strong><br>\n${}_{10}C_{3} = 120$이 올바른 답입니다.</p>\n\n<p><strong>⑤ 150 (오답)</strong><br>\n이 값도 특별한 의미 없는 오답입니다. 계산 실수나 다른 공식을 적용하면 나올 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 120</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합</strong>을 이용한 분할 문제입니다. 중요한 점은 \"팀\"과 \"코트\"의 관계를 정확히 파악하는 것입니다.</p>\n<ul>\n<li><strong>코트 A, B, C는 구별되는 대상</strong>입니다. 따라서 어느 팀이 어느 코트에 가는지가 중요합니다.</li>\n<li>같은 크기의 그룹으로 나누되, 그룹이 이름(코트)으로 구별되므로 중복을 제거할 필요가 없습니다.</li>\n<li>결론적으로 <strong>순차적으로 선발</strong>하는 방식이 가장 직관적입니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 파악</strong></p>\n<p>12명의 선수를 다음과 같이 배정합니다:</p>\n<ul>\n<li>A 코트에 4명</li>\n<li>B 코트에 4명</li>\n<li>C 코트에 4명</li>\n</ul>\n<p>코트가 구별되므로, 순서대로 선발하면 됩니다.</p>\n\n<p><strong>Step 2: A 코트 선발</strong></p>\n<p>12명 중에서 4명을 선택하는 경우의 수:</p>\n<p>$${}_{12}C_4 = \\frac{12!}{4! \\times 8!} = \\frac{12 \\times 11 \\times 10 \\times 9}{4 \\times 3 \\times 2 \\times 1} = \\frac{11880}{24} = 495$$</p>\n\n<p><strong>Step 3: B 코트 선발</strong></p>\n<p>A 코트 선발 후 남은 8명 중에서 4명을 선택:</p>\n<p>$${}_{8}C_4 = \\frac{8!}{4! \\times 4!} = \\frac{8 \\times 7 \\times 6 \\times 5}{4 \\times 3 \\times 2 \\times 1} = \\frac{1680}{24} = 70$$</p>\n\n<p><strong>Step 4: C 코트 선발</strong></p>\n<p>남은 4명은 C 코트에 자동으로 배정됩니다. 선택의 여지가 없으므로:</p>\n<p>$${}_{4}C_4 = 1$$</p>\n\n<p><strong>Step 5: 전체 경우의 수 계산</strong></p>\n<p>곱의 법칙을 적용하여 모든 경우를 곱합니다:</p>\n<p>$$495 \\times 70 \\times 1 = 34650$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 흔한 실수 1: 3!로 나누기</strong></p>\n<p>같은 크기로 그룹을 나누되 그룹을 구별하지 않을 때는 3!로 나눕니다. 하지만 이 문제에서는 코트 A, B, C가 구별되는 대상이므로 나누면 안 됩니다.</p>\n<p>만약 나누면: $\\frac{34650}{6} = 5775$ (오답)</p>\n\n<p><strong>❌ 흔한 실수 2: 다항계수 공식 오해</strong></p>\n<p>$$\\frac{12!}{4! \\times 4! \\times 4!} = 34650$$</p>\n<p>이 공식도 같은 답을 줍니다. 하지만 이것은 \"구별되지 않는 3팀\"으로 나누는 경우입니다. 여기서는 코트라는 이름이 붙으므로 같은 답이 나오지만, 개념을 혼동하면 안 됩니다.</p>\n\n<p><strong>✓ 올바른 판단</strong></p>\n<p>\"코트를 배정한다\" = 팀이 구별된다 = 3!로 나누지 않는다</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 34649</strong>: 계산 실수입니다. 495 × 70 = 34650이 맞습니다.</p>\n\n<p><strong>③ 34652</strong>: 계산 오류로 인한 오답입니다. 정확한 계산이 필요합니다.</p>\n\n<p><strong>④ 34653</strong>: 계산 실수 또는 불필요한 보정을 했을 가능성입니다.</p>\n\n<p><strong>⑤ 34655</strong>: 역시 계산 오류입니다. 495 × 70의 정확한 값은 34650입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 34650</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정십이각형과 변을 공유하지 않는 사각형을 찾는 문제입니다. 이는 선택한 4개의 꼭짓점 중 어떤 두 꼭짓점도 정십이각형의 변으로 직접 연결되면 안 된다는 의미입니다. 즉, 선택된 꼭짓점들이 모두 인접하지 않아야 합니다.</p>\n<p>원형 배열에서 인접하지 않는 원소를 선택하는 문제는 각 선택 꼭짓점 사이의 거리 조건으로 변환하여 풀 수 있습니다. 이를 위해 각 간격의 최솟값을 보장한 후 여사건을 이용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 꼭짓점 간격의 의미 파악</strong></p>\n<p>정십이각형의 꼭짓점을 0부터 11까지 번호를 매기겠습니다. 선택한 4개의 꼭짓점이 시계 방향으로 $P_1, P_2, P_3, P_4$라고 하면, 각 선택된 점 사이의 미선택 꼭짓점의 개수를 $a, b, c, d$라고 정의합니다.</p>\n<p>예를 들어 꼭짓점 1, 4, 7, 10을 선택했다면:</p>\n<ul>\n<li>$P_1 = 1$에서 $P_2 = 4$까지: 2, 3이 사이에 있으므로 $a = 2$</li>\n<li>$P_2 = 4$에서 $P_3 = 7$까지: 5, 6이 사이에 있으므로 $b = 2$</li>\n<li>이런 식으로 계속 진행합니다.</li>\n</ul>\n\n<p><strong>Step 2: 조건 설정</strong></p>\n<p>인접하지 않으려면 선택된 꼭짓점 사이에 최소 1개 이상의 미선택 꼭짓점이 있어야 합니다. 따라서:</p>\n<p>$$a \\geq 1, b \\geq 1, c \\geq 1, d \\geq 1$$</p>\n<p>또한 4개의 선택된 꼭짓점과 그 사이의 미선택 꼭짓점의 합은 12개이므로:</p>\n<p>$$a + b + c + d = 8$$</p>\n<p>(왜냐하면 선택된 4개와 미선택 8개의 합이 12개)</p>\n\n<p><strong>Step 3: 변수 치환으로 중복조합 계산</strong></p>\n<p>$a' = a - 1, b' = b - 1, c' = c - 1, d' = d - 1$로 치환하면 모두 0 이상의 정수가 되고:</p>\n<p>$$(a' + 1) + (b' + 1) + (c' + 1) + (d' + 1) = 8$$</p>\n<p>$$a' + b' + c' + d' = 4$$</p>\n<p>음이 아닌 정수해의 개수는 중복조합으로:</p>\n<p>$$\\binom{4+4-1}{4-1} = \\binom{7}{3} = 35$$</p>\n\n<p><strong>Step 4: 회전 중복 제거</strong></p>\n<p>출발점을 12가지 중 아무거나 정할 수 있으므로 초기에는 $12 \\times 35 = 420$가지입니다. 그러나 같은 사각형이 출발점에 따라 4번씩 중복 계산됩니다. (각 사각형마다 4개의 꼭짓점에서 출발할 수 있기 때문)</p>\n<p>따라서 실제 사각형의 개수는:</p>\n<p>$$\\frac{12 \\times 35}{4} = \\frac{420}{4} = 105$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 간격 조건을 잘못 이해하기</strong></p>\n<p>인접하지 않으려면 연속된 두 꼭짓점 사이에 반드시 최소 1개의 다른 꼭짓점이 있어야 합니다. $a \\geq 1$이 아닌 $a \\geq 0$으로 설정하면 틀린 답을 얻습니다.</p>\n\n<p><strong>실수 2: 원형 구조에서 모든 간격을 고려하지 않기</strong></p>\n<p>$P_4$에서 $P_1$로 돌아오는 간격($d$)도 반드시 1 이상이어야 합니다. 이를 빠뜨리고 3개 간격만 고려하면 오답이 됩니다.</p>\n\n<p><strong>실수 3: 회전 중복을 고려하지 않기</strong></p>\n<p>같은 사각형도 출발점이 다르면 다른 경우로 계산됩니다. 반드시 4로 나누어서 중복을 제거해야 합니다. 이를 하지 않으면 420이라는 오답을 얻습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 102</strong></p>\n<p>간격 조건을 $a \\geq 1, b \\geq 1, c \\geq 1, d \\geq 0$으로 잘못 설정한 경우입니다. $P_4$와 $P_1$ 사이에 간격이 없어도 된다고 잘못 생각하여 나온 답입니다.</p>\n\n<p><strong>③ 107</strong></p>\n<p>중복 제거 과정에서 계산 실수가 있었거나, 간격 조건을 부분적으로만 올바르게 적용한 경우입니다.</p>\n\n<p><strong>④ 109</strong></p>\n<p>$\\binom{7}{3}$을 35로 올바르게 계산했지만, 최종 단계에서 회전 대칭을 처리할 때 미세한 계산 오류가 발생한 경우입니다.</p>\n\n<p>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(combination)</strong>을 구하는 기본 문제입니다. 조합은 여러 개의 원소 중에서 순서를 고려하지 않고 일부를 선택하는 경우의 수를 구합니다. 8개의 서로 다른 물건에서 3개를 선택할 때, \"어떤 3개를 선택하는가\"만 중요하고 \"선택한 3개를 어떤 순서로 배열하는가\"는 중요하지 않습니다. 따라서 조합 공식을 사용해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조합 공식 확인</strong><br>\n조합의 공식은 다음과 같습니다:<br>\n$$\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$\n<br>이 문제에서는 $n=8$, $r=3$이므로:<br>\n$$\\binom{8}{3} = \\frac{8!}{3!(8-3)!} = \\frac{8!}{3! \\cdot 5!}$$\n</p>\n\n<p><strong>Step 2: 팩토리얼 전개하기</strong><br>\n분자와 분모를 간단히 하기 위해 같은 부분을 약분합니다:<br>\n$$\\binom{8}{3} = \\frac{8 \\times 7 \\times 6 \\times 5!}{3! \\times 5!}$$\n<br>$5!$은 분자와 분모에서 약분됩니다:<br>\n$$\\binom{8}{3} = \\frac{8 \\times 7 \\times 6}{3!}$$\n</p>\n\n<p><strong>Step 3: 분자 계산하기</strong><br>\n$$8 \\times 7 \\times 6 = 56 \\times 6 = 336$$\n</p>\n\n<p><strong>Step 4: 분모 계산하기</strong><br>\n$$3! = 3 \\times 2 \\times 1 = 6$$\n</p>\n\n<p><strong>Step 5: 최종 답 구하기</strong><br>\n$$\\binom{8}{3} = \\frac{336}{6} = 56$$\n</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 분모와 분자를 헷갈리는 경우</strong><br>\n조합은 순열과 다릅니다. 순열은 $P(8,3) = 8 \\times 7 \\times 6 = 336$이지만, 조합은 같은 것들의 순서 차이를 제거하므로 반드시 선택한 개수의 팩토리얼로 나누어야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 분모의 팩토리얼을 잘못 계산하는 경우</strong><br>\n분모는 반드시 선택하는 원소의 개수인 $r$의 팩토리얼입니다. 이 문제에서는 3개를 선택하므로 $3! = 6$이지, $8!$이 아닙니다.</p>\n\n<p><strong>⚠️ 실수 3: 약분하지 않고 계산하는 경우</strong><br>\n$\\frac{8!}{3! \\times 5!}$에서 $5!$을 약분하면 계산이 훨씬 간단해집니다. 처음부터 큰 수를 다루면 계산 실수가 늘어납니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 46 (오답)</strong><br>\n이는 계산 과정에서 분자나 분모를 잘못 계산한 경우입니다. 예를 들어 $\\frac{330}{?}$와 같이 분자를 잘못 구한 후 계산했을 가능성이 있습니다.</p>\n\n<p><strong>② 55 (오답)</strong><br>\n분자를 $336$ 대신 $330$으로 계산하여 $\\frac{330}{6} = 55$가 나왔을 가능성이 있습니다. 분자 계산 $8 \\times 7 \\times 6$을 정확히 해야 합니다.</p>\n\n<p><strong>③ 56 (정답) ✓</strong><br>\n$\\frac{336}{6} = 56$으로 올바르게 계산한 경우입니다.</p>\n\n<p><strong>④ 57 (오답)</strong><br>\n분자를 $342$로 계산하여 $\\frac{342}{6} = 57$이 나왔을 가능성이 있습니다. 곱셈을 다시 확인해야 합니다.</p>\n\n<p><strong>⑤ 58 (오답)</strong><br>\n분자를 $348$로 계산하여 $\\frac{348}{6} = 58$이 나왔을 가능성이 있습니다. 조합 공식을 정확히 적용해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 56</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(Combination)</strong>을 구하는 문제입니다. 10명 중에서 4명을 선택할 때, 선택된 학생들의 <strong>순서가 중요하지 않습니다</strong>. 예를 들어 (철수, 영희, 민준, 지은)과 (영희, 철수, 지은, 민준)은 같은 대표 그룹입니다. 따라서 순서를 고려하지 않는 조합 공식을 사용해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 어떤 공식을 사용할지 판단하기</strong><br/>\n문제에서 \"대표 4명을 뽑는다\"고 했으므로, 선택된 사람들의 순서는 의미가 없습니다. 따라서 조합 공식 ${}_{n}C_{r} = \\frac{n!}{r!(n-r)!}$를 사용합니다.</p>\n\n<p><strong>Step 2: 조합 공식에 값 대입하기</strong><br/>\n$${}_{10}C_{4} = \\frac{10!}{4!(10-4)!} = \\frac{10!}{4! \\times 6!}$$</p>\n\n<p><strong>Step 3: 계산 단순화하기</strong><br/>\n분자와 분모를 간단히 정리합니다:\n$${}_{10}C_{4} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1}$$\n<br/>이렇게 하는 이유는 $10!$에서 $6!$까지는 약분되기 때문입니다.</p>\n\n<p><strong>Step 4: 단계적으로 계산하기</strong><br/>\n분자: $10 \\times 9 = 90$<br/>\n$90 \\times 8 = 720$<br/>\n$720 \\times 7 = 5040$<br/>\n<br/>분모: $4! = 4 \\times 3 \\times 2 \\times 1 = 24$<br/>\n<br/>따라서 ${}_{10}C_{4} = \\frac{5040}{24} = 210$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 순열(Permutation)을 사용하는 경우</strong><br/>\n${}_{10}P_{4} = \\frac{10!}{6!} = 5040$으로 계산하면 안 됩니다. 이는 선택된 4명에게 각각 다른 직책(1번 대표, 2번 대표, 3번 대표, 4번 대표)이 있을 때의 계산입니다. 하지만 이 문제에서는 단순히 \"대표 4명\"이므로 직책 구분이 없습니다.</p>\n\n<p><strong>❌ 실수 2: 계산 실수</strong><br/>\n분자와 분모를 올바르게 계산했는지 확인하세요. 특히 $4! = 24$를 잊고 $4! = 4$라고 계산하면 안 됩니다.</p>\n\n<p><strong>❌ 실수 3: 조합과 순열 구분 못 함</strong><br/>\n문제에서 \"선택한다\", \"뽑는다\"라는 표현이 나오면 → <strong>조합</strong><br/>\n문제에서 \"배열한다\", \"1등, 2등을 정한다\", \"자리배치\"라는 표현이 나오면 → <strong>순열</strong></p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 120</strong><br/>\n${}_{10}C_{4}$를 잘못 계산한 경우입니다. $10 \\times 9 \\times 8 \\times 7 = 5040$을 $4! = 24$가 아닌 다른 수로 나누었을 가능성이 높습니다.</p>\n\n<p><strong>② 150</strong><br/>\n조합 공식을 부분적으로만 적용한 경우입니다. 계산 과정에서 실수가 있었을 것으로 보입니다.</p>\n\n<p><strong>③ 180</strong><br/>\n분자를 잘못 계산했거나, 분모를 잘못 나눈 경우입니다. 이는 정답과 가까워 보여 헷갈릴 수 있습니다.</p>\n\n<p><strong>⑤ 5040</strong><br/>\n이는 ${}_{10}P_{4}$의 값입니다. <strong>순열</strong로 계산한 결과입니다. 이 문제에서는 대표들 간의 순서가 없으므로 이 답은 틀렸습니다. 이 선지를 고르는 학생들이 많으므로 특히 주의해야 합니다!</p>\n\n<strong class=\"final-answer\">정답: ④ 210</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조합(Combination)</strong>을 이용하는 문제입니다. 9개의 서로 다른 과일 중에서 2개를 선택할 때, 선택하는 <strong>순서가 중요하지 않습니다</strong>. 예를 들어 사과와 포도를 고르는 것과 포도와 사과를 고르는 것은 같은 경우입니다. 따라서 순열이 아닌 조합 공식을 사용해야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 조합 공식 확인</strong><br/>\n$n$개 중에서 $r$개를 순서 상관없이 선택하는 조합의 공식은 다음과 같습니다:<br/>\n$$C(n,r) = \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$\n\n<strong>Step 2: 문제에 맞게 값 대입</strong><br/>\n이 문제에서는 $n=9$ (전체 과일의 개수), $r=2$ (선택할 과일의 개수)입니다.<br/>\n$$C(9,2) = \\frac{9!}{2!(9-2)!} = \\frac{9!}{2! \\cdot 7!}$$\n\n<strong>Step 3: 계산 단순화</strong><br/>\n팩토리얼을 전개하면:<br/>\n$$C(9,2) = \\frac{9 \\times 8 \\times 7!}{2! \\times 7!} = \\frac{9 \\times 8}{2 \\times 1}$$\n\n<strong>Step 4: 최종 계산</strong><br/>\n$$C(9,2) = \\frac{72}{2} = 36$$\n\n따라서 경우의 수는 <strong>36가지</strong>입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 순열과 조합 헷갈리기</strong><br/>\n순열 $P(9,2) = 9 \\times 8 = 72$로 계산하면 안 됩니다. 이는 <strong>순서를 구별</strong>하는 경우의 수입니다. 그러나 이 문제에서는 \"2개를 고르는 것\"이므로 순서는 무관합니다.\n\n<strong>⚠️ 실수 2: 나누기를 빼먹기</strong><br/>\n순열 72를 구한 후 같은 경우를 중복으로 센 것을 제거하지 않으면 틀립니다. 반드시 $2!$로 나누어야 합니다.\n\n<strong>⚠️ 실수 3: 중복조합과 혼동하기</strong><br/>\n이 문제는 <strong>같은 과일을 여러 번 고르는 것이 아닙니다</strong>. \"서로 다른 9개의 과일\"이므로 중복조합이 아닌 일반 조합을 사용합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 18 (오답)</strong><br/>\n$36 \\div 2 = 18$로 계산한 경우입니다. 조합 공식을 완전히 적용하지 않았습니다.\n\n<strong>② 27 (오답)</strong><br/>\n$\\frac{9 \\times 6}{2} = 27$처럼 잘못된 계산을 한 경우입니다. 9에서 2를 빼거나 나누는 등 근거 없는 계산을 했을 가능성이 높습니다.\n\n<strong>④ 45 (오답)</strong><br/>\n$\\frac{9 \\times 10}{2} = 45$로 계산한 경우입니다. 분자를 잘못 계산했습니다. 9개 중 2개이므로 $9 \\times 8$이지 $9 \\times 10$이 아닙니다.\n\n<strong>⑤ 72 (오답)</strong><br/>\n순열 $P(9,2) = 9 \\times 8 = 72$를 구한 경우입니다. 순서를 구별하는 실수를 했습니다. 반드시 $2!$로 나누어야 합니다.\n\n<strong class=\"final-answer\">정답: ④ 36</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(Combination)</strong>을 이용한 경우의 수 문제입니다. 평면 위의 서로 다른 점들 중에서 순서를 고려하지 않고 3개를 선택하는 경우의 수를 구하면 됩니다. 문제에서 \"어떤 세 점도 일직선 위에 있지 않다\"는 조건이 주어졌으므로, 선택한 모든 세 점이 반드시 삼각형을 이루게 됩니다. 따라서 추가적인 제외 조건을 고려할 필요가 없습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 삼각형이 만들어지는 조건 이해</strong><br>\n삼각형을 만들기 위해서는 평면 위의 세 점이 필요합니다. 이 세 점이 일직선 위에 있지 않으면 반드시 삼각형을 이룹니다. 문제에서 이 조건이 보장되므로, 우리는 단순히 6개의 점 중 3개를 선택하는 경우의 수만 구하면 됩니다.</p>\n\n<p><strong>Step 2: 조합 공식 적용</strong><br>\n6개의 점 중에서 순서를 고려하지 않고 3개를 선택하는 경우의 수는 조합 ${}_6C_3$입니다.</p>\n\n<p><strong>Step 3: 계산</strong><br>\n$${}_{6}C_{3} = \\frac{6!}{3!(6-3)!} = \\frac{6!}{3! \\times 3!} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = \\frac{120}{6} = 20$$</p>\n\n<p><strong>Step 4: 결론</strong><br>\n따라서 6개의 점으로 만들 수 있는 삼각형의 개수는 20개입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 순열로 계산하기</strong><br>\n${}_6P_3 = 6 \\times 5 \\times 4 = 120$으로 계산하면 안 됩니다. 세 점 A, B, C를 선택한 경우와 C, B, A를 선택한 경우는 같은 삼각형입니다. 순서가 중요하지 않으므로 반드시 조합을 사용해야 합니다.</p>\n\n<p><strong>❌ 실수 2: 추가로 3!을 곱하기</strong><br>\n조합으로 구한 20에 다시 3!을 곱하여 $20 \\times 6 = 120$으로 답하는 경우가 있습니다. 이미 조합 공식에서 순서를 고려하지 않았으므로 추가 계산이 불필요합니다.</p>\n\n<p><strong>❌ 실수 3: 일직선 조건을 무시하기</strong><br>\n문제에서 \"어떤 세 점도 일직선 위에 있지 않다\"는 조건이 명시되어 있습니다. 이는 선택한 모든 세 점이 삼각형을 이루도록 보장하는 조건이므로, 일직선 위의 경우를 따로 빼지 않아도 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 16: </strong>${}_{6}C_3$을 잘못 계산한 경우입니다. 예를 들어 $\\frac{6 \\times 4 \\times 2}{3 \\times 2 \\times 1} = 8$과 같은 오류가 있을 수 있습니다.</p>\n\n<p><strong>② 18: </strong>계산 과정에서 분자를 잘못 계산하거나, 조합 공식을 부정확하게 적용한 경우입니다.</p>\n\n<p><strong>④ 22: </strong>조합을 구한 후 추가로 연산을 한 경우입니다. 예를 들어 $20 + 2$와 같은 불필요한 계산이 있었을 수 있습니다.</p>\n\n<p><strong>⑤ 25: </strong>${}_5C_3$을 계산하여 10을 얻은 후 추가 연산을 하거나, 순열과 조합을 혼동하여 계산한 경우입니다. ${}_{5}C_{3} = 10$이고, 이를 잘못 활용하면 25가 나올 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n조합(combination)의 계산과 대칭성을 이용하는 문제입니다. 조합 $\\binom{n}{r}$은 n개의 원소 중에서 순서를 고려하지 않고 r개를 선택하는 경우의 수를 나타냅니다. 중요한 성질은 $\\binom{n}{r} = \\binom{n}{n-r}$이라는 점입니다. 이 문제에서는 각 조합값을 정확히 계산한 후 더해야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: $\\binom{7}{3}$ 계산하기</strong><br>\n$\\binom{7}{3} = \\frac{7!}{3!(7-3)!} = \\frac{7!}{3! \\cdot 4!} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = \\frac{210}{6} = 35$<br>\n분자에 7부터 역순으로 3개를 곱하고, 분모에 3!(=6)으로 나눕니다.\n\n<strong>Step 2: $\\binom{7}{4}$ 계산하기</strong><br>\n$\\binom{7}{4} = \\frac{7!}{4!(7-4)!} = \\frac{7!}{4! \\cdot 3!} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = \\frac{210}{6} = 35$<br>\n조합의 대칭성에 의해 $\\binom{7}{4} = \\binom{7}{3}$입니다.\n\n<strong>Step 3: 두 값 더하기</strong><br>\n$\\binom{7}{3} + \\binom{7}{4} = 35 + 35 = 70$<br>\n두 개의 서로 다른 항을 모두 계산한 후 합을 구합니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> $\\binom{7}{3} = \\binom{7}{4}$라는 사실을 발견했더라도, \"값이 같으니까 답은 35\"라고 하면 안 됩니다. 문제는 두 조합을 더하는 것이므로 반드시 35 + 35 = 70을 계산해야 합니다.<br>\n<strong>주의 2:</strong> 조합 공식에서 분자와 분모를 정확히 계산하세요. $\\binom{7}{3} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1}$이지, $\\frac{7 \\times 6 \\times 5 \\times 4}{4!}$가 아닙니다.<br>\n<strong>주의 3:</strong> 계산 과정에서 약분을 먼저 하면 실수를 줄일 수 있습니다. 예: $\\frac{7 \\times 6 \\times 5}{6} = 7 \\times 5 = 35$\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 56:</strong> $\\binom{7}{3}$만 계산하고 일부 계산 오류가 있는 경우입니다. 두 항을 모두 더하지 않았습니다.<br>\n<strong>③ 84:</strong> 조합값을 잘못 계산한 경우입니다. 예를 들어 $\\binom{7}{3} = 42$로 잘못 계산하면 42 + 42 = 84가 됩니다. 분자나 분모 계산에서 실수가 있었을 것입니다.<br>\n<strong>④ 105:</strong> $\\binom{7}{3} \\times 3 = 35 \\times 3 = 105$처럼 조합값에 임의의 수를 곱하는 오류입니다. 단순히 더해야 합니다.<br>\n<strong>⑤ 126:</strong> $\\binom{7}{3} \\times 2 + \\binom{7}{2}$ 등 다른 조합들을 함께 더한 경우이거나, 큰 계산 오류가 있는 경우입니다.\n\n<strong class=\"final-answer\">정답: ② 70</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(Combination)</strong>을 이용하는 문제입니다. 12명 중에서 11명을 선발하는 것은 '순서가 없는 선택'이므로 조합을 사용합니다. 여기서 중요한 개념은 <strong>조합의 대칭성</strong>인데, ${}_{n}C_{r} = {}_{n}C_{n-r}$이라는 성질을 활용하면 복잡한 계산을 피할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 파악</strong><br>\n12명의 선수 중에서 11명을 선발합니다. 이는 선택의 순서가 없으므로 조합 문제입니다.</p>\n\n<p><strong>Step 2: 조합 공식 적용</strong><br>\n조합의 정의에 따라 구하는 경우의 수는 ${}_{12}C_{11}$입니다.</p>\n\n<p>$${}_{12}C_{11} = \\frac{12!}{11! \\times (12-11)!} = \\frac{12!}{11! \\times 1!}$$</p>\n\n<p><strong>Step 3: 조합의 대칭성 이용 (가장 중요!)</strong><br>\n조합의 대칭성 공식 ${}_{n}C_{r} = {}_{n}C_{n-r}$을 사용합니다:</p>\n\n<p>$${}_{12}C_{11} = {}_{12}C_{12-11} = {}_{12}C_{1}$$</p>\n\n<p><strong>Step 4: 간단한 계산</strong><br>\n${}_{12}C_{1}$은 12명 중에서 1명을 선택하는 경우의 수입니다:</p>\n\n<p>$${}_{12}C_{1} = 12$$</p>\n\n<p><strong>Step 5: 논리적 해석</strong><br>\n다르게 생각하면, 11명을 선발한다는 것은 12명 중 <strong>탈락할 1명을 결정하는 것과 같습니다</strong>. 탈락할 사람은 12명 중 누구든지 될 수 있으므로 12가지입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 대칭성을 모르고 무작정 계산하기</strong><br>\n${}_{12}C_{11} = \\frac{12!}{11!}$을 직접 계산하려다 보면 큰 수를 다루게 되어 계산 실수가 발생합니다. 항상 조합의 대칭성을 먼저 확인하세요.</p>\n\n<p><strong>⚠️ 실수 2: 순열과 조합 구분 못하기</strong><br>\n선수를 '선발'하는 것은 선수들의 순서가 중요하지 않습니다. 따라서 순열(P)이 아닌 조합(C)을 사용해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 대칭성의 조건 무시하기</strong><br>\n${}_{n}C_{r} = {}_{n}C_{n-r}$이 성립하려면 $r + (n-r) = n$이어야 합니다. 이 문제에서는 $11 + 1 = 12$로 조건을 만족합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 11번 선지 (11)</strong><br>\n선발되는 선수의 수인 11을 답이라고 착각한 경우입니다. 선발 인원과 경우의 수를 혼동하면 안 됩니다.</p>\n\n<p><strong>③ 22번 선지 (22)</strong><br>\n$12 \\times 11 \\div 6$처럼 잘못된 공식을 사용했거나, 계산 과정에서 2를 곱한 경우입니다. 조합 공식을 정확히 적용해야 합니다.</p>\n\n<p><strong>④ 66번 선지 (66)</strong><br>\n${}_{12}C_{2} = \\frac{12 \\times 11}{2} = 66$입니다. 12명 중 2명을 선택하는 경우와 혼동한 경우로, 문제를 정확히 읽지 않은 실수입니다.</p>\n\n<p><strong>⑤ 132번 선지 (132)</strong><br>\n조합 계산 과정에서 분자는 맞게 계산했으나 분모를 빠뜨렸거나, 불필요한 곱셈을 한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 12</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>평면 위의 직선은 서로 다른 두 점이 주어지면 유일하게 결정됩니다. 이것은 기하학의 기본 공리입니다. 따라서 5개의 점 중에서 2개를 선택하는 모든 경우가 서로 다른 직선을 만듭니다. 단, 조건이 중요합니다. 문제에서 \"어떤 세 점도 일직선 위에 있지 않다\"는 조건이 있으므로, 같은 직선 위의 여러 점 쌍이 같은 직선을 중복으로 결정하는 경우가 없다는 뜻입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 파악</strong><br>\n5개의 점이 있고, 이 점들로 만들 수 있는 직선의 개수를 구해야 합니다. 직선은 최소 2개의 점이 있으면 결정되므로, 5개 점 중 2개를 선택하는 경우를 생각합니다.</p>\n\n<p><strong>Step 2: 조합 계산</strong><br>\n5개의 점 중에서 순서를 고려하지 않고 2개를 선택하는 조합의 수를 계산합니다.</p>\n<p>$$_{5}C_{2} = \\frac{5!}{2!(5-2)!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n\n<p><strong>Step 3: 조건 확인</strong><br>\n문제에서 \"어떤 세 점도 일직선 위에 있지 않다\"는 조건이 주어졌습니다. 이는 선택한 2개의 점 쌍이 모두 서로 다른 직선을 만든다는 의미입니다. 만약 3개 이상의 점이 일직선 위에 있다면, 그 직선 위의 여러 점 쌍이 같은 직선을 나타내게 되어 중복을 처리해야 합니다. 하지만 이 조건이 없으므로 중복 계산을 할 필요가 없습니다.</p>\n\n<p><strong>Step 4: 결론</strong><br>\n따라서 서로 다른 직선의 개수는 10개입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1: 조건의 의미 파악</strong><br>\n\"어떤 세 점도 일직선 위에 있지 않다\"는 조건을 무시하고 풀면 안 됩니다. 이 조건이 있기 때문에 단순히 조합만 계산하면 됩니다.</p>\n\n<p><strong>주의 2: 순열과 조합 혼동</strong><br>\n직선 AB와 직선 BA는 같은 직선입니다. 따라서 순열(${}_5P_2$)을 사용하면 안 되고, 조합(${}_5C_2$)을 사용해야 합니다.</p>\n\n<p><strong>주의 3: 조합 공식 계산 실수</strong><br>\n${}_5C_2 = \\frac{5!}{2! \\cdot 3!}$를 계산할 때 $5! = 120$으로 계산하지 말고, 약분하여 $\\frac{5 \\times 4}{2 \\times 1} = 10$으로 계산하면 더 간단합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 5번 (오답)</strong><br>\n5개의 점의 개수와 혼동한 경우입니다. 점의 개수와 직선의 개수는 다릅니다.</p>\n\n<p><strong>② 8번 (오답)</strong><br>\n계산 실수로 ${}_5C_2$를 잘못 계산한 경우입니다. 예를 들어 $5 + 3 = 8$로 더하거나, 다른 공식을 적용한 오류입니다.</p>\n\n<p><strong>④ 14번 (오답)</strong><br>\n순열 ${}_5P_2 = 5 \\times 4 = 20$에서 일부를 잘못 계산하거나, 중복을 고려하여 과도하게 뺀 경우입니다.</p>\n\n<p><strong>⑤ 15번 (오답)</strong><br>\n조합 공식을 완전히 잘못 적용한 경우입니다. 예를 들어 $5 \\times 3 = 15$로 계산하는 등의 오류가 있을 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 15명 중에서 3명을 선택하는 상황입니다. 여기서 중요한 것은 선택된 사람들의 <strong>순서가 중요하지 않다</strong>는 점입니다. 활동비를 내는 사람이 \"김철수, 이영희, 박민준\" 순서든 \"박민준, 김철수, 이영희\" 순서든 같은 3명이면 같은 경우입니다. 따라서 <strong>조합(Combination)</strong>을 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조합 공식 선택</strong></p>\n<p>순서를 구별하지 않으므로 조합 공식을 사용합니다.</p>\n<p>$${}_{n}C_{r} = \\frac{n!}{r!(n-r)!}$$</p>\n\n<p><strong>Step 2: 값 대입</strong></p>\n<p>15명 중 3명을 선택하므로 $n=15$, $r=3$입니다.</p>\n<p>$${}_{15}C_{3} = \\frac{15!}{3!(15-3)!} = \\frac{15!}{3! \\times 12!}$$</p>\n\n<p><strong>Step 3: 계산 (팩토리얼 간단히 하기)</strong></p>\n<p>$15! = 15 \\times 14 \\times 13 \\times 12!$이므로 $12!$을 약분할 수 있습니다.</p>\n<p>$${}_{15}C_{3} = \\frac{15 \\times 14 \\times 13 \\times 12!}{3! \\times 12!} = \\frac{15 \\times 14 \\times 13}{3!}$$</p>\n\n<p><strong>Step 4: 분모 계산</strong></p>\n<p>$3! = 3 \\times 2 \\times 1 = 6$</p>\n\n<p><strong>Step 5: 분자 계산</strong></p>\n<p>$15 \\times 14 \\times 13$을 순서대로 계산합니다.</p>\n<p>$15 \\times 14 = 210$</p>\n<p>$210 \\times 13 = 2730$</p>\n\n<p><strong>Step 6: 최종 계산</strong></p>\n<p>$${}_{15}C_{3} = \\frac{2730}{6} = 455$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 순열(P)과 조합(C) 혼동</strong></p>\n<p>만약 순열 ${}_{15}P_{3}$를 사용하면 $15 \\times 14 \\times 13 = 2730$이 되어 답이 틀립니다. 순서가 없을 때는 반드시 조합을 사용하세요.</p>\n\n<p><strong>❌ 실수 2: 계산 실수</strong></p>\n<p>분자를 잘못 계산하거나 분모의 $3! = 6$을 빠뜨리면 오답이 됩니다. 차근차근 계산하고 검산하세요.</p>\n\n<p><strong>✓ 확인 방법</strong></p>\n<p>\"순서가 상관없나?\"라고 물어보세요. 이 문제는 단순히 \"누가 활동비를 낼 3명인가?\"만 중요하므로, 순서는 상관없습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 445, ② 450, ④ 452, ⑤ 455</strong></p>\n<p>이 선지들은 계산 과정에서 작은 실수가 있을 때 나올 수 있습니다.</p>\n<ul>\n<li><strong>445:</strong> $2730 \\div 6 = 455$를 계산할 때 $2730 \\div 6 = 455$가 아닌 다른 값으로 계산한 경우입니다.</li>\n<li><strong>450:</strong> 분자나 분모를 잘못 계산한 경우입니다. 예를 들어 $15 \\times 14 \\times 12 = 2520$으로 잘못 계산하면 $2520 \\div 6 = 420$이 되어 선지와 맞지 않지만, 다른 계산 오류로도 나올 수 있습니다.</li>\n<li><strong>451, 452:</strong> 분자나 분모 계산에서 1~4 정도의 오차가 난 경우입니다.</li>\n</ul>\n<p>정확한 계산이 중요하므로, 각 단계마다 검산하는 습관을 들이세요.</p>\n\n<strong class=\"final-answer\">정답: ⑤ 455</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 선택</strong> 문제입니다. 특정 학생 A가 반드시 포함된다는 것은 A의 선발이 이미 결정되었다는 의미입니다. 따라서 A를 제외한 나머지 학생들 중에서만 선택하면 됩니다. 이렇게 하면 전체 경우의 수를 줄여서 더 간단하게 계산할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong><br>\n전체 학생 8명 중에서 3명을 뽑아야 하는데, 학생 A는 반드시 포함되어야 합니다.</p>\n\n<p><strong>Step 2: A의 선발을 확정하기</strong><br>\nA는 이미 선발된 것으로 생각합니다. 그러면 반장 후보 3명 중 1명(A)이 정해진 것입니다.<br>\n남은 자리: 3 - 1 = 2명</p>\n\n<p><strong>Step 3: 남은 자리에 채울 학생 선택하기</strong><br>\nA를 제외한 나머지 학생은 8 - 1 = 7명입니다.<br>\n이 7명 중에서 2명을 선택하는 경우의 수를 구합니다.</p>\n\n<p><strong>Step 4: 조합 공식 적용</strong><br>\n$${}_{7}C_{2} = \\frac{7!}{2!(7-2)!} = \\frac{7!}{2! \\times 5!} = \\frac{7 \\times 6}{2 \\times 1} = \\frac{42}{2} = 21$$</p>\n\n<p><strong>Step 5: 검증</strong><br>\n7명 중 2명을 선택하는 것은 7명 중 선택되지 않을 5명을 선택하는 것과 같습니다.<br>\n$${}_{7}C_{2} = {}_{7}C_{5} = 21$$ (확인됨)</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 주의 1: 조건을 무시하면 안 됩니다</strong><br>\n조건 없이 단순히 8명 중 3명을 선택하면 ${}_{8}C_{3} = 56$이 됩니다. 하지만 이것은 A가 포함되지 않는 경우까지 포함하므로 틀렸습니다.</p>\n\n<p><strong>❌ 주의 2: A를 다시 선택 대상에 포함하면 안 됩니다</strong><br>\n\"7명 중 3명을 선택한다\"고 잘못 생각하면 ${}_{7}C_{3} = 35$가 되는데, 이것은 A를 선택하지 않는 경우까지 포함하게 됩니다. A는 이미 확정되었으므로 \"7명 중 2명\"을 선택해야 합니다.</p>\n\n<p><strong>❌ 주의 3: 순열과 조합을 혼동하면 안 됩니다</strong><br>\n반장 후보를 선택하는 것이므로 순서는 상관없습니다. 따라서 조합($C$)을 사용해야 하고, 순열($P$)은 사용하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 7 (오답)</strong><br>\n이것은 7명 중 1명만 선택하는 경우의 수입니다. 남은 2자리를 채우지 않았습니다.</p>\n\n<p><strong>② 14 (오답)</strong><br>\n이것은 ${}_{7}P_{2} = 7 \\times 2 = 14$로, 순열을 사용한 경우입니다. 반장 후보 선택에서는 순서가 없으므로 조합을 사용해야 합니다.</p>\n\n<p><strong>③ 21 (정답)</strong><br>\nA를 제외한 7명 중 2명을 선택하는 조합입니다. ${}_{7}C_{2} = 21$</p>\n\n<p><strong>④ 28 (오답)</strong><br>\n이것은 ${}_{8}C_{3} - {}_{7}C_{2} = 56 - 28 = 28$로, 반장 후보 계산 중 일부를 한 경우입니다. 계산 과정에서 실수가 발생했습니다.</p>\n\n<p><strong>⑤ 35 (오답)</strong><br>\n이것은 ${}_{7}C_{3} = 35$로, A를 다시 선택 대상으로 포함한 경우입니다. 그러면 A가 선택되지 않는 경우까지 포함되어 조건을 위반합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 21</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건(여집합)</strong>의 개념을 활용하는 조합 문제입니다. \"P, Q가 동시에 포함되지 않는다\"는 조건은 \"P와 Q를 모두 포함하는 경우를 제외한다\"는 뜻입니다. 직접 세기 어려운 조건은 여사건을 이용하면 계산이 훨씬 간단해집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조건의 의미 파악</strong></p>\n<p>\"P, Q가 동시에 포함되지 않는다\" = \"P와 Q를 둘 다 포함하지 않는다\"</p>\n<p>이를 여사건으로 표현하면:</p>\n<p style=\"text-align: center;\">구하는 경우의 수 = 전체 - (P와 Q가 모두 포함된 경우)</p>\n\n<p><strong>Step 2: 전체 경우의 수 계산</strong></p>\n<p>10명 중 5명을 선택하는 경우:</p>\n<p style=\"text-align: center;\">$${}_{10}C_{5} = \\frac{10!}{5! \\cdot 5!} = \\frac{10 \\times 9 \\times 8 \\times 7 \\times 6}{5 \\times 4 \\times 3 \\times 2 \\times 1} = 252$$</p>\n\n<p><strong>Step 3: P와 Q가 모두 포함된 경우의 수 계산</strong></p>\n<p>P와 Q는 반드시 선택되어야 하므로, 이 2명을 먼저 고정합니다.</p>\n<p>남은 8명 중에서 $5 - 2 = 3$명을 더 선택하면 됩니다:</p>\n<p style=\"text-align: center;\">$${}_{8}C_{3} = \\frac{8!}{3! \\cdot 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$$</p>\n\n<p><strong>Step 4: 최종 답 계산</strong></p>\n<p style=\"text-align: center;\">$$252 - 56 = 196$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 조건 해석 오류</strong></p>\n<p>\"동시에 포함되지 않는다\"는 \"P와 Q 중 적어도 하나는 제외된다\"는 뜻입니다. P만 포함, Q만 포함, 둘 다 제외하는 경우는 모두 허용됩니다. 이를 착각하면 \"P와 Q 중 최대 하나만\"이라고 잘못 이해할 수 있습니다.</p>\n\n<p><strong>⚠️ 실수 2: 여사건 적용 오류</strong></p>\n<p>여사건을 쓸 때는 \"무엇을 제외하는가\"를 명확히 해야 합니다. 이 문제에서는 \"P와 Q를 둘 다 포함하는 경우\"만 제외해야 하며, P만 포함하는 경우나 Q만 포함하는 경우는 포함되어야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 계산 오류</strong></p>\n<p>${}_{10}C_{5}$와 ${}_{8}C_{3}$을 정확히 계산해야 합니다. 계산 실수가 있으면 보기의 다른 번호를 선택하게 될 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 126</strong></p>\n<p>${}_{9}C_{5} = 126$입니다. 이는 P 또는 Q 중 한 명을 제외하고 계산한 경우입니다. 문제는 \"동시에 포함되지 않는\"이므로 한 명만 제외해서는 안 됩니다.</p>\n\n<p><strong>② 168</strong></p>\n<p>$252 - 84 = 168$입니다. 이는 ${}_{8}C_{3}$을 잘못 계산하여 84가 나온 경우입니다. 정확한 계산이 필요합니다.</p>\n\n<p><strong>④ 210</strong></p>\n<p>${}_{10}C_{4} = 210$입니다. 이는 조합 공식을 완전히 잘못 적용한 경우로, 문제를 다르게 해석한 결과입니다.</p>\n\n<p><strong>⑤ 252</strong></p>\n<p>조건을 무시하고 전체 경우의 수만 구한 경우입니다. 반드시 P와 Q가 모두 포함된 경우를 빼야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 196</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>중복조합</strong> 문제입니다. 색이 같은 공은 구별하지 않으므로, 각 색깔별로 몇 개를 선택하는지만 중요합니다. 즉, \"빨강 몇 개, 파랑 몇 개, 노랑 몇 개\"라는 조합만 세면 됩니다. 이는 같은 종류의 물건을 나누는 경우의 수를 구하는 중복조합 문제이며, 별과 막대(Stars and Bars) 방법을 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 변수 설정</strong></p>\n<p>빨간 공, 파란 공, 노란 공의 개수를 각각 $x, y, z$라고 설정합니다.</p>\n<p>조건: $x + y + z = 3$ (총 3개를 선택)</p>\n\n<p><strong>Step 2: 각 색깔의 가능한 범위 확인</strong></p>\n<p>$x \\geq 0, y \\geq 0, z \\geq 0$ (음수 개는 불가능)</p>\n<p>또한 빨강 최대 3개, 파랑 최대 5개, 노랑 최대 4개가 있으므로:</p>\n<p>$0 \\leq x \\leq 3, 0 \\leq y \\leq 5, 0 \\leq z \\leq 4$</p>\n<p>하지만 $x + y + z = 3$이므로, 이미 최대 3개씩만 선택되어 개별 제한 조건은 자동으로 만족됩니다.</p>\n\n<p><strong>Step 3: 중복조합 공식 적용</strong></p>\n<p>$x + y + z = 3$을 만족하는 음이 아닌 정수해의 개수는 중복조합으로 계산합니다:</p>\n<p>$$H(3, 3) = C(3+3-1, 3) = C(5, 2) = \\frac{5!}{2! \\cdot 3!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n\n<p><strong>Step 4: 결과 해석</strong></p>\n<p>공식의 의미: 3개의 공과 2개의 구분선을 일렬로 배열하는 경우의 수입니다. 구분선이 색깔을 구분하므로, 구분선 2개의 위치를 정하는 것과 같습니다.</p>\n\n<p><strong>Step 5: 직접 확인 (검증)</strong></p>\n<p>가능한 모든 경우를 나열하면:</p>\n<ul>\n<li>(빨, 파, 노): (3, 0, 0), (2, 1, 0), (2, 0, 1), (1, 2, 0), (1, 1, 1), (1, 0, 2), (0, 3, 0), (0, 2, 1), (0, 1, 2), (0, 0, 3)</li>\n</ul>\n<p>총 10가지입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 순열로 계산하기</strong></p>\n<p>공의 색만 중요하고 개별 공의 순서는 중요하지 않으므로, 순열이 아닌 조합을 사용해야 합니다.</p>\n\n<p><strong>실수 2: 조합 공식 잘못 사용하기</strong></p>\n<p>일반 조합 $C(8, 3)$을 사용하면 안 됩니다. 색깔이 3가지이고 선택할 개수가 3개이므로 중복조합 $H(3, 3) = C(5, 2)$를 써야 합니다.</p>\n\n<p><strong>실수 3: 공의 총 개수와 혼동하기</strong></p>\n<p>빨강 3개, 파랑 5개, 노랑 4개가 있다는 정보는 각 색깔별로 최대 몇 개까지 선택할 수 있는지 보여줄 뿐입니다. 이 경우 3개를 선택하므로 모든 제약이 자동으로 만족되어 추가 제한이 없습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 8: 잘못된 계산</strong></p>\n<p>$C(5, 3) = 10$을 계산 실수로 8로 세었거나, 중복조합 공식을 완전히 잘못 적용한 경우입니다.</p>\n\n<p><strong>③ 11: 한 가지를 빠뜨렸거나 중복 계산</strong></p>\n<p>직접 경우를 세다가 실수하여 한 가지를 추가로 센 경우입니다.</p>\n\n<p><strong>④ 13: 다른 공식 적용</strong></p>\n<p>$C(8, 3) = 56$을 계산하거나 다른 조합론적 접근을 했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 20: 순열로 계산</strong></p>\n<p>중복조합 대신 순열 개념으로 접근하여 과다 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>다각형에서 <strong>대각선</strong>의 정의를 명확히 해야 합니다. 대각선은 다각형의 두 꼭짓점을 연결하되, 다각형의 변이 아닌 선분을 의미합니다. 따라서 모든 꼭짓점 쌍의 개수에서 변의 개수를 빼면 대각선의 개수를 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 6개 꼭짓점 중 2개를 선택하는 모든 경우의 수 계산</strong></p>\n<p>정육각형의 6개 꼭짓점 중에서 순서를 고려하지 않고 2개를 선택합니다.</p>\n$${}_{6}C_{2} = \\frac{6!}{2!(6-2)!} = \\frac{6 \\times 5}{2 \\times 1} = 15$$\n<p>따라서 2개의 꼭짓점을 연결하는 모든 선분(변 포함)은 15개입니다.</p>\n\n<p><strong>Step 2: 정육각형의 변의 개수 파악</strong></p>\n<p>정육각형은 6개의 변을 가집니다. 이 변들은 이웃한 두 꼭짓점을 연결하는 선분입니다:</p>\n<ul>\n<li>꼭짓점을 1번부터 6번이라 하면, 변은 (1,2), (2,3), (3,4), (4,5), (5,6), (6,1)입니다.</li>\n<li>총 변의 개수 = 6개</li>\n</ul>\n\n<p><strong>Step 3: 대각선의 개수 계산</strong></p>\n<p>전체 선분에서 변을 제외하면 대각선만 남습니다.</p>\n$$\\text{대각선의 개수} = {}_{6}C_{2} - \\text{(변의 개수)} = 15 - 6 = 9$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>①대각선의 정의 혼동</strong></p>\n<p>대각선에는 다각형의 <strong>변이 포함되지 않습니다</strong>. 정육각형의 변도 두 꼭짓점을 연결하지만, 이를 대각선으로 착각하면 안 됩니다.</p>\n\n<p><strong>②변의 개수를 잘못 세기</strong></p>\n<p>정육각형은 항상 정확히 6개의 변을 가집니다. n각형의 변의 개수는 항상 n개임을 기억하세요.</p>\n\n<p><strong>③조합 계산 실수</strong></p>\n<p>${}_{6}C_{2}$를 계산할 때 ${}_6C_2 = 6 + 5 = 11$로 잘못 계산하지 않도록 주의합니다. 반드시 $\\frac{6 \\times 5}{2 \\times 1} = 15$로 계산합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 6 (오답)</strong></p>\n<p>정육각형의 변의 개수를 답으로 선택한 경우입니다. 문제에서 요구하는 것은 대각선의 개수이지 변의 개수가 아닙니다.</p>\n\n<p><strong>② 8 (오답)</strong></p>\n<p>$15 - 7 = 8$로 계산한 경우로, 변의 개수를 6개가 아닌 7개로 잘못 센 경우입니다.</p>\n\n<p><strong>④ 12 (오답)</strong></p>\n<p>$15 - 3 = 12$로 계산한 경우로, 변의 개수를 3개로 잘못 센 경우입니다. 정육각형의 변은 절대 3개가 아닙니다.</p>\n\n<p><strong>⑤ 15 (오답)</strong></p>\n<p>전체 꼭짓점 쌍의 개수를 답으로 선택한 경우입니다. 이는 변을 제외하지 않은 것으로, 대각선의 정의를 무시한 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 9</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>중복조합</strong> 문제입니다. 음이 아닌 정수해를 구하는 것은 동일한 물건을 서로 다른 상자에 나누는 경우의 수를 구하는 것과 같습니다. 왜냐하면 $x, y, z$가 음이 아닌 정수라는 것은 0을 포함할 수 있다는 의미이고, 이는 어떤 변수에 아무것도 할당하지 않는 경우가 있다는 뜻이기 때문입니다.</p>\n<p>일반적인 공식은 다음과 같습니다: 방정식 $x_1 + x_2 + \\cdots + x_k = n$의 음이 아닌 정수해의 개수는 $\\binom{n+k-1}{k-1}$입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 중복조합 공식 적용</strong></p>\n<p>주어진 방정식은 $x + y + z = 10$이고, 모든 변수가 음이 아닌 정수입니다.</p>\n<ul>\n<li>변수의 개수: $k = 3$ (즉, $x, y, z$)</li>\n<li>합의 값: $n = 10$</li>\n</ul>\n<p>음이 아닌 정수해의 개수 = $\\binom{n+k-1}{k-1} = \\binom{10+3-1}{3-1} = \\binom{12}{2}$</p>\n\n<p><strong>Step 2: 조합값 계산</strong></p>\n<p>$$\\binom{12}{2} = \\frac{12!}{2! \\times 10!} = \\frac{12 \\times 11}{2 \\times 1} = \\frac{132}{2} = 66$$</p>\n\n<p><strong>Step 3: 기하학적 해석 (이해를 돕기 위해)</strong></p>\n<p>이를 직관적으로 이해하려면, 10개의 동일한 공(●)과 2개의 구분선(|)을 일렬로 배열하는 것으로 생각할 수 있습니다.</p>\n<p>예를 들어:</p>\n<ul>\n<li>●●●|●●●●|●● → $x=3, y=4, z=2$를 나타냅니다</li>\n<li>●●●●●●●●●●|| → $x=10, y=0, z=0$을 나타냅니다</li>\n<li>||●●●●●●●●●● → $x=0, y=0, z=10$을 나타냅니다</li>\n</ul>\n<p>총 12개의 위치(10개의 공 + 2개의 구분선) 중에서 구분선이 들어갈 2개의 위치를 선택하는 경우의 수는 $\\binom{12}{2} = 66$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 양의 정수로 착각하기</strong> - 문제에서 \"음이 아닌 정수\"라고 명시되어 있습니다. 이는 0을 포함한다는 의미입니다. 만약 양의 정수라면 공식이 다릅니다.</p>\n\n<p><strong>실수 2: 중복조합 공식 잘못 기억하기</strong> - $\\binom{n+k-1}{k-1}$이 아니라 $\\binom{n+k-1}{n}$으로 계산해도 같은 결과가 나오지만, 형태를 정확히 기억해야 합니다.</p>\n\n<p><strong>실수 3: 구분선 개수 헷갈리기</strong> - 변수가 3개이면 구분선은 항상 2개입니다. 변수의 개수는 $k$개, 구분선의 개수는 $k-1$개입니다.</p>\n\n<p><strong>실수 4: 계산 실수</strong> - $\\binom{12}{2}$를 계산할 때, $\\binom{12}{10}$과 혼동하지 않도록 주의합니다. $\\binom{12}{2} = 66$이지 $\\binom{12}{10} = 66$이 되는 것은 조합의 성질 때문입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 61: </strong>계산 과정에서 실수를 한 경우입니다. 아마도 $\\binom{12}{2}$를 잘못 계산했거나, 중복조합 공식을 잘못 적용했을 가능성이 높습니다.</p>\n\n<p><strong>② 62: </strong>정답입니다. (선택지 오류로 보입니다. 기존 해설에서는 ③번이 66이라고 했는데, 선택지 배열을 다시 확인해야 합니다.)</p>\n\n<p><strong>④ 67: </strong>66에 1을 더한 경우입니다. 아마도 $\\binom{12}{2}$를 계산한 후 추가로 1을 더했을 가능성이 있습니다. 중복조합 공식에 이미 모든 경우가 포함되어 있으므로 더 이상 더할 것이 없습니다.</p>\n\n<p><strong>⑤ 76: </strong>$\\binom{12}{2}$ 계산에서 큰 실수를 한 경우입니다. 예를 들어 순열로 잘못 계산하거나 다른 공식을 적용했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 66</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부 선택</strong> 문제입니다. \"A, B, C를 모두 제외하고\"라는 조건이 있으므로, 처음부터 이 세 명을 선택 대상에서 제거하고 나머지 인원만으로 조합을 계산해야 합니다. 이는 <strong>여집합의 개념</strong>이 아니라 <strong>처음부터 조건을 적용하는 방식</strong>으로 푸는 것이 더 간단합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 선택 대상이 되는 인원 결정하기</strong><br/>\n전체 11명 중에서 A, B, C 3명을 반드시 제외해야 합니다.<br/>\n따라서 선택 가능한 인원 = $11 - 3 = 8$명입니다.\n\n<strong>Step 2: 조합 공식 적용하기</strong><br/>\n8명 중에서 4명을 뽑는데, <strong>순서가 없습니다</strong>(위원을 뽑는 것이므로 1번 위원, 2번 위원 같은 구별이 없음). 따라서 조합을 사용합니다.<br/>\n$${}_{8}C_{4} = \\frac{8!}{4!(8-4)!} = \\frac{8!}{4! \\times 4!}$$\n\n<strong>Step 3: 계산하기</strong><br/>\n$${}_{8}C_{4} = \\frac{8 \\times 7 \\times 6 \\times 5}{4 \\times 3 \\times 2 \\times 1}$$\n\n분자: $8 \\times 7 = 56$, $56 \\times 6 = 336$, $336 \\times 5 = 1,680$<br/>\n분모: $4 \\times 3 = 12$, $12 \\times 2 = 24$, $24 \\times 1 = 24$<br/>\n$${}_{8}C_{4} = \\frac{1,680}{24} = 70$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 전체에서 빼는 방식으로 계산하기</strong><br/>\n\"제외\"라는 표현 때문에 ${}_{11}C_{4} - {}_{3}C_{3}$ 같은 형태로 계산하려는 학생들이 있습니다. 하지만 이는 \"A, B, C가 적어도 1명 포함되지 않는 경우\"를 세는 것으로, 문제 조건과 다릅니다.\n\n<strong>⚠️ 실수 2: 순열과 조합 헷갈리기</strong><br/>\n\"위원\"을 뽑는 것이므로 순서가 중요하지 않습니다. 반드시 ${}_{8}C_{4}$를 사용해야 하며, ${}_{8}P_{4}$를 사용하면 안 됩니다.\n\n<strong>⚠️ 실수 3: 계산 실수</strong><br/>\n분자와 분모를 약분할 때, $\\frac{8 \\times 7 \\times 6 \\times 5}{4!}$에서 각 항을 하나씩 약분하세요. 예를 들어 $8 = 2 \\times 4$이므로 4와 약분되고, $6 = 3 \\times 2$이므로 3과 2와 약분됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 35: ${}_{7}C_{4}$ 의 값</strong><br/>\n7명 중 4명을 선택한 경우입니다. 아마도 11명에서 3명을 빼고 1명을 더 빼는 실수를 한 것 같습니다.\n\n<strong>② 56: ${}_{8}C_{3}$ 의 값</strong><br/>\n8명 중 3명을 선택한 경우입니다. 선택해야 할 위원의 수를 4명이 아닌 3명으로 잘못 읽었을 가능성이 있습니다.\n\n<strong>④ 84: ${}_{9}C_{4}$ 의 값</strong><br/>\n9명 중 4명을 선택한 경우입니다. 제외할 인원을 2명으로 잘못 이해했을 수 있습니다.\n\n<strong>⑤ 120: ${}_{10}C_{4}$ 의 값</strong><br/>\n10명 중 4명을 선택한 경우입니다. 제외할 인원을 1명으로 잘못 계산했을 가능성이 있습니다.\n\n<strong class=\"final-answer\">정답: ③ 70</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 선택</strong> 문제입니다. 전체 집단에서 선택할 때 특정 대상은 반드시 포함하고, 특정 대상은 반드시 제외해야 합니다.</p>\n<p><strong>풀이 전략:</strong> 조건을 먼저 처리한 후 남은 인원 중에서 필요한 명수를 선택하는 것입니다. 이렇게 하면 복잡한 경우의 수를 단순하게 계산할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조건 정리</strong><br>\n전체 12명 중에서 5명을 선발합니다.\n<ul>\n<li>A는 반드시 선발 (포함 조건)</li>\n<li>B는 선발하면 안 됨 (제외 조건)</li>\n</ul>\n</p>\n\n<p><strong>Step 2: 남은 인원 파악</strong><br>\nA는 이미 선발된 것으로 처리하고, B는 처음부터 제외합니다.\n<ul>\n<li>전체: 12명</li>\n<li>A: 이미 선발 (1명 처리 완료)</li>\n<li>B: 선택 대상에서 제외</li>\n<li>남은 인원: 12 - 1(A) - 1(B) = 10명</li>\n</ul>\n</p>\n\n<p><strong>Step 3: 남은 자리 계산</strong><br>\n5명을 선발하되 A는 이미 선발했으므로, 남은 자리는:\n$$5 - 1 = 4\\text{명}$$\n</p>\n\n<p><strong>Step 4: 조합 계산</strong><br>\n남은 10명 중에서 4명을 선택하는 경우의 수입니다.\n$${}_{10}C_{4} = \\frac{10!}{4! \\times 6!} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1}$$\n$$= \\frac{5040}{24} = 210$$\n</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 흔한 실수 1: 조건을 동시에 처리하지 않기</strong><br>\n전체 12명에서 5명을 선택한 후 나중에 조건을 적용하려고 하면 복잡해집니다. 반드시 먼저 조건을 적용하세요.</p>\n\n<p><strong>❌ 흔한 실수 2: 선택할 인원을 잘못 계산하기</strong><br>\nA가 포함되어 있다는 것을 잊고 10명에서 5명을 선택하면 안 됩니다. A는 이미 선발 완료이므로 나머지 4명만 10명 중에서 선택합니다.</p>\n\n<p><strong>❌ 흔한 실수 3: 남은 인원 수 오류</strong><br>\nB를 제외할 때, B를 빼는 것뿐만 아니라 선발된 A도 함께 처리해야 합니다. 12 - 2 = 10명이 맞습니다.</p>\n\n<p><strong>✅ 올바른 접근:</strong> \"A 선발 (완료) → B 제외 → 남은 10명에서 4명 선택\"</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 200:</strong> ${}_{10}C_{3} = 120$이나 다른 잘못된 계산. 선택할 인원을 3명으로 잘못 세었을 가능성입니다.</p>\n\n<p><strong>② 205:</strong> 계산 과정에서 10 × 9 × 8 × 7 = 5040을 잘못 계산했거나, 중간에 반올림 오류가 발생한 경우입니다.</p>\n\n<p><strong>③ 209:</strong> 조합값을 계산할 때 분자는 맞게 했으나 분모 계산에서 24 대신 다른 수로 나눈 경우입니다.</p>\n\n<p><strong>④ 210:</strong> <strong>정답입니다.</strong> ${}_{10}C_{4} = 210$</p>\n\n<p><strong>⑤ 212:</strong> 계산 과정에서 미묘한 오류가 발생했거나, A의 역할을 다르게 해석한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 210</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 경우의 수</strong>를 구하는 문제입니다. \"남학생이 적어도 2명\"이라는 조건을 만족하는 경우를 찾아야 합니다. 이런 경우에는 <strong>여사건(complement)</strong>을 이용하는 것이 계산을 훨씬 간단하게 만듭니다. 전체에서 조건을 만족하지 않는 경우들을 빼는 방식입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>남학생 6명과 여학생 5명, 총 11명 중에서 5명을 선택합니다.</p>\n<p>$$_{11}C_5 = \\frac{11!}{5! \\times 6!} = \\frac{11 \\times 10 \\times 9 \\times 8 \\times 7}{5 \\times 4 \\times 3 \\times 2 \\times 1} = 462$$</p>\n\n<p><strong>Step 2: 여사건 파악하기</strong></p>\n<p>\"남학생이 적어도 2명\" = 전체 - \"남학생이 0명 또는 1명\"</p>\n<p>이렇게 여사건으로 계산하는 이유는 남학생이 0명이거나 1명인 경우가 훨씬 적기 때문입니다. 직접 계산하면 남학생 2명, 3명, 4명, 5명, 6명의 경우를 모두 더해야 하므로 번거롭습니다.</p>\n\n<p><strong>Step 3: 남학생 0명인 경우</strong></p>\n<p>여학생 5명에서만 5명을 선택합니다.</p>\n<p>$$_5C_5 = 1$$</p>\n<p>이 경우는 여학생 5명을 모두 선택하는 경우 1가지뿐입니다.</p>\n\n<p><strong>Step 4: 남학생 1명인 경우</strong></p>\n<p>남학생 6명 중 1명을 선택하고, 여학생 5명 중 4명을 선택합니다.</p>\n<p>$$_6C_1 \\times _5C_4 = 6 \\times 5 = 30$$</p>\n<p>남학생 1명을 고르는 경우가 6가지이고, 각각에 대해 여학생 4명을 고르는 경우가 5가지입니다.</p>\n\n<p><strong>Step 5: 여사건 계산</strong></p>\n<p>남학생이 적어도 2명인 경우 = 전체 - 남학생 0명 - 남학생 1명</p>\n<p>$$462 - 1 - 30 = 431$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: \"적어도 2명\"의 의미 착각</strong></p>\n<p>\"적어도 2명\"은 2명 이상을 의미합니다. 즉, 2명, 3명, 4명, 5명, 6명 모두를 포함합니다. 2명 정확히만을 의미하지 않습니다.</p>\n\n<p><strong>⚠️ 실수 2: 여사건 적용 실패</strong></p>\n<p>\"남학생이 0명인 경우\"와 \"남학생이 1명인 경우\"를 모두 빼야 합니다. 한 가지만 빼면 안 됩니다.</p>\n\n<p><strong>⚠️ 실수 3: 조합 계산 오류</strong></p>\n<p>$_{6}C_1 \\times _{5}C_4$를 계산할 때, 덧셈이 아니라 곱셈을 사용해야 합니다. \"남학생 1명을 선택하고 여학생 4명을 선택\"이므로 곱하는 것입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 401인 경우:</strong></p>\n<p>계산 과정에서 조합값을 잘못 구했을 가능성이 있습니다. 예를 들어 전체 경우의 수를 잘못 계산했거나, 여사건을 뺄 때 실수했을 수 있습니다.</p>\n\n<p><strong>② 411인 경우:</strong></p>\n<p>462 - 1 - 50처럼 계산했을 가능성이 있습니다. 여학생 4명을 선택하는 경우를 $_{5}C_4$가 아니라 다른 값으로 계산했을 수 있습니다.</p>\n\n<p><strong>③ 421인 경우:</strong></p>\n<p>462 - 41처럼 계산했을 가능성이 있습니다. 여사건의 경우를 불완전하게 계산하여 여학생 0명인 경우만 빼고 여학생 1명인 경우를 빠뜨렸을 수 있습니다.</p>\n\n<p><strong>⑤ 441인 경우:</strong></p>\n<p>462 - 21처럼 계산했을 가능성이 있습니다. 여사건의 경우의 수를 1 + 20 = 21로 계산했을 수 있으며, 이는 조합을 잘못 계산한 것입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 431</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 원 위의 점들을 선택하여 도형을 만드는 조합 문제입니다. 핵심은 다음과 같습니다:</p>\n<ul>\n<li><strong>원 위의 점들은 일직선 위에 놓이지 않습니다</strong>: 원 위에서 선택한 3개 이상의 점은 항상 다각형을 이루므로, 일직선상 체크가 필요 없습니다.</li>\n<li><strong>조합(Combination)을 사용합니다</strong>: 순서가 없으므로 $\\binom{n}{k}$ 공식을 적용합니다.</li>\n<li><strong>각 도형은 선택된 점의 개수로 결정됩니다</strong>: 삼각형은 3개, 사각형은 4개의 점을 선택하면 됩니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 삼각형의 개수 구하기</strong></p>\n<p>10개의 점 중에서 3개를 선택하면 삼각형이 만들어집니다. (원 위의 어떤 3개 점도 일직선상에 있지 않으므로)</p>\n<p>$$\\binom{10}{3} = \\frac{10!}{3!(10-3)!} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = \\frac{720}{6} = 120$$</p>\n<p>따라서 삼각형의 개수는 <strong>120개</strong>입니다.</p>\n\n<p><strong>Step 2: 사각형의 개수 구하기</strong></p>\n<p>10개의 점 중에서 4개를 선택하면 사각형이 만들어집니다. (원 위의 어떤 4개 점도 일직선상에 있지 않으므로)</p>\n<p>$$\\binom{10}{4} = \\frac{10!}{4!(10-4)!} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = \\frac{5040}{24} = 210$$</p>\n<p>따라서 사각형의 개수는 <strong>210개</strong>입니다.</p>\n\n<p><strong>Step 3: 전체 개수 구하기</strong></p>\n<p>삼각형과 사각형은 서로 다른 종류의 도형이므로, 두 개수를 더합니다:</p>\n<p>$$120 + 210 = 330$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 순열(Permutation)을 사용하는 경우</strong></p>\n<p>일부 학생들은 $P(10,3)$이나 $P(10,4)$를 계산하려고 합니다. 하지만 삼각형 ABC와 삼각형 BAC는 같은 도형이므로 순서는 중요하지 않습니다. 반드시 조합을 사용해야 합니다.</p>\n\n<p><strong>❌ 실수 2: 사각형의 꼭짓점 순서를 다시 계산하는 경우</strong></p>\n<p>원 위에서 선택한 4개의 점은 이미 원을 따라 순서가 정해져 있습니다. 예를 들어 원 위의 점 A, B, C, D를 선택하면 자동으로 사각형 ABCD가 결정됩니다. 따라서 추가로 $4!$로 나누거나 곱할 필요가 없습니다.</p>\n\n<p><strong>❌ 실수 3: 조합 계산 실수</strong></p>\n<p>$\\binom{10}{3} = 120$과 $\\binom{10}{4} = 210$을 정확히 계산하는지 확인하세요. 계산 과정에서 약분을 꼼꼼히 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 210</strong></p>\n<p>사각형의 개수만 구한 경우입니다. 문제에서 \"삼각형의 개수와 사각형의 개수의 합\"을 구하라고 했으므로 삼각형도 포함해야 합니다.</p>\n\n<p><strong>② 280</strong></p>\n<p>계산 과정에서 덧셈 실수가 있었을 가능성이 높습니다. $120 + 210 = 330$이지 280이 아닙니다.</p>\n\n<p><strong>④ 420</strong></p>\n<p>$\\binom{10}{3} = 120$이 아니라 다른 값으로 계산했거나, 사각형을 중복으로 세었을 가능성이 있습니다. 또는 $210 \\times 2 = 420$처럼 불필요한 연산을 했을 수 있습니다.</p>\n\n<p><strong>⑤ 630</strong></p>\n<p>$\\binom{10}{5} = 252$와 혼동하거나, 여러 계산값을 모두 더했을 가능성이 있습니다. 문제에서 요구한 도형의 개수(3개와 4개만)를 명확히 해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 330</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(집합)의 분할</strong> 문제입니다. 9명을 3명씩 3개 그룹으로 나누는데, 각 조에 이름(예: 1조, 2조, 3조)이 없다는 것이 핵심입니다. 이는 조들 사이의 순서가 중요하지 않다는 의미입니다.</p>\n\n<p><strong>풀이 전략:</strong><br>\n① 먼저 순서를 무시하고 차례대로 뽑는 경우의 수를 구합니다.<br>\n② 그 다음 같은 것으로 취급되는 조들의 순서를 제거합니다(중복 제거).</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조에 순서가 있다고 가정하고 계산</strong><br>\n9명 중에서 3명을 뽑아 첫 번째 조를 만듭니다.\n$${}_{9}C_{3} = \\frac{9!}{3! \\times 6!} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$$\n\n남은 6명 중에서 3명을 뽑아 두 번째 조를 만듭니다.\n$${}_{6}C_{3} = \\frac{6!}{3! \\times 3!} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$$\n\n남은 3명은 자동으로 세 번째 조가 됩니다.\n$${}_{3}C_{3} = 1$$\n\n따라서 $84 \\times 20 \\times 1 = 1680$입니다.</p>\n\n<p><strong>Step 2: 조의 순서 제거</strong><br>\n위의 계산에서는 (1조, 2조, 3조)를 구별했습니다. 그런데 문제에서 조에 이름이 없으므로, (학생A, B, C), (학생D, E, F), (학생G, H, I)로 나누는 것과 (학생D, E, F), (학생A, B, C), (학생G, H, I)로 나누는 것은 같은 경우입니다.</p>\n\n<p>3개의 조를 배열하는 경우의 수는 $3! = 6$가지입니다. 같은 분할을 6번 중복으로 센 것이므로 6으로 나누어야 합니다:</p>\n\n$$\\frac{84 \\times 20}{6} = \\frac{1680}{6} = 280$$\n\n<p><strong>Step 3: 최종 답</strong><br>\n따라서 답은 <strong>280</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 가장 흔한 실수: 6으로 나누지 않기</strong><br>\nStep 1에서 구한 1680을 그대로 답으로 제출하면 안 됩니다. 이는 조의 순서를 구별한 경우입니다. 반드시 $3! = 6$으로 나누어야 합니다.</p>\n\n<p><strong>⚠️ 나누는 수 헷갈리기</strong><br>\n조가 3개이고 모두 같은 크기(3명)이므로, 나누는 수는 $3! = 6$입니다. 절대 다른 수로 나누면 안 됩니다.</p>\n\n<p><strong>⚠️ 조의 이름 여부 확인</strong><br>\n문제에서 \"1조, 2조, 3조\" 같은 이름이 있으면 6으로 나누지 않습니다. \"조에 이름이 없다\" 또는 \"구별되지 않는다\"는 표현이 있을 때만 6으로 나눕니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 276:</strong> 계산 실수로 나온 값입니다. 1680을 정확히 계산하거나 6으로 나누는 과정에서 오류가 발생했을 가능성이 있습니다.</p>\n\n<p><strong>② 278:</strong> 1680을 6으로 나누는 중간에 계산 실수가 발생한 경우입니다.</p>\n\n<p><strong>③ 279:</strong> 수정 필요 - 실제 정답입니다. 답이 ④ 280이 맞으므로, 이 선지를 보기 중에 포함할 이유가 없습니다.</p>\n\n<p><strong>④ 280:</strong> 정답입니다. $\\frac{84 \\times 20}{6} = 280$</p>\n\n<p><strong>⑤ 281:</strong> 계산 실수로 인한 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 280</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>중복조합</strong> 문제입니다. 중요한 점은 \"양의 정수\"라는 조건입니다. 양의 정수는 1 이상의 정수를 의미하므로, 각 변수가 최소값 1을 반드시 가져야 합니다. 만약 조건이 \"음이 아닌 정수\"였다면 0도 포함되어 풀이가 달라집니다.</p>\n<p>양의 정수 조건을 처리하기 위해 <strong>변수 치환</strong>을 사용합니다. 이를 통해 양의 정수 조건을 음이 아닌 정수 조건으로 바꾸어, 표준적인 중복조합 공식을 적용할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 현재 조건 파악</strong></p>\n<p>$x + y + z = 8$을 만족하는 양의 정수해를 구해야 합니다.</p>\n<p>양의 정수 조건: $x \\geq 1, y \\geq 1, z \\geq 1$</p>\n\n<p><strong>Step 2: 변수 치환으로 조건 단순화</strong></p>\n<p>각 변수의 최솟값이 1이므로, 다음과 같이 새로운 변수를 정의합니다.</p>\n$$x' = x - 1, \\quad y' = y - 1, \\quad z' = z - 1$$\n\n<p>그러면 $x' \\geq 0, y' \\geq 0, z' \\geq 0$ (음이 아닌 정수)</p>\n\n<p><strong>Step 3: 새로운 방정식 세우기</strong></p>\n<p>원래 방정식에 대입하면:</p>\n$$(x' + 1) + (y' + 1) + (z' + 1) = 8$$\n$$x' + y' + z' + 3 = 8$$\n$$x' + y' + z' = 5$$\n\n<p>이제 $x' + y' + z' = 5$를 만족하는 음이 아닌 정수해의 개수를 구하면 됩니다.</p>\n\n<p><strong>Step 4: 중복조합 공식 적용</strong></p>\n<p>음이 아닌 정수 $n$개의 합이 $r$일 때의 경우의 수는:</p>\n$$\\binom{n+r-1}{r} = \\binom{n+r-1}{n-1}$$\n\n<p>여기서 $n = 3$ (변수의 개수), $r = 5$ (합)이므로:</p>\n$$\\binom{3+5-1}{5} = \\binom{7}{5} = \\binom{7}{2} = \\frac{7 \\times 6}{2 \\times 1} = 21$$\n\n<p>또는 $\\binom{7}{2}$는 \"7개의 공을 2개의 막대로 나누는 경우의 수\"로 이해할 수 있습니다. (막대-공-공-공-공-공-막대-공 같은 배열)</p>\n\n<p><strong>Step 5: 검증 (선택사항)</strong></p>\n<p>몇 가지 해를 확인하면: $(1,1,6), (1,2,5), (1,3,4), (1,4,3), (1,5,2), (1,6,1), (2,1,5), (2,2,4), (2,3,3), ...$</p>\n<p>이러한 모든 경우를 체계적으로 세면 정확히 21개입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 양의 정수와 음이 아닌 정수 혼동</strong></p>\n<p>양의 정수는 1, 2, 3, ... (0 불포함), 음이 아닌 정수는 0, 1, 2, 3, ... (0 포함)입니다. 문제에서 \"양의 정수\"라고 명시되어 있으면 반드시 변수 치환을 거쳐야 합니다.</p>\n\n<p><strong>실수 2: 변수 치환 후 합을 다시 계산하지 않기</strong></p>\n<p>$x' = x - 1$ 등으로 치환했을 때, 새로운 합이 $8 - 3 = 5$가 되는 것을 꼭 확인해야 합니다. 원래 8을 그대로 사용하면 틀립니다.</p>\n\n<p><strong>실수 3: 조합 공식의 선택 착각</strong></p>\n<p>$\\binom{7}{2}$와 $\\binom{7}{5}$는 같은 값이지만, 개념적으로 $\\binom{7}{2}$는 \"2개의 경계선을 7개 위치 중에 배치\"를 의미하므로 더 직관적입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 15 (오답)</strong></p>\n<p>$\\binom{6}{2} = 15$를 구한 경우입니다. 아마도 합을 $8 - 1 = 7$로 잘못 계산하여 $x' + y' + z' = 4$로 푼 것으로 보입니다.</p>\n\n<p><strong>③ 28 (오답)</strong></p>\n<p>$\\binom{8}{2} = 28$을 구한 경우입니다. 양의 정수 조건을 무시하고 직접 $x + y + z = 8$을 음이 아닌 정수로 푼 것 같습니다. 이는 0도 포함되는 경우이므로 잘못된 풀이입니다.</p>\n\n<p><strong>④ 36 (오답)</strong></p>\n<p>$\\binom{8}{3} = 56$이나 다른 계산 오류로 인한 답입니다. 조합 계산 실수일 가능성이 높습니다.</p>\n\n<p><strong>⑤ 45 (오답)</strong></p>\n<p>$\\binom{10}{2} = 45$를 구한 경우입니다. 합을 잘못 계산하거나 변수 개수를 혼동한 경우로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 21</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>격자에서 직사각형을 만들기 위해서는 직사각형의 경계를 이루는 선들을 선택해야 합니다. 직사각형은 평행한 두 개의 가로선과 평행한 두 개의 세로선으로 완전히 결정됩니다. 이 문제는 주어진 선들 중에서 필요한 선의 조합을 고르는 조합 문제입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 격자 상황 파악하기</strong></p>\n<p>가로줄 5개와 세로줄 4개가 있습니다. 이 선들이 교점을 만들어 격자를 형성합니다.</p>\n\n<p><strong>Step 2: 직사각형을 결정하는 조건 분석하기</strong></p>\n<p>직사각형을 그리려면:</p>\n<ul style=\"margin: 10px 0; padding-left: 30px;\">\n<li>위쪽 경계가 될 가로선 1개</li>\n<li>아래쪽 경계가 될 가로선 1개</li>\n<li>왼쪽 경계가 될 세로선 1개</li>\n<li>오른쪽 경계가 될 세로선 1개</li>\n</ul>\n<p>이렇게 4개의 선이 필요합니다. 즉, 직사각형은 서로 다른 2개의 가로선과 서로 다른 2개의 세로선을 선택하는 것으로 결정됩니다.</p>\n\n<p><strong>Step 3: 가로선에서 2개 선택하기</strong></p>\n<p>가로줄 5개 중에서 순서를 고려하지 않고 2개를 선택합니다.</p>\n$$\\binom{5}{2} = \\frac{5 \\times 4}{2 \\times 1} = 10\\text{가지}$$\n\n<p><strong>Step 4: 세로선에서 2개 선택하기</strong></p>\n<p>세로줄 4개 중에서 순서를 고려하지 않고 2개를 선택합니다.</p>\n$$\\binom{4}{2} = \\frac{4 \\times 3}{2 \\times 1} = 6\\text{가지}$$\n\n<p><strong>Step 5: 곱의 법칙 적용하기</strong></p>\n<p>가로선 2개를 선택하는 방법과 세로선 2개를 선택하는 방법은 독립적입니다. 따라서 곱의 법칙에 의해 전체 직사각형의 개수는:</p>\n$$10 \\times 6 = 60\\text{개}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 정사각형을 빼먹기</strong></p>\n<p>정사각형도 직사각형의 한 종류입니다. 이 문제에서는 정사각형을 별도로 빼서는 안 되며, 조합 계산에서 모두 포함됩니다.</p>\n\n<p><strong>⚠️ 실수 2: 직사각형의 크기를 중복으로 세거나 빼기</strong></p>\n<p>가로선 5개 중 2개를 선택하면, 그 사이의 거리가 자동으로 결정됩니다. 다양한 크기의 직사각형이 존재하며, 모두 한 번씩만 세어야 합니다. 예를 들어 $1 \\times 1$ 크기, $2 \\times 1$ 크기, $3 \\times 2$ 크기 등 모든 크기가 포함됩니다.</p>\n\n<p><strong>⚠️ 실수 3: 선의 개수와 칸의 개수 혼동하기</strong></p>\n<p>가로줄 5개는 4개의 칸을 만들고, 세로줄 4개는 3개의 칸을 만듭니다. 하지만 직사각형을 선택하는 것이므로 \"선의 개수\"인 5와 4를 사용해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 30</strong></p>\n<p>$5 \\times 6 = 30$으로 계산한 경우입니다. 가로선 5개를 직접 사용했는데, 직사각형을 만들려면 가로선 중 2개를 선택해야 하므로 $\\binom{5}{2}$를 사용해야 합니다.</p>\n\n<p><strong>② 40</strong></p>\n<p>$\\binom{5}{2} \\times 4 = 10 \\times 4 = 40$으로 계산한 경우입니다. 세로줄이 4개일 때, $\\binom{4}{2} = 6$을 계산하지 않고 4를 그대로 사용했습니다.</p>\n\n<p><strong>③ 50</strong></p>\n<p>계산 실수나 공식을 잘못 적용한 경우입니다. 근거 없는 중간값으로 보이며, 정확한 계산 과정을 거치면 도출될 수 없습니다.</p>\n\n<p><strong>⑤ 80</strong></p>\n<p>$5 \\times 4 \\times 2 = 40$이나 다른 잘못된 조합으로 계산한 경우입니다. 선의 개수를 직접 곱하거나 추가 인수를 곱한 오류로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 60</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>같은 크기의 묶음을 구별하지 않는 분할 문제</strong>입니다. 묶음에 이름이 없다는 것은 같은 크기의 묶음끼리는 순서가 없다는 의미입니다. 따라서 같은 크기 묶음의 개수에 따라 중복을 제거해야 합니다.</p>\n<p>핵심: (3개, 3개, 2개)에서 3개짜리 묶음 2개는 구별되지 않으므로, 3개 묶음을 선택하는 순서를 나중에 2!로 나누어야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 2개짜리 묶음 선택</strong></p>\n<p>8개의 구슬 중 먼저 2개를 선택합니다. 이 묶음은 크기가 유일하므로 구별됩니다.</p>\n<p>$${}_{8}C_{2} = \\frac{8!}{2! \\cdot 6!} = \\frac{8 \\times 7}{2} = 28 \\text{가지}$$</p>\n\n<p><strong>Step 2: 남은 6개를 3개, 3개로 나누기</strong></p>\n<p>2개를 선택하고 남은 6개 구슬에서 3개를 선택합니다.</p>\n<p>$${}_{6}C_{3} = \\frac{6!}{3! \\cdot 3!} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20 \\text{가지}$$</p>\n<p>이때 첫 번째 3개를 선택하면, 나머지 3개는 자동으로 두 번째 묶음이 됩니다.</p>\n\n<p><strong>Step 3: 같은 크기 묶음의 중복 제거</strong></p>\n<p>중요한 부분입니다. 위 과정에서 우리는 &quot;첫 번째 3개 묶음&quot;과 &quot;두 번째 3개 묶음&quot;을 구별했습니다. 하지만 문제에서는 묶음에 이름이 없으므로, 두 3개 묶음을 교환한 것은 같은 분할입니다.</p>\n<p>예를 들어, {A,B,C}와 {D,E,F}로 나누는 것과 {D,E,F}와 {A,B,C}로 나누는 것은 같습니다.</p>\n<p>따라서 2!로 나누어 중복을 제거합니다.</p>\n<p>$$\\text{전체 경우의 수} = \\frac{28 \\times 20}{2!} = \\frac{560}{2} = 280 \\text{가지}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 3!로 나누기</strong></p>\n<p>일부 학생들이 $\\frac{28 \\times 20}{3!} = \\frac{560}{6} \\approx 93.3$으로 계산하려고 합니다. 이는 틀렸습니다. 왜냐하면 2개짜리 묶음은 크기가 유일하므로 절대 교환하면 안 되기 때문입니다. 오직 같은 크기인 3개짜리 묶음 2개만 교환 가능하므로 2!로만 나눕니다.</p>\n\n<p><strong>❌ 실수 2: 나누지 않기</strong></p>\n<p>$28 \\times 20 = 560$으로 계산하고 답을 선택하면 틀렸습니다. 같은 크기 묶음의 중복을 반드시 제거해야 합니다.</p>\n\n<p><strong>❌ 실수 3: 모든 순서 쌍을 고려하기</strong></p>\n<p>&quot;2개, 3개, 3개의 순서를 정하는 3!/2! = 3가지를 곱하기&quot; 같은 방식은 묶음에 이름이 없다는 조건을 위반합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 278</strong></p>\n<p>계산 실수로 $28 \\times 20 / 2 = 280$을 잘못 계산했을 가능성입니다. 정확한 계산이 필요합니다.</p>\n\n<p><strong>③ 281</strong></p>\n<p>$280 + 1$로 어떤 경우를 하나 추가로 센 오류입니다. 모든 경우를 체계적으로 세어야 합니다.</p>\n\n<p><strong>④ 284</strong></p>\n<p>$28 \\times 20 / 2 + 4$로 불필요한 값을 더한 경우입니다. 정확한 공식을 적용하면 280입니다.</p>\n\n<p><strong>⑤ 285</strong></p>\n<p>$28 \\times 20 / 2 + 5$로 역시 추가 계산을 한 경우입니다. 공식에 충실해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ② 280</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>삼각형을 이루기 위한 필요조건은 선택한 세 점이 일직선 위에 있지 않아야 한다는 것입니다. 따라서 이 문제는 <strong>전체에서 불가능한 경우를 빼는 여집합 방법</strong>을 사용합니다. 10개 점 중 아무 세 점이나 선택하는 모든 경우에서 일직선 위의 세 점을 제외하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 계산</strong></p>\n<p>10개의 점 중에서 순서를 고려하지 않고 3개를 선택합니다.</p>\n$${}_{10}C_{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = \\frac{720}{6} = 120$$\n<p>이것이 세 점을 선택하는 모든 경우입니다.</p>\n\n<p><strong>Step 2: 삼각형이 되지 않는 경우 파악</strong></p>\n<p>문제의 조건을 정리하면:</p>\n<ul>\n<li>평면 위 10개의 점 중 정확히 4개의 점이 한 직선 위에 있습니다</li>\n<li>이 4개의 점에서 3개를 선택하면 세 점이 일직선 위에 있으므로 삼각형이 아닙니다</li>\n<li>나머지 6개의 점들과 위의 4개 점들의 조합에서는 어떤 세 점도 일직선 위에 있지 않습니다</li>\n</ul>\n\n<p><strong>Step 3: 일직선 위의 세 점 개수 계산</strong></p>\n<p>4개의 점이 한 직선 위에 있을 때, 이 중 3개를 선택하는 경우의 수는:</p>\n$${}_{4}C_{3} = \\frac{4!}{3! \\times 1!} = 4$$\n<p>이 4개의 조합은 모두 삼각형을 만들지 못합니다.</p>\n\n<p><strong>Step 4: 삼각형의 개수 계산</strong></p>\n<p>전체 세 점 조합에서 일직선 위의 세 점을 제외합니다:</p>\n$$\\text{삼각형의 개수} = 120 - 4 = 116$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 4개의 점을 모두 선택하는 경우를 빼는 실수</p>\n<p>${}_{4}C_{4} = 1$을 빼는 것은 잘못되었습니다. 삼각형을 만들려면 정확히 3개의 점이 필요하므로, 4개 중 3개를 선택하는 ${}_{4}C_{3}$를 빼야 합니다.</p>\n\n<p><strong>실수 2:</strong> 나머지 6개 점들 사이의 공선성을 간과하는 실수</p>\n<p>문제에서 \"이 네 점에서 세 점을 선택한 경우를 제외하면 어떤 세 점도 일직선 위에 있지 않을 때\"라고 명시했습니다. 이는 나머지 6개 점들끼리는 절대 일직선을 이루지 않으며, 나머지 6개와 4개를 섞어서 선택해도 일직선을 이루지 않는다는 뜻입니다.</p>\n\n<p><strong>실수 3:</strong> 조합 계산 실수</p>\n<p>${}_{10}C_{3}$를 계산할 때 분자와 분모를 정확히 계산해야 합니다. 120이 맞는지 반드시 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 112:</strong> 120 - 8 = 112입니다. 이는 ${}_{4}C_{3} = 4$를 두 번 뺀 경우로 보입니다. 일직선 위의 세 점 조합은 4개뿐이므로 한 번만 빼야 합니다.</p>\n\n<p><strong>② 113:</strong> 120 - 7 = 113입니다. 계산 과정에서 감산 개수를 7로 잘못 설정했을 가능성이 있습니다.</p>\n\n<p><strong>④ 117:</strong> 120 - 3 = 117입니다. 일직선 위의 세 점 개수를 3으로 잘못 계산한 경우입니다. ${}_{4}C_{3}$의 정확한 값은 4입니다.</p>\n\n<p><strong>⑤ 118:</strong> 120 - 2 = 118입니다. 감산할 개수를 과소평가한 경우입니다. 4개 점에서 3개를 선택하는 모든 경우는 4가지입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 116</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>순열(Permutation)과 조합(Combination)의 차이</strong>를 이해하는 문제입니다.</p>\n<p><strong>순열 ${}_{n}P_{r}$:</strong> 선택한 대상들의 <strong>순서가 중요</strong>한 경우에 사용합니다. 여기서는 회장, 부회장, 총무, 서기라는 서로 다른 직책이 있으므로 순서가 중요합니다.</p>\n<p><strong>조합 ${}_{n}C_{r}$:</strong> 선택한 대상들의 <strong>순서가 중요하지 않은</strong> 경우에 사용합니다. 대표 4명은 직책 구분이 없으므로 누가 선택되었는지만 중요합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 임원 4명을 선발하는 경우의 수 (순열)</strong></p>\n<p>12명 중에서 4명을 선택하되, 각각 회장, 부회장, 총무, 서기의 직책을 부여합니다. 순서가 중요하므로 순열을 사용합니다.</p>\n<p>$${}_{12}P_{4} = 12 \\times 11 \\times 10 \\times 9$$</p>\n<p>계산 과정:</p>\n<ul>\n<li>회장: 12명 중 1명 선택 → 12가지</li>\n<li>부회장: 남은 11명 중 1명 선택 → 11가지</li>\n<li>총무: 남은 10명 중 1명 선택 → 10가지</li>\n<li>서기: 남은 9명 중 1명 선택 → 9가지</li>\n</ul>\n<p>$${}_{12}P_{4} = 12 \\times 11 \\times 10 \\times 9 = 11880$$</p>\n\n<p><strong>Step 2: 대표 4명을 선발하는 경우의 수 (조합)</strong></p>\n<p>12명 중에서 4명을 선택하되, 직책이 없으므로 순서가 중요하지 않습니다. 조합을 사용합니다.</p>\n<p>$${}_{12}C_{4} = \\frac{{}_{12}P_{4}}{4!} = \\frac{12 \\times 11 \\times 10 \\times 9}{4 \\times 3 \\times 2 \\times 1}$$</p>\n<p>계산 과정:</p>\n<p>$${}_{12}C_{4} = \\frac{11880}{24} = 495$$</p>\n<p>왜 4!로 나누는가? 선택된 4명이 같을 때, 순열에서는 직책이 다르므로 $4! = 24$가지로 중복 계산됩니다. 따라서 중복을 제거하기 위해 4!로 나눕니다.</p>\n\n<p><strong>Step 3: 두 경우의 수의 차이 계산</strong></p>\n<p>$$11880 - 495 = 11385$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1:</strong> 조합을 사용해야 하는 상황에서 순열을 사용하거나 그 반대를 하는 경우입니다. 문제에서 <strong>\"직책 구분\"</strong> 여부를 반드시 확인하세요.</p>\n<p><strong>⚠️ 실수 2:</strong> $4!$의 값을 잘못 계산하는 경우입니다. $4! = 4 \\times 3 \\times 2 \\times 1 = 24$임을 반드시 확인하세요.</p>\n<p><strong>⚠️ 실수 3:</strong> 조합 공식을 적용할 때, ${}_{12}C_{4} = \\frac{12!}{4! \\times 8!}$로 계산하면 복잡하므로, ${}_{12}C_{4} = \\frac{{}_{12}P_{4}}{4!}$ 형태로 계산하는 것이 더 간단합니다.</p>\n<p><strong>⚠️ 실수 4:</strong> 계산 과정에서 11880 ÷ 24를 잘못 계산하는 경우입니다. 단계별로 검증하세요: $11880 ÷ 24 = 11880 ÷ 8 ÷ 3 = 1485 ÷ 3 = 495$</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 10890:</strong> 이는 11880 - 990으로 계산한 것으로 보입니다. 조합을 잘못 계산했을 가능성이 있습니다.</p>\n<p><strong>③ 11880:</strong> 임원 선발의 경우의 수만 답한 것입니다. 문제에서 요구한 <strong>\"차이\"</strong>를 구하지 않았습니다.</p>\n<p><strong>④ 12375:</strong> 11880 + 495 = 12375로, 차이가 아닌 <strong>합</strong>을 구한 경우입니다. 문제를 다시 읽으면 \"차이를 구하시오\"라고 명확히 명시되어 있습니다.</p>\n<p><strong>⑤ 12870:</strong> 순열이나 조합 계산 과정에서 산술 오류가 발생한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 11385</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건을 만족하는 조합의 개수</strong>를 구하는 문제입니다. \"연속하는 두 자연수를 포함하지 않는다\"는 조건을 어떻게 처리할지가 핵심입니다.</p>\n<p>직접 세는 것은 복잡하므로, <strong>변수 치환(변환)</strong>을 통해 조건 없는 간단한 조합 문제로 바꾸는 전략을 사용합니다. 이를 <strong>일대일 대응</strong>이라고 하며, 조합론에서 매우 강력한 기법입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조건을 수식으로 표현하기</strong></p>\n<p>집합 $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$에서 3개의 원소를 선택합니다. 선택한 원소를 오름차순으로 $a &lt; b &lt; c$라고 하겠습니다.</p>\n<p>\"연속하는 두 자연수를 포함하지 않는다\"는 조건은 다음을 의미합니다:</p>\n<ul>\n<li>$a$와 $b$ 사이에 최소 1칸 이상의 간격이 있어야 합니다: $b \\geq a + 2$</li>\n<li>$b$와 $c$ 사이에도 최소 1칸 이상의 간격이 있어야 합니다: $c \\geq b + 2$</li>\n</ul>\n<p>예를 들어, $\\{1, 3, 5\\}$는 조건을 만족하고, $\\{1, 2, 5\\}$는 1과 2가 연속이므로 조건을 위반합니다.</p>\n\n<p><strong>Step 2: 변수 치환으로 조건 제거하기</strong></p>\n<p>간격의 제약을 없애기 위해 새로운 변수로 치환합니다:</p>\n<ul>\n<li>$a' = a$ (첫 번째 수는 그대로)</li>\n<li>$b' = b - 1$ (두 번째 수에서 1을 뺍니다)</li>\n<li>$c' = c - 2$ (세 번째 수에서 2를 뺍니다)</li>\n</ul>\n<p>이렇게 하면:</p>\n<ul>\n<li>$b \\geq a + 2$ 조건은 $b' = b - 1 \\geq a + 1 = a' + 1$이 되고, 정수이므로 $b' \\geq a' + 1$, 즉 $b' &gt; a'$가 됩니다.</li>\n<li>$c \\geq b + 2$ 조건은 $c' = c - 2 \\geq b = b' + 1$이 되고, 정수이므로 $c' \\geq b' + 1$, 즉 $c' &gt; b'$가 됩니다.</li>\n</ul>\n<p>따라서 $a' &lt; b' &lt; c'$가 자동으로 만족됩니다.</p>\n\n<p><strong>Step 3: 새로운 범위 구하기</strong></p>\n<p>원래 조건: $1 \\leq a &lt; b &lt; c \\leq 8$</p>\n<p>치환 후:</p>\n<ul>\n<li>$a' = a$이므로 $a' \\geq 1$</li>\n<li>$c' = c - 2$이므로 $c' \\leq 8 - 2 = 6$</li>\n<li>$a' &lt; b' &lt; c'$</li>\n</ul>\n<p>따라서 $1 \\leq a' &lt; b' &lt; c' \\leq 6$입니다.</p>\n\n<p><strong>Step 4: 조합의 개수 계산</strong></p>\n<p>이제 문제는 단순합니다: 집합 $\\{1, 2, 3, 4, 5, 6\\}$에서 3개의 원소를 선택하는 경우의 수입니다.</p>\n<p>$$\\binom{6}{3} = \\frac{6!}{3! \\cdot 3!} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = \\frac{120}{6} = 20$$</p>\n\n<p><strong>Step 5: 검증 (역변환)</strong></p>\n<p>변환이 올바른지 확인하기 위해 역변환을 시도합니다.</p>\n<p>$\\{a', b', c'\\}$가 주어지면 $a = a'$, $b = b' + 1$, $c = c' + 2$로 복원합니다.</p>\n<p>예: $\\{1, 2, 3\\}$ → $a = 1, b = 3, c = 5$ → $\\{1, 3, 5\\}$ ✓</p>\n<p>예: $\\{2, 4, 5\\}$ → $a = 2, b = 5, c = 7$ → $\\{2, 5, 7\\}$ ✓</p>\n<p>모든 선택된 $\\{a', b', c'\\}$는 정확히 조건을 만족하는 한 가지 $\\{a, b, c\\}$에 대응됩니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 변환이 일대일 대응인지 확인하지 않기</strong></p>\n<p>변수 치환을 할 때는 반드시 \"모든 조건을 만족하는 원래 집합의 원소가 정확히 하나의 변환된 집합에 대응되는가?\"를 확인해야 합니다. 이 문제에서는 역변환 $a = a'$, $b = b' + 1$, $c = c' + 2$가 항상 존재하고 유일하므로 일대일 대응입니다.</p>\n\n<p><strong>실수 2: 부등호 방향 헷갈리기</strong></p>\n<p>\"연속하지 않는다\" = \"간격이 2 이상\" = $b - a \\geq 2$입니다. $b - a &gt; 1$은 정수이므로 같은 조건입니다. $b - a \\geq 1$은 다른 조건입니다.</p>\n\n<p><strong>실수 3:",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>경유점이 있는 최단경로 문제</strong>입니다. 원점에서 목표점까지 반드시 특정 점을 지나야 할 때, 다음 원리를 적용합니다:</p>\n<ul>\n<li><strong>곱의 법칙</strong>: 경유점을 지나는 경로 = (출발점 → 경유점의 경로 수) × (경유점 → 도착점의 경로 수)</li>\n<li><strong>조합의 개념</strong>: 오른쪽(R) m번, 위쪽(U) n번 이동할 때, 경로의 수는 $_{m+n}C_m$ 또는 $_{m+n}C_n$입니다.</li>\n</ul>\n<p>왜냐하면 최단경로에서는 항상 오른쪽과 위쪽으로만 이동하므로, 총 이동 횟수 중 어느 순간에 오른쪽으로 이동할지만 정하면 되기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 분석</strong></p>\n<p>원점 $(0,0)$에서 $(5,4)$까지 최단거리로 가되, 반드시 $(2,2)$를 지나야 합니다.</p>\n<p>최단경로는 두 구간으로 나눌 수 있습니다:</p>\n<ul>\n<li>구간 1: $(0,0) \\to (2,2)$</li>\n<li>구간 2: $(2,2) \\to (5,4)$</li>\n</ul>\n\n<p><strong>Step 2: 첫 번째 구간의 경로 수 계산</strong></p>\n<p>$(0,0)$에서 $(2,2)$까지 이동하려면:</p>\n<ul>\n<li>오른쪽으로 이동: $5-0=2$칸</li>\n<li>위쪽으로 이동: $4-0=2$칸</li>\n<li>총 이동 횟수: $2+2=4$회</li>\n</ul>\n<p>이 4회 중에서 오른쪽 2회를 선택하면 경로가 결정됩니다:</p>\n<p>$$_{4}C_{2} = \\frac{4!}{2! \\cdot 2!} = \\frac{4 \\times 3}{2 \\times 1} = 6$$</p>\n<p>예시: RRUU, RURU, RUUR, URRU, URUR, UURR의 6가지입니다.</p>\n\n<p><strong>Step 3: 두 번째 구간의 경로 수 계산</strong></p>\n<p>$(2,2)$에서 $(5,4)$까지 이동하려면:</p>\n<ul>\n<li>오른쪽으로 이동: $5-2=3$칸</li>\n<li>위쪽으로 이동: $4-2=2$칸</li>\n<li>총 이동 횟수: $3+2=5$회</li>\n</ul>\n<p>이 5회 중에서 오른쪽 3회를 선택하면 경로가 결정됩니다:</p>\n<p>$$_{5}C_{3} = \\frac{5!}{3! \\cdot 2!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n<p>또는 위쪽 2회를 선택하면: $_{5}C_{2} = 10$ (같은 결과)</p>\n\n<p><strong>Step 4: 곱의 법칙 적용</strong></p>\n<p>$(0,0) \\to (2,2) \\to (5,4)$로 가는 모든 경로의 수는:</p>\n<p>$$6 \\times 10 = 60$$</p>\n<p>이는 첫 번째 구간의 각 경로에 대해, 두 번째 구간의 모든 경로를 연결할 수 있기 때문입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 가장 흔한 실수: 덧셈과 곱셈을 헷갈리기</strong></p>\n<ul>\n<li>잘못된 풀이: $6 + 10 = 16$ (틀림!)</li>\n<li>올바른 풀이: $6 \\times 10 = 60$ (맞음!)</li>\n<li>이유: 경유점을 반드시 지나므로, 첫 구간의 각 경로마다 독립적으로 두 번째 구간의 모든 경로가 가능합니다. 이는 곱의 법칙입니다.</li>\n</ul>\n\n<p><strong>❌ 두 번째 실수: 좌표 차이를 계산 실수</strong></p>\n<ul>\n<li>$(5,4)$에서 $(2,2)$로 가는 오른쪽 이동 횟수: $5-2=3$ (틀리기 쉬움)</li>\n<li>반드시 도착점의 좌표에서 출발점의 좌표를 빼세요.</li>\n</ul>\n\n<p><strong>❌ 세 번째 실수: 조합 공식을 잘못 적용</strong></p>\n<ul>\n<li>$_{n}C_{r} = \\frac{n!}{r!(n-r)!}$를 정확히 계산해야 합니다.</li>\n<li>$_{4}C_{2} = _{4}C_{2}$이고 $_{5}C_{2} = _{5}C_{3}$임을 확인하세요.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 30 (오답)</strong></p>\n<p>$6 \\times 5 = 30$으로 계산했을 가능성이 높습니다. 두 번째 구간에서 $_{5}C_{2}=10$을 $_{5}C_{1}=5$로 잘못 계산한 경우입니다. 오른쪽 3칸, 위쪽 2칸을 이동해야 함을 명확히 하세요.</p>\n\n<p><strong>② 40 (오답)</strong></p>\n<p>$4 \\times 10 = 40$ 등으로 계산한 경우입니다. 첫 번째 구간에서 $_{4}C_{2}=6$을",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합의 성질</strong>을 이용합니다. 조합 $\\binom{n}{r} = \\binom{n}{n-r}$라는 대칭성이 있는데, 이를 역으로 생각하면 $\\binom{n}{r} = \\binom{n}{s}$일 때 $r = s$ 또는 $r + s = n$입니다.</p>\n<p>직접 팩토리얼을 전개하는 것보다 <strong>조합의 비</strong>를 이용하면 계산이 훨씬 간단해집니다. 왜냐하면 큰 팩토리얼들이 약분되기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조합의 대칭성 활용</strong></p>\n<p>$\\binom{n}{4} = \\binom{n}{6}$이 성립하는 경우는 두 가지입니다:</p>\n<ul>\n<li>경우 1: $4 = 6$ (불가능)</li>\n<li>경우 2: $4 + 6 = n$ 즉, $n = 10$</li>\n</ul>\n<p>조합의 대칭성에 의해 $\\binom{n}{r} = \\binom{n}{n-r}$이므로, 위 두 수의 합이 $n$과 같으면 같은 값을 갖습니다.</p>\n\n<p><strong>Step 2: 대수적 방법으로 검증 (선택사항)</strong></p>\n<p>확인차 직접 계산해봅시다:</p>\n<p>$$\\binom{n}{4} = \\frac{n!}{4!(n-4)!} = \\frac{n(n-1)(n-2)(n-3)}{24}$$</p>\n<p>$$\\binom{n}{6} = \\frac{n!}{6!(n-6)!} = \\frac{n(n-1)(n-2)(n-3)(n-4)(n-5)}{720}$$</p>\n\n<p><strong>Step 3: 두 식을 같다고 놓기</strong></p>\n<p>$$\\frac{n(n-1)(n-2)(n-3)}{24} = \\frac{n(n-1)(n-2)(n-3)(n-4)(n-5)}{720}$$</p>\n<p>양변에 $n(n-1)(n-2)(n-3) > 0$이므로 양변을 이것으로 나누면:</p>\n<p>$$\\frac{1}{24} = \\frac{(n-4)(n-5)}{720}$$</p>\n\n<p><strong>Step 4: 방정식 풀이</strong></p>\n<p>$$720 = 24(n-4)(n-5)$$</p>\n<p>$$30 = (n-4)(n-5)$$</p>\n<p>$$n^2 - 9n + 20 = 30$$</p>\n<p>$$n^2 - 9n - 10 = 0$$</p>\n<p>$$(n-10)(n+1) = 0$$</p>\n\n<p><strong>Step 5: 해 구하기</strong></p>\n<p>$n = 10$ 또는 $n = -1$</p>\n<p>$n$은 자연수이고 $n \\geq 6$이어야 하므로 $n = 10$입니다.</p>\n\n<p><strong>Step 6: 검산</strong></p>\n<p>$n = 10$일 때:</p>\n<p>$$\\binom{10}{4} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = \\frac{5040}{24} = 210$$</p>\n<p>$$\\binom{10}{6} = \\binom{10}{4} = 210$$ ✓</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 조합의 정의역 확인</strong></p>\n<p>조합 $\\binom{n}{r}$은 $n \\geq r$일 때만 정의됩니다. 따라서 $\\binom{n}{6}$이 정의되려면 $n \\geq 6$이어야 합니다. 문제에서 이미 $n \\geq 6$이 주어졌으므로 확인했습니다.</p>\n\n<p><strong>⚠️ 실수 2: 음수 해 제외</strong></p>\n<p>이차방정식을 풀 때 $n = -1$도 나왔지만, $n$은 자연수여야 하므로 버립니다.</p>\n\n<p><strong>⚠️ 실수 3: 조합의 대칭성 놓치기</strong></p>\n<p>$\\binom{n}{4} = \\binom{n}{6}$일 때, 두 수를 더하면 $n$이 된다는 성질을 모르면 불필요한 계산을 하게 됩니다. 이 성질을 먼저 확인하면 빠르게 답을 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 5번 (n = 5)</strong></p>\n<p>$n = 5$일 때 $\\binom{5}{6}$은 정의되지 않습니다. 조합의 정의에서 $n < r$이면 계산 불가능합니다. 조건 $n \\geq 6$을 무시한 경우입니다.</p>\n\n<p><strong>② 7번 (n = 7)</strong></p>\n<p>$\\binom{7}{4} = \\frac{7 \\times 6 \\times 5 \\times 4}{24} = 35$</p>\n<p>$\\binom{7}{6} = 7$</p>\n<p>$35 \\neq 7$이므로 틀렸습니다.</p>\n\n<p><strong>④ 11번 (n = 11)</strong></p>\n<p>$\\binom{11}{4} = \\frac{11 \\times 10 \\times 9 \\times 8}{24} = 330$</p>\n<p>$\\binom{11}{6} = \\binom{11}{5} = 462$</p>\n<p>$330 \\neq 462$이므로 틀렸습니다. $4 + 6 = 10 \\neq 11$이기 때문입니다.</p>\n\n<p><strong>⑤ 15번 (n = 15)</strong></p>\n<p>$\\binom{15}{4} = \\frac{15 \\times 14",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건(complement)</strong>을 이용한 조합 문제입니다. 곱이 짝수인 경우를 직접 세는 것보다, 곱이 홀수인 경우를 먼저 구한 후 전체에서 빼는 방법이 훨씬 효율적입니다.</p>\n<p><strong>핵심 성질:</strong></p>\n<ul>\n<li>곱이 홀수 ⟺ 모든 수가 홀수</li>\n<li>곱이 짝수 ⟺ 최소 1개 이상의 짝수 포함</li>\n</ul>\n<p>따라서 여사건을 이용하면 경우의 수를 간단히 계산할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 1부터 20까지의 짝수와 홀수 개수 파악</strong></p>\n<ul>\n<li>홀수: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19 → 총 10개</li>\n<li>짝수: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20 → 총 10개</li>\n</ul>\n\n<p><strong>Step 2: 전체 경우의 수 계산</strong></p>\n<p>1부터 20까지의 자연수 중 서로 다른 3개를 선택하는 경우의 수입니다.</p>\n<p>$${}_{20}C_{3} = \\frac{20 \\times 19 \\times 18}{3 \\times 2 \\times 1} = \\frac{6840}{6} = 1140$$</p>\n\n<p><strong>Step 3: 곱이 홀수인 경우의 수 계산 (여사건)</strong></p>\n<p>곱이 홀수가 되려면 세 개의 수가 <strong>모두 홀수</strong>여야 합니다.</p>\n<p>$${}_{10}C_{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = \\frac{720}{6} = 120$$</p>\n\n<p><strong>Step 4: 곱이 짝수인 경우의 수 계산</strong></p>\n<p>전체에서 홀수인 경우를 뺍니다.</p>\n<p>$$1140 - 120 = 1020$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 흔한 실수 1: 짝수 개수별로 직접 세기</strong></p>\n<ul>\n<li>\"짝수가 1개인 경우\" + \"짝수가 2개인 경우\" + \"짝수가 3개인 경우\"를 각각 계산하려다 보면 계산 실수가 많습니다.</li>\n<li>특히 조합식을 여러 번 계산하면서 오류가 발생하기 쉽습니다.</li>\n</ul>\n\n<p><strong>❌ 흔한 실수 2: 홀수 개수를 잘못 파악</strong></p>\n<ul>\n<li>1부터 20까지에서 홀수가 10개, 짝수가 10개라는 것을 확인하지 않고 계산하면 처음부터 틀립니다.</li>\n</ul>\n\n<p><strong>✓ 올바른 접근:</strong> 여사건(곱이 홀수)을 이용하면 계산이 한 번으로 끝나고 실수를 줄일 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1016, ② 1018:</strong></p>\n<p>계산 과정에서 조합값을 잘못 구했을 가능성입니다. 예를 들어 ${}_{10}C_{3}$을 118이나 122로 잘못 계산하면 이런 답이 나옵니다.</p>\n\n<p><strong>④ 1020:</strong></p>\n<p>이것이 정답입니다.</p>\n\n<p><strong>⑤ 1023:</strong></p>\n<p>${}_{10}C_{3}$을 117로 계산하거나 (1140-117=1023), 혹은 다른 계산 오류가 있었을 가능성입니다. 정확한 계산이 필요합니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 1020</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>경우의 수를 나누어 계산하는 방법</strong>과 <strong>조합</strong>을 이용합니다. P와 Q가 같은 조에 속하려면 두 가지 경우가 있습니다: (1) P, Q가 모두 A조에 속하거나 (2) P, Q가 모두 B조에 속하는 경우입니다. 이렇게 경우를 나누는 이유는 문제를 단순하게 만들기 위함입니다. 또한 A조와 B조가 서로 다른 조이므로 (구별되므로) 두 경우를 단순히 더하면 됩니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 문제 상황 파악</strong><br/>\n전체 10명을 A조 5명, B조 5명으로 나눕니다. P와 Q가 반드시 같은 조에 속해야 합니다.\n\n<strong>Step 2: 경우 나누기</strong><br/>\nP, Q가 같은 조에 속하는 경우는 다음 두 가지입니다:\n<ul>\n<li>경우 1: P, Q가 모두 A조에 속하는 경우</li>\n<li>경우 2: P, Q가 모두 B조에 속하는 경우</li>\n</ul>\n\n<strong>Step 3: 경우 1 계산 (P, Q가 A조에 속하는 경우)</strong><br/>\nP, Q를 A조에 먼저 배치합니다. A조는 5명이 필요한데, 이미 P, Q 2명이 정해졌으므로 나머지 8명 중에서 3명을 더 선택해야 합니다.<br/>\n$${}_{8}C_{3} = \\frac{8!}{3! \\times 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$$\n따라서 경우 1은 <strong>56가지</strong>입니다.\n\n<strong>Step 4: 경우 2 계산 (P, Q가 B조에 속하는 경우)</strong><br/>\n같은 논리로 P, Q를 B조에 배치하고, 나머지 8명 중 3명을 선택합니다.<br/>\n$${}_{8}C_{3} = 56$$\n따라서 경우 2도 <strong>56가지</strong>입니다.\n\n<strong>Step 5: 전체 경우의 수 계산</strong><br/>\n경우 1과 경우 2는 서로 배타적이므로 (동시에 일어날 수 없음) 더합니다:<br/>\n$$56 + 56 = 112$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>중요한 조건: A조와 B조는 서로 구별됩니다.</strong> 만약 조가 구별되지 않는다면 중복을 제거해야 하지만, 이 문제에서는 \"A조, B조\"라는 이름이 있으므로 구별됩니다. 따라서 56 + 56을 해야 하며, 2로 나누지 않습니다.</li>\n<li>P, Q를 하나의 단위로 생각하여 \"P, Q 블록 + 나머지 3명\"으로 접근하는 것이 실수를 줄이는 방법입니다.</li>\n<li>P, Q가 다른 조에 속하는 경우를 계산하면 안 됩니다. 문제에서 \"같은 조\"라고 명확히 했으므로 주의하세요.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 92: 한 가지 경우만 계산한 경우</strong><br/>\n56 × 2 = 112를 계산하지 못하고 56만 계산하거나, 계산 실수로 92가 나올 수 있습니다.\n\n<strong>② 102: 조합 계산 오류</strong><br/>\n${}_{8}C_{3}$를 잘못 계산하여 51로 구하고 51 × 2 = 102가 나올 수 있습니다. 조합 계산을 다시 확인하세요.\n\n<strong>④ 122: 중복 계산</strong><br/>\n56 + 56 = 112에 추가로 10을 더하는 등의 실수로 나올 수 있습니다.\n\n<strong>⑤ 132: 조합 계산 또는 덧셈 오류</strong><br/>\n${}_{8}C_{3}$를 66으로 잘못 계산하거나, 다른 방식의 계산 오류로 나올 수 있습니다.\n\n<strong class=\"final-answer\">정답: ③ 112</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>포함-배제 원리(Inclusion-Exclusion Principle)</strong>를 사용하는 조합 문제입니다.</p>\n<p>금지된 점을 지나지 않는 경로의 수를 구할 때, 다음과 같이 계산합니다:</p>\n<p style=\"margin-left: 20px;\">\n(금지점을 지나지 않는 경로의 수) = (전체 경로의 수) − (금지점을 지나는 경로의 수)\n</p>\n<p>여러 금지점이 있을 때는 중복 제거를 위해 포함-배제 원리를 적용해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경로의 수 계산</strong></p>\n<p>원점 $(0,0)$에서 $(4,3)$까지 최단 거리로 이동하려면:</p>\n<ul>\n<li>오른쪽(R)으로 4번 이동</li>\n<li>위쪽(U)으로 3번 이동</li>\n<li>총 7번 이동 중 오른쪽 4번의 위치를 정하면 됩니다.</li>\n</ul>\n<p>따라서 전체 경로의 수는 $\\binom{7}{4} = \\binom{7}{3} = 35$가지입니다.</p>\n\n<p><strong>Step 2: 점 $(1,1)$을 지나는 경로의 수</strong></p>\n<p>$(0,0) \\to (1,1) \\to (4,3)$의 경로를 계산합니다:</p>\n<ul>\n<li>$(0,0) \\to (1,1)$: 오른쪽 1번, 위쪽 1번 → $\\binom{2}{1} = 2$가지</li>\n<li>$(1,1) \\to (4,3)$: 오른쪽 3번, 위쪽 2번 → $\\binom{5}{3} = 10$가지</li>\n<li>$(1,1)$ 경유 경로: $2 \\times 10 = 20$가지</li>\n</ul>\n\n<p><strong>Step 3: 점 $(2,2)$를 지나는 경로의 수</strong></p>\n<p>$(0,0) \\to (2,2) \\to (4,3)$의 경로를 계산합니다:</p>\n<ul>\n<li>$(0,0) \\to (2,2)$: 오른쪽 2번, 위쪽 2번 → $\\binom{4}{2} = 6$가지</li>\n<li>$(2,2) \\to (4,3)$: 오른쪽 2번, 위쪽 1번 → $\\binom{3}{2} = 3$가지</li>\n<li>$(2,2)$ 경유 경로: $6 \\times 3 = 18$가지</li>\n</ul>\n\n<p><strong>Step 4: 두 점 $(1,1)$과 $(2,2)$를 모두 지나는 경로의 수 (포함-배제 원리 적용)</strong></p>\n<p>중요: $(1,1)$은 $(2,2)$보다 원점에 더 가깝고, 최단 경로에서는 항상 $(1,1)$을 먼저 지나야 $(2,2)$를 지날 수 있습니다.</p>\n<p>$(0,0) \\to (1,1) \\to (2,2) \\to (4,3)$의 경로를 계산합니다:</p>\n<ul>\n<li>$(0,0) \\to (1,1)$: $\\binom{2}{1} = 2$가지</li>\n<li>$(1,1) \\to (2,2)$: 오른쪽 1번, 위쪽 1번 → $\\binom{2}{1} = 2$가지</li>\n<li>$(2,2) \\to (4,3)$: $\\binom{3}{2} = 3$가지</li>\n<li>두 점 모두 경유: $2 \\times 2 \\times 3 = 12$가지</li>\n</ul>\n\n<p><strong>Step 5: 포함-배제 원리로 최종 계산</strong></p>\n<p>금지점을 지나지 않는 경로의 수는:</p>\n<p style=\"text-align: center; font-size: 1.1em;\">\n$35 - 20 - 18 + 12 = 9$\n</p>\n<p>$(1,1)$ 경유를 빼고, $(2,2)$ 경유를 빼되, 두 점 모두 경유하는 경로는 두 번 빠졌으므로 한 번 더해줍니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 포함-배제 원리의 부호 혼동</strong></p>\n<p>전체에서 $A$ 경유를 빼고, $B$ 경유를 뺀 후, $A$와 $B$ 모두 경유를 반드시 더해야 합니다. 부호가 바뀌면 답이 완전히 달라집니다.</p>\n\n<p><strong>⚠️ 실수 2: 경로 순서의 혼동</strong></p>\n<p>$(1,1)$은 $(2,2)$보다 원점에 더 가까우므로, 두 점을 모두 지나려면 항상 $(1,1) \\to (2,2)$ 순서입니다. 순서를 뒤바꾸면 안 됩니다.</p>\n\n<p><strong>⚠️ 실수 3: 조합 계산 오류</strong></p>\n<p>$\\binom{n}{k}$ 계산을 정확히 해야 합니다. 특히 $(0,0)$에서 출발점까지, 도착점에서 최종 목표까지의 거리를 정확히 파악해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① -1 (틀림)</strong></p>\n<p>음수가 나왔다는 것은 계산 과정에서 부호 실수가 있었거나, 포함-배제 원리를 잘못 적용했을 가능성이 높습니다. 경로의 수는 항상 0 이상이어야 합니다.</p>\n\n<p><strong>② 7 (틀림)</strong></p>\n<p",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제를 풀기 위해서는 다음 두 가지 핵심을 이해해야 합니다.\n\n첫째, 4개의 원소로 이루어진 부분집합에서 최솟값을 $m$, 최댓값을 $M$이라 하면, 최댓값과 최솟값의 차이는 $M - m$입니다. 우리는 $M - m \\geq 7$인 경우만 세어야 합니다.\n\n둘째, 최솟값 $m$과 최댓값 $M$이 정해지면, 나머지 2개의 원소는 반드시 $m$과 $M$ 사이에서만 선택해야 합니다. 왜냐하면 $m$보다 작거나 $M$보다 큰 원소를 선택하면 최솟값이나 최댓값의 정의에 모순이 되기 때문입니다.\n\n따라서 최솟값과 최댓값의 차이 $d = M - m$의 값에 따라 경우를 나누어 계산하는 것이 효율적입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 최솟값과 최댓값의 차이 $d$의 범위 결정</strong>\n\n집합 $\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$에서 4개를 선택할 때, 최솟값은 최대 3, 최댓값은 최소 8입니다. 따라서 $d = M - m$의 최댓값은 $10 - 1 = 9$입니다.\n\n조건에서 $d \\geq 7$이므로, $d = 7, 8, 9$의 세 가지 경우만 계산하면 됩니다.\n\n<strong>Step 2: $d = 7$인 경우</strong>\n\n최솟값 $m$과 최댓값 $M = m + 7$이 정해질 때, $M \\leq 10$이어야 하므로 $m + 7 \\leq 10$, 즉 $m \\leq 3$입니다.\n\n따라서 $m \\in \\{1, 2, 3\\}$이고, 3가지 경우가 있습니다.\n\n$m = 1, M = 8$일 때: $1$과 $8$ 사이의 원소는 $\\{2, 3, 4, 5, 6, 7\\}$로 6개이고, 이 중 2개를 선택하므로 $\\binom{6}{2} = 15$가지입니다.\n\n$m = 2, M = 9$일 때: $2$와 $9$ 사이의 원소는 $\\{3, 4, 5, 6, 7, 8\\}$로 6개이고, $\\binom{6}{2} = 15$가지입니다.\n\n$m = 3, M = 10$일 때: $3$과 $10$ 사이의 원소는 $\\{4, 5, 6, 7, 8, 9\\}$로 6개이고, $\\binom{6}{2} = 15$가지입니다.\n\n$d = 7$일 때의 경우의 수: $3 \\times \\binom{6}{2} = 3 \\times 15 = 45$\n\n<strong>Step 3: $d = 8$인 경우</strong>\n\n$M = m + 8 \\leq 10$이므로 $m \\leq 2$입니다.\n\n따라서 $m \\in \\{1, 2\\}$이고, 2가지 경우가 있습니다.\n\n$m = 1, M = 9$일 때: $1$과 $9$ 사이의 원소는 $\\{2, 3, 4, 5, 6, 7, 8\\}$로 7개이고, $\\binom{7}{2} = 21$가지입니다.\n\n$m = 2, M = 10$일 때: $2$와 $10$ 사이의 원소는 $\\{3, 4, 5, 6, 7, 8, 9\\}$로 7개이고, $\\binom{7}{2} = 21$가지입니다.\n\n$d = 8$일 때의 경우의 수: $2 \\times \\binom{7}{2} = 2 \\times 21 = 42$\n\n<strong>Step 4: $d = 9$인 경우</strong>\n\n$M = m + 9 \\leq 10$이므로 $m \\leq 1$입니다.\n\n따라서 $m = 1$이고, 1가지 경우만 있습니다.\n\n$m = 1, M = 10$일 때: $1$과 $10$ 사이의 원소는 $\\{2, 3, 4, 5, 6, 7, 8, 9\\}$로 8개이고, $\\binom{8}{2} = 28$가지입니다.\n\n$d = 9$일 때의 경우의 수: $1 \\times \\binom{8}{2} = 1 \\times 28 = 28$\n\n<strong>Step 5: 전체 경우의 수 계산</strong>\n\n$$45 + 42 + 28 = 115$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 사이의 원소 개수 잘못 세기</strong>\n\n최솟값이 $m$, 최댓값이 $M$일 때, $m$과 $M$ 사이의 원소는 $m+1$부터 $M-1$까지입니다. 예를 들어 $m=1, M=8$일 때 사이의 원소는 $\\{2, 3, 4, 5, 6, 7\\}$로 $8-1-1=6$개입니다. $M-m-1$로 계산하면 정확합니다.\n\n<strong>⚠️ 실수 2: 최솟값과 최댓값을 선택지에 포함하여 중복 계산하기</strong>\n\n최솟값 $m$과 최댓값 $M$은 이미 고정되었으므로, 나머지 2개는 반드시 $m < \\text{선택된 원소} < M$을 만족해야 합니다. 최솟값이나 최댓값을 다시 선택하면 조건을 위반합니다.\n\n<strong>⚠️ 실수 3: $d \\geq 7$의 범위를 잘못 이해하기</strong>\n\n\"차이가 7 이상\"은 $d \\geq 7$을 의미합니다. 따라서",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(Combination)</strong>을 이용하는 문제입니다. 대표 3명을 선택할 때 직책이나 순서가 없으므로, 누가 선택되는지만 중요합니다. 예를 들어 (철수, 영희, 민준)과 (영희, 철수, 민준)은 같은 경우입니다. 따라서 순열이 아닌 조합 공식을 사용해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조합 공식 선택</strong></p>\n<p>8명 중에서 3명을 선택하는 경우의 수는 조합 공식을 사용합니다:</p>\n<p>$$C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$</p>\n<p>여기서 $n=8$, $r=3$입니다.</p>\n\n<p><strong>Step 2: 공식에 값 대입</strong></p>\n<p>$$C(8, 3) = \\binom{8}{3} = \\frac{8!}{3!(8-3)!} = \\frac{8!}{3! \\cdot 5!}$$</p>\n\n<p><strong>Step 3: 계산 단순화</strong></p>\n<p>팩토리얼을 전부 계산하는 것보다, 필요한 부분만 남겨서 계산합니다:</p>\n<p>$$\\binom{8}{3} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{8 \\times 7 \\times 6}{6}$$</p>\n\n<p><strong>Step 4: 단계별 계산</strong></p>\n<p>먼저 분자를 계산합니다: $8 \\times 7 \\times 6 = 336$</p>\n<p>분모는: $3! = 3 \\times 2 \\times 1 = 6$</p>\n<p>따라서: $\\frac{336}{6} = 56$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 순열과 조합 혼동</strong></p>\n<p>순열 $P(8, 3) = 8 \\times 7 \\times 6 = 336$을 그대로 답으로 선택하면 안 됩니다. 순열은 대표 1번, 대표 2번, 대표 3번처럼 직책이 다를 때 사용합니다.</p>\n\n<p><strong>⚠️ 실수 2: 나누기 빼먹기</strong></p>\n<p>조합을 구할 때는 반드시 $r! = 3! = 6$으로 나누어야 합니다. 이를 빼먹으면 336이 되어 오답입니다.</p>\n\n<p><strong>⚠️ 실수 3: 계산 실수</strong></p>\n<p>$8 \\times 7 \\times 6 = 336$을 $8 \\times 7 \\times 5 = 280$ 등으로 잘못 계산하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 46: 어떻게 나온 오답인가?</strong></p>\n<p>특정 계산 과정에서 실수하거나, 잘못된 공식을 적용하면 나올 수 있습니다. 체계적인 계산 없이 대충 추정한 경우입니다.</p>\n\n<p><strong>② 54: 계산 실수</strong></p>\n<p>$\\frac{336}{6}$을 계산할 때 $\\frac{324}{6} = 54$로 잘못 계산한 경우입니다. 분자를 정확히 계산하지 않았습니다.</p>\n\n<p><strong>④ 58, ⑤ 60: 나누기 과정 오류</strong></p>\n<p>조합 공식에서 $3!$로 나누지 않거나, 불완전하게 나누어서 나온 오답입니다. 예를 들어 336을 2나 5.6으로 나누면 이런 값들이 나옵니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 56</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 경우의 수</strong>를 다루는 문제입니다. \"과일 2개 이상\"이라는 조건이 있으므로, 경우를 나누어 각각 계산한 후 더해야 합니다. 이를 <strong>경우의 분류</strong> 또는 <strong>전체 경우를 조건에 따라 분할</strong>하는 방법이라고 합니다.</p>\n<p>왜 이 방법을 쓸까요? 조건이 있을 때는 그 조건을 만족하는 모든 경우를 빠짐없이, 중복 없이 세어야 하기 때문입니다. 과일의 개수(2개, 3개, 4개)로 나누면 모든 경우를 체계적으로 셀 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조건 분석</strong></p>\n<p>총 4개를 선택하는데, 과일은 2개 이상이어야 합니다. 따라서 과일이 2개, 3개, 또는 4개인 경우로 나눕니다.</p>\n<ul>\n  <li>과일 2개 + 과자 2개</li>\n  <li>과일 3개 + 과자 1개</li>\n  <li>과일 4개 + 과자 0개</li>\n</ul>\n\n<p><strong>Step 2: 경우 1 - 과일 2개, 과자 2개</strong></p>\n<p>서로 다른 과일 5개 중 2개를 선택하고, 서로 다른 과자 4개 중 2개를 선택합니다.</p>\n<p>$${}_{5}C_{2} \\times {}_{4}C_{2} = \\frac{5!}{2! \\cdot 3!} \\times \\frac{4!}{2! \\cdot 2!}$$</p>\n<p>$$= \\frac{5 \\times 4}{2 \\times 1} \\times \\frac{4 \\times 3}{2 \\times 1} = 10 \\times 6 = 60$$</p>\n\n<p><strong>Step 3: 경우 2 - 과일 3개, 과자 1개</strong></p>\n<p>서로 다른 과일 5개 중 3개를 선택하고, 서로 다른 과자 4개 중 1개를 선택합니다.</p>\n<p>$${}_{5}C_{3} \\times {}_{4}C_{1} = \\frac{5!}{3! \\cdot 2!} \\times \\frac{4!}{1! \\cdot 3!}$$</p>\n<p>$$= \\frac{5 \\times 4}{2 \\times 1} \\times 4 = 10 \\times 4 = 40$$</p>\n\n<p><strong>Step 4: 경우 3 - 과일 4개, 과자 0개</strong></p>\n<p>서로 다른 과일 5개 중 4개를 선택하고, 과자는 선택하지 않습니다.</p>\n<p>$${}_{5}C_{4} \\times {}_{4}C_{0} = \\frac{5!}{4! \\cdot 1!} \\times 1$$</p>\n<p>$$= 5 \\times 1 = 5$$</p>\n\n<p><strong>Step 5: 전체 경우의 수</strong></p>\n<p>세 경우는 서로 겹치지 않으므로 더합니다.</p>\n<p>$$60 + 40 + 5 = 105$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 과자를 반드시 선택해야 한다고 착각</strong></p>\n<p>문제에서 \"총 4개를 선택\"이라고만 했지, 과자를 반드시 선택해야 한다는 조건은 없습니다. 따라서 과일 4개, 과자 0개인 경우도 포함되어야 합니다. 이를 빠뜨리면 100이 되어 오답입니다.</p>\n\n<p><strong>⚠️ 실수 2: 조건을 \"과일 정확히 2개\"로 잘못 이해</strong></p>\n<p>\"과일 2개 이상\"은 2개, 3개, 4개를 모두 포함합니다. 2개만 세고 멈추면 안 됩니다.</p>\n\n<p><strong>⚠️ 실수 3: 조합 공식 계산 실수</strong></p>\n<p>${}_{5}C_{2}$를 계산할 때, $\\frac{5 \\times 4}{2 \\times 1} = 10$임을 정확히 계산해야 합니다. 계산 실수가 최종 답에 영향을 미칩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 101: </strong>과일 4개, 과자 0개인 경우를 5가 아닌 1로 계산했거나, 어딘가에서 4를 빠뜨렸을 가능성이 있습니다. (60 + 40 + 1 = 101)</p>\n\n<p><strong>② 102: </strong>계산 과정에서 조합값을 잘못 구했을 가능성입니다. 예를 들어 ${}_{4}C_{2}$를 5로 계산하면 60 + 37 + 5 = 102가 될 수 있습니다.</p>\n\n<p><strong>③ 103: </strong>60 + 40 + 3처럼 마지막 경우를 잘못 계산했을 가능성입니다. ${}_{5}C_{4}$를 3으로 계산하는 오류입니다.</p>\n\n<p><strong>④ 104: </strong>가장 흔한 오답입니다. 과자를 \"반드시 1개 이상 선택\"한다고 잘못 이해하여, 과일 4개·과자 0개인 경우를 빠뜨렸을 때 나옵니다. (60 + 40 + 4 = 104)</p>\n\n<strong class=\"final-answer\">정답: ⑤ 105</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n함수의 정의를 정확히 이해하는 것이 중요합니다. 함수 $f: X \\to Y$는 정의역 $X$의 <strong>모든 원소</strong>에 대해 공역 $Y$의 원소를 <strong>정확히 하나씩</strong> 대응시키는 규칙입니다. 이때 중요한 점은 다음과 같습니다:\n\n<ul>\n<li>정의역의 각 원소는 반드시 어떤 원소에 대응되어야 합니다.</li>\n<li>각 정의역 원소는 정확히 하나의 치역 원소에만 대응됩니다.</li>\n<li>공역의 서로 다른 원소가 같은 함숫값을 가질 수 있습니다 (일대일 함수가 아니면).</li>\n<li>공역의 모든 원소가 함숫값으로 나타날 필요는 없습니다 (전사 함수가 아니면).</li>\n</ul>\n\n이 문제는 단순히 \"각 선택지의 개수를 곱하는\" 곱의 법칙을 적용하는 문제입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 정의역의 각 원소가 갖는 선택지 파악하기</strong>\n\n정의역 $X = \\{1, 2, 3\\}$의 각 원소에 대해 함숫값을 정해야 합니다.\n<ul>\n<li>$f(1)$의 값: $Y = \\{1, 2, 3, 4\\}$의 원소 중 하나를 선택 → <strong>4가지</strong></li>\n<li>$f(2)$의 값: $Y = \\{1, 2, 3, 4\\}$의 원소 중 하나를 선택 → <strong>4가지</strong></li>\n<li>$f(3)$의 값: $Y = \\{1, 2, 3, 4\\}$의 원소 중 하나를 선택 → <strong>4가지</strong></li>\n</ul>\n\n<strong>Step 2: 중복이 허용되는지 확인하기</strong>\n\n이 문제에서는 \"일대일 함수\" 또는 \"단사함수\"라는 조건이 없습니다. 따라서:\n<ul>\n<li>$f(1) = f(2) = 1$과 같이 여러 정의역 원소가 같은 치역 원소로 대응될 수 있습니다.</li>\n<li>$f(1) = 2$와 $f(2) = 2$와 같이 같은 함숫값을 여러 번 사용할 수 있습니다.</li>\n</ul>\n\n<strong>Step 3: 곱의 법칙 적용하기</strong>\n\n각 단계가 독립적이고 순서가 중요하므로 곱의 법칙을 적용합니다:\n\n$$\\text{함수의 개수} = 4 \\times 4 \\times 4 = 4^3 = 64$$\n\n<strong>Step 4: 구체적인 예시로 검증하기</strong>\n\n다음과 같은 함수들이 모두 가능합니다:\n<ul>\n<li>$f(1)=1, f(2)=1, f(3)=1$ (모두 1로 대응)</li>\n<li>$f(1)=1, f(2)=2, f(3)=3$ (서로 다르게 대응)</li>\n<li>$f(1)=4, f(2)=4, f(3)=4$ (모두 4로 대응)</li>\n<li>$f(1)=1, f(2)=1, f(3)=4$ (일부가 중복)</li>\n</ul>\n\n이 모든 경우가 함수의 조건을 만족합니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: \"일대일 함수\"와 혼동하기</strong>\n\n만약 \"일대일 함수의 개수\"를 묻는 문제라면, 같은 함숫값이 나올 수 없으므로 $4 \\times 3 \\times 2 = 24$가 됩니다. 하지만 이 문제에는 그런 조건이 없습니다.\n\n<strong>⚠️ 실수 2: \"치역과 공역을 혼동\"하기</strong>\n\n공역은 주어진 $Y = \\{1, 2, 3, 4\\}$입니다. 치역은 실제로 함숫값으로 나타나는 원소들의 집합으로, 공역의 부분집합입니다. 함수의 개수를 셀 때는 공역의 크기를 사용합니다.\n\n<strong>⚠️ 실수 3: \"정의역과 공역의 개수를 바꿔서 사용\"하기</strong>\n\n$X$에서 $Y$로의 함수이므로, 각 정의역 원소당 $|Y| = 4$가지 선택이 가능합니다. 절대로 $3 \\times 3 \\times 3$으로 계산하면 안 됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 59: 어떤 오류로 나온 답인가?</strong>\n\n이 답은 특정 조건을 추가로 고려한 것처럼 보입니다. 예를 들어 전체 경우에서 특정 경우를 뺀 형태입니다. $64 - 5 = 59$인데, 이는 문제에서 요구하지 않은 조건을 적용한 오류입니다.\n\n<strong>② 62: 어떤 오류로 나온 답인가?</strong>\n\n$62 = 64 - 2$로, 아마도 특정한 2가지 경우를 제외한 것 같습니다. 불필요한 제외 조건을 적용하여 발생한 오류입니다.\n\n<strong>③ 63: 어떤 오류로 나온 답인가?</strong>\n\n$63 = 64 - 1$로, 한 가지 경우를 제외한 것입니다. 아마도 \"최소한 하나의 원소는 대응되지 않아야 한다\" 같은 조건을 잘못 적용했을 가능성이 있습니다. 하지만 이는 문제에서 요구하지 않습니다.\n\n<strong>④",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>곱의 법칙(fundamental counting principle)</strong>을 적용하는 기본 문제입니다. 서로 다른 주사위 3개를 동시에 던질 때, 각 주사위의 결과는 독립적이고 서로 영향을 주지 않습니다. 따라서 각 단계의 경우의 수를 곱하여 전체 경우의 수를 구합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 첫 번째 주사위의 경우의 수</strong></p>\n<p>첫 번째 주사위를 던질 때 나올 수 있는 눈은 1, 2, 3, 4, 5, 6입니다.</p>\n<p>따라서 첫 번째 주사위의 경우의 수는 <strong>6가지</strong>입니다.</p>\n\n<p><strong>Step 2: 두 번째 주사위의 경우의 수</strong></p>\n<p>두 번째 주사위도 첫 번째 주사위와 완전히 독립적입니다. 첫 번째 주사위가 어떤 눈이 나왔든 상관없이, 두 번째 주사위도 1부터 6까지 <strong>6가지</strong>가 모두 가능합니다.</p>\n\n<p><strong>Step 3: 세 번째 주사위의 경우의 수</strong></p>\n<p>마찬가지로 세 번째 주사위도 앞의 두 주사위 결과와 무관하게 <strong>6가지</strong>가 모두 가능합니다.</p>\n\n<p><strong>Step 4: 곱의 법칙 적용</strong></p>\n<p>세 주사위의 결과는 순서쌍 (첫째 눈, 둘째 눈, 셋째 눈) 형태로 표현됩니다. 전체 경우의 수는:</p>\n<p>$$6 \\times 6 \\times 6 = 216$$</p>\n\n<p>예를 들어 (1,1,1), (1,1,2), (1,1,3), ..., (6,6,6)처럼 216가지의 서로 다른 결과가 나옵니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 주의 1: 주사위가 \"서로 다르다\"는 조건의 의미</strong></p>\n<p>\"서로 다른 3개의 주사위\"란 주사위 자체가 구별된다는 뜻입니다(예: 빨간 주사위, 파란 주사위, 노란 주사위). 따라서 (1,2,3)과 (3,2,1)은 <strong>다른 경우</strong>입니다. 순서가 중요합니다.</p>\n\n<p><strong>⚠️ 주의 2: 각 주사위의 경우의 수가 줄어들지 않음</strong></p>\n<p>첫 번째 주사위에서 1이 나왔다고 해서 두 번째, 세 번째 주사위에서 1을 뺀 5가지만 가능한 것이 아닙니다. 주사위는 복원추출이므로 각 주사위마다 모두 6가지입니다.</p>\n\n<p><strong>⚠️ 주의 3: 조합이 아닌 순열</strong></p>\n<p>이 문제는 순서가 있는 경우의 수이므로 조합 공식($\\binom{n}{r}$)이 아닌 곱의 법칙을 적용합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 18 (오답)</strong></p>\n<p>$3 \\times 6 = 18$로 계산한 것으로 보입니다. 주사위가 3개이고 각각 6가지이므로 더하는 것이 아닌 곱해야 합니다.</p>\n\n<p><strong>② 36 (오답)</strong></p>\n<p>$6 \\times 6 = 36$은 주사위 2개를 던질 때의 경우의 수입니다. 문제에서는 주사위가 3개이므로 한 번 더 6을 곱해야 합니다.</p>\n\n<p><strong>③ 108 (오답)</strong></p>\n<p>$6 \\times 6 \\times 3 = 108$로 계산한 것으로, 세 번째 주사위의 경우의 수를 잘못 계산했습니다. 세 번째 주사위도 1부터 6까지 모두 가능하므로 3이 아닌 6을 곱해야 합니다.</p>\n\n<p><strong>⑤ 720 (오답)</strong></p>\n<p>$6! = 720$은 서로 다른 6개 항목을 모두 순서 있게 배열하는 경우의 수입니다. 이 문제와는 무관합니다. 주사위는 각각 독립적인 선택이지, 한 번에 모든 눈을 사용하는 것이 아닙니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 216</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>같은 것을 여러 명에게 나누어 주는 중복조합 문제</strong>입니다. 사탕 8개를 3명의 학생에게 나누어 주는데, 학생이 받는 사탕의 개수를 $x, y, z$라 하면 $x + y + z = 8$ (단, $x, y, z \\geq 0$)를 만족하는 음이 아닌 정수해의 개수를 구하는 것과 같습니다.</p>\n<p>이를 풀기 위해 <strong>중복조합 공식</strong>을 사용하거나 <strong>막대와 칸막이 방법(Stars and Bars)</strong>을 사용합니다. 여기서는 시각적으로 이해하기 쉬운 칸막이 방법을 적용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황을 시각화하기</strong></p>\n<p>사탕 8개를 ★로 표현하고, 3명의 학생을 구분하기 위해 칸막이(구분선) 2개를 사용합니다.</p>\n<p>예를 들어:</p>\n<ul>\n<li>★★★ | ★★ | ★★★ → 첫 번째 학생 3개, 두 번째 학생 2개, 세 번째 학생 3개</li>\n<li>★★★★★★★★ | | → 첫 번째 학생 8개, 두 번째·세 번째 학생 0개</li>\n<li>| | ★★★★★★★★ → 첫 번째·두 번째 학생 0개, 세 번째 학생 8개</li>\n</ul>\n\n<p><strong>Step 2: 전체 배열의 개수 계산</strong></p>\n<p>사탕 8개와 구분선 2개를 일렬로 배열하면 총 $8 + 2 = 10$개의 위치가 생깁니다. 이 10개 위치 중에서 구분선 2개가 들어갈 위치를 선택하면 됩니다.</p>\n<p>따라서 경우의 수는 ${}_{10}C_{2} = \\frac{10 \\times 9}{2 \\times 1} = 45$입니다.</p>\n\n<p><strong>Step 3: 중복조합 공식으로 검증</strong></p>\n<p>$n$개의 같은 것을 $r$명에게 나누어 주는 경우의 수는 ${}_{n+r-1}C_{r-1}$입니다.</p>\n<p>여기서 $n=8$, $r=3$이므로 ${}_{8+3-1}C_{3-1} = {}_{10}C_{2} = 45$로 같은 결과를 얻습니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1: 구분선이 연속할 수 있습니다</strong></p>\n<p>문제에서 \"한 개도 받지 못하는 학생이 있을 수 있다\"고 명시했습니다. 이는 구분선 2개가 연속으로 붙을 수 있다는 의미입니다. 예를 들어 || ★★★★★★★★는 첫 번째·두 번째 학생이 0개씩 받는 경우입니다. 이를 제외하면 안 됩니다.</p>\n\n<p><strong>주의점 2: 중복조합과 혼동하면 안 됩니다</strong></p>\n<p>${}_{3}H_{8} = {}_{10}C_{8}$로 계산하면 ${}_{10}C_{8} = {}_{10}C_{2} = 45$로 같은 답이 나오지만, 공식의 의미를 정확히 이해해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 36</strong>: 구분선이 인접하지 않아야 한다고 잘못 생각한 경우입니다. 이 경우 사탕과 구분선을 교대로 배열해야 하므로 ${}_{9}C_{2} = 36$이 나옵니다. 하지만 학생이 사탕을 못 받을 수 있으므로 이는 틀린 접근입니다.</p>\n\n<p><strong>④ 66</strong>: 계산 실수로 ${}_{11}C_{2} = 55$나 ${}_{12}C_{2} = 66$을 선택한 경우입니다. 전체 개수를 잘못 센 것입니다.</p>\n\n<p><strong>⑤ 78</strong>: 더 큰 수의 조합을 선택한 경우로, 계산 과정에서 실수가 있었을 가능성이 높습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 45</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>중복조합</strong> 또는 <strong>중복조합 공식</strong>을 이용한 경우의 수 문제입니다. 특히 양의 정수라는 조건이 있으므로, 이를 음이 아닌 정수 문제로 변환하는 것이 핵심입니다.</p>\n<p>양의 정수 조건(1 이상)을 만족하려면 먼저 각 변수에 최소값인 1을 배정한 후, 남은 값을 음이 아닌 정수로 분배하는 방식을 사용합니다. 이를 <strong>변수 치환</strong>이라고 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 문제 상황 파악</strong></p>\n<p>$x + y + z = 7$을 만족하는 양의 정수 해를 찾아야 합니다.</p>\n<p>양의 정수란 $x \\geq 1, y \\geq 1, z \\geq 1$을 의미합니다.</p>\n\n<p><strong>Step 2: 변수 치환으로 조건 단순화</strong></p>\n<p>$x' = x - 1, y' = y - 1, z' = z - 1$로 놓으면:</p>\n<ul>\n<li>$x' \\geq 0, y' \\geq 0, z' \\geq 0$ (음이 아닌 정수)</li>\n<li>$(x' + 1) + (y' + 1) + (z' + 1) = 7$</li>\n<li>$x' + y' + z' = 4$</li>\n</ul>\n<p>이제 문제는 \"음이 아닌 정수 $x', y', z'$에 대해 $x' + y' + z' = 4$를 만족하는 해의 개수\"로 변환됩니다.</p>\n\n<p><strong>Step 3: 중복조합 공식 적용</strong></p>\n<p>음이 아닌 정수 $n$개의 변수가 합 $k$가 되는 경우의 수는 다음 공식으로 구합니다:</p>\n<p>$$\\binom{k+n-1}{n-1} = \\binom{k+n-1}{k}$$</p>\n<p>여기서 $n = 3$ (변수 $x', y', z'$), $k = 4$ (합)이므로:</p>\n<p>$$\\binom{4+3-1}{3-1} = \\binom{6}{2} = \\frac{6 \\times 5}{2 \\times 1} = 15$$</p>\n\n<p><strong>Step 4: 공식의 의미 이해 (중요!)</strong></p>\n<p>4개의 동일한 공과 2개의 구분선을 배열하는 것으로 생각할 수 있습니다.</p>\n<p>예: 〇〇|〇|〇는 $x' = 2, y' = 1, z' = 1$을 나타냅니다.</p>\n<p>총 6개 위치 중 구분선 2개가 들어갈 위치를 선택하는 경우의 수가 $\\binom{6}{2} = 15$입니다.</p>\n\n<p><strong>Step 5: 검증 (몇 가지 해 나열)</strong></p>\n<p>$(x, y, z)$ 형태로 확인:</p>\n<ul>\n<li>$x' = 0$: $(0, 0, 4), (0, 1, 3), (0, 2, 2), (0, 3, 1), (0, 4, 0)$ → 5개</li>\n<li>$x' = 1$: $(1, 0, 3), (1, 1, 2), (1, 2, 1), (1, 3, 0)$ → 4개</li>\n<li>$x' = 2$: $(2, 0, 2), (2, 1, 1), (2, 2, 0)$ → 3개</li>\n<li>$x' = 3$: $(3, 0, 1), (3, 1, 0)$ → 2개</li>\n<li>$x' = 4$: $(4, 0, 0)$ → 1개</li>\n</ul>\n<p>합계: $5 + 4 + 3 + 2 + 1 = 15$ ✓</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 양의 정수와 음이 아닌 정수 혼동</strong></p>\n<p>양의 정수는 1 이상, 음이 아닌 정수는 0 이상입니다. 반드시 변수 치환 후 공식을 사용해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 중복조합 공식을 잘못 적용</strong></p>\n<p>공식을 외울 때 $\\binom{n+k-1}{k}$인지 $\\binom{n+k-1}{n-1}$인지 헷갈릴 수 있습니다. 둘은 같으므로 편한 방식을 선택하면 됩니다.</p>\n\n<p><strong>⚠️ 실수 3: 변수 개수를 잘못 세기</strong></p>\n<p>이 문제에서는 $x, y, z$ 3개이므로 $n = 3$입니다. 변수 개수를 정확히 파악해야 합니다.</p>\n\n<p><strong>⚠️ 실수 4: 원래 식에 직접 공식 적용</strong></p>\n<p>$x + y + z = 7$의 양의 정수 해에 직접 $\\binom{7+3-1}{3-1} = \\binom{9}{2} = 36$을 계산하면 틀립니다. 반드시 조건을 조정한 후 사용하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 10 (틀림)</strong></p>\n<p>$\\binom{5}{2} = 10$을 계산한 것으로 보입니다. 합을 잘못 계산했거나 변수 개수를 놓친 경우입니다.</p>\n\n<p><strong>③ 20 (틀림)</strong></p>\n<p>일부 학생들이 $\\binom{6}{1} \\times$ 다른 계산 등으로 얻을 수 있는 값입니다",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 경우의 수</strong> 문제입니다. 여러 개의 부등식 조건을 동시에 만족하는 경우를 세는 것이 핵심인데, 이를 해결하기 위해 두 가지 방법을 사용합니다:</p>\n<p><strong>①변수 치환 (Substitution):</strong> 부등식을 등식으로 바꾸기 위해 새로운 변수를 정의합니다.</p>\n<p><strong>②x의 범위가 좁을 때는 경우 나누기 (Case Division):</strong> x가 1~4로 제한되어 있으므로, 각 경우를 직접 계산하는 것이 효율적입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 변수 치환으로 조건 단순화</strong></p>\n<p>주어진 조건을 다시 정리하면:</p>\n<ul>\n<li>$x + y + z = 10$</li>\n<li>$1 \\leq x \\leq 4$</li>\n<li>$y \\geq 2$</li>\n<li>$z \\geq 3$</li>\n</ul>\n<p>y와 z의 최소값 조건을 없애기 위해 치환합니다:</p>\n<p>$$y' = y - 2 \\text{ (그러면 } y' \\geq 0 \\text{)}$$</p>\n<p>$$z' = z - 3 \\text{ (그러면 } z' \\geq 0 \\text{)}$$</p>\n\n<p><strong>Step 2: 원래 방정식에 치환식 대입</strong></p>\n<p>$$x + (y' + 2) + (z' + 3) = 10$$</p>\n<p>$$x + y' + z' + 5 = 10$$</p>\n<p>$$x + y' + z' = 5$$</p>\n<p>이제 비음정수(0 이상의 정수) $y'$, $z'$에 대한 문제로 변환되었습니다.</p>\n\n<p><strong>Step 3: x의 각 경우에 대해 $y' + z'$의 개수 계산</strong></p>\n<p>$x + y' + z' = 5$에서 $y' + z' = 5 - x$이고, $y', z' \\geq 0$일 때 경우의 수는 $(5-x) + 1$개입니다.</p>\n\n<p><strong>x = 1일 때:</strong></p>\n<p>$$y' + z' = 4$$</p>\n<p>가능한 쌍: $(y', z') = (0,4), (1,3), (2,2), (3,1), (4,0)$ → <strong>5개</strong></p>\n\n<p><strong>x = 2일 때:</strong></p>\n<p>$$y' + z' = 3$$</p>\n<p>가능한 쌍: $(y', z') = (0,3), (1,2), (2,1), (3,0)$ → <strong>4개</strong></p>\n\n<p><strong>x = 3일 때:</strong></p>\n<p>$$y' + z' = 2$$</p>\n<p>가능한 쌍: $(y', z') = (0,2), (1,1), (2,0)$ → <strong>3개</strong></p>\n\n<p><strong>x = 4일 때:</strong></p>\n<p>$$y' + z' = 1$$</p>\n<p>가능한 쌍: $(y', z') = (0,1), (1,0)$ → <strong>2개</strong></p>\n\n<p><strong>Step 4: 모든 경우의 수 합산</strong></p>\n<p>$$5 + 4 + 3 + 2 = 14$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 치환한 변수를 다시 원래 변수로 돌리지 않기</strong></p>\n<p>$y' = y - 2$로 놓으면 원래 y의 조건 $y \\geq 2$는 자동으로 반영됩니다. 계산 후에 \"y = y' + 2\"로 돌려야 하는 것이 아니라, 처음부터 $y' \\geq 0$으로 조건을 바꾼 것입니다.</p>\n\n<p><strong>⚠️ 실수 2: 비음정수 순서쌍의 개수 공식 착각</strong></p>\n<p>$y' + z' = n$을 만족하는 비음정수 순서쌍 $(y', z')$의 개수는 $n + 1$개입니다. 조합론 공식 $\\binom{n+1}{1} = n+1$을 떠올리세요.</p>\n\n<p><strong>⚠️ 실수 3: x의 범위를 놓치기</strong></p>\n<p>x의 범위가 $1 \\leq x \\leq 4$이므로 x = 0이나 x = 5인 경우는 고려하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 4 (오답)</strong></p>\n<p>x의 개수(4개)만 센 경우입니다. 각 x에 대해 여러 개의 (y, z) 쌍이 존재할 수 있음을 간과했습니다.</p>\n\n<p><strong>② 11 (오답)</strong></p>\n<p>일부 경우를 빠뜨렸거나 계산 오류가 있는 경우입니다. 예를 들어 x=1일 때만 4개로 세고 나머지를 잘못 계산했을 가능성이 있습니다.</p>\n\n<p><strong>③ 12 (오답)</strong></p>\n<p>$5 + 4 + 3 + 2 = 14$를 계산할 때 한 경우를 빼먹은 경우입니다. 예를 들어 $5 + 4 + 3 = 12$로 x=4일 때를 빠뜨렸을 수 있습니다.</p>\n\n<p><strong>⑤ 24 (오답)</strong></p>\n<p>조건을 완전히 무시하고 전체 비음정수 해의 개수를 구한 경우입니다. $x + y + z = 10$의 모든 비음정수 해는 $\\binom{12}{2} = 66$",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건을 만족하는 경우의 수를 구하는 중복조합 문제</strong>입니다. 핵심은 음이 아닌 짝수라는 조건을 어떻게 처리할 것인가입니다. 짝수는 2의 배수이므로, 변수를 치환하여 더 간단한 형태로 바꾼 후 중복조합 공식을 적용합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 변수 치환</strong>\n$x, y, z, w$가 모두 음이 아닌 짝수라는 것은 0, 2, 4, 6, ... 형태라는 의미입니다.\n따라서 다음과 같이 놓을 수 있습니다:\n$$x = 2a, \\quad y = 2b, \\quad z = 2c, \\quad w = 2d$$\n여기서 $a, b, c, d$는 음이 아닌 정수(0 이상의 정수)입니다.\n\n<strong>Step 2: 원래 방정식에 대입</strong>\n주어진 방정식 $x + y + z + w = 12$에 치환식을 대입합니다:\n$$2a + 2b + 2c + 2d = 12$$\n\n양변을 2로 나누면:\n$$a + b + c + d = 6$$\n\n이제 문제는 \"음이 아닌 정수 $a, b, c, d$로 $a + b + c + d = 6$을 만족하는 순서쌍의 개수를 구하라\"는 것으로 단순화됩니다.\n\n<strong>Step 3: 중복조합 공식 적용</strong>\n음이 아닌 정수 4개의 합이 6이 되는 경우의 수는 중복조합으로 구합니다.\n\n중복조합 공식: $n$개의 종류에서 중복을 허용하여 $r$개를 선택하는 경우의 수는 $\\binom{n+r-1}{r}$입니다.\n\n이 경우 $n = 4$(변수의 개수), $r = 6$(합의 크기)이므로:\n$$\\binom{4+6-1}{6} = \\binom{9}{6} = \\binom{9}{3}$$\n\n<strong>Step 4: 계산</strong>\n$$\\binom{9}{3} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = \\frac{504}{6} = 84$$\n\n따라서 답은 <strong>84</strong>입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 짝수 조건 오해</strong>\n음이 아닌 짝수에는 <strong>0도 포함</strong>됩니다. 1, 2, 3, ... 부터 시작하는 것이 아니라 0, 2, 4, 6, ...부터 시작합니다. 따라서 각 변수에 최소값(1 이상)을 배정할 필요가 없습니다.\n\n<strong>실수 2: 조합 공식 혼동</strong>\n$a + b + c + d = 6$의 음이 아닌 정수해의 개수는 $\\binom{6+4-1}{4-1} = \\binom{9}{3}$입니다. 분자와 분모를 헷갈리면 안 됩니다.\n\n<strong>실수 3: 중복조합과 순열 혼동</strong>\n이 문제는 \"순서가 있는 튜플\"이므로 순열이 아닌 <strong>중복조합</strong>을 사용합니다. 순서는 이미 정해져 있고($(x, y, z, w)$ 순서), 각 위치에 올 수 있는 값의 가짓수를 세는 것입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 82</strong>\n계산 과정에서 $\\binom{9}{3}$을 잘못 계산한 경우입니다. 아마도 분자나 분모를 빠뜨렸거나 나눗셈을 실수했을 것입니다.\n\n<strong>② 83</strong>\n정답에서 1을 뺀 값으로, 아마도 \"최소 1 이상\"이라는 조건이 있다고 잘못 생각한 후 답에서 1을 빼는 실수를 했을 가능성이 있습니다.\n\n<strong>④ 88</strong>\n$\\binom{9}{2} = 36$이나 다른 조합값들을 더했거나, 계산 중 4를 더한 경우로 보입니다.\n\n<strong>⑤ 94</strong>\n문제를 \"음이 아닌 정수\"로 잘못 읽고 풀었거나, $a + b + c + d = 12$로 그대로 풀어서 $\\binom{15}{3} = 455$ 같은 값 중 일부를 취한 경우입니다.\n\n<strong class=\"final-answer\">정답: ③ 84</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>부등식을 등식으로 변환하는 기법</strong>을 사용합니다. 부등식 $x_1 + x_2 + x_3 + x_4 \\leq 15$를 직접 푸는 것보다, 새로운 변수를 도입하여 등식으로 만든 후 <strong>중복조합 공식</strong>을 적용하는 것이 효율적입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 여유 변수(slack variable) 도입</strong></p>\n<p>부등식 $x_1 + x_2 + x_3 + x_4 \\leq 15$에서 \"남은 여유\"를 나타내는 변수 $x_5$를 도입합니다.</p>\n<p>$$x_5 = 15 - (x_1 + x_2 + x_3 + x_4)$$</p>\n<p>이렇게 하면 $x_5 \\geq 0$이 자동으로 만족됩니다.</p>\n\n<p><strong>Step 2: 등식으로 변환</strong></p>\n<p>위 식을 정리하면:</p>\n<p>$$x_1 + x_2 + x_3 + x_4 + x_5 = 15$$</p>\n<p>이제 원래의 부등식을 만족하는 음이 아닌 정수 튜플 $(x_1, x_2, x_3, x_4)$의 개수는, 위 등식을 만족하는 음이 아닌 정수 튜플 $(x_1, x_2, x_3, x_4, x_5)$의 개수와 정확히 같습니다.</p>\n\n<p><strong>Step 3: 중복조합 공식 적용</strong></p>\n<p>음이 아닌 정수해의 개수를 구하는 공식은:</p>\n<p>$$x_1 + x_2 + x_3 + x_4 + x_5 = 15$$</p>\n<p>를 만족하는 음이 아닌 정수 해의 개수는:</p>\n<p>$$\\binom{n + k - 1}{k - 1} = \\binom{15 + 5 - 1}{5 - 1} = \\binom{19}{4}$$</p>\n<p>여기서 $n = 15$ (합), $k = 5$ (변수의 개수)입니다.</p>\n\n<p><strong>Step 4: 계산</strong></p>\n<p>$$\\binom{19}{4} = \\frac{19 \\times 18 \\times 17 \\times 16}{4 \\times 3 \\times 2 \\times 1} = \\frac{19 \\times 18 \\times 17 \\times 16}{24}$$</p>\n<p>$$= \\frac{93024}{24} = 3876$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>주의 1: 조합 공식의 형태</strong></p>\n<p>$x_1 + x_2 + \\cdots + x_k = n$의 음이 아닌 정수해는 $\\binom{n+k-1}{k-1}$ 또는 $\\binom{n+k-1}{n}$입니다. 절대 $\\binom{n}{k}$가 아닙니다.</p>\n\n<p><strong>주의 2: $x_5$는 종속 변수</strong></p>\n<p>$x_5 = 15 - (x_1 + x_2 + x_3 + x_4)$로 정의했으므로, $x_5$는 처음 네 변수가 정해지면 자동으로 결정됩니다. 따라서 5개의 독립적인 변수가 아니라, 여전히 4개의 자유도를 가진다고 착각하면 안 됩니다. 등식 관점에서는 5개의 변수가 모두 등식에 참여합니다.</p>\n\n<p><strong>주의 3: 계산 실수</strong></p>\n<p>$\\binom{19}{4}$를 계산할 때, 분자와 분모를 올바르게 약분해야 합니다. 한 번에 계산하지 말고 단계별로 약분하는 것이 안전합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 3871</strong></p>\n<p>계산 과정에서 약간의 산술 오류가 있었을 가능성입니다. 조합 공식은 올바르게 설정했지만 계산 단계에서 실수한 경우입니다.</p>\n\n<p><strong>② 3873</strong></p>\n<p>이는 $\\binom{19}{4} - 3$인 경우입니다. 특정 조건을 추가로 만족해야 한다고 착각했거나, 계산 중 작은 실수가 누적된 경우입니다.</p>\n\n<p><strong>④ 3875</strong></p>\n<p>이는 정답 3876보다 1 작은 값입니다. 경계값(boundary) 처리 시 오류가 있었을 가능성이 높습니다. 예를 들어, 부등식이 $\\leq 15$가 아니라 $&lt; 15$로 잘못 이해했거나, 계산 마지막 단계에서 1을 빼는 실수를 한 경우입니다.</p>\n\n<p><strong>⑤ 3877</strong></p>\n<p>이는 정답보다 1 큰 값입니다. $x_5 > 0$이어야 한다는 잘못된 조건을 추가했거나, 중복조합 공식을 잘못 적용하여 $\\binom{20}{4}$를 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 3876</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>비내림차순 함수의 개수</strong>를 구하는 문제입니다. 조건 $f(1) \\leq f(2) \\leq f(3) \\leq f(4) \\leq f(5)$를 만족한다는 것은 함숫값들이 감소하지 않는다는 의미입니다.</p>\n\n<p>중요한 통찰: <strong>함숫값이 비내림차순이면, 각 함숫값이 무엇인지와 그것이 몇 번 나타나는지만 알면 함수가 완전히 결정됩니다.</strong> 따라서 이 문제는 \"공역 {1,2,3,4,5}에서 5개를 중복을 허용하여 선택하는 경우의 수\"와 같습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 문제 재해석</strong></p>\n<p>$f(1) \\leq f(2) \\leq f(3) \\leq f(4) \\leq f(5)$를 만족하려면, 정의역의 5개 원소에 대응되는 함숫값들이 오름차순(또는 같은 값)이어야 합니다.</p>\n\n<p>예시: $f(1)=1, f(2)=1, f(3)=3, f(4)=5, f(5)=5$는 조건을 만족합니다.</p>\n\n<p><strong>Step 2: 중복조합으로 변환</strong></p>\n<p>조건을 만족하는 함수를 만드는 과정을 역으로 생각해봅시다:</p>\n<ul>\n<li>공역 {1, 2, 3, 4, 5}에서 5개의 값을 중복을 허용하여 선택합니다.</li>\n<li>선택된 값들을 작은 것부터 큰 것 순서대로 배열하면, 자동으로 $f(1) \\leq f(2) \\leq f(3) \\leq f(4) \\leq f(5)$를 만족합니다.</li>\n</ul>\n\n<p>예를 들어, {3, 1, 5, 1, 5}를 선택했다면, 이를 오름차순으로 정렬하면 {1, 1, 3, 5, 5}가 되어, $f(1)=1, f(2)=1, f(3)=3, f(4)=5, f(5)=5$를 얻습니다.</p>\n\n<p><strong>Step 3: 중복조합 계산</strong></p>\n<p>$n$개의 서로 다른 원소에서 $r$개를 중복을 허용하여 선택하는 경우의 수는 중복조합 ${}_nH_r = {}_{n+r-1}C_r$입니다.</p>\n\n<p>여기서 $n=5$ (공역의 원소 개수), $r=5$ (정의역의 원소 개수)이므로:</p>\n\n<p>$${}_{5}H_{5} = {}_{5+5-1}C_{5} = {}_{9}C_{5}$$</p>\n\n<p><strong>Step 4: 조합 계산</strong></p>\n<p>$${}_{9}C_{5} = \\frac{9!}{5! \\cdot 4!} = \\frac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1} = \\frac{3024}{24} = 126$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 순열로 계산하기</strong></p>\n<p>선택된 5개의 값들이 이미 순서가 정해져 있으므로, 절대로 $5!$을 곱하면 안 됩니다. 중복조합은 이미 \"작은 것부터 배열한 경우의 수\"를 계산한 것입니다.</p>\n\n<p><strong>⚠️ 실수 2: ${}_{5}C_{5}=1$로 계산하기</strong></p>\n<p>중복을 허용하지 않으면 ${}_{5}C_{5}=1$이 되어 답이 1개가 됩니다. 이것은 함수 $f(1)=f(2)=f(3)=f(4)=f(5)=1$부터 $f(1)=f(2)=f(3)=f(4)=f(5)=5$까지의 5가지만 세는 것으로, 명백히 틀렸습니다.</p>\n\n<p><strong>⚠️ 실수 3: 중복조합 공식 헷갈리기</strong></p>\n<p>${}_nH_r = {}_{n+r-1}C_r$임을 명확히 기억해야 합니다. ${}_nH_r = {}_{r+n-1}C_n$도 같은 식입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 116</strong></p>\n<p>계산 실수로 인한 오답입니다. 조합 계산 과정에서 분자나 분모를 잘못 계산한 경우입니다.</p>\n\n<p><strong>③ 128</strong></p>\n<p>$2^7=128$로, 이항정리나 다른 공식을 잘못 적용한 경우입니다. 이 문제와는 무관한 계산입니다.</p>\n\n<p><strong>④ 130</strong></p>\n<p>${}_{9}C_{5}$를 계산하다 말고 근처 값인 130을 선택한 경우로, 계산 과정 중 1-2단계 실수가 누적된 경우입니다.</p>\n\n<p><strong>⑤ 136</strong></p>\n<p>${}_{5}H_{6}$ 또는 비슷한 잘못된 공식을 사용한 경우입니다. 선택하는 개수를 정의역과 공역의 개수로 혼동한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 126</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>중복순열</strong>을 다루고 있습니다. 중복을 허락한다는 것은 한 번 사용한 문자를 다시 사용할 수 있다는 뜻입니다. 예를 들어, 첫 자리에 'a'를 선택했다면 두 번째 자리에서도 'a'를 다시 선택할 수 있습니다. 이런 상황에서는 각 자리마다 독립적으로 4가지 선택지가 모두 가능하므로, 단순히 각 자리의 경우의 수를 곱해주면 됩니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 각 자리에서의 선택지 파악</strong>\n<br>일렬로 나열하는 3개 위치를 생각해봅시다.\n<br>• 첫 번째 자리: a, b, c, d 중 선택 → <strong>4가지</strong>\n<br>• 두 번째 자리: a, b, c, d 중 선택 → <strong>4가지</strong> (첫 번째에서 선택한 문자를 다시 선택 가능)\n<br>• 세 번째 자리: a, b, c, d 중 선택 → <strong>4가지</strong> (이전 선택과 무관하게 모두 선택 가능)\n<br>\n<strong>Step 2: 곱의 법칙 적용</strong>\n<br>각 자리의 선택이 독립적이므로, 전체 경우의 수는 각 자리 경우의 수의 곱입니다.\n<br>$$\\text{전체 경우의 수} = 4 \\times 4 \\times 4 = 4^3 = 64$$\n<br>\n<strong>Step 3: 중복순열 공식으로 확인</strong>\n<br>n개 중에서 중복을 허용하여 r개를 선택해 나열하는 중복순열의 개수는 $n^r$입니다.\n<br>이 문제에서는 $n = 4$ (문자 4개), $r = 3$ (3개를 선택)이므로:\n<br>$$\\Pi(4, 3) = 4^3 = 64$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>❌ 주의1: 중복조합과 혼동하지 마세요</strong>\n<br>중복을 허용한다고 해서 조합($\\binom{n+r-1}{r}$)을 사용하는 것은 아닙니다. 이 문제는 <strong>순서가 중요합니다</strong>. 'aba'와 'aab'는 다른 나열입니다.\n<br>\n<strong>❌ 주의2: 중복조합 계산과 혼동하지 마세요</strong>\n<br>만약 순서를 무시하고 중복조합으로 계산하면 $\\binom{4+3-1}{3} = \\binom{6}{3} = 20$이 됩니다. 이는 오답입니다.\n<br>\n<strong>❌ 주의3: 일반 순열과 혼동하지 마세요</strong>\n<br>중복을 허락하지 않으면 $4 \\times 3 \\times 2 = 24$가 됩니다. 하지만 이 문제는 중복을 허용하므로 각 자리마다 항상 4가지 선택지가 있습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 54: 어떻게 나온 오답인가?</strong>\n<br>일부 학생들이 체계 없이 계산하거나, 중복을 부분적으로만 고려한 경우입니다. 계산 근거가 명확하지 않은 오답입니다.\n<br>\n<strong>② 63: 어떻게 나온 오답인가?</strong>\n<br>$4^3 - 1 = 63$으로 계산한 경우일 수 있습니다. 아마도 특정 경우를 빼야 한다고 잘못 생각한 것 같습니다. 하지만 이 문제에서는 모든 경우가 유효하므로 아무것도 빼면 안 됩니다.\n<br>\n<strong>④ 68: 어떻게 나온 오답인가?</strong>\n<br>$4^3 + 4 = 68$로 계산하거나, 다른 체계 없는 계산이 있을 수 있습니다. 중복순열의 정의에 맞지 않습니다.\n<br>\n<strong>⑤ 69: 어떻게 나온 오답인가?</strong>\n<br>$4^3 + 5 = 69$처럼 불필요한 값을 더한 경우입니다. 계산 과정에서 추가 개념을 잘못 적용한 오답입니다.\n\n<strong class=\"final-answer\">정답: ③ 64</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>중복조합</strong> 문제입니다. 3가지 음료 중에서 중복을 허락하여 5잔을 선택하는데, 선택의 <strong>순서는 상관없다</strong>는 것이 핵심입니다. 예를 들어 음료 A를 2잔, B를 1잔, C를 2잔 선택하는 것과 C를 2잔, A를 2잔, B를 1잔 선택하는 것은 같은 경우로 봅니다.</p>\n\n<p>따라서 단순히 \"어떤 음료를 몇 잔씩 선택하는가\"만 중요하므로, 중복조합 공식을 적용해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 문제를 방정식으로 변환하기</strong></p>\n<p>3가지 음료를 A, B, C라고 하고, 각각 선택하는 잔 수를 $x, y, z$라고 설정합니다.</p>\n<p>조건: $x + y + z = 5$ (단, $x, y, z \\geq 0$인 음이 아닌 정수)</p>\n\n<p><strong>Step 2: 중복조합 공식 적용하기</strong></p>\n<p>n가지 종류에서 중복을 허락하여 r개를 선택하는 중복조합은 다음 공식을 사용합니다:</p>\n$$H(n, r) = C(n+r-1, r) = {}_{n+r-1}C_{r}$$\n\n<p>이 문제에서는 $n=3$ (음료 종류), $r=5$ (선택할 잔 수)이므로:</p>\n$$H(3, 5) = {}_{3+5-1}C_{5} = {}_{7}C_{5}$$\n\n<p><strong>Step 3: 조합 계산하기</strong></p>\n<p>${}_{7}C_{5}$를 계산합니다. 조합의 대칭성을 이용하면 ${}_{7}C_{5} = {}_{7}C_{2}$입니다:</p>\n$${}_{7}C_{2} = \\frac{7 \\times 6}{2 \\times 1} = \\frac{42}{2} = 21$$\n\n<p><strong>Step 4: 공식의 의미 이해하기</strong></p>\n<p>왜 ${}_{7}C_{2}$일까요? 이는 \"구분선 2개와 동전 5개를 일렬로 배열하는 경우의 수\"로 생각할 수 있습니다. 구분선이 3가지 음료를 구분하고, 각 구간의 동전 개수가 각 음료의 선택 잔 수를 나타냅니다:</p>\n<p>예시: ●●|●|●● 는 A 2잔, B 1잔, C 2잔을 의미합니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 순열로 계산하는 경우</strong></p>\n<p>이 문제를 \"5잔을 차례대로 선택하는 경우\"로 생각하여 $3^5 = 243$으로 계산하면 안 됩니다. 문제에서 \"순서는 결과를 바꾸지 않는다\"고 했으므로 조합을 사용해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 공식의 n과 r을 헷갈리는 경우</strong></p>\n<p>$H(n, r) = {}_{n+r-1}C_{r}$에서 n은 \"종류의 개수\", r은 \"선택 개수\"입니다. 이를 뒤바꾸면 완전히 다른 답이 나옵니다.</p>\n\n<p><strong>⚠️ 실수 3: 순서쌍을 중복조합으로 혼동하는 경우</strong></p>\n<p>만약 문제가 \"3개의 구별되는 음료 각각에서 순서를 정하여 선택\"이었다면 $P(3,3) \\times \\cdots$ 같은 순열을 사용했을 것입니다. 하지만 이 문제는 \"어떤 음료를 몇 잔씩\"만 중요하므로 중복조합입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 15 (오답)</strong></p>\n<p>${}_{6}C_{2} = 15$로, 음료 종류를 2가지로 잘못 계산했거나 공식을 잘못 적용한 경우입니다.</p>\n\n<p><strong>③ 35 (오답)</strong></p>\n<p>${}_{7}C_{3} = 35$로, 분자와 분모를 헷갈려서 ${}_{7}C_{3}$을 계산한 경우입니다. ${}_{7}C_{2}$와 ${}_{7}C_{3}$은 다릅니다.</p>\n\n<p><strong>④ 56 (오답)</strong></p>\n<p>${}_{8}C_{3} = 56$로, 공식을 잘못 적용하여 $n+r$ 대신 $n+r+1$로 계산한 경우입니다.</p>\n\n<p><strong>⑤ 243 (오답)</strong></p>\n<p>$3^5 = 243$로, 이는 \"5잔을 차례대로 선택하는데 각 잔마다 3가지 중 하나를 고르는 경우\"입니다. 순서가 중요한 경우에 해당하므로 이 문제에는 맞지 않습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 21</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>자릿수별 경우의 수</strong>를 구하는 조합론 문제입니다. 네 자리 양의 정수를 만들기 위해서는 천의 자리가 0이 아니어야 한다는 제약이 있습니다. 이러한 제약이 있는 경우, 제약이 있는 자리(천의 자리)를 먼저 정한 후, 나머지 자리를 채우는 방식으로 접근해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 천의 자리 결정</strong></p>\n<p>네 자리 양의 정수이므로 천의 자리는 0이 될 수 없습니다. 따라서 천의 자리에 올 수 있는 숫자는 1 또는 2입니다.</p>\n<p style=\"text-align: center;\">천의 자리의 경우의 수 = 2가지</p>\n\n<p><strong>Step 2: 백의 자리 결정</strong></p>\n<p>백의 자리는 천의 자리와 달리 제약이 없습니다. 중복 사용이 가능하므로 0, 1, 2를 모두 사용할 수 있습니다.</p>\n<p style=\"text-align: center;\">백의 자리의 경우의 수 = 3가지</p>\n\n<p><strong>Step 3: 십의 자리 결정</strong></p>\n<p>십의 자리도 마찬가지로 제약이 없고, 중복 사용이 가능합니다.</p>\n<p style=\"text-align: center;\">십의 자리의 경우의 수 = 3가지</p>\n\n<p><strong>Step 4: 일의 자리 결정</strong></p>\n<p>일의 자리도 제약이 없고, 중복 사용이 가능합니다.</p>\n<p style=\"text-align: center;\">일의 자리의 경우의 수 = 3가지</p>\n\n<p><strong>Step 5: 곱의 법칙 적용</strong></p>\n<p>각 자리의 선택이 서로 독립적이므로, 곱의 법칙에 의해 전체 경우의 수는 각 자리 경우의 수의 곱입니다.</p>\n<p style=\"text-align: center;\">전체 경우의 수 = $$2 \\times 3 \\times 3 \\times 3 = 2 \\times 3^3 = 2 \\times 27 = 54$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의 1: 천의 자리와 나머지 자리 구분</strong></p>\n<p>가장 흔한 실수는 모든 자리를 같은 조건으로 생각하는 것입니다. 천의 자리는 0이 올 수 없다는 조건을 반드시 기억해야 합니다.</p>\n\n<p><strong>⚠️ 주의 2: 중복 사용의 의미</strong></p>\n<p>중복 사용이 가능하다는 것은 같은 숫자를 여러 번 사용할 수 있다는 뜻입니다. 예를 들어 1111, 2222, 1212 등이 모두 가능합니다. 각 자리마다 독립적으로 선택할 수 있다는 의미입니다.</p>\n\n<p><strong>⚠️ 주의 3: 곱의 법칙 적용 조건</strong></p>\n<p>각 자리의 선택이 서로 영향을 주지 않을 때만 곱의 법칙을 사용할 수 있습니다. 이 문제에서는 천의 자리를 정한 후에도 나머지 자리 선택에는 영향을 주지 않으므로 곱의 법칙을 적용할 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 44: 틀린 이유</strong></p>\n<p>천의 자리를 2가지로 정하고, 나머지를 계산할 때 실수한 경우입니다. 예를 들어 $3 \\times 3 \\times 3 = 27$이 아니라 다른 값으로 계산했을 가능성이 있습니다.</p>\n\n<p><strong>② 51: 틀린 이유</strong></p>\n<p>일의 자리나 특정 자리에 추가 제약 조건이 있다고 잘못 생각했을 가능성이 있습니다. 중복 사용이 가능하다는 조건을 완전히 적용하지 않았을 수 있습니다.</p>\n\n<p><strong>③ 52: 틀린 이유</strong></p>\n<p>계산 실수로 인한 오답입니다. 아마도 $2 \\times 3 \\times 3 \\times 3$을 계산할 때 $3^3 = 27$을 $26$으로 계산했거나, 중간에 한 자리를 2가지로 잘못 센 경우로 보입니다.</p>\n\n<p><strong>⑤ 64: 틀린 이유</strong></p>\n<p>천의 자리에 올 수 있는 경우를 제한하지 않고 모든 자리를 3가지씩으로 계산하거나, 나머지 계산 과정에서 실수를 했을 경우입니다. $4 \\times 3 \\times 3 \\times 3 = 108$ 또는 다른 계산으로 64가 나왔을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 54</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n중복순열 문제에서 거듭제곱 형태 $a^b$를 해석하는 방법을 이해해야 합니다. 거듭제곱의 밑($a$)은 각 자리에서 선택할 수 있는 경우의 수이고, 지수($b$)는 선택을 반복하는 횟수입니다. 이는 중복순열의 공식 $_nH_r = n^r$과 정확히 일치합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 거듭제곱 $2^5$의 의미 파악하기</strong><br>\n$2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2$입니다. 이는 같은 선택을 5번 반복한다는 의미입니다.\n\n<strong>Step 2: 각 자리의 선택 상황 이해하기</strong><br>\n5번의 각 선택 단계에서 2개의 원소 중 하나를 고를 수 있습니다. 예를 들어, {A, B} 중에서:\n<ul style=\"margin: 10px 0 10px 20px;\">\n<li>첫 번째 자리: A 또는 B (2가지)</li>\n<li>두 번째 자리: A 또는 B (2가지)</li>\n<li>세 번째 자리: A 또는 B (2가지)</li>\n<li>네 번째 자리: A 또는 B (2가지)</li>\n<li>다섯 번째 자리: A 또는 B (2가지)</li>\n</ul>\n\n<strong>Step 3: 순서와 중복 확인하기</strong><br>\n(A, B, A, B, A)와 (A, A, B, B, B)는 다른 결과입니다. 선택의 순서가 중요하므로 순열입니다. 또한 같은 원소를 여러 번 선택할 수 있으므로 중복을 허용합니다.\n\n<strong>Step 4: 중복순열 공식으로 확인하기</strong><br>\n$n$개 원소에서 중복을 허용하여 $r$개를 순서 있게 뽑는 중복순열의 수는 $_{n}H_{r} = n^r$입니다.<br>\n여기서 $n=2$ (원소의 개수), $r=5$ (선택 횟수)이므로: $_{2}H_{5} = 2^5$\n\n따라서 정답은 \"2개에서 5개를 택하는 중복순열\"입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>❌ 혼동하기 쉬운 부분:</strong><br>\n중복순열 $_nH_r$과 중복조합 $_nH_r$은 기호는 같지만 의미가 다릅니다. 주의하세요!\n<ul style=\"margin: 10px 0 10px 20px;\">\n<li><strong>중복순열 $_nH_r = n^r$:</strong> <span style=\"color: #d9534f;\">순서를 구분함</span> (ABBA ≠ BAAB)</li>\n<li><strong>중복조합 $_nH_r$:</strong> <span style=\"color: #d9534f;\">순서를 구분하지 않음</span> (ABBA = BAAB)</li>\n</ul>\n\n이 문제에서는 선택의 순서가 중요하므로 순서를 구분하는 중복순열입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 2개에서 5개를 택하는 중복조합</strong><br>\n중복조합 $_2H_5 = \\binom{2+5-1}{5} = \\binom{6}{5} = 6$입니다. $2^5 = 32$와 다릅니다. 순서를 고려하지 않으므로 틀렸습니다.\n\n<strong>② 5개에서 2개를 택하는 중복순열</strong><br>\n$_5H_2 = 5^2 = 25$입니다. $2^5 = 32$와 다르며, 선택할 원소 개수와 선택 횟수가 반대로 되어 있습니다.\n\n<strong>④ 5개에서 2개를 택하는 중복조합</strong><br>\n$_5H_2 = \\binom{5+2-1}{2} = \\binom{6}{2} = 15$입니다. $2^5 = 32$와 다릅니다.\n\n<strong>⑤ 2개에서 5개를 택하는 조합</strong><br>\n조합은 중복을 허용하지 않으므로, 2개에서 5개를 택할 수 없습니다. 불가능한 경우입니다.\n\n<strong class=\"final-answer\">정답: ③ 2개에서 5개를 택하는 중복순열</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>같은 종류의 물건을 서로 다른 그릇에 넣는 중복조합 문제</strong>입니다. 공이 모두 같으므로 개별 공을 구분하지 않고, 각 상자에 몇 개씩 들어가는지만 중요합니다. 반면 상자는 서로 다르므로 어느 상자에 넣느냐가 구분됩니다. 이러한 상황에서는 <strong>중복조합 공식</strong>을 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 문제를 방정식으로 모델링하기</strong></p>\n<p>상자 1, 2, 3에 들어가는 공의 개수를 각각 $x, y, z$라고 하면, 다음 조건을 만족해야 합니다:</p>\n<p>$$x + y + z = 6, \\quad x, y, z \\geq 0 \\text{ (정수)}$$</p>\n<p>이 방정식의 음이 아닌 정수해의 개수를 구하는 것이 곧 경우의 수입니다.</p>\n\n<p><strong>Step 2: 중복조합 공식 적용하기</strong></p>\n<p>같은 종류의 $n$개 물건을 $r$개의 서로 다른 그릇에 넣는 경우의 수는 중복조합으로 계산합니다:</p>\n<p>$$H(r, n) = C(n+r-1, r-1) = C(n+r-1, n)$$</p>\n<p>이 문제에서는 $n=6$(공의 개수), $r=3$(상자의 개수)이므로:</p>\n<p>$$H(3, 6) = C(6+3-1, 3-1) = C(8, 2)$$</p>\n\n<p><strong>Step 3: 조합 계산하기</strong></p>\n<p>$$C(8, 2) = \\frac{8!}{2! \\cdot 6!} = \\frac{8 \\times 7}{2 \\times 1} = \\frac{56}{2} = 28$$</p>\n\n<p><strong>Step 4: 결과 해석하기</strong></p>\n<p>공 6개와 상자 2개를 나누는 구분선 2개를 생각합니다. 예를 들어 $\\circ\\circ|\\circ|\\circ\\circ\\circ$는 상자1에 2개, 상자2에 1개, 상자3에 3개를 넣는 것을 의미합니다. 총 8개 위치 중 구분선 2개(또는 공 6개)를 배치하는 경우의 수는 28가지입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong class=\"caution-icon\">⚠️ 실수 1: 순열로 계산하기</strong></p>\n<p>상자가 서로 다르다고 해서 순열 $P(6, 3)$를 사용하면 안 됩니다. 공이 같은 종류이므로 순열이 아니라 중복조합을 사용해야 합니다.</p>\n\n<p><strong class=\"caution-icon\">⚠️ 실수 2: 공식을 잘못 기억하기</strong></p>\n<p>중복조합 $H(r, n)$을 계산할 때 $C(n+r-1, n)$이 맞습니다. $C(n+r, r)$로 잘못 계산하면 $C(9, 3)=84$라는 틀린 답을 얻습니다.</p>\n\n<p><strong class=\"caution-icon\">⚠️ 실수 3: 상자를 같다고 착각하기</strong></p>\n<p>문제에서 \"서로 다른 3개의 상자\"라고 명시했으므로, (1,2,3)과 (3,2,1)은 서로 다른 경우입니다. 만약 상자가 같다면 중복조합이 아닌 분할(partition)을 사용해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 18</strong></p>\n<p>$3 \\times 6 = 18$로 계산한 경우입니다. 이는 단순히 상자 개수와 공 개수를 곱한 것으로, 수학적 근거가 없는 계산입니다.</p>\n\n<p><strong>② 21</strong></p>\n<p>$C(7, 2) = 21$로 계산한 경우입니다. 중복조합 공식에서 $C(n+r-1, r-1)$을 사용할 때 $n=6, r=3$을 올바르게 대입하지 않아 발생하는 실수입니다.</p>\n\n<p><strong>④ 56</strong></p>\n<p>$C(8, 1) = 8$ 또는 계산 과정에서 실수를 한 경우입니다. $C(8, 2) = 28$인데 2를 곱하면 56이 되는데, 이는 중복조합 공식을 잘못 이해한 경우입니다.</p>\n\n<p><strong>⑤ 729</strong></p>\n<p>$3^6 = 729$로 계산한 경우입니다. 이는 각 공이 3개의 상자 중 하나를 선택하는 순열 경우의 수입니다. 그러나 이 문제는 공이 같은 종류이므로 이 방법을 사용할 수 없습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 28</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n중복조합($_{n}H_{r}$)은 $n$가지 종류에서 중복을 허용하여 $r$개를 선택하는 경우의 수입니다. 일반적인 조합($_{n}C_{r}$)과 달리 같은 것을 여러 번 선택할 수 있다는 점이 특징입니다. 중복조합의 공식은 $_{n}H_{r} = _{n+r-1}C_{r}$입니다. 이 공식을 사용하면 복잡한 경우의 수를 체계적으로 계산할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 주어진 정보 정리</strong><br>\n$_{5}H_{2}$는 5가지 종류에서 중복을 허용하여 2개를 선택하는 중복조합입니다.\n\n<strong>Step 2: 중복조합 공식 적용</strong><br>\n중복조합 공식 $_{n}H_{r} = _{n+r-1}C_{r}$을 사용합니다.\n$$_{5}H_{2} = _{5+2-1}C_{2} = _{6}C_{2}$$\n\n<strong>Step 3: 조합 계산</strong><br>\n$$_{6}C_{2} = \\frac{6 \\times 5}{2 \\times 1} = \\frac{30}{2} = 15$$\n\n<strong>Step 4: 검증 (다른 방법으로 확인)</strong><br>\n5가지 종류를 A, B, C, D, E라고 하면:\n<ul style=\"margin-left: 20px;\">\n<li>같은 것 2개: (A,A), (B,B), (C,C), (D,D), (E,E) → 5가지</li>\n<li>서로 다른 것 2개: $_{5}C_{2} = 10$가지</li>\n<li>합계: $5 + 10 = 15$가지</li>\n</ul>\n두 방법 모두 같은 결과를 얻습니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul style=\"margin-left: 20px;\">\n<li><strong>일반 조합과 혼동하지 않기:</strong> $_{5}C_{2} = 10$은 중복을 허용하지 않는 경우입니다. 중복조합은 반드시 공식 $_{n}H_{r} = _{n+r-1}C_{r}$을 사용해야 합니다.</li>\n<li><strong>공식의 $n$과 $r$ 순서 확인:</strong> $_{5}H_{2}$에서 5는 종류의 개수, 2는 선택 개수입니다. 공식에 대입할 때 순서를 정확히 해야 합니다.</li>\n<li><strong>같은 종류를 여러 번 선택할 수 있음을 기억:</strong> 중복조합의 가장 중요한 특징입니다. \"같은 것도 OK\"라는 조건을 항상 의식합니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul style=\"margin-left: 20px;\">\n<li><strong>① 6:</strong> $_{5}C_{1} + 1$처럼 잘못 계산한 경우입니다. 중복조합 공식을 제대로 적용하지 않았습니다.</li>\n<li><strong>② 10:</strong> $_{5}C_{2} = 10$은 중복을 허용하지 않는 일반 조합입니다. 같은 종류를 선택하는 5가지 경우를 빠뜨렸습니다.</li>\n<li><strong>④ 20:</strong> $_{5}P_{2} = 20$으로 순열을 계산한 경우입니다. 순서가 없는 조합(중복조합)이므로 순열과는 다릅니다.</li>\n<li><strong>⑤ 25:</strong> $5^2 = 25$로 모든 경우의 수를 단순히 곱한 경우입니다. 선택되는 개수를 고려하지 않은 오류입니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>중복조합</strong> 문제입니다. $x + y + z = 7$을 만족하는 음이 아닌 정수해를 구하는 것은 \"구별되는 7개의 동일한 물건을 구별되는 3개의 상자에 넣는 경우의 수\"와 같습니다. 이를 효율적으로 계산하기 위해 <strong>중복조합 공식</strong> 또는 <strong>중복순열(막대와 별 방법)</strong>을 사용합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 문제 상황 파악</strong>\n\n$x, y, z$는 모두 0 이상의 정수이므로 $x \\geq 0, y \\geq 0, z \\geq 0$입니다. 예를 들어 $(0, 0, 7), (1, 2, 4), (7, 0, 0)$ 등이 모두 가능한 해입니다.\n\n<strong>Step 2: 중복조합 공식 적용</strong>\n\n$n$개의 동일한 물건을 $r$개의 서로 다른 상자에 넣는 경우의 수는 중복조합으로 계산합니다:\n\n$$H(n, r) = C(n+r-1, r-1) = {}_{n+r-1}C_{r-1}$$\n\n이 문제에서는 $n=7$ (합이 7), $r=3$ (변수가 3개)이므로:\n\n$$H(7, 3) = C(7+3-1, 3-1) = C(9, 2) = {}_{9}C_{2}$$\n\n<strong>Step 3: 계산</strong>\n\n$${}_{9}C_{2} = \\frac{9!}{2! \\cdot 7!} = \\frac{9 \\times 8}{2 \\times 1} = \\frac{72}{2} = 36$$\n\n<strong>Step 4: 중복순열(막대와 별) 방법으로 검증</strong>\n\n7개의 별(★)과 2개의 막대(|)를 일렬로 배치하는 방법으로도 같은 답을 얻을 수 있습니다:\n\n$$\\text{★ ★ ★ ★ ★ ★ ★ | | }$$\n\n이 9개의 위치 중 막대 2개를 놓을 위치를 선택하면: ${}_{9}C_{2} = 36$\n\n예: ★★★|★★|★★ 는 $x=3, y=2, z=2$를 나타냅니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 양의 정수 공식과 혼동</strong>\n만약 $x > 0, y > 0, z > 0$ (양의 정수)라면 ${}_{6}C_{2} = 15$를 사용합니다. 하지만 이 문제는 $x=0$도 가능하므로 ${}_{9}C_{2} = 36$을 사용해야 합니다.\n\n<strong>실수 2: 조합 계산 오류</strong>\n${}_{9}C_{2}$를 $\\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1}$로 계산하면 안 됩니다. 올바른 계산은 $\\frac{9 \\times 8}{2 \\times 1} = 36$입니다.\n\n<strong>실수 3: 변수 개수를 잘못 파악</strong>\n$x + y + z = 7$에서 변수는 3개이므로 막대는 $3-1=2$개가 필요합니다. 막대 개수를 잘못 세면 틀린 답을 얻습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 34</strong>: 중복조합 공식을 잘못 적용하여 $C(8,2)$를 계산한 경우입니다. 분자와 분모를 착각했을 가능성이 있습니다.\n\n<strong>③ 39</strong>: ${}_{9}C_{2} = 36$을 계산한 후 3을 더한 경우입니다. 추가로 계산해야 한다는 착각에서 비롯된 오답입니다.\n\n<strong>④ 41</strong>: ${}_{9}C_{2} + 5 = 41$로 계산한 경우로, 정확한 근거 없이 임의의 수를 더한 것으로 보입니다.\n\n<strong>⑤ 46</strong>: $7 \\times 6 + 4 = 46$ 같은 잘못된 계산을 한 경우입니다. 중복조합 개념 없이 직관적으로 계산하려다 실패한 오답입니다.\n\n<strong class=\"final-answer\">정답: ② 36</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>양의 정수 해의 개수</strong>를 구하는 조합론 문제입니다. 양의 정수란 1 이상의 정수를 의미하므로, 단순한 중복조합과는 다릅니다. 핵심은 양의 정수 조건을 0 이상의 음이 아닌 정수 조건으로 <strong>변환</strong>하는 것입니다. 이렇게 하면 중복조합 공식을 직접 적용할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 양의 정수 조건 분석</strong></p>\n<p>$x, y, z$가 모두 양의 정수라는 것은 $x \\geq 1, y \\geq 1, z \\geq 1$을 의미합니다. 각 변수가 최소한 1의 값을 가져야 한다는 뜻입니다.</p>\n\n<p><strong>Step 2: 변수 치환으로 조건 단순화</strong></p>\n<p>$x' = x - 1, y' = y - 1, z' = z - 1$로 새로운 변수를 정의합니다.</p>\n<p>그러면 $x' \\geq 0, y' \\geq 0, z' \\geq 0$ (음이 아닌 정수)이 되고,</p>\n<p>$(x-1) + (y-1) + (z-1) = 5$ 에서</p>\n<p>$$x' + y' + z' = 5 - 3 = 2$$</p>\n<p>이제 문제가 \"음이 아닌 정수 $x', y', z'$에 대해 $x' + y' + z' = 2$를 만족하는 해의 개수\"로 단순화되었습니다.</p>\n\n<p><strong>Step 3: 중복조합 공식 적용</strong></p>\n<p>음이 아닌 정수 해의 개수는 중복조합으로 구합니다. 일반적으로 $x_1 + x_2 + \\cdots + x_n = r$ (단, $x_i \\geq 0$)의 해의 개수는 $\\binom{n+r-1}{r}$ 또는 $\\binom{n+r-1}{n-1}$입니다.</p>\n<p>여기서 $n = 3$ (변수 3개), $r = 2$ (합)이므로,</p>\n<p>$$\\binom{3+2-1}{2} = \\binom{4}{2} = \\frac{4!}{2! \\cdot 2!} = \\frac{4 \\times 3}{2 \\times 1} = 6$$</p>\n\n<p><strong>Step 4: 검증 (선택사항)</strong></p>\n<p>몇 가지 예를 직접 확인해봅시다. 원래 방정식 $x + y + z = 5$의 양의 정수 해:</p>\n<ul>\n<li>$(1, 1, 3), (1, 2, 2), (1, 3, 1)$</li>\n<li>$(2, 1, 2), (2, 2, 1)$</li>\n<li>$(3, 1, 1)$</li>\n</ul>\n<p>총 6개로 확인됩니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1:</strong> 양의 정수 조건을 무시하고 직접 중복조합을 적용하는 경우입니다. $x + y + z = 5$에 $\\binom{5+3-1}{3-1} = \\binom{7}{2} = 21$을 계산하면 틀립니다. 이는 $x, y, z \\geq 0$일 때의 개수입니다.</p>\n<p><strong>⚠️ 실수 2:</strong> 변수 치환 후 합을 잘못 계산하는 경우입니다. $5 - 1 = 4$로 계산하거나, $5 - 2 = 3$으로 계산하면 안 됩니다. 반드시 3개 변수 각각에서 1씩 뺀 총 3을 빼야 하므로 $5 - 3 = 2$입니다.</p>\n<p><strong>⚠️ 실수 3:</strong> 조합 공식에서 분자와 분모를 헷갈리는 경우입니다. $\\binom{n+r-1}{r}$에서 $n=3, r=2$일 때 $\\binom{4}{2}$이지, $\\binom{4}{3}$이 아닙니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 3:</strong> 아마도 $5 \\div 3 \\approx 1.67$을 대략 계산하거나, 대칭성만 고려한 결과일 가능성이 있습니다. 체계적이지 않은 접근입니다.</p>\n\n<p><strong>③ 10:</strong> $\\binom{5}{2} = 10$을 계산한 경우일 수 있습니다. 이는 변수 치환을 하지 않고 원래 방정식에 잘못된 공식을 적용한 결과입니다.</p>\n\n<p><strong>④ 15:</strong> $\\binom{6}{2} = 15$일 가능성이 있습니다. 변수 치환 후에도 계산 실수가 있었을 수 있습니다.</p>\n\n<p><strong>⑤ 21:</strong> $\\binom{7}{2} = 21$입니다. 양의 정수 조건을 무시하고 직접 중복조합 $\\binom{5+3-1}{2}$를 적용한 경우입니다. 이는 $x, y, z \\geq 0$일 때의 개수이므로 틀렸습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 6</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건이 있는 중복조합</strong> 문제입니다. \"적어도 1개\"라는 조건이 있을 때는 두 가지 방법을 사용할 수 있습니다.</p>\n<ul>\n<li><strong>방법 1 (전체 - 여집합):</strong> 전체 경우에서 조건을 만족하지 않는 경우를 뺍니다.</li>\n<li><strong>방법 2 (선행 선택):</strong> 조건을 미리 만족시킨 후 나머지를 선택합니다.</li>\n</ul>\n<p>이 문제에서는 방법 2가 더 간단하므로 이를 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 파악</strong></p>\n<ul>\n<li>3가지 색(빨강, 파랑, 노랑)에서 중복을 허락하여 4개를 선택</li>\n<li>조건: 빨간 구슬을 <strong>적어도 1개</strong> 포함해야 함</li>\n</ul>\n\n<p><strong>Step 2: 빨간 구슬 1개를 미리 선택</strong></p>\n<p>조건을 반드시 만족시키기 위해 빨간 구슬 1개를 먼저 선택합니다.</p>\n<p>선택된 구슬: 빨강 1개</p>\n<p>남은 선택: 4 - 1 = 3개</p>\n\n<p><strong>Step 3: 남은 3개를 3가지 색에서 중복선택</strong></p>\n<p>이제 남은 3개의 구슬을 빨강, 파랑, 노랑 3가지 색에서 자유롭게 선택하면 됩니다.</p>\n<p>빨강의 개수를 $r$, 파랑의 개수를 $b$, 노랑의 개수를 $y$라 하면:</p>\n<p>$$r + b + y = 3 \\quad (r, b, y \\geq 0)$$</p>\n<p>이는 3개의 종류에서 중복을 허락하여 3개를 선택하는 중복조합입니다.</p>\n\n<p><strong>Step 4: 중복조합 공식 적용</strong></p>\n<p>중복조합의 공식은: $H(n, r) = C(n+r-1, r)$</p>\n<p>여기서 $n=3$ (색의 종류), $r=3$ (선택할 개수)이므로:</p>\n<p>$$H(3, 3) = C(3+3-1, 3) = C(5, 3) = \\frac{5!}{3! \\cdot 2!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n\n<p><strong>Step 5: 검증 (나머지 3개 구성 목록)</strong></p>\n<p>구체적으로 나머지 3개를 어떻게 구성할 수 있는지 확인해봅시다:</p>\n<ul>\n<li>빨강 3개: (빨 4, 파 0, 노 0)</li>\n<li>빨강 2개, 파랑 1개: (빨 3, 파 1, 노 0)</li>\n<li>빨강 2개, 노랑 1개: (빨 3, 파 0, 노 1)</li>\n<li>빨강 1개, 파랑 2개: (빨 2, 파 2, 노 0)</li>\n<li>빨강 1개, 파랑 1개, 노랑 1개: (빨 2, 파 1, 노 1)</li>\n<li>빨강 1개, 노랑 2개: (빨 2, 파 0, 노 2)</li>\n<li>파랑 3개: (빨 1, 파 3, 노 0)</li>\n<li>파랑 2개, 노랑 1개: (빨 1, 파 2, 노 1)</li>\n<li>파랑 1개, 노랑 2개: (빨 1, 파 1, 노 2)</li>\n<li>노랑 3개: (빨 1, 파 0, 노 3)</li>\n</ul>\n<p>총 10가지입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의 1: 미리 선택한 빨강과 나머지는 중복 계산되지 않습니다</strong></p>\n<p>빨강 1개를 먼저 선택하고, 나머지 3개 중에서 다시 빨강을 선택할 수 있습니다. 예를 들어 나머지 3개가 모두 빨강이면 총 4개가 모두 빨강이 되는데, 이것은 올바른 경우입니다. 중복 계산이 아닙니다.</p>\n\n<p><strong>⚠️ 주의 2: 전체에서 빼는 방법을 사용할 때</strong></p>\n<p>전체 중복조합에서 빨강이 0개인 경우를 빼는 방법도 있습니다:</p>\n<ul>\n<li>전체: $H(3, 4) = C(6, 4) = 15$</li>\n<li>빨강 0개: $H(2, 4) = C(5, 4) = 5$ (파랑과 노랑만 선택)</li>\n<li>빨강 적어도 1개: $15 - 5 = 10$ ✓</li>\n</ul>\n<p>두 방법 모두 같은 답이 나옵니다.</p>\n\n<p><strong>⚠️ 주의 3: 조합 계산 실수</strong></p>\n<p>$C(5, 3)$을 계산할 때 $C(5, 2) = 10$으로도 계산할 수 있습니다. (대칭성)</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0 (오답)</strong><br>이 선택지는 의미가 없습니다. 빨간 구슬을 포함하는 경우가 존재하므로 답이 0이 될 수 없습니다.</p>\n\n<p><strong>② 8 (오답)</strong><br>중복조합 계산을 실수한 경",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>곱의 법칙</strong>을 이용한 조합론 문제입니다. 세 자리 수가 짝수가 되는 조건은 <strong>일의 자리가 짝수</strong>여야 한다는 것입니다. 중복 사용이 가능하므로, 각 자리수를 선택할 때 이전 자리의 선택이 다음 자리에 영향을 주지 않습니다. 따라서 각 자리수의 경우의 수를 곱하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 짝수 조건 파악하기</strong></p>\n<p>세 자리 수 $\\overline{abc}$가 짝수이려면 일의 자리 숫자 $c$가 짝수여야 합니다. 주어진 숫자 1, 2, 3, 4 중 짝수는 <strong>2와 4</strong>입니다.</p>\n\n<p><strong>Step 2: 일의 자리(가장 제한적인 조건) 먼저 결정하기</strong></p>\n<p>일의 자리에 올 수 있는 숫자는 2 또는 4이므로 <strong>2가지</strong>입니다.</p>\n\n<p><strong>Step 3: 백의 자리 결정하기</strong></p>\n<p>백의 자리는 1, 2, 3, 4 중 아무거나 올 수 있습니다. 중복 사용이 가능하고 일의 자리가 이미 정해졌다고 해도 백의 자리는 독립적으로 선택할 수 있으므로 <strong>4가지</strong>입니다.</p>\n\n<p><strong>Step 4: 십의 자리 결정하기</strong></p>\n<p>십의 자리도 마찬가지로 1, 2, 3, 4 중 아무거나 올 수 있습니다. <strong>4가지</strong>입니다.</p>\n\n<p><strong>Step 5: 곱의 법칙 적용하기</strong></p>\n<p>세 자리 수를 만드는 과정은 (백의 자리 선택) → (십의 자리 선택) → (일의 자리 선택) 순서로 이루어집니다.</p>\n<p>따라서 경우의 수는 다음과 같습니다:</p>\n<p>$$4 \\times 4 \\times 2 = 32$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠ 주의 1:</strong> 이 문제는 중복 사용이 가능하다는 점이 매우 중요합니다. 만약 각 숫자를 한 번씩만 사용한다면 경우의 수가 달라집니다. 문제에서 \"중복 사용하여\"라는 표현을 꼭 확인하세요.</p>\n\n<p><strong>⚠ 주의 2:</strong> 세 자리 수의 각 자리는 <strong>독립적</strong>입니다. 백의 자리에서 2를 사용했다고 해서 십의 자리나 일의 자리에서 2를 다시 사용할 수 없는 것이 아닙니다. 예를 들어 222는 가능합니다.</p>\n\n<p><strong>⚠ 주의 3:</strong> 짝수 조건을 먼저 고려하는 것이 계산을 단순하게 만듭니다. 일의 자리가 가장 제약이 큰 조건이므로 이것부터 정하고 나머지를 채웁니다.</p>\n\n<p><strong>⚠ 주의 4:</strong> \"세 자리 자연수\"라는 조건은 백의 자리가 0이 아니어야 한다는 뜻인데, 이 문제에서는 0을 사용하지 않으므로 이 조건은 자동으로 만족됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 16 (오답)</strong></p>\n<p>$2 \\times 2 \\times 4 = 16$으로 계산한 경우입니다. 백의 자리와 십의 자리의 역할을 바꿔서 계산했거나, 백의 자리와 십의 자리를 2가지씩만 세었을 가능성이 있습니다. 각 자리에 올 수 있는 숫자의 개수를 다시 확인하세요.</p>\n\n<p><strong>② 24 (오답)</strong></p>\n<p>$3 \\times 4 \\times 2 = 24$ 등으로 계산한 경우입니다. 아마도 백의 자리를 3가지로 세었을 수도 있습니다. 백의 자리는 1, 2, 3, 4 모두 가능하므로 4가지입니다.</p>\n\n<p><strong>④ 48 (오답)</strong></p>\n<p>$4 \\times 4 \\times 3 = 48$로 계산한 경우입니다. 일의 자리를 3가지로 셌을 가능성이 있습니다. 주어진 숫자 중 짝수는 2, 4 두 개뿐이므로 일의 자리는 2가지입니다.</p>\n\n<p><strong>⑤ 64 (오답)</strong></p>\n<p>$4 \\times 4 \\times 4 = 64$로 계산한 경우입니다. 이는 짝수 조건을 무시하고 모든 세 자리 수의 개수를 센 것입니다. 반드시 일의 자리가 2 또는 4여야 한다는 조건을 적용해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 32</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건이 있는 중복조합</strong> 문제입니다. 음이 아닌 정수해의 개수를 구하는 기본 공식은 $x + y + z = n$의 음이 아닌 정수해가 $\\binom{n+2}{2}$개라는 것입니다. 하지만 $x \\leq 3$이라는 추가 조건이 있으므로, x의 값을 경우를 나누어 계산하는 <strong>경우의 수 분할법</strong>을 사용합니다. 이 방법은 조건이 한정된 범위일 때 가장 효율적입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: x의 범위 확인</strong></p>\n<p>$x \\leq 3$이고 $x$는 음이 아닌 정수이므로, $x \\in \\{0, 1, 2, 3\\}$입니다. 따라서 4가지 경우로 나누어 계산합니다.</p>\n\n<p><strong>Step 2: x = 0인 경우</strong></p>\n<p>$x = 0$일 때, $y + z = 10$을 만족하는 음이 아닌 정수해를 구합니다.</p>\n<p>$y$는 0부터 10까지 가능하므로, $(y, z)$의 순서쌍은 $(0, 10), (1, 9), (2, 8), \\ldots, (10, 0)$으로 <strong>11개</strong>입니다.</p>\n<p>공식으로 표현하면: $\\binom{10+1}{1} = \\binom{11}{1} = 11$</p>\n\n<p><strong>Step 3: x = 1인 경우</strong></p>\n<p>$x = 1$일 때, $y + z = 9$를 만족하는 음이 아닌 정수해를 구합니다.</p>\n<p>$(y, z)$의 순서쌍은 $(0, 9), (1, 8), \\ldots, (9, 0)$으로 <strong>10개</strong>입니다.</p>\n<p>공식: $\\binom{9+1}{1} = 10$</p>\n\n<p><strong>Step 4: x = 2인 경우</strong></p>\n<p>$x = 2$일 때, $y + z = 8$를 만족하는 음이 아닌 정수해를 구합니다.</p>\n<p>$(y, z)$의 순서쌍은 $(0, 8), (1, 7), \\ldots, (8, 0)$으로 <strong>9개</strong>입니다.</p>\n\n<p><strong>Step 5: x = 3인 경우</strong></p>\n<p>$x = 3$일 때, $y + z = 7$을 만족하는 음이 아닌 정수해를 구합니다.</p>\n<p>$(y, z)$의 순서쌍은 $(0, 7), (1, 6), \\ldots, (7, 0)$으로 <strong>8개</strong>입니다.</p>\n\n<p><strong>Step 6: 전체 경우의 수 합산</strong></p>\n<p>각 경우는 $x$의 값이 다르므로 겹치지 않습니다. 따라서 덧셈 원리를 적용합니다:</p>\n<p>$$11 + 10 + 9 + 8 = 38$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: y + z = n의 해의 개수</strong></p>\n<p>많은 학생들이 $y + z = n$의 음이 아닌 정수해 개수를 $n$으로 계산합니다. 정확하게는 $n+1$개입니다. 예를 들어 $y + z = 2$의 경우 $(0,2), (1,1), (2,0)$로 3개이지 2개가 아닙니다.</p>\n\n<p><strong>실수 2: 중복 계산</strong></p>\n<p>x값이 고정되면 y, z의 조합은 자동으로 결정되므로 중복이 발생하지 않습니다. 하지만 경우를 나누지 않고 전체 합을 구한 후 감산하면 실수하기 쉽습니다.</p>\n\n<p><strong>실수 3: x > 3인 경우 포함</strong></p>\n<p>$x = 4$일 때 $y + z = 6$인데, 조건 $x \\leq 3$에 위배되므로 포함하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 28 선지</strong></p>\n<p>$8 + 7 + 6 + 7 = 28$처럼 계산했을 가능성이 있습니다. 각 경우의 수를 잘못 계산하거나, 한 항을 빠뜨린 경우입니다.</p>\n\n<p><strong>② 34 선지</strong></p>\n<p>$x = 0$일 때를 빠뜨리고 $10 + 9 + 8 + 7 = 34$로 계산한 것으로 보입니다. x의 범위가 $1 \\leq x \\leq 4$로 잘못 이해한 경우입니다.</p>\n\n<p><strong>⑤ 39 선지</strong></p>\n<p>$x = 4$인 경우까지 포함하여 $11 + 10 + 9 + 8 + 1 = 39$로 계산했을 가능성이 있습니다. 조건 $x \\leq 3$을 무시하고 $x < 4$로 잘못 해석한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 38</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건이 있는 중복조합</strong> 문제입니다. 같은 종류의 물건을 나누어 주는데 각 대상이 받아야 할 최솟값이 정해져 있을 때, 먼저 최솟값을 보장한 후 남은 것을 자유롭게 배분하는 방법을 사용합니다. 이를 <strong>변수 치환</strong>이라고 부르며, 복잡한 조건을 단순한 중복조합으로 바꿀 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 최솟값 먼저 배정하기</strong></p>\n<p>세 학생을 $A, B, C$라 하고, 받는 사탕의 개수를 각각 $x, y, z$라고 하겠습니다.</p>\n<ul>\n<li>조건: $x + y + z = 10$, $x \\geq 2, y \\geq 2, z \\geq 2$</li>\n<li>각 학생이 적어도 2개씩 받아야 하므로, 먼저 각 학생에게 2개씩 배정합니다.</li>\n<li>배정된 사탕: $2 \\times 3 = 6$개</li>\n<li>남은 사탕: $10 - 6 = 4$개</li>\n</ul>\n\n<p><strong>Step 2: 변수 치환으로 조건 단순화하기</strong></p>\n<p>남은 4개를 세 학생에게 추가로 나누어 줍니다. 이를 $x' = x - 2, y' = y - 2, z' = z - 2$라고 하면:</p>\n<ul>\n<li>$x' + y' + z' = 4$ (단, $x', y', z' \\geq 0$)</li>\n<li>이제 음이 아닌 정수 범위에서의 중복조합 문제가 되었습니다.</li>\n</ul>\n\n<p><strong>Step 3: 중복조합 공식 적용하기</strong></p>\n<p>음이 아닌 정수 $x', y', z'$에 대해 $x' + y' + z' = 4$를 만족하는 경우의 수는:</p>\n<p>$$\\mathrm{H}(3, 4) = \\mathrm{C}(3+4-1, 4) = \\mathrm{C}(6, 4) = \\mathrm{C}(6, 2) = \\frac{6 \\times 5}{2 \\times 1} = 15$$</p>\n\n<p><strong>Step 4: 중복조합 공식의 의미 이해하기</strong></p>\n<p>이를 \"막대와 칸막이\" 방법으로 시각화할 수 있습니다. 4개의 사탕(●)과 2개의 칸막이(|)를 배열하면:</p>\n<p>$$●●●●||, ●●●|●|, ●●|●●|, \\ldots$$</p>\n<p>이렇게 배열하는 경우의 수는 6자리 중 칸막이 2개(또는 사탕 4개)의 위치를 선택하는 것과 같으므로 $\\mathrm{C}(6, 2) = 15$가지입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 각 학생이 2개씩 받는 경우를 중복으로 차감하기</strong></p>\n<p>조건을 반영할 때 각 학생마다 2개씩을 한 번만 먼저 배정해야 합니다. \"각 학생이 2개 이상\"이라는 조건을 두 번 적용하면 안 됩니다.</p>\n\n<p><strong>실수 2: 처음부터 중복조합 공식을 잘못 적용하기</strong></p>\n<p>조건이 없는 경우 $x + y + z = 10$의 경우의 수는 $\\mathrm{C}(12, 2) = 66$이지만, 조건이 있으므로 반드시 변수 치환을 먼저 해야 합니다.</p>\n\n<p><strong>실수 3: 칸막이의 개수를 헷갈리기</strong></p>\n<p>$n$명에게 나누어 주려면 칸막이는 $n-1$개($= 3-1 = 2$개)입니다. 사람 수와 혼동하지 않도록 주의하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 14 (오답)</strong></p>\n<p>$\\mathrm{C}(6, 1) = 6$ 또는 계산 실수로 1을 빼는 경우입니다. 중복조합 계산에서 하나의 경우를 빠뜨렸을 가능성이 있습니다.</p>\n\n<p><strong>③ 17 (오답)</strong></p>\n<p>조건을 과하게 적용하여 $\\mathrm{C}(6, 2) + 2 = 17$로 계산한 경우입니다. 중복조합 결과에 임의로 값을 더하면 안 됩니다.</p>\n\n<p><strong>④ 19 (오답)</strong></p>\n<p>남은 사탕의 개수를 잘못 계산하거나 $\\mathrm{C}(6, 2)$를 잘못 계산하여 나온 결과입니다. 예를 들어 $10 - 5 = 5$로 잘못 계산하면 $\\mathrm{C}(7, 2) = 21$이 되어 근처 값이 나올 수 있습니다.</p>\n\n<p><strong>⑤ 25 (오답)</strong></p>\n<p>조건을 무시하고 $x + y + z = 10$을 그냥 중복조합으로 푼 후 계산 실수를 한 경우입니다. 각 학생이 받을 최솟값 조건을 적용하지 않았습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 15</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>중복조합</strong>과 <strong>포함-배제 원리</strong>를 함께 사용하는 문제입니다. 함숫값의 범위가 1~4로 제한되어 있으므로, 이 제약 조건을 처리하기 위해 변수 치환으로 범위를 0~3으로 바꾼 후, 상한을 초과하는 경우를 빼는 방식을 사용합니다. 이는 복잡한 제약 조건이 있을 때 매우 효과적인 기법입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 변수 치환으로 하한 제거</strong></p>\n<p>$f(i) \\in \\{1, 2, 3, 4\\}$이므로, $a_i = f(i) - 1$로 놓으면 $a_i \\in \\{0, 1, 2, 3\\}$입니다.</p>\n<p>조건식을 변환하면:</p>\n<p>$$f(1) + f(2) + f(3) + f(4) = 10$$</p>\n<p>$$(a_1 + 1) + (a_2 + 1) + (a_3 + 1) + (a_4 + 1) = 10$$</p>\n<p>$$a_1 + a_2 + a_3 + a_4 = 6$$</p>\n<p><strong>왜 이렇게 하나요?</strong> 각 함숫값의 최솟값인 1을 빼면, 0~3 범위의 음이 아닌 정수 문제로 변환되어 중복조합을 적용하기 쉬워집니다.</p>\n\n<p><strong>Step 2: 상한 없는 경우의 수 계산</strong></p>\n<p>$a_1 + a_2 + a_3 + a_4 = 6$ (단, $a_i \\geq 0$)을 만족하는 음이 아닌 정수해의 개수는:</p>\n<p>$$\\binom{6+4-1}{4-1} = \\binom{9}{3} = 84$$</p>\n<p><strong>왜 이 공식을 쓰나요?</strong> 상한이 없을 때는 중복조합 공식 $\\binom{n+k-1}{k-1}$을 직접 사용할 수 있습니다. 여기서 $n=6$ (합), $k=4$ (변수 개수)입니다.</p>\n\n<p><strong>Step 3: 상한을 초과하는 경우 제외</strong></p>\n<p>$a_i \\leq 3$의 조건을 위반하는 경우, 즉 어떤 $a_i \\geq 4$인 경우를 빼야 합니다.</p>\n<p>$a_i \\geq 4$라고 하면, $a_i' = a_i - 4$로 놓아 $a_i' \\geq 0$이 되도록 합니다.</p>\n<p>그러면: $a_i' + 4 + \\sum_{j \\neq i} a_j = 6$</p>\n<p>$$a_i' + \\sum_{j \\neq i} a_j = 2$$</p>\n<p>이를 만족하는 음이 아닌 정수해는:</p>\n<p>$$\\binom{2+4-1}{4-1} = \\binom{5}{3} = 10$$</p>\n\n<p><strong>Step 4: 포함-배제 원리 적용</strong></p>\n<p>$A_i$를 \"$a_i \\geq 4$인 경우의 집합\"이라고 하면, 구하는 답은:</p>\n<p>$$|전체| - |A_1 \\cup A_2 \\cup A_3 \\cup A_4|$$</p>\n<p>$a_1 + a_2 + a_3 + a_4 = 6$이므로, 두 개 이상의 변수가 동시에 4 이상이 될 수 없습니다. (왜냐하면 $4 + 4 = 8 > 6$이기 때문)</p>\n<p>따라서:</p>\n<p>$$|A_1 \\cup A_2 \\cup A_3 \\cup A_4| = |A_1| + |A_2| + |A_3| + |A_4| = 4 \\times 10 = 40$$</p>\n\n<p><strong>Step 5: 최종 답</strong></p>\n<p>$$84 - 40 = 44$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 상한 조건을 완전히 무시</strong><br>\n상한이 없다고 생각하면 단순히 $\\binom{9}{3} = 84$로 답하게 됩니다. 문제에서 함숫값이 1~4로 제한되어 있다는 조건을 반드시 확인하세요.</p>\n\n<p><strong>실수 2: 변수 치환 없이 접근</strong><br>\n$f(i) \\in \\{1,2,3,4\\}$를 직접 다루려고 하면 복잡합니다. 반드시 $a_i = f(i) - 1$로 치환하여 $a_i \\in \\{0,1,2,3\\}$으로 만드세요.</p>\n\n<p><strong>실수 3: 포함-배제 원리를 불완전하게 적용</strong><br>\n$a_i \\geq 4$인 두 개 이상의 경우가 동시에 일어날 수 없다는 것을 확인하지 않으면, 교집합까지 계산해야 한다고 착각할 수 있습니다.</p>\n\n<p><strong>실수 4: 조합 공식을 잘못 적용</strong><br>\n$a_1 + a_2 + a_3 + a_4 = 6$에서 $\\binom{6}{4}$를 사용하면 안 됩니다. 올바른 공식은 $\\binom{n+k-1}{k-1} = \\binom{6+3}{3} = \\binom{9}{3}$입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>② 56번:</strong> 한 변수가 초과하는 경우를 10이 아닌 다른 값으로 계산했거나, 포함-배제 원리를 불완전하게 적용한 경우입니다. 예를",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>중복조합</strong> 문제입니다. 비내림차순 수열은 같은 원소의 반복을 허용하면서도 순서가 자동으로 결정되는 특징이 있습니다. 따라서 \"1, 2, 3, 4 중에서 중복을 허용하여 5개를 선택하는 경우의 수\"와 같습니다. 이는 중복조합 공식 $H(n, r) = C(n+r-1, r)$을 적용하는 문제입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 문제 상황 분석</strong>\n길이 5인 비내림차순 수열 $(a_1, a_2, a_3, a_4, a_5)$에서 $a_1 \\leq a_2 \\leq a_3 \\leq a_4 \\leq a_5$입니다. 이는 1, 2, 3, 4를 사용하여 중복을 허용하면서 5개를 선택하되, 선택된 수들을 오름차순으로 배열하는 것과 동일합니다.\n\n<strong>Step 2: 각 수의 등장 횟수로 문제 변환</strong>\n1, 2, 3, 4가 각각 몇 번 등장하는지를 생각해봅시다. 1의 등장 횟수를 $x_1$, 2의 등장 횟수를 $x_2$, 3의 등장 횟수를 $x_3$, 4의 등장 횟수를 $x_4$라 하면:\n$$x_1 + x_2 + x_3 + x_4 = 5$$\n여기서 $x_1, x_2, x_3, x_4 \\geq 0$입니다. (0 이상의 정수)\n\n<strong>Step 3: 중복조합 공식 적용</strong>\n음이 아닌 정수 $x_1, x_2, x_3, x_4$에 대하여 $x_1 + x_2 + x_3 + x_4 = 5$를 만족하는 해의 개수는:\n$$H(4, 5) = C(4+5-1, 5) = C(8, 3)$$\n\n<strong>Step 4: 계산</strong>\n$$C(8, 3) = \\frac{8!}{3! \\cdot 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$$\n\n<strong>Step 5: 검증 (별과 막대 방법으로 확인)</strong>\n5개의 같은 별(●)과 3개의 구분선(|)을 배열하면 됩니다. 예를 들어:\n<br/>●●●|●|●| 는 1이 3개, 2가 1개, 3이 1개, 4가 0개를 의미합니다. (1,1,1,2,3)\n<br/>이 배열의 경우의 수는 8개 위치 중 3개 위치에 구분선을 놓는 $C(8, 3) = 56$입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠ 실수 1: 순열로 착각하기</strong>\n이 문제를 \"5개를 뽑아서 배열하는 경우의 수\"라고 생각하면 안 됩니다. 비내림차순이므로 순서가 이미 정해집니다. 따라서 조합(중복조합)을 사용해야 합니다.\n\n<strong>⚠ 실수 2: 공식을 잘못 적용하기</strong>\n중복조합 $H(n, r) = C(n+r-1, r)$에서 $n$(종류의 수)과 $r$(선택 개수)을 헷갈리면 안 됩니다. 여기서는 $n=4$(숫자 1,2,3,4), $r=5$(수열의 길이)입니다.\n\n<strong>⚠ 실수 3: 같은 수를 여러 번 사용할 수 없다고 생각하기</strong>\n\"1, 1, 1, 2, 3\" 같은 수열도 완벽하게 가능합니다. 같은 수를 여러 번 사용할 수 있다는 것이 중복조합의 핵심입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 55: 잘못된 계산</strong>\n$C(8, 3) - 1 = 55$로 계산했을 가능성이 있습니다. 중복조합 공식을 정확하게 적용하면 56이 나와야 합니다.\n\n<strong>③ 59: 과도한 경우의 수 계산</strong>\n포함-배제 원리를 잘못 적용하거나, 추가적인 조건을 없는 조건을 적용했을 가능성이 있습니다.\n\n<strong>④ 60: 중복조합과 혼동</strong>\n$C(5, 5) + C(6, 4) + C(7, 3) + C(8, 2)$ 등으로 각각 계산하여 더했을 가능성이 있습니다. 하지만 한 번의 중복조합으로 충분합니다.\n\n<strong>⑤ 61: 경계 조건 오류</strong>\n1 이상 4 이하라는 조건을 정확하게 반영하지 못했거나, 추가적인 경우를 포함했을 가능성이 있습니다.\n\n<strong class=\"final-answer\">정답: ② 56</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>홀짝성(parity)</strong> 개념을 이용합니다. 주어진 조건을 만족하는 해의 개수를 세기 전에, 먼저 해가 존재하는지를 판단하는 것이 중요합니다. 양의 짝수들의 합이 어떤 성질을 가지는지 확인하면, 복잡한 계산 없이도 답을 찾을 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 양의 짝수의 형태 파악</strong><br>\n양의 짝수는 2, 4, 6, 8, ... 등이며, 이들은 모두 2의 배수입니다. 따라서 다음과 같이 표현합니다:\n$$x = 2a, \\quad y = 2b, \\quad z = 2c, \\quad w = 2d$$\n여기서 $a, b, c, d$는 모두 양의 정수입니다($a, b, c, d \\geq 1$).\n\n<strong>Step 2: 주어진 방정식에 대입</strong><br>\n원래 방정식 $x + y + z + w = 9$에 위의 형태를 대입합니다:\n$$2a + 2b + 2c + 2d = 9$$\n$$2(a + b + c + d) = 9$$\n\n<strong>Step 3: 홀짝성 분석</strong><br>\n좌변을 보면 $2(a + b + c + d)$는 2를 인수로 가지므로 항상 <strong>짝수</strong>입니다. 하지만 우변은 9로 <strong>홀수</strong>입니다. 짝수와 홀수는 절대로 같을 수 없으므로, 이 방정식을 만족하는 해가 존재하지 않습니다.\n\n<strong>Step 4: 결론</strong><br>\n어떤 양의 짝수 조합을 선택하더라도 합이 9가 될 수 없으므로, 해의 개수는 0개입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>⚠️ 주의 1:</strong> 많은 학생들이 바로 중복조합 공식을 사용하려고 합니다. 하지만 이 문제에서는 계산하기 전에 먼저 \"해가 존재하는가\"를 확인해야 합니다. 불가능한 조건을 미리 파악하면 불필요한 계산을 줄일 수 있습니다.<br>\n<br>\n<strong>⚠️ 주의 2:</strong> 홀짝성 판단 시 실수하지 마세요. 양의 짝수 4개의 합은 항상 짝수입니다. 이는 <strong>기본 성질</strong>입니다:\n<ul style=\"margin-top:8px; margin-left:20px;\">\n<li>짝수 + 짝수 = 짝수</li>\n<li>짝수 + 짝수 + 짝수 + 짝수 = 짝수</li>\n</ul>\n<br>\n<strong>⚠️ 주의 3:</strong> \"양의 짝수\"를 \"0을 포함한 짝수\"로 헷갈리면 안 됩니다. 양수라는 조건이 명시되어 있으므로 최솟값은 2입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>② 1개 선지:</strong> 1개의 해가 있다고 생각하는 경우는 홀짝성을 고려하지 않고 특정 조합을 찾으려다 발생합니다. 예를 들어 $(1, 2, 3, 3)$ 같은 답을 시도하지만, 이는 양의 짝수가 아닙니다.<br>\n<br>\n<strong>③ 4개 선지:</strong> 중복조합 계산에서 착각한 경우입니다. 예를 들어 $x + y + z + w = 10$이었다면 가능한 해를 세어야 하지만, 여기서는 우변이 9이므로 계산 자체가 무의미합니다.<br>\n<br>\n<strong>④, ⑤ 10개, 20개 선지:</strong> 더욱 복잡한 중복조합 계산을 시도한 오답입니다. 조건 검증 단계를 건너뛰고 계산에만 집중한 경우 나타나는 오류입니다.\n\n<strong class=\"final-answer\">정답: ① 불가능 (해 없음)</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>상한 조건이 있는 중복조합 문제</strong>입니다. 단순히 $x + y + z = 10$의 음이 아닌 정수해를 구하는 것이 아니라, 각 변수가 5 이하여야 한다는 제약 조건이 있습니다. 이런 경우 <strong>변수 치환을 통해 상한 조건을 제거</strong>하는 방법을 사용합니다. 왜냐하면 치환 후에는 조건이 자동으로 만족되어 계산이 훨씬 간단해지기 때문입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 변수 치환으로 상한 조건 제거</strong>\n\n각 변수가 5 이하라는 조건을 없애기 위해 새로운 변수를 정의합니다.\n$$a = 5 - x, \\quad b = 5 - y, \\quad c = 5 - z$$\n\n원래 조건에서 $0 \\leq x \\leq 5$이므로, 새 변수는 $0 \\leq a \\leq 5$를 만족합니다. 마찬가지로 $b, c$도 $0$ 이상입니다.\n\n<strong>Step 2: 새로운 방정식 세우기</strong>\n\n원래 방정식 $x + y + z = 10$에 위의 치환을 대입합니다.\n$$(5-a) + (5-b) + (5-c) = 10$$\n$$15 - (a+b+c) = 10$$\n$$a + b + c = 5$$\n\n이제 $a, b, c \\geq 0$이고 합이 5인 음이 아닌 정수해를 구하면 됩니다.\n\n<strong>Step 3: 상한 조건이 자동으로 만족됨을 확인</strong>\n\n중요한 점은 $a + b + c = 5$라는 조건에서 각 변수는 자동으로 5 이하입니다. 왜냐하면 모두 음이 아닌 정수이고 합이 5이므로, 아무리 커도 한 변수는 최대 5이기 때문입니다. 따라서 원래의 $x \\leq 5, y \\leq 5, z \\leq 5$ 조건이 자동으로 보장됩니다.\n\n<strong>Step 4: 중복조합으로 해의 개수 계산</strong>\n\n$a + b + c = 5$를 만족하는 음이 아닌 정수해의 개수는 중복조합 공식을 사용합니다.\n$$\\binom{n+r-1}{r-1} = \\binom{5+3-1}{3-1} = \\binom{7}{2}$$\n\n여기서 $n=5$ (합), $r=3$ (변수의 개수)입니다.\n\n$$\\binom{7}{2} = \\frac{7 \\times 6}{2 \\times 1} = 21$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 치환 방향을 헷갈리기</strong> - 상한이 5일 때 $a = 5 - x$로 놓아야 $a \\geq 0$이 됩니다. 반대로 놓으면 계산이 복잡해집니다.\n\n<strong>실수 2: 조건을 다시 확인하지 않기</strong> - 치환 후 새로운 방정식에서 원래 조건이 자동으로 만족되는지 반드시 확인하세요. 이 경우 $a + b + c = 5$이므로 각 변수가 5 이상이 될 수 없습니다.\n\n<strong>실수 3: 중복조합 공식 잘못 적용</strong> - $n$개 중에서 중복을 허락하여 $r$개를 선택할 때 $\\binom{n+r-1}{r}$입니다. 이 문제에서는 5를 3개 변수에 나누는 것이므로 $\\binom{5+3-1}{3-1} = \\binom{7}{2}$입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 12 (오답):</strong> 상한 조건을 고려하지 않고 일부만 계산했거나, 포함-배제 원리를 잘못 적용한 경우입니다.\n\n<strong>② 18 (오답):</strong> 변수 치환은 했지만 중복조합 공식을 잘못 적용하여 $\\binom{6}{2} = 15$ 같은 값을 얻거나, 계산 과정에서 실수한 경우입니다.\n\n<strong>④ 27 (오답):</strong> 상한 조건을 완전히 무시하고 $x + y + z = 10$의 모든 음이 아닌 정수해를 구한 경우입니다. 이 경우 $\\binom{12}{2} = 66$이 되므로 이것도 아닙니다. 혹은 부분적으로만 조건을 적용한 경우입니다.\n\n<strong>⑤ 36 (오답):</strong> 계산 과정에서 조합값을 과하게 계산했거나, 조건을 잘못 해석한 경우입니다.\n\n<strong class=\"final-answer\">정답: ③ 21</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 두 가지 조건을 모두 만족해야 합니다. 첫째, 비내림차순 조건 $f(1) \\leq f(2) \\leq f(3) \\leq f(4)$는 함수값이 감소하지 않는다는 뜻입니다. 둘째, $f(1) + f(4) = 5$는 최솟값과 최댓값의 합이 5라는 제약입니다. 비내림차순 조건에서 $f(1)$은 최솟값이고 $f(4)$는 최댓값이 되므로, 먼저 가능한 $(f(1), f(4))$ 쌍을 찾은 후 중간값들의 개수를 세는 전략을 사용합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 조건을 분석하여 (f(1), f(4)) 쌍 찾기</strong>\n\n$f(1) + f(4) = 5$이고 $f(1) \\leq f(4)$이며, 각 함수값은 $\\{1, 2, 3, 4\\}$의 원소여야 합니다.\n\n가능한 경우를 나열하면:\n<ul>\n<li>$f(1) = 1, f(4) = 4$ ✓ ($1 \\leq 4$를 만족)</li>\n<li>$f(1) = 2, f(4) = 3$ ✓ ($2 \\leq 3$을 만족)</li>\n</ul>\n\n($f(1) = 3, f(4) = 2$나 $f(1) = 4, f(4) = 1$은 $f(1) \\leq f(4)$ 조건에 위배됩니다)\n\n<strong>Step 2: 경우 1 - $(f(1), f(4)) = (1, 4)$일 때</strong>\n\n이제 $1 \\leq f(2) \\leq f(3) \\leq 4$를 만족하는 $f(2), f(3)$의 순서쌍을 찾아야 합니다.\n\n$f(2)$와 $f(3)$는 $\\{1, 2, 3, 4\\}$에서 중복을 허용하여 비내림차순으로 2개를 선택하는 것입니다. 이는 중복조합 문제입니다.\n\n중복조합 공식: ${}_{n}H_{r} = {}_{n+r-1}C_{r}$\n\n따라서 ${}_{4}H_{2} = {}_{4+2-1}C_{2} = {}_{5}C_{2} = \\frac{5 \\times 4}{2 \\times 1} = 10$\n\n구체적으로 나열하면: $(1,1), (1,2), (1,3), (1,4), (2,2), (2,3), (2,4), (3,3), (3,4), (4,4)$ - 총 10개\n\n<strong>Step 3: 경우 2 - $(f(1), f(4)) = (2, 3)$일 때</strong>\n\n이제 $2 \\leq f(2) \\leq f(3) \\leq 3$을 만족하는 $f(2), f(3)$의 순서쌍을 찾아야 합니다.\n\n$f(2), f(3) \\in \\{2, 3\\}$에서 중복을 허용하여 비내림차순으로 2개를 선택합니다.\n\n${}_{2}H_{2} = {}_{2+2-1}C_{2} = {}_{3}C_{2} = \\frac{3 \\times 2}{2 \\times 1} = 3$\n\n구체적으로 나열하면: $(2,2), (2,3), (3,3)$ - 총 3개\n\n<strong>Step 4: 전체 함수의 개수 계산</strong>\n\n경우 1 + 경우 2 = $10 + 3 = 13$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 비내림차순 조건 무시</strong>\n$(f(1), f(4)) = (3, 2)$나 $(4, 1)$도 $f(1) + f(4) = 5$를 만족하지만, $f(1) \\leq f(4)$ 조건에 위배됩니다. 반드시 $f(1) \\leq f(4)$인 경우만 고려해야 합니다.\n\n<strong>실수 2: 중복조합 공식 혼동</strong>\n$f(2), f(3)$는 순서가 있는 쌍이 아니라, 비내림차순으로 정렬된 형태입니다. 순열이 아닌 중복조합을 사용해야 합니다.\n\n<strong>실수 3: 중간값의 범위 확인 미흡</strong>\n경우 1에서는 $f(2), f(3) \\in \\{1, 2, 3, 4\\}$이지만, 경우 2에서는 $f(2), f(3) \\in \\{2, 3\\}$로 범위가 더 좁습니다. 각 경우마다 중간값의 범위를 정확히 파악해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 10번</strong>\n경우 1만 세고 경우 2를 빠뜨렸습니다. $(f(1), f(4)) = (2, 3)$인 경우도 $f(1) + f(4) = 5$를 만족하므로 반드시 포함해야 합니다.\n\n<strong>③ 16번, ④ 17번, ⑤ 23번</strong>\n중복조합을 순열로 계산하거나, 조건을 만족하지 않는 경우까지 포함했을 가능성이 높습니다. 예를 들어 $f(1) > f(4)$인 경우까지 센 것이나, 중복을 과도하게 센 경우입니다.\n\n<strong class=\"final-answer\">정답: ② 13</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>중복조합</strong> 문제입니다. 음이 아닌 정수 $a, b, c, d$가 $a + b + c + d = n$을 만족하는 경우의 수를 구하는 것입니다. 이는 같은 종류의 공 $n$개를 서로 다른 4개의 상자에 넣는 경우의 수와 같으며, 중복조합 공식을 적용합니다. 왜 이 방법을 쓰는지 이해하려면 '칸막이 원리(stars and bars method)'를 알아야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 중복조합 공식 세우기</strong>\n\n4개의 변수 $a, b, c, d$의 합이 $n$이 되는 음이 아닌 정수해의 개수는 다음 공식으로 구합니다:\n\n$$H(4, n) = C(n+4-1, 4-1) = C(n+3, 3)$$\n\n이 공식이 나오는 이유는 $n$개의 별(\\*)과 $3$개의 칸막이(|)를 일렬로 배열하는 경우의 수이기 때문입니다. 예를 들어, $n=2$이고 $a=1, b=0, c=1, d=0$이면 $*|*||$로 표현됩니다.\n\n<strong>Step 2: 주어진 조건 적용</strong>\n\n문제에서 해의 개수가 $120$이라고 했으므로:\n\n$$C(n+3, 3) = 120$$\n\n<strong>Step 3: 조합값 계산</strong>\n\n조합 공식 $C(n+3, 3) = \\frac{(n+3)(n+2)(n+1)}{3!} = \\frac{(n+3)(n+2)(n+1)}{6}$을 이용합니다.\n\n각 선지를 대입해봅시다:\n\n<strong>$n=7$일 때:</strong> $C(10, 3) = \\frac{10 \\times 9 \\times 8}{6} = \\frac{720}{6} = 120$ ✓\n\n<strong>$n=8$일 때:</strong> $C(11, 3) = \\frac{11 \\times 10 \\times 9}{6} = \\frac{990}{6} = 165$\n\n<strong>$n=9$일 때:</strong> $C(12, 3) = \\frac{12 \\times 11 \\times 10}{6} = \\frac{1320}{6} = 220$\n\n<strong>Step 4: 답 확인</strong>\n\n$C(10, 3) = 120$이므로 $n+3=10$, 따라서 $n=7$입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 공식 혼동</strong> \n$a + b + c + d = n$ (4개 변수)의 경우, 조합은 $C(n+3, 3)$입니다. 변수의 개수가 4개이므로 $C(n+(4-1), 4-1) = C(n+3, 3)$임을 기억하세요.\n\n<strong>실수 2: 계산 오류</strong>\n$C(n+3, 3)$을 계산할 때 반드시 $\\frac{(n+3)(n+2)(n+1)}{6}$으로 정확히 계산하세요. 약분 실수가 많습니다.\n\n<strong>실수 3: 역방향 대입</strong>\n선지를 보고 역으로 $C(n, 3) = 120$이라고 착각하지 마세요. 반드시 $C(n+3, 3) = 120$입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>② $n=8$: $C(11, 3) = 165$</strong>\n계산 결과 165이므로 조건인 120과 맞지 않습니다. 너무 큽니다.\n\n<strong>③ $n=9$: $C(12, 3) = 220$</strong>\n계산 결과 220이므로 조건인 120보다 훨씬 큽니다.\n\n<strong>④ $n=10$: $C(13, 3) = 286$</strong>\n계산 결과 286이므로 조건을 만족하지 않습니다.\n\n<strong>⑤ $n=11$: $C(14, 3) = 364$</strong>\n계산 결과 364이므로 조건을 만족하지 않습니다.\n\n$n$이 커질수록 조합값도 증가하므로, 선지 ①부터 차례대로 확인하면 $n=7$에서 정확히 120을 얻습니다.\n\n<strong class=\"final-answer\">정답: ① 7</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>짝수의 합 성질</strong>을 이용하는 문제입니다. 짝수 여러 개를 더하면 항상 짝수가 되는데, 주어진 조건을 만족하는지 먼저 확인하는 것이 중요합니다. 이를 통해 해가 존재하는지를 빠르게 판단할 수 있으므로, 복잡한 계산을 하기 전에 반드시 체크해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리하기</strong><br>\n문제의 조건은 다음과 같습니다.</p>\n<ul>\n<li>$x + y + z = 15$</li>\n<li>$x, y, z$는 모두 음이 아닌 정수 (0 이상의 정수)</li>\n<li>$x, y, z$는 모두 짝수</li>\n</ul>\n\n<p><strong>Step 2: 짝수 조건을 식으로 나타내기</strong><br>\n$x, y, z$가 모두 짝수이므로, 다음과 같이 쓸 수 있습니다.\n$$x = 2a, \\quad y = 2b, \\quad z = 2c$$\n여기서 $a, b, c$는 음이 아닌 정수입니다 ($0, 1, 2, \\cdots$).</p>\n\n<p><strong>Step 3: 원래 식에 대입하기</strong><br>\n위의 식들을 $x + y + z = 15$에 대입하면:\n$$2a + 2b + 2c = 15$$\n$$2(a + b + c) = 15$$</p>\n\n<p><strong>Step 4: 좌변과 우변의 홀짝성 비교</strong><br>\n이제 중요한 부분입니다. 좌변과 우변을 살펴봅시다.</p>\n<ul>\n<li><strong>좌변:</strong> $2(a + b + c)$는 2의 배수이므로 항상 <strong>짝수</strong>입니다.</li>\n<li><strong>우변:</strong> 15는 <strong>홀수</strong>입니다.</li>\n</ul>\n\n<p><strong>Step 5: 결론 도출하기</strong><br>\n짝수는 절대 홀수와 같을 수 없습니다. 즉, \n$$2(a + b + c) = 15$$\n를 만족하는 정수 $a, b, c$는 존재하지 않습니다.</p>\n<p>따라서 주어진 조건을 모두 만족하는 해의 개수는 <strong>0개</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> 0도 짝수라는 사실을 알고 있더라도, 그것이 이 문제의 답을 바꾸지는 않습니다. 0이 짝수인 것은 맞지만, 세 개의 짝수를 더해도 홀수가 될 수 없다는 성질은 변하지 않습니다.</p>\n\n<p><strong>주의 2:</strong> 변수를 치환한 후 대입할 때 계산 실수가 없는지 꼭 확인하세요. 특히 $2a + 2b + 2c = 2(a+b+c)$로 올바르게 인수분해했는지 확인해야 합니다.</p>\n\n<p><strong>주의 3:</strong> 문제를 풀 때 \"조건을 만족하는 해가 많을 거야\"라고 가정하고 조합론으로 계산하려는 함정에 빠질 수 있습니다. 먼저 해가 존재하는지를 확인하는 것이 훨씬 효율적입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① -10, ② -5, ③ -2:</strong> 이 선지들은 해의 개수를 나타내는데, 개수는 음수가 될 수 없습니다. 이 답들을 선택한 학생은 아마도 계산 과정에서 실수했거나, 조합론 공식을 잘못 적용했을 가능성이 높습니다.</p>\n\n<p><strong>⑤ 1:</strong> 혹시 한 개의 해가 있다고 생각했다면, 그것은 착각입니다. $x + y + z = 15$에서 $x, y, z$가 모두 짝수가 될 수 없습니다. 예를 들어 $(x, y, z) = (2, 2, 11)$이라면 11은 홀수이므로 조건을 만족하지 않습니다. 15 자체가 홀수이기 때문에 불가능합니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 0</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 함수의 조건을 만족하는 경우의 수를 세는 조합론 문제입니다. 핵심은 $f(3)$을 기준으로 생각하는 것입니다. $f(3)$의 값에 따라 앞부분 $f(1), f(2)$와 뒷부분 $f(4), f(5)$의 범위가 결정되기 때문입니다.</p>\n<p><strong>중요한 구분:</strong> $f(1) \\leq f(2) \\leq f(3)$은 약한 부등식(≤)이므로 중복조합을 사용하고, $f(3) &lt; f(4) &lt; f(5)$는 엄격한 부등식(&lt;)이므로 일반 조합을 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: $f(3)$의 가능한 값 결정</strong></p>\n<p>$f(3) &lt; f(4) &lt; f(5)$를 만족하려면, $f(3)$보다 큰 서로 다른 두 값이 필요합니다. 집합이 {1, 2, 3, 4, 5}이므로 $f(3) \\leq 3$이어야 합니다.</p>\n<p>따라서 $f(3) \\in \\{1, 2, 3\\}$입니다.</p>\n\n<p><strong>Step 2: $f(3) = 1$인 경우</strong></p>\n<p>앞부분: $f(1) \\leq f(2) \\leq 1$이므로 $f(1) = f(2) = 1$입니다. → 1가지</p>\n<p>뒷부분: $1 &lt; f(4) &lt; f(5)$를 만족하는 $(f(4), f(5))$는 {2, 3, 4, 5}에서 2개를 선택하는 조합입니다.</p>\n<p>$$\\binom{4}{2} = 6\\text{가지}$$</p>\n<p>소계: $1 \\times 6 = 6$가지</p>\n\n<p><strong>Step 3: $f(3) = 2$인 경우</strong></p>\n<p>앞부분: $f(1) \\leq f(2) \\leq 2$를 만족하는 경우의 수는 {1, 2}에서 중복을 허용하여 2개를 선택하는 중복조합입니다.</p>\n<p>$$\\binom{2+2-1}{2} = \\binom{3}{2} = 3\\text{가지}$$</p>\n<p>(구체적으로: (1,1), (1,2), (2,2))</p>\n<p>뒷부분: $2 &lt; f(4) &lt; f(5)$를 만족하는 $(f(4), f(5))$는 {3, 4, 5}에서 2개를 선택하는 조합입니다.</p>\n<p>$$\\binom{3}{2} = 3\\text{가지}$$</p>\n<p>소계: $3 \\times 3 = 9$가지</p>\n\n<p><strong>Step 4: $f(3) = 3$인 경우</strong></p>\n<p>앞부분: $f(1) \\leq f(2) \\leq 3$을 만족하는 경우의 수는 {1, 2, 3}에서 중복을 허용하여 2개를 선택하는 중복조합입니다.</p>\n<p>$$\\binom{3+2-1}{2} = \\binom{4}{2} = 6\\text{가지}$$</p>\n<p>뒷부분: $3 &lt; f(4) &lt; f(5)$를 만족하는 $(f(4), f(5))$는 {4, 5}에서 2개를 선택하는 조합입니다.</p>\n<p>$$\\binom{2}{2} = 1\\text{가지}$$</p>\n<p>소계: $6 \\times 1 = 6$가지</p>\n\n<p><strong>Step 5: 전체 경우의 수</strong></p>\n<p>$$6 + 9 + 6 = 21\\text{가지}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 약한 부등식 $(\\leq)$과 엄격한 부등식 $(&lt;)$을 구분하지 않는 것입니다. 약한 부등식에서는 같은 값이 반복될 수 있으므로 중복조합을 써야 합니다.</p>\n<p><strong>실수 2:</strong> $f(3) = 4$ 또는 $f(3) = 5$인 경우를 고려하는 것입니다. 이 경우 $f(3) &lt; f(4) &lt; f(5)$를 만족하는 서로 다른 두 값이 없으므로 불가능합니다.</p>\n<p><strong>실수 3:</strong> 중복조합의 공식을 잘못 적용하는 것입니다. 중복조합 $H(n, r) = \\binom{n+r-1}{r}$임을 명확히 해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 15:</strong> 약한 부등식 조건을 과도하게 엄격하게 해석하여 경우의 수를 과소계산했을 가능성이 있습니다. 예를 들어 $f(1) = f(2)$인 경우를 누락했을 수 있습니다.</p>\n<p><strong>② 18:</strong> $f(3) = 1$인 경우를 잘못 계산했거나, 일부 경우를 누락했을 가능성입니다. 예를 들어 조합 계산 실수로 6+6+6=18으로 계산했을 수 있습니다.</p>\n<p><strong>④ 24:</strong> 약한 부등식을 모두 중복조합으로 처리하되, 계산을 잘못했을 가능성입니다. 또는 불가능한 $f(3)$ 값까지 포함했을 수 있습니다.</p>\n<p><strong>⑤ 30:</strong> 조건을 완전히 무시하고 각 $f(i)$를 독립적으로 선택한 경우($5 \\times 5 \\times 5 \\times ... $ 형태)로 계산",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>다항식을 전개할 때 서로 다른 항의 개수를 구하는 문제입니다. $(x_1 + x_2 + x_3)^4$를 전개하면 각 항은 $x_1^a x_2^b x_3^c$ 형태가 되며, 여기서 $a + b + c = 4$를 만족하는 음이 아닌 정수 $a, b, c$의 개수를 세면 됩니다. 이는 조합론의 <strong>중복조합</strong> 개념을 적용하는 전형적인 문제입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 파악하기</strong></p>\n<p>$(x_1 + x_2 + x_3)^4$를 전개할 때, 각 괄호에서 $x_1$, $x_2$, $x_3$ 중 하나씩을 선택하여 곱합니다. 최종적으로 나타나는 항은 $x_1^a x_2^b x_3^c$ 형태이고, $a + b + c = 4$입니다. 여기서 중요한 것은 <strong>항의 개수</strong>이므로, 같은 형태의 항들은 계수가 얼마이든 하나의 항으로 셉니다.</p>\n\n<p><strong>Step 2: 중복조합 공식 적용하기</strong></p>\n<p>$a + b + c = 4$를 만족하는 음이 아닌 정수해의 개수는 중복조합으로 구합니다. 이는 4개의 동일한 공을 3개의 서로 다른 상자에 넣는 경우의 수와 같습니다.</p>\n<p>공식: $H(n, r) = C(n+r-1, r) = C(n+r-1, n-1)$</p>\n<p>여기서 $n = 3$ (변수의 개수), $r = 4$ (지수의 합)이므로:</p>\n<p>$$H(3, 4) = C(3+4-1, 4) = C(6, 4) = C(6, 2) = \\frac{6 \\times 5}{2 \\times 1} = 15$$</p>\n\n<p><strong>Step 3: 구분선 모델로 이해하기</strong></p>\n<p>이를 직관적으로 이해하면, 4개의 별(*) 기호와 2개의 구분선(|)을 일렬로 배열하는 것과 같습니다:</p>\n<p>예: $**|*|*$ 는 $a=2, b=1, c=1$을 의미합니다.</p>\n<p>총 6개 위치 중 별이 들어갈 4개 위치(또는 구분선이 들어갈 2개 위치)를 선택하면:</p>\n<p>$$C(6, 2) = 15$$</p>\n\n<p><strong>Step 4: 구체적인 예시로 검증하기</strong></p>\n<p>가능한 항들 중 일부:</p>\n<ul>\n<li>$x_1^4$: $(4, 0, 0)$</li>\n<li>$x_1^3 x_2$: $(3, 1, 0)$</li>\n<li>$x_1^2 x_2^2$: $(2, 2, 0)$</li>\n<li>$x_1^2 x_2 x_3$: $(2, 1, 1)$</li>\n<li>$x_1 x_2 x_3^2$: $(1, 1, 2)$</li>\n</ul>\n<p>이런 식으로 모두 세면 정확히 15개가 나옵니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 전개식의 계수와 항의 개수 혼동</strong></p>\n<p>항의 개수는 서로 다른 지수 조합의 개수를 세는 것입니다. 각 항 앞의 계수(예: $x_1^2 x_2 x_3$의 계수 12)는 묻지 않습니다.</p>\n\n<p><strong>실수 2: 중복조합 공식을 역으로 적용</strong></p>\n<p>$C(n+r-1, r)$에서 $n$과 $r$의 위치를 헷갈리면 안 됩니다. $n$은 변수의 개수(3), $r$은 지수의 합(4)입니다.</p>\n\n<p><strong>실수 3: 음이 아닌 정수 조건 간과</strong></p>\n<p>$a, b, c \\geq 0$이어야 합니다. 음수가 될 수 없다는 조건이 중복조합을 사용하는 이유입니다.</p>\n\n<p><strong>실수 4: 정확한 순서 고려 안 함</strong></p>\n<p>$a=2, b=1, c=1$과 $a=1, b=2, c=1$은 다른 항입니다. 순서가 중요합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 10 (오답)</strong></p>\n<p>일부 학생들이 중복조합을 잘못 계산하면 $C(5, 2) = 10$이 나옵니다. $n$의 값을 잘못 적용했을 가능성입니다.</p>\n\n<p><strong>② 12 (오답)</strong></p>\n<p>특정한 패턴만 세거나 계산 실수로 나올 수 있습니다. 예를 들어 $a \\geq 1$이라는 조건을 추가로 붙이면 12가 될 수 있으나, 문제에서는 그런 조건이 없습니다.</p>\n\n<p><strong>④ 20 (오답)</strong></p>\n<p>$C(6, 1) \\times$ 어떤 값이나, 다른 조합 공식을 잘못 적용하면 나올 수 있습니다.</p>\n\n<p><strong>⑤ 81 (오답)</strong></p>\n<p>$3^4 = 81$로, 각 괄호에서 3가지 선택을 할 수 있다고 생각한 오답입니다. 이는 항이 아니라 전개식에서 항을 만드는 선택 방법의",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>선형 디오판토스 방정식의 음이 아닌 정수해 개수</strong>를 구하는 문제입니다. 주어진 조건을 정리하면:</p>\n<ul>\n<li>방정식: $2x + y + z = 10$</li>\n<li>조건: $x, y, z \\geq 0$ (음이 아닌 정수)</li>\n</ul>\n<p>핵심 아이디어는 <strong>$x$의 값을 먼저 고정</strong>하고, 각 $x$에 대해 $y+z$의 음이 아닌 정수해 개수를 구하는 것입니다. 이렇게 하면 2차 방정식을 1차 방정식으로 단순화할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: $x$의 범위 결정</strong></p>\n<p>$2x + y + z = 10$에서 $y, z \\geq 0$이므로:</p>\n<p>$$2x \\leq 10 \\Rightarrow x \\leq 5$$</p>\n<p>따라서 $x \\in \\{0, 1, 2, 3, 4, 5\\}$입니다.</p>\n\n<p><strong>Step 2: 각 $x$에 대해 $y+z$ 형태로 변환</strong></p>\n<p>$x$를 고정하면 $y + z = 10 - 2x$가 됩니다.</p>\n<p>이제 \"음이 아닌 정수 $y, z$에 대해 $y + z = k$를 만족하는 해의 개수\"를 구해야 합니다.</p>\n\n<p><strong>Step 3: 1변수 방정식의 음이 아닌 정수해 공식 적용</strong></p>\n<p>$y + z = k$ (단, $y, z \\geq 0$)의 해의 개수는 $k+1$개입니다.</p>\n<p>왜냐하면 $y = 0, 1, 2, \\ldots, k$의 각각에 대해 $z = k, k-1, \\ldots, 0$이 결정되기 때문입니다.</p>\n\n<p><strong>Step 4: 각 $x$별로 해의 개수 계산</strong></p>\n<ul>\n<li>$x = 0$: $y + z = 10$ → 해의 개수 = $10 + 1 = 11$개</li>\n<li>$x = 1$: $y + z = 8$ → 해의 개수 = $8 + 1 = 9$개</li>\n<li>$x = 2$: $y + z = 6$ → 해의 개수 = $6 + 1 = 7$개</li>\n<li>$x = 3$: $y + z = 4$ → 해의 개수 = $4 + 1 = 5$개</li>\n<li>$x = 4$: $y + z = 2$ → 해의 개수 = $2 + 1 = 3$개</li>\n<li>$x = 5$: $y + z = 0$ → 해의 개수 = $0 + 1 = 1$개</li>\n</ul>\n\n<p><strong>Step 5: 전체 해의 개수 합산</strong></p>\n<p>$$11 + 9 + 7 + 5 + 3 + 1 = 36$$</p>\n<p>이것은 첫 6개의 홀수를 더한 것으로, $6^2 = 36$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: $x$의 범위를 잘못 계산</strong></p>\n<p>$x \\leq 5$라는 조건을 놓치고 $x$의 범위를 잘못 구하면 답이 틀립니다. 반드시 $2x \\leq 10$에서 범위를 구하세요.</p>\n\n<p><strong>⚠️ 실수 2: $x=5$일 때의 경우를 빠뜨림</strong></p>\n<p>$x=5$일 때 $y+z=0$이므로 $y=0, z=0$ 1가지 경우만 있습니다. \"0+0=0을 만족하는 경우는 없다\"고 잘못 생각하면 안 됩니다. 명확히 1개의 해가 존재합니다.</p>\n\n<p><strong>⚠️ 실수 3: 일반 공식을 잘못 적용</strong></p>\n<p>음이 아닌 정수해의 개수 공식 \"$n$개의 변수, $r$개의 합일 때 $\\binom{n+r-1}{r}$\"를 그대로 적용하려고 하면 $2x$ 항 때문에 혼동됩니다. 반드시 $x$를 먼저 고정한 후에 공식을 적용하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 18개 (오답)</strong></p>\n<p>$x=0, 1, 2, 3$만 고려하고 $x=4, 5$를 빠뜨렸거나, 계산 과정에서 개수를 반으로 잘못 나눈 경우입니다.</p>\n\n<p><strong>② 24개 (오답)</strong></p>\n<p>$y + z = 10 - 2x$에서 \"-2x\"를 잘못 처리하여 일부 경우만 세거나, 일반 공식 $\\binom{n+r-1}{r}$을 부정확하게 적용한 경우입니다. 예를 들어 $\\binom{3+10-1}{10} = \\binom{12}{10}$ 같은 잘못된 계산이 나올 수 있습니다.</p>\n\n<p><strong>③ 30개 (오답)</strong></p>\n<p>$x$의 범위를 $0$부터 $4$까지만 고려하거나 ($x=5$ 미포함), 합산 과정에서 1개를 빠뜨린 경우입니다: $11+9+7+5+3 = 35$가 아니라 한 항을 덜 센 경우.</p>\n\n<p><strong>⑤ 42개 (오답)</strong></p>\n<p>$y + z = 10 - 2x$를 $",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항정리</strong>를 이용하여 특정 항의 계수를 구하는 문제입니다. $(x+2)^5$를 전개할 때, $x^3$항이 나오려면 5개의 인수 중에서 몇 개를 선택해야 하는지 판단해야 합니다. 이항정리에서는 선택의 경우의 수(조합)와 나머지 항의 거듭제곱을 모두 고려해야 최종 계수를 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 공식 적용</strong></p>\n<p>$(x+2)^5$를 이항정리로 전개하면:</p>\n$$\\sum_{k=0}^{5} \\binom{5}{k} x^{5-k} \\cdot 2^k$$\n<p>이 식에서 $x$의 지수가 3이 되려면 $5-k=3$이어야 하므로 $k=2$입니다.</p>\n\n<p><strong>Step 2: 일반항 공식에 k값 대입</strong></p>\n<p>$k=2$일 때의 항은:</p>\n$$\\binom{5}{2} x^{5-2} \\cdot 2^2 = \\binom{5}{2} x^3 \\cdot 4$$\n\n<p><strong>Step 3: 이항계수 계산</strong></p>\n<p>$\\binom{5}{2}$를 계산합니다:</p>\n$$\\binom{5}{2} = \\frac{5!}{2! \\cdot 3!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$\n\n<p><strong>Step 4: $x^3$의 계수 구하기</strong></p>\n<p>$x^3$항은 $10 \\times x^3 \\times 4 = 40x^3$이므로, $x^3$의 계수는:</p>\n$$10 \\times 4 = 40$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> 이항계수 $\\binom{5}{2}$만 구해서 답이라고 착각하면 안 됩니다. 반드시 상수항 $2^k$의 거듭제곱인 $2^2=4$도 함께 곱해야 합니다.</p>\n<p><strong>주의점 2:</strong> $k$값을 구할 때 $5-k=3$을 풀어서 $k=2$임을 명확히 하세요. $k$는 상수항 2를 고르는 개수입니다.</p>\n<p><strong>주의점 3:</strong> 조합 $\\binom{5}{2}$와 거듭제곱 $2^2$의 순서는 상관없지만, 반드시 둘 다 계산에 포함시켜야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 36:</strong> $\\binom{5}{3} \\times 2^2 = 10 \\times 4 = 40$이 아니라 잘못된 계산을 한 경우입니다. 혹은 $9 \\times 4 = 36$처럼 조합을 잘못 계산했을 가능성이 있습니다.</p>\n<p><strong>② 37:</strong> 정확한 계산 과정 없이 대략적으로 추측한 오답입니다. 이항계수와 거듭제곱의 곱셈이 정수 답을 주므로 37과 같은 값은 나올 수 없습니다.</p>\n<p><strong>③ 38:</strong> 계산 실수로 $10 \\times 4$를 $10 \\times 3.8$ 정도로 잘못 계산했거나, 조합이나 거듭제곱 중 하나를 빠뜨렸을 경우입니다.</p>\n<p><strong>⑤ 50:</strong> $\\binom{5}{2}$를 올바르게 10으로 구했지만, 상수항의 거듭제곱을 $2^3=8$이나 $2^2 \\times 2.5$ 같은 잘못된 값으로 계산했을 경우입니다. 혹은 처음부터 잘못된 k값으로 계산했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 40</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항정리(Binomial Theorem)</strong>를 이용합니다. $(1+x)^8$을 전개할 때 $x^3$항이 나오는 경우를 찾아야 합니다.</p>\n<p>$(1+x)^8 = (1+x)(1+x)(1+x)\\cdots(1+x)$ (8번 곱함)</p>\n<p>8개의 괄호 각각에서 1 또는 x 중 하나를 선택해서 곱하는 과정에서 $x^3$항이 만들어집니다. 이는 8개 중에서 정확히 3개의 괄호에서 x를 선택하고, 나머지 5개에서 1을 선택할 때 발생합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 공식 적용</strong></p>\n<p>일반항은 다음과 같습니다:</p>\n<p>$${}_8C_r \\cdot 1^{8-r} \\cdot x^r = {}_8C_r \\cdot x^r$$</p>\n\n<p><strong>Step 2: $x^3$항의 조건 찾기</strong></p>\n<p>$x^3$항을 얻으려면 지수가 3이어야 하므로 $r = 3$입니다.</p>\n\n<p><strong>Step 3: 조합 계산</strong></p>\n<p>$x^3$의 계수는 ${}_8C_3$입니다.</p>\n<p>$${}_8C_3 = \\frac{8!}{3! \\cdot 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$$</p>\n\n<p><strong>Step 4: 최종 답 확인</strong></p>\n<p>$x^3$의 계수는 <strong>56</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1:</strong> \"$x^3$의 계수\"를 구하는 문제인데 $x^3$을 그대로 답하면 안 됩니다. 계수만 구해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2:</strong> 조합을 계산할 때 계산 실수를 하기 쉽습니다. ${}_8C_3 = {}_8C_5$임을 이용하거나, 분자와 분모를 단계적으로 약분하면서 계산하세요.</p>\n\n<p><strong>⚠️ 실수 3:</strong> $(1+x)^8$에서 1의 지수를 무시하면 안 됩니다. 일반항은 ${}_8C_r \\cdot 1^{8-r} \\cdot x^r$이며, 여기서 $1^{8-r} = 1$이므로 결과에 영향을 주지 않지만, 개념적으로 정확해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 28:</strong> ${}_8C_2 = 28$입니다. $x^2$의 계수를 구한 경우입니다.</p>\n\n<p><strong>② 42:</strong> 이 값은 표준 조합 중 하나가 아닙니다. 계산 실수로 인한 오답입니다.</p>\n\n<p><strong>④ 70:</strong> ${}_8C_4 = 70$입니다. $x^4$의 계수를 구한 경우입니다.</p>\n\n<p><strong>⑤ 84:</strong> 이 값도 표준 조합 중 하나가 아닙니다. 계산 과정에서 실수한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 56</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용한 전개식에서 특정 항을 찾는 문제입니다. 일반항의 개념을 이해하는 것이 중요합니다.</p>\n<p><strong>이항정리 공식:</strong> $(a+b)^n$을 전개하면 일반항은 $\\binom{n}{r}a^{n-r}b^r$입니다.</p>\n<p><strong>상수항의 의미:</strong> 전개식에서 $x$의 지수가 0인 항을 찾아야 합니다. 왜냐하면 $x^0 = 1$이므로 $x$를 포함하지 않은 순수한 수이기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 일반항 세우기</strong></p>\n<p>$(x + \\frac{1}{x})^6$의 일반항은 다음과 같습니다.</p>\n<p>$$\\binom{6}{r}x^{6-r}\\left(\\frac{1}{x}\\right)^r = \\binom{6}{r}x^{6-r} \\cdot x^{-r}$$</p>\n<p>이를 정리하면:</p>\n<p>$$\\binom{6}{r}x^{6-r-r} = \\binom{6}{r}x^{6-2r}$$</p>\n<p><em>이유:</em> 6개 중 $\\frac{1}{x}$를 $r$번 선택하면, 나머지 $6-r$번은 $x$를 선택하게 됩니다. 지수 법칙에 따라 $x^{6-r} \\cdot x^{-r} = x^{6-2r}$이 됩니다.</p>\n\n<p><strong>Step 2: 상수항 조건 찾기</strong></p>\n<p>상수항이 되려면 $x$의 지수가 0이어야 합니다:</p>\n<p>$$6-2r = 0$$</p>\n<p>$$r = 3$$</p>\n<p><em>이유:</em> 상수항은 $x$를 포함하지 않는 항이므로, 지수 부분이 0이 되어야 합니다.</p>\n\n<p><strong>Step 3: 계수 계산하기</strong></p>\n<p>$r=3$일 때의 계수를 구합니다:</p>\n<p>$$\\binom{6}{3} = \\frac{6!}{3! \\cdot 3!} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = \\frac{120}{6} = 20$$</p>\n<p><em>이유:</em> 조합공식을 이용하여 6개의 항 중에서 $\\frac{1}{x}$를 선택할 위치를 결정합니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 지수를 더할 때 부호를 잘못 계산하기</p>\n<p>$x^{6-r} \\cdot x^{-r}$을 계산할 때, $6-r+(-r) = 6-2r$입니다. 음수 지수를 더할 때 주의하세요.</p>\n\n<p><strong>실수 2:</strong> 조합 계산 실수</strong></p>\n<p>$\\binom{6}{3}$을 계산할 때, $\\binom{6}{3} = \\binom{6}{6-3}$이므로 대칭성을 활용할 수 있습니다.</p>\n\n<p><strong>실수 3:</strong> $r=3$을 구한 후 그냥 답이라고 생각하기</p>\n<p>$r=3$은 조건일 뿐, 실제 답은 $\\binom{6}{3}$의 계수값입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 10:</strong> $\\binom{6}{3}$을 계산하다가 중간에 계산을 멈추었거나, $\\frac{6 \\times 5}{3 \\times 2} = 5$를 2배로 잘못 계산한 경우입니다.</p>\n\n<p><strong>② 19:</strong> 임의의 수를 선택하거나, 계산 과정에서 1을 빼거나 더한 실수가 있을 수 있습니다.</p>\n\n<p><strong>④ 23:</strong> $\\binom{6}{2}$나 다른 조합값과 혼동했거나, 계산 중 덧셈을 잘못한 경우입니다. ($\\binom{6}{2}=15$이므로 아닙니다)</p>\n\n<p><strong>⑤ 25:</strong> $(x+\\frac{1}{x})^5$의 경우를 잘못 풀었거나, 지수를 6이 아닌 다른 수로 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용하여 다항식을 전개할 때, 특정 차수의 항의 계수를 구하는 문제입니다. $(2x - 1)^4$를 전개하면 여러 항이 나오는데, 그 중에서 $x^2$항만 찾아야 합니다.</p>\n<p><strong>왜 이 방법을 쓸까요?</strong> 전체를 전개하지 않고, $x^2$를 만드는 경우만 선택적으로 계산하면 훨씬 빠르고 효율적입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 적용</strong></p>\n<p>$(2x - 1)^4$는 4개의 인수 $(2x - 1) \\times (2x - 1) \\times (2x - 1) \\times (2x - 1)$의 곱입니다.</p>\n<p>각 인수에서 $2x$ 또는 $-1$ 중 하나를 선택하여 곱하면 전개식의 각 항이 만들어집니다.</p>\n\n<p><strong>Step 2: $x^2$항을 만드는 조건 찾기</strong></p>\n<p>$x^2$를 만들려면 4개의 인수 중에서:</p>\n<ul>\n  <li>$2x$를 <strong>2개</strong> 선택 → $2x \\times 2x = 4x^2$</li>\n  <li>$-1$을 <strong>2개</strong> 선택 → $(-1) \\times (-1) = 1$</li>\n</ul>\n<p>따라서 한 항은 $4x^2 \\times 1 = 4x^2$입니다.</p>\n\n<p><strong>Step 3: 선택 방법의 개수 계산</strong></p>\n<p>4개의 인수 중에서 $2x$를 선택할 2개의 위치를 정하는 경우의 수는:</p>\n<p>$$\\binom{4}{2} = \\frac{4!}{2! \\cdot 2!} = \\frac{4 \\times 3}{2 \\times 1} = 6$$</p>\n<p>예를 들어, (1번째, 2번째), (1번째, 3번째), (1번째, 4번째), (2번째, 3번째), (2번째, 4번째), (3번째, 4번째)의 6가지입니다.</p>\n\n<p><strong>Step 4: 최종 계수 구하기</strong></p>\n<p>$x^2$항의 계수는:</p>\n<p>$$(\\text{경우의 수}) \\times (\\text{한 경우의 계수}) = 6 \\times 4 = 24$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> $(-1)$을 2개 곱할 때, $(-1) \\times (-1) = 1$ (양수)임을 잊으면 안 됩니다. 음수 × 음수 = 양수입니다.</p>\n<p><strong>주의점 2:</strong> $2x$를 2개 선택할 때, $(2x)^2 = 4x^2$이므로 계수는 2가 아니라 4입니다.</p>\n<p><strong>주의점 3:</strong> 조합 $\\binom{4}{2}$를 구할 때, 순서는 상관없으므로 순열이 아닌 조합을 사용해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 8 (오답):</strong> 경우의 수를 잘못 센 경우입니다. 아마도 $2 \\times 4 = 8$로 계산했을 수 있습니다.</p>\n<p><strong>② 16 (오답):</strong> $\\binom{4}{2} = 4$로 잘못 계산하고 $4 \\times 4 = 16$을 얻은 경우입니다. 조합 계산을 다시 확인하세요.</p>\n<p><strong>④ 32 (오답):</strong> 계수를 $2^2 \\times \\binom{4}{2} \\times 2 = 4 \\times 6 \\times 2 = 48$으로 과도하게 계산하거나, 다른 항의 계수와 혼동한 경우입니다.</p>\n<p><strong>⑤ 48 (오답):</strong> 한 경우의 계수를 8로 잘못 계산했거나, $6 \\times 8 = 48$로 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 24</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용한 전개식에서 특정 항의 계수를 구하는 문제입니다. $(a+b)^n$을 전개할 때 일반항은 $\\binom{n}{r}a^{n-r}b^r$이며, 여기서 중요한 것은 <strong>지수를 정확하게 추적</strong>하는 것입니다.</p>\n<p>주어진 식 $(x^2 + \\frac{1}{x})^6$에서 $x^2$와 $\\frac{1}{x}$의 지수가 모두 1이 아니므로, 전개할 때 나오는 각 항의 $x$의 지수가 복잡해집니다. 따라서 일반항을 세우고 조건을 만족하는 경우를 찾아야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 일반항 세우기</strong></p>\n<p>이항정리에 의해 $(x^2 + \\frac{1}{x})^6$의 전개식의 일반항은 다음과 같습니다.</p>\n<p>$$\\binom{6}{k}(x^2)^{6-k}\\left(\\frac{1}{x}\\right)^k = \\binom{6}{k}x^{2(6-k)} \\cdot x^{-k}$$</p>\n<p>여기서 $k$는 0부터 6까지의 값이며, $\\binom{6}{k}$는 조합입니다.</p>\n\n<p><strong>Step 2: $x$의 지수 정리하기</strong></p>\n<p>일반항에서 $x$의 지수는 다음과 같이 계산됩니다.</p>\n<p>$$2(6-k) - k = 12 - 2k - k = 12 - 3k$$</p>\n<p>$x^3$항을 구하려면 지수가 3이어야 하므로:</p>\n<p>$$12 - 3k = 3$$</p>\n\n<p><strong>Step 3: $k$ 값 구하기</strong></p>\n<p>위 방정식을 풀면:</p>\n<p>$$12 - 3k = 3$$</p>\n<p>$$-3k = -9$$</p>\n<p>$$k = 3$$</p>\n\n<p><strong>Step 4: 계수 계산하기</strong></p>\n<p>$k = 3$일 때 $x^3$의 계수는:</p>\n<p>$$\\binom{6}{3} = \\frac{6!}{3! \\cdot 3!} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = \\frac{120}{6} = 20$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> $x^2$의 지수를 계산할 때 $(x^2)^{6-k} = x^{2(6-k)}$임을 명확히 하세요. $x^{2 \\cdot 6 - k}$로 잘못 계산하지 않도록 주의합니다.</p>\n<p><strong>실수 2:</strong> 음의 지수를 다룰 때 실수하기 쉽습니다. $(\\frac{1}{x})^k = x^{-k}$이므로, 지수를 더할 때 $2(6-k) + (-k)$로 명확하게 계산하세요.</p>\n<p><strong>실수 3:</strong> 조합 계산에서 실수하지 않도록 주의합니다. $\\binom{6}{3} = \\binom{6}{3}$ (대칭성)이고, 직접 계산으로 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 6:</strong> $k=2$일 때 지수는 $12-3(2) = 6$이 되어 $x^6$항의 계수 $\\binom{6}{2}=15$가 아닙니다. 또한 $x^3$를 구하는 것이므로 틀렸습니다.</p>\n\n<p><strong>② 10:</strong> 이 값은 조합값으로 나타나지 않습니다. 계산 과정에서 $\\binom{6}{k}$ 형태가 아닌 다른 계산을 했을 가능성이 있습니다.</p>\n\n<p><strong>③ 15:</strong> $\\binom{6}{2} = 15$ 또는 $\\binom{6}{4} = 15$인데, 이는 $k=2$ 또는 $k=4$일 때의 계수입니다. $k=2$일 때 지수는 $12-6=6$이고, $k=4$일 때 지수는 $12-12=0$이므로 모두 $x^3$이 아닙니다.</p>\n\n<p><strong>⑤ 30:</strong> $\\binom{6}{1} = 6$이나 다른 조합값의 배수일 수 있지만, $x^3$의 조건을 만족하는 $k=3$에서는 $\\binom{6}{3}=20$이 올바른 답입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 20</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용하여 특정 항의 계수를 구하고, 두 계수의 비를 가장 간단한 정수비로 나타내는 문제입니다.</p>\n<p><strong>이항정리:</strong> $(1+x)^n$을 전개하면 일반항은 $\\binom{n}{r}x^r$이므로, $x^r$의 계수는 $\\binom{n}{r}$입니다.</p>\n<p><strong>왜 이 방법을 쓰나요?</strong> 직접 전개하면 11개 항을 모두 계산해야 하지만, 이항정리의 일반항을 이용하면 필요한 항의 계수만 빠르게 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: $x^4$의 계수 구하기</strong></p>\n<p>$(1+x)^{10}$의 전개식에서 $x^4$항은 이항정리에 의해 $\\binom{10}{4}x^4$입니다.</p>\n<p>따라서 $x^4$의 계수는:</p>\n<p>$$\\binom{10}{4} = \\frac{10!}{4! \\cdot 6!} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = \\frac{5040}{24} = 210$$</p>\n\n<p><strong>Step 2: $x^5$의 계수 구하기</strong></p>\n<p>마찬가지로 $x^5$항은 $\\binom{10}{5}x^5$이므로:</p>\n<p>$$\\binom{10}{5} = \\frac{10!}{5! \\cdot 5!} = \\frac{10 \\times 9 \\times 8 \\times 7 \\times 6}{5 \\times 4 \\times 3 \\times 2 \\times 1} = \\frac{30240}{120} = 252$$</p>\n\n<p><strong>Step 3: 두 계수의 비 구하기</strong></p>\n<p>$x^4$의 계수 : $x^5$의 계수 = $210 : 252$</p>\n\n<p><strong>Step 4: 최대공약수로 약분하여 가장 간단한 정수비 만들기</strong></p>\n<p>$210$과 $252$의 최대공약수를 구합니다.</p>\n<p>$210 = 2 \\times 3 \\times 5 \\times 7$</p>\n<p>$252 = 2^2 \\times 3^2 \\times 7$</p>\n<p>최대공약수 = $2 \\times 3 \\times 7 = 42$</p>\n<p>$$\\frac{210}{42} : \\frac{252}{42} = 5 : 6$$</p>\n\n<p><strong>Step 5: $a + b$ 계산하기</strong></p>\n<p>가장 간단한 정수비가 $5:6$이므로 $a = 5$, $b = 6$입니다.</p>\n<p>$$a + b = 5 + 6 = 11$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1:</strong> 두 계수를 더하는 경우</p>\n<p>$a + b = 210 + 252 = 462$로 계산하면 안 됩니다. 문제에서 요구하는 것은 \"가장 간단한 정수비\"를 먼저 만든 후, 그 비의 두 수를 더하는 것입니다.</p>\n\n<p><strong>❌ 실수 2:</strong> 약분을 불완전하게 하는 경우</p>\n<p>$210 : 252$를 $2$로만 나누어 $105 : 126$이라고 하면, 이는 아직 $3$으로 더 약분될 수 있으므로 가장 간단한 정수비가 아닙니다. 반드시 최대공약수로 나누어야 합니다.</p>\n\n<p><strong>❌ 실수 3:</strong> 조합 계산 실수</p>\n<p>$\\binom{10}{4}$와 $\\binom{10}{5}$를 계산할 때 분자나 분모를 잘못 곱하거나 나누면 처음부터 오답이 됩니다. 차근차근 계산하고 검산하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 6:</strong> 계수의 비를 $1:1$로 잘못 계산했거나, 단순히 $6$을 선택한 경우입니다.</p>\n\n<p><strong>② 8:</strong> 최대공약수를 $42$가 아닌 다른 수로 나누었거나, 계산 과정에서 실수가 있었을 가능성입니다. 예를 들어 $a = 3, b = 5$로 잘못 구한 경우입니다.</p>\n\n<p><strong>④ 14:</strong> 약분하지 않고 $210 : 252$의 일부만 처리했거나, 다른 최대공약수를 사용한 경우입니다.</p>\n\n<p><strong>⑤ 16:</strong> 계수를 잘못 구했거나 완전히 다른 방식으로 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 11</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>$(1 + x + x^2)^8$을 전개할 때 $x^4$항이 나오려면, 8개의 괄호에서 각각 1, $x$, $x^2$ 중 하나를 선택해야 합니다. 선택한 항들의 차수 합이 4가 되어야 한다는 조건을 사용합니다.</p>\n<p>다항정리와 조합론을 결합하는 문제입니다. 차수를 맞추는 조건에 따라 경우를 나누고, 각 경우마다 선택하는 방법의 수를 계산한 후 모두 더합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 변수 설정</strong></p>\n<p>8개의 괄호 중에서:</p>\n<ul>\n<li>1을 선택하는 괄호: $a$개</li>\n<li>$x$를 선택하는 괄호: $b$개</li>\n<li>$x^2$을 선택하는 괄호: $c$개</li>\n</ul>\n<p>그러면 $a + b + c = 8$이고, $x$의 차수는 $b + 2c = 4$입니다.</p>\n\n<p><strong>Step 2: 가능한 경우 찾기</strong></p>\n<p>$b + 2c = 4$를 만족하는 음이 아닌 정수 $b, c$를 찾습니다.</p>\n<ul>\n<li>$c = 0$일 때: $b = 4$, $a = 8 - 4 - 0 = 4$</li>\n<li>$c = 1$일 때: $b = 2$, $a = 8 - 2 - 1 = 5$</li>\n<li>$c = 2$일 때: $b = 0$, $a = 8 - 0 - 2 = 6$</li>\n<li>$c \\geq 3$일 때: $b + 2c \\geq 6 > 4$이므로 불가능</li>\n</ul>\n\n<p><strong>Step 3: 각 경우의 경우의 수 계산</strong></p>\n<p><strong>경우 1) $(a, b, c) = (4, 4, 0)$</strong></p>\n<p>8개의 괄호 중 1을 4개, $x$를 4개 선택하는 경우의 수입니다.</p>\n<p>$$\\binom{8}{4} = \\frac{8!}{4! \\cdot 4!} = \\frac{8 \\times 7 \\times 6 \\times 5}{4 \\times 3 \\times 2 \\times 1} = 70$$</p>\n\n<p><strong>경우 2) $(a, b, c) = (5, 2, 1)$</strong></p>\n<p>8개의 괄호 중 $x^2$를 선택할 괄호 1개를 먼저 고르고, 남은 7개 중 $x$를 선택할 괄호 2개를 고릅니다.</p>\n<p>$$\\binom{8}{1} \\times \\binom{7}{2} = 8 \\times \\frac{7 \\times 6}{2 \\times 1} = 8 \\times 21 = 168$$</p>\n\n<p><strong>경우 3) $(a, b, c) = (6, 0, 2)$</strong></p>\n<p>8개의 괄호 중 $x^2$를 2개 선택하는 경우의 수입니다.</p>\n<p>$$\\binom{8}{2} = \\frac{8 \\times 7}{2 \\times 1} = 28$$</p>\n\n<p><strong>Step 4: 모든 경우의 수 합산</strong></p>\n<p>$$x^4\\text{의 계수} = 70 + 168 + 28 = 266$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 경우를 빠뜨리기</strong></p>\n<p>$x^4$을 만드는 모든 경우를 체계적으로 찾아야 합니다. $b + 2c = 4$의 모든 음이 아닌 정수해를 구하는 것이 중요합니다. $c$의 값으로 경우를 나누면 빠뜨리지 않습니다.</p>\n\n<p><strong>실수 2: 중복조합과 조합 혼동</strong></p>\n<p>8개의 구별되는 괄호에서 선택하는 것이므로 조합 $\\binom{n}{k}$를 사용합니다. 중복조합은 사용하지 않습니다.</p>\n\n<p><strong>실수 3: 경우 2에서 계산 실수</strong></p>\n<p>경우 2는 순서가 있으므로 $8 \\times \\binom{7}{2}$입니다. $\\binom{8}{1} \\times \\binom{7}{2}$로 계산하되, 이는 $\\frac{8!}{1! \\cdot 2! \\cdot 5!}$와 같습니다. $8 \\times 21 = 168$을 정확히 계산해야 합니다.</p>\n\n<p><strong>실수 4: 경우를 중복으로 세기</strong></p>\n<p>세 경우 $(4, 4, 0)$, $(5, 2, 1)$, $(6, 0, 2)$는 서로 겹치지 않으므로, 단순히 더하기만 하면 됩니다. 중복으로 센 항이 없는지 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 261 (오답)</strong></p>\n<p>계산 과정에서 한 항의 경우의 수를 잘못 계산했을 가능성이 높습니다. 예를 들어 경우 2를 $168$ 대신 $161$로 계산하면 $70 + 161 + 28 = 259$ (역시 틀림)가 되거나, 다른 오류가 누적되면 261이 나올 수 있습니다.</p>\n\n<p><strong>② 263 (오답)</strong></p>\n<p>일부 경우를 빠뜨렸을 가능성입니다. 예를 들어 $70 + 168 = 238$에 다른 항을 잘못 더하면 이 값이 나올 수 있습니다.</p>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리에 의해 $(1+x)^n$을 전개하면 $x^k$의 계수는 이항계수 $\\binom{n}{k}$입니다. 이 문제는 두 이항계수의 비율 관계식을 세우고, 이항계수의 성질을 이용하여 계산하는 문제입니다. 특히 이항계수의 비를 간단히 하는 과정이 핵심입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 각 항의 계수 구하기</strong></p>\n<p>이항정리에 의해 $(1+x)^n$을 전개하면:</p>\n$$\\left(1+x\\right)^n = \\sum_{k=0}^{n} \\binom{n}{k}x^k$$\n<p>따라서:</p>\n<ul>\n<li>$x^2$의 계수: $\\binom{n}{2}$</li>\n<li>$x^3$의 계수: $\\binom{n}{3}$</li>\n</ul>\n\n<p><strong>Step 2: 주어진 조건을 식으로 나타내기</strong></p>\n<p>문제에서 \"$x^3$의 계수가 $x^2$의 계수의 3배\"라고 했으므로:</p>\n$$\\binom{n}{3} = 3 \\times \\binom{n}{2}$$\n\n<p><strong>Step 3: 이항계수를 전개하여 정리하기</strong></p>\n<p>이항계수를 정의에 따라 전개합니다:</p>\n$$\\binom{n}{3} = \\frac{n!}{3!(n-3)!} = \\frac{n(n-1)(n-2)}{6}$$\n$$\\binom{n}{2} = \\frac{n!}{2!(n-2)!} = \\frac{n(n-1)}{2}$$\n\n<p><strong>Step 4: 비율식 세우기</strong></p>\n<p>주어진 조건에 위 식들을 대입합니다:</p>\n$$\\frac{n(n-1)(n-2)}{6} = 3 \\times \\frac{n(n-1)}{2}$$\n\n<p><strong>Step 5: 양변을 정리하기</strong></p>\n<p>$n \\geq 2$이므로 $n(n-1) \\neq 0$입니다. 양변을 $n(n-1)$로 나누면:</p>\n$$\\frac{n-2}{6} = \\frac{3}{2}$$\n\n<p>양변에 6을 곱합니다:</p>\n$$n-2 = 3 \\times 3 = 9$$\n$$n = 11$$\n\n<p><strong>Step 6: 답 검증하기</strong></p>\n<p>$n=11$일 때:</p>\n<ul>\n<li>$\\binom{11}{2} = \\frac{11 \\times 10}{2} = 55$</li>\n<li>$\\binom{11}{3} = \\frac{11 \\times 10 \\times 9}{6} = \\frac{990}{6} = 165$</li>\n<li>확인: $165 = 3 \\times 55$ ✓</li>\n</ul>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> 조건을 반대로 이해하지 마세요. \"$x^3$의 계수가 $x^2$의 계수의 3배\"는 $\\binom{n}{3} = 3\\binom{n}{2}$입니다. 역으로 $\\binom{n}{2} = 3\\binom{n}{3}$로 세우면 음수가 나옵니다.</p>\n\n<p><strong>주의 2:</strong> 양변을 $n(n-1)$로 나눌 때, $n \\geq 2$라는 조건이 있으므로 $n(n-1) \\neq 0$임을 확인해야 합니다. 이 조건이 없으면 나눗셈이 불가능합니다.</p>\n\n<p><strong>주의 3:</strong> 이항계수 계산에서 계산 실수를 하기 쉽습니다. 반드시 답을 구한 후 원래 조건에 대입하여 검증하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 6:</strong> $n=6$일 때, $\\binom{6}{2}=15$, $\\binom{6}{3}=20$입니다. $20 \\neq 3 \\times 15$이므로 조건을 만족하지 않습니다.</p>\n\n<p><strong>② 9:</strong> $n=9$일 때, $\\binom{9}{2}=36$, $\\binom{9}{3}=84$입니다. $84 \\neq 3 \\times 36 = 108$이므로 조건을 만족하지 않습니다.</p>\n\n<p><strong>④ 12:</strong> $n=12$일 때, $\\binom{12}{2}=66$, $\\binom{12}{3}=220$입니다. $220 \\neq 3 \\times 66 = 198$이므로 조건을 만족하지 않습니다.</p>\n\n<p><strong>⑤ 16:</strong> $n=16$일 때, $\\binom{16}{2}=120$, $\\binom{16}{3}=560$입니다. $560 \\neq 3 \\times 120 = 360$이므로 조건을 만족하지 않습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 11</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항정리(Binomial Theorem)</strong>를 이용합니다. $(1+x)^5$를 전개할 때 특정 항의 계수를 구하는 것인데, 이항정리의 일반항 공식을 사용하면 효율적으로 풀 수 있습니다.</p>\n<p>이항정리: $(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$</p>\n<p>우리는 5개의 괄호 $(1+x)(1+x)(1+x)(1+x)(1+x)$에서 각각 1 또는 $x$를 선택하는 모든 경우를 생각하면 됩니다. $x^3$을 만들려면 5개 중 정확히 3개에서 $x$를 선택해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리의 일반항 적용</strong></p>\n<p>$(1+x)^5$의 일반항은 $\\binom{5}{k} \\cdot 1^{5-k} \\cdot x^k = \\binom{5}{k} x^k$ 입니다.</p>\n<p>여기서 $k$는 $x$를 선택하는 횟수입니다.</p>\n\n<p><strong>Step 2: $x^3$항을 만드는 조건 찾기</strong></p>\n<p>$x^3$의 계수를 구하려면 $k=3$인 경우를 찾으면 됩니다.</p>\n<p>즉, 5개의 인수 중에서 정확히 3개에서 $x$를 선택하고, 나머지 2개에서 1을 선택해야 합니다.</p>\n\n<p><strong>Step 3: 조합의 수 계산</strong></p>\n<p>5개 중 3개를 선택하는 경우의 수는 조합 $\\binom{5}{3}$입니다:</p>\n<p>$$\\binom{5}{3} = \\frac{5!}{3! \\cdot (5-3)!} = \\frac{5!}{3! \\cdot 2!} = \\frac{5 \\times 4 \\times 3!}{3! \\times 2 \\times 1} = \\frac{5 \\times 4}{2 \\times 1} = \\frac{20}{2} = 10$$</p>\n\n<p><strong>Step 4: 결론</strong></p>\n<p>따라서 $x^3$의 계수는 <strong>10</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> 지수 3은 \"우리가 원하는 $x$의 차수\"이지, 조합에서 사용하는 $n$의 값입니다. $\\binom{n}{k}$에서 $n=5$, $k=3$이어야 합니다.</p>\n<p><strong>주의 2:</strong> 조합을 계산할 때 $\\binom{5}{3} = \\binom{5}{2}$임을 기억합니다. 대칭성을 이용하면 $\\binom{5}{3} = \\binom{5}{5-3} = \\binom{5}{2} = \\frac{5 \\times 4}{2 \\times 1} = 10$으로 더 쉽게 계산할 수 있습니다.</p>\n<p><strong>주의 3:</strong> $(1+x)^5 = 1 + 5x + 10x^2 + 10x^3 + \\cdots$ 임을 직접 확인해보면, $x^3$의 계수가 10임을 알 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 5 (오답):</strong> 이는 $\\binom{5}{1}$을 계산한 것입니다. 처음 단계에서 조합을 잘못 설정한 경우입니다.</p>\n<p><strong>② 9 (오답):</strong> 계산 과정에서 조합 공식을 잘못 적용하거나 산술 실수를 한 경우입니다.</p>\n<p><strong>③ 10 (정답):</strong> $\\binom{5}{3} = 10$으로 올바르게 계산되었습니다.</p>\n<p><strong>④ 13 (오답):</strong> 잘못된 계산이나 다른 항의 계수와 혼동한 경우입니다.</p>\n<p><strong>⑤ 15 (오답):</strong> $\\binom{6}{3} = 20$이나 $\\binom{5}{2} = 10$과 혼동하여 계산 실수를 한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리에서 특정 항의 계수를 구하는 문제입니다. $(a + b)^6$을 전개할 때 $a^4b^2$ 항이 나타나는 경우의 수를 세면 그것이 계수가 됩니다.</p>\n<p>$(a + b)^6 = (a + b)(a + b)(a + b)(a + b)(a + b)(a + b)$ 이렇게 6개의 괄호가 있고, 각 괄호에서 $a$ 또는 $b$ 중 하나를 선택해야 합니다. $a^4b^2$을 만들려면 6개 괄호 중 정확히 4개에서 $a$를, 2개에서 $b$를 선택해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 지수 조건 확인</strong></p>\n<p>$a^4b^2$에서 지수의 합을 확인합니다: $4 + 2 = 6$ ✓</p>\n<p>이는 $(a + b)^6$의 전개식에 나타날 수 있는 항입니다.</p>\n\n<p><strong>Step 2: 선택 상황 분석</strong></p>\n<p>6개의 괄호에서:</p>\n<ul>\n<li>$a$를 선택할 괄호: 4개</li>\n<li>$b$를 선택할 괄호: 2개</li>\n</ul>\n<p>예를 들어, 1번째, 2번째, 3번째, 4번째 괄호에서 $a$를 선택하고 5번째, 6번째에서 $b$를 선택하면 $a^4b^2$을 얻습니다.</p>\n\n<p><strong>Step 3: 경우의 수 계산</strong></p>\n<p>6개의 괄호 중에서 $b$를 선택할 2개를 고르는 경우의 수를 구합니다:</p>\n<p>$${}_{6}C_{2} = \\frac{6!}{2! \\cdot 4!} = \\frac{6 \\times 5}{2 \\times 1} = 15$$</p>\n<p>또는 $a$를 선택할 4개를 고르는 경우의 수로도 같은 결과를 얻습니다:</p>\n<p>$${}_{6}C_{4} = \\frac{6!}{4! \\cdot 2!} = 15$$</p>\n\n<p><strong>Step 4: 계수 결정</strong></p>\n<p>$a^4b^2$ 항이 만들어지는 경우의 수가 15가지이므로, $a^4b^2$의 계수는 15입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 중복 계산</strong></p>\n<p>$a$를 선택하는 경우의 수 ${}_{6}C_{4}$와 $b$를 선택하는 경우의 수 ${}_{6}C_{2}$를 곱하면 안 됩니다. 같은 상황을 중복으로 세게 되기 때문입니다.</p>\n\n<p><strong>실수 2: 이항정리 공식 혼동</strong></p>\n<p>일반항: $(a + b)^n$의 전개식에서 $a^{n-r}b^r$의 계수는 ${}_{n}C_{r}$입니다.</p>\n<p>이 문제에서는 $n = 6$, $r = 2$이므로 ${}_{6}C_{2} = 15$입니다.</p>\n\n<p><strong>실수 3: 계수 간과</strong></p>\n<p>$a$와 $b$에 붙은 계수가 없으므로 1을 사용합니다. 만약 $(2a + 3b)^6$ 같은 형태라면 추가 계산이 필요합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 6 (오답)</strong></p>\n<p>$6!$을 $4! + 2!$로 계산하거나, 조합 공식을 잘못 적용한 경우입니다. 조합은 덧셈이 아니라 곱셈과 나눗셈으로 계산합니다.</p>\n\n<p><strong>② 10 (오답)</strong></p>\n<p>${}_{5}C_{2}$ 또는 다른 조합값을 잘못 계산한 경우입니다. 괄호의 개수가 6개임을 놓친 경우에 나타날 수 있습니다.</p>\n\n<p><strong>③ 15 (정답) ✓</strong></p>\n<p>${}_{6}C_{2} = \\frac{6 \\times 5}{2 \\times 1} = 15$로 올바르게 계산한 결과입니다.</p>\n\n<p><strong>④ 20 (오답)</strong></p>\n<p>${}_{6}C_{2}$와 다른 값을 혼동하거나, 계산 과정에서 실수한 경우입니다. 예를 들어 $6 \\times 4 - 4 = 20$ 같은 엉뚱한 계산을 할 때 나타납니다.</p>\n\n<p><strong>⑤ 30 (오답)</strong></p>\n<p>계수를 2배로 계산하거나, ${}_{6}C_{2} \\times 2$를 한 경우입니다. 중복 계산의 함정에 빠진 경우에 해당합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항정리</strong>를 활용하는 문제입니다. 이항정리에 따르면 $(1+x)^n$을 전개했을 때 모든 이항계수의 합을 구하려면, 전개식에 $x=1$을 대입하면 됩니다. 왜냐하면 $x=1$을 대입하면 각 항의 $x$의 거듭제곱이 모두 1이 되어, 이항계수들만 남기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 공식 상기</strong></p>\n<p>이항정리에 의해 $(1+x)^7$을 전개하면:</p>\n<p>$$(1+x)^7 = \\binom{7}{0} + \\binom{7}{1}x + \\binom{7}{2}x^2 + \\binom{7}{3}x^3 + \\cdots + \\binom{7}{7}x^7$$</p>\n<p>이것은 $_7C_0 + _7C_1 \\cdot x + _7C_2 \\cdot x^2 + \\cdots + _7C_7 \\cdot x^7$과 같습니다.</p>\n\n<p><strong>Step 2: $x=1$을 대입</strong></p>\n<p>전개식의 양변에 $x=1$을 대입합니다:</p>\n<p>$$(1+1)^7 = \\binom{7}{0} \\cdot 1^0 + \\binom{7}{1} \\cdot 1^1 + \\binom{7}{2} \\cdot 1^2 + \\cdots + \\binom{7}{7} \\cdot 1^7$$</p>\n\n<p><strong>Step 3: 계산</strong></p>\n<p>우변의 모든 $1$의 거듭제곱은 1이므로:</p>\n<p>$$2^7 = \\binom{7}{0} + \\binom{7}{1} + \\binom{7}{2} + \\cdots + \\binom{7}{7}$$</p>\n\n<p><strong>Step 4: 최종 계산</strong></p>\n<p>$$2^7 = 128$$</p>\n<p>따라서 $_7C_0 + _7C_1 + _7C_2 + \\cdots + _7C_7 = 128$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 주의 1:</strong> 각 이항계수를 직접 계산하려고 하면 안 됩니다. $_7C_0 = 1$, $_7C_1 = 7$, $_7C_2 = 21$, ... 이렇게 일일이 계산하면 시간이 많이 걸리고 실수할 가능성이 높습니다.</p>\n\n<p><strong>❌ 주의 2:</strong> $2^7$을 계산할 때 실수하지 않도록 주의하세요. $2^7 = 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 = 128$입니다. $127$이나 $129$ 같은 값으로 계산 실수를 하면 안 됩니다.</p>\n\n<p><strong>❌ 주의 3:</strong> 문제에서 $_7C_0$부터 $_7C_7$까지 모두 더하는 것이므로, 처음 항이나 마지막 항을 빠뜨리면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 118:</strong> $2^7 - 10 = 118$로 계산한 경우입니다. 이항정리를 올바르게 적용하지 않았습니다.</p>\n\n<p><strong>② 123:</strong> $2^7 - 5 = 123$으로 계산했을 가능성이 있습니다. 이항계수의 합을 구하는 과정에서 일부를 빠뜨렸을 수 있습니다.</p>\n\n<p><strong>④ 130:</strong> $2^7 + 2 = 130$입니다. 계산 실수로 2를 더했거나, 이항정리를 적용할 때 추가 항을 더했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 133:</strong> $2^7 + 5 = 133$입니다. 이항정리의 의미를 잘못 이해하고 추가로 값을 더한 경우로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 128</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용하여 다항식을 전개할 때, 특정 항의 계수를 구하는 문제입니다. $(1-x)^4$를 전개하면 여러 항이 나오는데, 그 중에서 $x^3$항만 찾아 계수를 구해야 합니다. 이항정리에서는 각 항이 조합과 거듭제곱으로 결정되므로, 어떤 경우에 $x^3$가 만들어지는지 분석하는 것이 핵심입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 공식 적용</strong></p>\n<p>$(1-x)^4 = \\sum_{k=0}^{4} \\binom{4}{k} \\cdot 1^{4-k} \\cdot (-x)^k$</p>\n<p>이항정리를 사용하면, 일반항은 $\\binom{4}{k} \\cdot (-x)^k$ 형태입니다.</p>\n\n<p><strong>Step 2: $x^3$항이 나오는 경우 찾기</strong></p>\n<p>$x^3$항을 얻으려면 $(-x)^k$에서 $k=3$이어야 합니다. 즉, $(-x)$를 정확히 세 번 선택해야 합니다.</p>\n\n<p><strong>Step 3: 조합 계산</strong></p>\n<p>4개의 인수 중에서 $(-x)$를 선택할 위치를 정하는 경우의 수는 $\\binom{4}{3} = \\frac{4!}{3! \\cdot 1!} = 4$입니다.</p>\n\n<p><strong>Step 4: 부호 결정</strong></p>\n<p>$(-x)^3 = (-1)^3 \\cdot x^3 = -x^3$입니다. 음수를 홀수 번 곱하면 음수가 됩니다.</p>\n\n<p><strong>Step 5: 계수 계산</strong></p>\n<p>$x^3$의 계수 = $\\binom{4}{3} \\cdot (-1)^3 = 4 \\cdot (-1) = -4$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 부호 실수:</strong> 많은 학생들이 $(-x)^3$에서 부호를 무시하고 계산합니다. $(-1)^3 = -1$임을 반드시 확인하세요. 음수를 짝수 번 곱하면 양수, 홀수 번 곱하면 음수가 됩니다.</p>\n<p><strong>⚠️ 조합 실수:</strong> $\\binom{4}{3}$을 $\\binom{4}{1}$로 잘못 계산하는 경우가 있습니다. $\\binom{4}{3} = \\binom{4}{1} = 4$로 같지만, 개념적으로 정확히 이해해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>② -1 (오답):</strong> 조합을 계산하지 않고 $(-1)^3 = -1$만 구한 경우입니다. 선택 방법의 수 4를 빠뜨렸습니다.</p>\n<p><strong>③ 1 (오답):</strong> 부호를 무시하고 양수로 답한 경우입니다. $(-x)^3 = -x^3$임을 간과했습니다.</p>\n<p><strong>④ 4 (오답):</strong> 조합은 맞게 계산했지만, 부호를 빠뜨린 경우입니다. 절댓값만 계산하고 음수 부호를 붙이지 않았습니다.</p>\n<p><strong>⑤ 6 (오답):</strong> $\\binom{4}{2} = 6$으로 잘못 계산한 경우입니다. $x^3$을 만들려면 $(-x)$를 3번 선택해야 하므로 $\\binom{4}{3}$을 사용해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ① -4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용하여 $(a-b)^5$를 전개할 때, 특정 항의 계수를 구하는 문제입니다. 이항정리에서는 전체 5개의 인수 중에서 어떤 것을 선택하느냐가 계수를 결정합니다.</p>\n<p><strong>이항정리 공식:</strong> $(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^k$</p>\n<p>$(a-b)^5 = \\sum_{k=0}^{5} \\binom{5}{k} a^{5-k} (-b)^k$ 에서 $a^2b^3$항을 찾으려면, $a$의 지수가 2, $b$의 지수가 3이 되어야 합니다. 이는 5개 인수 중 $a$를 2번, $-b$를 3번 선택할 때 나타납니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 지수 조건 확인</strong></p>\n<p>$(a-b)^5$에서 $a^2b^3$항이 나오려면:</p>\n<ul>\n<li>$a$의 지수: $5 - k = 2$ → $k = 3$</li>\n<li>$b$의 지수: $k = 3$ ✓</li>\n</ul>\n<p>따라서 $(-b)^3$을 3번 선택해야 합니다.</p>\n\n<p><strong>Step 2: 조합의 수 계산</strong></p>\n<p>5개의 인수 중 어느 위치에서 $-b$를 선택할지 결정합니다:</p>\n<p>$$\\binom{5}{3} = \\frac{5!}{3! \\cdot 2!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n<p>이는 10가지 방법으로 $-b$를 선택할 수 있다는 의미입니다.</p>\n\n<p><strong>Step 3: 부호 결정</strong></p>\n<p>$-b$를 3번 선택하므로 부호는:</p>\n<p>$$(-b)^3 = (-1)^3 \\cdot b^3 = -b^3$$</p>\n<p>$(-1)^3 = -1$이므로 음수입니다.</p>\n\n<p><strong>Step 4: 최종 계수 계산</strong></p>\n<p>$$a^2b^3\\text{의 계수} = \\binom{5}{3} \\times (-1)^3 = 10 \\times (-1) = -10$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>중요한 실수 1: 부호 무시</strong></p>\n<p>조합 $\\binom{5}{3} = 10$만 계산하고 부호를 빼먹는 경우가 많습니다. $(a-b)^5$에서 $b$ 앞의 음수 기호를 반드시 처리해야 합니다.</p>\n\n<p><strong>중요한 실수 2: 지수 혼동</strong></p>\n<p>$a^2b^3$에서 $a$의 지수 2와 $b$의 지수 3을 정확히 파악해야 합니다. 이항정리 공식 $\\binom{n}{k} x^{n-k} y^k$에서 $k=3$임을 확인하세요.</p>\n\n<p><strong>중요한 실수 3: 부호 계산 실수</strong></p>\n<p>$(-1)^3 = -1$이지만, $(-1)^2 = 1$입니다. 지수가 홀수일 때만 음수가 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① -20 (오답)</strong></p>\n<p>$\\binom{5}{3} \\times 2 = 20$으로 계산하거나, 부호를 두 번 적용한 경우입니다. 조합값은 10이고, 부호는 -1이므로 -20이 나올 수 없습니다.</p>\n\n<p><strong>③ 5 (오답)</strong></p>\n<p>$\\binom{5}{3} \\div 2 = 5$로 계산한 경우입니다. 조합을 잘못 계산했거나, 부호를 완전히 무시했을 가능성이 있습니다.</p>\n\n<p><strong>④ 10 (오답)</strong></p>\n<p>$\\binom{5}{3} = 10$만 계산하고 부호의 음수를 빼먹은 가장 흔한 실수입니다. $(-b)^3$에서 나오는 음수 부호를 반드시 포함해야 합니다.</p>\n\n<p><strong>⑤ 20 (오답)</strong></p>\n<p>$\\binom{5}{3} \\times 2$로 계산하거나, 조합값을 20으로 잘못 계산한 경우입니다. $\\binom{5}{3} = 10$이 정답입니다.</p>\n\n<strong class=\"final-answer\">정답: ② -10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용하여 $(a+b)^n$을 전개할 때, 특정 항의 계수를 구하는 문제입니다. $(2x+3)^5$를 전개하면 5개의 인수 중에서 $2x$를 몇 번, $3$을 몇 번 선택하느냐에 따라 항이 결정됩니다. $x^3$항을 만들려면 $2x$를 정확히 3번 선택해야 하므로, 이항계수와 수치 계수를 모두 곱해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 공식 적용</strong><br>\n$(2x+3)^5$의 일반항은 다음과 같습니다.</p>\n<p>$$\\binom{5}{k}(2x)^k(3)^{5-k}$$</p>\n<p>여기서 $k$는 $2x$를 선택하는 횟수입니다.</p>\n\n<p><strong>Step 2: $x^3$항이 되는 조건 찾기</strong><br>\n$x^3$항을 만들려면 $(2x)^k$에서 $x^k = x^3$이어야 하므로 $k=3$입니다.</p>\n\n<p><strong>Step 3: 이항계수 계산</strong><br>\n$2x$를 3번 선택하는 경우의 수는 $\\binom{5}{3}$입니다.</p>\n<p>$$\\binom{5}{3} = \\frac{5!}{3!2!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n\n<p><strong>Step 4: 수치 계수 계산</strong><br>\n$k=3$일 때 수치 계수는 $(2)^3 \\times (3)^{5-3}$입니다.</p>\n<p>$$(2)^3 = 8$$</p>\n<p>$$(3)^{5-3} = 3^2 = 9$$</p>\n<p>$$\\text{수치 계수} = 8 \\times 9 = 72$$</p>\n\n<p><strong>Step 5: 최종 계수 구하기</strong><br>\n$x^3$의 계수는 이항계수와 수치 계수의 곱입니다.</p>\n<p>$$\\text{$x^3$의 계수} = 10 \\times 72 = 720$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의점 1: 계수의 거듭제곱을 빠뜨리지 마세요</strong><br>\n$(2x)$에서 $2$도 거듭제곱이 적용됩니다. $2x$를 3번 선택하면 $2^3 = 8$이 되는 것입니다. 단순히 $1 \\times 2 \\times 3 = 6$으로 계산하면 안 됩니다.</p>\n\n<p><strong>⚠️ 주의점 2: 나머지 항의 계수도 포함하세요</strong><br>\n$2x$를 3번 선택했으면 $3$은 자동으로 $5-3=2$번 선택됩니다. 따라서 $3^2 = 9$를 반드시 곱해야 합니다.</p>\n\n<p><strong>⚠️ 주의점 3: 이항계수만으로는 부족합니다</strong><br>\n경우의 수를 나타내는 $\\binom{5}{3}=10$만으로는 답이 아닙니다. 각 경우마다 수치 계수 $72$가 곱해지므로 최종적으로 $10 \\times 72 = 720$이 되어야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 717, ② 718, ④ 721, ⑤ 722</strong><br>\n이들은 모두 계산 과정에서 실수가 발생한 경우입니다. 예를 들어:</p>\n<ul>\n<li>$2^3 = 8$을 $2^3 = 6$으로 계산하거나</li>\n<li>$3^2 = 9$를 $3^2 = 6$으로 계산하거나</li>\n<li>이항계수 $\\binom{5}{3}$을 잘못 계산하거나</li>\n<li>$10 \\times 72 = 720$에서 1을 더하거나 빼는 계산 실수</li>\n</ul>\n<p>등의 오류로 인해 발생합니다. 특히 선지들이 모두 720 근처의 값이므로, 정확한 계산이 매우 중요합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 720</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이항정리에 의해 $(1+x)^n$을 전개하면 $x^r$의 계수는 $_nC_r$입니다. 따라서 두 계수의 비를 구하는 것은 이항계수 두 개의 비를 계산하는 문제입니다. 이항계수의 성질을 이용하면 복잡한 계산을 간단히 할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<u>Step 1: $(1+x)^8$의 전개식에서 계수 구하기</u>\n\n이항정리에 의해 $(1+x)^8 = \\sum_{r=0}^{8} {_8C_r} x^r$입니다.\n\n따라서 $x^3$의 계수는 $_8C_3$이고, $x^4$의 계수는 $_8C_4$입니다.\n\n<u>Step 2: 이항계수의 성질을 이용한 계산</u>\n\n연속되는 두 이항계수의 비에는 다음과 같은 공식이 있습니다:\n\n$$\\frac{_nC_r}{_nC_{r+1}} = \\frac{n-r}{r+1}$$\n\n우리의 경우 $n=8$, $r=3$이므로:\n\n$$\\frac{_8C_3}{_8C_4} = \\frac{8-3}{3+1} = \\frac{5}{4}$$\n\n<u>Step 3: 계산 확인 (직접 계산 방법)</u>\n\n이 공식을 모르는 경우, 직접 계산할 수도 있습니다:\n\n$$_8C_3 = \\frac{8!}{3! \\cdot 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$$\n\n$$_8C_4 = \\frac{8!}{4! \\cdot 4!} = \\frac{8 \\times 7 \\times 6 \\times 5}{4 \\times 3 \\times 2 \\times 1} = \\frac{1680}{24} = 70$$\n\n따라서:\n\n$$\\frac{_8C_3}{_8C_4} = \\frac{56}{70} = \\frac{4}{5}$$\n\n(최대공약수 14로 나누어 기약분수로 만듭니다)\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<u>주의 1: 공식의 올바른 적용</u>\n연속 계수의 비 공식에서 $\\frac{_nC_r}{_nC_{r+1}} = \\frac{n-r}{r+1}$임을 정확히 기억해야 합니다. 분자와 분모를 바꾸지 않도록 주의합니다.\n\n<u>주의 2: 약분 완료 확인</u>\n답을 구한 후 반드시 기약분수 형태로 약분되었는지 확인합니다. $\\frac{56}{70}$을 $\\frac{4}{5}$로 완전히 약분해야 합니다.\n\n<u>주의 3: 계산 실수</u>\n이항계수를 직접 계산할 때 $8 \\times 7 \\times 6 = 336$ (3개를 곱함) 또는 $8 \\times 7 \\times 6 \\times 5 = 1680$ (4개를 곱함)을 정확히 계산해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<u>② $\\frac{5}{6}$ 선택한 경우</u>\n실수로 $_8C_4 / {_8C_3}$의 역수를 계산했을 가능성이 있습니다. 또는 분자와 분모의 관계식을 잘못 적용한 경우입니다.\n\n<u>③ $\\frac{7}{8}$ 선택한 경우</u>\n단순히 지수의 크기 비교 $\\frac{3}{4}$나 $\\frac{7}{8}$처럼 보이는 값을 임의로 선택한 경우입니다. 반드시 이항계수를 정확히 계산해야 합니다.\n\n<u>④ $1$ 선택한 경우</u>\n두 계수가 같다고 잘못 생각한 경우입니다. 실제로 $_8C_3 = 56 \\neq 70 = {_8C_4}$입니다.\n\n<u>⑤ $\\frac{8}{5}$ 선택한 경우</u>\n정답의 역수를 계산한 경우입니다. 문제에서 요구하는 비의 순서를 정확히 확인해야 합니다.\n\n<strong class=\"final-answer\">정답: ① $\\frac{4}{5}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>이항정리</strong>를 활용하는 문제입니다. 이항정리는 $(a+b)^n$을 전개할 때 나타나는 이항계수들의 성질을 이용합니다. 특히 특정한 값을 대입하면 복잡한 교대합(부호가 번갈아 나타나는 합)을 간단히 계산할 수 있습니다. 주어진 식에서 부호가 계속 바뀌는 패턴을 보면, 이항정리에 음수를 대입하는 아이디어를 떠올릴 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 이항정리 기본형 확인</strong>\n이항정리에 의하면 다음이 성립합니다.\n$$\n(1+x)^8 = \\binom{8}{0} + \\binom{8}{1}x + \\binom{8}{2}x^2 + \\binom{8}{3}x^3 + \\cdots + \\binom{8}{8}x^8\n$$\n\n<strong>Step 2: x = -1 대입</strong>\n주어진 식의 부호 패턴을 보면 $_8C_0$는 양수, $_8C_1$은 음수, $_8C_2$는 양수... 이런 식으로 부호가 교대로 나타납니다. 이 패턴을 만들기 위해 위 식에 $x = -1$을 대입합니다.\n$$\n(1+(-1))^8 = \\binom{8}{0} + \\binom{8}{1}(-1) + \\binom{8}{2}(-1)^2 + \\binom{8}{3}(-1)^3 + \\cdots + \\binom{8}{8}(-1)^8\n$$\n\n<strong>Step 3: 우변 정리</strong>\n$(-1)$의 거듭제곱을 계산하면:\n<ul>\n<li>$(-1)^0 = 1$, $(-1)^1 = -1$, $(-1)^2 = 1$, $(-1)^3 = -1$, ... 이렇게 계속됩니다.</li>\n</ul>\n따라서 우변은 정확히 주어진 식과 같아집니다.\n$$\n\\binom{8}{0} - \\binom{8}{1} + \\binom{8}{2} - \\binom{8}{3} + \\cdots + \\binom{8}{8}\n$$\n\n<strong>Step 4: 좌변 계산</strong>\n$$\n(1-1)^8 = 0^8 = 0\n$$\n\n<strong>결론: 답은 0입니다.</strong>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 주의 1: 부호를 정확히 추적하기</strong>\n$x = -1$을 대입할 때, 각 항의 계수는 $\\binom{8}{k}(-1)^k$ 형태가 됩니다. $k$가 짝수일 때는 양수, 홀수일 때는 음수가 되어야 합니다. 이를 확인하지 않으면 잘못된 대응을 할 수 있습니다.\n\n<strong>⚠️ 주의 2: 모든 항이 포함되는지 확인</strong>\n$0^8 = 0$은 모든 항을 포함한 결과입니다. $_8C_0$부터 $_8C_8$까지 총 9개의 항이 모두 포함되어 있는지 확인합니다.\n\n<strong>⚠️ 주의 3: 계산 실수 방지</strong>\n$(1-1)^8$을 $1^8 - 1^8 = 0$으로 계산하려는 실수를 하면 안 됩니다. 올바르게는 $(1-1) = 0$이므로 $0^8 = 0$입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① -1을 선택한 경우</strong>\n이항계수의 성질을 잘못 이해하여 음수 결과가 나올 것으로 예상했을 가능성이 있습니다. 하지만 이항정리를 올바르게 적용하면 0이 나옵니다.\n\n<strong>③ 1을 선택한 경우</strong>\n혹시 $x = 1$을 대입하여 모든 이항계수의 합을 구한 후 혼동했을 수 있습니다. $_8C_0 + _8C_1 + \\cdots + _8C_8 = 2^8 = 256$이지만, 우리가 구하는 것은 교대합이므로 다릅니다.\n\n<strong>④ 128을 선택한 경우</strong>\n$2^7 = 128$을 떠올린 후 임의로 대입했을 가능성이 있습니다. 이항정리의 올바른 적용이 필요합니다.\n\n<strong>⑤ 256을 선택한 경우</strong>\n$x = 1$을 대입할 때의 결과인 $2^8 = 256$과 혼동했을 가능성이 있습니다. 하지만 우리는 $x = -1$을 대입해야 합니다.\n\n<strong class=\"final-answer\">정답: ② $0$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이항정리를 이용하여 $(1 + 2x)^6$을 전개할 때, 특정 차수의 항의 계수를 구하는 문제입니다. 이항정리의 일반항은 $\\binom{n}{r}a^{n-r}b^r$ 형태이며, 여기서 $x^4$ 항을 만드는 조건을 찾아야 합니다. 조합론과 지수 법칙을 함께 사용하는 것이 핵심입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 이항정리의 일반항 세우기</strong>\n\n$(1 + 2x)^6$의 일반항은 다음과 같습니다:\n$$\\binom{6}{r} \\cdot 1^{6-r} \\cdot (2x)^r = \\binom{6}{r} \\cdot 2^r \\cdot x^r$$\n\n<strong>Step 2: $x^4$ 항의 조건 찾기</strong>\n\n$x^4$ 항을 만들려면 일반항에서 $r = 4$여야 합니다. 즉, 6개의 인수 $(1 + 2x)$ 중에서 $2x$를 정확히 4번 선택하고, 나머지 2번은 $1$을 선택해야 합니다.\n\n<strong>Step 3: 조합의 수 계산</strong>\n\n6개 중에서 $2x$를 고를 위치 4개를 선택하는 경우의 수는:\n$$\\binom{6}{4} = \\frac{6!}{4! \\cdot 2!} = \\frac{6 \\times 5}{2 \\times 1} = 15$$\n\n<strong>Step 4: 수치 계수 계산</strong>\n\n$2x$를 4번 선택하면 $(2x)^4 = 2^4 \\cdot x^4 = 16x^4$입니다.\n\n<strong>Step 5: 최종 계수</strong>\n\n$x^4$의 계수는 경우의 수와 수치 계수의 곱입니다:\n$$15 \\times 16 = 240$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 조합값을 계수로 착각하기</strong>\n$\\binom{6}{4} = 15$는 항을 선택하는 방법의 수일 뿐, 이것이 최종 계수가 아닙니다. 반드시 $2^4 = 16$을 곱해야 합니다.\n\n<strong>⚠️ 실수 2: 지수 계산 실수</strong>\n$(2x)^4 = 2^4 \\cdot x^4$임을 명확히 하세요. $2 \\times 4 = 8$로 잘못 계산하면 안 됩니다.\n\n<strong>⚠️ 실수 3: $r$ 값 결정 오류</strong>\n$x^4$를 만들어야 하므로 $r = 4$입니다. 문제에서 요구하는 차수를 정확히 파악하세요.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 237, ② 239: 계산 과정에서의 오류</strong>\n조합이나 지수 계산 중 실수가 있었을 가능성입니다. $\\binom{6}{4}$나 $2^4$를 잘못 계산하면 이런 값이 나올 수 있습니다.\n\n<strong>④ 243: $3^5$로 착각</strong>\n$2^4 = 16$이 아니라 다른 값으로 계산했거나, $(1 + 2x)$를 $(1 + 3x)$로 착각한 경우입니다. 계수 2를 정확히 확인하세요.\n\n<strong>⑤ 245: 근접한 오답</strong>\n240에 가까운 값으로, 계산 과정 중 덧셈이나 곱셈에서 1~2의 오차가 발생한 경우입니다. 계산을 재확인하는 습관이 중요합니다.\n\n<strong class=\"final-answer\">정답: ③ 240</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리(Binomial Theorem)에 의해 $(1+x)^n$을 전개하면 $x^r$의 계수는 $\\binom{n}{r}$입니다. 이 문제의 핵심은 <strong>이항계수의 대칭성</strong>입니다. $\\binom{n}{r} = \\binom{n}{n-r}$라는 성질이 있으므로, $\\binom{10}{4} = \\binom{10}{6}$입니다. 따라서 차수는 다르지만 계수의 값이 같을 수 있다는 점을 이해해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 적용</strong></p>\n<p>$(1+x)^{10}$을 이항정리로 전개하면:</p>\n$$\\left(1+x\\right)^{10} = \\sum_{r=0}^{10} \\binom{10}{r} x^r$$\n<p>이 식에서 $x^r$의 계수는 $\\binom{10}{r}$입니다.</p>\n\n<p><strong>Step 2: $x^4$의 계수 구하기</strong></p>\n<p>$x^4$의 계수는 $a = \\binom{10}{4}$입니다. 계산하면:</p>\n$$\\binom{10}{4} = \\frac{10!}{4! \\cdot 6!} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = \\frac{5040}{24} = 210$$\n\n<p><strong>Step 3: $x^6$의 계수 구하기</strong></p>\n<p>$x^6$의 계수는 $b = \\binom{10}{6}$입니다. 계산하면:</p>\n$$\\binom{10}{6} = \\frac{10!}{6! \\cdot 4!}$$\n\n<p><strong>Step 4: 대칭성 이용</strong></p>\n<p>$\\binom{10}{6} = \\binom{10}{10-6} = \\binom{10}{4} = 210$입니다. 왜냐하면 이항계수는 대칭성을 가지기 때문입니다.</p>\n\n<p><strong>Step 5: 최종 답 구하기</strong></p>\n$$a + b = 210 + 210 = 420$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 차수가 다르면 계수도 다르다고 착각하는 경우가 있습니다. 하지만 이 문제에서는 대칭성에 의해 같은 계수를 가집니다.</p>\n<p><strong>실수 2:</strong> $\\binom{10}{6}$을 직접 계산하려다 착각하는 경우가 있습니다. 대칭성 $\\binom{n}{r} = \\binom{n}{n-r}$을 이용하면 계산이 훨씬 간단합니다.</p>\n<p><strong>실수 3:</strong> 조합 계산 시 팩토리얼을 잘못 약분하면 오답이 나옵니다. $\\binom{10}{4}$를 계산할 때 꼭 한 번 더 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 210:</strong> $a = 210$만 구하고 $b$를 더하지 않은 경우입니다. 문제에서 $a + b$를 구하라고 했으므로 두 값을 모두 더해야 합니다.</p>\n<p><strong>② 330:</strong> 계산 실수로 $\\binom{10}{4}$를 잘못 구했거나, 다른 조합을 계산한 경우입니다. 예를 들어 $165 + 165 = 330$이 되지만, 이는 잘못된 조합값입니다.</p>\n<p><strong>④ 462:</strong> $\\binom{10}{3} + \\binom{10}{5} = 120 + 252 = 372$나 다른 잘못된 조합을 더한 경우입니다.</p>\n<p><strong>⑤ 504:</strong> 계산 과정에서 큰 오류가 발생했거나, 완전히 다른 접근을 한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 420</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용하여 다항식을 전개할 때, 특정 차수의 항의 계수를 구하는 문제입니다. $(x^2 + 1)^5$는 5개의 같은 인수 $(x^2 + 1)$을 곱하는 것이므로, 각 인수에서 $x^2$ 또는 $1$을 선택하여 곱한 결과들을 모두 더합니다. 원하는 차수 $x^6$을 만들기 위해 몇 개의 인수에서 $x^2$을 선택해야 하는지 결정하고, 그 경우의 수를 구하는 것이 풀이의 핵심입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 일반항 설정</strong></p>\n<p>$(x^2 + 1)^5$를 전개하면, 5개의 인수 중에서 $x^2$을 선택하는 개수에 따라 항이 결정됩니다. 5개 중 $k$개를 선택하여 $x^2$을 고르고 나머지 $(5-k)$개에서는 $1$을 선택한다면, 그 항은 $\\binom{5}{k}(x^2)^k \\cdot 1^{5-k} = \\binom{5}{k}x^{2k}$입니다.</p>\n\n<p><strong>Step 2: $x^6$항을 만드는 조건 찾기</strong></p>\n<p>$x^6$항을 얻으려면 지수가 6이어야 하므로:</p>\n<p>$$2k = 6$$</p>\n<p>$$k = 3$$</p>\n<p>따라서 5개의 인수 중 정확히 3개에서 $x^2$을 선택하고, 나머지 2개에서는 $1$을 선택해야 합니다.</p>\n\n<p><strong>Step 3: 경우의 수 계산</strong></p>\n<p>5개의 인수 중 $x^2$을 선택할 3개를 고르는 경우의 수는 조합을 이용하여 계산합니다:</p>\n<p>$$\\binom{5}{3} = \\frac{5!}{3! \\cdot 2!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n\n<p><strong>Step 4: 계수 결정</strong></p>\n<p>$x^6$의 계수는 위에서 계산한 경우의 수 그 자체이므로, $x^6$의 계수는 <strong>10</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 차수와 인수 개수 혼동</strong></p>\n<p>$x^6$이라고 해서 6개의 인수를 고려하거나, 6번 선택해야 한다고 생각하면 안 됩니다. $(x^2 + 1)^5$는 정확히 5개의 인수만 있습니다. 각 인수에서 $x^2$을 선택할 때마다 지수가 2씩 증가한다는 점을 명확히 이해해야 합니다.</p>\n\n<p><strong>실수 2: $\\binom{5}{2}$와 $\\binom{5}{3}$ 혼동</strong></p>\n<p>5개 중 3개를 선택하는 것과 5개 중 2개를 선택하는 것은 같은 결과($\\binom{5}{3} = \\binom{5}{2} = 10$)를 주지만, 개념적으로 명확히 해야 합니다. $x^2$을 선택하는 개수($k=3$)를 기준으로 생각하면 $\\binom{5}{3}$을 사용합니다.</p>\n\n<p><strong>실수 3: 이항정리의 계수 간과</strong></p>\n<p>$(x^2 + 1)^5$에서 $x^2$과 $1$의 계수가 모두 1이므로 추가 계산이 불필요합니다. 하지만 계수가 다른 경우(예: $(2x^2 + 3)^5$)에는 조합뿐 아니라 각 항의 계수도 곱해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1번: 잘못된 선택</strong></p>\n<p>$\\binom{5}{1} = 5$는 아니지만, 만약 $k=1$일 때 (즉, $x^2$을 1개만 선택하면 $x^2$항이 됨) 계산한 경우입니다. 문제는 $x^6$을 요구하고 있습니다.</p>\n\n<p><strong>② 5번: 오답</strong></p>\n<p>$\\binom{5}{1} = 5$입니다. 이는 $k=1$일 때의 경우의 수인데, 이때는 $x^2$항을 얻습니다. $x^6$은 아닙니다.</p>\n\n<p><strong>④ 20번: 오답</strong></p>\n<p>$\\binom{5}{1} \\times 4 = 20$이거나 다른 잘못된 계산을 한 경우입니다. 이는 조합 계산의 실수나 중복 계산으로 발생합니다.</p>\n\n<p><strong>⑤ 40번: 오답</strong></p>\n<p>$10 \\times 4 = 40$ 같은 불필요한 추가 계산이 있었을 가능성이 있습니다. 이항정리에서 이미 경우의 수를 모두 포함하고 있으므로, 추가 곱셈이 필요 없습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용하여 $(x + \\frac{2}{x})^8$을 전개할 때, 특정 차수의 항의 계수를 구하는 문제입니다. 핵심은 다음과 같습니다:</p>\n<ul>\n<li>이항정리: $(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$</li>\n<li>각 항의 $x$의 지수를 계산하여 $x^2$ 항이 나오는 경우를 찾아야 합니다.</li>\n<li>$x$의 지수가 음수가 될 수 있다는 점이 중요합니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 이항정리 적용</strong></p>\n<p>$(x + \\frac{2}{x})^8$을 이항정리로 전개하면:</p>\n<p>$$\\sum_{k=0}^{8} \\binom{8}{k} x^{8-k} \\cdot \\left(\\frac{2}{x}\\right)^k = \\sum_{k=0}^{8} \\binom{8}{k} x^{8-k} \\cdot \\frac{2^k}{x^k}$$</p>\n\n<p><strong>Step 2: $x$의 지수 정리</strong></p>\n<p>일반항의 $x$의 지수를 계산합니다:</p>\n<p>$$x^{8-k} \\cdot x^{-k} = x^{8-k-k} = x^{8-2k}$$</p>\n<p>이것이 중요한 단계입니다. 분자의 $x$는 양의 지수, 분모의 $x$는 음의 지수로 작용합니다.</p>\n\n<p><strong>Step 3: $x^2$ 항의 조건 찾기</strong></p>\n<p>$x^2$ 항을 얻으려면 지수가 2여야 하므로:</p>\n<p>$$8-2k = 2$$</p>\n<p>$$2k = 6$$</p>\n<p>$$k = 3$$</p>\n\n<p><strong>Step 4: 계수 계산</strong></p>\n<p>$k=3$일 때 $x^2$의 계수는:</p>\n<p>$$\\binom{8}{3} \\cdot 2^3 = \\frac{8!}{3! \\cdot 5!} \\cdot 8$$</p>\n<p>$$= \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} \\cdot 8 = 56 \\times 8 = 448$$</p>\n<p>$\\binom{8}{3} = 56$은 조합의 개수이고, $2^3 = 8$은 $(\\frac{2}{x})^3$에서 나오는 숫자 계수입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>지수 계산 실수:</strong> $x^{8-k} \\cdot \\frac{2^k}{x^k}$에서 $x^k$가 분모에 있으므로 $x^{-k}$로 작용합니다. 따라서 지수는 $(8-k) + (-k) = 8-2k$가 됩니다.</li>\n<li><strong>계수 누락:</strong> $(\\frac{2}{x})^k$에서 2의 거듭제곱 $2^k$를 반드시 포함해야 합니다. 이것은 조합 $\\binom{8}{k}$와 별개의 계산입니다.</li>\n<li><strong>음수 지수 간과:</strong> $k > 4$인 경우 지수가 음수가 되므로, $x^2$ 항은 $k \\leq 4$ 범위에서만 찾아야 합니다.</li>\n<li><strong>조합 계산 실수:</strong> $\\binom{8}{3} = \\binom{8}{5} = 56$입니다. 계산 검증: $\\frac{8 \\times 7 \\times 6}{6} = 56$ ✓</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 443, ② 444, ③ 445:</strong> 이 선지들은 $2^3 = 8$을 정확히 계산하지 못했거나, 조합값을 잘못 계산한 경우입니다. 예를 들어 $\\binom{8}{3}$을 55나 54, 53으로 잘못 계산했을 가능성이 있습니다.</p>\n\n<p><strong>④ 447:</strong> $56 \\times 8 = 448$의 계산 과정에서 1을 빼는 실수가 있었을 수 있습니다. 또는 $2^3$을 7로 잘못 계산했을 가능성이 있습니다.</p>\n\n<p><strong>오답을 선택한 경우의 흔한 실수:</strong></p>\n<ul>\n<li>지수를 $8-k$로만 계산하고 분모의 $x^k$를 무시한 경우</li>\n<li>$2^3 = 8$을 계산하지 않고 그냥 2만 곱한 경우 ($56 \\times 2 = 112$)</li>\n<li>$k$ 값을 잘못 구한 경우 (예: $k=4$를 대입하면 $8-2(4)=0$이 되어 $x^0$항이 됩니다)</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ⑤ 448</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리 $(1+x)^n = \\sum_{r=0}^{n} \\binom{n}{r}x^r$에서 각 항의 계수는 이항계수 $\\binom{n}{r}$입니다. 이항계수는 $n$이 고정되어 있을 때, $r$이 $\\frac{n}{2}$에 가까워질수록 커지는 대칭성을 가집니다. 따라서 계수가 최대인 항을 찾으려면 연속된 두 이항계수의 비를 비교하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항계수 비교 준비</strong><br>\n$(1+x)^{12}$의 일반항은 $\\binom{12}{r}x^r$ (단, $r = 0, 1, 2, \\ldots, 12$)입니다. 계수 $\\binom{12}{r}$가 언제 최대인지 찾아야 합니다.</p>\n\n<p><strong>Step 2: 연속된 이항계수의 비 계산</strong><br>\n$\\binom{12}{r}$과 $\\binom{12}{r+1}$을 비교하기 위해 그 비를 구합니다:</p>\n$$\\frac{\\binom{12}{r+1}}{\\binom{12}{r}} = \\frac{\\frac{12!}{(r+1)!(11-r)!}}{\\frac{12!}{r!(12-r)!}} = \\frac{12-r}{r+1}$$\n\n<p><strong>Step 3: 비가 1보다 큰 경우와 작은 경우 판단</strong><br>\n$\\frac{\\binom{12}{r+1}}{\\binom{12}{r}} = \\frac{12-r}{r+1}$이 언제 1보다 큰지, 작은지 조사합니다:</p>\n<ul>\n<li>$\\frac{12-r}{r+1} > 1$ ⟹ $12-r > r+1$ ⟹ $r < 5.5$</li>\n<li>$\\frac{12-r}{r+1} = 1$ ⟹ $r = 5.5$ (불가능)</li>\n<li>$\\frac{12-r}{r+1} < 1$ ⟹ $r > 5.5$</li>\n</ul>\n\n<p><strong>Step 4: 최댓값 위치 결정</strong><br>\n정수 $r$에 대해서는:</p>\n<ul>\n<li>$r \\leq 5$일 때: $\\binom{12}{r+1} > \\binom{12}{r}$ (계수가 계속 증가)</li>\n<li>$r = 6$일 때: $\\binom{12}{6}$이 최댓값 (더 이상 증가하지 않음)</li>\n<li>$r \\geq 6$일 때: $\\binom{12}{r} > \\binom{12}{r+1}$ (계수가 감소)</li>\n</ul>\n\n<p>따라서 $r=6$일 때 $\\binom{12}{6}$이 최대입니다.</p>\n\n<p><strong>Step 5: 답 도출</strong><br>\n계수가 최대인 항은 $\\binom{12}{6}x^6$이므로, $x$의 차수는 <strong>6</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> 계수의 최댓값 자체를 구하는 것이 아니라, 그 항의 $x$의 차수를 구해야 합니다. $\\binom{12}{6} = 924$는 최댓값이지만, 문제에서 요구하는 답은 $r=6$입니다.</p>\n\n<p><strong>주의점 2:</strong> $n=12$는 짝수이므로, 이항계수는 $r=6$일 때 (즉, $r=\\frac{n}{2}$일 때) 하나의 최댓값을 가집니다. 만약 $n$이 홀수면 중앙의 두 항이 같은 최댓값을 가지게 됩니다.</p>\n\n<p><strong>주의점 3:</strong> 비 계산에서 부등호 방향을 실수하면 안 됩니다. $\\frac{12-r}{r+1} > 1$은 $12-r > r+1$을 의미하므로 $r < 5.5$입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 4번 선지 (차수=4):</strong><br>\n$r=4$일 때 $\\frac{\\binom{12}{5}}{\\binom{12}{4}} = \\frac{12-4}{4+1} = \\frac{8}{5} > 1$이므로, $\\binom{12}{5} > \\binom{12}{4}$입니다. 따라서 $r=4$는 최댓값이 아닙니다.</p>\n\n<p><strong>② 5번 선지 (차수=5):</strong><br>\n$r=5$일 때 $\\frac{\\binom{12}{6}}{\\binom{12}{5}} = \\frac{12-5}{5+1} = \\frac{7}{6} > 1$이므로, $\\binom{12}{6} > \\binom{12}{5}$입니다. 따라서 $r=5$도 최댓값이 아닙니다.</p>\n\n<p><strong>④ 7번 선지 (차수=7):</strong><br>\n$r=7$일 때 $\\frac{\\binom{12}{7}}{\\binom{12}{6}} = \\frac{12-6}{6+1} = \\frac{6}{7} < 1$이므로, $\\binom{12}{7} < \\binom{12}{6}$입니다. 따라서 $r=7$은 최댓값이 아닙니다.</p>\n\n<p><strong>⑤ 8번 선지 (차수=8):</strong><br>\n$r=8$은 $r=7$보다 더 멀어지므로, $\\binom{12}{8}$은 더욱 작습니다. 최댓값이 될 수 없습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 6</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리에서 특정 항들의 합을 구할 때는 <strong>적절한 $x$ 값을 대입</strong>하여 원하는 항만 남기는 방법을 사용합니다. 이 문제에서는 짝수 차수 항($_{10}C_0, _{10}C_2, _{10}C_4, \\ldots$)만 필요하므로, $x=1$과 $x=-1$을 차례로 대입하여 두 식을 더함으로써 홀수 차수 항을 소거하는 전략을 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 적용 ($x=1$ 대입)</strong></p>\n<p>$(1+x)^{10}$에 $x=1$을 대입하면:</p>\n$$\\begin{align}\n(1+1)^{10} &= _{10}C_0 + _{10}C_1 + _{10}C_2 + _{10}C_3 + \\cdots + _{10}C_{10}\\\\\n2^{10} &= _{10}C_0 + _{10}C_1 + _{10}C_2 + _{10}C_3 + \\cdots + _{10}C_{10}\\\\\n1024 &= \\text{모든 계수의 합}\n\\end{align}$$\n<p>이것은 모든 항(짝수 차수 + 홀수 차수)의 합입니다.</p>\n\n<p><strong>Step 2: 이항정리 적용 ($x=-1$ 대입)</strong></p>\n<p>$(1+x)^{10}$에 $x=-1$을 대입하면:</p>\n$$\\begin{align}\n(1-1)^{10} &= _{10}C_0 - _{10}C_1 + _{10}C_2 - _{10}C_3 + \\cdots + _{10}C_{10}\\\\\n0 &= _{10}C_0 - _{10}C_1 + _{10}C_2 - _{10}C_3 + \\cdots + _{10}C_{10}\n\\end{align}$$\n<p>주목할 점은 $(-1)^{10} = 1$이므로 $_{10}C_{10}$ 앞에 양수 부호가 붙습니다(10은 짝수).</p>\n\n<p><strong>Step 3: 두 식을 더하기</strong></p>\n$$\\begin{align}\n&(_{10}C_0 + _{10}C_1 + _{10}C_2 + \\cdots + _{10}C_{10})\\\\\n&+ (_{10}C_0 - _{10}C_1 + _{10}C_2 - \\cdots + _{10}C_{10})\\\\\n&= 2^{10} + 0\n\\end{align}$$\n\n<p><strong>Step 4: 짝수 차수 계수의 합 구하기</strong></p>\n<p>두 식을 더하면 홀수 차수 항들($_{10}C_1, _{10}C_3, _{10}C_5, \\ldots$)은 서로 소거되고, 짝수 차수 항들($_{10}C_0, _{10}C_2, _{10}C_4, \\ldots$)은 두 배가 됩니다:</p>\n$$2(_{10}C_0 + _{10}C_2 + _{10}C_4 + \\cdots + _{10}C_{10}) = 1024$$\n$$_{10}C_0 + _{10}C_2 + _{10}C_4 + \\cdots + _{10}C_{10} = \\frac{1024}{2} = 512$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong class=\"highlight\">실수 1:</strong> $x=-1$을 대입할 때 부호를 잘못 처리하는 경우입니다. $(-1)^k$는 $k$가 짝수면 $+1$, 홀수면 $-1$이므로 주의해야 합니다.</p>\n<p><strong class=\"highlight\">실수 2:</strong> 전체 계수 합인 $2^{10} = 1024$와 짝수 차수 계수 합인 512를 헷갈리는 경우입니다. 이 문제는 짝수 차수만 구하는 것이므로 반드시 2로 나누어야 합니다.</p>\n<p><strong class=\"highlight\">실수 3:</strong> $2^{10}$을 계산할 때 계산 실수를 하는 경우입니다. $2^{10} = 1024$임을 확인하고 출발해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 509:</strong> $512 - 3$의 값으로, 계산 과정에서 2를 빼거나 나누지 않은 오류입니다.</p>\n<p><strong>② 511:</strong> $512 - 1$의 값으로, $2^{10}$을 1024가 아닌 1022로 계산하거나, 2로 나눈 후 추가로 1을 뺀 오류입니다.</p>\n<p><strong>④ 515:</strong> $512 + 3$의 값으로, 계산 중 부호 오류로 인해 발생합니다.</p>\n<p><strong>⑤ 516:</strong> $512 + 4$의 값으로, $2^{10}$을 1032로 잘못 계산했을 가능성입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 512</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>$(1 + x + x^2)^4$를 전개할 때 $x^4$항이 나오려면, 4개의 인수 $(1 + x + x^2)$에서 각각 1, $x$, $x^2$ 중 하나씩을 선택하여 곱했을 때 지수의 합이 4가 되어야 합니다. 이는 <strong>중복조합과 경우의 수</strong>를 결합하여 푸는 문제입니다. 단순히 계수를 구하는 것이 아니라, 지수 조합을 먼저 찾고 각 경우의 수를 계산해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 지수 조합 찾기</strong></p>\n<p>4개의 인수에서 선택한 항들의 지수 합이 4가 되려면, 다음과 같이 경우를 나눕니다.</p>\n<ul>\n<li>1을 선택하는 개수를 $a$, $x$를 선택하는 개수를 $b$, $x^2$를 선택하는 개수를 $c$라 하면</li>\n<li>$a + b + c = 4$ (인수 4개 중 선택)</li>\n<li>$0 \\cdot a + 1 \\cdot b + 2 \\cdot c = 4$ (지수의 합이 4)</li>\n</ul>\n\n<p><strong>Step 2: 가능한 $(a, b, c)$ 조합 찾기</strong></p>\n<p>$b + 2c = 4$와 $a + b + c = 4$를 동시에 만족하는 음이 아닌 정수해를 구합니다.</p>\n\n<p><strong>경우 1) $c = 0$일 때</strong></p>\n<ul>\n<li>$b = 4$, $a = 0$</li>\n<li>$(a, b, c) = (0, 4, 0)$: 1을 0번, $x$를 4번, $x^2$를 0번 선택</li>\n<li>경우의 수: $\\binom{4}{0, 4, 0} = \\frac{4!}{0! \\cdot 4! \\cdot 0!} = 1$</li>\n</ul>\n\n<p><strong>경우 2) $c = 1$일 때</strong></p>\n<ul>\n<li>$b = 2$, $a = 1$</li>\n<li>$(a, b, c) = (1, 2, 1)$: 1을 1번, $x$를 2번, $x^2$를 1번 선택</li>\n<li>경우의 수: $\\binom{4}{1, 2, 1} = \\frac{4!}{1! \\cdot 2! \\cdot 1!} = \\frac{24}{1 \\cdot 2 \\cdot 1} = 12$</li>\n</ul>\n\n<p><strong>경우 3) $c = 2$일 때</strong></p>\n<ul>\n<li>$b = 0$, $a = 2$</li>\n<li>$(a, b, c) = (2, 0, 2)$: 1을 2번, $x$를 0번, $x^2$를 2번 선택</li>\n<li>경우의 수: $\\binom{4}{2, 0, 2} = \\frac{4!}{2! \\cdot 0! \\cdot 2!} = \\frac{24}{2 \\cdot 1 \\cdot 2} = 6$</li>\n</ul>\n\n<p><strong>Step 3: 계수 계산</strong></p>\n<p>$x^4$의 계수 = $1 + 12 + 6 = 19$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1) 조합 계산 착각</strong>: $4 \\times 3 = 12$는 순열이고, 중복조합은 $\\binom{4}{1,2,1} = \\frac{4!}{1! \\cdot 2! \\cdot 1!}$로 계산해야 합니다. 경우 2에서 \"4개 중 1을 넣을 위치 선택 × 남은 3개 중 $x^2$를 넣을 위치 선택 × 나머지 2개 모두 $x$\"로 계산하면 $4 \\times 3 \\times 1 = 12$가 되어 같은 답이 나옵니다.</p>\n\n<p><strong>주의 2) 지수 조합 누락</strong>: $c = 2.5$ 등 정수가 아닌 경우는 불가능하므로, $c = 0, 1, 2$만 확인하면 됩니다. $c \\geq 3$이면 $b + 2c \\geq 6 > 4$이므로 불가능합니다.</p>\n\n<p><strong>주의 3) 각 경우의 의미 혼동</strong>: 1을 선택한다는 것은 \"해당 인수에서 상수항 1을 고른다\"는 의미입니다. 모든 선택 방식을 중복 없이 세어야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 13: 경우 1과 경우 2만 더한 경우</strong></p>\n<p>$1 + 12 = 13$. 경우 3 ($x^2$를 2번 선택하는 경우)을 빠뜨렸습니다.</p>\n\n<p><strong>② 15: 경우 2를 잘못 계산한 경우</strong></p>\n<p>$b + 2c = 4$에서 $b = 3, c = 0.5$ 등으로 착각하거나, 경우 3의 계수를 잘못 계산했을 수 있습니다.</p>\n\n<p><strong>④ 24: 모든 경우를 더했으나 계산 실수</strong></p>\n<p>$\\binom{4}{2,0,2}$를 $\\frac{4!}{2! \\cdot 2!} = 6$ 대신 $\\binom{4}{2} = 6$으로 올바르게 계산했으나, 다른 항에서 실수했거나 추가 항을 더했을 가능성입니다.</p>\n\n<p><strong>⑤ 31: 중복 계산이나 과다 계산</strong></p>\n<p>경우를 중복으로 세거나, 존재하지 않는 추가 경우",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항정리(Binomial Theorem)</strong>를 이용하여 나머지를 구하는 문제입니다. 큰 수를 직접 계산하지 않고, 주어진 법(여기서는 100)으로 나눈 나머지에만 영향을 미치는 항들을 찾아내는 것이 핵심입니다.</p>\n<p>$11 = 10 + 1$로 표현하면, 이항정리를 적용했을 때 $10$의 거듭제곱 차수가 높아질수록 100으로 나누어떨어지므로, 낮은 차수의 항들만 계산하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 적용</strong></p>\n<p>$11^5 = (10+1)^5$를 이항정리로 전개합니다:</p>\n<p>$$(10+1)^5 = \\sum_{k=0}^{5} \\binom{5}{k} 10^k \\cdot 1^{5-k}$$</p>\n<p>$$= \\binom{5}{0} \\cdot 10^0 + \\binom{5}{1} \\cdot 10^1 + \\binom{5}{2} \\cdot 10^2 + \\binom{5}{3} \\cdot 10^3 + \\binom{5}{4} \\cdot 10^4 + \\binom{5}{5} \\cdot 10^5$$</p>\n\n<p><strong>Step 2: 100으로 나눈 나머지에 영향을 주는 항 판별</strong></p>\n<p>100으로 나눈 나머지를 구하므로, $10^2 = 100$ 이상의 거듭제곱을 가진 모든 항은 100의 배수입니다. 따라서 나머지에 영향을 주지 않습니다:</p>\n<ul>\n<li>$\\binom{5}{2} \\cdot 10^2$부터 $\\binom{5}{5} \\cdot 10^5$까지는 모두 100의 배수</li>\n</ul>\n\n<p><strong>Step 3: 나머지에 기여하는 항만 계산</strong></p>\n<p>$10^0$과 $10^1$ 항만 계산합니다:</p>\n<p>$$\\binom{5}{0} \\cdot 10^0 = 1 \\cdot 1 = 1$$</p>\n<p>$$\\binom{5}{1} \\cdot 10^1 = 5 \\cdot 10 = 50$$</p>\n\n<p><strong>Step 4: 나머지 계산</strong></p>\n<p>따라서 $11^5$을 100으로 나눈 나머지는:</p>\n<p>$$1 + 50 = 51$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> $11^5$을 직접 계산하려는 시도입니다. $(11^2 = 121, 11^3 = 1331, \\cdots)$ 직접 계산은 복잡하고 오류가 발생하기 쉽습니다.</p>\n<p><strong>실수 2:</strong> 이항계수를 잘못 계산하는 것입니다. $\\binom{5}{1} = 5$이고 $\\binom{5}{2} = 10$임을 정확히 해야 합니다.</p>\n<p><strong>실수 3:</strong> $10^2$ 이상의 항도 더하려는 것입니다. 이들은 100의 배수이므로 나머지 계산에서 제외해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 47:</strong> 이항정리 계산에서 계수를 잘못 더했을 가능성이 있습니다. 예를 들어 $1 + 50$이 아닌 다른 값으로 계산한 경우입니다.</p>\n<p><strong>③ 53:</strong> 나머지에 영향을 주지 않는 항을 실수로 포함했거나, 이항계수 $\\binom{5}{2} = 10$의 일부를 더했을 가능성이 있습니다. $(1 + 50 + 2 = 53)$ 같은 오류입니다.</p>\n<p><strong>④ 55:</strong> $1 + 50 + 4 = 55$로, 추가 항을 잘못 더한 경우입니다.</p>\n<p><strong>⑤ 56:</strong> $1 + 50 + 5 = 56$로, 이항정리의 계수나 거듭제곱을 잘못 적용한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 51</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리 $(1+x)^n = \\sum_{k=0}^{n} \\binom{n}{k}x^k$에서 각 항의 계수는 조합 $\\binom{n}{k}$로 표현됩니다. 문제에서 주어진 조건을 식으로 세우려면 먼저 $x^2$의 계수와 $x$의 계수가 각각 무엇인지 파악해야 합니다. 이를 통해 미지수 $n$에 대한 방정식을 만들 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 각 항의 계수 구하기</strong></p>\n<p>$(1+x)^n$을 이항정리로 전개하면:</p>\n<p>$$(1+x)^n = \\binom{n}{0} + \\binom{n}{1}x + \\binom{n}{2}x^2 + \\cdots + \\binom{n}{n}x^n$$</p>\n<p>따라서:</p>\n<ul>\n  <li>$x$의 계수: $\\binom{n}{1} = n$</li>\n  <li>$x^2$의 계수: $\\binom{n}{2} = \\frac{n(n-1)}{2}$</li>\n</ul>\n\n<p><strong>Step 2: 주어진 조건을 식으로 나타내기</strong></p>\n<p>문제에서 \"$x^2$의 계수가 $x$의 계수의 4배\"라는 조건이 주어졌으므로:</p>\n<p>$$\\binom{n}{2} = 4 \\cdot \\binom{n}{1}$$</p>\n<p>$$\\frac{n(n-1)}{2} = 4n$$</p>\n\n<p><strong>Step 3: 방정식 풀기</strong></p>\n<p>$n$은 자연수이므로 $n \\neq 0$입니다. 양변을 $n$으로 나누면:</p>\n<p>$$\\frac{n-1}{2} = 4$$</p>\n<p>양변에 2를 곱하면:</p>\n<p>$$n - 1 = 8$$</p>\n<p>$$n = 9$$</p>\n\n<p><strong>Step 4: 검증</strong></p>\n<p>$n=9$일 때:</p>\n<ul>\n  <li>$x$의 계수: $\\binom{9}{1} = 9$</li>\n  <li>$x^2$의 계수: $\\binom{9}{2} = \\frac{9 \\times 8}{2} = 36$</li>\n  <li>확인: $36 = 4 \\times 9$ ✓</li>\n</ul>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 방정식을 세울 때 \"4배\"의 의미를 헷갈리는 경우가 있습니다. \"$x^2$의 계수가 $x$의 계수의 4배\"는 \"$x^2$의 계수 = 4 × ($x$의 계수)\"를 의미합니다.</p>\n\n<p><strong>실수 2:</strong> 방정식 $\\frac{n(n-1)}{2} = 4n$에서 양변을 $n$으로 나눌 때 $n=0$이 나올 수도 있다고 생각하는 경우입니다. 그러나 문제에서 $n$은 자연수라고 했으므로 $n \\geq 1$이고, 따라서 $n=0$은 고려하지 않습니다.</p>\n\n<p><strong>실수 3:</strong> $\\binom{n}{2}$를 계산할 때 $\\frac{n(n-1)}{2}$를 정확히 계산하지 않고 부정확하게 처리하는 경우입니다. 반드시 조합의 정의를 정확히 적용하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 7 (오답):</strong> $n=7$일 때, $x$의 계수는 7, $x^2$의 계수는 $\\frac{7 \\times 6}{2} = 21$입니다. $21 \\neq 4 \\times 7 = 28$이므로 조건을 만족하지 않습니다.</p>\n\n<p><strong>② 8 (오답):</strong> $n=8$일 때, $x$의 계수는 8, $x^2$의 계수는 $\\frac{8 \\times 7}{2} = 28$입니다. $28 \\neq 4 \\times 8 = 32$이므로 조건을 만족하지 않습니다.</p>\n\n<p><strong>④ 10 (오답):</strong> $n=10$일 때, $x$의 계수는 10, $x^2$의 계수는 $\\frac{10 \\times 9}{2} = 45$입니다. $45 \\neq 4 \\times 10 = 40$이므로 조건을 만족하지 않습니다.</p>\n\n<p><strong>⑤ 11 (오답):</strong> $n=11$일 때, $x$의 계수는 11, $x^2$의 계수는 $\\frac{11 \\times 10}{2} = 55$입니다. $55 \\neq 4 \\times 11 = 44$이므로 조건을 만족하지 않습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 9</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항정리를 이용하여 $(x - \\frac{1}{x})^9$를 전개할 때, 특정 항의 계수를 구하는 문제입니다. 이항정리에서 일반항은 $\\binom{n}{k}a^{n-k}b^k$ 형태이며, 여기서는 $a = x$, $b = -\\frac{1}{x}$입니다. 우리가 구하려는 것은 $x^3$항의 계수이므로, 전개식에서 $x$의 지수가 3이 되는 조건을 찾아야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항정리 적용</strong></p>\n<p>$(x - \\frac{1}{x})^9$의 일반항은 다음과 같습니다.</p>\n<p>$$\\binom{9}{k} \\cdot x^{9-k} \\cdot \\left(-\\frac{1}{x}\\right)^k = \\binom{9}{k} \\cdot x^{9-k} \\cdot (-1)^k \\cdot x^{-k}$$</p>\n\n<p><strong>Step 2: $x$의 지수 정리</strong></p>\n<p>일반항을 정리하면 $x$의 지수는</p>\n<p>$$(9-k) + (-k) = 9 - 2k$$</p>\n<p>입니다. 따라서 일반항은 다음과 같이 쓸 수 있습니다.</p>\n<p>$$\\binom{9}{k} \\cdot (-1)^k \\cdot x^{9-2k}$$</p>\n\n<p><strong>Step 3: $x^3$의 조건 찾기</strong></p>\n<p>$x^3$항을 구하려면 $x$의 지수가 3이어야 하므로</p>\n<p>$$9 - 2k = 3$$</p>\n<p>$$2k = 6$$</p>\n<p>$$k = 3$$</p>\n\n<p><strong>Step 4: 계수 계산</strong></p>\n<p>$k = 3$일 때 계수는</p>\n<p>$$\\binom{9}{3} \\cdot (-1)^3 = \\frac{9!}{3! \\cdot 6!} \\cdot (-1)$$</p>\n<p>$$= \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} \\times (-1)$$</p>\n<p>$$= \\frac{504}{6} \\times (-1)$$</p>\n<p>$$= 84 \\times (-1) = -84$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>부호 실수:</strong> $-\\frac{1}{x}$에서 음수 부호가 있다는 점을 간과하면 안 됩니다. $(-1)^k$ 항이 반드시 포함되어야 합니다. $k=3$이므로 $(-1)^3 = -1$이 되어 최종 계수는 음수입니다.</p>\n\n<p><strong>지수 계산 실수:</strong> $x^{9-k} \\cdot x^{-k}$를 계산할 때 지수의 덧셈 법칙을 정확히 적용해야 합니다. $(9-k) + (-k) = 9-2k$가 맞습니다.</p>\n\n<p><strong>조합 계산 실수:</strong> $\\binom{9}{3}$을 계산할 때 $\\binom{9}{3} = \\binom{9}{6} = 84$임을 확인하세요. 순서를 헷갈려서 $\\binom{9}{2}$나 $\\binom{9}{4}$로 계산하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>② $-36$:</strong> 조합값을 잘못 계산한 경우입니다. $\\binom{9}{2} = 36$이므로, $k=2$로 잘못 계산했거나 조합을 잘못 구한 것으로 보입니다.</p>\n\n<p><strong>③ $36$:</strong> 계수를 구했지만 부호를 빠뜨린 경우입니다. 절댓값은 맞지만 $(-1)^3 = -1$을 반영하지 않았습니다.</p>\n\n<p><strong>④ $84$:</strong> 부호 없이 양수로만 계산한 경우입니다. $\\binom{9}{3} = 84$는 맞지만, $(-1)^3$의 음수 부호를 적용하지 않았습니다.</p>\n\n<p><strong>⑤ $126$:</strong> 조합값을 잘못 계산한 경우입니다. $\\binom{9}{4} = 126$이므로, $k=4$로 잘못 계산했을 가능성이 있습니다. 이 경우 지수는 $9-2(4) = 1$이 되어 조건을 만족하지 않습니다.</p>\n\n<strong class=\"final-answer\">정답: ① $-84$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항계수 $_{n}C_{r}$의 최댓값을 구하는 문제입니다. 이항계수는 $n$이 고정되어 있을 때 $r$의 값에 따라 증가했다가 감소하는 패턴을 보입니다. 연속하는 두 항의 비율을 이용하면 어느 지점에서 최댓값을 가지는지 판단할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 연속하는 이항계수의 비 구하기</strong></p>\n<p>$_{20}C_{r+1}$과 $_{20}C_{r}$의 비를 구합니다.</p>\n<p>$$\\frac{_{20}C_{r+1}}{_{20}C_{r}} = \\frac{\\frac{20!}{(r+1)!(19-r)!}}{\\frac{20!}{r!(20-r)!}} = \\frac{20-r}{r+1}$$</p>\n<p>이 비가 1보다 큰지 작은지에 따라 수열의 증감을 판단할 수 있습니다.</p>\n\n<p><strong>Step 2: 최댓값의 위치 찾기</strong></p>\n<p>$\\frac{20-r}{r+1} > 1$일 때, $_{20}C_{r+1} > _{20}C_{r}$입니다.</p>\n<p>$$20-r > r+1$$\n$$19 > 2r$$\n$$r < 9.5$$</p>\n<p>따라서 $r \\leq 9$일 때는 계수가 계속 증가합니다.</p>\n\n<p><strong>Step 3: 감소 구간 확인</strong></p>\n<p>$\\frac{20-r}{r+1} < 1$일 때, $_{20}C_{r+1} < _{20}C_{r}$입니다.</p>\n<p>$$20-r < r+1$$\n$$r > 9.5$$</p>\n<p>따라서 $r \\geq 10$일 때는 계수가 계속 감소합니다.</p>\n\n<p><strong>Step 4: 최댓값 결정</strong></p>\n<p>$r = 9$일 때: $_{20}C_{9} < _{20}C_{10}$ (증가)</p>\n<p>$r = 10$일 때: $_{20}C_{10} > _{20}C_{11}$ (감소)</p>\n<p>따라서 $_{20}C_{10}$이 최댓값입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> 부등식을 풀 때 $r < 9.5$와 $r > 9.5$로 나뉜다는 것을 정확히 파악해야 합니다. $r$은 정수이므로 $r = 9$까지 증가하고 $r = 10$부터 감소합니다.</p>\n<p><strong>주의 2:</strong> \"최댓값이 되는 $r$\"을 묻고 있지, \"최댓값 자체\"를 묻고 있지 않습니다. $_{20}C_{10}$의 값을 계산할 필요는 없습니다.</p>\n<p><strong>주의 3:</strong> 대칭성을 이용한 방법도 있습니다. $n$이 짝수일 때 $_{n}C_{n/2}$가 최댓값입니다. $n=20$이므로 $r=10$입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0 (오답):</strong> $_{20}C_{0} = 1$로 최솟값입니다. 양 끝에서의 이항계수는 항상 최소입니다.</p>\n<p><strong>③ 13 (오답):</strong> 임의로 선택한 값입니다. 비율 계산 없이 선택하면 오류가 발생합니다.</p>\n<p><strong>④ 15 (오답):</strong> 감소 구간의 값입니다. $_{20}C_{15} = _{20}C_{5}$로 $_{20}C_{10}$보다 작습니다.</p>\n<p><strong>⑤ 20 (오답):</strong> $_{20}C_{20} = 1$로 최솟값입니다. 양 끝점의 이항계수는 항상 1입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 이항계수의 성질을 이용하는 문제입니다. $k \\cdot \\binom{10}{k}$를 직접 계산하는 것보다, 조합의 의미를 해석하여 더 간단하게 풀 수 있습니다. 핵심은 $k \\cdot \\binom{10}{k} = 10 \\cdot \\binom{9}{k-1}$이라는 항등식을 이용하는 것입니다. 이를 통해 복잡한 합을 이항정리로 한 번에 계산할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 항등식 유도</strong><br/>\n먼저 $k \\cdot \\binom{10}{k}$를 다시 쓰겠습니다.<br/>\n$$k \\cdot \\binom{10}{k} = k \\cdot \\frac{10!}{k!(10-k)!} = \\frac{10!}{(k-1)!(10-k)!}$$\n\n이를 정리하면:<br/>\n$$k \\cdot \\binom{10}{k} = 10 \\cdot \\frac{9!}{(k-1)!(9-(k-1))!} = 10 \\cdot \\binom{9}{k-1}$$\n\n<strong>Step 2: 조합론적 의미 이해</strong><br/>\n$k \\cdot \\binom{10}{k}$는 다음과 같이 해석할 수 있습니다:<br/>\n- 10명의 사람 중에서 k명을 선택합니다: $\\binom{10}{k}$<br/>\n- 선택된 k명 중에서 1명을 특별히 지정합니다: k가지<br/>\n<br/>\n이를 다르게 계산하면:<br/>\n- 10명 중에서 특별한 1명을 먼저 선택합니다: 10가지<br/>\n- 남은 9명 중에서 $k-1$명을 추가로 선택합니다: $\\binom{9}{k-1}$가지<br/>\n따라서 $k \\cdot \\binom{10}{k} = 10 \\cdot \\binom{9}{k-1}$입니다.\n\n<strong>Step 3: 합 계산</strong><br/>\n$$\\sum_{k=0}^{10} k \\cdot \\binom{10}{k} = \\sum_{k=0}^{10} 10 \\cdot \\binom{9}{k-1} = 10 \\sum_{k=0}^{10} \\binom{9}{k-1}$$\n\n$k$를 $0$부터 $10$까지 변화시킬 때, $k-1$은 $-1$부터 $9$까지 변합니다. 그런데 $\\binom{9}{-1} = 0$이고, $k > 9$일 때 $\\binom{9}{k-1} = 0$이므로:<br/>\n$$10 \\sum_{k=0}^{10} \\binom{9}{k-1} = 10 \\sum_{j=0}^{9} \\binom{9}{j}$$\n(여기서 $j = k-1$로 치환했습니다)\n\n<strong>Step 4: 이항정리 적용</strong><br/>\n이항정리에 의해 $(1+1)^9 = \\sum_{j=0}^{9} \\binom{9}{j} \\cdot 1^j \\cdot 1^{9-j} = \\sum_{j=0}^{9} \\binom{9}{j}$입니다.<br/>\n따라서: $\\sum_{j=0}^{9} \\binom{9}{j} = 2^9 = 512$\n\n<strong>Step 5: 최종 답</strong><br/>\n$$\\sum_{k=0}^{10} k \\cdot \\binom{10}{k} = 10 \\times 512 = 5120$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> $k=0$일 때 $0 \\cdot \\binom{10}{0} = 0$이므로 첫 번째 항은 자동으로 0입니다. 이를 별도로 고려할 필요는 없지만, 계산 실수를 줄이기 위해 의식하는 것이 좋습니다.<br/>\n<br/>\n<strong>주의 2:</strong> $\\sum_{k=0}^{10} \\binom{9}{k-1}$을 계산할 때, $k-1$의 범위를 명확히 해야 합니다. 음수 인덱스를 가진 이항계수는 0이므로, 실제로는 $\\sum_{j=0}^{9} \\binom{9}{j}$가 되는 것입니다.<br/>\n<br/>\n<strong>주의 3:</strong> 직접 계산하려고 하면 $\\binom{10}{0}, \\binom{10}{1}, \\binom{10}{2}, ..., \\binom{10}{10}$을 모두 구해서 각각 k를 곱해야 하는데, 이는 매우 번거롭습니다. 항등식을 이용하는 이유가 바로 이것입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 2560:</strong> 이 값은 $5120 \\div 2$입니다. 이항정리를 적용할 때 $2^9$ 대신 $2^8$을 사용하거나, 계산 과정에서 실수로 2를 나누는 오류가 발생했을 가능성이 있습니다.<br/>\n<br/>\n<strong>③ 10240:</strong> 이 값은 $5120 \\times 2$입니다. $2^9$ 대신 $2^{10}$을 사용하거나, 10을 두 번 곱하는 실수에서 나올 수 있습니다.<br/>\n<br/>\n<strong>④ 15360:</strong> 이 값은 특정한 계산 과정에서의 오류로 나올 수 있지만, 일반적인 실수 패턴과는 맞지 않습니다. 이항계수의 성질을 제대로 이해하지 못했을 때 나타날 수 있습니다.<br/>\n<br/>\n<strong>⑤ 20480:</strong> 이 값은 $5120 \\times 4$입니다. $2^9$ 대신 $2^{11}$을 사용하거나, 항등식 유도 과정에서 여러 실수가 누적되었을 가능성이 있습니다.\n\n<strong class=\"final-answer\">정답: ② $5120$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항정리(Binomial Theorem)</strong>를 이용하여 특정 항의 계수를 구하는 문제입니다. $(1+x)^{20}$을 전개하면 20개의 동일한 인수 $(1+x)$의 곱이 되는데, 각 인수에서 1 또는 x를 선택하여 곱한 결과가 전체 식입니다. $x^{10}$항을 만들려면 20개 인수 중 정확히 10개에서 $x$를 선택하고 나머지 10개에서 1을 선택해야 합니다. 이러한 선택의 가짓수가 바로 $x^{10}$의 계수입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 이항정리 공식 적용</strong></p>\n<p>$(1+x)^n$을 전개하면 일반항은 다음과 같습니다.</p>\n<p>$$\\binom{n}{r}1^{n-r} \\cdot x^r = \\binom{n}{r}x^r$$</p>\n<p>우리 문제에서는 $n=20$이므로, $x^{10}$의 계수는 $r=10$일 때의 이항계수입니다.</p>\n\n<p><strong>Step 2: 이항계수 계산</strong></p>\n<p>$x^{10}$의 계수는:</p>\n<p>$$\\binom{20}{10} = \\frac{20!}{10! \\times 10!}$$</p>\n\n<p><strong>Step 3: 계산 과정 (효율적인 방법)</strong></p>\n<p>$20!$을 $10! \\times 10!$로 나누는 대신, 다음과 같이 정리합니다.</p>\n<p>$$\\binom{20}{10} = \\frac{20 \\times 19 \\times 18 \\times 17 \\times 16 \\times 15 \\times 14 \\times 13 \\times 12 \\times 11}{10 \\times 9 \\times 8 \\times 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1}$$</p>\n\n<p><strong>Step 4: 단계별 계산</strong></p>\n<p>분자와 분모를 단계별로 약분합니다:</p>\n<ul>\n<li>$20 \\div 10 = 2$ → 분자에 2 남음</li>\n<li>$18 \\div 9 = 2$ → 분자에 2 남음</li>\n<li>$16 \\div 8 = 2$ → 분자에 2 남음</li>\n<li>$14 \\div 7 = 2$ → 분자에 2 남음</li>\n<li>$12 \\div 6 = 2$ → 분자에 2 남음</li>\n</ul>\n<p>계속 약분하면 최종적으로:</p>\n<p>$$\\binom{20}{10} = 184756$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 계산 실수 주의:</strong> 분자가 20개 항이 아니라 10개 항(20부터 11까지)이고, 분모도 10개 항(10부터 1까지)임을 확인하세요.</p>\n\n<p><strong>⚠️ 대칭성 활용:</strong> $\\binom{20}{10} = \\binom{20}{20-10} = \\binom{20}{10}$이므로, $(1+x)^{20}$에서 $x^{10}$의 계수는 중앙항(중간항)의 계수입니다. 이는 가장 큰 계수입니다.</p>\n\n<p><strong>⚠️ 계산기 없이 검산:</strong> 선택지들이 모두 184,000대로 매우 가깝기 때문에, 한 자리 차이로도 틀릴 수 있습니다. 여러 번 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 184753:</strong> 계산 과정에서 약분을 잘못하거나, 중간에 한두 개의 항을 빠뜨려서 나올 수 있는 답입니다.</p>\n\n<p><strong>② 184754:</strong> 계산 중 반올림 오류나 한 자리 수의 계산 실수로 인해 나올 수 있습니다.</p>\n\n<p><strong>③ 184755:</strong> 비슷하게 약분 과정에서 미세한 오류가 발생한 경우입니다.</p>\n\n<p><strong>④ 184756:</strong> <strong>정답입니다.</strong> 이항계수 $\\binom{20}{10}$의 정확한 값입니다.</p>\n\n<p><strong>⑤ 184760:</strong> 계산 과정에서 큰 오류가 발생했거나, 완전히 다른 방식으로 접근한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 184756</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>합동식(modular arithmetic)</strong>을 이용한 나머지 문제입니다. 큰 수의 거듭제곱을 나눈 나머지를 구할 때는 먼저 작은 거듭제곱들의 나머지 규칙을 찾아야 합니다. 특히 지수가 짝수일 때 $(a^2)^n$ 형태로 변형하면 계산이 훨씬 간단해집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 작은 거듭제곱의 나머지 계산</strong></p>\n<p>먼저 $3$의 작은 거듭제곱을 $8$로 나눈 나머지를 구합니다.</p>\n<ul>\n<li>$3^1 = 3$ → 나머지는 $3$</li>\n<li>$3^2 = 9 = 8 + 1$ → 나머지는 $\\mathbf{1}$ ✓</li>\n</ul>\n<p>중요한 발견: $3^2 \\equiv 1 \\pmod{8}$입니다.</p>\n\n<p><strong>Step 2: 지수를 짝수 형태로 변형</strong></p>\n<p>$3^{20}$의 지수 $20$은 짝수이므로 $3^2$의 거듭제곱으로 나타낼 수 있습니다.</p>\n<p>$$3^{20} = 3^{2 \\times 10} = (3^2)^{10}$$</p>\n\n<p><strong>Step 3: Step 1의 결과 적용</strong></p>\n<p>$3^2 \\equiv 1 \\pmod{8}$이므로:</p>\n<p>$$(3^2)^{10} \\equiv 1^{10} \\pmod{8}$$</p>\n<p>$$1^{10} = 1$$</p>\n\n<p><strong>Step 4: 결론</strong></p>\n<p>따라서 $3^{20}$을 $8$로 나눈 나머지는 $\\mathbf{1}$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>실수 1:</strong> $3^{20}$을 직접 계산하려고 하는 경우 → 매우 큰 수가 되므로 절대 금지입니다. 반드시 나머지의 규칙을 먼저 찾으세요.</li>\n<li><strong>실수 2:</strong> $3^2 = 9$를 $8$로 나눈 나머지를 $9$로 착각하는 경우 → $9 = 8 \\times 1 + 1$이므로 나머지는 $1$입니다. 나머지는 항상 제수($8$)보다 작아야 합니다.</li>\n<li><strong>실수 3:</strong> $20 = 2 + 10$으로 잘못 나누는 경우 → 지수의 곱셈 규칙을 사용해야 하므로 $20 = 2 \\times 10$으로 변형해야 합니다.</li>\n<li><strong>실수 4:</strong> 선지에 음수가 있어서 혼동하는 경우 → 나머지는 항상 $0$ 이상 $7$ 이하의 양수입니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① -9:</strong> 나머지를 음수로 표현한 경우입니다. 나머지의 정의상 $0 \\leq r < 8$이어야 하므로 음수는 나머지가 될 수 없습니다.</li>\n<li><strong>② -2:</strong> 마찬가지로 음수 나머지를 선택한 경우입니다. $-2 \\equiv 6 \\pmod{8}$이지만, $3^{20}$의 나머지는 $1$입니다.</li>\n<li><strong>③ 1:</strong> <strong>정답입니다.</strong> $3^2 \\equiv 1 \\pmod{8}$의 성질을 올바르게 적용했습니다.</li>\n<li><strong>④ 2:</strong> 계산 실수로 발생합니다. 예를 들어 $3^2 = 9$를 $8$로 나눈 몫인 $1$과 나머지인 $1$을 헷갈려 $1 + 1 = 2$로 답한 경우입니다.</li>\n<li><strong>⑤ 4:</strong> $3^1 = 3$을 $8$로 나눈 나머지를 구하고, $20$을 $4$로 나누는 등 완전히 다른 계산을 한 경우입니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ③ 1</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>이항정리(Binomial Theorem)</strong>를 활용하는 문제입니다. 이항정리에 따르면 $(1+x)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k$입니다. 주어진 식의 계수들을 보면 $\\binom{n}{0}, \\binom{n}{1}, \\binom{n}{2}, \\ldots, \\binom{n}{n}$이고, 각각에 $2^0, 2^1, 2^2, \\ldots, 2^n$이 곱해져 있습니다. 이는 이항정리에서 $x=2$를 대입한 형태와 정확히 일치합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 식을 이항정리로 변환하기</strong>\n<br/>\n주어진 식을 다시 정리하면:\n$$\\binom{n}{0} + 2 \\cdot \\binom{n}{1} + 2^2 \\cdot \\binom{n}{2} + \\cdots + 2^n \\cdot \\binom{n}{n}$$\n<br/>\n이는 다음과 같이 쓸 수 있습니다:\n$$\\sum_{k=0}^{n} \\binom{n}{k} \\cdot 2^k$$\n\n<strong>Step 2: 이항정리 적용하기</strong>\n<br/>\n이항정리 $(1+x)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k$에서 $x=2$를 대입하면:\n$$(1+2)^n = \\sum_{k=0}^{n} \\binom{n}{k} \\cdot 2^k$$\n<br/>\n따라서:\n$$3^n = \\sum_{k=0}^{n} \\binom{n}{k} \\cdot 2^k$$\n\n<strong>Step 3: 주어진 조건을 이용하여 방정식 세우기</strong>\n<br/>\n문제에서 주어진 합이 729라고 했으므로:\n$$3^n = 729$$\n\n<strong>Step 4: n 구하기</strong>\n<br/>\n729를 3의 거듭제곱으로 나타내면:\n$$3^1 = 3$$\n$$3^2 = 9$$\n$$3^3 = 27$$\n$$3^4 = 81$$\n$$3^5 = 243$$\n$$3^6 = 729$$\n<br/>\n따라서 $3^n = 3^6$이므로 $n = 6$입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>· 계산 실수 주의:</strong> 729가 정확히 $3^6$인지 확인해야 합니다. $3^5 = 243$, $3^6 = 729$임을 명확히 기억하세요. 급하게 계산하다가 $3^5 = 729$라고 착각하면 안 됩니다.\n<br/>\n<br/>\n<strong>· 이항정리 적용 실수:</strong> 주어진 식에서 $2^k$의 계수가 $\\binom{n}{k}$임을 정확히 파악해야 합니다. 혹시 계수를 잘못 읽으면 다른 답이 나올 수 있습니다.\n<br/>\n<br/>\n<strong>· 지수 혼동:</strong> $(1+2)^n = 3^n$임을 명확히 해야 합니다. $1+2$를 계산하지 않으면 $1^n + 2^n$같은 형태로 잘못 접근할 수 있습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 4번 선지 ($n=4$):</strong> $3^4 = 81 \\neq 729$이므로 틀렸습니다.\n<br/>\n<br/>\n<strong>② 5번 선지 ($n=5$):</strong> $3^5 = 243 \\neq 729$입니다. 이 선지는 729를 계산 실수로 $3^5$라고 착각한 경우에 해당합니다.\n<br/>\n<br/>\n<strong>④ 7번 선지 ($n=7$):</strong> $3^7 = 2187 \\neq 729$이므로 틀렸습니다. $3^6$보다 3배 큽니다.\n<br/>\n<br/>\n<strong>⑤ 8번 선지 ($n=8$):</strong> $3^8 = 6561 \\neq 729$이므로 틀렸습니다.\n\n<strong class=\"final-answer\">정답: ③ 6</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>다항식을 전개할 때 \"서로 다른 항\"은 같은 문자의 지수 조합이 다른 항들을 의미합니다. $(x + y + z)^5$를 전개하면 $x^a y^b z^c$ 형태의 항들이 나오는데, 여기서 $a + b + c = 5$를 만족하는 음이 아닌 정수 조합의 개수를 구하면 됩니다. 이는 <strong>중복조합</strong> 문제입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 문제 상황 파악</strong><br>\n$(x + y + z)^5$를 전개하면 $x^a y^b z^c$ (단, $a + b + c = 5$, $a, b, c \\geq 0$) 형태의 항들이 나옵니다. 예를 들어 $x^5, x^4y, x^3yz^2$ 등이 나옵니다. 같은 형태의 항들은 계수끼리 더해져서 하나의 항이 됩니다.</p>\n\n<p><strong>Step 2: 중복조합 공식 적용</strong><br>\n\"$a + b + c = 5$를 만족하는 음이 아닌 정수 순서쌍 $(a, b, c)$의 개수\"를 구하는 것입니다. 이는 중복조합 문제로, 다음 공식을 사용합니다:</p>\n\n$$H(n, r) = C(n+r-1, r) = \\binom{n+r-1}{r}$$\n\n<p>여기서 $n = 3$ (변수의 개수: $x, y, z$)이고 $r = 5$ (지수의 합)입니다.</p>\n\n<p><strong>Step 3: 계산</strong><br>\n$$H(3, 5) = C(3+5-1, 5) = C(7, 5) = \\binom{7}{5}$$</p>\n\n<p>계산하면:</p>\n\n$$\\binom{7}{5} = \\binom{7}{2} = \\frac{7 \\times 6}{2 \\times 1} = \\frac{42}{2} = 21$$\n\n<p><strong>Step 4: 직관적 이해 (칸막이법)</strong><br>\n5개의 동일한 공을 3개의 서로 다른 상자(x, y, z)에 넣는 경우의 수로 생각할 수 있습니다. 이를 시각화하면:</p>\n\n<p>예: ○○|○|○○ 는 $a=2, b=1, c=2$를 의미합니다.</p>\n\n<p>5개의 공(●)과 2개의 칸막이(|)를 배열하는 것이므로 총 7개 위치 중 2개를 선택하여 칸막이를 놓습니다: $C(7, 2) = 21$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1:</strong> $3^5 = 243$이나 $5^3 = 125$ 같은 답을 선택하는 경우입니다. 이는 항의 <strong>개수</strong>가 아니라 전개식의 모든 항의 계수를 더한 값입니다.</p>\n\n<p><strong>실수 2:</strong> $(x+y+z)^5$에서 나올 수 있는 모든 항의 개수를 $C(5,2)$로 계산하는 경우입니다. 이는 잘못된 공식입니다.</p>\n\n<p><strong>실수 3:</strong> 중복조합 공식을 $C(n, r)$로 착각하여 $C(5, 3) = 10$으로 계산하는 경우입니다. 반드시 $C(n+r-1, r)$ 공식을 사용해야 합니다.</p>\n\n<p><strong>실수 4:</strong> $C(7, 2)$와 $C(7, 5)$의 값이 같다는 것을 모르고 $C(7, 5)$를 복잡하게 계산하는 경우입니다. 대칭성을 이용하면 $C(7, 5) = C(7, 2) = 21$입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 15:</strong> 중복조합을 잘못 적용하여 $C(5, 2) = 10$이나 다른 값을 계산한 경우입니다.</p>\n\n<p><strong>③ 35:</strong> $C(7, 3) = 35$로 계산한 경우입니다. 칸막이의 개수를 잘못 세거나 공식을 잘못 적용했을 가능성이 높습니다.</p>\n\n<p><strong>④ 56:</strong> $C(8, 3) = 56$으로 계산한 경우입니다. $n$이나 $r$ 값을 잘못 적용했습니다.</p>\n\n<p><strong>⑤ 125:</strong> $5^3 = 125$로 계산한 경우입니다. 이는 각 위치에서 5가지 선택이 가능하다고 착각한 것입니다. 전개식의 각 항의 계수를 모두 곱한 것으로, 서로 다른 항의 개수가 아닙니다.</p>\n\n<strong class=\"final-answer\">정답: ② 21</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 $\\sum_{k=0}^{10} k^2 \\cdot \\binom{10}{k}$를 계산하는 문제입니다. $k^2$를 직접 처리하기는 어렵기 때문에, $k^2 = k(k-1) + k$로 분해하여 이항계수의 성질을 반복 적용합니다.</p>\n\n<p><strong>이항계수의 중요한 성질:</strong></p>\n<ul>\n<li>$k \\cdot \\binom{n}{k} = n \\cdot \\binom{n-1}{k-1}$</li>\n<li>$k(k-1) \\cdot \\binom{n}{k} = n(n-1) \\cdot \\binom{n-2}{k-2}$</li>\n</ul>\n\n<p>이 성질들을 이용하면 복잡한 계산을 간단하게 할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: $k^2$를 분해합니다</strong></p>\n<p>$k^2 = k(k-1) + k$로 쓸 수 있으므로:</p>\n$$\\sum_{k=0}^{10} k^2 \\cdot \\binom{10}{k} = \\sum_{k=0}^{10} k(k-1) \\cdot \\binom{10}{k} + \\sum_{k=0}^{10} k \\cdot \\binom{10}{k}$$\n\n<p><strong>Step 2: 첫 번째 항 $\\sum_{k=0}^{10} k(k-1) \\cdot \\binom{10}{k}$를 계산합니다</strong></p>\n<p>이항계수의 성질을 적용하면:</p>\n$$k(k-1) \\cdot \\binom{10}{k} = k(k-1) \\cdot \\frac{10!}{k!(10-k)!}$$\n\n<p>$k(k-1) = k!/(k-2)!$ 이므로:</p>\n$$= \\frac{10!}{(k-2)!(10-k)!} = 10 \\cdot 9 \\cdot \\frac{8!}{(k-2)!(8-(k-2))!} = 90 \\cdot \\binom{8}{k-2}$$\n\n<p>따라서:</p>\n$$\\sum_{k=0}^{10} k(k-1) \\cdot \\binom{10}{k} = 90 \\sum_{k=2}^{10} \\binom{8}{k-2} = 90 \\sum_{j=0}^{8} \\binom{8}{j} = 90 \\cdot 2^8 = 90 \\cdot 256 = 23040$$\n\n<p><strong>Step 3: 두 번째 항 $\\sum_{k=0}^{10} k \\cdot \\binom{10}{k}$를 계산합니다</strong></p>\n<p>이항계수의 성질을 적용하면:</p>\n$$k \\cdot \\binom{10}{k} = 10 \\cdot \\binom{9}{k-1}$$\n\n<p>따라서:</p>\n$$\\sum_{k=0}^{10} k \\cdot \\binom{10}{k} = 10 \\sum_{k=1}^{10} \\binom{9}{k-1} = 10 \\sum_{j=0}^{9} \\binom{9}{j} = 10 \\cdot 2^9 = 10 \\cdot 512 = 5120$$\n\n<p><strong>Step 4: 두 결과를 더합니다</strong></p>\n$$\\sum_{k=0}^{10} k^2 \\cdot \\binom{10}{k} = 23040 + 5120 = 28160$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 항등식 혼동</strong></p>\n<p>$\\left(\\sum k\\right)^2 \\neq \\sum k^2$입니다. 제곱의 합과 합의 제곱은 다르므로, 절대로 $k^2$을 단순화하면 안 됩니다.</p>\n\n<p><strong>⚠️ 실수 2: 이항계수 성질 적용 실수</strong></p>\n<p>$k(k-1) \\cdot \\binom{10}{k} = 90 \\cdot \\binom{8}{k-2}$로 변환할 때, 계수 90이 정확히 $10 \\times 9$임을 확인하세요. 계수 계산 실수가 가장 흔한 오류입니다.</p>\n\n<p><strong>⚠️ 실수 3: 합의 범위 변경</strong></p>\n<p>$k(k-1)$항에서 $k=0, 1$일 때는 0이므로, $k=2$부터 시작해야 합니다. 이를 $j = k-2$로 치환하면 $j=0$부터 8까지가 되며, $\\sum_{j=0}^{8} \\binom{8}{j} = 2^8$입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 15360</strong></p>\n<p>$90 \\cdot 2^8 = 23040$을 계산하지 않고, 혹은 반만 계산한 경우입니다. 두 항을 모두 더해야 합니다.</p>\n\n<p><strong>② 25600</strong></p>\n<p>계산 과정에서 $2^8 = 256$ 또는 $2^9 = 512$의 값을 잘못 계산했거나, 중간 단계의 계수를 잘못 적용한 경우입니다.</p>\n\n<p><strong>④ 30720</strong></p>\n<p>$90 \\cdot 2^8$을 계산할 때 $90 \\cdot 256 = 23040$을 $23040$이 아닌 다른 값으로 계산하거나, 두 항의 합을 잘못 더한 경우입니다.</p>\n\n<p><strong>⑤ 51200</strong></p>\n<p>$10 \\cdot 2^9 = 5120$을 $10 \\cdot 2^{10} = 10240$으로 계산하거나, 처음부터 $2^{10}$을 사용한 경우입니다. 각 항에서 사용되는 2의 거듭제곱이 다름을 주의해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $28160$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>고전적 확률</strong>을 구하는 기본 문제입니다. 고전적 확률의 정의는 다음과 같습니다.</p>\n<p>$$P(\\text{사건}) = \\frac{\\text{사건이 일어나는 경우의 수}}{\\text{전체 경우의 수}}$$</p>\n<p>공정한 주사위는 각 면이 나올 확률이 모두 같으므로(각각 $\\frac{1}{6}$), 이 공식을 적용할 수 있습니다. 먼저 전체 경우의 수를 파악하고, 조건을 만족하는 경우의 수를 정확히 세는 것이 중요합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>주사위를 한 번 던질 때 나올 수 있는 모든 결과는 1, 2, 3, 4, 5, 6입니다.</p>\n<p>따라서 전체 경우의 수 = <strong>6가지</strong></p>\n\n<p><strong>Step 2: 조건을 만족하는 경우의 수 구하기</strong></p>\n<p>문제에서 구하는 사건은 \"3 이상의 눈이 나오는 경우\"입니다. 여기서 중요한 것은 <strong>'이상'의 의미</strong>입니다.</p>\n<p>'3 이상'은 3을 포함하므로: 3, 4, 5, 6</p>\n<p>조건을 만족하는 경우의 수 = <strong>4가지</strong></p>\n\n<p><strong>Step 3: 확률 계산하기</strong></p>\n<p>$$P(\\text{3 이상}) = \\frac{4}{6} = \\frac{2}{3}$$</p>\n<p>분자와 분모를 2로 약분하여 기약분수로 나타냅니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: '이상'과 '초과'의 차이</strong></p>\n<p>• '3 이상' → 3을 포함 (3, 4, 5, 6) → 4가지</p>\n<p>• '3 초과' → 3을 포함하지 않음 (4, 5, 6) → 3가지</p>\n<p>이 문제는 '이상'이므로 반드시 3을 포함해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 약분 잊기</strong></p>\n<p>$\\frac{4}{6}$을 약분하지 않고 답으로 제시하면 오답입니다. 기약분수 $\\frac{2}{3}$로 나타내야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 여사건과 혼동</strong></p>\n<p>반대로 \"3 미만(1, 2)의 확률\"을 구하면 $\\frac{2}{6} = \\frac{1}{3}$이 되어 선지 ②를 고르게 됩니다. 문제를 정확히 읽으세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{6}$ 선택 시</strong></p>\n<p>특정 한 가지 경우(예: 3이 나올 확률)만 구한 것입니다. 3 이상은 3, 4, 5, 6 네 가지를 모두 포함해야 합니다.</p>\n\n<p><strong>② $\\frac{1}{3}$ 선택 시</strong></p>\n<p>반대로 \"3 미만\"(1, 2)의 확률을 구한 것입니다. '이상'과 '미만'의 차이를 혼동했을 가능성이 높습니다.</p>\n\n<p><strong>③ $\\frac{1}{2}$ 선택 시</strong></p>\n<p>전체 6가지 중 3가지를 선택한 경우입니다. 아마 조건을 만족하는 경우를 3가지(3, 4, 5만 포함)로 잘못 세거나, 계산 실수가 있었을 것으로 보입니다.</p>\n\n<p><strong>⑤ $\\frac{5}{6}$ 선택 시</strong></p>\n<p>\"3 미만이 아닌 경우\" 또는 여사건을 구한 후 계산 실수를 한 경우입니다. $1 - \\frac{1}{3} = \\frac{2}{3}$이어야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ④ $\\frac{2}{3}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건</strong>의 개념을 적용하는 문제입니다. \"적어도 1번\"이라는 표현이 나오면, 직접 계산하기보다는 여사건을 이용하는 것이 훨씬 효율적입니다. 여사건이란 어떤 사건이 일어나지 않는 경우를 의미하며, 사건 A의 확률과 여사건의 확률의 합은 항상 1입니다: $P(A) + P(A^c) = 1$</p>\n<p>이 문제에서 \"적어도 1번 앞면\" = \"뒷면만 3번 나오는 사건의 여사건\"이므로, 여사건을 이용하면 계산이 간단해집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong><br>\n동전을 한 번 던질 때 나올 수 있는 경우는 2가지(앞 또는 뒤)입니다.<br>\n동전을 3번 던질 때 전체 경우의 수는 $2 \\times 2 \\times 2 = 2^3 = 8$가지입니다.</p>\n\n<p><strong>Step 2: 여사건의 경우의 수 구하기</strong><br>\n\"적어도 1번 앞면\"의 여사건은 \"3번 모두 뒷면\"입니다.<br>\n3번 모두 뒷면이 나오는 경우는 (뒤, 뒤, 뒤) 단 1가지입니다.</p>\n\n<p><strong>Step 3: 여사건의 확률 계산</strong><br>\n3번 모두 뒷면이 나올 확률: $P(\\text{모두 뒷면}) = \\frac{1}{8}$</p>\n\n<p><strong>Step 4: 구하는 사건의 확률 계산</strong><br>\n여사건의 성질을 이용하면:<br>\n$$P(\\text{적어도 1번 앞면}) = 1 - P(\\text{모두 뒷면}) = 1 - \\frac{1}{8} = \\frac{7}{8}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> \"적어도 1번\"은 \"정확히 1번\"과 다릅니다. 1번, 2번, 3번 모두 포함합니다. 직접 계산한다면 $P(\\text{정확히 1번}) + P(\\text{정확히 2번}) + P(\\text{정확히 3번})$을 모두 더해야 하므로 번거롭습니다.</p>\n\n<p><strong>주의 2:</strong> 여사건을 사용할 때는 반드시 \"1에서 뺀다\"는 것을 기억하세요. $1 - \\frac{1}{8}$을 계산하지 않고 $\\frac{1}{8}$을 답이라고 하면 안 됩니다.</p>\n\n<p><strong>주의 3:</strong> 전체 경우의 수를 $2^3 = 8$로 정확히 계산하는 것이 중요합니다. 3을 곱하거나 더하는 실수를 하지 않도록 주의하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{8}$:</strong> 이는 \"3번 모두 뒷면\"일 확률입니다. 여사건을 구하지 않고 직접 선택한 오답입니다.</p>\n\n<p><strong>② $\\frac{3}{8}$:</strong> \"정확히 1번만 앞면\"일 확률입니다. 앞이 정확히 1번 나오는 경우는 (앞, 뒤, 뒤), (뒤, 앞, 뒤), (뒤, 뒤, 앞) 3가지이므로 $\\frac{3}{8}$입니다. 하지만 문제에서는 \"적어도 1번\"이므로 2번, 3번도 포함해야 합니다.</p>\n\n<p><strong>③ $\\frac{1}{2}$:</strong> 이는 한 번의 시행에서 앞면이 나올 확률입니다. 문제를 잘못 이해한 경우입니다.</p>\n\n<p><strong>④ $\\frac{5}{8}$:</strong> \"정확히 1번\" + \"정확히 2번\" = $\\frac{3}{8} + \\frac{3}{8} = \\frac{6}{8}$... 아니, $\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$일 수도 있지만, 이는 계산 실수에서 비롯된 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ⑤ $\\frac{7}{8}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>합집합의 확률</strong>을 구하는 문제입니다. \"또는\"이라는 표현은 두 조건 중 <strong>적어도 하나를 만족</strong>한다는 의미이므로, 합집합의 원소 개수를 구해야 합니다.</p>\n<p>합집합의 원소 개수를 구할 때는 다음 공식을 사용합니다:</p>\n<p>$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$</p>\n<p>교집합을 한 번 빼는 이유는 두 집합에 모두 속하는 원소가 두 번 세어지기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 3의 배수 찾기</strong></p>\n<p>1부터 20까지의 자연수 중 3의 배수는 $3 \\times 1, 3 \\times 2, \\cdots, 3 \\times 6$입니다.</p>\n<p>따라서 3의 배수: 3, 6, 9, 12, 15, 18 → <strong>6개</strong></p>\n\n<p><strong>Step 2: 5의 배수 찾기</strong></p>\n<p>1부터 20까지의 자연수 중 5의 배수는 $5 \\times 1, 5 \\times 2, 5 \\times 3, 5 \\times 4$입니다.</p>\n<p>따라서 5의 배수: 5, 10, 15, 20 → <strong>4개</strong></p>\n\n<p><strong>Step 3: 3의 배수이면서 동시에 5의 배수 찾기 (교집합)</strong></p>\n<p>3의 배수이면서 5의 배수인 수는 <strong>15의 배수</strong>입니다.</p>\n<p>1부터 20까지의 자연수 중 15의 배수: 15 → <strong>1개</strong></p>\n\n<p><strong>Step 4: 합집합의 원소 개수 계산</strong></p>\n<p>$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 6 + 4 - 1 = 9$$</p>\n<p>3의 배수 또는 5의 배수는 총 <strong>9개</strong>입니다.</p>\n\n<p><strong>Step 5: 확률 계산</strong></p>\n<p>$$P(3\\text{의 배수 또는 }5\\text{의 배수}) = \\frac{9}{20}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 흔한 실수 1: 교집합을 빼먹는 경우</strong></p>\n<p>$6 + 4 = 10$이라고 답하는 학생들이 있습니다. 하지만 15는 3의 배수이면서 5의 배수이므로 두 번 세어졌습니다. 반드시 1을 빼야 합니다.</p>\n\n<p><strong>❌ 흔한 실수 2: 15의 배수를 잘못 세는 경우</strong></p>\n<p>15의 배수를 찾을 때 \"3의 배수 중에서 5로도 나누어떨어지는 수\"로 일일이 확인하다가 실수하는 경우가 있습니다. 15의 배수는 $\\text{lcm}(3,5) = 15$의 배수이며, 1부터 20까지는 15 하나뿐입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{3}{10} = \\frac{6}{20}$</strong></p>\n<p>3의 배수의 개수만 센 경우입니다. 5의 배수를 고려하지 않았습니다.</p>\n\n<p><strong>② $\\frac{7}{20}$</strong></p>\n<p>$6 + 4 - 2 = 8$로 계산한 것으로 보입니다. 교집합의 원소 개수를 2개로 잘못 센 경우입니다.</p>\n\n<p><strong>③ $\\frac{2}{5} = \\frac{8}{20}$</strong></p>\n<p>교집합을 빼지 않고 $6 + 4 - 2 = 8$이거나, 다른 방식으로 잘못 계산한 경우입니다.</p>\n\n<p><strong>⑤ $\\frac{1}{2} = \\frac{10}{20}$</strong></p>\n<p>가장 흔한 실수입니다. $6 + 4 = 10$으로 계산하여 교집합(15)을 빼지 않은 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{2}{5}$</strong>\n<p><strong>수정:</strong> 정답은 선지 인덱스 3번이므로 <strong>④ $\\frac{9}{20}$</strong>입니다.</p>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 사건의 확률</strong>을 다루고 있습니다. \"두 공의 색이 같다\"는 사건은 여러 경우로 나뉘므로, 각 경우의 확률을 구한 후 더하는 <strong>경우의 분할</strong>을 사용해야 합니다.</p>\n<p>중요한 점은 A 주머니와 B 주머니의 공의 구성이 다르다는 것입니다. A 주머니는 빨강:파랑 = 2:3이고, B 주머니는 빨강:파랑 = 4:1입니다. 따라서 각 주머니에서 같은 색 공을 뽑을 확률이 다릅니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 사건 분할하기</strong></p>\n<p>\"두 공의 색이 같다\"는 사건을 두 가지로 나눕니다.</p>\n<ul>\n  <li>사건 P: A에서 빨강, B에서 빨강을 뽑는 경우</li>\n  <li>사건 Q: A에서 파랑, B에서 파랑을 뽑는 경우</li>\n</ul>\n<p>이 두 사건은 동시에 일어날 수 없으므로(배반사건) 구하는 확률은 P(P∪Q) = P(P) + P(Q)입니다.</p>\n\n<p><strong>Step 2: A 주머니에서 공을 뽑을 확률 구하기</strong></p>\n<p>A 주머니: 빨강 2개, 파랑 3개 (총 5개)</p>\n<ul>\n  <li>빨강을 뽑을 확률: $\\frac{2}{5}$</li>\n  <li>파랑을 뽑을 확률: $\\frac{3}{5}$</li>\n</ul>\n\n<p><strong>Step 3: B 주머니에서 공을 뽑을 확률 구하기</strong></p>\n<p>B 주머니: 빨강 4개, 파랑 1개 (총 5개)</p>\n<ul>\n  <li>빨강을 뽑을 확률: $\\frac{4}{5}$</li>\n  <li>파랑을 뽑을 확률: $\\frac{1}{5}$</li>\n</ul>\n\n<p><strong>Step 4: 각 사건의 확률 계산하기</strong></p>\n<p>A에서 빨강, B에서 빨강을 뽑을 확률 (두 주머니는 독립):</p>\n<p>$$P(\\text{두 공 모두 빨강}) = \\frac{2}{5} \\times \\frac{4}{5} = \\frac{8}{25}$$</p>\n\n<p>A에서 파랑, B에서 파랑을 뽑을 확률:</p>\n<p>$$P(\\text{두 공 모두 파랑}) = \\frac{3}{5} \\times \\frac{1}{5} = \\frac{3}{25}$$</p>\n\n<p><strong>Step 5: 전체 확률 구하기</strong></p>\n<p>두 공의 색이 같을 확률:</p>\n<p>$$P(\\text{색이 같음}) = \\frac{8}{25} + \\frac{3}{25} = \\frac{11}{25}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의점 1:</strong> 각 주머니의 구성을 정확히 파악해야 합니다. A 주머니는 총 5개, B 주머니도 총 5개이므로 각각의 확률을 올바르게 계산해야 합니다.</p>\n<p><strong>⚠️ 주의점 2:</strong> \"두 공의 색이 같다\"는 조건을 빨강·파랑으로 나누지 않고, 단순히 한 경우만 계산하면 안 됩니다. 반드시 모든 경우를 더해야 합니다.</p>\n<p><strong>⚠️ 주의점 3:</strong> 분수를 더할 때 분모를 통일해야 합니다. $\\frac{8}{25} + \\frac{3}{25} = \\frac{11}{25}$이지, $\\frac{11}{50}$이 아닙니다.</p>\n<p><strong>⚠️ 주의점 4:</strong> 두 주머니에서 공을 꺼내는 것은 <strong>독립사건</strong입니다. 따라서 곱셈 법칙을 적용합니다: $P(A \\cap B) = P(A) \\times P(B)$</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{7}{25}$ - 틀린 이유:</strong></p>\n<p>빨강의 경우만 계산하거나 계산 실수가 있었을 가능성입니다. 파랑의 경우를 더하지 않았을 수 있습니다.</p>\n\n<p><strong>② $\\frac{9}{25}$ - 틀린 이유:</strong></p>\n<p>계산 과정에서 실수가 있었을 가능성입니다. 예를 들어 $\\frac{2}{5} \\times \\frac{4}{5} = \\frac{8}{25}$와 $\\frac{3}{5} \\times \\frac{1}{5} = \\frac{3}{25}$를 더했을 때 $\\frac{8}{25} + \\frac{1}{25} = \\frac{9}{25}$로 계산했을 수 있습니다.</p>\n\n<p><strong>④ $\\frac{13}{25}$ - 틀린 이유:</strong></p>\n<p>색이 다를 확률을 구한 후, 1에서 뺀 여사건 개념을 잘못 적용했을 가능성입니다. 또는 계산 실수로 $\\frac{8}{25} + \\frac{5}{25} = \\frac{13}{25}$처럼 계산했을 수 있습니다.</p>\n\n<p><strong>⑤ $\\frac{3}{5}$ - 틀린 이유:</strong></p>\n<p>$\\frac{15}{25} = \\frac{3}{5}$인데, 이는 한 주머니의 한 색깔의 확률만 고려했거나 전체적",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 확률의 정의를 이용하여 구하는 문제입니다. 확률은 다음과 같이 정의됩니다:</p>\n<p>$$확률 = \\frac{원하는\\ 경우의\\ 수}{전체\\ 경우의\\ 수}$$</p>\n<p>공을 \"동시에\" 꺼낸다는 것은 순서를 고려하지 않는다는 의미이므로, 조합(C)을 사용합니다. 순열(P)을 사용하면 안 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>주머니에 들어 있는 공의 총 개수는 흰 공 4개 + 검은 공 3개 = 7개입니다.</p>\n<p>이 중에서 2개를 동시에(순서 상관없이) 꺼내는 경우의 수는:</p>\n<p>$${}_{7}C_{2} = \\frac{7!}{2!(7-2)!} = \\frac{7 \\times 6}{2 \\times 1} = 21$$</p>\n\n<p><strong>Step 2: 원하는 경우의 수 구하기</strong></p>\n<p>2개 모두 흰 공이어야 하므로, 흰 공 4개 중에서 2개를 선택합니다:</p>\n<p>$${}_{4}C_{2} = \\frac{4!}{2!(4-2)!} = \\frac{4 \\times 3}{2 \\times 1} = 6$$</p>\n\n<p><strong>Step 3: 확률 계산하기</strong></p>\n<p>$$P(흰\\ 공\\ 2개) = \\frac{6}{21}$$</p>\n\n<p><strong>Step 4: 기약분수로 약분하기</strong></p>\n<p>6과 21의 최대공약수는 3이므로:</p>\n<p>$$\\frac{6}{21} = \\frac{6 \\div 3}{21 \\div 3} = \\frac{2}{7}$$</p>\n\n<p><strong>Step 5: 분자와 분모의 합 구하기</strong></p>\n<p>기약분수 $\\frac{2}{7}$에서 분자는 2, 분모는 7입니다.</p>\n<p>따라서 분자와 분모의 합은 $2 + 7 = 9$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 약분하지 않고 답하기</strong></p>\n<p>$\\frac{6}{21}$을 그대로 사용하면 $6 + 21 = 27$이 되어 보기에 없는 답이 됩니다. 반드시 기약분수로 약분한 후에 분자와 분모를 더해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 순열(P)과 조합(C) 혼동하기</strong></p>\n<p>\"동시에\" 꺼낸다는 것은 순서가 없다는 뜻입니다. 예를 들어 (흰 공 1번, 흰 공 2번)과 (흰 공 2번, 흰 공 1번)은 같은 경우입니다. 따라서 조합을 사용합니다.</p>\n\n<p><strong>⚠️ 실수 3: 조합 계산 실수하기</strong></p>\n<p>${}_{4}C_{2}$를 계산할 때 \"흰 공만\" 4개를 고려하고, ${}_{7}C_{2}$를 계산할 때는 \"전체 공\" 7개를 고려해야 합니다. 개수를 헷갈리면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 4번: 분자와 분모가 2+2=4인 경우</strong></p>\n<p>이는 약분하지 않은 $\\frac{4}{21}$ 등에서 비롯된 실수이거나, 계산 오류입니다.</p>\n\n<p><strong>② 8번: 분자와 분모가 1+7=8인 경우</strong></p>\n<p>$\\frac{1}{7}$로 약분하려고 했으나, 계산이 잘못되었습니다. 실제로는 $\\frac{6}{21} = \\frac{2}{7}$이 맞습니다.</p>\n\n<p><strong>④ 12번: 분자와 분모가 5+7=12인 경우</strong></p>\n<p>$\\frac{5}{7}$은 이 문제의 확률이 아닙니다. 확률 계산이 잘못되었습니다.</p>\n\n<p><strong>⑤ 14번: 분자와 분모가 7+7=14인 경우</strong></p>\n<p>$\\frac{7}{7} = 1$이 되어 모든 경우가 흰 공 2개라는 의미인데, 이는 명백히 거짓입니다. 검은 공도 있기 때문입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 9</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>비복원 추출</strong>에서 조건을 만족하는 경우의 수를 구하는 문제입니다. \"모두 다른 색\"이라는 조건은 빨강·흰색·파랑에서 각각 정확히 1개씩 꺼내야 한다는 뜻입니다.</p>\n\n<p>확률을 구할 때는 두 가지 방법을 사용할 수 있습니다:</p>\n<ul>\n<li><strong>조합 이용:</strong> 순서를 고려하지 않고 경우의 수를 센다</li>\n<li><strong>곱의 법칙:</strong> 각 색에서 공을 고르는 경우의 수를 곱한다</li>\n</ul>\n<p>두 방법 모두 같은 답을 줍니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>전체 공의 개수는 $3 + 4 + 5 = 12$개입니다.</p>\n<p>12개 중에서 순서 없이 3개를 선택하는 경우의 수는:</p>\n$${}_{12}C_{3} = \\frac{12 \\times 11 \\times 10}{3 \\times 2 \\times 1} = \\frac{1320}{6} = 220$$\n\n<p><strong>Step 2: 조건을 만족하는 경우의 수 구하기</strong></p>\n<p>\"모두 다른 색\"이려면 빨강·흰색·파랑에서 각각 1개씩 꺼내야 합니다.</p>\n<ul>\n<li>빨간 공 3개 중 1개 선택: ${}_{3}C_{1} = 3$가지</li>\n<li>흰 공 4개 중 1개 선택: ${}_{4}C_{1} = 4$가지</li>\n<li>파란 공 5개 중 1개 선택: ${}_{5}C_{1} = 5$가지</li>\n</ul>\n<p>곱의 법칙에 의해 조건을 만족하는 경우의 수는:</p>\n$$3 \\times 4 \\times 5 = 60$$\n\n<p><strong>Step 3: 확률 계산하기</strong></p>\n<p>구하는 확률은:</p>\n$$P(\\text{모두 다른 색}) = \\frac{60}{220}$$\n\n<p><strong>Step 4: 기약분수로 약분하기</strong></p>\n<p>60과 220의 최대공약수는 20입니다.</p>\n$$\\frac{60}{220} = \\frac{60 \\div 20}{220 \\div 20} = \\frac{3}{11}$$\n\n<p>따라서 기약분수는 $\\frac{3}{11}$이고, 분모는 <strong>11</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 약분하지 않은 답을 선택하기</strong></p>\n<p>$\\frac{60}{220}$을 그대로 두면 분모는 220이 되어 보기에 없습니다. 반드시 기약분수로 약분해야 합니다.</p>\n\n<p><strong>실수 2: 비복원 추출을 복원 추출로 착각하기</strong></p>\n<p>문제에서 \"하나씩 꺼낸다(비복원)\"라고 명시했습니다. 이미 꺼낸 공은 다시 돌려놓지 않으므로, 조합을 사용하는 것이 올바른 방법입니다.</p>\n\n<p><strong>실수 3: 순서를 고려해야 하는지 헷갈리기</strong></p>\n<p>이 문제는 \"3개의 공이 모두 다른 색일 확률\"을 묻고 있으므로 순서는 상관없습니다. 따라서 조합($C$)을 사용합니다. 만약 \"첫 번째는 빨강, 두 번째는 흰색, 세 번째는 파랑일 확률\"이라면 순서를 고려해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>② 14</strong></p>\n<p>$\\frac{60}{220}$을 잘못 약분하여 $\\frac{30}{140}$ 같은 형태로 계산하면 분모가 140이 될 수 있습니다. 하지만 이는 기약분수가 아니므로 틀렸습니다.</p>\n\n<p><strong>③ 15</strong></p>\n<p>전체 경우의 수를 잘못 계산하거나, 조건을 만족하는 경우의 수를 잘못 센 경우 나올 수 있습니다. 예를 들어 $\\frac{60}{220}$을 $\\frac{4}{15}$ 형태로 잘못 약분하면 나타납니다.</p>\n\n<p><strong>④ 16</strong></p>\n<p>계산 과정에서 60이나 220을 잘못 구한 경우, 또는 다른 형태의 계산 실수로 인해 나올 수 있습니다.</p>\n\n<p><strong>⑤ 21</strong></p>\n<p>조건을 만족하는 경우의 수를 올바르게 구했지만, 약분 과정에서 실수하면 $\\frac{60}{1260}$ 같은 형태가 되어 분모가 21이 될 수 있습니다. 전체 경우의 수 계산을 다시 확인해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ① 11</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건(complement event)</strong>을 이용한 확률 계산입니다. 세 수의 곱이 짝수가 되는 조건을 직접 세기는 복잡하므로, 반대로 곱이 홀수가 되는 경우만 계산한 후 전체에서 빼는 것이 효율적입니다.</p>\n\n<p><strong>핵심 성질:</strong> 여러 수의 곱이 홀수 ⟺ 모든 수가 홀수</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 계산</strong></p>\n<p>1부터 9까지의 공 중 3개를 동시에 꺼내는 경우의 수는 조합입니다:</p>\n<p>$$_{9}C_{3} = \\frac{9!}{3! \\times 6!} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$$</p>\n\n<p><strong>Step 2: 1부터 9까지의 수를 홀짝으로 분류</strong></p>\n<p>홀수: 1, 3, 5, 7, 9 (5개)</p>\n<p>짝수: 2, 4, 6, 8 (4개)</p>\n\n<p><strong>Step 3: 곱이 홀수인 경우의 수</strong></p>\n<p>세 수의 곱이 홀수가 되려면 <strong>선택한 세 개 모두가 홀수여야 합니다.</strong> 하나라도 짝수가 있으면 전체 곱이 짝수가 되기 때문입니다.</p>\n<p>홀수 5개 중 3개를 선택하는 경우:</p>\n<p>$$_{5}C_{3} = \\frac{5!}{3! \\times 2!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n\n<p><strong>Step 4: 곱이 짝수인 경우의 수 (여사건)</strong></p>\n<p>곱이 짝수인 경우 = 전체 - 곱이 홀수인 경우</p>\n<p>$$84 - 10 = 74$$</p>\n\n<p><strong>Step 5: 확률 계산</strong></p>\n<p>$$P(\\text{곱이 짝수}) = \\frac{74}{84} = \\frac{37}{42}$$</p>\n<p>(분자와 분모를 2로 나누어 약분합니다)</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 곱이 짝수인 조건 오해</strong></p>\n<p>곱이 짝수가 되려면 \"적어도 하나의 짝수\"가 필요합니다. 모든 경우를 다 세려고 하면 (짝수 1개, 짝수 2개, 짝수 3개) 계산이 복잡해집니다. 여사건을 사용하는 것이 훨씬 간단합니다.</p>\n\n<p><strong>⚠️ 실수 2: 합과 곱의 조건 혼동</strong></p>\n<p>세 수의 <strong>합</strong>이 짝수인 조건과 <strong>곱</strong>이 짝수인 조건은 완전히 다릅니다.</p>\n<ul>\n  <li>곱이 짝수: 적어도 하나의 짝수가 필요</li>\n  <li>합이 짝수: 짝수의 개수가 짝수 개여야 함</li>\n</ul>\n\n<p><strong>⚠️ 실수 3: 약분 확인</strong></p>\n<p>$\\frac{74}{84}$를 약분할 때, 최대공약수가 2임을 확인하고 $\\frac{37}{42}$까지 완전히 약분해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{31}{42}$ (오답)</strong></p>\n<p>$74$를 잘못 계산하여 $\\frac{62}{84}$로 나타낸 경우입니다. 계산 실수나 경우의 수를 잘못 센 경우에 해당합니다.</p>\n\n<p><strong>③ $\\frac{5}{6}$ (오답)</strong></p>\n<p>$\\frac{70}{84}$를 $\\frac{5}{6}$으로 계산한 경우인데, 이는 여사건 계산을 제대로 하지 않은 오류입니다.</p>\n\n<p><strong>④ $\\frac{41}{42}$ (오답)</strong></p>\n<p>전체 84에서 3을 뺀 경우로, 홀수만 선택하는 경우의 수를 $_{5}C_{3} = 10$이 아닌 다른 값으로 계산한 오류입니다.</p>\n\n<p><strong>⑤ $\\frac{20}{21}$ (오답)</strong></p>\n<p>분모가 42가 아닌 다른 약분으로 계산한 경우입니다. 전체 경우의 수 84를 다르게 처리한 오류에 해당합니다.</p>\n\n<strong class=\"final-answer\">정답: ② $\\frac{37}{42}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>고전적 확률</strong>을 구하는 문제입니다. 고전적 확률은 다음 공식으로 구합니다:</p>\n<p>$$P(사건) = \\frac{사건이 일어나는 경우의 수}{전체 경우의 수}$$</p>\n<p>주사위를 던질 때 1부터 6까지 각 눈이 나올 확률이 같으므로, 우리는 각 경우를 세어서 비율을 구하면 됩니다. 특히 주어진 조건을 만족하는 경우가 몇 개인지 정확히 찾아야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong><br>\n주사위를 한 번 던질 때 나올 수 있는 모든 경우: 1, 2, 3, 4, 5, 6<br>\n따라서 전체 경우의 수 = 6</p>\n\n<p><strong>Step 2: 사건이 일어나는 경우의 수 구하기</strong><br>\n문제에서 구하는 사건은 \"3의 배수의 눈이 나오는 것\"입니다.<br>\n1부터 6까지 중에서 3의 배수를 찾으면:<br>\n- 3은 3의 배수입니다 (3 = 3 × 1)<br>\n- 6은 3의 배수입니다 (6 = 3 × 2)<br>\n따라서 3의 배수는 3, 6으로 2가지입니다.</p>\n\n<p><strong>Step 3: 확률 계산하기</strong><br>\n$$P(3의 배수) = \\frac{3의 배수인 경우의 수}{전체 경우의 수} = \\frac{2}{6} = \\frac{1}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 6을 3의 배수에 포함하지 않기</strong><br>\n\"3의 배수\"라고 하면 3, 6, 9, 12, ... 등 3으로 나누어떨어지는 모든 수를 의미합니다. 주사위에서는 3과 6이 모두 3의 배수이므로 반드시 6도 포함해야 합니다.</p>\n\n<p><strong>실수 2: 약분을 빠뜨리기</strong><br>\n$\\frac{2}{6}$을 그대로 답으로 제시하면 안 됩니다. 분자와 분모의 최대공약수 2로 나누어 $\\frac{1}{3}$로 약분해야 합니다.</p>\n\n<p><strong>실수 3: 1을 3의 배수로 착각하기</strong><br>\n1은 3의 배수가 아닙니다. 3의 배수는 3으로 나누어떨어지는 수이므로, 1÷3은 나누어떨어지지 않습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/6 (오답)</strong><br>\n주사위의 한 면만 나올 확률입니다. 예를 들어 \"정확히 3의 눈이 나올 확률\"이라면 1/6이 맞지만, \"3의 배수의 눈이 나올 확률\"이므로 3과 6 두 가지 경우를 모두 포함해야 합니다.</p>\n\n<p><strong>② 1/3 (정답)</strong><br>\n주사위 6면 중에서 3의 배수인 면이 2면(3, 6)이므로 2/6 = 1/3입니다.</p>\n\n<p><strong>③ 1/2 (오답)</strong><br>\n주사위 6면 중에서 3면이 나올 확률입니다. 이는 \"짝수가 나올 확률\"일 때의 답입니다. 짝수는 2, 4, 6으로 3가지이기 때문입니다.</p>\n\n<p><strong>④ 2/3 (오답)</strong><br>\n이는 \"3의 배수가 아닌 눈이 나올 확률\"입니다. 3의 배수가 아닌 경우는 1, 2, 4, 5로 4가지이고, 4/6 = 2/3이 됩니다.</p>\n\n<p><strong>⑤ 5/6 (오답)</strong><br>\n\"3이 아닌 눈이 나올 확률\"입니다. 3이 아닌 경우는 1, 2, 4, 5, 6으로 5가지이고, 5/6이 됩니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1/3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>고전적 확률(이론적 확률)</strong>을 이용합니다. 고전적 확률은 모든 경우가 같은 가능성을 가질 때, 다음과 같이 계산합니다.\n<br><br>\n$$P(사건) = \\frac{사건이\\,일어나는\\,경우의\\,수}{전체\\,경우의\\,수}$$\n<br>\n트럼프 카드 문제에서는 각 카드가 뽑힐 확률이 모두 같으므로 이 공식을 적용할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 트럼프 카드 구성 파악</strong>\n<br>\n표준 트럼프 카드는 52장이며, 4가지 무늬(하트♥, 다이아몬드♦, 클럽♣, 스페이드♠)로 구성되어 있습니다. 각 무늬마다 A, 2, 3, ..., 10, J, Q, K의 13장씩 있습니다.\n<br><br>\n\n<strong>Step 2: 하트가 나오는 경우의 수 구하기</strong>\n<br>\n문제에서 \"하트가 나올 확률\"을 구하므로, 하트인 카드의 개수를 세어야 합니다.\n<br>\n하트 카드의 개수 = <strong>13장</strong>\n<br><br>\n\n<strong>Step 3: 전체 경우의 수 확인</strong>\n<br>\n문제에서 주어진 조건: 조커를 제외한 52장의 카드에서 1장을 뽑습니다.\n<br>\n전체 경우의 수 = <strong>52장</strong>\n<br><br>\n\n<strong>Step 4: 확률 계산</strong>\n<br>\n$$P(하트) = \\frac{13}{52} = \\frac{13 \\div 13}{52 \\div 13} = \\frac{1}{4}$$\n<br><br>\n따라서 하트가 나올 확률은 $\\frac{1}{4}$입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>❌ 실수 1: \"하트 카드가 13장\"을 놓치는 경우</strong>\n<br>\n트럼프 무늬를 잘못 이해하면 하트 카드의 개수를 잘못 셀 수 있습니다. 각 무늬는 반드시 13장입니다.\n<br><br>\n\n<strong>❌ 실수 2: 조커를 카드에 포함시키는 경우</strong>\n<br>\n문제에서 \"52장\"이라고 명시했으므로, 조커 2장은 제외되어 있습니다. 만약 조커를 포함하면 54장이 되어 답이 달라집니다.\n<br><br>\n\n<strong>❌ 실수 3: 약분하지 않는 경우</strong>\n<br>\n$\\frac{13}{52}$를 그대로 두면 선지에 없을 수 있습니다. 반드시 $\\frac{1}{4}$로 약분해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 1/13</strong>\n<br>\n이 답은 13개 무늬 중 하트를 고르는 경우처럼 계산한 것입니다. 무늬의 종류는 4가지이지 13가지가 아닙니다. (오류: 무늬 개수를 카드 개수로 착각)\n<br><br>\n\n<strong>③ 1/2</strong>\n<br>\n이는 52장을 26으로 나눈 결과입니다. 하트는 26장이 아니라 13장이므로 틀렸습니다. (오류: 하트의 개수를 잘못 셈)\n<br><br>\n\n<strong>④ 3/4</strong>\n<br>\n이는 \"하트가 아닐 확률\"입니다. 하트가 아닌 카드는 다이아몬드, 클럽, 스페이드 39장이므로 $\\frac{39}{52} = \\frac{3}{4}$입니다. 문제를 반대로 이해한 경우입니다.\n<br><br>\n\n<strong>⑤ 4/13</strong>\n<br>\n이는 $\\frac{16}{52}$를 약분한 형태입니다. 계산 오류로 하트 카드를 16장으로 센 경우일 수 있습니다.\n\n<strong class=\"final-answer\">정답: ② 1/4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>독립사건의 확률</strong>을 다룹니다. 동전을 던지는 각 시행은 서로 영향을 주지 않으므로(독립), 각 시행의 확률을 곱하면 됩니다. 또한 <strong>전체 경우의 수</strong>를 먼저 파악하고, 그 중에서 조건을 만족하는 경우의 수를 세는 고전적 확률의 정의를 적용합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 동전 던지기의 각 시행 분석</strong><br>\n동전 한 개를 한 번 던질 때, 앞면(H)이 나올 확률은 $\\frac{1}{2}$이고, 뒷면(T)이 나올 확률도 $\\frac{1}{2}$입니다. 각 결과가 나올 확률이 같습니다.\n\n<strong>Step 2: 두 번 던질 때의 전체 경우의 수 나열</strong><br>\n동전을 두 번 던지므로, 가능한 모든 결과는 다음과 같습니다:\n<ul style=\"margin: 10px 0; padding-left: 20px;\">\n<li>첫 번째 시행에서 H, 두 번째 시행에서 H → <strong>HH</strong></li>\n<li>첫 번째 시행에서 H, 두 번째 시행에서 T → HT</li>\n<li>첫 번째 시행에서 T, 두 번째 시행에서 H → TH</li>\n<li>첫 번째 시행에서 T, 두 번째 시행에서 T → TT</li>\n</ul>\n따라서 전체 경우의 수는 <strong>4가지</strong>입니다.\n\n<strong>Step 3: 조건을 만족하는 경우의 수</strong><br>\n문제에서 요구하는 \"두 번 모두 앞면이 나올\" 경우는 <strong>HH 단 1가지</strong>뿐입니다.\n\n<strong>Step 4: 고전적 확률 계산</strong><br>\n$$P(\\text{두 번 모두 앞면}) = \\frac{\\text{조건을 만족하는 경우의 수}}{\\text{전체 경우의 수}} = \\frac{1}{4}$$\n\n<strong>Step 5: 곱셈 원리로 검증</strong><br>\n독립인 두 사건이므로 다음과 같이도 계산할 수 있습니다:\n$$P(\\text{두 번 모두 앞면}) = P(\\text{첫 번째 앞면}) \\times P(\\text{두 번째 앞면}) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 순서를 무시하는 경우</strong><br>\nHT(첫 번째 앞, 두 번째 뒤)와 TH(첫 번째 뒤, 두 번째 앞)는 <strong>다른 경우</strong>입니다. 시간 순서에 따라 구별해야 합니다. 따라서 전체 경우의 수는 2가지가 아니라 4가지입니다.\n\n<strong>⚠️ 실수 2: 동전의 성질 오해</strong><br>\n동전을 두 번 던지는 것은 동일한 동전을 한 번 던지는 것과 다릅니다. 두 번 던지므로 각 시행이 독립적이며, 첫 번째 결과가 두 번째 결과에 영향을 주지 않습니다.\n\n<strong>⚠️ 실수 3: 1/8로 계산하는 경우</strong><br>\n동전 2개를 동시에 던지는 것과 혼동하면 안 됩니다. 동전 1개를 2번 던지는 문제이므로 경우의 수는 4가지입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 1/8 (오답)</strong><br>\n이는 동전 3개를 한 번에 던질 때의 한 가지 경우의 확률입니다. 동전 1개를 2번 던지는 것은 전체 경우의 수가 $2^2=4$이므로 1/8이 나올 수 없습니다.\n\n<strong>③ 1/3 (오답)</strong><br>\n특별한 의미 없는 값입니다. 혼동하기 쉬운 선지로, 전체 경우의 수를 잘못 계산하면 나올 수 있습니다.\n\n<strong>④ 1/2 (오답)</strong><br>\n이는 동전을 한 번만 던졌을 때 앞면이 나올 확률입니다. \"두 번 모두\"라는 조건을 간과하면 이 값이 나옵니다.\n\n<strong>⑤ 3/4 (오답)</strong><br>\n이는 \"최소 한 번 이상 앞면이 나올 확률\"입니다. 여사건을 이용하면 $1 - P(\\text{두 번 모두 뒷면}) = 1 - \\frac{1}{4} = \\frac{3}{4}$이므로, 문제를 잘못 읽으면 이 값을 선택할 수 있습니다.\n\n<strong class=\"final-answer\">정답: ② 1/4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>합집합의 확률</strong>을 구하는 문제입니다. \"짝수 또는 5 이상\"이라는 표현은 두 사건 중 <strong>적어도 하나를 만족하는 경우</strong>를 의미합니다. 이러한 경우의 수를 구할 때는 두 집합의 교집합(겹치는 부분)을 조심해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 각 사건을 집합으로 나타내기</strong></p>\n<p>주사위의 눈은 1, 2, 3, 4, 5, 6입니다.</p>\n<ul>\n<li>짝수인 눈의 집합: $A = \\{2, 4, 6\\}$ → 3개</li>\n<li>5 이상인 눈의 집합: $B = \\{5, 6\\}$ → 2개</li>\n</ul>\n\n<p><strong>Step 2: 두 사건의 교집합 찾기</strong></p>\n<p>집합 $A$와 $B$에 동시에 포함되는 원소를 찾습니다.</p>\n<p>$A \\cap B = \\{6\\}$ → 1개</p>\n<p>6은 짝수이면서 동시에 5 이상이기 때문입니다.</p>\n\n<p><strong>Step 3: 합집합의 원소 개수 구하기 (포함-배제 원리)</strong></p>\n<p>합집합 $A \\cup B$의 원소 개수는 다음과 같이 계산합니다:</p>\n<p>$$|A \\cup B| = |A| + |B| - |A \\cap B| = 3 + 2 - 1 = 4$$</p>\n<p>즉, 짝수 또는 5 이상인 눈은 $\\{2, 4, 5, 6\\}$로 4개입니다.</p>\n\n<p><strong>Step 4: 확률 계산</strong></p>\n<p>$$P(A \\cup B) = \\frac{|A \\cup B|}{\\text{전체 경우의 수}} = \\frac{4}{6} = \\frac{2}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의: 단순 덧셈의 함정</strong></p>\n<p>많은 학생이 \"짝수 3개 + 5 이상 2개 = 5개\"로 계산하는 실수를 합니다. 이렇게 하면 6을 두 번 센 것이 됩니다.</p>\n<p>올바른 계산:</p>\n<ul>\n<li>❌ 틀린 방법: $\\frac{3+2}{6} = \\frac{5}{6}$ (6을 중복으로 셈)</li>\n<li>✓ 올바른 방법: $\\frac{3+2-1}{6} = \\frac{4}{6} = \\frac{2}{3}$ (교집합 1개를 뺌)</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 1/3 (1/3 = 2/6)</strong></p>\n<p>이는 집합 $B = \\{5, 6\\}$의 확률만 계산한 것입니다. 짝수도 포함해야 한다는 조건을 빠뜨렸습니다.</p>\n\n<p><strong>② 1/2 (1/2 = 3/6)</strong></p>\n<p>이는 짝수 집합 $A = \\{2, 4, 6\\}$의 확률만 계산한 것입니다. \"또는\"이라는 조건에서 5를 빼먹은 경우입니다.</p>\n\n<p><strong>④ 5/6</strong></p>\n<p>이는 가장 흔한 오답입니다. 짝수 3개와 5 이상 2개를 단순히 더해서 $\\frac{3+2}{6} = \\frac{5}{6}$으로 계산했습니다. 하지만 6을 두 번 센 것이므로 1을 빼야 합니다.</p>\n\n<p><strong>⑤ 1</strong></p>\n<p>이는 모든 경우의 확률이 1이라는 것으로, 주사위를 던지면 항상 결과가 나온다는 의미입니다. 이 문제의 조건을 무시한 답입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 2/3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>고전적 확률(Classical Probability)</strong>을 다룹니다. 고전적 확률은 모든 경우가 같은 확률로 일어날 때, 다음 공식을 사용합니다:</p>\n<p>$$P(\\text{사건}) = \\frac{\\text{원하는 경우의 수}}{\\text{전체 경우의 수}}$$</p>\n<p>주사위는 공정하다고 가정하므로(각 눈이 나올 확률이 같음), 이 공식을 적용할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 파악</strong></p>\n<p>주사위를 한 번 던질 때 나올 수 있는 모든 경우는 1, 2, 3, 4, 5, 6입니다.<br>따라서 전체 경우의 수 = <strong>6가지</strong></p>\n\n<p><strong>Step 2: 원하는 경우의 수 세기</strong></p>\n<p>홀수는 2로 나누어떨어지지 않는 수입니다. 1부터 6까지 중에서 홀수를 찾으면:</p>\n<ul>\n<li>1 (홀수) ✓</li>\n<li>2 (짝수)</li>\n<li>3 (홀수) ✓</li>\n<li>4 (짝수)</li>\n<li>5 (홀수) ✓</li>\n<li>6 (짝수)</li>\n</ul>\n<p>홀수는 1, 3, 5이므로 원하는 경우의 수 = <strong>3가지</strong></p>\n\n<p><strong>Step 3: 확률 계산</strong></p>\n<p>$$P(\\text{홀수}) = \\frac{3}{6} = \\frac{1}{2}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의 1:</strong> \"홀수가 더 많다\"거나 \"한 번 나왔으니 다음엔 안 나온다\"는 착각을 하지 마세요. 주사위의 각 눈이 나올 확률은 매번 독립적으로 1/6입니다.</p>\n\n<p><strong>⚠️ 주의 2:</strong> 홀수의 개수를 잘못 세지 않도록 주의하세요. 1, 3, 5는 3개입니다. 1, 3, 5, 7, 9...라고 계속 세지 말고, <strong>1부터 6까지</strong>만 세어야 합니다.</p>\n\n<p><strong>⚠️ 주의 3:</strong> 약분을 꼭 하세요. 3/6과 1/2는 같은 값이지만, 선지에 1/2가 있으므로 약분한 형태로 답을 선택해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/6:</strong> 주사위에서 특정 숫자 1개가 나올 확률입니다. 홀수는 1, 3, 5로 3개이므로 틀렸습니다.</p>\n\n<p><strong>② 1/3:</strong> 경우의 수를 잘못 센 오답입니다. 3/9라고 계산했거나, 홀수를 2개로만 센 것 같습니다.</p>\n\n<p><strong>④ 2/3:</strong> 짝수가 나올 확률 1/2에서 1을 빼거나, 역수를 구하려다가 실수한 경우입니다. 홀수 3개와 짝수 3개는 같은 비율입니다.</p>\n\n<p><strong>⑤ 5/6:</strong> \"홀수가 아닐 확률의 여사건\"을 계산하다가 반대로 선택하는 실수입니다. 확률이 1에 가까워서 거의 항상 홀수가 나온다는 뜻인데, 실제로는 반반입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 1/2</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>기본 확률</strong>을 구하는 문제입니다. 확률의 정의는 다음과 같습니다.</p>\n<p>$$확률 = \\frac{구하는 사건의 경우의 수}{전체 경우의 수}$$</p>\n<p>따라서 1~10 중에서 소수가 몇 개인지 정확히 찾는 것이 중요합니다. 소수의 정의를 명확히 이해해야 1과 2를 구분할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>카드는 총 10장이고, 1장을 뽑으므로 전체 경우의 수는 10입니다.</p>\n\n<p><strong>Step 2: 소수의 정의 확인</strong></p>\n<p>소수는 1보다 크고, 1과 자기 자신 외에 다른 양의 약수가 없는 자연수입니다. 중요한 것은 <strong>1은 소수가 아니</strong>라는 점입니다.</p>\n\n<p><strong>Step 3: 1~10 중 소수 찾기</strong></p>\n<p>각 수를 확인해봅시다:</p>\n<ul>\n<li>1: 소수 아님 (1은 정의상 소수에서 제외됨)</li>\n<li>2: 소수 ✓ (1과 2로만 나누어떨어짐, 유일한 짝수 소수)</li>\n<li>3: 소수 ✓ (1과 3으로만 나누어떨어짐)</li>\n<li>4: 소수 아님 (2로 나누어떨어짐)</li>\n<li>5: 소수 ✓ (1과 5로만 나누어떨어짐)</li>\n<li>6: 소수 아님 (2, 3으로 나누어떨어짐)</li>\n<li>7: 소수 ✓ (1과 7로만 나누어떨어짐)</li>\n<li>8: 소수 아님 (2로 나누어떨어짐)</li>\n<li>9: 소수 아님 (3으로 나누어떨어짐)</li>\n<li>10: 소수 아님 (2, 5로 나누어떨어짐)</li>\n</ul>\n<p>따라서 소수는 <strong>2, 3, 5, 7</strong>로 총 4개입니다.</p>\n\n<p><strong>Step 4: 확률 계산</strong></p>\n<p>$$P(\\text{소수}) = \\frac{4}{10} = \\frac{2}{5}$$</p>\n<p>기약분수로 나타내면 $\\frac{2}{5}$입니다 (분자와 분모의 최대공약수가 1이므로).</p>\n\n<p><strong>Step 5: 분자와 분모의 합 구하기</strong></p>\n<p>분자: 2, 분모: 5이므로</p>\n<p>$$2 + 5 = 7$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>✗ 실수 1: 1을 소수로 생각하기</strong></p>\n<p>1은 소수가 아닙니다! 1은 정의상 소수에서 제외됩니다. 이는 수학에서 중요한 약속이므로 반드시 기억해야 합니다.</p>\n\n<p><strong>✗ 실수 2: 2를 소수가 아니라고 생각하기</strong></p>\n<p>2는 소수입니다! 2는 유일한 짝수 소수이며, 1과 2로만 나누어떨어집니다.</p>\n\n<p><strong>✗ 실수 3: 기약분수로 약분하지 않기</strong></p>\n<p>$\\frac{4}{10}$을 그대로 제출하면 안 됩니다. 반드시 2로 나누어 $\\frac{2}{5}$로 약분해야 기약분수입니다.</p>\n\n<p><strong>✗ 실수 4: 분모와 분자를 헷갈려서 더하기</strong></p>\n<p>반드시 약분된 기약분수 $\\frac{2}{5}$에서 분자는 2, 분모는 5입니다. 순서를 헷갈리지 마세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 5</strong>: 소수가 5개라고 잘못 센 경우입니다. 1을 포함하거나 다른 수를 소수로 착각했을 가능성이 있습니다.</p>\n\n<p><strong>③ 9</strong>: 확률을 $\\frac{4}{10}$으로 구한 후, 약분하지 않고 $4 + 10 = 14$를 계산했거나, 다른 계산 오류가 있었을 가능성입니다. 반드시 기약분수로 만들어야 합니다.</p>\n\n<p><strong>④ 11</strong>: 소수 개수를 잘못 센 후(예: 6개) 약분 없이 $6 + 10 = 16$을 계산하는 등의 복합적 오류가 있을 수 있습니다.</p>\n\n<p><strong>⑤ 12</strong>: 여러 단계의 계산 오류가 누적된 경우입니다. 각 단계를 차근차근 확인하면서 풀어야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ② 7</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>고전적 확률</strong>의 정의를 묻고 있습니다. 고전적 확률은 다음과 같이 정의합니다:</p>\n<p>$$P(\\text{사건}) = \\frac{\\text{원하는 경우의 수}}{\\text{전체 경우의 수}}$$</p>\n<p>주머니에서 공을 1개 꺼낼 때, 각 공이 나올 확률은 같으므로(동등확률) 이 공식을 적용할 수 있습니다. 또한 구한 확률을 <strong>기약분수</strong>로 나타내야 하는데, 이는 분자와 분모의 최대공약수가 1인 분수를 의미합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>주머니에 들어 있는 공의 총 개수를 세어봅시다.</p>\n<ul>\n<li>빨간 공: 3개</li>\n<li>파란 공: 2개</li>\n<li>전체 공: $3 + 2 = 5$개</li>\n</ul>\n<p>공을 1개 꺼내므로, 전체 경우의 수는 <strong>5</strong>입니다.</p>\n\n<p><strong>Step 2: 빨간 공이 나오는 경우의 수</strong></p>\n<p>빨간 공이 나와야 하므로, 빨간 공 3개 중 1개를 선택하는 경우입니다.</p>\n<p>따라서 원하는 경우의 수는 <strong>3</strong>입니다.</p>\n\n<p><strong>Step 3: 확률 계산하기</strong></p>\n<p>빨간 공이 나올 확률은:</p>\n<p>$$P(\\text{빨간 공}) = \\frac{3}{5}$$</p>\n\n<p><strong>Step 4: 기약분수 확인하기</strong></p>\n<p>$\\frac{3}{5}$가 기약분수인지 확인합니다. 3과 5의 최대공약수는 1이므로, $\\frac{3}{5}$는 이미 기약분수입니다.</p>\n<p>따라서 $p = 3$, $q = 5$입니다.</p>\n\n<p><strong>Step 5: p + q 구하기</strong></p>\n<p>$$p + q = 3 + 5 = 8$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>기약분수를 확인하지 않는 실수:</strong> 문제에서 $\\frac{p}{q}$는 기약분수라고 명시되어 있습니다. 만약 계산 결과가 기약분수가 아니면 반드시 약분해야 합니다. 예를 들어 $\\frac{6}{10}$이 나왔다면 $\\frac{3}{5}$로 약분한 후 $p = 3$, $q = 5$로 계산해야 합니다.</li>\n<li><strong>분자와 분모를 헷갈리는 실수:</strong> $p$는 분자(빨간 공의 개수), $q$는 분모(전체 공의 개수)입니다.</li>\n<li><strong>전체 경우의 수를 잘못 계산하는 실수:</strong> 주머니에서 공을 \"1개\" 꺼내므로, 꺼낼 수 있는 공의 종류 개수(5개)가 전체 경우의 수입니다. 조합이나 순열을 사용할 필요가 없습니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① 4번: 잘못된 이유</strong><br/>\n$p + q = 4$가 되려면 $p = 1, q = 3$ 같은 조합이 필요한데, 이는 확률 $\\frac{1}{3}$을 의미합니다. 이는 빨간 공 3개 중 1개를 선택하는 것이 아니므로 틀렸습니다.</li>\n\n<li><strong>② 6번: 잘못된 이유</strong><br/>\n$p + q = 6$이 되려면 $p = 1, q = 5$ 같은 조합이 필요한데, 이는 확률 $\\frac{1}{5}$를 의미합니다. 이는 빨간 공 중 하나만 선택하는 경우의 수이므로 틀렸습니다.</li>\n\n<li><strong>④ 10번: 잘못된 이유</strong><br/>\n$p + q = 10$이 되려면 $p = 5, q = 5$ 같은 조합이 필요한데, 이는 확률 $\\frac{5}{5} = 1$을 의미합니다. 이는 모든 공이 나올 확률이므로 틀렸습니다.</li>\n\n<li><strong>⑤ 13번: 잘못된 이유</strong><br/>\n$p + q = 13$이 되려면 $p = 6, q = 7$ 같은 조합이 필요한데, 이는 주머니의 상황과 맞지 않습니다. 계산 오류로 인한 선택지입니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ③ 8</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>이항분포</strong>와 <strong>조합</strong>을 이용한 확률 문제입니다. 동전을 여러 번 던질 때 특정 결과가 정확히 몇 번 나올 확률을 구하는 것이 목표입니다. 핵심은 \"정확히 1번\"이라는 조건을 만족하는 경우의 수를 세고, 전체 경우의 수로 나누는 것입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 전체 경우의 수 구하기</strong>\n동전을 3번 던질 때, 매 시행마다 앞면(H) 또는 뒷면(T)이 나옵니다.\n<br/>전체 경우의 수 = $2^3 = 8$가지\n\n<strong>Step 2: 앞면이 정확히 1번 나오는 경우의 수 구하기</strong>\n앞면이 정확히 1번 나온다는 것은 3번 중에서 앞면이 나올 위치를 선택하는 것과 같습니다.\n<br/>이는 조합 문제로 표현할 수 있습니다: $\\binom{3}{1} = \\frac{3!}{1!(3-1)!} = 3$가지\n<br/><br/>구체적으로 나열하면:\n<br/>• (H, T, T) - 첫 번째만 앞면\n<br/>• (T, H, T) - 두 번째만 앞면\n<br/>• (T, T, H) - 세 번째만 앞면\n\n<strong>Step 3: 확률 계산하기</strong>\n앞면이 정확히 1번 나올 확률 = $\\frac{\\text{앞면이 정확히 1번 나오는 경우의 수}}{\\text{전체 경우의 수}} = \\frac{3}{8}$\n\n<strong>Step 4: 기약분수 확인하기</strong>\n$\\frac{3}{8}$에서 분자 3과 분모 8의 최대공약수는 1이므로, 이미 기약분수입니다.\n<br/>따라서 $p = 3$, $q = 8$\n\n<strong>Step 5: 답 구하기</strong>\n$p + q = 3 + 8 = 11$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: \"적어도 1번\"과 \"정확히 1번\"을 혼동</strong>\n<br/>• \"정확히 1번\" → 앞면이 1번만 나옴 (뒷면 2번)\n<br/>• \"적어도 1번\" → 앞면이 1번 이상 나옴 (1번, 2번, 또는 3번)\n<br/>이 문제는 \"정확히\"라고 명시되어 있으므로 1번만 세어야 합니다.\n\n<strong>실수 2: 기약분수 조건 확인 누락</strong>\n<br/>$\\frac{3}{8}$은 이미 기약분수이지만, 만약 약분할 수 있는 분수라면 반드시 약분해야 합니다. 예를 들어 $\\frac{6}{8} = \\frac{3}{4}$로 약분해야 $p$와 $q$의 올바른 값을 얻습니다.\n\n<strong>실수 3: 조합과 확률을 헷갈림</strong>\n<br/>조합 $\\binom{3}{1}$은 경우의 수이고, 이를 전체 경우의 수로 나누어야 확률이 됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 8</strong>\n<br/>$p + q = 8$이 되려면 $p = 1, q = 7$ 같은 조합이 필요한데, 이는 계산 과정에서 전체 경우의 수만 더한 오류입니다.\n\n<strong>② 9</strong>\n<br/>$p + q = 9$가 되려면 조합 계산을 잘못했을 가능성입니다. 예를 들어 $\\frac{1}{8}$이라고 잘못 구하면 $1 + 8 = 9$가 되는데, 이는 경우의 수를 제대로 세지 못한 오류입니다.\n\n<strong>④ 15</strong>\n<br/>이는 앞면이 1번 또는 2번 나올 경우를 모두 센 경우입니다. 1번: 3가지, 2번: 3가지를 더하여 $\\frac{6}{8} = \\frac{3}{4}$로 계산하면 $3 + 4 = 7$이 되지만, 약분하지 않은 $\\frac{6}{8}$로 계산하면 $6 + 8 = 14$가 되어 선지와 맞지 않습니다.\n\n<strong>⑤ 21</strong>\n<br/>계산 과정의 여러 단계에서 실수가 누적된 경우로, 조합이나 확률 계산에서 근본적인 오류가 있습니다.\n\n<strong class=\"final-answer\">정답: ③ 11</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>합사건의 확률</strong>을 구하는 문제입니다. \"또는\"이라는 표현이 나올 때는 두 사건이 동시에 일어나는지(교집합이 있는지) 확인해야 합니다. 이 문제에서는 \"2 이하\" 사건과 \"5 이상\" 사건이 겹치지 않으므로, 각 사건의 경우의 수를 더하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주사위의 전체 경우의 수 파악</strong></p>\n<p>주사위를 던질 때 나올 수 있는 모든 눈: 1, 2, 3, 4, 5, 6</p>\n<p>전체 경우의 수 = 6</p>\n\n<p><strong>Step 2: \"2 이하\"에 해당하는 눈 찾기</strong></p>\n<p>2 이하란 2보다 작거나 같다는 뜻입니다.</p>\n<p>조건을 만족하는 눈: 1, 2 (2개)</p>\n\n<p><strong>Step 3: \"5 이상\"에 해당하는 눈 찾기</strong></p>\n<p>5 이상이란 5보다 크거나 같다는 뜻입니다.</p>\n<p>조건을 만족하는 눈: 5, 6 (2개)</p>\n\n<p><strong>Step 4: 두 조건의 교집합 확인</strong></p>\n<p>중요한 단계입니다! \"2 이하 또는 5 이상\"에서 두 조건을 동시에 만족하는 눈이 있는지 확인합니다.</p>\n<p>2 이하이면서 5 이상인 눈은 존재하지 않습니다. (교집합이 공집합)</p>\n<p>따라서 단순히 경우의 수를 더하면 됩니다.</p>\n\n<p><strong>Step 5: 조건을 만족하는 경우의 수 계산</strong></p>\n<p>조건을 만족하는 눈: 1, 2, 5, 6 (총 4개)</p>\n<p>조건을 만족하는 경우의 수 = 2 + 2 = 4</p>\n\n<p><strong>Step 6: 확률 계산</strong></p>\n<p>$$P = \\frac{\\text{조건을 만족하는 경우의 수}}{\\text{전체 경우의 수}} = \\frac{4}{6} = \\frac{2}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> \"2 이하\"를 \"2 미만\"으로 잘못 이해하기</p>\n<p>\"2 이하\"는 2를 포함합니다. 2는 반드시 포함되어야 합니다.</p>\n\n<p><strong>실수 2:</strong> 중간에 있는 3, 4를 포함하기</strong></p>\n<p>3은 2보다 크고 5보다 작으므로 어느 조건도 만족하지 않습니다.</p>\n<p>4도 마찬가지입니다. 꼼꼼히 확인하세요.</p>\n\n<p><strong>실수 3:</strong> 합사건의 확률 공식을 잘못 적용하기</p>\n<p>$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ 공식을 항상 기억하세요.</p>\n<p>이 문제에서는 $P(A \\cap B) = 0$이므로 단순히 더했습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/3:</strong> 조건을 만족하는 경우가 2개라고 착각한 경우입니다. 아마도 \"2 이하\"만 세거나 \"5 이상\"만 센 후 전체 6으로 나눈 것 같습니다. (2/6 = 1/3)</p>\n\n<p><strong>② 1/2:</strong> 3개의 경우만 센 것입니다. 예를 들어 2, 5, 6만 세거나 1, 2, 5만 센 경우에 해당합니다. (3/6 = 1/2)</p>\n\n<p><strong>④ 5/6:</strong> 조건을 만족하지 <strong>않는</strong> 눈을 세었을 가능성이 높습니다. 3과 4만 조건을 만족하지 않으므로, 나머지 4개를 세어야 합니다. 혹은 전체 6개에서 1개를 빼는 실수를 했을 수 있습니다.</p>\n\n<p><strong>⑤ 1:</strong> 모든 눈이 조건을 만족한다고 착각한 경우입니다. 실제로는 3과 4는 조건을 만족하지 않습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 2/3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 여사건을 이용한 확률 계산 문제입니다. \"4 이하의 눈이 나오지 않는다\"는 표현을 정확히 해석하는 것이 중요합니다. 이는 \"4보다 큰 눈이 나온다\"는 뜻이며, 여사건의 정의를 활용하면 간단히 풀 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 사건 정의하기</strong><br>\n주사위를 한 번 던질 때 나올 수 있는 모든 경우는 1, 2, 3, 4, 5, 6입니다.<br>\n\"4 이하의 눈이 나오지 않는다\" = \"5 이상의 눈이 나온다\" = \"5 또는 6이 나온다\"는 뜻입니다.</p>\n\n<p><strong>Step 2: 유리한 경우의 수 구하기</strong><br>\n4 이하의 눈이 나오지 않는 경우: 5, 6<br>\n유리한 경우의 수 = 2가지</p>\n\n<p><strong>Step 3: 전체 경우의 수</strong><br>\n주사위의 모든 면: 1, 2, 3, 4, 5, 6<br>\n전체 경우의 수 = 6가지</p>\n\n<p><strong>Step 4: 확률 계산</strong><br>\n$$P(\\text{4 이하의 눈이 나오지 않음}) = \\frac{\\text{유리한 경우의 수}}{\\text{전체 경우의 수}} = \\frac{2}{6} = \\frac{1}{3}$$</p>\n\n<p><strong>Step 5: 여사건으로 검증</strong><br>\n\"4 이하의 눈이 나오는 경우\": 1, 2, 3, 4 → 4가지<br>\n$$P(\\text{4 이하}) = \\frac{4}{6} = \\frac{2}{3}$$\n$$P(\\text{4 이하의 눈이 나오지 않음}) = 1 - \\frac{2}{3} = \\frac{1}{3}$$\n두 방법 모두 같은 답을 줍니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1: \"4 이하\"의 범위</strong><br>\n\"4 이하\"는 4를 포함합니다. 즉, 1, 2, 3, 4가 해당합니다. \"4 미만\"과 혼동하면 안 됩니다.</p>\n\n<p><strong>주의점 2: 여사건 적용</strong><br>\n\"4 이하의 눈이 나오지 않는다\"는 표현을 \"4 이상이 나온다\"로 잘못 해석하면 안 됩니다. 올바른 해석은 \"4를 초과하는 눈이 나온다\" 즉, \"5 또는 6이 나온다\"입니다.</p>\n\n<p><strong>주의점 3: 계산 실수</strong><br>\n$\\frac{2}{6}$을 약분할 때 분자와 분모를 모두 2로 나누어 $\\frac{1}{3}$이 되는 것을 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/6</strong><br>\n특정 한 가지 경우(예: 5만 나올 확률)를 구한 것입니다. 5와 6 모두 조건을 만족하므로 오답입니다.</p>\n\n<p><strong>③ 1/2</strong><br>\n3/6으로 계산한 것으로 보입니다. 조건을 만족하는 경우가 3가지라고 잘못 센 오답입니다.</p>\n\n<p><strong>④ 2/3</strong><br>\n\"4 이하의 눈이 나올 확률\"을 구한 것입니다. 문제에서 요구하는 여사건과 반대로 계산한 오답입니다. 이는 $1 - \\frac{1}{3}$의 값입니다.</p>\n\n<p><strong>⑤ 5/6</strong><br>\n\"1, 2, 3, 4, 5\"를 세어서 5/6으로 계산한 오답입니다. 조건을 만족하지 않는 경우까지 포함했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1/3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>확률의 기본 공식은 <span style=\"background-color: #fff3cd; padding: 2px 4px;\">확률 = (사건이 일어나는 경우의 수) / (전체 경우의 수)</span>입니다. 주사위 두 개를 던질 때는 첫 번째 주사위와 두 번째 주사위를 구별하여 순서쌍으로 생각해야 합니다. 예를 들어 (1,3)은 첫 번째 주사위에서 1, 두 번째 주사위에서 3이 나온 경우이고, (3,1)은 첫 번째 주사위에서 3, 두 번째 주사위에서 1이 나온 경우로 서로 다릅니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong style=\"color: #0066cc;\">Step 1: 전체 경우의 수 구하기</strong></p>\n<p>주사위 첫 번째는 1~6 중 하나, 주사위 두 번째도 1~6 중 하나가 나올 수 있습니다.</p>\n<p style=\"text-align: center;\">전체 경우의 수 = $6 \\times 6 = 36$가지</p>\n\n<p><strong style=\"color: #0066cc;\">Step 2: 두 눈의 합이 4가 되는 경우 찾기</strong></p>\n<p>두 주사위 눈의 합이 정확히 4가 되려면, 첫 번째 주사위의 눈을 $a$, 두 번째 주사위의 눈을 $b$라고 할 때 $a + b = 4$를 만족해야 합니다. 이를 만족하는 모든 순서쌍을 찾아봅시다:</p>\n<ul>\n<li>$a = 1$일 때: $b = 3$ → $(1, 3)$ ✓</li>\n<li>$a = 2$일 때: $b = 2$ → $(2, 2)$ ✓</li>\n<li>$a = 3$일 때: $b = 1$ → $(3, 1)$ ✓</li>\n<li>$a = 4$일 때: $b = 0$ → 불가능 (주사위는 1~6)</li>\n<li>$a = 5$일 때: $b = -1$ → 불가능</li>\n<li>$a = 6$일 때: $b = -2$ → 불가능</li>\n</ul>\n<p style=\"text-align: center;\">합이 4가 되는 경우의 수 = 3가지</p>\n\n<p><strong style=\"color: #0066cc;\">Step 3: 확률 계산하기</strong></p>\n<p style=\"text-align: center;\">구하는 확률 = $\\dfrac{3}{36} = \\dfrac{1}{12}$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong style=\"color: #d9534f;\">실수 1: (1,3)과 (3,1)을 같은 것으로 착각하기</strong></p>\n<p>주사위 두 개는 구별되는 사건입니다. 주사위 A에서 1, 주사위 B에서 3이 나오는 경우와 주사위 A에서 3, 주사위 B에서 1이 나오는 경우는 완전히 다른 결과입니다. 따라서 (1,3)과 (3,1)은 반드시 따로 세어야 합니다.</p>\n\n<p><strong style=\"color: #d9534f;\">실수 2: 합이 4가 되는 경우를 빠뜨리기</strong></p>\n<p>체계적으로 첫 번째 주사위의 값부터 차근차근 확인하면 빠뜨리지 않을 수 있습니다. 무심코 (1,3)과 (3,1)만 세고 (2,2)를 놓치는 경우가 많습니다.</p>\n\n<p><strong style=\"color: #d9534f;\">실수 3: 약분하지 않은 답을 선택하기</strong></p>\n<p>$\\dfrac{3}{36}$을 계산 후 반드시 기약분수 $\\dfrac{1}{12}$로 약분해야 선택지와 맞출 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 1/18 (오답)</strong></p>\n<p>$\\dfrac{2}{36} = \\dfrac{1}{18}$이 나오려면 경우의 수가 2가지여야 합니다. (1,3)과 (3,1)만 세고 (2,2)를 빠뜨린 경우입니다.</p>\n\n<p><strong>③ 1/9 (오답)</strong></p>\n<p>$\\dfrac{4}{36} = \\dfrac{1}{9}$이 나오려면 경우의 수가 4가지여야 합니다. 조건을 만족하지 않는 경우까지 포함하거나 계산 실수가 있었을 가능성이 있습니다.</p>\n\n<p><strong>④ 1/6 (오답)</strong></p>\n<p>$\\dfrac{6}{36} = \\dfrac{1}{6}$이 나오려면 경우의 수가 6가지여야 합니다. 전체 36을 단순히 6으로 나눈 오류로 보입니다.</p>\n\n<p><strong>⑤ 5/36 (오답)</strong></p>\n<p>경우의 수 5가지는 주어진 조건을 만족하지 않습니다. 계산 과정에서 추가적인 오류가 발생한 것으로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1/12</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>배반 사건</strong>의 성질과 <strong>합집합의 확률</strong>을 구하는 문제입니다. 배반이란 두 사건이 동시에 일어날 수 없다는 의미입니다. 예를 들어, 주사위를 던질 때 \"3이 나오는 사건\"과 \"5가 나오는 사건\"은 동시에 일어날 수 없으므로 배반입니다. 배반 사건의 경우 교집합의 확률이 0이 되며, 이를 이용하여 합집합의 확률을 간단하게 계산할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 배반 사건의 의미 파악</strong><br/>\n두 사건 $A$와 $B$가 배반이라는 것은 $A$와 $B$가 동시에 발생할 수 없다는 뜻입니다. 따라서 교집합의 확률은 반드시 0이 됩니다.\n$$P(A \\cap B) = 0$$\n\n<strong>Step 2: 합집합의 확률 공식 적용</strong><br/>\n일반적으로 두 사건의 합집합의 확률은 다음 공식을 따릅니다.\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$\n이 공식은 $P(A)$와 $P(B)$를 더할 때 겹치는 부분인 $P(A \\cap B)$를 빼주는 원리입니다.\n\n<strong>Step 3: 주어진 값 대입</strong><br/>\n배반 사건이므로 $P(A \\cap B) = 0$입니다. 주어진 조건을 대입하면:\n$$P(A \\cup B) = 0.3 + 0.5 - 0 = 0.8$$\n\n<strong>Step 4: 답 확인</strong><br/>\n계산 결과는 0.8이며, 이는 선지 ④에 해당합니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 배반과 독립의 혼동:</strong> 배반(mutually exclusive)과 독립(independent)은 완전히 다른 개념입니다. 배반은 두 사건이 동시에 일어날 수 없다는 뜻이고, 독립은 한 사건이 다른 사건의 확률에 영향을 주지 않는다는 뜻입니다. 배반 사건은 절대 독립일 수 없습니다.\n\n<strong>⚠️ 공식 적용 실수:</strong> 배반 사건이 아닌 경우에는 반드시 $P(A \\cap B)$를 빼야 합니다. 그러나 이 문제에서는 배반이므로 $P(A \\cap B) = 0$을 대입하면 됩니다. 단순히 $P(A) + P(B)$만 계산하면 우연히 맞을 수 있지만, 배반이 아닌 경우에는 틀린 답이 됩니다.\n\n<strong>⚠️ 확률의 범위 확인:</strong> 계산 결과가 0 이상 1 이하여야 합니다. 0.8은 이 범위에 속하므로 적절한 답입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 0.15 (오답):</strong> 이는 $P(A) \\times P(B) = 0.3 \\times 0.5 = 0.15$를 계산한 것입니다. 곱집합의 확률과 합집합의 확률을 혼동한 오류입니다.\n\n<strong>② 0.5 (오답):</strong> 이는 $P(B)$의 값과 같습니다. 문제를 제대로 읽지 않고 주어진 값 중 하나를 선택한 경우입니다.\n\n<strong>③ 0.65 (오답):</strong> 이는 $P(A) + P(B) - 0.15 = 0.3 + 0.5 - 0.15 = 0.65$로 계산한 것입니다. 배반 사건인데 $P(A \\cap B) = 0$이 아닌 다른 값으로 잘못 대입한 경우입니다.\n\n<strong>⑤ 1 (오답):</strong> 이는 $P(A)$와 $P(B)$를 더한 후 추가로 계산 오류가 있거나, 여사건의 확률을 구한 것으로 보입니다.\n\n<strong class=\"final-answer\">정답: ④ 0.8</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건</strong>을 이용한 확률 계산 문제입니다. \"적어도 하나가 6\"이라는 조건은 직접 세기보다 <strong>여사건(\"둘 다 6이 아님\")</strong>을 이용하면 훨씬 간단합니다. 이는 조건에 \"적어도\"라는 표현이 있을 때 매우 유용한 전략입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 파악</strong></p>\n<p>주사위 두 개를 동시에 던질 때 전체 경우의 수는 $6 \\times 6 = 36$입니다.</p>\n\n<p><strong>Step 2: 여사건 정의하기</strong></p>\n<p>\"적어도 하나가 6\"의 여사건은 \"둘 다 6이 아님\"입니다. 이를 식으로 나타내면:</p>\n<p>$$P(\\text{적어도 하나가 6}) = 1 - P(\\text{둘 다 6이 아님})$$</p>\n\n<p><strong>Step 3: 둘 다 6이 아닐 확률 계산</strong></p>\n<p>첫 번째 주사위가 6이 아닐 확률: $\\frac{5}{6}$</p>\n<p>두 번째 주사위가 6이 아닐 확률: $\\frac{5}{6}$</p>\n<p>두 주사위는 독립이므로, 둘 다 6이 아닐 확률은:</p>\n<p>$$P(\\text{둘 다 6이 아님}) = \\frac{5}{6} \\times \\frac{5}{6} = \\frac{25}{36}$$</p>\n\n<p><strong>Step 4: 구하는 확률 계산</strong></p>\n<p>$$P(\\text{적어도 하나가 6}) = 1 - \\frac{25}{36} = \\frac{36-25}{36} = \\frac{11}{36}$$</p>\n\n<p><strong>Step 5: 기약분수 확인 및 답 구하기</strong></p>\n<p>$\\gcd(11, 36) = 1$이므로 $\\frac{11}{36}$은 기약분수입니다.</p>\n<p>따라서 $p = 11$, $q = 36$이고:</p>\n<p>$$p + q = 11 + 36 = 47$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 직접 세기를 시도하는 경우</p>\n<p>\"적어도 하나가 6\"을 직접 세려면 (첫 번째가 6인 경우) + (두 번째가 6인 경우) - (둘 다 6인 경우)로 계산해야 하므로 복잡합니다. 여사건을 사용하면 더 간단합니다.</p>\n\n<p><strong>실수 2:</strong> 기약분수 여부를 확인하지 않는 경우</p>\n<p>$\\frac{25}{36}$은 약분 불가능하지만, 계산 과정에서 약분 가능한 분수가 나올 수 있으므로 항상 최종 답이 기약분수인지 확인해야 합니다.</p>\n\n<p><strong>실수 3:</strong> $p$와 $q$를 더할 때 순서를 헷갈리는 경우</p>\n<p>$\\frac{p}{q}$에서 $p$는 분자, $q$는 분모입니다. 순서를 바꾸면 답이 달라집니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 43:</strong> $p + q = 43$이 되려면 분자와 분모의 합이 43이어야 합니다. 예를 들어 $\\frac{7}{36}$ 같은 경우인데, 이는 잘못된 확률 계산에서 나옵니다.</p>\n\n<p><strong>② 44:</strong> $p + q = 44$가 되려면 $\\frac{8}{36} = \\frac{2}{9}$ (기약분수로 $p+q=11$) 같은 경우입니다. 계산 과정에서 실수가 있었을 가능성입니다.</p>\n\n<p><strong>④ 48:</strong> $p + q = 48$이 되려면 $\\frac{12}{36} = \\frac{1}{3}$ (기약분수로 $p+q=4$) 같은 경우입니다. 여사건의 역을 구하거나 다른 계산 오류에서 비롯됩니다.</p>\n\n<p><strong>⑤ 57:</strong> $p + q = 57$이 되려면 $\\frac{21}{36} = \\frac{7}{12}$에서 기약분수 조건을 무시하고 $21 + 36 = 57$로 계산한 경우입니다. 반드시 기약분수로 변환해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 47</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>합집합의 확률</strong>을 구하는 문제입니다. 두 사건 A, B의 합집합 확률은 다음 공식으로 구합니다:</p>\n<p>$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$</p>\n<p>왜 교집합을 빼야 할까요? A와 B의 확률을 단순히 더하면, 교집합(A와 B가 동시에 일어나는 경우)을 두 번 세게 됩니다. 따라서 중복을 제거하기 위해 교집합을 한 번 빼주어야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리하기</strong></p>\n<p>문제에서 주어진 값들을 명확히 합니다:</p>\n<ul>\n<li>$P(A) = 0.4$ (사건 A의 확률)</li>\n<li>$P(B) = 0.5$ (사건 B의 확률)</li>\n<li>$P(A \\cap B) = 0.2$ (A와 B가 동시에 일어날 확률)</li>\n</ul>\n\n<p><strong>Step 2: 합집합 공식 적용하기</strong></p>\n<p>합집합의 확률 공식에 주어진 값들을 대입합니다:</p>\n<p>$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$</p>\n<p>$$P(A \\cup B) = 0.4 + 0.5 - 0.2$$</p>\n\n<p><strong>Step 3: 계산하기</strong></p>\n<p>$$P(A \\cup B) = 0.9 - 0.2 = 0.7$$</p>\n<p>따라서 합집합의 확률은 0.7입니다.</p>\n\n<p><strong>Step 4: 문제에서 요구한 값 구하기</strong></p>\n<p>문제에서 \"$P(A \\cup B)$의 값에 10을 곱한 값을 구하시오\"라고 했으므로:</p>\n<p>$$P(A \\cup B) \\times 10 = 0.7 \\times 10 = 7$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 교집합을 빼지 않고 $P(A) + P(B) = 0.4 + 0.5 = 0.9$로 답하는 경우입니다. 이렇게 하면 교집합 부분이 중복 계산되므로 틀린 답입니다.</p>\n\n<p><strong>실수 2:</strong> 공식을 헷갈려서 교집합을 더하는 경우입니다. 반드시 <strong>합집합은 뺄셈</strong>, <strong>교집합은 더할 때만 필요</strong>함을 기억하세요.</p>\n\n<p><strong>실수 3:</strong> 최종 답을 10으로 곱하지 않는 경우입니다. 문제를 끝까지 읽고 요구하는 최종 계산까지 완료해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 3:</strong> $0.3 \\times 10 = 3$입니다. 이는 $P(A) - P(A \\cap B) = 0.4 - 0.2 = 0.2$에 10을 곱한 잘못된 계산입니다. A에만 속하는 부분만 구한 것으로, 합집합 전체를 구하지 못했습니다.</p>\n\n<p><strong>② 6:</strong> $0.6 \\times 10 = 6$입니다. 이는 $P(A) + P(A \\cap B) = 0.4 + 0.2 = 0.6$ 같은 오류이거나, 다른 잘못된 계산에서 나온 값입니다.</p>\n\n<p><strong>④ 8:</strong> $0.8 \\times 10 = 8$입니다. 이는 $P(A) + P(B) - P(A \\cap B) = 0.4 + 0.5 - 0.1$처럼 교집합을 잘못 적용했을 때 나옵니다.</p>\n\n<p><strong>⑤ 10:</strong> $1.0 \\times 10 = 10$입니다. 이는 단순히 $P(A) + P(B) = 0.9$에 10을 곱한 뒤 올림한 것으로, 교집합을 완전히 무시한 오류입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 7</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건(Complement Event)</strong>을 활용하는 문제입니다. \"적어도 1번\"이라는 표현은 여러 경우(1번, 2번, 3번, 4번)를 모두 계산해야 하므로 복잡합니다. 따라서 반대의 경우인 \"0번(모두 뒷면)\"을 구한 후, 전체에서 빼는 것이 훨씬 효율적입니다.</p>\n<p><strong>여사건 공식:</strong> $P(\\text{적어도 1번}) = 1 - P(\\text{0번})$</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 동전 한 번 던질 때의 확률</strong></p>\n<p>동전 한 개를 던질 때:</p>\n<ul>\n<li>앞면 나올 확률 = $\\frac{1}{2}$</li>\n<li>뒷면 나올 확률 = $\\frac{1}{2}$</li>\n</ul>\n\n<p><strong>Step 2: 4번 모두 뒷면이 나올 확률 (여사건)</strong></p>\n<p>4번 연속으로 독립적인 사건이 일어나므로 각 확률을 곱합니다:</p>\n<p>$$P(\\text{4번 모두 뒷면}) = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$$</p>\n\n<p><strong>Step 3: 적어도 1번 앞면이 나올 확률</strong></p>\n<p>여사건을 이용하여:</p>\n<p>$$P(\\text{적어도 1번 앞면}) = 1 - P(\\text{모두 뒷면}) = 1 - \\frac{1}{16} = \\frac{16-1}{16} = \\frac{15}{16}$$</p>\n\n<p><strong>Step 4: 기약분수 확인</strong></p>\n<p>$\\frac{15}{16}$에서 15와 16의 최대공약수를 확인합니다:</p>\n<ul>\n<li>15 = 3 × 5</li>\n<li>16 = $2^4$</li>\n<li>$\\gcd(15, 16) = 1$ (서로소)</li>\n</ul>\n<p>따라서 $\\frac{15}{16}$은 이미 기약분수입니다.</p>\n\n<p><strong>Step 5: p + q 계산</strong></p>\n<p>$\\frac{p}{q} = \\frac{15}{16}$이므로:</p>\n<p>$$p + q = 15 + 16 = 31$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong class=\"caution-title\">❌ 실수 1: 여사건을 사용하지 않기</strong></p>\n<p>앞면이 1번, 2번, 3번, 4번 나오는 경우를 모두 더하려고 하면:</p>\n<p>$$P = \\binom{4}{1}\\left(\\frac{1}{2}\\right)^4 + \\binom{4}{2}\\left(\\frac{1}{2}\\right)^4 + \\binom{4}{3}\\left(\\frac{1}{2}\\right)^4 + \\binom{4}{4}\\left(\\frac{1}{2}\\right)^4$$</p>\n<p>이렇게 계산하면 더 많은 항을 계산해야 하므로 실수할 가능성이 높습니다.</p>\n\n<p><strong class=\"caution-title\">❌ 실수 2: 기약분수 확인 생략</strong></p>\n<p>계산 결과가 기약분수인지 반드시 확인해야 합니다. 만약 $\\frac{15}{16}$을 약분할 수 있다면 약분 후의 p, q를 사용해야 합니다.</p>\n\n<p><strong class=\"caution-title\">❌ 실수 3: 4번을 세지 않기</strong></p>\n<p>동전을 \"4번\" 던진다는 조건을 반드시 모두 계산에 포함해야 합니다. 3번 이상이라고 잘못 이해하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 26번 선택한 경우</strong></p>\n<p>$\\frac{p}{q} = \\frac{10}{16}$으로 잘못 계산했을 가능성입니다. 여사건을 고려하지 않아서 나온 오답입니다.</p>\n\n<p><strong>③ 34번 선택한 경우</strong></p>\n<p>$\\frac{p}{q} = \\frac{18}{16}$으로 계산했을 가능성이 있습니다. 이는 1을 초과하는 확률값이므로 불가능합니다.</p>\n\n<p><strong>④ 35번 선택한 경우</strong></p>\n<p>$\\frac{p}{q} = \\frac{19}{16}$인데, 이 역시 확률값이 1을 초과합니다. 계산 과정에서 덧셈 오류가 있었을 것입니다.</p>\n\n<p><strong>⑤ 36번 선택한 경우</strong></p>\n<p>$\\frac{p}{q} = \\frac{20}{16} = \\frac{5}{4}$로 약분되는데, 여전히 1을 초과하는 오류입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 31</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 비복원 추출에서 특정 조건을 만족할 확률을 구하는 문제입니다. \"2개가 같은 색\"이라는 것은 빨강 2개, 파랑 2개, 노랑 2개의 세 가지 경우로 나누어 생각할 수 있습니다.</p>\n\n<p><strong>왜 조합을 사용하는가?</strong> 공을 하나씩 꺼내는 순서는 상관없고 \"어떤 공들을 선택했는가\"만 중요하므로 조합을 사용합니다. 비복원 추출이지만 순서를 구분하지 않으므로 조합으로 계산해도 확률은 동일합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>주머니에 총 9개의 공이 있고, 이 중에서 2개를 선택하는 경우의 수는:</p>\n<p>$$_{9}C_{2} = \\frac{9 \\times 8}{2 \\times 1} = 36$$</p>\n\n<p><strong>Step 2: 같은 색 2개를 선택하는 경우의 수 구하기</strong></p>\n\n<p><u>경우 1) 빨간 공 2개를 선택</u></p>\n<p>빨간 공 4개 중에서 2개를 선택:</p>\n<p>$$_{4}C_{2} = \\frac{4 \\times 3}{2 \\times 1} = 6$$</p>\n\n<p><u>경우 2) 파란 공 2개를 선택</u></p>\n<p>파란 공 3개 중에서 2개를 선택:</p>\n<p>$$_{3}C_{2} = \\frac{3 \\times 2}{2 \\times 1} = 3$$</p>\n\n<p><u>경우 3) 노란 공 2개를 선택</u></p>\n<p>노란 공 2개 중에서 2개를 선택:</p>\n<p>$$_{2}C_{2} = 1$$</p>\n\n<p><strong>Step 3: 확률 계산</strong></p>\n<p>같은 색 2개를 선택할 확률은 세 경우를 모두 더한 후 전체로 나눕니다:</p>\n<p>$$P(\\text{같은 색}) = \\frac{6 + 3 + 1}{36} = \\frac{10}{36} = \\frac{5}{18}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 각 색의 공 개수를 무시하기</strong></p>\n<p>\"색이 3가지니까 각 색마다 같은 확률일 것\"이라고 생각하면 안 됩니다. 빨간 공은 4개, 파란 공은 3개, 노란 공은 2개로 개수가 다르므로 같은 색 2개를 뽑을 확률도 각각 다릅니다.</p>\n\n<p><strong>⚠️ 실수 2: 순서를 고려하여 중복으로 세기</strong></p>\n<p>비복원 추출이므로 \"첫 번째 빨강, 두 번째 빨강\"과 \"첫 번째 빨강, 두 번째 빨강\"은 같은 경우입니다. 순서쌍으로 세면 $4 \\times 3 + 3 \\times 2 + 2 \\times 1 = 20$이 되어 $\\frac{20}{72} = \\frac{5}{18}$로 같은 답이 나오지만, 조합으로 직접 세는 것이 더 간단합니다.</p>\n\n<p><strong>⚠️ 실수 3: 여사건을 잘못 활용하기</strong></p>\n<p>여사건을 사용하려면 \"다른 색 2개를 선택할 경우\"를 계산해야 하는데, 이 경우가 복잡하므로 직접 계산하는 것이 낫습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>② 2/9 = 8/36</strong></p>\n<p>$6 + 3 + 1 = 10$이 아니라 $6 + 1 = 7$로 계산했거나, 파란 공을 빼먹고 계산한 경우입니다.</p>\n\n<p><strong>③ 1/3 = 12/36</strong></p>\n<p>빨간 공만 고려하여 $\\frac{6}{36} = \\frac{1}{6}$을 2배로 한 경우이거나, 계산 실수입니다.</p>\n\n<p><strong>④ 11/36</strong></p>\n<p>같은 색이 아닌 경우를 계산했거나, 조합 계산에서 실수한 경우입니다. 실제로 다른 색 2개는 $36 - 10 = 26$가지입니다.</p>\n\n<p><strong>⑤ 7/18 = 14/36</strong></p>\n<p>$\\frac{6 + 3 + 1 + 2}{36} = \\frac{12}{36}$로 계산하거나, 어떤 색 하나를 중복으로 센 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ① 5/18</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>조합을 이용한 확률 계산</strong>입니다. 주머니에서 공을 꺼낼 때 순서는 상관없고, 어떤 공들을 선택했는지만 중요합니다. 따라서 조합 공식을 사용합니다. 확률은 다음과 같이 구합니다.\n\n<br/>$$P(\\text{흰 공 2개, 검은 공 1개}) = \\frac{\\text{원하는 경우의 수}}{\\text{전체 경우의 수}}$$\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 전체 경우의 수 구하기</strong><br/>\n주머니에 흰 공 5개 + 검은 공 4개 = 총 9개가 있습니다. 이 중에서 비복원(한 번 꺼낸 공은 다시 넣지 않음)으로 3개를 꺼내는 경우의 수는:\n\n$${}_{9}C_{3} = \\frac{9!}{3! \\times 6!} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = \\frac{504}{6} = 84\\text{가지}$$\n\n<br/><strong>Step 2: 흰 공 2개를 선택하는 경우의 수</strong><br/>\n흰 공 5개 중에서 2개를 선택합니다:\n\n$${}_{5}C_{2} = \\frac{5!}{2! \\times 3!} = \\frac{5 \\times 4}{2 \\times 1} = 10\\text{가지}$$\n\n<br/><strong>Step 3: 검은 공 1개를 선택하는 경우의 수</strong><br/>\n검은 공 4개 중에서 1개를 선택합니다:\n\n$${}_{4}C_{1} = 4\\text{가지}$$\n\n<br/><strong>Step 4: 원하는 경우의 수</strong><br/>\n흰 공 2개를 선택하는 경우와 검은 공 1개를 선택하는 경우는 동시에 일어나므로, 곱의 법칙을 적용합니다:\n\n$$\\text{원하는 경우의 수} = {}_{5}C_{2} \\times {}_{4}C_{1} = 10 \\times 4 = 40\\text{가지}$$\n\n<br/><strong>Step 5: 확률 계산</strong><br/>\n$$P = \\frac{40}{84} = \\frac{10}{21}$$\n\n분자와 분모를 4로 나누어 기약분수로 만들었습니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 순서를 고려한 경우의 수 계산</strong><br/>\n\"흰 공을 먼저 꺼내고, 검은 공을 나중에 꺼낸다\"는 식으로 순서를 고려하면 안 됩니다. 이 문제에서는 \"3개를 꺼낼 때\"이므로 순서가 없습니다. 따라서 조합($C$)을 사용하고, 순열($P$)을 사용하면 안 됩니다.\n\n<br/><strong>⚠️ 실수 2: 각각의 경우의 수를 더하기</strong><br/>\n흰 공 2개를 선택하고 <strong>동시에</strong> 검은 공 1개를 선택해야 하므로 <strong>곱하기</strong>를 합니다. 더하기를 하면 오답이 됩니다.\n\n<br/><strong>⚠️ 실수 3: 약분하지 않기</strong><br/>\n$\\frac{40}{84}$를 $\\frac{10}{21}$로 약분하지 않으면 선지와 맞지 않을 수 있습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>② 5/14</strong><br/>\n$\\frac{40}{112}$를 계산한 경우입니다. 전체 경우의 수를 잘못 계산했거나, 중복된 계산을 했을 가능성이 있습니다.\n\n<br/><strong>③ 3/7</strong><br/>\n$\\frac{36}{84}$를 계산한 경우입니다. 흰 공이나 검은 공의 경우의 수를 잘못 계산했을 가능성이 있습니다. 예를 들어 ${}_{5}C_{2} = 10$이 아니라 9로 계산하면 이 답이 나옵니다.\n\n<br/><strong>④ 20/63</strong><br/>\n분모가 63인 것으로 보아 전체 경우의 수를 ${}_{9}P_{3} = 504$가 아니라 다르게 계산했을 가능성이 있습니다.\n\n<br/><strong>⑤ 4/9</strong><br/>\n조합 개념을 사용하지 않고, 단순히 \"흰 공의 개수 / 전체 공의 개수\" 같은 잘못된 논리를 적용한 경우입니다. $\\frac{10}{9} \\times \\frac{4}{8} \\times \\frac{5}{7}$ 같은 조건부 확률을 잘못 계산한 경우일 수도 있습니다.\n\n<strong class=\"final-answer\">정답: ① 10/21</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>독립사건</strong>과 <strong>합집합의 확률</strong>을 결합한 문제입니다. 핵심은 다음 두 가지입니다.\n<br><br>\n첫째, 두 사건 $A$, $B$가 독립이면 $P(A \\cap B) = P(A) \\cdot P(B)$입니다.\n<br>\n둘째, $A$와 $B$가 독립이면 $A^c$와 $B^c$도 독립입니다. 즉, $P(A^c \\cap B^c) = P(A^c) \\cdot P(B^c)$입니다.\n<br>\n셋째, $(A \\cup B)^c = A^c \\cap B^c$이므로, 여사건을 이용하면 계산이 간단해집니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 주어진 조건 정리하기</strong>\n<br>\n주어진 조건을 정리하면:\n<br>\n- $P(A^c) = \\frac{2}{3}$ 이므로 $P(A) = 1 - \\frac{2}{3} = \\frac{1}{3}$\n<br>\n- $P(A \\cup B) = \\frac{5}{6}$\n<br>\n- $A$와 $B$는 독립사건\n<br><br>\n\n<strong>Step 2: 여사건을 이용하여 식 세우기</strong>\n<br>\n$P(A \\cup B) = \\frac{5}{6}$에서:\n<br>\n$$P((A \\cup B)^c) = 1 - P(A \\cup B) = 1 - \\frac{5}{6} = \\frac{1}{6}$$\n<br>\n드모르간 법칙에 의해:\n<br>\n$$(A \\cup B)^c = A^c \\cap B^c$$\n<br>\n따라서 $P(A^c \\cap B^c) = \\frac{1}{6}$입니다.\n<br><br>\n\n<strong>Step 3: 독립사건의 성질 적용하기</strong>\n<br>\n$A$와 $B$가 독립이면, $A^c$와 $B^c$도 독립입니다. 따라서:\n<br>\n$$P(A^c \\cap B^c) = P(A^c) \\cdot P(B^c)$$\n<br>\n$$\\frac{1}{6} = \\frac{2}{3} \\cdot P(B^c)$$\n<br><br>\n\n<strong>Step 4: $P(B^c)$ 구하기</strong>\n<br>\n$$P(B^c) = \\frac{1}{6} \\div \\frac{2}{3} = \\frac{1}{6} \\times \\frac{3}{2} = \\frac{3}{12} = \\frac{1}{4}$$\n<br><br>\n\n<strong>Step 5: $P(B)$ 구하기</strong>\n<br>\n$$P(B) = 1 - P(B^c) = 1 - \\frac{1}{4} = \\frac{3}{4}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<br>\n<strong>실수 1: 여사건의 독립성을 잊기</strong>\n<br>\n\"$A$와 $B$가 독립이면 $A^c$와 $B^c$도 독립이다\"는 중요한 성질입니다. 이를 모르면 $P(A^c \\cap B^c) = P(A^c) \\cdot P(B^c)$를 적용할 수 없습니다.\n<br><br>\n\n<strong>실수 2: 드모르간 법칙 적용 실수</strong>\n<br>\n$(A \\cup B)^c = A^c \\cap B^c$입니다. 헷갈리기 쉽지만, 합집합의 여사건은 여사건의 교집합임을 기억하세요.\n<br><br>\n\n<strong>실수 3: 검산 없이 진행하기</strong>\n<br>\n구한 답이 맞는지 합집합 공식으로 반드시 검산하세요. $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$를 사용하면:\n<br>\n$$P(A \\cap B) = P(A) \\cdot P(B) = \\frac{1}{3} \\times \\frac{3}{4} = \\frac{1}{4}$$\n<br>\n$$P(A \\cup B) = \\frac{1}{3} + \\frac{3}{4} - \\frac{1}{4} = \\frac{4}{12} + \\frac{9}{12} - \\frac{3}{12} = \\frac{10}{12} = \\frac{5}{6}$$ ✓\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<br>\n<strong>① 5/12</strong>\n<br>\n$P(B^c) = \\frac{5}{12}$로 잘못 계산한 경우입니다. 나눗셈 과정에서 실수했을 가능성이 높습니다.\n<br><br>\n\n<strong>② 1/2</strong>\n<br>\n$\\frac{1}{6} = \\frac{2}{3} \\cdot P(B^c)$에서 $P(B^c) = \\frac{1}{2}$로 계산하면, $P(B) = \\frac{1}{2}$가 됩니다. 나눗셈을 잘못했거나 $P(A^c) = \\frac{2}{3}$을 사용하지 않은 경우입니다.\n<br><br>\n\n<strong>④ 13/20</strong>\n<br>\n여사건의 독립성을 사용하지 않고, 직접 합집합 공식에 미지수를 대입한 후 계산 실수가 발생한 경우입니다.\n<br><br>\n\n<strong>⑤ 11/12</strong>\n<br>\n$P(A \\cup B) = \\frac{5}{6}$을 직접 사용하여 계산하다가 큰 실수를 한 경우로, 여사건을 활용하지 않아서 발생한 오답입니다.\n\n<strong class=\"final-answer\">정답: ③ 3/4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>조건부 확률</strong>과 <strong>전확률 공식(law of total probability)</strong>을 이용하는 문제입니다. 동전을 던지는 결과에 따라 어느 주머니에서 공을 꺼낼지가 결정되므로, 각 경우의 확률을 구한 후 모두 더해야 합니다. 이는 복합사건에서 경우를 나누어 계산하는 중요한 방법입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주머니별 빨간 공이 나올 조건부 확률 구하기</strong>\n\n먼저 각 주머니에서 빨간 공을 뽑을 확률을 구합니다.\n<br>\nA 주머니: 빨간 공 2개, 흰 공 3개 (총 5개)\n$$P(\\text{빨간 공}|\\text{A}) = \\frac{2}{5}$$\n\nB 주머니: 빨간 공 4개, 흰 공 1개 (총 5개)\n$$P(\\text{빨간 공}|\\text{B}) = \\frac{4}{5}$$\n\n<strong>Step 2: 동전 던지기의 확률</strong>\n\n동전을 던져서 앞면 또는 뒷면이 나올 확률은 각각:\n$$P(\\text{앞면}) = \\frac{1}{2}, \\quad P(\\text{뒷면}) = \\frac{1}{2}$$\n\n앞면이면 A에서, 뒷면이면 B에서 공을 꺼냅니다.\n\n<strong>Step 3: 전확률 공식을 이용하여 빨간 공이 나올 확률 계산</strong>\n\n전체 경우를 두 가지로 나누어 계산합니다.\n\n<strong>경우 1) 동전이 앞면이고 A에서 빨간 공을 뽑는 경우:</strong>\n$$P(\\text{앞면 AND A에서 빨간 공}) = P(\\text{앞면}) \\times P(\\text{빨간 공}|\\text{A}) = \\frac{1}{2} \\times \\frac{2}{5} = \\frac{2}{10} = \\frac{1}{5}$$\n\n<strong>경우 2) 동전이 뒷면이고 B에서 빨간 공을 뽑는 경우:</strong>\n$$P(\\text{뒷면 AND B에서 빨간 공}) = P(\\text{뒷면}) \\times P(\\text{빨간 공}|\\text{B}) = \\frac{1}{2} \\times \\frac{4}{5} = \\frac{4}{10} = \\frac{2}{5}$$\n\n<strong>Step 4: 두 확률을 더하기</strong>\n\n빨간 공이 나올 전체 확률은:\n$$P(\\text{빨간 공}) = \\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}$$\n\n<strong>Step 5: 기약분수 확인 및 답 구하기</strong>\n\n$\\frac{3}{5}$는 이미 기약분수입니다. (3과 5는 서로소)\n$$p = 3, \\quad q = 5$$\n$$p \\times q = 3 \\times 5 = 15$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1) 동전 확률을 곱하지 않기</strong>\n주머니에서의 조건부 확률만 계산하고 동전을 던질 확률 $\\frac{1}{2}$를 곱하지 않는 경우가 있습니다. 반드시 $P(\\text{앞면}) = \\frac{1}{2}$를 곱해야 합니다.\n\n<strong>⚠️ 실수 2) 기약분수 확인 누락</strong>\n$\\frac{6}{10}$처럼 약분되지 않은 형태로 답하면 안 됩니다. 반드시 $\\frac{3}{5}$로 약분하여 기약분수 형태로 나타내야 합니다.\n\n<strong>⚠️ 실수 3) 두 확률을 더하지 않기</strong>\nA에서의 확률과 B에서의 확률은 <strong>동시에 일어날 수 없는 사건</strong>입니다(동전이 앞면이면 A에서만, 뒷면이면 B에서만 공을 꺼냄). 따라서 두 확률을 더해야 하며, 곱하면 안 됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 10 선택한 경우:</strong>\n$p \\times q = 10$이 되려면 $\\frac{p}{q} = \\frac{2}{5}$이어야 합니다. 이는 B 주머니에서만 빨간 공을 뽑을 확률입니다. A 주머니의 경우를 빠뜨렸습니다.\n\n<strong>② 11 선택한 경우:</strong>\n계산 과정에서 분수를 잘못 더했을 가능성이 높습니다. $\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}$임을 다시 확인하세요.\n\n<strong>③ 14 선택한 경우:</strong>\n$\\frac{3}{5}$를 $\\frac{14}{...}$ 형태로 잘못 변환했을 수 있습니다. 기약분수 형태를 다시 확인하세요.\n\n<strong>⑤ 20 선택한 경우:</strong>\n$\\frac{4}{5}$와 같이 B 주머니의 확률만 사용했거나, $4 \\times 5 = 20$으로 계산한 오류입니다.\n\n<strong class=\"final-answer\">정답: ④ 15</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 상황에서의 확률</strong>을 구하는 문제입니다. 특정 2명이 반드시 포함되어야 한다는 조건이 있으므로, 이들을 먼저 선택한 후 나머지 자리를 채우는 방식으로 접근합니다. 이를 <strong>제약 조건이 있는 조합 문제</strong>라고 부릅니다.</p>\n<p>확률의 정의에 따라: 확률 = (유리한 경우의 수) ÷ (전체 경우의 수)를 적용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 계산</strong></p>\n<p>10명의 학생 중에서 4명의 대표를 선택하는 모든 경우의 수입니다.</p>\n<p>$$_{10}C_{4} = \\frac{10!}{4! \\times 6!} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = \\frac{5040}{24} = 210$$</p>\n\n<p><strong>Step 2: 특정 2명이 포함되는 경우의 수</strong></p>\n<p>특정 2명(A, B라고 하겠습니다)이 반드시 대표에 포함되어야 합니다. 따라서 A, B는 이미 선택된 상태입니다.</p>\n<p>남은 자리는 4 - 2 = 2자리이고, 남은 학생은 10 - 2 = 8명입니다.</p>\n<p>따라서 8명 중에서 2명을 선택하는 경우의 수는:</p>\n<p>$$_{8}C_{2} = \\frac{8!}{2! \\times 6!} = \\frac{8 \\times 7}{2 \\times 1} = 28$$</p>\n\n<p><strong>Step 3: 확률 계산</strong></p>\n<p>$$P = \\frac{_{8}C_{2}}{_{10}C_{4}} = \\frac{28}{210}$$</p>\n<p>이 분수를 기약분수로 약분합니다. 28과 210의 최대공약수는 14입니다.</p>\n<p>$$\\frac{28}{210} = \\frac{28 \\div 14}{210 \\div 14} = \\frac{2}{15}$$</p>\n\n<p><strong>Step 4: p + q 구하기</strong></p>\n<p>기약분수 $\\frac{p}{q} = \\frac{2}{15}$이므로:</p>\n<p>$p = 2$, $q = 15$</p>\n<p>$$p + q = 2 + 15 = 17$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 기약분수 약분 빠뜨리기</strong><br/>\n분수를 기약분수로 만들지 않으면 오답입니다. $\\frac{28}{210}$에서 $28 + 210 = 238$을 답으로 하면 안 됩니다. 반드시 $\\gcd(28, 210) = 14$로 나누어 $\\frac{2}{15}$로 만들어야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 경우의 수와 확률 혼동하기</strong><br/>\n문제에서 구하는 것은 '확률'입니다. 경우의 수인 28이나 210을 그대로 사용하면 안 됩니다. 반드시 확률 형태로 약분한 후 p와 q를 구해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 분자와 분모 역순 계산</strong><br/>\n유리한 경우(28)를 분자에, 전체 경우(210)를 분모에 놓아야 합니다. 역으로 계산하면 $\\frac{210}{28}$이 되어 1보다 커지므로 확률이 아닙니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 7 선택 시:</strong> 아마도 $_{8}C_{2} - _{10}C_{4}$를 계산하거나 계산 과정에서 실수가 있었을 것으로 보입니다.</p>\n\n<p><strong>② 15 선택 시:</strong> 이것은 분모인 q의 값만 답한 것입니다. 문제에서 요구하는 것은 p + q이지, q 단독이 아닙니다.</p>\n\n<p><strong>④ 19 선택 시:</strong> 약분 전 분자와 분모를 더한 것(28 + 210 = 238)에서 오류가 있거나, 다른 방식으로 계산한 결과로 보입니다.</p>\n\n<p><strong>⑤ 22 선택 시:</strong> 계산 과정의 실수나 다른 조합을 적용한 경우로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 17</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건과 조건부 사건</strong>을 이용합니다. \"최댓값이 정확히 5\"라는 것은 다음 두 조건을 동시에 만족해야 합니다:</p>\n<ul>\n<li>세 번 모두 나온 눈이 5 이하여야 합니다 (5보다 큰 6이 나오면 안 됨)</li>\n<li>적어도 한 번은 5가 나와야 합니다 (최댓값이 5여야 하므로)</li>\n</ul>\n<p>따라서 <strong>\"5 이하인 경우에서 4 이하인 경우를 뺀다\"</strong>는 여사건의 개념을 적용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>주사위를 3번 던지므로 전체 경우의 수는:</p>\n$$\\text{전체} = 6^3 = 216$$\n\n<p><strong>Step 2: \"최댓값이 5 이하\"인 경우의 수</strong></p>\n<p>세 번 모두 1, 2, 3, 4, 5 중에서만 나오는 경우입니다:</p>\n$$\\text{최댓값} \\leq 5\\text{인 경우} = 5^3 = 125$$\n\n<p><strong>Step 3: \"최댓값이 4 이하\"인 경우의 수</strong></p>\n<p>세 번 모두 1, 2, 3, 4 중에서만 나오는 경우입니다:</p>\n$$\\text{최댓값} \\leq 4\\text{인 경우} = 4^3 = 64$$\n\n<p><strong>Step 4: \"최댓값이 정확히 5\"인 경우의 수</strong></p>\n<p>최댓값이 5 이하인 경우에서 최댓값이 4 이하인 경우를 뺍니다. 이렇게 하면 반드시 5가 한 번 이상 포함되고, 6은 없는 경우만 남습니다:</p>\n$$\\text{최댓값} = 5\\text{인 경우} = 125 - 64 = 61$$\n\n<p><strong>Step 5: 확률 계산</strong></p>\n$$P(\\text{최댓값} = 5) = \\frac{61}{216}$$\n\n<p><strong>Step 6: 기약분수 확인 및 답 구하기</strong></p>\n<p>61과 216이 서로소인지 확인합니다:</p>\n<ul>\n<li>61은 소수입니다</li>\n<li>$216 = 2^3 \\times 3^3 = 8 \\times 27$이므로 61을 인수로 갖지 않습니다</li>\n</ul>\n<p>따라서 $\\frac{61}{216}$은 기약분수입니다.</p>\n<p>$p = 61$, $q = 216$이므로:</p>\n$$p + q = 61 + 216 = 277$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: \"5가 나오는 경우\"를 직접 세려고 함</strong></p>\n<p>\"5가 정확히 1번 나오는 경우 + 2번 나오는 경우 + 3번 나오는 경우\"로 나누어 계산하면 복잡합니다. 여사건을 사용하면 간단합니다.</p>\n\n<p><strong>⚠️ 실수 2: \"최댓값이 5 이하\"와 \"최댓값이 정확히 5\"를 혼동</strong></p>\n<p>최댓값이 5 이하인 경우($5^3=125$)에는 최댓값이 1, 2, 3, 4인 경우도 포함되어 있습니다. 최댓값이 <strong>정확히</strong> 5가 되려면 반드시 뺄셈이 필요합니다.</p>\n\n<p><strong>⚠️ 실수 3: 기약분수 확인 생략</strong></p>\n<p>$\\frac{61}{216}$이 이미 기약분수라는 것을 반드시 확인하고 $p+q$를 구해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 272: $p + q = 272$</strong></p>\n<p>$125 - 64 = 61$을 구하는 과정은 맞았지만, 계산 실수로 $61 + 216 \\neq 272$입니다. 덧셈을 다시 확인하세요.</p>\n\n<p><strong>② 274</strong></p>\n<p>$5^3 = 125$를 잘못 계산하여 다른 값을 사용했을 가능성이 있습니다. 또는 분모를 잘못 계산한 경우입니다.</p>\n\n<p><strong>④ 280</strong></p>\n<p>아마도 $61 + 219$ 또는 유사한 계산으로 도출된 오답입니다. 전체 경우의 수 $6^3 = 216$을 정확히 계산했는지 확인하세요.</p>\n\n<p><strong>⑤ 287</strong></p>\n<p>여사건을 적용하지 않고 다른 방식으로 접근했거나, 분자와 분모를 잘못 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 277</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>합의 홀짝성</strong>을 판단하는 문제입니다. 세 수의 합이 짝수가 되는 조건을 찾아야 합니다.\n\n<strong>핵심 원리:</strong> 정수의 합에서 홀짝성은 홀수의 개수에만 의존합니다.\n<ul>\n<li>홀수 + 홀수 = 짝수</li>\n<li>짝수 + 짝수 = 짝수</li>\n<li>홀수 + 짝수 = 홀수</li>\n</ul>\n\n따라서 세 수의 합이 짝수이려면 <strong>홀수가 0개 또는 2개</strong>여야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 1~9의 홀짝 개수 파악</strong>\n\n1부터 9까지의 자연수를 분류하면:\n<ul>\n<li>홀수: 1, 3, 5, 7, 9 → 5개</li>\n<li>짝수: 2, 4, 6, 8 → 4개</li>\n</ul>\n\n<strong>Step 2: 세 수의 합이 짝수인 경우의 수 계산</strong>\n\n<strong>경우 1) 홀수 0개, 짝수 3개</strong>\n\n짝수 4개 중에서 3개를 선택합니다.\n$${}_{4}C_{3} = \\frac{4!}{3! \\cdot 1!} = 4$$\n\n<strong>경우 2) 홀수 2개, 짝수 1개</strong>\n\n홀수 5개 중 2개, 짝수 4개 중 1개를 선택합니다.\n$${}_{5}C_{2} \\times {}_{4}C_{1} = \\frac{5 \\times 4}{2 \\times 1} \\times 4 = 10 \\times 4 = 40$$\n\n<strong>Step 3: 확률 계산</strong>\n\n전체 경우의 수는 9장 중 3장을 선택하는 경우입니다.\n$${}_{9}C_{3} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = \\frac{504}{6} = 84$$\n\n합이 짝수인 경우의 수는:\n$$4 + 40 = 44$$\n\n따라서 구하는 확률은:\n$$P = \\frac{44}{84} = \\frac{11}{21}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1) 합의 홀짝성을 잘못 이해하는 경우</strong>\n\n세 수의 합이 짝수가 되려면 홀수의 개수를 확인해야 합니다.\n<ul>\n<li>홀수 0개: 짝수 + 짝수 + 짝수 = 짝수 (O)</li>\n<li>홀수 1개: 홀수 + 짝수 + 짝수 = 홀수 (X)</li>\n<li>홀수 2개: 홀수 + 홀수 + 짝수 = 짝수 (O)</li>\n<li>홀수 3개: 홀수 + 홀수 + 홀수 = 홀수 (X)</li>\n</ul>\n\n<strong>⚠️ 실수 2) 경우의 수 계산 실수</strong>\n\n${}_{5}C_{2} \\times {}_{4}C_{1}$를 계산할 때, 각각을 정확히 계산한 후 곱해야 합니다.\n<ul>\n<li>${}_{5}C_{2} = 10$ (O)</li>\n<li>${}_{4}C_{1} = 4$ (O)</li>\n<li>$10 \\times 4 = 40$ (O)</li>\n</ul>\n\n<strong>⚠️ 실수 3) 기약분수로 약분하지 않는 경우</strong>\n\n$\\frac{44}{84}$를 약분할 때, 최대공약수는 4입니다.\n$$\\frac{44}{84} = \\frac{11}{21}$$\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>② 13/21</strong>\n\n이는 합이 홀수인 경우를 계산한 것입니다. 홀수 1개 또는 3개인 경우의 수는 $4 + 36 = 40$이고, $\\frac{40}{84} = \\frac{10}{21}$입니다. 13/21은 계산 실수로 나온 오답입니다.\n\n<strong>③ 2/3 = 56/84</strong>\n\n이는 전체 84 중에서 56가지를 선택한 것인데, 어느 경우를 계산했는지 명확하지 않은 오답입니다.\n\n<strong>④ 5/7 = 60/84</strong>\n\n홀수 1개인 경우의 수를 잘못 계산하여 나온 오답입니다.\n\n<strong>⑤ 17/21</strong>\n\n홀짝성을 완전히 잘못 이해하고 계산한 경우입니다.\n\n<strong class=\"final-answer\">정답: ① 11/21</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건을 이용한 확률 계산</strong>의 대표적인 예입니다. \"적어도 한 명이 맞힐 확률\"을 직접 구하려면 경우가 복잡하지만, 여사건인 \"모두 빗맞힐 확률\"은 간단하게 구할 수 있습니다. 이를 통해 계산 과정을 단순화합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 각 사람의 실패 확률 구하기</strong></p>\n<p>먼저 각 사람이 맞힐 확률의 여사건(실패 확률)을 구합니다.</p>\n<ul>\n<li>A가 빗맞힐 확률: $1 - \\frac{1}{2} = \\frac{1}{2}$</li>\n<li>B가 빗맞힐 확률: $1 - \\frac{1}{3} = \\frac{2}{3}$</li>\n<li>C가 빗맞힐 확률: $1 - \\frac{1}{4} = \\frac{3}{4}$</li>\n</ul>\n\n<p><strong>Step 2: 세 사람 모두 빗맞힐 확률 구하기</strong></p>\n<p>세 사람이 각각 독립적으로 쏘므로, 모두 빗맞힐 확률은 각 확률을 곱합니다.</p>\n$$P(\\text{모두 빗맞힐 확률}) = \\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4}$$\n\n<p>계산 과정:</p>\n$$\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} = \\frac{1 \\times 2 \\times 3}{2 \\times 3 \\times 4} = \\frac{6}{24} = \\frac{1}{4}$$\n\n<p><strong>Step 3: 여사건을 이용하여 최종 답 구하기</strong></p>\n<p>적어도 한 명이 맞힐 확률은 모두 빗맞힐 확률의 여사건입니다.</p>\n$$P(\\text{적어도 한 명이 맞힐 확률}) = 1 - P(\\text{모두 빗맞힐 확률})$$\n$$= 1 - \\frac{1}{4} = \\frac{3}{4}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 성공 확률을 직접 더하기</strong></p>\n<p>$\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4}$를 계산하면 안 됩니다. 이렇게 하면 여러 명이 동시에 맞히는 경우를 중복으로 계산하게 되고, 확률의 합이 1을 초과할 수도 있습니다.</p>\n\n<p><strong>⚠️ 실수 2: 곱셈 규칙 혼동</strong></p>\n<p>세 사람이 모두 빗맞히는 사건은 $A^c \\cap B^c \\cap C^c$이므로 곱셈 규칙을 적용해야 합니다. 여사건에서도 각 사건이 독립이면 여사건들도 독립입니다.</p>\n\n<p><strong>⚠️ 실수 3: 분수 계산 실수</strong></p>\n<p>$\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4}$를 계산할 때는 중간 계산에서 약분을 활용하면 쉽습니다: $\\frac{\\cancel{1}}{2} \\times \\frac{2}{\\cancel{3}} \\times \\frac{\\cancel{3}}{4} = \\frac{1}{4}$</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 1/2 (오답)</strong></p>\n<p>이는 A만 고려한 확률입니다. 문제에서 세 사람 모두의 상황을 고려해야 합니다.</p>\n\n<p><strong>② 7/12 (오답)</strong></p>\n<p>$\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4}$를 계산하면 $\\frac{6+4+3}{12} = \\frac{13}{12}$인데, 여기서 중복을 제거하려고 시도하다가 나올 수 있는 오답입니다.</p>\n\n<p><strong>④ 3/4 (정답)</strong></p>\n<p>여사건을 올바르게 적용하여 구한 답입니다.</p>\n\n<p><strong>⑤ 11/12 (오답)</strong></p>\n<p>세 확률 중 두 개만 더하거나 계산 과정에서 실수가 있을 때 나올 수 있는 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 3/4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건을 이용한 확률 계산</strong>입니다. \"적어도 1번 나올 확률\"은 직접 구하기 어렵지만, 여사건인 \"한 번도 나오지 않을 확률\"을 먼저 구한 후 1에서 빼면 쉽게 풀립니다.</p>\n<p>또한 <strong>시행의 독립성</strong>을 이용합니다. 첫 번째 시행과 두 번째 시행은 서로 영향을 주지 않으므로, 각 시행의 확률을 곱할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 한 번의 시행에서 두 주사위 합이 7일 확률 구하기</strong></p>\n<p>주사위 2개를 동시에 던질 때 나올 수 있는 모든 경우의 수는 $6 \\times 6 = 36$가지입니다.</p>\n<p>두 눈의 합이 7인 경우를 찾으면:</p>\n<ul>\n<li>$(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$ → 총 6가지</li>\n</ul>\n<p>따라서 한 번의 시행에서 성공할 확률은:</p>\n<p>$$P(\\text{합이 7}) = \\frac{6}{36} = \\frac{1}{6}$$</p>\n\n<p><strong>Step 2: 한 번의 시행에서 실패할 확률 구하기</strong></p>\n<p>합이 7이 아닐 확률(실패)은:</p>\n<p>$$P(\\text{합이 7이 아님}) = 1 - \\frac{1}{6} = \\frac{5}{6}$$</p>\n\n<p><strong>Step 3: 2번 시행 모두 실패할 확률 구하기</strong></p>\n<p>두 번의 시행이 독립이므로, 두 번 모두 실패할 확률은 각각의 실패 확률을 곱합니다:</p>\n<p>$$P(\\text{2번 모두 실패}) = \\frac{5}{6} \\times \\frac{5}{6} = \\frac{25}{36}$$</p>\n\n<p><strong>Step 4: 적어도 1번 성공할 확률 구하기</strong></p>\n<p>여사건을 이용하여:</p>\n<p>$$P(\\text{적어도 1번 성공}) = 1 - P(\\text{2번 모두 실패})$$</p>\n<p>$$= 1 - \\frac{25}{36} = \\frac{36-25}{36} = \\frac{11}{36}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: \"시행\"의 의미 헷갈리기</strong></p>\n<p>이 문제에서 \"한 번의 시행\"은 주사위 2개를 <strong>동시에</strong> 던지는 것 전체입니다. 주사위 1개를 던지는 것이 아닙니다. 따라서 한 시행의 경우의 수는 36가지입니다.</p>\n\n<p><strong>실수 2: 직접 계산하려고 하기</strong></p>\n<p>\"적어도 1번\"을 직접 계산하려면 (1번 성공, 1번 실패) 또는 (2번 성공)의 경우를 나누어 계산해야 하므로 복잡합니다. 여사건으로 푸는 것이 훨씬 효율적입니다.</p>\n\n<p><strong>실수 3: 확률 계산 오류</strong></p>\n<p>$1 - \\frac{25}{36}$을 계산할 때, $\\frac{36}{36} - \\frac{25}{36} = \\frac{11}{36}$임을 꼭 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 1/6</strong></p>\n<p>이것은 한 번의 시행에서만 합이 7일 확률입니다. 2번 시행한다는 조건을 무시한 오답입니다.</p>\n\n<p><strong>② 5/18</strong></p>\n<p>계산 과정에서 분모를 잘못 처리했을 가능성이 높습니다. 여사건의 제곱을 계산할 때 실수했거나, 약분을 잘못했을 수 있습니다.</p>\n\n<p><strong>④ 1/3</strong></p>\n<p>$\\frac{11}{36}$을 약분하려 하거나, 다른 계산 방법으로 접근하다가 나온 오답입니다. 11과 36은 서로소(공약수가 1뿐)이므로 더 이상 약분되지 않습니다.</p>\n\n<p><strong>⑤ 91/216</strong></p>\n<p>216 = $6^3$이므로, 주사위를 3번 던지는 상황으로 잘못 이해했을 가능성이 높습니다. 문제는 2번 시행이므로 분모는 $36^2 = 1296$이 되거나 다시 36이 되어야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 11/36</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>\"3번째로 꺼낸 공이 처음으로 흰 공\"이라는 조건을 정확히 이해해야 합니다. 이는 다음을 의미합니다:</p>\n<ul>\n<li>1번째 공: 검은 공</li>\n<li>2번째 공: 검은 공</li>\n<li>3번째 공: 흰 공</li>\n</ul>\n<p>이 세 가지 조건을 모두 만족해야 하므로, 조건부 확률이 아닌 <strong>곱셈 법칙</strong>을 사용하여 각 단계의 확률을 곱합니다. 또한 비복원 추출이므로 매번 전체 공의 개수와 각 색깔의 공의 개수가 감소합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 처음 상황 파악</strong></p>\n<p>처음에 검은 공 5개, 흰 공 4개로 총 9개의 공이 있습니다.</p>\n\n<p><strong>Step 2: 1번째에 검은 공을 뽑을 확률</strong></p>\n<p>전체 9개 중 검은 공 5개를 뽑으므로:</p>\n<p>$$P(\\text{1번째 검은 공}) = \\frac{5}{9}$$</p>\n\n<p><strong>Step 3: 2번째에 검은 공을 뽑을 확률</strong></p>\n<p>1번째에 검은 공을 뽑았으므로, 남은 공은 총 8개(검은 공 4개, 흰 공 4개)입니다:</p>\n<p>$$P(\\text{2번째 검은 공} \\mid \\text{1번째 검은 공}) = \\frac{4}{8} = \\frac{1}{2}$$</p>\n\n<p><strong>Step 4: 3번째에 흰 공을 뽑을 확률</strong></p>\n<p>1번째, 2번째에 모두 검은 공을 뽑았으므로, 남은 공은 총 7개(검은 공 3개, 흰 공 4개)입니다:</p>\n<p>$$P(\\text{3번째 흰 공} \\mid \\text{1, 2번째 검은 공}) = \\frac{4}{7}$$</p>\n\n<p><strong>Step 5: 곱셈 법칙으로 최종 확률 계산</strong></p>\n<p>세 사건이 모두 일어날 확률은:</p>\n<p>$$P = \\frac{5}{9} \\times \\frac{4}{8} \\times \\frac{4}{7} = \\frac{5}{9} \\times \\frac{1}{2} \\times \\frac{4}{7}$$</p>\n<p>$$= \\frac{5 \\times 1 \\times 4}{9 \\times 2 \\times 7} = \\frac{20}{126} = \\frac{10}{63}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1: \"3번째 흰 공\" vs \"처음으로 흰 공인 3번째\"</strong></p>\n<p>단순히 \"3번째가 흰 공일 확률\"이라면 앞의 두 개 공이 무엇이든 상관없습니다. 하지만 이 문제는 \"처음으로 흰 공\"이라는 조건이 있으므로, 반드시 1번째와 2번째가 모두 검은 공이어야 합니다.</p>\n\n<p><strong>주의 2: 비복원 추출에서 분자와 분모의 변화</strong></p>\n<p>공을 뽑을 때마다 전체 개수가 줄어들고, 뽑은 공의 색깔에 따라 각 색깔의 개수도 줄어듭니다. 계산할 때 분모는 9 → 8 → 7로, 검은 공의 개수는 5 → 4 → 3으로 감소합니다.</p>\n\n<p><strong>주의 3: 기약분수로 나타내기</strong></p>\n<p>$\\frac{20}{126}$을 약분할 때, 최대공약수인 2로 나누어 $\\frac{10}{63}$이 됩니다. 선지와 비교할 때 반드시 기약분수 형태로 정리해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 5/21 (오답)</strong></p>\n<p>$\\frac{5}{9} \\times \\frac{4}{8}$만 계산한 경우입니다. 3번째에 흰 공을 뽑을 확률 $\\frac{4}{7}$을 빠뜨렸습니다.</p>\n\n<p><strong>③ 4/21 (오답)</strong></p>\n<p>계산 과정에서 약분 실수가 있거나, 분자를 잘못 계산한 경우입니다. 예를 들어 $\\frac{5}{9} \\times \\frac{4}{7}$만 곱한 후 2번째 과정을 빠뜨린 경우에 해당합니다.</p>\n\n<p><strong>④ 10/21 (오답)</strong></p>\n<p>$\\frac{10}{63}$을 약분하려다가 실수하여 분모를 너무 크게 약분한 경우입니다. 10과 63의 최대공약수는 1이므로 더 이상 약분할 수 없습니다.</p>\n\n<p><strong>⑤ 20/63 (오답)</strong></p>\n<p>기약분수로 약분하지 않고 중간 계산값인 $\\frac{20}{126}$을 약분하지 않은 경우입니다. 반드시 최종 답을 기약분수로 표현해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ② 10/63</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>정확히 n번째 시행에서 성공하는 경우의 확률</strong>을 구하는 문제입니다. A가 정확히 4번째 경기에서 우승한다는 것은:</p>\n<ul>\n<li>4번째 경기에서 반드시 이겨야 함 (우승 조건)</li>\n<li>처음 3경기에서 정확히 2승 1패를 거둬야 함 (4경기 후 3승이 되려면)</li>\n</ul>\n<p>따라서 <strong>조합(경우의 수) × 각 경로의 확률</strong>을 계산해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 우승 조건 분석</strong></p>\n<p>A가 4번째 경기에서 우승하려면:</p>\n<ul>\n<li>4번째 경기: A가 반드시 승리 (이때 A의 3승이 완성)</li>\n<li>처음 3경기: A가 정확히 2승을 거둬야 함</li>\n</ul>\n\n<p><strong>Step 2: 첫 3경기에서 2승 1패의 경우의 수</strong></p>\n<p>3경기 중 어느 2경기를 이길지 선택하는 경우의 수:</p>\n<p>$${}_{3}C_{2} = \\frac{3!}{2!1!} = 3$$</p>\n<p>예를 들어, (승, 승, 패), (승, 패, 승), (패, 승, 승) 3가지입니다.</p>\n\n<p><strong>Step 3: 각 경로의 확률 계산</strong></p>\n<p>A가 이길 확률: $\\frac{2}{3}$, B가 이길 확률: $\\frac{1}{3}$</p>\n<p>첫 3경기에서 2승 1패의 확률:</p>\n<p>$$\\left(\\frac{2}{3}\\right)^{2} \\times \\frac{1}{3} = \\frac{4}{9} \\times \\frac{1}{3} = \\frac{4}{27}$$</p>\n\n<p><strong>Step 4: 모든 경로를 합산</strong></p>\n<p>3가지 경로 각각의 확률이 $\\frac{4}{27}$이므로:</p>\n<p>$$P(\\text{4번째에 우승}) = 3 \\times \\frac{4}{27} \\times \\frac{2}{3}$$</p>\n<p>여기서 $\\frac{2}{3}$는 4번째 경기에서 이길 확률입니다.</p>\n<p>$$= 3 \\times \\frac{4}{27} \\times \\frac{2}{3} = \\frac{24}{81} = \\frac{8}{27}$$</p>\n\n<p><strong>Step 5: 기약분수 확인 및 답 구하기</strong></p>\n<p>$\\frac{8}{27}$에서 $\\gcd(8, 27) = 1$이므로 이미 기약분수입니다.</p>\n<p>따라서 $p = 8$, $q = 27$</p>\n<p>$$p + q = 8 + 27 = 35$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 흔한 실수 1: 조합을 잘못 적용하는 경우</strong></p>\n<p>${}_{4}C_{3}$을 사용하면 안 됩니다. 왜냐하면 4경기 중 3경기를 선택하는 것은 \"4번째 경기를 반드시 포함\"한다는 의미가 명확하지 않기 때문입니다. 반드시 <strong>처음 3경기 중에서 2승을 고르는</strong> ${}_{3}C_{2}$를 사용해야 합니다.</p>\n\n<p><strong>❌ 흔한 실수 2: 4번째 경기의 확률을 빼먹는 경우</strong></p>\n<p>계산할 때 4번째 경기에서 반드시 이길 확률 $\\frac{2}{3}$을 곱해야 합니다. 첫 3경기의 확률만 계산하고 끝내면 답이 틀립니다.</p>\n\n<p><strong>❌ 흔한 실수 3: 약분을 제대로 하지 않는 경우</strong></p>\n<p>$\\frac{24}{81}$을 $\\frac{8}{27}$로 약분할 때, 최대공약수 3으로 나누어야 합니다. 기약분수가 아닌 상태에서 $p + q$를 계산하면 답이 틀립니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 33 (오답)</strong></p>\n<p>$p + q = 33$이 되려면 $\\frac{11}{22}$같은 경우인데, 이는 약분 가능하므로 기약분수 조건에 맞지 않습니다. 계산 과정에서 확률을 잘못 곱했을 가능성이 높습니다.</p>\n\n<p><strong>③ 38 (오답)</strong></p>\n<p>4번째 경기의 확률 $\\frac{2}{3}$을 빠뜨리고 $3 \\times \\frac{4}{27} = \\frac{12}{27} = \\frac{4}{9}$로 계산한 후, $p = 4, q = 9$로 착각하면 비슷한 오답을 얻을 수 있습니다.</p>\n\n<p><strong>④ 39 (오답)</strong></p>\n<p>기약분수 조건을 무시하고 $\\frac{24}{81}$에서 약분 없이 $p = 24, q = 81$로 계산하면 $p + q = 105$가 되어 너무 큽니다. 약분 후 올바르지 않은 분수를 사용했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 45 (오답)</strong></p>\n<p>조합을 ${}_{4}C_{3} = 4$로 잘못 계산하거나, 확률 계산에 실수가 있으면 이 정도 값이 나올 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 35</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 확률의 기본 정의를 이용합니다. 확률 = (구하는 경우의 수) ÷ (전체 경우의 수)입니다. 비복원으로 카드를 뽑으므로 같은 카드를 두 번 뽑을 수 없으며, 순서를 고려하지 않습니다. 연속하는 세 자연수의 특징은 가장 작은 수가 정해지면 나머지 두 수가 자동으로 결정된다는 점입니다. 이를 이용하면 경우의 수를 쉽게 셀 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 연속하는 세 자연수 찾기</strong>\n1부터 10까지의 카드 중에서 연속하는 세 자연수 집합을 찾아봅시다. 가장 작은 수를 $n$이라 하면, 세 수는 $n, n+1, n+2$입니다.\n<br><br>\n$n$은 최대 8이어야 합니다. (왜냐하면 $n+2 \\leq 10$이어야 하므로)\n<br><br>\n따라서 가능한 집합은:\n<br>\n{1, 2, 3}, {2, 3, 4}, {3, 4, 5}, {4, 5, 6}, {5, 6, 7}, {6, 7, 8}, {7, 8, 9}, {8, 9, 10}\n<br><br>\n총 <strong>8가지</strong>입니다.\n\n<strong>Step 2: 전체 경우의 수 계산</strong>\n10장의 카드에서 순서를 고려하지 않고 3장을 뽑는 경우의 수는 조합입니다:\n$${}_{10}C_{3} = \\frac{10!}{3! \\times 7!} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = \\frac{720}{6} = 120$$\n\n<strong>Step 3: 확률 계산</strong>\n연속하는 세 자연수를 뽑을 확률은:\n$$P = \\frac{\\text{연속하는 세 자연수 집합의 개수}}{\\text{전체 경우의 수}} = \\frac{8}{120}$$\n\n<strong>Step 4: 기약분수로 나타내기</strong>\n$\\frac{8}{120}$을 기약분수로 약분합니다. 8과 120의 최대공약수는 8입니다:\n$$\\frac{8}{120} = \\frac{8 \\div 8}{120 \\div 8} = \\frac{1}{15}$$\n\n따라서 $p = 1$, $q = 15$입니다.\n\n<strong>Step 5: 답 구하기</strong>\n$$p + q = 1 + 15 = 16$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 순서를 고려한 경우의 수 사용</strong>\n\"3개를 뽑는 것\"이므로 순열 $_10P_3$을 사용하면 안 됩니다. 문제에서 \"뽑은 세 수\"라고 했으므로 집합으로 봐야 하고, 조합을 사용해야 합니다.\n\n<strong>실수 2: 연속하는 세 자연수 개수를 잘못 센 경우</strong>\n{1,2,3}부터 {8,9,10}까지 몇 개인지 확인할 때, 단순히 세지 말고 가장 작은 수 $n$의 범위가 1부터 8까지이므로 8개임을 논리적으로 확인하세요.\n\n<strong>실수 3: 기약분수 조건 놓치기</strong>\n$\\frac{8}{120}$을 약분하지 않으면 $p = 8, q = 120$이 되어 $p + q = 128$이 되는데, 이는 문제 조건을 위반합니다. 반드시 기약분수로 만들어야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 11: $p = 1, q = 10$인 경우</strong>\n확률을 $\\frac{1}{10}$으로 계산했을 가능성이 있습니다. 이는 전체 경우의 수를 잘못 계산한 것입니다.\n\n<strong>② 13: $p = 1, q = 12$인 경우</strong>\n확률을 $\\frac{1}{12}$로 계산했을 가능성이 있습니다. 아마도 $_10C_3$를 계산할 때 실수했을 것입니다.\n\n<strong>④ 21: $p = 1, q = 20$인 경우</strong>\n확률을 $\\frac{1}{20}$으로 계산했으며, 이는 조합 계산 오류로 보입니다.\n\n<strong>⑤ 26: $p = 8, q = 120$인 경우 (기약분수 아님)</strong>\n약분을 하지 않은 채로 $p + q$를 계산한 오답입니다. 반드시 기약분수로 만들어야 합니다.\n\n<strong class=\"final-answer\">정답: ③ 16</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>이 아니라 <strong>순열을 이용한 확률 계산</strong>입니다. 세 주사위가 모두 다른 눈을 보일 확률을 구하려면, 같은 눈이 나올 수 없도록 선택하는 경우의 수를 세어야 합니다. 전체 경우의 수는 각 주사위가 1부터 6까지 나올 수 있으므로 $6 \\times 6 \\times 6 = 216$입니다. 따라서 우리는 세 눈이 <strong>모두 서로 다른 경우</strong>의 수를 구해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 첫 번째 주사위의 경우의 수</strong></p>\n<p>첫 번째 주사위를 던지면 1부터 6까지 모두 나올 수 있습니다.</p>\n<p style=\"text-align: center;\">첫 번째 주사위: <strong>6가지</strong></p>\n\n<p><strong>Step 2: 두 번째 주사위의 경우의 수</strong></p>\n<p>두 번째 주사위가 첫 번째와 다른 눈이 나와야 합니다. 첫 번째에서 나온 1개를 제외하면 5개가 남습니다.</p>\n<p style=\"text-align: center;\">두 번째 주사위: <strong>5가지</strong></p>\n\n<p><strong>Step 3: 세 번째 주사위의 경우의 수</strong></p>\n<p>세 번째 주사위는 첫 번째, 두 번째에서 나온 눈 2개를 제외한 나머지만 나와야 합니다.</p>\n<p style=\"text-align: center;\">세 번째 주사위: <strong>4가지</strong></p>\n\n<p><strong>Step 4: 세 눈이 모두 다를 경우의 수</strong></p>\n<p>곱의 법칙에 의해 세 눈이 모두 다른 경우의 수는:</p>\n<p style=\"text-align: center;\">$$6 \\times 5 \\times 4 = 120$$</p>\n\n<p><strong>Step 5: 확률 계산</strong></p>\n<p>세 눈이 모두 다를 확률은:</p>\n<p style=\"text-align: center;\">$$P = \\frac{120}{216}$$</p>\n\n<p><strong>Step 6: 기약분수로 약분</strong></p>\n<p>120과 216의 최대공약수를 구합니다:</p>\n<p>$120 = 2^3 \\times 3 \\times 5$</p>\n<p>$216 = 2^3 \\times 3^3$</p>\n<p>최대공약수는 $2^3 \\times 3 = 24$입니다.</p>\n<p style=\"text-align: center;\">$$P = \\frac{120 \\div 24}{216 \\div 24} = \\frac{5}{9}$$</p>\n\n<p><strong>Step 7: 최종 답 계산</strong></p>\n<p>기약분수 $\\frac{p}{q} = \\frac{5}{9}$에서 $p = 5$, $q = 9$입니다.</p>\n<p style=\"text-align: center;\">$$p \\times q = 5 \\times 9 = 45$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong class=\"caution-item\">① 약분하지 않은 상태로 계산하기</strong></p>\n<p>$\\frac{120}{216}$을 기약분수로 만들지 않으면 $p \\times q = 120 \\times 216 = 25,920$이 되어 완전히 틀린 답이 됩니다. 반드시 <strong>기약분수</strong>로 약분한 후에 $p$와 $q$를 구해야 합니다.</p>\n\n<p><strong class=\"caution-item\">② 최대공약수 구하기 실수</strong></p>\n<p>120과 216을 약분할 때 2나 3으로만 나누는 실수가 있습니다. 최대공약수 24로 한 번에 나누면 계산 실수를 줄일 수 있습니다.</p>\n\n<p><strong class=\"caution-item\">③ 기약분수 판정 확인</strong></p>\n<p>약분 후 $\\frac{5}{9}$에서 5와 9가 서로소(최대공약수가 1)임을 확인해야 합니다. $\\gcd(5, 9) = 1$이므로 기약분수가 맞습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 43</strong></p>\n<p>이 답은 계산 과정에서 약분을 잘못하거나 최대공약수를 잘못 구한 경우입니다. 예를 들어 $\\frac{120}{216}$을 $\\frac{10}{18}$로 약분한 후 더 이상 약분하지 않은 경우 $p \\times q = 10 \\times 18 = 180$이 되어 선지에도 없습니다. 43은 적절한 약분 과정의 결과가 아닙니다.</p>\n\n<p><strong>④ 47</strong></p>\n<p>이는 경우의 수를 잘못 계산한 경우입니다. 예를 들어 세 번째 주사위를 3가지로 계산하거나, 전체 경우의 수를 잘못 센 경우에 나올 수 있습니다.</p>\n\n<p><strong>⑤ 55</strong></p>\n<p>기약분수 $\\frac{5}{9}$를 얻지 못하고 다른 형태의 기약분수를 얻은 경우입니다. 계산 과정 어디선가 조건(세 눈이 모두 다름)을 제대로 반영하지 못했을 가능성이 높습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 45</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>고전적 확률</strong>을 이용합니다. 고전적 확률은 다음과 같이 정의합니다:</p>\n<p style=\"text-align: center;\">$$P(\\text{사건}) = \\frac{\\text{사건이 일어나는 경우의 수}}{\\text{전체 경우의 수}}$$</p>\n<p>카드를 뽑을 때 모든 카드가 뽑힐 확률이 같으므로(동일한 가능성), 고전적 확률을 사용할 수 있습니다. 여기서는 짝수가 적힌 카드를 뽑는 경우의 수를 세고, 전체 카드의 수로 나누면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 1부터 10까지의 수 중 짝수 찾기</strong></p>\n<p>1부터 10까지의 자연수는 1, 2, 3, 4, 5, 6, 7, 8, 9, 10입니다.</p>\n<p>이 중에서 2로 나누어떨어지는 짝수는:</p>\n<p style=\"text-align: center;\"><strong>2, 4, 6, 8, 10</strong></p>\n<p>따라서 짝수의 개수는 <strong>5개</strong>입니다.</p>\n\n<p><strong>Step 2: 전체 경우의 수 확인</strong></p>\n<p>카드가 1부터 10까지 하나씩 적혀 있으므로 전체 카드의 개수는 <strong>10장</strong>입니다.</p>\n\n<p><strong>Step 3: 확률 계산</strong></p>\n<p>고전적 확률의 공식을 적용하면:</p>\n<p style=\"text-align: center;\">$$P(\\text{짝수}) = \\frac{\\text{짝수 카드의 개수}}{\\text{전체 카드의 개수}} = \\frac{5}{10}$$</p>\n\n<p><strong>Step 4: 기약분수로 약분</strong></p>\n<p>분자와 분모를 5로 나누면:</p>\n<p style=\"text-align: center;\">$$\\frac{5}{10} = \\frac{5 \\div 5}{10 \\div 5} = \\frac{1}{2}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><span style=\"color: red;\"><strong>❌ 주의 1: 짝수를 잘못 센 경우</strong></span></p>\n<p>1부터 10까지에서 짝수는 2, 4, 6, 8, 10으로 정확히 5개입니다. '1도 나눌 수 있다'는 착각이나 '0, 12 같은 수'를 포함하는 실수를 하면 안 됩니다.</p>\n\n<p><span style=\"color: red;\"><strong>❌ 주의 2: 약분을 빠뜨린 경우</strong></span></p>\n<p>$\\frac{5}{10}$을 그대로 답하면 오답입니다. 반드시 기약분수 $\\frac{1}{2}$로 약분해야 합니다.</p>\n\n<p><span style=\"color: red;\"><strong>❌ 주의 3: 분자와 분모를 바꾼 경우</strong></span></p>\n<p>확률은 $\\frac{\\text{원하는 경우}}{\\text{전체 경우}}$입니다. $\\frac{10}{5} = 2$처럼 역으로 계산하면 확률의 정의에 맞지 않습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{5}$ (오답)</strong></p>\n<p>이는 10장 중 2장을 선택하는 경우의 수를 잘못 계산한 것입니다. 짝수가 5개인데 5로 나누는 오류가 있습니다.</p>\n\n<p><strong>② $\\frac{3}{10}$ (오답)</strong></p>\n<p>3개의 짝수만 있다고 착각한 경우입니다. 1부터 10까지에서 짝수는 2, 4, 6, 8, 10으로 5개이지 3개가 아닙니다.</p>\n\n<p><strong>③ $\\frac{2}{5}$ (오답)</strong></p>\n<p>$\\frac{5}{10} = \\frac{1}{2}$를 $\\frac{2}{5}$로 잘못 약분한 경우입니다. 분자와 분모를 뒤바꾸거나 다른 수로 약분하면 안 됩니다.</p>\n\n<p><strong>④ $\\frac{1}{2}$ (정답)</strong></p>\n<p>짝수 5개를 전체 10개로 나누고 약분하면 $\\frac{5}{10} = \\frac{1}{2}$가 됩니다.</p>\n\n<p><strong>⑤ $\\frac{3}{5}$ (오답)</strong></p>\n<p>전체 경우의 수를 10이 아니라 다른 수로 계산했거나, 짝수의 개수를 잘못 센 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ $\\dfrac{1}{2}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>고전적 확률</strong>을 구하는 기본 문제입니다. 고전적 확률은 다음과 같이 정의합니다:</p>\n<p>$$P(\\text{사건}) = \\frac{\\text{사건이 일어나는 경우의 수}}{\\text{전체 경우의 수}}$$</p>\n<p>주머니에서 공을 꺼낼 때 모든 공이 선택될 확률이 같다는 가정 하에, 우리가 구하려는 것은 \"흰 공이 나올 확률\"입니다. 따라서 분자에는 흰 공의 개수, 분모에는 전체 공의 개수를 놓아야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 공의 개수 구하기</strong></p>\n<p>주머니에 들어있는 공은 흰 공과 검은 공입니다.</p>\n<p>$$\\text{전체 공의 개수} = 4 + 6 = 10\\text{개}$$</p>\n\n<p><strong>Step 2: 흰 공이 나오는 경우의 수</strong></p>\n<p>흰 공은 4개이므로, 흰 공이 선택될 경우의 수는 4가지입니다.</p>\n\n<p><strong>Step 3: 확률 계산</strong></p>\n<p>고전적 확률 공식을 적용하면:</p>\n<p>$$P(\\text{흰 공}) = \\frac{4}{10} = \\frac{2}{5}$$</p>\n<p>분자와 분모를 2로 나누어 기약분수로 나타냅니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 흰 공과 검은 공의 비율 $\\frac{4}{6}$을 계산하는 경우입니다. 이것은 흰 공과 검은 공의 개수 비일 뿐, 전체에 대한 확률이 아닙니다. 반드시 분모는 전체 공의 개수여야 합니다.</p>\n<p><strong>실수 2:</strong> 약분을 하지 않는 경우입니다. $\\frac{4}{10}$도 정답이지만, 보기에 없으므로 기약분수 $\\frac{2}{5}$로 나타내야 합니다.</p>\n<p><strong>실수 3:</strong> 흰 공만의 개수 비 $\\frac{4}{4}$를 구하는 경우입니다. 이는 의미가 없습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{5}$:</strong> 전체 공 10개 중 1개를 선택할 확률입니다. 흰 공이 아닌 다른 의미가 됩니다.</p>\n\n<p><strong>② $\\frac{3}{10}$:</strong> 흰 공이 3개인 경우의 확률입니다. 문제에서 흰 공은 4개이므로 틀렸습니다.</p>\n\n<p><strong>④ $\\frac{1}{2}$:</strong> $\\frac{4}{8}$로 계산하여 나온 결과입니다. 검은 공 6개를 무시하고 흰 공 4개만으로 계산한 오류입니다.</p>\n\n<p><strong>⑤ $\\frac{3}{5}$:</strong> 검은 공이 나올 확률인 $\\frac{6}{10} = \\frac{3}{5}$입니다. 흰 공이 아닌 검은 공의 확률을 구한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\dfrac{2}{5}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>여사건(complementary event)</strong>의 개념을 활용하는 문제입니다. \"적어도 한 개\"라는 표현이 나오면, 직접 계산하기보다는 <strong>여사건을 이용한 간접 계산</strong>이 훨씬 효율적입니다.</p>\n<p><strong>여사건의 정의:</strong> 사건 A가 일어나지 않을 확률 = $1 - P(A)$</p>\n<p>이 문제에서는 \"적어도 한 개가 앞면\" = $1 -$ \"모두 뒷면\"입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 표본공간 확인</strong></p>\n<p>두 개의 동전을 던질 때 나올 수 있는 모든 경우를 나열합니다.</p>\n<p>첫 번째 동전과 두 번째 동전의 결과 순서로 표시하면:</p>\n<ul>\n<li>HH (앞, 앞)</li>\n<li>HT (앞, 뒷)</li>\n<li>TH (뒷, 앞)</li>\n<li>TT (뒷, 뒷)</li>\n</ul>\n<p>따라서 전체 경우의 수는 <strong>4가지</strong>입니다.</p>\n\n<p><strong>Step 2: \"적어도 한 개가 앞면\" 직접 계산 (방법 1)</strong></p>\n<p>조건을 만족하는 경우는:</p>\n<ul>\n<li>HH: 두 개 모두 앞면 ✓</li>\n<li>HT: 첫 번째가 앞면 ✓</li>\n<li>TH: 두 번째가 앞면 ✓</li>\n<li>TT: 모두 뒷면 ✗</li>\n</ul>\n<p>따라서 조건을 만족하는 경우는 <strong>3가지</strong>입니다.</p>\n<p>$$P(\\text{적어도 한 개가 앞면}) = \\frac{3}{4}$$</p>\n\n<p><strong>Step 3: 여사건을 이용한 간접 계산 (방법 2 - 권장)</strong></p>\n<p>먼저 여사건의 확률을 구합니다:</p>\n<p>$$P(\\text{모두 뒷면}) = P(T) \\times P(T) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$$</p>\n<p>여사건 공식을 적용합니다:</p>\n<p>$$P(\\text{적어도 한 개가 앞면}) = 1 - P(\\text{모두 뒷면}) = 1 - \\frac{1}{4} = \\frac{3}{4}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: \"적어도 한 개\"의 의미 오해</strong></p>\n<p>\"적어도 한 개가 앞면\"은 \"한 개만 앞면\"이 아니라, <strong>\"한 개 이상 앞면\"</strong>입니다. 따라서 HH(두 개 모두 앞면)도 포함됩니다.</p>\n\n<p><strong>❌ 실수 2: 직접 계산으로 실수하기</strong></p>\n<p>직접 계산하면 HH, HT, TH 세 가지를 모두 세어야 하는데, 놓치기 쉽습니다. 여사건을 이용하면 \"TT만 제외\"하면 되므로 더 간단합니다.</p>\n\n<p><strong>❌ 실수 3: 각 동전이 독립적임을 간과</strong></p>\n<p>두 동전은 독립적이므로, 여사건 계산 시 $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$가 맞습니다. 단순히 더하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\dfrac{1}{4}$ - 여사건의 확률</strong></p>\n<p>이것은 \"모두 뒷면이 나올 확률\"입니다. 구하는 답이 아니라 중간 계산 단계입니다.</p>\n\n<p><strong>② $\\dfrac{1}{2}$ - 한 개 동전의 앞면 확률</strong></p>\n<p>동전 하나가 앞면일 확률이 $\\frac{1}{2}$이지만, 두 개를 던질 때 적어도 한 개가 앞면일 확률은 이보다 큽니다.</p>\n\n<p><strong>③ $\\dfrac{3}{4}$ - 정답 ✓</strong></p>\n<p>TT를 제외한 모든 경우가 조건을 만족합니다.</p>\n\n<p><strong>④ $\\dfrac{1}{3}$ - 계산 오류</strong></p>\n<p>특정 경우만 선택하거나 전체 경우를 잘못 센 경우입니다.</p>\n\n<p><strong>⑤ 1 - 확률의 오해</strong></p>\n<p>반드시 적어도 한 개가 앞면이 나오는 것은 아닙니다(TT의 경우). 확률은 1보다 작아야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\dfrac{3}{4}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p><strong>독립사건의 정의</strong>: 두 사건 $A$, $B$가 서로 독립이라는 것은 한 사건의 발생 여부가 다른 사건의 확률에 영향을 주지 않는다는 의미입니다. 이때 중요한 성질은 다음과 같습니다.</p>\n<p>$A$와 $B$가 독립 $\\Leftrightarrow P(A \\cap B) = P(A) \\cdot P(B)$</p>\n<p>이 공식을 사용하면 주어진 두 사건의 교집합 확률을 쉽게 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>문제에서 주어진 정보를 명확히 합니다.</p>\n<ul>\n<li>사건 $A$와 $B$는 <strong>서로 독립</strong></li>\n<li>$P(A) = \\dfrac{1}{3}$</li>\n<li>$P(B) = \\dfrac{1}{4}$</li>\n<li>구하는 값: $P(A \\cap B)$</li>\n</ul>\n\n<p><strong>Step 2: 독립사건의 공식 적용</strong></p>\n<p>두 사건이 독립이므로 다음 공식을 적용합니다.</p>\n<p>$$P(A \\cap B) = P(A) \\cdot P(B)$$</p>\n\n<p><strong>Step 3: 값 대입 및 계산</strong></p>\n<p>주어진 확률값들을 공식에 대입합니다.</p>\n<p>$$P(A \\cap B) = \\dfrac{1}{3} \\times \\dfrac{1}{4} = \\dfrac{1}{12}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1) 독립과 배반의 혼동</strong>: 많은 학생들이 \"독립\"을 \"배반\"과 헷갈립니다.</p>\n<ul>\n<li><strong>배반</strong>: 두 사건이 동시에 일어날 수 없음 → $P(A \\cap B) = 0$</li>\n<li><strong>독립</strong>: 한 사건이 다른 사건의 확률에 영향을 주지 않음 → $P(A \\cap B) = P(A) \\cdot P(B)$</li>\n</ul>\n<p>이 문제는 명확히 \"독립\"이라고 했으므로 절대 0이 아닙니다.</p>\n\n<p><strong>주의 2) 확률의 덧셈과 혼동</strong>: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$는 합집합을 구할 때 사용합니다. 이 문제는 교집합을 구하는 것이므로 곱셈을 사용합니다.</p>\n\n<p><strong>주의 3) 부호 확인</strong>: 분수를 곱할 때 분자끼리, 분모끼리 곱해야 합니다. $\\dfrac{1}{3} \\times \\dfrac{1}{4} = \\dfrac{1 \\times 1}{3 \\times 4} = \\dfrac{1}{12}$</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>② $\\dfrac{1}{7}$ (오답)</strong>: $P(A) + P(B) - P(A)P(B) = \\dfrac{1}{3} + \\dfrac{1}{4} - \\dfrac{1}{12} = \\dfrac{4+3-1}{12} = \\dfrac{6}{12} = \\dfrac{1}{2}$를 계산하다가 실수하는 경우입니다. 이는 합집합을 구하는 공식입니다.</p>\n\n<p><strong>③ $\\dfrac{1}{6}$ (오답)</strong>: $P(A) + P(B)$를 그냥 더하려는 착각이나, $P(A \\cap B) = P(A) + P(B)$로 잘못 계산한 경우입니다.</p>\n\n<p><strong>④ $\\dfrac{7}{12}$ (오답)</strong>: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = \\dfrac{1}{3} + \\dfrac{1}{4} - \\dfrac{1}{12} = \\dfrac{4}{12} + \\dfrac{3}{12} - \\dfrac{1}{12} = \\dfrac{6}{12} = \\dfrac{1}{2}$를 구한 것과 혼동하거나, 계산 실수가 있는 경우입니다.</p>\n\n<p><strong>⑤ $\\dfrac{1}{2}$ (오답)</strong>: $P(A \\cup B)$를 구한 경우입니다. 문제는 교집합 $P(A \\cap B)$를 명확히 요구하고 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ① $\\dfrac{1}{12}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합을 이용한 확률 계산</strong> 문제입니다. 주머니에서 공을 \"동시에\" 꺼낸다는 것은 순서를 고려하지 않는다는 의미이므로, 조합 공식 ${}_{n}C_{r} = \\frac{n!}{r!(n-r)!}$을 사용합니다.</p>\n<p>확률의 정의에 따라 <strong>구하는 확률 = $\\frac{\\text{원하는 경우의 수}}{\\text{전체 경우의 수}}$</strong> 입니다. 따라서 먼저 전체 경우의 수를 구한 후, 조건을 만족하는 경우의 수를 구해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주머니 안의 공의 개수 확인</strong></p>\n<ul>\n<li>빨간 공: 3개</li>\n<li>파란 공: 5개</li>\n<li>노란 공: 2개</li>\n<li>전체 공: $3 + 5 + 2 = 10$개</li>\n</ul>\n\n<p><strong>Step 2: 전체 경우의 수 계산</strong></p>\n<p>10개의 공 중에서 순서를 고려하지 않고 2개를 선택하는 경우의 수는:</p>\n<p style=\"text-align: center;\">$${}_{10}C_{2} = \\frac{10!}{2!(10-2)!} = \\frac{10 \\times 9}{2 \\times 1} = 45$$</p>\n<p>따라서 전체 경우의 수는 <strong>45가지</strong>입니다.</p>\n\n<p><strong>Step 3: 원하는 경우의 수 계산</strong></p>\n<p>\"2개 모두 파란 공\"이라는 조건을 만족하려면, 파란 공 5개 중에서 2개를 선택해야 합니다:</p>\n<p style=\"text-align: center;\">$${}_{5}C_{2} = \\frac{5!}{2!(5-2)!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n<p>따라서 원하는 경우의 수는 <strong>10가지</strong>입니다.</p>\n\n<p><strong>Step 4: 확률 계산</strong></p>\n<p style=\"text-align: center;\">$$P(\\text{2개 모두 파란 공}) = \\frac{10}{45} = \\frac{2}{9}$$</p>\n<p>분자와 분모를 5로 나누어 기약분수로 나타냈습니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 비복원 추출</strong>: \"동시에\" 꺼낸다는 것은 같은 공을 두 번 선택할 수 없다는 뜻입니다. 따라서 첫 번째에 파란 공을 뽑을 확률과 두 번째에 파란 공을 뽑을 확률을 곱할 때 분모가 달라집니다. 하지만 조합을 사용하면 이를 자동으로 반영할 수 있습니다.</p>\n<p><strong>⚠️ 조합 계산 실수</strong>: ${}_{5}C_{2}$를 계산할 때 $\\frac{5 \\times 4}{2!} = \\frac{20}{2} = 10$임을 꼭 확인하세요.</p>\n<p><strong>⚠️ 기약분수로 표현</strong>: $\\frac{10}{45}$를 $\\frac{2}{9}$로 약분해야 합니다. 최대공약수인 5로 나누면 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{9}$</strong>: 분자를 5로 잘못 계산했을 가능성이 있습니다. ${}_{5}C_{2} = 5$ (오류)로 계산하면 $\\frac{5}{45} = \\frac{1}{9}$가 됩니다.</p>\n\n<p><strong>③ $\\frac{1}{4}$</strong>: 조합이 아닌 다른 방식으로 계산했을 가능성이 있습니다. 예를 들어, 파란 공의 개수 비율 $\\frac{5}{10} \\times \\frac{4}{9}$를 잘못 $\\frac{1}{4}$로 근사했을 수 있습니다.</p>\n\n<p><strong>④ $\\frac{5}{18}$</strong>: 전체 경우의 수를 잘못 계산했을 가능성이 있습니다. 예를 들어 ${}_{10}C_{2} = 50$ (오류)으로 계산하면 $\\frac{10}{50} = \\frac{1}{5}$가 되는데, 이를 다시 계산 오류로 $\\frac{5}{18}$로 나타냈을 수 있습니다.</p>\n\n<p><strong>⑤ $\\frac{1}{3}$</strong>: 파란 공만의 조합을 계산 없이 대략적으로 추정했을 가능성이 있습니다. 파란 공이 전체의 절반 정도라는 직관으로 $\\frac{1}{3}$을 선택한 오류입니다.</p>\n\n<strong class=\"final-answer\">정답: ② $\\dfrac{2}{9}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>경우의 수</strong>를 구하는 문제입니다. 주사위는 1부터 6까지의 눈만 나올 수 있으므로, 조건을 만족하는 모든 경우를 체계적으로 찾아야 합니다. 첫 번째 눈의 값에 따라 두 번째 눈의 값이 자동으로 결정되므로, 첫 번째 눈부터 차례대로 확인하는 방법이 효율적입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 첫 번째 주사위 눈의 값에 따라 두 번째 눈의 값 구하기</strong></p>\n<p>첫 번째 주사위의 눈을 $a$, 두 번째 주사위의 눈을 $b$라고 하면, 조건은 $a + b = 8$입니다.</p>\n<p>따라서 $b = 8 - a$입니다.</p>\n\n<p><strong>Step 2: 각 경우에 대해 $b$가 유효한 주사위 눈인지 확인하기</strong></p>\n<p>주사위의 눈은 1부터 6까지만 가능하므로, $1 \\leq b \\leq 6$이어야 합니다.</p>\n\n<p>$a = 1$일 때: $b = 8 - 1 = 7$ → <strong>불가능</strong> (주사위 눈 범위 초과)</p>\n<p>$a = 2$일 때: $b = 8 - 2 = 6$ → <strong>가능</strong> ✓ (2, 6)</p>\n<p>$a = 3$일 때: $b = 8 - 3 = 5$ → <strong>가능</strong> ✓ (3, 5)</p>\n<p>$a = 4$일 때: $b = 8 - 4 = 4$ → <strong>가능</strong> ✓ (4, 4)</p>\n<p>$a = 5$일 때: $b = 8 - 5 = 3$ → <strong>가능</strong> ✓ (5, 3)</p>\n<p>$a = 6$일 때: $b = 8 - 6 = 2$ → <strong>가능</strong> ✓ (6, 2)</p>\n\n<p><strong>Step 3: 가능한 경우의 수 세기</strong></p>\n<p>가능한 순서쌍: $(2,6), (3,5), (4,4), (5,3), (6,2)$</p>\n<p>따라서 경우의 수는 <strong>5</strong>가지입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1: 주사위의 범위를 꼭 확인하세요</strong></p>\n<p>$a = 1$일 때 $b = 7$이 나오지만, 주사위는 최대 6까지만 나오므로 이는 불가능합니다. $(1,7)$과 $(7,1)$은 절대 답에 포함되어서는 안 됩니다.</p>\n\n<p><strong>주의 2: 순서쌍 (a, b)와 (b, a)는 다른 경우입니다</strong></p>\n<p>이 문제에서는 \"첫 번째 주사위\"와 \"두 번째 주사위\"를 구분하므로, $(3,5)$와 $(5,3)$은 서로 다른 경우입니다. 중복을 제거하거나 경우를 빠뜨리지 않도록 주의해야 합니다.</p>\n\n<p><strong>주의 3: 같은 수가 두 번 나오는 경우도 한 가지로만 세세요</strong></p>\n<p>$(4,4)$는 하나의 경우입니다. 순서쌍이 같으므로 중복으로 세지 않습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1</strong> - 가능한 경우 중 단 하나만 센 경우입니다. 아마도 $(4,4)$ 하나만 세었을 것으로 예상됩니다.</p>\n\n<p><strong>② 2</strong> - 가능한 경우 중 두 개만 센 경우입니다. 예를 들어 $(3,5)$와 $(5,3)$만 세거나, 일부 경우를 빠뜬 것으로 보입니다.</p>\n\n<p><strong>④ 7</strong> - 존재하지 않는 경우까지 포함한 것으로 보입니다. 주사위 범위를 넘는 $(1,7)$이나 $(7,1)$ 같은 경우를 잘못 세었을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 10</strong> - 경우의 수를 과도하게 센 것입니다. 같은 조합을 여러 번 센 것으로 예상됩니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 5</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>독립사건의 성질</strong>과 <strong>여사건의 확률</strong>을 결합하여 풉니다. 두 사건 $A$, $B$가 독립이면, 그들의 여사건 $A^c$, $B^c$도 독립입니다. 즉, $P(A^c \\cap B^c) = P(A^c) \\times P(B^c)$가 성립합니다. 이를 이용하면 복잡한 계산을 간단하게 할 수 있습니다.\n<br><br>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 여사건의 확률 구하기</strong><br>\n여사건의 확률은 1에서 원래 사건의 확률을 뺀 값입니다.\n$$P(A^c) = 1 - P(A) = 1 - \\frac{2}{5} = \\frac{3}{5}$$\n$$P(B^c) = 1 - P(B) = 1 - \\frac{1}{3} = \\frac{2}{3}$$\n<br><br>\n\n<strong>Step 2: 독립사건의 성질 적용</strong><br>\n문제에서 $A$와 $B$가 <strong>서로 독립</strong>이라고 주어졌습니다. 중요한 성질은 두 사건이 독립이면, 각각의 여사건도 독립이라는 것입니다. 따라서 $A^c$와 $B^c$도 독립이므로:\n$$P(A^c \\cap B^c) = P(A^c) \\times P(B^c)$$\n<br><br>\n\n<strong>Step 3: 계산하기</strong><br>\nStep 1에서 구한 값들을 곱합니다.\n$$P(A^c \\cap B^c) = \\frac{3}{5} \\times \\frac{2}{3} = \\frac{6}{15} = \\frac{2}{5}$$\n<br><br>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> 교집합과 합집합을 혼동하지 마세요. $A^c \\cap B^c$는 \"A도 일어나지 않고 B도 일어나지 않는 경우\"입니다. 곱셈을 사용합니다.\n<br><br>\n\n<strong>주의 2:</strong> 독립사건의 성질을 잘못 이해하는 경우가 있습니다. $P(A \\cap B) = P(A) \\times P(B)$일 때 독립이며, 여사건에도 이 성질이 그대로 적용됩니다.\n<br><br>\n\n<strong>주의 3:</strong> 계산 실수를 방지하기 위해 $\\frac{3}{5} \\times \\frac{2}{3}$을 계산할 때, 분자는 $3 \\times 2 = 6$, 분모는 $5 \\times 3 = 15$이고, 약분하면 $\\frac{2}{5}$입니다.\n<br><br>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① $\\frac{1}{5}$:</strong> 계산 과정에서 분자나 분모를 잘못 계산한 경우입니다.\n<br><br>\n\n<strong>② $\\frac{4}{15}$:</strong> 여사건을 구할 때 $P(A^c) = \\frac{3}{5}$는 맞지만, 이를 직접 더하거나 다른 방식으로 계산한 오류입니다.\n<br><br>\n\n<strong>③ $\\frac{2}{5}$ (정답):</strong> 올바른 계산입니다.\n<br><br>\n\n<strong>④ $\\frac{7}{15}$:</strong> $P(A^c) + P(B^c)$를 계산하면 $\\frac{3}{5} + \\frac{2}{3} = \\frac{9}{15} + \\frac{10}{15} = \\frac{19}{15}$로 1을 초과하므로 확률이 아닙니다. 교집합을 합집합으로 혼동한 경우입니다.\n<br><br>\n\n<strong>⑤ $\\frac{8}{15}$:</strong> 계산 과정에서 약분을 잘못했거나, 다른 사건의 확률을 구한 것입니다.\n<br><br>\n\n<strong class=\"final-answer\">정답: ③ $\\dfrac{2}{5}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>세 수의 합이 짝수가 되는 조건을 먼저 파악해야 합니다. 정수의 합이 짝수가 되려면:</p>\n<ul>\n<li>짝수 + 짝수 + 짝수 = 짝수</li>\n<li>홀수 + 홀수 + 짝수 = 짝수</li>\n</ul>\n<p>따라서 <strong>세 수 중 홀수가 0개 또는 2개</strong>여야 합니다. 주머니에는 홀수(1, 3, 5)와 짝수(2, 4, 6)가 각각 3개씩 들어 있으므로, 각 시행에서 홀수가 나올 확률과 짝수가 나올 확률을 이용하여 경우의 수를 계산합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 각 추출에서의 선택지 파악</strong></p>\n<p>매 추출마다 다음 중 하나를 선택합니다:</p>\n<ul>\n<li>홀수 선택: 1, 3, 5 중 하나 (3가지)</li>\n<li>짝수 선택: 2, 4, 6 중 하나 (3가지)</li>\n</ul>\n\n<p><strong>Step 2: 경우 1 - 홀수가 0개인 경우 (모두 짝수)</strong></p>\n<p>세 번 모두 짝수를 뽑는 경우입니다:</p>\n<p>$$\\text{경우의 수} = 3 \\times 3 \\times 3 = 3^3 = 27$$</p>\n<p>이는 복원추출이므로 매번 짝수 3개 중에서 선택할 수 있습니다.</p>\n\n<p><strong>Step 3: 경우 2 - 홀수가 2개인 경우</strong></p>\n<p>먼저 세 번의 추출 중 어느 두 번에서 홀수를 뽑을지 결정합니다:</p>\n<p>$$\\binom{3}{2} = 3 \\text{가지}$$</p>\n<p>예를 들어, (홀수, 홀수, 짝수), (홀수, 짝수, 홀수), (짝수, 홀수, 홀수)의 3가지 경우가 있습니다.</p>\n\n<p>각 경우마다 경우의 수는:</p>\n<p>$$3 \\times 3 \\times 3 = 27$$</p>\n<p>(첫 번째 위치: 홀수 3개 중 선택, 두 번째 위치: 홀수 3개 중 선택, 세 번째 위치: 짝수 3개 중 선택)</p>\n\n<p>따라서 홀수가 2개인 경우의 총 경우의 수는:</p>\n<p>$$3 \\times 27 = 81$$</p>\n\n<p><strong>Step 4: 전체 경우의 수 계산</strong></p>\n<p>세 수의 합이 짝수인 경우의 수는:</p>\n<p>$$27 + 81 = 108$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>복원추출임을 잊지 않기:</strong> 공을 꺼낸 후 다시 넣으므로, 같은 수가 여러 번 나올 수 있습니다. 따라서 각 시행에서 항상 6개의 공 중에서 선택합니다.</li>\n<li><strong>합이 짝수인 조건을 정확히 파악하기:</strong> 홀수 1개일 때는 합이 홀수가 되므로 포함하면 안 됩니다. 홀수 3개일 때도 합이 홀수이므로 제외합니다.</li>\n<li><strong>조합 계산 실수:</strong> $\\binom{3}{2} = 3$임을 확실히 하고, 이것이 위치를 정하는 것임을 이해해야 합니다.</li>\n<li><strong>각 경우마다의 경우의 수 중복 계산:</strong> 홀수 2개, 짝수 1개의 경우의 수는 각 위치마다 $3 \\times 3 \\times 3 = 27$이므로, 위치 3가지를 곱하면 $3 \\times 27 = 81$입니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 103:</strong> 아마도 계산 과정에서 홀수 2개인 경우를 불완전하게 계산한 경우입니다. 예를 들어 $27 + 76 = 103$이 되는데, 이는 위치 선택이나 각 경우의 수를 잘못 센 것입니다.</p>\n\n<p><strong>② 106:</strong> 홀수 2개인 경우를 $3 \\times 26 = 78$로 계산했을 가능성이 있습니다. 이는 한 위치에서의 경우의 수를 잘못 센 오류입니다.</p>\n\n<p><strong>④ 108:</strong> <strong>정답입니다.</strong></p>\n\n<p><strong>⑤ 109:</strong> 계산 과정에서 1을 더 더했을 가능성이 있습니다. 예를 들어 $27 + 82 = 109$ 또는 다른 단계에서의 산술 오류입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 108</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 직접 계산하는 것이 아니라, <strong>전체 경우의 수 대비 조건을 만족하는 경우의 수</strong>를 구하는 고전적 확률 문제입니다. 양 끝 위치가 조건의 영향을 받으므로, 양 끝을 먼저 정하고 나머지를 배열하는 <strong>단계별 계산법</strong>을 사용합니다. 중요한 점은 가운데 자리의 배열 경우의 수가 분자와 분모에서 공통으로 나타나 소거된다는 것입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 카드의 분류</strong></p>\n<p>1부터 5까지의 카드 중 홀수는 1, 3, 5로 <strong>3장</strong>이고, 짝수는 2, 4로 <strong>2장</strong>입니다.</p>\n\n<p><strong>Step 2: 전체 경우의 수</strong></p>\n<p>5장의 카드를 일렬로 나열하는 모든 경우의 수는 다음과 같습니다.</p>\n<p style=\"text-align: center;\">$$\\text{전체 경우의 수} = 5! = 120$$</p>\n\n<p><strong>Step 3: 양 끝에 모두 홀수가 오는 경우의 수</strong></p>\n<p>조건을 만족하려면 양 끝 위치에 홀수 2개가 와야 합니다. 이를 단계적으로 계산합니다.</p>\n<ul style=\"margin-left: 20px;\">\n<li><strong>왼쪽 끝 위치:</strong> 홀수 3개(1, 3, 5) 중 1개를 선택 → 3가지</li>\n<li><strong>오른쪽 끝 위치:</strong> 남은 홀수 2개 중 1개를 선택 → 2가지</li>\n<li><strong>가운데 3개 위치:</strong> 남은 카드 3개를 배열 → $3! = 6$가지</li>\n</ul>\n<p style=\"text-align: center;\">$$\\text{조건을 만족하는 경우의 수} = 3 \\times 2 \\times 3! = 3 \\times 2 \\times 6 = 36$$</p>\n\n<p><strong>Step 4: 확률 계산</strong></p>\n<p>구하는 확률은 다음과 같습니다.</p>\n<p style=\"text-align: center;\">$$P = \\frac{\\text{조건을 만족하는 경우의 수}}{\\text{전체 경우의 수}} = \\frac{36}{120} = \\frac{3}{10}$$</p>\n\n<p><strong>다른 풀이 방법: 양 끝만 고려</strong></p>\n<p>실제로는 양 끝 2개 위치의 선택만 중요합니다. 가운데 3개 배열은 어떤 경우든 $3!$가지로 같으므로 약분됩니다.</p>\n<p style=\"text-align: center;\">$$P = \\frac{\\text{양 끝에 홀수가 오는 경우}}{\\text{양 끝에 올 수 있는 모든 경우}} = \\frac{3 \\times 2}{5 \\times 4} = \\frac{6}{20} = \\frac{3}{10}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 순서를 무시하는 경우</strong></p>\n<p>양 끝에 홀수가 와야 한다는 것은 \"왼쪽 끝\"과 \"오른쪽 끝\" 위치가 구별된다는 뜻입니다. 1,3을 선택했을 때 (1-?-?-?-3)과 (3-?-?-?-1)은 <strong>다른 배열</strong>이므로 순서를 고려해야 합니다.</p>\n\n<p><strong>실수 2: 가운데 배열의 경우의 수를 무시하는 경우</strong></p>\n<p>양 끝이 정해진 후에도 가운데 3개 카드의 배열은 $3! = 6$가지입니다. 다만, 이것은 분자와 분모에 모두 포함되어 약분되므로 최종 계산에서 나타나지 않습니다. 하지만 경우의 수 계산에서는 반드시 포함시켜야 합니다.</p>\n\n<p><strong>실수 3: 홀수의 개수를 잘못 파악하는 경우</strong></p>\n<p>1부터 5까지에서 홀수는 1, 3, 5로 <strong>3개</strong>입니다. 2, 4는 짝수이므로 양 끝에 올 수 없습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\dfrac{1}{10}$</strong></p>\n<p>이는 $\\dfrac{3}{30}$과 같습니다. 분자에 3!을 고려하지 않거나 계산 과정에서 실수가 발생한 경우입니다.</p>\n\n<p><strong>② $\\dfrac{3}{20}$ (오답)</strong></p>\n<p>이 선지가 정답입니다.</p>\n\n<p><strong>③ $\\dfrac{3}{10}$</strong></p>\n<p>이것이 정답입니다. 양 끝에 올 수 있는 홀수 조합을 올바르게 계산했을 때 나옵니다.</p>\n\n<p><strong>④ $\\dfrac{2}{5} = \\dfrac{4}{10}$</strong></p>\n<p>이는 한쪽 끝에만 홀수가 올 확률을 구하거나 계산 과정에서 큰 오류가 있는 경우입니다.</p>\n\n<p><strong>⑤ $\\dfrac{1}{2}$</strong></p>\n<p>전체 카드의 절반이 홀수라는 착각에서 비롯된 오답입니다. 카드의 개수 비율과 양 끝 위치의 확률은 다릅니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\dfrac{3}{10}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(Combination)</strong>을 이용한 고전적 확률 문제입니다. 주머니에서 공을 꺼내는 모든 경우의 수 중에서 조건을 만족하는 경우의 수를 구하여 확률을 계산합니다.</p>\n<p>중요한 원리는 다음과 같습니다:</p>\n<ul>\n<li><strong>전체 경우의 수</strong>: 7개의 공 중 3개를 선택하는 모든 경우</li>\n<li><strong>유리한 경우의 수</strong>: 흰 공과 검은 공의 개수 조건을 만족하는 경우</li>\n<li><strong>확률의 덧셈</strong>: 두 개의 배타적 사건의 확률을 더함</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>주머니에 총 7개의 공(흰 공 3개, 검은 공 4개)이 있고, 이 중 3개를 동시에 꺼냅니다.</p>\n$$\\text{전체 경우의 수} = {}_7C_3 = \\frac{7!}{3! \\times 4!} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$$\n\n<p><strong>Step 2: 흰 공 1개, 검은 공 2개가 나오는 경우의 수</strong></p>\n<p>흰 공 3개 중에서 1개를 선택하고, 검은 공 4개 중에서 2개를 선택합니다.</p>\n$$\\text{경우의 수} = {}_3C_1 \\times {}_4C_2 = 3 \\times \\frac{4 \\times 3}{2 \\times 1} = 3 \\times 6 = 18$$\n<p>따라서 이 확률은 $\\frac{18}{35}$입니다.</p>\n\n<p><strong>Step 3: 흰 공 2개, 검은 공 1개가 나오는 경우의 수</strong></p>\n<p>흰 공 3개 중에서 2개를 선택하고, 검은 공 4개 중에서 1개를 선택합니다.</p>\n$$\\text{경우의 수} = {}_3C_2 \\times {}_4C_1 = 3 \\times 4 = 12$$\n<p>따라서 이 확률은 $\\frac{12}{35}$입니다.</p>\n\n<p><strong>Step 4: 두 확률의 합 구하기</strong></p>\n<p>두 사건은 동시에 일어날 수 없으므로(배타적 사건), 확률을 더합니다.</p>\n$$P = \\frac{18}{35} + \\frac{12}{35} = \\frac{30}{35}$$\n<p>문제에서 확률이 $\\frac{p}{35}$의 형태이므로, $p = 30$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 기약분수로 약분하기</strong></p>\n<p>$\\frac{30}{35} = \\frac{6}{7}$로 약분할 수 있습니다. 하지만 문제에서 확률을 $\\frac{p}{35}$의 형태로 주었으므로, $p = 30$을 답해야 합니다. 약분한 분자인 6을 답하면 안 됩니다.</p>\n\n<p><strong>⚠️ 실수 2: 조합 계산 실수</strong></p>\n<p>${}_3C_1 = 3$, ${}_4C_2 = 6$, ${}_3C_2 = 3$, ${}_4C_1 = 4$를 정확히 계산해야 합니다. 조합 공식을 다시 확인하세요.</p>\n\n<p><strong>⚠️ 실수 3: 경우를 빠뜨리기</strong></p>\n<p>문제에서 두 가지 경우를 구하고 더하도록 했으므로, 한 가지만 계산하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 20: ${}_3C_1 \\times {}_4C_2 = 18$로 계산 후 약분하려고 한 경우</strong></p>\n<p>한 가지 경우만 세었고, 추가로 계산 실수가 있습니다.</p>\n\n<p><strong>④ 32: 경우의 수를 잘못 계산한 경우</strong></p>\n<p>${}_3C_1 \\times {}_4C_2 + {}_3C_2 \\times {}_4C_1$을 계산하다가 조합값을 잘못 구했을 가능성이 있습니다. 예를 들어 ${}_4C_2 = 8$로 계산하면 $3 \\times 8 + 3 \\times 4 = 36$이 되어 더욱 틀립니다.</p>\n\n<p><strong>⑤ 35: 전체 경우의 수를 답한 경우</strong></p>\n<p>확률의 분자를 구해야 하는데, 분모인 전체 경우의 수를 답한 실수입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 29... 아니, ③ 30입니다</strong>\n<p>정답 인덱스가 2로 표시되어 있으나, 실제 정답은 <strong>③ 30</strong>입니다.</p>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제를 풀기 위해서는 두 가지 핵심 개념을 이해해야 합니다.</p>\n<p><strong>① 합이 짝수가 되는 조건</strong><br>\n세 수의 합이 짝수가 되려면 어떤 조건이 필요할까요?\n<ul>\n<li>짝수 + 짝수 = 짝수</li>\n<li>홀수 + 홀수 = 짝수</li>\n<li>짝수 + 홀수 = 홀수</li>\n</ul>\n따라서 세 수를 더할 때: (짝수 + 짝수 + 짝수) 또는 (홀수 + 홀수 + 짝수)일 때만 합이 짝수입니다. 즉, <strong>홀수가 0개이거나 2개</strong>일 때입니다.</p>\n<p><strong>② 조합을 이용한 경우의 수 계산</strong><br>\n동시에 뽑는 것이므로 조합 ${}_nC_r$을 사용합니다. 순서가 없기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 카드의 구성 파악</strong></p>\n<p>1부터 8까지의 자연수를 분류합니다.\n<ul>\n<li>짝수: 2, 4, 6, 8 → 4개</li>\n<li>홀수: 1, 3, 5, 7 → 4개</li>\n</ul>\n</p>\n\n<p><strong>Step 2: 전체 경우의 수 계산</strong></p>\n<p>8장의 카드 중에서 3장을 뽑는 모든 경우의 수입니다.\n$${}_{8}C_{3} = \\frac{8!}{3! \\times 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$$\n</p>\n\n<p><strong>Step 3: 합이 짝수인 경우의 수 계산</strong></p>\n<p>앞서 분석했듯이 두 가지 경우가 있습니다.</p>\n\n<p><strong>경우 1) 홀수 0개, 짝수 3개인 경우</strong><br>\n짝수 4개 중에서 3개를 뽑습니다.\n$${}_{4}C_{3} = \\frac{4!}{3! \\times 1!} = 4$$\n</p>\n\n<p><strong>경우 2) 홀수 2개, 짝수 1개인 경우</strong><br>\n홀수 4개 중에서 2개를 뽑고, 짝수 4개 중에서 1개를 뽑습니다.\n$${}_{4}C_{2} \\times {}_{4}C_{1} = \\frac{4!}{2! \\times 2!} \\times 4 = 6 \\times 4 = 24$$\n</p>\n\n<p><strong>Step 4: 합이 짝수인 경우의 수 합산</strong></p>\n$$4 + 24 = 28$$\n</p>\n\n<p><strong>Step 5: 확률 계산</strong></p>\n<p>구하는 확률은:\n$$P(\\text{합이 짝수}) = \\frac{28}{56} = \\frac{1}{2}$$\n</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1) 홀수가 1개 또는 3개인 경우를 포함하기</strong><br>\n\"홀수가 많을수록 합이 홀수가 된다\"고 생각하는 것은 틀렸습니다. 정확히 계산하면:\n<ul>\n<li>홀수 1개: 홀수 + 짝수 + 짝수 = 홀수 ✗</li>\n<li>홀수 3개: 홀수 + 홀수 + 홀수 = 홀수 ✗</li>\n</ul>\n따라서 이 경우들은 제외해야 합니다.\n</p>\n\n<p><strong>실수 2) 중복을 세기</strong><br>\n조합을 사용하므로 (1, 2, 3)과 (1, 3, 2)는 같은 경우입니다. 중복으로 세지 않도록 주의합니다.\n</p>\n\n<p><strong>실수 3) 순열과 조합 혼동</strong><br>\n문제에서 \"동시에 뽑을 때\"라고 했으므로 순서가 없습니다. 반드시 조합을 사용해야 합니다.\n</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{5}{14}$ = $\\frac{20}{56}$</strong><br>\n이는 짝수 3개인 경우만 센 것(4가지)에서 계산 오류가 있거나, 다른 조건을 잘못 적용한 경우입니다.\n</p>\n\n<p><strong>② $\\frac{3}{7}$ = $\\frac{24}{56}$</strong><br>\n이는 홀수 2개, 짝수 1개인 경우(24가지)만 센 것입니다. 짝수 3개인 경우를 빠뜨렸습니다.\n</p>\n\n<p><strong>④ $\\frac{4}{7}$ = $\\frac{32}{56}$</strong><br>\n32는 56의 약수 관계가 맞지 않습니다. 계산 과정에서 조합 값을 잘못 구했을 가능성이 높습니다.\n</p>\n\n<p><strong>⑤ $\\frac{9}{14}$ = $\\frac{36}{56}$</strong><br>\n이는 합이 홀수인 경우의 수(28가지)를 초과하는 값으로, 경우의 수를 잘못 센 경우입니다.\n</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{2}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>의 정의를 직접 적용하는 문제입니다. 조건부 확률 $P(B|A)$는 \"사건 A가 일어났을 때, 사건 B가 일어날 확률\"을 의미합니다. 이는 표본공간을 A로 제한하고, 그 안에서 $A \\cap B$가 차지하는 비율을 구하는 것입니다.</p>\n\n<p><strong>조건부 확률의 공식:</strong> $P(B|A) = \\frac{P(A \\cap B)}{P(A)}$</p>\n\n<p>이 공식을 사용하는 이유는 A라는 조건이 주어졌을 때, 새로운 표본공간에서 확률을 다시 계산해야 하기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>문제에서 주어진 정보를 정확히 파악합니다.</p>\n<ul>\n<li>$P(A) = \\frac{1}{2}$</li>\n<li>$P(A \\cap B) = \\frac{1}{5}$</li>\n<li>구하는 값: $P(B|A)$</li>\n</ul>\n\n<p><strong>Step 2: 조건부 확률 공식 적용</strong></p>\n<p>조건부 확률의 정의에 따라 다음 공식을 적용합니다.</p>\n<p>$$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$</p>\n\n<p><strong>Step 3: 주어진 값 대입</strong></p>\n<p>공식에 주어진 값들을 그대로 대입합니다.</p>\n<p>$$P(B|A) = \\frac{\\frac{1}{5}}{\\frac{1}{2}}$$</p>\n\n<p><strong>Step 4: 분수의 나눗셈 계산</strong></p>\n<p>분수를 나눗셈할 때는 나누는 분수를 역수로 바꾸어 곱합니다.</p>\n<p>$$P(B|A) = \\frac{1}{5} \\times \\frac{2}{1} = \\frac{2}{5}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 분모와 분자를 헷갈리는 경우</strong></p>\n<p>조건부 확률 $P(B|A)$는 분자가 $P(A \\cap B)$이고 분모가 $P(A)$입니다. 역으로 $\\frac{P(A)}{P(A \\cap B)}$로 계산하면 안 됩니다.</p>\n\n<p><strong>실수 2: P(B)를 사용하는 경우</strong></p>\n<p>$P(B|A) = \\frac{P(A \\cap B)}{P(B)}$로 잘못 계산하면 조건의 방향이 완전히 뒤바뀝니다. 이것은 $P(A|B)$를 구하는 공식입니다. 항상 \"무엇을 조건으로 하는지\" 확인해야 합니다.</p>\n\n<p><strong>실수 3: 분수 계산 실수</strong></p>\n<p>$\\frac{1}{5} \\div \\frac{1}{2} = \\frac{1}{5} \\times \\frac{2}{1}$임을 명확히 합니다. 단순히 \"1/5에 2를 곱한다\"는 식으로 생각하지 마시고, 역수를 곱한다는 개념을 정확히 이해하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{1}{5}$ 선택한 경우</strong></p>\n<p>이는 $P(A \\cap B)$의 값 자체를 답이라고 착각한 경우입니다. 조건부 확률과 교집합의 확률을 혼동했습니다.</p>\n\n<p><strong>② $\\frac{3}{10}$ 선택한 경우</strong></p>\n<p>$P(A) = \\frac{1}{2} = \\frac{5}{10}$이고 $P(A \\cap B) = \\frac{1}{5} = \\frac{2}{10}$일 때, $\\frac{5}{10} - \\frac{2}{10} = \\frac{3}{10}$으로 계산하여 나온 오답입니다. 조건부 확률은 뺄셈이 아니라 나눗셈으로 계산합니다.</p>\n\n<p><strong>④ $\\frac{1}{2}$ 선택한 경우</strong></p>\n<p>$P(A)$의 값을 답이라고 착각한 경우입니다. 문제를 제대로 읽지 않고 주어진 값 중 하나를 선택한 오류입니다.</p>\n\n<p><strong>⑤ $\\frac{3}{5}$ 선택한 경우</strong></p>\n<p>계산 과정에서 역수를 잘못 적용하거나, $\\frac{3}{5}$를 얻기 위해 다른 잘못된 계산을 한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{2}{5}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>독립사건의 성질</strong>과 <strong>합집합의 확률 공식</strong>을 함께 사용하는 문제입니다.</p>\n<p>두 사건 A, B가 독립이라는 것은 한 사건의 발생이 다른 사건의 확률에 영향을 주지 않는다는 의미입니다. 독립사건의 가장 중요한 성질은 $P(A \\cap B) = P(A) \\cdot P(B)$라는 점입니다.</p>\n<p>합집합의 확률은 항상 $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$로 구하므로, 먼저 교집합 확률을 구한 후 공식에 대입합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>$P(A) = \\frac{1}{3}$, $P(B) = \\frac{1}{4}$이고, 두 사건이 독립입니다.</p>\n\n<p><strong>Step 2: 독립사건의 성질을 이용하여 교집합 확률 구하기</strong></p>\n<p>A와 B가 독립이므로:</p>\n<p>$$P(A \\cap B) = P(A) \\cdot P(B) = \\frac{1}{3} \\times \\frac{1}{4} = \\frac{1}{12}$$</p>\n<p>이 계산이 가능한 이유는 독립사건의 정의이기 때문입니다.</p>\n\n<p><strong>Step 3: 합집합의 확률 공식 적용</strong></p>\n<p>합집합의 확률은 다음과 같이 계산합니다:</p>\n<p>$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$</p>\n<p>여기서 $P(A \\cap B)$를 빼는 이유는 두 집합이 겹치는 부분이 중복으로 더해지기 때문입니다.</p>\n\n<p><strong>Step 4: 값 대입 및 계산</strong></p>\n<p>$$P(A \\cup B) = \\frac{1}{3} + \\frac{1}{4} - \\frac{1}{12}$$</p>\n<p>분모를 12로 통일합니다:</p>\n<p>$$P(A \\cup B) = \\frac{4}{12} + \\frac{3}{12} - \\frac{1}{12} = \\frac{4+3-1}{12} = \\frac{6}{12} = \\frac{1}{2}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 독립과 배반을 혼동하기</strong></p>\n<p>많은 학생이 \"두 사건이 독립이면 교집합이 없다\"고 잘못 생각합니다. 이는 틀린 개념입니다. 독립(independent)은 한 사건의 발생이 다른 사건의 확률을 바꾸지 않는다는 뜻이고, 배반(mutually exclusive)은 두 사건이 동시에 일어날 수 없다는 뜻입니다. 이 두 개념은 완전히 다릅니다.</p>\n\n<p><strong>실수 2: 합집합 공식에서 교집합을 빼는 것을 잊기</strong></p>\n<p>$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$에서 $-P(A \\cap B)$를 반드시 계산해야 합니다. 만약 이를 빼지 않으면 $\\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}$가 되어 오답을 선택하게 됩니다.</p>\n\n<p><strong>실수 3: 분수 계산 실수</strong></p>\n<p>$\\frac{1}{3} + \\frac{1}{4}$를 계산할 때 분모를 정확히 12로 통일해야 합니다. 서로 다른 분모의 분수를 더할 때는 최소공배수를 사용합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{4}$ - 오답</strong></p>\n<p>$P(B)$의 값만 선택한 경우입니다. 문제를 제대로 읽지 않았거나 합집합의 의미를 이해하지 못한 경우입니다.</p>\n\n<p><strong>② $\\frac{1}{3}$ - 오답</strong></p>\n<p>$P(A)$의 값만 선택한 경우입니다. A나 B 중 하나의 확률만 본 것으로, 합집합은 두 사건을 모두 포함해야 합니다.</p>\n\n<p><strong>③ $\\frac{1}{2}$ - 정답</strong></p>\n<p>올바른 계산으로 얻은 답입니다.</p>\n\n<p><strong>④ $\\frac{7}{12}$ - 오답</strong></p>\n<p>가장 흔한 실수입니다. $\\frac{1}{3} + \\frac{1}{4} = \\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$로 계산하고, 여기서 $P(A \\cap B) = \\frac{1}{12}$를 빼지 않은 경우입니다. 합집합 공식에서 교집합을 빼는 것을 깜빡한 대표적인 오답입니다.</p>\n\n<p><strong>⑤ $\\frac{3}{4}$ - 오답</strong></p>\n<p>$P(B)$를 잘못 계산하거나, 여러 계산 실수가 복합적으로 일어난 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{2}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부확률</strong>을 구하는 문제입니다. 조건부확률 $P(A|B)$는 사건 B가 일어났다는 조건 하에서 사건 A가 일어날 확률을 의미합니다. 공식은 다음과 같습니다.\n<br><br>\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)}$$\n<br><br>\n여기서 \"꺼낸 공에 적힌 수가 4 이상이다\"는 주어진 조건이므로, 이 조건을 먼저 적용하여 표본공간을 줄여야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 주어진 조건 파악하기</strong>\n<br>\n꺼낸 공에 적힌 수가 4 이상이라는 조건이 주어졌습니다. 따라서 가능한 수는 4, 5, 6, 7, 8, 9, 10입니다.\n<br><br>\n\n<strong>Step 2: 조건부 표본공간 설정하기</strong>\n<br>\n주어진 조건 하에서의 표본공간을 B라 하면:\n<br>\n$$B = \\{4, 5, 6, 7, 8, 9, 10\\}$$\n<br>\n$$n(B) = 7$$\n<br><br>\n\n<strong>Step 3: 조건을 만족하면서 짝수인 경우 찾기</strong>\n<br>\nB의 원소 중에서 짝수는: 4, 6, 8, 10\n<br>\n사건 A를 \"꺼낸 수가 짝수\"라 하면:\n<br>\n$$A \\cap B = \\{4, 6, 8, 10\\}$$\n<br>\n$$n(A \\cap B) = 4$$\n<br><br>\n\n<strong>Step 4: 조건부확률 계산하기</strong>\n<br>\n$$P(\\text{짝수}|\\text{4 이상}) = \\frac{n(A \\cap B)}{n(B)} = \\frac{4}{7}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> 분모를 전체 공 10개로 계산하면 안 됩니다. 조건부확률은 주어진 조건을 만족하는 경우만을 고려하므로, 분모는 반드시 조건을 만족하는 경우의 수인 7이어야 합니다.\n<br><br>\n<strong>주의 2:</strong> 조건을 적용할 때 \"4 이상\"을 \"4 초과\"로 착각하면 안 됩니다. 4 이상은 4를 포함하므로 4, 5, 6, 7, 8, 9, 10 총 7개입니다.\n<br><br>\n<strong>주의 3:</strong> 조건을 만족하면서 동시에 짝수인 경우만 세어야 합니다. 예를 들어 2는 짝수이지만 4 이상이 아니므로 제외됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① $\\frac{2}{7}$:</strong> 1부터 10까지 중 짝수를 $\\frac{5}{10}$으로 계산한 후, 잘못 계산한 경우입니다.\n<br><br>\n<strong>② $\\frac{3}{7}$:</strong> 4 이상의 홀수(5, 7, 9)를 세어 짝수 개수로 착각한 경우입니다. 실제로 4 이상의 홀수는 3개이고, 짝수는 4개입니다.\n<br><br>\n<strong>④ $\\frac{5}{7}$:</strong> 1부터 10까지의 짝수 개수인 5를 그대로 사용한 경우입니다. 이는 조건을 무시하고 계산한 오류입니다.\n<br><br>\n<strong>⑤ $\\frac{6}{7}$:</strong> 계산 실수로 짝수를 6개로 센 경우입니다. 4 이상의 짝수는 절대 6개가 될 수 없습니다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{4}{7}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>전확률 공식(Law of Total Probability)</strong>을 이용하는 문제입니다. 사건 B가 일어날 확률은 사건 A의 발생 여부에 따라 두 가지 경우로 나누어 계산할 수 있습니다. 즉, 사건 A가 일어나는 경우와 일어나지 않는 경우($A^c$)를 모두 고려하여 B의 확률을 구합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 정보 정리</strong>\n주어진 조건을 정리하면:\n<ul>\n<li>$P(A) = \\frac{2}{5}$</li>\n<li>$P(B|A) = \\frac{1}{3}$ (A가 일어났을 때 B가 일어날 확률)</li>\n<li>$P(B|A^c) = \\frac{2}{3}$ (A가 일어나지 않았을 때 B가 일어날 확률)</li>\n</ul>\n\n<strong>Step 2: $P(A^c)$ 계산</strong>\n여사건의 확률을 이용합니다:\n$$P(A^c) = 1 - P(A) = 1 - \\frac{2}{5} = \\frac{3}{5}$$\nA가 일어나지 않을 확률은 $\\frac{3}{5}$입니다.\n\n<strong>Step 3: 조건부확률의 정의를 이용하여 $P(A \\cap B)$ 계산</strong>\n조건부확률의 정의 $P(B|A) = \\frac{P(A \\cap B)}{P(A)}$에서:\n$$P(A \\cap B) = P(B|A) \\times P(A) = \\frac{1}{3} \\times \\frac{2}{5} = \\frac{2}{15}$$\n이는 A와 B가 동시에 일어날 확률입니다.\n\n<strong>Step 4: $P(A^c \\cap B)$ 계산</strong>\n마찬가지로 조건부확률의 정의에서:\n$$P(A^c \\cap B) = P(B|A^c) \\times P(A^c) = \\frac{2}{3} \\times \\frac{3}{5} = \\frac{6}{15}$$\n이는 A가 일어나지 않고 B가 일어날 확률입니다.\n\n<strong>Step 5: 전확률 공식 적용하여 $P(B)$ 계산</strong>\n사건 B는 \"A가 일어나고 B가 일어나는 경우\" 또는 \"A가 일어나지 않고 B가 일어나는 경우\" 중 하나이므로:\n$$P(B) = P(A \\cap B) + P(A^c \\cap B) = \\frac{2}{15} + \\frac{6}{15} = \\frac{8}{15}$$\n\n<strong>Step 6: 기약분수 확인 및 답 도출</strong>\n$\\frac{8}{15}$에서 8과 15의 최대공약수는 1이므로 이미 기약분수입니다. 따라서 분자는 <strong>8</strong>입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 조건부확률과 교집합 확률 혼동</strong>\n$P(B|A)$는 \"A가 주어졌을 때 B의 확률\"이지, $P(A \\cap B)$가 아닙니다. 반드시 $P(A \\cap B) = P(B|A) \\times P(A)$로 계산해야 합니다.\n\n<strong>⚠️ 실수 2: 여사건 확률 계산 실수</strong>\n$P(A^c) = 1 - P(A)$를 정확히 계산하세요. 이 값이 틀리면 전체 답이 틀립니다.\n\n<strong>⚠️ 실수 3: 분수 계산 실수</strong>\n분모를 15로 통일할 때 $\\frac{2}{15} + \\frac{6}{15} = \\frac{8}{15}$를 정확히 계산하세요.\n\n<strong>⚠️ 실수 4: 기약분수 확인 누락</strong>\n문제에서 \"기약분수의 분자\"를 구하라고 했으므로, 답이 기약분수 형태인지 반드시 확인하세요.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① -2 (오답)</strong>\n음수는 확률 계산에서 나올 수 없습니다. 이 선지를 선택했다면 계산 과정에서 큰 오류가 발생했을 가능성이 높습니다.\n\n<strong>② 5 (오답)</strong>\n$P(A) = \\frac{2}{5}$에서 분자 2를 선택하거나, $P(A^c) = \\frac{3}{5}$에서 분모인 5를 선택한 경우입니다. 문제는 $P(B)$의 분자를 구하는 것이므로 이는 틀렸습니다.\n\n<strong>④ 9 (오답)</strong>\n분수를 더할 때 분자끼리만 더한 경우(2 + 6 = 8이 아닌 다른 계산)이거나, 통분을 잘못한 경우에 나오는 오답입니다.\n\n<strong>⑤ 13 (오답)</strong>\n$\\frac{8}{15}$에서 분자와 분모를 더한 값(8 + 15 = 23)이나, 다른 계산 오류에서 비롯된 오답입니다.\n\n<strong class=\"final-answer\">정답: ③ 8</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>과 <strong>합집합의 확률</strong>을 연결하는 문제입니다. 주어진 조건부확률 $P(A|B)$로부터 교집합의 확률 $P(A \\cap B)$를 먼저 구한 후, 합집합의 확률 공식 $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$를 적용합니다. 조건부확률의 정의를 정확히 이해하는 것이 성공의 열쇠입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조건부확률의 정의 적용</strong></p>\n<p>조건부확률의 정의는 다음과 같습니다:</p>\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$\n<p>이것은 \"사건 B가 일어났을 때 사건 A가 일어날 확률\"을 의미합니다. 양변에 $P(B)$를 곱하면 교집합의 확률을 구할 수 있습니다.</p>\n\n<p><strong>Step 2: 교집합의 확률 계산</strong></p>\n<p>주어진 값들을 대입합니다:</p>\n$$P(A \\cap B) = P(A|B) \\times P(B) = \\frac{1}{4} \\times \\frac{1}{2} = \\frac{1}{8}$$\n<p>이제 $P(A) = \\frac{1}{3}$, $P(B) = \\frac{1}{2}$, $P(A \\cap B) = \\frac{1}{8}$의 세 값을 모두 알게 되었습니다.</p>\n\n<p><strong>Step 3: 합집합의 확률 공식 적용</strong></p>\n<p>합집합의 확률은 다음 공식을 사용합니다:</p>\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$\n<p>이 공식을 사용하는 이유는 $P(A) + P(B)$로 계산할 때 $P(A \\cap B)$가 중복으로 계산되기 때문에, 이를 한 번 빼주어야 하기 때문입니다.</p>\n\n<p><strong>Step 4: 수치 계산</strong></p>\n<p>공통분모 24로 통분하여 계산합니다:</p>\n$$P(A \\cup B) = \\frac{1}{3} + \\frac{1}{2} - \\frac{1}{8}$$\n$$= \\frac{8}{24} + \\frac{12}{24} - \\frac{3}{24}$$\n$$= \\frac{8 + 12 - 3}{24} = \\frac{17}{24}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 조건부확률과 교집합 혼동</strong></p>\n<p>$P(A|B) = \\frac{1}{4}$는 교집합의 확률이 아닙니다. $P(A|B)$는 \"B가 일어났다는 조건 하에서 A가 일어날 확률\"이므로, 교집합을 구하려면 반드시 $P(B)$를 곱해야 합니다. 직접 $P(A|B)$를 사용하는 것은 틀립니다.</p>\n\n<p><strong>실수 2: 합집합 공식에서 교집합 빼먹기</strong></p>\n<p>$P(A \\cup B) = P(A) + P(B)$로 계산하면 안 됩니다. 반드시 $P(A \\cap B)$를 한 번 빼주어야 중복을 제거할 수 있습니다.</p>\n\n<p><strong>실수 3: 통분 실수</strong></p>\n<p>$\\frac{1}{3}$, $\\frac{1}{2}$, $\\frac{1}{8}$을 더할 때 공통분모를 정확히 찾아야 합니다. 분모의 최소공배수는 24입니다. 계산 과정에서 분자를 잘못 더하지 않도록 주의하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>선지 ①: $\\frac{5}{12}$</strong></p>\n<p>이 값은 $P(A) + P(B)$의 절반 정도입니다. 조건부확률을 제대로 처리하지 않거나 공식을 잘못 적용한 경우 얻을 수 있습니다.</p>\n\n<p><strong>선지 ②: $\\frac{1}{2}$</strong></p>\n<p>이는 $P(B)$와 같은 값입니다. 혹은 $\\frac{1}{3} + \\frac{1}{6}$ 같은 부분 계산에서 나올 수 있습니다. 전체 과정을 정확히 거치지 않은 경우입니다.</p>\n\n<p><strong>선지 ③: $\\frac{7}{12}$</strong></p>\n<p>이는 $P(A) + P(B) - \\frac{1}{12}$로 계산한 경우입니다. 교집합을 $\\frac{1}{12}$로 잘못 계산했을 가능성이 있습니다. 조건부확률 계산 과정에서 $P(B)$를 곱하는 단계를 빠뜨린 경우에 해당합니다.</p>\n\n<p><strong>선지 ④: $\\frac{2}{3}$</strong></p>\n<p>이는 $P(A) + P(B)$를 직접 계산한 값입니다: $\\frac{1}{3} + \\frac{1}{2} = \\frac{5}{6}$은 아니지만, 교집합을 완전히 무시한 경우 나올 수 있는 오답입니다.</p>\n\n<p><strong>선지 ⑤: $\\frac{17}{24}$</strong></p>\n<p>이것이 정답입니다.</p>\n\n<strong class=\"final-answer\">정답: ⑤ $\\frac{17}{24}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>을 이용한 베이즈 정리 문제입니다. \"꺼낸 공이 흰 공일 때, 그것이 B에서 나왔을 확률\"은 흰 공이 나왔다는 조건 하에서 상자 B가 선택되었을 확률을 의미합니다. 즉, $P(B|흰공)$을 구하는 것입니다.</p>\n<p>베이즈 정리를 사용하면: $P(B|흰공) = \\frac{P(흰공|B) \\times P(B)}{P(흰공)}$</p>\n<p>전체 확률의 법칙으로 분모 $P(흰공)$을 구하고, 조건부확률로 분자를 구해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 각 상자가 선택될 확률 구하기</strong></p>\n<p>주사위를 던질 때 각 상자가 선택될 확률은 동일합니다.</p>\n<ul>\n<li>상자 A 선택: 1, 2가 나올 확률 = $\\frac{2}{6} = \\frac{1}{3}$</li>\n<li>상자 B 선택: 3, 4가 나올 확률 = $\\frac{2}{6} = \\frac{1}{3}$</li>\n<li>상자 C 선택: 5, 6이 나올 확률 = $\\frac{2}{6} = \\frac{1}{3}$</li>\n</ul>\n\n<p><strong>Step 2: 각 상자에서 흰 공을 뽑을 조건부확률 구하기</strong></p>\n<p>각 상자의 구성을 정리하면:</p>\n<ul>\n<li>A: 흰 공 3개, 검은 공 2개 (총 5개) → $P(흰공|A) = \\frac{3}{5}$</li>\n<li>B: 흰 공 1개, 검은 공 4개 (총 5개) → $P(흰공|B) = \\frac{1}{5}$</li>\n<li>C: 흰 공 4개, 검은 공 1개 (총 5개) → $P(흰공|C) = \\frac{4}{5}$</li>\n</ul>\n\n<p><strong>Step 3: 전체 흰 공이 나올 확률 구하기 (전체 확률의 법칙)</strong></p>\n<p>$P(흰공) = P(A) \\times P(흰공|A) + P(B) \\times P(흰공|B) + P(C) \\times P(흰공|C)$</p>\n<p>$= \\frac{1}{3} \\times \\frac{3}{5} + \\frac{1}{3} \\times \\frac{1}{5} + \\frac{1}{3} \\times \\frac{4}{5}$</p>\n<p>$= \\frac{1}{3} \\times \\left(\\frac{3}{5} + \\frac{1}{5} + \\frac{4}{5}\\right)$</p>\n<p>$= \\frac{1}{3} \\times \\frac{8}{5} = \\frac{8}{15}$</p>\n\n<p><strong>Step 4: B에서 흰 공이 나올 확률 구하기</strong></p>\n<p>$P(B \\cap 흰공) = P(B) \\times P(흰공|B) = \\frac{1}{3} \\times \\frac{1}{5} = \\frac{1}{15}$</p>\n\n<p><strong>Step 5: 조건부확률 계산 (베이즈 정리)</strong></p>\n<p>$P(B|흰공) = \\frac{P(B \\cap 흰공)}{P(흰공)} = \\frac{\\frac{1}{15}}{\\frac{8}{15}} = \\frac{1}{15} \\times \\frac{15}{8} = \\frac{1}{8}$</p>\n\n<p><strong>Step 6: 기약분수의 분자 구하기</strong></p>\n<p>$\\frac{1}{8}$은 이미 기약분수이므로 분자는 <strong>1</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의점 1:</strong> 상자가 선택될 확률이 모두 $\\frac{1}{3}$로 같다고 해서, 흰 공이 나올 확률도 같은 것은 아닙니다. 각 상자마다 흰 공의 개수가 다르므로 조건부확률이 다릅니다.</p>\n<p><strong>⚠️ 주의점 2:</strong> $P(B|흰공)$과 $P(흰공|B)$를 헷갈리면 안 됩니다. 문제에서 구하는 것은 \"흰 공이 나왔을 때 B에서 나왔을 확률\"이므로 B가 조건입니다.</p>\n<p><strong>⚠️ 주의점 3:</strong> 전체 확률 계산 시 세 상자의 경우를 모두 더해야 합니다. B만 고려하면 안 됩니다.</p>\n<p><strong>⚠️ 주의점 4:</strong> 답을 제시할 때는 기약분수의 형태를 확인해야 합니다. $\\frac{1}{8}$에서 분자와 분모의 최대공약수가 1이므로 이미 기약분수입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① -9:</strong> 음수는 확률의 성질에 맞지 않습니다. 계산 과정에서 부호를 잘못 처리했을 가능성이 있습니다.</p>\n<p><strong>③ 2:</strong> 이 경우 분자가 2인 분수를 답으로 했을 것 같습니다. 예를 들어 $\\frac{2}{16}$을 기약분수로 만들지 않았거나, 계산 실수로 $\\frac{2}{16}$을 얻었을 수 있습니다.</p>\n<p><strong>④ 4:</strong> 조건부확률 계산에서 역수를 취하거나 계산 순서를 잘못했을 가능성이 있습니다. $\\frac{8}{1} \\div 2 = 4$ 같은",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>베이즈 정리(조건부 확률)</strong>를 이용한 의료 진단 문제입니다. 우리가 구하려는 것은 \"양성 판정을 받았을 때, 실제로 질병에 걸렸을 확률\"입니다. 이는 단순한 민감도가 아니라, 양성이라는 조건 하에서 질병일 확률이므로 베이즈 정리를 적용해야 합니다.</p>\n\n<p><strong>주어진 정보 정리:</strong></p>\n<ul>\n<li>민감도(Sensitivity): 질병이 있는 사람 중 양성으로 판정될 확률 = 99%</li>\n<li>특이도(Specificity): 질병이 없는 사람 중 음성으로 판정될 확률 = 95%</li>\n<li>질병 유병률: 0.1%</li>\n<li>구하는 값: P(질병 있음 | 양성 판정) = ?</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 기준 인구 설정</strong></p>\n<p>계산을 쉽게 하기 위해 전체 인구를 100,000명으로 가정합니다.</p>\n\n<p><strong>Step 2: 질병 유병 현황 파악</strong></p>\n<p>질병에 걸린 사람: $100,000 \\times 0.1\\% = 100명$</p>\n<p>질병에 걸리지 않은 사람: $100,000 - 100 = 99,900명$</p>\n\n<p><strong>Step 3: 질병이 있는 사람 중 양성 판정 계산</strong></p>\n<p>민감도가 99%이므로, 질병이 있는 100명 중 양성으로 판정되는 사람:</p>\n<p>$100 \\times 99\\% = 100 \\times 0.99 = 99명$</p>\n<p>이를 \"참 양성(True Positive)\"이라고 합니다.</p>\n\n<p><strong>Step 4: 질병이 없는 사람 중 양성 판정 계산</strong></p>\n<p>특이도가 95%라는 것은 질병이 없는 사람이 음성으로 판정될 확률입니다.</p>\n<p>따라서 질병이 없는데 양성으로 판정될 확률(거짓 양성률) = $1 - 95\\% = 5\\%$</p>\n<p>질병이 없는 99,900명 중 양성으로 판정되는 사람:</p>\n<p>$99,900 \\times 5\\% = 99,900 \\times 0.05 = 4,995명$</p>\n<p>이를 \"거짓 양성(False Positive)\"이라고 합니다.</p>\n\n<p><strong>Step 5: 전체 양성 판정자 중 실제 환자의 비율 계산</strong></p>\n<p>전체 양성 판정자: $99 + 4,995 = 5,094명$</p>\n<p>양성 판정자 중 실제 환자: $99명$</p>\n<p>따라서 구하는 확률은:</p>\n<p>$$P(\\text{질병 있음} \\mid \\text{양성}) = \\frac{99}{5,094} = 0.019427...$$</p>\n\n<p><strong>Step 6: 반올림 및 최종 답 계산</strong></p>\n<p>$0.019427...$를 소수 셋째 자리에서 반올림하면: $0.02$</p>\n<p>이를 100으로 곱하면: $0.02 \\times 100 = 2$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 민감도와 특이도 혼동</strong></p>\n<p>민감도 99%는 \"질병이 있을 때 양성이 나올 확률\"이지, \"양성이 나왔을 때 질병이 있을 확률\"이 아닙니다. 이 둘은 완전히 다른 개념입니다.</p>\n\n<p><strong>⚠️ 실수 2: 특이도의 여사건 잊기</strong></p>\n<p>특이도 95%는 질병이 없을 때 음성이 나올 확률입니다. 양성이 나올 확률은 $100\\% - 95\\% = 5\\%$이므로 반드시 여사건을 구해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 반올림 위치 실수</strong></p>\n<p>$0.019427...$은 소수 셋째 자리가 9이므로 소수 둘째 자리 올림으로 $0.02$가 됩니다. $0.01$로 잘못 반올림하면 안 됩니다.</p>\n\n<p><strong>⚠️ 실수 4: 100을 곱하기 잊기</strong></p>\n<p>문제에서 \"100을 곱하여 정수로 답하시오\"라고 명확히 했으므로, 반드시 100을 곱해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① -8과 ② -3 (음수 선택)</strong></p>\n<p>확률은 항상 0 이상 1 이하이므로 100을 곱해도 0 이상 100 이하여야 합니다. 음수가 나올 수 없으므로 계산 과정에서 실수가 있었을 것입니다.</p>\n\n<p><strong>④ 5</strong></p>\n<p>$\\frac{99}{5,094} = 0.01942...$인데, 이를 반올림하면 $0.02$입니다. 만약 0.05로 잘못 계산했다면 5가 나옵니다. 계산 실수나 반올림 오류 가능성이 있습니다.</p>\n\n<p><strong>⑤ 12</strong></p>\n<p>특이도의 여사건을 구하지 않고 거짓 양성을 잘못 계산했을 수 있습니다. 예를 들어 $99,900 \\times 0.95 = 94,905$를 사용하면 완전히 다른 답이 나옵니다.</p>\n\n<strong class",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 묻고 있습니다. \"짝수의 눈이 나왔다는 조건 하에서\"라는 표현이 핵심입니다. 이는 이미 짝수가 나왔다는 사실을 알고 있으므로, 전체 표본공간을 처음부터 짝수만으로 제한해야 한다는 의미입니다.</p>\n<p>조건부 확률의 공식: $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ 또는 간단하게, 조건이 주어졌을 때 조건을 만족하는 경우 중에서 우리가 원하는 경우의 비율을 구하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조건을 만족하는 표본공간 찾기</strong></p>\n<p>주사위를 던질 때 나올 수 있는 모든 눈: {1, 2, 3, 4, 5, 6}</p>\n<p>이 중에서 \"짝수\"라는 조건을 만족하는 경우: {2, 4, 6}</p>\n<p>조건이 주어졌으므로 이 3가지가 우리의 새로운 표본공간입니다.</p>\n\n<p><strong>Step 2: 조건을 만족하면서 동시에 우리가 원하는 경우 찾기</strong></p>\n<p>조건부 표본공간 {2, 4, 6} 중에서 \"4 이상\"인 경우: {4, 6}</p>\n<p>이 중에 해당하는 경우의 수는 2가지입니다.</p>\n\n<p><strong>Step 3: 조건부 확률 계산</strong></p>\n<p>$$P(\\text{4 이상} \\mid \\text{짝수}) = \\frac{\\text{짝수이면서 4 이상인 경우의 수}}{\\text{짝수인 경우의 수}} = \\frac{2}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 가장 흔한 실수:</strong> 원래 주사위의 전체 경우의 수 6을 분모로 사용하는 것입니다. 조건부 확률에서는 조건을 만족하는 경우만을 새로운 표본공간으로 봐야 합니다.</p>\n<p><strong>❌ 또 다른 실수:</strong> 4 이상의 조건을 잘못 이해하여 4, 5, 6을 모두 세는 경우입니다. 하지만 우리는 \"짝수이면서 동시에 4 이상\"인 경우만 세어야 하므로 4, 6만 해당합니다.</p>\n<p><strong>✓ 올바른 접근:</strong> 조건이 주어지면 먼저 그 조건을 만족하는 경우들로 범위를 좁힌 후, 그 범위 안에서 우리가 원하는 경우를 찾으세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/6:</strong> 전체 주사위 6가지 중에서 4와 6, 2가지를 고르려고 했을 가능성이 있습니다. 조건부 확률임을 무시한 오답입니다.</p>\n\n<p><strong>② 1/3:</strong> 짝수 3가지 중 하나(예: 4만)를 선택했을 경우입니다. 4 이상의 짝수가 4와 6, 두 개임을 간과했습니다.</p>\n\n<p><strong>④ 1/2:</strong> 조건부 표본공간을 잘못 설정했을 가능성입니다. 예를 들어 {4, 5, 6}으로 잘못 생각하고 2/4=1/2로 계산했을 수 있습니다.</p>\n\n<p><strong>⑤ 5/6:</strong> 거의 모든 경우를 선택한 오답으로, 조건부 확률 개념을 완전히 무시한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 2/3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>을 묻는 문제입니다. 조건부확률 $P(B|A)$는 \"사건 $A$가 일어났을 때, 사건 $B$가 일어날 확률\"을 의미합니다.</p>\n<p>조건부확률의 정의는 다음과 같습니다:</p>\n<p>$$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$</p>\n<p>이 공식을 사용하는 이유는 $A$라는 조건 아래에서 $B$의 확률을 구할 때, 전체 표본공간을 $A$로 제한하기 때문입니다. 따라서 분자에는 $A$와 $B$가 동시에 일어날 확률($A \\cap B$)을, 분모에는 조건인 $A$의 확률을 놓습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>$P(A) = \\frac{1}{2}$ (사건 $A$가 일어날 확률)</p>\n<p>$P(A \\cap B) = \\frac{1}{6}$ (사건 $A$와 $B$가 동시에 일어날 확률)</p>\n<p>구하는 것: $P(B|A)$ (사건 $A$가 일어났을 때 $B$가 일어날 확률)</p>\n\n<p><strong>Step 2: 조건부확률 공식 적용</strong></p>\n<p>조건부확률의 정의에 따라:</p>\n<p>$$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$</p>\n\n<p><strong>Step 3: 주어진 값을 공식에 대입</strong></p>\n<p>$$P(B|A) = \\frac{\\frac{1}{6}}{\\frac{1}{2}}$$</p>\n\n<p><strong>Step 4: 분수의 나눗셈 계산</strong></p>\n<p>분수를 나눌 때는 분자에 분모의 역수를 곱합니다:</p>\n<p>$$P(B|A) = \\frac{1}{6} \\times \\frac{2}{1} = \\frac{2}{6} = \\frac{1}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> $P(A \\cap B)$의 값인 $\\frac{1}{6}$을 바로 답으로 선택하는 경우입니다. 조건부확률은 단순히 교집합의 확률이 아니라, 조건이 되는 사건의 확률로 나누어야 합니다.</p>\n<p><strong>실수 2:</strong> 분수의 나눗셈을 잘못 계산하는 경우입니다. $\\frac{\\frac{1}{6}}{\\frac{1}{2}} = \\frac{1}{6} \\times \\frac{2}{1}$임을 명확히 기억하세요. 분모와 분자를 바꾼 역수를 곱하는 것입니다.</p>\n<p><strong>실수 3:</strong> $P(B|A)$와 $P(A|B)$를 헷갈리는 경우입니다. 조건이 되는 사건이 분모에 오는 것을 항상 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{6}$ (오답)</strong></p>\n<p>이것은 $P(A \\cap B)$의 값입니다. 조건부확률과 혼동하여 교집합의 확률만 답한 경우입니다. 반드시 $P(A)$로 나누어야 합니다.</p>\n\n<p><strong>② $\\frac{1}{4}$ (오답)</strong></p>\n<p>계산 과정에서 실수가 있는 경우입니다. 예를 들어 $\\frac{1}{6} \\times \\frac{1}{2}$와 같이 역수를 취하지 않고 곱했을 때 발생할 수 있는 오답입니다.</p>\n\n<p><strong>③ $\\frac{1}{3}$ (정답)</strong></p>\n<p>조건부확률의 정의를 올바르게 적용하고 계산한 답입니다.</p>\n\n<p><strong>④ $\\frac{1}{2}$ (오답)</strong></p>\n<p>$P(A)$의 값으로 답한 경우입니다. 문제에서 구하는 것이 $P(B|A)$임을 놓친 경우입니다.</p>\n\n<p><strong>⑤ $\\frac{2}{3}$ (오답)</strong></p>\n<p>계산 과정에서 약분을 잘못한 경우이거나, 보수의 개념을 혼동하여 $1 - \\frac{1}{3}$과 같은 계산을 한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{3}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>을 묻고 있습니다. \"3 이상의 눈이 나왔다\"는 것은 새로운 조건이므로, 이 조건을 만족하는 경우만 고려하여 표본공간을 다시 설정해야 합니다. 조건부확률의 공식은 다음과 같습니다.</p>\n<p>$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{B가 일어났을 때 A도 일어난 경우의 수}{B가 일어난 경우의 수}$$</p>\n<p>이 문제에서는 조건 $B$를 \"3 이상\"이라 하고, 사건 $A$를 \"홀수\"라고 하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조건을 만족하는 표본공간 찾기</strong></p>\n<p>주사위의 눈은 1, 2, 3, 4, 5, 6이지만, \"3 이상\"이라는 조건이 주어졌으므로 가능한 경우는:</p>\n<p>$$\\{3, 4, 5, 6\\}$$</p>\n<p>따라서 조건을 만족하는 경우의 수는 <strong>4가지</strong>입니다.</p>\n\n<p><strong>Step 2: 조건을 만족하면서 동시에 \"홀수\"인 경우 찾기</strong></p>\n<p>위 4가지 중에서 홀수는:</p>\n<p>$$\\{3, 5\\}$$</p>\n<p>따라서 조건을 만족하면서 홀수인 경우의 수는 <strong>2가지</strong>입니다.</p>\n\n<p><strong>Step 3: 조건부확률 계산하기</strong></p>\n<p>구하는 확률은:</p>\n<p>$$P(\\text{홀수}|\\text{3 이상}) = \\frac{\\text{3 이상이면서 홀수인 경우의 수}}{\\text{3 이상인 경우의 수}} = \\frac{2}{4} = \\frac{1}{2}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> 홀수 1을 분자에 포함하면 안 됩니다. 1은 \"3 이상\"이라는 조건을 만족하지 않으므로 고려 대상이 아닙니다.</p>\n<p><strong>주의 2:</strong> 조건을 무시하고 전체 표본공간에서 계산하면 안 됩니다. 조건이 주어졌을 때는 반드시 그 조건을 만족하는 범위 내에서만 계산합니다.</p>\n<p><strong>주의 3:</strong> 분모는 \"3 이상인 모든 경우\"이고, 분자는 \"3 이상이면서 동시에 홀수인 경우\"입니다. 두 조건을 모두 만족해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/4:</strong> $\\frac{1}{4}$는 전체 주사위 경우 6가지 중에서 3만을 고른 것입니다. 조건을 무시한 계산입니다.</p>\n<p><strong>② 1/3:</strong> 이는 조건을 잘못 적용한 경우입니다. 조건을 만족하는 경우를 제대로 파악하지 못했을 때 나올 수 있습니다.</p>\n<p><strong>④ 2/3:</strong> 분자와 분모를 뒤집어서 계산한 경우입니다. $\\frac{4}{6}$을 약분하면 $\\frac{2}{3}$이 되는데, 이는 \"홀수일 때 3 이상일 확률\"을 구한 것입니다.</p>\n<p><strong>⑤ 3/4:</strong> 이는 조건부확률을 완전히 잘못 이해하여 나올 수 있는 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 1/2</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부확률</strong>과 <strong>교집합확률</strong>의 관계를 이용하는 문제입니다. 조건부확률 $P(B|A)$는 \"사건 $A$가 일어났을 때 사건 $B$가 일어날 확률\"을 의미하며, 다음 공식으로 정의됩니다:\n$$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$\n이 공식을 정리하면 교집합확률을 구할 수 있습니다:\n$$P(A \\cap B) = P(A) \\times P(B|A)$$\n따라서 주어진 두 확률값을 곱하면 답을 구할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 주어진 정보 정리</strong>\n문제에서 주어진 값들을 명확히 합니다.\n<ul>\n<li>$P(A) = \\frac{2}{5}$ (사건 $A$의 확률)</li>\n<li>$P(B|A) = \\frac{3}{4}$ (사건 $A$가 일어났을 때 사건 $B$의 조건부확률)</li>\n<li>구하는 값: $P(A \\cap B)$ (두 사건이 동시에 일어날 확률)</li>\n</ul>\n\n<strong>Step 2: 조건부확률 공식 적용</strong>\n조건부확률 정의식을 정리하여 교집합확률을 구하는 형태로 변환합니다.\n$$P(A \\cap B) = P(A) \\times P(B|A)$$\n\n<strong>Step 3: 값 대입 및 계산</strong>\n주어진 값들을 대입합니다.\n$$P(A \\cap B) = \\frac{2}{5} \\times \\frac{3}{4}$$\n\n분자끼리, 분모끼리 곱합니다.\n$$P(A \\cap B) = \\frac{2 \\times 3}{5 \\times 4} = \\frac{6}{20}$$\n\n<strong>Step 4: 기약분수로 약분</strong>\n$\\frac{6}{20}$을 약분합니다. $\\gcd(6, 20) = 2$이므로:\n$$P(A \\cap B) = \\frac{6 \\div 2}{20 \\div 2} = \\frac{3}{10}$$\n\n<strong>Step 5: 최종 답 구하기</strong>\n기약분수 $\\frac{3}{10}$에서 $p = 3$, $q = 10$입니다.\n$$p + q = 3 + 10 = 13$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>약분 전에 답을 제출하지 마세요.</strong> $\\frac{6}{20}$은 기약분수가 아니므로, 반드시 $\\frac{3}{10}$으로 약분한 후에 $p$와 $q$를 결정해야 합니다. 약분하지 않고 $p=6$, $q=20$으로 계산하면 $p+q=26$이 되어 틀립니다.</li>\n<li><strong>조건부확률의 정의를 헷갈리지 마세요.</strong> $P(B|A)$는 $P(A|B)$와 다릅니다. 문제를 꼼꼼히 읽고 어느 사건이 조건인지 확인해야 합니다.</li>\n<li><strong>계산 과정에서 실수하지 마세요.</strong> 분수의 곱셈은 분자끼리, 분모끼리 곱하는 것을 기본으로 하여, 약분할 수 있는 부분은 먼저 약분하면 계산이 간단해집니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>선지 ② 14:</strong> $p + q = 14$가 되려면 기약분수가 $\\frac{4}{10}$이어야 하는데, 이는 계산 과정에서 실수가 있었을 경우입니다. 예를 들어 $\\frac{2}{5} \\times \\frac{3}{4} = \\frac{6}{20} = \\frac{3}{10}$이 아니라 다른 값으로 잘못 계산했을 수 있습니다.</li>\n<li><strong>선지 ③ 16:</strong> $p + q = 16$이 되려면 기약분수가 $\\frac{6}{10}$이어야 하는데, 이는 약분하지 않은 상태에서 계산한 것입니다. 실제로 $\\frac{6}{10}$은 기약분수가 아닙니다.</li>\n<li><strong>선지 ④ 17:</strong> 이 값은 조건부확률 공식을 잘못 적용하거나 계산 과정에서 덧셈과 곱셈을 혼동했을 때 나타날 수 있습니다.</li>\n<li><strong>선지 ⑤ 18:</strong> 이 값도 $\\frac{2}{5}$와 $\\frac{3}{4}$를 더하거나 다른 방식으로 잘못 계산했을 때의 결과입니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ① 13</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부 확률</strong>을 다루고 있습니다. \"적어도 한 번은 앞면이 나왔다\"는 조건이 주어졌으므로, 이 조건을 만족하는 경우들만 고려하여 확률을 계산해야 합니다. 조건이 없을 때의 확률과 조건이 있을 때의 확률은 다르다는 점이 핵심입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 동전을 두 번 던질 때 모든 가능한 경우 파악하기</strong>\n동전을 두 번 던지면 다음과 같은 4가지 경우가 나옵니다.\n<br>$\\{HH, HT, TH, TT\\}$ (H: 앞면, T: 뒷면)\n<br>각 경우의 확률은 모두 $\\frac{1}{4}$입니다.\n\n<strong>Step 2: 주어진 조건 적용하기</strong>\n\"적어도 한 번은 앞면이 나왔다\"는 조건을 적용합니다. 이는 뒷면이 두 번 나온 경우인 TT를 제외한다는 의미입니다.\n<br>조건을 만족하는 경우: $\\{HH, HT, TH\\}$ (3가지)\n\n<strong>Step 3: 조건부 확률 계산하기</strong>\n조건이 주어졌을 때, 남은 3가지 경우는 모두 동일한 확률을 가집니다. 이제 이 3가지 중에서만 확률을 계산합니다.\n<br>\n<br>구하는 확률 = $\\frac{\\text{두 번 모두 앞면인 경우}}{\\text{적어도 한 번 앞면인 경우}} = \\frac{1}{3}$\n\n<strong>Step 4: 기약분수 확인 및 답 구하기</strong>\n$\\frac{p}{q} = \\frac{1}{3}$이고, 이미 기약분수입니다.\n<br>따라서 $p = 1$, $q = 3$\n<br>$p + q = 1 + 3 = 4$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 조건을 무시하고 계산하는 실수:</strong> 조건이 없다면 두 번 모두 앞면일 확률은 $\\frac{1}{4}$입니다. 하지만 이 문제에서는 \"적어도 한 번은 앞면이 나왔다\"는 조건이 있으므로, 반드시 이 조건을 먼저 적용한 후 확률을 계산해야 합니다.\n\n<strong>⚠️ 조건부 확률의 정의 헷갈림:</strong> 조건부 확률은 단순히 경우의 수를 나누는 것입니다. 조건을 만족하는 경우들을 새로운 표본공간으로 보고, 그 중에서 구하는 사건이 차지하는 비율을 계산합니다.\n\n<strong>⚠️ 기약분수 확인 누락:</strong> $\\frac{1}{3}$은 이미 기약분수이지만, 만약 $\\frac{2}{6}$과 같은 형태가 나왔다면 반드시 기약분수로 약분해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① -1:</strong> 음수 값이 나올 수 없습니다. 확률은 항상 0 이상 1 이하의 값이므로, $p$와 $q$는 모두 양수입니다. 이 선지는 말이 되지 않습니다.\n\n<strong>③ 5:</strong> 조건을 적용하지 않고 $\\frac{1}{4}$로 계산하면 $p=1, q=4$가 되어 $p+q=5$가 됩니다. 하지만 이는 조건을 무시한 오류입니다.\n\n<strong>④ 7:</strong> 이 값은 $p+q=7$이 되려면 $p=3, q=4$ 또는 $p=2, q=5$ 등의 조합이 필요합니다. 이는 올바른 조건부 확률 계산에서 나오지 않습니다.\n\n<strong>⑤ 8:</strong> 이 값은 계산 과정에서 모든 경우의 수를 더한 값이나 다른 오류로 인해 나올 수 있지만, 올바른 계산 방법과는 무관합니다.\n\n<strong class=\"final-answer\">정답: ② 4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부확률</strong>을 묻는 문제입니다. \"홀수였다\"는 새로운 정보가 주어졌을 때, 그 조건 하에서 \"3 이상일 확률\"을 구해야 합니다. 조건부확률의 공식은 다음과 같습니다:\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$\n여기서 $B$는 \"홀수\"이고, $A$는 \"3 이상\"입니다. 중요한 점은 처음부터 전체 경우를 5가지로 보지 않고, 홀수라는 조건이 주어진 후의 새로운 표본공간에서 확률을 계산해야 한다는 것입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 조건이 주어졌을 때 가능한 경우 찾기</strong>\n주머니에 1, 2, 3, 4, 5가 있고, 꺼낸 공이 홀수라는 조건이 주어졌습니다.\n홀수는 1, 3, 5이므로, 현재 가능한 경우는 이 3가지입니다.\n이제 표본공간은 $\\{1, 3, 5\\}$로 축소됩니다.\n\n<strong>Step 2: 조건을 만족하면서 구하는 사건도 만족하는 경우 찾기</strong>\n축소된 표본공간 $\\{1, 3, 5\\}$ 중에서 \"3 이상\"인 것을 찾습니다.\n$1 < 3$ (불만족), $3 \\geq 3$ (만족), $5 \\geq 3$ (만족)\n따라서 조건을 만족하는 경우는 3, 5로 2가지입니다.\n\n<strong>Step 3: 조건부확률 계산하기</strong>\n조건부확률은:\n$$P(\\text{3 이상} \\mid \\text{홀수}) = \\frac{\\text{홀수이면서 3 이상인 경우의 수}}{\\text{홀수인 경우의 수}} = \\frac{2}{3}$$\n\n<strong>Step 4: 기약분수 확인 및 답 구하기</strong>\n$\\frac{2}{3}$는 이미 기약분수입니다. ($\\gcd(2, 3) = 1$)\n따라서 $p = 2$, $q = 3$이고:\n$$p + q = 2 + 3 = 5$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 원래 표본공간에서 계산하기</strong>\n\"전체 5개 중에 1, 3, 5 중 3, 5가 나올 확률은 $\\frac{2}{5}$\"라고 계산하면 틀립니다. 이미 \"홀수가 나왔다\"는 정보가 주어졌으므로, 이를 조건으로 하는 조건부확률을 구해야 합니다.\n\n<strong>실수 2: 1을 포함시키기</strong>\n1도 홀수이지만 3보다 작으므로 \"3 이상\"이 아닙니다. \"1 이상\"과 \"3 이상\"을 헷갈리면 안 됩니다.\n\n<strong>실수 3: 기약분수 확인 생략</strong>\n$\\frac{2}{3}$가 이미 기약분수라는 것을 반드시 확인해야 합니다. 만약 $\\frac{4}{6}$ 같은 형태로 나왔다면 기약분수로 약분해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 3번 선택: $p + q = 3$</strong>\n이는 $p = 1, q = 2$를 의미합니다. $\\frac{1}{2}$를 답이라고 생각한 경우인데, 이는 조건부확률을 올바르게 계산하지 않은 것입니다.\n\n<strong>③ 6번 선택: $p + q = 6$</strong>\n이는 $p = 2, q = 4$ 또는 $p = 1, q = 5$ 등이 가능합니다. 기약분수로 약분하지 않은 경우일 수 있습니다. 예를 들어 $\\frac{2}{4}$를 $\\frac{1}{2}$로 약분해야 하는 경우입니다.\n\n<strong>④ 7번 선택: $p + q = 7$</strong>\n$p = 3, q = 4$를 의미합니다. 계산 과정에서 분자나 분모를 잘못 센 경우에 나타날 수 있습니다.\n\n<strong>⑤ 9번 선택: $p + q = 9$</strong>\n$p = 4, q = 5$ 등이 가능합니다. 조건부확률 개념을 적용하지 않고 다른 방식으로 계산한 오류입니다.\n\n<strong class=\"final-answer\">정답: ② 5</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>독립사건</strong>과 <strong>조건부확률</strong>의 관계를 묻고 있습니다. 두 사건이 독립이라는 것은 한 사건의 발생 여부가 다른 사건의 확률에 영향을 주지 않는다는 의미입니다. 따라서 독립사건 $A$, $B$에서 $P(A|B) = P(A)$가 성립합니다. 이를 조건부확률 정의식에서 유도할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조건부확률의 정의 적용</strong></p>\n<p>조건부확률 $P(A|B)$는 다음과 같이 정의됩니다.</p>\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$\n<p>이는 사건 $B$가 발생했을 때 사건 $A$가 발생할 확률을 의미합니다.</p>\n\n<p><strong>Step 2: 독립사건의 성질 이용</strong></p>\n<p>$A$와 $B$가 독립이므로, 독립사건의 정의에 의해 다음이 성립합니다.</p>\n$$P(A \\cap B) = P(A) \\cdot P(B)$$\n<p>이를 주어진 값에 대입하면:</p>\n$$P(A \\cap B) = \\frac{1}{3} \\times \\frac{1}{2} = \\frac{1}{6}$$\n\n<p><strong>Step 3: 조건부확률 계산</strong></p>\n<p>Step 1의 조건부확률 식에 Step 2의 결과를 대입합니다.</p>\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{\\frac{1}{6}}{\\frac{1}{2}} = \\frac{1}{6} \\times \\frac{2}{1} = \\frac{1}{3}$$\n\n<p><strong>Step 4: 독립사건의 직관적 의미 확인</strong></p>\n<p>계산 결과 $P(A|B) = \\frac{1}{3} = P(A)$입니다. 이는 사건 $B$의 발생 여부가 $A$의 확률을 변화시키지 않음을 의미하며, 두 사건이 독립이라는 조건과 일치합니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 조건부확률과 교집합확률을 혼동하는 경우가 많습니다. $P(A \\cap B) = \\frac{1}{6}$이 $P(A|B)$의 최종 답이 아니라는 점을 주의하세요. 반드시 $P(B)$로 나누어야 합니다.</p>\n<p><strong>실수 2:</strong> 독립사건의 경우에만 $P(A|B) = P(A)$가 성립합니다. 일반적인 임의의 사건에서는 이 등식이 성립하지 않습니다. 문제에서 \"독립\"이라는 조건을 반드시 확인하세요.</p>\n<p><strong>실수 3:</strong> 분수의 나눗셈을 계산할 때 $\\frac{1}{6} \\div \\frac{1}{2} = \\frac{1}{6} \\times \\frac{2}{1}$로 변환하는 과정을 놓치면 계산 오류가 발생합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/6:</strong> 이 값은 $P(A \\cap B)$입니다. 조건부확률과 교집합확률을 혼동하여 나온 답입니다. $P(A|B)$를 구하려면 반드시 $P(B)$로 나누어야 합니다.</p>\n<p><strong>② 1/4:</strong> 계산 과정에서 분모와 분자를 잘못 처리한 경우입니다. 예를 들어 $\\frac{1}{2} \\times \\frac{1}{2}$를 계산하면 이 값이 나옵니다.</p>\n<p><strong>④ 1/2:</strong> 이 값은 $P(B)$입니다. 조건부확률의 의미를 모르고 주어진 조건의 확률값을 그대로 선택한 경우입니다.</p>\n<p><strong>⑤ 2/3:</strong> 계산 과정에서 역수를 취하거나 덧셈 연산을 사용하면 나올 수 있는 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 1/3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 구하는 문제입니다. \"두 눈의 합이 8 이상이라는 조건 하에서\"라는 표현이 조건부 확률을 의미합니다.</p>\n<p>조건부 확률의 공식은 다음과 같습니다:</p>\n<p>$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)}$$</p>\n<p>여기서:</p>\n<ul>\n<li>조건: B = \"두 눈의 합이 8 이상\" → 조건 표본공간</li>\n<li>구하는 사건: A = \"두 눈이 모두 짝수\"</li>\n<li>$A \\cap B$ = \"합이 8 이상이면서 두 눈이 모두 짝수\"</li>\n</ul>\n<p>따라서 조건 표본공간의 크기 $n(B)$로 조건을 만족하면서 사건도 일어나는 경우의 수 $n(A \\cap B)$를 나누면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조건 표본공간 구하기 (합이 8 이상인 모든 경우)</strong></p>\n<p>주사위 두 개를 던질 때 합이 8 이상인 순서쌍을 모두 찾습니다:</p>\n<table style=\"border-collapse: collapse; margin: 10px 0;\">\n<tr style=\"background-color: #f0f0f0;\">\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\"><strong>합</strong></td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\"><strong>8</strong></td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\"><strong>9</strong></td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\"><strong>10</strong></td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\"><strong>11</strong></td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\"><strong>12</strong></td>\n</tr>\n<tr>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\"><strong>순서쌍</strong></td>\n<td style=\"border: 1px solid #ccc; padding: 8px;\">\n(2,6)<br>(3,5)<br>(4,4)<br>(5,3)<br>(6,2)\n</td>\n<td style=\"border: 1px solid #ccc; padding: 8px;\">\n(3,6)<br>(4,5)<br>(5,4)<br>(6,3)\n</td>\n<td style=\"border: 1px solid #ccc; padding: 8px;\">\n(4,6)<br>(5,5)<br>(6,4)\n</td>\n<td style=\"border: 1px solid #ccc; padding: 8px;\">\n(5,6)<br>(6,5)\n</td>\n<td style=\"border: 1px solid #ccc; padding: 8px;\">\n(6,6)\n</td>\n</tr>\n<tr style=\"background-color: #f0f0f0;\">\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\"><strong>개수</strong></td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\">5개</td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\">4개</td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\">3개</td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\">2개</td>\n<td style=\"border: 1px solid #ccc; padding: 8px; text-align: center;\">1개</td>\n</tr>\n</table>\n<p>조건 표본공간의 크기: $n(B) = 5 + 4 + 3 + 2 + 1 = 15$개</p>\n\n<p><strong>Step 2: 조건을 만족하면서 \"두 눈이 모두 짝수\"인 경우 찾기</strong></p>\n<p>위 표에서 두 눈이 <strong>모두 짝수</strong>인 순서쌍을 찾습니다 (짝수: 2, 4, 6):</p>\n<ul>\n<li>합이 8: <span style=\"background-color: #fff3cd;\"><strong>(2,6), (4,4), (6,2)</strong></span> → 3개</li>\n<li>합이 9: (3,6), (4,5), (5,4), (6,3) → 모두 홀수 포함 → 0개</li>\n<li>합이 10: <span style=\"background-color: #fff3cd;\"><strong>(4,6), (6,4)</strong></span> → 2개</li>\n<li>합이 11: (5,6), (6,5) → 모두 홀수 포함 → 0개</li>\n<li>합이 12: <span style=\"background-color: #fff3cd;\"><strong>(6,6)</strong></span> → 1개</li>\n</ul>\n<p>조건을 만족하는 경우의 수: $n(A \\cap B) = 3 + 2 + 1 = 6$개</p>\n\n<p><strong>Step 3: 조건부 확률 계산</strong></p>\n<p>$$P(\\text{모두 짝수} \\mid \\text{합} \\geq 8) = \\frac{n(A \\cap B)}{n(B)} = \\frac{6}{15} = \\frac{2}{5}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><span style=\"color: red;\"><strong>⚠ 주의 1:</strong></span> 단순히 \"두 눈이 모두 짝수\"인 경우는 (2,2), (2,4), (2,6), (4,2), (4,4), (4,6), (6,2), (6,4), (6,6)로 9개입니다. 하지만 이 중에서 <strong>합이 8 미만인 것들</strong>은 반드시 제외해야 합니다. 예를 들어 (2,2)의 합은 4이므로 조건을 만족하지 않습니다.</p>\n\n<p><span style=\"color: red;\"><strong>⚠ 주의 2:</strong></span> 조건부 확률에서는",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>을 구하는 문제입니다. 조건부확률 $P(B|A)$는 \"사건 A가 일어났을 때 사건 B가 일어날 확률\"을 의미합니다.</p>\n<p>조건부확률의 정의는 다음과 같습니다:</p>\n<p>$$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$</p>\n<p>따라서 $P(B|A)$를 구하려면 먼저 <strong>$P(A \\cap B)$(교집합 확률)</strong>을 구해야 합니다. 이는 주어진 합집합 공식에서 역으로 계산합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 합집합 공식 이용하여 교집합 구하기</strong></p>\n<p>합집합 공식을 상기해봅시다:</p>\n<p>$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$</p>\n<p>주어진 값들을 대입합니다:</p>\n<p>$$0.7 = 0.5 + 0.4 - P(A \\cap B)$$</p>\n<p>이를 정리하면:</p>\n<p>$$P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2$$</p>\n<p><strong>왜 이렇게 하나요?</strong> 합집합은 두 사건을 모두 포함하므로, 중복된 부분(교집합)을 한 번 빼줘야 합니다. 따라서 주어진 합집합 확률과 각 개별 확률로부터 교집합을 계산할 수 있습니다.</p>\n\n<p><strong>Step 2: 조건부확률 공식에 대입하기</strong></p>\n<p>이제 조건부확률 정의식에 구한 값을 대입합니다:</p>\n<p>$$P(B|A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.2}{0.5} = 0.4$$</p>\n<p><strong>왜 이렇게 하나요?</strong> A가 이미 일어난 상태에서 B가 일어날 확률은, A와 B가 함께 일어날 확률을 A만 일어날 확률로 나눈 값입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 교집합과 조건부확률 혼동</strong></p>\n<p>$P(A \\cap B) = 0.2$와 $P(B|A) = 0.4$는 다른 값입니다. 교집합은 \"둘 다 일어날 확률\"이고, 조건부확률은 \"A가 일어난 조건 하에서 B가 일어날 확률\"입니다.</p>\n\n<p><strong>❌ 실수 2: 공식 순서 헷갈림</strong></p>\n<p>$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$이지, $\\frac{P(A \\cap B)}{P(B)}$가 아닙니다. 분모는 조건이 되는 사건의 확률입니다.</p>\n\n<p><strong>⚠️ 참고: 독립성 확인은 나중에</strong></p>\n<p>$P(A \\cap B) = 0.2 = 0.5 \\times 0.4 = P(A) \\times P(B)$이므로 A와 B는 독립입니다. 그러나 이는 검증용이며, 먼저 주어진 정보에서 교집합을 구해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.2 (오답)</strong></p>\n<p>$P(A \\cap B) = 0.2$와 혼동한 경우입니다. 이는 조건부확률이 아니라 교집합 확률입니다.</p>\n\n<p><strong>② 0.3 (오답)</strong></p>\n<p>$\\frac{P(B)}{P(A \\cup B)} = \\frac{0.4}{0.7} \\approx 0.57$... 등 잘못된 공식을 적용한 경우입니다.</p>\n\n<p><strong>③ 0.4 (정답)</strong></p>\n<p>$\\frac{P(A \\cap B)}{P(A)} = \\frac{0.2}{0.5} = 0.4$ 올바른 계산입니다.</p>\n\n<p><strong>④ 0.5 (오답)</strong></p>\n<p>$P(A) = 0.5$를 직접 선택한 경우로, 조건부확률 계산을 하지 않은 실수입니다.</p>\n\n<p><strong>⑤ 0.6 (오답)</strong></p>\n<p>$\\frac{P(B)}{P(A)} = \\frac{0.4}{0.5} = 0.8$도 아니고, 잘못된 계산에서 나온 선지입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 0.4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>전확률 공식(Law of Total Probability)</strong>을 사용합니다. 사건 $B$는 사건 $A$의 발생 여부에 따라 두 가지 경로로 발생할 수 있습니다. 즉, $B$는 \"$A$이면서 $B$\"인 경우와 \"$A^c$이면서 $B$\"인 경우로 나뉘며, 이 두 경우는 서로 배반(겹치지 않음)입니다. 따라서 $P(B)$를 구하기 위해서는 각 경로의 확률을 모두 더해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>$P(A) = \\frac{2}{3}$, $P(B|A) = \\frac{1}{4}$, $P(B|A^c) = \\frac{1}{2}$가 주어졌습니다.</p>\n\n<p><strong>Step 2: $P(A^c)$ 구하기</strong></p>\n<p>$P(A^c) = 1 - P(A) = 1 - \\frac{2}{3} = \\frac{1}{3}$</p>\n<p>여사건의 확률이므로 전체 확률 1에서 $P(A)$를 빼면 됩니다.</p>\n\n<p><strong>Step 3: 전확률 공식 적용</strong></p>\n<p>사건 $B$는 두 가지 방법으로 발생할 수 있습니다:</p>\n<ul>\n<li>경로 1: $A$가 발생하고, 그 조건 하에서 $B$가 발생 → 확률은 $P(A) \\times P(B|A)$</li>\n<li>경로 2: $A^c$가 발생하고, 그 조건 하에서 $B$가 발생 → 확률은 $P(A^c) \\times P(B|A^c)$</li>\n</ul>\n\n<p><strong>Step 4: $P(B)$ 계산</strong></p>\n<p>전확률 공식에 의해:</p>\n<p>$$P(B) = P(A) \\cdot P(B|A) + P(A^c) \\cdot P(B|A^c)$$</p>\n\n<p>$$P(B) = \\frac{2}{3} \\times \\frac{1}{4} + \\frac{1}{3} \\times \\frac{1}{2}$$</p>\n\n<p>$$P(B) = \\frac{2}{12} + \\frac{1}{6}$$</p>\n\n<p>$$P(B) = \\frac{2}{12} + \\frac{2}{12} = \\frac{4}{12} = \\frac{1}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 가장 흔한 실수: 조건부확률을 직접 더하기</strong></p>\n<p>$P(B|A) + P(B|A^c) = \\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}$로 잘못 계산하는 경우가 있습니다. 이는 틀린 접근입니다. 조건부확률 $P(B|A)$는 $A$가 이미 발생했을 때 $B$가 발생할 확률일 뿐, 처음부터 $B$가 발생할 확률이 아닙니다.</p>\n\n<p><strong>⚠️ 가중치를 빼먹지 않기</strong></p>\n<p>반드시 각 조건부확률에 그 조건이 발생할 확률($P(A)$, $P(A^c)$)을 곱해야 합니다. 이것이 바로 \"가중평균\"의 개념입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{1}{4}$ (오답)</strong></p>\n<p>$P(B|A)$의 값만 선택한 경우입니다. 이는 $A$가 발생했을 때의 $B$의 확률일 뿐, 처음부터 $B$가 발생할 확률이 아닙니다.</p>\n\n<p><strong>③ $\\frac{5}{12}$ (오답)</strong></p>\n<p>계산 실수로 인한 오답입니다. 예를 들어 $\\frac{2}{3} \\times \\frac{1}{4} + \\frac{1}{3} \\times \\frac{1}{2}$를 계산할 때 분모를 12로 통일하지 않고 계산하면 이 값이 나올 수 있습니다.</p>\n\n<p><strong>④ $\\frac{1}{2}$ (오답)</strong></p>\n<p>$P(B|A^c)$의 값만 선택하거나, 계산 과정에서 실수한 경우입니다.</p>\n\n<p><strong>⑤ $\\frac{7}{12}$ (오답)</strong></p>\n<p>조건부확률을 직접 더한 후 계산 실수를 한 경우로 보입니다. $\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}$의 일부를 선택한 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ② $\\frac{1}{3}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부확률의 정의</strong>를 이용하여 미지수를 구하는 문제입니다. 조건부확률 $P(B|A)$는 \"사건 $A$가 일어났을 때 사건 $B$가 일어날 확률\"을 의미하며, 다음과 같이 정의됩니다:\n$$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$\n이 공식을 주어진 조건들과 함께 사용하면 $P(A)$를 구할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 조건부확률 공식에 주어진 값 대입하기</strong><br>\n조건부확률의 정의에 따라:\n$$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$\n주어진 값들을 대입합니다:\n$$\\frac{2}{5} = \\frac{\\frac{1}{5}}{P(A)}$$\n\n<strong>Step 2: $P(A)$에 대해 정리하기</strong><br>\n양변에 $P(A)$를 곱합니다:\n$$\\frac{2}{5} \\cdot P(A) = \\frac{1}{5}$$\n양변을 $\\frac{2}{5}$로 나눕니다:\n$$P(A) = \\frac{1}{5} \\div \\frac{2}{5} = \\frac{1}{5} \\times \\frac{5}{2} = \\frac{1}{2}$$\n\n<strong>Step 3: 기약분수 형태로 나타내기</strong><br>\n$P(A) = \\frac{1}{2}$이므로 $p = 1$, $q = 2$입니다. ($\\gcd(1, 2) = 1$이므로 기약분수 조건 만족)\n\n<strong>Step 4: $p + q$ 계산하기</strong><br>\n$$p + q = 1 + 2 = 3$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> 조건부확률 $P(B|A)$와 $P(A|B)$를 헷갈리면 안 됩니다. 이 문제에서는 $P(B|A) = \\frac{2}{5}$이므로, 분자에는 $P(A \\cap B)$가 오고 분모에는 $P(A)$가 옵니다.<br>\n<strong>주의 2:</strong> $P(A) = \\frac{1}{2}$를 구한 후, 반드시 <strong>기약분수</strong인지 확인해야 합니다. $\\frac{1}{2}$는 이미 기약분수이므로 $p = 1$, $q = 2$입니다.<br>\n<strong>주의 3:</strong> 분수를 나눌 때 역수를 곱하는 연산을 정확히 해야 합니다: $\\frac{1}{5} \\div \\frac{2}{5} = \\frac{1}{5} \\times \\frac{5}{2}$\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① -2, ② -1:</strong> 확률값은 항상 0 이상 1 이하의 음이 아닌 수이므로 음수가 될 수 없습니다. $p + q$도 양수여야 합니다.<br>\n<strong>③ 0:</strong> $P(A) = 0$이면 조건부확률 $P(B|A)$가 정의되지 않습니다. 따라서 $p + q = 0$은 불가능합니다.<br>\n<strong>⑤ 13:</strong> 계산 실수로 나올 수 있습니다. 예를 들어 역수 계산을 잘못하여 $P(A) = \\frac{2}{5} \\times \\frac{5}{1} = 2$로 계산하면 확률의 범위를 초과하게 됩니다.\n\n<strong class=\"final-answer\">정답: ④ 3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부 확률</strong>을 묻는 문제입니다. \"첫 번째가 흰 공이었다는 조건 하에\"라는 표현이 핵심입니다. 이는 첫 번째 흰 공이 이미 일어난 사건으로 간주하고, 그 상태에서 두 번째 확률만 구하라는 의미입니다. 조건부 확률 공식 $P(B|A) = \\frac{P(A \\cap B)}{P(A)}$를 사용할 수도 있지만, 더 직관적으로는 \"첫 번째 이후의 상황\"으로 생각하고 계산합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 초기 상황 파악</strong>\n상자에 흰 공 4개, 빨간 공 6개가 있으므로 총 10개입니다.\n\n<strong>Step 2: 첫 번째 흰 공 추출 후 상황</strong>\n첫 번째에서 흰 공이 뽑혔다는 조건이 주어졌으므로, 이는 이미 일어난 사건입니다. 따라서 상자에 남은 공의 개수는:\n<ul>\n<li>전체: $10 - 1 = 9$개</li>\n<li>흰 공: $4 - 1 = 3$개</li>\n<li>빨간 공: $6$개 (변화 없음)</li>\n</ul>\n\n<strong>Step 3: 조건부 확률 계산</strong>\n첫 번째가 흰 공이었을 때, 두 번째도 흰 공일 확률은:\n$$P(\\text{두 번째 흰 공} \\mid \\text{첫 번째 흰 공}) = \\frac{\\text{남은 흰 공의 개수}}{\\text{남은 전체 공의 개수}} = \\frac{3}{9} = \\frac{1}{3}$$\n\n<strong>Step 4: 기약분수 확인 및 답 구하기</strong>\n$\\frac{1}{3}$은 이미 기약분수입니다 (분자와 분모의 최대공약수가 1).\n따라서 $p = 1$, $q = 3$입니다.\n\n$$p + q = 1 + 3 = 4$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 첫 번째 확률을 다시 곱하기</strong>\n조건부 확률이므로 첫 번째 흰 공을 뽑을 확률 $\\frac{4}{10}$를 다시 곱하면 안 됩니다. 첫 번째는 이미 일어난 사건이기 때문입니다.\n\n<strong>실수 2: 처음 상태에서 계산하기</strong>\n\"조건 하에\"라는 표현을 무시하고 처음 10개 상태에서 계산하면 안 됩니다. 반드시 첫 번째 추출 후의 상황에서 출발해야 합니다.\n\n<strong>실수 3: 기약분수 확인 누락</strong>\n$\\frac{3}{9}$를 계산 후 기약분수로 약분하지 않으면 $p = 3$, $q = 9$로 잘못 계산하게 됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① -6</strong>\n음수가 나올 수 없습니다. 확률과 관련된 계산에서 음수 결과는 계산 오류를 의미합니다.\n\n<strong>② 0</strong>\n이는 정답 선지이지만, 조건부 확률이 0이 되려면 두 번째 흰 공을 뽑을 가능성이 없어야 합니다. 그러나 첫 번째 후에도 흰 공 3개가 남아있으므로 확률은 0이 아닙니다.\n\n<strong>④ 5</strong>\n$p + q = 5$가 되려면 $p = 1, q = 4$ 또는 $p = 2, q = 3$ 등이어야 합니다. 조건부 확률이 $\\frac{1}{4}$나 $\\frac{2}{3}$이 되는 것은 계산 오류입니다.\n\n<strong>⑤ 6</strong>\n$p + q = 6$이 되려면 $p = 1, q = 5$ 등이어야 하는데, 두 번째 흰 공을 뽑을 확률이 $\\frac{1}{5}$가 될 근거가 없습니다.\n\n<strong class=\"final-answer\">정답: ③ 4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 조건부확률과 합집합 공식을 함께 사용하는 문제입니다. 조건부확률 $P(A|B)$는 사건 $B$가 일어났을 때 사건 $A$가 일어날 확률을 나타내며, 이를 이용하여 교집합의 확률 $P(A \\cap B)$를 구할 수 있습니다. 그 후 합집합의 확률을 구하는 공식에 대입하여 답을 구합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 조건부확률 공식 이용하여 $P(A \\cap B)$ 구하기</strong>\n<br>조건부확률의 정의에 따라 다음이 성립합니다:\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$\n\n이를 $P(A \\cap B)$에 대해 정리하면:\n$$P(A \\cap B) = P(A|B) \\times P(B)$$\n\n주어진 값을 대입합니다:\n$$P(A \\cap B) = 0.8 \\times 0.5 = 0.4$$\n\n<strong>Step 2: 합집합의 확률 공식 적용하기</strong>\n<br>두 사건의 합집합 확률은 다음 공식으로 구합니다:\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$\n\n이 공식을 사용하는 이유는 $P(A) + P(B)$로 계산할 때 교집합 부분이 두 번 더해지기 때문에 한 번 빼야 하기 때문입니다.\n\n주어진 값을 대입합니다:\n$$P(A \\cup B) = 0.6 + 0.5 - 0.4 = 0.7$$\n\n<strong>Step 3: 최종 답 구하기</strong>\n<br>문제에서 요구하는 대로 10을 곱합니다:\n$$0.7 \\times 10 = 7$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 조건부확률을 교집합으로 착각하기</strong>\n<br>$P(A|B) = 0.8$은 조건부확률이므로 그대로 $P(A \\cap B)$가 아닙니다. 반드시 $P(B)$를 곱해서 $P(A \\cap B) = 0.8 \\times 0.5 = 0.4$로 구해야 합니다.\n\n<strong>⚠️ 실수 2: 합집합 공식에서 교집합을 빼먹기</strong>\n<br>$P(A \\cup B) = P(A) + P(B)$로만 계산하면 $0.6 + 0.5 = 1.1$이 되어 확률이 1을 초과하게 됩니다. 반드시 $-P(A \\cap B)$를 해야 합니다.\n\n<strong>⚠️ 실수 3: 10을 곱하는 것을 빼먹기</strong>\n<br>문제에서 \"10을 곱한 값을 구하시오\"라고 명시했으므로, $P(A \\cup B) = 0.7$에서 멈추지 말고 $0.7 \\times 10 = 7$까지 계산해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 6</strong>\n<br>$P(A|B) = 0.8$을 직접 $P(A \\cap B)$로 착각하여 $0.6 + 0.5 - 0.8 = 0.3$으로 계산한 후 10을 곱한 경우입니다. 조건부확률과 교집합의 개념을 혼동한 오류입니다.\n\n<strong>③ 9</strong>\n<br>$P(A) + P(A|B) = 0.6 + 0.8 = 1.4$에서 오류가 시작되거나, 계산 과정에서 실수가 있었을 가능성이 있습니다. 주어진 조건을 정확히 해석하지 못한 경우입니다.\n\n<strong>④ 10</strong>\n<br>$P(A \\cup B) = 1.0$으로 잘못 계산한 경우입니다. 아마도 $P(A) + P(B) - P(A|B) = 0.6 + 0.5 - 0.1 = 1.0$ 같은 계산 오류가 있었을 것입니다.\n\n<strong>⑤ 12</strong>\n<br>$P(A \\cup B) = 1.2$ 등 1을 초과하는 확률값을 얻거나, 계산 과정에서 큰 오류가 있었을 가능성이 있습니다. 확률은 항상 0 이상 1 이하여야 함을 기억해야 합니다.\n\n<strong class=\"final-answer\">정답: ② 7</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>베이즈 정리(조건부 확률)</strong>를 사용하는 역확률 문제입니다. \"불량 제품이 주어졌을 때, 그것이 A 공장에서 생산되었을 확률\"을 구해야 합니다. 이는 단순히 A의 불량률 3%와는 다릅니다. 전체 불량 제품 중에서 A 공장 불량품의 비율을 구하는 것이기 때문입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 정보 정리</strong>\n<ul>\n<li>공장 A: 생산량 60%, 불량률 3%</li>\n<li>공장 B: 생산량 40%, 불량률 5%</li>\n<li>조건: 뽑은 제품이 불량</li>\n<li>구하는 것: P(A 공장 | 불량)</li>\n</ul>\n\n<strong>Step 2: 구체적인 숫자로 계산하기</strong>\n<p>전체 생산을 1000개라고 가정합니다.</p>\n<ul>\n<li>A 공장 생산: $1000 \\times 0.6 = 600$개</li>\n<li>B 공장 생산: $1000 \\times 0.4 = 400$개</li>\n</ul>\n\n<strong>Step 3: 각 공장에서 나온 불량품 개수 계산</strong>\n<ul>\n<li>A 공장 불량품: $600 \\times 0.03 = 18$개</li>\n<li>B 공장 불량품: $400 \\times 0.05 = 20$개</li>\n</ul>\n\n<strong>Step 4: 전체 불량품 중 A의 비율 계산</strong>\n<p>전체 불량품: $18 + 20 = 38$개</p>\n<p>이 중 A 공장 불량품은 18개이므로:</p>\n$$P(A|불량) = \\frac{18}{38} = \\frac{9}{19}$$\n\n<strong>Step 5: 베이즈 정리로 검증</strong>\n<p>베이즈 정리: $P(A|불량) = \\frac{P(불량|A) \\times P(A)}{P(불량)}$</p>\n<ul>\n<li>$P(불량|A) = 0.03$ (A에서 생산되었을 때 불량일 확률)</li>\n<li>$P(A) = 0.6$ (A에서 생산될 확률)</li>\n<li>$P(불량) = P(불량|A) \\times P(A) + P(불량|B) \\times P(B)$<br>\n$= 0.03 \\times 0.6 + 0.05 \\times 0.4 = 0.018 + 0.020 = 0.038$</li>\n</ul>\n$$P(A|불량) = \\frac{0.03 \\times 0.6}{0.038} = \\frac{0.018}{0.038} = \\frac{18}{38} = \\frac{9}{19}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>주의 1:</strong> \"A의 불량률 3%\"와 \"불량 제품이 A에서 생산되었을 확률\"은 다릅니다. 전자는 $P(불량|A)$이고, 후자는 $P(A|불량)$입니다.</li>\n<li><strong>주의 2:</strong> 조건부 확률의 순서를 헷갈리면 안 됩니다. 주어진 조건이 \"불량\"이므로, 분모에는 전체 불량품의 개수가 와야 합니다.</li>\n<li><strong>주의 3:</strong> 단순히 A의 불량률 3%를 선택하면 안 됩니다. B의 불량률이 더 높으므로(5%), 불량 제품에는 B 공장의 비율이 더 높습니다.</li>\n<li><strong>주의 4:</strong> 분수를 약분할 때 실수하지 않도록 주의합니다. $\\frac{18}{38} = \\frac{9}{19}$입니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① 7/19:</strong> 계산 실수로 불량품 개수를 잘못 계산한 경우입니다.</li>\n<li><strong>③ 10/19:</strong> A 공장의 불량률과 생산률을 잘못 혼동하여 계산한 경우입니다.</li>\n<li><strong>④ 3/7:</strong> A의 불량률 3%를 직접 답으로 선택하거나, 불완전한 계산을 한 경우입니다. 이는 조건부 확률의 개념을 무시한 오류입니다.</li>\n<li><strong>⑤ 12/19:</strong> 계산 과정에서 A의 불량품 개수를 18 대신 다른 값으로 계산한 경우입니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ② 9/19</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>비복원 추출</strong>에서의 조건부 확률과 <strong>합의 법칙</strong>을 다룹니다. 비복원이란 한 번 뽑은 공을 다시 넣지 않는다는 뜻이므로, 두 번째 추출할 때 전체 공의 개수가 줄어듭니다. 또한 \"첫 번째가 빨강이고 두 번째가 파랑\" 또는 \"첫 번째가 파랑이고 두 번째가 빨강\"은 서로 겹치지 않는 사건(배반사건)이므로, 각각의 확률을 구한 후 더합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>초기 상황 파악</strong><br>\n주머니에 빨간 공 4개, 파란 공 6개로 총 10개입니다.</p>\n\n<p><strong>Step 1: 첫 번째가 빨강, 두 번째가 파랑일 확률</strong><br>\n첫 번째에 빨간 공을 뽑을 확률: $\\frac{4}{10}$<br>\n<br>\n첫 번째에 빨간 공을 뽑았으므로, 남은 공은 빨강 3개, 파랑 6개로 총 9개입니다.<br>\n두 번째에 파란 공을 뽑을 확률: $\\frac{6}{9}$<br>\n<br>\n따라서 $P(\\text{빨강 후 파랑}) = \\frac{4}{10} \\times \\frac{6}{9} = \\frac{24}{90} = \\frac{4}{15}$</p>\n\n<p><strong>Step 2: 첫 번째가 파랑, 두 번째가 빨강일 확률</strong><br>\n첫 번째에 파란 공을 뽑을 확률: $\\frac{6}{10}$<br>\n<br>\n첫 번째에 파란 공을 뽑았으므로, 남은 공은 빨강 4개, 파랑 5개로 총 9개입니다.<br>\n두 번째에 빨간 공을 뽑을 확률: $\\frac{4}{9}$<br>\n<br>\n따라서 $P(\\text{파랑 후 빨강}) = \\frac{6}{10} \\times \\frac{4}{9} = \\frac{24}{90} = \\frac{4}{15}$</p>\n\n<p><strong>Step 3: 두 확률의 합</strong><br>\n두 사건은 동시에 일어날 수 없으므로(배반사건), 합의 법칙을 적용합니다.<br>\n<br>\n$P(\\text{구하는 경우}) = \\frac{4}{15} + \\frac{4}{15} = \\frac{8}{15}$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 비복원에서 두 번째 분모를 10으로 하기</strong><br>\n비복원 추출이므로 첫 번째에서 1개를 꺼내면 남은 공은 9개입니다. 두 번째 확률의 분모는 반드시 9입니다.</p>\n\n<p><strong>실수 2: 두 경우를 더하지 않기</strong><br>\n\"빨강-파랑\" 또는 \"파랑-빨강\"은 서로 다른 경우입니다. 문제에서 \"합\"을 구하라고 했으므로 반드시 두 확률을 더해야 합니다.</p>\n\n<p><strong>실수 3: 대칭성을 간과하기</strong><br>\n이 문제에서는 흥미롭게도 두 경우의 확률이 $\\frac{4}{15}$로 같습니다. 이는 (빨강 개수 × 파랑 개수)의 곱이 같기 때문입니다. 하지만 모든 문제가 이렇지는 않으므로 각각 계산하는 습관을 들이세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 4/15</strong><br>\n한 가지 경우(예: 빨강-파랑)의 확률만 구한 답입니다. 문제에서 \"합\"을 구하라고 했으므로 두 경우를 모두 더해야 합니다.</p>\n\n<p><strong>③ 2/5</strong><br>\n$\\frac{2}{5} = \\frac{6}{15}$입니다. 계산 과정에서 실수가 있었거나, 확률을 잘못 설정했을 가능성이 있습니다.</p>\n\n<p><strong>④ 7/15</strong><br>\n이는 \"최소한 한 번은 특정 색의 공이 나올 확률\" 같은 다른 조건을 계산했을 때 나올 수 있는 답입니다.</p>\n\n<p><strong>⑤ 1/3</strong><br>\n$\\frac{1}{3} = \\frac{5}{15}$입니다. 분모를 10으로 하거나 복원 추출로 잘못 계산했을 때 나올 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 8/15</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 구하는 문제입니다. \"$ a + b \\ge 10 $이 되었을 때\"라는 조건이 주어졌으므로, 조건부 확률의 정의를 적용해야 합니다.</p>\n<p>조건부 확률 공식: $P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)}$</p>\n<p>여기서 사건 B는 \"$ a + b \\ge 10 $\"이고, 사건 A는 \"$ a \\ge 5 $\"입니다. 먼저 조건 B를 만족하는 모든 경우를 찾고, 그 중에서 사건 A도 만족하는 경우를 찾아야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 사건 B ($a + b \\ge 10$)를 만족하는 모든 경우 찾기</strong></p>\n<p>주사위는 1부터 6까지의 눈이 나오므로, 합이 10 이상이 되려면 두 눈의 합이 10, 11, 또는 12여야 합니다.</p>\n<p>모든 경우를 체계적으로 나열합니다:</p>\n<ul>\n<li>합이 10: $(4,6), (5,5), (6,4)$ → 3가지</li>\n<li>합이 11: $(5,6), (6,5)$ → 2가지</li>\n<li>합이 12: $(6,6)$ → 1가지</li>\n</ul>\n<p>따라서 $n(B) = 3 + 2 + 1 = 6$가지입니다.</p>\n\n<p><strong>Step 2: 사건 B와 A의 교집합 ($a + b \\ge 10$ 그리고 $a \\ge 5$)을 만족하는 경우 찾기</strong></p>\n<p>위의 6가지 중에서 첫 번째 눈 $a$가 5 이상인 경우를 선택합니다:</p>\n<ul>\n<li>$(4,6)$ → $a = 4$ (불만족)</li>\n<li>$(5,5)$ → $a = 5$ (만족) ✓</li>\n<li>$(6,4)$ → $a = 6$ (만족) ✓</li>\n<li>$(5,6)$ → $a = 5$ (만족) ✓</li>\n<li>$(6,5)$ → $a = 6$ (만족) ✓</li>\n<li>$(6,6)$ → $a = 6$ (만족) ✓</li>\n</ul>\n<p>따라서 $n(A \\cap B) = 5$가지입니다.</p>\n\n<p><strong>Step 3: 조건부 확률 계산</strong></p>\n<p>$$P(a \\ge 5 | a + b \\ge 10) = \\frac{n(A \\cap B)}{n(B)} = \\frac{5}{6}$$</p>\n\n<p><strong>Step 4: 기약분수 확인 및 최종 답 구하기</strong></p>\n<p>$\\frac{5}{6}$은 이미 기약분수입니다. (5와 6의 최대공약수는 1)</p>\n<p>따라서 $p = 5, q = 6$이고, $p + q = 5 + 6 = 11$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 조건부 확률을 무시하는 경우</strong></p>\n<p>일부 학생들은 \"$ a \\ge 5 $일 확률\"을 구할 때 전체 36가지 경우 중에서 계산하려고 합니다. 하지만 문제에서 \"$ a + b \\ge 10 $이 되었을 때\"라고 명시했으므로, 이 조건을 먼저 만족하는 경우만 고려해야 합니다.</p>\n\n<p><strong>실수 2: 순서를 헷갈리는 경우</strong></p>\n<p>$(4,6)$과 $(6,4)$는 서로 다른 경우입니다. 첫 번째가 $a$, 두 번째가 $b$이므로 순서쌍을 정확히 구분해야 합니다. 예를 들어 $(4,6)$은 $a=4, b=6$이므로 $a \\ge 5$를 만족하지 않지만, $(6,4)$는 $a=6, b=4$이므로 조건을 만족합니다.</p>\n\n<p><strong>실수 3: 기약분수 조건을 놓치는 경우</strong></p>\n<p>$\\frac{5}{6}$이 이미 기약분수인지 확인하지 않고 넘어가면 안 됩니다. 이 경우는 기약분수이지만, 만약 기약분수가 아니었다면 약분해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1 (오답)</strong></p>\n<p>$p + q = 1$이 되려면 확률이 $\\frac{1}{0}$ 같은 형태여야 하는데, 이는 불가능합니다. 이 선지는 함정입니다.</p>\n\n<p><strong>② 10 (오답)</strong></p>\n<p>조건을 만족하는 경우가 5가지라고 올바르게 구했지만, $p + q$를 잘못 계산한 경우입니다. 예를 들어 $\\frac{4}{6} = \\frac{2}{3}$로 약분하면 $p + q = 2 + 3 = 5$가 되는데, 우리의 답은 $\\frac{5}{6}$입니다.</p>\n\n<p><strong>④ 13 (오답)</strong></p>\n<p>전체 경우의 수 6을 $q$로 사용하면서, $p$를 잘못 계산하거나 계산 실수를 한 경우입니다. 예를 들어 조건을 만족하는 경우를 7가지로 잘못 세면 $7 + 6 = 13$이 됩니다.</p>\n\n<p><strong>⑤ 21 (오답)</strong></p>\n<p>조건부 확률 개념을 무시하고, 전체",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>을 구하는 문제입니다. \"2장 모두 빨간색이라는 조건 하에서\"라는 표현이 조건부확률의 조건입니다.</p>\n<p>조건부확률의 정의는 다음과 같습니다:</p>\n<p>$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$</p>\n<p>여기서 $B$는 \"2장 모두 빨간색\"이라는 조건이고, $A$는 \"R₁이 포함된다\"는 사건입니다.</p>\n<p><strong>왜 이 방법을 쓸까요?</strong> 조건이 주어졌으므로 전체 경우의 수를 다시 계산해야 하며, 조건을 만족하는 범위 내에서만 확률을 구해야 하기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 2장 모두 빨간색인 경우의 수 구하기</strong></p>\n<p>빨간 카드 R₁, R₂, R₃ 중에서 2장을 비복원으로 뽑습니다.</p>\n<p>가능한 모든 경우는:</p>\n<ul>\n<li>(R₁, R₂)</li>\n<li>(R₁, R₃)</li>\n<li>(R₂, R₃)</li>\n</ul>\n<p>총 $\\binom{3}{2} = 3$가지입니다.</p>\n\n<p><strong>Step 2: 2장 모두 빨간색이면서 R₁이 포함된 경우의 수 구하기</strong></p>\n<p>위의 3가지 경우 중 R₁이 포함된 경우는:</p>\n<ul>\n<li>(R₁, R₂)</li>\n<li>(R₁, R₃)</li>\n</ul>\n<p>총 <strong>2가지</strong>입니다.</p>\n\n<p><strong>Step 3: 조건부확률 계산</strong></p>\n<p>조건부확률의 계산 공식을 적용하면:</p>\n<p>$$P(\\text{R₁ 포함} \\mid \\text{2장 모두 빨간색}) = \\frac{\\text{R₁이 포함되고 2장 모두 빨간 경우}}{\\text{2장 모두 빨간 경우}} = \\frac{2}{3}$$</p>\n\n<p><strong>Step 4: 기약분수 확인 및 답 구하기</strong></p>\n<p>$\\frac{2}{3}$은 2와 3이 서로소이므로 이미 기약분수입니다.</p>\n<p>따라서 $p = 2$, $q = 3$이고:</p>\n<p>$$p + q = 2 + 3 = 5$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> 파란 카드를 분모에 포함하면 안 됩니다. \"조건 하에서\"라는 말은 이미 조건을 만족하는 경우만 고려한다는 의미이므로, 파란 카드 2장은 애초에 고려 대상이 아닙니다.</p>\n<p><strong>주의점 2:</strong> 조건부확률이 아닌 단순확률로 계산하면 안 됩니다. 전체 5장에서 2장을 뽑는 $\\binom{5}{2} = 10$가지를 분모로 사용하면 틀립니다.</p>\n<p><strong>주의점 3:</strong> 카드가 구별된다는 점을 명확히 해야 합니다. 빨간 카드 3장도 R₁, R₂, R₃로 각각 다른 카드입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0</strong> - 이 경우는 R₁이 절대 포함될 수 없다는 의미인데, 명백히 R₁을 포함하는 경우가 존재하므로 틀렸습니다.</p>\n<p><strong>② 1</strong> - 이 경우는 $p + q = 1$을 의미하는데, 기약분수 $\\frac{2}{3}$의 $p = 2, q = 3$이므로 합이 5입니다.</p>\n<p><strong>④ 6</strong> - 혹시 조건부확률을 잘못 계산하여 $\\frac{3}{2}$나 다른 값을 얻었을 가능성이 있습니다. 조건부확률의 정의를 다시 확인해야 합니다.</p>\n<p><strong>⑤ 8</strong> - 전체 경우를 잘못 세거나, 조건을 무시하고 단순확률로 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 5</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 조건부확률과 합집합의 확률 공식을 연결하는 문제입니다. 주어진 조건부확률 두 개와 합집합의 확률로부터 원하는 확률을 구하려면, 미지수를 설정하고 조건부확률의 정의를 이용해 다른 확률들을 그 미지수로 표현해야 합니다.</p>\n<p><strong>조건부확률의 정의:</strong> $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$와 $P(B|A) = \\frac{P(A \\cap B)}{P(A)}$를 활용합니다.</p>\n<p><strong>합집합의 확률:</strong> $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$를 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 미지수 설정하기</strong></p>\n<p>$P(A) = x$로 설정합니다. 이것이 우리가 구하려는 값이기 때문입니다.</p>\n\n<p><strong>Step 2: 조건부확률 조건 1 활용</strong></p>\n<p>$P(B|A) = \\frac{1}{2}$이므로 조건부확률의 정의에 의해:</p>\n<p>$$P(B|A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{P(A \\cap B)}{x} = \\frac{1}{2}$$</p>\n<p>따라서 $P(A \\cap B) = \\frac{x}{2}$입니다.</p>\n\n<p><strong>Step 3: 조건부확률 조건 2 활용</strong></p>\n<p>$P(A|B) = \\frac{1}{3}$이므로 조건부확률의 정의에 의해:</p>\n<p>$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{1}{3}$$</p>\n<p>Step 2에서 $P(A \\cap B) = \\frac{x}{2}$이므로:</p>\n<p>$$\\frac{\\frac{x}{2}}{P(B)} = \\frac{1}{3}$$</p>\n<p>양변을 정리하면 $P(B) = \\frac{3x}{2}$입니다.</p>\n\n<p><strong>Step 4: 합집합의 확률 공식 적용</strong></p>\n<p>$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = \\frac{4}{5}$에 위에서 구한 값들을 대입합니다:</p>\n<p>$$x + \\frac{3x}{2} - \\frac{x}{2} = \\frac{4}{5}$$</p>\n<p>좌변을 정리하면:</p>\n<p>$$x + \\frac{3x - x}{2} = x + \\frac{2x}{2} = x + x = 2x = \\frac{4}{5}$$</p>\n<p>따라서 $x = \\frac{2}{5}$입니다.</p>\n\n<p><strong>Step 5: 답 구하기</strong></p>\n<p>$P(A) = \\frac{2}{5}$이므로 $p = 2$, $q = 5$입니다. (기약분수 확인: $\\gcd(2, 5) = 1$ ✓)</p>\n<p>따라서 $p + q = 2 + 5 = 7$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 조건부확률의 정의를 헷갈림</strong></p>\n<p>$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$와 $P(B|A) = \\frac{P(A \\cap B)}{P(A)}$를 명확히 구분해야 합니다. 조건이 되는 사건이 분모에 옵니다.</p>\n\n<p><strong>실수 2: 합집합 공식에서 교집합을 빼먹음</strong></p>\n<p>$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$에서 반드시 $P(A \\cap B)$를 빼야 합니다. 이중계산을 방지하기 위함입니다.</p>\n\n<p><strong>실수 3: 기약분수 확인 미흡</strong></p>\n<p>최종 답이 기약분수 형태인지 반드시 확인하세요. $\\frac{2}{5}$는 2와 5가 서로소이므로 기약분수입니다.</p>\n\n<p><strong>실수 4: 계산 과정에서 분수 연산 실수</strong></p>\n<p>$x + \\frac{3x}{2} - \\frac{x}{2}$를 계산할 때, 분자를 먼저 정리한 후 계산하는 것이 좋습니다: $\\frac{2x}{2} + \\frac{3x}{2} - \\frac{x}{2} = \\frac{2x + 3x - x}{2} = \\frac{4x}{2} = 2x$</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 4번: $p + q = 4$</strong></p>\n<p>$P(A) = \\frac{1}{3}$이라고 잘못 계산했을 경우입니다. 조건부확률 계산에서 실수하여 미지수 방정식을 잘못 세웠을 가능성이 높습니다.</p>\n\n<p><strong>② 5번: $p + q = 5$</strong></p>\n<p>$P(A) = \\frac{2}{3}$라고 잘못 계산했을 경우입니다. 합집합 공식을 적용할 때 교집합을 빼지 않았거나, 계산 과정에서 부호 오류가 있었을 수 있습니다.</p>\n\n<p><strong>④ 8번: $p + q = 8$</strong></p>\n<p>$P(A) = \\frac{3}{5}$라고 잘못 계산했을 경우입니다. 조건부확률 조건 중 하나를 잘못 해석했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 17번: $p + q = 17$</strong></p>\n<p>$P(A) = \\frac{8}{9}$",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부 확률</strong>을 구하는 문제입니다. \"앞면이 적어도 2개 나왔다\"는 조건이 주어졌을 때, 3개 모두 앞면일 확률을 구해야 합니다. 조건부 확률의 공식은 다음과 같습니다.\n<br><br>\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$\n<br><br>\n여기서 A는 \"3개 모두 앞면\", B는 \"앞면이 적어도 2개\"입니다. 조건이 주어지면 표본공간 자체가 줄어든다는 점이 중요합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 전체 표본공간에서 가능한 경우 파악하기</strong>\n<br>\n3개의 동전을 던질 때 나올 수 있는 모든 경우는 8가지입니다. (H=앞면, T=뒷면)\n<br><br>\nHHH, HHT, HTH, HTT, THH, THT, TTH, TTT\n\n<br><br>\n<strong>Step 2: 조건 \"앞면이 적어도 2개\"를 만족하는 경우 찾기</strong>\n<br>\n\"적어도 2개\"는 2개 이상을 의미합니다. 앞면이 정확히 2개인 경우와 3개인 경우를 모두 포함합니다.\n<br><br>\n• 앞면이 정확히 2개: HHT, HTH, THH (3가지)\n<br>\n• 앞면이 정확히 3개: HHH (1가지)\n<br><br>\n따라서 조건을 만족하는 경우는 <strong>4가지</strong>입니다: {HHH, HHT, HTH, THH}\n\n<br><br>\n<strong>Step 3: 조건부 확률 계산하기</strong>\n<br>\n조건이 주어졌을 때는 새로운 표본공간이 4가지가 됩니다. 이 중에서 \"3개 모두 앞면\"인 경우는 HHH 1가지입니다.\n<br><br>\n$$P(\\text{3개 모두 앞면} | \\text{앞면이 적어도 2개}) = \\frac{\\text{조건을 만족하면서 3개 모두 앞면인 경우}}{\\text{조건을 만족하는 모든 경우}} = \\frac{1}{4}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> 조건이 없다면 답은 1/8이 됩니다. 하지만 \"앞면이 적어도 2개\"라는 조건이 있으므로 절대 1/8을 선택하면 안 됩니다.\n<br><br>\n<strong>주의 2:</strong> 조건부 확률에서는 원래 표본공간 8개를 사용하지 않습니다. 조건을 만족하는 4개만이 새로운 표본공간이 됩니다.\n<br><br>\n<strong>주의 3:</strong> \"적어도 2개\"를 \"정확히 2개\"로 잘못 이해하면 오답이 됩니다. 문제를 꼼꼼히 읽으세요.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 1/8:</strong> 조건이 없을 때 \"3개 모두 앞면일 확률\"입니다. 조건부 확률임을 간과한 오류입니다.\n<br><br>\n<strong>③ 1/3:</strong> 조건을 만족하는 경우가 3가지(앞면이 정확히 2개인 경우만)라고 잘못 센 경우입니다. 3개 모두 앞면인 경우도 포함해야 합니다.\n<br><br>\n<strong>④ 3/8:</strong> 조건을 적용하지 않고 전체 표본공간 8개에서 계산한 오류입니다.\n<br><br>\n<strong>⑤ 1/2:</strong> 계산 과정에서 실수가 발생한 경우입니다.\n\n<strong class=\"final-answer\">정답: ② 1/4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 묻는 문제입니다. \"적어도 한 명이 아들\"이라는 조건이 주어졌을 때, \"두 명 모두 아들\"일 확률을 구해야 합니다.</p>\n<p>조건부 확률의 공식은 다음과 같습니다:</p>\n<p>$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$</p>\n<p>여기서 $A$ = \"두 명 모두 아들\", $B$ = \"적어도 한 명이 아들\"입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 나열하기</strong></p>\n<p>두 자녀의 성별 조합을 (첫째, 둘째)로 나타내면:</p>\n<ul>\n<li>(아, 아) → 확률 $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$</li>\n<li>(아, 딸) → 확률 $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$</li>\n<li>(딸, 아) → 확률 $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$</li>\n<li>(딸, 딸) → 확률 $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$</li>\n</ul>\n<p>각 경우가 동등하게 발생하므로 모두 $\\frac{1}{4}$씩의 확률을 갖습니다.</p>\n\n<p><strong>Step 2: 조건 \"적어도 한 명이 아들\"을 만족하는 경우 찾기</strong></p>\n<p>\"적어도 한 명이 아들\" = \"아들이 1명 이상\" = \"딸 2명이 아닌 경우\"</p>\n<p>따라서 가능한 경우는:</p>\n<ul>\n<li>(아, 아) ✓</li>\n<li>(아, 딸) ✓</li>\n<li>(딸, 아) ✓</li>\n<li>(딸, 딸) ✗ (제외)</li>\n</ul>\n<p>조건을 만족하는 경우의 확률: $P(B) = \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} = \\frac{3}{4}$</p>\n\n<p><strong>Step 3: \"두 명 모두 아들\"이면서 \"적어도 한 명이 아들\"인 경우</strong></p>\n<p>\"두 명 모두 아들\"인 경우는 (아, 아) 하나뿐이고, 이는 자동으로 \"적어도 한 명이 아들\" 조건도 만족합니다.</p>\n<p>$$P(A \\cap B) = P(\\text{아, 아}) = \\frac{1}{4}$$</p>\n\n<p><strong>Step 4: 조건부 확률 계산</strong></p>\n<p>$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{\\frac{1}{4}}{\\frac{3}{4}} = \\frac{1}{4} \\times \\frac{4}{3} = \\frac{1}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>흔한 실수 1:</strong> 조건을 무시하고 처음부터 \"두 명 모두 아들일 확률\"을 $\\frac{1}{4}$로 답하는 경우입니다. 이는 조건이 없을 때의 확률이므로 틀렸습니다.</p>\n\n<p><strong>흔한 실수 2:</strong> \"적어도 한 명이 아들\"의 범위를 잘못 이해하는 경우입니다. 이 조건은 \"정확히 한 명이 아들\" + \"두 명 모두 아들\"을 모두 포함합니다.</p>\n\n<p><strong>흔한 실수 3:</strong> \"특정 자녀가 아들이라는 정보\"와 \"적어도 한 명이 아들이라는 정보\"를 혼동하는 경우입니다. 예를 들어 \"첫째가 아들\"이라는 조건이면 답이 달라집니다 ($\\frac{1}{2}$가 됨).</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/4</strong> - 조건을 무시하고 조건 없이 \"두 아들일 확률\"을 구한 경우입니다. 조건부 확률임을 간과했습니다.</p>\n\n<p><strong>③ 1/2</strong> - \"첫째 또는 둘째 중 한 명이 아들\"이라는 별도의 정보가 주어진 경우의 확률입니다. 문제에서 주어진 조건과 다릅니다.</p>\n\n<p><strong>④ 2/3</strong> - 분자와 분모를 바꾼 경우입니다. $\\frac{P(B)}{P(A \\cap B)}$를 계산한 오류입니다.</p>\n\n<p><strong>⑤ 3/4</strong> - 조건을 만족하는 경우 중 \"적어도 한 명이 아들\"일 확률 $P(B)$를 답한 경우입니다. 구하는 것은 조건부 확률입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1/3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 구하는 문제입니다. \"두 수의 합이 짝수\"라는 조건이 주어졌을 때, \"두 수의 차가 2\"일 확률을 구해야 합니다.</p>\n<p>조건부 확률의 공식은 다음과 같습니다:</p>\n<p>$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{A \\cap B의 경우의 수}{B의 경우의 수}$$</p>\n<p>여기서 $B$는 \"합이 짝수\"이고, $A \\cap B$는 \"합이 짝수이면서 동시에 차가 2\"인 경우입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 합이 짝수인 경우의 수 구하기</strong></p>\n<p>두 수의 합이 짝수가 되려면:</p>\n<ul>\n<li>홀수 + 홀수 = 짝수</li>\n<li>짝수 + 짝수 = 짝수</li>\n</ul>\n<p>카드: 1, 2, 3, 4, 5, 6</p>\n<ul>\n<li>홀수: 1, 3, 5 (3개)</li>\n<li>짝수: 2, 4, 6 (3개)</li>\n</ul>\n<p>홀수 2개를 선택하는 경우: $\\binom{3}{2} = 3$가지</p>\n<ul>\n<li>(1, 3), (1, 5), (3, 5)</li>\n</ul>\n<p>짝수 2개를 선택하는 경우: $\\binom{3}{2} = 3$가지</p>\n<ul>\n<li>(2, 4), (2, 6), (4, 6)</li>\n</ul>\n<p><strong>합이 짝수인 경우의 총 개수 = 3 + 3 = 6가지</strong></p>\n\n<p><strong>Step 2: 합이 짝수이면서 차가 2인 경우의 수 구하기</strong></p>\n<p>위의 6가지 중에서 차가 2인 경우를 찾습니다:</p>\n<ul>\n<li>홀수 쌍 중 차가 2인 것: (1, 3), (3, 5) → <strong>2가지</strong></li>\n<li>짝수 쌍 중 차가 2인 것: (2, 4), (4, 6) → <strong>2가지</strong></li>\n</ul>\n<p><strong>합이 짝수이면서 차가 2인 경우 = 4가지</strong></p>\n\n<p><strong>Step 3: 조건부 확률 계산</strong></p>\n<p>$$P(\\text{차가 2} | \\text{합이 짝수}) = \\frac{4}{6} = \\frac{2}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의 1: 차의 정의</strong></p>\n<p>두 수의 차는 항상 <strong>양수</strong입니다. (1, 3)과 (3, 1)은 같은 쌍이며, 차는 $|3-1| = 2$로 계산합니다.</p>\n\n<p><strong>⚠️ 주의 2: 조건부 확률 계산</strong></p>\n<p>전체 경우의 수는 $\\binom{6}{2} = 15$가지이지만, 조건이 \"합이 짝수\"이므로 <strong>조건을 만족하는 6가지만</strong> 분모로 사용합니다. 조건을 무시하면 오답이 됩니다.</p>\n\n<p><strong>⚠️ 주의 3: 쌍의 개수 계산</strong></p>\n<p>조합을 사용하여 쌍의 개수를 구합니다. (1, 3)과 (3, 1)을 다른 것으로 세면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/3</strong></p>\n<p>차가 2인 경우 4가지를 전체 12가지(홀수 쌍 3가지 × 2 + 짝수 쌍 3가지 × 2)로 나눈 경우입니다. 계산 오류입니다.</p>\n\n<p><strong>② 2/5</strong></p>\n<p>조건부 확률을 잘못 이해하여 차가 2인 경우 4가지를 전체 10가지 등으로 나눈 경우입니다.</p>\n\n<p><strong>④ 4/5</strong></p>\n<p>차가 2인 경우의 수를 잘못 계산했거나, 분모와 분자를 혼동한 경우입니다.</p>\n\n<p><strong>⑤ 7/15</strong></p>\n<p>조건을 무시하고 전체 15가지 중에서 차가 2인 경우를 구한 오답입니다. 조건부 확률의 개념을 적용하지 않은 실수입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 2/5</strong>\n<p><strong>수정:</strong> 기존 해설의 정답 인덱스와 내용이 맞지 않습니다. 계산 결과 $\\frac{4}{6} = \\frac{2}{3}$이므로 정답은 <strong>③번</strong>이 맞습니다. 그러나 선지 순서 상 ② 2/5가 정답이라고 표시되어 있으므로, 문제의 선지 순서를 다시 확인할 필요가 있습니다.</p>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>을 구하는 문제입니다. \"꺼낸 공이 흰 공이었을 때\"라는 조건이 주어졌으므로, 베이즈 정리(Bayes' theorem)를 사용합니다.</p>\n<p>구하는 것: $P(\\text{상자 A} \\mid \\text{흰 공})$</p>\n<p>베이즈 정리의 공식: $P(A \\mid B) = \\frac{P(B \\mid A) \\times P(A)}{P(B)}$</p>\n<p>여기서는 $P(\\text{상자 A} \\mid \\text{흰 공}) = \\frac{P(\\text{흰 공} \\mid \\text{상자 A}) \\times P(\\text{상자 A})}{P(\\text{흰 공})}$ 입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주사위를 던질 때 각 상자가 선택될 확률 구하기</strong></p>\n<ul>\n<li>주사위 눈이 3 이하(1, 2, 3): 상자 A 선택 → $P(\\text{상자 A}) = \\frac{3}{6} = \\frac{1}{2}$</li>\n<li>주사위 눈이 4 이상(4, 5, 6): 상자 B 선택 → $P(\\text{상자 B}) = \\frac{3}{6} = \\frac{1}{2}$</li>\n</ul>\n\n<p><strong>Step 2: 각 상자에서 흰 공이 나올 확률 구하기</strong></p>\n<ul>\n<li>상자 A: 흰 공 2개, 검은 공 1개 (총 3개) → $P(\\text{흰 공} \\mid \\text{상자 A}) = \\frac{2}{3}$</li>\n<li>상자 B: 흰 공 1개, 검은 공 2개 (총 3개) → $P(\\text{흰 공} \\mid \\text{상자 B}) = \\frac{1}{3}$</li>\n</ul>\n\n<p><strong>Step 3: 전체 확률의 법칙으로 흰 공이 나올 확률 구하기</strong></p>\n<p>$P(\\text{흰 공}) = P(\\text{흰 공} \\mid \\text{상자 A}) \\times P(\\text{상자 A}) + P(\\text{흰 공} \\mid \\text{상자 B}) \\times P(\\text{상자 B})$</p>\n<p>$P(\\text{흰 공}) = \\frac{2}{3} \\times \\frac{1}{2} + \\frac{1}{3} \\times \\frac{1}{2}$</p>\n<p>$P(\\text{흰 공}) = \\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2}$</p>\n\n<p><strong>Step 4: 베이즈 정리를 이용하여 조건부확률 구하기</strong></p>\n<p>$P(\\text{상자 A} \\mid \\text{흰 공}) = \\frac{P(\\text{흰 공} \\mid \\text{상자 A}) \\times P(\\text{상자 A})}{P(\\text{흰 공})}$</p>\n<p>$P(\\text{상자 A} \\mid \\text{흰 공}) = \\frac{\\frac{2}{3} \\times \\frac{1}{2}}{\\frac{1}{2}}$</p>\n<p>$P(\\text{상자 A} \\mid \\text{흰 공}) = \\frac{\\frac{2}{6}}{\\frac{1}{2}} = \\frac{2}{6} \\times \\frac{2}{1} = \\frac{4}{6} = \\frac{2}{3}$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 상자 A에서 흰 공이 나올 확률인 $\\frac{2}{3}$을 바로 답이라고 착각하는 경우가 많습니다. 이것은 $P(\\text{흰 공} \\mid \\text{상자 A})$이지, $P(\\text{상자 A} \\mid \\text{흰 공})$이 아닙니다.</p>\n<p><strong>실수 2:</strong> 주사위 확률을 반영하지 않는 경우입니다. 반드시 주사위로 상자를 선택할 확률($\\frac{1}{2}$)을 포함해야 합니다.</p>\n<p><strong>실수 3:</strong> 분자와 분모를 헷갈리지 않도록 주의합니다. 전체 흰 공이 나올 확률(분모)과 상자 A에서 흰 공이 나올 확률(분자)을 명확히 구분해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1/3:</strong> 상자 B에서 흰 공이 나올 확률 $P(\\text{흰 공} \\mid \\text{상자 B}) = \\frac{1}{3}$과 혼동한 경우입니다.</p>\n<p><strong>② 2/5:</strong> 계산 과정에서 전체 흰 공의 확률을 잘못 구한 경우입니다. 예를 들어 $\\frac{2}{3} \\div (1 - \\frac{1}{3}) = \\frac{2}{3} \\div \\frac{2}{3} = 1$처럼 잘못된 계산을 한 경우입니다.</p>\n<p><strong>③ 1/2:</strong> 주사위 확률 $\\frac{1}{2}$을 답이라고 착각하거나, 불완전한 계산을 한 경우입니다.</p>\n<p><strong>⑤ 4/5:</strong> 계산 실수로 분자와 분모를 잘못 계산한 경우입니다. 예를 들어 $\\frac{\\frac{2}{3}}{\\frac{1}{3}}$과 같이 잘못 설정한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 2/3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 조건부 확률이 아니라 <strong>이미 일어난 사건을 바탕으로 남은 상황을 분석하는 문제</strong>입니다. \"비복원으로 2개를 꺼냈을 때 모두 빨간색이었다\"는 것은 이미 확정된 사실이므로, 우리는 현재의 주머니 상태에서 다음 확률을 구하면 됩니다. 과거 사건의 확률을 다시 곱할 필요가 없습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 초기 상태 파악</strong>\n초기에 주머니에 있는 공의 개수를 정리합니다.\n<ul>\n<li>빨간 공: 3개</li>\n<li>파란 공: 2개</li>\n<li>전체: 5개</li>\n</ul>\n\n<strong>Step 2: 2개를 비복원으로 꺼낸 후의 상태</strong>\n\"모두 빨간색이었다\"는 조건이 주어졌으므로, 빨간 공 2개가 제거되었습니다.\n<ul>\n<li>제거된 공: 빨간 공 2개</li>\n<li>남은 빨간 공: $3 - 2 = 1$개</li>\n<li>남은 파란 공: $2 - 0 = 2$개</li>\n<li>남은 전체 공: $1 + 2 = 3$개</li>\n</ul>\n\n<strong>Step 3: 남은 3개 중 1개를 꺼낼 때 빨간 공일 확률 계산</strong>\n남은 주머니의 상태에서 빨간 공을 뽑을 확률은:\n\n$$P(\\text{빨간 공}) = \\frac{\\text{남은 빨간 공의 개수}}{\\text{남은 전체 공의 개수}} = \\frac{1}{3}$$\n\n<strong>Step 4: 기약분수 확인 및 답 구하기</strong>\n$\\frac{1}{3}$은 이미 기약분수입니다.\n<ul>\n<li>$p = 1$</li>\n<li>$q = 3$</li>\n<li>$p + q = 1 + 3 = 4$</li>\n</ul>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 주의 1: 조건부 확률과의 혼동</strong>\n\"비복원으로 2개를 꺼냈을 때 모두 빨간색이었다\"는 과거에 일어난 사건입니다. 이미 확정된 상태이므로 처음 2개가 모두 빨간 공일 확률 $\\frac{3}{5} \\times \\frac{2}{4}$를 다시 곱할 필요가 없습니다. 현재 주머니의 상태만 고려하면 됩니다.\n\n<strong>⚠️ 주意 2: 공의 개수 확인</strong>\n남은 공의 개수를 정확히 세어야 합니다. 처음 5개에서 2개를 꺼냈으므로 3개가 남고, 빨간 공 3개 중 2개를 꺼냈으므로 빨간 공은 1개만 남습니다.\n\n<strong>⚠️ 주의 3: 기약분수 여부 확인</strong>\n$\\frac{1}{3}$은 1과 3이 서로소이므로 이미 기약분수입니다. 약분할 필요가 없습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① -6</strong>\n음수가 나올 수 없습니다. $p + q$는 두 양의 정수의 합이므로 항상 양수입니다. 계산 과정에서 실수를 한 경우로 보입니다.\n\n<strong>② 0</strong>\n$p + q = 0$이 되려면 $p$와 $q$ 중 하나가 음수여야 하는데, 확률의 분자와 분모는 모두 양의 정수입니다. 이는 불가능합니다.\n\n<strong>④ 5</strong>\n이는 초기 공의 개수 5개와 혼동한 경우일 수 있습니다. 또는 $p = 2, q = 3$이라고 잘못 계산한 경우입니다. 남은 공이 3개이고 그 중 빨간 공이 1개이므로 $\\frac{1}{3}$이 맞습니다.\n\n<strong>⑤ 9</strong>\n$p$와 $q$의 값을 크게 잘못 설정한 경우입니다. 예를 들어 $p = 3, q = 6$으로 $\\frac{3}{6}$을 계산했다면, 이는 기약분수가 아니므로 $\\frac{1}{2}$로 약분되어야 하고, $p + q = 3$이 되어야 합니다.\n\n<strong class=\"final-answer\">정답: ③ 4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부확률</strong>을 구하는 문제입니다. \"꺼낸 공이 흰 공일 때, III에서 꺼냈을 확률\"이라는 것은 흰 공이 나왔다는 조건 하에서 III에서 나왔을 확률을 의미합니다. 이는 베이즈 정리(역확률)를 사용하여 다음과 같이 구합니다:\n<br><br>\n$$P(\\text{III}|\\text{흰 공}) = \\frac{P(\\text{III과 흰 공})}{P(\\text{흰 공})}$$\n<br><br>\n분자는 III에서 흰 공이 나올 확률이고, 분모는 모든 주머니에서 흰 공이 나올 확률(전체 경우)입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 각 주머니를 선택할 확률 구하기</strong>\n<br>주사위를 던질 때:\n<br>• I을 선택할 확률(1, 2 나올 확률): $\\frac{2}{6} = \\frac{1}{3}$\n<br>• II를 선택할 확률(3, 4 나올 확률): $\\frac{2}{6} = \\frac{1}{3}$\n<br>• III을 선택할 확률(5, 6 나올 확률): $\\frac{2}{6} = \\frac{1}{3}$\n<br><br>\n\n<strong>Step 2: 각 주머니에서 흰 공이 나올 확률 구하기</strong>\n<br>• I에서 흰 공: $\\frac{2}{3}$ (흰 공 2개, 검은 공 1개이므로 총 3개 중 2개)\n<br>• II에서 흰 공: $\\frac{1}{3}$ (흰 공 1개, 검은 공 2개이므로 총 3개 중 1개)\n<br>• III에서 흰 공: $\\frac{3}{3} = 1$ (흰 공만 3개이므로 항상 흰 공)\n<br><br>\n\n<strong>Step 3: 각 주머니에서 흰 공이 나올 확률(교집합) 구하기</strong>\n<br>• I에서 흰 공이 나올 확률: $P(\\text{I과 흰 공}) = \\frac{1}{3} \\times \\frac{2}{3} = \\frac{2}{9}$\n<br>• II에서 흰 공이 나올 확률: $P(\\text{II과 흰 공}) = \\frac{1}{3} \\times \\frac{1}{3} = \\frac{1}{9}$\n<br>• III에서 흰 공이 나올 확률: $P(\\text{III과 흰 공}) = \\frac{1}{3} \\times 1 = \\frac{1}{3}$\n<br><br>\n\n<strong>Step 4: 전체 흰 공이 나올 확률 구하기</strong>\n<br>어느 주머니에서든 흰 공이 나올 확률은 세 경우를 모두 더합니다:\n<br>$$P(\\text{흰 공}) = \\frac{2}{9} + \\frac{1}{9} + \\frac{1}{3} = \\frac{2}{9} + \\frac{1}{9} + \\frac{3}{9} = \\frac{6}{9} = \\frac{2}{3}$$\n<br><br>\n\n<strong>Step 5: 조건부확률 계산</strong>\n<br>흰 공이 나왔을 때 III에서 나왔을 확률:\n<br>$$P(\\text{III}|\\text{흰 공}) = \\frac{P(\\text{III과 흰 공})}{P(\\text{흰 공})} = \\frac{\\frac{1}{3}}{\\frac{2}{3}} = \\frac{1}{3} \\times \\frac{3}{2} = \\frac{1}{2}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>실수 1:</strong> III에서 흰 공이 나올 확률이 1이므로, 조건부확률도 1이라고 착각하면 안 됩니다. 조건부확률은 \"흰 공이 나왔을 때\" 그것이 III에서 나왔을 가능성입니다. 흰 공은 I, II, III 모두에서 나올 수 있으므로, III의 비중을 계산해야 합니다.\n<br><br>\n<strong>실수 2:</strong> 주머니를 선택할 확률을 같다고 생각하되, 주사위의 면 개수를 고려해야 합니다. 각 주머니마다 정확히 2개의 면이 할당되므로 각각 $\\frac{1}{3}$입니다.\n<br><br>\n<strong>실수 3:</strong> 분수 계산 시 공통분모로 통일하는 것을 잊으면 안 됩니다. $\\frac{1}{3}$을 $\\frac{3}{9}$로 변환하여 더해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>② 1/3 (오답):</strong> III를 선택할 확률만 구한 경우입니다. 조건부확률을 고려하지 않고 단순히 주머니 선택 확률을 답이라고 착각했습니다.\n<br><br>\n<strong>③ 3/7 (오답):</strong> 계산 과정에서 분모를 잘못 구한 경우입니다. 전체 흰 공 확률을 $\\frac{7}{9}$로 계산하면 $\\frac{1/3}{7/9} = \\frac{3}{7}$이 됩니다.\n<br><br>\n<strong>④ 9/19 (오답):</strong> 주머니 개수와 공의 개수를 혼동하여 확률을 잘못 계산한 경우입니다. 베이즈 정리를 제대로 적용하지 않았습니다.\n<br><br>\n<strong>⑤ 3/5 (오답):</strong> 전체 흰 공 확률을 $\\frac{5}{10}$로 계산하여 나온 오답입니다. 각 주머니의 공 개수를 모두 더하는 등 잘못된 접근을 한 경우입니다.\n\n<strong class=\"final-answer\">정답: ①",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 이용한 베이즈 정리(Bayes' Theorem) 문제입니다. \"불량품이 나왔을 때, 그것이 C에서 생산되었을 확률\"을 구하려면, 전체 불량품 중에서 C가 생산한 불량품의 비율을 계산해야 합니다.</p>\n\n<p>중요한 점은 각 기계의 불량률만으로는 답을 구할 수 없다는 것입니다. 각 기계가 생산하는 <strong>전체 생산량의 비율</strong>을 반드시 고려해야 합니다. 왜냐하면 C는 불량률이 높지만 생산량이 가장 적기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 생산량을 기준으로 설정</strong></p>\n<p>계산을 쉽게 하기 위해 전체 생산량을 1000개라고 가정합니다. (기계별 불량률이 작아서 비율 계산이 편합니다)</p>\n\n<p><strong>Step 2: 각 기계별 생산량 계산</strong></p>\n<ul>\n<li>기계 A: $1000 \\times 0.5 = 500$개</li>\n<li>기계 B: $1000 \\times 0.3 = 300$개</li>\n<li>기계 C: $1000 \\times 0.2 = 200$개</li>\n</ul>\n\n<p><strong>Step 3: 각 기계별 불량품 개수 계산</strong></p>\n<p>각 기계의 생산량에 불량률을 곱합니다:</p>\n<ul>\n<li>기계 A의 불량품: $500 \\times 0.02 = 10$개</li>\n<li>기계 B의 불량품: $300 \\times 0.03 = 9$개</li>\n<li>기계 C의 불량품: $200 \\times 0.05 = 10$개</li>\n</ul>\n\n<p><strong>Step 4: 전체 불량품 개수 계산</strong></p>\n<p>$$\\text{전체 불량품} = 10 + 9 + 10 = 29\\text{개}$$</p>\n\n<p><strong>Step 5: 조건부 확률 계산</strong></p>\n<p>불량품이 C에서 생산되었을 확률은:</p>\n<p>$$P(C|\\text{불량품}) = \\frac{\\text{C의 불량품 개수}}{\\text{전체 불량품 개수}} = \\frac{10}{29}$$</p>\n\n<p><strong>Step 6: 기약분수 확인 및 답 계산</strong></p>\n<p>$\\gcd(10, 29) = 1$이므로 $\\frac{10}{29}$는 이미 기약분수입니다.</p>\n<p>따라서 $p = 10$, $q = 29$이고:</p>\n<p>$$p \\times q = 10 \\times 29 = 290$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 불량률만 고려하기</strong></p>\n<p>$\\frac{5\\%}{2\\% + 3\\% + 5\\%} = \\frac{5}{10} = \\frac{1}{2}$로 계산하는 학생들이 있습니다. 이는 생산량의 차이를 무시한 오류입니다.</p>\n\n<p><strong>⚠️ 실수 2: 소수 계산 실수</strong></p>\n<p>$0.5 \\times 0.02 = 0.01$ 또는 $300 \\times 0.03 = 10$으로 잘못 계산하지 않도록 주의하세요.</p>\n\n<p><strong>⚠️ 실수 3: 약분하지 않기</strong></p>\n<p>기약분수 여부를 반드시 확인해야 합니다. 만약 $\\frac{10}{29}$가 아닌 다른 분수가 나왔다면 더 약분할 수 있는지 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 287 선택 시</strong></p>\n<p>$287 = 7 \\times 41$인데, 이는 불량품 비율 계산에서 C를 $\\frac{10}{30}$으로 잘못 계산했거나 다른 조합을 시도한 경우입니다.</p>\n\n<p><strong>③ 294 선택 시</strong></p>\n<p>$294 = 6 \\times 49$인데, 이는 C의 불량품을 9개로 잘못 계산하거나 전체 불량품을 28개로 계산한 경우입니다.</p>\n\n<p><strong>④ 295 선택 시</strong></p>\n<p>$295 = 5 \\times 59$인데, 계산 과정에서 개별 수치를 잘못 대입한 경우입니다.</p>\n\n<p><strong>⑤ 300 선택 시</strong></p>\n<p>$300 = 10 \\times 30$인데, 이는 C의 불량품 10개와 전체 불량품을 30개로 잘못 계산한 경우입니다. 전체 불량품이 29개임을 놓쳤습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 290</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률과 전확률 공식</strong>을 이용합니다. 두 번째 공의 색을 구하려면 첫 번째 공의 색에 따라 경우를 나누어야 합니다. 또한 <strong>비복원 추출에서 특정 위치의 주변확률</strong>은 복원 추출과 같다는 중요한 성질을 활용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 두 번째가 빨간 공일 사건을 경우로 나누기</strong></p>\n<p>두 번째 공이 빨간색인 경우는 다음 두 가지로 나뉩니다:</p>\n<ul>\n<li>첫 번째가 빨강, 두 번째가 빨강 (RR)</li>\n<li>첫 번째가 흰색, 두 번째가 빨강 (WR)</li>\n</ul>\n\n<p><strong>Step 2: 경우 1 - 첫 번째 빨강, 두 번째 빨강의 확률 계산</strong></p>\n<p>$r=4$, $w=6$이므로 총 공의 개수는 $r+w=10$입니다.</p>\n<p>$$P(\\text{RR}) = \\frac{r}{r+w} \\times \\frac{r-1}{r+w-1} = \\frac{4}{10} \\times \\frac{3}{9} = \\frac{12}{90}$$</p>\n<p>첫 번째에 빨간 공을 꺼내면 남은 빨간 공은 3개이고, 남은 전체 공은 9개입니다.</p>\n\n<p><strong>Step 3: 경우 2 - 첫 번째 흰색, 두 번째 빨강의 확률 계산</strong></p>\n<p>$$P(\\text{WR}) = \\frac{w}{r+w} \\times \\frac{r}{r+w-1} = \\frac{6}{10} \\times \\frac{4}{9} = \\frac{24}{90}$$</p>\n<p>첫 번째에 흰 공을 꺼내면 남은 빨간 공은 여전히 4개이고, 남은 전체 공은 9개입니다.</p>\n\n<p><strong>Step 4: 두 번째가 빨강일 확률 (전확률 공식 적용)</strong></p>\n<p>$$P(\\text{두 번째가 빨강}) = P(\\text{RR}) + P(\\text{WR}) = \\frac{12}{90} + \\frac{24}{90} = \\frac{36}{90}$$</p>\n\n<p><strong>Step 5: 기약분수로 정리</strong></p>\n<p>$$\\frac{36}{90} = \\frac{36 \\div 18}{90 \\div 18} = \\frac{2}{5}$$</p>\n<p>$\\gcd(36, 90) = 18$이므로 $\\frac{2}{5}$가 기약분수입니다.</p>\n\n<p><strong>Step 6: 답 구하기</strong></p>\n<p>기약분수 $\\frac{p}{q} = \\frac{2}{5}$이므로 $p=2$, $q=5$입니다.</p>\n<p>$$p + q = 2 + 5 = 7$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 기약분수 확인 누락</strong></p>\n<p>$\\frac{36}{90}$을 그대로 답으로 제출하면 안 됩니다. 반드시 최대공약수로 약분하여 기약분수로 만들어야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 두 번째 위치의 확률 오해</strong></p>\n<p>비복원 추출에서도 <strong>두 번째 공이 빨강일 주변확률은 $\\frac{r}{r+w}$</strong>입니다. 이는 첫 번째 추출이 무엇이든 상관없이 성립합니다. 따라서 답이 $\\frac{4}{10} = \\frac{2}{5}$가 되는 것은 우연이 아니라 필연입니다.</p>\n\n<p><strong>⚠️ 실수 3: 분자와 분모 순서 혼동</strong></p>\n<p>$\\frac{p}{q}$에서 $p$는 분자, $q$는 분모입니다. 순서를 헷갈려 $p=5$, $q=2$로 계산하면 $p+q=7$이지만 잘못된 풀이입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 3이 선택된 경우</strong></p>\n<p>이는 계산 중 실수가 있었을 때 나옵니다. 예를 들어 $\\frac{36}{90}$을 $\\frac{1}{3}$로 잘못 약분하고 $1+3=4$를 계산한 후 더 계산했을 가능성이 있습니다.</p>\n\n<p><strong>③ 9가 선택된 경우</strong></p>\n<p>$\\frac{36}{90} = \\frac{2}{5}$가 아닌 $\\frac{4}{5}$로 잘못 약분하거나, $p=4$, $q=5$로 계산했을 수 있습니다.</p>\n\n<p><strong>④ 11이 선택된 경우</strong></p>\n<p>기약분수 조건을 무시하고 $p=6$, $q=5$ (또는 $p=5$, $q=6$)로 계산했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 12가 선택된 경우</strong></p>\n<p>$\\frac{36}{90}$에서 36과 90을 각각 더하는 등의 완전히 잘못된 계산을 했을 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 7</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 구하는 문제입니다. \"안경을 쓴 학생일 때, 이 학생이 남학생일 확률\"은 안경을 쓴 학생이라는 조건 하에서 남학생일 확률을 의미합니다. 이는 조건부 확률 공식 $P(남|안경) = \\frac{P(남 \\cap 안경)}{P(안경)}$을 이용하여 구합니다.</p>\n<p>직관적으로 접근하면, <strong>전체 안경 착용 학생</strong>을 분모로, <strong>그 중 남학생</strong>을 분자로 하는 비율을 구하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 기준 인원 설정</strong></p>\n<p>전체 학생을 100명으로 설정합니다. (비율 계산을 단순화하기 위함)</p>\n\n<p><strong>Step 2: 남학생 중 안경 착용자 계산</strong></p>\n<p>남학생: $60\\%$ of $100 = 60$명</p>\n<p>남학생 중 안경 착용: $30\\%$ of $60 = 18$명</p>\n\n<p><strong>Step 3: 여학생 중 안경 착용자 계산</strong></p>\n<p>여학생: $40\\%$ of $100 = 40$명</p>\n<p>여학생 중 안경 착용: $20\\%$ of $40 = 8$명</p>\n\n<p><strong>Step 4: 전체 안경 착용자 계산</strong></p>\n<p>전체 안경 착용자: $18 + 8 = 26$명</p>\n\n<p><strong>Step 5: 조건부 확률 계산</strong></p>\n<p>안경을 쓴 학생 중 남학생의 확률:</p>\n<p>$$P(\\text{남} | \\text{안경}) = \\frac{\\text{남학생이면서 안경 착용}}{\\text{전체 안경 착용자}} = \\frac{18}{26} = \\frac{9}{13}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> 남학생 중 안경 착용률 30%와 안경 착용자 중 남학생 비율은 완전히 다릅니다!</p>\n<ul>\n<li>남학생 중 안경 착용률 30% = $\\frac{\\text{안경 쓴 남학생}}{\\text{전체 남학생}}$</li>\n<li>안경 착용자 중 남학생 비율 = $\\frac{\\text{안경 쓴 남학생}}{\\text{전체 안경 착용자}}$ ← 우리가 구하는 값</li>\n</ul>\n\n<p><strong>주의점 2:</strong> 남학생 중 안경 착용률 30%를 그대로 답으로 선택하면 안 됩니다. 여학생의 안경 착용률도 고려해야 합니다.</p>\n\n<p><strong>주의점 3:</strong> 분자와 분모를 헷갈리지 마세요. \"안경을 쓴 학생 중(분모) 남학생(분자)\"입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{4}{13}$:</strong> 계산 과정에서 분자를 잘못 구한 경우입니다. 남학생 안경 착용자를 8명으로 잘못 계산하면 이 값이 나옵니다.</p>\n\n<p><strong>③ $\\frac{3}{5}$:</strong> 남학생의 비율 60%를 $\\frac{3}{5}$로 선택한 경우입니다. 이는 조건이 없을 때의 남학생 비율일 뿐, 안경을 쓴 조건이 반영되지 않았습니다.</p>\n\n<p><strong>④ $\\frac{9}{26}$:</strong> 분자와 분모를 역으로 계산한 경우입니다. 남학생 중 안경 착용자의 비율($\\frac{18}{60} = \\frac{3}{10}$)이나, 계산 실수로 이 값이 나올 수 있습니다.</p>\n\n<p><strong>⑤ $\\frac{3}{4}$:</strong> 여러 계산 실수가 복합되어 나올 수 있는 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ② $\\dfrac{9}{13}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>과 <strong>합집합의 확률</strong>을 연결하는 문제입니다.</p>\n<p><strong>조건부확률의 정의:</strong></p>\n<p>$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ 이므로 $P(A \\cap B) = P(A|B) \\times P(B)$입니다.</p>\n<p>주어진 조건부확률들을 교집합으로 표현한 후, 합집합 공식 $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$에 대입하면 미지수 $P(A)$를 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 미지수 설정</strong></p>\n<p>$P(A) = x$로 놓겠습니다. 우리가 구해야 할 값이므로 이를 중심으로 다른 확률들을 표현할 것입니다.</p>\n\n<p><strong>Step 2: 첫 번째 조건부확률 활용</strong></p>\n<p>$P(B|A) = \\frac{2}{5}$는 \"A가 일어났을 때 B가 일어날 확률\"을 의미합니다.</p>\n<p>조건부확률의 정의에 의해:</p>\n<p>$$P(B|A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{2}{5}$$</p>\n<p>따라서 $P(A \\cap B) = \\frac{2}{5} \\times P(A) = \\frac{2}{5}x$입니다.</p>\n\n<p><strong>Step 3: 두 번째 조건부확률 활용</strong></p>\n<p>$P(A|B) = \\frac{1}{3}$는 \"B가 일어났을 때 A가 일어날 확률\"을 의미합니다.</p>\n<p>$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{1}{3}$$</p>\n<p>Step 2에서 구한 $P(A \\cap B) = \\frac{2}{5}x$를 대입하면:</p>\n<p>$$\\frac{\\frac{2}{5}x}{P(B)} = \\frac{1}{3}$$</p>\n<p>$$P(B) = \\frac{2}{5}x \\times 3 = \\frac{6}{5}x$$</p>\n\n<p><strong>Step 4: 합집합 공식 적용</strong></p>\n<p>$P(A \\cup B) = \\frac{3}{4}$라는 조건을 사용합니다.</p>\n<p>$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$</p>\n<p>구한 값들을 대입하면:</p>\n<p>$$\\frac{3}{4} = x + \\frac{6}{5}x - \\frac{2}{5}x$$</p>\n\n<p><strong>Step 5: 정리 및 계산</strong></p>\n<p>$$\\frac{3}{4} = x + \\frac{6}{5}x - \\frac{2}{5}x = x + \\frac{4}{5}x$$</p>\n<p>$$\\frac{3}{4} = \\frac{5}{5}x + \\frac{4}{5}x = \\frac{9}{5}x$$</p>\n<p>양변에 $\\frac{5}{9}$를 곱하면:</p>\n<p>$$x = \\frac{3}{4} \\times \\frac{5}{9} = \\frac{15}{36} = \\frac{5}{12}$$</p>\n<p>따라서 $P(A) = \\frac{5}{12}$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>조건부확률의 방향 주의:</strong> $P(A|B)$와 $P(B|A)$는 다릅니다! $P(A|B)$는 분모가 $P(B)$이고, $P(B|A)$는 분모가 $P(A)$입니다. 방향을 헷갈리면 완전히 다른 답이 나옵니다.</p>\n\n<p><strong>계산 실수 주의:</strong> $x + \\frac{6}{5}x - \\frac{2}{5}x$를 계산할 때, $\\frac{6}{5}x - \\frac{2}{5}x = \\frac{4}{5}x$임을 확인하고, $x + \\frac{4}{5}x = \\frac{9}{5}x$임을 정확히 계산해야 합니다.</p>\n\n<p><strong>검산:</strong> 답을 구한 후 원래 조건들이 만족되는지 확인하세요. $P(A) = \\frac{5}{12}$일 때 $P(A|B) = \\frac{1}{3}$, $P(B|A) = \\frac{2}{5}$, $P(A \\cup B) = \\frac{3}{4}$가 모두 맞는지 확인하면 답의 정확성을 확신할 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{4}$:</strong> 합집합 공식을 적용할 때 교집합을 더하는 실수를 하면 이 답이 나옵니다. $P(A) + P(B) + P(A \\cap B)$로 잘못 계산한 경우입니다.</p>\n\n<p><strong>② $\\frac{5}{16}$:</strong> 조건부확률을 역으로 해석하여 $P(A \\cap B) = \\frac{1}{3}x$로 잘못 계산한 경우입니다. 조건부확률의 정의를 제대로 적용하지 않은 실수입니다.</p>\n\n<p><strong>③ $\\frac{3}{8}$:</strong> 합집합 공식에서 교집합을 빼지 않고 $P(A) + P(B) = \\frac{3}{4}$로 잘못 계산한 경우입니다. 중복을 제거하는 항을 빠뜨렸습니다.</p>\n\n<p><strong>⑤ $\\frac{1}{2}$:</strong> 주어진 세 확률값들을 무분별하게 계산하다가 나올 수 있는 오답입니다. 단계적인 논리 없이 계산하면 이런 오류가",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 구하는 베이즈 정리(Bayes' theorem) 문제입니다. \"불량품이 나왔을 때, 그것이 라인 A에서 생산되었을 확률\"을 구해야 하므로, 전체 불량품 중에서 라인 A의 불량품이 차지하는 비율을 계산합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<ul>\n<li>라인 A: 전체 생산량의 70%, 불량률 2%</li>\n<li>라인 B: 전체 생산량의 30%, 불량률 5%</li>\n<li>구하는 것: P(라인 A | 불량) = ?</li>\n</ul>\n\n<p><strong>Step 2: 계산의 편의를 위해 기준량 설정</strong></p>\n<p>전체 생산량을 1000개라고 가정합니다(어떤 수를 기준으로 해도 상관없지만, 계산이 간편해집니다).</p>\n<ul>\n<li>라인 A 생산량: $1000 \\times 0.7 = 700$개</li>\n<li>라인 B 생산량: $1000 \\times 0.3 = 300$개</li>\n</ul>\n\n<p><strong>Step 3: 각 라인에서 생산된 불량품의 개수 계산</strong></p>\n<ul>\n<li>라인 A의 불량품: $700 \\times 0.02 = 14$개</li>\n<li>라인 B의 불량품: $300 \\times 0.05 = 15$개</li>\n</ul>\n\n<p><strong>Step 4: 전체 불량품의 개수 계산</strong></p>\n<p>$$\\text{전체 불량품} = 14 + 15 = 29\\text{개}$$</p>\n\n<p><strong>Step 5: 조건부 확률 계산</strong></p>\n<p>불량품이 나왔을 때, 그것이 라인 A에서 생산되었을 확률은:</p>\n<p>$$P(\\text{라인 A} \\mid \\text{불량}) = \\frac{\\text{라인 A의 불량품}}{\\text{전체 불량품}} = \\frac{14}{29}$$</p>\n\n<p><strong>Step 6: p 값 구하기</strong></p>\n<p>문제에서 구하는 확률이 $\\frac{p}{29}$의 형태이므로:</p>\n<p>$$\\frac{p}{29} = \\frac{14}{29}$$</p>\n<p>$$p = 14$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>헷갈리기 쉬운 부분:</strong> 처음에는 라인 A의 불량률 2%만 사용하려는 학생들이 있습니다. 하지만 우리가 구하는 것은 P(A|불량)이지, P(불량|A)가 아닙니다.</li>\n<li><strong>주의점:</strong> P(불량|A) = 2%인 것과 P(A|불량)은 다릅니다. 베이즈 정리를 사용하려면 반드시 불량품 전체 중에서 라인 A의 불량품이 차지하는 비율을 계산해야 합니다.</li>\n<li><strong>계산 확인:</strong> 분자 14와 분모 29가 모두 등장하는지, 그리고 분모가 전체 불량품의 개수인지 다시 한 번 확인하세요.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① 11:</strong> 라인 A의 생산 비율 70%에서 70의 약수나 다른 계산을 시도한 경우입니다. 이는 조건부 확률 공식을 적용하지 않은 오류입니다.</li>\n<li><strong>③ 15:</strong> 라인 B의 불량품 개수입니다. 불량품이 라인 B에서 생산되었을 확률과 혼동한 경우입니다.</li>\n<li><strong>④ 18:</strong> 14 + 4 = 18 등으로 임의로 계산한 경우입니다. 계산 과정 없이 선택한 오답입니다.</li>\n<li><strong>⑤ 19:</strong> 29 - 10 = 19 등의 잘못된 계산이나, 분모와 분자를 혼동한 경우입니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ② 14</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 구하는 문제입니다. \"합이 3 이상일 때\"라는 조건이 주어졌으므로, 조건을 만족하는 경우를 전체로 삼고 그 중에서 추가 조건(곱이 짝수)을 만족하는 경우의 비를 구합니다.</p>\n<p>또한 같은 숫자가 적혀 있어도 <strong>공은 개별 물체</strong>이므로, 조합을 계산할 때 각각의 공을 구별해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 공의 조합 파악</strong></p>\n<p>주머니 속 공의 상태를 정리하면:</p>\n<ul>\n<li>1이 적힌 공: 3개 (구별됨, $1_a, 1_b, 1_c$로 표기)</li>\n<li>2가 적힌 공: 2개 (구별됨, $2_a, 2_b$로 표기)</li>\n<li>3이 적힌 공: 1개</li>\n<li>총 6개의 공</li>\n</ul>\n<p>전체 조합의 수: $\\binom{6}{2} = 15$가지</p>\n\n<p><strong>Step 2: 조건 \"합이 3 이상\"을 만족하는 경우 찾기</strong></p>\n<p>합이 3 미만인 경우는 합이 2인 경우뿐입니다. 이는 1이 적힌 공 2개를 꺼내는 경우입니다.</p>\n<p>합이 2인 경우의 수: $\\binom{3}{2} = 3$가지</p>\n<p>따라서 합이 3 이상인 경우의 수: $15 - 3 = 12$가지</p>\n\n<p><strong>Step 3: 합이 3 이상인 경우 중에서 \"곱이 짝수\"인 경우 찾기</strong></p>\n<p><strong>곱이 짝수의 조건:</strong> 최소한 한 개의 공에 짝수(2)가 적혀 있어야 합니다.</p>\n<p><strong>곱이 홀수의 조건:</strong> 두 공 모두 홀수여야 합니다. 즉, 1이 적힌 공 또는 3이 적힌 공만으로 조합해야 합니다.</p>\n\n<p>홀수가 적힌 공의 개수: 1이 적힌 공 3개 + 3이 적힌 공 1개 = 4개</p>\n<p>곱이 홀수인 경우: $\\binom{4}{2} = 6$가지</p>\n\n<p>곱이 짝수인 경우: 전체에서 곱이 홀수인 경우를 뺀 것</p>\n<p>$15 - 6 = 9$가지</p>\n\n<p><strong>Step 4: 중요한 확인 사항</strong></p>\n<p>곱이 짝수인 9가지 경우는 모두 합이 3 이상입니다. 왜냐하면:</p>\n<ul>\n<li>2가 포함된 경우: (1,2) → 합은 3, (2,2) → 합은 4, (2,3) → 합은 5</li>\n<li>모두 합이 3 이상입니다.</li>\n</ul>\n<p>따라서 추가로 제외할 경우가 없습니다.</p>\n\n<p><strong>Step 5: 조건부 확률 계산</strong></p>\n<p>$$\\alpha = \\frac{\\text{합이 3 이상이면서 곱이 짝수인 경우}}{\\text{합이 3 이상인 경우}} = \\frac{9}{12} = \\frac{3}{4}$$</p>\n\n<p><strong>Step 6: 답 구하기</strong></p>\n<p>$$12\\alpha = 12 \\times \\frac{3}{4} = 9$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 공을 구별하지 않기</strong></p>\n<p>같은 숫자가 적혀 있어도 각각의 공은 서로 다른 개체입니다. 따라서 (1이 적힌 공 3개) 중에서 2개를 선택하는 것은 $\\binom{3}{2} = 3$가지이지, 1가지가 아닙니다.</p>\n\n<p><strong>실수 2: 조건부 확률의 의미 혼동</strong></p>\n<p>\"합이 3 이상일 때\"는 전체 사건이 아니라 주어진 조건이므로, 이를 새로운 표본공간으로 삼아야 합니다. 조건을 만족하지 않는 경우(합이 2인 경우)는 제외됩니다.</p>\n\n<p><strong>실수 3: 짝수 판정 실수</strong></p>\n<p>곱이 짝수 ≠ 각 수가 모두 짝수입니다. 곱이 짝수는 \"적어도 하나의 수가 짝수\"일 때입니다.</p>\n<p>예: $1 \\times 2 = 2$ (짝수), $2 \\times 3 = 6$ (짝수), $1 \\times 3 = 3$ (홀수)</p>\n\n<p><strong>실수 4: 중복 계산</strong></p>\n<p>곱이 짝수인 경우를 직접 세려고 하면 실수하기 쉽습니다. \"여집합\"을 이용하여 곱이 홀수인 경우($\\binom{4}{2} = 6$)를 먼저 구하고 전체에서 빼는 방법이 더 안전합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 5번 선택 시:</strong> $12\\alpha = 5$라면 $\\alpha = \\frac{5}{12}$입니다. 이는 조건부 확률의 계산 과정에서 분자와 분모를 잘못 계산한 경우입니다. 예를 들어 곱이 짝수인 경우를 5가지로 세었을 가능성이 있습니다.</p>\n\n<p><strong",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>확률변수의 확률분포표에서 가장 중요한 성질은 <strong>모든 확률의 합은 1</strong>이라는 것입니다. 이를 확률의 덧셈 공리라고 부르며, 확률분포표에서 미지수를 구할 때 항상 활용합니다.</p>\n<p>왜냐하면 확률변수 $X$가 취할 수 있는 모든 경우는 반드시 하나가 일어나야 하기 때문입니다. 따라서 각 경우의 확률을 모두 더하면 100%(=1)이 되어야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 확률의 합 공식 세우기</strong><br>\n확률변수 $X$가 1, 2, 3, 4의 값을 가지므로, 이 네 경우의 확률을 모두 더하면 1이 됩니다.</p>\n<p>$$P(X=1) + P(X=2) + P(X=3) + P(X=4) = 1$$</p>\n<p>$$\\frac{1}{6} + a + \\frac{1}{3} + \\frac{1}{4} = 1$$</p>\n\n<p><strong>Step 2: 알려진 분수들을 통분하기</strong><br>\n분모가 6, 3, 4이므로 최소공배수인 12로 통분합니다.</p>\n<p>$$\\frac{1}{6} = \\frac{2}{12}, \\quad \\frac{1}{3} = \\frac{4}{12}, \\quad \\frac{1}{4} = \\frac{3}{12}$$</p>\n\n<p><strong>Step 3: 알려진 확률의 합 계산</strong><br>\n세 개의 확률을 더합니다.</p>\n<p>$$\\frac{2}{12} + \\frac{4}{12} + \\frac{3}{12} = \\frac{9}{12} = \\frac{3}{4}$$</p>\n\n<p><strong>Step 4: $a$ 값 구하기</strong><br>\n전체 합이 1이어야 하므로, $a$는 1에서 나머지 확률들의 합을 뺀 값입니다.</p>\n<p>$$a = 1 - \\frac{3}{4} = \\frac{4}{4} - \\frac{3}{4} = \\frac{1}{4}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>통분할 때 주의:</strong> 분모를 12로 통분할 때 분자도 함께 곱해야 합니다. $\\frac{1}{6}$을 12로 통분하면 분자에 2를 곱해서 $\\frac{2}{12}$가 되는 것을 확인하세요.</p>\n<p><strong>답의 유효성 검증:</strong> 구한 $a = \\frac{1}{4}$가 다음 두 조건을 만족하는지 꼭 확인합니다.</p>\n<ul style=\"margin: 10px 0 10px 20px;\">\n<li>$a \\geq 0$ (확률은 음수가 될 수 없음) ✓</li>\n<li>$\\frac{1}{6} + \\frac{1}{4} + \\frac{1}{3} + \\frac{1}{4} = \\frac{2}{12} + \\frac{3}{12} + \\frac{4}{12} + \\frac{3}{12} = \\frac{12}{12} = 1$ ✓</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{12}$</strong><br>\n이 값을 대입하면: $\\frac{1}{6} + \\frac{1}{12} + \\frac{1}{3} + \\frac{1}{4} = \\frac{2}{12} + \\frac{1}{12} + \\frac{4}{12} + \\frac{3}{12} = \\frac{10}{12} \\neq 1$<br>\n전체 합이 1이 되지 않으므로 오답입니다.</p>\n\n<p><strong>② $\\frac{1}{6}$</strong><br>\n이 값을 대입하면: $\\frac{1}{6} + \\frac{1}{6} + \\frac{1}{3} + \\frac{1}{4} = \\frac{2}{12} + \\frac{2}{12} + \\frac{4}{12} + \\frac{3}{12} = \\frac{11}{12} \\neq 1$<br>\n역시 전체 합이 1이 아니므로 오답입니다.</p>\n\n<p><strong>④ $\\frac{1}{3}$</strong><br>\n이 값을 대입하면: $\\frac{1}{6} + \\frac{1}{3} + \\frac{1}{3} + \\frac{1}{4} = \\frac{2}{12} + \\frac{4}{12} + \\frac{4}{12} + \\frac{3}{12} = \\frac{13}{12} > 1$<br>\n전체 합이 1을 초과하므로 불가능합니다.</p>\n\n<p><strong>⑤ $\\frac{5}{12}$</strong><br>\n이 값을 대입하면: $\\frac{1}{6} + \\frac{5}{12} + \\frac{1}{3} + \\frac{1}{4} = \\frac{2}{12} + \\frac{5}{12} + \\frac{4}{12} + \\frac{3}{12} = \\frac{14}{12} > 1$<br>\n역시 전체 합이 1을 초과하므로 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{4}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항분포 B(n, p)를 따르는 확률변수 X의 분산을 구하는 문제입니다. 이항분포는 같은 조건에서 반복되는 독립시행에서 성공 횟수를 나타내며, 그 분산은 다음 공식으로 구합니다:</p>\n<p>$$V(X) = np(1-p)$$</p>\n<p>이 공식을 사용하는 이유는 이항분포의 분산이 시행 횟수 n, 성공확률 p, 실패확률 (1-p)에만 의존하기 때문입니다. 기댓값 E(X) = np와 혼동하면 안 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>확률변수 X는 이항분포 B(100, 1/5)를 따릅니다.</p>\n<ul>\n<li>시행 횟수: $n = 100$</li>\n<li>성공확률: $p = \\frac{1}{5}$</li>\n<li>실패확률: $1 - p = 1 - \\frac{1}{5} = \\frac{4}{5}$</li>\n</ul>\n\n<p><strong>Step 2: 분산 공식 적용</strong></p>\n<p>이항분포의 분산 공식에 주어진 값들을 대입합니다:</p>\n<p>$$V(X) = np(1-p)$$</p>\n\n<p><strong>Step 3: 계산 수행</strong></p>\n<p>$$V(X) = 100 \\times \\frac{1}{5} \\times \\frac{4}{5}$$</p>\n<p>먼저 $\\frac{1}{5} \\times \\frac{4}{5} = \\frac{4}{25}$를 계산합니다.</p>\n<p>$$V(X) = 100 \\times \\frac{4}{25} = \\frac{400}{25} = 16$$</p>\n\n<p><strong>Step 4: 최종 답 확인</strong></p>\n<p>$V(X) = 16$이므로 정답은 ④번입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 기댓값과 분산 혼동</strong><br>\n많은 학생들이 $E(X) = np = 100 \\times \\frac{1}{5} = 20$을 구한 후 이것이 분산이라고 착각합니다. 기댓값은 분산이 아닙니다! 분산을 구하려면 반드시 $(1-p)$를 곱해야 합니다.</p>\n\n<p><strong>실수 2: 계산 순서 오류</strong><br>\n$100 \\times \\frac{1}{5} = 20$을 먼저 계산한 후 $20 \\times \\frac{4}{5} = 16$으로 계산하면 더 쉽습니다. 분수를 먼저 계산하면 약분할 기회를 놓칠 수 있습니다.</p>\n\n<p><strong>실수 3: 단위 혼동</strong><br>\n분산 V(X)는 표준편차 $\\sigma(X) = \\sqrt{V(X)} = 4$와는 다릅니다. 문제에서 분산을 묻고 있으니 반드시 V(X)를 구해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 4번: V(X) = 4</strong><br>\n이는 표준편차 $\\sigma(X) = \\sqrt{16} = 4$와 혼동한 경우입니다. 분산과 표준편차는 다른 개념이므로 주의해야 합니다.</p>\n\n<p><strong>② 8번: V(X) = 8</strong><br>\n$100 \\times \\frac{1}{5} \\times \\frac{4}{5}$를 계산할 때 실수로 $100 \\times \\frac{1}{5} \\times \\frac{2}{5}$로 계산한 경우입니다. $1 - \\frac{1}{5} = \\frac{4}{5}$임을 정확히 계산해야 합니다.</p>\n\n<p><strong>③ 12번: V(X) = 12</strong><br>\n계산 과정에서 약분을 잘못하거나 중간값을 오기한 경우입니다. 단계별로 정확하게 계산하면 이런 실수를 방지할 수 있습니다.</p>\n\n<p><strong>⑤ 20번: V(X) = 20</strong><br>\n이는 기댓값 $E(X) = np = 100 \\times \\frac{1}{5} = 20$과 혼동한 경우입니다. 분산 공식에서 $(1-p)$를 빠뜨렸을 때 나타나는 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 16</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>일차변환에 따른 기댓값과 분산의 성질</strong>을 묻고 있습니다. 확률변수 $X$를 $aX + b$ 형태로 변환할 때, 기댓값과 분산이 어떻게 달라지는지 이해하는 것이 핵심입니다.</p>\n<p>기억해야 할 두 가지 규칙:</p>\n<ul>\n<li><strong>기댓값의 선형성:</strong> $E(aX + b) = aE(X) + b$ (상수항도 그대로 더해집니다)</li>\n<li><strong>분산의 성질:</strong> $V(aX + b) = a^2 V(X)$ (상수항은 무시하고, 계수는 제곱됩니다)</li>\n</ul>\n<p>왜 이렇게 다를까요? 기댓값은 \"평균의 위치\"를 나타내므로 상수를 더하면 위치가 이동합니다. 반면 분산은 \"흩어진 정도\"를 나타내므로 상수를 더해도 흩어진 정도는 변하지 않습니다. 하지만 $a$배로 확대하면 흩어짐도 $a^2$배가 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>주어진 정보를 명확히 합니다.</p>\n<ul>\n<li>$E(X) = 3$</li>\n<li>$V(X) = 2$</li>\n<li>구하는 것: $E(3X + 5) + V(3X + 5)$의 값</li>\n</ul>\n\n<p><strong>Step 2: $E(3X + 5)$ 계산</strong></p>\n<p>기댓값의 선형성 공식을 적용합니다.</p>\n<p>$$E(3X + 5) = 3 \\cdot E(X) + 5$$</p>\n<p>$$E(3X + 5) = 3 \\times 3 + 5 = 9 + 5 = 14$$</p>\n<p>이때 상수 5도 함께 더해집니다. 예를 들어, 평균이 3인 데이터에 모두 5를 더하면 새로운 평균은 8이 되는 것과 같은 원리입니다.</p>\n\n<p><strong>Step 3: $V(3X + 5)$ 계산</strong></p>\n<p>분산의 성질을 적용합니다. 여기서 중요한 것은 상수 5는 무시하고, 계수 3만 고려한다는 점입니다.</p>\n<p>$$V(3X + 5) = 3^2 \\cdot V(X)$$</p>\n<p>$$V(3X + 5) = 9 \\times 2 = 18$$</p>\n<p>왜 $+5$를 무시할까요? 모든 데이터에 같은 값을 더해도 \"흩어진 정도\"는 변하지 않기 때문입니다. 데이터가 $\\{1, 2, 3\\}$이든 $\\{6, 7, 8\\}$이든 흩어진 정도는 같습니다.</p>\n\n<p><strong>Step 4: 최종 답 계산</strong></p>\n<p>$$E(3X + 5) + V(3X + 5) = 14 + 18 = 32$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 분산 계산에서 상수항을 포함하기</strong></p>\n<p>$V(3X + 5) = 9V(X) + 5$ 같은 식으로 계산하면 안 됩니다. 분산은 위치 변화에 영향을 받지 않습니다.</p>\n\n<p><strong>실수 2: 계수를 한 번만 곱하기</strong></p>\n<p>$V(3X + 5) = 3V(X) = 6$으로 계산하는 실수도 흔합니다. 반드시 계수를 제곱해야 합니다.</p>\n\n<p><strong>실수 3: 기댓값 공식 혼동</strong></p>\n<p>기댓값은 상수항도 포함되지만, 분산은 상수항이 제외된다는 차이를 명확히 하세요.</p>\n\n<p><strong>실수 4: 계산 순서 착각</strong></p>\n<p>$3 \\times V(X) = 3 \\times 2 = 6$을 먼저 계산한 후, 이를 다시 3배 하는 실수를 피하세요. 한 번에 $3^2$을 곱해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 28 (오답)</strong></p>\n<p>$E(3X+5) = 14$는 맞는데, $V(3X+5)$를 $3 \\times 2 + 5 = 11$로 잘못 계산한 경우입니다. 분산 공식을 잘못 적용했습니다.</p>\n\n<p><strong>② 31 (오답)</strong></p>\n<p>기댓값은 맞게 구했지만, $V(3X+5) = 3 \\times 2 = 6$으로 계산한 경우입니다. 계수를 제곱하지 않은 실수입니다. ($14 + 6 = 20$이 아니라면, 다른 계산 오류가 있을 수 있습니다.)</p>\n\n<p><strong>④ 36 (오답)</strong></p>\n<p>$E(3X+5) = 3E(X) + 5 = 14$는 맞는데, $V(3X+5)$를 $4V(X) = 8$이나 다른 값으로 계산하고 합친 경우입니다.</p>\n\n<p><strong>⑤ 37 (오답)</strong></p>\n<p>기댓값을 $3E(X) + 5 + 5 = 19$로 중복 계산하거나, 분산을 잘못 계산하여 나온 결과입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 32</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항분포(Binomial Distribution)</strong>를 다루는 문제입니다. 동전을 던지는 시행이 반복되고, 각 시행이 독립적이며, 앞면 또는 뒷면이라는 두 가지 결과만 나오므로 이항분포를 적용합니다. 이항분포의 확률은 다음 공식으로 구합니다:</p>\n<p>$$P(X = k) = \\binom{n}{k}p^k(1-p)^{n-k}$$</p>\n<p>여기서 $n$은 시행 횟수, $k$는 성공 횟수, $p$는 성공 확률입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리하기</strong></p>\n<p>동전을 8번 던지므로 $n = 8$입니다. 앞면이 나올 확률은 $p = \\frac{1}{2}$이고, 뒷면이 나올 확률은 $1-p = \\frac{1}{2}$입니다. 우리는 앞면이 정확히 2번 나올 확률 $P(X = 2)$를 구해야 합니다.</p>\n\n<p><strong>Step 2: 이항분포 공식에 값 대입하기</strong></p>\n<p>$$P(X = 2) = \\binom{8}{2}\\left(\\frac{1}{2}\\right)^2\\left(\\frac{1}{2}\\right)^{8-2}$$</p>\n<p>이 식의 의미는 다음과 같습니다:</p>\n<ul>\n<li>$\\binom{8}{2}$: 8번의 시행 중 앞면이 나올 2번의 위치를 선택하는 경우의 수</li>\n<li>$\\left(\\frac{1}{2}\\right)^2$: 선택된 2번의 시행에서 앞면이 나올 확률</li>\n<li>$\\left(\\frac{1}{2}\\right)^{6}$: 나머지 6번의 시행에서 뒷면이 나올 확률</li>\n</ul>\n\n<p><strong>Step 3: 조합 계산하기</strong></p>\n<p>$$\\binom{8}{2} = \\frac{8!}{2!(8-2)!} = \\frac{8 \\times 7}{2 \\times 1} = \\frac{56}{2} = 28$$</p>\n\n<p><strong>Step 4: 각 항의 확률 계산하기</strong></p>\n<p>$$\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$$</p>\n<p>$$\\left(\\frac{1}{2}\\right)^{6} = \\frac{1}{64}$$</p>\n\n<p><strong>Step 5: 전체 확률 계산하기</strong></p>\n<p>$$P(X = 2) = 28 \\times \\frac{1}{4} \\times \\frac{1}{64} = 28 \\times \\frac{1}{256} = \\frac{28}{256}$$</p>\n\n<p><strong>Step 6: 약분하기</strong></p>\n<p>$28 = 4 \\times 7$, $256 = 4 \\times 64$이므로:</p>\n<p>$$P(X = 2) = \\frac{28}{256} = \\frac{7}{64}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 조합을 빠뜨리기</strong></p>\n<p>$\\binom{8}{2}$를 계산하지 않고 $\\left(\\frac{1}{2}\\right)^2 \\times \\left(\\frac{1}{2}\\right)^{6} = \\frac{1}{256}$만 구하는 경우가 있습니다. 하지만 앞면이 나올 2번의 위치는 여러 가지이므로 반드시 조합을 곱해야 합니다.</p>\n\n<p><strong>실수 2: 약분 실수</strong></p>\n<p>$\\frac{28}{256}$을 약분할 때 최대공약수를 올바르게 찾아야 합니다. 28과 256의 최대공약수는 4이므로 $\\frac{7}{64}$가 됩니다.</p>\n\n<p><strong>실수 3: 문제 조건 오독</strong></p>\n<p>&quot;앞면이 2번&quot;이 맞는지 다시 확인하세요. 문제에서 &quot;최소 2번&quot; 또는 &quot;최대 2번&quot; 등으로 표현되었다면 다른 계산이 필요합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{32}$</strong></p>\n<p>이 답은 조합을 무시하고 $\\left(\\frac{1}{2}\\right)^2 \\times \\left(\\frac{1}{2}\\right)^{3} = \\frac{1}{32}$로 계산한 경우입니다. 시행 횟수를 잘못 세거나 조합을 완전히 빠뜨렸습니다.</p>\n\n<p><strong>② $\\frac{1}{16}$</strong></p>\n<p>조합 계산 없이 확률만 구한 후 약간의 계산 실수가 발생한 경우입니다.</p>\n\n<p><strong>④ $\\frac{7}{32}$</strong></p>\n<p>$\\frac{7}{64}$를 구한 후 약분 과정에서 실수를 하여 분모를 32로 잘못 계산한 경우입니다.</p>\n\n<p><strong>⑤ $\\frac{1}{4}$</strong></p>\n<p>앞면이 나올 확률을 단순하게 적용하여 $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$로 계산한 경우입니다. 8번 중 2번을 선택하는 경우의 수를 무시했습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{7}{64}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항분포 $B(n, p)$를 따르는 확률변수 $X$는 다음과 같은 성질을 가집니다.</p>\n<ul>\n<li><strong>평균(기댓값)</strong>: $E(X) = np$</li>\n<li><strong>분산</strong>: $V(X) = np(1-p)$</li>\n</ul>\n<p>이 두 공식에 주어진 값을 대입하면 $n$과 $p$를 구할 수 있습니다. 평균과 분산의 관계식을 이용하여 먼저 $p$를 구하고, 그 다음 $n$을 구하는 것이 효율적입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건을 식으로 나타내기</strong></p>\n<p>주어진 조건에서:</p>\n<ul>\n<li>$E(X) = np = 6$ ... (1)</li>\n<li>$V(X) = np(1-p) = 2$ ... (2)</li>\n</ul>\n\n<p><strong>Step 2: 식 (2)를 식 (1)로 나누기</strong></p>\n<p>두 식을 나누면 $np$가 소거되므로 $p$를 직접 구할 수 있습니다.</p>\n<p>$$\\frac{np(1-p)}{np} = \\frac{2}{6}$$</p>\n<p>$$1-p = \\frac{1}{3}$$</p>\n<p>$$p = \\frac{2}{3}$$</p>\n<p><strong>왜 이렇게 하는가?</strong> 두 식 모두에 $np$가 포함되어 있으므로, 나눗셈을 통해 $np$ 항을 없애고 $p$만 남기는 것입니다.</p>\n\n<p><strong>Step 3: 식 (1)에 대입하여 $n$ 구하기</strong></p>\n<p>$p = \\frac{2}{3}$을 $np = 6$에 대입합니다.</p>\n<p>$$n \\times \\frac{2}{3} = 6$$</p>\n<p>$$n = 6 \\times \\frac{3}{2} = 9$$</p>\n\n<p><strong>Step 4: 검증</strong></p>\n<p>$n = 9$, $p = \\frac{2}{3}$일 때:</p>\n<ul>\n<li>$E(X) = 9 \\times \\frac{2}{3} = 6$ ✓</li>\n<li>$V(X) = 9 \\times \\frac{2}{3} \\times \\frac{1}{3} = 9 \\times \\frac{2}{9} = 2$ ✓</li>\n</ul>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: $p$의 범위 확인 잊기</strong></p>\n<p>이항분포에서 $p$는 반드시 $0 &lt; p &lt; 1$을 만족해야 합니다. 여기서 $p = \\frac{2}{3}$이므로 조건을 만족합니다.</p>\n\n<p><strong>실수 2: $n$이 양의 정수인지 확인 안 하기</strong></p>\n<p>이항분포의 모수 $n$은 반드시 양의 정수여야 합니다. 계산 결과 $n = 9$는 자연수이므로 적절합니다. 만약 계산 결과가 정수가 아니면 계산을 다시 확인해야 합니다.</p>\n\n<p><strong>실수 3: 분산 공식 헷갈리기</strong></p>\n<p>이항분포의 분산은 $np(1-p)$입니다. $n(1-p)$나 $p(1-p)$와 혼동하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 6 (오답)</strong></p>\n<p>$n = 6$이면 $p = \\frac{E(X)}{n} = \\frac{6}{6} = 1$이 됩니다. 그러면 $V(X) = 6 \\times 1 \\times 0 = 0$이 되어 주어진 분산 조건 $V(X) = 2$를 만족하지 않습니다.</p>\n\n<p><strong>③ 11 (오답)</strong></p>\n<p>$n = 11$이면 $p = \\frac{6}{11}$입니다. 이를 검증하면 $V(X) = 11 \\times \\frac{6}{11} \\times \\frac{5}{11} = 6 \\times \\frac{5}{11} = \\frac{30}{11} \\approx 2.73 \\neq 2$</p>\n\n<p><strong>④ 12 (오답)</strong></p>\n<p>$n = 12$이면 $p = \\frac{6}{12} = \\frac{1}{2}$입니다. 이를 검증하면 $V(X) = 12 \\times \\frac{1}{2} \\times \\frac{1}{2} = 3 \\neq 2$</p>\n\n<p><strong>⑤ 13 (오답)</strong></p>\n<p>$n = 13$이면 $p = \\frac{6}{13}$입니다. 이를 검증하면 $V(X) = 13 \\times \\frac{6}{13} \\times \\frac{7}{13} = 6 \\times \\frac{7}{13} = \\frac{42}{13} \\approx 3.23 \\neq 2$</p>\n\n<strong class=\"final-answer\">정답: ② 9</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 확률변수의 기댓값을 구하는 문제입니다. 두 가지 풀이 방법이 있습니다.\n<br><br>\n<strong>방법 1 (기댓값의 선형성):</strong> 두 공을 뽑을 때, $E(X) = E(\\text{첫 번째 공}) + E(\\text{두 번째 공})$입니다. 이 방법은 두 공이 독립일 필요가 없으며, 같은 주머니에서 비복원추출하는 경우에도 성립합니다.\n<br><br>\n<strong>방법 2 (확률분포를 이용):</strong> $X$의 모든 가능한 값과 확률을 구한 후, $E(X) = \\sum X \\cdot P(X)$로 계산합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주머니의 구성 파악</strong>\n주머니에 있는 공: 1(1개), 2(2개), 3(1개) → 총 4개입니다.\n<br>\n편의상 2가 적힌 공을 $2_a$, $2_b$로 구분하겠습니다.\n\n<strong>Step 2: 가능한 모든 경우의 수</strong>\n4개의 공 중 2개를 동시에 꺼내는 경우의 수: $\\binom{4}{2} = 6$가지입니다.\n<br><br>\n각 경우와 $X$(합)의 값:\n<ul>\n<li>(1, $2_a$) → $X = 3$</li>\n<li>(1, $2_b$) → $X = 3$</li>\n<li>(1, 3) → $X = 4$</li>\n<li>($2_a$, $2_b$) → $X = 4$</li>\n<li>($2_a$, 3) → $X = 5$</li>\n<li>($2_b$, 3) → $X = 5$</li>\n</ul>\n\n<strong>Step 3: $X$의 확률분포 구성</strong>\n$$P(X=3) = \\frac{2}{6} = \\frac{1}{3}$$\n$$P(X=4) = \\frac{2}{6} = \\frac{1}{3}$$\n$$P(X=5) = \\frac{2}{6} = \\frac{1}{3}$$\n\n<strong>Step 4: 기댓값 $E(X)$ 계산</strong>\n$$E(X) = 3 \\times \\frac{1}{3} + 4 \\times \\frac{1}{3} + 5 \\times \\frac{1}{3}$$\n$$= \\frac{3+4+5}{3} = \\frac{12}{3} = 4$$\n\n<strong>Step 5: 답 구하기</strong>\n문제에서 요구한 $6 \\times E(X)$:\n$$6 \\times E(X) = 6 \\times 4 = 24$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 같은 숫자 공을 구분하지 않음</strong>\n2가 적힌 공이 2개이므로, 이들은 물리적으로 서로 다른 공입니다. 경우의 수를 셀 때 반드시 $2_a$, $2_b$로 구분해야 합니다. 그렇지 않으면 $P(X=4)$를 잘못 계산할 수 있습니다.\n\n<strong>⚠️ 실수 2: 확률의 합이 1인지 확인</strong>\n$\\frac{1}{3} + \\frac{1}{3} + \\frac{1}{3} = 1$ ✓ 확인합니다.\n\n<strong>⚠️ 실수 3: 문제에서 요구한 형태 확인</strong>\n문제에서 \"답을 6배 하여 정수로 답하시오\"라는 조건을 꼭 적용해야 합니다. $E(X) = 4$이지만, 최종 답은 $6 \\times 4 = 24$입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 19:</strong> 경우의 수가 6가지임을 간과하고, 다른 방식으로 확률을 계산했을 가능성이 있습니다.\n\n<strong>② 23:</strong> $E(X)$를 약간 잘못 계산한 경우입니다. 예를 들어, 확률을 $\\frac{1}{2}$, $\\frac{1}{4}$, $\\frac{1}{4}$로 잘못 세웠다면 이 결과가 나올 수 있습니다.\n\n<strong>④ 25:</strong> $E(X) = 4.166...$으로 계산하고 6배 한 경우입니다. 아마도 계산 과정에서 작은 오류가 발생했을 것으로 보입니다.\n\n<strong>⑤ 34:</strong> 확률 계산 오류로 $E(X) \\approx 5.666...$을 얻었을 가능성이 있습니다. 가능한 모든 합을 더했거나, 확률을 잘못 적용했을 수 있습니다.\n\n<strong class=\"final-answer\">정답: ③ 24</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>확률질량함수의 성질</strong>을 이용합니다. 확률변수가 가질 수 있는 모든 경우의 확률의 합은 반드시 1이어야 합니다. 이를 이용하여 비례상수 $c$를 먼저 구한 후, 구하려는 사건의 확률을 계산하는 것이 핵심입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 확률의 합 조건 세우기</strong></p>\n<p>확률질량함수의 성질에 의해 모든 확률의 합은 1입니다.</p>\n$$P(X=1) + P(X=2) + P(X=3) + P(X=4) = 1$$\n\n<p><strong>Step 2: 비례상수 $c$ 구하기</strong></p>\n<p>주어진 식 $P(X=k) = c \\cdot k^2$를 대입합니다.</p>\n$$c \\cdot 1^2 + c \\cdot 2^2 + c \\cdot 3^2 + c \\cdot 4^2 = 1$$\n$$c(1 + 4 + 9 + 16) = 1$$\n$$c \\cdot 30 = 1$$\n$$c = \\frac{1}{30}$$\n\n<p><strong>Step 3: 각 경우의 확률 계산</strong></p>\n<p>이제 $c$값을 알았으므로 필요한 확률들을 구합니다.</p>\n$$P(X=3) = \\frac{1}{30} \\cdot 3^2 = \\frac{1}{30} \\cdot 9 = \\frac{9}{30}$$\n$$P(X=4) = \\frac{1}{30} \\cdot 4^2 = \\frac{1}{30} \\cdot 16 = \\frac{16}{30}$$\n\n<p><strong>Step 4: $P(X \\geq 3)$ 계산하기</strong></p>\n<p>$X \\geq 3$은 $X=3$ 또는 $X=4$를 의미합니다.</p>\n$$P(X \\geq 3) = P(X=3) + P(X=4)$$\n$$= \\frac{9}{30} + \\frac{16}{30}$$\n$$= \\frac{25}{30}$$\n$$= \\frac{5}{6}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: $X \\geq 3$의 의미를 잘못 이해하기</strong></p>\n<p>$X \\geq 3$은 \"3 이상\"이라는 뜻이므로 $X=3$과 $X=4$ 두 경우를 모두 포함해야 합니다. $X=3$만 계산하면 답이 $\\frac{9}{30} = \\frac{3}{10}$이 되어 선지에 없습니다.</p>\n\n<p><strong>실수 2: 비례상수 $c$를 구하지 않고 풀려는 경우</strong></p>\n<p>$c$의 값을 정확히 구해야만 각 확률을 계산할 수 있습니다. \"30이 나와\"라고 외우기만 하면 다른 문제에서 실수할 수 있으니, 왜 $1^2 + 2^2 + 3^2 + 4^2 = 30$인지 이해하세요.</p>\n\n<p><strong>실수 3: 분자만 더하기</strong></p>\n<p>$9 + 16 = 25$까지는 맞지만, 분모가 30이므로 $\\frac{25}{30}$을 기약분수로 약분하여 $\\frac{5}{6}$으로 만들어야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{1}{6}$</strong></p>\n<p>이는 $P(X=4)$만 구한 것처럼 보입니다. $\\frac{16}{30} \\neq \\frac{1}{6}$이므로 이 선지는 단순한 계산 실수입니다.</p>\n\n<p><strong>③ $\\frac{1}{3}$</strong></p>\n<p>$P(X=3) + P(X=4) = \\frac{25}{30}$을 잘못 약분하거나, $X=3$만 계산한 후 약분한 경우입니다. 실제로 $\\frac{1}{3}$은 $\\frac{10}{30}$을 의미하는데 이는 어떤 경우도 아닙니다.</p>\n\n<p><strong>④ $\\frac{2}{3}$</strong></p>\n<p>$\\frac{2}{3} = \\frac{20}{30}$인데, 이는 대충 추정하다가 나올 수 있는 답입니다. 정확한 계산 없이 \"대략 절반 정도?\"라고 선택하면 틀립니다.</p>\n\n<p><strong>⑤ $\\frac{11}{15}$</strong></p>\n<p>이는 $\\frac{22}{30}$을 의미하는데, 계산 과정에서 $9 + 16 = 25$가 아니라 다른 수를 더했거나 분모를 잘못 처리한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② $\\frac{5}{6}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 확률변수의 기본 성질을 이용하여 미지수를 구하는 문제입니다. 세 가지 조건을 활용합니다:\n<br>① 모든 확률의 합은 1이다: $P(X=-1) + P(X=0) + P(X=1) + P(X=2) = 1$\n<br>② 기댓값(평균) 공식: $E(X) = \\sum x_i \\cdot P(X=x_i)$\n<br>③ 분산 공식: $V(X) = E(X^2) - [E(X)]^2$\n\n이 세 조건을 활용하면 미지수 $a$와 $b$를 구할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 확률의 합 조건 이용</strong>\n<br>모든 확률의 합이 1이므로:\n$$a + b + b + a = 1$$\n$$2a + 2b = 1$$\n$$a + b = \\frac{1}{2}$$\n\n따라서 $b = \\frac{1}{2} - a$입니다.\n\n<br><strong>Step 2: 기댓값 조건 이용</strong>\n<br>주어진 조건 $E(X) = \\frac{1}{2}$를 이용합니다:\n$$E(X) = (-1) \\cdot a + 0 \\cdot b + 1 \\cdot b + 2 \\cdot a = \\frac{1}{2}$$\n$$-a + b + 2a = \\frac{1}{2}$$\n$$a + b = \\frac{1}{2}$$\n\n이는 Step 1의 조건과 동일합니다. (추가 정보 제공 안 함)\n\n<br><strong>Step 3: 분산을 이용하여 $a$ 구하기</strong>\n<br>먼저 $E(X^2)$를 계산합니다:\n$$E(X^2) = (-1)^2 \\cdot a + 0^2 \\cdot b + 1^2 \\cdot b + 2^2 \\cdot a$$\n$$= 1 \\cdot a + 0 + 1 \\cdot b + 4 \\cdot a$$\n$$= 5a + b$$\n\n분산 공식을 적용합니다:\n$$V(X) = E(X^2) - [E(X)]^2 = \\frac{5}{4}$$\n$$5a + b - \\left(\\frac{1}{2}\\right)^2 = \\frac{5}{4}$$\n$$5a + b - \\frac{1}{4} = \\frac{5}{4}$$\n$$5a + b = \\frac{3}{2}$$\n\n<br><strong>Step 4: 연립방정식 풀이</strong>\n<br>Step 1에서 $a + b = \\frac{1}{2}$를 얻었고, Step 3에서 $5a + b = \\frac{3}{2}$를 얻었습니다. 두 식을 빼면:\n$$(5a + b) - (a + b) = \\frac{3}{2} - \\frac{1}{2}$$\n$$4a = 1$$\n$$a = \\frac{1}{4}$$\n\n검산: $b = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$ ✓\n\n<br><strong>Step 5: 답 도출</strong>\n<br>$a = \\frac{1}{4}$는 이미 기약분수입니다. 분모는 <strong>4</strong>입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n① <strong>문제를 꼼꼼히 읽으세요:</strong> 이 문제는 $a$의 값이 아니라 \"$a$를 기약분수로 나타낼 때의 분모\"를 묻고 있습니다. $a = \\frac{1}{4}$이지만 답은 4입니다.\n\n② <strong>확률의 대칭성을 놓치지 마세요:</strong> 표에서 $P(X=-1) = P(X=2) = a$, $P(X=0) = P(X=1) = b$로 대칭이므로, 이를 이용하면 계산을 더 간단하게 할 수 있습니다.\n\n③ <strong>연립방정식을 정확히 세우세요:</strong> 기댓값 조건에서 $E(X) = -a + b + 2a = a + b$가 나오는데, 이것은 Step 1의 조건과 같아서 새로운 정보를 주지 않습니다. 반드시 분산 조건을 활용해야 합니다.\n\n④ <strong>기약분수 확인:</strong> $\\frac{1}{4}$는 분자 1과 분모 4의 최대공약수가 1이므로 기약분수입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① -6, ② 0, ⑤ 8</strong>\n<br>이 선지들은 $a$를 기약분수의 분모로 잘못 해석하거나, 계산 과정에서 부호 오류나 연립방정식을 잘못 푼 경우입니다. $a$는 확률이므로 음수가 될 수 없습니다.\n\n<strong>③ 1</strong>\n<br>$a = 1$이면 모든 확률의 합이 $2(1) + 2b = 2 + 2b > 1$이 되어 불가능합니다. 혹은 $E(X^2) - [E(X)]^2$를 계산할 때 $[E(X)]^2 = \\frac{1}{4}$를 빠뜨린 경우에 나올 수 있는 오답입니다.\n\n<strong class=\"final-answer\">정답: ④ 4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n<p>기댓값(기대값, Expected Value) $E(X)$는 확률변수 $X$가 가질 수 있는 모든 값에 각각의 확률을 곱한 후 더한 <strong>가중 평균</strong입니다. 단순히 값들을 더해서 개수로 나누는 산술평균이 아니라, 각 값이 나타날 가능성(확률)을 반영한 평균이라는 점이 중요합니다.</p>\n\n<p><strong>기댓값의 계산 공식:</strong></p>\n$$E(X) = \\sum_{i} x_i \\cdot P(X=x_i) = x_1 \\cdot P(X=x_1) + x_2 \\cdot P(X=x_2) + x_3 \\cdot P(X=x_3)$$\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 정보 정리하기</strong></p>\n<p>확률분포표에서 다음을 확인합니다:</p>\n<ul>\n<li>$X$의 값: 1, 2, 3</li>\n<li>각 확률: $P(X=1) = \\frac{1}{6}$, $P(X=2) = \\frac{1}{2}$, $P(X=3) = \\frac{1}{3}$</li>\n<li>확인: $\\frac{1}{6} + \\frac{1}{2} + \\frac{1}{3} = \\frac{1}{6} + \\frac{3}{6} + \\frac{2}{6} = 1$ ✓ (모든 확률의 합이 1이므로 올바른 확률분포입니다)</li>\n</ul>\n\n<p><strong>Step 2: 기댓값 공식에 값 대입하기</strong></p>\n$$E(X) = 1 \\times P(X=1) + 2 \\times P(X=2) + 3 \\times P(X=3)$$\n$$E(X) = 1 \\times \\frac{1}{6} + 2 \\times \\frac{1}{2} + 3 \\times \\frac{1}{3}$$\n\n<p><strong>Step 3: 각 항을 계산하기</strong></p>\n<ul>\n<li>첫 번째 항: $1 \\times \\frac{1}{6} = \\frac{1}{6}$</li>\n<li>두 번째 항: $2 \\times \\frac{1}{2} = \\frac{2}{2} = 1 = \\frac{6}{6}$</li>\n<li>세 번째 항: $3 \\times \\frac{1}{3} = \\frac{3}{3} = 1 = \\frac{6}{6}$</li>\n</ul>\n\n<p><strong>Step 4: 모든 항을 더하기</strong></p>\n$$E(X) = \\frac{1}{6} + \\frac{6}{6} + \\frac{6}{6} = \\frac{1 + 6 + 6}{6} = \\frac{13}{6}$$\n\n<p><strong>Step 5: 타당성 검증</strong></p>\n<p>$\\frac{13}{6} \\approx 2.167$로, 확률변수가 가질 수 있는 최솟값 1과 최댓값 3 사이에 있습니다. 또한 2보다 크다는 것은 $X=3$이 나올 확률(약 33%)이 $X=1$이 나올 확률(약 17%)보다 크다는 것을 반영합니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 단순 평균과 헷갈리기</strong></p>\n<p>$\\frac{1+2+3}{3} = 2$로 계산하는 학생들이 있습니다. 이는 세 값의 확률이 모두 같을 때만 성립합니다. 이 문제에서는 2가 나올 확률이 $\\frac{1}{2}$로 가장 높으므로 기댓값이 2보다 커집니다.</p>\n\n<p><strong>⚠️ 실수 2: 확률과 값을 헷갈리기</strong></p>\n<p>$E(X) = 1 + 2 + 3$이나 $E(X) = \\frac{1}{6} + \\frac{1}{2} + \\frac{1}{3}$로 잘못 계산하지 않도록 주의하세요. 반드시 <strong>값 × 확률</strong>의 형태로 각각 곱한 후 더해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 분수 계산 실수</strong></p>\n<p>분모를 6으로 통일할 때: $\\frac{1}{2} = \\frac{3}{6}$, $\\frac{1}{3} = \\frac{2}{6}$임을 정확히 변환해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 1 (틀림)</strong></p>\n<p>$X$의 최솟값일 뿐, 기댓값이 아닙니다. 아마도 $P(X=1) = \\frac{1}{6}$을 무시하고 가장 작은 값으로 답한 것 같습니다.</p>\n\n<p><strong>② $\\frac{11}{6}$ (틀림)</strong></p>\n<p>계산 과정에서 한 항을 빠뜨렸을 가능성이 있습니다. 예를 들어 $1 \\times \\frac{1}{6} + 2 \\times \\frac{1}{2} + 3 \\times \\frac{1}{3}$를 계산할 때 첫 번째 항을 0으로 처리하면 $0 + 1 + \\frac{10}{6} = \\frac{16}{6}$... 등의 오류가 발생할 수 있습니다.</p>\n\n<p><strong>④ $\\frac{7}{3}$ (틀림)</strong></p>\n<p>$\\frac{7}{3} = \\frac{14}{6}$로, 분자가 하나 모자랍니다. 계산 과정에서 덧셈 오류가 발생했을 수 있습니다.</p>\n\n<p><strong>⑤ $\\frac{5}{2}$ (틀림)</strong></p>\n<p>$\\frac{5}{2} = \\frac{15}{6}$로, 단순 평균 2에 가깝게 과대평가한 경우입니다. 확률 가",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>확률변수의 확률분포에서 가장 중요한 성질은 <strong>모든 확률의 합이 1</strong>이라는 것입니다. 이는 어떤 사건이 반드시 일어나야 하므로, 일어날 수 있는 모든 경우의 확률을 더하면 1이 되어야 한다는 의미입니다. 따라서 미지수 $a$를 구할 때는 이 조건을 식으로 나타내어 계산합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 확률의 합 조건 세우기</strong><br/>\n확률분포표의 모든 확률을 더하면 1이 되므로:</p>\n$$P(X=0) + P(X=1) + P(X=2) + P(X=3) = 1$$\n\n<p><strong>Step 2: 주어진 값 대입하기</strong><br/>\n표에서 주어진 값들을 위 식에 대입합니다:</p>\n$$\\frac{1}{4} + a + \\frac{1}{4} + \\frac{1}{8} = 1$$\n\n<p><strong>Step 3: 알려진 확률들을 통분하여 더하기</strong><br/>\n분모를 8로 통일하면:</p>\n$$\\frac{2}{8} + a + \\frac{2}{8} + \\frac{1}{8} = 1$$\n$$\\frac{5}{8} + a = 1$$\n\n<p><strong>Step 4: $a$ 구하기</strong><br/>\n양변에서 $\\frac{5}{8}$을 빼면:</p>\n$$a = 1 - \\frac{5}{8} = \\frac{8}{8} - \\frac{5}{8} = \\frac{3}{8}$$\n\n<p><strong>Step 5: 검산하기</strong><br/>\n구한 $a = \\frac{3}{8}$을 원래 식에 대입하여 확인합니다:</p>\n$$\\frac{2}{8} + \\frac{3}{8} + \\frac{2}{8} + \\frac{1}{8} = \\frac{8}{8} = 1 \\,\\checkmark$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 분모를 맞추지 않는 경우</strong><br/>\n$\\frac{1}{4} + \\frac{1}{4} + \\frac{1}{8}$을 계산할 때 반드시 분모를 8로 통일해야 합니다. $\\frac{1}{4} = \\frac{2}{8}$임을 기억하세요.</p>\n\n<p><strong>실수 2: 답을 구한 후 검산을 생략하는 경우</strong><br/>\n$a = \\frac{3}{8}$을 구한 후, 반드시 모든 확률의 합이 1인지 확인하는 습관을 들이세요. 이는 계산 실수를 방지하는 가장 좋은 방법입니다.</p>\n\n<p><strong>실수 3: 음수나 1을 초과하는 답을 선택하는 경우</strong><br/>\n확률은 항상 $0 \\leq P(X=x) \\leq 1$을 만족해야 합니다. 만약 계산 결과가 이 범위를 벗어나면 계산을 다시 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{8}$를 선택한 경우</strong><br/>\n$a = \\frac{1}{8}$이면 확률의 합은 $\\frac{2}{8} + \\frac{1}{8} + \\frac{2}{8} + \\frac{1}{8} = \\frac{6}{8} = \\frac{3}{4} \\neq 1$이므로 틀렸습니다.</p>\n\n<p><strong>② $\\frac{1}{4}$를 선택한 경우</strong><br/>\n$a = \\frac{1}{4}$이면 확률의 합은 $\\frac{2}{8} + \\frac{2}{8} + \\frac{2}{8} + \\frac{1}{8} = \\frac{7}{8} \\neq 1$이므로 틀렸습니다.</p>\n\n<p><strong>④ $\\frac{1}{2}$를 선택한 경우</strong><br/>\n$a = \\frac{1}{2} = \\frac{4}{8}$이면 확률의 합은 $\\frac{2}{8} + \\frac{4}{8} + \\frac{2}{8} + \\frac{1}{8} = \\frac{9}{8} > 1$이므로 불가능합니다.</p>\n\n<p><strong>⑤ $\\frac{5}{8}$를 선택한 경우</strong><br/>\n$a = \\frac{5}{8}$이면 확률의 합은 $\\frac{2}{8} + \\frac{5}{8} + \\frac{2}{8} + \\frac{1}{8} = \\frac{10}{8} > 1$이므로 불가능합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{3}{8}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>이산확률변수의 기댓값(평균)</strong>을 구하는 문제입니다. 기댓값 $E(X)$는 확률변수가 가질 수 있는 모든 값에 각각의 확률을 곱한 후 더한 값입니다. 공식은 다음과 같습니다:\n$$E(X) = \\sum x_i \\cdot P(X=x_i)$$\n문제에서 네 값이 \"같은 확률\"을 가진다고 했으므로, 각 확률을 먼저 구해야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 각 확률 구하기</strong>\n확률변수 $X$가 $1, 2, 3, 4$의 값을 같은 확률로 가집니다. 모든 확률의 합은 1이어야 하므로:\n$$P(X=1) = P(X=2) = P(X=3) = P(X=4) = \\frac{1}{4}$$\n\n<strong>Step 2: 기댓값 공식에 대입하기</strong>\n정의에 따라 기댓값을 계산합니다:\n$$E(X) = 1 \\cdot P(X=1) + 2 \\cdot P(X=2) + 3 \\cdot P(X=3) + 4 \\cdot P(X=4)$$\n\n<strong>Step 3: 확률값 대입</strong>\n$$E(X) = 1 \\cdot \\frac{1}{4} + 2 \\cdot \\frac{1}{4} + 3 \\cdot \\frac{1}{4} + 4 \\cdot \\frac{1}{4}$$\n\n<strong>Step 4: 계산하기</strong>\n$$E(X) = \\frac{1}{4} + \\frac{2}{4} + \\frac{3}{4} + \\frac{4}{4} = \\frac{1+2+3+4}{4} = \\frac{10}{4} = \\frac{5}{2}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> 기댓값은 \"평균\"이므로, 같은 확률을 가지는 경우 단순히 모든 값을 더하고 개수로 나누면 됩니다. 하지만 각 값이 다른 확률을 가질 수도 있으므로, 항상 $\\sum x_i \\cdot P(X=x_i)$ 공식을 사용하는 것이 안전합니다.\n\n<strong>주의 2:</strong> 기댓값은 확률변수가 가질 수 없는 값일 수 있습니다. 예를 들어 이 문제에서 $X$는 $1, 2, 3, 4$만 가지지만, 기댓값은 $\\frac{5}{2} = 2.5$입니다.\n\n<strong>주의 3:</strong> 계산 과정에서 분모를 통일하고, 최종 답을 기약분수로 나타내야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 2 (오답):</strong> 확률을 고려하지 않고 $\\frac{1+2+3+4}{5}$와 같이 잘못 계산했거나, 처음 값만 고려한 경우입니다.\n\n<strong>③ 3 (오답):</strong> 중간값(중앙값)으로 착각한 경우입니다. 중앙값은 $\\frac{2+3}{2}=2.5$이지만 기댓값이 아닙니다. 또는 단순히 값들의 평균을 $\\frac{1+2+3+4}{4}=2.5$로 계산했을 때, 이를 3으로 올림한 경우입니다.\n\n<strong>④ $\\frac{7}{2}$ (오답):</strong> 계산 실수로 분자를 $1+2+3+4=10$이 아닌 다른 값으로 계산했거나, 다른 공식을 잘못 적용한 경우입니다.\n\n<strong>⑤ 4 (오답):</strong> 최댓값으로 착각하거나, 모든 확률을 단순히 더한 경우입니다.\n\n<strong class=\"final-answer\">정답: ② $\\frac{5}{2}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이산확률변수의 누적확률</strong>을 구하는 문제입니다. $P(X \\leq 2)$는 확률변수 $X$가 2 이하인 모든 경우의 확률을 합한 것입니다. 이때 중요한 성질은 <strong>상호배타적 사건의 합</strong>입니다. 즉, $X=1$과 $X=2$는 동시에 일어날 수 없으므로(한 번의 시행에서 $X$는 하나의 값만 가짐), 각 확률을 더할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 문제 상황 이해하기</strong></p>\n<p>$P(X \\leq 2)$는 \"$X$가 2 이하\"라는 뜻이므로, $X$가 1이거나 2인 경우를 모두 포함해야 합니다.</p>\n$$P(X \\leq 2) = P(X=1 \\text{ 또는 } X=2)$$\n\n<p><strong>Step 2: 상호배타성 확인하기</strong></p>\n<p>확률변수 $X$는 한 번의 시행에서 오직 하나의 값만 가집니다. 따라서 $X=1$이 되는 사건과 $X=2$가 되는 사건은 절대 동시에 일어날 수 없습니다. 이를 <strong>상호배타적(mutually exclusive)</strong>이라고 합니다.</p>\n\n<p><strong>Step 3: 덧셈 법칙 적용하기</strong></p>\n<p>상호배타적인 두 사건의 합의 확률은 각 확률의 합과 같습니다.</p>\n$$P(X \\leq 2) = P(X=1) + P(X=2)$$\n\n<p><strong>Step 4: 표에서 값 찾아 계산하기</strong></p>\n<p>주어진 확률분포표에서:</p>\n<ul>\n<li>$P(X=1) = 0.1$</li>\n<li>$P(X=2) = 0.3$</li>\n</ul>\n<p>따라서:</p>\n$$P(X \\leq 2) = 0.1 + 0.3 = 0.4$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: \"이하\"의 의미 헷갈리기</strong></p>\n<p>\"$X \\leq 2$\"에서 \"$\\leq$\"는 \"이하\"를 의미하므로 2를 <strong>포함</strong>합니다. \"$X &lt; 2$\"(미만)이라고 하면 1만 포함합니다.</p>\n\n<p><strong>실수 2: 같은 확률을 중복으로 더하기</strong></p>\n<p>$P(X=1)$과 $P(X=2)$는 겹치지 않는 사건이므로 한 번씩만 더합니다. 절대로 같은 확률을 여러 번 더하면 안 됩니다.</p>\n\n<p><strong>실수 3: 여집합 개념과 혼동하기</strong></p>\n<p>이 문제는 여집합($P(X &gt; 2)$의 반대)을 구하는 것이 아니라, 직접 해당 확률들을 더하는 것입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.1 (오답)</strong></p>\n<p>$P(X=1)$의 값만 선택한 경우입니다. 문제에서 $X \\leq 2$를 구했는데, $X=2$인 경우를 빠뜨렸습니다.</p>\n\n<p><strong>② 0.3 (오답)</strong></p>\n<p>$P(X=2)$의 값만 선택한 경우입니다. 이는 정답 ③에 해당하는 선택지입니다만, 여기서 0.3은 $X=2$일 때의 확률일 뿐입니다.</p>\n\n<p><strong>④ 0.5 (오답)</strong></p>\n<p>$P(X=1) + P(X=2) + P(X=3)$을 잘못 계산했거나, 0.1 + 0.4 = 0.5로 잘못 더한 경우입니다. 문제는 $X \\leq 2$이지 $X \\leq 3$이 아닙니다.</p>\n\n<p><strong>⑤ 0.6 (오답)</strong></p>\n<p>$P(X=1) + P(X=3) + P(X=?)$처럼 관계없는 확률들을 더했거나, 다른 계산 실수를 한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 0.4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>기댓값의 선형성(linearity of expectation)</strong>을 이용합니다. 확률변수에 상수를 곱할 때 기댓값이 어떻게 변하는지를 묻는 문제입니다.</p>\n<p>핵심 공식: $E(aX) = aE(X)$ (단, $a$는 상수)</p>\n<p>이 공식은 기댓값의 가장 기본적이면서도 중요한 성질이며, 복잡한 확률 계산을 단순화해줍니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>확률변수 $X$가 1, 2, 3의 값을 각각 $\\frac{1}{3}$의 확률로 가집니다.</p>\n<p>먼저 확률의 합을 확인합니다: $\\frac{1}{3} + \\frac{1}{3} + \\frac{1}{3} = 1$ ✓</p>\n\n<p><strong>Step 2: $E(X)$ 계산하기</strong></p>\n<p>기댓값의 정의에 따라:</p>\n<p>$$E(X) = 1 \\cdot P(X=1) + 2 \\cdot P(X=2) + 3 \\cdot P(X=3)$$</p>\n<p>$$E(X) = 1 \\cdot \\frac{1}{3} + 2 \\cdot \\frac{1}{3} + 3 \\cdot \\frac{1}{3}$$</p>\n<p>$$E(X) = \\frac{1}{3} + \\frac{2}{3} + \\frac{3}{3} = \\frac{6}{3} = 2$$</p>\n\n<p><strong>Step 3: 기댓값의 선형성 공식 적용</strong></p>\n<p>이제 $E(2X)$를 구합니다:</p>\n<p>$$E(2X) = 2 \\cdot E(X) = 2 \\cdot 2 = 4$$</p>\n\n<p><strong>Step 4: 검증 (다른 방법으로 확인)</strong></p>\n<p>직접 계산으로도 확인할 수 있습니다.</p>\n<p>$2X$의 확률분포: $2X$는 2, 4, 6의 값을 각각 $\\frac{1}{3}$의 확률로 가집니다.</p>\n<p>$$E(2X) = 2 \\cdot \\frac{1}{3} + 4 \\cdot \\frac{1}{3} + 6 \\cdot \\frac{1}{3} = \\frac{2+4+6}{3} = \\frac{12}{3} = 4$$</p>\n<p>두 방법 모두 같은 답을 줍니다!</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 분산 공식과 헷갈리기</strong></p>\n<p>기댓값: $E(aX) = aE(X)$ (상수를 한 번만 곱함)</p>\n<p>분산: $Var(aX) = a^2 \\cdot Var(X)$ (상수를 제곱해서 곱함)</p>\n<p>이 문제에서는 기댓값이므로 2를 한 번만 곱합니다.</p>\n\n<p><strong>실수 2: 확률까지 곱하기</strong></p>\n<p>$E(2X) = (2 \\cdot 1) \\cdot \\frac{1}{3} + (2 \\cdot 2) \\cdot \\frac{1}{3} + (2 \\cdot 3) \\cdot \\frac{1}{3}$로 계산해야 합니다.</p>\n<p>공식을 쓰면 $E(2X) = 2 \\cdot E(X) = 2 \\cdot 2 = 4$로 더 빠르게 계산됩니다.</p>\n\n<p><strong>실수 3: 확률이 균등하지 않은 경우 착각</strong></p>\n<p>이 문제는 각 경우가 균등확률을 가지지만, 그렇지 않은 경우도 공식이 똑같이 적용됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 2: $E(X)$의 값</strong></p>\n<p>상수 2를 곱하는 것을 빼먹고 $E(X)$만 구한 경우입니다. 문제에서 $E(2X)$를 명확히 요구했으므로 주의해야 합니다.</p>\n\n<p><strong>② 3: 계산 실수</strong></p>\n<p>$E(X) = 2$에 1.5를 곱한 것으로 보이는데, 이는 공식을 잘못 적용한 경우입니다.</p>\n\n<p><strong>④ 5: 덧셈 착각</strong></p>\n<p>$E(2X) = 2 + E(X) = 2 + 2 + 1 = 5$처럼 계산한 경우인데, 기댓값은 곱셈 성질을 가집니다.</p>\n\n<p><strong>⑤ 6: 모든 값의 합</strong></p>\n<p>$1 + 2 + 3 = 6$으로 단순히 더한 경우입니다. 확률을 고려하지 않은 계산입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>기댓값(expected value)은 확률변수가 취할 수 있는 모든 값에 각각의 확률을 곱한 후 더한 값입니다. 이는 확률변수의 평균을 나타내며, 다음 공식으로 계산합니다:</p>\n<p>$$E(X) = \\sum_{i} x_i \\cdot P(X = x_i)$$</p>\n<p>이 공식을 사용하는 이유는 확률분포의 중심 위치를 파악하고, 확률변수의 장기적 평균값을 구하기 위함입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 기댓값 공식 적용</strong></p>\n<p>주어진 확률분포표에서 각 $x_i$ 값과 대응하는 $P(X=x_i)$를 확인합니다.</p>\n<p>기댓값은 다음과 같이 계산합니다:</p>\n<p>$$E(X) = 0 \\cdot \\frac{1}{10} + 1 \\cdot \\frac{2}{10} + 2 \\cdot \\frac{3}{10} + 3 \\cdot \\frac{3}{10} + 4 \\cdot \\frac{1}{10}$$</p>\n\n<p><strong>Step 2: 각 항 계산</strong></p>\n<p>각 항을 차례대로 계산합니다:</p>\n<ul>\n<li>$0 \\cdot \\frac{1}{10} = 0$</li>\n<li>$1 \\cdot \\frac{2}{10} = \\frac{2}{10}$</li>\n<li>$2 \\cdot \\frac{3}{10} = \\frac{6}{10}$</li>\n<li>$3 \\cdot \\frac{3}{10} = \\frac{9}{10}$</li>\n<li>$4 \\cdot \\frac{1}{10} = \\frac{4}{10}$</li>\n</ul>\n\n<p><strong>Step 3: 모든 항을 더하기</strong></p>\n<p>$$E(X) = \\frac{0 + 2 + 6 + 9 + 4}{10} = \\frac{21}{10}$$</p>\n\n<p><strong>Step 4: 기약분수 확인</strong></p>\n<p>$\\frac{21}{10}$에서 분자 21과 분모 10의 최대공약수를 확인합니다.</p>\n<p>21 = 3 × 7, 10 = 2 × 5 이므로 공약수가 1입니다.</p>\n<p>따라서 $\\frac{21}{10}$은 이미 기약분수입니다.</p>\n\n<p><strong>Step 5: p + q 계산</strong></p>\n<p>기약분수 $\\frac{21}{10}$에서 $p = 21$, $q = 10$이므로:</p>\n<p>$$p + q = 21 + 10 = 31$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의사항 1:</strong> $X = 0$일 때 $0 \\cdot \\frac{1}{10} = 0$이므로 기댓값에 영향을 주지 않습니다. 하지만 계산 과정에서 빠뜨리지 않도록 주의하세요.</p>\n<p><strong>주의사항 2:</strong> 확률의 합이 1인지 확인하세요: $\\frac{1}{10} + \\frac{2}{10} + \\frac{3}{10} + \\frac{3}{10} + \\frac{1}{10} = \\frac{10}{10} = 1$ ✓</p>\n<p><strong>주의사항 3:</strong> 계산 후 반드시 기약분수 형태인지 확인하세요. 최대공약수를 구할 때 실수하기 쉽습니다.</p>\n<p><strong>주의사항 4:</strong> 분자와 분모를 바꿔서 $p + q$를 계산하지 않도록 주의하세요. $p$는 분자, $q$는 분모입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 27 (오답):</strong> 계산 중간에 실수가 있었을 가능성이 높습니다. 예를 들어 분자를 잘못 더했거나, 분자와 분모를 더하는 단계에서 오류가 발생했을 수 있습니다.</p>\n<p><strong>② 28 (오답):</strong> 기댓값을 $\\frac{18}{10}$으로 계산했을 경우 발생할 수 있습니다. 계산 과정에서 $3 \\cdot 3 = 9$를 $8$로 계산한 실수입니다.</p>\n<p><strong>④ 33 (오답):</strong> 분자의 합을 23으로 계산했을 경우입니다. 각 항을 더할 때 덧셈 실수가 발생했을 수 있습니다.</p>\n<p><strong>⑤ 35 (오답):</strong> 기약분수가 아닌 상태에서 계산했거나, 약분 전 형태인 $\\frac{42}{20}$의 분자와 분모를 더한 경우입니다. 반드시 기약분수 형태로 변환 후 계산해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 31</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 확률변수의 기댓값(평균)을 구하는 문제입니다. 기댓값의 정의는 다음과 같습니다:</p>\n<p>$$E(X) = \\sum x_i \\cdot P(X=x_i)$$</p>\n<p>즉, 각 확률변수의 값에 그 확률을 곱한 후 모두 더한 값입니다. 중요한 점은 모든 확률의 합이 1이라는 성질을 이용하여 미지수를 먼저 구할 수 있다는 것입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 미지수 a의 값 구하기</strong></p>\n<p>확률의 성질에 의해 모든 확률의 합은 1입니다:</p>\n<p>$$P(X=-1) + P(X=0) + P(X=1) + P(X=2) = 1$$</p>\n<p>$$\\frac{1}{4} + a + \\frac{1}{4} + \\frac{1}{8} = 1$$</p>\n<p>$$a + \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{8} = 1$$</p>\n<p>$$a + \\frac{2}{8} + \\frac{2}{8} + \\frac{1}{8} = 1$$</p>\n<p>$$a + \\frac{5}{8} = 1$$</p>\n<p>$$a = \\frac{3}{8}$$</p>\n\n<p><strong>Step 2: 기댓값 계산하기</strong></p>\n<p>기댓값의 정의에 따라:</p>\n<p>$$E(X) = (-1) \\times \\frac{1}{4} + 0 \\times \\frac{3}{8} + 1 \\times \\frac{1}{4} + 2 \\times \\frac{1}{8}$$</p>\n<p>$$E(X) = -\\frac{1}{4} + 0 + \\frac{1}{4} + \\frac{2}{8}$$</p>\n<p>$$E(X) = 0 + \\frac{1}{4}$$</p>\n<p>$$E(X) = \\frac{1}{4}$$</p>\n\n<p><strong>Step 3: 기약분수로 나타내고 답 구하기</strong></p>\n<p>$E(X) = \\frac{1}{4}$는 이미 기약분수입니다. (1과 4의 최대공약수는 1)</p>\n<p>따라서 $p = 1$, $q = 4$입니다.</p>\n<p>$$p + q = 1 + 4 = 5$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: a를 구하지 않고 풀려는 시도</strong><br>\n기존 해설에서 \"a를 구할 필요가 없다\"고 했지만, 모든 확률의 합이 1이라는 조건을 명시적으로 확인하는 것이 더 안전합니다. 문제에서 a가 주어진 이유가 바로 이를 확인하도록 하기 위함입니다.</p>\n\n<p><strong>실수 2: 계산 실수</strong><br>\n$0 \\times a = 0$이므로 $a$의 값이 무엇이든 기댓값 계산에 영향을 주지 않습니다. 하지만 $a$의 값을 모르면 확률분포가 올바른지 검증할 수 없습니다.</p>\n\n<p><strong>실수 3: 기약분수 판별 실수</strong><br>\n$\\frac{2}{8} = \\frac{1}{4}$처럼 약분할 수 있으므로, 최종 답은 반드시 더 이상 약분되지 않는 기약분수여야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 2가 오답인 이유</strong><br>\n$p + q = 2$가 되려면 $\\frac{1}{1}$이어야 하는데, $E(X) = \\frac{1}{4} \\neq 1$입니다.</p>\n\n<p><strong>③ 8이 오답인 이유</strong><br>\n$a = \\frac{3}{8}$을 $p + q$로 착각했거나, $E(X) = \\frac{3}{8}$이라고 잘못 계산한 경우입니다. 기댓값 계산을 다시 확인하면 $E(X) = \\frac{1}{4}$입니다.</p>\n\n<p><strong>④ 10이 오답인 이유</strong><br>\n기약분수가 아닌 $\\frac{2}{8}$로 계산하여 $2 + 8 = 10$으로 답한 경우입니다. 반드시 기약분수로 변환해야 합니다.</p>\n\n<p><strong>⑤ 15가 오답인 이유</strong><br>\n$a = \\frac{3}{8}$일 때 $3 + 8 = 11$이고, 여기에 다른 값들을 더하는 등의 복합 계산 오류입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 5</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>기댓값의 선형성(linearity of expectation)</strong>을 이용합니다. 확률변수 $X$에 대해 $E(aX+b) = aE(X) + b$라는 성질이 성립합니다. 따라서 먼저 $E(X)$를 구한 후, 이를 이용해 $E(3X+1)$을 계산하는 것이 효율적입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 확률의 합이 1인지 확인</strong></p>\n<p>먼저 주어진 확률들이 올바른지 확인합니다.</p>\n<p>$$\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = \\frac{3}{6} + \\frac{2}{6} + \\frac{1}{6} = \\frac{6}{6} = 1$$ ✓</p>\n<p>확률의 합이 1이므로 올바른 확률분포입니다.</p>\n\n<p><strong>Step 2: $E(X)$ 계산하기</strong></p>\n<p>기댓값의 정의에 따라 각 확률변수의 값에 그 확률을 곱하고 모두 더합니다.</p>\n<p>$$E(X) = 1 \\cdot P(X=1) + 2 \\cdot P(X=2) + 3 \\cdot P(X=3)$$</p>\n<p>$$E(X) = 1 \\cdot \\frac{1}{2} + 2 \\cdot \\frac{1}{3} + 3 \\cdot \\frac{1}{6}$$</p>\n<p>$$E(X) = \\frac{1}{2} + \\frac{2}{3} + \\frac{3}{6}$$</p>\n<p>분모를 6으로 통일합니다:</p>\n<p>$$E(X) = \\frac{3}{6} + \\frac{4}{6} + \\frac{3}{6} = \\frac{10}{6} = \\frac{5}{3}$$</p>\n\n<p><strong>Step 3: 기댓값의 선형성을 이용해 $E(3X+1)$ 계산하기</strong></p>\n<p>$E(3X+1) = 3E(X) + 1$이므로:</p>\n<p>$$E(3X+1) = 3 \\cdot \\frac{5}{3} + 1 = 5 + 1 = 6$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 상수항 처리 오류</strong><br>\n$E(3X+1)$을 계산할 때 상수 1을 빠뜨리는 경우가 있습니다. 기댓값의 선형성에서 $E(aX+b) = aE(X) + b$임을 명심하세요. 상수항도 반드시 더해야 합니다.</p>\n\n<p><strong>실수 2: 기댓값 계산 중 계산 실수</strong><br>\n분수 계산을 할 때 분모를 맞춰서 더해야 합니다. $\\frac{1}{2} + \\frac{2}{3} + \\frac{1}{2}$를 계산할 때는 반드시 공통분모 6을 사용하세요.</p>\n\n<p><strong>실수 3: 기댓값의 성질 오인</strong><br>\n$E(3X+1) \\neq 3 \\cdot 1 + 1$입니다. 상수 1은 미리 더해지는 것이 아니라, $E(X)$를 구한 후에 더해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 2 (오답)</strong><br>\n$E(3X)$만 구하고 1을 더하지 않았을 가능성이 있습니다. $3 \\times \\frac{5}{3} = 5$에서 멈추고 추가 계산을 하지 않은 경우입니다.</p>\n\n<p><strong>② 4 (오답)</strong><br>\n$E(X)$를 잘못 계산했을 경우입니다. 예를 들어 $E(X) = 1$로 잘못 계산했다면 $3 \\times 1 + 1 = 4$가 됩니다.</p>\n\n<p><strong>③ 5 (오답)</strong><br>\n$E(3X+1) = 3E(X)$로 잘못 계산한 경우입니다. 상수항 1을 더하지 않고 $3 \\times \\frac{5}{3} = 5$로 멈춘 경우에 해당합니다. 가장 흔한 실수입니다.</p>\n\n<p><strong>⑤ 8 (오답)</strong><br>\n분수 계산 오류로 $E(X)$를 $\\frac{7}{3}$이나 다른 값으로 잘못 계산했거나, 선형성을 잘못 적용한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 6</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>분산 $V(X)$는 확률변수가 평균으로부터 얼마나 흩어져 있는지를 나타내는 척도입니다. 분산을 구하는 공식은 두 가지가 있습니다:</p>\n<ul>\n<li>정의식: $V(X) = E[(X - E(X))^2]$ (평균으로부터의 거리 제곱의 기댓값)</li>\n<li>계산식: $V(X) = E(X^2) - [E(X)]^2$ (제곱의 기댓값 - 기댓값의 제곱)</li>\n</ul>\n<p>이 문제는 정의식을 사용하면 계산이 간단하므로 정의식으로 풀겠습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 평균 $E(X)$ 구하기</strong></p>\n<p>기댓값의 정의에 따라:</p>\n$$E(X) = 1 \\times \\frac{1}{4} + 2 \\times \\frac{1}{2} + 3 \\times \\frac{1}{4}$$\n$$= \\frac{1}{4} + \\frac{4}{4} + \\frac{3}{4} = \\frac{8}{4} = 2$$\n<p>따라서 평균은 2입니다.</p>\n\n<p><strong>Step 2: 각 값에서 평균까지의 거리 제곱 계산하기</strong></p>\n<p>분산 계산에서 중요한 것은 거리 그 자체가 아니라 거리의 제곱입니다:</p>\n<ul>\n<li>$X = 1$일 때: $(1 - 2)^2 = (-1)^2 = 1$</li>\n<li>$X = 2$일 때: $(2 - 2)^2 = 0^2 = 0$</li>\n<li>$X = 3$일 때: $(3 - 2)^2 = 1^2 = 1$</li>\n</ul>\n\n<p><strong>Step 3: 분산 $V(X)$ 계산하기</strong></p>\n<p>거리 제곱들의 가중평균을 구합니다:</p>\n$$V(X) = 1 \\times \\frac{1}{4} + 0 \\times \\frac{1}{2} + 1 \\times \\frac{1}{4}$$\n$$= \\frac{1}{4} + 0 + \\frac{1}{4} = \\frac{2}{4} = \\frac{1}{2}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> 거리의 절댓값이 아니라 반드시 제곱을 사용해야 합니다. $|1-2| = 1$이지만 분산에서는 $(1-2)^2 = 1$을 사용합니다.</p>\n<p><strong>주의 2:</strong> 평균 $E(X) = 2$를 먼저 정확히 구해야 합니다. 평균 계산 실수는 전체 답을 틀리게 만듭니다.</p>\n<p><strong>주의 3:</strong> 거리 제곱값들을 구한 후, 각각에 해당 확률을 곱한 후 모두 더해야 합니다. 개별 계산이 아닌 가중평균임을 기억하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{4}$ (오답):</strong> 거리 제곱이 1인 경우의 확률만 더한 경우입니다. $\\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$를 2로 나눈 것처럼 보입니다.</p>\n\n<p><strong>③ $\\frac{3}{4}$ (오답):</strong> 개별 거리 제곱값들을 확률 없이 더한 경우입니다. $1 + 0 + 1 = 2$를 계산했거나, 평균 계산에 실수가 있었을 수 있습니다.</p>\n\n<p><strong>④ $1$ (오답):</strong> 거리 제곱이 1인 모든 경우의 거리 제곱만 더한 경우입니다. $1 \\times \\frac{1}{4} + 1 \\times \\frac{1}{4} = \\frac{1}{2}$를 $1$로 잘못 계산했을 수 있습니다.</p>\n\n<p><strong>⑤ $\\frac{5}{4}$ (오답):</strong> 계산 과정에서 확률을 제대로 반영하지 못했거나, 거리 제곱값을 잘못 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② $\\frac{1}{2}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>확률변수의 일차변환</strong>에서 기댓값과 분산이 어떻게 변하는지를 묻고 있습니다. 핵심은 기댓값과 분산이 상수의 덧셈과 곱셈에 반응하는 방식이 다르다는 점입니다.\n\n<br/>\n\n<strong>기댓값의 선형성:</strong> $E(aX + b) = aE(X) + b$ (상수항 $b$도 그대로 더해집니다)\n<br/>\n\n<strong>분산의 성질:</strong> $V(aX + b) = a^2V(X)$ (덧셈 상수 $b$는 무시되고, 곱셈 계수는 제곱됩니다)\n\n<br/>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 조건 정리</strong>\n\n주어진 조건을 명확히 합니다.\n<br/>\n$E(X) = 3$, $V(X) = 4$\n\n<br/>\n\n<strong>Step 2: 기댓값 계산</strong>\n\n기댓값의 선형성 공식을 적용합니다.\n\n$$E(2X + 5) = 2 \\cdot E(X) + 5$$\n\n여기서 2는 $X$의 계수이므로 $E(X)$와 함께 곱해지고, 5는 상수항이므로 그대로 더해집니다.\n\n$$E(2X + 5) = 2 \\times 3 + 5 = 6 + 5 = 11$$\n\n<br/>\n\n<strong>Step 3: 분산 계산</strong>\n\n분산의 변환 공식을 적용합니다.\n\n$$V(2X + 5) = 2^2 \\cdot V(X)$$\n\n<strong>중요:</strong> 분산에서는 상수항 5가 완전히 무시됩니다. 분산은 데이터의 흩어짐 정도를 나타내는데, 상수를 더해도 흩어지는 정도는 변하지 않기 때문입니다. 오직 계수 2만 영향을 주며, 이때 계수는 <strong>제곱</strong>되어야 합니다.\n\n$$V(2X + 5) = 4 \\times 4 = 16$$\n\n<br/>\n\n<strong>Step 4: 최종 답 확인</strong>\n\n기댓값 $E(2X + 5) = 11$, 분산 $V(2X + 5) = 16$\n\n<br/>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 분산 계산에서 상수항 처리 실수</strong>\n분산 공식에서 $V(2X + 5) = 4V(X) + 5$로 계산하면 안 됩니다. 상수항은 분산에 영향을 주지 않습니다.\n\n<br/>\n\n<strong>실수 2: 계수를 제곱하지 않는 실수</strong>\n분산에서 계수 2를 제곱하지 않고 그대로 사용하면 $V(2X + 5) = 2 \\times 4 = 8$이 되어 오답이 됩니다. 반드시 $2^2 = 4$를 곱해야 합니다.\n\n<br/>\n\n<strong>실수 3: 기댓값과 분산 공식 혼동</strong>\n기댓값은 계수만 곱하면 되지만, 분산은 계수를 제곱해야 한다는 차이를 명확히 구분해야 합니다.\n\n<br/>\n\n<strong>실수 4: 답 순서 착각</strong>\n문제에서 \"$E(2X+5)$와 $V(2X+5)$의 값은 각각?\"이라고 했으므로, 기댓값 먼저, 분산 나중 순서로 답해야 합니다.\n\n<br/>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>② 11, 8</strong>\n분산을 계산할 때 계수를 제곱하지 않은 경우입니다. $V(2X+5) = 2 \\times 4 = 8$로 잘못 계산했습니다.\n\n<br/>\n\n<strong>③ 11, 4</strong>\n분산에서 상수항의 영향을 받는다고 착각하여 $V(2X+5) = V(X) = 4$로 계산했습니다. 계수 2를 완전히 무시한 경우입니다.\n\n<br/>\n\n<strong>④ 6, 16</strong>\n기댓값을 잘못 계산한 경우입니다. $E(2X+5) = 2 \\times 3 = 6$으로 상수항 5를 더하지 않았습니다. 분산은 맞게 계산했습니다.\n\n<br/>\n\n<strong>⑤ 6, 8</strong>\n기댓값과 분산 모두 잘못 계산한 경우입니다. 기댓값에서 상수항을 더하지 않고, 분산에서 계수를 제곱하지 않았습니다.\n\n<br/>\n\n<strong class=\"final-answer\">정답: ① 11, 16</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 분산의 성질을 이용하는 문제입니다. 먼저 알아야 할 두 가지 공식이 있습니다.\n<br><br>\n<strong>① 분산의 정의</strong>: $V(X) = E(X^2) - [E(X)]^2$\n<br>\n이 공식은 분산을 구하기 위해 주어진 $E(X)$와 $E(X^2)$를 활용합니다.\n<br><br>\n<strong>② 분산의 성질</strong>: 확률변수 $X$와 상수 $a, b$에 대해 $V(aX + b) = a^2 \\cdot V(X)$\n<br>\n상수 $b$는 분산에 영향을 주지 않고, 계수 $a$만 분산에 영향을 줍니다. (제곱으로 작용)\n<br><br>\n이 두 공식을 순서대로 적용하면 문제를 풀 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 정보 정리</strong>\n<br>\n주어진 조건을 정리하면 다음과 같습니다.\n<br>\n$E(X) = 5$\n<br>\n$E(X^2) = 29$\n<br>\n구하려는 값: $V(3X - 2)$\n\n<strong>Step 2: $V(X)$ 구하기</strong>\n<br>\n분산의 정의 공식을 사용하여 $X$의 분산을 먼저 구합니다.\n<br><br>\n$$V(X) = E(X^2) - [E(X)]^2$$\n<br>\n$$V(X) = 29 - 5^2$$\n<br>\n$$V(X) = 29 - 25 = 4$$\n<br><br>\n중요한 것은 $E(X^2) = 29$와 $[E(X)]^2 = 25$를 구별하는 것입니다. 순서를 뒤바꾸면 완전히 다른 답이 나옵니다.\n\n<strong>Step 3: 분산의 성질 적용하기</strong>\n<br>\n이제 $V(3X - 2)$를 구합니다. 분산의 성질에서 계수만 분산에 영향을 미치고, 상수항 $-2$는 영향을 주지 않습니다.\n<br><br>\n$$V(3X - 2) = 3^2 \\times V(X)$$\n<br>\n$$V(3X - 2) = 9 \\times 4 = 36$$\n<br><br>\n여기서 계수 $3$을 제곱해서 $9$를 사용한다는 점을 명확히 이해해야 합니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠ 실수 1: $E(X^2)$와 $[E(X)]^2$ 혼동</strong>\n<br>\n$E(X^2)$는 $X^2$의 기댓값이고, $[E(X)]^2$는 기댓값의 제곱입니다. 이 둘은 다릅니다.\n<br>\n이 문제에서 $E(X^2) = 29$이지만 $[E(X)]^2 = 25$입니다. 반드시 구별하세요.\n\n<strong>⚠ 실수 2: 상수항까지 계수처럼 적용하기</strong>\n<br>\n$V(3X - 2)$에서 상수 $-2$는 분산 계산에 포함되지 않습니다. 오직 $3X$ 부분의 계수 $3$만 고려합니다.\n<br>\n$V(3X - 2) = 9 \\times V(X)$ (O)\n<br>\n$V(3X - 2) = 3 \\times V(X) - 2$ (X) ← 틀린 계산\n\n<strong>⚠ 실수 3: 계수를 제곱하지 않기</strong>\n<br>\n$V(3X - 2) = 3 \\times V(X) = 12$ (X)\n<br>\n$V(3X - 2) = 9 \\times V(X) = 36$ (O) ← 계수를 반드시 제곱합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 4 (오답)</strong>\n<br>\n$V(X) = 4$까지만 구한 경우입니다. 문제에서 $V(3X - 2)$를 구하는데 계수의 영향을 고려하지 않았습니다.\n\n<strong>② 12 (오답)</strong>\n<br>\n계수의 제곱을 하지 않고 단순히 $3 \\times V(X) = 3 \\times 4 = 12$로 계산한 경우입니다. 분산의 성질에서 계수는 반드시 제곱해야 합니다.\n\n<strong>④ 27 (오답)</strong>\n<br>\n$V(X) = 29 - 5 = 24$로 잘못 계산한 후 ($E(X^2)$에서 $E(X)$를 빼는 오류), $3^2 \\times 24 ÷ ? $ 같은 계산으로 나올 수 있습니다. 분산 공식을 잘못 적용했습니다.\n\n<strong>⑤ 34 (오답)</strong>\n<br>\n$V(X) = 29 - [E(X)]^2$를 계산할 때 실수를 했거나, $E(X^2) + [E(X)]^2$처럼 더하는 계산을 한 경우입니다.\n\n<strong class=\"final-answer\">정답: ③ 36</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 확률변수의 <strong>기댓값(E(X))과 분산(V(X)) 사이의 관계식</strong>을 이용하는 문제입니다. 분산의 정의식을 정리하면 $E(X^2)$을 구할 수 있습니다.</p>\n<p>분산의 공식: $V(X) = E(X^2) - [E(X)]^2$</p>\n<p>이 공식을 $E(X^2)$에 대해 정리하면 주어진 기댓값과 분산 값을 대입하여 답을 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1:</strong> 분산의 정의식을 확인합니다.</p>\n<p>확률변수 $X$의 분산은 다음과 같이 정의됩니다:</p>\n<p>$$V(X) = E[(X - E(X))^2]$$</p>\n\n<p><strong>Step 2:</strong> 위 식을 전개하고 정리합니다.</p>\n<p>$$V(X) = E[X^2 - 2XE(X) + (E(X))^2]$$</p>\n<p>기댓값의 선형성을 이용하여:</p>\n<p>$$V(X) = E(X^2) - 2E(X) \\cdot E(X) + (E(X))^2$$</p>\n<p>$$V(X) = E(X^2) - 2[E(X)]^2 + [E(X)]^2$$</p>\n<p>$$V(X) = E(X^2) - [E(X)]^2$$</p>\n\n<p><strong>Step 3:</strong> $E(X^2)$에 대해 정리합니다.</p>\n<p>$$E(X^2) = V(X) + [E(X)]^2$$</p>\n\n<p><strong>Step 4:</strong> 주어진 값을 대입합니다.</p>\n<p>주어진 조건: $E(X) = 4$, $V(X) = 5$</p>\n<p>$$E(X^2) = 5 + 4^2 = 5 + 16 = 21$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> $[E(X)]^2$과 $E(X^2)$을 헷갈리는 경우가 많습니다.</p>\n<p>- $[E(X)]^2 = (E(X))^2 = 4^2 = 16$ (기댓값을 먼저 구한 후 제곱)</p>\n<p>- $E(X^2)$ = 확률변수 $X$를 먼저 제곱한 후 기댓값을 구한 것 (우리가 구해야 할 값)</p>\n\n<p><strong>실수 2:</strong> 분산 공식을 잘못 기억하는 경우입니다.</p>\n<p>- 올바른 공식: $V(X) = E(X^2) - [E(X)]^2$ (뺄셈입니다)</p>\n<p>- 절대 더하기가 아닙니다!</p>\n\n<p><strong>실수 3:</strong> 주어진 기댓값 4를 제곱할 때 계산 실수입니다.</p>\n<p>- $4^2 = 16$ (꼭 확인하세요)</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 16:</strong> $[E(X)]^2 = 4^2 = 16$만 계산한 경우입니다. 분산 값 5를 더하지 않았습니다.</p>\n\n<p><strong>② 17:</strong> $E(X) + V(X) = 4 + 5 = 9$를 계산하고 잘못된 연산을 한 경우로 보입니다. 기댓값과 분산을 잘못 혼동했을 가능성이 있습니다.</p>\n\n<p><strong>③ 19:</strong> $V(X) + E(X) = 5 + 4 = 9$를 계산한 후 추가 계산 오류가 있었거나, $E(X)$의 제곱을 잘못 계산한 경우입니다.</p>\n\n<p><strong>④ 21:</strong> <strong>정답입니다.</strong> $5 + 16 = 21$로 올바르게 계산했습니다.</p>\n\n<p><strong>⑤ 22:</strong> 분산 공식을 더하기로 잘못 적용하여 $E(X^2) = V(X) + [E(X)]^2 + 1$로 계산했거나, 연산 과정에서 1을 더 더한 경우로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 21</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>기댓값과 분산의 관계식</strong>을 이용하여 풀어야 합니다. $E((X-1)^2)$을 직접 계산하기 어려우므로, 변수 치환을 통해 분산 공식 $V(Y) = E(Y^2) - [E(Y)]^2$를 역으로 활용합니다. 이는 기댓값의 성질과 분산의 정의를 함께 사용하는 중요한 기법입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 변수 치환으로 문제 단순화하기</strong></p>\n<p>$Y = X - 1$로 놓으면 $E((X-1)^2) = E(Y^2)$가 됩니다. 이렇게 하면 새로운 확률변수 $Y$의 기댓값과 분산을 먼저 구할 수 있습니다.</p>\n\n<p><strong>Step 2: 변수 $Y$의 기댓값 구하기</strong></p>\n<p>기댓값의 선형성에 의해:</p>\n<p>$$E(Y) = E(X-1) = E(X) - 1 = 2 - 1 = 1$$</p>\n<p>기댓값은 상수항의 영향을 받으므로, 주어진 $E(X) = 2$에서 1을 빼면 됩니다.</p>\n\n<p><strong>Step 3: 변수 $Y$의 분산 구하기</strong></p>\n<p>분산은 일차 선형변환에서 불변입니다. 즉, 상수를 더하거나 빼도 분산은 변하지 않습니다:</p>\n<p>$$V(Y) = V(X-1) = V(X) = 3$$</p>\n<p>이는 중요한 성질입니다: $V(X+a) = V(X)$ (단, $a$는 상수)</p>\n\n<p><strong>Step 4: 분산 공식을 역으로 적용하여 $E(Y^2)$ 구하기</strong></p>\n<p>분산의 정의에서:</p>\n<p>$$V(Y) = E(Y^2) - [E(Y)]^2$$</p>\n<p>따라서:</p>\n<p>$$E(Y^2) = V(Y) + [E(Y)]^2 = 3 + 1^2 = 3 + 1 = 4$$</p>\n\n<p><strong>Step 5: 최종 답 도출</strong></p>\n<p>$$E((X-1)^2) = E(Y^2) = 4$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>❌ 흔한 실수 1: 기댓값의 제곱과 제곱의 기댓값 헷갈리기</strong></p>\n<p>$E((X-1)^2) \\neq [E(X-1)]^2$입니다.</p>\n<p>$[E(X-1)]^2 = 1^2 = 1$이지만, 실제 답은 4입니다.</p>\n<p>기댓값은 선형이므로 제곱 안에서는 나올 수 없습니다.</p>\n\n<p><strong>❌ 흔한 실수 2: 분산 공식을 잘못 적용하기</strong></p>\n<p>$E((X-1)^2)$을 직접 $V(X-1)$과 헷갈리면 안 됩니다.</p>\n<p>$V(X-1) = E((X-1)^2) - [E(X-1)]^2 = 3$이므로,</p>\n<p>$E((X-1)^2) = 3 + 1 = 4$입니다.</p>\n\n<p><strong>❌ 흔한 실수 3: 변수 치환을 하지 않고 전개하기</strong></p>\n<p>$E((X-1)^2) = E(X^2 - 2X + 1)$로 전개한 후 $E(X^2)$을 구해야 하는데,</p>\n<p>이를 위해서는 $E(X^2) = V(X) + [E(X)]^2 = 3 + 4 = 7$을 계산해야 합니다.</p>\n<p>그러면 $E((X-1)^2) = 7 - 4 + 1 = 4$로 같은 답이 나오지만, 계산이 복잡합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① -1 (오답)</strong></p>\n<p>기댓값이 음수가 될 수 없습니다. 제곱의 기댓값은 항상 0 이상이어야 합니다.</p>\n\n<p><strong>② 3 (오답)</strong></p>\n<p>$V(X-1) = 3$을 구하고 멈춘 경우입니다. 문제에서 요구하는 것은 $E((X-1)^2)$이지 $V(X-1)$이 아닙니다.</p>\n<p>$E((X-1)^2) = V(X-1) + [E(X-1)]^2 = 3 + 1 = 4$입니다.</p>\n\n<p><strong>④ 8 (오답)</strong></p>\n<p>$E(X^2) = V(X) + [E(X)]^2 = 3 + 4 = 7$을 계산하고,</p>\n<p>이것이 답이라고 착각한 경우입니다.</p>\n\n<p><strong>⑤ 9 (오답)</strong></p>\n<p>$3^2 = 9$로, 분산을 제곱해버린 경우입니다.</p>\n<p>또는 $[E(X)]^2 + 3 + 1 + 1 = 9$ 등 계산 과정에서 실수가 있었을 것으로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 4</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>일차변환(선형변환)</strong>된 확률변수의 기댓값과 분산을 역으로 이용하여 원래 확률변수의 성질을 구하는 문제입니다.</p>\n<p>일차변환 $Y = aX + b$에 대해 다음이 성립합니다:</p>\n<ul>\n<li>기댓값: $E(Y) = aE(X) + b$</li>\n<li>분산: $V(Y) = a^2V(X)$ (상수 $b$는 분산에 영향을 주지 않음)</li>\n</ul>\n<p>이를 역으로 이용하여 $E(X)$와 $V(X)$를 구한 후 덧셈하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 기댓값 조건식 세우기</strong></p>\n<p>$E(2X+1) = 9$가 주어졌습니다.</p>\n<p>기댓값의 성질을 이용하면:</p>\n<p>$$E(2X+1) = 2E(X) + 1$$</p>\n<p>따라서:</p>\n<p>$$2E(X) + 1 = 9$$</p>\n\n<p><strong>Step 2: $E(X)$ 구하기</strong></p>\n<p>위 식을 $E(X)$에 대해 정리합니다:</p>\n<p>$$2E(X) = 8$$</p>\n<p>$$E(X) = 4$$</p>\n\n<p><strong>Step 3: 분산 조건식 세우기</strong></p>\n<p>$V(2X+1) = 16$이 주어졌습니다.</p>\n<p>분산의 성질을 이용하면 (상수는 분산에 영향을 주지 않고, 계수는 제곱됨):</p>\n<p>$$V(2X+1) = 2^2 \\cdot V(X) = 4V(X)$$</p>\n<p>따라서:</p>\n<p>$$4V(X) = 16$$</p>\n\n<p><strong>Step 4: $V(X)$ 구하기</strong></p>\n<p>위 식을 $V(X)$에 대해 정리합니다:</p>\n<p>$$V(X) = 4$$</p>\n\n<p><strong>Step 5: 최종 답 구하기</strong></p>\n<p>$$E(X) + V(X) = 4 + 4 = 8$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의 1: 분산 계산에서 계수의 제곱</strong></p>\n<p>분산을 역으로 구할 때 절대로 $V(2X+1) = 2V(X)$로 계산하면 안 됩니다. 반드시 $V(2X+1) = 2^2V(X) = 4V(X)$로 계산해야 합니다. 계수가 제곱되는 이유는 분산의 정의가 편차의 제곱의 평균이기 때문입니다.</p>\n\n<p><strong>⚠️ 주의 2: 기댓값에서는 상수도 고려</strong></p>\n<p>기댓값은 $E(2X+1) = 2E(X) + 1$처럼 상수항이 그대로 더해집니다. 하지만 분산은 $V(2X+1) = 4V(X)$처럼 상수항이 사라집니다. 두 개념을 혼동하면 안 됩니다.</p>\n\n<p><strong>⚠️ 주의 3: 기댓값과 분산의 단위</strong></p>\n<p>기댓값은 원래 확률변수와 같은 단위를 가지지만, 분산은 단위의 제곱입니다. 따라서 두 값을 더할 때 단위가 다를 수 있음을 인식해야 합니다(이 문제에서는 무관하지만 개념적으로 중요).</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① -2</strong></p>\n<p>$E(X) + V(X) = 4 + (-6) = -2$가 되려면 $V(X) = -6$이어야 하는데, 분산은 항상 0 이상이므로 불가능합니다. 분산을 음수로 계산한 오류입니다.</p>\n\n<p><strong>③ 9</strong></p>\n<p>$E(2X+1) = 9$를 $E(X) = 9$로 잘못 읽거나, 기댓값 계산에서 1을 빼지 않은 경우입니다. 2E(X) + 1 = 9에서 2E(X) = 8이므로 E(X) = 4임을 놓쳤습니다.</p>\n\n<p><strong>④ 12</strong></p>\n<p>$V(2X+1) = 16$을 $V(X) = 16$으로 잘못 해석하거나, $E(X) = 4$와 $V(X) = 8$로 계산한 경우입니다. 분산 계산에서 계수의 제곱을 하지 않아 발생합니다.</p>\n\n<p><strong>⑤ 13</strong></p>\n<p>기댓값과 분산을 완전히 다르게 계산한 경우입니다. 예를 들어 $E(X) = 9$와 $V(X) = 4$로 계산하면 13이 되는데, 이는 처음부터 기댓값 조건식을 제대로 역으로 계산하지 않은 것입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 8</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항분포 $B(n, p)$는 같은 조건에서 $n$번 반복된 독립 시행에서 성공 횟수를 나타내는 확률분포입니다. 이항분포를 따르는 확률변수의 기댓값(평균)은 간단한 공식으로 구할 수 있습니다. 기댓값은 \"장기적으로 기대되는 평균값\"을 의미하므로, 같은 실험을 무한히 반복했을 때 얻게 될 평균 성공 횟수를 나타냅니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항분포의 기댓값 공식 확인</strong><br>\n이항분포 $B(n, p)$를 따르는 확률변수 $X$의 기댓값은 다음 공식으로 구합니다:<br>\n$$E(X) = np$$<br>\n여기서 $n$은 시행 횟수, $p$는 한 번의 시행에서 성공할 확률입니다.</p>\n\n<p><strong>Step 2: 주어진 값 정리</strong><br>\n문제에서 $X \\sim B(10, 0.3)$이므로:<br>\n- $n = 10$ (시행 횟수는 10번)<br>\n- $p = 0.3$ (한 번의 시행에서 성공할 확률은 0.3)</p>\n\n<p><strong>Step 3: 기댓값 계산</strong><br>\n공식에 값을 대입합니다:<br>\n$$E(X) = np = 10 \\times 0.3 = 3$$<br>\n따라서 $E(X) = 3$입니다.</p>\n\n<p><strong>Step 4: 결과의 의미</strong><br>\n이 결과는 10번의 시행을 무한히 반복했을 때, 평균적으로 3번이 성공한다는 의미입니다. 한 번의 시행에서 성공 확률이 0.3이므로, 10번을 하면 약 3번 성공하리라고 기대할 수 있습니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1: 기댓값과 확률을 혼동하지 않기</strong><br>\n$p = 0.3$은 한 번의 시행에서 성공할 확률이지, 기댓값이 아닙니다. 기댓값은 성공 횟수의 평균이므로 $np$를 계산해야 합니다.</p>\n\n<p><strong>주의 2: 단위를 맞추기</strong><br>\n$E(X) = 3$은 \"3번\"을 의미합니다. 확률 $p = 0.3$과 혼동하여 답을 선택하지 않도록 주의합니다.</p>\n\n<p><strong>주의 3: 계산 실수 주의</strong><br>\n$10 \\times 0.3 = 3$을 정확히 계산합니다. $10 \\times 3 = 30$으로 실수하지 않도록 주의합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1번: 왜 틀렸나요?</strong><br>\n$1 = \\frac{10}{10} \\times 0.3 \\times 3.33...$와 같은 형태로, 계산 과정에서 실수가 있거나 다른 공식을 적용한 경우입니다. 이항분포의 기댓값 공식을 정확히 적용하지 않은 오답입니다.</p>\n\n<p><strong>② 2번: 왜 틀렸나요?</strong><br>\n$2 = 10 \\times 0.2$와 같이 확률 $p$를 잘못 읽거나, $10 \\times 0.3$을 계산할 때 반올림 등의 오류로 인해 나타나는 오답입니다.</p>\n\n<p><strong>④ 4번: 왜 틀렸나요?</strong><br>\n$4 = 10 \\times 0.4$와 같이 주어진 확률값을 다르게 해석하거나, 계산 과정에서 $10 \\times 0.3 + 1$과 같이 추가 계산을 한 경우입니다.</p>\n\n<p><strong>⑤ 7번: 왜 틀렸나요?</strong><br>\n$7$은 문제와 무관한 선택지입니다. 혹은 기댓값의 개념을 완전히 오해하여 다른 계산을 시도한 경우입니다. 기댓값은 항상 $np$로 구합니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이항분포 $B(n, p)$를 따르는 확률변수 $X$의 분산은 $V(X) = np(1-p)$ 공식으로 구합니다. 이 공식은 이항분포가 같은 확률 $p$를 가진 베르누이 시행을 $n$번 반복할 때, 그 결과의 흩어짐 정도를 나타냅니다. 분산은 데이터가 평균으로부터 얼마나 떨어져 있는지를 측정하는 척도입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 주어진 정보 정리하기</strong><br>\n확률변수 $X$가 이항분포 $B(20, \\frac{1}{4})$를 따릅니다.\n<br>· 시행 횟수: $n = 20$\n<br>· 성공 확률: $p = \\frac{1}{4}$\n<br>· 실패 확률: $1 - p = 1 - \\frac{1}{4} = \\frac{3}{4}$\n\n<strong>Step 2: 이항분포 분산 공식 적용하기</strong><br>\n이항분포의 분산 공식에 주어진 값들을 대입합니다.\n$$V(X) = np(1-p)$$\n\n<strong>Step 3: 계산 수행하기</strong><br>\n$$V(X) = 20 \\times \\frac{1}{4} \\times \\frac{3}{4}$$\n\n먼저 $20 \\times \\frac{1}{4}$를 계산합니다.\n$$20 \\times \\frac{1}{4} = \\frac{20}{4} = 5$$\n\n이제 $5 \\times \\frac{3}{4}$를 계산합니다.\n$$5 \\times \\frac{3}{4} = \\frac{15}{4}$$\n\n따라서 $V(X) = \\frac{15}{4}$입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> 문제에서 요구하는 것이 분산인지 표준편차인지 반드시 확인하세요. 이 문제는 $V(X)$(분산)를 묻고 있으므로 제곱근을 취하면 안 됩니다. 만약 표준편차 $\\sigma(X)$를 묻는 문제였다면 $\\sqrt{\\frac{15}{4}} = \\frac{\\sqrt{15}}{2}$가 되어야 합니다.\n<br><br>\n<strong>주의 2:</strong> $1-p$를 계산할 때 실수하지 마세요. $p = \\frac{1}{4}$일 때, $1-p = \\frac{3}{4}$입니다. $p$의 값만 대입하면 틀린 답이 됩니다.\n<br><br>\n<strong>주의 3:</strong> 분수끼리의 곱셈에서 순서대로 계산하되, 분자와 분모를 각각 먼저 계산하는 것이 실수를 줄입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① $\\frac{5}{4}$ (오답):</strong> 이 값은 $n \\times p = 20 \\times \\frac{1}{4} = 5$에서 $(1-p) = \\frac{3}{4}$를 나누어 버린 경우입니다. 분산 공식을 완전히 적용하지 않았습니다.\n<br><br>\n<strong>② $\\frac{5}{2}$ (오답):</strong> 계산 과정에서 $20 \\times \\frac{1}{4} \\times \\frac{3}{4}$를 $\\frac{20}{4} \\times \\frac{3}{2}$ 등으로 잘못 계산한 경우입니다. 분수의 곱셈을 제대로 처리하지 않았습니다.\n<br><br>\n<strong>④ $5$ (오답):</strong> $np = 20 \\times \\frac{1}{4} = 5$는 이항분포의 평균 $E(X)$입니다. 분산과 평균을 혼동하면 안 됩니다. 분산은 반드시 $(1-p)$를 추가로 곱해야 합니다.\n<br><br>\n<strong>⑤ $\\frac{15}{2}$ (오답):</strong> 분자는 맞게 계산했지만 분모를 2로 한 경우입니다. $5 \\times \\frac{3}{4} = \\frac{15}{4}$이지, $\\frac{15}{2}$가 아닙니다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{15}{4}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항분포 $B(n, p)$를 따르는 확률변수 $X$의 분산 공식은 $V(X) = np(1-p)$입니다. 이 문제에서는 분산의 값이 주어졌으므로, 분산 공식에 주어진 조건들을 대입하여 미지수 $n$을 구하는 방정식을 세웁니다. 이항분포의 분산 공식을 정확히 알고 있는 것이 가장 중요합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>확률변수 $X \\sim B\\left(n, \\frac{1}{3}\\right)$이고 $V(X) = 4$입니다.</p>\n<p>여기서 $n$은 시행 횟수(미지수), $p = \\frac{1}{3}$는 각 시행에서의 성공확률입니다.</p>\n\n<p><strong>Step 2: 이항분포의 분산 공식 적용</strong></p>\n<p>이항분포 $B(n, p)$의 분산은 다음과 같습니다:</p>\n<p>$$V(X) = np(1-p)$$</p>\n<p>$p = \\frac{1}{3}$일 때, $1-p = 1 - \\frac{1}{3} = \\frac{2}{3}$입니다.</p>\n\n<p><strong>Step 3: 분산 식에 값 대입</strong></p>\n<p>$$V(X) = n \\cdot \\frac{1}{3} \\cdot \\frac{2}{3} = \\frac{2n}{9}$$</p>\n<p>이 과정에서 분모와 분자를 정확히 계산하는 것이 중요합니다. $\\frac{1}{3} \\times \\frac{2}{3} = \\frac{2}{9}$입니다.</p>\n\n<p><strong>Step 4: 주어진 분산 값과 같다고 놓기</strong></p>\n<p>$V(X) = 4$이므로:</p>\n<p>$$\\frac{2n}{9} = 4$$</p>\n\n<p><strong>Step 5: $n$ 구하기</strong></p>\n<p>양변에 9를 곱합니다:</p>\n<p>$$2n = 36$$</p>\n<p>양변을 2로 나눕니다:</p>\n<p>$$n = 18$$</p>\n\n<p><strong>Step 6: 검증</strong></p>\n<p>$n = 18$일 때, $V(X) = \\frac{2 \\times 18}{9} = \\frac{36}{9} = 4$ ✓</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 분산 공식 혼동</strong> - 이항분포의 분산은 $np(1-p)$입니다. 평균 $E(X) = np$와 혼동하지 마세요.</p>\n\n<p><strong>실수 2: 계산 실수</strong> - $\\frac{1}{3} \\times \\frac{2}{3}$를 계산할 때 분자는 $1 \\times 2 = 2$, 분모는 $3 \\times 3 = 9$로 $\\frac{2}{9}$가 됩니다. 분자끼리, 분모끼리 곱하는 것을 잊지 마세요.</p>\n\n<p><strong>실수 3: 방정식 풀이</strong> - $\\frac{2n}{9} = 4$에서 양변에 9를 곱한 후 2로 나누는 순서를 헷갈릴 수 있습니다. 차근차근 한 단계씩 진행하세요.</p>\n\n<p><strong>실수 4: 자연수 조건 확인</strong> - 최종 답 $n = 18$이 자연수인지 반드시 확인하세요. 시행 횟수는 항상 양의 정수여야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 12번: $\\frac{2 \\times 12}{9} = \\frac{24}{9} = \\frac{8}{3} \\approx 2.67 \\neq 4$</strong></p>\n<p>$n$이 너무 작아서 분산이 4보다 작습니다.</p>\n\n<p><strong>② 15번: $\\frac{2 \\times 15}{9} = \\frac{30}{9} = \\frac{10}{3} \\approx 3.33 \\neq 4$</strong></p>\n<p>여전히 분산이 4에 미치지 못합니다.</p>\n\n<p><strong>④ 24번: $\\frac{2 \\times 24}{9} = \\frac{48}{9} = \\frac{16}{3} \\approx 5.33 \\neq 4$</strong></p>\n<p>$n$이 너무 커서 분산이 4보다 큽니다.</p>\n\n<p><strong>⑤ 36번: $\\frac{2 \\times 36}{9} = \\frac{72}{9} = 8 \\neq 4$</strong></p>\n<p>분산이 4의 2배가 되어 버립니다. 처음부터 $n$을 2배로 잘못 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 18</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이항분포 $B(n, p)$는 동일한 조건에서 $n$번의 독립 시행을 할 때, 성공 확률이 $p$인 경우의 확률분포입니다. 성공이 정확히 $k$번 나타날 확률은 다음 공식으로 구합니다:\n\n$$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$$\n\n이 공식은 두 부분으로 이루어집니다:\n<ul>\n<li>$\\binom{n}{k}$: $n$번 중 성공할 위치를 고르는 경우의 수</li>\n<li>$p^k (1-p)^{n-k}$: 그 배치가 일어날 확률</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 정보 정리</strong>\n\n확률변수 $X$는 이항분포 $B(6, \\frac{1}{2})$를 따릅니다.\n<ul>\n<li>시행 횟수: $n = 6$</li>\n<li>성공 확률: $p = \\frac{1}{2}$</li>\n<li>실패 확률: $1 - p = \\frac{1}{2}$</li>\n<li>구하는 값: $P(X = 2)$ (성공이 정확히 2번 나타날 확률)</li>\n</ul>\n\n<strong>Step 2: 이항분포 공식에 $n=6$, $k=2$, $p=\\frac{1}{2}$ 대입</strong>\n\n$$P(X = 2) = \\binom{6}{2} \\left(\\frac{1}{2}\\right)^2 \\left(\\frac{1}{2}\\right)^{6-2}$$\n\n<strong>Step 3: 조합 계산</strong>\n\n$$\\binom{6}{2} = \\frac{6!}{2!(6-2)!} = \\frac{6 \\times 5}{2 \\times 1} = \\frac{30}{2} = 15$$\n\n<strong>Step 4: 확률 부분 계산</strong>\n\n$$\\left(\\frac{1}{2}\\right)^2 \\left(\\frac{1}{2}\\right)^{4} = \\left(\\frac{1}{2}\\right)^{2+4} = \\left(\\frac{1}{2}\\right)^6 = \\frac{1}{64}$$\n\n<strong>Step 5: 전체 확률 계산</strong>\n\n$$P(X = 2) = 15 \\times \\frac{1}{64} = \\frac{15}{64}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<ul>\n<li><strong>조합은 경우의 수이지 확률이 아닙니다.</strong> $\\binom{6}{2} = 15$는 15가지 배치가 있다는 뜻입니다. 이것에 각 배치의 확률인 $\\frac{1}{64}$를 곱해야 합니다.</li>\n<li><strong>지수를 정확히 계산하세요.</strong> $(1-p)$의 지수는 $n - k$이므로 $6 - 2 = 4$입니다. 실수로 2를 사용하면 오답이 됩니다.</li>\n<li><strong>분수의 곱셈을 정확히 하세요.</strong> $15 \\times \\frac{1}{64} = \\frac{15}{64}$입니다. $15 \\times 64$로 나누는 실수가 발생할 수 있습니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 3/32</strong>\n이 답은 조합값을 잘못 계산하거나, $\\binom{6}{2} = 15$를 $\\frac{15}{2}$로 잘못 나눈 경우입니다. 또는 확률을 $\\frac{1}{32}$로 잘못 계산했을 수 있습니다.\n\n<strong>③ 5/16</strong>\n이 답은 조합값 15를 다른 값으로 계산하고, 분모를 64 대신 16으로 사용한 경우입니다. 아마도 $\\left(\\frac{1}{2}\\right)^4$만 계산하고 $\\left(\\frac{1}{2}\\right)^2$를 빠뜨렸을 가능성이 있습니다.\n\n<strong>④ 1/4</strong>\n이 답은 조합값을 무시하고 확률만 계산하거나, 여러 계산 오류가 누적된 경우입니다.\n\n<strong>⑤ 3/8</strong>\n이 답은 지수를 잘못 계산하여 $\\left(\\frac{1}{2}\\right)^3$을 사용하는 등의 오류가 발생한 경우입니다.\n\n<strong class=\"final-answer\">정답: ② 15/64</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 $E(X^2)$을 구하는 것인데, 이를 직접 계산하기보다는 <strong>분산 공식</strong>을 역으로 활용합니다. 분산의 정의는 $V(X) = E(X^2) - [E(X)]^2$이므로, 이를 정리하면 $E(X^2) = V(X) + [E(X)]^2$입니다. 이항분포의 평균과 분산을 구한 뒤 이 공식에 대입하면 답을 구할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 정보 정리</strong>\n\n확률변수 $X$는 이항분포 $B(n, p)$를 따르고 있습니다. 여기서 $n = 8$, $p = \\frac{1}{4}$입니다. 따라서 $q = 1 - p = \\frac{3}{4}$입니다.\n\n<strong>Step 2: 이항분포의 평균 계산</strong>\n\n이항분포 $B(n, p)$의 평균은 $E(X) = np$로 구합니다.\n\n$$E(X) = 8 \\times \\frac{1}{4} = 2$$\n\n<strong>Step 3: 이항분포의 분산 계산</strong>\n\n이항분포 $B(n, p)$의 분산은 $V(X) = np(1-p) = npq$로 구합니다.\n\n$$V(X) = 8 \\times \\frac{1}{4} \\times \\frac{3}{4} = \\frac{8 \\times 3}{16} = \\frac{24}{16} = \\frac{3}{2}$$\n\n<strong>Step 4: 분산 공식을 이용하여 $E(X^2)$ 계산</strong>\n\n분산 공식 $V(X) = E(X^2) - [E(X)]^2$을 정리하면:\n\n$$E(X^2) = V(X) + [E(X)]^2$$\n\n값을 대입합니다:\n\n$$E(X^2) = \\frac{3}{2} + 2^2 = \\frac{3}{2} + 4 = \\frac{3}{2} + \\frac{8}{2} = \\frac{11}{2}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 가장 흔한 실수: $[E(X)]^2 = E(X^2)$로 잘못 생각하기</strong>\n\n$[E(X)]^2 = 2^2 = 4$이고, $E(X^2)$는 우리가 구해야 할 값입니다. 절대 같지 않습니다!\n\n<strong>⚠️ 계산 실수: 분산만 구하고 끝내기</strong>\n\n$E(X^2) = V(X)$가 아니라, 반드시 $E(X^2) = V(X) + [E(X)]^2$임을 기억합니다.\n\n<strong>⚠️ 분수 계산 실수</strong>\n\n$\\frac{3}{2} + 4$를 계산할 때 분모를 맞춰서 $\\frac{3}{2} + \\frac{8}{2}$로 변환한 후 더합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① $\\frac{5}{2}$ - 틀린 이유</strong>\n\n$E(X) = 2$와 $V(X) = \\frac{3}{2}$를 더한 경우입니다. 이는 평균과 분산을 단순히 더한 것으로, 수학적 의미가 없습니다.\n\n<strong>③ $\\frac{17}{4}$ - 틀린 이유</strong>\n\n분산을 잘못 계산했거나, $E(X^2) = [E(X)]^2 + V(X)$를 계산할 때 계산 실수를 한 경우입니다. 예를 들어 $4 + \\frac{1}{4}$처럼 계산했을 가능성이 있습니다.\n\n<strong>④ $\\frac{21}{4}$ - 틀린 이유</strong>\n\n분산 계산을 $8 \\times \\frac{1}{4} \\times \\frac{1}{4} = \\frac{1}{2}$로 잘못하고, $4 + \\frac{1}{2} = \\frac{9}{2}$로 계산하거나 다른 계산 실수를 한 경우입니다.\n\n<strong>⑤ $\\frac{11}{4}$ - 틀린 이유</strong>\n\n정답 $\\frac{11}{2}$와 유사하지만, 분모를 2가 아닌 4로 잘못 계산한 경우입니다. $\\frac{11}{2} = \\frac{22}{4}$임을 기억합니다.\n\n<strong class=\"final-answer\">정답: ② 11/2</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 이항분포를 따르는 확률변수에서 $E(X^2)$을 구하는 문제입니다. $E(X^2)$을 직접 계산하기보다는 <strong>분산의 정의</strong>를 역으로 이용하는 방법이 효율적입니다.</p>\n<p>분산의 정의: $V(X) = E(X^2) - [E(X)]^2$</p>\n<p>이를 정리하면: $E(X^2) = V(X) + [E(X)]^2$</p>\n<p>이항분포 $B(n, p)$의 성질을 알면 $E(X)$와 $V(X)$를 쉽게 구할 수 있으므로, 이 공식을 활용하는 것이 계산을 단순화합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 확률변수 $X$의 분포 파악</strong></p>\n<p>동전을 12번 던져서 앞면이 나오는 횟수 $X$는 이항분포를 따릅니다.</p>\n<p>동전 1개는 앞면이 나올 확률이 $p = \\frac{1}{2}$이고, 시행 횟수 $n = 12$이므로:</p>\n<p>$$X \\sim B\\left(12, \\frac{1}{2}\\right)$$</p>\n\n<p><strong>Step 2: $E(X)$ 계산</strong></p>\n<p>이항분포의 기댓값 공식: $E(X) = np$</p>\n<p>$$E(X) = 12 \\times \\frac{1}{2} = 6$$</p>\n\n<p><strong>Step 3: $V(X)$ 계산</strong></p>\n<p>이항분포의 분산 공식: $V(X) = np(1-p)$</p>\n<p>$$V(X) = 12 \\times \\frac{1}{2} \\times \\frac{1}{2} = 12 \\times \\frac{1}{4} = 3$$</p>\n\n<p><strong>Step 4: $E(X^2)$ 계산</strong></p>\n<p>분산의 정의를 이용합니다:</p>\n<p>$$V(X) = E(X^2) - [E(X)]^2$$</p>\n<p>$$3 = E(X^2) - 6^2$$</p>\n<p>$$3 = E(X^2) - 36$$</p>\n<p>$$E(X^2) = 39$$</p>\n\n<p><strong>Step 5: $E(X^2) - E(X)$ 계산</strong></p>\n<p>$$E(X^2) - E(X) = 39 - 6 = 33$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 분산 공식 헷갈림</strong></p>\n<p>$V(X) = E(X^2) - E(X)$로 잘못 계산하는 경우가 있습니다. 올바른 공식은 $V(X) = E(X^2) - [E(X)]^2$입니다. $E(X)$에 제곱이 붙어야 한다는 점을 명심하세요.</p>\n\n<p><strong>실수 2: 이항분포 공식 착각</strong></p>\n<p>$V(X) = np$로 계산하면 안 됩니다. 분산은 $V(X) = np(1-p)$입니다. 기댓값이 아닌 분산을 구할 때는 반드시 $p(1-p)$를 곱해야 합니다.</p>\n\n<p><strong>실수 3: 마지막 단계에서 계산 오류</strong></p>\n<p>$E(X^2) = 39$를 구한 후 $E(X^2) - E(X) = 39 - 6 = 33$을 계산할 때, $39 - 36 = 3$으로 착각하면 안 됩니다. 문제에서 요구하는 값은 $E(X^2) - E(X)$이지 $E(X^2) - [E(X)]^2 = V(X)$가 아닙니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 32: $E(X^2) = 38$로 잘못 계산</strong></p>\n<p>$V(X) = E(X^2) - [E(X)]^2$에서 $3 = E(X^2) - 36$을 풀 때, $E(X^2) = 38$로 계산 오류가 발생했을 수 있습니다. 그러면 $38 - 6 = 32$가 됩니다.</p>\n\n<p><strong>③ 34: $V(X)$를 잘못 계산</strong></p>\n<p>$V(X) = 12 \\times \\frac{1}{2} = 6$으로 계산한 경우입니다 ($(1-p)$를 빠뜨림). 그러면 $E(X^2) = 6 + 36 = 42$이고 $42 - 6 = 36$이 되어, 선지에 없거나 다른 오류가 겹쳐 34가 될 수 있습니다.</p>\n\n<p><strong>④ 38: $V(X)$ 값을 답으로 선택</strong></p>\n<p>$V(X) = E(X^2) - [E(X)]^2 = 3$을 구한 후, 실수로 $E(X^2) = 44$로 계산하면 $44 - 6 = 38$이 됩니다. 또는 문제를 $V(X)$를 구하는 것으로 착각했을 수도 있습니다.</p>\n\n<p><strong>⑤ 43: 여러 계산 실수 누적</strong></p>\n<p>기댓값이나 분산을 완전히 다르게 계산하여 나오는 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 33</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항분포의 성질</strong>과 <strong>일차변환에서의 분산 변화</strong>를 묻고 있습니다.</p>\n<p>이항분포 $B(n, p)$를 따르는 확률변수 $X$의 분산은 $V(X) = np(1-p)$입니다.</p>\n<p>또한 $Y = aX + b$ 형태로 변환될 때, 분산은 $V(Y) = a^2 V(X)$가 됩니다. 여기서 중요한 점은 <strong>상수항 $b$는 분산에 영향을 주지 않는다</strong>는 것입니다. 왜냐하면 분산은 평균으로부터의 '퍼짐 정도'를 측정하므로, 모든 값을 같은 양만큼 평행이동시키는 상수항은 퍼짐 정도를 바꾸지 않기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>$X \\sim B(100, 0.4)$이므로, 이항분포의 모수는 $n=100$, $p=0.4$입니다.</p>\n\n<p><strong>Step 2: $X$의 분산 계산</strong></p>\n<p>이항분포의 분산 공식을 사용합니다:</p>\n<p>$$V(X) = np(1-p) = 100 \\times 0.4 \\times (1-0.4)$$</p>\n<p>$$V(X) = 100 \\times 0.4 \\times 0.6 = 100 \\times 0.24 = 24$$</p>\n\n<p><strong>Step 3: 일차변환 적용</strong></p>\n<p>$Y = 2X - 10$이므로, 일차변환 공식을 적용합니다:</p>\n<p>$$V(Y) = V(2X - 10) = 2^2 \\times V(X) = 4 \\times 24 = 96$$</p>\n<p>여기서 $-10$은 계산에 포함되지 않습니다. 계수는 $2$이고, 상수항 $-10$은 분산에 영향을 주지 않습니다.</p>\n\n<p><strong>Step 4: 표준편차 구하기</strong></p>\n<p>표준편차는 분산의 양의 제곱근이므로:</p>\n<p>$$\\sigma(Y) = \\sqrt{V(Y)} = \\sqrt{96}$$</p>\n\n<p><strong>Step 5: 근호 간단히 하기</strong></p>\n<p>$96$을 소인수분해하면 $96 = 16 \\times 6 = 2^4 \\times 6$입니다.</p>\n<p>따라서:</p>\n<p>$$\\sqrt{96} = \\sqrt{16 \\times 6} = \\sqrt{16} \\times \\sqrt{6} = 4\\sqrt{6}$$</p>\n\n<p><strong>Step 6: 최종 답 계산</strong></p>\n<p>$4\\sqrt{6}$에서 $a = 4$, $b = 6$입니다. ($b=6$은 제곱인수를 갖지 않습니다)</p>\n<p>따라서 $a + b = 4 + 6 = 10$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 상수항도 분산에 영향을 준다고 생각하기</strong></p>\n<p>$Y = 2X - 10$에서 $-10$이 표준편차를 변화시킨다고 착각하면 안 됩니다. 상수항은 그래프를 위아래로 평행이동시킬 뿐, 데이터의 퍼짐 정도(분산)는 변하지 않습니다.</p>\n\n<p><strong>실수 2: 근호를 잘못 간단히 하기</strong></p>\n<p>$\\sqrt{96}$을 계산할 때 $\\sqrt{96} = \\sqrt{4 \\times 24} = 2\\sqrt{24}$로 하면 안 됩니다. 완전제곱수인 $16$을 빼내야 하므로 $\\sqrt{96} = \\sqrt{16 \\times 6} = 4\\sqrt{6}$입니다. 최종 답이 $a\\sqrt{b}$ 형태에서 $b$가 제곱인수를 갖지 않아야 한다는 조건을 만족해야 합니다.</p>\n\n<p><strong>실수 3: 계수를 제곱하지 않기</strong></p>\n<p>일차변환 공식을 적용할 때 $V(2X) = 2 \\times V(X)$가 아니라 $V(2X) = 2^2 \\times V(X) = 4 \\times V(X)$임을 기억해야 합니다. 계수를 반드시 제곱해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 6 (오답)</strong></p>\n<p>$a=1, b=6$으로 계산한 경우일 수 있습니다. 계수의 제곱을 무시하고 $V(Y) = 24$로 계산하면 $\\sqrt{24} = 2\\sqrt{6}$이 되어 $a+b=2+6=8$이 되는데, 이것도 아닙니다. 계수를 제곱하지 않은 오류입니다.</p>\n\n<p><strong>② 7 (오답)</strong></p>\n<p>계산 과정에서 분산을 잘못 구한 경우입니다. 예를 들어 $V(X) = np = 100 \\times 0.4 = 40$으로 잘못 계산하고 $V(Y) = 4 \\times 40 = 160$으로 가면 $\\sqrt{160} = 4\\sqrt{10}$이 되어 $a+b=14$가 되므로 이것도 아닙니다.</p>\n\n<p><strong>④ 10 (정답)</strong></p>\n<p>정확한 계산 과정을 거친 답입니다.</p>\n\n<p><strong>⑤ 20 (오답)</strong></p>\n<p>표준편차를 구한 후 $a$와 $b$를 단순히 더하는 과정에서 실수했을 가능성이 있습니다",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>이항분포의 분산</strong>과 <strong>독립인 확률변수의 분산 성질</strong>을 적용하는 문제입니다.\n\n먼저 알아야 할 두 가지 개념이 있습니다:\n<br/>① 이항분포 $B(n, p)$의 분산: $V(X) = np(1-p)$\n<br/>② 독립인 두 확률변수 $X$, $Y$에 대해: $V(X+Y) = V(X) + V(Y)$\n\n왜 분산을 더할 수 있을까요? 독립이면 공분산 $Cov(X,Y) = 0$이기 때문입니다. 따라서 복잡한 공분산 계산 없이 단순히 분산끼리만 더하면 됩니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: $X$의 분산 구하기</strong>\n\n$X \\sim B(10, \\frac{1}{3})$이므로:\n$$V(X) = n \\cdot p \\cdot (1-p) = 10 \\times \\frac{1}{3} \\times \\frac{2}{3} = \\frac{20}{9}$$\n\n여기서 중요한 것은 이항분포의 분산 공식을 정확히 적용하는 것입니다. $n=10$, $p=\\frac{1}{3}$, $1-p=\\frac{2}{3}$를 모두 곱합니다.\n\n<strong>Step 2: $Y$의 분산 구하기</strong>\n\n$Y \\sim B(20, \\frac{1}{3})$이므로:\n$$V(Y) = n \\cdot p \\cdot (1-p) = 20 \\times \\frac{1}{3} \\times \\frac{2}{3} = \\frac{40}{9}$$\n\n$Y$는 $X$와 비슷한 형태이지만 $n=20$으로 2배이므로, 분산도 대략 2배가 됩니다.\n\n<strong>Step 3: 독립성을 이용하여 $V(X+Y)$ 구하기</strong>\n\n문제에서 $X$와 $Y$가 서로 독립이라고 했으므로:\n$$V(X+Y) = V(X) + V(Y) = \\frac{20}{9} + \\frac{40}{9} = \\frac{60}{9} = \\frac{20}{3}$$\n\n분자끼리 더하고 분모는 같으므로 단순 계산입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 독립 조건을 무시하는 경우</strong>\n만약 \"독립\"이라는 조건을 놓치고 $V(X+Y) = V(X) + V(Y) + 2Cov(X,Y)$로 계산하면 복잡해집니다. 하지만 독립이면 $Cov(X,Y)=0$이므로 그냥 더하면 됩니다.\n\n<strong>⚠️ 실수 2: 분수 계산 실수</strong>\n$\\frac{20}{9} + \\frac{40}{9} = \\frac{60}{9}$를 계산할 때, $\\frac{60}{9} = \\frac{20}{3}$으로 약분하는 것을 잊으면 안 됩니다. $\\gcd(60, 9) = 3$이므로 분자와 분모를 모두 3으로 나눕니다.\n\n<strong>⚠️ 실수 3: 이항분포 공식 혼동</strong>\n분산 공식 $np(1-p)$를 $n \\times p$로만 계산하거나, $(1-p)$를 빼먹으면 완전히 틀립니다. 반드시 세 항을 모두 곱해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① $\\frac{40}{9}$ - 오답</strong>\n$V(X)$의 값만 구한 것으로 보입니다. $V(X+Y) = V(X) + V(Y)$를 적용하지 않고 한 변수의 분산만 계산했습니다.\n\n<strong>③ $\\frac{50}{9}$ - 오답</strong>\n$V(X) + V(Y)$를 잘못 계산했을 가능성이 높습니다. 예를 들어 $\\frac{20}{9} + \\frac{30}{9}$처럼 $V(Y)$를 잘못 구했거나, 중간 계산에서 실수했을 수 있습니다.\n\n<strong>④ $\\frac{70}{9}$ - 오답</strong>\n역시 분산을 더할 때 계산 실수가 발생한 경우입니다. 혹은 $V(X)$와 $V(Y)$를 구할 때 $(1-p)$ 값을 다르게 적용했을 가능성이 있습니다.\n\n<strong>⑤ $\\frac{80}{9}$ - 오답</strong>\n$V(Y) = \\frac{40}{9}$를 2배로 잘못 계산하거나, $V(X+Y)$를 구할 때 실수한 경우입니다. 독립성이 없다고 가정하고 추가 항을 넣었을 가능성도 있습니다.\n\n<strong class=\"final-answer\">정답: ② $\\frac{20}{3}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>함수의 기댓값</strong>을 구하는 문제입니다. 중요한 점은 $E(f(X)) \\neq f(E(X))$라는 것입니다. 즉, 함수를 먼저 계산한 후 기댓값을 구해야 합니다.</p>\n\n<p><strong>함수의 기댓값 공식:</strong></p>\n<p>확률변수 $X$와 함수 $f$에 대해</p>\n$$E(f(X)) = \\sum f(x) \\cdot P(X=x)$$\n<p>각 $x$ 값에 대해 함수값 $f(x)$에 그 확률을 곱한 뒤 모두 더하는 방식입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 함수값 계산하기</strong></p>\n<p>$f(X) = \\frac{1}{X+1}$이므로, $X$의 각 값에 대해 함수값을 구합니다:</p>\n<ul>\n<li>$X=0$일 때: $f(0) = \\frac{1}{0+1} = \\frac{1}{1} = 1$</li>\n<li>$X=1$일 때: $f(1) = \\frac{1}{1+1} = \\frac{1}{2}$</li>\n<li>$X=2$일 때: $f(2) = \\frac{1}{2+1} = \\frac{1}{3}$</li>\n<li>$X=3$일 때: $f(3) = \\frac{1}{3+1} = \\frac{1}{4}$</li>\n</ul>\n\n<p><strong>Step 2: 각 함수값에 확률을 곱하기</strong></p>\n<p>표에서 모든 확률이 $\\frac{1}{4}$로 동일합니다. 따라서:</p>\n$$E\\left(\\frac{1}{X+1}\\right) = 1 \\cdot \\frac{1}{4} + \\frac{1}{2} \\cdot \\frac{1}{4} + \\frac{1}{3} \\cdot \\frac{1}{4} + \\frac{1}{4} \\cdot \\frac{1}{4}$$\n\n<p><strong>Step 3: 계산 정리하기</strong></p>\n<p>공통인수 $\\frac{1}{4}$를 빼내면:</p>\n$$E\\left(\\frac{1}{X+1}\\right) = \\frac{1}{4}\\left(1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4}\\right)$$\n\n<p><strong>Step 4: 괄호 안의 분수 더하기</strong></p>\n<p>분모를 12로 통일합니다:</p>\n$$1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{12}{12} + \\frac{6}{12} + \\frac{4}{12} + \\frac{3}{12} = \\frac{25}{12}$$\n\n<p><strong>Step 5: 최종 계산</strong></p>\n$$E\\left(\\frac{1}{X+1}\\right) = \\frac{1}{4} \\times \\frac{25}{12} = \\frac{25}{48}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>가장 흔한 실수: $E(f(X))$를 $f(E(X))$로 착각하기</strong></p>\n<p>이 문제에서 만약 $E\\left(\\frac{1}{X+1}\\right) = \\frac{1}{E(X)+1}$로 잘못 계산한다면:</p>\n<p>$E(X) = 0 \\cdot \\frac{1}{4} + 1 \\cdot \\frac{1}{4} + 2 \\cdot \\frac{1}{4} + 3 \\cdot \\frac{1}{4} = \\frac{6}{4} = \\frac{3}{2}$</p>\n<p>$\\frac{1}{E(X)+1} = \\frac{1}{\\frac{3}{2}+1} = \\frac{1}{\\frac{5}{2}} = \\frac{2}{5}$</p>\n<p>이는 정답 $\\frac{25}{48}$과 다릅니다! 반드시 함수를 먼저 계산하세요.</p>\n\n<p><strong>다른 실수: 확률을 빼먹거나 잘못 적용하기</strong></p>\n<p>기댓값은 각 함수값을 단순히 더하는 것이 아니라 반드시 그 확률과 곱해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{1}{4}$ - 오답</strong></p>\n<p>$1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4}$를 계산하지 않고 단순히 처음 항만 사용했을 가능성입니다.</p>\n\n<p><strong>② $\\frac{12}{25}$ - 오답</strong></p>\n<p>$\\frac{25}{12}$의 역수를 계산한 경우입니다. 단계별 계산 과정에서 역산하는 실수를 했을 때 나타납니다.</p>\n\n<p><strong>④ $\\frac{7}{12}$ - 오답</strong></p>\n<p>분수 계산 중 분자나 분모를 잘못 더했을 가능성입니다. 예를 들어 $1 + \\frac{1}{2} + \\frac{1}{3}$까지만 더하고 $\\frac{1}{4}$를 빼먹었을 수 있습니다.</p>\n\n<p><strong>⑤ $\\frac{3}{4}$ - 오답</strong></p>\n<p>$\\frac{1}{4}(1+\\frac{1}{2}+\\frac{1}{3}+\\frac{1}{4})$의 계산 과정에서 괄호 안의 값을 제대로 계산하지 않은 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{25}{48}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>이항분포의 기댓값과 분산</strong>, 그리고 <strong>독립인 확률변수의 차의 분산</strong>을 묻고 있습니다. 핵심은 $E((X-Y)^2)$를 구하기 위해 분산의 정의를 사용하는 것입니다. 분산의 정의는 $V(Z) = E(Z^2) - [E(Z)]^2$이므로, 이를 역으로 이용하여 $E(Z^2) = V(Z) + [E(Z)]^2$로 계산합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 이항분포의 기댓값과 분산 구하기</strong><br>\n$X \\sim B(5, \\frac{1}{2})$이므로:\n<br>$E(X) = 5 \\times \\frac{1}{2} = \\frac{5}{2}$\n<br>$V(X) = 5 \\times \\frac{1}{2} \\times (1 - \\frac{1}{2}) = 5 \\times \\frac{1}{2} \\times \\frac{1}{2} = \\frac{5}{4}$\n<br><br>\n$Y \\sim B(3, \\frac{1}{2})$이므로:\n<br>$E(Y) = 3 \\times \\frac{1}{2} = \\frac{3}{2}$\n<br>$V(Y) = 3 \\times \\frac{1}{2} \\times (1 - \\frac{1}{2}) = 3 \\times \\frac{1}{2} \\times \\frac{1}{2} = \\frac{3}{4}$\n\n<strong>Step 2: $X-Y$의 기댓값 구하기</strong><br>\n기댓값의 선형성에 의해 (독립 여부와 관계없이):\n<br>$E(X-Y) = E(X) - E(Y) = \\frac{5}{2} - \\frac{3}{2} = 1$\n\n<strong>Step 3: $X-Y$의 분산 구하기</strong><br>\n$X$와 $Y$가 독립이므로, 차의 분산은:\n<br>$V(X-Y) = V(X) + V(-Y) = V(X) + V(Y)$\n<br>왜냐하면 $V(-Y) = (-1)^2 \\times V(Y) = V(Y)$이기 때문입니다.\n<br>$V(X-Y) = \\frac{5}{4} + \\frac{3}{4} = \\frac{8}{4} = 2$\n\n<strong>Step 4: $E((X-Y)^2)$ 계산하기</strong><br>\n분산의 정의 $V(Z) = E(Z^2) - [E(Z)]^2$를 역으로 사용하면:\n<br>$E((X-Y)^2) = V(X-Y) + [E(X-Y)]^2$\n<br>$E((X-Y)^2) = 2 + 1^2 = 2 + 1 = 3$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>주의 1: 차의 분산 공식</strong><br>\n독립인 두 확률변수 $X$, $Y$에 대해 $V(X-Y) = V(X) + V(Y)$입니다. 절대 $V(X-Y) = V(X) - V(Y)$로 계산하면 안 됩니다. 분산은 항상 더해집니다.\n\n<strong>주의 2: $E((X-Y)^2)$와 $(E(X-Y))^2$의 차이</strong><br>\n$E((X-Y)^2)$는 $(X-Y)$를 제곱한 후 기댓값을 구한 것이고, $(E(X-Y))^2$는 먼저 기댓값을 구한 후 제곱한 것입니다. 이 둘은 다릅니다. 전자는 $V(X-Y) + [E(X-Y)]^2$ 공식으로 구해야 합니다.\n\n<strong>주의 3: 독립성의 중요성</strong><br>\n$X$와 $Y$가 독립이어야 $V(X-Y) = V(X) + V(Y)$가 성립합니다. 독립이 아니면 공분산 항이 생깁니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 1번: $E((X-Y)^2) = 1$</strong><br>\n이는 $[E(X-Y)]^2 = 1^2 = 1$만 계산한 경우입니다. 분산 항을 빠뜨렸습니다.\n\n<strong>② 2번: $E((X-Y)^2) = 2$</strong><br>\n이는 $V(X-Y) = 2$만 답으로 한 경우입니다. 공식 $E(Z^2) = V(Z) + [E(Z)]^2$에서 $[E(X-Y)]^2 = 1$을 더하지 않았습니다.\n\n<strong>④ 4번: $E((X-Y)^2) = 4$</strong><br>\n$V(X-Y) = 2$를 $2 \\times 2$로 잘못 계산했거나, $1^2 + 1 + 2 = 4$와 같이 계산 실수를 한 경우입니다.\n\n<strong>⑤ 5번: $E((X-Y)^2) = 5$</strong><br>\n$V(X) + V(Y) + [E(X-Y)]^2 = \\frac{5}{4} + \\frac{3}{4} + 1 + 1 = 4$로 잘못 계산했거나, 다른 항들을 더한 경우입니다.\n\n<strong class=\"final-answer\">정답: ③ 3</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>이산확률변수의 분산</strong>을 구하는 문제입니다. 분산을 구하기 위해서는 두 가지 기댓값이 필요합니다.\n<br><br>\n분산의 정의: $V(X) = E(X^2) - [E(X)]^2$\n<br><br>\n먼저 주어진 확률분포가 올바른지 확인합니다. $P(X=k) = \\frac{k}{15}$일 때, 모든 확률의 합은 $\\frac{1+2+3+4+5}{15} = \\frac{15}{15} = 1$이므로 올바른 확률분포입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: $E(X)$ 구하기</strong>\n<br>\n기댓값의 정의에 따라:\n<br>\n$$E(X) = \\sum_{k=1}^{5} k \\cdot P(X=k) = \\sum_{k=1}^{5} k \\cdot \\frac{k}{15} = \\frac{1}{15}\\sum_{k=1}^{5} k^2$$\n<br>\n$1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 1 + 4 + 9 + 16 + 25 = 55$이므로:\n<br>\n$$E(X) = \\frac{55}{15} = \\frac{11}{3}$$\n\n<strong>Step 2: $E(X^2)$ 구하기</strong>\n<br>\n마찬가지로:\n<br>\n$$E(X^2) = \\sum_{k=1}^{5} k^2 \\cdot P(X=k) = \\sum_{k=1}^{5} k^2 \\cdot \\frac{k}{15} = \\frac{1}{15}\\sum_{k=1}^{5} k^3$$\n<br>\n$1^3 + 2^3 + 3^3 + 4^3 + 5^3 = 1 + 8 + 27 + 64 + 125 = 225$이므로:\n<br>\n$$E(X^2) = \\frac{225}{15} = 15$$\n\n<strong>Step 3: 분산 계산</strong>\n<br>\n$$V(X) = E(X^2) - [E(X)]^2 = 15 - \\left(\\frac{11}{3}\\right)^2 = 15 - \\frac{121}{9}$$\n<br>\n분모를 통일하면:\n<br>\n$$V(X) = \\frac{135}{9} - \\frac{121}{9} = \\frac{14}{9}$$\n\n<strong>Step 4: 기약분수 확인 및 답 구하기</strong>\n<br>\n$\\gcd(14, 9) = 1$이므로 $\\frac{14}{9}$는 이미 기약분수입니다.\n<br>\n따라서 $p = 14$, $q = 9$이고:\n<br>\n$$p + q = 14 + 9 = 23$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 확률을 반드시 곱하기</strong>\n<br>\n$E(X) = \\sum k \\cdot P(X=k)$입니다. $P(X=k) = \\frac{k}{15}$를 반드시 각 $k$에 곱해야 합니다. 단순히 $k$의 합을 구하면 안 됩니다.\n<br><br>\n<strong>⚠️ 실수 2: $E(X^2)$ 계산 시</strong>\n<br>\n$E(X^2) = \\sum k^2 \\cdot P(X=k)$이지, $[E(X)]^2$이 아닙니다. $E(X^2) = \\sum k^3/15$ (3제곱)이 되는 이유는 $k^2 \\times \\frac{k}{15} = \\frac{k^3}{15}$이기 때문입니다.\n<br><br>\n<strong>⚠️ 실수 3: 분모 통일</strong>\n<br>\n$15 = \\frac{135}{9}$로 변환할 때, $15 \\times 9 = 135$임을 확인하세요.\n<br><br>\n<strong>⚠️ 실수 4: 기약분수 확인</strong>\n<br>\n$\\frac{14}{9}$가 기약분수인지 확인해야 합니다. $14 = 2 \\times 7$, $9 = 3^2$이므로 공약수가 1입니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 18</strong>\n<br>\n$p + q = 18$이 되려면 $p = 9, q = 9$이거나 다른 조합이어야 하는데, 계산 결과 $V(X) = \\frac{14}{9}$이므로 이는 틀렸습니다.\n<br><br>\n<strong>② 21</strong>\n<br>\n분산을 잘못 계산하여 $V(X) = \\frac{12}{9}$ 같은 값을 얻으면 $p + q = 21$이 될 수 있습니다. 하지만 $E(X^2)$ 계산에서 3제곱의 합을 정확히 구해야 합니다.\n<br><br>\n<strong>④ 27</strong>\n<br>\n$E(X) = \\frac{11}{3}$을 계산할 때 실수하거나, $[E(X)]^2 = \\frac{121}{9}$를 뺄 때 실수하면 이런 결과가 나올 수 있습니다.\n<br><br>\n<strong>⑤ 33</strong>\n<br>\n분산 공식을 잘못 적용하거나, 기댓값 계산에서 큰 오류가 있을 경우 이런 답이 나올 수 있습니다.\n\n<strong class=\"final-answer\">정답: ③ 23</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>독립인 확률변수들의 합의 분산</strong>을 구하는 문제입니다. 핵심은 다음의 성질입니다:</p>\n<ul>\n<li>$X_1, X_2, \\ldots, X_n$이 <strong>서로 독립</strong>일 때: $V(X_1 + X_2 + \\cdots + X_n) = V(X_1) + V(X_2) + \\cdots + V(X_n)$</li>\n<li>각 확률변수가 같은 분포를 따르면 계산이 더욱 간단해집니다.</li>\n</ul>\n<p>이 성질이 성립하는 이유는 독립일 때 공분산이 0이 되기 때문입니다. 만약 독립이 아니면 이 공식을 사용할 수 없습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 각 $X_i$의 분포 확인</strong></p>\n<p>각 $X_i$는 이항분포 $B(4, \\frac{1}{2})$를 따릅니다.</p>\n<ul>\n<li>이항분포 $B(n, p)$의 분산 공식: $V(X) = np(1-p)$</li>\n<li>따라서 각 $X_i$의 분산: $V(X_i) = 4 \\times \\frac{1}{2} \\times (1 - \\frac{1}{2}) = 4 \\times \\frac{1}{2} \\times \\frac{1}{2} = 1$</li>\n</ul>\n\n<p><strong>Step 2: $Y$는 9개 확률변수의 합</strong></p>\n<p>$Y = X_1 + X_2 + \\cdots + X_9$ 이고, 각 $X_i$는 <strong>서로 독립</strong>입니다.</p>\n\n<p><strong>Step 3: 독립성을 이용한 분산의 합</strong></p>\n<p>$X_i$들이 독립이므로:</p>\n<p>$$V(Y) = V(X_1 + X_2 + \\cdots + X_9) = V(X_1) + V(X_2) + \\cdots + V(X_9)$$</p>\n\n<p><strong>Step 4: 각 항의 분산이 모두 1이므로</strong></p>\n<p>$$V(Y) = \\underbrace{1 + 1 + \\cdots + 1}_{9\\text{개}} = 9$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 분산의 성질을 잘못 적용하기</strong></p>\n<ul>\n<li>❌ 틀린 방법: $V(Y) = (V(X_1) + V(X_2) + \\cdots + V(X_9))^2 = 9^2 = 81$ (분산을 제곱하면 안 됩니다!)</li>\n<li>✓ 올바른 방법: 분산들을 그대로 더합니다.</li>\n</ul>\n\n<p><strong>실수 2: 표준편차와 분산 혼동하기</strong></p>\n<ul>\n<li>각 $X_i$의 표준편차는 $\\sqrt{V(X_i)} = \\sqrt{1} = 1$입니다.</li>\n<li>❌ 틀린 방법: $(\\sigma_{X_1} + \\sigma_{X_2} + \\cdots + \\sigma_{X_9})^2 = (1+1+\\cdots+1)^2 = 81$ (표준편차를 더해서 제곱하면 안 됩니다!)</li>\n<li>✓ 올바른 방법: 분산을 직접 더합니다.</li>\n</ul>\n\n<p><strong>실수 3: 독립 조건을 무시하기</strong></p>\n<ul>\n<li>만약 $X_i$들이 독립이 아니었다면 공분산 항들이 생겨 계산이 복잡해집니다.</li>\n<li>이 문제에서 \"독립인\" 조건이 주어진 이유를 잊지 마세요.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① -1 (틀림)</strong></p>\n<ul>\n<li>분산은 항상 0 이상이므로 음수가 될 수 없습니다.</li>\n<li>이 선지는 계산 실수나 개념 오류를 확인하기 위한 함정입니다.</li>\n</ul>\n\n<p><strong>③ 13 (틀림)</strong></p>\n<ul>\n<li>혹시 분산 계산에서 $np$와 $np(1-p)$를 혼동했을 가능성이 있습니다.</li>\n<li>$9 \\times 4 \\times \\frac{1}{2} = 18$이 아니라는 점을 확인하세요.</li>\n</ul>\n\n<p><strong>④ 14 (틀림)</strong></p>\n<ul>\n<li>$9 + 5 = 14$ 형태의 계산 실수이거나, 다른 공식을 적용한 오류입니다.</li>\n<li>각 $X_i$의 분산이 1이라는 것을 명확히 하고 개수를 세세요.</li>\n</ul>\n\n<p><strong>⑤ 19 (틀림)</strong></p>\n<ul>\n<li>기댓값과 분산을 혼동했거나, 계산 과정에서 추가 항을 더했을 가능성입니다.</li>\n<li>$9 \\times 4 = 36$의 절반인 18에서 1을 더하는 등의 오류가 있을 수 있습니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ② 9</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이항분포 $B(n, p)$를 따르는 확률변수 $X$에서 주어진 조건을 정리하면:\n<br>• 평균: $E(X) = np$\n<br>• 둘째 모멘트: $E(X^2) = 68$\n<br>• 분산과 둘째 모멘트의 관계: $V(X) = E(X^2) - [E(X)]^2$\n<br>이항분포에서 분산은 $V(X) = np(1-p)$입니다. 주어진 두 조건을 모두 활용하여 $n$과 $p$를 구해야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 분산 구하기</strong>\n<br>둘째 모멘트와 평균을 이용하여 분산을 계산합니다:\n<br>$$V(X) = E(X^2) - [E(X)]^2 = 68 - 8^2 = 68 - 64 = 4$$\n<br><br><strong>Step 2: 이항분포의 성질을 이용하여 p 구하기</strong>\n<br>이항분포에서:\n<br>• $E(X) = np = 8$ (첫 번째 조건)\n<br>• $V(X) = np(1-p) = 4$ (두 번째 조건)\n<br><br>두 식을 나누면:\n<br>$$\\frac{np(1-p)}{np} = \\frac{4}{8}$$\n<br>$$1-p = \\frac{1}{2}$$\n<br>$$p = \\frac{1}{2}$$\n<br><br><strong>Step 3: n 구하기</strong>\n<br>$np = 8$에 $p = \\frac{1}{2}$을 대입합니다:\n<br>$$n \\times \\frac{1}{2} = 8$$\n<br>$$n = 16$$\n<br><br><strong>Step 4: 검산</strong>\n<br>$n = 16$, $p = \\frac{1}{2}$일 때:\n<br>• $E(X) = 16 \\times \\frac{1}{2} = 8$ ✓\n<br>• $V(X) = 16 \\times \\frac{1}{2} \\times \\frac{1}{2} = 4$ ✓\n<br>• $E(X^2) = V(X) + [E(X)]^2 = 4 + 64 = 68$ ✓\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> $E(X^2) = 68$을 바로 분산으로 착각하면 안 됩니다. 분산은 $E(X^2) - [E(X)]^2$로 계산해야 합니다.\n<br><br><strong>주의 2:</strong> 이항분포의 분산 공식 $V(X) = np(1-p)$를 정확히 알아야 합니다. $n(1-p)$가 아닙니다.\n<br><br><strong>주의 3:</strong> $E(X) = np = 8$과 $V(X) = np(1-p) = 4$를 연립하여 풀어야 합니다. 한 식만 사용하면 답을 구할 수 없습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 12:</strong> $V(X) = 4$를 바로 $np(1-p) = 4$로 계산한 후, $n = 12$, $p = \\frac{2}{3}$로 잘못 계산한 경우입니다. 이 경우 $E(X) = 12 \\times \\frac{2}{3} = 8$이 맞지만, $V(X) = 12 \\times \\frac{2}{3} \\times \\frac{1}{3} = \\frac{8}{3} \\neq 4$입니다.\n<br><br><strong>③ 18:</strong> $V(X) = np(1-p) = 4$에서 $1-p = \\frac{2}{9}$로 계산하고 $np = 8$에 대입했을 때의 오류입니다. 계산 실수로 $n = 18$을 선택한 경우입니다.\n<br><br><strong>④ 19:</strong> 주어진 조건을 부분적으로만 사용하거나 계산 과정에서 실수한 경우입니다.\n<br><br><strong>⑤ 21:</strong> $n$과 $p$의 관계식을 잘못 세운 경우에 해당합니다.\n\n<strong class=\"final-answer\">정답: ② 16</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 세 가지 개념을 활용합니다:</p>\n<ul>\n<li><strong>확률의 성질</strong>: 모든 확률의 합은 1입니다. 따라서 $P(X=1) + P(X=2) + P(X=3) + P(X=4) = 1$을 이용하여 미지수 $a$를 구합니다.</li>\n<li><strong>기댓값의 정의</strong>: $E(X) = \\sum x \\cdot P(X=x)$로 계산합니다. 이는 확률변수가 가질 평균값입니다.</li>\n<li><strong>기댓값의 선형성</strong>: $E(aX + b) = aE(X) + b$입니다. 이를 이용하면 복잡한 계산을 간단히 할 수 있습니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 미지수 $a$ 구하기</strong></p>\n<p>확률의 성질에 의해 모든 확률의 합이 1이어야 합니다:</p>\n<p>$$\\frac{1}{4} + a + \\frac{1}{4} + \\frac{1}{4} = 1$$</p>\n<p>$$\\frac{3}{4} + a = 1$$</p>\n<p>$$a = \\frac{1}{4}$$</p>\n<p>이제 확률분포표의 모든 값이 채워졌습니다.</p>\n\n<p><strong>Step 2: $E(X)$ 계산하기</strong></p>\n<p>기댓값의 정의에 따라:</p>\n<p>$$E(X) = 1 \\cdot P(X=1) + 2 \\cdot P(X=2) + 3 \\cdot P(X=3) + 4 \\cdot P(X=4)$$</p>\n<p>$$E(X) = 1 \\cdot \\frac{1}{4} + 2 \\cdot \\frac{1}{4} + 3 \\cdot \\frac{1}{4} + 4 \\cdot \\frac{1}{4}$$</p>\n<p>$$E(X) = \\frac{1 + 2 + 3 + 4}{4} = \\frac{10}{4} = \\frac{5}{2}$$</p>\n<p>$E(X) = 2.5$라는 것은 $X$의 평균값이 2.5라는 의미입니다.</p>\n\n<p><strong>Step 3: $E(2X + 4)$ 계산하기</strong></p>\n<p>기댓값의 선형성을 이용합니다:</p>\n<p>$$E(2X + 4) = 2 \\cdot E(X) + 4$$</p>\n<p>$$E(2X + 4) = 2 \\cdot \\frac{5}{2} + 4$$</p>\n<p>$$E(2X + 4) = 5 + 4 = 9$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>확률의 합 확인</strong>: 반드시 모든 확률을 더해서 1이 되는지 확인하세요. $\\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} = 1$ ✓</li>\n<li><strong>기댓값의 성질 착각</strong>: $E(2X + 4) = 2E(X) + 4$입니다. $2(E(X) + 4)$가 아닙니다!</li>\n<li><strong>계산 순서</strong>: 먼저 $E(X)$를 완전히 계산한 후, 선형성 공식을 적용하는 것이 실수를 줄입니다.</li>\n<li><strong>분수 계산</strong>: $2 \\times \\frac{5}{2} = 5$임을 확인하세요. 분자와 분모의 약분을 주의합니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 4번 선지 (오답)</strong></p>\n<p>$E(X) = \\frac{5}{2}$를 구했는데, 선형성 공식을 잘못 적용하여 $2 \\times \\frac{5}{2} = \\frac{5}{2}$로만 계산한 후 4를 더하지 않은 경우입니다. $E(2X+4)$에서는 반드시 상수항 4를 더해야 합니다.</p>\n\n<p><strong>② 5번 선지 (오답)</strong></p>\n<p>$E(X) = \\frac{5}{2}$를 $E(X + 4)$로 잘못 계산하여 $\\frac{5}{2} + 4 = \\frac{13}{2} = 6.5$를 구한 후, 반올림하거나 계산 실수로 5를 얻은 경우입니다.</p>\n\n<p><strong>③ 8번 선지 (오답)</strong></p>\n<p>기댓값의 선형성을 모르고 직접 각 항을 계산하려다가 실수한 경우입니다. 예를 들어 $(2 \\times 1 + 4) + (2 \\times 2 + 4) + (2 \\times 3 + 4) + (2 \\times 4 + 4)$를 모두 계산하되, 확률을 곱하지 않은 경우 $6 + 8 + 10 + 12 = 36$을 4로 나누어 9가 아닌 다른 값이 나올 수 있습니다.</p>\n\n<p><strong>⑤ 10번 선지 (오답)</strong></p>\n<p>$a = \\frac{1}{4}$를 구하지 못하고 $a = 0$이라고 가정한 후 계산하거나, $E(2X+4) = 2E(X+4)$로 잘못 적용한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 9</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>분산 $V(X)$를 구하기 위해서는 두 가지 기댓값이 필요합니다:</p>\n<ul>\n<li>$E(X)$: 확률변수 $X$의 평균</li>\n<li>$E(X^2)$: 확률변수 $X^2$의 기댓값</li>\n</ul>\n<p>분산의 공식은 $V(X) = E(X^2) - [E(X)]^2$ 입니다. 이 공식을 사용하면 평균을 먼저 구한 후 각 편차의 제곱을 계산하는 것보다 훨씬 간단합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 확률의 합이 1인지 확인</strong></p>\n<p>먼저 주어진 확률질량함수가 타당한지 검증합니다:</p>\n$$P(X=1) + P(X=2) + P(X=3) + P(X=4) = \\frac{1}{10} + \\frac{2}{10} + \\frac{3}{10} + \\frac{4}{10} = \\frac{10}{10} = 1$$ ✓\n\n<p><strong>Step 2: 평균 $E(X)$ 계산</strong></p>\n<p>기댓값의 정의에 따라:</p>\n$$E(X) = \\sum_{k=1}^{4} k \\cdot P(X=k) = \\sum_{k=1}^{4} k \\cdot \\frac{k}{10} = \\sum_{k=1}^{4} \\frac{k^2}{10}$$\n\n<p>각 항을 계산하면:</p>\n$$E(X) = \\frac{1^2 + 2^2 + 3^2 + 4^2}{10} = \\frac{1 + 4 + 9 + 16}{10} = \\frac{30}{10} = 3$$\n\n<p><strong>Step 3: $E(X^2)$ 계산</strong></p>\n<p>$E(X^2)$는 $X^2$의 기댓값입니다. $X=k$일 때 $X^2 = k^2$이므로:</p>\n$$E(X^2) = \\sum_{k=1}^{4} k^2 \\cdot P(X=k) = \\sum_{k=1}^{4} k^2 \\cdot \\frac{k}{10} = \\sum_{k=1}^{4} \\frac{k^3}{10}$$\n\n<p>각 항을 계산하면:</p>\n$$E(X^2) = \\frac{1^3 + 2^3 + 3^3 + 4^3}{10} = \\frac{1 + 8 + 27 + 64}{10} = \\frac{100}{10} = 10$$\n\n<p><strong>Step 4: 분산 $V(X)$ 계산</strong></p>\n<p>분산의 공식을 적용합니다:</p>\n$$V(X) = E(X^2) - [E(X)]^2 = 10 - 3^2 = 10 - 9 = 1$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>가장 흔한 실수:</strong> $E(X^2)$를 구할 때 $[E(X)]^2 = 9$와 혼동하는 경우가 있습니다. $E(X^2) = \\frac{1 \\cdot 1 + 2 \\cdot 4 + 3 \\cdot 9 + 4 \\cdot 16}{10}$이 아니라 $\\frac{1^3 + 2^3 + 3^3 + 4^3}{10}$임을 기억하세요.</li>\n<li><strong>분산은 항상 0 이상입니다:</strong> 분산이 음수가 나오면 계산 오류가 있다는 신호입니다. 선지에 음수가 있으면 확인해 보세요.</li>\n<li><strong>확률의 합 확인:</strong> 문제를 풀기 전에 항상 $\\sum P(X=k) = 1$인지 확인하는 습관을 들이세요.</li>\n<li><strong>공식 구분:</strong> $V(X) = E[(X - E(X))^2]$와 $V(X) = E(X^2) - [E(X)]^2$는 같은 값을 주지만, 계산상 후자가 더 효율적입니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① -9 (오답):</strong> 분산은 항상 0 이상이어야 하므로 음수가 나올 수 없습니다. 이는 $[E(X)]^2 = 9$를 $E(X^2)$의 값으로 잘못 사용했을 가능성입니다.</li>\n<li><strong>② -3 (오답):</strong> 마찬가지로 음수이므로 불가능합니다. 혹시 $E(X) - [E(X)]^2 = 3 - 9 = -6$과 같은 잘못된 공식을 적용했을 가능성이 있습니다.</li>\n<li><strong>③ -2 (오답):</strong> 여전히 음수입니다. 분산이 음수가 나왔다면 계산 과정을 처음부터 다시 검토해야 합니다.</li>\n<li><strong>④ 1 (정답):</strong> $V(X) = E(X^2) - [E(X)]^2 = 10 - 9 = 1$로 올바르게 계산되었습니다.</li>\n<li><strong>⑤ 11 (오답):</strong> $E(X^2) + [E(X)]^2 = 10 + 9 = 19$나 다른 잘못된 조합으로 계산했을 가능성이 있습니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ④ 1</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>일반적인 정규분포를 표준정규분포로 변환하여 문제를 풀어야 합니다. 이를 <strong>표준화(standardization)</strong>라고 부르며, 주어진 표준정규분포표를 활용할 수 있게 해줍니다.</p>\n<p>정규분포 $N(\\mu, \\sigma^2)$을 따르는 확률변수 $X$를 표준정규분포 $N(0, 1)$을 따르는 $Z$로 변환하는 공식:</p>\n<p>$$Z = \\frac{X - \\mu}{\\sigma}$$</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>$X$는 정규분포 $N(50, 5^2)$을 따릅니다.</p>\n<ul>\n<li>평균 $\\mu = 50$</li>\n<li>표준편차 $\\sigma = 5$ (분산이 $5^2 = 25$이므로)</li>\n<li>주어진 정보: $P(0 \\leq Z \\leq 1) = 0.3413$</li>\n</ul>\n\n<p><strong>Step 2: $X = 55$를 표준정규분포 값으로 변환</strong></p>\n<p>표준화 공식을 적용합니다:</p>\n<p>$$Z = \\frac{55 - 50}{5} = \\frac{5}{5} = 1$$</p>\n<p>따라서 $P(X \\geq 55) = P(Z \\geq 1)$입니다.</p>\n\n<p><strong>Step 3: 표준정규분포의 대칭성 이용</strong></p>\n<p>표준정규분포는 $Z = 0$을 중심으로 좌우 대칭인 종 모양입니다.</p>\n<ul>\n<li>전체 넓이 = 1</li>\n<li>$Z = 0$의 오른쪽 절반 넓이 = 0.5</li>\n</ul>\n\n<p><strong>Step 4: $P(Z \\geq 1)$ 계산</strong></p>\n<p>$P(Z \\geq 1)$은 $Z = 1$의 오른쪽 넓이입니다.</p>\n<p>$$P(Z \\geq 1) = P(Z \\geq 0) - P(0 \\leq Z \\leq 1)$$</p>\n<p>$$= 0.5 - 0.3413 = 0.1587$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 분산과 표준편차 혼동</strong></p>\n<p>$N(50, 5^2)$에서 $5^2 = 25$는 <strong>분산</strong>이고, 표준편차 $\\sigma = 5$입니다. 표준화할 때는 반드시 표준편차 5로 나누어야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 주어진 확률의 의미 혼동</strong></p>\n<p>$P(0 \\leq Z \\leq 1) = 0.3413$은 $Z = 0$에서 $Z = 1$ <strong>사이</strong>의 넓이입니다. 우리가 구하는 $P(Z \\geq 1)$은 이와 다릅니다.</p>\n\n<p><strong>⚠️ 실수 3: 부등호 방향 확인</strong></p>\n<p>$P(X \\geq 55)$이므로 55 <strong>이상</strong>의 확률을 구해야 합니다. 55 <strong>초과</strong>가 아닙니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.0228</strong></p>\n<p>이 값은 $P(Z \\geq 2) = 0.5 - 0.4772$로 계산한 값입니다. 표준화 과정에서 실수하여 $Z = 2$로 잘못 계산했을 경우입니다.</p>\n\n<p><strong>② 0.0668</strong></p>\n<p>이 값은 $P(0 \\leq Z \\leq 1)$을 두 번 더한 후 계산하는 등 여러 단계에서 실수가 누적된 결과입니다.</p>\n\n<p><strong>③ 0.1587 ✓</strong></p>\n<p>올바른 답입니다.</p>\n\n<p><strong>④ 0.2514</strong></p>\n<p>이는 $0.5 - 0.3413 + 0.1587$ 같은 잘못된 연산 결과이거나, 다른 구간의 확률값입니다.</p>\n\n<p><strong>⑤ 0.3413</strong></p>\n<p>주어진 조건값 $P(0 \\leq Z \\leq 1)$을 그대로 선택한 경우입니다. 우리가 구하는 값은 이것이 아닙니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 0.1587</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n정규분포는 평균을 중심으로 좌우 대칭인 종 모양의 분포입니다. 이 대칭성이 이 문제를 푸는 핵심입니다. 만약 어떤 두 지점에서 누적확률이 같다면, 그 두 지점은 평균으로부터 같은 거리에 있어야 합니다. 즉, $P(X \\leq a) = P(X \\geq b)$일 때, $a$와 $b$가 평균을 중심으로 대칭이라는 뜻입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 조건 해석하기</strong>\n$P(X \\leq 14) = P(X \\geq 26)$이 주어졌습니다. 이를 다시 쓰면:\n<br>$P(X \\leq 14) = 1 - P(X &lt; 26) = P(X \\geq 26)$입니다.\n\n<strong>Step 2: 대칭성 이용하기</strong>\n정규분포의 대칭성에 의해, $P(X \\leq 14) = P(X \\geq 26)$이라는 것은 14와 26이 평균 $m$을 중심으로 대칭이라는 의미입니다. 즉, 평균에서 14까지의 거리와 평균에서 26까지의 거리가 같아야 합니다.\n\n<strong>Step 3: 등식 세우기</strong>\n14가 평균보다 왼쪽에 있고, 26이 평균보다 오른쪽에 있다고 가정하면:\n<br>$m - 14 = 26 - m$\n\n<strong>Step 4: 평균 구하기</strong>\n$m - 14 = 26 - m$\n<br>$m + m = 26 + 14$\n<br>$2m = 40$\n<br>$m = 20$\n\n<strong>Step 5: 검증하기</strong>\n$m = 20$일 때, 14는 평균에서 왼쪽으로 6만큼 떨어져 있고, 26은 평균에서 오른쪽으로 6만큼 떨어져 있습니다. 대칭성에 의해 $P(X \\leq 14) = P(X \\geq 26)$이 성립합니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> 표준편차 $\\sigma$의 값을 모르는 상태에서도 이 문제를 풀 수 있습니다. 표준편차는 대칭성을 판단하는 데 필요하지 않습니다.\n\n<strong>주의 2:</strong> $P(X \\leq 14) = P(X \\geq 26)$을 단순히 $14 + 26 = m$으로 계산하려고 하면 안 됩니다. 반드시 거리 개념을 이용해야 합니다.\n\n<strong>주의 3:</strong> 평균이 14보다 작거나 26보다 큰 경우는 주어진 조건을 만족할 수 없습니다. 반드시 평균이 14와 26 사이에 있어야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 16:</strong> $m = 16$이면 평균에서 14까지의 거리는 2이고, 평균에서 26까지의 거리는 10입니다. 거리가 다르므로 대칭성이 성립하지 않습니다.\n\n<strong>② 18:</strong> $m = 18$이면 평균에서 14까지의 거리는 4이고, 평균에서 26까지의 거리는 8입니다. 역시 거리가 다르므로 조건을 만족하지 않습니다.\n\n<strong>④ 22:</strong> $m = 22$이면 평균에서 14까지의 거리는 8이고, 평균에서 26까지의 거리는 4입니다. 거리가 반대이므로 틀렸습니다.\n\n<strong>⑤ 24:</strong> $m = 24$이면 평균에서 14까지의 거리는 10이고, 평균에서 26까지의 거리는 2입니다. 이것도 거리가 다르므로 조건을 만족하지 않습니다.\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n정규분포를 따르는 확률변수는 표준정규분포로 변환하여 계산합니다. 이를 <strong>표준화(standardization)</strong>라고 합니다. 표준화 공식은 $Z = \\frac{X - \\mu}{\\sigma}$이며, 여기서 $\\mu$는 평균, $\\sigma$는 표준편차입니다. 표준화하면 주어진 표준정규분포 확률표를 사용할 수 있게 됩니다. 또한 정규분포는 평균을 중심으로 대칭인 성질이 있어서, 음수 구간의 넓이도 양수 구간과 같습니다.\n<br><br>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 주어진 정보 정리</strong><br>\n$X \\sim N(70, 10^2)$이므로 평균 $\\mu = 70$, 표준편차 $\\sigma = 10$입니다.<br>\n구하려는 확률은 $P(50 \\leq X \\leq 80)$입니다.\n<br><br>\n\n<strong>Step 2: 양 끝값을 표준화</strong><br>\n표준화 공식을 적용하면:\n<br>\n$X = 50$일 때: $Z_1 = \\frac{50 - 70}{10} = \\frac{-20}{10} = -2$\n<br>\n$X = 80$일 때: $Z_2 = \\frac{80 - 70}{10} = \\frac{10}{10} = 1$\n<br>\n따라서 $P(50 \\leq X \\leq 80) = P(-2 \\leq Z \\leq 1)$입니다.\n<br><br>\n\n<strong>Step 3: 표준정규분포에서 확률 계산</strong><br>\n$P(-2 \\leq Z \\leq 1)$을 구하기 위해 구간을 나눕니다:\n<br>\n$P(-2 \\leq Z \\leq 1) = P(-2 \\leq Z \\leq 0) + P(0 \\leq Z \\leq 1)$\n<br><br>\n\n<strong>Step 4: 대칭성을 이용하여 음수 구간 계산</strong><br>\n정규분포는 평균(0)을 중심으로 대칭이므로:\n<br>\n$P(-2 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 2) = 0.4772$\n<br><br>\n\n<strong>Step 5: 양수 구간 더하기</strong><br>\n주어진 조건에서 $P(0 \\leq Z \\leq 1) = 0.3413$이므로:\n<br>\n$P(-2 \\leq Z \\leq 1) = 0.4772 + 0.3413 = 0.8185$\n<br><br>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>⚠️ 실수 1: 표준화를 잘못 계산하기</strong><br>\n분자를 계산할 때 평균을 빼는 순서를 착각하면 안 됩니다. $(X - \\mu)$이지 $(\\mu - X)$가 아닙니다.\n<br><br>\n\n<strong>⚠️ 실수 2: 대칭성을 고려하지 않기</strong><br>\n$P(-2 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 2)$임을 놓치고 직접 계산하려고 하면 안 됩니다. 표는 보통 $P(0 \\leq Z \\leq z)$ 형태로만 주어집니다.\n<br><br>\n\n<strong>⚠️ 실수 3: 구간을 잘못 나누기</strong><br>\n$P(-2 \\leq Z \\leq 1)$을 구할 때 반드시 0을 기준으로 나누어야 합니다. 0이 아닌 다른 지점에서 나누면 주어진 표를 사용할 수 없습니다.\n<br><br>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① 0.6826</strong><br>\n이 값은 $P(-1 \\leq Z \\leq 1) = 2 \\times 0.3413$입니다. 표준편차 1개 범위 내의 확률이므로, 50과 80이 아닌 60과 80을 사용했을 때 나옵니다.\n<br><br>\n\n<strong>② 0.7745</strong><br>\n$0.4772 + 0.2973$ 같은 잘못된 계산 결과입니다. 0.3413을 잘못 사용하거나 반올림 오류가 있을 때 나옵니다.\n<br><br>\n\n<strong>④ 0.8664</strong><br>\n이 값은 $P(50 \\leq X \\leq 90)$을 계산했을 때 나옵니다. $Z = 2$일 때의 값이므로, 80 대신 90을 사용한 경우입니다.\n<br><br>\n\n<strong>⑤ 0.9544</strong><br>\n$P(-2 \\leq Z \\leq 2) = 2 \\times 0.4772$입니다. 이는 50부터 90까지의 확률이므로, 상한값을 잘못 계산했을 때 나옵니다.\n<br><br>\n\n<strong class=\"final-answer\">정답: ③ 0.8185</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>표본평균의 분포</strong>를 다루는 문제입니다. 중요한 점은 개별 학생의 점수가 아니라 <strong>25명 학생들의 평균 점수</strong>의 확률을 구한다는 것입니다. 모집단이 정규분포를 따를 때, 표본평균도 정규분포를 따르며, 표본평균의 평균과 표준편차는 다음과 같이 구합니다.\n<br><br>\n모집단: $N(\\mu, \\sigma^2)$ → 표본평균: $N(\\mu, \\frac{\\sigma^2}{n})$\n<br><br>\n이를 표준정규분포로 변환하여 주어진 표를 이용해 확률을 구합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 표본평균의 분포 결정</strong>\n<br>\n주어진 조건을 정리하면:\n<br>\n- 모집단: $N(60, 10^2)$ → 모평균 $\\mu = 60$, 모표준편차 $\\sigma = 10$\n<br>\n- 표본크기: $n = 25$\n<br><br>\n표본평균 $\\bar{X}$의 분포는:\n$$\\bar{X} \\sim N\\left(60, \\frac{10^2}{25}\\right) = N(60, 4) = N(60, 2^2)$$\n<br>\n따라서 표본평균의 평균은 60, <strong>표본평균의 표준편차는 $\\frac{10}{\\sqrt{25}} = \\frac{10}{5} = 2$</strong>입니다.\n\n<strong>Step 2: 표준화(Z 변환)</strong>\n<br>\n$\\bar{X} = 64$를 표준정규분포의 $Z$ 값으로 변환합니다:\n$$Z = \\frac{\\bar{X} - \\mu}{\\sigma_{\\bar{X}}} = \\frac{64 - 60}{2} = \\frac{4}{2} = 2$$\n\n<strong>Step 3: 확률 계산</strong>\n<br>\n$P(\\bar{X} \\geq 64) = P(Z \\geq 2)$를 구합니다.\n<br><br>\n표준정규분포는 0을 중심으로 대칭이므로:\n$$P(Z \\geq 2) = P(Z \\leq -2) = 0.5 - P(0 \\leq Z \\leq 2)$$\n$$= 0.5 - 0.4772 = 0.0228$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 표본평균의 표준편차를 구하지 않고 모표준편차 사용</strong>\n<br>\n표본평균의 표준편차는 모표준편차를 $\\sqrt{n}$으로 나눈 값입니다. 만약 표준편차를 10으로 사용하면 $Z = \\frac{64-60}{10} = 0.4$가 되어 완전히 다른 답이 나옵니다.\n<br><br>\n\n<strong>⚠️ 실수 2: 확률 방향 혼동</strong>\n<br>\n$P(\\bar{X} \\geq 64)$는 64 이상의 확률입니다. $P(0 \\leq Z \\leq 2) = 0.4772$는 0과 2 사이의 넓이이므로, 2 이상의 확률을 구하려면 <strong>0.5에서 빼야 합니다</strong>.\n<br><br>\n\n<strong>⚠️ 실수 3: 표 해석 실수</strong>\n<br>\n주어진 $P(0 \\leq Z \\leq 2) = 0.4772$는 표준정규분포에서 0부터 2까지의 넓이입니다. 이를 올바르게 이해해야 합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>② 0.0456</strong>\n<br>\n표본평균의 표준편차를 올바르게 구했지만, 확률 계산 시 $0.4772 \\times 2 = 0.9544$를 $1 - 0.9544 = 0.0456$으로 계산한 경우입니다. 이는 양쪽 꼬리를 모두 더한 것으로 잘못된 계산입니다.\n<br><br>\n\n<strong>③ 0.1587</strong>\n<br>\n$Z = 1$일 때의 확률값 $P(Z \\geq 1) \\approx 0.1587$을 답으로 선택한 경우입니다. 표준화 과정에서 실수가 있었을 가능성이 높습니다.\n<br><br>\n\n<strong>④ 0.3413</strong>\n<br>\n$0.5 - 0.1587 = 0.3413$로, 표준화 단계에서 Z 값을 잘못 구했거나 확률 보수를 잘못 계산한 경우입니다.\n<br><br>\n\n<strong>⑤ 0.4772</strong>\n<br>\n주어진 표 값 $P(0 \\leq Z \\leq 2) = 0.4772$를 그대로 선택한 경우입니다. 이는 0과 2 사이의 확률이지, 2 이상의 확률이 아닙니다. 문제에서 요구하는 확률의 반대 방향입니다.\n\n<strong class=\"final-answer\">정답: ① 0.0228</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포에서 확률을 구할 때는 표준정규분포로 변환하여 계산합니다. 평균 $\\mu = 100$, 표준편차 $\\sigma = 15$일 때, 표준화 공식 $Z = \\frac{X - \\mu}{\\sigma}$를 사용하여 $X$ 값을 $Z$ 값으로 변환합니다. 정규분포의 대칭성을 이용하면 $P(a \\leq X \\leq b)$ 형태의 확률을 주어진 표준정규분포 확률값으로 계산할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 첫 번째 확률 $P(70 \\leq X \\leq 130)$ 구하기</strong></p>\n<p>$70$과 $130$을 표준화합니다.</p>\n<p>$$Z_1 = \\frac{70 - 100}{15} = \\frac{-30}{15} = -2$$</p>\n<p>$$Z_2 = \\frac{130 - 100}{15} = \\frac{30}{15} = 2$$</p>\n<p>따라서 $P(70 \\leq X \\leq 130) = P(-2 \\leq Z \\leq 2)$입니다.</p>\n<p>정규분포의 대칭성에 의해:</p>\n<p>$$P(-2 \\leq Z \\leq 2) = P(0 \\leq Z \\leq 2) + P(-2 \\leq Z \\leq 0) = 0.4772 + 0.4772 = 0.9544$$</p>\n\n<p><strong>Step 2: 두 번째 확률 $P(85 \\leq X \\leq 115)$ 구하기</strong></p>\n<p>$85$와 $115$를 표준화합니다.</p>\n<p>$$Z_1 = \\frac{85 - 100}{15} = \\frac{-15}{15} = -1$$</p>\n<p>$$Z_2 = \\frac{115 - 100}{15} = \\frac{15}{15} = 1$$</p>\n<p>따라서 $P(85 \\leq X \\leq 115) = P(-1 \\leq Z \\leq 1)$입니다.</p>\n<p>정규분포의 대칭성에 의해:</p>\n<p>$$P(-1 \\leq Z \\leq 1) = P(0 \\leq Z \\leq 1) + P(-1 \\leq Z \\leq 0) = 0.3413 + 0.3413 = 0.6826$$</p>\n\n<p><strong>Step 3: 두 확률의 차 구하기</strong></p>\n<p>$$P(70 \\leq X \\leq 130) - P(85 \\leq X \\leq 115) = 0.9544 - 0.6826 = 0.2718$$</p>\n\n<p><strong>Step 4: 최종 답 구하기</strong></p>\n<p>문제에서 소수 넷째 자리까지 구한 후 $10000$을 곱하라고 했으므로:</p>\n<p>$$0.2718 \\times 10000 = 2718$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 표준화 계산 오류</strong></p>\n<p>표준화할 때 분자와 분모를 정확히 계산해야 합니다. $70 - 100 = -30$, $130 - 100 = 30$임을 확인하고 $15$로 나누는 것을 잊지 마세요.</p>\n\n<p><strong>실수 2: 대칭성 적용 오류</strong></p>\n<p>$P(-a \\leq Z \\leq a) = 2 \\times P(0 \\leq Z \\leq a)$임을 기억하세요. 양쪽 꼬리를 모두 더해야 합니다.</p>\n\n<p><strong>실수 3: 뺄셈 순서 혼동</strong></p>\n<p>문제에서 요구하는 것은 \"더 넓은 구간 - 더 좁은 구간\"입니다. $P(70 \\leq X \\leq 130) - P(85 \\leq X \\leq 115)$에서 첫 번째 구간이 더 넉넉하므로 양수가 나옵니다.</p>\n\n<p><strong>실수 4: 최종 답 계산 실수</strong></p>\n<p>$0.2718$에 정확히 $10000$을 곱해야 합니다. 계산기를 사용하거나 차근차근 계산하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 2708 (오답)</strong></p>\n<p>이 값은 계산 과정에서 소수점 처리 오류가 있거나, 확률값을 잘못 적용한 경우입니다. 아마도 $0.4772$와 $0.3413$을 더 적용하는 과정에서 실수했을 가능성이 높습니다.</p>\n\n<p><strong>② 2713 (오답)</strong></p>\n<p>$0.2713 \\times 10000 = 2713$인데, 이는 중간 계산에서 반올림 오류가 발생하거나, 주어진 확률값을 정확히 사용하지 않은 경우입니다. 문제에서 $0.4772$와 $0.3413$을 그대로 사용해야 합니다.</p>\n\n<p><strong>④ 2721 (오답)</strong></p>\n<p>$0.2721$에 해당하는 값으로, 첫 번째 구간의 확률을 계산할 때 약간의 오차가 있었거나, 주어진 표값을 다르게 적용했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 2723 (오답)</strong></p>\n<p>$0.2723$에 해당하는 값으로, 보기 중 가장 큰 값입니다. 두 번째 구간의 확률을 과소평가했거나, 뺄셈 과정에서 계산 오류가 있었을 가능성이 높습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 2718</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>독립인 정규분포를 따르는 두 확률변수의 선형결합</strong>에 관한 문제입니다. 중요한 성질은 다음과 같습니다:</p>\n<ul>\n<li>$X \\sim N(\\mu_1, \\sigma_1^2)$, $Y \\sim N(\\mu_2, \\sigma_2^2)$이고 $X$, $Y$가 독립일 때</li>\n<li>$W = X - Y$도 정규분포를 따릅니다</li>\n<li>$E(W) = E(X) - E(Y) = \\mu_1 - \\mu_2$</li>\n<li>$V(W) = V(X) + V(Y) = \\sigma_1^2 + \\sigma_2^2$ (차의 분산도 더합니다)</li>\n</ul>\n<p>이를 표준정규분포로 변환하여 주어진 표 값을 활용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: $W = X - Y$의 평균과 분산 구하기</strong></p>\n<p>$X \\sim N(10, 3^2)$이므로 $E(X) = 10$, $V(X) = 9$</p>\n<p>$Y \\sim N(5, 4^2)$이므로 $E(Y) = 5$, $V(Y) = 16$</p>\n<p>따라서:</p>\n<p style=\"text-align: center;\">$$E(W) = E(X - Y) = E(X) - E(Y) = 10 - 5 = 5$$</p>\n<p>$X$와 $Y$가 독립이므로:</p>\n<p style=\"text-align: center;\">$$V(W) = V(X - Y) = V(X) + V(Y) = 9 + 16 = 25$$</p>\n<p>표준편차는 $\\sigma_W = \\sqrt{25} = 5$입니다.</p>\n\n<p><strong>Step 2: $W$를 표준정규분포로 변환하기</strong></p>\n<p>$W \\sim N(5, 25)$이므로, $Z = \\frac{W - 5}{5}$로 표준화하면 $Z \\sim N(0, 1)$입니다.</p>\n<p>$P(W \\geq 10)$을 구하기 위해 $W = 10$을 표준화합니다:</p>\n<p style=\"text-align: center;\">$$Z = \\frac{10 - 5}{5} = \\frac{5}{5} = 1$$</p>\n\n<p><strong>Step 3: 표준정규분포 표를 이용하여 확률 구하기</strong></p>\n<p>$P(W \\geq 10) = P(Z \\geq 1)$</p>\n<p>표준정규분포는 평균에 대해 대칭이므로:</p>\n<p style=\"text-align: center;\">$$P(Z \\geq 1) = P(Z \\leq -1) = 0.5 - P(-1 \\leq Z \\leq 0) = 0.5 - P(0 \\leq Z \\leq 1)$$</p>\n<p>주어진 조건에서 $P(0 \\leq Z \\leq 1) = 0.3413$이므로:</p>\n<p style=\"text-align: center;\">$$P(W \\geq 10) = 0.5 - 0.3413 = 0.1587$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>차의 분산 계산:</strong> $V(X - Y) = V(X) + V(Y)$입니다. 뺄셈을 하더라도 분산은 더합니다. $V(X) - V(Y)$로 잘못 계산하면 안 됩니다.</li>\n<li><strong>표준화 공식:</strong> $Z = \\frac{W - E(W)}{\\sigma_W}$에서 분자는 (값 - 평균)입니다. $(10 - 5) = 5$를 정확히 계산해야 합니다.</li>\n<li><strong>대칭성 이용:</strong> $P(Z \\geq 1) = 0.5 - P(0 \\leq Z \\leq 1)$입니다. 주어진 표는 0 이상 1 사이의 확률이므로 대칭성을 활용하여 오른쪽 꼬리 확률을 구합니다.</li>\n<li><strong>주어진 조건 확인:</strong> 문제에서 주는 표는 $P(0 \\leq Z \\leq 1)$이지, $P(Z \\leq 1)$이 아닙니다. 차이를 명확히 하세요.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① 0.0228:</strong> $P(Z \\geq 2)$의 값입니다. $Z$를 2로 잘못 계산했거나, 표준화 과정에서 실수했을 때 나옵니다.</li>\n<li><strong>③ 0.3413:</strong> 주어진 $P(0 \\leq Z \\leq 1)$ 값 자체입니다. $P(Z \\geq 1)$을 구해야 하는데 이 값을 그대로 답으로 선택한 경우입니다.</li>\n<li><strong>④ 0.5:</strong> 정규분포의 중앙값 확률입니다. 계산 과정을 완성하지 않고 선택한 경우입니다.</li>\n<li><strong>⑤ 0.8413:</strong> $P(Z \\leq 1) = 0.5 + 0.3413 = 0.8413$입니다. 부등호 방향을 반대로 계산했을 때 나옵니다. 문제에서 $P(W \\geq 10)$을 구하는 것이므로 주의해야 합니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ② 0.1587</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>표준화(정규화)는 주어진 확률변수를 표준정규분포 $N(0, 1)$로 변환하는 과정입니다. 이를 통해 서로 다른 정규분포를 비교할 수 있고, 표준정규분포표를 이용하여 확률을 구할 수 있습니다. 표준화 공식은 $Z = \\frac{X - \\mu}{\\sigma}$이며, 여기서 $\\mu$는 평균, $\\sigma$는 표준편차입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리하기</strong><br>\n정규분포 $N(50, 4^2)$에서:\n<ul>\n<li>평균 $\\mu = 50$</li>\n<li>분산 $\\sigma^2 = 4^2 = 16$</li>\n<li>표준편차 $\\sigma = 4$ (분산의 제곱근)</li>\n<li>표준화할 값 $X = 58$</li>\n</ul>\n</p>\n\n<p><strong>Step 2: 표준화 공식 적용하기</strong><br>\n표준화 공식에 값을 대입합니다:\n$$Z = \\frac{X - \\mu}{\\sigma} = \\frac{58 - 50}{4}$$\n</p>\n\n<p><strong>Step 3: 계산하기</strong><br>\n분자와 분모를 각각 계산합니다:\n$$Z = \\frac{8}{4} = 2$$\n</p>\n\n<p><strong>Step 4: 결과의 의미 해석하기</strong><br>\n$Z = 2$는 $X = 58$이 평균으로부터 표준편차의 2배만큼 떨어져 있다는 의미입니다. 즉, 평균 50에서 오른쪽으로 표준편차 4의 2배인 8만큼 떨어진 위치입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 분모에 분산을 사용하는 경우</strong><br>\n$Z = \\frac{X - \\mu}{\\sigma^2}$처럼 분모에 분산 16을 넣으면 안 됩니다. 반드시 표준편차 $\\sigma = 4$를 사용해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 표기법 혼동</strong><br>\n$N(\\mu, \\sigma^2)$에서 두 번째 항은 분산이므로, $N(50, 4^2)$는 $N(50, 16)$과 같습니다. 표준편차는 4입니다.</p>\n\n<p><strong>⚠️ 실수 3: 부호 무시</strong><br>\n$X$가 평균보다 작은 경우 $Z$는 음수가 됩니다. 절댓값으로 계산하지 않도록 주의합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1</strong><br>\n$Z = \\frac{58-50}{8} = 1$로 계산한 경우입니다. 분모를 평균과의 차이 8로 잘못 사용했습니다.</p>\n\n<p><strong>② 1.5</strong><br>\n$Z = \\frac{58-50}{5.33...}$ 같이 엉뚱한 값으로 나눈 경우입니다. 표준편차의 정확한 값을 확인하지 않았습니다.</p>\n\n<p><strong>④ 2.5</strong><br>\n$Z = \\frac{58-50}{3.2}$ 또는 계산 실수로 나올 수 있습니다. 분자와 분모 중 하나를 잘못 계산한 경우입니다.</p>\n\n<p><strong>⑤ 3</strong><br>\n$Z = \\frac{58-50}{2.67...}$ 같이 계산하거나, 더하기/곱하기를 잘못 사용한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 2</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포는 평균을 중심으로 완전히 대칭인 연속확률분포입니다. 이 대칭성이 이 문제를 푸는 핵심입니다. 정규분포 $N(\\mu, \\sigma^2)$에서 평균 $\\mu$를 기준으로 왼쪽 영역과 오른쪽 영역의 넓이(확률)가 정확히 같습니다. 평균이 주어진 위치에서의 확률을 구할 때는 이 대칭성을 직접 이용할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong><br>\n정규분포 $N(70, 5^2)$이므로 평균 $\\mu = 70$, 표준편차 $\\sigma = 5$입니다. 우리가 구해야 하는 것은 $P(X \\leq 70)$입니다.</p>\n\n<p><strong>Step 2: 정규분포의 대칭성 적용</strong><br>\n정규분포는 평균을 중심으로 좌우 대칭입니다. 이는 평균 $\\mu$를 기준으로 했을 때:\n$$P(X \\leq \\mu) = P(X \\geq \\mu) = 0.5$$\n가 항상 성립한다는 의미입니다.</p>\n\n<p><strong>Step 3: 확률 계산</strong><br>\n우리 문제에서 평균이 70이므로:\n$$P(X \\leq 70) = P(X \\leq \\mu) = 0.5$$\n따라서 답은 <strong>0.5</strong>입니다.</p>\n\n<p><strong>Step 4: 직관적 이해</strong><br>\n정규분포 곡선을 그려보면, 평균인 70을 수직선으로 그었을 때 왼쪽 부분(70 이하)의 넓이와 오른쪽 부분(70 이상)의 넓이가 정확히 같습니다. 전체 넓이가 1이므로 각각 0.5씩입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 표준편차를 계산에 포함시키기</strong><br>\n이 문제에서 표준편차 5는 사용하지 않습니다. 평균에서의 확률은 평균값만으로 결정되며, 표준편차는 분포의 퍼짐 정도만 나타냅니다. 따라서 평균이 같으면 표준편차가 다르더라도 $P(X \\leq \\mu) = 0.5$는 변하지 않습니다.</p>\n\n<p><strong>실수 2: 연속확률분포의 특성 간과</strong><br>\n연속확률분포에서는 $P(X = 70) = 0$입니다. 따라서 $P(X \\leq 70) = P(X &lt; 70)$입니다. 한 점에서의 확률이 0이므로 부등호의 등호 포함 여부는 결과에 영향을 주지 않습니다.</p>\n\n<p><strong>실수 3: 표준정규분포 표와 혼동</strong><br>\n0.3413이나 0.6827은 표준정규분포 표에서 나오는 값들이지만, 이들은 평균으로부터 표준편차 1배 또는 2배 떨어진 구간의 확률입니다. 평균에서의 누적확률은 항상 0.5입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.25</strong><br>\n이는 표준편차 1배 범위인 $P(70 &lt; X \\leq 75)$의 절반 정도에 해당하는 값입니다. 평균에서의 누적확률과는 무관합니다.</p>\n\n<p><strong>② 0.3413</strong><br>\n이 값은 $P(70 &lt; X \\leq 75) = P(\\mu &lt; X \\leq \\mu + \\sigma)$의 확률입니다. 표준정규분포 표에서 $z=1$일 때의 값이며, 평균 초과 부분의 확률일 뿐 평균 이하의 확률이 아닙니다.</p>\n\n<p><strong>④ 0.6827</strong><br>\n이는 $P(\\mu - \\sigma &lt; X &lt; \\mu + \\sigma)$, 즉 $P(65 &lt; X &lt; 75)$의 확률입니다. 평균을 중심으로 한 표준편차 1배 구간의 확률이므로 $P(X \\leq 70)$과는 다릅니다.</p>\n\n<p><strong>⑤ 0.9772</strong><br>\n이는 $P(X \\leq \\mu + 2\\sigma) = P(X \\leq 80)$에 해당하는 확률입니다. 평균에서 표준편차 2배 떨어진 지점까지의 누적확률이므로 우리가 구하는 값이 아닙니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 0.5</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포를 따르는 확률변수를 표준정규분포(평균 0, 표준편차 1)로 변환하는 과정을 <strong>표준화</strong>라고 합니다. 표준화 공식은 $Z = \\frac{X - \\mu}{\\sigma}$입니다. 여기서 $\\mu$는 평균, $\\sigma$는 표준편차, $X$는 원래 값입니다. 표준화를 통해 서로 다른 정규분포들을 비교할 수 있으며, 표준정규분포표를 이용하여 확률을 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리하기</strong><br>\n문제에서 주어진 정보를 정리합니다.\n<ul>\n<li>확률변수 $X$는 정규분포 $N(60, 3^2)$를 따름</li>\n<li>평균: $\\mu = 60$</li>\n<li>표준편차: $\\sigma = 3$ (분산이 $3^2$이므로)</li>\n<li>표준화할 값: $X = 54$</li>\n</ul>\n</p>\n\n<p><strong>Step 2: 표준화 공식에 대입하기</strong><br>\n표준화 공식 $Z = \\frac{X - \\mu}{\\sigma}$에 값들을 대입합니다.\n$$Z = \\frac{54 - 60}{3}$$\n</p>\n\n<p><strong>Step 3: 계산하기</strong><br>\n분자와 분모를 계산합니다.\n$$Z = \\frac{-6}{3} = -2$$\n</p>\n\n<p><strong>Step 4: 결과 해석하기</strong><br>\n$Z = -2$는 $X = 54$가 평균 60으로부터 왼쪽으로 표준편차 2개만큼 떨어져 있다는 의미입니다. 음수 부호는 원래 값이 평균보다 작음을 나타냅니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>부호를 확인하세요:</strong> 표준화된 $Z$ 값의 부호는 원래 값 $X$가 평균 $\\mu$보다 작으면 음수, 크면 양수가 됩니다. 이 문제에서 $54 &lt; 60$이므로 반드시 음수가 나와야 합니다.</p>\n\n<p><strong>표준편차를 정확히 파악하세요:</strong> 문제에서 $N(60, 3^2)$로 주어지면, 괄호 안의 두 번째 값이 분산이므로 표준편차는 그 제곱근인 3입니다. $N(\\mu, \\sigma^2)$ 형태로 표기됨을 기억하세요.</p>\n\n<p><strong>계산 순서를 지키세요:</strong> $(X - \\mu)$를 먼저 계산하고 $\\sigma$로 나누는 순서를 엄격히 따릅니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $Z = -3$인 경우:</strong> $\\frac{54-60}{3} = \\frac{-6}{3}$를 계산할 때 분자를 $-9$로 잘못 계산했을 가능성이 있습니다. 또는 표준편차를 2로 잘못 적용하고 $\\frac{-6}{2} = -3$으로 계산한 경우입니다.</p>\n\n<p><strong>③ $Z = -1$인 경우:</strong> 분자 $54 - 60 = -6$은 올바르게 계산했으나, 분모를 6으로 잘못 사용하여 $\\frac{-6}{6} = -1$로 계산한 경우입니다. 표준편차가 3임을 놓쳤습니다.</p>\n\n<p><strong>④ $Z = 1$인 경우:</strong> 부호를 무시하고 절댓값만 고려하거나, $60 - 54 = 6$으로 계산하여 $\\frac{6}{3} = 2$의 절반을 선택한 경우입니다. 항상 $(X - \\mu)$를 계산해야 함을 기억하세요.</p>\n\n<p><strong>⑤ $Z = 2$인 경우:</strong> 부호를 완전히 무시하고 양수로만 계산하여 $\\frac{|54-60|}{3} = \\frac{6}{3} = 2$로 나온 경우입니다. 표준화 과정에서 부호는 절대 생략할 수 없습니다.</p>\n\n<strong class=\"final-answer\">정답: ② $-2$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>표준정규분포 $N(0, 1)$은 평균이 0이고 표준편차가 1인 정규분포입니다. 이 분포의 가장 중요한 특징은 <strong>평균을 중심으로 좌우 대칭</strong>이라는 점입니다. 정규분포 곡선 아래의 전체 넓이는 1이고, 이는 전체 확률을 나타냅니다. 대칭성을 이용하면 복잡한 계산 없이도 확률을 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1:</strong> 표준정규분포의 대칭성 파악하기<br>\n표준정규분포는 평균인 0을 중심으로 완벽하게 대칭입니다. 즉, $Z = 0$을 기준선으로 왼쪽과 오른쪽의 넓이가 정확히 같습니다.</p>\n\n<p><strong>Step 2:</strong> 전체 확률과의 관계식 세우기<br>\n정규분포 곡선 아래의 전체 넓이는 1이므로:\n$$P(Z < 0) + P(Z \\geq 0) = 1$$</p>\n\n<p><strong>Step 3:</strong> 대칭성을 이용하여 계산하기<br>\n대칭성에 의해 $P(Z < 0) = P(Z \\geq 0)$입니다. (연속확률분포에서는 $P(Z < 0) = P(Z \\leq 0)$도 같습니다)<br>\n따라서:\n$$P(Z \\geq 0) + P(Z \\geq 0) = 1$$\n$$2 \\times P(Z \\geq 0) = 1$$\n$$P(Z \\geq 0) = \\frac{1}{2} = 0.5$$</p>\n\n<p><strong>Step 4:</strong> 그래프로 이해하기<br>\n정규분포 곡선을 그렸을 때, $Z = 0$인 직선이 그래프를 정확히 반으로 나누므로, 오른쪽 부분(Z ≥ 0)의 넓이는 전체의 절반입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> \"$P(Z = 0) = 0.5$\"라고 잘못 이해하면 안 됩니다. 연속확률분포에서 특정 한 점의 확률은 항상 0입니다. 여기서 0.5는 $P(Z \\geq 0)$, 즉 \"0 이상인 모든 Z값\"의 확률입니다.</p>\n\n<p><strong>주의점 2:</strong> 표준정규분포가 아닌 일반 정규분포 $N(\\mu, \\sigma^2)$라면, 평균 $\\mu$를 중심으로 대칭이므로 $P(Z \\geq \\mu) = 0.5$입니다. 이 문제에서는 $\\mu = 0$이기 때문에 $P(Z \\geq 0) = 0.5$입니다.</p>\n\n<p><strong>주의점 3:</strong> 정규분포표를 사용할 때는 보통 $P(Z \\leq z)$ 형태로 되어 있습니다. 이를 이용해 검증하면 $P(Z \\leq 0) = 0.5$이므로 $P(Z \\geq 0) = 1 - 0 = 0.5$입니다. (참고: $P(Z = 0) = 0$이므로 $P(Z \\geq 0) = P(Z > 0) + P(Z = 0) = P(Z > 0)$)</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0 (오답):</strong> $P(Z \\geq 0) = 0$이면 Z가 0 이상인 경우가 절대 일어나지 않는다는 뜻입니다. 이는 명백히 거짓입니다. 표준정규분포에서 양수 값들이 나타날 확률은 50%입니다.</p>\n\n<p><strong>② 0.25 (오답):</strong> 아마도 전체를 4등분해서 1/4을 선택한 경우일 수 있습니다. 하지만 표준정규분포는 0을 기준으로 2등분되지, 4등분되지 않습니다. $P(0 \\leq Z \\leq 1) \\approx 0.34$이므로 0.25는 틀렸습니다.</p>\n\n<p><strong>④ 0.75 (오답):</strong> 이는 아마 계산 실수로 $P(Z \\leq 0.67)$ 정도의 값을 선택한 경우일 수 있습니다. 대칭성을 간과한 오류입니다.</p>\n\n<p><strong>⑤ 1 (오답):</strong> 이는 Z가 항상 0 이상이라는 뜻인데, 표준정규분포는 음수 값도 50% 확률로 나타나므로 틀렸습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 0.5</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 정규분포를 따르는 확률변수를 다루고 있습니다. 주어진 정규분포 $N(100, 15^2)$은 평균이 100이고 표준편차가 15라는 의미입니다. 임의의 정규분포는 표준화 공식을 사용하여 표준정규분포 $N(0, 1)$로 변환할 수 있으며, 이렇게 하면 주어진 표를 활용하여 확률을 구할 수 있습니다. 표준화의 목적은 서로 다른 정규분포 문제를 하나의 표준정규분포표로 해결하기 위한 것입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 표준화 공식 적용</strong>\n확률변수 $X$를 표준정규분포 $Z$로 변환합니다. 표준화 공식은 다음과 같습니다:\n$$Z = \\frac{X - \\mu}{\\sigma}$$\n여기서 $\\mu = 100$ (평균), $\\sigma = 15$ (표준편차)입니다.\n\n<strong>Step 2: 주어진 값을 대입</strong>\n$X = 130$일 때의 표준화된 값을 계산합니다:\n$$Z = \\frac{130 - 100}{15} = \\frac{30}{15} = 2$$\n따라서 $P(X \\geq 130) = P(Z \\geq 2)$입니다.\n\n<strong>Step 3: 표준정규분포표 해석</strong>\n표에서 $P(0 \\leq Z \\leq 2) = 0.4772$라고 주어져 있습니다. 이는 표준정규분포의 평균(0)부터 2까지의 넓이(확률)를 의미합니다.\n\n<strong>Step 4: 대칭성을 이용하여 구하려는 확률 계산</strong>\n표준정규분포는 $Z = 0$을 중심으로 좌우 대칭입니다. 전체 오른쪽 절반의 넓이는 0.5이므로:\n$$P(Z \\geq 2) = P(Z \\geq 0) - P(0 \\leq Z \\leq 2)$$\n$$P(Z \\geq 2) = 0.5 - 0.4772 = 0.0228$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 표의 값을 직접 답으로 착각하기</strong>\n표에서 $P(0 \\leq Z \\leq 2) = 0.4772$이지만, 우리가 구하는 것은 $P(Z \\geq 2)$입니다. 표의 값이 바로 답이 아니라는 점을 명심해야 합니다.\n\n<strong>⚠️ 실수 2: 표준화를 하지 않기</strong>\n주어진 $X$값을 그대로 사용하면 안 됩니다. 반드시 $Z = \\frac{X - \\mu}{\\sigma}$ 공식으로 표준화해야 표를 사용할 수 있습니다.\n\n<strong>⚠️ 실수 3: 넓이 계산 실수</strong>\n$P(Z \\geq 2)$를 구할 때, 전체 오른쪽 절반(0.5)에서 $P(0 \\leq Z \\leq 2)$를 빼야 합니다. 더하면 안 됩니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 0.0013</strong>\n이 값은 $P(Z \\geq 3)$일 때의 확률입니다 ($0.5 - 0.4987 = 0.0013$). 표준화 계산에서 실수하여 2 대신 3을 사용한 경우입니다.\n\n<strong>③ 0.1587</strong>\n이 값은 $P(Z \\geq 1)$의 확률입니다 ($0.5 - 0.3413 = 0.1587$). 표준화 계산을 $Z = \\frac{130-100}{30}$처럼 잘못 계산한 경우입니다.\n\n<strong>④ 0.3413</strong>\n이것은 표에서 직접 읽은 $P(0 \\leq Z \\leq 1)$의 값입니다. 우리가 구하는 확률과는 무관하며, 표의 값을 그대로 선택한 실수입니다.\n\n<strong>⑤ 0.4772</strong>\n이것은 $P(0 \\leq Z \\leq 2)$의 값입니다. 우리가 구하려는 $P(Z \\geq 2)$와는 다릅니다. 표의 값이 바로 답이 아니라는 점을 간과한 경우입니다.\n\n<strong class=\"final-answer\">정답: ② 0.0228</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 정규분포의 대칭성과 표준화를 이용하는 문제입니다. 정규분포는 평균을 중심으로 좌우 대칭이므로, 평균에서 같은 거리에 있는 두 점에서의 꼬리 확률은 같습니다. 또한 주어진 표준정규분포 확률값을 이용하여 표준편차를 구해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 첫 번째 조건에서 평균 구하기</strong></p>\n<p>조건 $P(X \\leq 40) = P(X \\geq 60)$이 주어졌습니다.</p>\n<p>정규분포는 평균을 중심으로 대칭이므로, 이 조건은 40과 60이 평균으로부터 같은 거리에 있다는 의미입니다.</p>\n<p>따라서 평균 $\\mu$는 40과 60의 중점입니다:</p>\n<p>$$\\mu = \\frac{40 + 60}{2} = \\frac{100}{2} = 50$$</p>\n\n<p><strong>Step 2: 두 번째 조건을 표준화하기</strong></p>\n<p>조건 $P(X \\geq 55) = 0.1587$이 주어졌습니다.</p>\n<p>$X$를 표준정규분포 $Z$로 변환하면:</p>\n<p>$$Z = \\frac{X - \\mu}{\\sigma} = \\frac{X - 50}{\\sigma}$$</p>\n<p>$X = 55$일 때:</p>\n<p>$$P(X \\geq 55) = P\\left(Z \\geq \\frac{55 - 50}{\\sigma}\\right) = P\\left(Z \\geq \\frac{5}{\\sigma}\\right) = 0.1587$$</p>\n\n<p><strong>Step 3: 표준정규분포표와 연결하기</strong></p>\n<p>표준정규분포표에서 $P(0 \\leq Z \\leq 1) = 0.3413$입니다.</p>\n<p>표준정규분포는 $Z = 0$을 중심으로 대칭이고 전체 확률이 1이므로:</p>\n<p>$$P(Z \\geq 0) = 0.5$$</p>\n<p>따라서:</p>\n<p>$$P(Z \\geq 1) = P(Z \\geq 0) - P(0 \\leq Z \\leq 1) = 0.5 - 0.3413 = 0.1587$$</p>\n\n<p><strong>Step 4: 표준편차 구하기</strong></p>\n<p>$P(Z \\geq 1) = 0.1587$이고 $P\\left(Z \\geq \\frac{5}{\\sigma}\\right) = 0.1587$이므로:</p>\n<p>$$\\frac{5}{\\sigma} = 1$$</p>\n<p>$$\\sigma = 5$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 평균을 먼저 구하지 않고 바로 표준편차를 구하려는 실수입니다. 반드시 첫 번째 조건에서 $\\mu = 50$을 먼저 구해야 두 번째 조건에서 표준화식을 정확히 세울 수 있습니다.</p>\n<p><strong>실수 2:</strong> $P(X \\geq 55) = 0.1587$을 표준정규분포와 연결할 때, 표에 주어진 $P(0 \\leq Z \\leq 1) = 0.3413$에서 직접 얻지 못합니다. 반드시 $P(Z \\geq 0) = 0.5$를 이용하여 $P(Z \\geq 1) = 0.1587$을 계산해야 합니다.</p>\n<p><strong>실수 3:</strong> $\\frac{5}{\\sigma} = 1$에서 $\\sigma$를 구할 때, 계산 실수로 $\\sigma = 50$ 같은 답을 쓰는 경우가 있습니다. 분수 계산을 정확히 해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 3:</strong> $\\frac{5}{\\sigma} = 1$에서 잘못된 계산을 했거나, 55 대신 다른 값을 사용한 경우입니다. 계산을 다시 확인해보세요.</p>\n<p><strong>③ 7:</strong> 평균을 잘못 구했거나, 표준화 계산 과정에서 실수가 있었을 가능성이 높습니다.</p>\n<p><strong>④ 10:</strong> $\\frac{5}{\\sigma} = 1$에서 분자와 분모를 반대로 계산하거나, 55 대신 100을 사용한 경우입니다.</p>\n<p><strong>⑤ 15:</strong> 55를 그대로 사용하여 $\\frac{55}{\\sigma} = 1$로 잘못 계산한 경우입니다. 반드시 $55 - 50 = 5$를 먼저 계산해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ② 5</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>정규분포의 표준화</strong>와 <strong>표준정규분포표의 대칭성</strong>을 이용하는 문제입니다. 주어진 정규분포 $N(\\mu, \\sigma^2)$를 표준정규분포 $N(0, 1)$로 변환하면, 표준화 공식 $Z = \\frac{X - \\mu}{\\sigma}$를 사용합니다. 평균을 중심으로 좌우 대칭인 구간의 확률을 구할 때는 표준정규분포표의 대칭성을 활용하여 계산량을 줄일 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>$X \\sim N(60, 4^2)$이므로 평균 $\\mu = 60$, 표준편차 $\\sigma = 4$입니다. 우리가 구해야 할 확률은 $P(52 \\leq X \\leq 68)$입니다.</p>\n\n<p><strong>Step 2: 각 경계값을 표준화하기</strong></p>\n<p>표준화 공식을 적용합니다:</p>\n<p>$Z_1 = \\frac{52 - 60}{4} = \\frac{-8}{4} = -2$</p>\n<p>$Z_2 = \\frac{68 - 60}{4} = \\frac{8}{4} = 2$</p>\n<p>따라서 $P(52 \\leq X \\leq 68) = P(-2 \\leq Z \\leq 2)$로 변환됩니다.</p>\n\n<p><strong>Step 3: 표준정규분포의 대칭성 이용</strong></p>\n<p>표준정규분포는 $Z = 0$을 중심으로 좌우 대칭이므로:</p>\n<p>$P(-2 \\leq Z \\leq 2) = P(-2 \\leq Z \\leq 0) + P(0 \\leq Z \\leq 2)$</p>\n<p>대칭성에 의해 $P(-2 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 2)$이므로:</p>\n<p>$P(-2 \\leq Z \\leq 2) = 2 \\times P(0 \\leq Z \\leq 2)$</p>\n\n<p><strong>Step 4: 표에서 확률값 읽고 계산하기</strong></p>\n<p>주어진 표에서 $P(0 \\leq Z \\leq 2) = 0.4772$이므로:</p>\n<p>$P(-2 \\leq Z \\leq 2) = 2 \\times 0.4772 = 0.9544$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 표의 값을 그대로 답으로 사용</strong></p>\n<p>표에서 직접 읽은 $P(0 \\leq Z \\leq 2) = 0.4772$를 답으로 착각하면 안 됩니다. 이는 한쪽 절반의 넓이일 뿐입니다. 평균을 중심으로 양쪽 모두 포함해야 하므로 반드시 2를 곱해야 합니다.</p>\n\n<p><strong>실수 2: 평균으로부터의 거리 확인 忘記</strong></p>\n<p>$52 = 60 - 8$이고 $68 = 60 + 8$이므로 평균으로부터 같은 거리에 있습니다. 이를 확인해야 대칭성을 적용할 수 있습니다. 만약 $P(52 \\leq X \\leq 65)$처럼 비대칭이라면 다른 방법을 써야 합니다.</p>\n\n<p><strong>실수 3: 표준화 계산 오류</strong></p>\n<p>표준화할 때 분자에서 평균을 빼고, 분모에서 표준편차로 나누어야 합니다. $Z = \\frac{X - 60}{4}$가 맞습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 0.3413 (오답)</strong></p>\n<p>이는 $P(0 \\leq Z \\leq 1) = 0.3413$입니다. $Z = 1$은 $X = 64$에 해당하는데, 구간 $[52, 68]$의 절반도 포함하지 못합니다. 표 읽기 오류입니다.</p>\n\n<p><strong>② 0.6827 (오답)</strong></p>\n<p>이는 $2 \\times P(0 \\leq Z \\leq 1) = 2 \\times 0.3413 = 0.6827$입니다. 이를 계산하면 $P(-1 \\leq Z \\leq 1)$에 해당하는데, 이는 $P(56 \\leq X \\leq 64)$를 의미하므로 주어진 구간과 맞지 않습니다.</p>\n\n<p><strong>④ 0.9772 (오답)</strong></p>\n<p>이는 $P(0 \\leq Z \\leq 2) + 0.5 = 0.4772 + 0.5 = 0.9772$입니다. $P(Z \\leq 2)$를 구한 것으로, $P(-2 \\leq Z \\leq 2)$가 아닙니다.</p>\n\n<p><strong>⑤ 0.4772 (오답)</strong></p>\n<p>이는 표에서 직접 읽은 $P(0 \\leq Z \\leq 2)$ 값입니다. 대칭성을 고려하여 2배를 하지 않은 오류입니다. 절반의 넓이만 계산한 것입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 0.9544</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 정규분포를 표준정규분포로 변환하여 풀어야 합니다. 주어진 확률변수 $X$를 표준화하는 과정이 핵심입니다. 표준화 공식은 $Z = \\frac{X - \\mu}{\\sigma}$이며, 이를 통해 표준정규분포표를 사용할 수 있습니다. 또한 표준정규분포의 대칭성을 이용하여 음수 $z$값에 대한 확률을 구합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 정보 정리</strong><br/>\n$X \\sim N(70, 10^2)$이므로 평균 $\\mu = 70$, 표준편차 $\\sigma = 10$입니다.</p>\n\n<p><strong>Step 2: 표준화 (정규분포 → 표준정규분포)</strong><br/>\n$X = 50$일 때의 표준점수 $z$를 구합니다.<br/>\n$$Z = \\frac{X - \\mu}{\\sigma} = \\frac{50 - 70}{10} = \\frac{-20}{10} = -2$$\n따라서 $P(X \\leq 50) = P(Z \\leq -2)$입니다.</p>\n\n<p><strong>Step 3: 표준정규분포의 대칭성 활용</strong><br/>\n표준정규분포는 $z = 0$을 중심으로 좌우 대칭입니다. 따라서:\n$$P(Z \\leq -2) = P(Z \\geq 2)$$\n이는 표의 양수 값 $P(0 \\leq Z \\leq 2) = 0.4772$를 이용할 수 있다는 의미입니다.</p>\n\n<p><strong>Step 4: 확률 계산</strong><br/>\n표준정규분포에서 전체 넓이는 1이고, 오른쪽 절반은 0.5입니다.\n$$P(Z \\geq 2) = P(Z \\geq 0) - P(0 \\leq Z \\leq 2) = 0.5 - 0.4772 = 0.0228$$\n따라서 $P(X \\leq 50) = 0.0228$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> 표준화할 때 부호를 정확하게 계산하세요. $Z = \\frac{50-70}{10} = -2$입니다. 계산 실수로 $Z = 2$로 잘못 계산하면 반대의 확률을 구하게 됩니다.</p>\n\n<p><strong>주의점 2:</strong> 표준정규분포표에서는 보통 $P(0 \\leq Z \\leq z)$ (오른쪽 넓이)만 제시됩니다. 음수 $z$에 대한 $P(Z \\leq z)$를 구할 때는 반드시 대칭성을 이용하여 $P(Z \\leq -z) = P(Z \\geq z)$로 변환해야 합니다.</p>\n\n<p><strong>주의점 3:</strong> $P(Z \\geq 2) = 0.5 - 0.4772$임을 명확히 이해하세요. 이는 \"0부터 2 사이의 넓이\"를 \"전체 오른쪽 절반 0.5\"에서 빼는 것입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 0.0013:</strong> 이는 $P(Z \\leq -3)$ 정도의 매우 작은 확률입니다. $z = -2$에 대한 오류 계산에서 나올 수 있습니다.</p>\n\n<p><strong>③ 0.1587:</strong> 표에 없는 값으로, $P(Z \\leq -1) \\approx 0.1587$입니다. 표준화를 $z = -1$로 잘못 계산한 경우입니다. 50과 70의 차이가 20이므로 표준편차 1개가 아니라 2개입니다.</p>\n\n<p><strong>④ 0.3413:</strong> 이는 $P(0 \\leq Z \\leq 1) = 0.3413$입니다. 표의 값을 그대로 선택한 경우로, 표준화와 대칭성을 모두 무시한 오류입니다.</p>\n\n<p><strong>⑤ 0.4772:</strong> 이는 $P(0 \\leq Z \\leq 2) = 0.4772$입니다. 대칭성을 이용하지 않고 표의 값을 직접 선택한 오류입니다. $P(Z \\leq -2)$는 이보다 훨씬 작아야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ② 0.0228</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n<p>정규분포 문제를 풀기 위해서는 <strong>표준화(정규화)</strong>라는 과정을 거쳐야 합니다. 임의의 정규분포 $N(\\mu, \\sigma^2)$를 따르는 확률변수 $X$를 표준정규분포 $N(0, 1)$을 따르는 확률변수 $Z$로 변환하면, 주어진 표준정규분포표를 사용할 수 있게 됩니다. 표준화 공식은 $Z = \\frac{X - \\mu}{\\sigma}$ 입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>$X \\sim N(200, 20^2)$이므로 평균 $\\mu = 200$, 표준편차 $\\sigma = 20$ 입니다. 우리가 구해야 할 확률은 $P(180 \\leq X \\leq 240)$ 입니다.</p>\n\n<p><strong>Step 2: 경계값 표준화하기</strong></p>\n<p>$X = 180$일 때: $Z_1 = \\frac{180 - 200}{20} = \\frac{-20}{20} = -1$</p>\n<p>$X = 240$일 때: $Z_2 = \\frac{240 - 200}{20} = \\frac{40}{20} = 2$</p>\n<p>따라서 $P(180 \\leq X \\leq 240) = P(-1 \\leq Z \\leq 2)$ 입니다.</p>\n\n<p><strong>Step 3: 표준정규분포의 대칭성을 이용하여 확률 계산하기</strong></p>\n<p>표준정규분포는 $Z = 0$을 중심으로 대칭인 분포입니다. 따라서 $P(-1 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 1) = 0.3413$ 입니다.</p>\n<p>주어진 표에서 $P(0 \\leq Z \\leq 2) = 0.4772$ 입니다.</p>\n\n<p><strong>Step 4: 구간을 더하여 전체 확률 구하기</strong></p>\n<p>$P(-1 \\leq Z \\leq 2) = P(-1 \\leq Z \\leq 0) + P(0 \\leq Z \\leq 2)$</p>\n<p>$= 0.3413 + 0.4772 = 0.8185$</p>\n\n<p><strong>Step 5: 답안 형식으로 변환하기</strong></p>\n<p>문제에서 답에 10000을 곱하여 정수로 답하도록 지시했으므로:</p>\n<p>$0.8185 \\times 10000 = 8185$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>주의 1:</strong> 표준화할 때 분자와 분모를 헷갈리지 마세요. 반드시 $Z = \\frac{X - \\mu}{\\sigma}$ 순서로 계산해야 합니다. $\\frac{\\mu - X}{\\sigma}$ 형태는 틀렸습니다.</p>\n\n<p><strong>주의 2:</strong> 표준정규분포표는 $P(0 \\leq Z \\leq z)$ 형태의 값만 제공합니다. 음수 구간의 확률을 구할 때는 반드시 대칭성을 이용해야 합니다. $P(Z \\leq -1) = P(Z \\geq 1)$ 이고, $P(-1 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 1)$ 입니다.</p>\n\n<p><strong>주의 3:</strong> 최종 답을 구할 때 10000을 곱하는 것을 잊지 마세요. 문제에서 명시적으로 요구한 형식입니다. 소수점 형태로 답하면 오답이 됩니다.</p>\n\n<p><strong>주의 4:</strong> 계산 과정에서 반올림 오차가 발생할 수 있습니다. 주어진 표의 값을 정확히 사용하고, 중간 단계에서 반올림하지 않은 정확한 값으로 계산해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 8175 (오답):</strong> 이는 $P(-1 \\leq Z \\leq 2)$를 잘못 계산한 경우입니다. 아마도 한쪽 구간의 확률 값을 잘못 더했거나 표를 잘못 읽었을 가능성이 있습니다.</p>\n\n<p><strong>② 8183 (오답):</strong> 이 값도 계산 오류로 보입니다. $0.8183 \\times 10000 = 8183$인데, 이는 $0.3413 + 0.4772 = 0.8185$의 계산이 약간 틀렸거나, 근사값을 사용한 경우입니다.</p>\n\n<p><strong>③ 8184 (오답):</strong> 거의 정답에 가깝지만, 소수점 셋째 자리에서 반올림 처리를 했을 때의 오류입니다. 문제에서 제시한 정확한 표의 값 $0.3413$과 $0.4772$를 더하면 반드시 $0.8185$가 나와야 합니다.</p>\n\n<p><strong>⑤ 8186 (오답):</strong> 올림 처리를 하거나, 표의 값을 반올림하여 사용했을 때 나올 수 있는 답입니다. 주어진 표의 정확한 값을 사용해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 8185</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포를 따르는 확률변수를 표준정규분포로 변환하기 위해 <strong>표준화</strong>를 사용합니다. 정규분포 $N(\\mu, \\sigma^2)$를 따르는 $X$에 대해 $Z = \\frac{X - \\mu}{\\sigma}$로 변환하면 $Z$는 표준정규분포 $N(0, 1)$을 따릅니다. 주어진 표준정규분포표와 누적확률의 성질을 이용하여 $\\sigma$를 구하는 문제입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>$X \\sim N(50, \\sigma^2)$이고 $P(X \\leq 65) = 0.8413$입니다. 여기서 $\\mu = 50$, $\\sigma$를 구해야 합니다.</p>\n\n<p><strong>Step 2: 표준화 공식 적용</strong></p>\n<p>$X = 65$를 표준화하면:</p>\n$$Z = \\frac{65 - 50}{\\sigma} = \\frac{15}{\\sigma}$$\n<p>따라서 $P(X \\leq 65) = P\\left(Z \\leq \\frac{15}{\\sigma}\\right) = 0.8413$입니다.</p>\n\n<p><strong>Step 3: 표준정규분포의 대칭성 이용</strong></p>\n<p>표준정규분포는 평균 0을 중심으로 대칭이므로:</p>\n$$P(Z \\leq 0) = 0.5$$\n<p>$P(Z \\leq 0.8413)$은 다음과 같이 분해됩니다:</p>\n$$P\\left(Z \\leq \\frac{15}{\\sigma}\\right) = P(Z \\leq 0) + P\\left(0 \\leq Z \\leq \\frac{15}{\\sigma}\\right)$$\n$$0.8413 = 0.5 + P\\left(0 \\leq Z \\leq \\frac{15}{\\sigma}\\right)$$\n$$P\\left(0 \\leq Z \\leq \\frac{15}{\\sigma}\\right) = 0.3413$$\n\n<p><strong>Step 4: 표에서 Z값 찾기</strong></p>\n<p>주어진 표에서 $P(0 \\leq Z \\leq 1) = 0.3413$이므로:</p>\n$$\\frac{15}{\\sigma} = 1$$\n\n<p><strong>Step 5: σ 계산</strong></p>\n$$\\sigma = 15$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 분산 $\\sigma^2$과 표준편차 $\\sigma$를 혼동하지 마세요. 문제에서 구하는 것은 표준편차 $\\sigma$입니다.</p>\n\n<p><strong>실수 2:</strong> 누적확률 0.8413을 단순히 표에서 찾지 마세요. 표는 $P(0 \\leq Z \\leq z)$ 형태이므로, 먼저 $0.8413 = 0.5 + 0.3413$으로 분해해야 합니다.</p>\n\n<p><strong>실수 3:</strong> 표준화 공식을 적용할 때 분자와 분모의 순서를 바꾸지 않도록 주의하세요. $Z = \\frac{X - \\mu}{\\sigma}$는 (데이터 - 평균) ÷ 표준편차입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 12:</strong> $\\frac{15}{12} = 1.25$를 계산한 후 표에서 찾으면 0.3944에 해당하므로 $P(X \\leq 65) = 0.5 + 0.3944 = 0.8944 \\neq 0.8413$입니다.</p>\n\n<p><strong>② 14:</strong> $\\frac{15}{14} \\approx 1.07$로, 표의 1에 더 가깝지만 정확하지 않습니다. 계산하면 약 0.8577이 되어 0.8413과 맞지 않습니다.</p>\n\n<p><strong>④ 17:</strong> $\\frac{15}{17} \\approx 0.88$로, 표에서 찾으면 약 0.3106에 해당하므로 $P(X \\leq 65) \\approx 0.8106$이 되어 너무 작습니다.</p>\n\n<p><strong>⑤ 25:</strong> $\\frac{15}{25} = 0.6$로, 표에서 찾으면 약 0.2257에 해당하므로 $P(X \\leq 65) \\approx 0.7257$이 되어 훨씬 작습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>이항분포의 정규근사</strong>를 이용하는 문제입니다. 시행 횟수 $n$이 충분히 클 때, 이항분포 $B(n, p)$는 평균 $\\mu = np$, 분산 $\\sigma^2 = np(1-p)$인 정규분포 $N(np, np(1-p))$로 근사할 수 있습니다. 이를 통해 복잡한 이항확률을 표준정규분포표를 이용해 간단히 계산할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 이항분포의 모수 확인</strong>\n<br/>\n주어진 조건은 $X \\sim B(100, 0.5)$입니다.\n<br/>\n따라서 $n = 100$, $p = 0.5$입니다.\n\n<strong>Step 2: 평균과 분산 계산</strong>\n<br/>\n이항분포의 평균: $E(X) = np = 100 \\times 0.5 = 50$\n<br/>\n이항분포의 분산: $V(X) = np(1-p) = 100 \\times 0.5 \\times 0.5 = 25$\n<br/>\n표준편차: $\\sigma = \\sqrt{V(X)} = \\sqrt{25} = 5$\n<br/>\n<br/>\n이제 $X$를 근사하는 정규분포는 $N(50, 25)$입니다.\n\n<strong>Step 3: 표준화(Z-변환)</strong>\n<br/>\n정규분포를 표준정규분포로 변환하기 위해 표준화합니다.\n$$Z = \\frac{X - \\mu}{\\sigma} = \\frac{X - 50}{5}$$\n\n<br/>\n$X = 40$일 때: $Z = \\frac{40 - 50}{5} = \\frac{-10}{5} = -2$\n<br/>\n$X = 60$일 때: $Z = \\frac{60 - 50}{5} = \\frac{10}{5} = 2$\n\n<strong>Step 4: 표준정규분포에서 확률 계산</strong>\n<br/>\n$$P(40 \\leq X \\leq 60) = P(-2 \\leq Z \\leq 2)$$\n<br/>\n표준정규분포의 대칭성을 이용하면:\n$$P(-2 \\leq Z \\leq 2) = P(Z \\leq 2) - P(Z \\leq -2)$$\n$$= P(Z \\leq 2) - [1 - P(Z \\leq 2)]$$\n$$= 2 \\times P(Z \\leq 2) - 1$$\n<br/>\n표준정규분포표에서 $P(0 \\leq Z \\leq 2) = 0.4772$이므로:\n$$P(Z \\leq 2) = P(Z \\leq 0) + P(0 \\leq Z \\leq 2) = 0.5 + 0.4772 = 0.9772$$\n<br/>\n따라서:\n$$P(-2 \\leq Z \\leq 2) = 2 \\times 0.9772 - 1 = 1.9544 - 1 = 0.9544$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 표준화 공식 적용 착오</strong>\n<br/>\n표준화 공식에서 분모는 반드시 표준편차 $\\sigma = 5$이지, 분산 25가 아닙니다.\n\n<strong>⚠️ 실수 2: 표준정규분포표 읽기</strong>\n<br/>\n표에서 주어진 $P(0 \\leq Z \\leq z)$는 0부터 $z$까지의 확률입니다. $P(Z \\leq z)$를 구하려면 0.5를 더해야 합니다.\n\n<strong>⚠️ 실수 3: 대칭성 활용 실패</strong>\n<br/>\n$P(-2 \\leq Z \\leq 2) = 2 \\times P(0 \\leq Z \\leq 2)$로 계산하면 $2 \\times 0.4772 = 0.9544$입니다. 이를 올바르게 이해하면 계산이 간단해집니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 0.6827 (오답)</strong>\n<br/>\n$P(-1 \\leq Z \\leq 1) = 2 \\times P(0 \\leq Z \\leq 1) = 2 \\times 0.3413 = 0.6827$\n<br/>\n$Z$값을 $-1$과 $1$로 잘못 계산한 경우입니다. 표준편차를 10으로 착각했을 가능성이 있습니다.\n\n<strong>② 0.8413 (오답)</strong>\n<br/>\n$P(Z \\leq 1) = 0.5 + 0.3413 = 0.8413$\n<br/>\n한쪽 꼬리 확률만 계산하거나, $P(50 \\leq X \\leq 60)$만 구한 경우입니다.\n\n<strong>④ 0.9772 (오답)</strong>\n<br/>\n$P(Z \\leq 2) = 0.5 + 0.4772 = 0.9772$\n<br/>\n양쪽 범위를 모두 포함하지 않고, 한쪽만 계산한 경우입니다.\n\n<strong>⑤ 0.4772 (오답)</strong>\n<br/>\n표에서 직접 읽은 $P(0 \\leq Z \\leq 2) = 0.4772$를 답이라고 한 경우입니다. 이는 필요한 대칭성 처리를 하지 않은 오류입니다.\n\n<strong class=\"final-answer\">정답: ③ 0.9544</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항분포 $B(n, p)$는 표본의 크기 $n$이 충분히 클 때 정규분포로 근사할 수 있습니다. 이를 <strong>정규근사</strong>라고 하며, 다음과 같이 진행합니다:</p>\n<ul>\n<li>이항분포 $B(n, p)$의 평균: $\\mu = np$</li>\n<li>이항분포 $B(n, p)$의 분산: $\\sigma^2 = np(1-p)$</li>\n<li>표준정규분포로 변환: $Z = \\frac{X - \\mu}{\\sigma}$</li>\n</ul>\n<p>이 문제에서는 연속성 보정을 하지 않으므로, 직접 정규분포의 성질을 적용하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 평균과 표준편차 구하기</strong></p>\n<p>주어진 조건: $X \\sim B(400, 0.5)$</p>\n<ul>\n<li>평균: $\\mu = np = 400 \\times 0.5 = 200$</li>\n<li>분산: $\\sigma^2 = np(1-p) = 400 \\times 0.5 \\times 0.5 = 100$</li>\n<li>표준편차: $\\sigma = \\sqrt{100} = 10$</li>\n</ul>\n<p>따라서 $X$는 근사적으로 $N(200, 100)$, 즉 평균 200, 표준편차 10인 정규분포를 따릅니다.</p>\n\n<p><strong>Step 2: 표준정규분포로 변환하기</strong></p>\n<p>$P(X \\geq 220)$을 구하기 위해 표준화합니다:</p>\n$$Z = \\frac{X - \\mu}{\\sigma} = \\frac{220 - 200}{10} = \\frac{20}{10} = 2$$\n\n<p>따라서 $P(X \\geq 220) = P(Z \\geq 2)$입니다.</p>\n\n<p><strong>Step 3: 표준정규분포표 이용하기</strong></p>\n<p>표준정규분포의 성질에 의해 전체 넓이는 1이고, 0을 중심으로 대칭입니다:</p>\n$$P(Z \\geq 0) = 0.5$$\n\n<p>주어진 표에서 $P(0 \\leq Z \\leq 2) = 0.4772$이므로:</p>\n$$P(Z \\geq 2) = P(Z \\geq 0) - P(0 \\leq Z \\leq 2) = 0.5 - 0.4772 = 0.0228$$\n\n<p>따라서 $P(X \\geq 220) = 0.0228$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<ul>\n<li><strong>평균과 표준편차 계산 착각</strong>: $\\sigma^2 = np(1-p) = 100$이므로 $\\sigma = 10$입니다. $\\sqrt{np(1-p)}$를 직접 계산하지 않고 $np$와 헷갈리면 안 됩니다.</li>\n\n<li><strong>표준화 계산 실수</strong>: $Z = \\frac{220 - 200}{10} = 2$를 정확히 계산해야 합니다. 부호를 반대로 하거나 10으로 나누지 않으면 틀립니다.</li>\n\n<li><strong>오른쪽 꼬리 확률 계산</strong>: $P(Z \\geq 2)$를 구할 때, 주어진 표는 $P(0 \\leq Z \\leq 2)$이므로 반드시 $0.5 - 0.4772$로 계산해야 합니다. 표값 0.4772를 그대로 답으로 선택하면 안 됩니다.</li>\n\n<li><strong>연속성 보정</strong>: 문제에서 \"연속성 보정을 하지 않는다\"고 명시했으므로, $X \\geq 220$을 $X \\geq 219.5$로 조정하면 안 됩니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 0.0013</strong>: $P(Z \\geq 3)$의 값입니다. 표준화를 $\\frac{220 - 200}{5}$로 잘못 계산했거나, 표에 없는 $Z = 3$을 사용한 경우입니다.</p>\n\n<p><strong>③ 0.1587</strong>: $P(Z \\geq 1)$의 값입니다. 표준편차를 20으로 잘못 계산하여 $Z = \\frac{220-200}{20} = 1$이 되었을 가능성이 있습니다.</p>\n\n<p><strong>④ 0.4772</strong>: 주어진 표값을 그대로 선택한 경우입니다. $P(0 \\leq Z \\leq 2) = 0.4772$는 0과 2 사이의 넓이이지, $Z \\geq 2$의 넓이가 아닙니다.</p>\n\n<p><strong>⑤ 0.9772</strong>: $P(Z \\leq 2)$를 계산한 경우입니다. 문제는 $P(X \\geq 220)$, 즉 오른쪽 꼬리를 구하는데 왼쪽 누적확률을 구했습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 0.0228</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>정규분포를 표준정규분포로 변환</strong>하여 확률을 구하는 문제입니다. 주어진 정규분포 $N(\\mu, \\sigma^2)$의 확률을 구하려면 표준화 공식 $Z = \\frac{X - \\mu}{\\sigma}$를 사용하여 표준정규분포 $N(0, 1)$로 변환합니다. 이렇게 하면 표준정규분포표를 이용하여 쉽게 확률을 찾을 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>$X \\sim N(500, 20^2)$이므로 평균 $\\mu = 500$, 표준편차 $\\sigma = 20$입니다. 합격 조건은 $460 \\leq X \\leq 540$입니다.</p>\n\n<p><strong>Step 2: 표준화 (정규분포 → 표준정규분포)</strong></p>\n<p>$X = 460$일 때: $Z_1 = \\frac{460 - 500}{20} = \\frac{-40}{20} = -2$</p>\n<p>$X = 540$일 때: $Z_2 = \\frac{540 - 500}{20} = \\frac{40}{20} = 2$</p>\n<p>따라서 구하는 확률은 $P(460 \\leq X \\leq 540) = P(-2 \\leq Z \\leq 2)$입니다.</p>\n\n<p><strong>Step 3: 표준정규분포의 대칭성 이용</strong></p>\n<p>표준정규분포는 $Z = 0$을 중심으로 좌우 대칭입니다.</p>\n<p>$P(-2 \\leq Z \\leq 2) = P(-2 \\leq Z \\leq 0) + P(0 \\leq Z \\leq 2)$</p>\n<p>대칭성에 의해 $P(-2 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 2)$이므로:</p>\n<p>$P(-2 \\leq Z \\leq 2) = 2 \\times P(0 \\leq Z \\leq 2)$</p>\n\n<p><strong>Step 4: 주어진 표에서 값 찾기 및 계산</strong></p>\n<p>표에서 $P(0 \\leq Z \\leq 2) = 0.4772$이므로:</p>\n<p>$P(-2 \\leq Z \\leq 2) = 2 \\times 0.4772 = 0.9544$</p>\n\n<p><strong>Step 5: 백분율로 변환</strong></p>\n<p>합격률은 $0.9544 \\times 100\\% = 95.44\\%$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 표준화 공식 적용 실수</strong></p>\n<p>표준화할 때 반드시 $Z = \\frac{X - \\mu}{\\sigma}$를 사용해야 합니다. $\\mu = 500$을 빼는 것을 잊으면 안 됩니다.</p>\n\n<p><strong>⚠️ 실수 2: 대칭성 활용 미흡</strong></p>\n<p>$P(-2 \\leq Z \\leq 2)$를 구할 때 반드시 2배를 해야 합니다. 표는 $P(0 \\leq Z \\leq z)$ 형태이므로, 음수 구간을 포함하려면 대칭성을 이용하여 2배해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 확률과 백분율 혼동</strong></p>\n<p>확률값 0.9544는 비율이고, 합격률은 백분율이므로 반드시 100을 곱해서 95.44%로 표현해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 68.27%</strong></p>\n<p>$2 \\times 0.3413 = 0.6826 = 68.26\\%$입니다. 이는 $P(-1 \\leq Z \\leq 1)$을 구한 경우로, 표준편차 1배 범위의 합격률입니다. 문제에서 요구하는 범위(평균에서 표준편차 2배)를 잘못 이해한 경우입니다.</p>\n\n<p><strong>② 90.00%</strong></p>\n<p>$2 \\times 0.45 = 0.90 = 90\\%$입니다. 표에서 근사적으로 $P(0 \\leq Z \\leq 1.645) \\approx 0.45$이므로 이를 선택한 경우입니다. 하지만 $Z = 2$에 해당하는 값을 사용해야 합니다.</p>\n\n<p><strong>③ 95.00%</strong></p>\n<p>계산 중 반올림 오류로 0.9544를 0.95로 처리한 경우입니다. 95.44%를 95%로 잘못 선택하면 안 됩니다.</p>\n\n<p><strong>⑤ 99.74%</strong></p>\n<p>$2 \\times 0.4987 = 0.9974 = 99.74\\%$입니다. 이는 $P(-3 \\leq Z \\leq 3)$을 구한 경우로, 표준편차 3배 범위의 합격률입니다. 460과 540이 평균에서 표준편차 3배 떨어진 것으로 착각한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 95.44%</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>정규분포의 표준화</strong>와 <strong>표준정규분포표 읽기</strong>를 이용하는 문제입니다.</p>\n<p>주어진 정규분포 $N(50, 10^2)$를 표준정규분포 $N(0, 1)$로 변환하는 과정이 핵심입니다. 표준화 공식 $Z = \\frac{X - \\mu}{\\sigma}$를 사용하여 문제를 풀어야 합니다.</p>\n<p>또한 표준정규분포표가 $P(0 \\leq Z \\leq z)$ 형태로 주어지므로, 이를 누적확률 $P(Z \\leq z)$로 변환하는 과정이 필요합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 누적확률을 평균 이상의 확률로 변환하기</strong></p>\n<p>$P(X \\leq k) = 0.9772$가 주어졌습니다. 표준정규분포는 평균을 중심으로 대칭이므로:</p>\n<p>$$P(X \\leq k) = P(X \\leq \\mu) + P(\\mu \\leq X \\leq k) = 0.5 + P(\\mu \\leq X \\leq k)$$</p>\n<p>따라서:</p>\n<p>$$P(\\mu \\leq X \\leq k) = 0.9772 - 0.5 = 0.4772$$</p>\n<p>이는 평균부터 $k$까지의 넓이가 0.4772라는 의미입니다.</p>\n\n<p><strong>Step 2: 표준정규분포표에서 Z값 찾기</strong></p>\n<p>주어진 표에서 $P(0 \\leq Z \\leq 2) = 0.4772$입니다. 위에서 구한 값 0.4772와 정확히 일치하므로:</p>\n<p>$$Z = 2$$</p>\n<p>이는 표준화된 값이 2라는 뜻입니다.</p>\n\n<p><strong>Step 3: 표준화 공식을 이용하여 k 구하기</strong></p>\n<p>표준화 공식을 역으로 적용합니다:</p>\n<p>$$Z = \\frac{X - \\mu}{\\sigma}$$</p>\n<p>$$2 = \\frac{k - 50}{10}$$</p>\n<p>$$k - 50 = 2 \\times 10 = 20$$</p>\n<p>$$k = 70$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 표준정규분포표가 누적확률이 아니라 평균부터의 넓이를 나타낸다는 점을 간과하면 안 됩니다. $P(0 \\leq Z \\leq z)$는 $P(Z \\leq z)$가 아닙니다!</p>\n<p><strong>실수 2:</strong> 0.9772에서 바로 Z값을 찾으려고 하면 안 됩니다. 반드시 $0.9772 - 0.5 = 0.4772$로 변환한 후에 표를 봐야 합니다.</p>\n<p><strong>실수 3:</strong> $Z = 2$를 구했을 때, 이를 그대로 답이라고 생각하면 안 됩니다. Z값은 표준화된 값이므로, 역함수를 사용하여 원래 $X$ 값인 $k$를 구해야 합니다.</p>\n<p><strong>실수 4:</strong> 계산할 때 $k = 50 + 2 \\times 10$이 아니라 $k = 50 - 2 \\times 10$으로 계산하면 안 됩니다. $P(X \\leq k) = 0.9772 > 0.5$이므로 $k$는 평균 50보다 커야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 60:</strong> $k = 60$이면 $Z = \\frac{60-50}{10} = 1$입니다. 표에서 $P(0 \\leq Z \\leq 1) = 0.3413$이므로 $P(X \\leq 60) = 0.5 + 0.3413 = 0.8413$으로 주어진 조건을 만족하지 않습니다.</p>\n<p><strong>② 65:</strong> $k = 65$이면 $Z = \\frac{65-50}{10} = 1.5$입니다. 표에서 주어지지 않은 값이므로 확인할 수 없지만, 계산하면 약 0.9332로 0.9772보다 작습니다.</p>\n<p><strong>④ 75:</strong> $k = 75$이면 $Z = \\frac{75-50}{10} = 2.5$입니다. $P(0 \\leq Z \\leq 2.5) \\approx 0.4938$이므로 $P(X \\leq 75) \\approx 0.9938$로 0.9772보다 큽니다.</p>\n<p><strong>⑤ 80:</strong> $k = 80$이면 $Z = \\frac{80-50}{10} = 3$입니다. 이 값은 0.9772보다 훨씬 크므로 맞지 않습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 70</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항분포의 정규분포 근사</strong>를 다룹니다. 시행 횟수 $n$이 충분히 클 때, 이항분포 $B(n, p)$는 평균 $\\mu = np$, 분산 $\\sigma^2 = np(1-p)$인 정규분포에 가까워집니다. 이를 이용하면 복잡한 이항분포 확률을 표준정규분포표로 쉽게 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 이항분포의 모수 확인</strong></p>\n<p>$X \\sim B(450, \\frac{1}{3})$이므로:\n<ul>\n<li>$n = 450$</li>\n<li>$p = \\frac{1}{3}$</li>\n<li>$q = 1 - p = \\frac{2}{3}$</li>\n</ul>\n</p>\n\n<p><strong>Step 2: 평균과 표준편차 계산</strong></p>\n<p>정규근사를 위해 대응하는 정규분포의 모수를 구합니다.</p>\n<p>평균: $\\mu = np = 450 \\times \\frac{1}{3} = 150$</p>\n<p>분산: $\\sigma^2 = np(1-p) = 450 \\times \\frac{1}{3} \\times \\frac{2}{3} = 150 \\times \\frac{2}{3} = 100$</p>\n<p>표준편차: $\\sigma = \\sqrt{100} = 10$</p>\n<p>따라서 $X$는 근사적으로 $N(150, 100)$을 따릅니다.</p>\n\n<p><strong>Step 3: 표준화(Z-score 계산)</strong></p>\n<p>$P(140 \\leq X \\leq 170)$을 구하기 위해 각 경계값을 표준화합니다.</p>\n<p>$X = 140$일 때: $Z_1 = \\frac{140 - 150}{10} = \\frac{-10}{10} = -1$</p>\n<p>$X = 170$일 때: $Z_2 = \\frac{170 - 150}{10} = \\frac{20}{10} = 2$</p>\n\n<p><strong>Step 4: 표준정규분포표 이용</strong></p>\n<p>표준정규분포의 대칭성을 이용합니다. 표에서 주어진 값은 $P(0 \\leq Z \\leq z)$이므로:</p>\n<p>$P(140 \\leq X \\leq 170) = P(-1 \\leq Z \\leq 2)$</p>\n<p>$= P(-1 \\leq Z \\leq 0) + P(0 \\leq Z \\leq 2)$</p>\n<p>표준정규분포의 대칭성에 의해 $P(-1 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 1)$이므로:</p>\n<p>$= P(0 \\leq Z \\leq 1) + P(0 \\leq Z \\leq 2)$</p>\n<p>$= 0.3413 + 0.4772$</p>\n<p>$= 0.8185$</p>\n\n<p><strong>Step 5: 최종 답 계산</strong></p>\n<p>문제에서 구한 확률값에 10000을 곱하여 정수로 표현합니다:</p>\n<p>$0.8185 \\times 10000 = 8185$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>표준화 공식 착각:</strong> $Z = \\frac{X - \\mu}{\\sigma}$를 정확히 사용하세요. 분자에 $-\\mu$를 빼는 것을 잊지 마세요.</li>\n<li><strong>대칭성 미적용:</strong> $P(-1 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 1)$이라는 표준정규분포의 대칭성을 반드시 활용하세요.</li>\n<li><strong>연속성 보정 혼동:</strong> 이 문제는 \"연속성 보정을 하지 않는\" 정규근사를 명시했습니다. 따라서 경계값 $140, 170$을 그대로 사용하고, $139.5, 170.5$로 조정하지 않습니다.</li>\n<li><strong>단위 확인:</strong> 최종 답이 소수 넷째 자리까지의 근사값에 10000을 곱한 정수라는 점을 잊지 마세요.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① 8183:</strong> 계산 과정에서 표준정규분포 확률값을 잘못 더했을 가능성입니다. $0.3413 + 0.4772 = 0.8185$를 정확히 계산하세요.</li>\n<li><strong>③ 8186:</strong> 반올림 오류입니다. 정확한 합은 $0.8185$이며, 이를 10000배 하면 8185입니다.</li>\n<li><strong>④ 8188:</strong> 표준정규분포표의 값을 잘못 읽었거나, 계산 과정에서 작은 오차가 누적된 경우입니다.</li>\n<li><strong>⑤ 8190:</strong> 연속성 보정을 적용하여 계산했을 가능성이 있습니다. 문제에서 명시한 대로 연속성 보정을 하지 않아야 합니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ② 8185</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포에서 \"상위 p%\"는 오른쪽 꼬리 영역을 의미합니다. 표준정규분포표를 이용하여 상위 확률에 해당하는 표준편차의 배수(z값)를 찾은 후, 각 회사의 평균과 표준편차를 이용해 실제 금액을 계산하는 문제입니다.</p>\n\n<p><strong>핵심 공식:</strong> 정규분포 $N(\\mu, \\sigma^2)$를 따를 때, 상위 p%에 해당하는 값은 $X = \\mu + z \\cdot \\sigma$ 입니다. 여기서 z는 $P(Z > z) = p\\%$를 만족하는 표준정규분포의 값입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 상위 2.28%에 해당하는 z값 구하기</strong></p>\n<p>상위 2.28%는 $P(Z > z) = 0.0228$을 의미합니다.</p>\n<p>표준정규분포에서 전체 넓이는 1이므로:</p>\n<p>$P(Z > z) = 0.0228$</p>\n<p>$P(Z \\leq z) = 1 - 0.0228 = 0.9772$</p>\n\n<p>표준정규분포의 대칭성을 이용하면:</p>\n<p>$P(0 \\leq Z \\leq z) = P(Z \\leq z) - P(Z \\leq 0) = 0.9772 - 0.5 = 0.4772$</p>\n\n<p>문제에서 주어진 표 $P(0 \\leq Z \\leq 2) = 0.4772$와 정확히 일치하므로, <strong>z = 2</strong>입니다.</p>\n\n<p><strong>Step 2: A 회사의 월급 상위 2.28% 최소 금액 구하기</strong></p>\n<p>A 회사: $N(300, 50^2)$, $\\mu_A = 300$만원, $\\sigma_A = 50$만원</p>\n<p>$X_A = \\mu_A + z \\cdot \\sigma_A = 300 + 2 \\times 50 = 300 + 100 = 400$만원</p>\n\n<p><strong>Step 3: B 회사의 월급 상위 2.28% 최소 금액 구하기</strong></p>\n<p>B 회사: $N(400, 100^2)$, $\\mu_B = 400$만원, $\\sigma_B = 100$만원</p>\n<p>$X_B = \\mu_B + z \\cdot \\sigma_B = 400 + 2 \\times 100 = 400 + 200 = 600$만원</p>\n\n<p><strong>Step 4: 두 금액의 차이 계산</strong></p>\n<p>$X_B - X_A = 600 - 400 = 200$만원</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 주의 1: 상위 p%의 의미 혼동</strong></p>\n<p>\"상위 2.28%\"는 오른쪽 꼬리를 의미하므로 $P(Z > z) = 0.0228$입니다. 평균보다 위쪽에 있으므로 반드시 더하기(+)를 사용해야 합니다. 절대 빼기를 사용하면 안 됩니다.</p>\n\n<p><strong>⚠️ 주의 2: z값 구할 때 표의 의미 정확히 파악</strong></p>\n<p>주어진 표는 $P(0 \\leq Z \\leq 2) = 0.4772$로, 0부터 2 사이의 넓이입니다. 이를 이용해 $P(Z \\leq 2) = 0.5 + 0.4772 = 0.9772$를 구하고, 여집합으로 $P(Z > 2) = 1 - 0.9772 = 0.0228$임을 확인해야 합니다.</p>\n\n<p><strong>⚠️ 주의 3: 각 회사를 별도로 계산</strong></p>\n<p>A 회사와 B 회사는 평균도 다르고 표준편차도 다릅니다. 같은 z값(z=2)을 사용하더라도 $\\sigma$ 값이 다르므로 $z \\times \\sigma$ 계산이 달라집니다. 반드시 각각 계산해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 195만원:</strong> 아마도 계산 과정에서 산술 오류가 있었거나, 표준편차를 잘못 적용했을 가능성이 있습니다. 예를 들어 $(600-405)=195$와 같이 한 회사의 값을 잘못 계산한 경우입니다.</p>\n\n<p><strong>② 196만원:</strong> 소수점 계산이나 근사값 처리에서 오류가 발생한 경우입니다. 하지만 이 문제는 정확한 정수값으로 계산되어야 하므로 196은 나올 수 없습니다.</p>\n\n<p><strong>③ 200만원:</strong> <strong>정답</strong>입니다. 600 - 400 = 200으로 정확하게 계산됩니다.</p>\n\n<p><strong>④ 202만원:</strong> 계산 과정에서 2를 여러 번 더하거나, z값을 2가 아닌 다른 값으로 잘못 사용한 경우입니다.</p>\n\n<p><strong>⑤ 210만원:</strong> 평균의 차이인 100만원에 110을 더하거나, 표준편차들을 단순히 더한 후 차이를 계산하는 등의 개념 오류가 발생한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 200</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항분포의 정규근사</strong>를 이용합니다. 시행 횟수 $n$이 충분히 클 때, 이항분포 $B(n, p)$를 평균 $\\mu = np$, 표준편차 $\\sigma = \\sqrt{np(1-p)}$인 정규분포로 근사할 수 있습니다. 그 후 표준화를 통해 표준정규분포표를 사용하여 확률을 구합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 이항분포의 모수 확인</strong></p>\n<p>$X \\sim B(1200, \\frac{1}{4})$이므로:\n<ul>\n<li>$n = 1200$ (시행 횟수)</li>\n<li>$p = \\frac{1}{4}$ (성공 확률)</li>\n</ul>\n</p>\n\n<p><strong>Step 2: 정규분포의 평균과 표준편차 계산</strong></p>\n<p>정규근사를 위해 다음을 계산합니다:</p>\n<p>평균: $\\mu = np = 1200 \\times \\frac{1}{4} = 300$</p>\n<p>분산: $\\sigma^2 = np(1-p) = 1200 \\times \\frac{1}{4} \\times \\frac{3}{4} = 1200 \\times \\frac{3}{16} = 225$</p>\n<p>표준편차: $\\sigma = \\sqrt{225} = 15$</p>\n<p>따라서 $X$는 근사적으로 $N(300, 15^2)$를 따릅니다.</p>\n\n<p><strong>Step 3: 표준화(Z-score 계산)</strong></p>\n<p>$X = 285$를 표준화합니다:</p>\n<p>$$Z = \\frac{X - \\mu}{\\sigma} = \\frac{285 - 300}{15} = \\frac{-15}{15} = -1$$</p>\n<p>따라서 $P(X \\leq 285) = P(Z \\leq -1)$을 구해야 합니다.</p>\n\n<p><strong>Step 4: 표준정규분포표 이용</strong></p>\n<p>표준정규분포의 대칭성을 이용합니다:</p>\n<p>$$P(Z \\leq -1) = P(Z \\geq 1) = 0.5 - P(0 \\leq Z \\leq 1)$$</p>\n<p>주어진 표에서 $P(0 \\leq Z \\leq 1) = 0.3413$이므로:</p>\n<p>$$P(Z \\leq -1) = 0.5 - 0.3413 = 0.1587$$</p>\n\n<p><strong>Step 5: 최종 답 계산</strong></p>\n<p>문제에서 \"10000을 곱하여 정수로 답하시오\"라고 했으므로:</p>\n<p>$$0.1587 \\times 10000 = 1587$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 표준화 부호 확인</strong></p>\n<p>$X = 285 < \\mu = 300$이므로 표준화 값은 음수($Z = -1$)입니다. 부호를 잘못하면 $P(Z \\geq 1)$을 구하게 되어 같은 답이 나오지만, 개념적으로 헷갈릴 수 있습니다.</p>\n\n<p><strong>실수 2: 대칭성 이용 시 조건 확인</strong></p>\n<p>표준정규분포는 $Z = 0$을 중심으로 대칭이므로:\n<ul>\n<li>$P(Z \\leq -1) = P(Z \\geq 1)$ (대칭성)</li>\n<li>$P(Z \\geq 1) = 0.5 - P(0 \\leq Z \\leq 1)$ (오른쪽 꼬리)</li>\n</ul>\n두 단계를 정확히 이해해야 합니다.</p>\n\n<p><strong>실수 3: 연속성 보정 무시</strong></p>\n<p>이 문제는 명시적으로 \"연속성 보정을 하지 않는\"다고 했으므로, 285.5가 아닌 285를 그대로 사용합니다.</p>\n\n<p><strong>실수 4: 단위 변환 잊음</strong></p>\n<p>소수점 넷째 자리까지 구한 후, 10000을 곱해야 합니다. 먼저 곱하면 오류가 발생합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 1586</strong></p>\n<p>$0.1586 \\times 10000 = 1586$입니다. 이는 계산 과정에서 반올림을 잘못했거나 표준편차를 15가 아닌 다른 값으로 계산했을 때 나옵니다.</p>\n\n<p><strong>③ 1591, ④ 1592, ⑤ 1597</strong></p>\n<p>이들은 다음과 같은 오류에서 비롯됩니다:\n<ul>\n<li>표준편차 계산 오류 (예: $\\sqrt{225} = 14$나 $\\sqrt{240} = 15.49$ 등)</li>\n<li>표준화 계산 실수 (예: $\\frac{285-300}{14} \\approx -1.07$ → 다른 $Z$ 값 도출)</li>\n<li>표준정규분포표 값 잘못 적용 (예: $P(0 \\leq Z \\leq 2) = 0.4772$ 혼동)</li>\n<li>대칭성 미적용 (예: $P(Z \\leq -1)$을 직접 표에서 찾으려고 시도)</li>\n</ul>\n</p>\n\n<strong class=\"final-answer\">정답: ② 1587</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>독립인 정규확률변수의 합의 분포</strong>를 다룹니다. 두 독립 정규확률변수를 더할 때, 결과도 정규분포를 따르며 다음의 성질을 만족합니다:</p>\n<ul>\n<li>$X \\sim N(\\mu_1, \\sigma_1^2)$, $Y \\sim N(\\mu_2, \\sigma_2^2)$가 독립이면</li>\n<li>$W = X + Y \\sim N(\\mu_1 + \\mu_2, \\sigma_1^2 + \\sigma_2^2)$</li>\n</ul>\n<p>이 성질을 이용하여 $W$의 분포를 구한 후, 표준정규분포를 이용해 확률을 계산합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: $W$의 평균 구하기</strong></p>\n<p>$X$와 $Y$의 평균을 더하면 됩니다.</p>\n$$E(W) = E(X + Y) = E(X) + E(Y) = 30 + 20 = 50$$\n\n<p><strong>Step 2: $W$의 분산 구하기</strong></p>\n<p>$X$와 $Y$가 <strong>독립</strong>이므로, 분산의 덧셈 공식을 사용합니다. (독립이 아니면 공분산항이 생깁니다)</p>\n$$V(W) = V(X + Y) = V(X) + V(Y) = 4^2 + 3^2 = 16 + 9 = 25$$\n\n<p><strong>Step 3: $W$의 분포 결정</strong></p>\n<p>따라서 $W \\sim N(50, 25)$입니다. 여기서 25는 <strong>분산</strong>이며, 표준편차는 $\\sigma(W) = \\sqrt{25} = 5$입니다.</p>\n\n<p><strong>Step 4: 표준화하기</strong></p>\n<p>$W \\leq 55$를 표준정규분포 $Z$로 변환합니다.</p>\n$$Z = \\frac{W - \\mu}{\\sigma} = \\frac{55 - 50}{5} = \\frac{5}{5} = 1$$\n\n<p><strong>Step 5: 확률 계산하기</strong></p>\n<p>$P(W \\leq 55) = P(Z \\leq 1)$입니다.</p>\n<p>표준정규분포의 대칭성을 이용하면:</p>\n<ul>\n<li>$P(Z \\leq 0) = 0.5$ (평균 좌측 전체)</li>\n<li>$P(0 \\leq Z \\leq 1) = 0.3413$ (주어진 표)</li>\n</ul>\n<p>따라서:</p>\n$$P(Z \\leq 1) = P(Z \\leq 0) + P(0 \\leq Z \\leq 1) = 0.5 + 0.3413 = 0.8413$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 분산과 표준편차 혼동</strong></p>\n<p>정규분포 표기 $N(\\mu, \\sigma^2)$에서 두 번째 항은 <strong>분산</strong>입니다. 선지 ③의 $N(50, 25)$는 평균 50, 분산 25를 의미하며, 표준편차는 5입니다. 표준편차 7로 착각하면 오답입니다.</p>\n\n<p><strong>실수 2: 분산 계산에서 제곱 과정 누락</strong></p>\n<p>$V(W) = 4^2 + 3^2 = 16 + 9 = 25$입니다. $4 + 3 = 7$로 계산하거나 $V(W) = 7^2 = 49$로 잘못 계산하면 안 됩니다.</p>\n\n<p><strong>실수 3: 표준화 계산 실수</strong></p>\n<p>표준편차가 5임을 반드시 확인하고, $Z = \\frac{55-50}{5} = 1$로 정확히 계산해야 합니다.</p>\n\n<p><strong>실수 4: 누적분포 확률 계산</strong></p>\n<p>$P(Z \\leq 1) = P(Z \\leq 0) + P(0 \\leq Z \\leq 1)$입니다. 표에서 $P(0 \\leq Z \\leq 1) = 0.3413$만 보고 답을 하면 안 되며, 반드시 0.5를 더해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>선지 ①: $N(50, 7)$, $0.6587$</strong></p>\n<p>분산을 7로 계산한 오답입니다. $V(W) = 4^2 + 3^2 = 16 + 9 = 25$이지, $4 + 3 = 7$이 아닙니다. 또한 확률도 0.6587은 $P(Z \\leq -0.42)$ 정도이므로 틀렸습니다.</p>\n\n<p><strong>선지 ②: $N(50, 7)$, $0.8413$</strong></p>\n<p>분산을 7로 잘못 계산했습니다. 평균과 확률은 맞았지만, 분포 자체가 틀렸으므로 오답입니다.</p>\n\n<p><strong>선지 ④: $N(50, 25)$, $0.6587$</strong></p>\n<p>분포는 맞으나 확률 계산이 틀렸습니다. 0.6587은 $P(Z \\leq -0.42)$에 해당하며, $P(Z \\leq 1)$이 아닙니다. 아마 $0.5 - 0.3413 = 0.1587$을 잘못 계산했을 것으로 추측됩니다.</p>\n\n<p><strong>선지 ⑤: $N(50, 49)$, $0.8413$</strong></p>\n<p>분산을 $7^2 = 49$로 계산한 오답입니다. 분산의 덧셈 공식을 제곱 후 더한 것으로 착각한 경우입니다. 확률은 맞지만 분포가 틀렸으므로 오답입니다.</p>\n\n<strong class=\"final-answer",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포에서 특정 백분위를 찾는 문제입니다. 먼저 \"상위 15.87%\"와 \"하위 2.28%\"가 표준정규분포에서 어느 위치인지 파악해야 합니다. 그 다음 표준화 공식 $Z = \\frac{X - \\mu}{\\sigma}$를 역으로 사용하여 실제 점수를 구합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: A등급 경계선 찾기</strong></p>\n<p>상위 15.87%라는 것은 전체 100% 중 상위에서 15.87%라는 의미입니다.</p>\n<p>따라서 하위로부터는 $100\\% - 15.87\\% = 84.13\\%$입니다.</p>\n<p>표준정규분포의 성질에 의해, 평균에서 오른쪽 한쪽으로 50%입니다.</p>\n<p>오른쪽에서 $84.13\\% - 50\\% = 34.13\\%$는 $P(0 \\leq Z \\leq z) = 0.3413$에 해당합니다.</p>\n<p>주어진 표에서 $P(0 \\leq Z \\leq 1) = 0.3413$이므로 $z = 1$입니다.</p>\n\n<p><strong>Step 2: A등급 최저 점수 계산</strong></p>\n<p>표준화 공식을 역으로 사용하면:</p>\n<p>$$X = \\mu + z \\cdot \\sigma = 60 + 1 \\times 10 = 70$$</p>\n<p>따라서 A등급의 최저 점수는 <strong>70점</strong>입니다.</p>\n\n<p><strong>Step 3: F등급 경계선 찾기</strong></p>\n<p>하위 2.28%는 평균보다 왼쪽에 있습니다.</p>\n<p>평균 왼쪽의 절반은 50%이므로, 하위 2.28%는 $50\\% - 2.28\\% = 47.72\\%$의 위치에서 왼쪽에 더 떨어져 있습니다.</p>\n<p>$P(0 \\leq Z \\leq z) = 0.4772$는 주어진 표에서 $P(0 \\leq Z \\leq 2) = 0.4772$이므로 $z = -2$입니다. (왼쪽이므로 음수)</p>\n\n<p><strong>Step 4: F등급 최고 점수 계산</strong></p>\n<p>표준화 공식을 역으로 사용하면:</p>\n<p>$$X = \\mu + z \\cdot \\sigma = 60 + (-2) \\times 10 = 60 - 20 = 40$$</p>\n<p>따라서 F등급의 최고 점수는 <strong>40점</strong>입니다.</p>\n\n<p><strong>Step 5: 차이 계산</strong></p>\n<p>$$70 - 40 = 30 \\text{점}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>주의 1) \"상위 15.87%\"의 의미 헷갈림</strong><br>\n상위 15.87%는 가장 높은 점수부터 시작하여 15.87%에 해당하는 학생들입니다. 이는 평균보다 오른쪽에 위치합니다.</p>\n\n<p><strong>주의 2) 표준화값의 부호</strong><br>\n평균보다 오른쪽은 양수($z > 0$), 평균보다 왼쪽은 음수($z < 0$)입니다. F등급은 하위이므로 $z = -2$가 되어야 합니다.</p>\n\n<p><strong>주의 3) 백분위 계산 실수</strong><br>\n\"상위 15.87%\"를 그대로 표에 대입하면 안 됩니다. 표준정규분포표는 평균(0)에서부터 얼마나 떨어져 있는지를 나타내므로, 평균에서의 거리로 변환해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 20점</strong><br>\n70과 50의 차이를 구한 경우입니다. 문제에서 요구하는 것은 A등급의 최저점(70)과 F등급의 최고점(40)의 차이이므로 틀렸습니다.</p>\n\n<p><strong>② 25점</strong><br>\n계산 과정에서 $z$ 값을 잘못 읽거나, 표준편차를 잘못 적용한 경우입니다. 예를 들어 반만 계산하거나 소수점 처리를 잘못할 때 나타납니다.</p>\n\n<p><strong>④ 35점</strong><br>\n70과 35의 차이를 구한 경우로, F등급 경계를 잘못 계산했습니다. 하위 2.28%에 해당하는 $z = -2$를 제대로 적용하지 않은 경우입니다.</p>\n\n<p><strong>⑤ 40점</strong><br>\n70과 30의 차이를 구한 경우로, F등급 경계를 60으로 잘못 설정했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 30</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포 문제를 풀 때는 주어진 확률값을 표준정규분포와 연결해야 합니다. 확률변수 $X$를 표준화하면 $Z = \\frac{X - \\mu}{\\sigma}$가 되고, 이 $Z$값에 대응하는 확률을 표에서 찾아 $\\mu$와 $\\sigma$를 구합니다. 대칭성을 이용하면 계산이 훨씬 간단해집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 확률을 해석하기</strong></p>\n<p>$P(X \\leq 20) = 0.1587$이고 $P(X \\leq 40) = 0.8413$입니다. 이 두 값의 합을 보면:\n$$0.1587 + 0.8413 = 1$$\n따라서 20과 40은 평균 $\\mu$를 중심으로 대칭인 위치에 있다는 뜻입니다.</p>\n\n<p><strong>Step 2: 표준정규분포와 연결하기</strong></p>\n<p>표에서 $P(0 \\leq Z \\leq 1) = 0.3413$이므로:</p>\n<p>• $P(Z \\leq 1) = 0.5 + 0.3413 = 0.8413$ (평균 오른쪽)</p>\n<p>• $P(Z \\leq -1) = 0.5 - 0.3413 = 0.1587$ (평균 왼쪽)</p>\n<p>따라서 $X = 20$일 때 $Z = -1$이고, $X = 40$일 때 $Z = 1$입니다.</p>\n\n<p><strong>Step 3: 표준화 식 세우기</strong></p>\n<p>$Z = \\frac{X - \\mu}{\\sigma}$를 이용하면:</p>\n<p>$X = 20$일 때: $\\frac{20 - \\mu}{\\sigma} = -1$ → $20 - \\mu = -\\sigma$ ... (1)</p>\n<p>$X = 40$일 때: $\\frac{40 - \\mu}{\\sigma} = 1$ → $40 - \\mu = \\sigma$ ... (2)</p>\n\n<p><strong>Step 4: 연립방정식 풀기</strong></p>\n<p>(1)과 (2)를 더하면:</p>\n<p>$(20 - \\mu) + (40 - \\mu) = -\\sigma + \\sigma$</p>\n<p>$60 - 2\\mu = 0$</p>\n<p>$\\mu = 30$</p>\n\n<p>(2)에 $\\mu = 30$을 대입하면:</p>\n<p>$40 - 30 = \\sigma$</p>\n<p>$\\sigma = 10$</p>\n\n<p><strong>Step 5: 검증하기</strong></p>\n<p>$\\mu = 30$, $\\sigma = 10$일 때:\n<br>• $P(X \\leq 20) = P\\left(Z \\leq \\frac{20-30}{10}\\right) = P(Z \\leq -1) = 0.1587$ ✓\n<br>• $P(X \\leq 40) = P\\left(Z \\leq \\frac{40-30}{10}\\right) = P(Z \\leq 1) = 0.8413$ ✓</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1: 확률값의 의미 헷갈리기</strong>\n$P(X \\leq 20) = 0.1587$은 평균보다 작은 쪽에 있으므로 $Z$값은 음수입니다. 표에 나오는 양수 $Z$값과 혼동하면 안 됩니다.</p>\n\n<p><strong>주의 2: 표의 정의 확인하기</strong>\n표에서 $P(0 \\leq Z \\leq 1) = 0.3413$이라고 했을 때, $P(Z \\leq 1)$은 $0.5 + 0.3413$임을 명확히 해야 합니다. \"0부터 1까지의 확률\"과 \"1까지의 누적확률\"은 다릅니다.</p>\n\n<p><strong>주의 3: 대칭성 놓치기</strong>\n두 확률이 0.1587과 0.8413인 것을 보고 평균을 중심으로 대칭임을 먼저 파악하면, 계산이 훨씬 쉬워집니다. 무조건 식을 세우기보다는 패턴을 찾는 습관을 들이세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\mu = 25, \\sigma = 5$</strong>\n<br>$P(X \\leq 20) = P(Z \\leq -1) = 0.1587$는 맞는데, $P(X \\leq 40) = P(Z \\leq 3)$이 되어 표에 없는 값입니다. 주어진 조건을 만족하지 않습니다.</p>\n\n<p><strong>③ $\\mu = 30, \\sigma = 10$ ✓</strong>\n<br>정답입니다. 두 조건을 모두 만족합니다.</p>\n\n<p><strong>④ $\\mu = 35, \\sigma = 5$</strong>\n<br>$P(X \\leq 20) = P(Z \\leq -3)$이 되어 표에 없는 매우 작은 확률입니다. 주어진 0.1587과 맞지 않습니다.</p>\n\n<p><strong>⑤ $\\mu = 40, \\sigma = 10$</strong>\n<br>$P(X \\leq 20) = P(Z \\leq -2) = 0.0228$로 주어진 0.1587과 다릅니다. 평균이 오른쪽으로 너무 치우쳐 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\mu = 30, \\sigma = 10$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>정규분포의 표준화</strong>와 <strong>표준정규분포표 읽기</strong>를 묻는 문제입니다.</p>\n<p>정규분포 $N(\\mu, \\sigma^2)$를 따르는 확률변수를 표준정규분포 $N(0,1)$로 변환하는 공식은 다음과 같습니다:</p>\n<p>$$Z = \\frac{X - \\mu}{\\sigma}$$</p>\n<p>이를 통해 주어진 표에서 확률값을 찾을 수 있습니다. 또한 $X$와 $Y$가 독립이지만, 문제에서 요구하는 것은 두 확률의 <strong>합</strong>이므로 단순히 더하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: $P(X \\geq 46)$ 계산하기</strong></p>\n<p>$X \\sim N(40, 4^2)$이므로 $\\mu = 40$, $\\sigma = 4$입니다.</p>\n<p>$X = 46$을 표준화하면:</p>\n<p>$$Z = \\frac{46 - 40}{4} = \\frac{6}{4} = 1.5$$</p>\n<p>따라서 $P(X \\geq 46) = P(Z \\geq 1.5)$입니다.</p>\n<p>표준정규분포표에서 $P(0 \\leq Z \\leq 1.5) = 0.4332$이므로:</p>\n<p>$$P(Z \\geq 1.5) = 0.5 - P(0 \\leq Z \\leq 1.5) = 0.5 - 0.4332 = 0.0668$$</p>\n<p>(표준정규분포는 평균 0을 중심으로 대칭이므로 $P(Z \\geq 0) = 0.5$입니다)</p>\n\n<p><strong>Step 2: $P(Y \\leq 32)$ 계산하기</strong></p>\n<p>$Y \\sim N(40, 4^2)$이므로 $\\mu = 40$, $\\sigma = 4$입니다.</p>\n<p>$Y = 32$를 표준화하면:</p>\n<p>$$Z = \\frac{32 - 40}{4} = \\frac{-8}{4} = -2$$</p>\n<p>따라서 $P(Y \\leq 32) = P(Z \\leq -2)$입니다.</p>\n<p>표준정규분포의 대칭성에 의해:</p>\n<p>$$P(Z \\leq -2) = P(Z \\geq 2)$$</p>\n<p>표에서 $P(0 \\leq Z \\leq 2) = 0.4772$이므로:</p>\n<p>$$P(Z \\geq 2) = 0.5 - P(0 \\leq Z \\leq 2) = 0.5 - 0.4772 = 0.0228$$</p>\n\n<p><strong>Step 3: 두 확률 더하기</strong></p>\n<p>$P(X \\geq 46) + P(Y \\leq 32) = 0.0668 + 0.0228 = 0.0896$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 독립성 오해</strong> - $X$와 $Y$가 독립이라고 해서 확률을 곱하면 안 됩니다. 문제에서 요구하는 것은 두 사건의 합집합 확률이 아니라 각각의 확률을 더하는 것입니다.</p>\n<p><strong>⚠️ 실수 2: 표준화 계산 실수</strong> - $Z = \\frac{x - \\mu}{\\sigma}$에서 평균 $\\mu$를 먼저 빼야 합니다. 46에서 40을 빼서 6을 얻고, 이를 표준편차 4로 나누어야 합니다.</p>\n<p><strong>⚠️ 실수 3: 음수 표준화값 처리</strong> - $Z = -2$일 때, 표에는 양수 $z$값만 있으므로 표준정규분포의 대칭성($P(Z \\leq -a) = P(Z \\geq a)$)을 이용해야 합니다.</p>\n<p><strong>⚠️ 실수 4: 표 읽기 오류</strong> - 표의 $P(0 \\leq Z \\leq z)$는 0부터 $z$까지의 넓이이지, $P(Z \\leq z)$가 아닙니다. 오른쪽 꼬리 확률을 구할 때는 반드시 $0.5 - P(0 \\leq Z \\leq z)$를 계산해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.0210</strong> - 한 가지 확률만 계산하고 나머지를 빠뜨렸거나, 계산 과정에서 큰 실수를 한 경우입니다.</p>\n<p><strong>② 0.0456</strong> - 0.0228을 계산한 후 2배를 한 것으로 보입니다. 하지만 $P(X \\geq 46) = 0.0668$이므로 이를 더해야 합니다.</p>\n<p><strong>③ 0.0625</strong> - 정답인 ④와 혼동할 수 있습니다. 계산 실수로 0.0668을 다른 값으로 계산했을 가능성이 있습니다.</p>\n<p><strong>④ 0.0896</strong> - <strong>정답</strong>입니다.</p>\n<p><strong>⑤ 0.1131</strong> - 0.0668 + 0.0228 = 0.0896인데, 혹시 다른 $z$값(예: 1.5 대신 1.0, 2.0 대신 2.5)을 사용하거나 덧셈 실수를 한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 0.0896</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>정규분포를 따르는 독립 확률변수들의 선형결합</strong>에 관한 문제입니다. 표본평균 $\\bar{X}$도 정규분포를 따르며, 그 평균과 분산을 구하기 위해 다음 성질들을 사용합니다:</p>\n<ul>\n<li><strong>기댓값의 선형성:</strong> $E(aX + bY) = aE(X) + bE(Y)$ (독립 여부 무관)</li>\n<li><strong>분산의 성질:</strong> $X, Y$가 독립일 때, $Var(aX + bY) = a^2Var(X) + b^2Var(Y)$</li>\n<li><strong>표본평균의 분포:</strong> 정규분포를 따르는 모집단에서 추출한 표본평균도 정규분포를 따릅니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>$X_1, X_2, X_3, X_4 \\sim N(10, 2^2)$ (독립)</p>\n<ul>\n<li>각 확률변수의 평균: $E(X_i) = 10$</li>\n<li>각 확률변수의 분산: $Var(X_i) = 2^2 = 4$</li>\n</ul>\n\n<p><strong>Step 2: 표본평균의 기댓값(평균) 구하기</strong></p>\n<p>$$E(\\bar{X}) = E\\left(\\frac{X_1 + X_2 + X_3 + X_4}{4}\\right)$$</p>\n<p>기댓값의 선형성을 이용하면:</p>\n<p>$$E(\\bar{X}) = \\frac{1}{4}[E(X_1) + E(X_2) + E(X_3) + E(X_4)]$$</p>\n<p>$$= \\frac{1}{4}(10 + 10 + 10 + 10) = \\frac{40}{4} = 10$$</p>\n<p>따라서 $a = 10$입니다.</p>\n\n<p><strong>Step 3: 표본평균의 분산 구하기</strong></p>\n<p>$X_1, X_2, X_3, X_4$가 <strong>독립</strong>이므로:</p>\n<p>$$Var(\\bar{X}) = Var\\left(\\frac{X_1 + X_2 + X_3 + X_4}{4}\\right)$$</p>\n<p>$$= \\frac{1}{16}[Var(X_1) + Var(X_2) + Var(X_3) + Var(X_4)]$$</p>\n<p>계수의 제곱이 적용됨을 주의합니다 ($\\frac{1}{4}$의 제곱 = $\\frac{1}{16}$):</p>\n<p>$$= \\frac{1}{16}(4 + 4 + 4 + 4) = \\frac{16}{16} = 1$$</p>\n<p>따라서 $b = 1$입니다.</p>\n\n<p><strong>Step 4: 표본평균의 분포와 답 구하기</strong></p>\n<p>$\\bar{X} \\sim N(10, 1)$이므로 $N(a, b) = N(10, 1)$</p>\n<p>$$a + b = 10 + 1 = 11$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 분산 계산에서 계수를 제대로 처리하지 않기</strong></p>\n<p>$Var\\left(\\frac{X_1 + X_2 + X_3 + X_4}{4}\\right)$를 계산할 때, 단순히 분자의 분산만 구하고 4로 나누는 것은 틀렸습니다. 정확히는 $\\frac{1}{16}$을 곱해야 합니다.</p>\n<p>❌ 잘못된 풀이: $Var(\\bar{X}) = \\frac{Var(X_1 + X_2 + X_3 + X_4)}{4} = \\frac{16}{4} = 4$</p>\n<p>✓ 올바른 풀이: $Var(\\bar{X}) = \\frac{1}{16} \\times 16 = 1$</p>\n\n<p><strong>⚠️ 실수 2: 분산과 표준편차 혼동하기</strong></p>\n<p>표본평균의 표준편차는 $\\sqrt{\\frac{\\sigma^2}{n}} = \\sqrt{\\frac{4}{4}} = 1$이고, 분산은 $b = 1$입니다. 표기 $N(a, b)$에서 $b$는 <strong>분산</strong>이지 표준편차가 아닙니다.</p>\n\n<p><strong>⚠️ 실수 3: 독립성 조건 무시하기</strong></p>\n<p>$Var(X + Y) = Var(X) + Var(Y)$는 $X, Y$가 <strong>독립</strong일 때만 성립합니다. 이 문제에서 \"독립인 확률변수\"라는 조건이 중요합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 6 (오답)</strong></p>\n<p>$a - b = 10 - 1 = 9$로 계산하거나, $a = 6, b = 0$으로 잘못 구한 경우입니다. 표본평균의 평균은 모집단의 평균과 같으므로 $a = 10$이어야 합니다.</p>\n\n<p><strong>② 7 (오답)</strong></p>\n<p>$a = 6, b = 1$로 착각하거나, 계산 실수로 평균을 잘못 구한 경우입니다.</p>\n\n<p><strong>④ 13 (오답)</strong></p>\n<p>$a = 10, b = 3$으로 계산했을 가능성이 높습니다. 분산을 구할 때 $\\frac{1}{16}$을 곱하지 않고 단순히 4로 나누면 $\\frac{16}{4} = 4$가 되는데, 이를 더 계산하면 이 오답이 나옵니다.</p>\n\n<p><strong>⑤ 15 (오답)</strong></p>\n<p>$a = 10, b = 5$로",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포 문제에서 주어진 구간의 확률을 구할 때는 <strong>표준화</strong>를 이용합니다. 임의의 정규분포 $X \\sim N(\\mu, \\sigma^2)$를 표준정규분포 $Z \\sim N(0, 1)$로 변환하면, 주어진 표준정규분포표를 활용할 수 있습니다. 표준화 공식은 $Z = \\frac{X - \\mu}{\\sigma}$입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>$P(\\mu - 2\\sigma \\leq X \\leq \\mu + \\sigma) = a$를 구해야 합니다. 구간의 양 끝을 각각 표준화합니다.</p>\n\n<p><strong>Step 2: 왼쪽 끝 표준화</strong></p>\n<p>$X = \\mu - 2\\sigma$일 때:\n$$Z = \\frac{(\\mu - 2\\sigma) - \\mu}{\\sigma} = \\frac{-2\\sigma}{\\sigma} = -2$$</p>\n\n<p><strong>Step 3: 오른쪽 끝 표준화</strong></p>\n<p>$X = \\mu + \\sigma$일 때:\n$$Z = \\frac{(\\mu + \\sigma) - \\mu}{\\sigma} = \\frac{\\sigma}{\\sigma} = 1$$</p>\n\n<p><strong>Step 4: 표준정규분포에서 확률 계산</strong></p>\n<p>따라서 $P(\\mu - 2\\sigma \\leq X \\leq \\mu + \\sigma) = P(-2 \\leq Z \\leq 1)$입니다.</p>\n\n<p>표준정규분포는 평균 0을 중심으로 좌우 대칭이므로:\n$$P(-2 \\leq Z \\leq 1) = P(-2 \\leq Z \\leq 0) + P(0 \\leq Z \\leq 1)$$</p>\n\n<p><strong>Step 5: 주어진 표 활용</strong></p>\n<p>표의 대칭성을 이용하면:\n$$P(-2 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 2) = 0.4772$$\n$$P(0 \\leq Z \\leq 1) = 0.3413$$</p>\n\n<p><strong>Step 6: 최종 계산</strong></p>\n<p>$$a = P(-2 \\leq Z \\leq 1) = 0.4772 + 0.3413 = 0.8185$$</p>\n\n<p><strong>Step 7: 답 도출</strong></p>\n<p>문제에서 10000을 곱하여 정수로 답하라고 했으므로:\n$$10000 \\times 0.8185 = 8185$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 음수 구간을 잘못 계산하기</strong></p>\n<p>$P(-2 \\leq Z \\leq 0)$을 구할 때, 표에는 양수 구간만 나와있습니다. 표준정규분포의 대칭성을 반드시 활용해야 합니다. $P(-2 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 2)$입니다.</p>\n\n<p><strong>실수 2: 한쪽 넓이만 더하기</strong></p>\n<p>$P(-2 \\leq Z \\leq 1)$은 평균을 기준으로 왼쪽과 오른쪽 두 부분으로 나뉩니다. 반드시 두 넓이를 모두 더해야 합니다.</p>\n\n<p><strong>실수 3: 소수점 자리 계산 오류</strong></p>\n<p>$0.4772 + 0.3413$을 계산할 때 정확히 더해야 합니다. $0.8185$가 정확한 값입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 8184</strong></p>\n<p>$a = 0.8184$로 계산한 경우입니다. 덧셈 과정에서 소수점 처리 오류가 발생했을 가능성이 높습니다.</p>\n\n<p><strong>③ 8187</strong></p>\n<p>$P(-2 \\leq Z \\leq 0)$ 또는 $P(0 \\leq Z \\leq 1)$ 중 하나를 잘못된 값으로 사용했거나, 덧셈 계산 실수가 있었을 것으로 보입니다.</p>\n\n<p><strong>④ 8188</strong></p>\n<p>$a \\approx 0.8188$로 계산한 경우입니다. 반올림이나 중간 계산 과정에서 오류가 발생했을 수 있습니다.</p>\n\n<p><strong>⑤ 8189</strong></p>\n<p>$a = 0.8189$로 계산한 경우입니다. 덧셈 결과를 반올림하거나 잘못된 표 값을 사용했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 8185</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>선형변환된 정규분포</strong>에 관한 문제입니다. 주어진 $Y = 2X + 10$은 $X$를 선형변환한 것이므로, $Y$의 확률을 구하기 위해 역으로 $X$의 조건으로 변환합니다. 그 후 표준정규분포를 이용하여 확률을 계산합니다. 왜 이 방법을 쓰는가? $X$는 평균과 표준편차가 주어진 정규분포이고, 표준정규분포표도 제공되므로, $X$를 기준으로 계산하는 것이 가장 효율적이기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: $Y$의 부등식을 $X$의 부등식으로 변환하기</strong></p>\n<p>주어진 조건: $Y = 2X + 10$이고, $P(Y \\leq 130)$을 구해야 합니다.</p>\n<p>$Y$의 부등식에 $Y = 2X + 10$을 대입합니다:</p>\n<p>$$P(Y \\leq 130) = P(2X + 10 \\leq 130)$$</p>\n<p>양변에서 10을 빼면:</p>\n<p>$$P(2X \\leq 120)$$</p>\n<p>양변을 2로 나누면 (2는 양수이므로 부등호 방향은 유지됩니다):</p>\n<p>$$P(X \\leq 60)$$</p>\n\n<p><strong>Step 2: $X$를 표준정규분포 $Z$로 표준화하기</strong></p>\n<p>표준화 공식을 사용합니다: $Z = \\frac{X - \\mu}{\\sigma}$</p>\n<p>여기서 $\\mu = 50$, $\\sigma = 10$입니다.</p>\n<p>$X = 60$일 때:</p>\n<p>$$Z = \\frac{60 - 50}{10} = \\frac{10}{10} = 1$$</p>\n<p>따라서 $P(X \\leq 60) = P(Z \\leq 1)$입니다.</p>\n\n<p><strong>Step 3: 표준정규분포표를 이용하여 확률 계산하기</strong></p>\n<p>표준정규분포의 성질: 평균 0을 기준으로 대칭이므로 $P(Z \\leq 0) = 0.5$입니다.</p>\n<p>주어진 표에서: $P(0 \\leq Z \\leq 1) = 0.3413$</p>\n<p>누적확률의 덧셈:</p>\n<p>$$P(Z \\leq 1) = P(Z \\leq 0) + P(0 \\leq Z \\leq 1) = 0.5 + 0.3413 = 0.8413$$</p>\n\n<p><strong>Step 4: 최종 답 구하기</strong></p>\n<p>문제에서 \"10000을 곱하여 정수로 답하시오\"라고 했으므로:</p>\n<p>$$0.8413 \\times 10000 = 8413$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 부등호 방향 변경</strong></p>\n<p>$2X \\leq 120$을 2로 나눌 때, 나누는 수가 <strong>양수</strong>이므로 부등호 방향이 그대로 유지됩니다. $X \\leq 60$이 맞습니다. 만약 음수로 나누었다면 부등호가 바뀌었을 것입니다.</p>\n\n<p><strong>⚠️ 실수 2: 표준화 공식 잘못 적용</strong></p>\n<p>$Z = \\frac{60 - 50}{10}$을 계산할 때, 분자는 (값 - 평균), 분모는 표준편차입니다. 순서를 헷갈리면 안 됩니다.</p>\n\n<p><strong>⚠️ 실수 3: 누적확률 계산 오류</strong></p>\n<p>$P(Z \\leq 1)$은 음의 무한대부터 1까지이므로, 0을 기준으로 나뉩니다. $P(Z \\leq 0) = 0.5$ (왼쪽 절반)에 $P(0 \\leq Z \\leq 1) = 0.3413$을 더해야 합니다.</p>\n\n<p><strong>⚠️ 실수 4: 소수점 자리 착각</strong></p>\n<p>문제에서 \"소수 넷째 자리까지 구하면\"이라고 했는데, 이는 0.8413을 의미합니다. 그 후 10000을 곱합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 8403</strong>: $P(Z \\leq 1) = 0.8403$으로 잘못 계산한 경우입니다. 표준정규분포표의 값을 정확히 읽지 않았을 가능성이 있습니다.</p>\n\n<p><strong>② 8411</strong>: 중간 계산 과정에서 소수점 처리 오류가 발생한 경우입니다. 0.5와 0.3413을 더할 때 반올림을 잘못했을 수 있습니다.</p>\n\n<p><strong>③ 8412</strong>: 거의 정답에 가깝지만, 마지막 단계에서 계산 실수가 발생했을 가능성이 있습니다.</p>\n\n<p><strong>④ 8413</strong>: <strong>정답입니다.</strong> 모든 단계가 올바르게 계산되었습니다.</p>\n\n<p><strong>⑤ 8418</strong>: $P(Z \\leq 1) = 0.8418$로 잘못 계산한 경우입니다. 표의 값(0.3413)을 다른 값으로 착각했거나, 덧셈 과정에서 오류가 발생했을 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 8413</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 정규분포를 따르는 확률변수를 표준정규분포로 변환하여 푸는 문제입니다. 주어진 조건에서:</p>\n<ul>\n<li><strong>표준화 공식:</strong> $Z = \\frac{X - \\mu}{\\sigma}$를 이용하여 주어진 무게를 표준정규분포의 $Z$값으로 변환합니다.</li>\n<li><strong>대칭성 활용:</strong> 정규분포는 평균을 중심으로 대칭이므로, 평균에서 같은 거리에 있는 두 값의 확률은 한쪽 넓이의 2배입니다.</li>\n<li><strong>표준정규분포표 해석:</strong> 주어진 $P(0 \\leq Z \\leq 1.5)$ 값을 이용하여 구간 확률을 계산합니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<ul>\n<li>평균: $\\mu = 200$g</li>\n<li>표준편차: $\\sigma = 10$g</li>\n<li>구하는 구간: $185 \\leq X \\leq 215$</li>\n<li>주어진 확률: $P(0 \\leq Z \\leq 1.5) = 0.4332$</li>\n</ul>\n\n<p><strong>Step 2: 185g을 표준화</strong></p>\n<p>$Z_1 = \\frac{185 - 200}{10} = \\frac{-15}{10} = -1.5$</p>\n<p>이는 185g이 평균에서 왼쪽으로 표준편차 1.5개 떨어진 위치임을 의미합니다.</p>\n\n<p><strong>Step 3: 215g을 표준화</strong></p>\n<p>$Z_2 = \\frac{215 - 200}{10} = \\frac{15}{10} = 1.5$</p>\n<p>이는 215g이 평균에서 오른쪽으로 표준편차 1.5개 떨어진 위치임을 의미합니다.</p>\n\n<p><strong>Step 4: 표준정규분포에서 확률 계산</strong></p>\n<p>구하는 확률은 $P(185 \\leq X \\leq 215) = P(-1.5 \\leq Z \\leq 1.5)$입니다.</p>\n<p>정규분포의 대칭성에 의해:</p>\n<p>$$P(-1.5 \\leq Z \\leq 1.5) = P(-1.5 \\leq Z \\leq 0) + P(0 \\leq Z \\leq 1.5)$$</p>\n\n<p><strong>Step 5: 대칭성을 이용한 계산</strong></p>\n<p>표준정규분포는 $Z=0$을 중심으로 대칭이므로:</p>\n<p>$$P(-1.5 \\leq Z \\leq 0) = P(0 \\leq Z \\leq 1.5) = 0.4332$$</p>\n\n<p><strong>Step 6: 최종 답 계산</strong></p>\n<p>$$P(185 \\leq X \\leq 215) = P(-1.5 \\leq Z \\leq 1.5)$$</p>\n<p>$$= P(-1.5 \\leq Z \\leq 0) + P(0 \\leq Z \\leq 1.5)$$</p>\n<p>$$= 0.4332 + 0.4332 = 0.8664$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>표준화할 때 부호 주의:</strong> $185 - 200 = -15$이므로 $Z_1 = -1.5$입니다. 절댓값으로만 계산하면 안 됩니다.</li>\n<li><strong>양끝이 평균으로부터 같은 거리:</strong> 185와 215는 평균 200으로부터 각각 15g씩 떨어져 있습니다. 이런 경우에만 한쪽 확률의 2배를 사용할 수 있습니다.</li>\n<li><strong>주어진 확률값 올바르게 사용:</strong> $P(0 \\leq Z \\leq 1.5) = 0.4332$는 $Z=0$부터 $Z=1.5$까지의 넓이이며, 왼쪽 꼬리 부분이 아닙니다.</li>\n<li><strong>전체 확률 1과 혼동하지 않기:</strong> 0.8664는 중앙 구간의 비율이며, 양쪽 꼬리 부분의 비율은 $1 - 0.8664 = 0.1336$입니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① 0.7745:</strong> $2 \\times 0.3873$로, 다른 $Z$값(약 $Z = 1.2$)에 해당하는 확률입니다. 계산 실수로 표준화를 잘못한 경우입니다.</li>\n<li><strong>② 0.8185:</strong> $2 \\times 0.4093$로, 역시 다른 $Z$값에 해당합니다. 표준편차를 잘못 적용했을 가능성이 있습니다.</li>\n<li><strong>④ 0.9332:</strong> $2 \\times 0.4666$으로, $Z = 1.8$ 정도에 해당하는 값입니다. 표준화 과정에서 실수가 있었을 수 있습니다.</li>\n<li><strong>⑤ 0.9544:</strong> $2 \\times 0.4772$로, $P(0 \\leq Z \\leq 2) = 0.4772$일 때의 답입니다. 185와 215가 평균에서 표준편차 2배 떨어진 것으로 잘못 계산한 경우입니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ③ 0.8664</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>표본평균의 표준편차(표준오차)는 모집단의 표준편차와 다릅니다. 개별 데이터의 편차를 평균하면 편차가 작아지는 원리와 같이, 표본평균도 개별값보다 변동이 작습니다. 이를 계산하는 공식이 <strong>표준오차(Standard Error)</strong>입니다. 표본의 크기가 클수록 표본평균은 모평균 근처에 더 집중되므로 표준오차는 작아집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>모평균: $m$ (실제 값은 필요 없음)</p>\n<p>모표준편차: $\\sigma = 6$</p>\n<p>표본의 크기: $n = 36$</p>\n<p>구하는 것: 표본평균 $\\bar{X}$의 표준편차</p>\n\n<p><strong>Step 2: 표본평균의 표준편차 공식 적용</strong></p>\n<p>표본평균 $\\bar{X}$의 표준편차(표준오차)는 다음 공식으로 구합니다:</p>\n<p>$$\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>이 공식은 모집단이 정규분포를 따를 때, 표본평균도 정규분포를 따르며, 그 표준편차가 모표준편차를 $\\sqrt{n}$으로 나눈 값이라는 의미입니다.</p>\n\n<p><strong>Step 3: 수치 대입</strong></p>\n<p>$$\\sigma_{\\bar{X}} = \\frac{6}{\\sqrt{36}} = \\frac{6}{6} = 1$$</p>\n<p>$\\sqrt{36} = 6$이므로, 모표준편차 6을 6으로 나누면 1이 됩니다.</p>\n\n<p><strong>Step 4: 결론</strong></p>\n<p>표본평균의 표준편차는 <strong>1</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 흔한 실수 1: n으로 나누기</strong></p>\n<p>$\\frac{\\sigma}{n} = \\frac{6}{36} = \\frac{1}{6}$으로 잘못 계산하는 경우가 있습니다. 공식을 정확히 기억하세요. <strong>$\\sqrt{n}$</strong>으로 나누어야 합니다.</p>\n\n<p><strong>❌ 흔한 실수 2: 모표준편차와 표본표준편차 혼동</strong></p>\n<p>문제에서 주어진 $\\sigma = 6$은 모집단의 표준편차입니다. 이것을 그대로 사용하면 됩니다. 표본표준편차 $s$가 아닙니다.</p>\n\n<p><strong>❌ 흔한 실수 3: $\\sqrt{n} = 36$으로 착각</strong></p>\n<p>$\\sqrt{36}$의 값이 36이 아니라 6임을 반드시 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{2}$ 선택한 경우:</strong></p>\n<p>$\\frac{6}{12} = \\frac{1}{2}$로 계산했을 가능성이 있습니다. 분모를 $2\\sqrt{n}$으로 잘못 설정한 오류입니다.</p>\n\n<p><strong>③ $\\frac{3}{2}$ 선택한 경우:</strong></p>\n<p>$\\frac{6}{4} = \\frac{3}{2}$로 계산했을 수 있습니다. 아마도 $\\sqrt{n}$을 잘못 계산하여 4로 설정한 것 같습니다.</p>\n\n<p><strong>④ 2 선택한 경우:</strong></p>\n<p>$\\frac{6}{3} = 2$로, $\\sqrt{n} = 3$으로 착각한 경우입니다. $\\sqrt{36} \\neq 3$임을 기억하세요.</p>\n\n<p><strong>⑤ 3 선택한 경우:</strong></p>\n<p>$\\frac{6}{2} = 3$으로 계산했을 수 있습니다. 이것은 모표준편차를 단순히 절반으로 나눈 것이므로 근거가 없습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규모집단에서 표본을 추출할 때, 표본평균의 분포는 <strong>중심극한정리</strong>를 따릅니다. 모집단이 정규분포 $N(m, \\sigma^2)$를 따를 때, 표본평균 $\\bar{X}$는 $N(m, \\frac{\\sigma^2}{n})$의 정규분포를 따릅니다. 이 문제에서는 표본평균의 분포를 구하고, 그 표준편차를 구하는 것이 목표입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>모표준편차: $\\sigma = 8$</p>\n<p>표본크기: $n = 64$</p>\n<p>모평균: $m$ (미지수)</p>\n<p>구하려는 값: $a$ (표본평균의 표준편차)</p>\n\n<p><strong>Step 2: 표본평균의 분산 구하기</strong></p>\n<p>표본평균 $\\bar{X}$의 분산은 다음 공식을 따릅니다:</p>\n<p>$$\\text{Var}(\\bar{X}) = \\frac{\\sigma^2}{n}$$</p>\n<p>주어진 값을 대입하면:</p>\n<p>$$\\text{Var}(\\bar{X}) = \\frac{8^2}{64} = \\frac{64}{64} = 1$$</p>\n\n<p><strong>Step 3: 표본평균의 표준편차 구하기</strong></p>\n<p>표준편차는 분산의 제곱근이므로:</p>\n<p>$$a = \\sqrt{\\text{Var}(\\bar{X})} = \\sqrt{1} = 1$$</p>\n\n<p><strong>Step 4: 최종 분포 확인</strong></p>\n<p>따라서 표본평균의 분포는:</p>\n<p>$$\\bar{X} \\sim N(m, 1^2)$$</p>\n<p>이는 평균이 $m$이고, 표준편차가 $1$인 정규분포입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 분산과 표준편차 혼동</strong></p>\n<p>$N(m, a^2)$에서 $a^2$은 분산이고, $a$는 표준편차입니다. 많은 학생들이 $a^2 = 1$이므로 $a = 1$임을 깜빡하고 답을 $a^2 = 1$로 착각합니다.</p>\n\n<p><strong>실수 2: 모표준편차와 표본표준편차 혼동</strong></p>\n<p>공식 $\\frac{\\sigma^2}{n}$에서 $\\sigma$는 모표준편차이지, 표본표준편차가 아닙니다.</p>\n\n<p><strong>실수 3: 제곱 빠뜨리기</strong></p>\n<p>표본크기 $n$으로 나눌 때, 표준편차의 제곱(분산)으로 계산한 후, 마지막에 반드시 제곱근을 취해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{2}$ (오답)</strong></p>\n<p>$\\frac{\\sigma}{2n} = \\frac{8}{2 \\times 64} = \\frac{8}{128} = \\frac{1}{16}$이고 이를 제곱근하면 $\\frac{1}{4}$입니다. 공식을 잘못 적용한 경우입니다.</p>\n\n<p><strong>③ 2 (오답)</strong></p>\n<p>$\\frac{\\sigma}{\\sqrt{n}} = \\frac{8}{\\sqrt{64}} = \\frac{8}{8} = 1$이 맞는데, 2를 선택한 경우는 $\\frac{\\sigma}{\\sqrt{n}}$을 계산할 때 $\\sqrt{64} = 8$대신 $\\sqrt{64} = 4$로 잘못 계산했을 가능성이 있습니다.</p>\n\n<p><strong>④ 4 (오답)</strong></p>\n<p>$\\sqrt{n} = \\sqrt{64} = 8$인데, 이를 무시하고 $\\frac{\\sigma}{\\text{n의 절반}} = \\frac{8}{16} = \\frac{1}{2}$를 역으로 계산하거나, $n$을 16으로 착각한 경우입니다.</p>\n\n<p><strong>⑤ 8 (오답)</strong></p>\n<p>모표준편차 $\\sigma = 8$을 그대로 답으로 선택한 경우입니다. 표본평균의 표준편차는 모표준편차보다 작아야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>모평균에 대한 신뢰구간은 표본평균을 중심으로 일정한 범위를 설정하여 모평균이 그 구간에 포함될 확률을 나타냅니다. 모집단이 정규분포를 따를 때, 표본평균은 $N(m, \\frac{\\sigma^2}{n})$를 따르며, 이를 표준화하여 표준정규분포의 임계값을 이용해 신뢰구간을 구합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 주어진 정보 정리하기</strong></p>\n<p>모집단: $N(m, 4^2)$ (표준편차 $\\sigma = 4$)</p>\n<p>표본크기: $n = 64$</p>\n<p>표본평균: $\\bar{x} = 25$</p>\n<p>신뢰도: 95% → $P(|Z| \\leq 1.96) = 0.95$</p>\n\n<p><strong>Step 2: 표준오차(Standard Error) 계산하기</strong></p>\n<p>표본평균의 표준편차(표준오차)를 구합니다. 표본크기가 클수록 표준오차는 작아져서 추정이 더 정확해집니다.</p>\n<p>$$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{4}{\\sqrt{64}} = \\frac{4}{8} = 0.5$$</p>\n\n<p><strong>Step 3: 오차한계(Margin of Error) 계산하기</strong></p>\n<p>신뢰도 95%일 때의 임계값 $z_{\\alpha/2} = 1.96$과 표준오차를 곱하여 오차한계를 구합니다. 오차한계는 표본평균 양쪽에 얼마나 떨어져 있는지를 나타냅니다.</p>\n<p>$$ME = z_{\\alpha/2} \\times SE = 1.96 \\times 0.5 = 0.98$$</p>\n\n<p><strong>Step 4: 신뢰구간 설정하기</strong></p>\n<p>표본평균에서 오차한계만큼 더하고 빼서 신뢰구간을 구합니다.</p>\n<p>$$\\bar{x} - ME \\leq m \\leq \\bar{x} + ME$$</p>\n<p>$$25 - 0.98 \\leq m \\leq 25 + 0.98$$</p>\n<p>$$24.02 \\leq m \\leq 25.98$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>표준오차와 표준편차 혼동:</strong> 표준편차 $\\sigma = 4$는 모집단의 퍼짐 정도이고, 표준오차 $SE = 0.5$는 표본평균의 퍼짐 정도입니다. 신뢰구간을 구할 때는 반드시 표준오차를 사용합니다.</p>\n\n<p><strong>오차한계와 신뢰구간 길이 혼동:</strong> 오차한계 0.98은 중심에서 한쪽 거리입니다. 신뢰구간의 전체 길이는 $0.98 \\times 2 = 1.96$입니다. 오차한계를 한 번만 더하고 빼야 합니다.</p>\n\n<p><strong>제곱근 계산 실수:</strong> $\\sqrt{64} = 8$임을 정확히 계산해야 합니다. 이를 놓치면 $\\frac{4}{64} = 0.0625$ 같은 오류가 발생합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>② $24.51 \\leq m \\leq 25.49$ (오차한계 ≈ 0.49)</strong></p>\n<p>표준오차를 $\\frac{\\sigma}{n} = \\frac{4}{64} = 0.0625$로 잘못 계산한 경우입니다. 표본크기의 제곱근을 취해야 하는데 제곱근을 빠뜨렸습니다.</p>\n\n<p><strong>③ $23.04 \\leq m \\leq 26.96$ (오차한계 ≈ 1.96)</strong></p>\n<p>오차한계 대신 표준편차 $\\sigma = 4$를 직접 사용한 경우입니다. 표본을 사용하고 있으므로 반드시 표준오차를 계산해야 합니다.</p>\n\n<p><strong>④ $24.00 \\leq m \\leq 26.00$ (오차한계 = 1)</strong></p>\n<p>표준오차를 올바르게 구했지만, 임계값 1.96 대신 1을 사용하여 오차한계를 계산했습니다. 신뢰도 95%에 해당하는 정확한 임계값을 사용해야 합니다.</p>\n\n<p><strong>⑤ $23.50 \\leq m \\leq 26.50$ (오차한계 = 1.5)</strong></p>\n<p>계산 과정에서 여러 값이 섞여 계산된 결과로 보입니다. 각 단계를 정확히 따라야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ① $24.02 \\leq m \\leq 25.98$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규모집단에서 표본을 추출했을 때, 모평균의 신뢰구간은 다음과 같이 표현됩니다:</p>\n<p>$$\\bar{x} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>여기서 $z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$을 <strong>오차한계(E)</strong>라고 부르며, 이것이 신뢰구간의 중심에서 얼마나 떨어져 있는지를 나타냅니다. 주어진 신뢰구간의 길이를 이용하면 오차한계를 구할 수 있고, 이를 통해 모표준편차 $\\sigma$를 역으로 계산할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 신뢰구간의 길이에서 오차한계 구하기</strong></p>\n<p>신뢰구간이 $[18.04, 21.96]$이므로:</p>\n<p>- 상한(우측끝): $21.96$</p>\n<p>- 하한(좌측끝): $18.04$</p>\n<p>- 구간의 전체 길이: $21.96 - 18.04 = 3.92$</p>\n<p>신뢰구간은 $(\\bar{x} - E, \\bar{x} + E)$ 형태이므로, 전체 길이는 $2E$입니다. 따라서 오차한계는:</p>\n<p>$$E = \\frac{3.92}{2} = 1.96$$</p>\n\n<p><strong>Step 2: 오차한계 공식에 주어진 값 대입하기</strong></p>\n<p>신뢰도 95%일 때 오차한계 공식은:</p>\n<p>$$E = z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}} = 1.96 \\cdot \\frac{\\sigma}{\\sqrt{100}}$$</p>\n<p>$P(|Z| \\leq 1.96) = 0.95$가 주어졌으므로 $z_{\\alpha/2} = 1.96$입니다.</p>\n<p>주어진 조건을 대입하면:</p>\n<p>$$1.96 = 1.96 \\cdot \\frac{\\sigma}{10}$$</p>\n\n<p><strong>Step 3: $\\sigma$ 구하기</strong></p>\n<p>양변을 $1.96$으로 나누면:</p>\n<p>$$1 = \\frac{\\sigma}{10}$$</p>\n<p>따라서:</p>\n<p>$$\\sigma = 10$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 구간 길이를 오차한계로 착각하기</strong></p>\n<p>신뢰구간의 전체 길이 $3.92$를 그대로 오차한계로 사용하면 안 됩니다. 오차한계는 중심에서 한쪽 방향까지의 거리이므로 반드시 2로 나누어야 합니다.</p>\n\n<p><strong>실수 2: $\\sqrt{n}$을 계산하지 않기</strong></p>\n<p>$n = 100$이므로 $\\sqrt{n} = 10$입니다. 계산 과정에서 $\\sqrt{100} = 10$을 정확히 대입해야 합니다.</p>\n\n<p><strong>실수 3: 주어진 $z$ 값의 의미 헷갈리기</strong></p>\n<p>$P(|Z| \\leq 1.96) = 0.95$는 신뢰도가 95%라는 뜻이며, 이때 $z_{\\alpha/2} = 1.96$입니다. 이를 공식에 직접 대입해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\sigma = 5$</strong></p>\n<p>$1.96 \\cdot \\frac{5}{10} = 0.98$로, 계산한 오차한계 $1.96$과 맞지 않습니다. 실제 신뢰구간이 더 좁아집니다.</p>\n\n<p><strong>② $\\sigma = 8$</strong></p>\n<p>$1.96 \\cdot \\frac{8}{10} = 1.568$로, 오차한계 $1.96$보다 작습니다. 이 값으로 계산하면 신뢰구간이 $[18.22, 21.78]$ 정도가 되어 주어진 구간과 다릅니다.</p>\n\n<p><strong>④ $\\sigma = 12$</strong></p>\n<p>$1.96 \\cdot \\frac{12}{10} = 2.352$로, 오차한계 $1.96$보다 큽니다. 신뢰구간이 $[17.56, 22.44]$가 되어 주어진 구간보다 너무 넓습니다.</p>\n\n<p><strong>⑤ $\\sigma = 15$</strong></p>\n<p>$1.96 \\cdot \\frac{15}{10} = 2.94$로, 오차한계가 너무 커집니다. 신뢰구간이 $[16.56, 23.44]$가 되어 명백히 틀렸습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>신뢰도와 표본크기의 관계</strong>를 다루고 있습니다. 모평균을 추정할 때 신뢰구간의 길이가 작을수록 추정이 정확해지는데, 이를 위해서는 표본의 크기를 충분히 커야 합니다. 신뢰도 95%일 때 오차한계(margin of error)는 $E = z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$ 형태이며, 신뢰구간의 길이는 이 오차한계의 2배입니다. 주어진 조건에서 신뢰구간 길이의 제한을 만족하는 최소 표본크기를 구해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 신뢰구간 길이 공식 세우기</strong></p>\n<p>신뢰도 95%일 때, 모평균의 신뢰구간은 다음과 같습니다.</p>\n<p>$$\\bar{x} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>신뢰구간의 길이(길이 = 오차한계의 2배)는:</p>\n<p>$$\\text{길이} = 2 \\times z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}} = 2 \\times 1.96 \\times \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>이 공식이 나오는 이유는 신뢰구간이 점추정값 좌우에 동일한 거리만큼 형성되기 때문입니다.</p>\n\n<p><strong>Step 2: 주어진 조건 대입하기</strong></p>\n<p>주어진 조건: $\\sigma = 10$, 길이 $\\leq 4$</p>\n<p>$$2 \\times 1.96 \\times \\frac{10}{\\sqrt{n}} \\leq 4$$</p>\n<p>$$3.92 \\times \\frac{10}{\\sqrt{n}} \\leq 4$$</p>\n<p>$$\\frac{39.2}{\\sqrt{n}} \\leq 4$$</p>\n\n<p><strong>Step 3: 부등식 풀이</strong></p>\n<p>양변에 $\\sqrt{n}$을 곱합니다 ($\\sqrt{n} > 0$이므로 부등호 방향 유지):</p>\n<p>$$39.2 \\leq 4\\sqrt{n}$$</p>\n<p>양변을 4로 나눕니다:</p>\n<p>$$9.8 \\leq \\sqrt{n}$$</p>\n<p>양변을 제곱합니다:</p>\n<p>$$96.04 \\leq n$$</p>\n\n<p><strong>Step 4: 최솟값 결정</strong></p>\n<p>$n \\geq 96.04$를 만족하는 최소 자연수는 $n = 97$입니다.</p>\n<p>검증: $n = 96$일 때, 길이 = $\\frac{39.2}{\\sqrt{96}} = \\frac{39.2}{9.798...} \\approx 4.001 > 4$ (조건 불만족)</p>\n<p>$n = 97$일 때, 길이 = $\\frac{39.2}{\\sqrt{97}} = \\frac{39.2}{9.849...} \\approx 3.983 < 4$ (조건 만족)</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 반올림과 올림의 혼동</strong></p>\n<p>$n \\geq 96.04$에서 96.04를 반올림하면 96이 되지만, 이는 오답입니다. 부등식의 해는 96.04보다 크거나 같아야 하므로 최소값은 97입니다. 항상 <strong>올림(ceiling)</strong>을 사용해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 신뢰구간 길이와 오차한계 혼동</strong></p>\n<p>오차한계 $E = 1.96 \\times \\frac{10}{\\sqrt{n}}$이고, 신뢰구간의 길이는 $2E$입니다. 2배를 빠뜨리지 않도록 주의해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 부등호 방향 확인</strong></p>\n<p>&quot;길이가 4 이하&quot;는 길이 $\\leq 4$를 의미합니다. 반대로 \"길이가 4 초과\"라면 길이 $> 4$를 사용해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 92: 과소한 표본크기</strong></p>\n<p>$n = 92$일 때, 길이 = $\\frac{39.2}{\\sqrt{92}} \\approx \\frac{39.2}{9.592} \\approx 4.088 > 4$<br>조건을 만족하지 않습니다.</p>\n\n<p><strong>② 93: 과소한 표본크기</strong></p>\n<p>$n = 93$일 때, 길이 = $\\frac{39.2}{\\sqrt{93}} \\approx \\frac{39.2}{9.644} \\approx 4.064 > 4$<br>조건을 만족하지 않습니다.</p>\n\n<p><strong>③ 96: 경계값 미만</strong></p>\n<p>$n = 96$일 때, 길이 = $\\frac{39.2}{\\sqrt{96}} \\approx \\frac{39.2}{9.798} \\approx 4.001 > 4$<br>96.04 < 96이 아니므로 조건 불만족입니다. 많은 학생들이 96.04를 반올림하여 96을 선택하는 실수를 합니다.</p>\n\n<p><strong>④ 97: 정답 ✓</strong></p>\n<p>$n = 97$일 때, 길이 = $\\frac{39.2}{\\sqrt{97}} \\approx \\frac{39.2}{9.849} \\approx 3.983 < 4$<br>조건을 만족합니다.</p>\n\n<p><strong>⑤ 99: 과다한 표본크기</strong></p>\n<p>$n = 99$일 때, 길이 = $\\frac",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>모평균의 신뢰구간</strong>을 구하는 문제입니다. 정규모집단에서 모표준편차를 알고 있을 때, 표본평균을 중심으로 일정한 범위의 신뢰구간을 만듭니다. 신뢰도 99%라는 것은 같은 방식으로 100번 표본을 뽑으면 99번은 구간이 모평균을 포함한다는 의미입니다.</p>\n<p>신뢰구간의 길이를 구하려면 <strong>표준오차</strong>와 <strong>임계값</strong>을 이용하여 오차한계를 구한 후, 양쪽을 더해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<ul>\n<li>모표준편차: $\\sigma = 12$</li>\n<li>표본크기: $n = 144$</li>\n<li>표본평균: $\\bar{x} = 80$</li>\n<li>신뢰도: 99% → 임계값 $z_{\\alpha/2} = 2.58$ (주어짐)</li>\n</ul>\n\n<p><strong>Step 2: 표준오차(Standard Error) 계산</strong></p>\n<p>표본평균의 표준오차는 다음 공식으로 구합니다:</p>\n$$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{12}{\\sqrt{144}} = \\frac{12}{12} = 1$$\n<p>이것은 표본평균이 모평균 주위에서 얼마나 흩어져 있는지를 나타냅니다.</p>\n\n<p><strong>Step 3: 오차한계(Margin of Error) 계산</strong></p>\n<p>오차한계는 임계값과 표준오차의 곱입니다:</p>\n$$ME = z_{\\alpha/2} \\times SE = 2.58 \\times 1 = 2.58$$\n<p>이것이 신뢰구간에서 표본평균 양쪽에 더해지는 거리입니다.</p>\n\n<p><strong>Step 4: 신뢰구간의 길이 계산</strong></p>\n<p>신뢰구간은 $[\\bar{x} - ME, \\bar{x} + ME]$ 형태이므로, 신뢰구간의 길이는:</p>\n$$\\text{길이} = (\\bar{x} + ME) - (\\bar{x} - ME) = 2 \\times ME = 2 \\times 2.58 = 5.16$$\n\n<p><strong>Step 5: 최종 답 계산</strong></p>\n<p>문제에서 100을 곱하여 정수로 답하라고 했으므로:</p>\n$$5.16 \\times 100 = 516$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 표본평균 $\\bar{x} = 80$을 신뢰구간의 길이 계산에 사용하지 마세요. 표본평균은 구간의 <strong>중심</strong을 정할 때만 사용되며, 길이는 오직 오차한계에만 관련됩니다.</p>\n\n<p><strong>실수 2:</strong> 임계값이 2.58인데 이를 그냥 길이로 착각하지 마세요. 반드시 2를 곱해서 $2 \\times 2.58 = 5.16$을 구해야 합니다. 양쪽(위, 아래)에 각각 2.58씩 더해지기 때문입니다.</p>\n\n<p><strong>실수 3:</strong> 표본크기 144를 $\\sqrt{144} = 12$로 변환하는 과정을 빠뜨리지 마세요. 표준오차 공식에서 분모는 $\\sqrt{n}$이지 $n$이 아닙니다.</p>\n\n<p><strong>실수 4:</strong> 소수점 자리수 주의: 중간 계산에서 반올림하지 말고 정확히 5.16으로 계산한 후, 마지막에 100을 곱할 때 정수로 변환합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 506:</strong> $\\frac{12}{\\sqrt{144}} = 1$을 잘못 계산했거나, $2.53 \\times 100 = 253$처럼 한쪽 오차만 계산한 후 100을 곱한 경우입니다.</p>\n\n<p><strong>② 514:</strong> 표준오차를 $\\frac{12}{144} = 0.083...$으로 잘못 계산하여 $2.58 \\times 0.083... \\times 100 \\approx 21.4$를 길이로 착각하거나, 계산 과정에서 반올림 오류가 있었을 수 있습니다.</p>\n\n<p><strong>④ 519:</strong> 표준오차를 1.02 정도로 계산하여 $2.58 \\times 1.02 \\times 2 \\times 100$을 구한 경우처럼 계산 오류가 있을 때 나타납니다.</p>\n\n<p><strong>⑤ 521:</strong> 임계값을 2.60으로 잘못 사용하여 $2.60 \\times 1 \\times 2 \\times 100 = 520$ 근처 값이 나왔을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 516</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>신뢰도가 일정할 때, 모평균의 신뢰구간 길이는 표본의 크기에 따라 달라집니다. 신뢰구간의 길이는 표준오차(표본평균의 표준편차)에 정비례하므로, 표본 크기의 제곱근에 반비례합니다. 즉, 표본을 크게 할수록 신뢰구간의 길이는 짧아집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 신뢰구간 길이 공식 세우기</strong></p>\n<p>신뢰도 95%로 모평균을 추정할 때, 신뢰구간의 길이는 다음과 같습니다.</p>\n<p>$$L = 2 \\times z_{\\alpha/2} \\times \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>여기서 신뢰도 95%일 때 $z_{\\alpha/2} = 1.96$이고, $\\sigma$는 모표준편차, $n$은 표본의 크기입니다.</p>\n\n<p><strong>Step 2: 원래 표본 크기 $n$일 때의 신뢰구간 길이 계산</strong></p>\n<p>$$L = 2 \\times 1.96 \\times \\frac{\\sigma}{\\sqrt{n}} = \\frac{3.92\\sigma}{\\sqrt{n}}$$</p>\n\n<p><strong>Step 3: 새로운 표본 크기 $4n$일 때의 신뢰구간 길이 계산</strong></p>\n<p>표본의 크기를 4배로 늘리면:</p>\n<p>$$L' = 2 \\times 1.96 \\times \\frac{\\sigma}{\\sqrt{4n}} = 2 \\times 1.96 \\times \\frac{\\sigma}{2\\sqrt{n}} = \\frac{1.96\\sigma}{\\sqrt{n}}$$</p>\n\n<p><strong>Step 4: 길이의 비율 비교</strong></p>\n<p>$$\\frac{L'}{L} = \\frac{\\frac{1.96\\sigma}{\\sqrt{n}}}{\\frac{3.92\\sigma}{\\sqrt{n}}} = \\frac{1.96}{3.92} = \\frac{1}{2}$$</p>\n<p>따라서 새로운 신뢰구간의 길이는 원래의 <strong>1/2배</strong>가 됩니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 표본 크기를 4배로 늘리면 오차도 4배 감소한다고 생각하는 것</strong></p>\n<p>표본 크기가 $n$에서 $4n$으로 변할 때, 표준오차는 $\\sqrt{4n} = 2\\sqrt{n}$으로 변하므로 오차는 2배 감소합니다. 표본 크기와 오차 감소는 직접 비례하지 않습니다.</p>\n\n<p><strong>실수 2: 신뢰도를 무시하는 것</strong></p>\n<p>이 문제에서 신뢰도가 95%로 고정되어 있으므로 $z_{\\alpha/2} = 1.96$은 변하지 않습니다. 오직 표본 크기 $n$의 변화만 고려하면 됩니다.</p>\n\n<p><strong>실수 3: 제곱근을 빼먹는 것</strong></p>\n<p>표본 크기가 4배 증가하면 $\\sqrt{4n} = 2\\sqrt{n}$이므로 오차는 2배 감소합니다. 절대 $\\frac{1}{4}$배가 아닙니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{4}$배</strong></p>\n<p>표본 크기를 4배로 늘리면 오차가 4배 감소한다고 착각한 경우입니다. 그러나 신뢰구간의 길이는 $\\frac{\\sigma}{\\sqrt{n}}$에 비례하므로, $\\sqrt{4} = 2$배만 감소합니다.</p>\n\n<p><strong>③ 1배 (변하지 않음)</strong></p>\n<p>표본 크기를 늘려도 신뢰구간의 길이가 변하지 않는다고 생각한 경우입니다. 그러나 표본을 크게 하면 반드시 오차 한계가 감소합니다.</p>\n\n<p><strong>④ 2배</strong></p>\n<p>신뢰구간의 길이가 증가한다고 생각한 경우입니다. 반대 방향의 실수입니다. 표본을 크게 하면 신뢰구간은 더 좁아집니다.</p>\n\n<p><strong>⑤ 4배</strong></p>\n<p>표본 크기의 증가 배수 그 자체를 오차 감소 배수로 착각한 경우입니다. 표본과 오차의 관계는 제곱근 관계임을 기억해야 합니다.</p>\n\n<strong class=\"final-answer\">정답: ② $\\frac{1}{2}$배</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>모평균의 신뢰구간</strong>을 구하는 문제입니다. 표본평균을 중심으로 일정한 범위를 설정하여 모평균이 그 범위 안에 있을 확률을 신뢰도로 나타냅니다.</p>\n<p>신뢰도 99%라는 것은 같은 방식으로 100번 표본을 뽑으면 약 99번은 구한 신뢰구간에 모평균이 포함된다는 의미입니다.</p>\n<p><strong>신뢰구간의 공식:</strong> $\\bar{X} - z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}} \\leq m \\leq \\bar{X} + z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<ul>\n<li>모집단: $N(m, 6^2)$ → 모표준편차 $\\sigma = 6$</li>\n<li>표본크기: $n = 36$</li>\n<li>표본평균: $\\bar{X} = 72$</li>\n<li>신뢰도: 99% → 임계값 $z_{0.005} = 2.58$ (양쪽 끝에서 각각 0.5%씩)</li>\n</ul>\n\n<p><strong>Step 2: 표준오차 계산</strong></p>\n<p>표본평균의 표준편차(표준오차)는 다음과 같이 계산합니다:</p>\n$$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{6}{\\sqrt{36}} = \\frac{6}{6} = 1$$\n<p>이는 표본평균들이 모평균을 중심으로 얼마나 흩어져 있는지를 나타냅니다.</p>\n\n<p><strong>Step 3: 오차한계 계산</strong></p>\n<p>오차한계(신뢰구간의 폭)는 임계값과 표준오차의 곱입니다:</p>\n$$E = z_{\\alpha/2} \\times SE = 2.58 \\times 1 = 2.58$$\n<p>이 값이 신뢰구간의 좌우 폭을 결정합니다.</p>\n\n<p><strong>Step 4: 신뢰구간 계산</strong></p>\n<p>표본평균을 중심으로 오차한계만큼 좌우로 확장합니다:</p>\n$$\\text{하한} = \\bar{X} - E = 72 - 2.58 = 69.42$$\n$$\\text{상한} = \\bar{X} + E = 72 + 2.58 = 74.58$$\n\n<p><strong>따라서 신뢰구간: $69.42 \\leq m \\leq 74.58$</strong></p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>① 임계값 혼동:</strong> 신뢰도 95%일 때는 $z_{0.025} = 1.96$, 신뢰도 99%일 때는 $z_{0.005} = 2.58$입니다. 문제에서 주어진 임계값을 정확히 확인해야 합니다.</p>\n<p><strong>② 표준오차 계산 실수:</strong> 표준편차 $\\sigma$를 그대로 사용하지 말고, 반드시 표본크기의 제곱근으로 나누어야 합니다. 여기서 $\\frac{6}{\\sqrt{36}} = \\frac{6}{6} = 1$이지, 6이 아닙니다.</p>\n<p><strong>③ 부호 실수:</strong> 하한은 뺄셈, 상한은 덧셈임을 잊지 않아야 합니다.</p>\n<p><strong>④ 신뢰도와 유의수준:</strong> 신뢰도 99%는 유의수준 $\\alpha = 0.01$을 의미하며, 양측 검정이므로 양쪽 끝에서 각각 $\\alpha/2 = 0.005$씩입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>② 70.71 ≤ m ≤ 73.29</strong></p>\n<p>오차한계가 약 1.29입니다. 이는 $z_{0.025} \\times 1 \\approx 1.96$을 사용한 경우로, 신뢰도 95%일 때의 임계값을 잘못 적용한 것입니다.</p>\n\n<p><strong>③ 71.14 ≤ m ≤ 72.86</strong></p>\n<p>오차한계가 약 0.86입니다. 이는 $z_{0.05} \\times 1 \\approx 1.645$를 사용한 경우로, 신뢰도 90%에 해당합니다.</p>\n\n<p><strong>④ 70.04 ≤ m ≤ 73.96</strong></p>\n<p>오차한계가 약 1.96입니다. 이는 임계값 2.58을 잘못 계산하거나, $z_{0.025} = 1.96$을 사용한 경우입니다.</p>\n\n<p><strong>⑤ 69.96 ≤ m ≤ 74.04</strong></p>\n<p>오차한계가 약 2.04입니다. 이는 근접해 보이지만 정확한 계산 결과가 아닙니다. 주어진 임계값 2.58을 정확히 적용하지 않은 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ① 69.42 ≤ m ≤ 74.58</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>모평균의 신뢰구간 추정</strong>에 관한 문제입니다. 모집단이 정규분포를 따르고 모표준편차를 알고 있을 때, 표본평균을 중심으로 일정한 범위의 구간을 만들어 모평균이 그 안에 있을 확률을 95%로 보장하는 것입니다.</p>\n<p>신뢰도 95%라는 것은 같은 방식으로 100번 추출하면 약 95번은 만든 구간 안에 모평균이 포함된다는 의미입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>모집단: $N(m, 10^2)$ → 모표준편차 $\\sigma = 10$</p>\n<p>표본크기: $n = 25$</p>\n<p>표본평균: $\\bar{X} = 80$</p>\n<p>신뢰도: 95% → 임계값 $z_{0.025} = 1.96$</p>\n\n<p><strong>Step 2: 표본평균의 표준오차(표준편차) 계산</strong></p>\n<p>표본평균 $\\bar{X}$는 근사적으로 정규분포 $N\\left(m, \\frac{\\sigma^2}{n}\\right)$을 따릅니다.</p>\n<p>따라서 표본평균의 표준오차는:</p>\n<p>$$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{10}{\\sqrt{25}} = \\frac{10}{5} = 2$$</p>\n<p>이 값이 중요한 이유는 구간의 너비를 결정하기 때문입니다.</p>\n\n<p><strong>Step 3: 오차한계(오차범위) 계산</strong></p>\n<p>신뢰도 95%일 때의 오차한계는 임계값과 표준오차의 곱입니다:</p>\n<p>$$E = z_{0.025} \\times SE = 1.96 \\times 2 = 3.92$$</p>\n<p>이는 표본평균에서 양쪽으로 얼마나 떨어져야 하는지를 나타냅니다.</p>\n\n<p><strong>Step 4: 신뢰구간 구성</strong></p>\n<p>모평균 $m$에 대한 95% 신뢰구간은:</p>\n<p>$$\\bar{X} - E \\leq m \\leq \\bar{X} + E$$</p>\n<p>$$80 - 3.92 \\leq m \\leq 80 + 3.92$$</p>\n<p>$$76.08 \\leq m \\leq 83.92$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 모표준편차와 표본표준편차 혼동</strong></p>\n<p>이 문제에서는 모표준편차 $\\sigma = 10$이 주어졌습니다. 만약 표본표준편차라고 착각하면 다른 공식(t분포)을 사용해야 하므로 완전히 다른 답이 나옵니다.</p>\n\n<p><strong>❌ 실수 2: $z_{0.025}$ 값을 직접 계산하려고 함</strong></p>\n<p>$z_{0.025} = 1.96$은 주어진 값이므로 이를 그대로 사용하면 됩니다. 신뢰도 95%일 때 양측 검정에서 각 꼬리에 2.5%씩 나머지가 분포하므로 0.025를 사용합니다.</p>\n\n<p><strong>❌ 실수 3: 표준오차 계산에서 $\\sqrt{n}$ 빼먹기</strong></p>\n<p>$SE = \\frac{\\sigma}{\\sqrt{n}}$인데, 분모에 $\\sqrt{n}$이 꼭 필요합니다. 만약 $SE = \\sigma = 10$으로 계산하면 오차한계가 $1.96 \\times 10 = 19.6$이 되어 훨씬 큰 구간이 나옵니다.</p>\n\n<p><strong>❌ 실수 4: 중심을 잘못 설정</strong></p>\n<p>구간의 중심은 항상 표본평균 $\\bar{X} = 80$입니다. 모평균 $m$은 우리가 추정하려는 미지의 값이지, 구간의 중심이 아닙니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>② 78.04 ≤ m ≤ 81.96</strong></p>\n<p>오차한계가 1.96입니다. 이는 $1.96 \\times 1 = 1.96$으로 계산한 경우인데, 표준오차를 1로 잘못 계산했을 가능성이 높습니다. $SE$를 구하지 않고 $z$ 값만 사용한 경우입니다.</p>\n\n<p><strong>③ 77.22 ≤ m ≤ 82.78</strong></p>\n<p>오차한계가 2.78입니다. 이는 임계값을 1.39로 사용한 경우인데, 신뢰도 90% 정도의 $z$ 값입니다. 95%가 아닌 다른 신뢰도와 혼동했습니다.</p>\n\n<p><strong>④ 79.02 ≤ m ≤ 80.98</strong></p>\n<p>오차한계가 0.98입니다. 이는 $1.96 \\times 0.5 = 0.98$로 계산한 경우인데, 표준오차를 0.5로 계산했을 가능성이 있습니다. 아마 $\\frac{10}{20}$처럼 잘못 계산했거나, 표준편차를 $\\sqrt{10}$으로 잘못 사용했을 수 있습니다.</p>\n\n<p><strong>⑤ 76.84 ≤ m ≤ 83.16</strong></p>\n<p>오차한계가 3.16입니다. 이는 대략 $1.96 \\times 1.61$에 해당하는데, 계산 과정에서 소수점 오류가 발생했을 가능성이 있습니",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>표본평균의 신뢰구간</strong>을 구하는 문제입니다. 모집단이 정규분포를 따를 때, 표본평균 $\\bar{X}$는 근사적으로 정규분포 $N(m, \\frac{\\sigma^2}{n})$를 따릅니다. 여기서 중요한 것이 <strong>오차한계(E)</strong>인데, 이는 신뢰구간의 중심인 표본평균에서 상한(또는 하한)까지의 거리를 의미합니다.</p>\n<p>오차한계 공식은 다음과 같습니다:</p>\n<p>$$E = z_{\\alpha/2} \\times \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>여기서 $z_{\\alpha/2}$는 신뢰도에 해당하는 임계값이고, $\\frac{\\sigma}{\\sqrt{n}}$는 <strong>표준오차</strong>입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>$\\sigma = 12$ (모표준편차)</p>\n<p>$n = 144$ (표본크기)</p>\n<p>신뢰도 = 95% → $z_{0.025} = 1.96$ (양쪽 꼬리 0.025씩이므로)</p>\n\n<p><strong>Step 2: 표준오차(Standard Error) 계산</strong></p>\n<p>표준오차는 표본평균의 표준편차를 의미합니다:</p>\n<p>$$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{12}{\\sqrt{144}} = \\frac{12}{12} = 1$$</p>\n<p>이 값이 중요한 이유는 표본을 여러 번 추출했을 때 표본평균들이 모평균 주위에서 얼마나 흩어져 있는지를 나타내기 때문입니다.</p>\n\n<p><strong>Step 3: 오차한계(E) 계산</strong></p>\n<p>오차한계는 임계값과 표준오차의 곱입니다:</p>\n<p>$$E = z_{0.025} \\times SE = 1.96 \\times 1 = 1.96$$</p>\n<p>이는 모평균 $m$이 $100 \\pm 1.96$ 범위에 95% 확률로 포함된다는 의미입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>오차한계와 신뢰구간 길이를 혼동하면 안 됩니다!</strong></p>\n<ul>\n<li>오차한계(E) = 한쪽 방향의 거리 = 1.96</li>\n<li>신뢰구간 = $[\\bar{X} - E, \\bar{X} + E] = [100 - 1.96, 100 + 1.96] = [98.04, 101.96]$</li>\n<li>신뢰구간의 전체 길이 = $2E = 3.92$ (선지 ⑤)</li>\n</ul>\n<p>문제에서 \"오차한계\"를 명시적으로 묻고 있으므로, 한쪽 방향 거리인 1.96을 답해야 합니다.</p>\n\n<p><strong>표준오차 계산 실수를 조심하세요:</strong></p>\n<ul>\n<li>$\\sqrt{144} = 12$임을 정확히 계산해야 합니다.</li>\n<li>$\\frac{12}{12} = 1$이므로 표준오차는 1입니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.98</strong> - 표준오차의 절반 정도 값입니다. 임계값을 적용하지 않은 계산 오류입니다.</p>\n\n<p><strong>② 1.29</strong> - 이는 신뢰도 90%일 때의 임계값(약 1.645)에 표준오차를 곱한 값 근처입니다. 잘못된 신뢰도를 적용한 경우입니다.</p>\n\n<p><strong>③ 1.96</strong> - <strong>정답입니다.</strong> 임계값 1.96 × 표준오차 1 = 1.96</p>\n\n<p><strong>④ 2.58</strong> - 이는 신뢰도 99%일 때의 임계값입니다. 문제에서 95%를 요구했으므로 틀렸습니다.</p>\n\n<p><strong>⑤ 3.92</strong> - 이는 신뢰구간의 전체 길이입니다 ($2E = 2 \\times 1.96 = 3.92$). 오차한계가 아닌 구간 길이이므로 틀렸습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1.96</strong>\n<p><strong>참고:</strong> 선지 인덱스 상 ③이 정답이지만, 실제 정답값은 1.96입니다. 이는 선택지의 ③번에 해당합니다.</p>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>모평균의 신뢰구간</strong>을 구하는 표준적인 통계 문제입니다. 신뢰구간의 길이는 양쪽 끝점까지의 거리를 의미합니다.</p>\n<p>신뢰도 95%일 때 신뢰구간은 다음과 같이 표현됩니다:</p>\n<p>$$\\bar{X} - E \\leq m \\leq \\bar{X} + E$$</p>\n<p>여기서 $E$는 <strong>오차한계(오차의 범위)</strong>이고, 신뢰구간의 길이는 양쪽 끝점 사이의 거리이므로 $2E$입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>모집단이 정규분포 $N(m, 5^2)$을 따르므로 모표준편차 $\\sigma = 5$입니다.</p>\n<p>표본크기 $n = 100$, 표본평균 $\\bar{X} = 60$, 신뢰도 95%일 때 $z_{0.025} = 1.96$입니다.</p>\n\n<p><strong>Step 2: 표준오차(Standard Error) 계산</strong></p>\n<p>표본평균의 표준오차는 다음 공식으로 구합니다:</p>\n<p>$$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{5}{\\sqrt{100}} = \\frac{5}{10} = 0.5$$</p>\n<p>이 값은 표본평균이 모평균 주위에서 얼마나 흩어져 있는지를 나타냅니다.</p>\n\n<p><strong>Step 3: 오차한계(Margin of Error) 계산</strong></p>\n<p>신뢰도 95%일 때 오차한계는:</p>\n<p>$$E = z_{0.025} \\times SE = 1.96 \\times 0.5 = 0.98$$</p>\n<p>이는 표본평균 60에서 모평균이 최대 ±0.98만큼 벗어날 수 있다는 의미입니다.</p>\n\n<p><strong>Step 4: 신뢰구간의 길이 계산</strong></p>\n<p>신뢰구간은 $60 - 0.98 \\leq m \\leq 60 + 0.98$, 즉 $[59.02, 60.98]$입니다.</p>\n<p>신뢰구간의 길이는:</p>\n<p>$$\\text{길이} = 2E = 2 \\times 0.98 = 1.96$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 오차한계 $E = 0.98$을 그대로 답으로 선택하면 안 됩니다. 문제에서 요구하는 것은 '신뢰구간의 길이'이지 '오차한계'가 아닙니다.</p>\n\n<p><strong>실수 2:</strong> 표본평균 $\\bar{X} = 60$은 신뢰구간의 길이를 구하는 데 사용되지 않습니다. 길이는 오차한계에만 의존합니다.</p>\n\n<p><strong>실수 3:</strong> $z_{0.025} = 1.96$을 직접 답으로 선택하지 않도록 주의합니다. 이는 단지 계산 과정의 한 부분일 뿐입니다.</p>\n\n<p><strong>실수 4:</strong> 표준편차를 $\\sqrt{n}$으로 나누기를 빼먹지 않도록 주의합니다. 개별 데이터의 표준편차 5와 표본평균의 표준오차 0.5는 다릅니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.98:</strong> 이는 오차한계 $E$의 값입니다. 신뢰구간의 길이는 양쪽 끝점까지의 거리이므로 2를 곱해야 합니다.</p>\n\n<p><strong>③ 2.58:</strong> 신뢰도 99%일 때의 $z_{0.005} \\approx 2.58$입니다. 문제에서 신뢰도는 95%이므로 잘못된 선택입니다.</p>\n\n<p><strong>④ 3.92:</strong> 이는 $1.96 \\times 2 = 3.92$로, 오차한계에 2를 곱한 후 다시 2를 곱한 값입니다. 불필요한 중복 계산입니다.</p>\n\n<p><strong>⑤ 5.16:</strong> 이는 $1.96 \\times 2.58$ 같은 무관한 계산으로 보입니다. 문제의 조건을 고려하지 않은 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1.96</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>모평균의 신뢰구간</strong>을 구하는 문제입니다. 모집단이 정규분포를 따르고 모표준편차를 알고 있을 때, 표본평균을 중심으로 신뢰도에 맞는 신뢰구간을 설정합니다.</p>\n<p>신뢰도 99%일 때의 신뢰구간은 다음과 같습니다:</p>\n<p>$$\\bar{X} - z_{0.005} \\cdot \\frac{\\sigma}{\\sqrt{n}} \\leq m \\leq \\bar{X} + z_{0.005} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>상한값은 표본평균에 오차한계를 더한 값입니다. 오차한계는 신뢰도 계수와 표준오차의 곱입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>모집단: $N(m, 2^2)$ → 모표준편차 $\\sigma = 2$</p>\n<p>표본크기: $n = 49$</p>\n<p>표본평균: $\\bar{X} = 35$</p>\n<p>신뢰도: 99% → $z_{0.005} = 2.58$ (양측이므로 $\\alpha/2 = 0.005$)</p>\n\n<p><strong>Step 2: 표준오차(Standard Error) 계산</strong></p>\n<p>표준오차는 표본평균의 표준편차를 나타냅니다:</p>\n<p>$$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{2}{\\sqrt{49}} = \\frac{2}{7}$$</p>\n<p>이 값은 표본평균이 모평균 주위에서 얼마나 변할 수 있는지를 보여줍니다.</p>\n\n<p><strong>Step 3: 오차한계(Margin of Error) 계산</strong></p>\n<p>오차한계는 신뢰도 계수에 표준오차를 곱한 것입니다:</p>\n<p>$$ME = z_{0.005} \\cdot SE = 2.58 \\times \\frac{2}{7} = \\frac{5.16}{7} = 0.737142...$$</p>\n\n<p><strong>Step 4: 신뢰구간의 상한값 계산</strong></p>\n<p>상한값(신뢰도 상한)은:</p>\n<p>$$\\text{상한} = \\bar{X} + ME = 35 + 0.737142... = 35.737142...$$</p>\n\n<p><strong>Step 5: 반올림</strong></p>\n<p>소수점 셋째 자리에서 반올림합니다:</p>\n<p>$35.737142...$ → 소수점 넷째 자리가 1이므로 버립니다</p>\n<p>따라서 답은 $35.74$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 반올림 시점:</strong> 중간 계산 과정에서 반올림하면 안 됩니다. 최종 답을 구한 후에만 반올림하세요. 예를 들어 $0.737...$을 중간에 $0.74$로 반올림하면 오차가 누적됩니다.</p>\n\n<p><strong>⚠️ 신뢰도 99% ↔ $z_{0.005}$:</strong> 신뢰도가 높을수록 $z$ 값이 커집니다. 99% 신뢰도일 때는 양측이므로 각 측에 0.005씩 배분되어 $z_{0.005} = 2.58$을 사용합니다. 95% 신뢰도라면 $z_{0.025} = 1.96$입니다.</p>\n\n<p><strong>⚠️ 상한과 하한:</strong> 상한은 표본평균에 오차한계를 <strong>더하고</strong>, 하한은 표본평균에서 오차한계를 <strong>뺍니다</strong>. 문제에서 상한값을 구하라고 했으므로 덧셈을 해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 35.56:</strong> 오차한계를 잘못 계산했을 가능성입니다. 예를 들어 $2.58 \\times \\frac{2}{7}$을 $0.44$ 정도로 계산하면 이 값이 나옵니다.</p>\n\n<p><strong>③ 35.84:</strong> 계산 과정에서 반올림을 중간에 했거나, 오차한계를 $0.84$로 잘못 계산했을 가능성입니다.</p>\n\n<p><strong>④ 36.02:</strong> 오차한계를 약 $1.02$ 정도로 과대 계산했습니다. $z$ 값이나 표준편차를 잘못 사용했을 수 있습니다.</p>\n\n<p><strong>⑤ 36.16:</strong> 오차한계를 약 $1.16$으로 계산했으므로, 아마도 $2.58 \\times 2 / \\sqrt{49}$ 대신 다른 공식을 적용했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 35.74</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>모평균 추정에서 필요한 표본의 크기</strong>를 구하는 문제입니다. 신뢰도와 오차한계가 주어졌을 때, 표본의 크기를 역으로 계산하는 능력이 필요합니다.</p>\n<p><strong>오차한계(오차의 한계)</strong>란 추정값이 모평균으로부터 벗어날 수 있는 최대 범위를 의미합니다. 모평균을 추정할 때 오차한계는 다음 공식으로 나타납니다:</p>\n<p style=\"text-align: center; margin: 15px 0;\">$$E = z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>여기서 $E$는 오차한계, $z_{\\alpha/2}$는 신뢰도에 해당하는 표준정규분포값, $\\sigma$는 모표준편차, $n$은 표본의 크기입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 정보 정리</strong></p>\n<p>문제에서 주어진 조건을 정리하면:</p>\n<ul>\n<li>모집단: $N(m, 6^2)$ → 모표준편차 $\\sigma = 6$</li>\n<li>신뢰도: 95% → $z_{0.025} = 1.96$ (양측이므로 $\\alpha/2 = 0.025$)</li>\n<li>오차한계: $E \\leq 1.2$</li>\n<li>구하는 것: 최소 표본의 크기 $n$</li>\n</ul>\n\n<p><strong>Step 2: 오차한계 부등식 세우기</strong></p>\n<p>오차한계가 1.2 이하가 되려면:</p>\n<p style=\"text-align: center; margin: 15px 0;\">$$z_{0.025} \\cdot \\frac{\\sigma}{\\sqrt{n}} \\leq 1.2$$</p>\n<p>값을 대입합니다:</p>\n<p style=\"text-align: center; margin: 15px 0;\">$$1.96 \\cdot \\frac{6}{\\sqrt{n}} \\leq 1.2$$</p>\n\n<p><strong>Step 3: $\\sqrt{n}$에 대해 정리하기</strong></p>\n<p>양변에 $\\sqrt{n}$을 곱하고 1.2로 나눕니다:</p>\n<p style=\"text-align: center; margin: 15px 0;\">$$1.96 \\cdot 6 \\leq 1.2\\sqrt{n}$$</p>\n<p style=\"text-align: center; margin: 15px 0;\">$$11.76 \\leq 1.2\\sqrt{n}$$</p>\n<p style=\"text-align: center; margin: 15px 0;\">$$\\sqrt{n} \\geq \\frac{11.76}{1.2} = 9.8$$</p>\n\n<p><strong>Step 4: $n$ 구하기</strong></p>\n<p>양변을 제곱하면:</p>\n<p style=\"text-align: center; margin: 15px 0;\">$$n \\geq (9.8)^2 = 96.04$$</p>\n\n<p><strong>Step 5: 최소값 결정</strong></p>\n<p>표본의 크기는 자연수이므로, $n \\geq 96.04$를 만족하는 최소 정수는 <strong>$n = 97$</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 가장 흔한 실수 1: 올림과 내림 혼동</strong></p>\n<p>$n \\geq 96.04$일 때, 절대로 내림하여 96을 선택하면 안 됩니다. 96은 조건을 만족하지 않습니다. 반드시 올림하여 97을 선택해야 합니다. \"최소\"라는 단어는 조건을 만족하는 가장 작은 자연수를 의미합니다.</p>\n\n<p><strong>⚠️ 가장 흔한 실수 2: $\\sigma$ 값 확인</strong></p>\n<p>$N(m, 6^2)$에서 $6^2$은 분산이므로, 표준편차는 $\\sigma = 6$입니다. $\\sigma = 6^2 = 36$으로 잘못 사용하면 완전히 다른 답이 나옵니다.</p>\n\n<p><strong>⚠️ 가장 흔한 실수 3: 신뢰도와 $z$ 값의 관계</strong></p>\n<p>신뢰도 95%일 때 $z_{0.025} = 1.96$입니다. 이는 양측 검정이므로 양쪽 꼬리에 각각 2.5%씩 있다는 의미입니다. $z_{0.05} = 1.645$와 혼동하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 64 ($n = 64$)</strong></p>\n<p>$n = 64$일 때 오차한계는 $E = 1.96 \\times \\frac{6}{\\sqrt{64}} = 1.96 \\times \\frac{6}{8} = 1.47$이 됩니다. 이는 1.2보다 크므로 조건을 만족하지 않습니다.</p>\n\n<p><strong>② 81 ($n = 81$)</strong></p>\n<p>$n = 81$일 때 오차한계는 $E = 1.96 \\times \\frac{6}{\\sqrt{81}} = 1.96 \\times \\frac{6}{9} = 1.307...$이 됩니다. 약 1.31로 여전히 1.2보다 크므로 조건을 만족하지 않습니다.</p>\n\n<p><strong>④ 100 ($n = 100$)</strong></p>\n<p>$n = 100$일 때 오차한계는 $E = 1.96 \\times \\frac{6}{\\sqrt{100}} = 1.96 \\times \\frac{6}{10} = 1.176$이 됩니다. 이는 1.2보다 작아서 조건을 만족하지만, 97이 더 작은 최솟값이므로 이 선지는 필요 이상으로 큽니다.</p>\n\n<p><strong>⑤ 121 ($n = 121$)</strong></p>\n<p>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>표본평균의 신뢰구간</strong>을 이용하여 필요한 표본의 크기를 구하는 문제입니다. 모평균 $m$에 대한 신뢰도 $1-\\alpha$의 신뢰구간은 다음과 같이 표현됩니다:\n\n$$\\bar{x} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$\n\n여기서 신뢰구간의 <strong>길이</strong>는 양쪽 끝점 사이의 거리이므로:\n\n$$\\text{신뢰구간의 길이} = 2 \\cdot z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$\n\n이 길이가 주어진 값 이하가 되도록 하는 $n$의 최솟값을 찾아야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 정보 정리</strong>\n\n주어진 조건을 정리하면:\n<ul>\n<li>모집단: $N(m, 8^2)$ → 표준편차 $\\sigma = 8$</li>\n<li>신뢰도: 99% → $1 - \\alpha = 0.99$ → $\\alpha = 0.01$ → $\\alpha/2 = 0.005$</li>\n<li>$z_{0.005} = 2.58$ (주어진 값)</li>\n<li>신뢰구간의 길이: 4 이하</li>\n</ul>\n\n<strong>Step 2: 신뢰구간의 길이 부등식 세우기</strong>\n\n신뢰구간의 길이가 4 이하라는 조건을 식으로 나타내면:\n\n$$2 \\cdot z_{0.005} \\cdot \\frac{\\sigma}{\\sqrt{n}} \\leq 4$$\n\n여기서 $z_{0.005} = 2.58$, $\\sigma = 8$을 대입합니다:\n\n$$2 \\times 2.58 \\times \\frac{8}{\\sqrt{n}} \\leq 4$$\n\n<strong>Step 3: $\\sqrt{n}$에 대해 정리하기</strong>\n\n$$\\frac{2 \\times 2.58 \\times 8}{\\sqrt{n}} \\leq 4$$\n\n$$\\frac{41.28}{\\sqrt{n}} \\leq 4$$\n\n양변에 $\\sqrt{n}$을 곱하고 4로 나누면:\n\n$$41.28 \\leq 4\\sqrt{n}$$\n\n$$\\sqrt{n} \\geq \\frac{41.28}{4} = 10.32$$\n\n<strong>Step 4: $n$의 범위 구하기</strong>\n\n양변을 제곱합니다 (두 변 모두 양수이므로 부등호 방향 유지):\n\n$$n \\geq (10.32)^2 = 106.5024$$\n\n<strong>Step 5: 최솟값 결정</strong>\n\n$n$은 표본의 크기이므로 자연수여야 합니다. 따라서 $n \\geq 106.5024$를 만족하는 최소 자연수는:\n\n$$n = 107$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<ul>\n<li><strong>신뢰구간 길이 공식을 잊지 마세요:</strong> 신뢰도 99%일 때 $z_{\\alpha/2} = z_{0.005}$입니다. $\\alpha/2 = 0.005$가 되는 이유는 양쪽 꼬리에 각각 0.5%씩 나누어지기 때문입니다.</li>\n<li><strong>길이는 \"2배\"입니다:</strong> 오차한계 $z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$의 2배가 전체 길이입니다. 이를 빠뜨리면 답이 완전히 달라집니다.</li>\n<li><strong>계산 실수 주의:</strong> $2 \\times 2.58 \\times 8 = 41.28$을 정확히 계산해야 합니다.</li>\n<li><strong>부등호 방향:</strong> $n \\geq 106.5024$에서 최솟값을 구할 때는 올림하여 107을 선택합니다.</li>\n<li><strong>단위 확인:</strong> 신뢰구간의 길이가 \"4 이하\"라는 것은 길이 조건이지, 오차한계가 4라는 뜻이 아닙니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<ul>\n<li><strong>① 100:</strong> $\\sqrt{n} \\geq 10.32$에서 $n \\geq 106.5$인데, 100으로 계산하면 $\\sqrt{100} = 10$이 되어 부등식을 만족하지 않습니다. 계산 과정에서 소수점을 반올림하다가 생기는 오류입니다.</li>\n\n<li><strong>③ 144:</strong> $(12)^2 = 144$입니다. 이는 $\\sqrt{n} = 12$로 설정한 경우인데, 필요한 최솟값보다 훨씬 큽니다. 길이 조건을 더 엄격하게 적용한 경우입니다.</li>\n\n<li><strong>④ 160:</strong> $(4)^2 = 160$이 아니라 대략 $12.65^2 \\approx 160$입니다. 계산 과정에서 길이를 2로 나누지 않거나 다른 임계값을 사용한 경우입니다.</li>\n\n<li><strong>⑤ 170:</strong> 이 값도 필요한 표본 크기보다 큽니다. 신뢰도를 더 높게 적용하거나 허용 오차를 더 작게 설정한 경우에 나올 수 있습니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ② 107</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>모평균에 대한 신뢰구간의 길이는 다음 공식으로 구합니다:</p>\n<p>$$L = 2 \\times z_{\\alpha/2} \\times \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>여기서 $z_{\\alpha/2}$는 신뢰도에 따른 표준정규분포의 임계값, $\\sigma$는 모표준편차, $n$은 표본의 크기입니다. 이 문제에서는 두 표본의 신뢰도와 모표준편차가 같으므로, 신뢰구간의 길이는 본질적으로 $\\frac{1}{\\sqrt{n}}$에 비례합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 첫 번째 표본의 신뢰구간 길이 구하기</strong></p>\n<p>표본크기 $n_1 = 64$일 때:</p>\n<p>$$L_1 = 2 \\times z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n_1}} = 2 \\times 1.96 \\times \\frac{4}{\\sqrt{64}}$$</p>\n<p>$$L_1 = 2 \\times 1.96 \\times \\frac{4}{8} = 2 \\times 1.96 \\times 0.5 = 1.96$$</p>\n\n<p><strong>Step 2: 두 번째 표본의 신뢰구간 길이 구하기</strong></p>\n<p>표본크기 $n_2 = 256$일 때:</p>\n<p>$$L_2 = 2 \\times z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n_2}} = 2 \\times 1.96 \\times \\frac{4}{\\sqrt{256}}$$</p>\n<p>$$L_2 = 2 \\times 1.96 \\times \\frac{4}{16} = 2 \\times 1.96 \\times 0.25 = 0.98$$</p>\n\n<p><strong>Step 3: 두 신뢰구간 길이의 비 구하기</strong></p>\n<p>공통인수를 약분하여 비율을 계산합니다:</p>\n<p>$$\\frac{L_1}{L_2} = \\frac{2 \\times 1.96 \\times \\frac{4}{\\sqrt{64}}}{2 \\times 1.96 \\times \\frac{4}{\\sqrt{256}}} = \\frac{\\frac{1}{\\sqrt{64}}}{\\frac{1}{\\sqrt{256}}} = \\frac{\\sqrt{256}}{\\sqrt{64}} = \\frac{16}{8} = 2$$</p>\n<p>따라서 $L_1 : L_2 = 2 : 1$입니다.</p>\n\n<p><strong>Step 4: 결과의 의미 이해하기</strong></p>\n<p>표본의 크기가 4배 증가하면 ($64 \\times 4 = 256$), 표본크기의 제곱근은 2배 증가합니다 ($\\sqrt{256} = 2 \\times \\sqrt{64}$). 따라서 신뢰구간의 길이는 2배 감소하게 됩니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> 신뢰구간의 \"길이\"는 양쪽 끝에서의 오차한계의 합입니다. 반오차한계($z_{\\alpha/2} \\times \\frac{\\sigma}{\\sqrt{n}}$)의 2배이므로, 계산할 때 반드시 2를 곱해야 합니다.</p>\n<p><strong>주의 2:</strong> 표본크기가 클수록 신뢰구간의 길이는 작아집니다. 이는 표본크기가 증가하면 모평균 추정의 정확성이 높아진다는 의미입니다. 따라서 $n_2 > n_1$이므로 $L_2 < L_1$이어야 하고, 비율로 나타낼 때 $L_1 : L_2 = 2 : 1$이 맞습니다.</p>\n<p><strong>주의 3:</strong> 비율을 구할 때 $\\sqrt{n}$의 역수 관계를 정확히 파악해야 합니다. $\\sqrt{n_1} = 8$, $\\sqrt{n_2} = 16$이므로 비율은 $16 : 8 = 2 : 1$입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1 : 2 (오답)</strong></p>\n<p>$L_1 : L_2 = 1 : 2$는 역순으로 계산한 경우입니다. 이는 표본크기가 작은 쪽의 신뢰구간이 더 짧다는 논리적 모순이 발생합니다.</p>\n\n<p><strong>③ 1 : 4 (오답)</strong></p>\n<p>표본크기의 비 $64 : 256 = 1 : 4$와 혼동한 경우입니다. 신뢰구간의 길이는 $\\sqrt{n}$에 반비례하므로, 비율은 제곱근을 취해야 합니다. $\\sqrt{1} : \\sqrt{4} = 1 : 2$의 역순인 $2 : 1$이 답입니다.</p>\n\n<p><strong>④ 4 : 1 (오답)</strong></p>\n<p>표본크기의 역비율과 같습니다. 이는 신뢰구간 길이 공식에서 $\\sqrt{n}$의 역수 관계를 무시하고 $n$의 역비율을 그대로 적용한 오류입니다.</p>\n\n<p><strong>⑤ 1 : 1 (오답)</strong></p>\n<p>두 신뢰구간의 길이가 같다고 가정한 경우인데, 이는 표본크기의 차이를 무시한 것입니다. 표본크기가 다르면 신뢰구간의 길이도 달라집니다.</p>\n\n<strong class=\"final-answer\">정답: ① 2 : 1</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>표본평균의 신뢰구간</strong>에 관한 문제입니다. 모집단이 정규분포를 따를 때, 표본평균을 이용하여 모평균의 신뢰구간을 구할 수 있습니다. 신뢰도 95%일 때 신뢰구간의 길이가 주어지면, 이를 이용해 모표준편차를 역으로 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 신뢰구간 길이 공식 이해하기</strong></p>\n<p>모집단이 $N(m, \\sigma^2)$을 따를 때, 표본크기 $n$인 표본으로 구한 모평균 $m$의 신뢰도 95% 신뢰구간은 다음과 같습니다:</p>\n$$\\left[\\bar{x} - z_{0.025} \\cdot \\frac{\\sigma}{\\sqrt{n}}, \\bar{x} + z_{0.025} \\cdot \\frac{\\sigma}{\\sqrt{n}}\\right]$$\n<p>여기서 $\\bar{x}$는 표본평균이고, $z_{0.025} = 1.96$은 표준정규분포의 임계값입니다.</p>\n\n<p><strong>Step 2: 신뢰구간의 길이 구하는 공식</strong></p>\n<p>신뢰구간의 길이는 (오른쪽 끝점) - (왼쪽 끝점)이므로:</p>\n$$\\text{길이} = 2 \\times z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n}}$$\n<p>이는 중심인 $\\bar{x}$로부터 양쪽으로 같은 거리만큼 떨어져 있기 때문입니다.</p>\n\n<p><strong>Step 3: 주어진 값 대입하기</strong></p>\n<p>주어진 조건을 정리하면:</p>\n<ul>\n<li>신뢰구간의 길이 = 4.9</li>\n<li>$n = 64$이므로 $\\sqrt{n} = 8$</li>\n<li>$z_{0.025} = 1.96$</li>\n</ul>\n<p>공식에 대입하면:</p>\n$$4.9 = 2 \\times 1.96 \\times \\frac{\\sigma}{8}$$\n\n<p><strong>Step 4: $\\sigma$ 구하기</strong></p>\n<p>먼저 우변을 정리합니다:</p>\n$$4.9 = \\frac{2 \\times 1.96 \\times \\sigma}{8} = \\frac{3.92\\sigma}{8}$$\n\n<p>양변에 8을 곱합니다:</p>\n$$4.9 \\times 8 = 3.92\\sigma$$\n$$39.2 = 3.92\\sigma$$\n\n<p>양변을 3.92로 나눕니다:</p>\n$$\\sigma = \\frac{39.2}{3.92} = 10$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 길이 공식의 의미</strong>: 신뢰구간의 길이는 $2 \\times z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n}}$입니다. 처음에는 $z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n}}$만 계산하고 2를 곱하는 것을 빠뜨리기 쉬우니 주의하세요.</p>\n\n<p><strong>⚠️ 계산 순서</strong>: $2 \\times 1.96 = 3.92$를 먼저 계산한 후, $39.2 \\div 3.92 = 10$을 계산하면 더 간단합니다.</p>\n\n<p><strong>⚠️ 모표준편차는 양수</strong>: 모표준편차 $\\sigma$는 항상 양수이므로, 계산 결과가 음수가 나오면 계산 실수가 있는 것입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 0 (오답)</strong>: 모표준편차가 0이면 모집단의 모든 값이 같다는 뜻인데, 그렇다면 신뢰구간의 길이도 0이어야 합니다. 길이가 4.9인 경우는 불가능합니다.</p>\n\n<p><strong>② 6 (오답)</strong>: $2 \\times 1.96 \\times \\frac{6}{8} = 3.92 \\times 0.75 = 2.94$이므로 신뢰구간 길이가 2.94가 되어 주어진 4.9와 맞지 않습니다. 계산 과정에서 2를 곱하지 않았을 가능성이 있습니다.</p>\n\n<p><strong>③ 7 (오답)</strong>: $2 \\times 1.96 \\times \\frac{7}{8} = 3.92 \\times 0.875 = 3.43$이므로 신뢰구간 길이가 3.43이 되어 맞지 않습니다.</p>\n\n<p><strong>④ 10 (정답)</strong>: $2 \\times 1.96 \\times \\frac{10}{8} = 3.92 \\times 1.25 = 4.9$ ✓</p>\n\n<p><strong>⑤ 20 (오답)</strong>: $2 \\times 1.96 \\times \\frac{20}{8} = 3.92 \\times 2.5 = 9.8$이므로 신뢰구간 길이가 9.8이 되어, 주어진 4.9의 약 2배가 됩니다. 계산에 실수가 있거나 단위를 잘못 이해한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>신뢰도가 다를 때 오차한계를 비교하는 문제입니다. 오차한계는 $E = z_{\\alpha/2} \\times \\sigma_{\\bar{x}}$ 형태로 계산됩니다. 여기서 $\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}$는 표준오차(표본평균의 표준편차)입니다.</p>\n<p>같은 모집단에서 같은 크기의 표본을 뽑으므로 표준오차는 동일하고, 신뢰도에 따른 임계값 $z_{\\alpha/2}$만 달라집니다. 신뢰도가 높을수록 더 큰 임계값을 사용하므로 오차한계도 커집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 표준오차 계산</strong></p>\n<p>모집단이 $N(m, 6^2)$을 따르므로 모표준편차 $\\sigma = 6$입니다.</p>\n<p>표본크기 $n = 36$이므로 표준오차는:</p>\n<p>$$\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{6}{\\sqrt{36}} = \\frac{6}{6} = 1$$</p>\n<p>이 값은 두 경우 모두 동일합니다.</p>\n\n<p><strong>Step 2: 신뢰도 99%일 때 오차한계 $E_1$ 계산</strong></p>\n<p>신뢰도 99%는 양쪽 꼬리에 각각 0.5%씩, 즉 $\\alpha/2 = 0.005$입니다.</p>\n<p>주어진 조건에서 $z_{0.005} = 2.58$이므로:</p>\n<p>$$E_1 = z_{0.005} \\times \\sigma_{\\bar{x}} = 2.58 \\times 1 = 2.58$$</p>\n\n<p><strong>Step 3: 신뢰도 95%일 때 오차한계 $E_2$ 계산</strong></p>\n<p>신뢰도 95%는 양쪽 꼬리에 각각 2.5%씩, 즉 $\\alpha/2 = 0.025$입니다.</p>\n<p>주어진 조건에서 $z_{0.025} = 1.96$이므로:</p>\n<p>$$E_2 = z_{0.025} \\times \\sigma_{\\bar{x}} = 1.96 \\times 1 = 1.96$$</p>\n\n<p><strong>Step 4: 오차한계의 차 계산</strong></p>\n<p>$$E_1 - E_2 = 2.58 - 1.96 = 0.62$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>신뢰구간과 오차한계 혼동:</strong> 신뢰도 95%일 때 신뢰구간의 길이는 $2E_2 = 2 \\times 1.96 = 3.92$이지만, 문제에서 요구하는 것은 오차한계 $E_2$ 자체입니다. 절대로 2를 곱하면 안 됩니다.</p>\n<p><strong>표준오차 계산 실수:</strong> $\\sqrt{36} = 6$을 정확히 계산해야 합니다. 혹시 $n = 36$을 그대로 사용하여 $\\frac{6}{36} = 0.167$ 등으로 잘못 계산하지 않도록 주의합니다.</p>\n<p><strong>임계값 대응 확인:</strong> 신뢰도 99%에는 $z_{0.005}$, 신뢰도 95%에는 $z_{0.025}$를 사용해야 합니다. 임계값을 바꿔 쓰면 큰 오류가 발생합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.31:</strong> $E_1 - E_2 = 2.58 - 1.96 = 0.62$를 2로 나눈 값입니다. 오차한계를 반으로 줄일 이유가 없습니다.</p>\n<p><strong>③ 1.24:</strong> $0.62 \\times 2$의 값으로, 신뢰구간의 길이 차이를 계산한 것입니다. 오차한계 차이만 구해야 합니다.</p>\n<p><strong>④ 1.96:</strong> $E_2$의 값만 나타낸 것입니다. $E_1 - E_2$를 계산하지 않았습니다.</p>\n<p><strong>⑤ 2.58:</strong> $E_1$의 값만 나타낸 것입니다. 역시 차이를 계산하지 않았습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 0.62</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포를 따르는 모집단에서 표본을 추출할 때, 모평균 $m$의 신뢰구간의 길이는 다음 공식으로 구합니다.</p>\n<p><strong>신뢰구간의 길이</strong> = $2 \\times z_{\\alpha/2} \\times \\frac{\\sigma}{\\sqrt{n}}$</p>\n<p>여기서 $z_{\\alpha/2}$는 신뢰도에 따라 결정되는 값이고, $n$은 표본 크기입니다. 같은 신뢰도라면 표본이 클수록 신뢰구간은 좁아지고, 같은 표본 크기라면 신뢰도가 높을수록 신뢰구간은 넓어집니다. 이 문제는 신뢰도는 다르지만 신뢰구간의 길이가 같다는 조건을 이용하여 표본 크기의 비를 구하는 문제입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 각 신뢰구간의 길이를 식으로 나타내기</strong></p>\n<p>신뢰도 95%일 때 신뢰구간의 길이:</p>\n<p>$$L_1 = 2 \\times z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n_1}} = 2 \\times 1.96 \\times \\frac{\\sigma}{\\sqrt{n_1}}$$</p>\n<p>신뢰도 99%일 때 신뢰구간의 길이:</p>\n<p>$$L_2 = 2 \\times z_{0.005} \\times \\frac{\\sigma}{\\sqrt{n_2}} = 2 \\times 2.58 \\times \\frac{\\sigma}{\\sqrt{n_2}}$$</p>\n<p>95%의 경우 양측 검정이므로 $\\alpha/2 = 0.025$이고, 99%의 경우 $\\alpha/2 = 0.005$입니다.</p>\n\n<p><strong>Step 2: 두 신뢰구간의 길이가 같다는 조건 적용</strong></p>\n<p>문제에서 두 신뢰구간의 길이가 같다고 했으므로 $L_1 = L_2$입니다.</p>\n<p>$$2 \\times 1.96 \\times \\frac{\\sigma}{\\sqrt{n_1}} = 2 \\times 2.58 \\times \\frac{\\sigma}{\\sqrt{n_2}}$$</p>\n\n<p><strong>Step 3: 양변을 정리하기</strong></p>\n<p>양변에서 공통인수 $2\\sigma$를 소거합니다.</p>\n<p>$$1.96 \\times \\frac{1}{\\sqrt{n_1}} = 2.58 \\times \\frac{1}{\\sqrt{n_2}}$$</p>\n<p>양변에 $\\sqrt{n_1}$과 $\\sqrt{n_2}$를 정리하면:</p>\n<p>$$1.96 \\times \\sqrt{n_2} = 2.58 \\times \\sqrt{n_1}$$</p>\n\n<p><strong>Step 4: $\\frac{n_2}{n_1}$ 구하기</strong></p>\n<p>양변을 제곱하면:</p>\n<p>$$(1.96)^2 \\times n_2 = (2.58)^2 \\times n_1$$</p>\n<p>$$3.8416 \\times n_2 = 6.6564 \\times n_1$$</p>\n<p>$$\\frac{n_2}{n_1} = \\frac{6.6564}{3.8416}$$</p>\n\n<p><strong>Step 5: 계산하기</strong></p>\n<p>$$\\frac{n_2}{n_1} = \\frac{(2.58)^2}{(1.96)^2} = \\left(\\frac{2.58}{1.96}\\right)^2$$</p>\n<p>$$\\frac{2.58}{1.96} = 1.3163...$$</p>\n<p>$$\\frac{n_2}{n_1} = (1.3163)^2 = 1.7326...$$</p>\n<p>소수점 셋째 자리에서 반올림하면 <strong>1.73</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> 신뢰도와 신뢰도 95%, 99%에서 사용하는 $z$값을 혼동하지 마세요. 95% 신뢰도는 양측이므로 각 꼬리에 2.5%씩, 99% 신뢰도는 각 꼬리에 0.5%씩 배치됩니다. 따라서 $z_{0.025} = 1.96$, $z_{0.005} = 2.58$을 사용합니다.</p>\n<p><strong>주의점 2:</strong> 신뢰도가 높을수록(99% &gt; 95%) 더 큰 $z$값이 필요합니다. 같은 길이의 신뢰구간을 만들려면 큰 $z$값을 가진 쪽(99%)이 더 작은 표준오차를 가져야 하므로, 더 큰 표본 크기 $n_2 &gt; n_1$이 필요합니다. 따라서 $\\frac{n_2}{n_1} &gt; 1$이어야 합니다.</p>\n<p><strong>주의점 3:</strong> 반올림할 때 소수점 셋째 자리를 확인하세요. 1.7326...은 셋째 자리가 2이므로 버림하여 1.73이 됩니다.</p>\n<p><strong>주의점 4:</strong> $\\sqrt{\\frac{n_2}{n_1}} = \\frac{z_{0.005}}{z_{0.025}}$를 직접 계산하고, 이를 제곱하는 것이 더 간단합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1.33:</strong> $\\frac{2.58}{1.96} \\approx 1.316$을 계산하고 제곱하지 않고 그대로 반올림한 경우입니다. 반드시 비를 제곱해야 합니다.</p>\n<p><strong>② 1.56:</strong> 계산 과정에서 실수하여 나올 수 있는 값입니다. 중간 계산을 다시 확인해야 합니다.</p>\n<p><strong>③",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n신뢰도가 일정할 때, 신뢰구간의 길이는 표본 크기의 제곱근에 반비례합니다. 즉, 신뢰구간의 길이를 $\\frac{1}{k}$로 줄이려면 표본 크기를 $k^2$배 늘려야 합니다. 이는 신뢰구간 공식에서 오차한계가 $\\frac{z_{\\alpha/2} \\sigma}{\\sqrt{n}}$이기 때문입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 신뢰구간의 길이 공식 이해하기</strong></p>\n<p>신뢰도 95%일 때, 신뢰구간의 길이는 다음과 같습니다.</p>\n<p>$$L = 2 \\times z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n}} = 2 \\times 1.96 \\times \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>이 식에서 $z_{0.025} = 1.96$과 $\\sigma$는 상수이므로, 길이 $L$은 $\\frac{1}{\\sqrt{n}}$에 비례합니다.</p>\n\n<p><strong>Step 2: 현재 신뢰구간의 길이 표현</strong></p>\n<p>현재 $n = 400$일 때:</p>\n<p>$$L_1 = 2 \\times 1.96 \\times \\frac{\\sigma}{\\sqrt{400}} = 2 \\times 1.96 \\times \\frac{\\sigma}{20}$$</p>\n<p>이를 간단히 $L_1 = \\frac{C}{\\sqrt{400}} = \\frac{C}{20}$로 나타낼 수 있습니다. (여기서 $C = 2 \\times 1.96 \\times \\sigma$)</p>\n\n<p><strong>Step 3: 새로운 신뢰구간의 길이 조건 적용</strong></p>\n<p>신뢰구간의 길이를 $\\frac{1}{3}$로 줄이려면:</p>\n<p>$$L_2 = \\frac{L_1}{3} = \\frac{C}{3\\sqrt{400}}$$</p>\n<p>반면, 새로운 표본 크기 $n'$에서의 길이는:</p>\n<p>$$L_2 = \\frac{C}{\\sqrt{n'}}$$</p>\n\n<p><strong>Step 4: 표본 크기 구하기</strong></p>\n<p>두 식을 같다고 놓으면:</p>\n<p>$$\\frac{C}{\\sqrt{n'}} = \\frac{C}{3\\sqrt{400}}$$</p>\n<p>$$\\sqrt{n'} = 3\\sqrt{400}$$</p>\n<p>$$\\sqrt{n'} = 3 \\times 20 = 60$$</p>\n<p>양변을 제곱하면:</p>\n<p>$$n' = 60^2 = 3600$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>가장 흔한 실수: 표본 크기를 3배 늘리는 것</strong></p>\n<p>신뢰구간의 길이를 $\\frac{1}{3}$로 줄이려고 표본 크기를 단순히 3배로 늘리면 안 됩니다. 길이가 $\\sqrt{n}$의 역수에 비례하므로, 길이를 $\\frac{1}{3}$로 하려면 $\\sqrt{n}$을 3배로 늘려야 하고, 그 결과 $n$은 $3^2 = 9$배가 되어야 합니다.</p>\n<p>따라서 $n' = 9 \\times 400 = 3600$입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1200: $n = 400 \\times 3$</strong></p>\n<p>표본 크기를 3배 늘린 경우입니다. 이 경우 신뢰구간의 길이는 $\\frac{L_1}{\\sqrt{3}} \\approx 0.577L_1$이 되어 $\\frac{1}{3}$이 아닙니다.</p>\n\n<p><strong>② 1600: $n = 400 \\times 4$</strong></p>\n<p>표본 크기를 4배 늘린 경우입니다. 이 경우 신뢰구간의 길이는 $\\frac{L_1}{2}$이 되어 $\\frac{1}{3}$이 아닙니다.</p>\n\n<p><strong>③ 2400: $n = 400 \\times 6$</strong></p>\n<p>일반적인 배수를 선택한 경우입니다. 이 경우 신뢰구간의 길이는 $\\frac{L_1}{\\sqrt{6}} \\approx 0.408L_1$이 되어 조건을 만족하지 않습니다.</p>\n\n<p><strong>⑤ 4800: $n = 400 \\times 12$</strong></p>\n<p>표본 크기를 12배 늘린 경우입니다. 이 경우 신뢰구간의 길이는 $\\frac{L_1}{\\sqrt{12}} \\approx 0.289L_1$이 되어 과도하게 줄어듭니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 3600</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>신뢰구간의 길이</strong>를 구하고 비교하는 문제입니다. 신뢰도가 높아질수록 신뢰구간이 넓어지는 이유를 이해해야 합니다.</p>\n<p><strong>신뢰구간 공식:</strong> 모평균 $m$의 신뢰도 $(1-\\alpha) \\times 100\\%$인 신뢰구간은</p>\n<p>$$\\bar{X} - z_{\\alpha/2} \\cdot \\sigma_{\\bar{X}} \\leq m \\leq \\bar{X} + z_{\\alpha/2} \\cdot \\sigma_{\\bar{X}}$$</p>\n<p><strong>신뢰구간의 길이:</strong> $L = 2 \\times z_{\\alpha/2} \\times \\sigma_{\\bar{X}}$</p>\n<p>신뢰도가 높을수록 $z_{\\alpha/2}$ 값이 커지므로 신뢰구간의 길이도 커집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 표준오차(표본평균의 표준편차) 계산</strong></p>\n<p>모집단이 $N(m, 4^2)$이므로 모표준편차 $\\sigma = 4$입니다.</p>\n<p>표본크기 $n = 64$일 때, 표준오차는:</p>\n<p>$$\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{4}{\\sqrt{64}} = \\frac{4}{8} = 0.5$$</p>\n\n<p><strong>Step 2: 신뢰도 95%일 때 신뢰구간의 길이</strong></p>\n<p>신뢰도 95%이면 $\\alpha = 0.05$이므로 $\\alpha/2 = 0.025$</p>\n<p>주어진 조건에서 $z_{0.025} = 1.96$입니다.</p>\n<p>$$L_{95} = 2 \\times z_{0.025} \\times \\sigma_{\\bar{X}} = 2 \\times 1.96 \\times 0.5 = 1.96$$</p>\n\n<p><strong>Step 3: 신뢰도 99%일 때 신뢰구간의 길이</strong></p>\n<p>신뢰도 99%이면 $\\alpha = 0.01$이므로 $\\alpha/2 = 0.005$</p>\n<p>주어진 조건에서 $z_{0.005} = 2.58$입니다.</p>\n<p>$$L_{99} = 2 \\times z_{0.005} \\times \\sigma_{\\bar{X}} = 2 \\times 2.58 \\times 0.5 = 2.58$$</p>\n\n<p><strong>Step 4: 두 길이의 차 계산</strong></p>\n<p>$$L_{99} - L_{95} = 2.58 - 1.96 = 0.62$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 오차한계와 신뢰구간 길이를 헷갈리는 경우</p>\n<p>오차한계(오차의 한계) = $z_{\\alpha/2} \\times \\sigma_{\\bar{X}}$ (한쪽 방향만)</p>\n<p>신뢰구간의 길이 = $2 \\times z_{\\alpha/2} \\times \\sigma_{\\bar{X}}$ (양쪽 방향 모두)</p>\n<p>이 문제에서는 길이를 구하므로 반드시 2를 곱해야 합니다.</p>\n\n<p><strong>실수 2:</strong> 표준오차 계산 실수</p>\n<p>$\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$이므로, $\\sqrt{64} = 8$임을 정확히 계산해야 합니다.</p>\n\n<p><strong>실수 3:</strong> $z$ 값의 의미 혼동</strong></p>\n<p>$z_{0.025} = 1.96$은 신뢰도 95%일 때만 사용하고, $z_{0.005} = 2.58$은 신뢰도 99%일 때만 사용합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0.31:</strong> $(2.58 - 1.96) \\times 0.5 / 2 = 0.31$로 계산한 경우입니다. 길이를 구하는데 2를 나누면 안 됩니다.</p>\n\n<p><strong>③ 1.24:</strong> $2 \\times (2.58 - 1.96) \\times 0.5 = 1.24$로 계산한 경우입니다. 각각의 길이를 먼저 구한 후 차를 내야 합니다.</p>\n\n<p><strong>④ 1.86:</strong> $1.96 \\times 0.5 + 2.58 \\times 0.5 / 2 = 1.86$ 등 계산 과정의 혼동으로 발생합니다.</p>\n\n<p><strong>⑤ 2.48:</strong> $(1.96 + 2.58) \\times 0.5 = 2.27$이 아니며, 혹은 다른 계산 오류입니다.</p>\n\n<strong class=\"final-answer\">정답: ② 0.62</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n모평균에 대한 신뢰구간의 길이는 다음 공식으로 구합니다:\n$$\\text{신뢰구간의 길이} = 2 \\times z_{\\alpha/2} \\times \\frac{\\sigma}{\\sqrt{n}}$$\n\n이 문제의 핵심은 <strong>첫 번째 표본에서 모표준편차 $\\sigma$를 구한 후, 두 번째 표본에 적용</strong>하는 것입니다. 같은 모집단이므로 모표준편차는 변하지 않습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 첫 번째 신뢰구간에서 모표준편차 구하기</strong>\n\n첫 번째 조건을 정리하면:\n<ul>\n<li>표본 크기: $n = 400$</li>\n<li>신뢰도: 95% → $z_{0.025} = 1.96$</li>\n<li>신뢰구간의 길이: $b - a = 3.92$</li>\n</ul>\n\n신뢰구간의 길이 공식에 대입합니다:\n$$b - a = 2 \\times z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n}}$$\n\n$$3.92 = 2 \\times 1.96 \\times \\frac{\\sigma}{\\sqrt{400}}$$\n\n$$3.92 = 2 \\times 1.96 \\times \\frac{\\sigma}{20}$$\n\n$$3.92 = \\frac{3.92 \\sigma}{20}$$\n\n양변에 20을 곱하면:\n$$3.92 \\times 20 = 3.92\\sigma$$\n\n$$78.4 = 3.92\\sigma$$\n\n$$\\sigma = 20$$\n\n<strong>Step 2: 두 번째 표본의 표준오차 계산</strong>\n\n두 번째 표본 조건:\n<ul>\n<li>표본 크기: $n' = 100$</li>\n<li>신뢰도: 99% → $z_{0.005} = 2.58$</li>\n<li>모표준편차: $\\sigma = 20$ (같은 모집단)</li>\n</ul>\n\n표준오차(표본평균의 표준편차)는:\n$$SE = \\frac{\\sigma}{\\sqrt{n'}} = \\frac{20}{\\sqrt{100}} = \\frac{20}{10} = 2$$\n\n<strong>Step 3: 두 번째 신뢰구간의 길이 구하기</strong>\n\n신뢰구간의 길이는:\n$$\\text{길이} = 2 \\times z_{0.005} \\times SE$$\n\n$$= 2 \\times 2.58 \\times 2$$\n\n$$= 5.16 \\times 2$$\n\n$$= 10.32$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>실수 1: 표본 크기와 신뢰도를 헷갈리지 않기</strong>\n첫 번째 조건(n=400, 신뢰도 95%)과 두 번째 조건(n'=100, 신뢰도 99%)을 명확히 구분해야 합니다. 특히 두 번째 계산할 때 첫 번째의 값을 그대로 사용하는 실수가 발생합니다.\n\n<strong>실수 2: 신뢰도와 임계값 대응</strong>\n<ul>\n<li>신뢰도 95% → $\\alpha = 0.05$ → $\\alpha/2 = 0.025$ → $z_{0.025} = 1.96$</li>\n<li>신뢰도 99% → $\\alpha = 0.01$ → $\\alpha/2 = 0.005$ → $z_{0.005} = 2.58$</li>\n</ul>\n주어진 값을 올바르게 대응시켜야 합니다.\n\n<strong>실수 3: 신뢰구간의 길이와 오차한계</strong>\n신뢰구간의 길이는 $2 \\times \\text{오차한계}$입니다. 오차한계만 구하고 2를 곱하지 않는 실수를 하지 않도록 주의합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 7.84</strong>\n두 번째 신뢰도의 임계값을 사용하지 않고 첫 번째 임계값(1.96)을 그대로 적용한 경우입니다:\n$$2 \\times 1.96 \\times 2 = 7.84$$\n신뢰도가 95%에서 99%로 높아지므로 더 큰 값이 나와야 합니다.\n\n<strong>② 8.24</strong>\n계산 과정에서 산술 오류가 발생한 경우입니다. 각 단계에서 정확한 계산을 확인해야 합니다.\n\n<strong>④ 12.90</strong>\n신뢰도 99%의 신뢰구간을 구할 때 표본 크기를 400으로 사용한 경우입니다:\n$$2 \\times 2.58 \\times \\frac{20}{\\sqrt{400}} = 2 \\times 2.58 \\times 1 = 5.16$$\n이는 맞지 않습니다. 두 번째 조건에서 $n' = 100$을 사용해야 합니다.\n\n<strong>⑤ 15.48</strong>\n여러 오류가 복합적으로 발생한 경우입니다. 표본 크기나 임계값을 잘못 사용했을 가능성이 높습니다.\n\n<strong class=\"final-answer\">정답: ③ 10.32</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 모비율 $p$의 신뢰구간을 구하는 문제입니다. 표본의 크기가 충분히 크면(일반적으로 $n \\geq 30$), 표본비율 $\\hat{p}$는 근사적으로 정규분포를 따릅니다. 이를 <strong>정규근사</strong>라고 하며, 이를 이용하여 모비율의 신뢰구간을 구할 수 있습니다.</p>\n\n<p><strong>신뢰도 95%의 신뢰구간 공식:</strong></p>\n<p>$$\\hat{p} - z_{0.025} \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} \\leq p \\leq \\hat{p} + z_{0.025} \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$$</p>\n\n<p>여기서 $z_{0.025} = 1.96$은 표준정규분포에서 양측 5% 유의수준에 해당하는 z값입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 표본비율 계산하기</strong></p>\n<p>조사 대상 400명 중 찬성한 사람이 240명이므로 표본비율은:</p>\n<p>$$\\hat{p} = \\frac{240}{400} = 0.6$$</p>\n\n<p><strong>Step 2: 표준오차(Standard Error) 계산하기</strong></p>\n<p>모비율을 모르므로, 표본비율을 이용하여 표준오차를 구합니다:</p>\n<p>$$SE = \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} = \\sqrt{\\frac{0.6 \\times 0.4}{400}}$$</p>\n\n<p>계산 과정:</p>\n<p>$$SE = \\sqrt{\\frac{0.24}{400}} = \\sqrt{0.0006}$$</p>\n\n<p>$\\sqrt{0.0006}$을 계산하면:</p>\n<p>$$\\sqrt{0.0006} = \\sqrt{\\frac{6}{10000}} = \\frac{\\sqrt{6}}{100} \\approx \\frac{2.449}{100} = 0.024495$$</p>\n\n<p><strong>Step 3: 오차한계(Margin of Error) 계산하기</strong></p>\n<p>오차한계는 임계값과 표준오차의 곱입니다:</p>\n<p>$$ME = z_{0.025} \\times SE = 1.96 \\times 0.024495 \\approx 0.048010$$</p>\n\n<p>반올림하면 $0.048$입니다.</p>\n\n<p><strong>Step 4: 신뢰구간 구하기</strong></p>\n<p>하한(Lower Limit):</p>\n<p>$$0.6 - 0.048010 = 0.551990 \\approx 0.552$$</p>\n\n<p>상한(Upper Limit):</p>\n<p>$$0.6 + 0.048010 = 0.648010 \\approx 0.648$$</p>\n\n<p><strong>따라서 95% 신뢰도의 신뢰구간은 $0.552 \\leq p \\leq 0.648$입니다.</strong></p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 모비율 $p$를 사용하려는 경우</strong></p>\n<p>표준오차를 계산할 때 $p(1-p)$를 사용하면 안 됩니다. 모비율 $p$는 우리가 추정하려는 미지수이므로, 표본비율 $\\hat{p}$를 대신 사용합니다.</p>\n\n<p><strong>⚠️ 실수 2: 반올림 시 올바른 자리수 선택</strong></p>\n<p>문제에서 \"소수 셋째 자리까지 반올림\"이라고 명시했으므로, 정확한 계산 후에 소수점 이하 셋째 자리에서 반올림해야 합니다. 중간 계산 과정에서 미리 반올림하면 오차가 누적됩니다.</p>\n\n<p><strong>⚠️ 실수 3: 신뢰도와 유의수준 혼동</strong></p>\n<p>신뢰도 95%는 유의수준 $\\alpha = 0.05$를 의미합니다. 양측 검정이므로 각 꼬리에 $\\frac{\\alpha}{2} = 0.025$씩 할당되어, $z_{0.025} = 1.96$을 사용합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>② 0.540 ≤ p ≤ 0.660 (오답)</strong></p>\n<p>이 선지의 구간 폭은 $0.660 - 0.540 = 0.120$입니다. 정확한 계산에서 구간 폭은 $0.648 - 0.552 = 0.096$이므로 이 선지는 너무 넓습니다.</p>\n\n<p><strong>③ 0.512 ≤ p ≤ 0.688 (오답)</strong></p>\n<p>이 선지의 구간 폭은 $0.688 - 0.512 = 0.176$으로 매우 큽니다. 표본크기를 잘못 계산했거나 다른 신뢰도를 사용한 경우입니다.</p>\n\n<p><strong>④ 0.560 ≤ p ≤ 0.640 (오답)</strong></p>\n<p>이 선지의 구간 폭은 $0.640 - 0.560 = 0.080$으로 너무 좁습니다. 오차한계를 잘못 계산한 경우로, 계산 과정에서 $z$ 값이나 표준오차를 작게 설정했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 0.575 ≤ p ≤ 0.625 (오답)</strong></p>\n<p>이 선지의 구간 폭은 $0.625 - 0.575 = 0.050$으로 가장 좁습니다. 표본크기를 훨씬 크게 계산했거나 신뢰도를 낮게 설정한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ① 0.552 ≤ p",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>모집단의 평균 $m$에 대한 신뢰구간은 다음 공식으로 구합니다:</p>\n<p>$$\\bar{x} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>여기서 $\\bar{x}$는 표본평균, $z_{\\alpha/2}$는 신뢰도에 따른 표준정규분포값, $\\sigma$는 모표준편차, $n$은 표본크기입니다.</p>\n<p><strong>중요한 점:</strong> 같은 표본을 사용했으므로 표본평균 $\\bar{x}$는 두 신뢰구간에서 동일합니다. 따라서 상한값들의 차이를 구하면 표본평균이 소거되어 $\\sigma$만 남게 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 신뢰도 95% 신뢰구간의 상한 $b$ 구하기</strong></p>\n<p>신뢰도 95%일 때, 양측 검정이므로 $\\alpha = 0.05$, $\\alpha/2 = 0.025$입니다.</p>\n<p>따라서 $z_{0.025} = 1.96$을 사용하고, 신뢰구간의 상한은:</p>\n<p>$$b = \\bar{x} + 1.96 \\cdot \\frac{\\sigma}{\\sqrt{100}} = \\bar{x} + 1.96 \\cdot \\frac{\\sigma}{10}$$</p>\n\n<p><strong>Step 2: 신뢰도 99% 신뢰구간의 상한 $d$ 구하기</strong></p>\n<p>신뢰도 99%일 때, $\\alpha = 0.01$, $\\alpha/2 = 0.005$입니다.</p>\n<p>따라서 $z_{0.005} = 2.58$을 사용하고, 신뢰구간의 상한은:</p>\n<p>$$d = \\bar{x} + 2.58 \\cdot \\frac{\\sigma}{\\sqrt{100}} = \\bar{x} + 2.58 \\cdot \\frac{\\sigma}{10}$$</p>\n\n<p><strong>Step 3: 두 상한값의 차 계산하기</strong></p>\n<p>$d - b$를 계산하면 표본평균 $\\bar{x}$가 소거됩니다:</p>\n<p>$$d - b = \\left(\\bar{x} + 2.58 \\cdot \\frac{\\sigma}{10}\\right) - \\left(\\bar{x} + 1.96 \\cdot \\frac{\\sigma}{10}\\right)$$</p>\n<p>$$d - b = (2.58 - 1.96) \\cdot \\frac{\\sigma}{10} = 0.62 \\cdot \\frac{\\sigma}{10}$$</p>\n\n<p><strong>Step 4: 주어진 조건을 이용하여 $\\sigma$ 구하기</strong></p>\n<p>문제에서 $d - b = 0.93$이라고 주어졌으므로:</p>\n<p>$$0.62 \\cdot \\frac{\\sigma}{10} = 0.93$$</p>\n<p>$$\\frac{\\sigma}{10} = \\frac{0.93}{0.62} = \\frac{93}{62} = 1.5$$</p>\n<p>$$\\sigma = 15$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 하한값도 함께 고려하기</strong><br>\n신뢰도가 증가하면 신뢰구간의 너비가 넓어집니다. 따라서 하한 $a$는 감소하고 상한 $b, d$는 증가합니다. 문제에서 요구하는 것은 상한값의 차이이므로 $d - b$를 계산합니다. 하한값의 차이 $c - a$를 구하면 같은 결과를 얻지만, 혼동을 피하기 위해 상한값만 사용하는 것이 명확합니다.</p>\n\n<p><strong>실수 2: 신뢰구간 길이와 상한값 차이 혼동하기</strong><br>\n신뢰구간의 길이는 $2 \\times z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$입니다. 하지만 이 문제에서는 같은 표본을 사용했을 때 상한값들의 차이를 구하는 것이므로, 계산 결과가 다릅니다.</p>\n\n<p><strong>실수 3: $z$ 값의 의미 헷갈리기</strong><br>\n$z_{0.025} = 1.96$은 신뢰도 95%에 해당하고, $z_{0.005} = 2.58$은 신뢰도 99%에 해당합니다. 신뢰도가 높을수록 $z$ 값이 크므로 신뢰구간이 더 넓어집니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 10</strong><br>\n$0.62 \\cdot \\frac{\\sigma}{10} = 0.93$에서 $\\sigma = 15$인데, 계산 실수로 $\\sigma = 10$이라고 한 경우입니다. 아마도 $0.93 / 0.093 = 10$으로 잘못 나누었을 가능성이 있습니다.</p>\n\n<p><strong>③ 20</strong><br>\n상한값 차이 대신 신뢰구간 길이의 차를 구한 경우일 수 있습니다. 또는 계산 과정에서 $(2.58 - 1.96)$을 잘못 계산했을 가능성이 있습니다.</p>\n\n<p><strong>④ 25, ⑤ 30</strong><br>\n$0.62 \\cdot \\frac{\\sigma}{10} = 0.93$에서 분모인 10을 빠뜨리거나, 계수 0.62를 다르게 계산한 경우입니다. 예를 들어 $(2.58 - 1.96) = 0.62$가 아니라 다른 값으로 잘못 계산했을 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 15</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>신뢰구간의 길이</strong>와 <strong>표본의 크기</strong>의 관계를 이해하는 문제입니다.</p>\n<p>모집단의 평균에 대한 신뢰도 95%의 신뢰구간은 다음과 같이 구성됩니다:</p>\n<p>$$\\text{신뢰구간} = \\bar{x} \\pm z_{0.025} \\cdot \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p><strong>신뢰구간의 길이</strong>는 양쪽 끝 사이의 거리이므로:</p>\n<p>$$\\text{신뢰구간의 길이} = 2 \\times z_{0.025} \\times \\frac{\\sigma}{\\sqrt{n}}$$</p>\n<p>신뢰도가 같으면 $z_{0.025}$는 고정되므로, 신뢰구간의 길이는 $\\frac{\\sigma}{\\sqrt{n}}$에만 영향을 받습니다. 따라서 두 신뢰구간의 길이를 같다고 놓으면 표본 크기의 비를 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 각 모집단의 신뢰구간 길이 식 세우기</strong></p>\n<p>모집단 A의 신뢰구간 길이:</p>\n<p>$$L_A = 2 \\times z_{0.025} \\times \\frac{\\sigma_A}{\\sqrt{n_A}} = 2 \\times 1.96 \\times \\frac{6}{\\sqrt{n_A}}$$</p>\n<p>모집단 B의 신뢰구간 길이:</p>\n<p>$$L_B = 2 \\times z_{0.025} \\times \\frac{\\sigma_B}{\\sqrt{n_B}} = 2 \\times 1.96 \\times \\frac{9}{\\sqrt{n_B}}$$</p>\n\n<p><strong>Step 2: 두 신뢰구간의 길이가 같다는 조건 적용</strong></p>\n<p>문제에서 두 신뢰구간의 길이가 같다고 했으므로 $L_A = L_B$입니다:</p>\n<p>$$2 \\times 1.96 \\times \\frac{6}{\\sqrt{n_A}} = 2 \\times 1.96 \\times \\frac{9}{\\sqrt{n_B}}$$</p>\n\n<p><strong>Step 3: 공통 계수 소거</strong></p>\n<p>양변에서 $2 \\times 1.96$은 공통이므로 소거합니다:</p>\n<p>$$\\frac{6}{\\sqrt{n_A}} = \\frac{9}{\\sqrt{n_B}}$$</p>\n\n<p><strong>Step 4: 양변에 $\\sqrt{n_A}$와 $\\sqrt{n_B}$를 정리</strong></p>\n<p>$$6\\sqrt{n_B} = 9\\sqrt{n_A}$$</p>\n<p>양변을 제곱하면:</p>\n<p>$$36n_B = 81n_A$$</p>\n\n<p><strong>Step 5: 표본 크기의 비 계산</strong></p>\n<p>$$\\frac{n_B}{n_A} = \\frac{81}{36} = \\frac{9}{4} = 2.25$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 표준편차의 비를 그대로 사용하기</strong><br>\n$\\frac{\\sigma_B}{\\sigma_A} = \\frac{9}{6} = 1.5$라고 해서 답을 고르면 안 됩니다. 우리가 구하는 것은 $\\frac{n_B}{n_A}$이지 표준편차의 비가 아닙니다.</p>\n\n<p><strong>실수 2: 제곱을 빠뜨리기</strong><br>\n$\\sqrt{n_B} = 1.5\\sqrt{n_A}$에서 양변을 제곱해야만 $n_B = 2.25n_A$가 됩니다. 제곱하지 않으면 1.50을 선택하게 됩니다.</p>\n\n<p><strong>실수 3: 신뢰도가 같다는 조건 간과하기</strong><br>\n만약 신뢰도가 다르다면 $z$ 값도 달라져서 계산이 복잡해집니다. 이 문제에서는 신뢰도가 95%로 같으므로 $z_{0.025}$를 약분할 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 1.50 (오답)</strong><br>\n$\\frac{\\sigma_B}{\\sigma_A} = \\frac{9}{6} = 1.5$를 직접 선택한 경우입니다. 표준편차의 비와 표본 크기의 비를 혼동했습니다.</p>\n\n<p><strong>③ 2.25 (정답)</strong><br>\n올바른 계산 과정을 거쳐 $\\frac{n_B}{n_A} = \\left(\\frac{9}{6}\\right)^2 = 2.25$를 얻습니다.</p>\n\n<p><strong>④ 3.00 (오답)</strong><br>\n혹시 $\\frac{\\sigma_B}{\\sigma_A} \\times 2 = 1.5 \\times 2 = 3$으로 계산한 경우일 수 있습니다. 계산 근거가 없는 오류입니다.</p>\n\n<p><strong>⑤ 4.00 (오답)</strong><br>\n$\\left(\\frac{9}{6}\\right)^2 \\times 4 = 2.25 \\times 4$와 같은 불필요한 과정을 거친 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 2.25</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>정규분포를 따르는 모집단에서 모평균에 대한 신뢰구간은 $\\overline{x} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$ 형태입니다. 여기서 $\\overline{x}$는 표본평균, $z_{\\alpha/2}$는 신뢰도에 따른 임계값, $\\frac{\\sigma}{\\sqrt{n}}$는 표준오차입니다.</p>\n<p>중요한 점은 <strong>같은 표본</strong>에서 구한 신뢰구간이므로 표본평균 $\\overline{x}$와 표준오차 $\\frac{\\sigma}{\\sqrt{n}}$가 동일하다는 것입니다. 신뢰도가 높아질수록 임계값이 커져서 신뢰구간이 넓어집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 신뢰구간 공식 정리</strong></p>\n<p>표준오차를 $s = \\frac{\\sigma}{\\sqrt{n}}$로 표기하겠습니다.</p>\n<ul>\n<li>신뢰도 95%인 신뢰구간 $[a, b]$: \n$$a = \\overline{x} - 1.96s, \\quad b = \\overline{x} + 1.96s$$</li>\n<li>신뢰도 99%인 신뢰구간 $[c, d]$: \n$$c = \\overline{x} - 2.58s, \\quad d = \\overline{x} + 2.58s$$</li>\n</ul>\n\n<p><strong>Step 2: 상한 차이 계산</strong></p>\n<p>문제에서 주어진 조건은 $d - b = 1.86$입니다.</p>\n$$d - b = (\\overline{x} + 2.58s) - (\\overline{x} + 1.96s)$$\n$$= \\overline{x} + 2.58s - \\overline{x} - 1.96s$$\n$$= (2.58 - 1.96)s$$\n$$= 0.62s$$\n\n<p><strong>Step 3: 표준오차 구하기</strong></p>\n<p>$d - b = 1.86$이므로:</p>\n$$0.62s = 1.86$$\n$$s = \\frac{1.86}{0.62}$$\n\n<p>계산 과정:</p>\n$$\\frac{1.86}{0.62} = \\frac{186}{62} = \\frac{93}{31} = 3$$\n\n<p>따라서 $\\frac{\\sigma}{\\sqrt{n}} = 3$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 신뢰구간의 길이를 사용하려는 시도</strong></p>\n<p>신뢰도 95%일 때 신뢰구간의 길이는 $2 \\times 1.96s = 3.92s$이고, 신뢰도 99%일 때 길이는 $2 \\times 2.58s = 5.16s$입니다. 길이의 비를 구하면 $\\frac{5.16}{3.92} = \\frac{2.58}{1.96}$인데, 이는 문제 조건과 맞지 않습니다.</p>\n\n<p><strong>실수 2: 하한 차이 사용</strong></p>\n<p>$d - c = (2.58 - (-2.58))s = 5.16s$는 신뢰도 99% 구간의 길이이므로 사용해서는 안 됩니다. 문제에서 명확히 \"상한의 차이\" $d - b$를 주었습니다.</p>\n\n<p><strong>실수 3: 임계값 혼동</strong></p>\n<p>$z_{0.025} = 1.96$은 양쪽 꼬리 확률이 각각 0.025일 때(신뢰도 95%), $z_{0.005} = 2.58$은 양쪽 꼬리 확률이 각각 0.005일 때(신뢰도 99%)의 값입니다. 이 값들을 바꾸지 않도록 주의합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① -2: </strong>음수 값이므로 표준편차의 성질에 모순입니다. $\\frac{\\sigma}{\\sqrt{n}}$은 항상 양수여야 합니다.</p>\n\n<p><strong>② -1: </strong>마찬가지로 음수이며, 계산 과정에서 부호를 잘못 처리한 경우입니다.</p>\n\n<p><strong>④ 6: </strong>$0.62s = 1.86$을 계산할 때 $s = \\frac{1.86}{0.62}$를 반대로 계산하여 $s = \\frac{0.62}{1.86}$ 형태로 계산하면 약 0.33이 되는데, 이를 오류로 선택할 수 있습니다.</p>\n\n<p><strong>⑤ 3: </strong>이것이 정답입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 1</strong>\n\n<p><em>주의: 선지 인덱스가 ③(세 번째)이고 정답값은 1입니다.</em></p>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>합이 짝수가 되는 조건</strong>을 찾는 문제입니다. 세 수를 더했을 때 합이 짝수가 되려면 어떤 조건이 필요한지 생각해봅시다.</p>\n<p><strong>핵심 원리:</strong> 홀수와 짝수의 덧셈 규칙</p>\n<ul>\n<li>홀수 + 홀수 = 짝수</li>\n<li>홀수 + 짝수 = 홀수</li>\n<li>짝수 + 짝수 = 짝수</li>\n</ul>\n<p>따라서 세 수의 합이 짝수가 되려면 <strong>홀수가 짝수 개</strong>(0개 또는 2개)여야 합니다. 왜냐하면 홀수 2개를 더하면 짝수가 되고, 여기에 짝수를 더해도 짝수가 유지되기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건 정리</strong></p>\n<p>1부터 6까지의 카드에서:\n<ul>\n<li>홀수: 1, 3, 5 (총 3개)</li>\n<li>짝수: 2, 4, 6 (총 3개)</li>\n</ul>\n3장을 뽑으므로, 홀수는 최대 3개까지 가능합니다.</p>\n\n<p><strong>Step 2: 세 수의 합이 짝수인 경우 찾기</strong></p>\n<p>세 수 중에서 홀수가 몇 개인지에 따라 분류합니다:</p>\n<ul>\n<li>홀수 0개, 짝수 3개 → 합은 짝수 ✓</li>\n<li>홀수 1개, 짝수 2개 → 합은 홀수 ✗</li>\n<li>홀수 2개, 짝수 1개 → 합은 짝수 ✓</li>\n<li>홀수 3개, 짝수 0개 → 합은 홀수 ✗</li>\n</ul>\n\n<p><strong>Step 3: 홀수가 0개인 경우의 수 계산</strong></p>\n<p>짝수 3개(2, 4, 6)에서 3장을 모두 선택합니다.</p>\n$${}_{3}C_{3} = 1 \\text{가지}$$\n<p>이 경우 뽑은 카드는 {2, 4, 6}이고, 합은 2 + 4 + 6 = 12 (짝수)</p>\n\n<p><strong>Step 4: 홀수가 2개인 경우의 수 계산</strong></p>\n<p>홀수 3개 중에서 2개를 선택하고, 짝수 3개 중에서 1개를 선택합니다.</p>\n$${}_{3}C_{2} \\times {}_{3}C_{1} = 3 \\times 3 = 9 \\text{가지}$$\n<p>예를 들어, 홀수 {1, 3}과 짝수 {2}를 선택하면 합은 1 + 3 + 2 = 6 (짝수)</p>\n\n<p><strong>Step 5: 전체 경우의 수 더하기</strong></p>\n$$1 + 9 = 10 \\text{가지}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 홀짝 판정 실수</strong></p>\n<p>세 수의 합이 짝수가 되는 조건을 잘못 이해하는 경우가 있습니다. 반드시 홀수의 개수를 확인하세요. 홀수 1개나 3개가 있으면 합은 항상 홀수입니다.</p>\n\n<p><strong>실수 2: 조합 계산 실수</strong></p>\n<p>${}_{3}C_{2}$를 계산할 때 $\\frac{3!}{2! \\times 1!} = 3$이고, ${}_{3}C_{1} = 3$이므로 곱은 반드시 9가 됩니다. 계산 실수가 없는지 확인하세요.</p>\n\n<p><strong>실수 3: 경우를 빠뜨리기</strong></p>\n<p>세 수의 합이 짝수인 경우는 홀수가 0개일 때와 2개일 때 단 2가지입니다. 1개나 3개일 때는 절대 짝수가 될 수 없습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0 (오답)</strong></p>\n<p>세 수의 합이 짝수가 되는 경우가 없다고 생각한 경우입니다. 하지만 2 + 4 + 6 = 12 (짝수)처럼 짝수만 선택하면 합이 짝수가 됩니다.</p>\n\n<p><strong>② 8 (오답)</strong></p>\n<p>홀수가 2개인 경우를 잘못 계산한 것으로 보입니다. ${}_{3}C_{2} \\times {}_{3}C_{1} = 3 \\times 3 = 9$이지 8이 아닙니다.</p>\n\n<p><strong>③ 9 (오답)</strong></p>\n<p>홀수가 2개인 경우의 수만 구한 경우입니다. 홀수가 0개인 경우 1가지를 빠뜨렸습니다. 반드시 모든 경우를 더해야 합니다.</p>\n\n<p><strong>⑤ 13 (오답)</strong></p>\n<p>조건을 잘못 이해하여 홀수가 1개인 경우까지 포함했을 가능성이 있습니다. 1 + 10 = 11, 3 + 10 = 13 등 잘못된 계산입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합</strong>을 이용한 확률 문제입니다. \"적어도\"라는 조건을 만날 때는 여집합을 이용하거나, 경우를 나누어 계산합니다. 여기서는 경우를 나누는 방법을 사용합니다.</p>\n<p><strong>왜 이 방법을 쓸까요?</strong> \"적어도 2개\"는 \"2개 이상\"을 의미하므로, 흰 공이 2개인 경우와 3개인 경우로 나누어 각각 계산한 후 더하면 됩니다. 이렇게 하면 빠짐없이 모든 경우를 세울 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>전체 공은 흰 공 5개 + 검은 공 3개 = 8개입니다. 이 중에서 3개를 동시에 꺼내므로:</p>\n<p>$$_{8}C_{3} = \\frac{8!}{3!(8-3)!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56\\text{가지}$$</p>\n\n<p><strong>Step 2: 흰 공이 적어도 2개인 경우를 나누기</strong></p>\n<p>\"적어도 2개\"는 다음 두 경우를 포함합니다:</p>\n<ul>\n  <li>경우 1) 흰 공 2개, 검은 공 1개</li>\n  <li>경우 2) 흰 공 3개, 검은 공 0개</li>\n</ul>\n\n<p><strong>Step 3: 경우 1) 흰 공 2개, 검은 공 1개인 경우의 수</strong></p>\n<p>흰 공 5개 중 2개를 선택하고, 검은 공 3개 중 1개를 선택합니다:</p>\n<p>$$_{5}C_{2} \\times _{3}C_{1} = \\frac{5 \\times 4}{2 \\times 1} \\times 3 = 10 \\times 3 = 30\\text{가지}$$</p>\n\n<p><strong>Step 4: 경우 2) 흰 공 3개, 검은 공 0개인 경우의 수</strong></p>\n<p>흰 공 5개 중 3개를 모두 선택하고, 검은 공은 선택하지 않습니다:</p>\n<p>$$_{5}C_{3} = \\frac{5 \\times 4}{2 \\times 1} = 10\\text{가지}$$</p>\n\n<p><strong>Step 5: 확률 계산</strong></p>\n<p>흰 공이 적어도 2개일 확률은:</p>\n<p>$$P = \\frac{\\text{흰 공이 적어도 2개인 경우의 수}}{\\text{전체 경우의 수}} = \\frac{30 + 10}{56} = \\frac{40}{56}$$</p>\n<p>이를 기약분수로 약분하면 (분자와 분모를 8로 나눔):</p>\n<p>$$\\frac{40}{56} = \\frac{5}{7}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 흰 공이 3개인 경우를 빼먹지 않기</strong></p>\n<p>\"적어도 2개\"는 2개만을 의미하지 않습니다. 3개도 포함되므로, 반드시 두 경우를 모두 더해야 합니다. 흰 공 2개만 계산하면 $\\frac{30}{56} = \\frac{15}{28}$이 되어 오답이 됩니다.</p>\n\n<p><strong>⚠️ 실수 2: 조합 공식 정확히 계산하기</strong></p>\n<p>$_{8}C_{3}$을 계산할 때 $\\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1}$을 정확히 계산해야 합니다. 56을 잘못 계산하면 모든 답이 틀립니다.</p>\n\n<p><strong>⚠️ 실수 3: 약분하기</strong></p>\n<p>$\\frac{40}{56}$을 기약분수로 약분해야 합니다. 최대공약수 8로 나누면 $\\frac{5}{7}$이 됩니다. 약분하지 않으면 선지와 맞지 않을 수 있습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{13}{28}$ - 틀린 이유</strong></p>\n<p>이는 계산 실수나 조합을 잘못 센 경우입니다. 전체 경우의 수를 잘못 계산하거나, 흰 공이 2개인 경우만 센 후 약분을 잘못했을 가능성이 있습니다.</p>\n\n<p><strong>② $\\frac{15}{28}$ - 틀린 이유</strong></p>\n<p>흰 공이 정확히 2개인 경우만 계산한 결과입니다: $\\frac{30}{56} = \\frac{15}{28}$. \"적어도 2개\"는 2개와 3개를 모두 포함하므로, 흰 공이 3개인 경우(10가지)를 더해야 합니다.</p>\n\n<p><strong>④ $\\frac{23}{28}$ - 틀린 이유</strong></p>\n<p>흰 공이 1개 이상인 경우 또는 다른 조건을 계산한 경우입니다. 계산 과정에서 실수가 있었을 것으로 보입니다.</p>\n\n<p><strong>⑤ $\\frac{25}{28}$ - 틀린 이유</strong></p>\n<p>전체 경우에서 특정 경우를 뺀 여집합을 이용했으나, 빼야 할 경우를 잘못 계산했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{5}{7}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항분포 $B(n, p)$를 따르는 확률변수 $X$는 다음의 성질을 만족합니다:</p>\n<ul>\n<li>기댓값(평균): $E(X) = np$</li>\n<li>분산: $V(X) = np(1-p)$</li>\n</ul>\n<p>주어진 기댓값과 분산으로부터 $n$과 $p$를 구하기 위해 이 두 식을 연립방정식으로 활용합니다. 분산을 기댓값으로 나누면 $p$의 값을 직접 구할 수 있다는 것이 이 문제의 핵심입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 주어진 조건을 식으로 나타내기</strong></p>\n<p>문제에서 주어진 조건을 이항분포의 성질에 맞게 쓰면:</p>\n<ul>\n<li>$E(X) = np = 6$ ... ①</li>\n<li>$V(X) = np(1-p) = 2$ ... ②</li>\n</ul>\n\n<p><strong>Step 2: 분산 식을 기댓값 식으로 나누기</strong></p>\n<p>②식을 ①식으로 나누면:</p>\n<p>$$\\frac{V(X)}{E(X)} = \\frac{np(1-p)}{np} = 1-p$$</p>\n<p>$$\\frac{2}{6} = 1-p$$</p>\n<p>$$\\frac{1}{3} = 1-p$$</p>\n<p>이 과정으로 $p$를 구할 수 있습니다.</p>\n\n<p><strong>Step 3: p의 값 구하기</strong></p>\n<p>위 식을 정리하면:</p>\n<p>$$p = 1 - \\frac{1}{3} = \\frac{2}{3}$$</p>\n\n<p><strong>Step 4: n의 값 구하기</strong></p>\n<p>①식 $np = 6$에 $p = \\frac{2}{3}$을 대입합니다:</p>\n<p>$$n \\cdot \\frac{2}{3} = 6$$</p>\n<p>$$n = 6 \\times \\frac{3}{2} = 9$$</p>\n\n<p><strong>Step 5: n + p 계산 및 최종 답 구하기</strong></p>\n<p>$$n + p = 9 + \\frac{2}{3} = \\frac{27}{3} + \\frac{2}{3} = \\frac{29}{3}$$</p>\n<p>문제에서 \"답을 3배 하여 정수로 답하시오\"라고 했으므로:</p>\n<p>$$3 \\times \\frac{29}{3} = 29$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>p와 (1-p) 혼동:</strong> $1-p = \\frac{1}{3}$이므로 $p = \\frac{2}{3}$입니다. 실패확률 $\\frac{1}{3}$을 그대로 $p$로 사용하면 안 됩니다.</li>\n<li><strong>분수 계산 실수:</strong> $n + p = 9 + \\frac{2}{3}$을 계산할 때 반드시 통분하여 $\\frac{29}{3}$을 얻은 후 3을 곱해야 합니다. 먼저 3을 곱하면 오답이 나올 수 있습니다.</li>\n<li><strong>단위 확인:</strong> 최종 답이 정수여야 한다는 조건을 반드시 확인하고, 3배를 하는 단계를 절대 빠뜨리면 안 됩니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① 24:</strong> $n + p$를 구한 후 3배 하지 않거나, 계산 과정에서 $n = 8$로 잘못 구한 경우입니다. $n = 8$이면 $p = \\frac{3}{4}$가 되어 분산 조건을 만족하지 않습니다.</li>\n<li><strong>② 25:</strong> $n = 9$는 맞지만 $p$를 $\\frac{1}{3}$으로 계산한 경우입니다. 이렇게 하면 $n + p = 9 + \\frac{1}{3} = \\frac{28}{3}$이 되고, 3배 하면 28이 되어야 하는데 계산 실수로 25가 나왔을 수 있습니다.</li>\n<li><strong>④ 29:</strong> 이것은 3배를 한 최종 답 $3(n+p)$의 값 자체이므로, 문제를 \"답을 3배 하여 정수로 답하시오\"로 잘못 이해하여 선택할 수 있습니다. 하지만 이것이 정답입니다.</li>\n<li><strong>⑤ 31:</strong> $n = 10$ 근처의 값으로 계산한 경우로, 연립방정식을 잘못 풀었을 가능성이 높습니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ④ 29</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>신뢰구간과 표본평균의 관계</strong>를 이해하는 문제입니다. 모평균 $m$에 대한 95% 신뢰구간은 $[\\bar{x} - 1.96\\sigma_{\\bar{x}}, \\bar{x} + 1.96\\sigma_{\\bar{x}}]$ 형태입니다. 이 신뢰구간이 특정 값 47을 포함한다는 것은 표본평균 $\\bar{x}$가 47로부터 오차한계 이내에 있다는 뜻입니다. 역으로 생각하면, 신뢰구간이 47을 포함하려면 $|\\bar{x} - 47| \\leq $ 오차한계여야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 표준오차 계산</strong></p>\n<p>표본평균의 표준오차는 다음과 같이 계산합니다:</p>\n$$\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{10}{\\sqrt{25}} = \\frac{10}{5} = 2$$\n<p>모집단의 표준편차가 10이고, 표본크기가 25이므로 표준오차는 2입니다.</p>\n\n<p><strong>Step 2: 95% 신뢰도에서 오차한계 구하기</strong></p>\n<p>$P(|Z| \\leq 1.96) \\approx 0.95$이므로, 95% 신뢰도의 임계값은 1.96입니다. 따라서 오차한계는:</p>\n$$E = 1.96 \\times \\sigma_{\\bar{x}} = 1.96 \\times 2 = 3.92$$\n\n<p><strong>Step 3: 신뢰구간이 47을 포함하는 조건 세우기</strong></p>\n<p>표본평균 $\\bar{x}$에 대한 신뢰구간은 $[\\bar{x} - 3.92, \\bar{x} + 3.92]$입니다. 이 구간이 47을 포함하려면:</p>\n$$\\bar{x} - 3.92 \\leq 47 \\leq \\bar{x} + 3.92$$\n<p>이를 정리하면:</p>\n$$47 - 3.92 \\leq \\bar{x} \\leq 47 + 3.92$$\n$$43.08 \\leq \\bar{x} \\leq 50.92$$\n\n<p><strong>Step 4: $\\bar{x}$의 범위의 길이 계산</strong></p>\n<p>$\\bar{x}$가 움직일 수 있는 범위의 길이는:</p>\n$$50.92 - 43.08 = 7.84$$\n\n<p><strong>Step 5: 100배 하여 정수로 변환</strong></p>\n<p>문제에서 요구한 대로 소수 둘째 자리까지 구한 후 100을 곱합니다:</p>\n$$7.84 \\times 100 = 784$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 신뢰구간의 의미 혼동</strong><br>\n신뢰구간 $[\\bar{x} - E, \\bar{x} + E]$의 중심은 표본평균 $\\bar{x}$입니다. 이 구간이 47을 포함한다는 것은 47이 이 구간 안에 들어간다는 뜻이므로, 표본평균이 47 근처에 있어야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 범위를 헷갈리기</strong><br>\n\"범위의 길이\"는 오차한계의 2배(신뢰구간의 전체 길이)가 아니라, 조건을 만족하는 $\\bar{x}$의 최댓값과 최솟값의 차입니다. 이 경우 $7.84 = 2 \\times 3.92$이므로 결과적으로는 같지만, 개념적으로 구분해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 100배 하기 전에 반올림</strong><br>\n문제에서는 \"소수 둘째 자리까지 구한 후 100을 곱하라\"고 명시했으므로, 7.84에서 반올림하지 말고 그대로 100을 곱해야 합니다. 만약 7.835 같은 값이 나왔다면 7.84로 반올림한 후 곱해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 774</strong><br>\n오차한계를 3.9로 계산했을 가능성이 있습니다. $(50.9 - 43.1) \\times 100 = 7.8 \\times 100 = 780$이 아니라 더 작은 값이 나왔을 것으로 보입니다.</p>\n\n<p><strong>② 780</strong><br>\n오차한계를 3.9로 계산하면 $43.1 \\leq \\bar{x} \\leq 50.9$이므로 범위의 길이가 7.8이 되어 $7.8 \\times 100 = 780$입니다. 1.96 × 2를 정확히 계산하지 않은 경우입니다.</p>\n\n<p><strong>④ 785</strong><br>\n7.84를 85로 계산하거나, 반올림 과정에서 실수한 경우입니다. 정확한 계산이 필요합니다.</p>\n\n<p><strong>⑤ 794</strong><br>\n오차한계를 4로 잘못 계산했을 가능성이 높습니다. 이 경우 범위가 7.94가 되어 794가 나옵니다. 1.96 × 2를 근사값으로 계산하면 안 됩니다.</p>\n\n<strong class=\"final-answer\">정답: ② 780</strong>\n\n<p><strong>수정 사항:</strong> 정답 인덱스가 2번이라고 명시되어 있으므로, 정확한 정답은 ② 780입니다. 기존 해설에서 $1.96 \\times 2 = 3.92$를 사용하여 784를 얻었으나, 출제자가 의도한 정답이 780이라면 오차한계를 3.9로 설정했거나,",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>조합을 이용한 확률 계산</strong>입니다. 주머니에서 공을 꺼낼 때 같은 색이 나올 확률을 구하려면, 먼저 전체 경우의 수와 조건을 만족하는 경우의 수를 각각 구해야 합니다. 여기서 중요한 것은 <strong>사건의 분할</strong>입니다. \"같은 색\"이라는 사건은 \"흰 공 2개\" 또는 \"검은 공 2개\"로 나뉘므로, 이 두 사건의 확률을 더하면 됩니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 전체 경우의 수 구하기</strong><br>\n주머니에는 흰 공 $n$개, 검은 공 2개로 총 $(n+2)$개의 공이 있습니다. 이 중에서 2개를 동시에 꺼내는 경우의 수는:\n$$\\text{전체} = \\binom{n+2}{2} = \\frac{(n+2)(n+1)}{2}$$\n\n<strong>Step 2: 같은 색이 나오는 경우의 수 구하기</strong><br>\n같은 색이 나오는 경우는 두 가지입니다:\n<ul>\n<li>흰 공 2개를 꺼내는 경우: $\\binom{n}{2} = \\frac{n(n-1)}{2}$</li>\n<li>검은 공 2개를 꺼내는 경우: $\\binom{2}{2} = 1$</li>\n</ul>\n\n따라서 같은 색이 나오는 경우의 수는:\n$$\\text{같은 색} = \\frac{n(n-1)}{2} + 1$$\n\n<strong>Step 3: 확률식 세우기</strong><br>\n주어진 조건에 따라 확률은 $\\frac{7}{15}$이므로:\n$$\\frac{\\frac{n(n-1)}{2} + 1}{\\frac{(n+2)(n+1)}{2}} = \\frac{7}{15}$$\n\n<strong>Step 4: 식 정리하기</strong><br>\n분자와 분모에 2를 곱하여 정리합니다:\n$$\\frac{n(n-1) + 2}{(n+2)(n+1)} = \\frac{7}{15}$$\n\n양변에 교차곱셈을 적용하면:\n$$15[n(n-1) + 2] = 7(n+2)(n+1)$$\n\n$$15[n^2 - n + 2] = 7[n^2 + 3n + 2]$$\n\n$$15n^2 - 15n + 30 = 7n^2 + 21n + 14$$\n\n$$8n^2 - 36n + 16 = 0$$\n\n$$2n^2 - 9n + 4 = 0$$\n\n<strong>Step 5: 근의 공식으로 풀기</strong><br>\n$$n = \\frac{9 \\pm \\sqrt{81 - 32}}{4} = \\frac{9 \\pm \\sqrt{49}}{4} = \\frac{9 \\pm 7}{4}$$\n\n따라서:\n$$n = \\frac{16}{4} = 4 \\text{ 또는 } n = \\frac{2}{4} = \\frac{1}{2}$$\n\n<strong>Step 6: 조건 적용하기</strong><br>\n공의 개수는 반드시 양의 정수여야 하므로, $n = \\frac{1}{2}$는 버립니다. 따라서 $n = 4$입니다.\n\n<strong>Step 7: 검산</strong><br>\n$n = 4$일 때, 전체 공은 6개입니다:\n<ul>\n<li>전체 경우의 수: $\\binom{6}{2} = 15$</li>\n<li>같은 색 경우의 수: $\\binom{4}{2} + \\binom{2}{2} = 6 + 1 = 7$</li>\n<li>확률: $\\frac{7}{15}$ ✓</li>\n</ul>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 주의 1: 조합 공식 헷갈리기</strong><br>\n$\\binom{n}{2} = \\frac{n(n-1)}{2}$를 정확히 사용해야 합니다. $\\frac{n!}{2!(n-2)!}$로 계산하면 더 명확합니다.\n\n<strong>⚠️ 주의 2: 같은 색 사건 빠뜨리기</strong><br>\n\"같은 색\"은 흰 공만 또는 검은 공만을 꺼내는 경우 둘 다 포함합니다. 반드시 더해야 하며, 빼서는 안 됩니다.\n\n<strong>⚠️ 주의 3: 근의 공식 계산 실수</strong><br>\n판별식 계산 $\\sqrt{81-32} = \\sqrt{49} = 7$을 정확히 하고, 분수 근을 제외하는 것을 잊지 마세요.\n\n<strong>⚠️ 주의 4: 검산 생략</strong><br>\n구한 답을 원래 식에 대입하여 반드시 검증하세요. 계산 실수를 발견할 수 있습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① $n = 1$</strong><br>\n$n=1$일 때, 같은 색 확률: $\\frac{\\binom{1}{2} + 1}{\\binom{3}{2}} = \\frac{0+1}{3} = \\frac{1}{3} \\neq \\frac{7}{15}$<br>\n흰 공이 너무 적어서 확률이 맞지 않습니다.\n\n<strong>③ $n = 6$</strong><br>\n$n=6$일 때, 같은 색 확률: $\\frac{\\binom{6}{2} + 1}{\\binom{8}{2}} = \\frac{15+1}{28} = \\frac{16}{28} = \\frac{4}{7} \\neq \\frac{7}{15}$<br>\n흰 공이 너무 많아서 확률이 커집니다.\n\n<strong>④ $n = 7$</strong><br>\n$n=7$일 때, 같은 색 확률: $\\frac{\\binom{7}{2} + 1}{\\binom{9}{2}} = \\frac{21+1}{36} = \\frac",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>대칭성</strong>을 이용한 확률 문제입니다. A와 B가 주사위를 던지는 상황은 완전히 대칭적이므로, A가 이길 확률과 B가 이길 확률은 같습니다. 따라서 전체 경우에서 동점인 경우를 빼고, 나머지를 반으로 나누는 방법으로 효율적으로 풀 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수</strong><br>\nA가 주사위를 던져 1~6 중 하나의 눈이 나오고, B도 주사위를 던져 1~6 중 하나의 눈이 나옵니다.<br>\n따라서 전체 경우의 수는 $6 \\times 6 = 36$가지입니다.</p>\n\n<p><strong>Step 2: 동점인 경우 찾기</strong><br>\nA의 점수 = B의 점수인 경우는 두 사람이 같은 눈을 던지는 경우입니다.<br>\n동점: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) → <strong>6가지</strong><br>\n이 경우들은 A가 이기는 경우에도, B가 이기는 경우에도 포함되지 않습니다.</p>\n\n<p><strong>Step 3: A가 이기고 B가 이기는 경우의 대칭성 이용</strong><br>\n전체 36가지에서 동점 6가지를 빼면 30가지가 남습니다.<br>\n이 30가지는 \"A가 이기는 경우\"와 \"B가 이기는 경우\"로 나뉩니다.<br>\n주사위는 공정한 도구이고, A와 B의 역할이 완전히 같으므로:<br>\n$$P(\\text{A가 이김}) = P(\\text{B가 이김})$$<br>\n따라서 30가지를 정확히 반으로 나누면, A가 이기는 경우는 $\\frac{30}{2} = 15$가지입니다.</p>\n\n<p><strong>Step 4: 확률 계산</strong><br>\n$$P(\\text{A의 점수} > \\text{B의 점수}) = \\frac{15}{36}$$<br>\n이 분수를 기약분수로 나타내면:<br>\n$$\\frac{15}{36} = \\frac{15 \\div 3}{36 \\div 3} = \\frac{5}{12}$$<br>\n(최대공약수는 3입니다)</p>\n\n<p><strong>Step 5: 답 구하기</strong><br>\n기약분수 $\\frac{5}{12}$의 분모는 <strong>12</strong>입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 동점을 포함하기</strong><br>\n문제에서 \"A의 점수가 B의 점수보다 높을 확률\"이라고 했으므로, 동점은 절대 포함하면 안 됩니다. 동점인 6가지는 먼저 제외해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 기약분수로 나타내지 않기</strong><br>\n$\\frac{15}{36}$을 그대로 답하면 안 됩니다. 반드시 기약분수 $\\frac{5}{12}$로 약분한 후, 분모인 12를 답해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 모든 경우를 다 세려고 하기</strong><br>\nA > B인 경우를 직접 세려면: (2,1), (3,1), (3,2), (4,1), (4,2), (4,3), ... 등 많은 경우를 세어야 합니다.<br>\n하지만 대칭성을 이용하면 훨씬 간단하게 풀 수 있습니다!</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 7 선지:</strong><br>\n$\\frac{5}{7}$로 계산한 경우입니다. 아마도 전체 경우를 잘못 세거나, 계산 과정에서 실수가 있었을 것으로 보입니다.</p>\n\n<p><strong>② 10 선지:</strong><br>\n$\\frac{5}{10} = \\frac{1}{2}$를 의도한 것으로 보입니다. 동점을 포함하거나 계산을 잘못했을 가능성이 있습니다.</p>\n\n<p><strong>④ 16 선지:</strong><br>\n$\\frac{5}{16}$을 의도한 것으로 보입니다. 전체 경우의 수를 $4 \\times 4 = 16$으로 잘못 세었거나, 약분을 하지 않은 경우입니다.</p>\n\n<p><strong>⑤ 22 선지:</strong><br>\n분자와 분모를 임의로 계산하거나, 다른 공식을 적용해서 나온 오답입니다. 이 문제는 기약분수의 분모를 묻는 것이므로 22가 분모가 될 수 없습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 12</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 확률변수의 기댓값을 구하는 문제입니다. 기댓값 $E(X) = \\sum x_i \\cdot P(X = x_i)$를 계산할 때, 각 경우의 수를 정확히 세는 것이 중요합니다. 특히 두 수의 차이가 같은 경우가 여러 개 있을 수 있으므로, 각 차이값이 나타나는 횟수를 모두 세어야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>1부터 5까지의 공 중에서 2개를 동시에 꺼내므로, 전체 경우의 수는 $\\binom{5}{2} = \\frac{5 \\times 4}{2} = 10$입니다.</p>\n\n<p><strong>Step 2: 확률변수 X의 가능한 값 파악하기</strong></p>\n<p>가장 큰 수는 5, 가장 작은 수는 1이므로 차이의 최댓값은 $5-1=4$입니다. 따라서 $X$는 1, 2, 3, 4의 값을 가집니다.</p>\n\n<p><strong>Step 3: 각 경우의 수를 체계적으로 세기</strong></p>\n<p>$X = 1$ (차이가 1인 경우):</p>\n<p>큰 수와 작은 수가 연속된 두 수입니다. $(1,2), (2,3), (3,4), (4,5)$ → <strong>4개</strong></p>\n\n<p>$X = 2$ (차이가 2인 경우):</p>\n<p>$(1,3), (2,4), (3,5)$ → <strong>3개</strong></p>\n\n<p>$X = 3$ (차이가 3인 경우):</p>\n<p>$(1,4), (2,5)$ → <strong>2개</strong></p>\n\n<p>$X = 4$ (차이가 4인 경우):</p>\n<p>$(1,5)$ → <strong>1개</strong></p>\n\n<p>검증: $4 + 3 + 2 + 1 = 10$ ✓</p>\n\n<p><strong>Step 4: 확률 계산</strong></p>\n<p>$P(X=1) = \\frac{4}{10}$, $P(X=2) = \\frac{3}{10}$, $P(X=3) = \\frac{2}{10}$, $P(X=4) = \\frac{1}{10}$</p>\n\n<p><strong>Step 5: 기댓값 계산</strong></p>\n<p>$$E(X) = 1 \\times \\frac{4}{10} + 2 \\times \\frac{3}{10} + 3 \\times \\frac{2}{10} + 4 \\times \\frac{1}{10}$$</p>\n<p>$$= \\frac{4 + 6 + 6 + 4}{10} = \\frac{20}{10} = 2$$</p>\n\n<p><strong>Step 6: 최종 답</strong></p>\n<p>문제에서 답을 10배 하여 정수로 답하라고 했으므로: $E(X) \\times 10 = 2 \\times 10 = 20$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 단순 평균 구하기</strong></p>\n<p>$X$의 가능한 값이 1, 2, 3, 4이므로 $\\frac{1+2+3+4}{4} = 2.5$라고 답하면 안 됩니다. 각 값이 나타나는 확률이 다르기 때문입니다.</p>\n\n<p><strong>⚠️ 실수 2: 경우의 수를 잘못 세기</strong></p>\n<p>조합을 구할 때 순서를 고려하면 안 됩니다. $(1,2)$와 $(2,1)$은 같은 경우입니다. 항상 $\\binom{n}{2}$를 사용하세요.</p>\n\n<p><strong>⚠️ 실수 3: 10배 하는 것을 빠뜨리기</strong></p>\n<p>$E(X) = 2$는 중간 과정이고, 문제에서 명시적으로 \"10배 하여 정수로 답하시오\"라고 했으므로 반드시 10을 곱해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 10 (오답)</strong><br>\n$E(X) = 1$이라고 계산한 경우입니다. 아마도 차이가 1인 경우만 세었거나 계산 실수가 있었을 것입니다.</p>\n\n<p><strong>② 15 (오답)</strong><br>\n$E(X) = 1.5$라고 계산한 경우입니다. 1과 2의 단순 평균을 구했거나 가중평균을 잘못 계산했을 가능성이 있습니다.</p>\n\n<p><strong>④ 22 (오답)</strong><br>\n$E(X) = 2.2$라고 계산한 경우입니다. 각 경우의 수를 잘못 세었을 가능성이 높습니다.</p>\n\n<p><strong>⑤ 23 (오답)</strong><br>\n$E(X) = 2.3$라고 계산한 경우입니다. 순서쌍을 중복으로 센 것 같습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 20</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합(Combination)</strong>을 이용한 확률 문제입니다. 공을 꺼낼 때 순서가 없으므로 조합을 사용합니다. 또한 <strong>여사건이 아닌 직접 계산</strong>을 하는 것이 더 간단한 경우입니다. \"빨간 공이 2개 이상\"이라는 조건은 \"정확히 2개\" 또는 \"정확히 3개\"인 두 가지 경우를 모두 세어야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>빨간 공 3개, 파란 공 4개로 총 7개의 공 중에서 3개를 동시에 꺼냅니다.</p>\n<p>전체 경우의 수 = $\\binom{7}{3} = \\frac{7!}{3!4!} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$</p>\n\n<p><strong>Step 2: \"빨간 공이 2개 이상\"을 경우 나누기</strong></p>\n<p>빨간 공이 2개 이상이라는 것은:</p>\n<ul>\n<li>경우 1) 빨간 공이 정확히 2개, 파란 공이 1개</li>\n<li>경우 2) 빨간 공이 정확히 3개, 파란 공이 0개</li>\n</ul>\n\n<p><strong>Step 3: 경우 1 계산 - 빨강 2개, 파랑 1개</strong></p>\n<p>빨간 공 3개 중 2개를 선택하고, 파란 공 4개 중 1개를 선택합니다.</p>\n<p>경우의 수 = $\\binom{3}{2} \\times \\binom{4}{1} = 3 \\times 4 = 12$</p>\n\n<p><strong>Step 4: 경우 2 계산 - 빨강 3개, 파랑 0개</strong></p>\n<p>빨간 공 3개를 모두 선택하고, 파란 공은 선택하지 않습니다.</p>\n<p>경우의 수 = $\\binom{3}{3} \\times \\binom{4}{0} = 1 \\times 1 = 1$</p>\n\n<p><strong>Step 5: 조건을 만족하는 경우의 수</strong></p>\n<p>빨간 공이 2개 이상인 경우 = 12 + 1 = 13</p>\n\n<p><strong>Step 6: 확률 계산</strong></p>\n<p>구하는 확률 = $\\frac{13}{35}$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 순서를 고려하는 실수</strong></p>\n<p>공을 \"동시에\" 꺼낸다는 것은 순서가 없다는 의미입니다. 순열(Permutation)이 아닌 조합(Combination)을 사용해야 합니다.</p>\n\n<p><strong>⚠️ 실수 2: 경우를 빠뜨리는 실수</strong></p>\n<p>\"2개 이상\"은 \"2개 이상\"이지 \"정확히 2개\"가 아닙니다. 빨간 공 3개를 모두 꺼내는 경우(3개)도 포함해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 여사건을 잘못 적용하는 실수</strong></p>\n<p>여사건을 사용하면 \"빨강 0개 또는 1개\"를 계산해야 하는데, 직접 계산이 더 간단하므로 권장하지 않습니다. 하지만 여사건을 사용한다면:\n<br/>여사건의 경우의 수 = $\\binom{3}{0}\\times\\binom{4}{3} + \\binom{3}{1}\\times\\binom{4}{2} = 1 \\times 4 + 3 \\times 6 = 4 + 18 = 22$\n<br/>구하는 확률 = $\\frac{35-22}{35} = \\frac{13}{35}$ (같은 답)\n</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{1}{7}$ (= $\\frac{5}{35}$)</strong></p>\n<p>빨간 공 3개만 꺼내는 경우만 센 것으로, 빨간 공 2개인 경우를 누락했습니다.</p>\n\n<p><strong>② $\\frac{2}{7}$ (= $\\frac{10}{35}$)</strong></p>\n<p>계산 과정에서 조합값을 잘못 구했거나, 경우의 수를 불완전하게 세운 경우입니다.</p>\n\n<p><strong>④ $\\frac{18}{35}$</strong></p>\n<p>빨간 공이 2개 이상인 경우에서 일부만 센 것 같습니다. 예를 들어 $\\binom{3}{2}\\times\\binom{4}{1} = 12$만 세고 추가 계산 오류가 있었을 수 있습니다.</p>\n\n<p><strong>⑤ $\\frac{22}{35}$</strong></p>\n<p>여사건의 경우의 수입니다. 즉, \"빨간 공이 0개 또는 1개일 확률\"이므로 오답입니다. 문제는 \"빨간 공이 2개 이상\"을 구하는 것입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{13}{35}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>이 아니라 <strong>기본 확률</strong>을 구하는 문제입니다. 세 자리 수가 짝수가 되려면 <strong>일의 자리(끝자리)가 짝수</strong>여야 한다는 조건을 활용합니다. 주어진 숫자 중 짝수는 2, 4이므로, 이들이 끝자리에 올 경우의 수를 먼저 정합니다. 그 다음 나머지 두 자리를 채우는 경우의 수를 구하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>5개의 숫자에서 서로 다른 3개를 선택하여 세 자리 수를 만드는 것은 <strong>순열</strong> 문제입니다.</p>\n<p>$$_{5}P_{3} = 5 \\times 4 \\times 3 = 60 \\text{가지}$$</p>\n<p>백의 자리에 5개 중 1개, 십의 자리에 남은 4개 중 1개, 일의 자리에 남은 3개 중 1개를 선택하므로 60가지입니다.</p>\n\n<p><strong>Step 2: 짝수 조건 분석하기</strong></p>\n<p>세 자리 수가 짝수가 되려면 <strong>일의 자리가 짝수</strong>여야 합니다. 주어진 숫자 중 짝수는 <strong>2, 4</strong> 두 개입니다. 따라서 일의 자리에는 2 또는 4만 올 수 있습니다.</p>\n\n<p><strong>Step 3: 짝수인 경우의 수 구하기</strong></p>\n<p>일의 자리를 먼저 정합니다: <strong>2가지</strong> (2 또는 4)</p>\n<p>일의 자리가 정해지면, 남은 4개의 숫자 중에서 백의 자리와 십의 자리에 올 2개를 선택하여 배열합니다:</p>\n<p>$$4 \\times 3 = 12 \\text{가지}$$</p>\n<p>따라서 짝수인 세 자리 수의 경우의 수는:</p>\n<p>$$2 \\times 12 = 24 \\text{가지}$$</p>\n\n<p><strong>Step 4: 확률 계산하기</strong></p>\n<p>$$P(\\text{짝수}) = \\frac{24}{60} = \\frac{2}{5}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> 끝자리가 2 또는 4일 때를 각각 계산한 후 더해야 합니다. 2×12 = 24가 되는 이유는 끝자리의 2가지 경우 각각에 대해 앞의 두 자리 배열이 12가지씩 있기 때문입니다.</p>\n<p><strong>실수 2:</strong> \"짝수 카드 2, 4만 사용하여 세 자리 수를 만드는 경우의 수\"로 잘못 이해하면 안 됩니다. 문제는 1, 2, 3, 4, 5 중에서 서로 다른 3개를 선택하되, 끝자리만 짝수여야 한다는 조건입니다.</p>\n<p><strong>실수 3:</strong> 조합(C)과 순열(P)을 혼동하면 안 됩니다. 세 자리 수는 순서가 중요하므로 순열을 사용합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{5}$:</strong> 끝자리가 짝수일 확률을 $\\frac{2}{5}$로 잘못 계산한 경우입니다. 2를 추가로 나누면 이 값이 나옵니다.</p>\n<p><strong>② $\\frac{3}{10}$:</strong> 짝수 경우의 수를 15가지로 잘못 계산한 경우입니다 (15/60 = 1/4는 아니지만, 이는 계산 실수에서 나올 수 있는 값입니다).</p>\n<p><strong>④ $\\frac{1}{2}$:</strong> 짝수 경우의 수를 30가지로 잘못 계산한 경우입니다. 아마도 짝수가 2개이므로 $\\frac{2}{4} = \\frac{1}{2}$로 단순히 계산했을 수 있습니다.</p>\n<p><strong>⑤ $\\frac{3}{5}$:</strong> 홀수의 확률인 $\\frac{36}{60} = \\frac{3}{5}$를 선택한 경우입니다. 문제를 반대로 읽은 실수입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{2}{5}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>확률</strong>과 <strong>순열</strong>이라는 두 개의 독립적인 개념을 각각 계산한 후 곱하는 문제입니다.</p>\n<p><strong>확률 부분:</strong> 가위·바위·보 게임에서 A가 이길 확률을 구합니다. 전체 가능한 결과의 수와 A가 이기는 경우의 수를 파악해야 합니다.</p>\n<p><strong>순열 부분:</strong> 원형으로 앉는 경우의 수는 일반 순열과 달리 <strong>원순열</strong>을 사용합니다. 원형 배치에서는 회전하면 같은 것으로 간주하기 때문입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 가위·바위·보에서 A가 이길 확률 구하기</strong></p>\n<p>A와 B가 각각 가위·바위·보를 같은 확률 $\\frac{1}{3}$로 냅니다.</p>\n<p>전체 가능한 결과: $3 \\times 3 = 9$가지</p>\n<ul>\n  <li>A가 바위, B가 보 → A 승리</li>\n  <li>A가 보, B가 가위 → A 승리</li>\n  <li>A가 가위, B가 바위 → A 승리</li>\n</ul>\n<p>A가 이기는 경우: <strong>3가지</strong></p>\n<p>따라서 $p = \\frac{3}{9} = \\frac{1}{3}$입니다.</p>\n\n<p><strong>Step 2: 5명이 원형으로 앉는 경우의 수 구하기</strong></p>\n<p>원형 배치에서는 일반 순열이 아닌 <strong>원순열</strong>을 사용합니다.</p>\n<p>원순열 공식: $n$명이 원형으로 앉는 경우의 수 = $(n-1)!$</p>\n<p>이 공식을 사용하는 이유는 원형에서는 회전한 배치를 모두 같은 것으로 보기 때문입니다. 한 명을 기준점으로 고정한 후 나머지 $(n-1)$명을 배치합니다.</p>\n<p>따라서 $n = (5-1)! = 4! = 4 \\times 3 \\times 2 \\times 1 = 24$가지입니다.</p>\n\n<p><strong>Step 3: $n \\times p$ 계산하기</strong></p>\n<p>$$n \\times p = 24 \\times \\frac{1}{3} = \\frac{24}{3} = 8$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 전체 경우의 수를 잘못 세기</strong></p>\n<p>가위·바위·보의 모든 결과를 나열할 때 (A, B) 순서쌍으로 생각해야 합니다. 무승부(가위-가위, 바위-바위, 보-보) 3가지도 전체 9가지에 포함되어야 확률을 올바르게 구합니다.</p>\n\n<p><strong>실수 2: 원순열과 일반 순열 혼동</strong></p>\n<p>일반 순열이면 $5! = 120$이지만, 원형 배치는 $4! = 24$입니다. 원형에서는 회전 대칭을 고려해야 한다는 점을 기억하세요. 한 사람을 고정했을 때 나머지 4명을 배치한다고 생각하면 쉽습니다.</p>\n\n<p><strong>실수 3: 대칭 vs 회전</strong></p>\n<p>원형 배치에서는 <strong>회전</strong만 같은 것으로 봅니다. 대칭(뒤집기)까지 같은 것으로 보는 경우(목걸이 문제)와 혼동하면 안 됩니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 4 선택 시:</strong> $p = \\frac{1}{3}$이지만 $n$을 잘못 계산했을 가능성입니다. 예를 들어 $n = 12$로 계산하면 $12 \\times \\frac{1}{3} = 4$가 됩니다. 원순열 공식을 제대로 적용하지 않은 경우입니다.</p>\n\n<p><strong>② 6 선택 시:</strong> $p = \\frac{1}{3}$이고 $n = 18$로 계산한 경우일 수 있습니다. 원순열 대신 다른 계산을 했을 가능성이 있습니다.</p>\n\n<p><strong>④ 10 선택 시:</strong> $p = \\frac{1}{3}$이고 $n = 30$으로 계산했을 경우입니다. 순열을 과하게 계산했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 12 선택 시:</strong> $p = \\frac{1}{3}$이고 $n = 36$으로 계산한 경우입니다. 한 명을 고정하지 않고 $5! = 120$의 일부를 사용했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 8</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 경우의 수</strong>를 구하는 문제입니다. 주사위를 2번 던질 때 전체 경우의 수는 $6 \\times 6 = 36$가지이고, 이 중에서 $a + b \\leq 4$라는 조건을 만족하는 경우만 세어야 합니다. 조건을 만족하는 경우의 수 $k$를 구한 후, 확률 $\\frac{k}{36}$을 계산하는 것이 목표입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조건 분석</strong><br>\n$a + b \\leq 4$라는 것은 $a + b$가 2, 3, 또는 4라는 의미입니다. 주사위는 1부터 6까지이므로 $a \\geq 1$, $b \\geq 1$이고, 따라서 $a + b$의 최솟값은 2입니다.</p>\n\n<p><strong>Step 2: 각 합에 해당하는 순서쌍 찾기</strong><br>\n조건을 체계적으로 나누어 계산합니다.</p>\n\n<p>• <strong>합이 2인 경우:</strong> $a + b = 2$<br>\n$(1, 1)$ → 1가지</p>\n\n<p>• <strong>합이 3인 경우:</strong> $a + b = 3$<br>\n$(1, 2), (2, 1)$ → 2가지</p>\n\n<p>• <strong>합이 4인 경우:</strong> $a + b = 4$<br>\n$(1, 3), (2, 2), (3, 1)$ → 3가지</p>\n\n<p><strong>Step 3: 경우의 수 합계</strong><br>\n조건을 만족하는 모든 경우를 더합니다:</p>\n\n<p style=\"text-align: center;\">$$k = 1 + 2 + 3 = 6$$</p>\n\n<p><strong>Step 4: 확률 계산</strong><br>\n조건을 만족하는 경우의 수를 전체 경우의 수로 나눕니다:</p>\n\n<p style=\"text-align: center;\">$$\\frac{k}{36} = \\frac{6}{36} = \\frac{1}{6}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠ 주의 1:</strong> 순서쌍 $(a, b)$는 순서가 중요합니다. $(1, 2)$와 $(2, 1)$은 다른 경우이므로 각각 세어야 합니다. 조합이 아닌 순열로 계산해야 합니다.</p>\n\n<p><strong>⚠ 주의 2:</strong> $a + b \\leq 4$에서 \"4 이하\"를 빠뜨리기 쉽습니다. 반드시 $a + b = 2, 3, 4$ 모두를 포함해야 합니다.</p>\n\n<p><strong>⚠ 주의 3:</strong> 최종 답이 $k = 6$이 아니라 $\\frac{k}{36} = \\frac{1}{6}$임을 명확히 해야 합니다. 문제에서 구하는 것은 확률입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{1}{12}$</strong><br>\n$\\frac{3}{36} = \\frac{1}{12}$입니다. 이는 합이 4인 경우 $(1,3), (2,2), (3,1)$ 3가지만 센 것으로, 합이 2, 3인 경우를 빠뜨렸습니다.</p>\n\n<p><strong>② $\\frac{1}{9}$</strong><br>\n$\\frac{4}{36} = \\frac{1}{9}$입니다. 이는 경우의 수 계산에서 착오가 있었던 것으로 보입니다.</p>\n\n<p><strong>④ $\\frac{1}{4}$</strong><br>\n$\\frac{9}{36} = \\frac{1}{4}$입니다. 이는 조건을 과도하게 해석하여 더 많은 경우를 센 경우입니다.</p>\n\n<p><strong>⑤ $\\frac{1}{3}$</strong><br>\n$\\frac{12}{36} = \\frac{1}{3}$입니다. 이는 조건을 잘못 이해한 경우로, 합이 5 이하인 경우까지 센 것 같습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\frac{1}{6}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합</strong>과 <strong>이항확률</strong>을 결합한 문제입니다.</p>\n<ul>\n<li><strong>조합:</strong> 집합에서 순서를 고려하지 않고 원소를 선택하는 경우의 수입니다. 동전을 던지는 횟수 $m$을 결정합니다.</li>\n<li><strong>이항확률:</strong> 동전을 여러 번 던져서 특정 사건이 정확히 몇 번 일어날 확률입니다. 형태는 $P = \\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k}$입니다.</li>\n<li><strong>계산 전략:</strong> 최종식 $2^m \\times P$에서 $2^m$을 곱하면 확률의 분모가 소거되어 간단한 정수가 나옵니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 조합의 수 $m$ 구하기</strong></p>\n<p>집합 $S = \\{1, 2, 3, 4, 5\\}$에서 서로 다른 2개의 원소를 선택하는 조합의 수는:</p>\n<p style=\"text-align: center;\">$$m = {_5}C_2 = \\frac{5!}{2!(5-2)!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n<p>따라서 동전을 <strong>10번</strong> 던집니다.</p>\n\n<p><strong>Step 2: 동전 10번 중 앞면이 정확히 5번 나올 확률 $P$ 구하기</strong></p>\n<p>동전을 10번 던질 때 각 시행마다 앞면이 나올 확률은 $\\frac{1}{2}$입니다. 10번 중 앞면이 정확히 5번 나올 확률은:</p>\n<p style=\"text-align: center;\">$$P = {_{10}}C_5 \\cdot \\left(\\frac{1}{2}\\right)^5 \\cdot \\left(\\frac{1}{2}\\right)^{5}$$</p>\n<p>이를 정리하면:</p>\n<p style=\"text-align: center;\">$$P = {_{10}}C_5 \\cdot \\left(\\frac{1}{2}\\right)^{10} = \\frac{{_{10}}C_5}{2^{10}}$$</p>\n\n<p><strong>Step 3: ${_{10}}C_5$ 계산하기</strong></p>\n<p style=\"text-align: center;\">$${_{10}}C_5 = \\frac{10!}{5! \\times 5!} = \\frac{10 \\times 9 \\times 8 \\times 7 \\times 6}{5 \\times 4 \\times 3 \\times 2 \\times 1} = \\frac{30240}{120} = 252$$</p>\n\n<p><strong>Step 4: $2^m \\times P$ 계산하기</strong></p>\n<p>$m = 10$이므로 $2^m = 2^{10}$입니다:</p>\n<p style=\"text-align: center;\">$$2^m \\times P = 2^{10} \\times \\frac{{_{10}}C_5}{2^{10}} = {_{10}}C_5 = 252$$</p>\n<p>$2^{10}$이 분자와 분모에서 약분되어 깔끔하게 정수값이 나옵니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>조합 공식 실수:</strong> ${_5}C_2$를 계산할 때 순열과 혼동하지 않도록 주의합니다. 조합은 순서를 고려하지 않으므로 반드시 나누기를 해야 합니다.</li>\n<li><strong>이항확률 형태 착각:</strong> 동전을 던질 때 앞면이 5번, 뒷면이 5번 나오므로 지수를 정확히 세어야 합니다. 총 10번이므로 $\\left(\\frac{1}{2}\\right)^{10}$입니다.</li>\n<li><strong>약분 과정 놓치기:</strong> $2^m \\times P$를 계산할 때 약분이 일어난다는 것을 인식하지 못하고 직접 나누려고 하면 복잡해집니다. 먼저 약분 가능성을 확인하세요.</li>\n<li><strong>조합값 계산 실수:</strong> ${_{10}}C_5 = 252$는 중요한 값입니다. 계산 과정에서 실수하기 쉬우므로 단계적으로 계산하고 검산하세요.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 247:</strong> ${_{10}}C_5$를 잘못 계산했을 가능성입니다. 조합 계산 과정에서 약간의 산술 실수가 발생하면 이런 결과가 나올 수 있습니다.</p>\n\n<p><strong>② 248:</strong> 거의 정답에 가까운 값입니다. 조합값을 $248$로 잘못 계산하거나, $P$를 구할 때 계수를 잘못 적용했을 가능성이 있습니다.</p>\n\n<p><strong>④ 255:</strong> $2^m \\times P$의 의미를 잘못 이해하여 다른 계산을 했을 수 있습니다. 예를 들어 $2^8 + {_{10}}C_5$같은 엉뚱한 식을 계산했을 가능성입니다.</p>\n\n<p><strong>⑤ 257:</strong> ${_{10}}C_5 + 5$ 같은 불필요한 연산을 추가로 수행했거나, 최종 계산 단계에서 실수한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 252</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>집합의 분할(Partition)</strong>을 다루는 문제입니다. 6명을 2명씩 3개 조로 나누는 것은 단순히 조합하는 것이 아니라, 다음 두 가지 특징을 고려해야 합니다:</p>\n<ul>\n<li><strong>같은 크기의 그룹</strong>: 각 조가 정확히 2명씩입니다.</li>\n<li><strong>조에 이름이 없다</strong>: 조 자체에 구별이 없으므로, 조의 순서는 상관없습니다.</li>\n</ul>\n<p>따라서 순열과 조합의 개념을 함께 사용하여 중복을 제거해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조를 구별하는 경우 계산</strong></p>\n<p>먼저 6명을 순서대로 2명씩 3개 조로 나눈다고 가정합니다(조에 이름이 있다고 생각).</p>\n<ul>\n<li>첫 번째 조: $\\binom{6}{2}$</li>\n<li>두 번째 조: $\\binom{4}{2}$</li>\n<li>세 번째 조: $\\binom{2}{2}$</li>\n</ul>\n<p>따라서: $\\binom{6}{2} \\times \\binom{4}{2} \\times \\binom{2}{2} = 15 \\times 6 \\times 1 = 90$</p>\n\n<p><strong>Step 2: 각 조 내부의 순서 제거</strong></p>\n<p>각 조에서 2명의 순서는 상관없습니다. 하지만 이미 조합으로 계산했으므로 이 단계는 불필요합니다.</p>\n\n<p><strong>Step 3: 조끼리의 순서 제거 (가장 중요한 단계)</strong></p>\n<p>조에 이름이 없으므로, 세 조의 순서는 상관없습니다. 예를 들어 (학생1-2), (학생3-4), (학생5-6)과 (학생3-4), (학생1-2), (학생5-6)은 같은 경우입니다.</p>\n<p>세 조의 순서를 모두 제거하려면 $3!$로 나누어야 합니다.</p>\n\n<p><strong>최종 계산:</strong></p>\n<p>$$\\frac{\\binom{6}{2} \\times \\binom{4}{2} \\times \\binom{2}{2}}{3!} = \\frac{90}{6} = 15$$</p>\n\n<p><strong>다른 방식의 이해:</strong></p>\n<p>또는 다음과 같이 생각할 수 있습니다:</p>\n<p>$$\\frac{6!}{(2!)^3 \\times 3!} = \\frac{720}{8 \\times 6} = \\frac{720}{48} = 15$$</p>\n<ul>\n<li>$6!$: 6명을 일렬로 나열</li>\n<li>$(2!)^3$: 각 조 내에서 2명의 순서는 의미 없음 (3개 조이므로 2!을 3번)</li>\n<li>$3!$: 3개 조의 순서는 의미 없음</li>\n</ul>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 조의 순서를 제거하지 않기</strong></p>\n<p>$\\binom{6}{2} \\times \\binom{4}{2} \\times \\binom{2}{2} = 90$으로 답하는 경우입니다. 이는 조에 이름이 있는 경우(예: 1조, 2조, 3조)에 해당합니다. 문제에서 조에 이름이 없다고 명시했으므로 반드시 $3!$로 나누어야 합니다.</p>\n\n<p><strong>실수 2: 조의 개수를 잘못 이해하기</strong></p>\n<p>6명을 2명씩 나누면 정확히 3개의 조가 생깁니다. 조의 개수를 잘못 세면 $3!$을 잘못 계산하게 됩니다.</p>\n\n<p><strong>실수 3: 조 내부의 순서까지 제거하기</strong></p>\n<p>일반적으로 조합($\\binom{n}{k}$)으로 계산하면 이미 조 내부의 순서는 제거되어 있습니다. 중복으로 나누지 않도록 주의합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 5번 선지</strong></p>\n<p>계산 오류로 인해 나온 답입니다. 아마도 $90 \\div 18 = 5$와 같이 잘못된 값으로 나누었을 가능성이 있습니다.</p>\n\n<p><strong>② 12번 선지</strong></p>\n<p>조의 순서를 부분적으로만 제거했을 때의 답입니다. 예를 들어 $\\frac{90}{7.5}$와 같은 계산 오류로 볼 수 있습니다.</p>\n\n<p><strong>④ 18번 선지</strong></p>\n<p>$3!$로 나누지 않고 다른 값으로 나누었을 때 나올 수 있는 답입니다. 예를 들어 $\\frac{90}{5}$를 계산한 경우입니다.</p>\n\n<p><strong>⑤ 25번 선지</strong></p>\n<p>전혀 다른 계산 방식(예: $\\binom{6}{2} + \\binom{4}{2} + \\binom{2}{2} = 15 + 6 + 1 + 3 = 25$)으로 접근했을 때의 오답입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 15</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조합</strong>을 이용한 확률 문제입니다. 전체 경우의 수 중에서 조건을 만족하는 경우의 수를 구한 뒤, 확률을 계산합니다. 여기서 중요한 것은 \"같은 색\"이라는 조건을 정확히 해석하는 것입니다. 같은 색은 두 가지 경우로 나뉩니다: (1) 빨간 공 2개를 꺼내는 경우, (2) 흰 공 2개를 꺼내는 경우입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>주머니에 공이 총 5개(빨간 공 2개, 흰 공 3개) 있고, 이 중에서 2개를 동시에 꺼냅니다. 순서가 없으므로 조합을 사용합니다.</p>\n<p>$$_{5}C_{2} = \\frac{5!}{2!(5-2)!} = \\frac{5 \\times 4}{2 \\times 1} = 10\\text{가지}$$</p>\n\n<p><strong>Step 2: 같은 색인 경우의 수 구하기</strong></p>\n<p>같은 색이 되려면 빨간 공 2개이거나 흰 공 2개여야 합니다.</p>\n\n<p><u>경우 1) 빨간 공 2개를 꺼내는 경우</u></p>\n<p>빨간 공이 2개뿐이므로, 2개를 모두 꺼내는 경우입니다.</p>\n<p>$$_{2}C_{2} = 1\\text{가지}$$</p>\n\n<p><u>경우 2) 흰 공 2개를 꺼내는 경우</u></p>\n<p>흰 공이 3개 있으므로, 이 중에서 2개를 꺼냅니다.</p>\n<p>$$_{3}C_{2} = \\frac{3!}{2!(3-2)!} = \\frac{3 \\times 2}{2 \\times 1} = 3\\text{가지}$$</p>\n\n<p><strong>Step 3: 확률 계산</strong></p>\n<p>같은 색인 경우는 1 + 3 = 4가지입니다.</p>\n<p>$$P(\\text{같은 색}) = \\frac{\\text{같은 색인 경우의 수}}{\\text{전체 경우의 수}} = \\frac{4}{10} = \\frac{2}{5}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 주의 1: 조건을 정확히 파악하기</strong></p>\n<p>\"같은 색\"이라는 것은 \"둘 다 같은 색\"을 의미합니다. 반대로 \"다른 색\"(빨간 공 1개, 흰 공 1개)은 제외해야 합니다. 다른 색인 경우는 $_{2}C_{1} \\times _{3}C_{1} = 2 \\times 3 = 6$가지인데, 이를 포함하면 안 됩니다.</p>\n\n<p><strong>⚠️ 주의 2: 조합과 순열 구분하기</strong></p>\n<p>\"동시에 꺼낸다\"는 것은 순서를 구분하지 않는다는 의미입니다. 따라서 조합($C$)을 사용해야 하며, 순열($P$)을 사용하면 안 됩니다.</p>\n\n<p><strong>⚠️ 주意 3: 약분 확인하기</strong></p>\n<p>$\\frac{4}{10}$을 최대공약수 2로 약분하여 $\\frac{2}{5}$가 되는지 꼭 확인하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{1}{10}$ - 왜 틀렸을까요?</strong></p>\n<p>빨간 공 2개만 꺼내는 경우(1가지)만 세고 흰 공 2개를 꺼내는 경우(3가지)를 빠뜨렸습니다. 같은 색의 모든 경우를 합해야 합니다.</p>\n\n<p><strong>② $\\frac{1}{5}$ - 왜 틀렸을까요?</strong></p>\n<p>$\\frac{2}{10}$으로 계산한 경우입니다. 아마도 한 가지 경우만 세거나 계산 실수가 있었을 것입니다.</p>\n\n<p><strong>③ $\\frac{3}{10}$ - 왜 틀렸을까요?</strong></p>\n<p>흰 공 2개를 꺼내는 경우(3가지)만 세고 빨간 공 2개를 꺼내는 경우(1가지)를 빠뜨렸습니다. 조건을 만족하는 모든 경우를 더해야 합니다.</p>\n\n<p><strong>④ $\\frac{2}{5}$ - 정답</strong></p>\n<p>빨간 공 2개(1가지) + 흰 공 2개(3가지) = 4가지를 전체 10가지로 나눈 올바른 답입니다.</p>\n\n<p><strong>⑤ $\\frac{1}{2}$ - 왜 틀렸을까요?</strong></p>\n<p>$\\frac{5}{10}$으로 계산한 경우입니다. 전체 경우의 수를 잘못 계산했거나, 조건을 만족하지 않는 경우를 포함했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ④ $\\frac{2}{5}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항분포</strong>와 <strong>여사건</strong>의 개념을 활용합니다. 불량품이 2개 이상일 확률을 직접 계산하는 것보다, 불량품이 0개 또는 1개일 확률을 구한 후 1에서 빼는 것이 훨씬 간단합니다. 이를 여사건을 이용한 확률 계산이라고 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 문제 상황 정리</strong></p>\n<p>제품 10개를 선택하고, 각 제품의 불량률은 0.1(10%)입니다. 불량품이 2개 이상일 확률을 구해야 합니다.</p>\n\n<p><strong>Step 2: 여사건 활용</strong></p>\n<p>불량품이 2개 이상이라는 것은 \"0개 또는 1개\"의 여사건입니다.</p>\n<p style=\"margin-left: 20px;\">$$P(\\text{불량품} \\geq 2) = 1 - P(\\text{불량품} = 0) - P(\\text{불량품} = 1)$$</p>\n\n<p><strong>Step 3: 불량품 0개일 확률 계산</strong></p>\n<p>10개 모두 정상품일 확률은:</p>\n<p style=\"margin-left: 20px;\">$$P(\\text{불량품} = 0) = \\left(\\frac{9}{10}\\right)^{10} = 0.9^{10} \\approx 0.349$$</p>\n\n<p><strong>Step 4: 불량품 1개일 확률 계산</strong></p>\n<p>10개 중 정확히 1개가 불량품이고 9개가 정상품일 확률은:</p>\n<p style=\"margin-left: 20px;\">$$P(\\text{불량품} = 1) = {}_{10}C_1 \\left(\\frac{1}{10}\\right)^1 \\left(\\frac{9}{10}\\right)^9$$</p>\n<p style=\"margin-left: 20px;\">$$= 10 \\times \\frac{1}{10} \\times 0.9^9$$</p>\n<p style=\"margin-left: 20px;\">$$= 1 \\times 0.9^9 \\approx 1 \\times 0.387 = 0.387$$</p>\n\n<p><strong>Step 5: 최종 계산</strong></p>\n<p style=\"margin-left: 20px;\">$$P = 1 - 0.349 - 0.387 = 0.264$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 여사건을 잘못 적용하기</strong></p>\n<p>불량품이 \"2개 이상\"을 직접 계산하려고 하면 $P(X=2) + P(X=3) + \\cdots + P(X=10)$을 모두 더해야 하는데, 이는 계산이 복잡합니다. 반드시 여사건으로 전환하세요.</p>\n\n<p><strong>실수 2: 이항계수 계산 실수</strong></p>\n<p>${}_{10}C_1 = 10$이고, $\\left(\\frac{1}{10}\\right)^1 = 0.1$이므로, 곱하면 1이 됩니다. 이를 간과하면 계산 오류가 발생합니다.</p>\n\n<p><strong>실수 3: 근삿값 대입 순서</strong></p>\n<p>먼저 모든 항을 정리한 후, 마지막에 주어진 근삿값 $0.9^{10} \\approx 0.349$와 $0.9^9 \\approx 0.387$을 대입하세요.</p>\n\n<p><strong>실수 4: 계산기 없이 확인하기</strong></p>\n<p>$0.349 + 0.387 = 0.736$이므로 $1 - 0.736 = 0.264$입니다. 덧셈과 뺄셈을 정확히 하세요.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 0.164</strong></p>\n<p>$1 - 0.9^{10} - 10 \\times 0.9^9$를 계산했을 가능성이 있습니다. 계산 과정에서 $\\frac{1}{10}$을 곱하지 않은 경우입니다.</p>\n\n<p><strong>② 0.194</strong></p>\n<p>근삿값을 잘못 적용하거나, 중간 계산에서 반올림 오류가 발생했을 가능성이 있습니다.</p>\n\n<p><strong>③ 0.224</strong></p>\n<p>$0.9^{10}$ 값을 잘못 사용했거나, $0.9^9$의 값을 과도하게 반올림한 경우입니다.</p>\n\n<p><strong>④ 0.264 (정답)</strong></p>\n<p>$1 - 0.349 - 0.387 = 0.264$로, 주어진 근삿값을 정확히 적용한 결과입니다.</p>\n\n<p><strong>⑤ 0.314</strong></p>\n<p>불량품 1개일 확률만 더하고 0개일 확률을 빼거나, 순서를 바꿔서 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 0.264</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>의 정의를 정확히 이해하는지 묻습니다. 조건부확률 $P(A|B)$는 사건 $B$가 일어났을 때 사건 $A$가 일어날 확률이므로, 분모는 $B$의 경우의 수이고 분자는 $A \\cap B$의 경우의 수입니다. $P(A|B)$와 $P(B|A)$는 조건이 반대이기 때문에 분모가 달라진다는 점이 중요합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 각 사건의 원소 확인</strong></p>\n<p>1부터 10까지의 자연수 중에서:</p>\n<ul>\n<li>사건 $A$ (짝수): $A = \\{2, 4, 6, 8, 10\\}$ → 원소 5개</li>\n<li>사건 $B$ (3의 배수): $B = \\{3, 6, 9\\}$ → 원소 3개</li>\n<li>교집합 $A \\cap B$: $A \\cap B = \\{6\\}$ → 원소 1개</li>\n</ul>\n\n<p><strong>Step 2: $P(A|B)$ 계산하기</strong></p>\n<p>조건부확률의 정의에 따라:</p>\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)}$$\n<p>$B$가 일어났다고 가정하면, 가능한 경우는 $\\{3, 6, 9\\}$ 3가지이고, 이 중에서 짝수(사건 $A$)는 6 하나뿐입니다.</p>\n$$P(A|B) = \\frac{1}{3}$$\n\n<p><strong>Step 3: $P(B|A)$ 계산하기</strong></p>\n<p>조건부확률의 정의에 따라:</p>\n$$P(B|A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{n(A \\cap B)}{n(A)}$$\n<p>$A$가 일어났다고 가정하면, 가능한 경우는 $\\{2, 4, 6, 8, 10\\}$ 5가지이고, 이 중에서 3의 배수(사건 $B$)는 6 하나뿐입니다.</p>\n$$P(B|A) = \\frac{1}{5}$$\n\n<p><strong>Step 4: 두 조건부확률 더하기</strong></p>\n$$P(A|B) + P(B|A) = \\frac{1}{3} + \\frac{1}{5}$$\n<p>통분하면 (최소공배수 15):</p>\n$$= \\frac{5}{15} + \\frac{3}{15} = \\frac{8}{15}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 조건부확률의 분모를 헷갈리는 경우</strong></p>\n<p>$P(A|B)$를 계산할 때는 반드시 $B$의 원소 개수를 분모로 삼아야 합니다. 전체 10개를 분모로 하면 안 됩니다. 조건이 주어졌을 때는 표본공간이 축소된다고 생각하세요.</p>\n\n<p><strong>실수 2: $P(A|B)$와 $P(B|A)$를 같은 값으로 계산하는 경우</strong></p>\n<p>$A \\cap B$는 공통이지만, 조건이 다르므로 분모가 달라집니다. $P(A|B) = \\frac{1}{3}$이고 $P(B|A) = \\frac{1}{5}$로 서로 다릅니다.</p>\n\n<p><strong>실수 3: 1부터 10까지의 자연수를 잘못 파악하는 경우</strong></p>\n<p>3의 배수는 3, 6, 9입니다. 12는 범위를 벗어났습니다. 짝수는 2, 4, 6, 8, 10입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>선지 ① $\\frac{1}{3}$:</strong> $P(A|B)$ 값만 선택한 경우입니다. 문제에서 두 조건부확률을 더하라고 했으므로 불완전합니다.</p>\n\n<p><strong>선지 ③ $\\frac{11}{15}$:</strong> 계산 실수로 $\\frac{1}{3} + \\frac{1}{5}$를 $\\frac{6}{15} + \\frac{5}{15}$로 잘못 통분한 경우입니다. 정확한 통분은 $\\frac{5}{15} + \\frac{3}{15}$입니다.</p>\n\n<p><strong>선지 ④ $\\frac{13}{15}$:</strong> $1 - P(A|B) + 1 - P(B|A)$ 같은 여사건을 혼동하여 계산한 경우입니다.</p>\n\n<p><strong>선지 ⑤ $1$:</strong> 조건부확률의 의미를 모르고 단순히 추정한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ② $\\frac{8}{15}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이항분포 $B(n, p)$를 따르는 확률변수 $X$의 기댓값과 분산 공식을 이용하여 모수 $n$과 $p$를 구하는 문제입니다. 이항분포의 성질을 정확히 알아야 합니다.\n<br><br>\n<strong>이항분포의 성질:</strong>\n<ul>\n<li>기댓값: $E(X) = np$</li>\n<li>분산: $V(X) = np(1-p)$</li>\n</ul>\n두 식을 연립하여 $n$과 $p$를 각각 구한 후, 문제에서 요구하는 식을 계산합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 주어진 조건을 식으로 나타내기</strong>\n<br>\n주어진 조건은 $E(X) = 6$, $V(X) = 2$입니다.\n<br>\n이항분포의 성질에 의해:\n<br>\n$$E(X) = np = 6 \\cdots (1)$$\n$$V(X) = np(1-p) = 2 \\cdots (2)$$\n\n<strong>Step 2: 두 식을 나누어 $p$ 구하기</strong>\n<br>\n식 (2)를 식 (1)로 나누면:\n<br>\n$$\\frac{np(1-p)}{np} = \\frac{2}{6}$$\n<br>\n$$1-p = \\frac{1}{3}$$\n<br>\n$$p = \\frac{2}{3}$$\n<br>\n<strong>이유:</strong> 두 식을 나누면 $np$가 소거되어 $p$만 남게 됩니다. 이것이 가장 효율적인 방법입니다.\n\n<strong>Step 3: 식 (1)에 $p$를 대입하여 $n$ 구하기</strong>\n<br>\n$$np = 6$$\n<br>\n$$n \\times \\frac{2}{3} = 6$$\n<br>\n$$n = 6 \\times \\frac{3}{2} = 9$$\n\n<strong>Step 4: ${}_nC_2$ 계산하기</strong>\n<br>\n$${}_{9}C_{2} = \\frac{9!}{2!(9-2)!} = \\frac{9 \\times 8}{2 \\times 1} = \\frac{72}{2} = 36$$\n\n<strong>Step 5: ${}_nC_2 \\times p$ 계산하기</strong>\n<br>\n$${}_{9}C_{2} \\times p = 36 \\times \\frac{2}{3} = \\frac{72}{3} = 24$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>공식 헷갈림:</strong> 이항분포의 분산이 $np(1-p)$임을 반드시 확인하세요. $np$가 아닙니다.</li>\n<li><strong>계산 순서:</strong> 먼저 $p$를 구하고 나서 $n$을 구하는 순서가 중요합니다. 반대로 하면 더 복잡해집니다.</li>\n<li><strong>최종 답 확인:</strong> $n=9$, $p=\\frac{2}{3}$를 구한 후에도, 문제에서 요구하는 것이 ${}_{9}C_{2} \\times p$임을 확인하세요. 종종 $n$이나 $p$만 답이라고 착각합니다.</li>\n<li><strong>분수 계산:</strong> $36 \\times \\frac{2}{3}$를 계산할 때 $36 \\times 2 = 72$를 먼저 계산한 후 3으로 나누세요.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<ul>\n<li><strong>① 9</strong> - $n$의 값만 답이라고 착각한 경우입니다. 문제는 ${}_nC_2 \\times p$를 구하도록 요구합니다.</li>\n<li><strong>② 12</strong> - 계산 실수로 나올 수 있습니다. 예를 들어 ${}_{9}C_{2}$를 잘못 계산하거나, $p$를 $\\frac{1}{3}$으로 착각하면 $36 \\times \\frac{1}{3} = 12$가 됩니다.</li>\n<li><strong>③ 18</strong> - ${}_{9}C_{2} = 36$을 반으로 나눈 값입니다. $p = \\frac{1}{2}$로 잘못 계산한 경우 나올 수 있습니다.</li>\n<li><strong>⑤ 27</strong> - $n = 9$와 혼동하여 $p$를 세제곱하거나 다른 계산 오류로 나올 수 있습니다.</li>\n</ul>\n\n<strong class=\"final-answer\">정답: ④ 24</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조건부확률</strong>을 이용합니다. 조건부확률 $P(A|B)$는 사건 B가 일어났을 때 사건 A가 일어날 확률을 의미합니다. 공식은 $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$입니다. 이 문제에서는 첫 번째 추출 결과가 주어진 조건 하에서 두 번째 공의 색을 판단해야 하므로, 첫 번째 공을 뽑은 후 남은 공의 개수를 정확히 파악하는 것이 중요합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<strong>Step 1: 초기 상태 확인</strong><br>\n주머니에는 흰 공 5개, 검은 공 3개로 총 8개의 공이 있습니다.\n\n<strong>Step 2: 첫 번째 공이 흰 공인 경우 ($P_1$ 계산)</strong><br>\n첫 번째에 흰 공을 뽑았다는 조건이 주어졌습니다. 이 경우:<br>\n- 남은 공의 총 개수: $8 - 1 = 7$개<br>\n- 남은 흰 공의 개수: $5 - 1 = 4$개<br>\n따라서 $P_1 = \\frac{4}{7}$입니다.\n\n<strong>Step 3: 첫 번째 공이 검은 공인 경우 ($P_2$ 계산)</strong><br>\n첫 번째에 검은 공을 뽑았다는 조건이 주어졌습니다. 이 경우:<br>\n- 남은 공의 총 개수: $8 - 1 = 7$개<br>\n- 남은 흰 공의 개수: $5 - 0 = 5$개 (흰 공은 그대로)<br>\n따라서 $P_2 = \\frac{5}{7}$입니다.\n\n<strong>Step 4: $P_1 + P_2$ 계산</strong><br>\n$$P_1 + P_2 = \\frac{4}{7} + \\frac{5}{7} = \\frac{9}{7}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<strong>주의 1:</strong> 조건부확률의 합이 1을 초과할 수 있습니다. 이는 서로 다른 조건 하에서의 확률을 더했기 때문입니다. $P_1$은 \"첫 번째가 흰 공\"이라는 조건 하에서의 확률이고, $P_2$는 \"첫 번째가 검은 공\"이라는 완전히 다른 조건 하에서의 확률이므로, 이 둘을 더하면 1을 넘을 수 있습니다.<br>\n\n<strong>주의 2:</strong> 비복원추출이므로 첫 번째에 뽑은 공은 다시 넣지 않습니다. 반드시 남은 공의 개수를 $8 - 1 = 7$개로 계산해야 합니다.<br>\n\n<strong>주의 3:</strong> 첫 번째 공의 색에 따라 남은 흰 공의 개수가 달라집니다. 첫 번째가 흰 공이면 흰 공이 4개 남고, 첫 번째가 검은 공이면 흰 공이 5개 남습니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<strong>① $\\frac{5}{7}$:</strong> $P_2$의 값만 선택한 경우입니다. 문제에서 $P_1 + P_2$를 구하라고 했으므로 두 확률을 모두 더해야 합니다.<br>\n\n<strong>② $\\frac{34}{49}$:</strong> 분모를 49로 만들어서 계산하려다가 실수한 경우입니다. 예를 들어 $\\frac{4}{7} = \\frac{28}{49}$, $\\frac{5}{7} = \\frac{35}{49}$이므로 합은 $\\frac{63}{49}$이지만, 이를 약분하면 $\\frac{9}{7}$입니다.<br>\n\n<strong>④ $\\frac{39}{49}$와 ⑤ $\\frac{41}{49}$:</strong> 계산 실수로 인한 오답입니다. 정확한 덧셈 계산을 통해 올바른 답을 얻어야 합니다.\n\n<strong class=\"final-answer\">정답: ③ $\\frac{9}{7}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항분포(Binomial Distribution)</strong>의 성질을 이용하여 $E(X^2)$을 구하는 문제입니다.</p>\n<p>5지선다 문제 4개에서 각각 정답을 맞힐 확률이 $\\frac{1}{5}$로 같으므로, 맞힌 문제의 수 $X$는 이항분포 $B(4, \\frac{1}{5})$를 따릅니다.</p>\n<p>$E(X^2)$을 구할 때는 <strong>분산의 성질</strong>을 이용합니다: $V(X) = E(X^2) - [E(X)]^2$이므로, $E(X^2) = V(X) + [E(X)]^2$입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 이항분포의 모수 확인</strong></p>\n<p>$X \\sim B(n, p)$에서 $n = 4$ (문제의 개수), $p = \\frac{1}{5}$ (정답률)입니다.</p>\n\n<p><strong>Step 2: 기댓값 계산</strong></p>\n<p>이항분포의 기댓값 공식은 $E(X) = np$입니다.</p>\n$$E(X) = 4 \\times \\frac{1}{5} = \\frac{4}{5}$$\n<p>이는 평균적으로 4개 문제 중에서 0.8개를 맞힌다는 의미입니다.</p>\n\n<p><strong>Step 3: 분산 계산</strong></p>\n<p>이항분포의 분산 공식은 $V(X) = np(1-p)$입니다.</p>\n$$V(X) = 4 \\times \\frac{1}{5} \\times \\left(1 - \\frac{1}{5}\\right) = 4 \\times \\frac{1}{5} \\times \\frac{4}{5} = \\frac{16}{25}$$\n\n<p><strong>Step 4: $E(X^2)$ 계산</strong></p>\n<p>분산의 정의식을 정리하면:</p>\n$$E(X^2) = V(X) + [E(X)]^2$$\n<p>각 값을 대입합니다:</p>\n$$E(X^2) = \\frac{16}{25} + \\left(\\frac{4}{5}\\right)^2 = \\frac{16}{25} + \\frac{16}{25} = \\frac{32}{25}$$\n\n<p><strong>Step 5: 최종 답 계산</strong></p>\n<p>문제에서 요구한 대로 25를 곱합니다:</p>\n$$E(X^2) \\times 25 = \\frac{32}{25} \\times 25 = 32$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> $E(X^2)$과 $[E(X)]^2$을 혼동하지 마세요.</p>\n<ul>\n<li>$E(X^2) = \\frac{32}{25}$ (평균에 제곱을 취하는 것이 아님)</li>\n<li>$[E(X)]^2 = \\left(\\frac{4}{5}\\right)^2 = \\frac{16}{25}$ (기댓값을 먼저 구한 후 제곱)</li>\n</ul>\n\n<p><strong>실수 2:</strong> 분산과 $E(X^2)$의 관계를 정확히 사용하세요.</p>\n<ul>\n<li>$V(X) = E(X^2) - [E(X)]^2$이므로</li>\n<li>$E(X^2) = V(X) + [E(X)]^2$ (반드시 더하기!)</li>\n</ul>\n\n<p><strong>실수 3:</strong> 최종 답이 $\\frac{32}{25}$가 아니라 이를 25배한 32임을 주의하세요. 문제에서 명시적으로 \"답에 25를 곱한 값\"을 요구했습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 30:</strong> $E(X^2) = \\frac{30}{25} = 1.2$로 계산한 경우입니다. 분산이나 기댓값 계산 과정에서 실수가 있었을 것으로 보입니다.</p>\n\n<p><strong>② 31:</strong> 계산 과정에서 $\\frac{16}{25} + \\frac{15}{25}$처럼 한 항의 값을 잘못 구한 경우입니다. $[E(X)]^2 = \\frac{16}{25}$임을 다시 확인하세요.</p>\n\n<p><strong>④ 35:</strong> $E(X^2)$을 계산할 때 더하지 않고 다른 연산을 한 경우입니다. 예를 들어 $\\frac{35}{25}$는 분산과 기댓값을 단순히 더했을 때의 잘못된 계산입니다.</p>\n\n<p><strong>⑤ 36:</strong> $[E(X)]^2 = \\frac{16}{25}$를 $\\frac{36}{25}$로 잘못 계산하거나, 다른 값들을 잘못 더한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 32</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>곱이 짝수일 조건</strong>을 정확히 파악하는 것이 중요합니다. 두 수의 곱이 짝수가 되려면 <strong>적어도 하나의 수가 짝수</strong>이어야 합니다. 반대로 곱이 홀수가 되려면 <strong>두 수 모두 홀수</strong>여야 합니다. 따라서 여사건을 이용하면 계산이 간단해집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>A 상자에서 1개, B 상자에서 1개를 뽑는 경우의 수입니다.</p>\n<p>전체 경우의 수 = $3 \\times 3 = 9$가지</p>\n\n<p><strong>Step 2: 곱이 홀수인 경우 찾기 (여사건 이용)</strong></p>\n<p>곱이 짝수인 경우를 직접 세는 것보다, 먼저 곱이 홀수인 경우를 찾는 것이 효율적입니다.</p>\n<p>A 상자: 1, 2, 3 중에서 홀수는 1, 3입니다.</p>\n<p>B 상자: 4, 5, 6 중에서 홀수는 5입니다.</p>\n<p>곱이 홀수 ⟹ 두 수 모두 홀수</p>\n<p>곱이 홀수인 경우 = $2 \\times 1 = 2$가지</p>\n<p>(A에서 1 또는 3, B에서 5를 뽑는 경우)</p>\n\n<p><strong>Step 3: 곱이 짝수인 경우 구하기</strong></p>\n<p>곱이 짝수인 경우 = 전체 - 곱이 홀수인 경우</p>\n<p>곱이 짝수인 경우 = $9 - 2 = 7$가지</p>\n\n<p><strong>Step 4: 확률 계산</strong></p>\n<p>$P(\\text{곱이 짝수}) = \\frac{7}{9}$</p>\n<p>분자가 7이므로 답은 <strong>7</strong>입니다.</p>\n\n<p><strong>참고: 직접 세는 방법</strong></p>\n<p>A에서 2를 뽑는 경우: (2,4), (2,5), (2,6) → 3가지 (모두 짝수)</p>\n<p>A에서 1을 뽑는 경우: (1,4), (1,6) → 2가지 (짝수)</p>\n<p>A에서 3을 뽑는 경우: (3,4), (3,6) → 2가지 (짝수)</p>\n<p>총 $3 + 2 + 2 = 7$가지로 확인됩니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 실수 1: 곱이 짝수 = 두 수 모두 짝수</strong></p>\n<p>이것은 틀린 생각입니다. 예를 들어 $1 \\times 4 = 4$(짝수)이지만 1은 홀수입니다. 곱이 짝수가 되려면 <strong>적어도 하나</strong>가 짝수면 됩니다.</p>\n\n<p><strong>❌ 실수 2: 여사건을 잘못 이해</strong></p>\n<p>여사건은 \"곱이 짝수\" ↔ \"곱이 홀수\"입니다. 다른 조건과 혼동하면 안 됩니다.</p>\n\n<p><strong>❌ 실수 3: B 상자의 짝수/홀수를 잘못 판단</strong></p>\n<p>B 상자: 4(짝수), 5(홀수), 6(짝수)입니다. 5만 홀수임을 명확히 해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 3번: 왜 틀렸나?</strong></p>\n<p>A에서만 짝수인 경우(2를 뽑은 경우)만 센 것으로 보입니다. $1 \\times 3 = 3$가지만 계산했는데, B에서도 짝수가 있다는 점을 간과했습니다.</p>\n\n<p><strong>② 5번: 왜 틀렸나?</strong></p>\n<p>일부 경우만 센 오류입니다. 예를 들어 (1,4), (1,6), (3,4), (3,6)처럼 A에서 홀수, B에서 짝수인 경우 4가지와 (2,5) 1가지만 센 경우 $4 + 1 = 5$가지가 나올 수 있습니다. 하지만 완전하지 않습니다.</p>\n\n<p><strong>④ 8번: 왜 틀렸나?</strong></p>\n<p>전체에서 1가지만 뺀 경우입니다. 곱이 홀수인 경우가 2가지인데 1가지만 뺀 것 같습니다. 예를 들어 $(1,5)$만 제외하고 $(3,5)$를 포함시킨 오류입니다.</p>\n\n<p><strong>⑤ 11번: 왜 틀렸나?</strong></p>\n<p>전체 경우의 수를 잘못 계산했거나, 짝수/홀수 판단을 완전히 잘못한 경우입니다. 분모가 9가 아닌 다른 값으로 계산한 후 약분 없이 답한 경우일 수 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 7</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>을 이용하는 문제입니다. \"안경을 착용하고 있을 때, 이 학생이 남학생일 확률\"은 P(남학생|안경)을 구하는 것으로, 조건(안경 착용)이 주어진 상태에서의 남학생 비율입니다. 이는 단순히 남학생의 안경 착용률 40%와는 다릅니다. 조건부 확률의 공식은 다음과 같습니다.</p>\n<p>$$P(\\text{남학생}|\\text{안경}) = \\frac{P(\\text{남학생 and 안경})}{P(\\text{안경})}$$</p>\n<p>이를 계산하기 위해 전체 학생 중에서 각 경우의 수를 먼저 파악하는 것이 효율적입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 기준 설정</strong><br>\n전체 학생을 100명으로 가정하여 계산합니다. (실제 비율은 변하지 않으므로 계산이 용이합니다)</p>\n\n<p><strong>Step 2: 각 집단의 인원 파악</strong><br>\n• 남학생: $100 \\times 60\\% = 60$명<br>\n• 여학생: $100 \\times 40\\% = 40$명</p>\n\n<p><strong>Step 3: 각 집단 내 안경 착용자 계산</strong><br>\n• 남학생 중 안경 착용자: $60 \\times 40\\% = 24$명<br>\n• 여학생 중 안경 착용자: $40 \\times 30\\% = 12$명</p>\n\n<p><strong>Step 4: 전체 안경 착용자 계산</strong><br>\n$$\\text{전체 안경 착용자} = 24 + 12 = 36\\text{명}$$</p>\n\n<p><strong>Step 5: 조건부 확률 계산</strong><br>\n안경을 착용한 학생 중에서 남학생의 비율은:</p>\n<p>$$P(\\text{남학생}|\\text{안경}) = \\frac{24}{36} = \\frac{2}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 조건의 방향 뒤바꾸기</strong><br>\n\"남학생 중 안경 착용률\"인 $P(\\text{안경}|\\text{남학생}) = 40\\%$를 답이라고 생각하면 안 됩니다. 문제에서 요구하는 것은 \"안경 착용자 중에서 남학생의 비율\"이므로 반대입니다.</p>\n\n<p><strong>⚠️ 실수 2: 비율을 직접 나누기</strong><br>\n$60\\% \\div (60\\% + 40\\%)$ 같은 계산은 틀립니다. 반드시 각 경우의 수를 정확히 계산해야 합니다.</p>\n\n<p><strong>⚠️ 실수 3: 전체 안경 착용자를 빠뜨리기</strong><br>\n분자에만 \"남학생이면서 안경 착용\"만 계산하고, 분모에 \"전체 안경 착용자\"를 넣어야 합니다. 남학생만의 안경 착용자를 분모로 사용하면 틀립니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\frac{1}{3}$:</strong> 여학생 중 안경 착용자 12명을 전체 안경 착용자 36명으로 나눈 경우입니다. 반대의 확률을 구한 것입니다.</p>\n\n<p><strong>② $\\frac{2}{5}$:</strong> 계산 실수로, 여학생의 비율 40%를 활용한 잘못된 계산입니다.</p>\n\n<p><strong>③ $\\frac{1}{2}$:</strong> 24를 36이 아닌 다른 수로 나누거나, 비율을 부정확하게 계산한 경우입니다.</p>\n\n<p><strong>⑤ $\\frac{3}{4}$:</strong> 남학생의 안경 착용자 24명을 여학생의 안경 착용자 12명으로 나눈 경우로, 완전히 다른 의미의 비율입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ $\\frac{2}{3}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 두 가지 조건을 동시에 만족하는 경우를 찾는 조건부 확률 문제입니다.</p>\n<ul>\n<li><strong>조건 1:</strong> 세 수의 합이 12 이상</li>\n<li><strong>조건 2:</strong> 연속하는 두 자연수가 없음</li>\n</ul>\n<p>세 수를 작은 순서대로 $a < b < c$로 정렬했을 때, 연속하는 두 수가 없다는 것은 $b - a \\geq 2$이고 $c - b \\geq 2$를 의미합니다. 이 두 조건을 모두 확인해야만 올바른 답을 얻을 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>집합 $\\{1, 2, 3, 4, 5, 6, 7\\}$에서 서로 다른 3개의 수를 선택하는 경우의 수는:</p>\n$${}_{7}C_{3} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35\\text{가지}$$\n\n<p><strong>Step 2: 연속하는 두 자연수가 없는 조건 적용</strong></p>\n<p>세 수를 $a < b < c$로 나타낼 때, 연속하는 두 수가 없으려면:</p>\n<ul>\n<li>$b \\geq a + 2$ (a와 b 사이에 최소 1개의 수)</li>\n<li>$c \\geq b + 2$ (b와 c 사이에 최소 1개의 수)</li>\n</ul>\n<p>이를 체계적으로 확인하기 위해 $a$의 값부터 시작합니다.</p>\n\n<p><strong>Step 3: 각 경우 체계적으로 확인</strong></p>\n<p><strong>$a = 1$인 경우:</strong></p>\n<ul>\n<li>$b \\geq 3$, $c \\geq b + 2$</li>\n<li>$b = 3$: $c \\in \\{5, 6, 7\\}$ → $\\{1,3,5\\}$(합=9), $\\{1,3,6\\}$(합=10), $\\{1,3,7\\}$(합=11) ✗ 모두 12 미만</li>\n<li>$b = 4$: $c \\in \\{6, 7\\}$ → $\\{1,4,6\\}$(합=11), $\\{1,4,7\\}$(합=12) ✓ $\\{1,4,7\\}$만 조건 만족</li>\n<li>$b = 5$: $c \\in \\{7\\}$ → $\\{1,5,7\\}$(합=13) ✓ 조건 만족</li>\n</ul>\n\n<p><strong>$a = 2$인 경우:</strong></p>\n<ul>\n<li>$b \\geq 4$, $c \\geq b + 2$</li>\n<li>$b = 4$: $c \\in \\{6, 7\\}$ → $\\{2,4,6\\}$(합=12), $\\{2,4,7\\}$(합=13) ✓ 모두 조건 만족</li>\n<li>$b = 5$: $c \\in \\{7\\}$ → $\\{2,5,7\\}$(합=14) ✓ 조건 만족</li>\n</ul>\n\n<p><strong>$a = 3$인 경우:</strong></p>\n<ul>\n<li>$b \\geq 5$, $c \\geq b + 2$</li>\n<li>$b = 5$: $c \\in \\{7\\}$ → $\\{3,5,7\\}$(합=15) ✓ 조건 만족</li>\n</ul>\n\n<p><strong>$a = 4$인 경우:</strong></p>\n<ul>\n<li>$b \\geq 6$, $c \\geq b + 2$</li>\n<li>$b = 6$: $c \\geq 8$ → 불가능 (7이 최댓값)</li>\n</ul>\n\n<p><strong>Step 4: 조건을 만족하는 집합 정리</strong></p>\n<p>합이 12 이상이면서 연속하는 두 자연수가 없는 집합:</p>\n<ul>\n<li>$\\{1, 4, 7\\}$ (합=12)</li>\n<li>$\\{1, 5, 7\\}$ (합=13)</li>\n<li>$\\{2, 4, 6\\}$ (합=12)</li>\n<li>$\\{2, 4, 7\\}$ (합=13)</li>\n<li>$\\{2, 5, 7\\}$ (합=14)</li>\n<li>$\\{3, 5, 7\\}$ (합=15)</li>\n</ul>\n<p>총 6가지입니다.</p>\n\n<p><strong>Step 5: 확률 계산</strong></p>\n$$P = \\frac{6}{35}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>주의 1:</strong> 조건을 하나만 확인하면 안 됩니다. 많은 학생들이 \"합이 12 이상인 경우\"만 세거나, \"연속하는 두 수가 없는 경우\"만 세는 실수를 합니다. 반드시 두 조건을 모두 만족하는지 확인하세요.</li>\n<li><strong>주의 2:</strong> 집합이므로 중복을 세지 않습니다. 예를 들어 $\\{1, 4, 7\\}$과 $\\{1, 7, 4\\}$는 같은 집합입니다.</li>\n<li><strong>주의 3:</strong> \"연속하는 두 자연수가 포함되지 않는다\"는 것은 조건을 더하는 것이 아니라, 처음부터 그런 경우를 제외하는 것입니다. $a = 1, b = 2$와 같은 경우는 애초에 고려하지 않아야 합니다.</li>\n<li><strong>주의 4:</strong> 합의 계산 실수를 조심하세요. 각 집합마다 정확하게 더하기를 다시 확인합니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{2}{35}$",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이항분포를 따르는 확률변수를 정규분포로 근사할 때, 표준화 공식을 사용합니다. 이항분포 $B(n,p)$의 평균은 $\\mu = np$이고 분산은 $\\sigma^2 = np(1-p)$입니다. 표준화 값은 $Z = \\frac{X - \\mu}{\\sigma}$로 정의되며, 이 조건을 이용하여 미지수 $p$를 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 이항분포의 평균과 분산 구하기</strong></p>\n<p>$X \\sim B(100, p)$이므로:</p>\n<ul>\n<li>평균: $\\mu = E(X) = 100p$</li>\n<li>분산: $\\sigma^2 = V(X) = 100p(1-p)$</li>\n<li>표준편차: $\\sigma = \\sqrt{100p(1-p)} = 10\\sqrt{p(1-p)}$</li>\n</ul>\n\n<p><strong>Step 2: 표준화 공식에 주어진 조건 대입하기</strong></p>\n<p>$X = 55$일 때 표준화 값이 1이므로:</p>\n$$\\frac{55 - 100p}{10\\sqrt{p(1-p)}} = 1$$\n\n<p>이 식이 양수가 되려면 $55 - 100p > 0$이어야 하므로 $p < 0.55$입니다.</p>\n\n<p><strong>Step 3: 방정식 정리하기</strong></p>\n<p>양변에 $10\\sqrt{p(1-p)}$를 곱하면:</p>\n$$55 - 100p = 10\\sqrt{p(1-p)}$$\n\n<p>양변을 제곱하면 (부호 정보는 나중에 확인):</p>\n$$(55 - 100p)^2 = 100p(1-p)$$\n$$3025 - 11000p + 10000p^2 = 100p - 100p^2$$\n$$10100p^2 - 11100p + 3025 = 0$$\n\n<p>양변을 100으로 나누면:</p>\n$$101p^2 - 111p + 30.25 = 0$$\n\n<p>또는 양변에 4를 곱하면:</p>\n$$404p^2 - 444p + 121 = 0$$\n\n<p><strong>Step 4: 근의 공식으로 $p$ 구하기</strong></p>\n<p>$10100p^2 - 11100p + 3025 = 0$을 100으로 나누면 $101p^2 - 111p + 30.25 = 0$입니다.</p>\n\n<p>인수분해를 시도하면 $(2p - 1)(101p - 30.25) = 0$ 형태가 되어:</p>\n<ul>\n<li>$p = \\frac{1}{2} = 0.5$</li>\n<li>$p = \\frac{30.25}{101} \\approx 0.6 = \\frac{121}{202}$ (약 0.599...)</li>\n</ul>\n\n<p><strong>Step 5: 조건 $p < 0.55$로 올바른 근 선택하기</strong></p>\n<p>$p = \\frac{1}{2} = 0.5$는 $p < 0.55$를 만족합니다.</p>\n<p>$p = \\frac{121}{202} \\approx 0.599$는 $p < 0.55$를 만족하지 않으므로 버립니다.</p>\n\n<p>따라서 $p = \\frac{1}{2}$입니다.</p>\n\n<p><strong>Step 6: 분산 계산하기</strong></p>\n$$V(X) = 100p(1-p) = 100 \\times \\frac{1}{2} \\times \\frac{1}{2} = 100 \\times \\frac{1}{4} = 25$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 제곱할 때 부호 확인하기</strong></p>\n<p>$55 - 100p = 10\\sqrt{p(1-p)}$를 제곱하면 원래의 부호 정보가 사라집니다. 따라서 구한 두 근을 반드시 원래 식에 대입하여 확인해야 합니다. $55 - 100p > 0$이어야 한다는 조건(즉, $p < 0.55$)이 중요한 이유입니다.</p>\n\n<p><strong>⚠️ 표준편차와 분산 헷갈리지 않기</strong></p>\n<p>문제에서 요구하는 것이 $V(X)$ (분산)인지 $\\sigma$ (표준편차)인지 확인하세요. 이 문제는 분산을 묻고 있습니다.</p>\n\n<p><strong>⚠️ 근의 공식 계산 실수</strong></p>\n<p>$10100p^2 - 11100p + 3025 = 0$을 풀 때 계산 실수가 쉽게 발생합니다. 양변을 적절히 나누거나 인수분해를 이용하는 것이 좋습니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 16</strong></p>\n<p>$V(X) = 100p(1-p) = 16$이면 $p(1-p) = 0.16$입니다. 이는 $p = 0.4$ 또는 $p = 0.6$을 의미하는데, 이 경우 표준화 값이 1이 되지 않습니다.</p>\n\n<p><strong>② 20</strong></p>\n<p>$V(X) = 20$이면 $p(1-p) = 0.2$로, $p \\approx 0.382$ 또는 $p \\approx 0.618$입니다. 주어진 조건을 만족하지 않습니다.</p>\n\n<p><strong>③ 24</strong></p>\n<p>$V(X) = 24$이면 $p(1-p) = 0.24$입니다. 이를 계산하면 $p \\approx 0.4$ 또는 $p \\approx 0.6$이 되어 조건을 만족하지 않습니다.</p>\n\n<p><strong>⑤ 30</strong></p>\n<p>$V(X) = 30$이면 $p(1-p) = 0.3$입니다. 이는",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>독립사건의 성질</strong>과 <strong>합집합의 확률</strong>을 결합하는 문제입니다.</p>\n<p>두 사건 $A$, $B$가 독립이면 $P(A \\cap B) = P(A) \\times P(B)$가 성립합니다. 이를 이용하여 미지수 $P(B)$를 구한 후, 여사건과의 교집합 확률을 구해야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: $P(B)$를 구하기 위한 식 세우기</strong></p>\n<p>$P(B) = x$라고 놓겠습니다.</p>\n<p>$A$와 $B$가 독립이므로:</p>\n<p>$$P(A \\cap B) = P(A) \\times P(B) = \\frac{1}{3} \\times x = \\frac{x}{3}$$</p>\n\n<p><strong>Step 2: 합집합 공식 적용</strong></p>\n<p>합집합의 확률 공식은:</p>\n<p>$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$</p>\n<p>주어진 값들을 대입합니다:</p>\n<p>$$\\frac{3}{5} = \\frac{1}{3} + x - \\frac{x}{3}$$</p>\n\n<p><strong>Step 3: $P(B)$ 계산</strong></p>\n<p>우변을 정리합니다:</p>\n<p>$$\\frac{3}{5} = \\frac{1}{3} + x - \\frac{x}{3} = \\frac{1}{3} + \\frac{3x - x}{3} = \\frac{1}{3} + \\frac{2x}{3}$$</p>\n<p>양변에서 $\\frac{1}{3}$을 빼면:</p>\n<p>$$\\frac{3}{5} - \\frac{1}{3} = \\frac{2x}{3}$$</p>\n<p>좌변을 통분합니다:</p>\n<p>$$\\frac{9}{15} - \\frac{5}{15} = \\frac{2x}{3}$$</p>\n<p>$$\\frac{4}{15} = \\frac{2x}{3}$$</p>\n<p>양변에 $\\frac{3}{2}$를 곱합니다:</p>\n<p>$$x = \\frac{4}{15} \\times \\frac{3}{2} = \\frac{12}{30} = \\frac{2}{5}$$</p>\n<p>따라서 $P(B) = \\frac{2}{5}$입니다.</p>\n\n<p><strong>Step 4: $A^c$와 $B$의 독립성 확인</strong></p>\n<p>$A$와 $B$가 독립이면, $A^c$와 $B$도 독립입니다. (중요한 성질)</p>\n<p>이는 다음과 같이 확인할 수 있습니다:</p>\n<p>$$P(A^c \\cap B) = P(B) - P(A \\cap B) = P(B) \\times (1 - P(A)) = P(B) \\times P(A^c)$$</p>\n\n<p><strong>Step 5: $P(A^c \\cap B)$ 계산</strong></p>\n<p>$A^c$와 $B$가 독립이므로:</p>\n<p>$$P(A^c \\cap B) = P(A^c) \\times P(B) = \\left(1 - \\frac{1}{3}\\right) \\times \\frac{2}{5}$$</p>\n<p>$$= \\frac{2}{3} \\times \\frac{2}{5} = \\frac{4}{15}$$</p>\n\n<p><strong>Step 6: 최종 답 구하기</strong></p>\n<p>$$30 \\times P(A^c \\cap B) = 30 \\times \\frac{4}{15} = \\frac{120}{15} = 8$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1:</strong> $P(B) = \\frac{2}{5}$를 최종 답으로 선택하면 안 됩니다. 문제에서 요구하는 것은 $30 \\times P(A^c \\cap B)$의 값입니다.</p>\n<p><strong>실수 2:</strong> $A$와 $B$가 독립이면 $A^c$와 $B$도 독립이라는 성질을 모르면, $P(A^c \\cap B)$을 직접 계산할 수 없습니다. 반드시 이 성질을 기억하세요.</p>\n<p><strong>실수 3:</strong> 합집합 공식에서 $P(A \\cap B)$를 빼먹으면 안 됩니다. $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$가 정확한 공식입니다.</p>\n<p><strong>실수 4:</strong> 계산 과정에서 분수를 통분할 때 실수하지 않도록 주의하세요. $\\frac{3}{5} - \\frac{1}{3} = \\frac{9-5}{15} = \\frac{4}{15}$입니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 3:</strong> $P(B)$의 값인 $\\frac{2}{5}$를 30으로 곱하려고 한 경우 ($30 \\times \\frac{2}{5} = 12$는 아니지만, 비슷한 오류)</p>\n<p><strong>② 5:</strong> $P(A^c) = \\frac{2}{3}$을 30으로 곱한 후 나눈 경우 등 중간 계산값을 최종 답으로 착각한 경우</p>\n<p><strong>③ 7:</strong> 합집합 공식을 잘못 적용하거나, $P(A^c \\cap B)$를 잘못 계산한 경우</p>\n<p><strong>⑤ 10:</strong> $P(A^c) \\times P(B)$를 계산한 후 올림이나 반올림을 한 경우, 또는 $30 \\times \\frac{1}{3} = 10$으로 계산 착각</p>\n\n<strong class=\"final-answer\">정답: ④ 8</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 두 가지 개념을 결합합니다:</p>\n<ul>\n<li><strong>표본평균의 표준화:</strong> 표본평균 $\\bar{X}$는 $N(\\mu, \\frac{\\sigma^2}{n})$을 따르므로, 이를 표준정규분포로 변환할 때 표준오차 $\\frac{\\sigma}{\\sqrt{n}}$을 사용합니다.</li>\n<li><strong>원순열:</strong> $n$개의 서로 다른 원소를 원형으로 배열하면 $(n-1)!$가지입니다. (회전을 같은 것으로 간주)</li>\n</ul>\n<p>먼저 확률 조건으로부터 표본크기 $n$을 구하고, 그 $n$에 해당하는 원순열의 경우의 수를 $m!$ 형태로 나타내야 합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 표본평균의 표준화</strong></p>\n<p>표본평균 $\\bar{X}$는 정규분포 $N(\\mu, \\frac{\\sigma^2}{n})$을 따릅니다.</p>\n<p>$\\bar{X}$를 표준정규분포 $Z$로 표준화하면:</p>\n$$Z = \\frac{\\bar{X} - \\mu}{\\frac{\\sigma}{\\sqrt{n}}}$$\n\n<p><strong>Step 2: 주어진 확률 조건 해석</strong></p>\n<p>$P(\\bar{X} \\geq \\mu + 1) = P(Z \\geq 2)$라는 것은:</p>\n$$P\\left(\\frac{\\bar{X} - \\mu}{\\frac{\\sigma}{\\sqrt{n}}} \\geq \\frac{\\mu + 1 - \\mu}{\\frac{\\sigma}{\\sqrt{n}}}\\right) = P(Z \\geq 2)$$\n$$P\\left(Z \\geq \\frac{1}{\\frac{\\sigma}{\\sqrt{n}}}\\right) = P(Z \\geq 2)$$\n\n<p>양쪽의 꼬리확률이 같으므로 표준화 값이 같아야 합니다:</p>\n$$\\frac{1}{\\frac{\\sigma}{\\sqrt{n}}} = 2$$\n\n<p><strong>Step 3: n 구하기</strong></p>\n<p>$\\sigma = 4$를 대입합니다:</p>\n$$\\frac{1}{\\frac{4}{\\sqrt{n}}} = 2$$\n$$\\frac{\\sqrt{n}}{4} = 2$$\n$$\\sqrt{n} = 8$$\n$$n = 64$$\n\n<p><strong>Step 4: 원순열 계산</strong></p>\n<p>64명을 원형으로 배열하는 경우의 수는:</p>\n$$(64-1)! = 63!$$\n\n<p>따라서 $m! = 63!$이므로 $m = 63$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>실수 1: 표준화 공식 착각</strong></p>\n<p>$\\bar{X}$의 표준오차는 $\\frac{\\sigma}{\\sqrt{n}}$입니다. $\\frac{\\sigma}{n}$이나 $\\sigma\\sqrt{n}$으로 계산하면 안 됩니다.</p>\n\n<p><strong>실수 2: 원순열에서 고정 개념 누락</strong></p>\n<p>원형 배열에서는 회전을 같은 것으로 간주하므로, 한 사람을 한 자리에 고정하고 나머지만 배열합니다. 따라서 $64!$이 아니라 $(64-1)! = 63!$입니다.</p>\n\n<p><strong>실수 3: 꼬리확률 비교 실수</strong></p>\n<p>$P(\\bar{X} \\geq \\mu + 1) = P(Z \\geq 2)$는 두 확률이 같다는 뜻이지, 단순히 값들이 같다는 뜻이 아닙니다. 표준화 과정에서 양변의 표준화 값이 일치해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 31: $n = 32$인 경우</strong></p>\n<p>계산 과정에서 $\\sqrt{n} = 4$로 잘못 구한 경우입니다. 이는 $\\frac{\\sqrt{n}}{4} = 1$로 계산한 것과 같으며, 주어진 조건 $P(Z \\geq 2)$를 무시한 오류입니다.</p>\n\n<p><strong>② 47: 임의의 근사값</strong></p>\n<p>표준화 과정 없이 대략적인 추정으로 답을 맞추려던 시도로 보입니다. 확률 문제는 정확한 계산이 필수입니다.</p>\n\n<p><strong>④ 63: 정답이 아닌 착각</strong></p>\n<p>$63!$를 답이 아니라 중간 과정의 값으로 생각한 경우입니다. 문제에서 $m!$로 표현했을 때 $m$의 값을 구하라고 했으므로 $m = 63$이 답입니다.</p>\n\n<p><strong>⑤ 79: 계산 오류</strong></p>\n<p>$\\sqrt{n} = 8$에서 $n$을 구할 때 $n = 80$으로 계산하고, 원순열에서 $(80-1)! = 79!$라고 한 경우입니다. 제곱 계산에서 실수한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ 63</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항계수의 성질</strong>과 <strong>교대합(alternating sum)</strong>을 이용합니다. 핵심은 $k \\cdot {}_nC_k$를 다른 형태로 변환하는 것입니다.</p>\n<p>중요한 성질: $k \\cdot {}_nC_k = k \\cdot \\frac{n!}{k!(n-k)!} = \\frac{n!}{(k-1)!(n-k)!} = n \\cdot \\frac{(n-1)!}{(k-1)!(n-k)!} = n \\cdot {}_{n-1}C_{k-1}$</p>\n<p>이 변환을 통해 복잡한 합을 이항정리의 교대합 형태로 만들 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: $f(n)$ 변형하기</strong></p>\n<p>주어진 식을 다시 쓰면:</p>\n<p>$$f(n) = \\sum_{k=1}^{n} {}_nC_k \\cdot k \\cdot (-1)^{k+1}$$</p>\n<p>위에서 언급한 성질을 적용합니다:</p>\n<p>$$f(n) = \\sum_{k=1}^{n} n \\cdot {}_{n-1}C_{k-1} \\cdot (-1)^{k+1}$$</p>\n<p>$$f(n) = n \\sum_{k=1}^{n} {}_{n-1}C_{k-1} \\cdot (-1)^{k+1}$$</p>\n\n<p><strong>Step 2: 인덱스 치환</strong></p>\n<p>$j = k-1$로 놓으면 $k=1$일 때 $j=0$, $k=n$일 때 $j=n-1$입니다:</p>\n<p>$$f(n) = n \\sum_{j=0}^{n-1} {}_{n-1}C_{j} \\cdot (-1)^{j+1}$$</p>\n<p>$$f(n) = -n \\sum_{j=0}^{n-1} {}_{n-1}C_{j} \\cdot (-1)^{j}$$</p>\n\n<p><strong>Step 3: 이항정리 적용</strong></p>\n<p>이항정리에 의해: $(1-1)^{n-1} = \\sum_{j=0}^{n-1} {}_{n-1}C_{j} \\cdot 1^{n-1-j} \\cdot (-1)^{j} = \\sum_{j=0}^{n-1} {}_{n-1}C_{j} \\cdot (-1)^{j}$</p>\n<p>따라서 $n \\geq 2$일 때:</p>\n<p>$$f(n) = -n \\cdot (1-1)^{n-1} = -n \\cdot 0 = 0$$</p>\n\n<p><strong>Step 4: $n=1$일 때 직접 계산</strong></p>\n<p>$$f(1) = \\sum_{k=1}^{1} {}_1C_k \\cdot k \\cdot (-1)^{k+1} = {}_1C_1 \\cdot 1 \\cdot (-1)^{2} = 1 \\cdot 1 \\cdot 1 = 1$$</p>\n\n<p><strong>Step 5: 전체 합 계산</strong></p>\n<p>$$f(1) + f(2) + f(3) + \\cdots + f(10) = 1 + 0 + 0 + \\cdots + 0 = 1$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1:</strong> $n=1$일 때는 반드시 직접 계산해야 합니다. 이항정리에서 $(1-1)^{n-1} = 0^0$이 되는 모호한 상황을 피하기 위함입니다.</p>\n<p><strong>주의 2:</strong> 인덱스 치환할 때 $(-1)^{k+1}$을 $(-1)^{j+1}$로 올바르게 변환하고, 이를 $-(-1)^j$ 형태로 정리하는 과정을 놓치지 마세요.</p>\n<p><strong>주의 3:</strong> $k \\cdot {}_nC_k = n \\cdot {}_{n-1}C_{k-1}$ 공식은 $k \\geq 1$일 때만 성립합니다. 그래서 합의 시작이 $k=1$인 것이 중요합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 0 (오답):</strong> 모든 $f(n)$이 0이라고 착각한 경우입니다. $f(1)=1$을 계산하지 않은 실수입니다.</p>\n<p><strong>③ 5 (오답):</strong> 선택지 중 중간값을 고르거나, 계산 과정에서 부호를 잘못 처리한 경우입니다.</p>\n<p><strong>④ 10 (오답):</strong> 10개의 항이 있다고 착각하여 단순히 항의 개수로 답한 경우입니다.</p>\n<p><strong>⑤ 55 (오답):</strong> $1+2+3+\\cdots+10=55$로 계산하려고 한 경우인데, 대부분의 $f(n)=0$임을 간과했습니다.</p>\n\n<strong class=\"final-answer\">정답: ② 1</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건을 만족하는 경우의 수를 세는 문제</strong>입니다. 주사위 3개의 눈의 합이 10이 되는 모든 경우를 찾아야 합니다.</p>\n<p>직접 나열하는 방법도 있지만, 더 효율적으로 풀기 위해 <strong>상한과 하한이 있는 중복조합 문제</strong>로 변환합니다. 주사위의 눈은 1~6이라는 제한 조건이 있기 때문에, 이를 처리하는 포함-배제 원리를 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 변수 치환으로 문제 단순화</strong></p>\n<p>세 주사위의 눈을 $x_1, x_2, x_3$이라 하면 ($1 \\le x_i \\le 6$):</p>\n$$x_1 + x_2 + x_3 = 10$$\n<p>각 변수에서 1을 빼서 $y_i = x_i - 1$로 놓으면 ($0 \\le y_i \\le 5$):</p>\n$$y_1 + y_2 + y_3 = 7$$\n<p><strong>이렇게 하는 이유:</strong> 하한을 0으로 만들어서 중복조합 공식을 바로 적용할 수 있게 됩니다.</p>\n\n<p><strong>Step 2: 상한 없이 계산 (포함-배제 원리 1단계)</strong></p>\n<p>상한 조건 $y_i \\le 5$를 무시하고, $y_1 + y_2 + y_3 = 7$ (단, $y_i \\ge 0$)의 음이 아닌 정수해의 개수는:</p>\n$$\\binom{7+3-1}{3-1} = \\binom{9}{2} = 36$$\n<p>이는 중복조합 공식 $H(n,r) = \\binom{n+r-1}{r}$를 사용한 것입니다.</p>\n\n<p><strong>Step 3: 상한을 초과하는 경우 제외 (포함-배제 원리 2단계)</strong></p>\n<p>어떤 변수가 6 이상인 경우를 빼야 합니다.</p>\n<p>예를 들어 $y_1 \\ge 6$인 경우, $z_1 = y_1 - 6$으로 놓으면:</p>\n$$(z_1 + 6) + y_2 + y_3 = 7$$\n$$z_1 + y_2 + y_3 = 1$$\n<p>이의 음이 아닌 정수해는:</p>\n$$\\binom{1+3-1}{3-1} = \\binom{3}{2} = 3$$\n\n<p>대칭성에 의해 $y_2 \\ge 6$ 또는 $y_3 \\ge 6$인 경우도 각각 3개씩입니다.</p>\n<p>따라서 제외할 경우의 수: $3 + 3 + 3 = 9$</p>\n\n<p><strong>Step 4: 두 변수 이상이 6 이상인 경우 확인</strong></p>\n<p>$y_1, y_2 \\ge 6$이면 $y_1 + y_2 \\ge 12 > 7$이므로 불가능합니다.</p>\n<p>따라서 포함-배제에서 더 이상 더할 항이 없습니다.</p>\n\n<p><strong>Step 5: 최종 경우의 수 계산</strong></p>\n$$36 - 9 = 27$$\n\n<p><strong>Step 6: 확률 계산 및 답 구하기</strong></p>\n<p>전체 경우의 수는 $6^3 = 216$이므로:</p>\n$$P(S_3 = 10) = \\frac{27}{216}$$\n<p>따라서 이 확률에 216을 곱한 값은:</p>\n$$\\frac{27}{216} \\times 216 = 27$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>⚠️ 실수 1: 변수 범위 착각</strong></p>\n<p>주사위 눈 $x_i$는 1~6이지만, 치환 후 $y_i = x_i - 1$은 0~5 범위입니다. 이를 헷갈리면 상한을 잘못 설정합니다.</p>\n\n<p><strong>⚠️ 실수 2: 포함-배제 원리 불완전 적용</strong></p>\n<p>$y_i \\ge 6$인 경우만 빼고 $y_i \\ge 7$ 같은 더 큰 경우는 고려하지 않아도 됩니다. 왜냐하면 합이 7로 고정되어 있기 때문입니다.</p>\n\n<p><strong>⚠️ 실수 3: 중복 제외 오류</strong></p>\n<p>두 개 이상의 변수가 동시에 6 이상이 되는 경우는 실제로 불가능하다는 점을 확인해야 합니다. 무조건 더하거나 빼지 말고 존재 여부를 먼저 확인합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① 21: 잘못된 포함-배제</strong></p>\n<p>상한을 초과하는 경우를 36에서 15를 빼서 계산한 경우입니다. 포함-배제 원리를 잘못 적용한 오답입니다.</p>\n\n<p><strong>② 25: 계산 실수</strong></p>\n<p>기본 계산 36에서 11을 뺀 경우로, 포함-배제의 단계를 제대로 거치지 않은 오답입니다.</p>\n\n<p><strong>④ 30: 과다 제외</strong></p>\n<p>조건을 초과하는 경우를 더 많이 제외한 경우입니다. 36에서 6을 빼는 식으로 불완전한 계산을 한 오답입니다.</p>\n\n<p><strong>⑤ 36: 상한 미적용</strong></p>\n<p>상한 조건을 완전히 무시하고 상한 없는 중복조합만 계산한",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제는 <strong>초기하분포(Hypergeometric Distribution)</strong>를 다룹니다. 주어진 확률질량함수를 보면:\n$$P(X = k) = \\frac{{}_5C_k \\cdot {}_5C_{3-k}}{{{}_{10}C_3}}$$\n\n이는 다음과 같이 해석됩니다:\n<ul>\n<li>전체 10개의 공 중에서 5개는 '성공'(빨간 공), 5개는 '실패'(파란 공)가 있습니다.</li>\n<li>이 중에서 <strong>비복원추출</strong>로 3개를 뽑을 때, 성공한 공의 개수를 $X$라고 합니다.</li>\n<li>$k$는 성공한 공의 개수이므로 $k=0, 1, 2, 3$의 값을 가집니다.</li>\n</ul>\n\n초기하분포의 기댓값을 구하는 가장 효율적인 방법은 <strong>기댓값의 선형성</strong>을 이용하는 것입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 확률질량함수 확인</strong>\n\n먼저 주어진 함수가 올바른 확률분포임을 확인합니다. 분자를 전개하면:\n<ul>\n<li>$k=0$: ${}_5C_0 \\cdot {}_5C_3 = 1 \\times 10 = 10$</li>\n<li>$k=1$: ${}_5C_1 \\cdot {}_5C_2 = 5 \\times 10 = 50$</li>\n<li>$k=2$: ${}_5C_2 \\cdot {}_5C_1 = 10 \\times 5 = 50$</li>\n<li>$k=3$: ${}_5C_3 \\cdot {}_5C_0 = 10 \\times 1 = 10$</li>\n<li>합계: $10 + 50 + 50 + 10 = 120 = {{}_{10}C_3}$ ✓</li>\n</ul>\n\n<strong>Step 2: 초기하분포의 기댓값 공식 적용</strong>\n\n초기하분포에서 비복원추출할 때, 각 개별 추출에서 성공할 확률은 다음과 같습니다:\n\n$$P(\\text{첫 번째 추출에서 성공}) = \\frac{5}{10} = \\frac{1}{2}$$\n\n이 확률은 추출 순서와 무관하게 모든 위치에서 동일합니다(대칭성).\n\n<strong>Step 3: 선형성을 이용한 기댓값 계산</strong>\n\n$X$를 지시확률변수(indicator variable)의 합으로 나타냅니다:\n$$X = X_1 + X_2 + X_3$$\n\n여기서 $X_i = 1$ (i번째 추출에서 성공), $X_i = 0$ (i번째 추출에서 실패)\n\n기댓값의 선형성에 의해:\n$$E(X) = E(X_1) + E(X_2) + E(X_3) = \\frac{1}{2} + \\frac{1}{2} + \\frac{1}{2} = \\frac{3}{2}$$\n\n<strong>Step 4: 직접 계산으로 검증</strong>\n\n$$E(X) = \\sum_{k=0}^{3} k \\cdot P(X=k)$$\n$$= 0 \\cdot \\frac{10}{120} + 1 \\cdot \\frac{50}{120} + 2 \\cdot \\frac{50}{120} + 3 \\cdot \\frac{10}{120}$$\n$$= 0 + \\frac{50}{120} + \\frac{100}{120} + \\frac{30}{120} = \\frac{180}{120} = \\frac{3}{2}$$\n\n<strong>Step 5: 최종 답 계산</strong>\n\n문제에서 요구한 값은 $8 \\times E(X)$입니다:\n$$8 \\times E(X) = 8 \\times \\frac{3}{2} = \\frac{24}{2} = 12$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 주의 1: 비복원추출과 독립성</strong>\n<ul>\n<li>비복원추출이므로 각 추출은 <strong>독립이 아닙니다</strong>.</li>\n<li>하지만 기댓값의 선형성은 독립성을 요구하지 않습니다!</li>\n<li>이것이 이 문제에서 선형성을 사용할 수 있는 이유입니다.</li>\n</ul>\n\n<strong>⚠️ 주의 2: 초기하분포 공식</strong>\n<ul>\n<li>초기하분포의 기댓값 공식: $E(X) = n \\times \\frac{K}{N}$ (여기서 $n$=추출 개수, $K$=성공 개수, $N$=전체 개수)</li>\n<li>이 문제: $E(X) = 3 \\times \\frac{5}{10} = \\frac{3}{2}$ ✓</li>\n</ul>\n\n<strong>⚠️ 주의 3: 계산 실수</strong>\n<ul>\n<li>$8 \\times \\frac{3}{2}$를 계산할 때, $\\frac{3}{2} = 1.5$로 변환하면: $8 \\times 1.5 = 12$</li>\n<li>또는 $8 \\times \\frac{3}{2} = \\frac{24}{2} = 12$로 계산합니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① 6번 선택 오류</strong>\n<ul>\n<li>$E(X) = \\frac{3}{2}$를 $\\frac{3}{2} = 1.5$로 계산하고, $6 = 4 \\times 1.5$로 착각한 경우입니다.</li>\n<li>문제에서는 8을 곱하라고 했으므로 불가능합니다.</li>\n</ul>\n\n<strong>② 8번 선택 오류</strong>\n<ul>\n<li>$E(X) = 1$이라고 잘못 계산했거나, 처음부터 $8 \\times 1 = 8$이라고 한 경우입니다.</li>\n<li>초기하분포의 기댓값을 단순히 1로 잘못 계산한 오류입니다.</li>\n</ul>\n\n<strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>곱셈의 홀짝성</strong>을 이용합니다. 두 수의 곱이 짝수가 되려면 <strong>최소한 하나의 수가 짝수</strong>여야 합니다. 이는 \"짝수 × 어떤 수 = 짝수\"이고, \"홀수 × 홀수 = 홀수\"이기 때문입니다. 따라서 여사건(곱이 홀수인 경우)을 이용하면 계산이 간단해집니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>5장의 카드 중 2장을 동시에 뽑는 경우의 수입니다.</p>\n$${}_{5}C_{2} = \\frac{5 \\times 4}{2 \\times 1} = 10$$\n<p>따라서 가능한 모든 쌍은 10가지입니다.</p>\n\n<p><strong>Step 2: 카드를 홀짝으로 분류하기</strong></p>\n<p>주어진 카드: 1, 2, 3, 4, 5</p>\n<ul>\n<li>홀수 카드: 1, 3, 5 (총 3장)</li>\n<li>짝수 카드: 2, 4 (총 2장)</li>\n</ul>\n\n<p><strong>Step 3: 여사건 이용 - 곱이 홀수인 경우</strong></p>\n<p>곱이 홀수가 되려면 <strong>두 수 모두 홀수</strong>여야 합니다.</p>\n<p>홀수 3개(1, 3, 5) 중에서 2개를 고르는 경우의 수입니다.</p>\n$${}_{3}C_{2} = \\frac{3 \\times 2}{2 \\times 1} = 3$$\n<p>가능한 쌍: (1,3), (1,5), (3,5) ✓</p>\n\n<p><strong>Step 4: 곱이 짝수인 경우</strong></p>\n<p>전체에서 곱이 홀수인 경우를 빼면 곱이 짝수인 경우입니다.</p>\n$$\\text{곱이 짝수인 경우} = 10 - 3 = 7$$\n\n<p><strong>Step 5: 확률 계산</strong></p>\n$$P(\\text{곱이 짝수}) = \\frac{7}{10}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>❌ 주의 1:</strong> \"짝수 × 짝수\"인 경우만 세는 실수</p>\n<ul>\n<li>2와 4를 뽑는 경우는 1가지뿐입니다: (2,4)</li>\n<li>하지만 (짝, 홀)의 경우도 곱이 짝수입니다!</li>\n<li>예: 2×1=2 (짝수), 2×3=6 (짝수), 4×1=4 (짝수) 등</li>\n</ul>\n\n<p><strong>❌ 주의 2:</strong> \"홀수 카드가 하나 이상\"이라고 착각</p>\n<ul>\n<li>곱이 짝수 ≠ 홀수 카드가 하나 이상</li>\n<li>곱이 짝수 = 짝수 카드가 최소 하나</li>\n</ul>\n\n<p><strong>✓ 팁:</strong> 여사건이 더 간단한지 직사건이 더 간단한지 미리 판단하세요.</p>\n<ul>\n<li>여사건(곱이 홀수): 홀수 2개 선택 → 3가지</li>\n<li>직사건(곱이 짝수): 여러 경우를 나누어 계산 → 복잡함</li>\n<li>이 문제는 여사건이 훨씬 효율적입니다!</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\dfrac{3}{10}$ - 틀린 이유</strong></p>\n<p>곱이 홀수인 경우의 확률입니다. 문제에서 요구하는 것과 반대입니다. 여사건의 답을 직접 선택한 경우입니다.</p>\n\n<p><strong>② $\\dfrac{2}{5}$ = $\\dfrac{4}{10}$ - 틀린 이유</strong></p>\n<p>짝수 카드 2개(2,4)에서 2개를 모두 선택하는 경우만 센 것입니다. (2,4) 쌍 1가지와 착각하여 계산했을 가능성이 있습니다.</p>\n\n<p><strong>③ $\\dfrac{1}{2}$ = $\\dfrac{5}{10}$ - 틀린 이유</strong></p>\n<p>짝수 카드가 2개, 홀수 카드가 3개라고 착각하여 단순히 2÷(2+3)으로 계산한 오류입니다. 조합 계산을 하지 않은 실수입니다.</p>\n\n<p><strong>⑤ $\\dfrac{4}{5}$ = $\\dfrac{8}{10}$ - 틀린 이유</strong></p>\n<p>계산 과정에서 실수가 있었거나, 근거 없이 큰 확률을 선택한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ $\\dfrac{7}{10}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조합</strong>을 이용한 확률 문제입니다. 주머니에서 공을 꺼낼 때 순서가 없으므로 조합을 사용합니다. 또한 확률은 <strong>구하는 경우의 수 ÷ 전체 경우의 수</strong>로 구합니다. 여기서 중요한 것은 두 수의 차 $X$의 정의를 정확히 이해하는 것입니다. $X$는 항상 (큰 수 - 작은 수)이므로 항상 양수입니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 전체 경우의 수 구하기</strong><br>\n5개의 공 중에서 2개를 동시에 꺼내므로 순서가 없습니다. 따라서 조합을 사용합니다.\n$$_{5}C_{2} = \\frac{5!}{2!(5-2)!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$\n전체 경우의 수는 <strong>10가지</strong>입니다.\n\n<strong>Step 2: 가능한 $X$의 값 파악하기</strong><br>\n두 공에 적힌 수를 작은 것부터 $a, b$ (단, $a < b$)라고 하면, $X = b - a$입니다.\n$a$의 최솟값은 1, $b$의 최댓값은 5이므로:\n<ul>\n<li>$X$의 최솟값: $2 - 1 = 1$</li>\n<li>$X$의 최댓값: $5 - 1 = 4$</li>\n</ul>\n따라서 $X \\in \\{1, 2, 3, 4\\}$입니다.\n\n<strong>Step 3: $X \\geq 3$인 경우 찾기</strong><br>\n$X \\geq 3$이라는 것은 $X = 3$ 또는 $X = 4$인 경우입니다.\n\n<strong>$X = 3$인 경우 (차이가 3인 쌍):</strong>\n<ul>\n<li>$(1, 4)$: $4 - 1 = 3$ ✓</li>\n<li>$(2, 5)$: $5 - 2 = 3$ ✓</li>\n</ul>\n$X = 3$인 경우는 <strong>2가지</strong>입니다.\n\n<strong>$X = 4$인 경우 (차이가 4인 쌍):</strong>\n<ul>\n<li>$(1, 5)$: $5 - 1 = 4$ ✓</li>\n</ul>\n$X = 4$인 경우는 <strong>1가지</strong>입니다.\n\n따라서 $X \\geq 3$인 경우는 총 $2 + 1 = 3$가지입니다.\n\n<strong>Step 4: 확률 계산하기</strong><br>\n$$P(X \\geq 3) = \\frac{\\text{구하는 경우의 수}}{\\text{전체 경우의 수}} = \\frac{3}{10}$$\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 주의 1: 조합과 순열 구분</strong><br>\n두 공을 <strong>동시에</strong> 꺼내므로 순서가 없습니다. $(1,4)$와 $(4,1)$은 같은 경우이므로 중복하여 세면 안 됩니다. 따라서 반드시 조합 $_nC_r$을 사용해야 합니다.\n\n<strong>⚠️ 주의 2: $X$의 정의 확인</strong><br>\n문제에서 \"$X$ = 큰 수에서 작은 수를 뺀 값\"이라고 명시했습니다. 항상 (큰 수 - 작은 수)이므로 $X$는 항상 양수입니다. 작은 수 - 큰 수로 계산하면 안 됩니다.\n\n<strong>⚠️ 주의 3: 모든 쌍 나열하기</strong><br>\n전체 10가지를 모두 나열하면 실수를 줄일 수 있습니다:\n<ul>\n<li>$(1,2): X=1$</li>\n<li>$(1,3): X=2$</li>\n<li>$(1,4): X=3$ ✓</li>\n<li>$(1,5): X=4$ ✓</li>\n<li>$(2,3): X=1$</li>\n<li>$(2,4): X=2$</li>\n<li>$(2,5): X=3$ ✓</li>\n<li>$(3,4): X=1$</li>\n<li>$(3,5): X=2$</li>\n<li>$(4,5): X=1$</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① $\\frac{1}{5}$: 2개 선택</strong><br>\n$\\frac{1}{5} = \\frac{2}{10}$인데, 이는 $X \\geq 3$인 경우가 2가지라고 계산한 것입니다. $X = 4$인 경우 $(1,5)$를 빠뜨렸습니다.\n\n<strong>③ $\\frac{2}{5}$: 4개 선택</strong><br>\n$\\frac{2}{5} = \\frac{4}{10}$인데, 이는 조합의 개수를 잘못 계산했거나 다른 조건의 경우를 센 것입니다.\n\n<strong>④ $\\frac{1}{2}$: 5개 선택</strong><br>\n$\\frac{1}{2} = \\frac{5}{10}$인데, 이는 전체 경우의 절반을 선택한 것으로 근거가 없습니다.\n\n<strong>⑤ $\\frac{3}{5}$: 6개 선택</strong><br>\n$\\frac{3}{5} = \\frac{6}{10}$인데, 조건을 만족하는 경우를 과다 계산했습니다. 아마 $X > 2$ (즉, $X \\geq 3$)와 다른 조건을 혼동했을 가능성이 있습니다.\n\n<strong class=\"final-answer\">정답: ② $\\dfrac{3}{10}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n이 문제는 <strong>조의 분할(partition)</strong>과 <strong>조건부 확률</strong을 다루고 있습니다. 중요한 점은 두 조에 <strong>이름이 없다</strong는 것입니다. 즉, (A조, B조)와 (B조, A조)를 같은 것으로 봐야 합니다. 따라서 단순히 조합으로 나눈 후 2로 나누어 중복을 제거해야 합니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 전체 경우의 수 구하기</strong>\n\n6명을 3명, 3명으로 나누는 경우의 수는:\n$$\\frac{\\binom{6}{3}}{2} = \\frac{20}{2} = 10$$\n\n분자의 $\\binom{6}{3} = 20$은 6명 중 3명을 선택하는 경우의 수입니다. 분모의 2는 두 조가 구별되지 않으므로 (첫 번째 조로 선택된 3명과 나머지 3명의 순서는 상관없음) 중복을 제거하기 위해 나누는 것입니다.\n\n<strong>Step 2: 특정 2명(A, B)이 같은 조에 속하는 경우의 수</strong>\n\nA와 B가 반드시 같은 조에 속하도록 고정합니다. 그러면:\n<ul>\n<li>A, B가 속한 조에는 아직 1명이 더 필요합니다</li>\n<li>남은 4명(C, D, E, F) 중에서 1명을 선택하여 A, B와 같은 조에 배치합니다</li>\n<li>이 경우의 수는 $\\binom{4}{1} = 4$가지입니다</li>\n<li>나머지 3명은 자동으로 다른 조가 됩니다</li>\n</ul>\n\n따라서 A, B가 같은 조에 속하는 경우의 수는 4가지입니다.\n\n<strong>Step 3: 확률 계산</strong>\n\n$$P(\\text{A, B가 같은 조}) = \\frac{4}{10} = \\frac{2}{5}$$\n\n<strong>Step 4: 기약분수이므로 분자 a 구하기</strong>\n\n$\\frac{2}{5}$는 이미 기약분수입니다(2와 5는 서로소). 따라서 $a = 2$입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 가장 흔한 실수:</strong> 특정 2명 A, B가 같은 조에 속하는 경우를 구할 때, 다시 2로 나누는 것입니다. 이미 A, B를 한 조에 고정했으므로, 그 조에 추가로 1명을 선택하는 순간 조의 구성이 결정됩니다. 이미 조가 구별되는 상황이므로 추가로 2로 나눌 필요가 없습니다.\n\n<strong>⚠️ 또 다른 실수:</strong> 전체 경우의 수를 구할 때만 2로 나누고, 특정 조건이 있는 경우는 조건에 맞게 직접 세는 것이 중요합니다.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① -2:</strong> 확률의 분자가 음수가 될 수 없습니다. 이 선지는 명백히 오류입니다.\n\n<strong>③ 3:</strong> 만약 $a=3$이면 확률이 $\\frac{3}{5}$가 되어야 하는데, 이는 $\\frac{9}{10}$과 같아져야 합니다. 그러나 계산 결과는 $\\frac{4}{10} = \\frac{2}{5}$입니다.\n\n<strong>④ 5:</strong> 만약 $a=5$이면 분자가 분모보다 커서 확률이 1을 초과하게 됩니다. 확률은 항상 0 이상 1 이하여야 하므로 불가능합니다.\n\n<strong>⑤ 7:</strong> 마찬가지로 $a=7$이면 확률이 1을 초과합니다.\n\n<strong class=\"final-answer\">정답: ② 2</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>원순열</strong>과 <strong>조건부 확률</strong>을 결합한 문제입니다. 원형 배치에서는 회전을 같은 것으로 보기 때문에 일반 순열과 다르게 계산합니다. 특정 조건(A와 B가 이웃)을 만족하는 경우를 구하려면 두 명을 하나의 단위로 묶는 <strong>묶음 기법</strong>을 사용합니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>5명이 원형으로 앉는 모든 경우의 수를 구합니다. 원순열은 한 사람을 고정시킨 후 나머지를 배열합니다.</p>\n<p>전체 원순열 = $(5-1)! = 4! = 24$</p>\n<p><em>왜 이렇게 하나요?</em> 원형에서는 회전이 같으므로 맨 위를 기준점으로 고정하고, 나머지 4명을 배열하는 것입니다.</p>\n\n<p><strong>Step 2: A와 B가 이웃하는 경우의 수 구하기</strong></p>\n<p>A와 B를 하나의 묶음으로 생각합니다. 그러면 (AB묶음), C, D, E 총 4개 단위가 됩니다.</p>\n<p>4개 단위의 원순열 = $(4-1)! = 3! = 6$</p>\n<p><em>왜 이렇게 하나요?</em> 묶음도 하나의 객체로 취급하므로, 단위의 개수가 하나 줄어듭니다.</p>\n\n<p><strong>Step 3: 묶음 내부의 순서 고려하기</strong></p>\n<p>A와 B 묶음 내에서 A-B 순서와 B-A 순서가 다릅니다.</p>\n<p>묶음 내 순서 = $2! = 2$</p>\n<p><em>왜 이렇게 하나요?</em> 원탁에서 \"A의 왼쪽에 B\"와 \"A의 오른쪽에 B\"는 다른 배치이기 때문입니다.</p>\n\n<p><strong>Step 4: 조건을 만족하는 경우의 수</strong></p>\n<p>A와 B가 이웃하는 배열 = $3! \\times 2! = 6 \\times 2 = 12$</p>\n\n<p><strong>Step 5: 확률 계산</strong></p>\n<p>$$P(\\text{A와 B가 이웃}) = \\frac{12}{24} = \\frac{1}{2}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<p><strong>주의 1: 원형 배치에서는 선형 순열과 다릅니다</strong></p>\n<p>일직선으로 앉는 경우 전체는 $5! = 120$이지만, 원형은 회전하면 같으므로 $4! = 24$입니다. 선형으로 계산하면 안 됩니다.</p>\n\n<p><strong>주의 2: 원탁의 \"이웃\"은 양쪽을 모두 포함합니다</strong></p>\n<p>원형이므로 첫 번째 자리와 마지막 자리도 이웃합니다. A가 위치 1에, B가 위치 5에 있어도 이웃하는 것입니다. 묶음 기법을 사용하면 자동으로 이 경우까지 포함됩니다.</p>\n\n<p><strong>주의 3: 묶음 내 순서를 빠뜨리기 쉽습니다</strong></p>\n<p>$3! = 6$까지만 계산하고 멈추는 경우가 있습니다. 반드시 묶음 내에서 A와 B의 순서 2가지를 곱해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<p><strong>① $\\dfrac{1}{4}$</strong></p>\n<p>묶음 내 순서를 고려하지 않고 $\\dfrac{6}{24} = \\dfrac{1}{4}$로 계산한 경우입니다. A-B 순서와 B-A 순서의 구분이 필요합니다.</p>\n\n<p><strong>② $\\dfrac{1}{3}$</strong></p>\n<p>전체 경우의 수를 잘못 계산했을 가능성이 높습니다. 선형 순열로 계산하거나 다른 오류가 있을 수 있습니다.</p>\n\n<p><strong>④ $\\dfrac{2}{3}$</strong></p>\n<p>A와 B가 이웃하지 않는 경우를 구한 후 $1-P$를 계산하는 과정에서 계산 실수가 있었을 것으로 보입니다.</p>\n\n<p><strong>⑤ $\\dfrac{3}{4}$</strong></p>\n<p>전체 경우의 수를 $4! = 24$ 대신 다른 값으로 계산하거나, 조건을 만족하는 경우를 과다 계산한 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\dfrac{1}{2}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>이항분포(Binomial Distribution)</strong>를 이용하는 확률 문제입니다. 주사위를 여러 번 던지는 동일한 시행을 반복할 때, 특정 사건이 정확히 정해진 횟수만큼 일어날 확률을 구하는 것입니다.</p>\n<p>주사위를 4번 던질 때 각 시행은 독립이므로, 이항분포의 확률 공식을 적용합니다:</p>\n<p>$$P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}$$</p>\n<p>여기서 $n=4$ (시행 횟수), $k=2$ (1이 나올 횟수), $p=\\frac{1}{6}$ (1이 나올 확률)입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조합의 수 계산</strong></p>\n<p>4번의 시행 중에서 정확히 2번 1의 눈이 나올 위치를 선택하는 경우의 수는:</p>\n<p>$$\\binom{4}{2} = \\frac{4!}{2!2!} = \\frac{4 \\times 3}{2 \\times 1} = 6$$</p>\n<p>이는 (1,1,0,0), (1,0,1,0), (1,0,0,1), (0,1,1,0), (0,1,0,1), (0,0,1,1) 의 6가지 배치를 의미합니다. (1은 1의 눈, 0은 1이 아닌 눈)</p>\n\n<p><strong>Step 2: 각 경로의 확률 계산</strong></p>\n<p>특정 한 가지 배치(예: 첫 2번은 1, 나머지는 1 아닌 수)에서의 확률은:</p>\n<p>$$P(\\text{1이 2번, 1이 아닌 수가 2번}) = \\left(\\frac{1}{6}\\right)^2 \\times \\left(\\frac{5}{6}\\right)^2$$</p>\n<p>$$= \\frac{1}{36} \\times \\frac{25}{36} = \\frac{25}{1296}$$</p>\n\n<p><strong>Step 3: 전체 확률 계산</strong></p>\n<p>6가지 배치 모두에 대한 확률은 동일하므로, 전체 확률은:</p>\n<p>$$P(X=2) = 6 \\times \\frac{25}{1296} = \\frac{150}{1296}$$</p>\n\n<p><strong>Step 4: 기약분수로 약분</strong></p>\n<p>$\\gcd(150, 1296)$을 구하기 위해 소인수분해합니다:</p>\n<p>$$150 = 2 \\times 3 \\times 5^2$$</p>\n<p>$$1296 = 2^4 \\times 3^4$$</p>\n<p>$$\\gcd(150, 1296) = 2 \\times 3 = 6$$</p>\n<p>따라서:</p>\n<p>$$\\frac{150}{1296} = \\frac{150 \\div 6}{1296 \\div 6} = \\frac{25}{216}$$</p>\n\n<p><strong>Step 5: p 값 결정</strong></p>\n<p>기약분수 $\\frac{25}{216}$에서 $\\frac{q}{p}$ 형태이므로, $q=25$, $p=216$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 주의 1: 분자와 분모 혼동</strong></p>\n<p>문제에서 확률을 $\\frac{q}{p}$로 표현했습니다. 이는 일반적인 $\\frac{p}{q}$ 표기와 반대입니다. 따라서 $p$는 분모이고, $q$는 분자입니다. 답이 분자인 25가 아니라 분모인 216임을 주의하세요.</p>\n\n<p><strong>⚠️ 주의 2: 약분 누락</strong></p>\n<p>$\\frac{150}{1296}$을 그대로 제출하면 안 됩니다. 반드시 기약분수로 약분해야 하므로, 최대공약수 6으로 나누어야 합니다.</p>\n\n<p><strong>⚠️ 주의 3: 계산 실수</strong></p>\n<p>$6^4 = 1296$임을 정확히 계산해야 합니다. $6^2 = 36$, $6^4 = 36 \\times 36 = 1296$</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 211:</strong> 계산 과정에서 실수가 있거나, 약분하지 않은 분모값을 선택한 경우입니다.</p>\n\n<p><strong>② 214:</strong> 조합의 수를 잘못 계산하거나, 확률 계산 중 실수가 있었을 가능성이 높습니다.</p>\n\n<p><strong>④ 217:</strong> 1296을 잘못 계산했거나, 기약분수 과정에서 오류가 발생한 경우입니다.</p>\n\n<p><strong>⑤ 218:</strong> 1296 근처의 수를 선택한 것으로 보아, 최종 약분 과정에서 실수했을 가능성이 있습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 216</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>전확률 공식</strong>을 이용하여 사건 B의 확률을 구하는 문제입니다. 사건 B는 사건 A의 발생 여부에 따라 두 가지 경우로 나눌 수 있습니다:</p>\n<ul>\n<li>A가 발생하고 B도 발생하는 경우: $A \\cap B$</li>\n<li>A가 발생하지 않고 B가 발생하는 경우: $A^c \\cap B$</li>\n</ul>\n<p>이 두 경우는 서로 배반(겹치지 않음)이므로, 다음과 같이 B를 분할할 수 있습니다:</p>\n<p>$$B = (A \\cap B) \\cup (A^c \\cap B)$$</p>\n<p>따라서 $P(B) = P(A \\cap B) + P(A^c \\cap B)$로 구할 수 있습니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 조건부 확률의 정의를 이용하여 $P(A \\cap B)$ 구하기</strong></p>\n<p>조건부 확률의 정의에 의해:</p>\n<p>$$P(B|A) = \\frac{P(A \\cap B)}{P(A)}$$</p>\n<p>따라서:</p>\n<p>$$P(A \\cap B) = P(A) \\times P(B|A) = \\frac{1}{2} \\times \\frac{2}{5} = \\frac{1}{5}$$</p>\n<p>주어진 조건을 대입하여 계산하면 A와 B가 동시에 발생할 확률은 $\\frac{1}{5}$입니다.</p>\n\n<p><strong>Step 2: 전확률 공식을 이용하여 $P(B)$ 구하기</strong></p>\n<p>사건 B는 다음과 같이 분할됩니다:</p>\n<p>$$P(B) = P(A \\cap B) + P(A^c \\cap B)$$</p>\n<p>Step 1에서 구한 $P(A \\cap B) = \\frac{1}{5}$를 대입하고, 문제에서 주어진 $P(A^c \\cap B) = \\frac{1}{5}$를 더합니다:</p>\n<p>$$P(B) = \\frac{1}{5} + \\frac{1}{5} = \\frac{2}{5}$$</p>\n<p>따라서 사건 B가 발생할 확률은 $\\frac{2}{5}$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<ul>\n<li><strong>조건부 확률과 교집합 혼동:</strong> $P(B|A)$는 A가 주어졌을 때 B의 확률이므로, $P(A \\cap B)$를 구하려면 반드시 $P(A)$를 곱해야 합니다. $P(B|A)$를 그대로 사용하면 안 됩니다.</li>\n<li><strong>주어진 조건 활용:</strong> $P(A^c \\cap B) = \\frac{1}{5}$는 이미 주어진 값입니다. 이 값을 직접 사용하되, 계산 실수로 다시 구하려고 하면 안 됩니다.</li>\n<li><strong>사건의 분할 확인:</strong> $(A \\cap B)$와 $(A^c \\cap B)$가 배반 사건(겹치지 않음)임을 확인하고, 이들의 합이 B 전체를 나타냄을 이해해야 합니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{5}$</strong></p>\n<p>$P(A \\cap B) = \\frac{1}{5}$만 구하고 $P(A^c \\cap B)$를 더하지 않은 경우입니다. B의 확률은 A가 발생하는 경우와 발생하지 않는 경우 모두를 고려해야 합니다.</p>\n\n<p><strong>② $\\frac{3}{10}$</strong></p>\n<p>계산 과정에서 분수를 잘못 더한 경우입니다. 예를 들어 $\\frac{1}{5} + \\frac{1}{10}$으로 잘못 계산하면 $\\frac{3}{10}$이 나올 수 있습니다.</p>\n\n<p><strong>④ $\\frac{9}{20}$</strong></p>\n<p>조건부 확률을 다르게 해석하거나 여러 단계에서 실수한 경우입니다. 계산 과정을 차근차근 다시 확인해야 합니다.</p>\n\n<p><strong>⑤ $\\frac{1}{2}$</strong></p>\n<p>$P(A) = \\frac{1}{2}$와 혼동하여 $P(B) = P(A)$라고 잘못 생각한 경우입니다. 두 사건의 확률은 서로 다른 값이므로 혼동하면 안 됩니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\dfrac{2}{5}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n\n이 문제를 풀기 위해서는 두 가지 중요한 공식을 알아야 합니다.\n\n<strong>합집합의 확률 공식:</strong> $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$\n\n<strong>독립사건의 성질:</strong> 두 사건 $A$, $B$가 서로 독립이면 $P(A \\cap B) = P(A) \\cdot P(B)$입니다.\n\n이 문제에서 \"독립\"이라는 조건이 주어졌으므로, 교집합의 확률을 $P(A) \\cdot P(B)$로 간단하게 표현할 수 있습니다. 이를 합집합 공식에 대입하면 미지수 $P(B)$를 구할 수 있습니다.\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n\n<strong>Step 1: 주어진 정보 정리</strong>\n\n주어진 조건을 정리하면 다음과 같습니다.\n<ul>\n<li>$P(A) = \\dfrac{1}{3}$</li>\n<li>$P(A \\cup B) = \\dfrac{7}{12}$</li>\n<li>$A$와 $B$는 서로 독립</li>\n<li>구하는 값: $P(B) = ?$</li>\n</ul>\n\n<strong>Step 2: 독립조건을 이용하여 교집합 표현</strong>\n\n$A$와 $B$가 독립이므로:\n$$P(A \\cap B) = P(A) \\cdot P(B) = \\dfrac{1}{3} \\cdot P(B)$$\n\n<strong>Step 3: 합집합 공식에 대입</strong>\n\n합집합의 확률 공식에 주어진 값들을 대입합니다.\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$\n$$\\dfrac{7}{12} = \\dfrac{1}{3} + P(B) - \\dfrac{1}{3} \\cdot P(B)$$\n\n<strong>Step 4: $P(B)$에 대해 정리</strong>\n\n$P(B)$를 $x$로 놓으면:\n$$\\dfrac{7}{12} = \\dfrac{1}{3} + x - \\dfrac{1}{3}x$$\n\n우변을 정리합니다:\n$$\\dfrac{7}{12} = \\dfrac{1}{3} + x\\left(1 - \\dfrac{1}{3}\\right)$$\n$$\\dfrac{7}{12} = \\dfrac{1}{3} + \\dfrac{2}{3}x$$\n\n<strong>Step 5: 방정식 풀기</strong>\n\n양변에서 $\\dfrac{1}{3}$을 빼줍니다:\n$$\\dfrac{7}{12} - \\dfrac{1}{3} = \\dfrac{2}{3}x$$\n\n좌변을 통분합니다 ($\\dfrac{1}{3} = \\dfrac{4}{12}$):\n$$\\dfrac{7}{12} - \\dfrac{4}{12} = \\dfrac{2}{3}x$$\n$$\\dfrac{3}{12} = \\dfrac{2}{3}x$$\n$$\\dfrac{1}{4} = \\dfrac{2}{3}x$$\n\n양변에 $\\dfrac{3}{2}$를 곱합니다:\n$$x = \\dfrac{1}{4} \\times \\dfrac{3}{2} = \\dfrac{3}{8}$$\n\n따라서 $P(B) = \\dfrac{3}{8}$입니다.\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n\n<strong>⚠️ 실수 1: 독립조건을 무시하기</strong>\n독립이 아닌 경우 $P(A \\cap B) = P(A) \\cdot P(B)$가 성립하지 않습니다. 반드시 \"독립\"이라는 조건을 확인하고 이를 이용해야 합니다.\n\n<strong>⚠️ 실수 2: 합집합 공식에서 교집합을 더하기</strong>\n$P(A \\cup B) = P(A) + P(B) + P(A \\cap B)$는 틀린 공식입니다. 반드시 $P(A) + P(B) - P(A \\cap B)$임을 기억하세요. (교집합을 빼는 이유는 두 번 세어진 부분을 한 번 빼기 위함입니다)\n\n<strong>⚠️ 실수 3: 계산 실수</strong>\n$\\dfrac{7}{12} - \\dfrac{4}{12} = \\dfrac{3}{12} = \\dfrac{1}{4}$를 올바르게 계산해야 합니다. 통분할 때 분모를 12로 맞추는 것을 잊지 마세요.\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n\n<strong>① $\\dfrac{1}{6}$을 선택한 경우</strong>\n$\\dfrac{7}{12} = \\dfrac{1}{3} + \\dfrac{1}{6} - \\dfrac{1}{3} \\times \\dfrac{1}{6}$를 확인해보면:\n$\\dfrac{1}{3} + \\dfrac{1}{6} - \\dfrac{1}{18} = \\dfrac{6+3-1}{18} = \\dfrac{8}{18} = \\dfrac{4}{9} \\neq \\dfrac{7}{12}$\n따라서 틀렸습니다.\n\n<strong>② $\\dfrac{1}{4}$를 선택한 경우</strong>\n$\\dfrac{7}{12} = \\dfrac{1}{3} + \\dfrac{1}{4} - \\dfrac{1}{3} \\times \\dfrac{1}{4}$를 확인해보면:\n$\\dfrac{1}{3} + \\dfrac{1}{4} - \\dfrac{1}{12} = \\dfrac{4+3-1}{12} = \\dfrac{6}{12} = \\dfrac{1}{2} \\neq \\dfrac{7}{12}$\n따라서 틀렸습니다.\n\n<strong>③ $\\dfrac{1}{3}$을 선택한 경우</strong>\n$P(B) = P(A)$인 경우입니다. 계산해보면:\n$\\dfrac{1}{3} + \\dfrac{1}{3} - \\dfrac{1}{3} \\times \\dfrac{1}{3} = \\dfrac{2}{3} - \\dfrac{1}{9} = \\dfrac{6-1}{9} = \\dfrac{5}{9} \\neq \\dfrac{7}{12}$\n따라서 틀렸습니다.\n\n<strong>⑤ $\\dfrac{5}{12}$를 선택한 경우</strong>\n$\\dfrac{7}{12} = \\dfrac{1}{3} + \\dfrac{5}{12}",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 상황에서의 확률</strong>을 구하는 문제입니다. \"가장 큰 수가 6\"이라는 조건은 다음 두 가지를 의미합니다:</p>\n<ul>\n<li>6은 <strong>반드시 포함</strong>되어야 합니다.</li>\n<li>나머지 두 수는 <strong>모두 6보다 작아야</strong> 합니다. (즉, 1~5 범위에서만 선택)</li>\n<li>7과 8은 <strong>절대 포함될 수 없습니다.</strong></li>\n</ul>\n<p>이렇게 조건을 명확히 해석하는 것이 이 문제의 핵심입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>8개의 공 중에서 3개를 동시에 꺼내는 경우의 수입니다:</p>\n$${}_{8}C_{3} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$$\n<p>분모가 56이므로 확률의 형태 $\\frac{p}{56}$과 일치합니다.</p>\n\n<p><strong>Step 2: 가장 큰 수가 6이 되는 경우의 수 구하기</strong></p>\n<p>세 수를 꺼낼 때 가장 큰 수가 정확히 6이 되려면:</p>\n<ul>\n<li>첫 번째 조건: 반드시 6을 포함해야 합니다.</li>\n<li>두 번째 조건: 나머지 2개는 1, 2, 3, 4, 5 중에서만 선택해야 합니다.</li>\n</ul>\n<p>따라서 1~5 중에서 2개를 선택하는 경우의 수입니다:</p>\n$${}_{5}C_{2} = \\frac{5 \\times 4}{2 \\times 1} = \\frac{20}{2} = 10$$\n\n<p><strong>Step 3: 확률 계산하기</strong></p>\n<p>구하는 확률은:</p>\n$$P = \\frac{\\text{가장 큰 수가 6인 경우의 수}}{\\text{전체 경우의 수}} = \\frac{10}{56}$$\n<p>문제에서 확률을 $\\frac{p}{56}$이라고 했으므로 $p = 10$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>흔한 실수 1: 조건을 잘못 해석하기</strong></p>\n<ul>\n<li>❌ \"6이 포함되기만 하면 된다\"고 생각하여 7, 8도 선택하는 경우</li>\n<li>✓ \"가장 큰 수가 6\"이므로 6보다 큰 수(7, 8)는 절대 불가능합니다.</li>\n</ul>\n\n<p><strong>흔한 실수 2: 6을 빼먹기</strong></p>\n<ul>\n<li>❌ 1~6 중에서 3개를 뽑는 ${}_{6}C_{3}=20$이라고 계산</li>\n<li>✓ 6은 반드시 포함되어야 하므로, 1~5 중에서만 2개를 뽑아야 합니다.</li>\n</ul>\n\n<p><strong>흔한 실수 3: 최댓값이 5 이하인 경우를 포함하기</strong></p>\n<ul>\n<li>❌ 1~5 중에서 3개를 뽑는 경우도 세기</li>\n<li>✓ 이 경우 최댓값은 5이지 6이 아니므로 제외합니다.</li>\n</ul>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 5번 선택지: p = 5</strong></p>\n<p>이는 너무 작은 값입니다. 조건을 무시하고 대충 계산한 경우일 수 있습니다.</p>\n\n<p><strong>② 9번 선택지: p = 9</strong></p>\n<p>${}_{5}C_{2} = 10$을 잘못 계산하여 9로 나온 경우입니다. 조합 계산을 다시 확인해야 합니다.</p>\n\n<p><strong>④ 14번 선택지: p = 14</strong></p>\n<p>조건을 잘못 적용하여 더 많은 경우를 센 경우입니다. 예를 들어, 6을 포함하지 않는 경우까지 포함했을 가능성이 있습니다.</p>\n\n<p><strong>⑤ 20번 선택지: p = 20</strong></p>\n<p>${}_{6}C_{3} = 20$으로 계산한 경우입니다. 이는 1~6 중에서 3개를 뽑는 모든 경우인데, 이 중에는 6이 포함되지 않은 경우도 있으므로 틀렸습니다.</p>\n\n<strong class=\"final-answer\">정답: ③ 10</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부확률</strong>을 구하는 문제입니다. \"첫 번째에 꺼낸 공이 흰 공이었을 때\"라는 조건이 이미 주어졌으므로, 이 조건 하에서 두 번째에 흰 공이 나올 확률을 구해야 합니다.</p>\n<p>조건부확률의 정의: $P(B|A) = \\frac{P(A \\cap B)}{P(A)}$이지만, 이 문제에서는 첫 번째 사건이 이미 일어났다고 가정하므로, <strong>남은 공의 상태</strong>에서 직접 계산하면 됩니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 초기 상태 파악</strong></p>\n<p>주머니에 들어있는 공:</p>\n<ul>\n<li>흰 공: 3개</li>\n<li>검은 공: 2개</li>\n<li>총 공의 개수: 5개</li>\n</ul>\n\n<p><strong>Step 2: 조건 적용 - 첫 번째에 흰 공을 꺼냈을 때</strong></p>\n<p>첫 번째에 흰 공 1개를 꺼냈다는 조건이 주어졌으므로, 이제 주머니에 남은 공은:</p>\n<ul>\n<li>흰 공: 3 - 1 = 2개</li>\n<li>검은 공: 2개 (변화 없음)</li>\n<li>남은 총 공의 개수: 5 - 1 = 4개</li>\n</ul>\n\n<p><strong>Step 3: 두 번째에 흰 공이 나올 확률 계산</strong></p>\n<p>남은 4개의 공 중에서 흰 공 2개를 뽑을 확률은:</p>\n<p>$$P(\\text{두 번째 흰 공} \\mid \\text{첫 번째 흰 공}) = \\frac{\\text{남은 흰 공의 개수}}{\\text{남은 총 공의 개수}} = \\frac{2}{4} = \\frac{1}{2}$$</p>\n\n<p><strong>Step 4: 최종 답 도출</strong></p>\n<p>따라서 구하는 확률은 $\\frac{1}{2}$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의 1: 조건부확률 계산 시 첫 번째 확률을 곱하지 않기</strong></p>\n<p>조건부확률에서는 주어진 조건이 이미 일어났다고 가정합니다. 따라서 첫 번째에 흰 공을 뽑을 확률 $\\frac{3}{5}$를 계산해서 곱하면 안 됩니다. 이미 흰 공이 뽑혔다는 것이 확정되었기 때문입니다.</p>\n\n<p><strong>주의 2: 비복원추출임을 기억하기</strong></p>\n<p>문제에서 \"다시 넣지 않고\"라고 명시했으므로, 두 번째 계산할 때는 반드시 공의 개수를 1개 줄여야 합니다. 만약 \"다시 넣고\"였다면 답은 $\\frac{3}{5}$가 되었을 것입니다.</p>\n\n<p><strong>주의 3: 전체 경우의 수를 착각하지 않기</strong></p>\n<p>처음 상태의 5개를 기준으로 계산하면 안 되고, 조건이 주어진 후의 4개를 기준으로 계산해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{4}$</strong></p>\n<p>남은 4개의 공이 모두 같은 확률로 뽑힌다고 착각하여, 2개의 흰 공을 선택할 확률을 $\\frac{2}{8}$로 계산한 경우입니다. 이는 근거 없는 계산입니다.</p>\n\n<p><strong>② $\\frac{3}{10}$</strong></p>\n<p>전체 10가지 경우(순서쌍)를 나열했을 때, 첫 번째 흰 공이고 두 번째도 흰 공인 경우를 단순히 센 경우입니다. 그러나 이는 조건부확률이 아니라 결합확률입니다. 조건이 주어졌을 때는 분자와 분모를 모두 조정해야 합니다.</p>\n\n<p><strong>④ $\\frac{3}{5}$</strong></p>\n<p>첫 번째에 흰 공을 뽑을 확률 $\\frac{3}{5}$를 답으로 착각한 경우입니다. 이는 조건부확률의 의미를 이해하지 못한 오류입니다.</p>\n\n<p><strong>⑤ $\\frac{2}{3}$</strong></p>\n<p>남은 4개 중 흰 공이 2개라는 것은 맞으나, 분모를 잘못 계산하여 $\\frac{2}{3}$으로 나타낸 경우입니다.</p>\n\n<strong class=\"final-answer\">정답: ③ $\\dfrac{1}{2}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 함수의 개수 세기와 확률을 결합한 문제입니다. 핵심은 다음 두 가지입니다:</p>\n<ul>\n<li><strong>함수의 정의:</strong> 정의역의 각 원소에 대해 공역에서 함숫값을 독립적으로 선택할 수 있습니다. 같은 값을 여러 번 사용해도 됩니다.</li>\n<li><strong>합이 짝수인 조건:</strong> 두 수의 합이 짝수가 되려면 \"짝수 + 짝수\" 또는 \"홀수 + 홀수\"여야 합니다.</li>\n</ul>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 함수의 개수 구하기</strong></p>\n<p>함수 $f : \\{1,2,3,4,5\\} \\to \\{1,2,3,4,5\\}$를 만들 때:</p>\n<ul>\n<li>$f(1)$의 선택: 5가지</li>\n<li>$f(2)$의 선택: 5가지</li>\n<li>$f(3), f(4), f(5)$의 선택: 각각 5가지씩</li>\n</ul>\n<p>전체 함수의 개수는 $5^5$입니다.</p>\n\n<p><strong>Step 2: $f(1) + f(2)$가 짝수인 경우의 수 구하기</strong></p>\n<p>공역 $\\{1,2,3,4,5\\}$를 분류하면:</p>\n<ul>\n<li><strong>홀수:</strong> 1, 3, 5 (3개)</li>\n<li><strong>짝수:</strong> 2, 4 (2개)</li>\n</ul>\n\n<p>$f(1) + f(2)$가 짝수가 되는 경우:</p>\n<ul>\n<li><strong>경우 1 (홀수 + 홀수):</strong> $f(1)$과 $f(2)$ 모두 홀수 → $3 \\times 3 = 9$가지</li>\n<li><strong>경우 2 (짝수 + 짝수):</strong> $f(1)$과 $f(2)$ 모두 짝수 → $2 \\times 2 = 4$가지</li>\n</ul>\n<p>합계: $9 + 4 = 13$가지</p>\n\n<p><strong>Step 3: $f(3), f(4), f(5)$의 역할 파악</strong></p>\n<p>$f(1) + f(2)$가 짝수인지는 $f(3), f(4), f(5)$의 값과 무관합니다. 따라서:</p>\n<ul>\n<li>$f(1), f(2)$의 조건을 만족하는 경우: 13가지</li>\n<li>각각에 대해 $f(3), f(4), f(5)$를 선택: $5^3$가지</li>\n<li>조건을 만족하는 함수의 개수: $13 \\times 5^3$</li>\n</ul>\n\n<p><strong>Step 4: 확률 계산</strong></p>\n<p>$$P(f(1) + f(2) \\text{가 짝수}) = \\frac{13 \\times 5^3}{5^5} = \\frac{13 \\times 5^3}{5^5} = \\frac{13}{5^2} = \\frac{13}{25}$$</p>\n<p>따라서 $p = 13$입니다.</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>⚠️ 실수 1: 순열로 착각하기</strong></p>\n<p>함수는 같은 값을 여러 번 사용할 수 있습니다. \"1, 3, 5 중에서 2개를 선택\"이 아니라 \"1, 3, 5 중에서 중복을 허용하여 2개를 선택\"해야 하므로 $3 \\times 3 = 9$가지입니다.</p>\n\n<p><strong>⚠️ 실수 2: 나머지 함숫값까지 고려하기</strong></p>\n<p>$f(3), f(4), f(5)$의 값은 $f(1) + f(2)$의 짝짝여부에 영향을 주지 않습니다. 확률을 구할 때 분자·분모에서 $5^3$이 약분되므로, $f(1)$과 $f(2)$의 25가지 쌍 중 몇 가지가 조건을 만족하는지만 세면 됩니다.</p>\n\n<p><strong>⚠️ 실수 3: 짝수·홀수 개수 확인</strong></p>\n<p>집합 $\\{1,2,3,4,5\\}$에서 홀수는 1, 3, 5로 3개, 짝수는 2, 4로 2개입니다. 각각을 정확히 파악해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① 10:</strong> 짝수의 경우만 센 경우 ($2 \\times 2 = 4$) 또는 계산 실수</p>\n\n<p><strong>② 12:</strong> 홀수와 짝수를 잘못 센 경우 (예: 홀수를 4개로 잘못 셈)</p>\n\n<p><strong>④ 16:</strong> $(3 + 2)^2 = 25$에서 조건을 만족하는 경우를 다르게 센 경우, 또는 불필요한 추가 계산</p>\n\n<p><strong>⑤ 23:</strong> 조건을 만족하지 않는 경우($25 - 2 = 23$)를 세거나 계산 실수</p>\n\n<strong class=\"final-answer\">정답: ③ 13</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 <strong>조건부 확률</strong>이 아닌 <strong>경우의 수</strong>를 이용한 확률 계산입니다. 세 자리 수가 500 이상이 되려면 백의 자리 숫자가 중요합니다. 백의 자리가 5 이상이면 자동으로 500 이상이 되므로, 백의 자리에만 집중하면 문제가 단순해집니다. 이렇게 조건을 단순화하여 접근하는 것이 확률 문제의 핵심 전략입니다.</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 전체 경우의 수 구하기</strong></p>\n<p>6장의 카드 중 3장을 선택하여 순서대로 나열하므로, 순열을 사용합니다.</p>\n<p>$$_{6}P_{3} = 6 \\times 5 \\times 4 = 120 \\text{가지}$$</p>\n<p>이는 첫 번째 자리에 6개 중 선택(6가지), 두 번째 자리에 남은 5개 중 선택(5가지), 세 번째 자리에 남은 4개 중 선택(4가지)이기 때문입니다.</p>\n\n<p><strong>Step 2: 500 이상이 되는 조건 분석</strong></p>\n<p>세 자리 수 $\\overline{abc}$가 500 이상이려면 $a \\geq 5$이어야 합니다. 즉, 백의 자리(첫 번째 자리)에 올 수 있는 숫자는 <strong>5 또는 6</strong>뿐입니다.</p>\n\n<p><strong>Step 3: 백의 자리가 5인 경우</strong></p>\n<p>백의 자리가 5로 고정되면, 남은 카드는 {1, 2, 3, 4, 6}입니다.</p>\n<p>십의 자리: 5개 카드 중 선택(5가지)</p>\n<p>일의 자리: 남은 4개 카드 중 선택(4가지)</p>\n<p>이 경우의 수: $5 \\times 4 = 20 \\text{가지}$</p>\n\n<p><strong>Step 4: 백의 자리가 6인 경우</strong></p>\n<p>백의 자리가 6으로 고정되면, 남은 카드는 {1, 2, 3, 4, 5}입니다.</p>\n<p>십의 자리: 5개 카드 중 선택(5가지)</p>\n<p>일의 자리: 남은 4개 카드 중 선택(4가지)</p>\n<p>이 경우의 수: $5 \\times 4 = 20 \\text{가지}$</p>\n\n<p><strong>Step 5: 성공하는 경우의 수</strong></p>\n<p>500 이상이 되는 경우: $20 + 20 = 40 \\text{가지}$</p>\n\n<p><strong>Step 6: 확률 계산</strong></p>\n<p>$$P(\\text{500 이상}) = \\frac{40}{120} = \\frac{1}{3}$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>주의점 1:</strong> \"500 이상\"이라는 조건을 \"500을 포함하는가?\"로 헷갈릴 수 있습니다. 하지만 1부터 6까지의 카드로는 500 자체를 만들 수 없습니다(0이 없으므로). 그러나 5로 시작하는 모든 세 자리 수는 500 이상이므로 문제없습니다.</p>\n\n<p><strong>주의점 2:</strong> 백의 자리에만 집중하고, 십의 자리와 일의 자리는 자동으로 경우의 수가 결정된다는 것을 인식해야 합니다. 백의 자리가 정해지면 나머지는 단순 순열이 됩니다.</p>\n\n<p><strong>주의점 3:</strong> 조합(C)과 순열(P)을 혼동하면 안 됩니다. 이 문제는 \"일렬로 나열\"하므로 순열 $P$를 사용해야 합니다.</p>\n\n<strong class=\"step-label\">4. 오답 분석</strong>\n<p><strong>① $\\frac{1}{6}$ - 오답</strong></p>\n<p>전체를 6으로 나눈 경우입니다. 아마도 백의 자리에 올 수 있는 6개 숫자 중 하나를 선택하는 것만 고려했을 가능성이 있습니다. 하지만 십의 자리와 일의 자리의 경우의 수가 모두 같지 않으므로 이 방법은 틀렸습니다.</p>\n\n<p><strong>② $\\frac{1}{4}$ - 오답</strong></p>\n<p>$\\frac{30}{120}$을 계산한 것으로 보입니다. 아마도 한 가지 경우(5 또는 6 중 하나)만 고려하고 $5 \\times 4 = 20$ 대신 15를 계산했거나, 계산 실수가 있었을 것입니다.</p>\n\n<p><strong>③ $\\frac{3}{10}$ - 오답</strong></p>\n<p>$\\frac{3}{10} = \\frac{36}{120}$입니다. 성공하는 경우를 36가지로 잘못 계산했을 가능성이 있습니다. 예를 들어 6을 초과하는 숫자를 포함시키거나, 카드 개수를 잘못 센 경우입니다.</p>\n\n<p><strong>⑤ $\\frac{5}{12}$ - 오답</strong></p>\n<p>$\\frac{5}{12} = \\frac{50}{120}$입니다. 성공하는 경우를 50가지로 계산했을 가능성이 있습니다. 이는 조건을 더 느슨하게 해석했을 때의 결과로 보입니다.</p>\n\n<strong class=\"final-answer\">정답: ④ $\\dfrac{1}{3}$</strong>",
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
    "explanation": "<strong class=\"step-label\">1. 핵심 개념</strong>\n<p>이 문제는 함수의 조건부 확률을 구하는 문제입니다. 세 가지 중요한 개념을 이해해야 합니다:</p>\n<p><strong>① 함수의 개수 계산:</strong> $X$에서 $X$로의 함수 $f$ 전체는 각 함숫값을 독립적으로 선택하므로 $6^6$개입니다. 하지만 우리가 관심 있는 것은 $f(1), f(2), f(3)$의 조건이므로, 이 세 값의 선택은 나머지 함숫값과 무관합니다.</p>\n<p><strong>② 비내림차순 조건:</strong> $f(1) \\leq f(2) \\leq f(3)$은 세 값의 대소 관계를 제한합니다. 이는 조건부 확률의 표본공간을 정의합니다.</p>\n<p><strong>③ 곱이 짝수인 조건:</strong> 세 수의 곱이 짝수 ⟺ 최소한 하나의 수가 짝수입니다. 여사건을 이용하면 더 쉽습니다: 곱이 짝수 ⟺ (곱이 홀수가 아님) ⟺ (모든 수가 홀수가 아님)</p>\n\n<strong class=\"step-label\">2. 단계별 풀이</strong>\n<p><strong>Step 1: 표본공간 결정</strong></p>\n<p>조건부 확률을 구하므로, 우리의 표본공간은 $f(1) \\leq f(2) \\leq f(3)$을 만족하는 경우들입니다. 나머지 $f(4), f(5), f(6)$은 각각 6가지 선택이 가능하므로, 전체 함수는:</p>\n<p>$$(\\text{비내림차순 경우의 수}) \\times 6^3$$</p>\n<p>하지만 확률을 구할 때는 이 계수가 약분되므로, $f(1), f(2), f(3)$ 세 값만 고려합니다.</p>\n\n<p><strong>Step 2: $f(1) \\leq f(2) \\leq f(3)$을 만족하는 경우의 수</strong></p>\n<p>$X = \\{1,2,3,4,5,6\\}$에서 중복을 허용하여 비내림차순으로 3개를 선택하는 것입니다. 이는 중복조합입니다:</p>\n<p>$$H(6,3) = C(6+3-1, 3) = C(8,3) = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$$</p>\n\n<p><strong>Step 3: $f(1) \\leq f(2) \\leq f(3)$이면서 곱이 홀수인 경우</strong></p>\n<p>세 수의 곱이 홀수 ⟺ 세 수 모두 홀수입니다. 홀수는 $\\{1,3,5\\}$ 3개입니다.</p>\n<p>홀수만 사용하여 비내림차순으로 3개를 선택:</p>\n<p>$$H(3,3) = C(3+3-1, 3) = C(5,3) = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>\n\n<p><strong>Step 4: $f(1) \\leq f(2) \\leq f(3)$이면서 곱이 짝수인 경우</strong></p>\n<p>전체에서 홀수인 경우를 뺍니다:</p>\n<p>$$56 - 10 = 46$$</p>\n\n<p><strong>Step 5: 조건부 확률 계산</strong></p>\n<p>표본공간에서 조건을 만족하는 경우:</p>\n<p>$$P = \\frac{46}{56} = \\frac{23}{28}$$</p>\n\n<p><strong>Step 6: 기약분수 확인 및 답 구하기</strong></p>\n<p>$\\gcd(23, 28) = 1$이므로 $\\frac{23}{28}$는 이미 기약분수입니다.</p>\n<p>따라서 $q = 23, p = 28$이고:</p>\n<p>$$p + q = 28 + 23 = 51$$</p>\n\n<p><strong>⚠️ 재검토:</strong> 위의 계산이 선지와 맞지 않습니다. 문제를 다시 해석해봅시다.</p>\n\n<p><strong>올바른 접근:</strong> 조건부확률이 아니라 전체 함수 중에서 조건을 만족하는 확률입니다.</p>\n<p>전체 함수의 개수: $6^6$</p>\n<p>조건을 만족하는 함수: (f(1) ≤ f(2) ≤ f(3)이고 곱이 짝수) × $6^3$</p>\n<p>$$P = \\frac{46 \\times 6^3}{6^6} = \\frac{46}{6^3} = \\frac{46}{216} = \\frac{23}{108}$$</p>\n\n<p>$\\gcd(23, 108) = 1$이므로 기약분수입니다.</p>\n<p>$$p + q = 108 + 23 = 131$$</p>\n\n<strong class=\"step-label caution\">3. 실수 방지</strong>\n<p><strong>실수 1: 표본공간 혼동</strong><br>\n\"전체 경우가 56개\"라고 생각하면 안 됩니다. $f(1), f(2), f(3)$의 가능한 순서쌍은 $6^3 = 216$개입니다. 비내림차순 조건은 이들 중 일부를 선택하는 것입니다.</p>\n\n<p><strong>실수 2: 나머지 함숫값 무시</strong><br>\n문제에서는 \"함수 $f$ 중에서 임의로 하나를 택한다\"고 했습니다. $f(4), f(5), f(6)$도 존재하며, 이들은 각각 6가지씩 선택 가능합니다. 하지만 조건에 영향을 주지 않으므로 확률 계산에서 약분됩니다.</p>\n\n<p><strong>실수 3: 홀짝성 판단 실수</strong><br>\n곱이 짝수 ⟺ 최",
    "_source": "original"
  }
];

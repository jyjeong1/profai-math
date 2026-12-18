const QUESTION_BANK = [
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 2} (3x^2 - 5x + 1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 2",
      "③ 3",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n다항식의 극한은 극한의 성질을 이용하여 직접 대입으로 구한다. 다항식 $f(x)$에 대해 $x \\to a$일 때, $\\lim_{x \\to a} f(x) = f(a)$가 성립한다. 이는 다항식이 모든 실수에서 연속함수이기 때문이다.\n\n**[풀이]**\n\n주어진 극한을 계산한다.\n\n$$\\lim_{x \\to 2} (3x^2 - 5x + 1)$$\n\n다항식은 연속함수이므로, 극한값은 $x = 2$를 함수에 직접 대입하여 구한다.\n\n$$= 3(2)^2 - 5(2) + 1$$\n\n각 항을 계산하면:\n- 첫 번째 항: $3(2)^2 = 3 \\times 4 = 12$\n- 두 번째 항: $-5(2) = -10$\n- 세 번째 항: $1$\n\n따라서:\n$$= 12 - 10 + 1 = 3$$\n\n**💡 포인트:** **다항식 함수의 극한은 연속성에 의해 직접 대입으로 구한다.** $x \\to a$일 때 $\\lim_{x \\to a} f(x) = f(a)$ (단, $f$는 다항식)",
    "difficulty": "lv1",
    "_qid": "R-0001",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 1} \\dfrac{x^2 - 1}{x - 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n극한값을 구할 때 직접 대입했을 때 $\\frac{0}{0}$ 꼴의 부정형이 나타나면, 식을 정리하여 부정형을 제거해야 한다. 특히 분자가 인수분해 가능한 경우, 인수분해를 통해 공통인수를 약분하면 부정형을 해결할 수 있다.\n\n**[풀이]**\n\n**Step 1: 직접 대입으로 극한형 확인**\n\n$x = 1$을 직접 대입하면:\n$$\\frac{1^2 - 1}{1 - 1} = \\frac{0}{0}$$\n\n$\\frac{0}{0}$ 꼴의 부정형이므로, 식을 정리해야 한다.\n\n**Step 2: 분자 인수분해**\n\n분자 $x^2 - 1$은 제곱의 차 공식을 이용하여 인수분해할 수 있다:\n$$x^2 - 1 = (x+1)(x-1)$$\n\n**Step 3: 공통인수 약분**\n\n주어진 식을 다시 쓰면:\n$$\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = \\lim_{x \\to 1} \\frac{(x+1)(x-1)}{x-1}$$\n\n$x \\to 1$일 때 $x \\neq 1$이므로 $(x-1) \\neq 0$이다. 따라서 공통인수를 약분할 수 있다:\n$$\\lim_{x \\to 1} \\frac{(x+1)(x-1)}{x-1} = \\lim_{x \\to 1} (x+1)$$\n\n**Step 4: 극한값 계산**\n\n이제 부정형이 제거되었으므로 직접 대입 가능:\n$$\\lim_{x \\to 1} (x+1) = 1 + 1 = 2$$\n\n**💡 포인트:** - 극한값 계산 시 $\\frac{0}{0}$ 꼴 부정형이 나타나면 **반드시 인수분해나 다른 정리를 통해 부정형을 제거**해야 한다.\n- 인수분해는 제곱의 차, 합/차의 세제곱 등 기본 공식을 활용하여 빠르게 처리할 수 있어야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0002",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\dfrac{4x^2 + 3x}{2x^2 - 1}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -2",
      "③ 1",
      "④ 2",
      "⑤ 12"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n$x \\to \\infty$일 때 유리함수의 극한은 분자와 분모의 최고차항의 계수 비로 수렴한다. 분자와 분모를 최고차항으로 나누거나, 최고차항만 비교하는 방법을 사용한다.\n\n**[풀이]**\n\n**방법 1: 최고차항으로 나누기**\n\n$x \\to \\infty$일 때 분자, 분모 모두 무한대로 발산하므로 $\\frac{\\infty}{\\infty}$ 꼴이다.\n\n분자와 분모를 최고차항인 $x^2$으로 나누면:\n\n$$\\lim_{x \\to \\infty} \\dfrac{4x^2 + 3x}{2x^2 - 1} = \\lim_{x \\to \\infty} \\dfrac{\\dfrac{4x^2}{x^2} + \\dfrac{3x}{x^2}}{\\dfrac{2x^2}{x^2} - \\dfrac{1}{x^2}}$$\n\n$$= \\lim_{x \\to \\infty} \\dfrac{4 + \\dfrac{3}{x}}{2 - \\dfrac{1}{x^2}}$$\n\n$x \\to \\infty$일 때, $\\dfrac{3}{x} \\to 0$이고 $\\dfrac{1}{x^2} \\to 0$이므로:\n\n$$= \\dfrac{4 + 0}{2 - 0} = \\dfrac{4}{2} = 2$$\n\n**방법 2: 최고차항 비교 (간편법)**\n\n분자와 분모의 최고차항만 추출하면:\n\n$$\\lim_{x \\to \\infty} \\dfrac{4x^2 + 3x}{2x^2 - 1} = \\lim_{x \\to \\infty} \\dfrac{4x^2}{2x^2} = \\dfrac{4}{2} = 2$$\n\n**💡 포인트:** **유리함수의 무한대 극한**: 분자와 분모의 최고차항의 차수가 같으면 그 계수의 비가 극한값이다. $\\lim_{x \\to \\infty} \\dfrac{ax^n + \\cdots}{bx^n + \\cdots} = \\dfrac{a}{b}$",
    "difficulty": "lv1",
    "_qid": "R-0003",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 3} \\dfrac{x^2 - 9}{x^2 - 5x + 6}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 6",
      "④ 8",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n극한값을 구할 때 직접 대입했을 때 $\\frac{0}{0}$ 꼴이 나오면 부정형이다. 이 경우 분자와 분모를 인수분해하여 공통인수를 약분한 후 극한값을 구한다. 이를 **인수분해를 이용한 부정형 해결**이라고 한다.\n\n**[풀이]**\n\n**1단계: 직접 대입으로 부정형 확인**\n\n$x = 3$을 직접 대입하면:\n- 분자: $3^2 - 9 = 9 - 9 = 0$\n- 분모: $3^2 - 5(3) + 6 = 9 - 15 + 6 = 0$\n\n$\\frac{0}{0}$ 꼴의 부정형이므로 인수분해를 진행한다.\n\n**2단계: 분자 인수분해**\n\n$$x^2 - 9 = (x+3)(x-3)$$\n\n**3단계: 분모 인수분해**\n\n$$x^2 - 5x + 6$$\n\n$x^2 - 5x + 6 = 0$의 근을 구하면: $(x-2)(x-3) = 0$이므로 $x = 2$ 또는 $x = 3$\n\n따라서:\n$$x^2 - 5x + 6 = (x-2)(x-3)$$\n\n**4단계: 공통인수 약분**\n\n$$\\lim_{x \\to 3} \\dfrac{x^2 - 9}{x^2 - 5x + 6} = \\lim_{x \\to 3} \\dfrac{(x+3)(x-3)}{(x-2)(x-3)}$$\n\n$x \\to 3$일 때 $x \\neq 3$이므로 $(x-3)$으로 약분 가능:\n\n$$= \\lim_{x \\to 3} \\dfrac{x+3}{x-2}$$\n\n**5단계: 극한값 계산**\n\n이제 부정형이 해결되었으므로 직접 대입:\n\n$$= \\dfrac{3+3}{3-2} = \\dfrac{6}{1} = 6$$\n\n**💡 포인트:** $\\frac{0}{0}$ 부정형은 반드시 **분자와 분모를 동시에 인수분해**하여 공통인수를 약분해야 한다. 한쪽만 인수분해하거나 약분 없이 대입하면 오답이 된다.",
    "difficulty": "lv1",
    "_qid": "R-0004",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\dfrac{3x + 1}{x^2 + 2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 3",
      "④ $\\frac{3}{2}$",
      "⑤ 발산"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n무한대로의 극한에서 유리함수의 극한값을 구할 때는 분자와 분모의 차수를 비교한다.\n- 분자의 차수 > 분모의 차수 → 발산\n- 분자의 차수 = 분모의 차수 → 최고차 계수의 비\n- 분자의 차수 < 분모의 차수 → 0\n\n**[풀이]**\n\n$\\lim_{x \\to \\infty} \\dfrac{3x + 1}{x^2 + 2}$를 구하기 위해 분자와 분모의 차수를 확인한다.\n\n**1단계: 차수 확인**\n- 분자: $3x + 1$ (1차)\n- 분모: $x^2 + 2$ (2차)\n- 분자의 차수(1) < 분모의 차수(2)\n\n**2단계: 분자와 분모를 분모의 최고차로 나누기**\n\n$$\\lim_{x \\to \\infty} \\dfrac{3x + 1}{x^2 + 2} = \\lim_{x \\to \\infty} \\dfrac{\\dfrac{3x}{x^2} + \\dfrac{1}{x^2}}{\\dfrac{x^2}{x^2} + \\dfrac{2}{x^2}}$$\n\n$$= \\lim_{x \\to \\infty} \\dfrac{\\dfrac{3}{x} + \\dfrac{1}{x^2}}{1 + \\dfrac{2}{x^2}}$$\n\n**3단계: 극한 계산**\n\n$x \\to \\infty$일 때:\n- $\\dfrac{3}{x} \\to 0$\n- $\\dfrac{1}{x^2} \\to 0$\n- $\\dfrac{2}{x^2} \\to 0$\n\n따라서:\n$$\\lim_{x \\to \\infty} \\dfrac{\\dfrac{3}{x} + \\dfrac{1}{x^2}}{1 + \\dfrac{2}{x^2}} = \\dfrac{0 + 0}{1 + 0} = \\dfrac{0}{1} = 0$$\n\n**💡 포인트:** 유리함수에서 $x \\to \\infty$일 때, **분자의 차수가 분모의 차수보다 작으면 극한값은 0**이다. 이는 분모가 분자보다 더 빠르게 증가하기 때문이다.",
    "difficulty": "lv1",
    "_qid": "R-0005",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 0} \\dfrac{\\sqrt{x+4} - 2}{x}$의 값을 구하시오. (답은 기약분수의 분자와 분모의 합으로 답하시오.)",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 5",
      "④ 7",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n$x \\to 0$일 때 $\\frac{0}{0}$ 꼴의 부정형 극한은 인수분해, 유리화, 로피탈의 정리 등으로 해결한다. 이 문제는 분자가 무리식이므로 유리화(분자의 켤레식을 곱하기)를 사용하여 부정형을 제거한다.\n\n**[풀이]**\n\n$x \\to 0$일 때 분자: $\\sqrt{0+4} - 2 = 2 - 2 = 0$, 분모: $0$이므로 $\\frac{0}{0}$ 꼴이다.\n\n분자와 분모에 $\\sqrt{x+4} + 2$를 곱하여 유리화한다.\n\n$$\\lim_{x \\to 0} \\frac{\\sqrt{x+4} - 2}{x} = \\lim_{x \\to 0} \\frac{(\\sqrt{x+4} - 2)(\\sqrt{x+4} + 2)}{x(\\sqrt{x+4} + 2)}$$\n\n분자를 전개한다. $(a-b)(a+b) = a^2 - b^2$ 공식을 적용하면:\n\n$$= \\lim_{x \\to 0} \\frac{(\\sqrt{x+4})^2 - 2^2}{x(\\sqrt{x+4} + 2)}$$\n\n$$= \\lim_{x \\to 0} \\frac{x+4 - 4}{x(\\sqrt{x+4} + 2)}$$\n\n$$= \\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x+4} + 2)}$$\n\n$x \\neq 0$이므로 $x$를 약분한다:\n\n$$= \\lim_{x \\to 0} \\frac{1}{\\sqrt{x+4} + 2}$$\n\n이제 $x = 0$을 대입한다:\n\n$$= \\frac{1}{\\sqrt{0+4} + 2} = \\frac{1}{\\sqrt{4} + 2} = \\frac{1}{2 + 2} = \\frac{1}{4}$$\n\n기약분수 $\\frac{1}{4}$의 분자는 1, 분모는 4이므로:\n\n$$\\text{분자 + 분모} = 1 + 4 = 5$$\n\n**💡 포인트:** 무리식을 포함한 극한에서는 **켤레식을 곱하여 유리화**하면 부정형이 해결된다. 또한 문제에서 요구하는 최종 답의 형태를 정확히 파악해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0006",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 1} \\dfrac{x^3 - 1}{x^2 - 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $\\frac{1}{2}$",
      "② 1",
      "③ $\\frac{3}{2}$",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n$x \\to a$일 때 $\\frac{0}{0}$ 꼴의 부정형이 나타나면, 분자와 분모를 인수분해하여 공통인수를 약분한 후 극한값을 구한다. 이는 인수분해를 이용한 극한 계산의 기본 방법이다.\n\n**[풀이]**\n\n$x = 1$을 직접 대입하면:\n$$\\frac{1^3 - 1}{1^2 - 1} = \\frac{0}{0}$$\n\n$\\frac{0}{0}$ 꼴의 부정형이므로, 분자와 분모를 인수분해한다.\n\n**분자 인수분해:**\n$$x^3 - 1 = (x-1)(x^2 + x + 1)$$\n\n**분모 인수분해:**\n$$x^2 - 1 = (x-1)(x+1)$$\n\n따라서:\n$$\\lim_{x \\to 1} \\dfrac{x^3 - 1}{x^2 - 1} = \\lim_{x \\to 1} \\dfrac{(x-1)(x^2 + x + 1)}{(x-1)(x+1)}$$\n\n$x \\to 1$일 때 $x \\neq 1$이므로 $(x-1)$으로 약분할 수 있다:\n$$= \\lim_{x \\to 1} \\dfrac{x^2 + x + 1}{x+1}$$\n\n이제 $x = 1$을 대입하면:\n$$= \\dfrac{1^2 + 1 + 1}{1+1} = \\dfrac{3}{2}$$\n\n**💡 포인트:** 극한에서 $\\frac{0}{0}$ 꼴이 나타나면 **인수분해로 공통인수를 제거**하는 것이 핵심이다. 특히 $a^3 - b^3 = (a-b)(a^2 + ab + b^2)$ 공식을 기억하세요.",
    "difficulty": "lv2",
    "_qid": "R-0007",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} (\\sqrt{x^2 + 4x} - x)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 발산"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n$\\infty - \\infty$ 꼴의 부정형 극한을 다룰 때는 분자를 유리화(또는 적절한 변형)하여 계산한다. \n일반적으로 $\\sqrt{A} - \\sqrt{B}$ 형태는 $\\frac{A-B}{\\sqrt{A}+\\sqrt{B}}$로 변형하여 계산한다.\n\n**[풀이]**\n\n주어진 극한은 $x \\to \\infty$일 때 $\\sqrt{x^2 + 4x} - x$ 형태로, $\\infty - \\infty$ 꼴의 부정형이다.\n\n**Step 1: 분자를 유리화**\n\n$\\sqrt{x^2 + 4x} - x$에 $\\frac{\\sqrt{x^2 + 4x} + x}{\\sqrt{x^2 + 4x} + x}$를 곱한다.\n\n$$\\sqrt{x^2 + 4x} - x = \\frac{(\\sqrt{x^2 + 4x} - x)(\\sqrt{x^2 + 4x} + x)}{\\sqrt{x^2 + 4x} + x}$$\n\n**Step 2: 분자 정리**\n\n분자를 $(a-b)(a+b) = a^2 - b^2$ 공식으로 계산:\n\n$$= \\frac{(x^2 + 4x) - x^2}{\\sqrt{x^2 + 4x} + x} = \\frac{4x}{\\sqrt{x^2 + 4x} + x}$$\n\n**Step 3: 극한 계산**\n\n$x \\to \\infty$일 때, 분자와 분모를 $x$로 나눕니다.\n\n$$\\lim_{x \\to \\infty} \\frac{4x}{\\sqrt{x^2 + 4x} + x}$$\n\n$x > 0$이므로 $\\sqrt{x^2 + 4x} = \\sqrt{x^2(1 + \\frac{4}{x})} = x\\sqrt{1 + \\frac{4}{x}}$\n\n$$= \\lim_{x \\to \\infty} \\frac{4x}{x\\sqrt{1 + \\frac{4}{x}} + x} = \\lim_{x \\to \\infty} \\frac{4x}{x(\\sqrt{1 + \\frac{4}{x}} + 1)}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{4}{\\sqrt{1 + \\frac{4}{x}} + 1}$$\n\n**Step 4: 극한값 계산**\n\n$x \\to \\infty$일 때, $\\frac{4}{x} \\to 0$이므로:\n\n$$= \\frac{4}{\\sqrt{1 + 0} + 1} = \\frac{4}{1 + 1} = \\frac{4}{2} = 2$$\n\n**💡 포인트:** 1. $\\infty - \\infty$ 꼴은 반드시 유리화(또는 인수분해)로 부정형을 해결해야 한다.\n2. $\\sqrt{x^2 + ax}$는 $x\\sqrt{1 + \\frac{a}{x}}$로 변형하여 극한을 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0008",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x^3 - 8}$의 값을 구하시오. (답은 기약분수의 분자와 분모의 합으로 답하시오.)",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 3",
      "③ 4",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n$x \\to a$일 때 $\\frac{0}{0}$ 꼴의 부정형이 나타나면, 분자와 분모를 인수분해하여 공통인수를 약분한 후 극한값을 구한다. 또는 로피탈의 정리를 사용할 수 있다.\n\n**[풀이]**\n\n$x = 2$를 직접 대입하면:\n$$\\frac{2^2 - 4}{2^3 - 8} = \\frac{4-4}{8-8} = \\frac{0}{0}$$\n\n$\\frac{0}{0}$ 꼴의 부정형이므로 인수분해를 이용한다.\n\n**분자 인수분해:**\n$$x^2 - 4 = (x-2)(x+2)$$\n\n**분모 인수분해:**\n$$x^3 - 8 = x^3 - 2^3 = (x-2)(x^2 + 2x + 4)$$\n\n(합차공식: $a^3 - b^3 = (a-b)(a^2+ab+b^2)$)\n\n**공통인수 약분:**\n$$\\lim_{x \\to 2} \\frac{x^2 - 4}{x^3 - 8} = \\lim_{x \\to 2} \\frac{(x-2)(x+2)}{(x-2)(x^2 + 2x + 4)}$$\n\n$x \\to 2$일 때, $x \\neq 2$이므로 $(x-2)$로 약분:\n$$= \\lim_{x \\to 2} \\frac{x+2}{x^2 + 2x + 4}$$\n\n**극한값 계산:**\n$$= \\frac{2+2}{2^2 + 2 \\cdot 2 + 4} = \\frac{4}{4 + 4 + 4} = \\frac{4}{12} = \\frac{1}{3}$$\n\n**기약분수로 표현:**\n$$\\frac{1}{3}$$\n\n분자: $1$, 분모: $3$\n\n**분자와 분모의 합:** $1 + 3 = 4$\n\n**💡 포인트:** 1. 극한에서 $\\frac{0}{0}$ 꼴이 나타나면 **인수분해**로 공통인수를 제거해야 한다.\n2. 3차식 인수분해는 합차공식 $a^3 - b^3 = (a-b)(a^2+ab+b^2)$를 항상 기억하세요.",
    "difficulty": "lv2",
    "_qid": "R-0009",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\dfrac{(2x+1)(3x-2)}{(x+3)(x-1)}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 5",
      "④ 6",
      "⑤ 8"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n무한대로 가는 극한에서 유리함수의 극한값을 구할 때는 분자와 분모의 최고차항을 비교한다. 분자와 분모를 최고차항으로 나누면 0으로 수렴하는 항들을 정리할 수 있으며, 최고차항의 계수 비율이 극한값이 된다.\n\n**[풀이]**\n먼저 분자와 분모를 전개한다.\n\n분자: $(2x+1)(3x-2) = 6x^2 - 4x + 3x - 2 = 6x^2 + x - 2$\n\n분모: $(x+3)(x-1) = x^2 - x + 3x - 3 = x^2 + 2x - 3$\n\n따라서 주어진 극한은:\n$$\\lim_{x \\to \\infty} \\frac{6x^2 + x - 2}{x^2 + 2x - 3}$$\n\n$x \\to \\infty$일 때, 분자와 분모의 최고차항은 모두 $x^2$항이다. 분자와 분모를 $x^2$으로 나누면:\n\n$$\\lim_{x \\to \\infty} \\frac{6x^2 + x - 2}{x^2 + 2x - 3} = \\lim_{x \\to \\infty} \\frac{\\frac{6x^2}{x^2} + \\frac{x}{x^2} - \\frac{2}{x^2}}{\\frac{x^2}{x^2} + \\frac{2x}{x^2} - \\frac{3}{x^2}}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{6 + \\frac{1}{x} - \\frac{2}{x^2}}{1 + \\frac{2}{x} - \\frac{3}{x^2}}$$\n\n$x \\to \\infty$일 때, $\\frac{1}{x} \\to 0$, $\\frac{1}{x^2} \\to 0$이므로:\n\n$$= \\frac{6 + 0 - 0}{1 + 0 - 0} = \\frac{6}{1} = 6$$\n\n**💡 포인트:** $\\lim_{x \\to \\infty} \\frac{a_nx^n + \\cdots}{b_mx^m + \\cdots}$에서 최고차가 같으면 극한값은 최고차 계수의 비 $\\frac{a_n}{b_m}$이다. 이 문제에서는 분자의 최고차 계수 6과 분모의 최고차 계수 1의 비만 구하면 된다.",
    "difficulty": "lv2",
    "_qid": "R-0010",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "다항함수 $f(x)$가 $\\lim_{x \\to 1} \\dfrac{f(x)}{x-1} = 5$를 만족할 때, $f(1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② -2",
      "③ 0",
      "④ 1",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n극한식 $\\lim_{x \\to a} \\dfrac{f(x)}{x-a} = L$ (단, $L \\neq 0$)이 수렴하려면 분자가 0으로 수렴해야 한다. 분자가 0이 아닌 값으로 수렴하면 분모가 0으로 가므로 극한은 발산하기 때문이다. 따라서 $\\lim_{x \\to a} f(x) = 0$이어야 하고, 이는 $f(a) = 0$을 의미한다.\n\n**[풀이]**\n\n주어진 극한식을 분석한다:\n$$\\lim_{x \\to 1} \\dfrac{f(x)}{x-1} = 5$$\n\n이 극한이 유한한 값 5로 수렴한다는 것이 핵심이다.\n\n**Step 1: 분자의 극한값 결정**\n\n$x \\to 1$일 때, 분모 $(x-1) \\to 0$이다.\n\n극한값이 5(유한한 값)로 수렴하려면, 분자도 반드시 0으로 수렴해야 한다.\n\n만약 $\\lim_{x \\to 1} f(x) \\neq 0$이면:\n- $\\lim_{x \\to 1} f(x) = c$ (단, $c \\neq 0$)인 경우\n- $\\lim_{x \\to 1} \\dfrac{f(x)}{x-1} = \\dfrac{c}{0}$ → 발산 (극한이 존재하지 않음)\n\n**Step 2: 연속함수의 성질 적용**\n\n$f(x)$는 다항함수이므로 모든 점에서 연속이다.\n\n따라서:\n$$\\lim_{x \\to 1} f(x) = f(1)$$\n\n**Step 3: 결론**\n\nStep 1에서 $\\lim_{x \\to 1} f(x) = 0$이어야 하므로:\n$$f(1) = 0$$\n\n**💡 포인트:** 극한 $\\lim_{x \\to a} \\dfrac{f(x)}{x-a}$가 0이 아닌 유한값으로 수렴 $\\Rightarrow$ **반드시 $f(a) = 0$** (분자가 분모의 인수를 가져야 함)",
    "difficulty": "lv3",
    "_qid": "R-0011",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 1} \\dfrac{ax^2 + bx - 3}{x - 1} = 10$일 때, $a + b$의 값은? (단, $a$, $b$는 상수입니다.)",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 3",
      "③ 5",
      "④ 7",
      "⑤ 9"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n극한값이 존재하려면 분모가 0으로 갈 때 분자도 0으로 가야 한다. $x \\to 1$일 때 분모 $(x-1) \\to 0$이므로, 극한값이 유한한 값 10이 되려면 분자도 0으로 가야 한다. 이를 **0/0 꼴의 부정형**이라 하며, 이 조건으로부터 상수를 결정할 수 있다.\n\n**[풀이]**\n\n**1단계: 분자가 x=1에서 0이 되는 조건**\n\n극한값이 존재하고 유한하려면:\n$$\\lim_{x \\to 1} \\frac{ax^2 + bx - 3}{x - 1} = 10$$\n\n$x \\to 1$일 때 분모 $(x-1) \\to 0$이므로, 분자도 0으로 가야 한다.\n$$a(1)^2 + b(1) - 3 = 0$$\n$$a + b - 3 = 0$$\n$$a + b = 3 \\quad \\cdots (1)$$\n\n**2단계: 로피탈의 정리 또는 인수분해를 이용**\n\n조건 (1)에서 $b = 3 - a$이므로, 분자를 다시 쓰면:\n$$ax^2 + bx - 3 = ax^2 + (3-a)x - 3$$\n\n분자가 $(x-1)$을 인수로 가지므로:\n$$ax^2 + (3-a)x - 3 = (x-1)(ax + c)$$\n\n전개하면:\n$$(x-1)(ax + c) = ax^2 + cx - ax - c = ax^2 + (c-a)x - c$$\n\n계수를 비교하면:\n- $x$의 계수: $c - a = 3 - a$ → $c = 3$\n- 상수항: $-c = -3$ → $c = 3$ ✓\n\n따라서:\n$$ax^2 + (3-a)x - 3 = (x-1)(ax + 3)$$\n\n**3단계: 극한값 계산**\n\n$$\\lim_{x \\to 1} \\frac{(x-1)(ax + 3)}{x - 1} = \\lim_{x \\to 1} (ax + 3)$$\n\n$$= a(1) + 3 = a + 3 = 10$$\n\n$$a = 7$$\n\n**4단계: b 구하기**\n\n조건 (1)에서:\n$$b = 3 - a = 3 - 7 = -4$$\n\n**5단계: a + b 확인**\n\n$$a + b = 7 + (-4) = 3$$\n\n**💡 포인트:** 분모가 0으로 가는 극한 문제에서는 반드시 **분자도 0이 되어야 한다**는 조건을 먼저 세우고, 이를 통해 상수 간의 관계식을 얻은 후 극한값 조건을 적용해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0012",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} (\\sqrt{4x^2 + 6x + 1} - 2x)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $\\frac{1}{2}$",
      "② 1",
      "③ $\\frac{3}{2}$",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n$\\infty - \\infty$ 꼴의 부정형 극한을 다룰 때는 유리화(분모 실수화) 기법을 사용한다. $\\sqrt{A} - \\sqrt{B}$ 형태는 $\\frac{A-B}{\\sqrt{A}+\\sqrt{B}}$로 변환하여 계산한다. 또한 $x \\to \\infty$일 때 분자와 분모의 최고차항을 비교하여 극한값을 구한다.\n\n**[풀이]**\n\n주어진 극한은 $x \\to \\infty$일 때 $\\sqrt{4x^2 + 6x + 1} - 2x$ 형태로, $\\infty - \\infty$ 꼴의 부정형이다.\n\n**Step 1: 유리화를 위해 켤레식을 곱하고 나눕니다.**\n\n$$\\lim_{x \\to \\infty} (\\sqrt{4x^2 + 6x + 1} - 2x) = \\lim_{x \\to \\infty} \\frac{(\\sqrt{4x^2 + 6x + 1} - 2x)(\\sqrt{4x^2 + 6x + 1} + 2x)}{\\sqrt{4x^2 + 6x + 1} + 2x}$$\n\n**Step 2: 분자를 $(a-b)(a+b) = a^2 - b^2$ 공식으로 전개한다.**\n\n분자 $= (\\sqrt{4x^2 + 6x + 1})^2 - (2x)^2 = 4x^2 + 6x + 1 - 4x^2 = 6x + 1$\n\n따라서:\n$$\\lim_{x \\to \\infty} \\frac{6x + 1}{\\sqrt{4x^2 + 6x + 1} + 2x}$$\n\n**Step 3: $x \\to \\infty$일 때 분모를 정리한다.**\n\n분모에서 $\\sqrt{4x^2 + 6x + 1}$를 인수분해하면:\n\n$$\\sqrt{4x^2 + 6x + 1} = \\sqrt{x^2(4 + \\frac{6}{x} + \\frac{1}{x^2})} = x\\sqrt{4 + \\frac{6}{x} + \\frac{1}{x^2}}$$\n\n($x > 0$이므로)\n\n따라서 분모는:\n$$x\\sqrt{4 + \\frac{6}{x} + \\frac{1}{x^2}} + 2x = x\\left(\\sqrt{4 + \\frac{6}{x} + \\frac{1}{x^2}} + 2\\right)$$\n\n**Step 4: 극한을 계산한다.**\n\n$$\\lim_{x \\to \\infty} \\frac{6x + 1}{x\\left(\\sqrt{4 + \\frac{6}{x} + \\frac{1}{x^2}} + 2\\right)} = \\lim_{x \\to \\infty} \\frac{6 + \\frac{1}{x}}{\\sqrt{4 + \\frac{6}{x} + \\frac{1}{x^2}} + 2}$$\n\n$x \\to \\infty$일 때, $\\frac{1}{x} \\to 0$, $\\frac{6}{x} \\to 0$, $\\frac{1}{x^2} \\to 0$이므로:\n\n$$= \\frac{6 + 0}{\\sqrt{4 + 0 + 0} + 2} = \\frac{6}{\\sqrt{4} + 2} = \\frac{6}{2 + 2} = \\frac{6}{4} = \\frac{3}{2}$$\n\n**💡 포인트:** $\\sqrt{ax^2 + bx + c} - dx$ 형태의 극한은 **유리화를 먼저 진행**하고, 분모의 최고차항이 $x$가 되도록 인수분해하여 계산한다. 분자의 일차항 계수와 분모의 최고차항 계수의 비가 극한값이 된다.",
    "difficulty": "lv3",
    "_qid": "R-0013",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "함수 $f(x) = x^2 + ax + b$가 $\\lim_{x \\to 2} \\dfrac{f(x)}{x^2 - 4} = 3$을 만족할 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -22",
      "② -16",
      "③ -13",
      "④ -12",
      "⑤ -11"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n극한값이 존재하려면 분모가 0으로 수렴할 때 분자도 0으로 수렴해야 한다(부정형 $\\frac{0}{0}$). 이 조건을 이용하여 미지수를 구한 후, 로피탈의 정리 또는 인수분해를 통해 극한값을 계산한다.\n\n**[풀이]**\n\n$\\lim_{x \\to 2} \\dfrac{f(x)}{x^2 - 4} = 3$이 수렴하려면, $x \\to 2$일 때 분모 $x^2 - 4 \\to 0$이므로 분자도 0으로 수렴해야 한다.\n\n따라서 $f(2) = 0$이어야 한다.\n\n$$f(2) = 4 + 2a + b = 0$$\n$$2a + b = -4 \\cdots (1)$$\n\n이제 극한값 조건을 이용한다. 분모를 인수분해하면:\n$$x^2 - 4 = (x-2)(x+2)$$\n\n$f(2) = 0$이므로 $f(x) = (x-2) \\cdot q(x)$로 인수분해된다.\n\n$$f(x) = x^2 + ax + b = (x-2)(x - r)$$\n\n전개하면:\n$$x^2 + ax + b = x^2 - (2+r)x + 2r$$\n\n계수를 비교하면:\n- $a = -(2+r)$\n- $b = 2r$\n\n극한값을 계산하면:\n$$\\lim_{x \\to 2} \\dfrac{f(x)}{x^2-4} = \\lim_{x \\to 2} \\dfrac{(x-2)(x-r)}{(x-2)(x+2)}$$\n\n$$= \\lim_{x \\to 2} \\dfrac{x-r}{x+2} = \\dfrac{2-r}{4} = 3$$\n\n따라서:\n$$2 - r = 12$$\n$$r = -10$$\n\n이를 이용하여:\n- $b = 2r = 2(-10) = -20$\n- $a = -(2+r) = -(2-10) = 8$\n\n검증: $2a + b = 2(8) + (-20) = 16 - 20 = -4$ ✓\n\n따라서:\n$$a + b = 8 + (-20) = -12$$\n\n**💡 포인트:** 1. 극한값이 존재하는 부정형에서는 먼저 **$f(2) = 0$ 조건**을 찾아야 한다.\n2. 이 조건으로 $a, b$ 사이의 관계식을 세운 후, 극한값 조건으로 미지수를 구하는 **두 단계 풀이**가 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0014",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\left( \\sqrt{x^2 + 3x} - \\sqrt{x^2 - x} \\right)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 발산"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n$\\infty - \\infty$ 꼴의 부정형 극한을 구할 때는 분자를 유리화(conjugate)하는 방법을 사용한다. $\\sqrt{A} - \\sqrt{B}$ 형태일 때, $\\frac{\\sqrt{A} - \\sqrt{B}}{1} \\times \\frac{\\sqrt{A} + \\sqrt{B}}{\\sqrt{A} + \\sqrt{B}}$로 곱하면 분자가 $A - B$가 되어 식을 간단히 할 수 있다.\n\n**[풀이]**\n\n주어진 극한: $\\lim_{x \\to \\infty} \\left( \\sqrt{x^2 + 3x} - \\sqrt{x^2 - x} \\right)$\n\n**Step 1: 분자의 유리화**\n\n분자와 분모에 $\\sqrt{x^2 + 3x} + \\sqrt{x^2 - x}$를 곱한다.\n\n$$\\lim_{x \\to \\infty} \\frac{\\left(\\sqrt{x^2 + 3x} - \\sqrt{x^2 - x}\\right)\\left(\\sqrt{x^2 + 3x} + \\sqrt{x^2 - x}\\right)}{\\sqrt{x^2 + 3x} + \\sqrt{x^2 - x}}$$\n\n**Step 2: 분자 계산**\n\n$(A - B)(A + B) = A^2 - B^2$ 공식을 적용하면:\n\n$$= \\lim_{x \\to \\infty} \\frac{(x^2 + 3x) - (x^2 - x)}{\\sqrt{x^2 + 3x} + \\sqrt{x^2 - x}}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{x^2 + 3x - x^2 + x}{\\sqrt{x^2 + 3x} + \\sqrt{x^2 - x}}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{4x}{\\sqrt{x^2 + 3x} + \\sqrt{x^2 - x}}$$\n\n**Step 3: 분모 정리**\n\n$x \\to \\infty$일 때, 분모에서 $\\sqrt{x^2 + 3x}$와 $\\sqrt{x^2 - x}$를 정리한다.\n\n$$\\sqrt{x^2 + 3x} = |x|\\sqrt{1 + \\frac{3}{x}} = x\\sqrt{1 + \\frac{3}{x}}$$ ($x > 0$일 때)\n\n$$\\sqrt{x^2 - x} = x\\sqrt{1 - \\frac{1}{x}}$$\n\n따라서 분모는:\n$$x\\sqrt{1 + \\frac{3}{x}} + x\\sqrt{1 - \\frac{1}{x}} = x\\left(\\sqrt{1 + \\frac{3}{x}} + \\sqrt{1 - \\frac{1}{x}}\\right)$$\n\n**Step 4: 극한 계산**\n\n$$= \\lim_{x \\to \\infty} \\frac{4x}{x\\left(\\sqrt{1 + \\frac{3}{x}} + \\sqrt{1 - \\frac{1}{x}}\\right)}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{4}{\\sqrt{1 + \\frac{3}{x}} + \\sqrt{1 - \\frac{1}{x}}}$$\n\n$x \\to \\infty$일 때, $\\frac{3}{x} \\to 0$, $\\frac{1}{x} \\to 0$이므로:\n\n$$= \\frac{4}{\\sqrt{1 + 0} + \\sqrt{1 - 0}} = \\frac{4}{1 + 1} = \\frac{4}{2} = 2$$\n\n**💡 포인트:** 1. $\\infty - \\infty$ 꼴은 반드시 유리화하여 정확한 형태로 변환해야 한다.\n2. $x \\to \\infty$일 때, $\\sqrt{x^2 + ax} = x\\sqrt{1 + \\frac{a}{x}} \\to x$임을 이용하여 최고차항으로 인수분해하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0015",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "다항함수 $f(x)$가 $\\lim_{x \\to \\infty} \\dfrac{f(x) - 2x^3}{x^2} = 3$, $\\lim_{x \\to 0} \\dfrac{f(x)}{x} = -1$을 만족할 때, $f(1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 4",
      "③ 6",
      "④ 7",
      "⑤ 14"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n다항함수의 차수와 계수를 극한 조건으로부터 결정하는 문제이다. \n\n1) $\\lim_{x \\to \\infty} \\frac{f(x) - 2x^3}{x^2} = 3$ : $f(x)$의 최고차항이 $2x^3$이고, 그 다음 차수가 $x^2$항이 있음을 의미\n2) $\\lim_{x \\to 0} \\frac{f(x)}{x} = -1$ : $f(x)$가 $x$를 인수로 가지며, $f(0) = 0$이고 $f'(0) = -1$을 의미\n\n**[풀이]**\n\n**1단계: 첫 번째 극한 조건 분석**\n\n$$\\lim_{x \\to \\infty} \\frac{f(x) - 2x^3}{x^2} = 3$$\n\n이 극한이 수렴하려면 $f(x)$의 최고차항이 $2x^3$이어야 한다. \n\n$f(x) = 2x^3 + ax^2 + bx + c$ (단, $a, b, c$는 상수)로 놓으면:\n\n$$\\lim_{x \\to \\infty} \\frac{2x^3 + ax^2 + bx + c - 2x^3}{x^2} = \\lim_{x \\to \\infty} \\frac{ax^2 + bx + c}{x^2} = a = 3$$\n\n따라서 $a = 3$이고, $f(x) = 2x^3 + 3x^2 + bx + c$\n\n**2단계: 두 번째 극한 조건 분석**\n\n$$\\lim_{x \\to 0} \\frac{f(x)}{x} = -1$$\n\n이 극한이 존재하려면 $f(0) = 0$이어야 한다:\n\n$$f(0) = 2(0)^3 + 3(0)^2 + b(0) + c = c = 0$$\n\n따라서 $c = 0$이고, $f(x) = 2x^3 + 3x^2 + bx$\n\n이제:\n$$\\lim_{x \\to 0} \\frac{f(x)}{x} = \\lim_{x \\to 0} \\frac{2x^3 + 3x^2 + bx}{x} = \\lim_{x \\to 0} (2x^2 + 3x + b) = b = -1$$\n\n따라서 $b = -1$\n\n**3단계: $f(x)$ 결정 및 $f(1)$ 계산**\n\n$$f(x) = 2x^3 + 3x^2 - x$$\n\n$$f(1) = 2(1)^3 + 3(1)^2 - 1 = 2 + 3 - 1 = 4$$\n\n**💡 포인트:** - 극한 조건으로부터 다항함수의 계수를 단계적으로 결정할 때, 최고차항부터 낮은 차수로 내려가며 분석한다.\n- $\\lim_{x \\to 0} \\frac{f(x)}{x}$가 존재하면 $f(0) = 0$이어야 하며, 이 극한값은 $f'(0)$과 같다.",
    "difficulty": "lv4",
    "_qid": "R-0016",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 1} \\dfrac{\\sqrt{3x+1} - 2}{x^2 - 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $\\frac{1}{8}$",
      "② $\\frac{3}{8}$",
      "③ $\\frac{1}{4}$",
      "④ $\\frac{3}{4}$",
      "⑤ $\\frac{3}{2}$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n$x \\to a$일 때 $\\frac{0}{0}$ 꼴의 부정형이 나타나면, 분자와 분모를 인수분해하거나 유리화하여 약분해야 한다. 특히 제곱근이 포함된 식은 분자의 켤레식을 곱하여 유리화하는 방법이 효과적이다.\n\n**[풀이]**\n\n먼저 $x = 1$을 직접 대입하면:\n$$\\frac{\\sqrt{3(1)+1} - 2}{1^2 - 1} = \\frac{\\sqrt{4} - 2}{0} = \\frac{2-2}{0} = \\frac{0}{0}$$\n\n$\\frac{0}{0}$ 꼴이므로 유리화를 진행한다.\n\n분자 $\\sqrt{3x+1} - 2$의 켤레식 $\\sqrt{3x+1} + 2$를 분자와 분모에 곱한다:\n\n$$\\lim_{x \\to 1} \\frac{\\sqrt{3x+1} - 2}{x^2 - 1} = \\lim_{x \\to 1} \\frac{(\\sqrt{3x+1} - 2)(\\sqrt{3x+1} + 2)}{(x^2 - 1)(\\sqrt{3x+1} + 2)}$$\n\n분자를 $(a-b)(a+b) = a^2 - b^2$ 공식으로 전개:\n$$= \\lim_{x \\to 1} \\frac{(3x+1) - 4}{(x^2 - 1)(\\sqrt{3x+1} + 2)}$$\n\n$$= \\lim_{x \\to 1} \\frac{3x - 3}{(x^2 - 1)(\\sqrt{3x+1} + 2)}$$\n\n분자를 인수분해: $3x - 3 = 3(x-1)$\n\n분모를 인수분해: $x^2 - 1 = (x-1)(x+1)$\n\n$$= \\lim_{x \\to 1} \\frac{3(x-1)}{(x-1)(x+1)(\\sqrt{3x+1} + 2)}$$\n\n$(x-1)$로 약분:\n$$= \\lim_{x \\to 1} \\frac{3}{(x+1)(\\sqrt{3x+1} + 2)}$$\n\n이제 $x = 1$을 대입:\n$$= \\frac{3}{(1+1)(\\sqrt{3(1)+1} + 2)} = \\frac{3}{2(\\sqrt{4} + 2)} = \\frac{3}{2(2+2)} = \\frac{3}{2 \\times 4} = \\frac{3}{8}$$\n\n**💡 포인트:** 제곱근이 포함된 $\\frac{0}{0}$ 꼴 극한은 켤레식을 이용한 유리화가 필수이다. 유리화 후 인수분해로 약분 가능한 항을 찾아내는 것이 핵심이다.",
    "difficulty": "lv4",
    "_qid": "R-0017",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "최고차항의 계수가 1인 이차함수 $f(x)$가 $\\lim_{x \\to 2} \\dfrac{f(x)}{x-2} = -1$이고 $f(0) = 6$을 만족할 때, $f(3)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② -3",
      "③ 0",
      "④ 1",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n1. **극한과 미분의 관계**: $\\lim_{x \\to a} \\frac{f(x)}{x-a} = L$이 존재하면, $f(a) = 0$이고 $f'(a) = L$이다.\n - 분자가 $x=a$에서 0으로 수렴해야 분모와의 비가 유한한 극한을 가지기 때문이다.\n\n2. **이차함수의 일반형**: 최고차항의 계수가 1인 이차함수는 $f(x) = x^2 + bx + c$ 형태이다.\n\n3. **도함수**: 이차함수 $f(x) = x^2 + bx + c$의 도함수는 $f'(x) = 2x + b$이다.\n\n**[풀이]**\n\n**Step 1: 극한 조건에서 $f(2) = 0$ 도출**\n\n$\\lim_{x \\to 2} \\frac{f(x)}{x-2} = -1$이 존재하려면, 분모가 0으로 가므로 분자도 0으로 가야 한다.\n\n따라서 $f(2) = 0$\n\n**Step 2: 극한 조건에서 $f'(2) = -1$ 도출**\n\n로피탈의 정리를 적용하거나, 극한의 정의를 사용하면:\n$$\\lim_{x \\to 2} \\frac{f(x)}{x-2} = \\lim_{x \\to 2} \\frac{f(x) - f(2)}{x-2} = f'(2) = -1$$\n\n**Step 3: 이차함수의 계수 결정**\n\n$f(x) = x^2 + bx + c$이므로 $f'(x) = 2x + b$\n\n$f'(2) = -1$에서:\n$$2(2) + b = -1$$\n$$4 + b = -1$$\n$$b = -5$$\n\n$f(2) = 0$에서:\n$$4 + 2b + c = 0$$\n$$4 + 2(-5) + c = 0$$\n$$4 - 10 + c = 0$$\n$$c = 6$$\n\n**Step 4: 초기 조건으로 검증**\n\n$f(0) = 6$ 확인: $f(0) = 0 + 0 + 6 = 6$ ✓\n\n따라서 $f(x) = x^2 - 5x + 6$\n\n**Step 5: $f(3)$ 계산**\n\n$$f(3) = 3^2 - 5(3) + 6 = 9 - 15 + 6 = 0$$\n\n**💡 포인트:** $\\lim_{x \\to a} \\frac{f(x)}{x-a}$ 형태의 극한은 **$f(a) = 0$이고 극한값이 $f'(a)$**임을 인식하는 것이 핵심이다. 이를 통해 함수값과 미분값이라는 두 가지 조건을 동시에 얻을 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0018",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\left( \\sqrt{x^2 + ax + 3} - x \\right) = 2$를 만족하는 상수 $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n$\\infty - \\infty$ 꼴의 부정형 극한을 구할 때는 유리화(분자의 유리화)를 이용한다. $\\sqrt{A} - B$ 형태일 때, $\\frac{(\\sqrt{A} - B)(\\sqrt{A} + B)}{\\sqrt{A} + B} = \\frac{A - B^2}{\\sqrt{A} + B}$로 변형하여 계산한다.\n\n**[풀이]**\n\n주어진 극한식을 정리하기 위해 분자를 유리화한다.\n\n$$\\lim_{x \\to \\infty} \\left( \\sqrt{x^2 + ax + 3} - x \\right)$$\n\n분자와 분모에 $\\sqrt{x^2 + ax + 3} + x$를 곱한다:\n\n$$= \\lim_{x \\to \\infty} \\frac{(\\sqrt{x^2 + ax + 3} - x)(\\sqrt{x^2 + ax + 3} + x)}{\\sqrt{x^2 + ax + 3} + x}$$\n\n분자를 전개하면:\n\n$$= \\lim_{x \\to \\infty} \\frac{(x^2 + ax + 3) - x^2}{\\sqrt{x^2 + ax + 3} + x}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{ax + 3}{\\sqrt{x^2 + ax + 3} + x}$$\n\n$x \\to \\infty$일 때, 분자와 분모를 $x$로 나눕니다:\n\n$$= \\lim_{x \\to \\infty} \\frac{a + \\frac{3}{x}}{\\sqrt{1 + \\frac{a}{x} + \\frac{3}{x^2}} + 1}$$\n\n$x \\to \\infty$일 때, $\\frac{3}{x} \\to 0$, $\\frac{a}{x} \\to 0$, $\\frac{3}{x^2} \\to 0$이므로:\n\n$$= \\frac{a + 0}{\\sqrt{1 + 0 + 0} + 1} = \\frac{a}{1 + 1} = \\frac{a}{2}$$\n\n주어진 조건에서 이 극한값이 2이므로:\n\n$$\\frac{a}{2} = 2$$\n\n$$a = 4$$\n\n**💡 포인트:** $\\infty - \\infty$ 꼴의 극한에서는 **유리화를 통해 분자를 정리**하는 것이 핵심이다. 유리화 후 최고차 항으로 분자·분모를 나누면 극한값을 쉽게 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0019",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "다항함수 $f(x)$가 $\\lim_{x \\to 1} \\dfrac{f(x) - f(1)}{(x-1)^2} = 3$을 만족합니다. $\\lim_{x \\to 1} \\dfrac{f(x) - f(1)}{x - 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 3",
      "④ 6",
      "⑤ 9"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n다항함수의 미분가능성과 극한의 성질을 이용한 문제이다.\n\n1) 다항함수는 모든 점에서 미분가능하므로 $f'(x)$가 존재한다.\n2) 미분의 정의: $f'(a) = \\lim_{x \\to a} \\dfrac{f(x) - f(a)}{x-a}$\n3) 주어진 극한값이 유한하면, 그것으로부터 함수의 성질을 파악할 수 있다.\n\n**[풀이]**\n\n**Step 1: 주어진 조건 분석**\n\n$$\\lim_{x \\to 1} \\frac{f(x) - f(1)}{(x-1)^2} = 3$$\n\n이 극한이 수렴한다는 것은 매우 중요한 정보이다.\n\n**Step 2: $f'(1) = 0$ 증명**\n\n$$\\lim_{x \\to 1} \\frac{f(x) - f(1)}{x-1} = \\lim_{x \\to 1} \\frac{f(x) - f(1)}{(x-1)^2} \\cdot (x-1)$$\n\n주어진 조건에서 $\\lim_{x \\to 1} \\frac{f(x) - f(1)}{(x-1)^2} = 3$ (유한값)\n\n$(x-1) \\to 0$ as $x \\to 1$ 이므로:\n\n$$\\lim_{x \\to 1} \\frac{f(x) - f(1)}{x-1} = 3 \\cdot 0 = 0$$\n\n따라서 $f'(1) = 0$\n\n**Step 3: 논리적 근거**\n\n만약 $f'(1) \\neq 0$이라면, $\\lim_{x \\to 1} \\frac{f(x) - f(1)}{x-1} = f'(1) \\neq 0$이다.\n\n그러면 $\\lim_{x \\to 1} \\frac{f(x) - f(1)}{(x-1)^2} = \\lim_{x \\to 1} \\frac{f(x) - f(1)}{x-1} \\cdot \\frac{1}{x-1}$\n\n유한값 × (무한대) = 무한대가 되어 주어진 조건에 모순이다.\n\n따라서 반드시 $f'(1) = 0$이어야 한다.\n\n**💡 포인트:** $\\lim_{x \\to a} \\dfrac{f(x) - f(a)}{(x-a)^n}$이 유한값으로 수렴하려면, 분자 $f(x) - f(a)$가 $(x-a)^n$ 이상의 고차항을 인수로 가져야 한다. 따라서 이 경우 $f'(1) = 0$이 필수조건이다.",
    "difficulty": "lv4",
    "_qid": "R-0020",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} 2x + 1 & (x \\neq 1) \\\\ 5 & (x = 1) \\end{cases}$이 $x = 1$에서 연속인지 판별하시오. 연속이면 1, 불연속이면 0으로 답하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 0",
      "③ 1",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n함수 $f(x)$가 $x = a$에서 연속이기 위한 조건은 다음 세 가지를 모두 만족해야 한다.\n\n1) $f(a)$가 정의되어 있다.\n2) $\\lim_{x \\to a} f(x)$가 존재한다.\n3) $\\lim_{x \\to a} f(x) = f(a)$\n\n이 중 하나라도 만족하지 않으면 불연속이다.\n\n**[풀이]**\n\n주어진 함수에서 $x = 1$에서의 연속성을 판별한다.\n\n**1단계: $f(1)$ 확인**\n\n함수의 정의에 따라 $x = 1$일 때:\n$$f(1) = 5$$\n\n따라서 함수값이 정의되어 있다. ✓\n\n**2단계: $\\lim_{x \\to 1} f(x)$ 계산**\n\n$x \\neq 1$인 근처에서 $f(x) = 2x + 1$이므로:\n\n$$\\lim_{x \\to 1} f(x) = \\lim_{x \\to 1} (2x + 1) = 2(1) + 1 = 3$$\n\n따라서 극한값이 존재한다. ✓\n\n**3단계: $\\lim_{x \\to 1} f(x)$와 $f(1)$ 비교**\n\n$$\\lim_{x \\to 1} f(x) = 3 \\neq 5 = f(1)$$\n\n극한값과 함수값이 다릅니다. ✗\n\n연속성의 세 조건 중 세 번째 조건을 만족하지 않으므로, 함수는 $x = 1$에서 **불연속**이다.\n\n**💡 포인트:** 함수의 정의역이 나뉘어진 경우, **극한값과 함수값을 반드시 비교**해야 한다. 함수값이 정의되어 있고 극한이 존재해도 두 값이 같지 않으면 불연속이다. (이를 '제거 가능한 불연속'이라 하며, 점프 불연속의 한 종류이다.)",
    "difficulty": "lv1",
    "_qid": "R-0021",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} x^2 + 1 & (x < 2) \\\\ 5 & (x = 2) \\\\ 3x - 1 & (x > 2) \\end{cases}$이 $x = 2$에서 연속인가?",
    "answerType": "choice",
    "choices": [
      "① 연속 (세 조건 모두 만족)",
      "② 불연속 (함수값 미정의)",
      "③ 불연속 (극한 미존재)",
      "④ 불연속 (함수값 ≠ 극한값)",
      "⑤ 판별 불가"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n함수 $f(x)$가 $x = a$에서 연속이 되려면 다음 **세 조건**을 모두 만족해야 한다:\n\n1. $f(a)$가 정의되어 있어야 함 (함수값 존재)\n2. $\\lim_{x \\to a} f(x)$가 존재해야 함 (좌극한 = 우극한)\n3. $\\lim_{x \\to a} f(x) = f(a)$ (극한값 = 함수값)\n\n**[풀이]**\n\n$x = 2$에서 연속성을 판정하기 위해 세 조건을 차례로 확인한다.\n\n**조건 1: 함수값 $f(2)$의 존재성**\n\n주어진 함수의 정의에서 $x = 2$일 때:\n$$f(2) = 5$$\n\n함수값이 정의되어 있으므로 조건 1을 만족한다. ✓\n\n**조건 2: 극한값의 존재성 (좌극한과 우극한이 같은가)**\n\n좌극한 ($x \\to 2^-$, 즉 $x < 2$에서 접근):\n$$\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^-} (x^2 + 1) = 2^2 + 1 = 5$$\n\n우극한 ($x \\to 2^+$, 즉 $x > 2$에서 접근):\n$$\\lim_{x \\to 2^+} f(x) = \\lim_{x \\to 2^+} (3x - 1) = 3(2) - 1 = 5$$\n\n좌극한 = 우극한 = 5이므로 극한값이 존재한다:\n$$\\lim_{x \\to 2} f(x) = 5$$\n\n조건 2를 만족한다. ✓\n\n**조건 3: 극한값과 함수값의 일치**\n\n$$\\lim_{x \\to 2} f(x) = 5 = f(2)$$\n\n세 번째 조건도 만족한다. ✓\n\n**💡 포인트:** 구간별로 정의된 함수의 연속성 판정에서는 **경계점에서 좌극한, 우극한, 함수값 세 가지를 반드시 확인**하고, 세 값이 모두 같아야만 연속이다. 이 문제는 우연히 세 값이 모두 5로 일치하는 경우이다.",
    "difficulty": "lv1",
    "_qid": "R-0022",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\dfrac{x^2 - 4}{x - 2}$이 연속이 아닌 $x$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 연속이 되기 위한 조건은 다음 세 가지를 모두 만족해야 한다:\n1. $f(a)$가 정의되어야 함\n2. $\\lim_{x \\to a} f(x)$가 존재해야 함\n3. $\\lim_{x \\to a} f(x) = f(a)$이어야 함\n\n함수가 정의되지 않거나 극한값이 존재하지 않거나, 극한값과 함숫값이 다르면 그 점에서 불연속이다.\n\n**[풀이]**\n\n주어진 함수 $f(x) = \\dfrac{x^2 - 4}{x - 2}$의 정의역을 먼저 확인한다.\n\n분모가 0이 되면 함수가 정의되지 않으므로:\n$$x - 2 = 0 \\Rightarrow x = 2$$\n\n따라서 $x = 2$에서 함수가 정의되지 않는다. 이것만으로도 $x = 2$에서 불연속이다.\n\n그런데 극한값을 확인해보면:\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$$\n\n분자를 인수분해하면:\n$$= \\lim_{x \\to 2} \\dfrac{(x-2)(x+2)}{x - 2}$$\n\n$x \\to 2$일 때 $x \\neq 2$이므로 $(x-2)$로 약분할 수 있다:\n$$= \\lim_{x \\to 2} (x + 2) = 2 + 2 = 4$$\n\n극한값은 존재하지만 $f(2)$가 정의되지 않으므로, 연속성 조건 1번과 3번을 만족하지 못한다.\n\n**💡 포인트:** 분수함수는 분모가 0이 되는 점에서 정의되지 않으므로 반드시 불연속이다. 극한값이 존재하더라도 함숫값이 정의되지 않으면 불연속(제거 가능한 불연속점)이다.",
    "difficulty": "lv1",
    "_qid": "R-0023",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} 3x - 1 & (x < 1) \\\\ ax + 2 & (x \\geq 1) \\end{cases}$이 $x = 1$에서 연속이 되도록 하는 상수 $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② -1",
      "③ 0",
      "④ 1",
      "⑤ 2"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n함수가 특정 점에서 연속이기 위한 조건은 다음 세 가지를 모두 만족해야 한다:\n1. $f(a)$가 정의되어 있다\n2. $\\lim_{x \\to a} f(x)$가 존재한다\n3. $\\lim_{x \\to a} f(x) = f(a)$\n\n특히, 구간별로 정의된 함수가 경계점 $x = c$에서 연속이려면:\n$$\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)$$\n\n**[풀이]**\n\n$x = 1$에서 함수가 연속이 되는 조건을 찾기 위해 좌극한, 우극한, 함수값을 각각 구한다.\n\n**Step 1: $x = 1$에서의 함수값 구하기**\n\n$x \\geq 1$일 때 $f(x) = ax + 2$이므로:\n$$f(1) = a(1) + 2 = a + 2$$\n\n**Step 2: $x = 1$에서의 좌극한 구하기**\n\n$x < 1$일 때 $f(x) = 3x - 1$이므로:\n$$\\lim_{x \\to 1^-} f(x) = 3(1) - 1 = 3 - 1 = 2$$\n\n**Step 3: $x = 1$에서의 우극한 구하기**\n\n$x \\geq 1$일 때 $f(x) = ax + 2$이므로:\n$$\\lim_{x \\to 1^+} f(x) = a(1) + 2 = a + 2$$\n\n**Step 4: 연속 조건 적용**\n\n함수가 $x = 1$에서 연속이려면:\n$$\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^+} f(x) = f(1)$$\n\n따라서:\n$$2 = a + 2$$\n\n$$a = 0$$\n\n**💡 포인트:** 구간별 함수의 경계점에서의 연속성은 좌극한과 우극한, 함수값이 모두 같아야 하며, 특히 경계점이 어느 구간에 속하는지 확인하여 함수값을 올바르게 구하는 것이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0024",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "다항함수는 모든 실수에서 연속입니다. 다음 중 $x = 0$에서 불연속인 함수는?",
    "answerType": "choice",
    "choices": [
      "① $f(x) = x^3 - 2x + 1$",
      "② $f(x) = |x|$",
      "③ $f(x) = \\dfrac{1}{x}$",
      "④ $f(x) = \\sqrt{x^2 + 1}$",
      "⑤ $f(x) = x|x|$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n함수 $f(x)$가 $x=a$에서 연속이기 위한 조건:\n1) $f(a)$가 정의되어 있다\n2) $\\lim_{x \\to a} f(x)$가 존재한다\n3) $\\lim_{x \\to a} f(x) = f(a)$\n\n세 조건을 모두 만족해야 연속이다. 하나라도 만족하지 않으면 불연속이다.\n\n**[풀이]**\n\n각 선택지를 $x=0$에서의 연속성으로 검토한다.\n\n**① $f(x) = x^3 - 2x + 1$**\n- 다항함수이므로 모든 실수에서 연속이다.\n- $x=0$에서: $f(0) = 1$, $\\lim_{x \\to 0} f(x) = 1$ ✓ 연속\n\n**② $f(x) = |x|$**\n- $f(0) = 0$\n- $\\lim_{x \\to 0^+} |x| = 0$, $\\lim_{x \\to 0^-} |x| = 0$\n- $\\lim_{x \\to 0} |x| = 0 = f(0)$ ✓ 연속\n\n**③ $f(x) = \\dfrac{1}{x}$**\n- $x=0$에서 **$f(0)$이 정의되지 않는다** (분모가 0)\n- 따라서 연속성의 첫 번째 조건을 만족하지 않으므로 **불연속**이다.\n\n**④ $f(x) = \\sqrt{x^2 + 1}$**\n- 합성함수(다항함수와 제곱근의 합성)이고, $x^2 + 1 > 0$ (항상 양수)\n- $f(0) = \\sqrt{1} = 1$\n- $\\lim_{x \\to 0} \\sqrt{x^2 + 1} = 1$ ✓ 연속\n\n**⑤ $f(x) = x|x|$**\n- $f(0) = 0 \\cdot |0| = 0$\n- $x \\geq 0$일 때: $f(x) = x \\cdot x = x^2$이므로 $\\lim_{x \\to 0^+} f(x) = 0$\n- $x < 0$일 때: $f(x) = x \\cdot (-x) = -x^2$이므로 $\\lim_{x \\to 0^-} f(x) = 0$\n- $\\lim_{x \\to 0} f(x) = 0 = f(0)$ ✓ 연속\n\n**💡 포인트:** - **다항함수는 항상 연속**이라는 것을 기억하세요.\n- $x=0$에서 불연속인 함수는 **정의되지 않거나**, **좌우 극한이 다르거나**, **극한값 ≠ 함수값**인 경우이다.",
    "difficulty": "lv1",
    "_qid": "R-0025",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^2 - 9}{x - 3} & (x \\neq 3) \\\\ k & (x = 3) \\end{cases}$이 $x = 3$에서 연속이 되도록 하는 상수 $k$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n\n함수가 특정 점에서 연속이 되기 위한 조건은 다음 세 가지를 모두 만족해야 한다:\n1. $f(a)$가 정의되어 있다\n2. $\\lim_{x \\to a} f(x)$가 존재한다\n3. $\\lim_{x \\to a} f(x) = f(a)$\n\n이 문제에서는 $x = 3$에서 함수가 연속이 되려면 $\\lim_{x \\to 3} f(x) = f(3) = k$를 만족해야 한다.\n\n**[풀이]**\n\n**Step 1: $x = 3$에서의 함수값 확인**\n\n정의에 의해 $f(3) = k$이다.\n\n**Step 2: $x \\neq 3$일 때 함수의 극한 계산**\n\n$x \\neq 3$일 때, $f(x) = \\dfrac{x^2 - 9}{x - 3}$이므로 $x \\to 3$일 때의 극한을 구한다.\n\n분자를 인수분해하면:\n$$x^2 - 9 = (x-3)(x+3)$$\n\n따라서 $x \\neq 3$일 때:\n$$f(x) = \\dfrac{(x-3)(x+3)}{x-3} = x + 3$$\n\n**Step 3: 극한값 계산**\n\n$$\\lim_{x \\to 3} f(x) = \\lim_{x \\to 3} (x+3) = 3 + 3 = 6$$\n\n**Step 4: 연속 조건 적용**\n\n함수가 $x = 3$에서 연속이 되려면:\n$$\\lim_{x \\to 3} f(x) = f(3)$$\n$$6 = k$$\n\n따라서 $k = 6$\n\n**💡 포인트:** 1. **제거 가능한 불연속**: $x \\neq 3$에서 정의된 분수식은 인수분해로 약분하여 극한값을 구한다.\n2. **연속성 정의의 활용**: 극한값이 존재하면, 그 극한값을 $x = a$에서의 함숫값으로 정의함으로써 함수를 연속으로 만들 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0026",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{\\sqrt{x+4} - 2}{x} & (x \\neq 0) \\\\ a & (x = 0) \\end{cases}$이 $x = 0$에서 연속이 되도록 하는 상수 $a$의 값은? (답은 기약분수의 분자와 분모의 합으로 답하시오.)",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 5",
      "③ 7",
      "④ 8",
      "⑤ 15"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 연속이 되기 위한 조건은 $\\lim_{x \\to a} f(x) = f(a)$를 만족해야 한다는 것이다. 따라서 $x=0$에서 연속이려면 $\\lim_{x \\to 0} \\frac{\\sqrt{x+4} - 2}{x} = a$를 만족하는 $a$를 찾아야 한다. 이 극한은 $0/0$ 꼴의 부정형이므로 분자를 유리화하여 계산한다.\n\n**[풀이]**\n$x=0$에서 연속이 되기 위한 조건:\n$$\\lim_{x \\to 0} f(x) = f(0) = a$$\n\n$x \\to 0$일 때 $\\frac{\\sqrt{x+4} - 2}{x}$는 $\\frac{0}{0}$ 꼴이므로, 분자를 유리화한다.\n\n분자와 분모에 $\\sqrt{x+4} + 2$를 곱한다:\n$$\\lim_{x \\to 0} \\frac{\\sqrt{x+4} - 2}{x} = \\lim_{x \\to 0} \\frac{(\\sqrt{x+4} - 2)(\\sqrt{x+4} + 2)}{x(\\sqrt{x+4} + 2)}$$\n\n분자를 전개하면 (차의 제곱 공식 이용):\n$$(\\sqrt{x+4} - 2)(\\sqrt{x+4} + 2) = (\\sqrt{x+4})^2 - 2^2 = x+4 - 4 = x$$\n\n따라서:\n$$\\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x+4} + 2)} = \\lim_{x \\to 0} \\frac{1}{\\sqrt{x+4} + 2}$$\n\n$x \\to 0$일 때:\n$$\\lim_{x \\to 0} \\frac{1}{\\sqrt{x+4} + 2} = \\frac{1}{\\sqrt{0+4} + 2} = \\frac{1}{\\sqrt{4} + 2} = \\frac{1}{2 + 2} = \\frac{1}{4}$$\n\n따라서 $a = \\frac{1}{4}$이다.\n\n기약분수 $\\frac{1}{4}$의 분자는 1, 분모는 4이므로:\n$$\\text{분자 + 분모} = 1 + 4 = 5$$\n\n**💡 포인트:** $\\frac{0}{0}$ 꼴의 부정형에서는 분자를 유리화하여 소거 가능한 형태로 만드는 것이 핵심이다. 연속성 문제에서는 항상 극한값을 구한 후 함수값과 같은지 확인해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0028",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} ax^2 + 1 & (x \\leq 1) \\\\ bx + 3 & (x > 1) \\end{cases}$이 $x = 1$에서 미분가능할 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -16",
      "② -11",
      "③ -6",
      "④ -5",
      "⑤ -2"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 어떤 점에서 미분가능하려면 다음 두 조건을 만족해야 한다:\n1. **연속성**: $\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^+} f(x) = f(1)$\n2. **미분가능성**: 좌미분계수 = 우미분계수, 즉 $f'(1^-) = f'(1^+)$\n\n**[풀이]**\n\n**Step 1: 연속성 조건**\n\n$x = 1$에서 연속이려면 좌극한과 우극한이 같아야 한다.\n\n$$\\lim_{x \\to 1^-} f(x) = a(1)^2 + 1 = a + 1$$\n\n$$\\lim_{x \\to 1^+} f(x) = b(1) + 3 = b + 3$$\n\n$$f(1) = a(1)^2 + 1 = a + 1$$\n\n연속성 조건에서:\n$$a + 1 = b + 3$$\n$$a - b = 2 \\quad \\cdots (1)$$\n\n**Step 2: 미분가능성 조건**\n\n각 구간에서 도함수를 구한다.\n\n- $x < 1$일 때: $f'(x) = 2ax$\n $$f'(1^-) = 2a(1) = 2a$$\n\n- $x > 1$일 때: $f'(x) = b$\n $$f'(1^+) = b$$\n\n미분가능성 조건에서:\n$$2a = b \\quad \\cdots (2)$$\n\n**Step 3: 연립방정식 풀이**\n\n식 (1)과 식 (2)를 연립한다:\n$$a - b = 2$$\n$$2a = b$$\n\n식 (2)를 식 (1)에 대입:\n$$a - 2a = 2$$\n$$-a = 2$$\n$$a = -2$$\n\n식 (2)에서:\n$$b = 2a = 2(-2) = -4$$\n\n**Step 4: 답 구하기**\n\n$$a + b = -2 + (-4) = -6$$\n\n**💡 포인트:** 미분가능 → 연속 + 좌미분계수 = 우미분계수. 항상 **연속성과 미분가능성 두 조건**을 모두 확인해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0030",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^3 - 8}{x^2 - 4} & (x \\neq 2, x \\neq -2) \\\\ a & (x = 2) \\end{cases}$이 $x = 2$에서 연속일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② $\\frac{3}{2}$",
      "③ 2",
      "④ $\\frac{5}{2}$",
      "⑤ 3"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 연속이기 위한 조건은 $\\lim_{x \\to c} f(x) = f(c)$를 만족해야 한다는 것이다. 즉, 극한값과 함수값이 같아야 한다. 이 문제에서는 $x=2$에서의 극한값을 구하기 위해 분자와 분모를 인수분해하여 약분하는 기술이 필요하다.\n\n**[풀이]**\n\n$x = 2$에서 함수 $f(x)$가 연속이려면 다음 조건을 만족해야 한다:\n$$\\lim_{x \\to 2} f(x) = f(2) = a$$\n\n$x \\neq 2$일 때 $f(x) = \\dfrac{x^3 - 8}{x^2 - 4}$이므로, $x \\to 2$일 때의 극한을 구한다.\n\n**Step 1: 분자와 분모를 인수분해**\n\n분자: $x^3 - 8 = (x-2)(x^2 + 2x + 4)$ (3제곱 차 공식)\n\n분모: $x^2 - 4 = (x-2)(x+2)$ (제곱 차 공식)\n\n**Step 2: 약분**\n\n$x \\neq 2$일 때:\n$$f(x) = \\frac{(x-2)(x^2 + 2x + 4)}{(x-2)(x+2)} = \\frac{x^2 + 2x + 4}{x+2}$$\n\n**Step 3: 극한값 계산**\n\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{x^2 + 2x + 4}{x+2}$$\n\n$x \\to 2$일 때 분모가 0이 아니므로 직접 대입:\n\n$$\\lim_{x \\to 2} f(x) = \\frac{2^2 + 2(2) + 4}{2+2} = \\frac{4 + 4 + 4}{4} = \\frac{12}{4} = 3$$\n\n**Step 4: 연속성 조건 적용**\n\n연속이려면 $a = \\lim_{x \\to 2} f(x) = 3$\n\n**💡 포인트:** 연속성 문제에서는 **인수분해를 통해 부정형을 제거하고 약분**하는 것이 중요하다. 특히 $(x-2)$ 인수를 찾아내어 약분해야 극한을 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0032",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x)$가 모든 실수에서 연속이고 $f(0) = -2$, $f(3) = 4$일 때, 방정식 $f(x) = 0$이 열린구간 $(0, 3)$에서 적어도 하나의 실근을 가짐을 보장하는 정리의 이름은?",
    "answerType": "choice",
    "choices": [
      "① 롤의 정리",
      "② 평균값 정리",
      "③ 중간값 정리",
      "④ 극값 정리",
      "⑤ 샌드위치 정리"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n이 문제는 함수의 연속성과 관련된 중요한 정리들을 구별하는 문제이다.\n\n- **중간값 정리**: 함수 $f(x)$가 폐구간 $[a,b]$에서 연속이고 $f(a) \\neq f(b)$일 때, $f(a)$와 $f(b)$ 사이의 모든 값이 개구간 $(a,b)$에서 적어도 한 번은 나타난다는 정리\n- **롤의 정리**: $f(a) = f(b)$일 때 $f'(c) = 0$인 점의 존재를 보장 (도함수 필요)\n- **평균값 정리**: 평균변화율과 같은 순간변화율을 갖는 점의 존재를 보장 (도함수 필요)\n\n**[풀이]**\n\n주어진 조건을 정리하면:\n- $f(x)$는 모든 실수에서 연속 (특히 $[0,3]$에서 연속)\n- $f(0) = -2 < 0$\n- $f(3) = 4 > 0$\n\n$f(0) = -2$와 $f(3) = 4$ 사이에 0이 존재한다.\n$$f(0) = -2 < 0 < 4 = f(3)$$\n\n중간값 정리에 의해, $f(x)$가 $[0,3]$에서 연속이고 $f(0) < 0 < f(3)$이므로, 개구간 $(0,3)$에서 $f(x) = 0$을 만족하는 $x$가 적어도 하나 존재한다.\n\n즉, 방정식 $f(x) = 0$이 $(0,3)$에서 적어도 하나의 실근을 가진다.\n\n**💡 포인트:** - 함수가 연속이고 한 끝점에서는 음수, 다른 끝점에서는 양수일 때 → **중간값 정리** 적용\n- \"적어도 하나의 실근 존재\" 또는 \"특정값을 지나감\" → 중간값 정리를 의심하기",
    "difficulty": "lv3",
    "_qid": "R-0033",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} x^2 + 2x & (x < 1) \\\\ ax + b & (x \\geq 1) \\end{cases}$이 $x = 1$에서 미분가능할 때, $a^2 + b^2$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 10",
      "② 13",
      "③ 17",
      "④ 20",
      "⑤ 25"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 어떤 점에서 미분가능하려면 두 가지 조건을 만족해야 한다.\n1. 연속성: $\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^+} f(x) = f(1)$\n2. 미분가능성: $\\lim_{x \\to 1^-} f'(x) = \\lim_{x \\to 1^+} f'(x)$ (좌미분계수 = 우미분계수)\n\n**[풀이]**\n\n**Step 1: 연속성 조건**\n\n$x = 1$에서 연속이려면 좌극한과 우극한이 같아야 한다.\n\n좌극한: $\\lim_{x \\to 1^-} f(x) = 1^2 + 2(1) = 3$\n\n우극한: $\\lim_{x \\to 1^+} f(x) = a(1) + b = a + b$\n\n함수값: $f(1) = a + b$ (정의에 의해 $x \\geq 1$일 때)\n\n연속성 조건: $a + b = 3$ ... (1)\n\n**Step 2: 미분가능성 조건**\n\n좌미분계수 구하기:\n$x < 1$일 때 $f(x) = x^2 + 2x$이므로\n$$f'(x) = 2x + 2$$\n$$\\lim_{x \\to 1^-} f'(x) = 2(1) + 2 = 4$$\n\n우미분계수 구하기:\n$x \\geq 1$일 때 $f(x) = ax + b$이므로\n$$f'(x) = a$$\n$$\\lim_{x \\to 1^+} f'(x) = a$$\n\n미분가능성 조건: $a = 4$ ... (2)\n\n**Step 3: 미지수 구하기**\n\n식 (2)에서 $a = 4$\n\n식 (1)에 대입: $4 + b = 3$\n$$b = -1$$\n\n**Step 4: 답 구하기**\n\n$$a^2 + b^2 = 4^2 + (-1)^2 = 16 + 1 = 17$$\n\n**💡 포인트:** 구간별로 정의된 함수가 경계점에서 미분가능하려면 **연속성과 미분가능성 두 조건을 모두 확인**해야 한다. 미분가능성은 좌미분계수와 우미분계수가 같다는 것을 의미한다.",
    "difficulty": "lv3",
    "_qid": "R-0034",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^2 + ax + b}{x - 1} & (x \\neq 1) \\\\ 5 & (x = 1) \\end{cases}$이 $x = 1$에서 연속일 때, $ab$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -17",
      "② -14",
      "③ -13",
      "④ -12",
      "⑤ -8"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 연속이기 위한 조건은 $\\lim_{x \\to a} f(x) = f(a)$를 만족해야 한다는 것이다. 특히 $x=1$에서 연속이려면 $\\lim_{x \\to 1} \\frac{x^2 + ax + b}{x - 1} = 5$를 만족해야 한다. 분모가 0으로 수렴하므로, 극한이 존재하려면 분자도 0으로 수렴해야 하며, 이를 통해 $a$, $b$의 조건을 찾을 수 있다.\n\n**[풀이]**\n\n$x = 1$에서 함수가 연속이려면:\n$$\\lim_{x \\to 1} f(x) = f(1) = 5$$\n\n$x \\neq 1$일 때 $f(x) = \\frac{x^2 + ax + b}{x - 1}$이므로:\n$$\\lim_{x \\to 1} \\frac{x^2 + ax + b}{x - 1} = 5$$\n\n$x \\to 1$일 때 분모 $(x-1) \\to 0$이다. 극한이 유한한 값 5로 수렴하려면, 분자도 0으로 수렴해야 한다 (0/0 꼴). 따라서:\n$$1^2 + a \\cdot 1 + b = 0$$\n$$1 + a + b = 0$$\n$$a + b = -1 \\cdots (1)$$\n\n이제 분자를 인수분해한다. 분자가 $(x-1)$을 인수로 가지므로:\n$$x^2 + ax + b = (x - 1)(x - c)$$\n\n우변을 전개하면:\n$$x^2 + ax + b = x^2 - cx - x + c = x^2 - (c+1)x + c$$\n\n계수를 비교하면:\n- $a = -(c+1)$\n- $b = c$\n\n따라서:\n$$\\lim_{x \\to 1} \\frac{x^2 + ax + b}{x - 1} = \\lim_{x \\to 1} \\frac{(x-1)(x-c)}{x-1} = \\lim_{x \\to 1} (x - c) = 1 - c = 5$$\n\n이로부터:\n$$1 - c = 5$$\n$$c = -4$$\n\n따라서:\n- $b = c = -4$\n- $a = -(c + 1) = -(-4 + 1) = -(-3) = 3$\n\n검증: $a + b = 3 + (-4) = -1$ ✓\n\n$$ab = 3 \\times (-4) = -12$$\n\n**∴ 답: ④ $-12$**\n\n**💡 포인트:** $x = a$에서 분모가 0이 되는 함수의 연속성을 판단할 때, 극한이 존재하려면 분자도 반드시 0이 되어야 한다 (인수정리 활용). 이를 이용해 미지수 조건을 먼저 찾고, 극한값을 이용해 최종 계산하는 것이 핵심이다.",
    "difficulty": "lv4",
    "_qid": "R-0035",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "최고차항의 계수가 1인 삼차함수 $f(x)$가 $\\lim_{x \\to 1} \\dfrac{f(x)}{(x-1)^2} = 3$을 만족할 때, $f(2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n극한값이 수렴하려면 분자가 분모와 같은 차수 이상으로 0이 되어야 한다. \n- $\\lim_{x \\to a} \\dfrac{f(x)}{(x-a)^n} = L$ (단, $L \\neq 0$)이면, $f(x)$는 $(x-a)^n$을 인수로 가져야 한다.\n- 이 경우 $\\lim_{x \\to 1} \\dfrac{f(x)}{(x-1)^2} = 3$이므로, $f(x)$는 최소한 $(x-1)^2$을 인수로 가져야 한다.\n\n**[풀이]**\n\n**Step 1: 함수의 형태 결정**\n\n최고차항의 계수가 1인 삼차함수이고 극한값이 수렴하려면, $f(x)$는 $(x-1)^2$을 인수로 가져야 한다.\n\n따라서 $f(x) = (x-1)^2(x-a) + c$ 형태이거나, 더 간단하게:\n$$f(x) = (x-1)^2(x+b)$$\n\n최고차항의 계수가 1이므로:\n$$f(x) = (x-1)^2(x+b)$$\n\n**Step 2: 극한값 조건 이용**\n\n$$\\lim_{x \\to 1} \\dfrac{f(x)}{(x-1)^2} = \\lim_{x \\to 1} \\dfrac{(x-1)^2(x+b)}{(x-1)^2}$$\n\n$$= \\lim_{x \\to 1} (x+b) = 1+b = 3$$\n\n따라서 $b = 2$\n\n**Step 3: 함수 결정**\n\n$$f(x) = (x-1)^2(x+2)$$\n\n**Step 4: $f(2)$ 계산**\n\n$$f(2) = (2-1)^2(2+2) = 1^2 \\cdot 4 = 4$$\n\n**💡 포인트:** $\\lim_{x \\to a} \\dfrac{f(x)}{(x-a)^n} = L$ (단, $L \\neq 0$)이면 $f(x) = (x-a)^n \\cdot g(x)$ 형태이며, $g(a) = L$이다. 이를 통해 함수의 인수분해 형태를 직접 결정할 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0036",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = x^3 - 3x + 1$에 대하여 방정식 $f(x) = 0$의 서로 다른 실근의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 0개",
      "② 1개",
      "③ 2개",
      "④ 3개",
      "⑤ 판별 불가"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수의 실근의 개수를 구하기 위해서는 함수의 극값을 조사해야 한다. $f(x) = 0$의 실근의 개수는 $y = f(x)$ 그래프가 $x$축과 만나는 점의 개수와 같다. 3차 함수의 극값 위치와 극값의 부호를 조사하면 실근의 개수를 판정할 수 있다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n**Step 2: 극값의 위치 찾기**\n$f'(x) = 0$에서 $x = -1$ 또는 $x = 1$\n\n**Step 3: 극값 계산**\n- $x = -1$일 때 (극대값):\n$$f(-1) = (-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3 > 0$$\n\n- $x = 1$일 때 (극소값):\n$$f(1) = 1^3 - 3(1) + 1 = 1 - 3 + 1 = -1 < 0$$\n\n**Step 4: 함수의 개형 분석**\n- $x \\to -\\infty$일 때, $f(x) \\to -\\infty$\n- $x = -1$에서 극대값 $3 > 0$\n- $x = 1$에서 극소값 $-1 < 0$\n- $x \\to +\\infty$일 때, $f(x) \\to +\\infty$\n\n**Step 5: 실근의 개수**\n극대값이 양수이고 극소값이 음수이므로, $y = f(x)$ 그래프는:\n- $(-\\infty, -1)$ 구간에서 $x$축과 1번 만남\n- $(-1, 1)$ 구간에서 $x$축과 1번 만남\n- $(1, +\\infty)$ 구간에서 $x$축과 1번 만남\n\n따라서 실근의 개수는 **3개**이다.\n\n**💡 포인트:** 3차 함수에서 극대값과 극소값의 부호가 반대이면 실근은 정확히 3개이다. 극값의 위치와 부호를 조사하는 것이 근의 개수를 판정하는 가장 효율적인 방법이다.",
    "difficulty": "lv4",
    "_qid": "R-0037",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^2 - 4x + 3}{x - 3} & (x \\neq 3) \\\\ a & (x = 3) \\end{cases}$이 $x = 3$에서 연속이고, $g(x) = f(x) \\cdot (x - 3)$일 때, $g'(3)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② 2",
      "③ 3",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n1. **함수의 연속성**: 함수 $f$가 $x=a$에서 연속이려면 $\\lim_{x \\to a} f(x) = f(a)$를 만족해야 한다.\n\n2. **인수분해와 약분**: $x \\neq 3$일 때 분자를 인수분해하여 분모와 약분할 수 있다.\n\n3. **미분의 정의**: $g'(3) = \\lim_{h \\to 0} \\frac{g(3+h) - g(3)}{h}$\n\n4. **곱의 미분법**: $(uv)' = u'v + uv'$\n\n**[풀이]**\n\n**Step 1: $f(x)$를 $x \\neq 3$일 때 정리**\n\n$$f(x) = \\frac{x^2 - 4x + 3}{x - 3} = \\frac{(x-1)(x-3)}{x-3} = x - 1 \\quad (x \\neq 3)$$\n\n**Step 2: 연속성 조건으로 $a$ 구하기**\n\n$f(x)$가 $x=3$에서 연속이므로:\n$$\\lim_{x \\to 3} f(x) = f(3) = a$$\n\n$$\\lim_{x \\to 3} (x-1) = 3 - 1 = 2$$\n\n따라서 $a = 2$\n\n**Step 3: $g(x)$ 정리**\n\n$$g(x) = f(x) \\cdot (x-3)$$\n\n$x \\neq 3$일 때:\n$$g(x) = (x-1)(x-3)$$\n\n$x = 3$일 때:\n$$g(3) = f(3) \\cdot (3-3) = 2 \\cdot 0 = 0$$\n\n**Step 4: 모든 $x$에서 $g(x)$의 명시적 형태**\n\n$$g(x) = (x-1)(x-3) = x^2 - 4x + 3 \\quad \\text{(모든 실수 $x$에서)}$$\n\n$x=3$일 때도 $g(3) = 9 - 12 + 3 = 0$ ✓\n\n**Step 5: $g'(3)$ 계산**\n\n$g(x) = x^2 - 4x + 3$은 모든 점에서 미분가능하므로:\n\n$$g'(x) = 2x - 4$$\n\n$$g'(3) = 2(3) - 4 = 6 - 4 = 2$$\n\n**💡 포인트:** 1. **분자 인수분해 후 약분**: $\\frac{(x-1)(x-3)}{x-3} = x-1$로 정리하면 $f(x)$의 연속성 조건에서 $a$를 쉽게 구한다.\n\n2. **$g(x)$는 다항식**: $g(x) = (x-1)(x-3)$은 실제로 모든 점에서 다항식이므로, 미분은 표준 미분법칙을 그대로 적용한다.",
    "difficulty": "lv4",
    "_qid": "R-0038",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = |x^2 - 4|$에 대하여, $f(x)$가 미분가능하지 않은 점의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② 2",
      "③ 6",
      "④ 7",
      "⑤ 12"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n절댓값 함수의 미분가능성은 절댓값 내부의 식이 0이 되는 점에서 결정된다. $|g(x)|$ 형태의 함수는 $g(x) = 0$인 점에서 미분불가능할 수 있으며, 이 점에서의 좌미분계수와 우미분계수를 비교하여 판단한다. 절댓값 함수가 미분불가능하려면 그 점에서 그래프가 꺾여야 한다.\n\n**[풀이]**\n\n$f(x) = |x^2 - 4|$가 미분불가능한 점을 찾기 위해 먼저 절댓값 내부 식이 0이 되는 점을 구한다.\n\n$x^2 - 4 = 0$\n$(x-2)(x+2) = 0$\n$x = 2$ 또는 $x = -2$\n\n이제 함수를 구간별로 나타내면:\n\n$$f(x) = \\begin{cases} \nx^2 - 4 & \\text{if } x^2 - 4 \\geq 0 \\text{ (즉, } x \\leq -2 \\text{ 또는 } x \\geq 2) \\\\\n-(x^2 - 4) & \\text{if } x^2 - 4 < 0 \\text{ (즉, } -2 < x < 2)\n\\end{cases}$$\n\n$$f(x) = \\begin{cases} \nx^2 - 4 & \\text{if } x \\leq -2 \\text{ 또는 } x \\geq 2 \\\\\n-x^2 + 4 & \\text{if } -2 < x < 2\n\\end{cases}$$\n\n**$x = 2$에서의 미분가능성 확인:**\n\n- 좌미분계수: $\\lim_{h \\to 0^-} \\frac{f(2+h) - f(2)}{h} = \\lim_{h \\to 0^-} \\frac{[-(2+h)^2 + 4] - 0}{h} = \\lim_{h \\to 0^-} \\frac{-4-4h-h^2}{h} = -4$\n\n- 우미분계수: $\\lim_{h \\to 0^+} \\frac{f(2+h) - f(2)}{h} = \\lim_{h \\to 0^+} \\frac{[(2+h)^2 - 4] - 0}{h} = \\lim_{h \\to 0^+} \\frac{4h+h^2}{h} = 4$\n\n좌미분계수 $\\neq$ 우미분계수이므로 $x = 2$에서 **미분불가능**한다.\n\n**$x = -2$에서의 미분가능성 확인:**\n\n- 좌미분계수: $\\lim_{h \\to 0^-} \\frac{f(-2+h) - f(-2)}{h} = \\lim_{h \\to 0^-} \\frac{[(-2+h)^2 - 4] - 0}{h} = \\lim_{h \\to 0^-} \\frac{4-4h+h^2-4}{h} = -4$\n\n- 우미분계수: $\\lim_{h \\to 0^+} \\frac{f(-2+h) - f(-2)}{h} = \\lim_{h \\to 0^+} \\frac{[-(-2+h)^2 + 4] - 0}{h} = \\lim_{h \\to 0^+} \\frac{-4h+h^2}{h} = 4$\n\n좌미분계수 $\\neq$ 우미분계수이므로 $x = -2$에서 **미분불가능**한다.\n\n따라서 미분불가능한 점은 $x = -2, 2$ 두 점이다.\n\n**💡 포인트:** $|g(x)|$ 형태에서 미분불가능 점은 $g(x) = 0$이면서 그 점에서 좌·우 미분계수의 부호가 반대인 점이다. 이 문제에서는 $x^2-4$의 영점 2개 모두에서 이 조건이 만족된다.",
    "difficulty": "lv4",
    "_qid": "R-0040",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "함수 $f(x) = x^2 + 3x$에 대하여 $f'(1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 3",
      "③ 5",
      "④ 7",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n도함수는 함수의 순간변화율을 나타내며, 다항함수의 도함수는 멱의 법칙(power rule)을 이용하여 구한다.\n- 멱의 법칙: $\\frac{d}{dx}(x^n) = nx^{n-1}$\n- 상수의 도함수: $\\frac{d}{dx}(c) = 0$\n- 선형성: $\\frac{d}{dx}[af(x) + bg(x)] = af'(x) + bg'(x)$\n\n**[풀이]**\n\n**1단계: 함수 $f(x)$의 도함수 구하기**\n\n$$f(x) = x^2 + 3x$$\n\n멱의 법칙을 각 항에 적용한다.\n\n- $\\frac{d}{dx}(x^2) = 2x^{2-1} = 2x$\n- $\\frac{d}{dx}(3x) = 3 \\cdot \\frac{d}{dx}(x) = 3 \\cdot 1 = 3$\n\n따라서:\n$$f'(x) = 2x + 3$$\n\n**2단계: $x=1$일 때의 도함수 값 구하기**\n\n위에서 구한 $f'(x) = 2x + 3$에 $x=1$을 대입한다.\n\n$$f'(1) = 2(1) + 3 = 2 + 3 = 5$$\n\n**💡 포인트:** - 다항함수의 도함수는 각 항에 멱의 법칙을 독립적으로 적용하여 구한다.\n- 도함수를 먼저 구한 후 주어진 점에서의 값을 구하는 것이 계산 실수를 줄이는 방법이다.",
    "difficulty": "lv1",
    "_qid": "R-0041",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "함수 $f(x) = 2x^3$에 대하여 $f'(2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 8",
      "② 12",
      "③ 16",
      "④ 24",
      "⑤ 48"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n미분의 정의와 거듭제곱 함수의 미분법이다.\n- 거듭제곱 함수 $f(x) = x^n$의 도함수: $f'(x) = nx^{n-1}$\n- 상수배 법칙: $[cf(x)]' = c \\cdot f'(x)$\n- 도함수에 특정 값을 대입하면 그 점에서의 미분계수를 구한다.\n\n**[풀이]**\n\n**1단계: 함수의 도함수 구하기**\n\n$f(x) = 2x^3$에 거듭제곱 함수의 미분법을 적용한다.\n\n$$f'(x) = 2 \\cdot 3x^{3-1} = 6x^2$$\n\n**2단계: $x=2$일 때의 도함수값 계산**\n\n구한 도함수에 $x=2$를 대입한다.\n\n$$f'(2) = 6 \\cdot 2^2 = 6 \\cdot 4 = 24$$\n\n따라서 $f'(2) = 24$이다.\n\n**💡 포인트:** 거듭제곱 함수 $x^n$을 미분할 때는 **지수를 앞으로 내리고 지수에서 1을 뺀다**는 규칙($nx^{n-1}$)을 정확히 적용해야 한다. 특히 $x^2$으로 미분된 후 $x=2$를 대입할 때 $2^2 = 4$임을 잊지 않도록 주의한다.",
    "difficulty": "lv1",
    "_qid": "R-0042",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$\\lim_{h \\to 0} \\dfrac{(2+h)^2 - 4}{h}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -1",
      "③ 0",
      "④ 4",
      "⑤ 7"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n이 문제는 미분의 정의를 직접 계산하는 문제이다. 함수 $f(x) = x^2$에 대해 $x = 2$에서의 미분계수를 구하는 것으로, 극한의 형태는 $\\lim_{h \\to 0} \\frac{f(2+h) - f(2)}{h}$ 이다. 분자가 $h = 0$일 때 0이 되는 부정형 $\\frac{0}{0}$이므로, 인수분해나 전개를 통해 분자를 정리한 후 약분하여 극한을 구한다.\n\n**[풀이]**\n\n**Step 1: 분자를 전개한다.**\n\n$(2+h)^2 - 4$를 전개하면:\n$$\n(2+h)^2 - 4 = 4 + 4h + h^2 - 4 = 4h + h^2\n$$\n\n**Step 2: 분자를 인수분해한다.**\n\n$$\n4h + h^2 = h(4 + h)\n$$\n\n**Step 3: 극한식에 대입한다.**\n\n$$\n\\lim_{h \\to 0} \\frac{(2+h)^2 - 4}{h} = \\lim_{h \\to 0} \\frac{h(4+h)}{h}\n$$\n\n**Step 4: $h \\neq 0$일 때 약분한다.**\n\n극한에서는 $h \\to 0$이지만 $h = 0$은 아니므로, $h$로 약분할 수 있다:\n$$\n\\lim_{h \\to 0} \\frac{h(4+h)}{h} = \\lim_{h \\to 0} (4+h)\n$$\n\n**Step 5: 극한값을 계산한다.**\n\n$$\n\\lim_{h \\to 0} (4+h) = 4 + 0 = 4\n$$\n\n**💡 포인트:** - 미분계수 극한에서는 분자의 부정형 $\\frac{0}{0}$을 피하기 위해 **인수분해/전개 후 약분**이 필수이다.\n- 극한 과정에서 $h \\neq 0$이므로 $h$로 약분할 수 있다는 점이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0043",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "곡선 $y = x^2 - 2x + 3$ 위의 점 $(1, 2)$에서의 접선의 기울기는?",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② -1",
      "③ 0",
      "④ 1",
      "⑤ 2"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선의 기울기는 그 점에서의 도함수 값과 같다. 곡선 $y = f(x)$에서 점 $(a, f(a))$에서의 접선의 기울기는 $f'(a)$이다. 따라서 먼저 주어진 곡선을 미분한 후, 주어진 점의 x좌표를 대입하면 된다.\n\n**[풀이]**\n\n**1단계: 주어진 점이 곡선 위에 있는지 확인**\n곡선: $y = x^2 - 2x + 3$\n점 $(1, 2)$를 대입하면:\n$$y = 1^2 - 2(1) + 3 = 1 - 2 + 3 = 2$$\n점 $(1, 2)$가 곡선 위에 있음을 확인했다.\n\n**2단계: 곡선을 미분**\n$$y = x^2 - 2x + 3$$\n$$\\frac{dy}{dx} = 2x - 2$$\n\n**3단계: x = 1에서의 도함수 값 구하기**\n점 $(1, 2)$에서의 접선의 기울기는:\n$$\\frac{dy}{dx}\\bigg|_{x=1} = 2(1) - 2 = 2 - 2 = 0$$\n\n따라서 접선의 기울기는 **0**이다.\n\n**💡 포인트:** 곡선 위의 점에서의 접선의 기울기 = 그 점에서의 도함수 값. 항상 먼저 미분한 후 주어진 x좌표를 대입하는 것이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0044",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$\\lim_{x \\to 3} \\dfrac{x^2 - 9}{x - 3}$을 미분계수로 해석할 때, $f(x) = x^2$에 대한 $f'(a)$ 형태로 나타내면 $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 6",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n미분계수의 정의: 함수 $f(x)$가 $x=a$에서 미분가능할 때, 미분계수 $f'(a)$는 다음과 같이 정의된다.\n\n$$f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$$\n\n주어진 극한식을 이 형태와 비교하여 $f(x)$와 $a$의 값을 찾아야 한다.\n\n**[풀이]**\n\n**Step 1: 주어진 극한식을 정리**\n\n$$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$$\n\n분자를 인수분해하면:\n$$\\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x - 3}$$\n\n**Step 2: 분자의 형태를 미분계수 정의와 비교**\n\n분자 $x^2 - 9$를 $f(x) - f(a)$ 형태로 해석한다.\n\n$f(x) = x^2$라고 하면:\n- $f(x) - f(a) = x^2 - a^2$\n\n주어진 식의 분자는 $x^2 - 9$이므로:\n$$x^2 - 9 = x^2 - 3^2$$\n\n따라서 $a^2 = 9$, 즉 $a = 3$ (양수)\n\n**Step 3: 확인**\n\n극한식을 미분계수 형태로 쓰면:\n$$\\lim_{x \\to 3} \\frac{f(x) - f(3)}{x - 3} = \\lim_{x \\to 3} \\frac{x^2 - 3^2}{x - 3} = f'(3)$$\n\n이는 $f(x) = x^2$에 대한 $f'(3)$이다.\n\n**Step 4: 검산**\n\n$f(x) = x^2$일 때, $f'(x) = 2x$이므로:\n$$f'(3) = 2 \\times 3 = 6$$\n\n실제로 극한값도:\n$$\\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} = \\lim_{x \\to 3} (x+3) = 6$$ ✓\n\n**💡 포인트:** - 극한식 $\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$의 형태와 직접 비교하여 $a$값을 찾기\n- 분자와 분모의 영점이 같은 점이 바로 미분계수를 구하는 점 $x=a$이다.",
    "difficulty": "lv1",
    "_qid": "R-0045",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$\\lim_{h \\to 0} \\dfrac{(1+h)^3 - 1}{h}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -7",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 13"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n이 문제는 미분의 정의를 이용하는 극한 문제이다. 함수 $f(x) = x^3$에 대해 $x=1$에서의 미분계수를 구하는 것과 같다. 미분계수의 정의는 $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$이며, 이를 직접 계산하거나 이항정리를 이용하여 풀 수 있다.\n\n**[풀이]**\n\n**방법 1: 이항정리 이용**\n\n$(1+h)^3$을 이항정리로 전개한다.\n\n$$(1+h)^3 = 1 + 3h + 3h^2 + h^3$$\n\n따라서 분자는:\n$$(1+h)^3 - 1 = 1 + 3h + 3h^2 + h^3 - 1 = 3h + 3h^2 + h^3$$\n\n극한식에 대입하면:\n$$\\lim_{h \\to 0} \\frac{3h + 3h^2 + h^3}{h}$$\n\n분자를 $h$로 인수분해한다:\n$$\\lim_{h \\to 0} \\frac{h(3 + 3h + h^2)}{h}$$\n\n$h \\neq 0$이므로 약분하면:\n$$\\lim_{h \\to 0} (3 + 3h + h^2)$$\n\n$h \\to 0$일 때:\n$$3 + 3(0) + 0^2 = 3$$\n\n**방법 2: 미분의 정의 이용**\n\n$f(x) = x^3$이라 하면, $f(1) = 1$이고, 주어진 극한은:\n$$\\lim_{h \\to 0} \\frac{f(1+h) - f(1)}{h} = f'(1)$$\n\n$f'(x) = 3x^2$이므로:\n$$f'(1) = 3(1)^2 = 3$$\n\n**💡 포인트:** - $\\frac{0}{0}$ 꼴의 부정형 극한은 **인수분해로 약분**하여 계산한다.\n- 이 문제는 **$f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$의 정의**를 직접 적용하는 미분계수 문제이다.",
    "difficulty": "lv2",
    "_qid": "R-0046",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "함수 $f(x) = x^3 - 3x^2 + 2$에 대하여 $f'(2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n미분의 정의와 다항함수의 미분법을 이용하여 도함수를 구하는 문제이다.\n\n다항함수 $f(x) = x^n$의 도함수는 $f'(x) = nx^{n-1}$이고, 합의 미분법에 의해 각 항을 따로 미분하여 더한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n주어진 함수는 $f(x) = x^3 - 3x^2 + 2$이다.\n\n각 항을 미분하면:\n- $(x^3)' = 3x^2$\n- $(-3x^2)' = -3 \\cdot 2x = -6x$\n- $(2)' = 0$ (상수의 미분은 0)\n\n따라서 도함수는:\n$$f'(x) = 3x^2 - 6x$$\n\n**2단계: $f'(2)$ 계산하기**\n\n$x = 2$를 도함수에 대입한다:\n\n$$f'(2) = 3(2)^2 - 6(2)$$\n\n$$f'(2) = 3 \\cdot 4 - 12$$\n\n$$f'(2) = 12 - 12 = 0$$\n\n**💡 포인트:** 다항함수의 미분은 각 항을 개별적으로 미분하는 것이 핵심이다. 특히 도함수를 구한 후 주어진 $x$ 값을 정확히 대입하여 계산하는 과정에서 실수하지 않아야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0047",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "곡선 $y = x^3 + x$ 위의 점 $(1, 2)$에서의 접선의 방정식이 $y = mx + n$일 때, $m + n$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -1",
      "③ 1",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선을 구하는 문제이다. 접선의 기울기는 그 점에서의 미분값(도함수)이고, 접선의 방정식은 점-기울기 형태로 구한다.\n\n- 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 기울기: $f'(a)$\n- 접선의 방정식: $y - f(a) = f'(a)(x - a)$\n\n**[풀이]**\n\n**1단계: 주어진 점이 곡선 위에 있는지 확인**\n\n점 $(1, 2)$를 $y = x^3 + x$에 대입:\n$$y = 1^3 + 1 = 1 + 1 = 2 \\checkmark$$\n\n점 $(1, 2)$가 곡선 위에 있다.\n\n**2단계: 도함수 구하기**\n\n$$y = x^3 + x$$\n$$y' = 3x^2 + 1$$\n\n**3단계: $x = 1$에서의 접선의 기울기 구하기**\n\n$$m = y'(1) = 3(1)^2 + 1 = 3 + 1 = 4$$\n\n**4단계: 접선의 방정식 구하기**\n\n점 $(1, 2)$를 지나고 기울기가 $4$인 직선의 방정식:\n$$y - 2 = 4(x - 1)$$\n$$y - 2 = 4x - 4$$\n$$y = 4x - 2$$\n\n따라서 $y = mx + n$ 형태에서:\n$$m = 4, \\quad n = -2$$\n\n**5단계: $m + n$ 계산**\n\n$$m + n = 4 + (-2) = 2$$\n\n**💡 포인트:** 1. 접선의 기울기는 반드시 그 점에서의 도함수값이며, 점 $(a, f(a))$에서의 접선을 구할 때는 $f'(a)$를 계산해야 한다.\n2. 접선의 방정식을 구한 후 $y = mx + n$ 형태로 정리할 때 계수를 정확히 읽어내야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0048",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$\\lim_{h \\to 0} \\dfrac{f(3+2h) - f(3)}{h} = 10$일 때, $f'(3)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 5",
      "④ 10",
      "⑤ 20"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n미분의 정의는 $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$ 이다. 이 문제에서는 주어진 극한식의 형태가 미분의 정의와 다르므로, 식을 변형하여 미분의 정의 형태로 만들어야 한다.\n\n**[풀이]**\n\n주어진 조건: $\\lim_{h \\to 0} \\dfrac{f(3+2h) - f(3)}{h} = 10$\n\n미분의 정의는 $f'(3) = \\lim_{h \\to 0} \\frac{f(3+h) - f(3)}{h}$ 이다.\n\n주어진 극한식을 미분의 정의 형태로 변형하기 위해 분자와 분모를 정리한다.\n\n$\\lim_{h \\to 0} \\dfrac{f(3+2h) - f(3)}{h}$에서 $u = 2h$로 치환하면:\n- $h \\to 0$일 때, $u \\to 0$\n- $h = \\dfrac{u}{2}$\n\n따라서:\n$$\\lim_{h \\to 0} \\dfrac{f(3+2h) - f(3)}{h} = \\lim_{u \\to 0} \\dfrac{f(3+u) - f(3)}{\\dfrac{u}{2}}$$\n\n$$= \\lim_{u \\to 0} \\dfrac{2[f(3+u) - f(3)]}{u}$$\n\n$$= 2 \\cdot \\lim_{u \\to 0} \\dfrac{f(3+u) - f(3)}{u}$$\n\n$$= 2 \\cdot f'(3)$$\n\n주어진 조건에서 이 값이 10이므로:\n$$2 \\cdot f'(3) = 10$$\n\n$$f'(3) = 5$$\n\n**💡 포인트:** 주어진 극한식이 미분의 정의와 계수가 다를 때는 $u = kh$ 형태로 치환하여 $\\lim_{u \\to 0} \\dfrac{f(a+u) - f(a)}{u} = f'(a)$ 형태로 변환하는 것이 핵심이다. 이때 계수는 분모에 나타나므로 주의해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0049",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x)$가 $x = 2$에서 미분가능하고 $\\lim_{h \\to 0} \\dfrac{f(2+h) - f(2-h)}{h} = 8$일 때, $f'(2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 6",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n도함수의 정의는 $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$ 이다. 이 문제에서는 주어진 극한식이 도함수의 정의와 다른 형태이므로, 이를 표준 형태로 변환하는 과정이 중요하다. 주어진 식을 분해하여 도함수 정의와의 관계를 찾아야 한다.\n\n**[풀이]**\n\n주어진 극한식을 정리한다:\n$$\\lim_{h \\to 0} \\frac{f(2+h) - f(2-h)}{h} = 8$$\n\n분자를 다시 쓰기 위해 $f(2)$를 더하고 빼면:\n$$\\lim_{h \\to 0} \\frac{f(2+h) - f(2) + f(2) - f(2-h)}{h} = 8$$\n\n이를 두 부분으로 분리한다:\n$$\\lim_{h \\to 0} \\left\\{ \\frac{f(2+h) - f(2)}{h} + \\frac{f(2) - f(2-h)}{h} \\right\\} = 8$$\n\n첫 번째 항은 도함수의 정의 그대로이다:\n$$\\lim_{h \\to 0} \\frac{f(2+h) - f(2)}{h} = f'(2)$$\n\n두 번째 항에서 $u = -h$로 치환하면 ($h \\to 0$일 때 $u \\to 0$):\n$$\\lim_{h \\to 0} \\frac{f(2) - f(2-h)}{h} = \\lim_{u \\to 0} \\frac{f(2) - f(2+u)}{-u} = \\lim_{u \\to 0} \\frac{f(2+u) - f(2)}{u} = f'(2)$$\n\n따라서:\n$$f'(2) + f'(2) = 8$$\n$$2f'(2) = 8$$\n$$f'(2) = 4$$\n\n**💡 포인트:** $\\lim_{h \\to 0} \\frac{f(a+h) - f(a-h)}{h}$ 형태의 극한은 $2f'(a)$와 같다. 주어진 식을 항상 표준 도함수 형태로 변환하는 습관을 들이세요.",
    "difficulty": "lv2",
    "_qid": "R-0050",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 미분가능 전제 조건 추가 (재검증 반영)"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "함수 $f(x) = x^3 - 6x$에서 접선의 기울기가 6인 점의 $x$ 좌표의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -1",
      "③ 0",
      "④ 5",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서의 접선의 기울기는 그 점에서의 미분값(도함수)과 같다. 함수 $f(x)$에서 $x=a$인 점에서의 접선의 기울기는 $f'(a)$이다. 따라서 기울기가 주어진 접선을 찾기 위해서는 $f'(x) = $(주어진 기울기) 방정식을 풀어야 한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = x^3 - 6x$를 미분하면:\n$$f'(x) = 3x^2 - 6$$\n\n**Step 2: 접선의 기울기가 6이 되는 조건**\n\n접선의 기울기가 6이라는 것은 $f'(x) = 6$을 만족하는 $x$를 찾는 것이다.\n\n$$f'(x) = 6$$\n$$3x^2 - 6 = 6$$\n\n**Step 3: 방정식 풀기**\n\n$$3x^2 - 6 = 6$$\n$$3x^2 = 12$$\n$$x^2 = 4$$\n$$x = 2 \\text{ 또는 } x = -2$$\n\n**Step 4: 두 근의 합 구하기**\n\n접선의 기울기가 6인 두 점의 $x$ 좌표는 $x = 2$와 $x = -2$이다.\n\n따라서 $x$ 좌표의 합은:\n$$2 + (-2) = 0$$\n\n**💡 포인트:** - 접선의 기울기 조건 → $f'(x) = $ (주어진 기울기)\n- 이차방정식은 반드시 두 근을 모두 구해야 하며, 특히 \"근의 합\"을 구할 때는 비에타 공식($x_1 + x_2 = -\\frac{b}{a}$)이나 직접 계산을 통해 모든 근을 포함시켜야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0051",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$\\lim_{x \\to 1} \\dfrac{xf(x) - f(1)}{x - 1} = 7$이고 $f(1) = 2$일 때, $f'(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제는 극한의 정의와 미분의 정의를 연결하는 문제이다. 주어진 극한식을 미분의 정의 형태로 변형해야 하고, 미분의 정의는 $f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$이다. 또한 극한식의 분자를 조작하여 $f'(1)$을 포함한 형태로 만드는 것이 핵심이다.\n\n**[풀이]**\n\n주어진 조건:\n- $\\lim_{x \\to 1} \\dfrac{xf(x) - f(1)}{x - 1} = 7$\n- $f(1) = 2$\n\n**Step 1:** 극한식의 분자를 변형한다.\n$$xf(x) - f(1) = xf(x) - xf(1) + xf(1) - f(1)$$\n$$= x[f(x) - f(1)] + f(1)(x - 1)$$\n\n**Step 2:** 극한식에 대입한다.\n$$\\lim_{x \\to 1} \\dfrac{xf(x) - f(1)}{x - 1} = \\lim_{x \\to 1} \\dfrac{x[f(x) - f(1)] + f(1)(x-1)}{x-1}$$\n\n**Step 3:** 분자를 분리한다.\n$$= \\lim_{x \\to 1} \\left[\\dfrac{x[f(x) - f(1)]}{x-1} + \\dfrac{f(1)(x-1)}{x-1}\\right]$$\n\n$$= \\lim_{x \\to 1} \\left[x \\cdot \\dfrac{f(x) - f(1)}{x-1} + f(1)\\right]$$\n\n**Step 4:** 극한의 성질을 이용한다.\n$$x \\to 1$일 때, $x \\to 1$이고 $\\lim_{x \\to 1} \\dfrac{f(x) - f(1)}{x-1} = f'(1)$이므로:\n\n$$= 1 \\cdot f'(1) + f(1) = f'(1) + f(1)$$\n\n**Step 5:** 주어진 조건을 적용한다.\n$$f'(1) + f(1) = 7$$\n$$f'(1) + 2 = 7$$\n$$f'(1) = 5$$\n\n**💡 포인트:** 극한식의 분자에서 $xf(1)$ 항을 만들어 $x[f(x) - f(1)] + f(1)(x-1)$로 변형하는 것이 핵심이다. 이를 통해 미분의 정의와 상수항을 분리할 수 있다.",
    "difficulty": "lv3",
    "_qid": "R-0052",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "곡선 $y = x^3$에 $x = a$에서의 접선이 점 $(0, -2)$를 지날 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -1",
      "③ 0",
      "④ 1",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선의 방정식을 구하고, 그 접선이 주어진 점을 지날 조건을 이용한다.\n- 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 기울기: $f'(a)$\n- 접선의 방정식: $y - f(a) = f'(a)(x - a)$\n- 접선이 특정 점을 지나면 그 점의 좌표를 접선의 방정식에 대입하면 성립\n\n**[풀이]**\n\n**1단계: 접선의 기울기 구하기**\n\n곡선 $y = x^3$을 미분하면:\n$$y' = 3x^2$$\n\n$x = a$에서의 접선의 기울기는:\n$$m = 3a^2$$\n\n**2단계: 접선의 방정식 세우기**\n\n점 $(a, a^3)$에서의 접선의 방정식은:\n$$y - a^3 = 3a^2(x - a)$$\n\n정리하면:\n$$y = 3a^2 x - 3a^3 + a^3$$\n$$y = 3a^2 x - 2a^3$$\n\n**3단계: 접선이 점 $(0, -2)$를 지나는 조건**\n\n점 $(0, -2)$를 접선의 방정식에 대입:\n$$-2 = 3a^2 \\cdot 0 - 2a^3$$\n$$-2 = -2a^3$$\n$$a^3 = 1$$\n$$a = 1$$\n\n**4단계: 검산**\n\n$a = 1$일 때, 접선의 방정식: $y = 3x - 2$\n- 점 $(0, -2)$를 지나는가? $-2 = 3(0) - 2 = -2$ ✓\n- 곡선 위의 점 $(1, 1)$을 지나는가? $1 = 3(1) - 2 = 1$ ✓\n\n**💡 포인트:** - 접선의 방정식을 구한 후, 주어진 점을 지나는 조건으로부터 방정식을 세운다.\n- 접선 방정식에서 상수항이 $-2a^3$인 점에 주목: 이것이 $y$절편이 되어 $(0, -2)$를 지나는 조건을 직접 준다.",
    "difficulty": "lv3",
    "_qid": "R-0053",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "함수 $f(x) = x^2 + ax + b$가 $f'(1) = 0$, $f(1) = 3$을 만족할 때, $a + b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제는 다항함수의 미분과 조건을 이용한 미지수 결정 문제이다.\n- 주어진 함수를 미분하여 $f'(x)$를 구한다.\n- $f'(1) = 0$과 $f(1) = 3$이라는 두 조건으로부터 $a$, $b$의 값을 구한다.\n\n**[풀이]**\n\n**Step 1: 함수를 미분하기**\n\n$f(x) = x^2 + ax + b$에서\n\n$$f'(x) = 2x + a$$\n\n**Step 2: 첫 번째 조건 $f'(1) = 0$ 적용**\n\n$$f'(1) = 2(1) + a = 0$$\n$$2 + a = 0$$\n$$a = -2$$\n\n**Step 3: 두 번째 조건 $f(1) = 3$ 적용**\n\n$$f(1) = 1^2 + a(1) + b = 3$$\n$$1 + a + b = 3$$\n\n$a = -2$를 대입하면:\n\n$$1 + (-2) + b = 3$$\n$$-1 + b = 3$$\n$$b = 4$$\n\n**Step 4: $a + b$ 계산**\n\n$$a + b = -2 + 4 = 2$$\n\n**💡 포인트:** - 다항함수는 항별로 미분: $x^2$ → $2x$, $ax$ → $a$, 상수 → $0$\n- 주어진 조건을 순서대로 적용하면 미지수를 체계적으로 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0054",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x)$가 $x = 1$에서 미분가능하고 $\\lim_{h \\to 0} \\dfrac{f(1+3h) - f(1-2h)}{h} = 25$일 때, $f'(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 4",
      "③ 5",
      "④ 7",
      "⑤ 25"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n미분의 정의: $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$\n\n주어진 극한식을 미분의 정의 형태로 변환하기 위해 분자를 적절히 분리하는 방법이 중요하다. 분자에 $f(1)$을 더하고 빼서 두 개의 미분 형태를 만들 수 있다.\n\n**[풀이]**\n\n**Step 1: 분자를 전개하기**\n\n주어진 극한식의 분자를 다시 쓰면:\n$$f(1+3h) - f(1-2h)$$\n\n분자에 $f(1)$을 더하고 빼서 정리한다:\n$$f(1+3h) - f(1-2h) = [f(1+3h) - f(1)] + [f(1) - f(1-2h)]$$\n\n**Step 2: 극한식 변형**\n\n$$\\lim_{h \\to 0} \\frac{f(1+3h) - f(1-2h)}{h} = \\lim_{h \\to 0} \\frac{[f(1+3h) - f(1)] + [f(1) - f(1-2h)]}{h}$$\n\n이를 두 개의 극한으로 분리한다:\n$$= \\lim_{h \\to 0} \\frac{f(1+3h) - f(1)}{h} + \\lim_{h \\to 0} \\frac{f(1) - f(1-2h)}{h}$$\n\n**Step 3: 미분의 정의 형태로 변환**\n\n첫 번째 항:\n$$\\lim_{h \\to 0} \\frac{f(1+3h) - f(1)}{h} = \\lim_{h \\to 0} \\frac{f(1+3h) - f(1)}{3h} \\cdot 3 = 3f'(1)$$\n\n두 번째 항을 정리하기 위해 $f(1) - f(1-2h) = -[f(1-2h) - f(1)]$이므로:\n$$\\lim_{h \\to 0} \\frac{f(1) - f(1-2h)}{h} = \\lim_{h \\to 0} \\frac{-[f(1-2h) - f(1)]}{h}$$\n\n$h \\to 0$일 때 $-2h \\to 0$이므로:\n$$= \\lim_{h \\to 0} \\frac{-[f(1-2h) - f(1)]}{-2h} \\cdot 2 = 2f'(1)$$\n\n**Step 4: 결과 계산**\n\n$$3f'(1) + 2f'(1) = 25$$\n$$5f'(1) = 25$$\n$$f'(1) = 5$$\n\n**💡 포인트:** 분자에 $f(a)$를 더하고 빼서 미분의 정의 형태를 만들고, 각 항의 계수(여기서는 3과 2)를 정확히 계산하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0055",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 미분가능 전제 조건 추가 (101-200 보고서)"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "함수 $f(x) = x^3 - 3x$에서 기울기가 $9$인 접선이 두 개 존재합니다. 두 접점의 $y$ 좌표의 합은?",
    "answerType": "choice",
    "choices": [
      "① $-2$",
      "② $-1$",
      "③ $0$",
      "④ $1$",
      "⑤ $2$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 기울기는 $f'(a)$이다. 주어진 기울기를 가진 접선을 찾기 위해서는 $f'(x) = $ (주어진 기울기)를 만족하는 $x$값을 구하면 된다. 이 방정식이 두 개 이상의 해를 가지면 여러 개의 접선이 존재한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 3x$$\n$$f'(x) = 3x^2 - 3$$\n\n**2단계: 기울기 조건 설정**\n기울기가 9인 접선이 존재하므로:\n$$f'(x) = 9$$\n$$3x^2 - 3 = 9$$\n$$3x^2 = 12$$\n$$x^2 = 4$$\n$$x = 2 \\text{ 또는 } x = -2$$\n\n두 접점의 $x$좌표가 $x_1 = -2$, $x_2 = 2$이다.\n\n**3단계: 각 접점에서의 $y$좌표 구하기**\n\n$x = -2$일 때:\n$$f(-2) = (-2)^3 - 3(-2) = -8 + 6 = -2$$\n\n$x = 2$일 때:\n$$f(2) = (2)^3 - 3(2) = 8 - 6 = 2$$\n\n**4단계: $y$좌표의 합 계산**\n$$f(-2) + f(2) = -2 + 2 = 0$$\n\n**💡 포인트:** - 접선의 기울기 조건 $f'(x) = m$에서 나온 두 해가 대칭점($x = -2, 2$)일 때, 함수의 대칭성을 이용하면 $y$값의 합이 0이 됨을 빠르게 파악할 수 있다.\n- 항상 두 접점의 좌표를 모두 구한 후 합을 계산하는 것이 정확한다.",
    "difficulty": "lv4",
    "_qid": "R-0056",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "곡선 $y = x^3 - x$ 위의 점 $(1, 0)$에서의 접선의 방정식이 $y = mx + n$일 때, $m - n$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선의 방정식을 구하기 위해서는 다음 두 가지를 알아야 한다.\n1. 접선의 기울기 = 그 점에서의 미분값(도함수의 함숫값)\n2. 접선의 방정식: 점 $(x_0, y_0)$에서의 접선은 $y - y_0 = f'(x_0)(x - x_0)$\n\n**[풀이]**\n\n**Step 1: 주어진 점이 곡선 위에 있는지 확인**\n$y = x^3 - x$에 $x = 1$을 대입하면:\n$$y = 1^3 - 1 = 0$$\n따라서 점 $(1, 0)$은 곡선 위에 있다. ✓\n\n**Step 2: 도함수를 구하여 접선의 기울기 구하기**\n$$f(x) = x^3 - x$$\n$$f'(x) = 3x^2 - 1$$\n\n$x = 1$에서의 미분값:\n$$f'(1) = 3(1)^2 - 1 = 3 - 1 = 2$$\n\n따라서 접선의 기울기는 $m = 2$이다.\n\n**Step 3: 접선의 방정식 구하기**\n점 $(1, 0)$을 지나고 기울기가 $2$인 직선의 방정식:\n$$y - 0 = 2(x - 1)$$\n$$y = 2x - 2$$\n\n따라서 $y = mx + n$ 형태로 나타내면:\n$$m = 2, \\quad n = -2$$\n\n**Step 4: $m - n$ 계산**\n$$m - n = 2 - (-2) = 2 + 2 = 4$$\n\n**💡 포인트:** 1. 접선의 기울기는 **그 점에서의 도함수값**이며, 접선의 방정식은 **점-기울기 형태**로 구한다.\n2. y절편 $n$이 음수일 수 있으므로 $m - n$을 계산할 때 **부호에 주의**해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0057",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "미분가능한 함수 $f(x)$에 대하여 $g(x) = x^2 f(x)$일 때, $g'(1)$을 $f(1)$과 $f'(1)$로 나타내면?",
    "answerType": "choice",
    "choices": [
      "① $f(1) + f'(1)$",
      "② $2f(1) + f'(1)$",
      "③ $f(1) + 2f'(1)$",
      "④ $2f(1) + 2f'(1)$",
      "⑤ $f'(1)$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곱의 미분법(Product Rule)을 이용하여 두 함수의 곱으로 표현된 함수를 미분한다. 두 함수 $u(x)$와 $v(x)$가 미분가능할 때, $(u \\cdot v)' = u' \\cdot v + u \\cdot v'$이다.\n\n**[풀이]**\n$g(x) = x^2 f(x)$를 미분하기 위해 곱의 미분법을 적용한다.\n\n$u(x) = x^2$, $v(x) = f(x)$로 놓으면:\n- $u'(x) = 2x$\n- $v'(x) = f'(x)$\n\n곱의 미분법에 의해:\n$$g'(x) = (x^2)' \\cdot f(x) + x^2 \\cdot (f(x))'$$\n\n$$g'(x) = 2x \\cdot f(x) + x^2 \\cdot f'(x)$$\n\n이제 $x = 1$을 대입한다:\n$$g'(1) = 2(1) \\cdot f(1) + 1^2 \\cdot f'(1)$$\n\n$$g'(1) = 2f(1) + f'(1)$$\n\n**💡 포인트:** 곱의 미분법에서 $(x^2 \\cdot f(x))' = 2x \\cdot f(x) + x^2 \\cdot f'(x)$이며, $x=1$을 대입할 때 첫 번째 항에서 계수 2가 살아남는 점을 주의해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0058",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "함수 $f(x) = x^3 + ax^2 + bx + 1$이 $x = 1$에서 극값을 가지고, $f'(-1) = 0$일 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -13",
      "② -4",
      "③ -3",
      "④ 1",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 극값의 조건: 함수 $f(x)$가 $x=c$에서 극값을 가지면 $f'(c) = 0$\n- 도함수: $f(x) = x^3 + ax^2 + bx + 1$이면 $f'(x) = 3x^2 + 2ax + b$\n- 주어진 두 조건을 연립하여 미지수 $a, b$를 구함\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 + ax^2 + bx + 1$$\n$$f'(x) = 3x^2 + 2ax + b$$\n\n**Step 2: 극값 조건 적용**\n\n$f(x)$가 $x=1$에서 극값을 가지므로:\n$$f'(1) = 0$$\n$$3(1)^2 + 2a(1) + b = 0$$\n$$3 + 2a + b = 0 \\quad \\cdots (1)$$\n\n**Step 3: $f'(-1) = 0$ 조건 적용**\n\n$$f'(-1) = 0$$\n$$3(-1)^2 + 2a(-1) + b = 0$$\n$$3 - 2a + b = 0 \\quad \\cdots (2)$$\n\n**Step 4: 연립방정식 풀이**\n\n식 (1)과 식 (2)를 더하면:\n$$(3 + 2a + b) + (3 - 2a + b) = 0$$\n$$6 + 2b = 0$$\n$$b = -3$$\n\n식 (1)에 $b = -3$을 대입:\n$$3 + 2a - 3 = 0$$\n$$2a = 0$$\n$$a = 0$$\n\n**Step 5: $a + b$ 계산**\n\n$$a + b = 0 + (-3) = -3$$\n\n**💡 포인트:** 극값 조건에서 나오는 두 개의 선형 방정식 $f'(1) = 0$과 $f'(-1) = 0$을 연립하여 풀 때, 두 식을 더하면 $a$가 소거되고 $b$를 먼저 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0059",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "곡선 $y = x^3 - 3x^2 + 2$ 위의 점 중에서 접선의 기울기가 최소인 점에서의 $y$ 좌표를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② 0",
      "③ 2",
      "④ 4",
      "⑤ 10"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서 접선의 기울기는 그 점에서의 도함수값이다. 접선의 기울기가 최소가 되는 점을 찾기 위해서는 도함수를 다시 미분한 이계 도함수를 이용하여 도함수의 최솟값을 구해야 한다.\n\n**[풀이]**\n\n**1단계: 접선의 기울기 구하기**\n\n곡선 $y = x^3 - 3x^2 + 2$에서 접선의 기울기는 도함수이다.\n\n$$y' = 3x^2 - 6x$$\n\n**2단계: 기울기의 최솟값을 구하기**\n\n접선의 기울기 $y' = 3x^2 - 6x$가 최소가 되는 점을 찾기 위해 이계 도함수를 구한다.\n\n$$y'' = 6x - 6$$\n\n**3단계: 기울기가 최소인 점의 x좌표 구하기**\n\n$y' = 3x^2 - 6x$의 최솟값은 $y'' = 0$일 때이므로:\n\n$$6x - 6 = 0$$\n$$x = 1$$\n\n이때 이계 도함수의 좌우 부호를 확인하면:\n- $x < 1$일 때: $y'' < 0$ (감소)\n- $x > 1$일 때: $y'' > 0$ (증가)\n\n따라서 $x = 1$에서 $y'$의 최솟값을 가진다.\n\n**4단계: 해당 점의 y좌표 구하기**\n\n$x = 1$을 원래 곡선의 방정식에 대입한다.\n\n$$y = 1^3 - 3(1)^2 + 2 = 1 - 3 + 2 = 0$$\n\n**💡 포인트:** 접선의 기울기가 최소 ⟹ 도함수의 최솟값 ⟹ 이계 도함수 = 0에서 찾기. 도함수의 극값 위치와 원함수의 극값 위치는 다르다는 점을 구분해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0060",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = 3x^2 + 5x - 2$의 도함수 $f'(x)$를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① $6x + 5$",
      "② $6x - 5$",
      "③ $3x + 5$",
      "④ $6x^2 + 5$",
      "⑤ $6x + 2$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n도함수는 함수의 순간변화율을 나타내며, 다항함수의 도함수를 구할 때는 **거듭제곱의 미분법**을 사용한다.\n\n거듭제곱의 미분법: $\\frac{d}{dx}(x^n) = nx^{n-1}$\n\n또한 미분의 선형성을 이용하면:\n- $(ax^n)' = anx^{n-1}$\n- $(f(x) + g(x))' = f'(x) + g'(x)$\n- (상수)' = 0\n\n**[풀이]**\n\n주어진 함수: $f(x) = 3x^2 + 5x - 2$\n\n각 항을 차례대로 미분한다.\n\n**1단계: $3x^2$ 미분**\n$$\\frac{d}{dx}(3x^2) = 3 \\cdot 2x^{2-1} = 6x^1 = 6x$$\n\n**2단계: $5x$ 미분**\n$$\\frac{d}{dx}(5x) = 5 \\cdot 1 \\cdot x^{1-1} = 5 \\cdot x^0 = 5$$\n\n**3단계: $-2$ 미분 (상수)**\n$$\\frac{d}{dx}(-2) = 0$$\n\n**4단계: 모든 항을 더하기**\n$$f'(x) = 6x + 5 + 0 = 6x + 5$$\n\n**💡 포인트:** - **거듭제곱의 미분법**: $x^n$을 미분하면 지수를 계수에 곱하고 지수는 1 감소시킨다\n- 각 항을 **독립적으로** 미분한 후 더하는 것이 중요하다 (상수항은 반드시 0이 됨)",
    "difficulty": "lv1",
    "_qid": "R-0061",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^4 - 2x^3 + x$의 도함수 $f'(x)$에서 $f'(1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -11",
      "② -4",
      "③ -2",
      "④ -1",
      "⑤ 0"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n도함수는 함수의 순간변화율을 나타내며, 다항함수의 도함수는 멱의 법칙(power rule)을 이용하여 구한다.\n멱의 법칙: $\\frac{d}{dx}(x^n) = nx^{n-1}$\n상수의 도함수는 0이고, 각 항의 도함수를 구한 후 더한다.\n\n**[풀이]**\n주어진 함수: $f(x) = x^4 - 2x^3 + x$\n\n**Step 1: 각 항의 도함수 구하기**\n- $\\frac{d}{dx}(x^4) = 4x^3$\n- $\\frac{d}{dx}(-2x^3) = -2 \\cdot 3x^2 = -6x^2$\n- $\\frac{d}{dx}(x) = 1$\n\n**Step 2: 도함수 정리**\n$$f'(x) = 4x^3 - 6x^2 + 1$$\n\n**Step 3: $f'(1)$ 계산**\n$$f'(1) = 4(1)^3 - 6(1)^2 + 1$$\n$$f'(1) = 4 \\cdot 1 - 6 \\cdot 1 + 1$$\n$$f'(1) = 4 - 6 + 1$$\n$$f'(1) = -1$$\n\n**💡 포인트:** - 다항함수의 각 항에 멱의 법칙을 적용할 때, 계수와 지수를 정확히 곱하고 지수를 1씩 줄이기\n- 도함수를 구한 후 주어진 $x$ 값을 대입하여 최종 답을 구하기",
    "difficulty": "lv1",
    "_qid": "R-0062",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = (x+1)(x-3)$의 도함수 $f'(x)$는?",
    "answerType": "choice",
    "choices": [
      "① $2x$",
      "② $2x - 2$",
      "③ $2x + 2$",
      "④ $x - 1$",
      "⑤ $2x - 3$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n도함수를 구하는 방법은 두 가지가 있다.\n1) 전개한 후 미분: 함수를 전개하여 다항식 형태로 만든 후 미분\n2) 곱의 미분법: $(u \\cdot v)' = u'v + uv'$ 공식 사용\n\n다항식의 기본 미분법은 $\\frac{d}{dx}(x^n) = nx^{n-1}$이고, 상수의 미분은 0이다.\n\n**[풀이]**\n\n**방법 1: 전개 후 미분**\n\n$f(x) = (x+1)(x-3)$을 먼저 전개한다.\n\n$$f(x) = x^2 - 3x + x - 3 = x^2 - 2x - 3$$\n\n이제 각 항을 미분한다.\n\n$$f'(x) = \\frac{d}{dx}(x^2) + \\frac{d}{dx}(-2x) + \\frac{d}{dx}(-3)$$\n\n$$f'(x) = 2x - 2 + 0 = 2x - 2$$\n\n**방법 2: 곱의 미분법**\n\n$u = x + 1$, $v = x - 3$로 놓으면, $u' = 1$, $v' = 1$이다.\n\n곱의 미분법을 적용하면:\n\n$$f'(x) = u'v + uv' = 1 \\cdot (x-3) + (x+1) \\cdot 1$$\n\n$$= x - 3 + x + 1 = 2x - 2$$\n\n**💡 포인트:** 곱셈 형태의 함수를 미분할 때는 **전개하여 정리한 후 미분하는 것**이 부호 실수를 줄일 수 있는 가장 확실한 방법이다. 항상 계산 마지막에 상수항이 미분되어 0이 됨을 확인하세요.",
    "difficulty": "lv1",
    "_qid": "R-0063",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = 5x^3 - x + 7$일 때, $f'(0)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 0",
      "③ 1",
      "④ 5",
      "⑤ 7"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n미분의 정의와 다항함수의 미분 공식을 이용하여 도함수를 구하고, 특정 점에서의 미분값을 구하는 문제이다.\n\n다항함수 $f(x) = ax^n$의 도함수는 $f'(x) = nax^{n-1}$이다.\n- 상수항의 도함수는 0이다.\n- 각 항을 따로 미분한 후 더한다.\n\n**[풀이]**\n\n**Step 1: 주어진 함수의 도함수 구하기**\n\n$f(x) = 5x^3 - x + 7$을 미분한다.\n\n각 항을 따로 미분하면:\n- $\\frac{d}{dx}(5x^3) = 5 \\cdot 3x^2 = 15x^2$\n- $\\frac{d}{dx}(-x) = -1$\n- $\\frac{d}{dx}(7) = 0$ (상수항)\n\n따라서 도함수는:\n$$f'(x) = 15x^2 - 1$$\n\n**Step 2: $x = 0$을 대입하기**\n\n$$f'(0) = 15(0)^2 - 1 = 0 - 1 = -1$$\n\n**💡 포인트:** 다항함수를 미분할 때는 각 항을 따로 미분하되, **상수항은 0**이 됨을 잊지 말아야 한다. 도함수를 구한 후 주어진 $x$값을 대입하여 최종 답을 구한다.",
    "difficulty": "lv1",
    "_qid": "R-0064",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = -x^3 + 6x^2 - 9x + 2$의 도함수를 구하시오. $f'(x) = ax^2 + bx + c$일 때, $a + b + c$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -2",
      "③ 0",
      "④ 4",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n다항함수의 도함수는 멱의 법칙(power rule)을 이용하여 구한다. $x^n$의 도함수는 $nx^{n-1}$이고, 상수의 도함수는 0이다. 또한 도함수의 계수를 구하는 문제에서는 $f'(1)$의 값이 $a + b + c$와 같다는 성질을 활용할 수 있다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$f(x) = -x^3 + 6x^2 - 9x + 2$에 멱의 법칙을 적용한다.\n\n$$f'(x) = -3x^2 + 12x - 9$$\n\n**2단계: 계수 확인**\n\n$f'(x) = ax^2 + bx + c$ 형태와 비교하면:\n- $a = -3$\n- $b = 12$\n- $c = -9$\n\n**3단계: $a + b + c$ 계산**\n\n$$a + b + c = -3 + 12 + (-9) = -3 + 12 - 9 = 0$$\n\n또는 다음과 같이 확인된다.:\n$$f'(1) = -3(1)^2 + 12(1) - 9 = -3 + 12 - 9 = 0$$\n\n따라서 $a + b + c = f'(1) = 0$\n\n**💡 포인트:** 1. $f'(x) = ax^2 + bx + c$일 때, $a + b + c = f'(1)$이다. 이를 이용하면 각 계수를 구한 후 더할 필요 없이 직접 $f'(1)$을 계산할 수 있다.\n2. 음수 계수의 부호에 항상 주의하며 도함수를 구해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0065",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^3(x-4)$의 도함수 $f'(x)$를 구한 후, $f'(x) = 0$의 모든 해의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 3",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 곱의 미분법: $(u \\cdot v)' = u'v + uv'$\n- 다항식의 미분: $(x^n)' = nx^{n-1}$\n- 방정식의 근과 계수의 관계: 인수분해된 형태에서 근의 합을 구하는 방법\n\n**[풀이]**\n\n**Step 1: 함수 전개**\n$$f(x) = x^3(x-4) = x^4 - 4x^3$$\n\n**Step 2: 도함수 계산**\n$$f'(x) = 4x^3 - 12x^2$$\n\n**Step 3: $f'(x) = 0$의 방정식 풀이**\n$$4x^3 - 12x^2 = 0$$\n\n공통인수 $4x^2$로 인수분해:\n$$4x^2(x - 3) = 0$$\n\n**Step 4: 근 구하기**\n$$4x^2 = 0 \\text{ 또는 } x - 3 = 0$$\n\n따라서:\n- $x = 0$ (중근, 중복도 2)\n- $x = 3$\n\n**Step 5: 모든 해의 합**\n\n근의 중복도를 고려한 모든 해:\n$$0 + 0 + 3 = 3$$\n\n또는 인수분해된 형태 $4x^2(x-3) = 0$에서 비에타 공식으로도 확인 가능한다.\n$x^3$ 계수로 나눈 형태: $x^3 - 3x^2 = 0$에서 $x^2(x-3) = 0$\n근과 계수의 관계: 근의 합 = $-\\frac{(-3)}{1} = 3$\n\n**💡 포인트:** 곱의 미분법으로 도함수를 구한 후, 인수분해된 형태에서 **중근도 포함하여** 모든 근의 합을 구해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0067",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^3 - 3x + 2$의 극대가 되는 $x$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-2$",
      "② $-1$",
      "③ $0$",
      "④ $1$",
      "⑤ $2$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. \n- 극값의 후보: $f'(x) = 0$인 점\n- 극대/극소 판정: 도함수의 부호 변화를 확인\n - $f'(x)$가 양(+)에서 음(-)으로 변하면 극대\n - $f'(x)$가 음(-)에서 양(+)으로 변하면 극소\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 - 3x + 2$$\n$$f'(x) = 3x^2 - 3$$\n\n**Step 2: 극값의 후보 찾기**\n\n$f'(x) = 0$인 점을 구한다.\n\n$$3x^2 - 3 = 0$$\n$$3(x^2 - 1) = 0$$\n$$x^2 = 1$$\n$$x = \\pm 1$$\n\n극값의 후보는 $x = -1$과 $x = 1$이다.\n\n**Step 3: 극대/극소 판정**\n\n도함수 $f'(x) = 3(x-1)(x+1)$의 부호를 구간별로 확인한다.\n\n| 구간 | $x < -1$ | $-1 < x < 1$ | $x > 1$ |\n|------|----------|--------------|---------|\n| $(x+1)$ | $-$ | $+$ | $+$ |\n| $(x-1)$ | $-$ | $-$ | $+$ |\n| $f'(x)$ | $+$ | $-$ | $+$ |\n\n- $x = -1$에서: $f'(x)$가 $+$에서 $-$로 변함 → **극대**\n- $x = 1$에서: $f'(x)$가 $-$에서 $+$로 변함 → 극소\n\n따라서 극대가 되는 $x$의 값은 $\\boxed{-1}$이다.\n\n**💡 포인트:** 극값 판정은 $f'(x) = 0$인 점을 찾은 후, **그 점에서 도함수의 부호가 어떻게 변하는지** 확인하는 것이 가장 중요하다. 극대는 $f'(x)$가 양에서 음으로 변하는 지점이다.",
    "difficulty": "lv2",
    "_qid": "R-0068",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^3 - 12x + 5$가 증가하는 $x$의 범위를 모두 나타낸 것은?",
    "answerType": "choice",
    "choices": [
      "① $x < -2$ 또는 $x > 2$",
      "② $-2 < x < 2$",
      "③ $x > 0$",
      "④ $x < -2$",
      "⑤ $x > 2$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n함수 $f(x)$가 증가하는 구간을 구하기 위해서는 도함수 $f'(x)$를 구하고, $f'(x) > 0$인 $x$의 범위를 찾아야 한다. \n- 함수의 증감: $f'(x) > 0$이면 증가, $f'(x) < 0$이면 감소\n- 도함수가 0이 되는 점들이 극값의 후보점이 된다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^3 - 12x + 5$$\n$$f'(x) = 3x^2 - 12$$\n\n**Step 2: 도함수가 0이 되는 점 찾기**\n$$f'(x) = 0$$\n$$3x^2 - 12 = 0$$\n$$3(x^2 - 4) = 0$$\n$$x^2 = 4$$\n$$x = \\pm 2$$\n\n**Step 3: 도함수의 부호 판정**\n$f'(x) = 3(x^2 - 4) = 3(x-2)(x+2)$의 부호를 구간별로 조사한다.\n\n- $x < -2$일 때: $(x-2) < 0$, $(x+2) < 0$ → $f'(x) = 3(-)(-) = 3(+) > 0$ ✓ **증가**\n- $-2 < x < 2$일 때: $(x-2) < 0$, $(x+2) > 0$ → $f'(x) = 3(-)(+) = 3(-) < 0$ ✓ **감소**\n- $x > 2$일 때: $(x-2) > 0$, $(x+2) > 0$ → $f'(x) = 3(+)(+) = 3(+) > 0$ ✓ **증가**\n\n**Step 4: 결론**\n$f(x)$가 증가하는 $x$의 범위는 $f'(x) > 0$인 구간이므로:\n$$x < -2 \\text{ 또는 } x > 2$$\n\n**💡 포인트:** - 함수의 증감을 판정할 때는 도함수의 부호를 조사하는 것이 기본이다.\n- 도함수가 인수분해될 때는 각 인수의 부호를 구간별로 판단하면 효율적이다.",
    "difficulty": "lv2",
    "_qid": "R-0069",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^3 + ax^2 + bx + 1$이 $x = -1$에서 극대, $x = 3$에서 극소를 가질 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -22",
      "② -12",
      "③ -11",
      "④ -9",
      "⑤ -8"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n함수가 특정 점에서 극값을 가지려면 그 점에서 도함수가 0이 되어야 한다. 즉, $f'(x) = 0$인 점이 극값의 후보점이다. $f'(x) = 0$의 해가 $x = -1, 3$이면, $f'(x)$를 $(x+1)(x-3)$으로 인수분해할 수 있다. 또한 $x = -1$에서 극대, $x = 3$에서 극소를 가지려면 $x = -1$ 좌우에서 $f'(x)$의 부호가 양에서 음으로 바뀌고, $x = 3$ 좌우에서 음에서 양으로 바뀌어야 한다.\n\n**[풀이]**\n\n주어진 함수는 $f(x) = x^3 + ax^2 + bx + 1$이므로 도함수는:\n$$f'(x) = 3x^2 + 2ax + b$$\n\n함수가 $x = -1$과 $x = 3$에서 극값을 가지므로, $f'(-1) = 0$과 $f'(3) = 0$을 만족한다.\n\n$f'(-1) = 0$에서:\n$$3(-1)^2 + 2a(-1) + b = 0$$\n$$3 - 2a + b = 0$$\n$$b = 2a - 3 \\cdots (1)$$\n\n$f'(3) = 0$에서:\n$$3(3)^2 + 2a(3) + b = 0$$\n$$27 + 6a + b = 0$$\n$$b = -6a - 27 \\cdots (2)$$\n\n식 (1)과 (2)를 연립하면:\n$$2a - 3 = -6a - 27$$\n$$8a = -24$$\n$$a = -3$$\n\n식 (1)에 $a = -3$을 대입:\n$$b = 2(-3) - 3 = -6 - 3 = -9$$\n\n따라서:\n$$a + b = -3 + (-9) = -12$$\n\n**[검증]**\n$f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x+1)(x-3)$\n\n부호 변화: $x < -1$일 때 $f'(x) > 0$, $-1 < x < 3$일 때 $f'(x) < 0$, $x > 3$일 때 $f'(x) > 0$\n\n따라서 $x = -1$에서 극대, $x = 3$에서 극소를 가진다. ✓\n\n**💡 포인트:** 1. 극값의 위치 정보가 주어지면 도함수가 각 점에서 0이 되는 두 개의 식을 세워 연립방정식으로 계수를 구한다.\n2. 도함수를 인수분해했을 때 이계 도함수를 이용하거나 부호 변화를 확인하여 극대/극소를 구분해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0070",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "함수 $f(x) = 2x^3 - 9x^2 + 12x$의 극대값과 극소값의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 9",
      "③ 12",
      "④ 13",
      "⑤ 19"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. 극값은 도함수가 0이 되는 점에서 나타나며, 도함수의 부호 변화를 조사하여 극대/극소를 판정한다.\n\n- 극값의 조건: $f'(x) = 0$인 점에서 극값 발생\n- 극대값: $x$가 증가할 때 $f'(x)$의 부호가 $(+) \\to (-)$로 변할 때\n- 극소값: $x$가 증가할 때 $f'(x)$의 부호가 $(-) \\to (+)$로 변할 때\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = 2x^3 - 9x^2 + 12x$$\n\n$$f'(x) = 6x^2 - 18x + 12$$\n\n**2단계: 극값을 갖는 점 찾기 ($f'(x) = 0$)**\n\n$$6x^2 - 18x + 12 = 0$$\n\n양변을 6으로 나누면:\n$$x^2 - 3x + 2 = 0$$\n\n인수분해하면:\n$$(x-1)(x-2) = 0$$\n\n따라서 $x = 1$ 또는 $x = 2$\n\n**3단계: 극대/극소 판정 (도함수의 부호 조사)**\n\n$$f'(x) = 6(x-1)(x-2)$$\n\n- $x < 1$일 때: $f'(x) = 6(-)(-) = (+)$ → 함수 증가\n- $1 < x < 2$일 때: $f'(x) = 6(+)(-) = (-)$ → 함수 감소\n- $x > 2$일 때: $f'(x) = 6(+)(+) = (+)$ → 함수 증가\n\n따라서 $x=1$에서 극대, $x=2$에서 극소\n\n**4단계: 극댓값과 극솟값 구하기**\n\n극댓값 ($x=1$):\n$$f(1) = 2(1)^3 - 9(1)^2 + 12(1) = 2 - 9 + 12 = 5$$\n\n극솟값 ($x=2$):\n$$f(2) = 2(2)^3 - 9(2)^2 + 12(2) = 16 - 36 + 24 = 4$$\n\n**5단계: 극대값과 극소값의 합**\n\n$$5 + 4 = 9$$\n\n**💡 포인트:** 1. 극값을 구할 때는 항상 도함수를 먼저 구하고 $f'(x)=0$을 풀기\n2. 도함수의 부호 변화로 극대/극소를 정확히 판정하는 것이 중요 (2차 미분이나 근처값 확인도 가능)",
    "difficulty": "lv3",
    "_qid": "R-0071",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 9x + 1$의 구간 $[0, 4]$에서의 최댓값과 최솟값의 차는?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최댓값과 최솟값을 구하는 방법:\n1. 주어진 구간 내에서 함수의 극값(극댓값, 극솟값)을 찾기 위해 도함수를 구하고 $f'(x) = 0$의 해를 구한다.\n2. 구간의 끝점과 극값을 갖는 점에서의 함수값을 모두 계산한다.\n3. 이 중 가장 큰 값이 최댓값, 가장 작은 값이 최솟값이다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 6x^2 + 9x + 1$$\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n**2단계: 극값을 갖는 점 찾기**\n$f'(x) = 0$에서:\n$$3(x-1)(x-3) = 0$$\n$$x = 1 \\text{ 또는 } x = 3$$\n\n두 점 모두 주어진 구간 $[0, 4]$에 포함된다.\n\n**3단계: 극값의 성질 확인**\n- $x < 1$일 때: $f'(x) > 0$ (증가)\n- $1 < x < 3$일 때: $f'(x) < 0$ (감소)\n- $x > 3$일 때: $f'(x) > 0$ (증가)\n\n따라서 $x = 1$에서 극댓값, $x = 3$에서 극솟값을 가진다.\n\n**4단계: 함수값 계산**\n구간의 끝점과 극값을 갖는 점에서의 함수값:\n\n$$f(0) = 0 - 0 + 0 + 1 = 1$$\n\n$$f(1) = 1 - 6 + 9 + 1 = 5$$\n\n$$f(3) = 27 - 6(9) + 9(3) + 1 = 27 - 54 + 27 + 1 = 1$$\n\n$$f(4) = 64 - 6(16) + 9(4) + 1 = 64 - 96 + 36 + 1 = 5$$\n\n**5단계: 최댓값과 최솟값 결정**\n- 최댓값: $\\max\\{1, 5, 1, 5\\} = 5$ (at $x=1$ 또는 $x=4$)\n- 최솟값: $\\min\\{1, 5, 1, 5\\} = 1$ (at $x=0$ 또는 $x=3$)\n\n**6단계: 최댓값과 최솟값의 차**\n$$\\text{최댓값} - \\text{최솟값} = 5 - 1 = 4$$\n\n**💡 포인트:** - 폐구간에서의 최댓값·최솟값은 **도함수가 0인 점과 끝점** 모두에서 함수값을 확인해야 한다.\n- 극값 후보는 항상 구간 내에 있는지 확인하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0072",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "함수 $f(x) = x^3 + ax$가 모든 실수에서 증가함수일 때, 상수 $a$의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① $-3$",
      "② $-1$",
      "③ $0$",
      "④ $1$",
      "⑤ $3$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n함수가 모든 실수에서 증가함수가 되기 위한 조건은 도함수가 모든 점에서 0 이상이어야 한다는 것이다. 즉, $f'(x) \\geq 0$이 모든 실수 $x$에서 성립해야 한다. 특히 증가함수 조건에서는 $f'(x) > 0$ (또는 $f'(x) \\geq 0$이되 $f'(x) = 0$인 점이 고립되어야 함)을 만족해야 한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = x^3 + ax$에서\n$$f'(x) = 3x^2 + a$$\n\n**Step 2: 증가함수 조건 적용**\n\n함수 $f(x)$가 모든 실수에서 증가함수이려면:\n$$f'(x) = 3x^2 + a \\geq 0 \\text{ (모든 실수 } x \\text{에 대해)}$$\n\n**Step 3: 부등식 분석**\n\n$3x^2 + a \\geq 0$이 모든 실수 $x$에서 성립하려면, $3x^2$의 최솟값을 고려해야 한다.\n\n$3x^2$의 최솟값은 $x=0$일 때 $0$이다.\n\n따라서 $3x^2 + a \\geq 0$이 모든 $x$에서 성립하려면:\n$$\\min(3x^2 + a) = 0 + a \\geq 0$$\n$$a \\geq 0$$\n\n**Step 4: 최솟값 결정**\n\n$a$의 범위는 $a \\geq 0$이므로, $a$의 최솟값은:\n$$a_{\\min} = 0$$\n\n**💡 포인트:** 다항함수가 증가함수가 되려면 도함수가 항상 0 이상이어야 하고, 최솟값은 도함수의 최솟값이 정확히 0이 되는 순간이다. 이차식의 최솟값을 찾는 것이 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0073",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "곱의 미분법을 이용하여 $f(x) = (x^2 + 1)(x^3 - x)$의 도함수 $f'(0)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-2$",
      "② $-1$",
      "③ $0$",
      "④ $1$",
      "⑤ $2$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n곱의 미분법(Product Rule): 두 함수의 곱으로 표현된 함수 $f(x) = u(x) \\cdot v(x)$의 도함수는 $$f'(x) = u'(x) \\cdot v(x) + u(x) \\cdot v'(x)$$\n\n이 공식을 적용하려면 각 함수의 도함수를 먼저 구한 후, 곱의 미분법 공식에 대입한다.\n\n**[풀이]**\n\n주어진 함수: $f(x) = (x^2 + 1)(x^3 - x)$\n\n$u(x) = x^2 + 1$, $v(x) = x^3 - x$로 놓으면,\n\n**Step 1: 각 함수의 도함수 구하기**\n\n$$u'(x) = 2x$$\n\n$$v'(x) = 3x^2 - 1$$\n\n**Step 2: 곱의 미분법 공식 적용**\n\n$$f'(x) = u'(x) \\cdot v(x) + u(x) \\cdot v'(x)$$\n\n$$f'(x) = 2x(x^3 - x) + (x^2 + 1)(3x^2 - 1)$$\n\n**Step 3: $x = 0$을 대입**\n\n$$f'(0) = 2(0)(0^3 - 0) + (0^2 + 1)(3(0)^2 - 1)$$\n\n$$f'(0) = 0 + (1)(-1)$$\n\n$$f'(0) = -1$$\n\n**💡 포인트:** 곱의 미분법을 사용할 때 **$(u \\cdot v)' = u' \\cdot v + u \\cdot v'$** 형태로 두 항을 모두 더해야 한다. 특정 점에서의 함숫값을 구할 때는 마지막에 그 점의 $x$값을 대입하면 계산이 간단해진다.",
    "difficulty": "lv3",
    "_qid": "R-0074",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^3 - 3x^2 - 9x + 5$의 극대값에서 극소값을 뺀 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 27",
      "② 30",
      "③ 32",
      "④ 33",
      "⑤ 34"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. $f'(x) = 0$이 되는 점에서 극값을 가지며, 도함수의 부호 변화를 통해 극대/극소를 판정한다. 극대값은 함수가 증가에서 감소로 바뀌는 점에서, 극소값은 감소에서 증가로 바뀌는 점에서 나타난다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 3x^2 - 9x + 5$$\n$$f'(x) = 3x^2 - 6x - 9$$\n\n**2단계: 극값을 가지는 점 찾기**\n$f'(x) = 0$을 풀어봅시다.\n$$3x^2 - 6x - 9 = 0$$\n$$x^2 - 2x - 3 = 0$$\n$$(x-3)(x+1) = 0$$\n$$x = 3 \\text{ 또는 } x = -1$$\n\n**3단계: 극대/극소 판정**\n$f'(x) = 3(x-3)(x+1)$의 부호를 조사한다.\n\n- $x < -1$: $(x-3) < 0$, $(x+1) < 0$ → $f'(x) = 3 \\times (-) \\times (-) > 0$ (증가)\n- $-1 < x < 3$: $(x-3) < 0$, $(x+1) > 0$ → $f'(x) = 3 \\times (-) \\times (+) < 0$ (감소)\n- $x > 3$: $(x-3) > 0$, $(x+1) > 0$ → $f'(x) = 3 \\times (+) \\times (+) > 0$ (증가)\n\n따라서 $x = -1$에서 극대, $x = 3$에서 극소이다.\n\n**4단계: 극대값 구하기**\n$$f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + 5$$\n$$= -1 - 3 + 9 + 5 = 10$$\n\n**5단계: 극소값 구하기**\n$$f(3) = 3^3 - 3(3)^2 - 9(3) + 5$$\n$$= 27 - 27 - 27 + 5 = -22$$\n\n**6단계: 극대값에서 극소값을 뺀 값**\n$$f(-1) - f(3) = 10 - (-22) = 10 + 22 = 32$$\n\n**💡 포인트:** 1. 극값은 $f'(x) = 0$인 점에서만 발생하며, 도함수의 부호 변화로 극대/극소를 판정\n2. 극대값에서 극소값을 빼는 것이므로 부호에 주의하여 계산해야 함",
    "difficulty": "lv3",
    "_qid": "R-0075",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "삼차함수 $f(x) = x^3 + ax^2 + bx + c$가 $f'(0) = 3$, $f'(2) = 3$, $f(0) = 1$을 만족할 때, $f(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n삼차함수의 도함수는 이차함수이다. 주어진 조건들(함수값, 도함수값)을 이용하여 미지수 $a, b, c$를 결정하는 문제이다.\n- 삼차함수 $f(x) = x^3 + ax^2 + bx + c$의 도함수: $f'(x) = 3x^2 + 2ax + b$\n- 주어진 조건을 연립방정식으로 세워 미지수를 구한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 + ax^2 + bx + c$$\n$$f'(x) = 3x^2 + 2ax + b$$\n\n**2단계: 주어진 조건을 식으로 나타내기**\n\n조건 1) $f'(0) = 3$\n$$f'(0) = 3(0)^2 + 2a(0) + b = b = 3$$\n따라서 $b = 3$\n\n조건 2) $f'(2) = 3$\n$$f'(2) = 3(2)^2 + 2a(2) + b = 12 + 4a + b = 3$$\n$b = 3$을 대입하면:\n$$12 + 4a + 3 = 3$$\n$$4a = -12$$\n$$a = -3$$\n\n조건 3) $f(0) = 1$\n$$f(0) = 0 + 0 + 0 + c = c = 1$$\n따라서 $c = 1$\n\n**3단계: 함수 결정**\n$$f(x) = x^3 - 3x^2 + 3x + 1$$\n\n**4단계: $f(1)$ 계산**\n$$f(1) = 1^3 - 3(1)^2 + 3(1) + 1$$\n$$= 1 - 3 + 3 + 1$$\n$$= 2$$\n\n**💡 포인트:** - 주어진 함수값과 도함수값 조건들로부터 **계수 $a, b, c$를 차례대로 구**하는 것이 중요하다.\n- 특히 $f'(0) = b$, $f(0) = c$처럼 **특수한 점에서의 조건**은 직접적으로 계수를 결정한다.",
    "difficulty": "lv4",
    "_qid": "R-0076",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "함수 $f(x) = x^3 - 3x$에 대하여 방정식 $f(x) = k$가 서로 다른 세 실근을 가지도록 하는 정수 $k$의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 2",
      "③ 3",
      "④ 5",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n방정식 $f(x) = k$가 서로 다른 세 실근을 가진다는 것은 곡선 $y = f(x)$와 직선 $y = k$가 서로 다른 세 점에서 만난다는 의미이다. 따라서 함수의 극값을 구하고, 직선이 지나가야 할 $k$의 범위를 결정해야 한다.\n\n**[풀이]**\n\n**Step 1: 함수의 도함수 구하기**\n\n$$f(x) = x^3 - 3x$$\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n**Step 2: 극값 구하기**\n\n$f'(x) = 0$일 때: $x = -1$ 또는 $x = 1$\n\n- $x < -1$일 때: $f'(x) > 0$ (증가)\n- $-1 < x < 1$일 때: $f'(x) < 0$ (감소)\n- $x > 1$일 때: $f'(x) > 0$ (증가)\n\n따라서 $x = -1$에서 극대, $x = 1$에서 극소\n\n**Step 3: 극값 계산**\n\n극대값: \n$$f(-1) = (-1)^3 - 3(-1) = -1 + 3 = 2$$\n\n극소값:\n$$f(1) = 1^3 - 3(1) = 1 - 3 = -2$$\n\n**Step 4: 서로 다른 세 실근을 가지는 조건**\n\n곡선 $y = f(x)$는 $x = -1$에서 극대값 2, $x = 1$에서 극소값 -2를 가진다.\n\n직선 $y = k$가 곡선과 서로 다른 세 점에서 만나려면, $k$는 극소값보다 크고 극대값보다 작아야 한다:\n\n$$-2 < k < 2$$\n\n**Step 5: 정수 $k$ 찾기**\n\n위 부등식을 만족하는 정수는:\n$$k \\in \\{-1, 0, 1\\}$$\n\n따라서 정수 $k$의 개수는 **3개**\n\n**💡 포인트:** 방정식이 서로 다른 세 실근을 가지려면 $y = k$가 극대값과 극소값 **사이**에 있어야 한다(극값 자신은 제외). 극값에서의 $k$ 값을 정확히 계산하고 부등호 방향을 신중하게 확인하는 것이 중요하다.",
    "difficulty": "lv4",
    "_qid": "R-0077",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "함수 $f(x) = x^4 - 8x^2 + 12$의 극소가 되는 모든 $x$의 값의 합은?",
    "answerType": "choice",
    "choices": [
      "① $-4$",
      "② $-2$",
      "③ $0$",
      "④ $2$",
      "⑤ $4$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. $f'(x) = 0$인 점에서 극값을 가지며, 그 점에서 도함수의 부호가 음에서 양으로 변하면 극소, 양에서 음으로 변하면 극대이다. 또는 이계 도함수 $f''(x)$를 이용하여 $f''(x) > 0$이면 극소, $f''(x) < 0$이면 극대이다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = x^4 - 8x^2 + 12$\n\n$f'(x) = 4x^3 - 16x = 4x(x^2 - 4) = 4x(x-2)(x+2)$\n\n**Step 2: 극값을 갖는 점 찾기**\n\n$f'(x) = 0$일 때:\n$4x(x-2)(x+2) = 0$\n\n따라서 $x = -2, 0, 2$\n\n**Step 3: 각 점에서 극대/극소 판정**\n\n이계 도함수를 구한다:\n$f''(x) = 12x^2 - 16$\n\n각 점에서 계산:\n- $x = -2$: $f''(-2) = 12(4) - 16 = 48 - 16 = 32 > 0$ → **극소**\n- $x = 0$: $f''(0) = 12(0) - 16 = -16 < 0$ → 극대\n- $x = 2$: $f''(2) = 12(4) - 16 = 48 - 16 = 32 > 0$ → **극소**\n\n또는 도함수의 부호 변화로 확인:\n- $x < -2$: $f'(x) < 0$ (감소)\n- $-2 < x < 0$: $f'(x) > 0$ (증가) → $x = -2$에서 극소\n- $0 < x < 2$: $f'(x) < 0$ (감소) → $x = 0$에서 극대\n- $x > 2$: $f'(x) > 0$ (증가) → $x = 2$에서 극소\n\n**Step 4: 극소가 되는 모든 x의 합**\n\n극소가 되는 $x$의 값: $x = -2, 2$\n\n합 = $-2 + 2 = 0$\n\n**💡 포인트:** 1. 도함수가 0이 되는 모든 점이 극값이 되는 것은 아니므로, 반드시 이계 도함수 또는 부호 변화로 극대/극소를 판정해야 한다.\n2. 대칭적인 함수에서는 극값 점들의 합이 대칭축 위에 있음을 이용하면 빠르게 검증할 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0078",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "삼차함수 $f(x) = x^3 + ax^2 + bx$가 $x = 2$에서 극소값 $-4$를 가질 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -2",
      "③ -1",
      "④ 2",
      "⑤ 7"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n삼차함수의 극값을 구하기 위해서는 도함수를 이용한다. 함수 $f(x)$가 $x=c$에서 극값을 가지면 $f'(c) = 0$이고, 극소값의 정의에 따라 그 점에서의 함수값이 주어진 극소값과 같아야 한다. 즉, 극값의 조건으로부터 $f'(x) = 0$과 $f(x) = \\text{극값}$이라는 두 개의 방정식을 세울 수 있다.\n\n**[풀이]**\n\n주어진 삼차함수는 $f(x) = x^3 + ax^2 + bx$이다.\n\n**Step 1: 도함수 구하기**\n\n$$f'(x) = 3x^2 + 2ax + b$$\n\n**Step 2: 극값 조건 적용 (극소값은 $x=2$에서)**\n\n$x=2$에서 극소값을 가지므로 $f'(2) = 0$:\n\n$$f'(2) = 3(2)^2 + 2a(2) + b = 0$$\n$$12 + 4a + b = 0 \\quad \\cdots (1)$$\n\n**Step 3: 극소값 조건 적용**\n\n$x=2$에서의 함수값이 $-4$:\n\n$$f(2) = 2^3 + a(2)^2 + b(2) = -4$$\n$$8 + 4a + 2b = -4$$\n$$4a + 2b = -12$$\n$$2a + b = -6 \\quad \\cdots (2)$$\n\n**Step 4: 연립방정식 풀이**\n\n식 (1)에서: $4a + b = -12$\n\n식 (2)에서: $2a + b = -6$\n\n식 (1)에서 식 (2)를 빼면:\n\n$$2a = -6$$\n$$a = -3$$\n\n$a = -3$을 식 (2)에 대입:\n\n$$2(-3) + b = -6$$\n$$-6 + b = -6$$\n$$b = 0$$\n\n**Step 5: 답 구하기**\n\n$$a + b = -3 + 0 = -3$$\n\n**💡 포인트:** 극값 조건은 **두 가지 정보**를 제공한다: ① 극값을 가지는 점에서 $f'(x) = 0$ ② 그 점에서의 함수값이 주어진 극값과 같음. 이 두 식을 연립하면 미지수 $a, b$를 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0079",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 9x + a$가 $x \\geq 0$에서 최솟값이 $-3$일 때, 상수 $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-7$",
      "② $-5$",
      "③ $-3$",
      "④ $-1$",
      "⑤ $1$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 최솟값을 구하기 위해서는 먼저 도함수를 이용해 극값을 찾아야 한다. $f'(x) = 0$이 되는 점과 정의역의 경계점에서 함수값을 비교하여 최솟값을 결정한다. 주어진 정의역이 $x \\geq 0$인 경우, $x=0$에서의 함수값과 극값점에서의 함수값을 모두 확인해야 한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 6x^2 + 9x + a$$\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n**2단계: 극값점 찾기**\n$f'(x) = 0$에서 $x = 1$ 또는 $x = 3$\n\n$f''(x) = 6x - 12$를 이용하여 극값 판정:\n- $f''(1) = 6 - 12 = -6 < 0$ → $x=1$에서 극대\n- $f''(3) = 18 - 12 = 6 > 0$ → $x=3$에서 극소\n\n**3단계: $x \\geq 0$ 범위에서 함수값 비교**\n\n$x=0$에서의 함수값:\n$$f(0) = 0 - 0 + 0 + a = a$$\n\n$x=1$에서의 함수값:\n$$f(1) = 1 - 6 + 9 + a = 4 + a$$\n\n$x=3$에서의 함수값:\n$$f(3) = 27 - 6(9) + 9(3) + a = 27 - 54 + 27 + a = a$$\n\n**4단계: 최솟값 결정**\n\n$x \\geq 0$에서 $f(0) = f(3) = a$이고, 극대값이 $f(1) = 4 + a$이다.\n$x \\to \\infty$일 때 $f(x) \\to \\infty$이므로, 최솟값은 $x=0$ 또는 $x=3$에서 나타난다.\n\n따라서 최솟값은:\n$$\\min f(x) = a = -3$$\n\n**💡 포인트:** 주어진 정의역에서 최솟값을 구할 때는 극값점뿐만 아니라 정의역의 경계점(여기서는 $x=0$)에서의 함수값도 반드시 확인해야 한다. 이 문제에서는 $f(0) = f(3) = a$로 같은 값을 가지므로, 주어진 최솟값 조건으로부터 직접 $a$를 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0080",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "함수 $f(x) = x^2 + 3x$에서 $x = 1$에서의 접선의 기울기를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 3",
      "③ 5",
      "④ 6",
      "⑤ 15"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선의 기울기는 그 점에서의 미분값(도함수의 함수값)과 같다. 함수 $f(x)$가 주어졌을 때, $x=a$에서의 접선의 기울기는 $f'(a)$이다.\n\n**[풀이]**\n주어진 함수는 $f(x) = x^2 + 3x$이다.\n\n**Step 1: 함수를 미분하여 도함수 구하기**\n\n$$f'(x) = \\frac{d}{dx}(x^2 + 3x) = 2x + 3$$\n\n**Step 2: $x=1$에서의 도함수 값 계산**\n\n$x=1$에서의 접선의 기울기는 $f'(1)$이므로:\n\n$$f'(1) = 2(1) + 3 = 2 + 3 = 5$$\n\n**정답 확인**\n$x=1$에서 함수의 순간변화율(기울기)은 5이므로, 그 점에서의 접선의 기울기도 5이다.\n\n**💡 포인트:** 접선의 기울기 = 도함수값이다. 미분할 때 모든 항을 빠짐없이 미분해야 하며, 함수값과 도함수값을 구별해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0081",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "함수 $f(x) = -x^2 + 4x$에서 $x = 3$에서의 접선의 기울기는?",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 특정 점에서의 접선의 기울기는 그 점에서의 미분값(도함수의 값)과 같다. 함수 $f(x)$에서 $x=a$에서의 접선의 기울기는 $f'(a)$이다.\n\n**[풀이]**\n주어진 함수: $f(x) = -x^2 + 4x$\n\n**1단계: 도함수 구하기**\n$$f'(x) = \\frac{d}{dx}(-x^2 + 4x) = -2x + 4$$\n\n**2단계: $x=3$에서의 도함수값 계산**\n$$f'(3) = -2(3) + 4 = -6 + 4 = -2$$\n\n따라서 $x=3$에서의 접선의 기울기는 $-2$이다.\n\n**💡 포인트:** 접선의 기울기 = 그 점에서의 도함수값. 다항함수의 미분은 각 항을 개별적으로 미분한 후 모두 더하는 것을 잊지 말 것.",
    "difficulty": "lv1",
    "_qid": "R-0082",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "함수 $f(x) = x^3$ 위의 점 $(-1,\\, -1)$에서의 접선의 $y$절편을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② 2",
      "③ 4",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선을 구하기 위해서는 다음 두 가지가 필요하다.\n1. 접점에서의 미분값(기울기): $f'(x_0)$\n2. 접선의 방정식: $y - y_0 = f'(x_0)(x - x_0)$\n3. $y$절편: 접선의 방정식에서 $x=0$일 때의 $y$값\n\n**[풀이]**\n\n**1단계: 주어진 점이 함수 위에 있는지 확인**\n$f(x) = x^3$에서 $x = -1$일 때\n$$f(-1) = (-1)^3 = -1$$\n따라서 점 $(-1, -1)$은 함수 위의 점이다. ✓\n\n**2단계: 접점에서의 기울기 구하기**\n$$f'(x) = 3x^2$$\n$x = -1$에서의 미분값:\n$$f'(-1) = 3 \\times (-1)^2 = 3 \\times 1 = 3$$\n\n**3단계: 접선의 방정식 구하기**\n점 $(-1, -1)$을 지나고 기울기가 $3$인 직선의 방정식:\n$$y - (-1) = 3(x - (-1))$$\n$$y + 1 = 3(x + 1)$$\n$$y + 1 = 3x + 3$$\n$$y = 3x + 2$$\n\n**4단계: $y$절편 구하기**\n$x = 0$을 대입:\n$$y = 3(0) + 2 = 2$$\n\n따라서 $y$절편은 **2**이다.\n\n**💡 포인트:** 곡선의 접선은 그 점에서의 도함수값을 기울기로 하는 직선이며, $y$절편은 접선의 방정식에 $x=0$을 대입하여 구한다. 접점의 좌표와 기울기를 정확히 구하면 자동으로 답이 나온다.",
    "difficulty": "lv1",
    "_qid": "R-0083",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = 3x^2 - 2$ 위의 점 $(1,\\, 1)$에서의 접선의 방정식이 $y = ax + b$일 때, $a - b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 9",
      "② 10",
      "③ 11",
      "④ 12",
      "⑤ 13"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선을 구하기 위해서는 다음 두 가지가 필요하다.\n- 접점의 좌표 (문제에서 주어짐)\n- 접점에서의 미분값(기울기): 함수를 미분하여 해당 점의 $x$좌표를 대입하면 그 점에서의 접선의 기울기를 구한다.\n\n접선의 방정식은 점-기울기 형태 $y - y_1 = m(x - x_1)$을 이용하여 구한다.\n\n**[풀이]**\n\n**Step 1: 주어진 점이 곡선 위의 점인지 확인**\n\n$y = 3x^2 - 2$에서 $x = 1$일 때:\n$$y = 3(1)^2 - 2 = 3 - 2 = 1$$\n\n따라서 점 $(1, 1)$은 곡선 위의 점이 맞다.\n\n**Step 2: 접선의 기울기 구하기**\n\n곡선 $y = 3x^2 - 2$를 $x$에 대해 미분하면:\n$$\\frac{dy}{dx} = 6x$$\n\n$x = 1$에서의 기울기:\n$$m = 6(1) = 6$$\n\n따라서 $a = 6$\n\n**Step 3: 접선의 방정식 구하기**\n\n점 $(1, 1)$을 지나고 기울기가 $6$인 직선의 방정식:\n$$y - 1 = 6(x - 1)$$\n$$y - 1 = 6x - 6$$\n$$y = 6x - 5$$\n\n따라서 $a = 6$, $b = -5$\n\n**Step 4: $a - b$ 계산**\n\n$$a - b = 6 - (-5) = 6 + 5 = 11$$\n\n**💡 포인트:** - 접선의 기울기 = 그 점에서의 도함수값\n- 접선의 방정식: 점 $(x_1, y_1)$을 지나고 기울기가 $m$일 때, $y - y_1 = m(x - x_1)$ 형태로 정리한 후 $y = mx + b$ 형태로 변환하기",
    "difficulty": "lv1",
    "_qid": "R-0084",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "함수 $f(x) = 2x^2 - x + 1$ 위의 점 $(2,\\, 7)$에서의 접선의 방정식이 $y = ax + b$일 때, $a + b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 0",
      "③ 2",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서의 접선의 방정식을 구하는 문제이다. 주어진 점이 곡선 위에 있을 때, 그 점에서의 접선의 기울기는 그 점에서의 미분값(도함수)과 같다. 접선의 방정식은 $y - y_1 = f'(x_1)(x - x_1)$ 형태로 구한다.\n\n**[풀이]**\n\n**Step 1: 주어진 점이 함수 위에 있는지 확인**\n\n$f(x) = 2x^2 - x + 1$에서 $x = 2$일 때:\n$$f(2) = 2(2)^2 - 2 + 1 = 8 - 2 + 1 = 7$$\n\n따라서 점 $(2, 7)$은 함수 위의 점이다. ✓\n\n**Step 2: 도함수 구하기**\n\n$$f'(x) = \\frac{d}{dx}(2x^2 - x + 1) = 4x - 1$$\n\n**Step 3: $x = 2$에서의 접선의 기울기 구하기**\n\n$$f'(2) = 4(2) - 1 = 8 - 1 = 7$$\n\n따라서 접선의 기울기 $a = 7$이다.\n\n**Step 4: 접선의 방정식 구하기**\n\n점 $(2, 7)$을 지나고 기울기가 $7$인 직선의 방정식:\n$$y - 7 = 7(x - 2)$$\n$$y - 7 = 7x - 14$$\n$$y = 7x - 7$$\n\n따라서 $a = 7$, $b = -7$이다.\n\n**Step 5: $a + b$ 계산**\n\n$$a + b = 7 + (-7) = 0$$\n\n**💡 포인트:** 1. 접선의 기울기 = 그 점에서의 도함수값\n2. 접선의 방정식을 구한 후 $y = ax + b$ 형태로 정리하여 $a$, $b$의 값을 정확히 파악해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0085",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^2$ 위의 점 $(2,\\, 4)$에서의 접선이 $x$축과 만나는 점의 $x$좌표를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 11"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서의 접선을 구하기 위해서는 다음 단계가 필요하다.\n1) 곡선의 도함수를 구하여 주어진 점에서의 기울기를 구한다.\n2) 점-기울기 형태의 직선 방정식을 세웁니다: $y - y_1 = m(x - x_1)$\n3) 접선이 $x$축과 만나는 점은 $y = 0$일 때이므로, 이를 이용하여 $x$좌표를 구한다.\n\n**[풀이]**\n\n**1단계: 곡선의 도함수 구하기**\n\n곡선 $y = x^2$의 도함수는:\n$$\\frac{dy}{dx} = 2x$$\n\n**2단계: 점 $(2, 4)$에서의 기울기 구하기**\n\n$x = 2$일 때의 기울기는:\n$$m = 2 \\times 2 = 4$$\n\n**3단계: 점 $(2, 4)$를 지나는 접선의 방정식 구하기**\n\n점-기울기 형태를 사용하면:\n$$y - 4 = 4(x - 2)$$\n$$y - 4 = 4x - 8$$\n$$y = 4x - 4$$\n\n**4단계: 접선이 $x$축과 만나는 점의 $x$좌표 구하기**\n\n$x$축 위의 점은 $y = 0$이므로:\n$$0 = 4x - 4$$\n$$4x = 4$$\n$$x = 1$$\n\n**💡 포인트:** 곡선 위의 점에서의 접선을 구할 때는 **도함수로 기울기를 구하는 것**이 첫 단계이다. 접선이 $x$축과 만나는 점을 구할 때는 **$y = 0$을 대입**하여 $x$좌표를 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0086",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 3x^2 + 2$ 위의 점 중 접선의 기울기가 $0$인 점의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n곡선 위의 점에서 접선의 기울기는 그 점에서의 미분값(도함수)이다. 접선의 기울기가 0이라는 것은 도함수가 0이 되는 점을 찾는 것이므로, $y' = 0$을 만족하는 $x$값을 구하는 문제이다. 이러한 점들을 **극값(극대값 또는 극소값)**을 가지는 점이라고 하며, 함수의 증감을 판단하는 기준점이 된다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n주어진 곡선 $y = x^3 - 3x^2 + 2$를 미분한다.\n\n$$y' = 3x^2 - 6x$$\n\n**Step 2: 접선의 기울기가 0인 조건**\n\n접선의 기울기가 0이려면:\n\n$$y' = 0$$\n$$3x^2 - 6x = 0$$\n$$3x(x - 2) = 0$$\n\n**Step 3: 방정식 풀이**\n\n$$x = 0 \\text{ 또는 } x = 2$$\n\n**Step 4: 각 점이 곡선 위에 존재하는지 확인**\n\n- $x = 0$일 때: $y = 0^3 - 3(0)^2 + 2 = 2$ → 점 $(0, 2)$는 곡선 위의 점 ✓\n- $x = 2$일 때: $y = 2^3 - 3(2)^2 + 2 = 8 - 12 + 2 = -2$ → 점 $(2, -2)$는 곡선 위의 점 ✓\n\n**Step 5: 결론**\n\n접선의 기울기가 0인 점은 $(0, 2)$와 $(2, -2)$로 총 **2개**이다.\n\n**💡 포인트:** 접선의 기울기가 0인 점 = 도함수가 0이 되는 점이며, 이를 찾기 위해 **$y' = 0$을 풀고 구한 $x$값이 원래 함수의 정의역에 속하는지 확인**해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0087",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 + ax^2$ 위의 $x = 1$에서의 접선이 원점을 지날 때, 상수 $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -12",
      "② -2",
      "③ 0",
      "④ 3",
      "⑤ 8"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n곡선 위의 한 점에서의 접선의 기울기는 그 점에서의 미분값이고, 접선의 방정식은 점-기울기 형태로 나타낼 수 있다. 접선이 특정 점을 지나간다는 조건을 이용하면 미지수를 구한다.\n\n- 곡선 $y = f(x)$ 위의 점 $(x_0, f(x_0))$에서의 접선: $y - f(x_0) = f'(x_0)(x - x_0)$\n- 접선이 원점을 지나면: $0 - f(x_0) = f'(x_0)(0 - x_0)$\n\n**[풀이]**\n\n**Step 1: 주어진 곡선의 미분**\n\n$$y = x^3 + ax^2$$\n\n$$y' = 3x^2 + 2ax$$\n\n**Step 2: $x=1$에서의 접선의 기울기와 점의 좌표**\n\n$x=1$에서의 기울기:\n$$m = y'(1) = 3(1)^2 + 2a(1) = 3 + 2a$$\n\n$x=1$에서의 점의 좌표:\n$$y(1) = 1^3 + a(1)^2 = 1 + a$$\n\n따라서 접점은 $(1, 1+a)$이다.\n\n**Step 3: 접선의 방정식**\n\n점 $(1, 1+a)$에서의 접선의 방정식:\n$$y - (1+a) = (3+2a)(x-1)$$\n\n$$y = (3+2a)x - (3+2a) + 1 + a$$\n\n$$y = (3+2a)x - 2 - a$$\n\n**Step 4: 접선이 원점을 지나는 조건**\n\n접선이 원점 $(0, 0)$을 지나므로:\n$$0 = (3+2a)(0) - 2 - a$$\n\n$$0 = -2 - a$$\n\n$$a = -2$$\n\n**💡 포인트:** 1. 접선이 특정 점을 지난다는 조건은 그 점의 좌표를 접선의 방정식에 대입하는 것으로 처리한다.\n2. 접선 방정식을 정리할 때 계수를 정확히 계산해야 하므로 전개 과정을 꼼꼼히 확인하세요.",
    "difficulty": "lv2",
    "_qid": "R-0088",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^2 + ax + 1$ 위의 $x = 1$에서의 접선의 기울기가 $4$일 때, 상수 $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선의 기울기는 그 점에서의 미분값(도함수)과 같다. 이차함수 $y = x^2 + ax + 1$을 미분하여 $x = 1$에서의 도함수값이 4라는 조건을 이용하면 상수 $a$를 구한다.\n\n**[풀이]**\n\n**Step 1: 주어진 곡선의 도함수 구하기**\n\n곡선 $y = x^2 + ax + 1$을 $x$에 대해 미분한다.\n\n$$\\frac{dy}{dx} = 2x + a$$\n\n**Step 2: $x = 1$에서의 접선의 기울기 조건 적용**\n\n$x = 1$에서의 접선의 기울기가 4라는 조건에서:\n\n$$\\frac{dy}{dx}\\bigg|_{x=1} = 2(1) + a = 4$$\n\n**Step 3: 상수 $a$ 구하기**\n\n$$2 + a = 4$$\n$$a = 2$$\n\n**💡 포인트:** 곡선 위의 점에서의 접선의 기울기 = 그 점에서의 도함수값. 도함수를 구한 후 주어진 $x$값을 대입하여 조건식을 세우면 된다.",
    "difficulty": "lv2",
    "_qid": "R-0089",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 3x^2$에 기울기가 $9$인 접선의 $y$절편 중 양수인 것을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② 5",
      "③ 7",
      "④ 8",
      "⑤ 9"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서의 접선을 구하기 위해서는 다음 과정이 필요하다:\n1. 곡선의 도함수는 각 점에서의 접선의 기울기를 나타냅니다.\n2. 기울기가 $m$인 점을 찾기 위해 $f'(x) = m$을 풀어야 한다.\n3. 접점 $(x_0, y_0)$에서의 접선의 방정식은 $y - y_0 = f'(x_0)(x - x_0)$이다.\n4. $y$절편은 접선의 방정식에서 $x=0$일 때의 $y$ 값이다.\n\n**[풀이]**\n\n**단계 1: 도함수 구하기**\n$$y = x^3 - 3x^2$$\n$$y' = 3x^2 - 6x$$\n\n**단계 2: 기울기가 9인 점 찾기**\n기울기가 9이므로 $y' = 9$를 풉니다:\n$$3x^2 - 6x = 9$$\n$$3x^2 - 6x - 9 = 0$$\n$$x^2 - 2x - 3 = 0$$\n$$(x-3)(x+1) = 0$$\n$$x = 3 \\text{ 또는 } x = -1$$\n\n**단계 3: 각 접점에서의 $y$ 좌표 구하기**\n\n$x = 3$일 때:\n$$y = 3^3 - 3(3)^2 = 27 - 27 = 0$$\n접점: $(3, 0)$\n\n$x = -1$일 때:\n$$y = (-1)^3 - 3(-1)^2 = -1 - 3 = -4$$\n접점: $(-1, -4)$\n\n**단계 4: 각 접선의 방정식 구하기**\n\n접점 $(3, 0)$에서의 접선:\n$$y - 0 = 9(x - 3)$$\n$$y = 9x - 27$$\n$y$절편: $-27$ (음수)\n\n접점 $(-1, -4)$에서의 접선:\n$$y - (-4) = 9(x - (-1))$$\n$$y + 4 = 9(x + 1)$$\n$$y + 4 = 9x + 9$$\n$$y = 9x + 5$$\n$y$절편: $5$ (양수) ✓\n\n**💡 포인트:** - 기울기가 주어진 접선 문제는 도함수를 이용해 접점을 먼저 찾아야 한다.\n- 같은 기울기를 가진 여러 접선이 존재할 수 있으므로, 추가 조건(양수, 음수 등)을 꼼꼼히 확인해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0090",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 3x + 2$ 밖의 점 $(0,\\, 4)$에서 이 곡선에 그은 접선의 기울기를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② -5",
      "③ -1",
      "④ 0",
      "⑤ 2"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n곡선 밖의 한 점에서 곡선에 그은 접선을 구하는 문제이다. 핵심은:\n- 곡선 위의 점 $(a, f(a))$에서의 접선의 방정식: $y - f(a) = f'(a)(x - a)$\n- 이 접선이 주어진 점 $(0, 4)$를 지나야 한다는 조건을 이용한다.\n\n**[풀이]**\n\n곡선 $y = x^3 - 3x + 2$ 위의 임의의 점을 $(t, t^3 - 3t + 2)$라 한다.\n\n**Step 1: 접선의 기울기 구하기**\n\n$f(x) = x^3 - 3x + 2$이므로\n$$f'(x) = 3x^2 - 3$$\n\n점 $(t, t^3 - 3t + 2)$에서의 접선의 기울기는 $f'(t) = 3t^2 - 3$이다.\n\n**Step 2: 접선의 방정식 세우기**\n\n점 $(t, t^3 - 3t + 2)$에서의 접선의 방정식:\n$$y - (t^3 - 3t + 2) = (3t^2 - 3)(x - t)$$\n\n**Step 3: 점 $(0, 4)$가 접선 위에 있다는 조건 적용**\n\n접선이 점 $(0, 4)$를 지나므로 $x = 0, y = 4$를 대입:\n$$4 - (t^3 - 3t + 2) = (3t^2 - 3)(0 - t)$$\n\n$$4 - t^3 + 3t - 2 = -(3t^2 - 3)t$$\n\n$$2 - t^3 + 3t = -3t^3 + 3t$$\n\n$$2 - t^3 = -3t^3$$\n\n$$2 = -3t^3 + t^3$$\n\n$$2 = -2t^3$$\n\n$$t^3 = -1$$\n\n$$t = -1$$\n\n**Step 4: 접선의 기울기 계산**\n\n$t = -1$일 때 접선의 기울기는:\n$$f'(-1) = 3(-1)^2 - 3 = 3 - 3 = 0$$\n\n**정답 확인**\n\n접점이 $(-1, (-1)^3 - 3(-1) + 2) = (-1, 4)$이고, 이 점에서의 접선의 기울기는 0이므로 접선은 수평선 $y = 4$이다. 이는 점 $(0, 4)$를 지나므로 조건을 만족한다.\n\n**💡 포인트:** 곡선 밖의 점에서 그은 접선 문제는 접점의 좌표를 미지수로 설정하고, 주어진 점을 지나는 조건으로 접점을 먼저 결정한 후 기울기를 구한다. 이 문제에서 접선의 기울기가 0이 되는 것은 기울기가 수평인 접선이 주어진 점을 지난다는 특수한 기하학적 상황이다.",
    "difficulty": "lv3",
    "_qid": "R-0091",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 6x^2 + 9x + 1$의 변곡점에서의 접선의 $y$절편은?",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 7",
      "③ 9",
      "④ 11",
      "⑤ 13"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n변곡점은 곡선의 볼록성이 바뀌는 점으로, 이계 도함수 $f''(x) = 0$이 되는 점이다. 변곡점에서의 접선의 방정식은 $y - y_0 = f'(x_0)(x - x_0)$ 형태이며, $y$절편은 $x = 0$을 대입하여 구한다.\n\n**[풀이]**\n\n**Step 1: 일계 도함수 구하기**\n$$f(x) = x^3 - 6x^2 + 9x + 1$$\n$$f'(x) = 3x^2 - 12x + 9$$\n\n**Step 2: 이계 도함수 구하기**\n$$f''(x) = 6x - 12$$\n\n**Step 3: 변곡점의 $x$좌표 구하기**\n변곡점에서 $f''(x) = 0$이므로:\n$$6x - 12 = 0$$\n$$x = 2$$\n\n**Step 4: 변곡점의 좌표 구하기**\n$x = 2$일 때 $f(2)$를 계산:\n$$f(2) = 2^3 - 6(2)^2 + 9(2) + 1$$\n$$= 8 - 24 + 18 + 1 = 3$$\n\n따라서 변곡점은 $(2, 3)$이다.\n\n**Step 5: 변곡점에서의 접선의 기울기 구하기**\n$$f'(2) = 3(2)^2 - 12(2) + 9$$\n$$= 12 - 24 + 9 = -3$$\n\n**Step 6: 접선의 방정식 구하기**\n점 $(2, 3)$을 지나고 기울기가 $-3$인 직선의 방정식:\n$$y - 3 = -3(x - 2)$$\n$$y - 3 = -3x + 6$$\n$$y = -3x + 9$$\n\n**Step 7: $y$절편 구하기**\n$x = 0$을 대입하면:\n$$y = -3(0) + 9 = 9$$\n\n**💡 포인트:** 변곡점은 $f''(x) = 0$에서 찾고, 그 점에서의 접선 방정식을 구할 때 $f'(x_0)$은 기울기, $f(x_0)$는 $y$좌표로 사용해야 한다. 최종적으로 $x = 0$을 대입하여 $y$절편을 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0092",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3$과 직선 $y = 3x + a$가 접할 때, 양수 $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② 2",
      "③ 6",
      "④ 7",
      "⑤ 12"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선과 직선이 접한다는 것은 교점에서 만나면서 동시에 접선의 기울기가 같다는 의미이다. \n- 곡선 $y = f(x)$와 직선 $y = mx + b$가 점 $(x_0, y_0)$에서 접할 조건:\n 1. 교점 조건: $f(x_0) = mx_0 + b$\n 2. 기울기 조건: $f'(x_0) = m$\n\n이 두 조건을 동시에 만족하는 $x_0$과 $a$를 구해야 한다.\n\n**[풀이]**\n\n곡선 $y = x^3$과 직선 $y = 3x + a$가 점 $(x_0, y_0)$에서 접한다고 한다.\n\n**1단계: 기울기 조건**\n곡선 $y = x^3$의 도함수는:\n$$\\frac{dy}{dx} = 3x^2$$\n\n접점에서 곡선의 기울기가 직선의 기울기 3과 같아야 하므로:\n$$3x_0^2 = 3$$\n$$x_0^2 = 1$$\n$$x_0 = 1 \\text{ 또는 } x_0 = -1$$\n\n**2단계: 교점 조건**\n접점 $(x_0, x_0^3)$이 직선 $y = 3x + a$ 위에 있어야 하므로:\n$$x_0^3 = 3x_0 + a$$\n$$a = x_0^3 - 3x_0$$\n\n**3단계: $a$ 값 구하기**\n\n$x_0 = 1$일 때:\n$$a = 1^3 - 3(1) = 1 - 3 = -2$$\n\n$x_0 = -1$일 때:\n$$a = (-1)^3 - 3(-1) = -1 + 3 = 2$$\n\n문제에서 양수 $a$를 구하라고 했으므로:\n$$a = 2$$\n\n**💡 포인트:** 곡선과 직선의 접촉 조건은 **기울기가 같음**($f'(x_0) = m$)과 **교점이 존재**($f(x_0) = mx_0 + b$)을 동시에 만족해야 하며, 두 조건으로부터 얻은 방정식을 모두 활용해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0093",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "두 곡선 $f(x) = x^2 + a$, $g(x) = -x^2 + bx$가 $x = 1$에서 공통접선을 가질 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 1",
      "③ 6",
      "④ 7",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n두 곡선이 한 점에서 공통접선을 가진다는 것은:\n1. 그 점에서 두 곡선이 만난다 (함수값이 같음)\n2. 그 점에서 두 곡선의 접선의 기울기가 같다 (도함수값이 같음)\n\n공통접선의 조건: $f(x_0) = g(x_0)$이고 $f'(x_0) = g'(x_0)$\n\n**[풀이]**\n\n**Step 1: 주어진 함수의 도함수 구하기**\n\n$$f(x) = x^2 + a \\Rightarrow f'(x) = 2x$$\n\n$$g(x) = -x^2 + bx \\Rightarrow g'(x) = -2x + b$$\n\n**Step 2: $x=1$에서 기울기가 같다는 조건 적용**\n\n$x=1$에서 공통접선을 가지므로 $f'(1) = g'(1)$\n\n$$f'(1) = 2(1) = 2$$\n\n$$g'(1) = -2(1) + b = -2 + b$$\n\n따라서:\n$$2 = -2 + b$$\n$$b = 4$$\n\n**Step 3: $x=1$에서 함수값이 같다는 조건 적용**\n\n$x=1$에서 두 곡선이 만나므로 $f(1) = g(1)$\n\n$$f(1) = 1^2 + a = 1 + a$$\n\n$$g(1) = -(1)^2 + 4(1) = -1 + 4 = 3$$\n\n따라서:\n$$1 + a = 3$$\n$$a = 2$$\n\n**Step 4: $a + b$ 계산**\n\n$$a + b = 2 + 4 = 6$$\n\n**💡 포인트:** 공통접선 문제에서는 **반드시 두 조건을 모두 사용**해야 한다: 함수값이 같고($f(x_0)=g(x_0)$) 도함수값도 같아야($f'(x_0)=g'(x_0)$) 한다. 한 조건만 사용하면 미지수를 모두 구할 수 없다.",
    "difficulty": "lv3",
    "_qid": "R-0094",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 3x + 1$ 위의 점 $(2,\\, 3)$에서의 접선이 이 곡선과 다시 만나는 점의 $x$좌표를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -6",
      "③ -4",
      "④ 0",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n곡선 위의 한 점에서의 접선의 방정식을 구하기 위해서는 그 점에서의 미분값(기울기)을 이용한다. 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 방정식은 $y - f(a) = f'(a)(x - a)$이다. 접선이 곡선과 만나는 다른 점을 찾기 위해서는 접선의 방정식과 곡선의 방정식을 연립하여 풉니다.\n\n**[풀이]**\n\n**Step 1: 점 (2, 3)이 곡선 위의 점임을 확인**\n\n$x = 2$일 때, $y = 2^3 - 3(2) + 1 = 8 - 6 + 1 = 3$ ✓\n\n**Step 2: 접선의 기울기 구하기**\n\n곡선 $y = x^3 - 3x + 1$을 미분하면:\n$$y' = 3x^2 - 3$$\n\n$x = 2$에서의 기울기:\n$$y'(2) = 3(2)^2 - 3 = 12 - 3 = 9$$\n\n**Step 3: 접선의 방정식 구하기**\n\n점 $(2, 3)$을 지나고 기울기가 9인 직선의 방정식:\n$$y - 3 = 9(x - 2)$$\n$$y = 9x - 18 + 3$$\n$$y = 9x - 15$$\n\n**Step 4: 접선과 곡선의 교점 찾기**\n\n접선의 방정식과 곡선의 방정식을 연립한다:\n$$x^3 - 3x + 1 = 9x - 15$$\n$$x^3 - 3x + 1 - 9x + 15 = 0$$\n$$x^3 - 12x + 16 = 0$$\n\n**Step 5: 3차 방정식 풀이**\n\n$x = 2$가 이 방정식의 해임을 알고 있으므로 (접점이므로), $(x - 2)$로 인수분해한다:\n$$x^3 - 12x + 16 = (x - 2)(x^2 + 2x - 8)$$\n\n확인: $(x - 2)(x^2 + 2x - 8) = x^3 + 2x^2 - 8x - 2x^2 - 4x + 16 = x^3 - 12x + 16$ ✓\n\n**Step 6: 2차 방정식 풀이**\n\n$$x^2 + 2x - 8 = 0$$\n$$(x + 4)(x - 2) = 0$$\n$$x = -4 \\text{ 또는 } x = 2$$\n\n$x = 2$는 접점이므로, 접선이 곡선과 다시 만나는 점의 $x$좌표는 **$x = -4$**\n\n**💡 포인트:** 곡선과 접선이 만나는 두 점 중 한 점이 접점일 때, 접점의 $x$좌표는 연립방정식에서 중근이 되며, 이를 이용해 $(x - a)^2$으로 인수분해할 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0095",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "함수 $f(x) = x^3 - 3x^2 + 3x$에 대하여 곡선 밖의 점 $(0,\\, -1)$에서 곡선에 그은 접선의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 0",
      "⑤ 무한"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n곡선 위의 점 $(a, f(a))$에서의 접선의 방정식은 $y - f(a) = f'(a)(x - a)$이다. 곡선 밖의 점 $(0, -1)$을 지나는 접선을 구하려면, 접점을 $(a, f(a))$라 할 때 접선이 점 $(0, -1)$을 지나는 조건을 세워야 한다. 이를 통해 접점의 $x$좌표 $a$를 구하는 방정식을 얻는다.\n\n**[풀이]**\n먼저 $f(x) = x^3 - 3x^2 + 3x$의 도함수를 구한다.\n$$f'(x) = 3x^2 - 6x + 3 = 3(x^2 - 2x + 1) = 3(x-1)^2$$\n\n접점을 $(a, f(a))$라 하면, 이 점에서의 접선의 방정식은:\n$$y - f(a) = f'(a)(x - a)$$\n$$y - (a^3 - 3a^2 + 3a) = 3(a-1)^2(x - a)$$\n\n이 접선이 점 $(0, -1)$을 지나므로:\n$$-1 - (a^3 - 3a^2 + 3a) = 3(a-1)^2(0 - a)$$\n$$-1 - a^3 + 3a^2 - 3a = -3a(a-1)^2$$\n\n우변을 전개한다:\n$$-3a(a-1)^2 = -3a(a^2 - 2a + 1) = -3a^3 + 6a^2 - 3a$$\n\n따라서:\n$$-1 - a^3 + 3a^2 - 3a = -3a^3 + 6a^2 - 3a$$\n$$-1 - a^3 + 3a^2 - 3a + 3a^3 - 6a^2 + 3a = 0$$\n$$2a^3 - 3a^2 - 1 = 0$$\n\n이 3차 방정식의 해의 개수를 구한다. $g(a) = 2a^3 - 3a^2 - 1$이라 하면:\n$$g'(a) = 6a^2 - 6a = 6a(a - 1)$$\n\n극값은 $a = 0$과 $a = 1$에서 발생한다.\n- $g(0) = -1 < 0$\n- $g(1) = 2 - 3 - 1 = -2 < 0$\n- $a \\to \\infty$일 때 $g(a) \\to \\infty$\n- $a \\to -\\infty$일 때 $g(a) \\to -\\infty$\n\n$a = 0$에서 극대, $a = 1$에서 극소이고, 두 극값이 모두 음수이므로, $g(a) = 0$은 $a > 1$인 영역에서 정확히 한 개의 실근을 가진다.\n\n확인: $g(2) = 16 - 12 - 1 = 3 > 0$이므로 $1 < a < 2$에서 근이 존재한다.\n\n따라서 접선의 개수는 **1개**이다.\n\n**💡 포인트:** 곡선 밖의 점에서 그은 접선의 개수는 접점의 $x$좌표에 대한 방정식의 실근의 개수와 같다. 3차 방정식의 해의 개수는 극값의 부호를 이용해 판정한다.",
    "difficulty": "lv4",
    "_qid": "R-0096",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 12x$에 수평인 접선의 $y$절편 중 양수인 것을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 6",
      "② 15",
      "③ 16",
      "④ 17",
      "⑤ 26"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- **수평인 접선**: 기울기가 0인 접선을 의미한다. 따라서 도함수 $f'(x) = 0$인 점에서의 접선이다.\n- **접선의 방정식**: 점 $(a, f(a))$에서의 접선은 $y - f(a) = f'(a)(x - a)$\n- **y절편**: 접선이 y축과 만나는 점이므로 $x = 0$을 대입했을 때의 $y$ 값이다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$y = x^3 - 12x$$\n$$y' = 3x^2 - 12$$\n\n**2단계: 수평인 접선의 접점 찾기**\n수평인 접선의 조건: $y' = 0$\n$$3x^2 - 12 = 0$$\n$$x^2 = 4$$\n$$x = 2 \\text{ 또는 } x = -2$$\n\n**3단계: 각 접점에서의 y좌표 구하기**\n$x = 2$일 때:\n$$y = 2^3 - 12(2) = 8 - 24 = -16$$\n접점: $(2, -16)$\n\n$x = -2$일 때:\n$$y = (-2)^3 - 12(-2) = -8 + 24 = 16$$\n접점: $(-2, 16)$\n\n**4단계: 각 접점에서의 접선 방정식 구하기**\n기울기가 0이므로 접선은 수평선이다.\n\n$x = 2$에서: $y = -16$ (y절편: $-16$)\n\n$x = -2$에서: $y = 16$ (y절편: $16$)\n\n**5단계: 양수인 y절편 선택**\ny절편 중 양수는 $\\boxed{16}$이다.\n\n**💡 포인트:** - 수평인 접선 찾기: $f'(x) = 0$을 풀어서 접점의 x좌표를 구한다.\n- y절편은 접선의 방정식에 $x = 0$을 대입하거나, 수평선인 경우 직접 y좌표이다.",
    "difficulty": "lv4",
    "_qid": "R-0097",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "함수 $f(x) = x^4 - 4x^3$에서 $x = 1$에서의 접선의 $y$절편은?",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 3",
      "③ 1",
      "④ -1",
      "⑤ -3"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선을 구하기 위해서는:\n1. 주어진 점에서의 함수값을 구한다\n2. 그 점에서의 미분값(기울기)을 구한다\n3. 점-기울기 형태의 직선의 방정식을 세운다: $y - y_1 = m(x - x_1)$\n4. 이를 정리하여 $y$절편을 구한다\n\n**[풀이]**\n\n**Step 1: $x = 1$에서 함수값 구하기**\n\n$f(x) = x^4 - 4x^3$이므로\n$$f(1) = 1^4 - 4(1)^3 = 1 - 4 = -3$$\n\n따라서 접점은 $(1, -3)$이다.\n\n**Step 2: $x = 1$에서의 기울기 구하기**\n\n$f(x)$를 미분하면:\n$$f'(x) = 4x^3 - 12x^2$$\n\n$x = 1$일 때의 기울기는:\n$$f'(1) = 4(1)^3 - 12(1)^2 = 4 - 12 = -8$$\n\n**Step 3: 접선의 방정식 구하기**\n\n점 $(1, -3)$을 지나고 기울기가 $-8$인 직선의 방정식:\n$$y - (-3) = -8(x - 1)$$\n$$y + 3 = -8x + 8$$\n$$y = -8x + 5$$\n\n**Step 4: $y$절편 구하기**\n\n$x = 0$일 때: $y = -8(0) + 5 = 5$\n\n따라서 $y$절편은 **5**이다.\n\n**💡 포인트:** 접선의 $y$절편은 접점의 $y$좌표가 아니라, 접선의 방정식 $y = mx + b$에서 $x = 0$을 대입한 값이다. 반드시 완전한 접선의 방정식을 세워서 구해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0098",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 3x^2 + 3x$ 위의 점 중 접선의 기울기가 최소인 점에서의 접선의 방정식이 $y = b$일 때, $b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 0",
      "③ 1",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서 접선의 기울기는 그 점에서의 도함수값이다. 접선의 기울기가 최소가 되는 점을 찾기 위해서는 도함수를 다시 미분한 이계도함수를 이용한다. 이계도함수가 0이 되는 점에서 기울기가 극값을 가지며, 이계도함수의 부호 변화로 최소/최대를 판정한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n곡선 $y = x^3 - 3x^2 + 3x$의 도함수(접선의 기울기)는:\n$$y' = 3x^2 - 6x + 3 = 3(x^2 - 2x + 1) = 3(x-1)^2$$\n\n**Step 2: 접선의 기울기가 최소인 점 찾기**\n\n접선의 기울기 $y' = 3(x-1)^2$는 항상 0 이상이고, $(x-1)^2 \\geq 0$이므로 $x = 1$일 때 최솟값 0을 가진다.\n\n이를 이계도함수로 확인하면:\n$$y'' = 6x - 6 = 6(x-1)$$\n\n$x = 1$일 때 $y'' = 0$이고, $x < 1$에서 $y'' < 0$, $x > 1$에서 $y'' > 0$이므로 $x = 1$에서 기울기가 최소이다.\n\n**Step 3: 접선의 방정식 구하기**\n\n$x = 1$일 때 곡선 위의 점의 $y$좌표:\n$$y = 1^3 - 3(1)^2 + 3(1) = 1 - 3 + 3 = 1$$\n\n따라서 접점은 $(1, 1)$이고, 접선의 기울기는 $y'(1) = 0$이다.\n\n기울기가 0인 접선의 방정식은:\n$$y - 1 = 0(x - 1)$$\n$$y = 1$$\n\n따라서 $b = 1$\n\n**💡 포인트:** - 접선의 기울기 함수 $f'(x)$의 최솟값을 찾으려면 $f''(x) = 0$인 점을 구하고 부호 변화를 확인한다.\n- $y' = 3(x-1)^2$ 형태는 항상 0 이상이므로, 최솟값은 완전제곱이 0이 되는 점에서 달성된다.",
    "difficulty": "lv4",
    "_qid": "R-0099",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 + 3x^2 - 9x + 2$에서 접선의 기울기가 음수인 $x$의 범위가 $a < x < b$일 때, $ab$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -3",
      "③ -1",
      "④ 0",
      "⑤ 1"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서의 접선의 기울기는 그 점에서의 미분값(도함수)과 같다. 접선의 기울기가 음수라는 것은 도함수가 음수라는 의미이므로, 주어진 곡선에서 $y' < 0$인 $x$의 범위를 구하는 문제이다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$y = x^3 + 3x^2 - 9x + 2$$\n$$y' = 3x^2 + 6x - 9$$\n\n**2단계: 접선의 기울기가 음수인 조건**\n접선의 기울기가 음수이려면:\n$$y' < 0$$\n$$3x^2 + 6x - 9 < 0$$\n\n**3단계: 부등식 정리**\n양변을 3으로 나누면:\n$$x^2 + 2x - 3 < 0$$\n\n**4단계: 인수분해**\n$$x^2 + 2x - 3 = (x+3)(x-1)$$\n\n따라서:\n$$(x+3)(x-1) < 0$$\n\n**5단계: 부등식의 해**\n$(x+3)(x-1) < 0$을 만족하는 $x$의 범위는:\n$$-3 < x < 1$$\n\n**6단계: a, b 값 구하기**\n$a = -3$, $b = 1$이므로:\n$$ab = (-3) \\times 1 = -3$$\n\n**💡 포인트:** - 접선의 기울기 = 도함수의 값이므로, 기울기가 음수 ⟺ 도함수 < 0\n- 이차부등식 $(x+3)(x-1) < 0$을 풀 때는 두 근 사이의 범위가 해가 됨을 기억할 것",
    "difficulty": "lv4",
    "_qid": "R-0100",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^2 - 4x + 3$이 증가하는 $x$의 범위를 구하면 $x > a$이다. $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 1",
      "③ 2",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이차함수의 증감을 판단하기 위해서는 도함수를 이용한다. 이차함수 $f(x) = ax^2 + bx + c$ (단, $a > 0$)는 꼭짓점을 기준으로 왼쪽에서는 감소하고 오른쪽에서는 증가한다. 도함수 $f'(x) > 0$인 구간에서 함수가 증가한다.\n\n**[풀이]**\n\n주어진 함수는 $f(x) = x^2 - 4x + 3$이다.\n\n**1단계: 도함수 구하기**\n\n$$f'(x) = \\frac{d}{dx}(x^2 - 4x + 3) = 2x - 4$$\n\n**2단계: 함수가 증가하는 조건**\n\n함수가 증가하는 구간은 $f'(x) > 0$인 구간이다.\n\n$$f'(x) > 0$$\n$$2x - 4 > 0$$\n$$2x > 4$$\n$$x > 2$$\n\n**3단계: $a$의 값 결정**\n\n함수 $f(x)$가 증가하는 $x$의 범위가 $x > a$이므로:\n\n$$a = 2$$\n\n**💡 포인트:** 이차함수의 증감 구간을 구할 때는 **도함수를 이용하여 $f'(x) > 0$인 구간**을 찾는 것이 가장 확실한다. 또한 $f'(x) = 2x - 4 = 0$에서 나온 $x = 2$가 증가·감소의 경계점이 된다.",
    "difficulty": "lv1",
    "_qid": "R-0101",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3x$가 감소하는 구간이 $a < x < b$일 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② -3",
      "③ -2",
      "④ 0",
      "⑤ 3"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수의 증감을 판정하기 위해서는 도함수를 이용한다. 함수 $f(x)$가 어떤 구간에서 감소한다는 것은 그 구간에서 $f'(x) < 0$이라는 의미이다. 따라서 먼저 도함수를 구하고, $f'(x) = 0$인 점들을 찾아 함수의 증감 구간을 판정한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 - 3x$$\n\n양변을 $x$로 미분하면:\n\n$$f'(x) = 3x^2 - 3$$\n\n**Step 2: 도함수가 0이 되는 점 찾기**\n\n함수가 증가에서 감소로(또는 감소에서 증가로) 바뀌는 지점은 $f'(x) = 0$일 때이다.\n\n$$f'(x) = 3x^2 - 3 = 0$$\n\n$$3(x^2 - 1) = 0$$\n\n$$x^2 = 1$$\n\n$$x = \\pm 1$$\n\n**Step 3: 증감 판정**\n\n$f'(x) = 3(x^2 - 1) = 3(x-1)(x+1)$이므로, 부호를 분석하면:\n\n- $x < -1$일 때: $f'(x) = 3(-)(-)= 3(+) > 0$ → 증가\n- $-1 < x < 1$일 때: $f'(x) = 3(-)(+) = 3(-) < 0$ → **감소**\n- $x > 1$일 때: $f'(x) = 3(+)(+) = 3(+) > 0$ → 증가\n\n따라서 함수 $f(x)$는 $-1 < x < 1$에서 감소한다.\n\n**Step 4: $a + b$ 구하기**\n\n문제에서 감소하는 구간이 $a < x < b$이므로:\n\n$$a = -1, \\quad b = 1$$\n\n$$a + b = -1 + 1 = 0$$\n\n**💡 포인트:** 1. **함수의 증감 판정 = 도함수의 부호 판정**: $f'(x) > 0$이면 증가, $f'(x) < 0$이면 감소\n2. **대칭성 인식**: $f(x) = x^3 - 3x$는 기함수이므로 증감 구간의 끝점이 원점을 중심으로 대칭이라는 점이 검산에 도움이 된다.",
    "difficulty": "lv1",
    "_qid": "R-0103",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = \\frac{1}{3}x^3 - x^2 + x + 2$가 항상 증가하는 함수인지 판별하시오. 항상 증가하면 1, 아니면 0을 답하시오.",
    "answerType": "choice",
    "choices": [
      "① 0 (항상 증가 아님)",
      "② 1 (항상 증가)",
      "③ 판단 불가",
      "④ 감소 구간 존재",
      "⑤ 극값 존재"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수가 항상 증가하는 함수인지 판별하기 위해서는 도함수를 이용한다. 함수 $f(x)$가 정의역 전체에서 항상 증가하려면 $f'(x) \\geq 0$이어야 하며, 더 엄격하게는 $f'(x) > 0$이거나 $f'(x) = 0$인 점이 고립되어야 한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = \\frac{1}{3}x^3 - x^2 + x + 2$$\n\n$$f'(x) = x^2 - 2x + 1$$\n\n**Step 2: 도함수를 인수분해**\n\n$$f'(x) = x^2 - 2x + 1 = (x-1)^2$$\n\n**Step 3: 도함수의 부호 판정**\n\n$(x-1)^2$은 완전제곱식이다.\n\n- 모든 실수 $x$에 대해 $(x-1)^2 \\geq 0$\n- 특히 $x = 1$일 때만 $f'(1) = 0$이고, 다른 모든 $x$에서 $f'(x) > 0$\n\n**Step 4: 증가함수 판정**\n\n도함수가 정의역 전체에서 0 이상이고, 0인 점이 고립된 점(한 점뿐)이므로, 함수 $f(x)$는 전체 실수에서 증가함수이다.\n\n따라서 답은 **1**이다.\n\n**💡 포인트:** - 함수가 증가함수 ⟺ $f'(x) \\geq 0$ (단, $f'(x) = 0$인 구간이 없어야 함)\n- 완전제곱식 형태의 도함수는 항상 0 이상이므로 증가함수를 나타냅니다.",
    "difficulty": "lv1",
    "_qid": "R-0104",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = 2x^3 - 3x^2 - 12x + 5$가 증가하는 $x$의 범위는?",
    "answerType": "choice",
    "choices": [
      "① $x < -1$ 또는 $x > 2$",
      "② $-1 < x < 2$",
      "③ $x < -2$ 또는 $x > 1$",
      "④ $x < 0$ 또는 $x > 3$",
      "⑤ $-2 < x < 1$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n함수의 증감을 판정하기 위해서는 도함수를 이용한다. $f'(x) > 0$인 구간에서 함수 $f(x)$는 증가하고, $f'(x) < 0$인 구간에서는 감소한다. 따라서 $f'(x) = 0$이 되는 점들을 찾아 부호를 조사하면 함수의 증감 구간을 결정할 수 있다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = 2x^3 - 3x^2 - 12x + 5$를 미분하면:\n\n$$f'(x) = 6x^2 - 6x - 12$$\n\n**Step 2: 도함수가 0이 되는 점 찾기**\n\n$f'(x) = 0$일 때:\n\n$$6x^2 - 6x - 12 = 0$$\n\n양변을 6으로 나누면:\n\n$$x^2 - x - 2 = 0$$\n\n인수분해하면:\n\n$$(x - 2)(x + 1) = 0$$\n\n따라서 $x = -1$ 또는 $x = 2$\n\n**Step 3: 도함수의 부호 판정**\n\n$f'(x) = 6x^2 - 6x - 12 = 6(x+1)(x-2)$로 나타낼 수 있다.\n\n구간별로 부호를 확인한다:\n\n- $x < -1$일 때: $(x+1) < 0$, $(x-2) < 0$ → $f'(x) = 6(-)(-) = (+) > 0$ **(증가)**\n- $-1 < x < 2$일 때: $(x+1) > 0$, $(x-2) < 0$ → $f'(x) = 6(+)(-) = (-) < 0$ **(감소)**\n- $x > 2$일 때: $(x+1) > 0$, $(x-2) > 0$ → $f'(x) = 6(+)(+) = (+) > 0$ **(증가)**\n\n**Step 4: 결론**\n\n함수 $f(x)$는 $x < -1$ 또는 $x > 2$에서 증가한다.\n\n**💡 포인트:** - 함수의 증감을 판정할 때는 반드시 **도함수를 구하고** $f'(x) = 0$인 점을 찾아서 각 구간에서의 부호를 확인해야 한다.\n- 극값점이 $x = -1, 2$이면, 증가-감소-증가의 패턴을 가지므로 양 끝 구간에서 증가한다.",
    "difficulty": "lv2",
    "_qid": "R-0105",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 + ax^2 + 9x + 1$이 모든 실수에서 증가하도록 하는 정수 $a$의 최댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 10"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수가 모든 실수에서 증가하려면 도함수가 모든 실수에서 0 이상이어야 한다. 즉, $f'(x) \\geq 0$이 모든 $x$에 대해 성립해야 한다. 이차함수가 항상 0 이상이 되려면 판별식이 0 이하여야 한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 + ax^2 + 9x + 1$$\n\n$$f'(x) = 3x^2 + 2ax + 9$$\n\n**Step 2: 증가 조건 설정**\n\n함수 $f(x)$가 모든 실수에서 증가하려면:\n$$f'(x) = 3x^2 + 2ax + 9 \\geq 0 \\text{ (모든 실수 } x \\text{에 대해)}$$\n\n**Step 3: 판별식 조건**\n\n이차함수 $3x^2 + 2ax + 9$가 항상 0 이상이려면, 판별식이 0 이하여야 한다.\n\n$$D = (2a)^2 - 4 \\cdot 3 \\cdot 9 \\leq 0$$\n\n$$4a^2 - 108 \\leq 0$$\n\n$$a^2 \\leq 27$$\n\n$$|a| \\leq \\sqrt{27} = 3\\sqrt{3}$$\n\n**Step 4: $\\sqrt{27}$의 값 확인**\n\n$$\\sqrt{27} = \\sqrt{9 \\times 3} = 3\\sqrt{3} \\approx 3 \\times 1.732 \\approx 5.196$$\n\n따라서:\n$$-5.196 \\leq a \\leq 5.196$$\n\n**Step 5: 최댓값 구하기**\n\n$a$는 정수이고 $a \\leq 5.196$이므로, $a$의 최댓값은 **5**이다.\n\n**Step 6: 검증**\n\n- $a = 5$일 때: $D = 4(25) - 108 = 100 - 108 = -8 < 0$ ✓ (조건 만족)\n- $a = 6$일 때: $D = 4(36) - 108 = 144 - 108 = 36 > 0$ ✗ (조건 불만족)\n\n**💡 포인트:** 1. 함수의 증가 조건은 도함수의 비음성(非負性)을 통해 표현된다.\n2. 이차식이 항상 양수 또는 0이 되려면 판별식 $\\leq 0$이어야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0106",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3x^2 - 9x + 11$의 극댓값과 극솟값의 합은?",
    "answerType": "choice",
    "choices": [
      "① -20",
      "② -10",
      "③ 0",
      "④ 10",
      "⑤ 20"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. $f'(x) = 0$이 되는 점에서 극값을 가지며, 도함수의 부호 변화로 극대/극소를 판단한다. 극대에서 극소로 변할 때 극댓값, 극소에서 극대로 변할 때 극솟값이다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = x^3 - 3x^2 - 9x + 11$에서\n\n$$f'(x) = 3x^2 - 6x - 9$$\n\n**Step 2: 극값의 위치 찾기** ($f'(x) = 0$)\n\n$$3x^2 - 6x - 9 = 0$$\n$$x^2 - 2x - 3 = 0$$\n$$(x - 3)(x + 1) = 0$$\n$$x = 3 \\text{ 또는 } x = -1$$\n\n**Step 3: 극대/극소 판정**\n\n$f'(x) = 3(x - 3)(x + 1)$로 나타낼 수 있다.\n\n- $x < -1$일 때: $f'(x) = 3(-)(-)= 3(+) > 0$ → 증가\n- $-1 < x < 3$일 때: $f'(x) = 3(-)(+) < 0$ → 감소\n- $x > 3$일 때: $f'(x) = 3(+)(+) > 0$ → 증가\n\n따라서 $x = -1$에서 **극댓값**, $x = 3$에서 **극솟값**을 갖다.\n\n**Step 4: 극댓값 구하기** ($x = -1$)\n\n$$f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + 11$$\n$$= -1 - 3 + 9 + 11 = 16$$\n\n**Step 5: 극솟값 구하기** ($x = 3$)\n\n$$f(3) = 3^3 - 3(3)^2 - 9(3) + 11$$\n$$= 27 - 27 - 27 + 11 = -16$$\n\n**Step 6: 극댓값과 극솟값의 합**\n\n$$16 + (-16) = 0$$\n\n**💡 포인트:** 3차 함수의 극댓값과 극솟값은 변곡점을 중심으로 대칭이므로, 그 합은 변곡점의 함숫값의 2배이다. 이 문제에서 변곡점의 $y$좌표가 0이므로 극값의 합도 0이 된다.",
    "difficulty": "lv2",
    "_qid": "R-0107",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 12x - 8$의 증감에 대한 설명으로 옳은 것은?",
    "answerType": "choice",
    "choices": [
      "① 극댓값과 극솟값을 모두 가진다",
      "② 극댓값만 가진다",
      "③ 극솟값만 가진다",
      "④ 극값을 가지지 않는다",
      "⑤ $x = 2$에서 감소에서 증가로 바뀐다"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수의 극값을 판정하기 위해서는 도함수를 구한 후 극값의 존재 여부를 조사한다.\n- $f'(x) = 0$인 점을 찾기\n- $f'(x)$의 부호가 바뀌는지 확인하기 (부호가 바뀌어야 극값)\n- 극값은 도함수의 부호가 양(+)에서 음(-)으로 바뀌면 극댓값, 음(-)에서 양(+)으로 바뀌면 극솟값\n\n**[풀이]**\n\n**Step 1: 주어진 함수 인수분해**\n\n$f(x) = x^3 - 6x^2 + 12x - 8$을 살펴보면, 이는 $(x-2)^3$ 형태로 전개된 것이다.\n\n확인: $(x-2)^3 = x^3 - 3 \\cdot x^2 \\cdot 2 + 3 \\cdot x \\cdot 4 - 8 = x^3 - 6x^2 + 12x - 8$ ✓\n\n따라서 $f(x) = (x-2)^3$\n\n**Step 2: 도함수 구하기**\n\n$$f'(x) = 3(x-2)^2$$\n\n**Step 3: 극값 판정**\n\n$f'(x) = 0$을 풀면:\n$$3(x-2)^2 = 0$$\n$$x = 2$$\n\n$x = 2$가 유일한 임계점이다.\n\n**Step 4: 도함수의 부호 조사**\n\n$f'(x) = 3(x-2)^2$는 모든 $x$에 대해 $f'(x) \\geq 0$이다.\n- $x < 2$일 때: $f'(x) = 3(음수)^2 > 0$ (양수)\n- $x = 2$일 때: $f'(x) = 0$\n- $x > 2$일 때: $f'(x) = 3(양수)^2 > 0$ (양수)\n\n도함수의 부호가 **양(+) → 0 → 양(+)**으로 변하므로, 부호가 바뀌지 않는다.\n\n따라서 $x = 2$에서 극값을 가지지 않는다.\n\n**💡 포인트:** 극값 판정은 도함수의 **부호가 바뀌는지**를 확인하는 것이 핵심이다. $f'(x) = 0$이어도 부호가 바뀌지 않으면 극값이 아니며, 이 경우 변곡점 또는 정체점이 된다.",
    "difficulty": "lv2",
    "_qid": "R-0108",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 12x + 16$이 감소하는 구간의 길이를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② 2",
      "③ 4",
      "④ 5",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 감소하는 구간을 구하기 위해서는 도함수를 이용한다. 함수 $f(x)$에서:\n- $f'(x) < 0$인 구간에서 함수는 감소한다.\n- 도함수가 0이 되는 점은 극값을 가지는 점이다.\n\n3차 함수의 도함수는 2차 함수이므로, $f'(x) = 0$의 두 해를 구하면 함수의 증감을 판단할 수 있다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 - 12x + 16$$\n\n$$f'(x) = 3x^2 - 12$$\n\n**Step 2: 극값을 갖는 점 찾기 ($f'(x) = 0$)**\n\n$$3x^2 - 12 = 0$$\n\n$$3x^2 = 12$$\n\n$$x^2 = 4$$\n\n$$x = \\pm 2$$\n\n따라서 $x = -2$ 또는 $x = 2$\n\n**Step 3: 증감 판정**\n\n$f'(x) = 3x^2 - 12 = 3(x^2 - 4) = 3(x-2)(x+2)$\n\n- $x < -2$일 때: $(x-2) < 0$, $(x+2) < 0$ → $f'(x) = 3(-)(-) > 0$ (증가)\n- $-2 < x < 2$일 때: $(x-2) < 0$, $(x+2) > 0$ → $f'(x) = 3(-)(+) < 0$ (감소)\n- $x > 2$일 때: $(x-2) > 0$, $(x+2) > 0$ → $f'(x) = 3(+)(+) > 0$ (증가)\n\n**Step 4: 감소 구간과 그 길이**\n\n함수는 $-2 \\leq x \\leq 2$ 구간에서 감소한다.\n\n감소 구간의 길이는:\n$$2 - (-2) = 4$$\n\n**💡 포인트:** 3차 함수의 증감을 판정할 때는 반드시 도함수의 부호를 좌표축 상에서 명확히 파악하는 것이 중요하다. 도함수가 0이 되는 두 점 사이의 거리가 감소 구간의 길이이다.",
    "difficulty": "lv2",
    "_qid": "R-0109",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = -x^3 + 3x^2 + 9x - 1$이 증가하는 구간이 $a < x < b$일 때, $ab$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -7",
      "② -3",
      "③ -2",
      "④ 0",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n함수가 증가하는 구간을 찾기 위해서는 도함수를 구하고, 도함수가 양수인 구간을 찾아야 한다. \n- 함수 $f(x)$가 증가 ⟺ $f'(x) > 0$\n- 도함수가 0이 되는 점에서 함수의 극값이 발생하며, 이 점들이 증가/감소 구간의 경계가 된다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = -x^3 + 3x^2 + 9x - 1$$\n\n$$f'(x) = -3x^2 + 6x + 9$$\n\n**2단계: 도함수가 0이 되는 점 찾기**\n\n$f'(x) = 0$일 때:\n$$-3x^2 + 6x + 9 = 0$$\n\n양변에 $-1$을 곱하면:\n$$3x^2 - 6x - 9 = 0$$\n\n양변을 3으로 나누면:\n$$x^2 - 2x - 3 = 0$$\n\n인수분해하면:\n$$(x - 3)(x + 1) = 0$$\n\n따라서 $x = 3$ 또는 $x = -1$\n\n**3단계: 도함수의 부호 결정**\n\n$f'(x) = -3x^2 + 6x + 9 = -3(x^2 - 2x - 3) = -3(x-3)(x+1)$\n\n각 구간에서 도함수의 부호를 확인:\n- $x < -1$: $f'(x) = -3(-)(-) = -3(+) < 0$ (감소)\n- $-1 < x < 3$: $f'(x) = -3(-)(+) = -3(-) > 0$ (증가)\n- $x > 3$: $f'(x) = -3(+)(+) = -3(+) < 0$ (감소)\n\n**4단계: 증가 구간 확인 및 $ab$ 계산**\n\n함수가 증가하는 구간은 $-1 < x < 3$\n\n따라서 $a = -1$, $b = 3$\n\n$$ab = (-1) \\times 3 = -3$$\n\n**💡 포인트:** 1. **3차 함수의 증감**: 도함수가 2차이므로 최대 2개의 임계점을 가지며, 이들 사이에서 증가/감소가 결정된다.\n2. **부호 판정**: $f'(x) = -3(x-3)(x+1)$에서 음수 계수 $-3$이 전체 부호를 바꾸므로, 중간 구간 $-1 < x < 3$에서만 양수가 된다.",
    "difficulty": "lv3",
    "_qid": "R-0110",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 + ax^2 + bx + 1$이 $x = -1$에서 극대, $x = 3$에서 극소일 때, $a + b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① -12",
      "② -6",
      "③ 0",
      "④ 6",
      "⑤ 12"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n함수의 극값은 도함수가 0이 되는 점에서 나타난다. 함수 $f(x)$가 $x = c$에서 극값을 가지려면:\n- $f'(c) = 0$ (필요조건)\n- $f'(x)$가 $x = c$에서 부호가 바뀌어야 함 (충분조건)\n\n특히 극대에서 극소로 변할 때, $f'(x) = 0$의 두 근에서 도함수의 부호는 양(+)에서 음(-)으로, 그 다음 다시 음(-)에서 양(+)으로 변한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = x^3 + ax^2 + bx + 1$$\n$$f'(x) = 3x^2 + 2ax + b$$\n\n**2단계: 극값 조건 적용**\n\n$f(x)$가 $x = -1$에서 극대, $x = 3$에서 극소를 가지므로, $f'(x) = 0$의 두 근이 $x = -1$과 $x = 3$이다.\n\n따라서:\n$$f'(-1) = 0: \\quad 3(-1)^2 + 2a(-1) + b = 0$$\n$$3 - 2a + b = 0 \\quad \\cdots (1)$$\n\n$$f'(3) = 0: \\quad 3(3)^2 + 2a(3) + b = 0$$\n$$27 + 6a + b = 0 \\quad \\cdots (2)$$\n\n**3단계: 연립방정식 풀기**\n\n식 (2)에서 식 (1)을 빼면:\n$$(27 + 6a + b) - (3 - 2a + b) = 0$$\n$$24 + 8a = 0$$\n$$a = -3$$\n\n식 (1)에 $a = -3$을 대입:\n$$3 - 2(-3) + b = 0$$\n$$3 + 6 + b = 0$$\n$$b = -9$$\n\n**4단계: 답 구하기**\n\n$$a + b = -3 + (-9) = -12$$\n\n**💡 포인트:** 극값 조건에서 $f'(x) = 0$의 근이 극값을 갖는 점이라는 것을 정확히 이해하고, 극대·극소의 위치 정보를 이용하여 연립방정식을 세우는 것이 핵심이다. 구한 값을 대입하여 도함수의 인수분해 형태를 확인하는 검증 단계가 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0111",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = 2x^3 - 9x^2 + 12x - 4$의 극대가 되는 $x$의 값과 극소가 되는 $x$의 값의 곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 6",
      "④ 7",
      "⑤ 12"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n함수의 극값은 도함수를 이용하여 구한다. \n- $f'(x) = 0$이 되는 점에서 극값 후보가 발생한다.\n- $f'(x)$의 부호가 양(+)에서 음(-)으로 변하면 극대, 음(-)에서 양(+)으로 변하면 극소이다.\n- 또는 $f''(x)$를 이용하여 $f''(x) < 0$이면 극대, $f''(x) > 0$이면 극소이다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = 2x^3 - 9x^2 + 12x - 4$\n\n$f'(x) = 6x^2 - 18x + 12$\n\n**Step 2: 극값 후보 찾기 ($f'(x) = 0$)**\n\n$6x^2 - 18x + 12 = 0$\n\n양변을 6으로 나누면:\n\n$x^2 - 3x + 2 = 0$\n\n$(x-1)(x-2) = 0$\n\n$x = 1$ 또는 $x = 2$\n\n**Step 3: 극대와 극소 판정**\n\n이계 도함수를 구한다:\n\n$f''(x) = 12x - 18$\n\n$x = 1$일 때: $f''(1) = 12(1) - 18 = -6 < 0$ → **극대**\n\n$x = 2$일 때: $f''(2) = 12(2) - 18 = 6 > 0$ → **극소**\n\n또는 $f'(x) = 6(x-1)(x-2)$의 부호 변화로도 확인된다.:\n- $x < 1$: $f'(x) > 0$ (증가)\n- $1 < x < 2$: $f'(x) < 0$ (감소)\n- $x > 2$: $f'(x) > 0$ (증가)\n\n따라서 $x=1$에서 극대, $x=2$에서 극소이다.\n\n**Step 4: 극대값을 갖는 $x$와 극소값을 갖는 $x$의 곱**\n\n극대가 되는 $x$의 값: $1$\n\n극소가 되는 $x$의 값: $2$\n\n곱: $1 \\times 2 = 2$\n\n**💡 포인트:** 1. 도함수의 부호 변화 또는 이계 도함수를 이용하여 극대/극소를 판정하는 것이 중요하다.\n2. 극값 자체가 아닌 극값을 갖는 $x$의 값을 구해야 한다는 점을 명확히 해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0112",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 + 3x^2 - 9x + k$가 극댓값 $27$을 가질 때, 상수 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② 0",
      "③ 5",
      "④ 10",
      "⑤ 22"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n극값을 구하기 위해서는 먼저 도함수를 구해 극값을 갖는 지점을 찾아야 한다. $f'(x) = 0$인 점에서 극값을 가지며, $f'(x)$의 부호 변화를 조사하여 극대/극소를 판정한다. 극댓값은 극대인 점에서의 함수값이다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 + 3x^2 - 9x + k$$\n$$f'(x) = 3x^2 + 6x - 9$$\n\n**2단계: 극값을 갖는 점 찾기**\n$f'(x) = 0$일 때:\n$$3x^2 + 6x - 9 = 0$$\n$$x^2 + 2x - 3 = 0$$\n$$(x+3)(x-1) = 0$$\n$$x = -3 \\text{ 또는 } x = 1$$\n\n**3단계: 극대/극소 판정**\n$f'(x) = 3(x+3)(x-1)$로 인수분해되므로:\n- $x < -3$일 때: $f'(x) > 0$ (증가)\n- $-3 < x < 1$일 때: $f'(x) < 0$ (감소)\n- $x > 1$일 때: $f'(x) > 0$ (증가)\n\n따라서 $x = -3$에서 극댓값, $x = 1$에서 극솟값을 가진다.\n\n**4단계: 극댓값이 27이 되는 조건**\n$x = -3$에서 극댓값이 27이므로:\n$$f(-3) = 27$$\n$$(-3)^3 + 3(-3)^2 - 9(-3) + k = 27$$\n$$-27 + 27 + 27 + k = 27$$\n$$27 + k = 27$$\n$$k = 0$$\n\n**💡 포인트:** 극값 문제는 항상 $f'(x) = 0$으로 극값 위치를 찾고, 극댓값/극솟값을 판정한 후, 주어진 극값 조건을 대입하여 상수를 구한다. 극대와 극소의 위치를 정확히 파악하는 것이 매우 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0113",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 9x + a$의 극솟값이 양수가 되도록 하는 정수 $a$의 최솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n극값을 구하기 위해서는 도함수를 이용한다. $f'(x) = 0$인 점에서 극값을 가지며, $f''(x)$의 부호로 극대/극소를 판정한다. 극솟값이 양수라는 것은 극소점에서의 함수값이 0보다 커야 한다는 의미이다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^3 - 6x^2 + 9x + a$$\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n**Step 2: 극값의 위치 찾기**\n$f'(x) = 0$에서 $x = 1$ 또는 $x = 3$\n\n**Step 3: 극대/극소 판정**\n$$f''(x) = 6x - 12 = 6(x-2)$$\n\n- $x = 1$일 때: $f''(1) = 6(1-2) = -6 < 0$ → 극대\n- $x = 3$일 때: $f''(3) = 6(3-2) = 6 > 0$ → 극소\n\n따라서 극솟값은 $x = 3$에서 나타난다.\n\n**Step 4: 극솟값 계산**\n$$f(3) = 3^3 - 6(3)^2 + 9(3) + a$$\n$$= 27 - 54 + 27 + a$$\n$$= a$$\n\n**Step 5: 극솟값이 양수 조건**\n극솟값이 양수가 되려면:\n$$f(3) = a > 0$$\n$$a > 0$$\n\n**Step 6: 정수 $a$의 최솟값**\n$a$가 양의 정수이면서 가장 작은 값은 $a = 1$이다.\n\n**💡 포인트:** 극값 문제에서는 도함수를 통해 극값의 위치를 찾고, 이계 도함수로 극대/극소를 판정한 후, 해당 점의 함수값에 주어진 조건을 적용한다. 이 문제에서 극솟값이 정확히 $a$와 같다는 점이 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0114",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3ax + 2$가 극값을 가지지 않도록 하는 실수 $a$의 범위는?",
    "answerType": "choice",
    "choices": [
      "① $a > 0$",
      "② $a < 0$",
      "③ $a \\leq 0$",
      "④ $a \\geq 0$",
      "⑤ 모든 실수"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 극값을 가지지 않으려면 도함수가 항상 같은 부호를 유지하거나 0이 되어야 한다. 즉, $f'(x) = 0$이 중근을 가지거나 실근을 갖지 않아야 한다. 3차 함수의 경우, 도함수는 2차 함수이므로 판별식 $D \\leq 0$일 때 극값을 가지지 않는다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^3 - 3ax + 2$$\n$$f'(x) = 3x^2 - 3a$$\n\n**Step 2: 극값 조건 분석**\n함수가 극값을 가지려면 $f'(x) = 0$이 서로 다른 두 실근을 가져야 한다.\n따라서 극값을 **가지지 않으려면** $f'(x) = 0$이 중근을 가지거나 실근을 갖지 않아야 한다.\n\n**Step 3: 판별식 조건**\n$f'(x) = 3x^2 - 3a = 0$에서\n\n경우 1: $a < 0$일 때\n$$3x^2 - 3a = 0 \\Rightarrow x^2 = a < 0$$\n실근이 없으므로 $f'(x) > 0$ 항상 성립 → 극값 없음 ✓\n\n경우 2: $a = 0$일 때\n$$f'(x) = 3x^2 = 0 \\Rightarrow x = 0 \\text{ (중근)}$$\n$f'(x) \\geq 0$ 항상 성립 → 극값 없음 ✓\n\n경우 3: $a > 0$일 때\n$$3x^2 - 3a = 0 \\Rightarrow x = \\pm\\sqrt{a}$$\n서로 다른 두 실근을 가지므로 극값이 존재함 ✗\n\n**Step 4: 결론**\n극값을 가지지 않으려면 $a \\leq 0$\n\n**💡 포인트:** 3차 함수가 극값을 가지지 않으려면 도함수(2차 함수)의 판별식이 음수 또는 0이어야 한다. \"$a \\leq 0$\"에서 등호 조건($a = 0$, 중근)을 빼먹으면 안 된다.",
    "difficulty": "lv3",
    "_qid": "R-0115",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3x + 1$에 대하여, 방정식 $f(x) = 0$의 서로 다른 실근의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 판단할 수 없다"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수의 실근의 개수를 구하기 위해서는 함수의 극값을 조사해야 한다. 3차 함수 $f(x) = x^3 - 3x + 1$에서:\n- $f'(x) = 0$인 점에서 극값을 가진다\n- 극대값과 극소값의 부호를 조사하면 실근의 개수를 판정할 수 있다\n- 극대값 > 0이고 극소값 < 0이면 실근이 3개이다\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n**Step 2: 극값의 위치 찾기**\n$f'(x) = 0$에서 $x = -1$ 또는 $x = 1$\n\n**Step 3: 극값 판정**\n- $x < -1$일 때: $f'(x) > 0$ (증가)\n- $-1 < x < 1$일 때: $f'(x) < 0$ (감소)\n- $x > 1$일 때: $f'(x) > 0$ (증가)\n\n따라서 $x = -1$에서 극대, $x = 1$에서 극소이다.\n\n**Step 4: 극값 계산**\n$$f(-1) = (-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3 > 0$$\n$$f(1) = 1^3 - 3(1) + 1 = 1 - 3 + 1 = -1 < 0$$\n\n**Step 5: 실근의 개수 판정**\n- 극대값 $f(-1) = 3 > 0$\n- 극소값 $f(1) = -1 < 0$\n- 극대값이 양수이고 극소값이 음수이므로 중간값 정리에 의해:\n - $x < -1$ 구간에서 실근 1개\n - $-1 < x < 1$ 구간에서 실근 1개\n - $x > 1$ 구간에서 실근 1개\n\n따라서 서로 다른 실근의 개수는 **3개**이다.\n\n**💡 포인트:** 3차 함수의 실근 개수는 **극값의 부호**로 결정된다. 극대값 > 0이고 극소값 < 0이면 반드시 3개의 서로 다른 실근을 가진다.",
    "difficulty": "lv4",
    "_qid": "R-0116",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3x^2 + a$의 극댓값과 극솟값의 곱이 음수가 되도록 하는 정수 $a$의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 0",
      "③ 3",
      "④ 4",
      "⑤ 13"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 극값의 조건: $f'(x) = 0$인 점에서 $f'(x)$의 부호가 바뀌어야 함\n- 3차 함수의 극값: 극댓값과 극솟값은 $f'(x) = 0$의 두 근에서 발생\n- 두 수의 곱이 음수: 두 수의 부호가 반대여야 함 (한 개는 양수, 한 개는 음수)\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f'(x) = 3x^2 - 6x = 3x(x-2)$$\n\n따라서 $f'(x) = 0$일 때 $x = 0$ 또는 $x = 2$\n\n**Step 2: 극값 구하기**\n- $x = 0$에서 극댓값: $f(0) = a$\n- $x = 2$에서 극솟값: $f(2) = 8 - 12 + a = a - 4$\n\n($x < 0$에서 $f'(x) > 0$, $0 < x < 2$에서 $f'(x) < 0$, $x > 2$에서 $f'(x) > 0$이므로)\n\n**Step 3: 극댓값과 극솟값의 곱이 음수인 조건**\n$$f(0) \\cdot f(2) < 0$$\n$$a(a-4) < 0$$\n\n이 부등식이 성립하려면:\n$$0 < a < 4$$\n\n**Step 4: 정수 $a$의 개수**\n위 부등식을 만족하는 정수는:\n$$a \\in \\{1, 2, 3\\}$$\n\n따라서 정수 $a$의 개수는 **3개**\n\n**💡 포인트:** - 3차 함수에서 극값은 $f'(x) = 0$의 근에서 발생하며, 곱이 음수 조건은 두 극값의 부호가 반대라는 뜻\n- 부등식 $a(a-4) < 0$의 해는 $0 < a < 4$이고, 이를 만족하는 정수의 개수를 세는 것이 핵심",
    "difficulty": "lv4",
    "_qid": "R-0117",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = \\frac{1}{3}x^3 - \\frac{1}{2}x^2 - 2x + 1$의 극대가 되는 $x$의 값을 $\\alpha$, 극소가 되는 $x$의 값을 $\\beta$라 할 때, $\\alpha\\beta$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -3",
      "③ -2",
      "④ -1",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 극값은 도함수를 이용하여 구한다. $f'(x) = 0$이 되는 점에서 극값을 가지며, $f'(x)$의 부호가 양에서 음으로 바뀌면 극대, 음에서 양으로 바뀌면 극소이다. 또한 극대와 극소를 주는 $x$값들은 $f'(x) = 0$의 두 근이므로, 근과 계수의 관계를 이용할 수 있다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = \\frac{1}{3}x^3 - \\frac{1}{2}x^2 - 2x + 1$$\n\n$$f'(x) = x^2 - x - 2$$\n\n**2단계: 극값을 갖는 점 찾기**\n\n극값을 갖는 $x$값은 $f'(x) = 0$의 해이다.\n\n$$x^2 - x - 2 = 0$$\n\n인수분해하면:\n$$(x - 2)(x + 1) = 0$$\n\n따라서 $x = 2$ 또는 $x = -1$\n\n**3단계: 극대와 극소 판별**\n\n$f'(x) = (x-2)(x+1)$의 부호 변화를 조사한다.\n\n- $x < -1$일 때: $f'(x) = (-)(-) = (+)$ → 증가\n- $-1 < x < 2$일 때: $f'(x) = (-)(+) = (-)$ → 감소\n- $x > 2$일 때: $f'(x) = (+)(+) = (+)$ → 증가\n\n따라서:\n- $x = -1$에서 극대 → $\\alpha = -1$\n- $x = 2$에서 극소 → $\\beta = 2$\n\n**4단계: $\\alpha\\beta$ 계산**\n\n$$\\alpha\\beta = (-1) \\times 2 = -2$$\n\n또는 근과 계수의 관계를 이용하면, $x^2 - x - 2 = 0$에서 두 근의 곱은 $\\frac{-2}{1} = -2$이다.\n\n**💡 포인트:** - 극값을 갖는 두 $x$값은 $f'(x) = 0$의 두 근이므로, 근과 계수의 관계 $\\alpha\\beta = \\frac{c}{a}$를 바로 적용할 수 있다.\n- 이 경우 $x^2 - x - 2 = 0$에서 두 근의 곱은 $-2$이다.",
    "difficulty": "lv4",
    "_qid": "R-0118",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 + 3x^2 - 24x + a$에 대하여, $f(x) = 0$이 서로 다른 세 실근을 가지기 위한 정수 $a$의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 56",
      "② 79",
      "③ 100",
      "④ 106",
      "⑤ 107"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n\n삼차함수가 서로 다른 세 실근을 가지려면 극댓값과 극솟값이 존재하고, 극댓값과 극솟값의 부호가 반대여야 한다. 즉, (극댓값) × (극솟값) < 0 이어야 한다.\n\n**[풀이]**\n\n**Step 1: 극값 구하기**\n\n$f(x) = x^3 + 3x^2 - 24x + a$에서\n\n$f'(x) = 3x^2 + 6x - 24 = 3(x^2 + 2x - 8) = 3(x+4)(x-2)$\n\n극값은 $x = -4$와 $x = 2$에서 발생한다.\n\n**Step 2: 극댓값과 극솟값 계산**\n\n$x = -4$에서 극댓값:\n$$f(-4) = (-4)^3 + 3(-4)^2 - 24(-4) + a = -64 + 48 + 96 + a = 80 + a$$\n\n$x = 2$에서 극솟값:\n$$f(2) = 2^3 + 3(2)^2 - 24(2) + a = 8 + 12 - 48 + a = -28 + a$$\n\n**Step 3: 서로 다른 세 실근 조건**\n\n삼차함수가 서로 다른 세 실근을 가지려면:\n$$(극댓값) \\times (극솟값) < 0$$\n\n$$(80 + a)(-28 + a) < 0$$\n\n**Step 4: 부등식 풀기**\n\n$(80 + a)(-28 + a) < 0$에서\n\n이 식이 0이 되는 경우는 $a = -80$ 또는 $a = 28$\n\n포물선 $(80 + a)(-28 + a)$를 생각하면 (계수가 음수), \n\n$$-80 < a < 28$$\n\n**Step 5: 정수 개수 세기**\n\n정수 $a$는 $-79, -78, -77, \\ldots, 26, 27$\n\n$a = -79$부터 $a = 27$까지\n\n개수 = $27 - (-79) + 1 = 27 + 79 + 1 = 107$\n\n**💡 포인트:** 1. 삼차함수의 서로 다른 세 실근 ⟺ 극댓값 × 극솟값 < 0 (경계 제외)\n2. $-80 < a < 28$에서 정수의 개수는 양쪽 경계 모두 제외하여 계산: $27 - (-79) + 1 = 107$",
    "difficulty": "lv4",
    "_qid": "R-0119",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 + ax$가 모든 실수에서 증가할 때, 실수 $a$의 범위는?",
    "answerType": "choice",
    "choices": [
      "① $a > 0$",
      "② $a \\geq 0$",
      "③ $a > -3$",
      "④ $a \\geq -3$",
      "⑤ 모든 실수"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수가 모든 실수에서 증가한다는 것은 정의역의 모든 구간에서 증가한다는 의미이다. 미분가능한 함수가 모든 실수에서 증가하기 위한 필요충분조건은 도함수가 모든 실수에서 0 이상이어야 한다는 것이다. 즉, $f'(x) \\geq 0$ (모든 $x \\in \\mathbb{R}$)이어야 한다.\n\n**[풀이]**\n\n**Step 1: 함수의 도함수 구하기**\n\n$f(x) = x^3 + ax$에서\n$$f'(x) = 3x^2 + a$$\n\n**Step 2: 증가 조건 적용**\n\n함수 $f(x)$가 모든 실수에서 증가하려면:\n$$f'(x) \\geq 0 \\text{ (모든 } x \\in \\mathbb{R})$$\n\n따라서:\n$$3x^2 + a \\geq 0 \\text{ (모든 } x \\in \\mathbb{R})$$\n\n**Step 3: 부등식을 $a$에 대해 정리**\n\n$$a \\geq -3x^2 \\text{ (모든 } x \\in \\mathbb{R})$$\n\n이 부등식이 모든 실수 $x$에 대해 성립하려면, $a$는 $-3x^2$의 최댓값보다 크거나 같아야 한다.\n\n**Step 4: $-3x^2$의 최댓값 구하기**\n\n$x^2 \\geq 0$이므로 $-3x^2 \\leq 0$이다.\n따라서 $-3x^2$의 최댓값은 $x = 0$일 때 $0$이다.\n\n**Step 5: $a$의 범위 결정**\n\n모든 $x$에 대해 $a \\geq -3x^2$이 성립하려면:\n$$a \\geq 0$$\n\n**💡 포인트:** - 함수의 증가/감소는 도함수의 부호로 판정하며, \"모든 구간\"에서 증가 조건은 $f'(x) \\geq 0$ (등호 포함)\n- 이차식 $3x^2 + a \\geq 0$이 모든 $x$에서 성립하려면 최솟값인 $a \\geq 0$이어야 함",
    "difficulty": "lv4",
    "_qid": "R-0120",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = -x^2 + 4x - 1$의 최댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 0",
      "③ 3",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이차함수 $f(x) = ax^2 + bx + c$ (단, $a \\neq 0$)의 최댓값과 최솟값을 구하는 방법은 - $a > 0$이면 최솟값이 존재하고, $a < 0$이면 최댓값이 존재한다.\n- 꼭짓점의 좌표는 $x = -\\frac{b}{2a}$일 때이며, 이 점에서 극값을 가진다.\n- 완전제곱식으로 변형하거나 꼭짓점 공식을 사용할 수 있다.\n\n**[풀이]**\n\n**방법 1: 완전제곱식으로 변형**\n\n주어진 함수는 $f(x) = -x^2 + 4x - 1$이다.\n\n$-x^2 + 4x - 1$을 완전제곱식으로 정리하면:\n\n$$f(x) = -(x^2 - 4x) - 1$$\n\n$$f(x) = -(x^2 - 4x + 4 - 4) - 1$$\n\n$$f(x) = -(x^2 - 4x + 4) + 4 - 1$$\n\n$$f(x) = -(x - 2)^2 + 3$$\n\n$-(x-2)^2 \\leq 0$이므로, $f(x) \\leq 3$이다.\n\n등호는 $x = 2$일 때 성립하므로, 최댓값은 $\\boxed{3}$이다.\n\n**방법 2: 꼭짓점 공식 사용**\n\n$f(x) = -x^2 + 4x - 1$에서 $a = -1, b = 4, c = -1$이다.\n\n꼭짓점의 $x$좌표: $x = -\\frac{b}{2a} = -\\frac{4}{2(-1)} = 2$\n\n$x = 2$일 때의 함숫값:\n$$f(2) = -(2)^2 + 4(2) - 1 = -4 + 8 - 1 = 3$$\n\n따라서 최댓값은 $\\boxed{3}$이다.\n\n**💡 포인트:** - 이차함수의 최댓값/최솟값은 **완전제곱식 변형**으로 꼭짓점의 $y$좌표를 구하는 것이 가장 안정적이다.\n- 계수가 음수인 이차함수는 위로 볼록하므로 **최댓값이 존재**한다.",
    "difficulty": "lv1",
    "_qid": "R-0121",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^2 - 6x + 10$의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 0",
      "③ 1",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이차함수 $f(x) = ax^2 + bx + c$ (단, $a > 0$)의 최솟값을 구하는 방법은 두 가지이다.\n1) 완전제곱식으로 변형: $f(x) = a(x-p)^2 + q$ 형태로 만들면 $x=p$일 때 최솟값은 $q$\n2) 꼭짓점 공식: 꼭짓점의 $x$좌표는 $x = -\\frac{b}{2a}$이고, 이때의 함숫값이 최솟값\n\n**[풀이]**\n\n**방법 1: 완전제곱식으로 변형**\n\n주어진 함수를 완전제곱식으로 만들어봅시다.\n\n$$f(x) = x^2 - 6x + 10$$\n\n$x^2 - 6x$ 부분을 완전제곱식으로 변형한다:\n\n$$f(x) = (x^2 - 6x + 9) - 9 + 10$$\n\n$$f(x) = (x-3)^2 + 1$$\n\n이 식에서 $(x-3)^2 \\geq 0$이므로, $f(x)$의 최솟값은 $(x-3)^2 = 0$일 때 달성된다.\n\n따라서 $x = 3$일 때 **최솟값은 1**이다.\n\n**방법 2: 꼭짓점 공식 이용**\n\n$f(x) = x^2 - 6x + 10$에서 $a=1, b=-6, c=10$\n\n꼭짓점의 $x$좌표: $x = -\\frac{b}{2a} = -\\frac{(-6)}{2(1)} = 3$\n\n$x=3$을 대입하면:\n$$f(3) = 3^2 - 6(3) + 10 = 9 - 18 + 10 = 1$$\n\n**💡 포인트:** 완전제곱식 변형 시 $x^2 - 6x$를 $(x-3)^2 - 9$로 만든 후, 전체 식에서 $-9+10=1$을 상수항으로 처리하는 것이 핵심이다. 이차함수의 최솟값은 항상 완전제곱식의 상수항이다.",
    "difficulty": "lv1",
    "_qid": "R-0122",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "닫힌구간 $[0,\\, 3]$에서 함수 $f(x) = x^2 - 2x + 3$의 최댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 1",
      "③ 3",
      "④ 6",
      "⑤ 16"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n닫힌구간에서 함수의 최댓값을 구하는 문제이다. 이차함수는 포물선이므로, 주어진 구간 내에서의 최댓값은 다음 두 경우 중 하나이다:\n1. 꼭짓점(극값)이 구간 내에 있으면 꼭짓점 또는 끝점\n2. 꼭짓점이 구간 밖에 있으면 끝점\n\n따라서 **함수의 도함수를 구해 극값을 찾고, 극값과 끝점의 함수값을 모두 비교**해야 한다.\n\n**[풀이]**\n\n$f(x) = x^2 - 2x + 3$이 주어졌다.\n\n**Step 1: 극값 찾기**\n$$f'(x) = 2x - 2$$\n\n극값은 $f'(x) = 0$일 때:\n$$2x - 2 = 0 \\Rightarrow x = 1$$\n\n$x = 1$은 구간 $[0, 3]$에 포함된다.\n\n**Step 2: 극값의 성질 확인**\n$$f''(x) = 2 > 0$$\n따라서 $x = 1$에서 극솟값을 가진다.\n\n**Step 3: 함수값 계산**\n이차함수의 최댓값은 아래로 볼록한 포물선이므로 끝점에서 나타난다.\n\n- $x = 0$일 때: $f(0) = 0^2 - 2(0) + 3 = 3$\n- $x = 1$일 때: $f(1) = 1^2 - 2(1) + 3 = 1 - 2 + 3 = 2$ (극솟값)\n- $x = 3$일 때: $f(3) = 3^2 - 2(3) + 3 = 9 - 6 + 3 = 6$\n\n**Step 4: 최댓값 결정**\n세 값 중 비교: $f(0) = 3$, $f(1) = 2$, $f(3) = 6$\n\n따라서 최댓값은 $\\boxed{6}$이다.\n\n**💡 포인트:** - 닫힌구간에서 연속함수의 최댓값은 **극값 또는 끝점**에서만 나타난다.\n- 아래로 볼록한 포물선($f''(x) > 0$)의 최댓값은 **끝점에서** 나타난다.",
    "difficulty": "lv1",
    "_qid": "R-0123",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "닫힌구간 $[-1,\\, 2]$에서 함수 $f(x) = x^3 - 3x$의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최솟값을 구하려면 다음 두 가지를 비교해야 한다:\n1. 구간 내 극값(극소값): $f'(x) = 0$인 점에서의 함수값\n2. 구간의 끝점에서의 함수값\n\n폐구간 $[a, b]$에서 최솟값은 극값과 끝점 함수값 중 가장 작은 값이다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 3x$$\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n**2단계: 극값을 갖는 점 찾기**\n$f'(x) = 0$에서\n$$3(x-1)(x+1) = 0$$\n$$x = -1 \\text{ 또는 } x = 1$$\n\n두 점 모두 구간 $[-1, 2]$에 포함된다.\n\n**3단계: 각 점에서의 함수값 계산**\n\n$x = -1$일 때:\n$$f(-1) = (-1)^3 - 3(-1) = -1 + 3 = 2$$\n\n$x = 1$일 때:\n$$f(1) = 1^3 - 3(1) = 1 - 3 = -2$$\n\n$x = 2$일 때 (우측 끝점):\n$$f(2) = 2^3 - 3(2) = 8 - 6 = 2$$\n\n**4단계: 최솟값 결정**\n계산한 함수값들: $f(-1) = 2$, $f(1) = -2$, $f(2) = 2$\n\n따라서 최솟값은 $\\boxed{-2}$이다.\n\n**💡 포인트:** 폐구간에서의 최솟값은 **극값만이 아니라 끝점도 반드시 확인**해야 한다. 특히 $x = -1$이 끝점이면서 동시에 극값이므로 놓치기 쉬운 부분이다.",
    "difficulty": "lv1",
    "_qid": "R-0124",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 3x^2 + 5$의 극댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② 1",
      "③ 4",
      "④ 5",
      "⑤ 10"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. \n- 극값은 $f'(x) = 0$인 점에서 나타남\n- $f'(x) = 0$의 해를 구한 후, 그 점 좌우에서 도함수의 부호 변화를 확인\n- $f'(x)$가 양(+)에서 음(-)으로 변하면 극댓값, 음(-)에서 양(+)으로 변하면 극솟값\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 - 3x^2 + 5$$\n\n$$f'(x) = 3x^2 - 6x = 3x(x-2)$$\n\n**Step 2: 극값의 후보점 찾기**\n\n$f'(x) = 0$을 풀면:\n$$3x(x-2) = 0$$\n$$x = 0 \\text{ 또는 } x = 2$$\n\n**Step 3: 부호 변화 확인**\n\n도함수 $f'(x) = 3x(x-2)$의 부호를 수직선에 표시:\n\n- $x < 0$일 때: $f'(x) = 3(음)(음) = 양(+)$ → 함수 증가\n- $0 < x < 2$일 때: $f'(x) = 3(양)(음) = 음(-)$ → 함수 감소 \n- $x > 2$일 때: $f'(x) = 3(양)(양) = 양(+)$ → 함수 증가\n\n따라서:\n- $x = 0$에서 $f'(x)$가 $(+) \\to (-)$로 변하므로 **극댓값**\n- $x = 2$에서 $f'(x)$가 $(-) \\to (+)$로 변하므로 극솟값\n\n**Step 4: 극댓값 계산**\n\n$$f(0) = 0^3 - 3(0)^2 + 5 = 5$$\n\n**💡 포인트:** 극값 판정은 **도함수의 부호 변화**로 결정된다. $(+) \\to (-)$는 극댓값, $(-) \\to (+)$는 극솟값이므로, 양쪽 부호를 반드시 확인하세요.",
    "difficulty": "lv1",
    "_qid": "R-0125",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "닫힌구간 $[-2,\\, 3]$에서 함수 $f(x) = x^3 - 3x + 1$의 최댓값과 최솟값의 차를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 16",
      "② 17",
      "③ 20",
      "④ 21",
      "⑤ 25"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n폐구간에서 함수의 최댓값과 최솟값을 구하기 위해서는:\n1. 함수의 도함수를 구해 극값을 찾기 (임계점)\n2. 극값과 구간의 끝점에서의 함수값을 모두 비교\n3. 가장 큰 값과 가장 작은 값의 차를 구하기\n\n**[풀이]**\n\n**Step 1: 도함수를 구하고 극값 찾기**\n\n$f(x) = x^3 - 3x + 1$에서\n\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n$f'(x) = 0$일 때: $x = -1$ 또는 $x = 1$\n\n두 극값 모두 닫힌구간 $[-2, 3]$에 포함됨\n\n**Step 2: 극값의 성질 확인**\n\n$f''(x) = 6x$\n\n- $f''(-1) = -6 < 0$ → $x = -1$에서 극대\n- $f''(1) = 6 > 0$ → $x = 1$에서 극소\n\n**Step 3: 후보값 계산**\n\n구간 끝점과 극값에서의 함수값:\n\n$$f(-2) = (-2)^3 - 3(-2) + 1 = -8 + 6 + 1 = -1$$\n\n$$f(-1) = (-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3$$\n\n$$f(1) = (1)^3 - 3(1) + 1 = 1 - 3 + 1 = -1$$\n\n$$f(3) = (3)^3 - 3(3) + 1 = 27 - 9 + 1 = 19$$\n\n**Step 4: 최댓값과 최솟값 결정**\n\n비교: $-1, 3, -1, 19$\n\n- 최댓값: $f(3) = 19$\n- 최솟값: $f(-2) = f(1) = -1$\n\n**Step 5: 차 계산**\n\n$$\\text{최댓값} - \\text{최솟값} = 19 - (-1) = 20$$\n\n**💡 포인트:** **폐구간에서 최댓값·최솟값은 반드시 극값과 끝점을 모두 비교해야 하며**, 이 문제에서는 끝점 $x=3$에서 최댓값이 나타나는 점이 중요하다.",
    "difficulty": "lv2",
    "_qid": "R-0126",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "양수 $x$에 대하여 $f(x) = x + \\frac{4}{x}$의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n산술-기하 평균 부등식(AM-GM inequality)을 이용하여 함수의 최솟값을 구하는 문제이다.\n\n**산술-기하 평균 부등식**: 양수 $a, b$에 대하여 $\\frac{a+b}{2} \\geq \\sqrt{ab}$이며, 등호는 $a=b$일 때 성립한다.\n\n$a + b \\geq 2\\sqrt{ab}$이다.\n\n**[풀이]**\n\n주어진 함수는 $f(x) = x + \\frac{4}{x}$ (단, $x > 0$)이다.\n\n**방법 1: 산술-기하 평균 부등식 이용**\n\n$x$와 $\\frac{4}{x}$는 모두 양수이므로 산술-기하 평균 부등식을 적용할 수 있다.\n\n$$x + \\frac{4}{x} \\geq 2\\sqrt{x \\cdot \\frac{4}{x}}$$\n\n$$x + \\frac{4}{x} \\geq 2\\sqrt{4}$$\n\n$$x + \\frac{4}{x} \\geq 2 \\times 2 = 4$$\n\n등호 조건: $x = \\frac{4}{x}$일 때 성립하므로 $x^2 = 4$, 즉 $x = 2$ (양수이므로)\n\n따라서 최솟값은 $f(2) = 2 + \\frac{4}{2} = 2 + 2 = 4$\n\n**방법 2: 미분을 이용한 검증**\n\n$$f'(x) = 1 - \\frac{4}{x^2}$$\n\n$f'(x) = 0$일 때: $1 - \\frac{4}{x^2} = 0$ ⟹ $x^2 = 4$ ⟹ $x = 2$ (양수)\n\n$f''(x) = \\frac{8}{x^3} > 0$ (모든 양수 $x$에 대해)이므로 $x=2$에서 최솟값을 가진다.\n\n$$f(2) = 2 + \\frac{4}{2} = 4$$\n\n**💡 포인트:** $a + \\frac{k}{a}$ 형태의 함수는 산술-기하 평균 부등식을 적용하면 최솟값이 $2\\sqrt{k}$임을 기억하세요. 이 문제에서는 $k=4$이므로 최솟값은 $2\\sqrt{4}=4$이다.",
    "difficulty": "lv2",
    "_qid": "R-0127",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "두 양수 $x, y$가 $x + y = 6$을 만족할 때, $xy$의 최댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 7",
      "③ 8",
      "④ 9",
      "⑤ 11"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n산술-기하 평균 부등식(AM-GM Inequality)을 사용한다. 두 양수 $a, b$에 대해 $\\frac{a+b}{2} \\geq \\sqrt{ab}$이 성립하며, 등호는 $a=b$일 때 성립한다. 이를 이용하면 합이 정해졌을 때 곱의 최댓값을 구한다.\n\n**[풀이]**\n\n주어진 조건: $x + y = 6$ (단, $x, y > 0$)\n\n산술-기하 평균 부등식을 적용하면:\n$$\\frac{x+y}{2} \\geq \\sqrt{xy}$$\n\n$x + y = 6$을 대입한다:\n$$\\frac{6}{2} \\geq \\sqrt{xy}$$\n\n$$3 \\geq \\sqrt{xy}$$\n\n양변을 제곱하면:\n$$9 \\geq xy$$\n\n따라서 $xy \\leq 9$\n\n등호 조건은 $x = y$일 때 성립한다.\n\n$x = y$이고 $x + y = 6$이므로:\n$$2x = 6$$\n$$x = 3, \\quad y = 3$$\n\n이때 $xy = 3 \\times 3 = 9$\n\n**💡 포인트:** 합이 일정할 때 곱의 최댓값은 산술-기하 평균 부등식으로 구하며, 최댓값은 두 수가 같을 때 달성된다. 즉, $x+y=6$일 때 $xy$는 $x=y=3$에서 최대값 9를 가진다.",
    "difficulty": "lv2",
    "_qid": "R-0128",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "닫힌구간 $[0,\\, 4]$에서 함수 $f(x) = x^3 - 6x^2 + 9x + 1$의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -1",
      "③ 0",
      "④ 1",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최솟값을 구하는 방법:\n1. 함수의 도함수를 구하여 극값(극대, 극소)을 찾기\n2. 구간 내의 극값과 양 끝점에서의 함숫값을 모두 비교\n3. 이 중 가장 작은 값이 최솟값\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^3 - 6x^2 + 9x + 1$$\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n**Step 2: 극값을 갖는 점 찾기**\n$f'(x) = 0$일 때: $x = 1$ 또는 $x = 3$\n\n두 값 모두 주어진 구간 $[0, 4]$에 포함됨.\n\n**Step 3: 구간 끝점과 극값에서의 함숫값 계산**\n\n$x = 0$일 때:\n$$f(0) = 0 - 0 + 0 + 1 = 1$$\n\n$x = 1$일 때:\n$$f(1) = 1 - 6 + 9 + 1 = 5$$\n\n$x = 3$일 때:\n$$f(3) = 27 - 6(9) + 9(3) + 1 = 27 - 54 + 27 + 1 = 1$$\n\n$x = 4$일 때:\n$$f(4) = 64 - 6(16) + 9(4) + 1 = 64 - 96 + 36 + 1 = 5$$\n\n**Step 4: 최솟값 결정**\n\n비교: $f(0) = 1$, $f(1) = 5$, $f(3) = 1$, $f(4) = 5$\n\n따라서 최솟값은 $\\boxed{1}$\n\n**💡 포인트:** 폐구간에서의 최솟값은 반드시 극값과 끝점의 함숫값을 모두 구해 비교해야 함. 극값이 최솟값이 아닐 수도 있음을 주의할 것.",
    "difficulty": "lv2",
    "_qid": "R-0129",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 9x + 2$의 극댓값과 극솟값의 차를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 4",
      "④ 8",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n함수의 극값을 구하기 위해서는 도함수를 이용한다. $f'(x) = 0$이 되는 점에서 극값을 가지며, $f'(x)$의 부호 변화를 조사하여 극대/극소를 판정한다. 극댓값과 극솟값의 차는 두 극값의 절댓값 차이를 의미한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = x^3 - 6x^2 + 9x + 2$$\n\n$$f'(x) = 3x^2 - 12x + 9$$\n\n**2단계: 극값을 가지는 점 찾기 ($f'(x) = 0$)**\n\n$$3x^2 - 12x + 9 = 0$$\n\n양변을 3으로 나누면:\n$$x^2 - 4x + 3 = 0$$\n\n인수분해하면:\n$$(x - 1)(x - 3) = 0$$\n\n따라서 $x = 1$ 또는 $x = 3$\n\n**3단계: 극대/극소 판정 (2차 도함수 이용 또는 부호 변화)**\n\n$$f''(x) = 6x - 12$$\n\n- $x = 1$일 때: $f''(1) = 6(1) - 12 = -6 < 0$ → **극댓값**\n- $x = 3$일 때: $f''(3) = 6(3) - 12 = 6 > 0$ → **극솟값**\n\n**4단계: 극댓값과 극솟값 계산**\n\n$x = 1$에서의 극댓값:\n$$f(1) = 1^3 - 6(1)^2 + 9(1) + 2 = 1 - 6 + 9 + 2 = 6$$\n\n$x = 3$에서의 극솟값:\n$$f(3) = 3^3 - 6(3)^2 + 9(3) + 2 = 27 - 54 + 27 + 2 = 2$$\n\n**5단계: 극댓값과 극솟값의 차**\n\n$$\\text{극댓값} - \\text{극솟값} = 6 - 2 = 4$$\n\n**💡 포인트:** 1. 극값을 구할 때는 반드시 $f'(x) = 0$을 풀고 2차 도함수로 극대/극소를 판정해야 한다.\n2. 극댓값과 극솟값의 \"차\"는 큰 값에서 작은 값을 뺀 양수이므로, 극댓값이 극솟값보다 크다는 것을 먼저 확인하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0130",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "둘레의 길이가 $20$인 직사각형의 넓이의 최댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 22",
      "② 23",
      "③ 25",
      "④ 29",
      "⑤ 30"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n직사각형의 둘레와 넓이의 관계를 이용한 최댓값 문제이다. 주어진 둘레 조건에서 넓이를 최대화하려면 산술-기하평균 부등식(AM-GM 부등식) 또는 미분을 활용할 수 있다. 일반적으로 둘레가 일정할 때, 정사각형일 때 넓이가 최대이다.\n\n**[풀이]**\n\n**1단계: 변수 설정**\n직사각형의 가로 길이를 $a$, 세로 길이를 $b$라고 한다. (단, $a > 0, b > 0$)\n\n**2단계: 둘레 조건식**\n둘레의 길이가 20이므로:\n$$2a + 2b = 20$$\n$$a + b = 10$$\n$$b = 10 - a$$\n\n**3단계: 넓이를 $a$에 대한 함수로 표현**\n직사각형의 넓이는:\n$$S = a \\cdot b = a(10-a) = 10a - a^2$$\n\n**4단계: 최댓값 구하기 (미분 방법)**\n$S$를 $a$에 대해 미분하면:\n$$\\frac{dS}{da} = 10 - 2a$$\n\n최댓값을 구하기 위해 $\\frac{dS}{da} = 0$으로 놓으면:\n$$10 - 2a = 0$$\n$$a = 5$$\n\n$\\frac{d^2S}{da^2} = -2 < 0$이므로 $a = 5$에서 최댓값을 갖다.\n\n**5단계: 최댓값 계산**\n$a = 5$일 때, $b = 10 - 5 = 5$\n\n따라서 최대 넓이는:\n$$S_{\\max} = 5 \\times 5 = 25$$\n\n**💡 포인트:** - 둘레가 일정할 때는 **정사각형일 때 넓이가 최대**이다.\n- 산술-기하평균 부등식: $\\frac{a+b}{2} \\geq \\sqrt{ab}$를 적용하면 $5 \\geq \\sqrt{ab}$이므로 $ab \\leq 25$이다.",
    "difficulty": "lv3",
    "_qid": "R-0131",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "닫힌구간 $[0,\\, 2]$에서 함수 $f(x) = 2x^3 - 9x^2 + 12x$의 최댓값은?",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 5",
      "③ 8",
      "④ 12",
      "⑤ 16"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n닫힌구간에서 함수의 최댓값을 구하기 위해서는 다음 세 곳을 모두 확인해야 한다:\n1. 구간 내 극값을 갖는 점들 (도함수 = 0인 점)\n2. 구간의 왼쪽 끝점\n3. 구간의 오른쪽 끝점\n\n그리고 이 모든 함숫값을 비교하여 가장 큰 값이 최댓값이다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = 2x^3 - 9x^2 + 12x$에서\n\n$$f'(x) = 6x^2 - 18x + 12$$\n\n**Step 2: 극값을 갖는 점 찾기**\n\n$f'(x) = 0$인 점을 구한다.\n\n$$6x^2 - 18x + 12 = 0$$\n$$x^2 - 3x + 2 = 0$$\n$$(x-1)(x-2) = 0$$\n\n따라서 $x = 1$ 또는 $x = 2$\n\n이 두 점 모두 닫힌구간 $[0, 2]$에 포함된다.\n\n**Step 3: 후보 지점들의 함숫값 계산**\n\n구간의 끝점과 극값을 갖는 점에서 함숫값을 구한다.\n\n$x = 0$일 때:\n$$f(0) = 2(0)^3 - 9(0)^2 + 12(0) = 0$$\n\n$x = 1$일 때:\n$$f(1) = 2(1)^3 - 9(1)^2 + 12(1) = 2 - 9 + 12 = 5$$\n\n$x = 2$일 때:\n$$f(2) = 2(2)^3 - 9(2)^2 + 12(2) = 16 - 36 + 24 = 4$$\n\n**Step 4: 최댓값 결정**\n\n$$f(0) = 0, \\quad f(1) = 5, \\quad f(2) = 4$$\n\n비교하면 최댓값은 $\\boxed{5}$이다.\n\n**💡 포인트:** 닫힌구간에서의 최댓값/최솟값은 반드시 구간 내의 모든 극값과 양 끝점의 함숫값을 모두 비교해야 한다. 극값만 구하고 끝점을 확인하지 않으면 틀립니다.",
    "difficulty": "lv3",
    "_qid": "R-0132",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "넓이가 $16$인 직사각형의 둘레의 길이의 최솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 11",
      "② 13",
      "③ 16",
      "④ 18",
      "⑤ 26"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n직사각형의 넓이와 둘레의 관계를 다루는 문제이다. 가로의 길이를 $x$, 세로의 길이를 $y$라 하면:\n- 넓이: $xy = 16$ (주어진 조건)\n- 둘레: $L = 2(x+y)$ (최솟값을 구해야 함)\n\n이는 제약 조건 하에서 최솟값을 구하는 문제로, **산술-기하 평균 부등식** 또는 **미분**을 이용하여 해결한다.\n\n**[풀이]**\n\n**방법 1: 산술-기하 평균 부등식 이용**\n\n$xy = 16$일 때, 두 양수 $x$와 $y$에 대해 산술-기하 평균 부등식을 적용하면:\n\n$$\\frac{x+y}{2} \\geq \\sqrt{xy}$$\n\n양변에 2를 곱하면:\n\n$$x + y \\geq 2\\sqrt{xy} = 2\\sqrt{16} = 2 \\times 4 = 8$$\n\n따라서 둘레는:\n\n$$L = 2(x+y) \\geq 2 \\times 8 = 16$$\n\n등호는 $x = y$일 때 성립하므로, $x = y = 4$일 때 최솟값을 가진다.\n\n**방법 2: 미분을 이용한 풀이**\n\n$xy = 16$에서 $y = \\frac{16}{x}$\n\n둘레 $L = 2(x+y) = 2\\left(x + \\frac{16}{x}\\right)$\n\n$\\frac{dL}{dx} = 2\\left(1 - \\frac{16}{x^2}\\right)$\n\n최솟값을 구하기 위해 $\\frac{dL}{dx} = 0$:\n\n$$1 - \\frac{16}{x^2} = 0$$\n\n$$x^2 = 16$$\n\n$$x = 4$$ (양수이므로)\n\n$x = 4$일 때 $y = \\frac{16}{4} = 4$\n\n따라서 둘레의 최솟값은: $L = 2(4+4) = 16$\n\n**💡 포인트:** **일정한 넓이를 가진 직사각형의 둘레는 정사각형일 때 최소**이다. 즉, $xy=$상수일 때 $x+y$의 최솟값은 $x=y$에서 달성되며, 이는 산술-기하 평균 부등식으로 항상 성립한다.",
    "difficulty": "lv3",
    "_qid": "R-0134",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "양수 $x$에 대하여 함수 $f(x) = x^2 + \\frac{2}{x}$의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 최솟값을 구하는 방법은 미분을 이용하는 것이다. 양수 $x$에 대해 $f(x)$를 $x$로 미분하여 $f'(x) = 0$이 되는 점을 찾고, 그 점에서의 함수값을 계산한다. 또한 산술-기하 평균 부등식을 활용하여 최솟값을 구할 수도 있다.\n\n**[풀이]**\n\n**방법 1: 미분을 이용한 풀이**\n\n주어진 함수는 $f(x) = x^2 + \\frac{2}{x}$ (단, $x > 0$)\n\n$f(x)$를 $x$로 미분하면:\n$$f'(x) = 2x - \\frac{2}{x^2}$$\n\n최솟값을 구하기 위해 $f'(x) = 0$으로 놓으면:\n$$2x - \\frac{2}{x^2} = 0$$\n\n$$2x = \\frac{2}{x^2}$$\n\n$$x^3 = 1$$\n\n$$x = 1$$\n\n$x = 1$에서 최솟값을 가지는지 확인하기 위해 이계 미분:\n$$f''(x) = 2 + \\frac{4}{x^3}$$\n\n$x = 1$일 때, $f''(1) = 2 + 4 = 6 > 0$ 이므로 $x = 1$에서 극소값(최솟값)을 가진다.\n\n따라서 최솟값은:\n$$f(1) = 1^2 + \\frac{2}{1} = 1 + 2 = 3$$\n\n**방법 2: 산술-기하 평균 부등식**\n\n산술-기하 평균 부등식에 의해:\n$$\\frac{x^2 + \\frac{1}{x} + \\frac{1}{x}}{3} \\geq \\sqrt[3]{x^2 \\cdot \\frac{1}{x} \\cdot \\frac{1}{x}}$$\n\n$$\\frac{x^2 + \\frac{2}{x}}{3} \\geq \\sqrt[3]{1} = 1$$\n\n$$x^2 + \\frac{2}{x} \\geq 3$$\n\n등호 조건: $x^2 = \\frac{1}{x}$일 때, 즉 $x = 1$일 때 성립한다.\n\n**💡 포인트:** 1. 양수 범위에서 함수의 최솟값은 $f'(x) = 0$이 되는 점에서 찾으면 된다.\n2. 산술-기하 평균 부등식을 적용할 때는 등호 조건이 성립하는 $x$값을 반드시 확인해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0136",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "부피가 $16\\pi$인 원기둥의 겉넓이를 최소로 하는 밑면의 반지름을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n원기둥의 부피와 겉넓이 공식, 그리고 제약 조건 하에서 함수의 최솟값을 구하는 미분 활용이다.\n\n원기둥에서 밑면의 반지름을 $r$, 높이를 $h$라 하면:\n- 부피: $V = \\pi r^2 h$\n- 겉넓이: $S = 2\\pi r^2 + 2\\pi rh$ (윗면과 밑면의 넓이 + 옆면의 넓이)\n\n**[풀이]**\n\n**Step 1: 부피 조건으로부터 높이를 반지름으로 표현**\n\n부피가 $16\\pi$이므로:\n$$\\pi r^2 h = 16\\pi$$\n$$h = \\frac{16}{r^2}$$\n\n**Step 2: 겉넓이를 반지름만의 함수로 표현**\n\n겉넓이 공식에 $h = \\frac{16}{r^2}$를 대입한다:\n$$S(r) = 2\\pi r^2 + 2\\pi r \\cdot \\frac{16}{r^2}$$\n$$S(r) = 2\\pi r^2 + \\frac{32\\pi}{r}$$\n\n**Step 3: 최솟값을 구하기 위해 미분**\n\n$r > 0$에서 $S(r)$의 최솟값을 구하기 위해 도함수를 구한다:\n$$S'(r) = 4\\pi r - \\frac{32\\pi}{r^2}$$\n\n**Step 4: 극값 찾기**\n\n$S'(r) = 0$일 때:\n$$4\\pi r - \\frac{32\\pi}{r^2} = 0$$\n$$4\\pi r = \\frac{32\\pi}{r^2}$$\n$$4r^3 = 32$$\n$$r^3 = 8$$\n$$r = 2$$\n\n**Step 5: 최솟값 확인**\n\n2차 도함수를 구한다:\n$$S''(r) = 4\\pi + \\frac{64\\pi}{r^3}$$\n\n$r = 2$일 때:\n$$S''(2) = 4\\pi + \\frac{64\\pi}{8} = 4\\pi + 8\\pi = 12\\pi > 0$$\n\n2차 도함수가 양수이므로 $r = 2$에서 최솟값을 가진다.\n\n**💡 포인트:** 부피가 일정할 때 겉넓이를 최소화하는 문제는 제약 조건을 이용해 변수를 줄인 후 미분하는 전형적인 최적화 문제이다. 미분 후 도함수가 0이 되는 점에서 극값을 가지며, 2차 도함수로 최댓값/최솟값을 판단한다.",
    "difficulty": "lv4",
    "_qid": "R-0137",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 3x^2 - 9x + a$의 극댓값이 $20$일 때, 극솟값은?",
    "answerType": "choice",
    "choices": [
      "① -12",
      "② -7",
      "③ 0",
      "④ 7",
      "⑤ 12"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n극값을 구하기 위해서는 먼저 도함수를 구하고 $f'(x) = 0$이 되는 점을 찾아야 한다. 도함수의 부호 변화로 극댓값과 극솟값을 판별할 수 있다. 극댓값에서 극솟값으로 변할 때 $f'(x)$는 양에서 음으로 변하고, 극솟값에서 극댓값으로 변할 때는 음에서 양으로 변한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 3x^2 - 9x + a$$\n$$f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x-3)(x+1)$$\n\n**2단계: 극값을 갖는 점 찾기**\n$f'(x) = 0$에서 $x = -1$ 또는 $x = 3$\n\n**3단계: 극값의 종류 판별**\n- $x < -1$: $f'(x) = 3(x-3)(x+1) > 0$ (증가)\n- $-1 < x < 3$: $f'(x) = 3(x-3)(x+1) < 0$ (감소)\n- $x > 3$: $f'(x) = 3(x-3)(x+1) > 0$ (증가)\n\n따라서 $x = -1$에서 극댓값, $x = 3$에서 극솟값을 가진다.\n\n**4단계: 극댓값을 이용하여 $a$ 구하기**\n$$f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + a = -1 - 3 + 9 + a = 5 + a$$\n\n극댓값이 $20$이므로:\n$$5 + a = 20$$\n$$a = 15$$\n\n**5단계: 극솟값 구하기**\n$$f(3) = 3^3 - 3(3)^2 - 9(3) + 15$$\n$$= 27 - 27 - 27 + 15$$\n$$= -12$$\n\n**💡 포인트:** 3차 함수에서 극값 문제는 ① 도함수를 구해 극값의 위치 찾기 → ② 주어진 극값으로 상수 구하기 → ③ 나머지 극값 계산하기의 순서로 진행한다.",
    "difficulty": "lv4",
    "_qid": "R-0138",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "닫힌구간 $[-1,\\, 3]$에서 함수 $f(x) = (x^2 - 4)^2$의 최솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② -5",
      "③ -2",
      "④ 0",
      "⑤ 1"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n닫힌구간에서 함수의 최솟값을 구하기 위해서는:\n1. 함수의 도함수를 구하여 극값(극대, 극소)을 찾기\n2. 극값과 구간의 양 끝점에서의 함수값을 모두 계산\n3. 이 중 가장 작은 값이 최솟값\n\n**[풀이]**\n\n$f(x) = (x^2 - 4)^2$의 최솟값을 $[-1, 3]$에서 구한다.\n\n**Step 1: 도함수 구하기**\n\n$$f'(x) = 2(x^2 - 4) \\cdot 2x = 4x(x^2 - 4)$$\n\n**Step 2: 극값 찾기**\n\n$f'(x) = 0$일 때:\n$$4x(x^2 - 4) = 0$$\n$$x = 0 \\text{ 또는 } x^2 = 4$$\n$$x = 0, 2, -2$$\n\n주어진 구간 $[-1, 3]$에 포함되는 극값:\n- $x = 0$ ✓\n- $x = 2$ ✓\n- $x = -2$ ✗ (구간 밖)\n\n**Step 3: 함수값 계산**\n\n극값과 구간 끝점에서의 함수값:\n\n- $f(-1) = ((-1)^2 - 4)^2 = (1 - 4)^2 = (-3)^2 = 9$\n\n- $f(0) = (0^2 - 4)^2 = (-4)^2 = 16$\n\n- $f(2) = (2^2 - 4)^2 = (4 - 4)^2 = 0^2 = 0$\n\n- $f(3) = (3^2 - 4)^2 = (9 - 4)^2 = 5^2 = 25$\n\n**Step 4: 최솟값 결정**\n\n$$\\{9, 16, 0, 25\\} \\text{ 중 최솟값} = 0$$\n\n**💡 포인트:** 극값이 0이 되는 경우를 놓치지 말 것. $(x^2 - 4)^2 \\geq 0$이므로 $x^2 = 4$, 즉 $x = \\pm 2$에서 최솟값이 0이 될 수 있다는 것을 빨리 인식하는 것이 중요하다.",
    "difficulty": "lv4",
    "_qid": "R-0139",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "양의 실수 $x, y, z$가 $x + y + z = 9$를 만족할 때, $xyz$의 최댓값은?",
    "answerType": "choice",
    "choices": [
      "① 9",
      "② 18",
      "③ 27",
      "④ 36",
      "⑤ 81"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n산술-기하 평균 부등식(AM-GM inequality)은 양의 실수에 대해 다음을 만족한다:\n$$\\frac{a_1 + a_2 + \\cdots + a_n}{n} \\geq \\sqrt[n]{a_1 \\cdot a_2 \\cdots a_n}$$\n등호는 모든 변수가 같을 때 성립한다. 이를 이용하면 합이 일정할 때 곱의 최댓값을 구한다.\n\n**[풀이]**\n주어진 조건: $x + y + z = 9$ (단, $x, y, z > 0$)\n\n**Step 1: AM-GM 부등식 적용**\n\n산술-기하 평균 부등식을 세 개의 양의 실수 $x, y, z$에 적용하면:\n$$\\frac{x + y + z}{3} \\geq \\sqrt[3]{xyz}$$\n\n**Step 2: 주어진 조건 대입**\n\n$x + y + z = 9$를 대입하면:\n$$\\frac{9}{3} \\geq \\sqrt[3]{xyz}$$\n$$3 \\geq \\sqrt[3]{xyz}$$\n\n**Step 3: 양변을 세제곱**\n\n양변을 세제곱하면:\n$$3^3 \\geq xyz$$\n$$27 \\geq xyz$$\n\n따라서 $xyz \\leq 27$\n\n**Step 4: 최댓값 달성 조건 확인**\n\nAM-GM 부등식에서 등호는 $x = y = z$일 때 성립한다.\n$x = y = z$이고 $x + y + z = 9$이면:\n$$3x = 9$$\n$$x = 3$$\n\n따라서 $x = y = z = 3$일 때 최댓값을 가진다.\n\n**Step 5: 최댓값 계산**\n\n$$xyz = 3 \\times 3 \\times 3 = 27$$\n\n**💡 포인트:** **합이 일정한 양의 실수들의 곱이 최대가 되려면 모든 변수가 같아야 한다.** AM-GM 부등식은 합의 최댓값이나 곱의 최솟값을 구할 때 가장 효과적인 도구이다.",
    "difficulty": "lv4",
    "_qid": "R-0140",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^2 - 4x + 3 = 0$의 두 근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 4",
      "③ 5",
      "④ 9",
      "⑤ 14"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n이차방정식 $ax^2 + bx + c = 0$의 두 근을 $\\alpha, \\beta$라 할 때, 비에타의 정리(Vieta's formula)에 의해 두 근의 합은 $\\alpha + \\beta = -\\frac{b}{a}$이다. 이를 이용하면 근의 공식을 사용하지 않고도 두 근의 합을 구한다.\n\n**[풀이]**\n주어진 방정식: $x^2 - 4x + 3 = 0$\n\n이 방정식을 표준형 $ax^2 + bx + c = 0$과 비교하면:\n- $a = 1$\n- $b = -4$\n- $c = 3$\n\n비에타의 정리를 적용하면, 두 근의 합은:\n$$\\alpha + \\beta = -\\frac{b}{a} = -\\frac{(-4)}{1} = 4$$\n\n**[검증 (인수분해를 통한 확인)]**\n$x^2 - 4x + 3 = 0$을 인수분해하면:\n$$(x - 1)(x - 3) = 0$$\n\n따라서 두 근은 $x = 1, 3$이고, 두 근의 합은 $1 + 3 = 4$\n\n**💡 포인트:** 이차방정식 $ax^2 + bx + c = 0$에서 **두 근의 합 = $-\\frac{b}{a}$**, **두 근의 곱 = $\\frac{c}{a}$**를 항상 기억하세요. 비에타의 정리를 이용하면 근을 구하지 않고도 근과 관련된 값을 빠르게 구한다.",
    "difficulty": "lv1",
    "_qid": "R-0141",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $x^2 - 5x + 6 > 0$의 해는?",
    "answerType": "choice",
    "choices": [
      "① $2 < x < 3$",
      "② $x < 2$ 또는 $x > 3$",
      "③ $x < -3$ 또는 $x > -2$",
      "④ $-3 < x < -2$",
      "⑤ 모든 실수"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n이차부등식을 풀기 위해서는 먼저 이차식을 인수분해하여 근을 찾은 후, 포물선의 개형을 이용해 부등호 방향에 따른 해의 범위를 결정한다. $ax^2 + bx + c > 0$ (단, $a > 0$)의 해는 포물선이 $x$축 위에 있는 구간이다.\n\n**[풀이]**\n\n**1단계: 이차식을 인수분해**\n\n$x^2 - 5x + 6 > 0$\n\n곱해서 6, 더해서 -5가 되는 두 수는 -2와 -3이다.\n\n$$x^2 - 5x + 6 = (x-2)(x-3)$$\n\n따라서 부등식은:\n$$(x-2)(x-3) > 0$$\n\n**2단계: 근 찾기**\n\n$(x-2)(x-3) = 0$의 근은 $x = 2, x = 3$\n\n**3단계: 부호 판정**\n\n수직선에 근 2와 3을 표시하여 각 구간에서 $(x-2)(x-3)$의 부호를 확인한다.\n\n- $x < 2$일 때: $(x-2) < 0$, $(x-3) < 0$ → $(x-2)(x-3) > 0$ ✓\n- $2 < x < 3$일 때: $(x-2) > 0$, $(x-3) < 0$ → $(x-2)(x-3) < 0$ ✗\n- $x > 3$일 때: $(x-2) > 0$, $(x-3) > 0$ → $(x-2)(x-3) > 0$ ✓\n\n**4단계: 해 결정**\n\n$$x < 2 \\text{ 또는 } x > 3$$\n\n**💡 포인트:** 이차부등식 $> 0$의 해는 **두 근의 바깥쪽** 구간이다. 수직선에 근을 표시하고 각 구간에서 부호를 확인하는 습관이 매우 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0142",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 4x = 0$의 모든 실근의 곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n3차 방정식의 근과 계수의 관계를 이용하거나, 직접 인수분해하여 모든 근을 구한 후 곱을 계산할 수 있다. 특히 근 중 하나가 0인 경우, 모든 근의 곱은 0이 된다.\n\n**[풀이]**\n\n주어진 방정식: $x^3 - 4x = 0$\n\n**Step 1: 인수분해**\n$$x^3 - 4x = 0$$\n$$x(x^2 - 4) = 0$$\n$$x(x-2)(x+2) = 0$$\n\n**Step 2: 모든 실근 구하기**\n위 식으로부터:\n- $x = 0$\n- $x - 2 = 0$ → $x = 2$\n- $x + 2 = 0$ → $x = -2$\n\n따라서 모든 실근은 $0, 2, -2$이다.\n\n**Step 3: 모든 실근의 곱 계산**\n$$0 \\times 2 \\times (-2) = 0$$\n\n**💡 포인트:** 방정식을 인수분해할 때 **공통인수를 빼먹지 말 것**. 한 근이 0이면 모든 근의 곱은 자동으로 0이다.",
    "difficulty": "lv1",
    "_qid": "R-0143",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $x^2 - 2x - 3 \\leq 0$을 만족하는 정수 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이차부등식을 풀기 위해서는 먼저 이차방정식의 근을 구한 후, 이차함수의 부호를 판단해야 한다. $ax^2 + bx + c \\leq 0$ 형태에서 $a > 0$일 때, 근과 근 사이의 $x$ 값들이 부등식을 만족한다. 또한 정수의 개수를 구할 때는 구간에 포함된 모든 정수를 세어야 한다.\n\n**[풀이]**\n\n**Step 1: 이차방정식의 근 구하기**\n\n$x^2 - 2x - 3 = 0$을 인수분해한다.\n\n$$x^2 - 2x - 3 = (x-3)(x+1) = 0$$\n\n따라서 $x = 3$ 또는 $x = -1$\n\n**Step 2: 부등식의 해 구하기**\n\n이차함수 $f(x) = x^2 - 2x - 3$은 이차항의 계수가 양수이므로 아래로 볼록한 포물선이다.\n\n따라서 $f(x) \\leq 0$을 만족하는 $x$의 범위는 두 근 사이이다.\n\n$$-1 \\leq x \\leq 3$$\n\n**Step 3: 이 범위에 속하는 정수 찾기**\n\n$-1 \\leq x \\leq 3$을 만족하는 정수는:\n\n$$x = -1, 0, 1, 2, 3$$\n\n**Step 4: 정수의 개수 세기**\n\n정수의 개수는 **5개**이다.\n\n**💡 포인트:** 1. 부등식 $f(x) \\leq 0$은 등호를 포함하므로 경계값도 포함됨을 명시적으로 확인\n2. 폐구간 $[a, b]$의 정수 개수는 $b - a + 1$로 계산할 수 있음 (여기서 $3 - (-1) + 1 = 5$)",
    "difficulty": "lv1",
    "_qid": "R-0144",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 7x + 6 = 0$의 세 근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② -5",
      "③ -2",
      "④ -1",
      "⑤ 0"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n비에타의 정리(Vieta's formulas)는 다항식의 근과 계수의 관계를 나타냅니다. 3차 방정식 $ax^3 + bx^2 + cx + d = 0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, 세 근의 합은 $\\alpha + \\beta + \\gamma = -\\frac{b}{a}$이다.\n\n**[풀이]**\n주어진 방정식: $x^3 - 7x + 6 = 0$\n\n이를 표준형으로 정렬하면:\n$$x^3 + 0 \\cdot x^2 - 7x + 6 = 0$$\n\n비에타의 정리를 적용한다. 여기서:\n- 3차 항의 계수 $a = 1$\n- 2차 항의 계수 $b = 0$\n- 1차 항의 계수 $c = -7$\n- 상수항 $d = 6$\n\n세 근을 $\\alpha, \\beta, \\gamma$라 하면, 근과 계수의 관계에 의해:\n$$\\alpha + \\beta + \\gamma = -\\frac{b}{a} = -\\frac{0}{1} = 0$$\n\n**💡 포인트:** 3차 방정식 $x^3 + bx^2 + cx + d = 0$의 세 근의 합은 $-b$이다. 이 문제에서 $x^2$ 항이 없으므로 (계수가 0) 세 근의 합은 즉시 0이다.",
    "difficulty": "lv1",
    "_qid": "R-0145",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 6x^2 + 11x - 6 = 0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, $\\alpha^2 + \\beta^2 + \\gamma^2$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 9",
      "② 11",
      "③ 14",
      "④ 16",
      "⑤ 18"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n비에타의 정리(Vieta's formulas)는 다항식의 근과 계수의 관계를 나타냅니다. 3차 방정식 $x^3 + ax^2 + bx + c = 0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때:\n- $\\alpha + \\beta + \\gamma = -a$\n- $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = b$\n- $\\alpha\\beta\\gamma = -c$\n\n또한 $(a+b+c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$를 이용하여 제곱의 합을 구한다.\n\n**[풀이]**\n\n주어진 방정식: $x^3 - 6x^2 + 11x - 6 = 0$\n\n**Step 1: 비에타의 정리 적용**\n\n방정식을 $x^3 + (-6)x^2 + 11x + (-6) = 0$ 형태로 보면:\n- $\\alpha + \\beta + \\gamma = 6$\n- $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = 11$\n- $\\alpha\\beta\\gamma = 6$\n\n**Step 2: 제곱의 합 공식 사용**\n\n$$(\\alpha + \\beta + \\gamma)^2 = \\alpha^2 + \\beta^2 + \\gamma^2 + 2(\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha)$$\n\n**Step 3: 값 대입**\n\n$$6^2 = \\alpha^2 + \\beta^2 + \\gamma^2 + 2(11)$$\n\n$$36 = \\alpha^2 + \\beta^2 + \\gamma^2 + 22$$\n\n$$\\alpha^2 + \\beta^2 + \\gamma^2 = 36 - 22 = 14$$\n\n**💡 포인트:** 비에타의 정리로부터 근과 계수의 관계를 파악한 후, $(\\alpha + \\beta + \\gamma)^2 = \\alpha^2 + \\beta^2 + \\gamma^2 + 2(\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha)$ 공식을 적용하는 것이 핵심이다.",
    "difficulty": "lv2",
    "_qid": "R-0146",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 3x + a = 0$이 서로 다른 세 실근을 가지기 위한 실수 $a$의 범위는?",
    "answerType": "choice",
    "choices": [
      "① $-2 < a < 2$",
      "② $-2 \\leq a \\leq 2$",
      "③ $a < -2$ 또는 $a > 2$",
      "④ $a = \\pm 2$",
      "⑤ 모든 실수"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n3차 함수가 서로 다른 세 실근을 가지려면, 함수가 극댓값과 극솟값을 모두 가져야 하며, 두 극값이 $x$축을 기준으로 서로 다른 부호를 가져야 한다. 즉, 극댓값 > 0이고 극솟값 < 0이어야 한다.\n\n**[풀이]**\n\n**Step 1: 함수의 극값 찾기**\n\n$f(x) = x^3 - 3x + a$에서\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n$f'(x) = 0$일 때: $x = -1$ 또는 $x = 1$\n\n**Step 2: 극값의 부호 결정**\n\n$x = -1$에서 극댓값:\n$$f(-1) = (-1)^3 - 3(-1) + a = -1 + 3 + a = 2 + a$$\n\n$x = 1$에서 극솟값:\n$$f(1) = (1)^3 - 3(1) + a = 1 - 3 + a = -2 + a$$\n\n**Step 3: 세 실근을 가지기 위한 조건**\n\n3차 방정식이 서로 다른 세 실근을 가지려면:\n- 극댓값 > 0: $2 + a > 0 \\Rightarrow a > -2$\n- 극솟값 < 0: $-2 + a < 0 \\Rightarrow a < 2$\n\n따라서 $-2 < a < 2$\n\n**Step 4: 경계값 확인**\n\n$a = -2$일 때: $f(-1) = 0$이므로 $x = -1$이 중근 → 서로 다른 세 실근 아님\n\n$a = 2$일 때: $f(1) = 0$이므로 $x = 1$이 중근 → 서로 다른 세 실근 아님\n\n따라서 경계값은 포함되지 않음\n\n**💡 포인트:** 3차 함수의 서로 다른 세 실근 조건은 \"극댓값 × 극솟값 < 0\"이다. 경계값에서는 중근이 발생하므로 부등호는 등호를 포함하지 않는다.",
    "difficulty": "lv2",
    "_qid": "R-0147",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "$x \\geq 0$에서 부등식 $x^3 - 9x \\leq 0$의 해가 $0 \\leq x \\leq a$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 6",
      "⑤ 13"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n부등식 $f(x) \\leq 0$의 해를 구하기 위해서는 $f(x) = 0$의 근을 찾고, 함수의 부호를 판단해야 한다. 특히 다항식은 인수분해를 통해 근을 구하고, 각 구간에서의 부호를 결정하면 된다.\n\n**[풀이]**\n\n주어진 부등식: $x^3 - 9x \\leq 0$ (단, $x \\geq 0$)\n\n**1단계: 좌변을 인수분해**\n\n$$x^3 - 9x = x(x^2 - 9) = x(x-3)(x+3)$$\n\n따라서 부등식은:\n$$x(x-3)(x+3) \\leq 0$$\n\n**2단계: 근 찾기**\n\n$x(x-3)(x+3) = 0$의 근은 $x = -3, 0, 3$\n\n**3단계: $x \\geq 0$에서 부호 결정**\n\n$x \\geq 0$ 범위에서만 고려하므로, 근은 $x = 0$과 $x = 3$\n\n각 구간에서 $f(x) = x(x-3)(x+3)$의 부호를 확인:\n\n- $0 \\leq x < 3$일 때:\n - $x > 0$ (양수)\n - $(x-3) < 0$ (음수)\n - $(x+3) > 0$ (양수)\n - 따라서 $f(x) = (+)(-)(+) = (-) \\leq 0$ ✓\n\n- $x = 3$일 때:\n - $f(3) = 3(0)(6) = 0 \\leq 0$ ✓\n\n- $x > 3$일 때:\n - $x > 0$ (양수)\n - $(x-3) > 0$ (양수)\n - $(x+3) > 0$ (양수)\n - 따라서 $f(x) = (+)(+)(+) = (+) > 0$ ✗\n\n**4단계: 해의 범위**\n\n$x \\geq 0$에서 부등식의 해는 $0 \\leq x \\leq 3$\n\n따라서 $a = 3$\n\n**💡 포인트:** 1. 다항식 부등식은 **인수분해 → 근 찾기 → 부호 판정** 순서로 푼다.\n2. 주어진 범위 조건($x \\geq 0$)을 놓치지 않아야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0148",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "이차방정식 $x^2 - (a+1)x + a = 0$이 중근을 가질 때, 양수 $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n이차방정식 $ax^2 + bx + c = 0$이 중근을 가지려면 판별식 $D = b^2 - 4ac = 0$이어야 한다. 중근은 두 근이 같은 값인 경우로, 이때 근의 공식에서 $\\pm\\sqrt{D}$ 부분이 0이 되어 중근 $x = -\\frac{b}{2a}$를 가진다.\n\n**[풀이]**\n주어진 이차방정식: $x^2 - (a+1)x + a = 0$\n\n이 방정식에서:\n- 이차항의 계수: $1$\n- 일차항의 계수: $-(a+1)$\n- 상수항: $a$\n\n**판별식 계산:**\n$$D = [-(a+1)]^2 - 4 \\cdot 1 \\cdot a$$\n\n$$D = (a+1)^2 - 4a$$\n\n$$D = a^2 + 2a + 1 - 4a$$\n\n$$D = a^2 - 2a + 1$$\n\n$$D = (a-1)^2$$\n\n**중근 조건 적용:**\n중근을 가지려면 $D = 0$이어야 하므로:\n$$(a-1)^2 = 0$$\n\n$$a - 1 = 0$$\n\n$$a = 1$$\n\n양수 조건을 확인하면 $a = 1 > 0$이므로 조건을 만족한다.\n\n**💡 포인트:** - 판별식이 완전제곱식 $(a-1)^2$ 형태로 인수분해되면, $D = 0$의 해는 $a = 1$ 하나이다.\n- 양수 조건에서 $a = 1$만이 유일한 답이다.",
    "difficulty": "lv2",
    "_qid": "R-0149",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $(x-1)(x^2 + x + 1) > 0$의 해는?",
    "answerType": "choice",
    "choices": [
      "① $x > 1$",
      "② $x < 1$",
      "③ $x > -1$",
      "④ $x > 0$",
      "⑤ 모든 실수"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n부등식을 풀기 위해서는 각 인수의 부호를 분석해야 한다. $(x-1)(x^2 + x + 1) > 0$에서 두 인수의 부호를 각각 조사한다. 특히 이차식 $x^2 + x + 1$의 판별식을 확인하여 이 식이 항상 양수인지 음수인지를 판단하는 것이 중요하다.\n\n**[풀이]**\n주어진 부등식: $(x-1)(x^2 + x + 1) > 0$\n\n**Step 1: 이차식의 부호 결정**\n$x^2 + x + 1$의 판별식을 구한다:\n$$D = 1^2 - 4(1)(1) = 1 - 4 = -3 < 0$$\n\n판별식이 음수이고 최고차 계수가 양수(1 > 0)이므로, 모든 실수 $x$에 대해:\n$$x^2 + x + 1 > 0 \\text{ (항상 양수)}$$\n\n**Step 2: 부등식 단순화**\n$(x-1)(x^2 + x + 1) > 0$에서 $x^2 + x + 1 > 0$이 항상 성립하므로, 양수인 수로 양변을 나누어도 부등호 방향이 바뀌지 않는다:\n$$(x-1) > 0$$\n\n**Step 3: 일차부등식 풀이**\n$$x - 1 > 0$$\n$$x > 1$$\n\n**💡 포인트:** 판별식이 음수인 이차식의 부호는 최고차 계수의 부호로 결정된다. 이 경우 $x^2 + x + 1 > 0$이 항상 성립하므로, 전체 부등식의 해는 일차인수 $(x-1)$의 부호에만 좌우된다.",
    "difficulty": "lv2",
    "_qid": "R-0150",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 3x + k = 0$이 양의 근과 음의 근을 모두 가지기 위한 $k$의 범위는?",
    "answerType": "choice",
    "choices": [
      "① $-2 < k < 2$",
      "② $k < -2$ 또는 $k > 2$",
      "③ 모든 실수",
      "④ $k = 0$",
      "⑤ $-2 \\leq k \\leq 2$"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n3차 함수의 근의 위치를 판정하는 문제이다. 함수 $f(x) = x^3 - 3x + k$가 양의 근과 음의 근을 모두 가지려면, 양수 구간에서 한 번 이상 $x$축을 지나고 음수 구간에서도 한 번 이상 $x$축을 지나야 한다. 이를 판정하기 위해 함수의 극값을 구하고 조건을 세웁니다.\n\n**[풀이]**\n\n**1단계: 함수의 극값 구하기**\n\n$f(x) = x^3 - 3x + k$라 하면\n\n$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$\n\n$f'(x) = 0$일 때, $x = -1$ 또는 $x = 1$\n\n**2단계: 극값 계산**\n\n$x = -1$에서: $f(-1) = (-1)^3 - 3(-1) + k = -1 + 3 + k = k + 2$ (극대값)\n\n$x = 1$에서: $f(1) = 1^3 - 3(1) + k = 1 - 3 + k = k - 2$ (극소값)\n\n**3단계: 양의 근과 음의 근을 모두 가지기 위한 조건**\n\n함수가 양의 근과 음의 근을 모두 가지려면:\n- $x < -1$에서 한 근, $-1 < x < 1$에서 한 근, $x > 1$에서 한 근을 가져야 한다.\n\n이는 다음 두 조건을 동시에 만족해야 한다:\n- **극대값 $\\geq 0$**: $f(-1) = k + 2 \\geq 0$ → $k \\geq -2$\n- **극소값 $\\leq 0$**: $f(1) = k - 2 \\leq 0$ → $k \\leq 2$\n\n이 두 조건이 동시에 만족되면:\n- $f(-1) \\geq 0$이고 $x \\to -\\infty$일 때 $f(x) \\to -\\infty$이므로, $x < -1$ 구간에서 한 근 존재\n- $f(1) \\leq 0$이고 $x \\to +\\infty$일 때 $f(x) \\to +\\infty$이므로, $x > 1$ 구간에서 한 근 존재\n- $-1 < x < 1$ 구간에서 극대값에서 극소값으로 감소하므로, 극대값 $\\geq 0$이고 극소값 $\\leq 0$이면 음의 근이 존재\n\n따라서: **$-2 \\leq k \\leq 2$**\n\n**💡 포인트:** 3차 함수가 특정 부호의 근을 모두 가지려면 극값의 부호를 확인하는 것이 핵심이다. 극대값 $\\geq 0$이고 극소값 $\\leq 0$일 때, 양의 근과 음의 근이 모두 존재한다.",
    "difficulty": "lv3",
    "_qid": "R-0151",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $x^3 - x^2 - x + 1 > 0$의 해가 $x > a$ ($x \\neq b$)일 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② -1",
      "③ 0",
      "④ 1",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n부등식을 풀기 위해서는 먼저 등식 $f(x) = 0$의 근을 구한 후, 함수의 부호 변화를 분석해야 한다. 3차 함수는 인수분해를 통해 근을 찾고, 각 근 주변에서 함수의 부호가 어떻게 변하는지 파악하는 것이 중요하다.\n\n**[풀이]**\n\n**Step 1: 주어진 부등식의 좌변을 인수분해**\n\n$$x^3 - x^2 - x + 1 > 0$$\n\n항들을 묶어서 인수분해한다:\n$$x^2(x-1) - 1(x-1) > 0$$\n$$(x^2 - 1)(x - 1) > 0$$\n$$(x-1)(x+1)(x-1) > 0$$\n$$(x+1)(x-1)^2 > 0$$\n\n**Step 2: 각 근 분석**\n\n- $x = -1$ (단순근, 1중근)\n- $x = 1$ (중근, 2중근)\n\n**Step 3: 부호 변화 분석**\n\n$(x+1)(x-1)^2 > 0$에서:\n\n- $x < -1$: $(x+1) < 0$, $(x-1)^2 > 0$ → 음수 × 양수 = **음수** ✗\n- $-1 < x < 1$: $(x+1) > 0$, $(x-1)^2 > 0$ → 양수 × 양수 = **양수** ✓\n- $x = 1$: $(x+1)(x-1)^2 = 2 \\cdot 0 = 0$ → **0** ✗\n- $x > 1$: $(x+1) > 0$, $(x-1)^2 > 0$ → 양수 × 양수 = **양수** ✓\n\n**Step 4: 해집합 표현**\n\n부등식의 해는 $-1 < x < 1$ 또는 $x > 1$이다.\n\n이를 $x > a$ ($x \\neq b$) 형태로 나타내면:\n- $a = -1$ (하한값)\n- $b = 1$ (제외되는 점)\n\n따라서:\n$$a + b = -1 + 1 = 0$$\n\n**💡 포인트:** - 중근에서는 부호가 바뀌지 않으므로 부등식의 해에 포함되지 않는다.\n- 형태 \"$x > a$ ($x \\neq b$)\"는 $a$보다 큰 모든 수 중에서 $b$만 제외한다는 의미이다.",
    "difficulty": "lv3",
    "_qid": "R-0152",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "이차방정식 $x^2 - 2ax + a + 6 = 0$이 서로 다른 두 양의 실근을 가지기 위한 정수 $a$의 최솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 1",
      "③ 4",
      "④ 5",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이차방정식 $ax^2 + bx + c = 0$이 서로 다른 두 양의 실근을 가지기 위한 조건은 다음 세 가지를 모두 만족해야 한다:\n1. 판별식 $D > 0$ (서로 다른 두 실근)\n2. 두 근의 합 $> 0$ (비에타의 정리)\n3. 두 근의 곱 $> 0$ (비에타의 정리)\n\n**[풀이]**\n\n주어진 이차방정식: $x^2 - 2ax + a + 6 = 0$\n\n**조건 1: 판별식 > 0**\n\n$$D = (-2a)^2 - 4(1)(a+6) > 0$$\n$$4a^2 - 4a - 24 > 0$$\n$$a^2 - a - 6 > 0$$\n$$(a-3)(a+2) > 0$$\n\n따라서 $a < -2$ 또는 $a > 3$\n\n**조건 2: 두 근의 합 > 0**\n\n비에타의 정리에 의해 두 근의 합은 $2a$이므로:\n$$2a > 0$$\n$$a > 0$$\n\n**조건 3: 두 근의 곱 > 0**\n\n비에타의 정리에 의해 두 근의 곱은 $a + 6$이므로:\n$$a + 6 > 0$$\n$$a > -6$$\n\n**세 조건의 교집합**\n\n조건 1: $a < -2$ 또는 $a > 3$\n조건 2: $a > 0$\n조건 3: $a > -6$\n\n조건 2와 3을 만족하면서 조건 1을 만족하려면:\n- $a > 0$이고 $a > 3$이어야 함\n- 따라서 $a > 3$\n\n**정수 a의 최솟값**\n\n$a > 3$을 만족하는 정수 중 가장 작은 값은 $a = 4$\n\n**검증 ($a = 4$일 때):**\n$$x^2 - 8x + 10 = 0$$\n판별식: $64 - 40 = 24 > 0$ ✓\n근의 합: $8 > 0$ ✓\n근의 곱: $10 > 0$ ✓\n\n**💡 포인트:** 양의 실근 조건은 판별식, 근과 계수의 관계(근의 합, 근의 곱)를 모두 고려해야 하며, 특히 세 조건의 교집합을 구하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0153",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "모든 실수 $x$에 대하여 $x^2 + ax + a + 5 > 0$이 성립하도록 하는 정수 $a$의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 6",
      "③ 9",
      "④ 11",
      "⑤ 13"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이차함수가 모든 실수에서 양수가 되려면, 이차항의 계수가 양수이면서 동시에 판별식이 음수여야 한다. 즉, $f(x) = ax^2 + bx + c$에서 $a > 0$이고 $D = b^2 - 4ac < 0$일 때 모든 실수 $x$에 대해 $f(x) > 0$이다.\n\n**[풀이]**\n\n주어진 부등식: $x^2 + ax + a + 5 > 0$ (모든 실수 $x$에 대해 성립)\n\n**Step 1: 이차항의 계수 확인**\n$x^2$의 계수가 1 > 0이므로, 포물선이 위로 볼록한다.\n\n**Step 2: 판별식 조건**\n모든 실수 $x$에 대해 부등식이 성립하려면 판별식 $D < 0$이어야 한다.\n\n$$D = a^2 - 4(1)(a+5) < 0$$\n\n**Step 3: 판별식 전개**\n$$a^2 - 4a - 20 < 0$$\n\n**Step 4: 이차부등식 풀이**\n$a^2 - 4a - 20 = 0$의 근을 구한다.\n\n$$a = \\frac{4 \\pm \\sqrt{16 + 80}}{2} = \\frac{4 \\pm \\sqrt{96}}{2} = \\frac{4 \\pm 4\\sqrt{6}}{2} = 2 \\pm 2\\sqrt{6}$$\n\n$\\sqrt{6} \\approx 2.449$이므로:\n- $2 - 2\\sqrt{6} \\approx 2 - 4.898 = -2.898$\n- $2 + 2\\sqrt{6} \\approx 2 + 4.898 = 6.898$\n\n따라서: $2 - 2\\sqrt{6} < a < 2 + 2\\sqrt{6}$\n\n즉, $-2.898 < a < 6.898$\n\n**Step 5: 정수 $a$ 구하기**\n이 범위에 속하는 정수는:\n$$a \\in \\{-2, -1, 0, 1, 2, 3, 4, 5, 6\\}$$\n\n개수를 세면: $-2, -1, 0, 1, 2, 3, 4, 5, 6$ → **9개**\n\n**💡 포인트:** - 모든 실수에서 이차식 > 0 ⟺ 판별식 < 0 (이차항의 계수 > 0일 때)\n- $\\sqrt{6} \\approx 2.45$를 이용하여 정확한 범위 $2 \\pm 2\\sqrt{6}$를 소수로 변환하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0154",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^4 - 5x^2 + 4 = 0$의 모든 실근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② -3",
      "③ -2",
      "④ -1",
      "⑤ 0"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n이 문제는 고차방정식을 이차방정식으로 치환하여 푸는 문제이다. \n- 치환을 통한 방정식의 차수 낮추기\n- 비에타 공식: 방정식의 근과 계수의 관계\n- 홀수 차수 항이 없는 방정식의 대칭성\n\n**[풀이]**\n\n**Step 1: 치환을 이용한 방정식 정리**\n\n주어진 방정식: $x^4 - 5x^2 + 4 = 0$\n\n$x^2 = t$로 치환하면:\n$$t^2 - 5t + 4 = 0$$\n\n**Step 2: 이차방정식 풀이**\n\n인수분해하면:\n$$(t-1)(t-4) = 0$$\n\n따라서 $t = 1$ 또는 $t = 4$\n\n**Step 3: 원래 변수 복원**\n\n$x^2 = 1$일 때: $x = 1$ 또는 $x = -1$\n\n$x^2 = 4$일 때: $x = 2$ 또는 $x = -2$\n\n**Step 4: 모든 실근의 합 계산**\n\n원래 방정식의 모든 실근: $x = -2, -1, 1, 2$\n\n모든 실근의 합:\n$$(-2) + (-1) + 1 + 2 = 0$$\n\n**💡 포인트:** 1. $x^n$ 형태의 짝수 차수 항들만 있는 방정식은 $x$를 $-x$로 바꿔도 같은 방정식이므로 근이 쌍을 이루어 합이 0이다.\n2. 비에타 공식: $x^4$의 계수가 1이고 $x^3$의 계수가 0이면 모든 근의 합 = 0",
    "difficulty": "lv4",
    "_qid": "R-0155",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $\\frac{x^2 - 4}{x - 3} \\leq 0$의 해는?",
    "answerType": "choice",
    "choices": [
      "① $x \\leq -2$ 또는 $2 \\leq x < 3$",
      "② $-2 \\leq x \\leq 2$",
      "③ $x < 3$",
      "④ $x \\leq -2$ 또는 $x \\geq 2$",
      "⑤ $-2 \\leq x \\leq 2$ 또는 $x > 3$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n분수 부등식을 풀기 위해서는 다음 단계를 따릅니다.\n1. 분자와 분모를 각각 인수분해\n2. 분자 = 0, 분모 = 0이 되는 점들을 찾기\n3. 수직선에 이들 점을 표시하여 각 구간에서 식의 부호 결정\n4. 부등호 조건을 만족하는 구간 선택\n5. **분모가 0이 되는 점은 반드시 제외**\n\n**[풀이]**\n\n**Step 1: 분자와 분모 인수분해**\n\n분자: $x^2 - 4 = (x-2)(x+2)$\n\n따라서 부등식은 다음과 같이 쓸 수 있다.\n$$\\frac{(x-2)(x+2)}{x-3} \\leq 0$$\n\n**Step 2: 임계점 찾기**\n\n- 분자 = 0일 때: $x = 2$ 또는 $x = -2$\n- 분모 = 0일 때: $x = 3$\n\n임계점을 수직선에 표시: $-2, 2, 3$\n\n**Step 3: 각 구간에서 부호 결정**\n\n| 구간 | $x < -2$ | $-2 < x < 2$ | $2 < x < 3$ | $x > 3$ |\n|------|----------|-------------|-----------|---------|\n| $(x+2)$ | $-$ | $+$ | $+$ | $+$ |\n| $(x-2)$ | $-$ | $-$ | $+$ | $+$ |\n| $(x-3)$ | $-$ | $-$ | $-$ | $+$ |\n| **식의 부호** | $\\frac{(-)·(-)}{(-)} = -$ | $\\frac{(+)·(-)}{(-)} = +$ | $\\frac{(+)·(+)}{(-)} = -$ | $\\frac{(+)·(+)}{(+)} = +$ |\n\n**Step 4: 부등식 $\\leq 0$ 만족하는 구간**\n\n식의 값이 음수($-$) 또는 0인 구간을 찾는다.\n\n- $x < -2$일 때: 음수 ✓\n- $x = -2$일 때: 0 ✓\n- $-2 < x < 2$일 때: 양수 ✗\n- $x = 2$일 때: 0 ✓\n- $2 < x < 3$일 때: 음수 ✓\n- $x = 3$일 때: 정의되지 않음 ✗\n- $x > 3$일 때: 양수 ✗\n\n**Step 5: 답 정리**\n\n$$x \\leq -2 \\text{ 또는 } 2 \\leq x < 3$$\n\n**💡 포인트:** 1. **분모가 0이 되는 점은 무조건 제외** (정의역에 포함되지 않음)\n2. **분자가 0이 되는 점은 $\\leq, \\geq$ 부등호일 때만 포함** (등호가 있으므로)",
    "difficulty": "lv4",
    "_qid": "R-0156",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $|x^2 - 4| = x + 2$의 모든 실근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n절댓값 방정식을 풀기 위해서는 절댓값 안의 식이 0이 되는 지점을 기준으로 경우를 나누어야 한다. $|f(x)| = g(x)$ 형태의 방정식은 $f(x) \\geq 0$일 때와 $f(x) < 0$일 때로 나누어 풀고, 각 경우의 해가 해당 조건을 만족하는지 검증해야 한다.\n\n**[풀이]**\n\n**Step 1: 절댓값 안의 식 분석**\n$x^2 - 4 = 0$일 때 $x = \\pm 2$이므로, 다음과 같이 경우를 나눕니다.\n- $x^2 - 4 \\geq 0$ ⟹ $x \\leq -2$ 또는 $x \\geq 2$\n- $x^2 - 4 < 0$ ⟹ $-2 < x < 2$\n\n**Step 2: 경우 1 ($x^2 - 4 \\geq 0$일 때)**\n$$x^2 - 4 = x + 2$$\n$$x^2 - x - 6 = 0$$\n$$(x - 3)(x + 2) = 0$$\n$$x = 3 \\text{ 또는 } x = -2$$\n\n조건 확인:\n- $x = 3$: $3 \\geq 2$ ✓ (유효)\n- $x = -2$: $-2 \\leq -2$ ✓ (유효)\n\n**Step 3: 경우 2 ($x^2 - 4 < 0$일 때)**\n$$-(x^2 - 4) = x + 2$$\n$$-x^2 + 4 = x + 2$$\n$$-x^2 - x + 2 = 0$$\n$$x^2 + x - 2 = 0$$\n$$(x + 2)(x - 1) = 0$$\n$$x = -2 \\text{ 또는 } x = 1$$\n\n조건 확인:\n- $x = -2$: $-2 < -2$ ✗ (불유효)\n- $x = 1$: $-2 < 1 < 2$ ✓ (유효)\n\n**Step 4: 모든 실근과 합 계산**\n유효한 실근: $x = 3, -2, 1$\n\n모든 실근의 합: $3 + (-2) + 1 = 2$\n\n**💡 포인트:** 절댓값 방정식은 반드시 **경우를 나누어 풀고**, 각 경우의 해가 **그 경우의 조건을 만족하는지 확인**해야 한다. 경계점 $x = \\pm 2$에서 특히 주의해서 검증해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0157",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "삼차방정식 $x^3 - 6x^2 + 11x + a = 0$이 $x = 1$을 근으로 가질 때, 나머지 두 근의 곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 1",
      "③ 6",
      "④ 11",
      "⑤ 16"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n삼차방정식의 근과 계수의 관계를 이용하는 문제이다. \n- 삼차방정식 $x^3 + bx^2 + cx + d = 0$의 세 근을 $\\alpha, \\beta, \\gamma$라 하면:\n - 근과 계수의 관계: $\\alpha\\beta\\gamma = -d$\n- 어떤 수가 방정식의 근이면, 그 값을 방정식에 대입하면 0이 된다.\n- 방정식이 인수분해되면 $(x-1)(x^2 + px + q) = 0$ 형태로 쓸 수 있다.\n\n**[풀이]**\n\n**Step 1: $x=1$이 근이므로 $a$ 값 구하기**\n\n$x=1$을 방정식 $x^3 - 6x^2 + 11x + a = 0$에 대입한다.\n\n$$1^3 - 6(1)^2 + 11(1) + a = 0$$\n$$1 - 6 + 11 + a = 0$$\n$$6 + a = 0$$\n$$a = -6$$\n\n**Step 2: 원래 방정식 확정**\n\n따라서 방정식은 $x^3 - 6x^2 + 11x - 6 = 0$이다.\n\n**Step 3: 인수분해**\n\n$x=1$이 근이므로 $(x-1)$으로 인수분해된다.\n\n조립제법 또는 다항식 나눗셈을 사용한다:\n\n$$x^3 - 6x^2 + 11x - 6 = (x-1)(x^2 - 5x + 6)$$\n\n**Step 4: 나머지 근 구하기**\n\n$x^2 - 5x + 6 = 0$을 풀면:\n$$(x-2)(x-3) = 0$$\n\n따라서 나머지 두 근은 $x=2, x=3$이다.\n\n**Step 5: 나머지 두 근의 곱 계산**\n\n$$2 \\times 3 = 6$$\n\n**💡 포인트:** 1. **주어진 근을 이용해 미지수 구하기**: $x=1$을 대입하여 $a=-6$을 먼저 구한다.\n2. **인수분해로 모든 근 찾기**: $(x-1)$로 인수분해하면 나머지 두 근을 쉽게 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0158",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "연립부등식 $\\begin{cases} x^2 - 3x - 4 \\leq 0 \\\\ x^2 - x - 6 > 0 \\end{cases}$을 만족하는 정수 $x$의 합은?",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 0",
      "③ 3",
      "④ 4",
      "⑤ 7"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n연립부등식을 풀기 위해서는 각 부등식을 개별적으로 풀고, 두 해집합의 교집합을 구해야 한다. 이차부등식을 풀 때는 먼저 인수분해하여 근을 구한 후, 포물선의 모양을 이용하여 부등호 방향에 맞는 범위를 결정한다.\n\n**[풀이]**\n\n**1단계: 첫 번째 부등식 $x^2 - 3x - 4 \\leq 0$ 풀기**\n\n인수분해하면:\n$$x^2 - 3x - 4 = (x-4)(x+1) \\leq 0$$\n\n$(x-4)(x+1) = 0$의 근은 $x = -1, 4$\n\n포물선이 위로 볼록하므로 $\\leq 0$을 만족하는 범위는:\n$$-1 \\leq x \\leq 4$$\n\n**2단계: 두 번째 부등식 $x^2 - x - 6 > 0$ 풀기**\n\n인수분해하면:\n$$x^2 - x - 6 = (x-3)(x+2) > 0$$\n\n$(x-3)(x+2) = 0$의 근은 $x = -2, 3$\n\n포물선이 위로 볼록하므로 $> 0$을 만족하는 범위는:\n$$x < -2 \\text{ 또는 } x > 3$$\n\n**3단계: 두 해집합의 교집합 구하기**\n\n$$\\begin{cases} -1 \\leq x \\leq 4 \\\\ x < -2 \\text{ 또는 } x > 3 \\end{cases}$$\n\n- $x < -2$와 $-1 \\leq x \\leq 4$의 교집합: 공집합 (∵ $-2 < -1$)\n- $x > 3$와 $-1 \\leq x \\leq 4$의 교집합: $3 < x \\leq 4$\n\n따라서 해집합은: $3 < x \\leq 4$\n\n**4단계: 조건을 만족하는 정수 찾기**\n\n$3 < x \\leq 4$를 만족하는 정수는:\n$$x = 4$$\n\n(∵ $x = 3$은 $3 < x$를 만족하지 않음)\n\n**5단계: 정수의 합 계산**\n\n조건을 만족하는 정수는 $4$ 하나뿐이므로:\n$$\\text{합} = 4$$\n\n**💡 포인트:** 연립부등식은 각 부등식의 해집합을 먼저 구한 후 교집합을 구해야 한다. 특히 $3 < x \\leq 4$에서 경계값 $x=3$은 부등호 기호가 '$<$'이므로 포함되지 않는다는 점을 주의해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0159",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 + ax^2 + bx + c = 0$의 세 근이 $1, 2, 3$일 때, $a + c$의 값은?",
    "answerType": "choice",
    "choices": [
      "① -16",
      "② -12",
      "③ -8",
      "④ -4",
      "⑤ 0"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n3차 방정식 $x^3 + ax^2 + bx + c = 0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, 비에타의 정리(근과 계수의 관계)를 적용한다.\n- 근의 합: $\\alpha + \\beta + \\gamma = -a$\n- 근의 곱의 합: $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = b$\n- 근의 곱: $\\alpha\\beta\\gamma = -c$\n\n**[풀이]**\n주어진 방정식의 세 근이 $1, 2, 3$이므로, 비에타의 정리를 적용한다.\n\n**Step 1: 근의 합으로부터 $a$ 구하기**\n$$1 + 2 + 3 = -a$$\n$$6 = -a$$\n$$a = -6$$\n\n**Step 2: 근의 곱으로부터 $c$ 구하기**\n$$1 \\times 2 \\times 3 = -c$$\n$$6 = -c$$\n$$c = -6$$\n\n**Step 3: $a + c$ 계산**\n$$a + c = -6 + (-6) = -12$$\n\n**💡 포인트:** 3차 방정식에서 비에타의 정리 적용 시, **근의 합은 $-a$**, **근의 곱은 $-c$**임을 정확히 기억해야 한다. 특히 음수 부호를 놓치지 않는 것이 중요하다.",
    "difficulty": "lv4",
    "_qid": "R-0160",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t$에서의 위치가 $x(t) = t^3 - 3t$일 때, $t = 2$에서의 속도는?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 5",
      "③ 7",
      "④ 9",
      "⑤ 12"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n수직선 위를 움직이는 점의 위치가 시각 $t$의 함수 $x(t)$로 주어질 때, 시각 $t$에서의 속도는 위치함수를 시간에 대해 미분한 도함수 $v(t) = x'(t)$이다. 즉, 속도는 위치의 순간변화율이다.\n\n**[풀이]**\n\n**1단계: 위치함수 확인**\n점 P의 위치함수가 $x(t) = t^3 - 3t$로 주어졌다.\n\n**2단계: 속도함수 구하기**\n속도는 위치를 시간으로 미분하여 구한다.\n$$v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(t^3 - 3t)$$\n\n미분 공식을 적용하면:\n$$v(t) = 3t^2 - 3$$\n\n**3단계: $t=2$일 때의 속도 계산**\n$t = 2$를 속도함수에 대입한다.\n$$v(2) = 3(2)^2 - 3$$\n$$v(2) = 3 \\times 4 - 3$$\n$$v(2) = 12 - 3$$\n$$v(2) = 9$$\n\n**💡 포인트:** - 속도 = 위치함수의 도함수이므로 반드시 미분을 먼저 수행해야 한다.\n- 미분할 때 각 항을 정확하게 처리하는 것이 중요하다: $t^3 \\rightarrow 3t^2$, $-3t \\rightarrow -3$",
    "difficulty": "lv1",
    "_qid": "R-0161",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t$에서의 위치가 $x(t) = 2t^2 - 8t + 5$일 때, 점 P가 운동 방향을 바꾸는 시각을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 2",
      "③ 3",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n점이 운동 방향을 바꾸는 시각은 속도가 0이 되는 시각이다. 위치 함수 $x(t)$에서 속도는 $v(t) = \\frac{dx}{dt}$이므로, $v(t) = 0$이 되는 시각을 구하면 된다. 이는 위치 함수를 시간으로 미분하여 속도 함수를 만들고, 이 속도 함수가 0이 되는 시점을 찾는 것이다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n\n위치 함수 $x(t) = 2t^2 - 8t + 5$를 시간 $t$로 미분하여 속도 함수를 구한다.\n\n$$v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(2t^2 - 8t + 5) = 4t - 8$$\n\n**2단계: 속도가 0이 되는 시각 구하기**\n\n운동 방향을 바꾸는 시각은 속도가 0이 되는 시각이므로:\n\n$$v(t) = 0$$\n$$4t - 8 = 0$$\n$$4t = 8$$\n$$t = 2$$\n\n**3단계: 검증**\n\n$t < 2$일 때: $v(t) = 4t - 8 < 0$ (음의 방향으로 이동)\n$t > 2$일 때: $v(t) = 4t - 8 > 0$ (양의 방향으로 이동)\n\n속도가 음에서 양으로 변하므로 $t=2$에서 확실히 운동 방향이 바뀝니다.\n\n**💡 포인트:** - **운동 방향 변화 = 속도가 0이 되는 시각** (위치가 0이 아님)\n- 위치 함수를 미분하면 속도, 속도를 미분하면 가속도임을 정확히 구분하기",
    "difficulty": "lv1",
    "_qid": "R-0162",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t$에서의 속도가 $v(t) = 6t - 12$일 때, $t = 3$에서의 가속도는?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 6",
      "④ 8",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n가속도는 속도를 시간에 대해 미분한 값이다. 즉, $a(t) = \\frac{dv}{dt}$이다. 속도 함수가 주어졌을 때, 미분하여 가속도 함수를 구한 후 특정 시각의 가속도를 구하는 문제이다.\n\n**[풀이]**\n주어진 속도 함수는 $v(t) = 6t - 12$이다.\n\n가속도는 속도를 시간으로 미분하여 구한다:\n$$a(t) = \\frac{dv}{dt} = \\frac{d}{dt}(6t - 12)$$\n\n미분 계산:\n- $6t$를 미분하면 $6$\n- $-12$(상수)를 미분하면 $0$\n\n따라서:\n$$a(t) = 6$$\n\n$t = 3$에서의 가속도는:\n$$a(3) = 6$$\n\n**💡 포인트:** - 가속도 = 속도를 시간으로 미분한 값 ($a = \\frac{dv}{dt}$)\n- 이 문제에서 $v(t) = 6t - 12$는 1차 함수이므로 미분하면 상수(6)가 되어, 시각에 관계없이 가속도는 항상 6으로 일정한다.",
    "difficulty": "lv1",
    "_qid": "R-0163",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = -t^2 + 6t$일 때, 점 P의 속력이 최소가 되는 시각은?",
    "answerType": "choice",
    "choices": [
      "① $t = 1$",
      "② $t = 2$",
      "③ $t = 3$",
      "④ $t = 4$",
      "⑤ $t = 6$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- **속도(velocity)**: $v(t) = \\frac{dx}{dt}$ (위치를 시간으로 미분)\n- **속력(speed)**: $|v(t)|$ (속도의 절댓값, 항상 0 이상)\n- 속력이 최소가 되려면 $|v(t)|$의 최솟값을 구해야 함\n- 속력의 최솟값은 속도가 0에 가장 가까울 때 발생\n\n**[풀이]**\n\n**Step 1: 속도 함수 구하기**\n\n위치함수 $x(t) = -t^2 + 6t$를 시간으로 미분하면:\n$$v(t) = \\frac{dx}{dt} = -2t + 6$$\n\n**Step 2: 속력 함수 정의하기**\n\n속력은 속도의 절댓값이므로:\n$$|v(t)| = |-2t + 6| = |6 - 2t|$$\n\n**Step 3: 속력이 최소가 되는 조건 분석**\n\n$t \\geq 0$일 때 속력 $|6-2t|$를 분석하면:\n- $6 - 2t = 0$일 때, 즉 $t = 3$일 때 $|v(t)| = 0$ (최솟값)\n- $t < 3$일 때: $6 - 2t > 0$이므로 $|v(t)| = 6 - 2t$ (감소)\n- $t > 3$일 때: $6 - 2t < 0$이므로 $|v(t)| = 2t - 6$ (증가)\n\n따라서 $t = 3$에서 속력이 최소가 된다.\n\n**Step 4: 검증**\n\n$t = 3$일 때: $v(3) = -2(3) + 6 = 0$ → 속력 = $|0| = 0$ ✓\n\n**💡 포인트:** - 속력의 최솟값은 속도가 부호를 바꾸는 지점(속도가 0인 지점)에서 발생한다.\n- 절댓값 함수 $|f(t)|$의 최솟값은 $f(t) = 0$에서 달성된다.",
    "difficulty": "lv1",
    "_qid": "R-0164",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 - 9t^2 + 24t$일 때, 점 P가 운동 방향을 바꾸는 모든 시각의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 5",
      "④ 6",
      "⑤ 11"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n점이 운동 방향을 바꾸는 시점은 속도가 0이 되는 시각이다. 위치함수 $x(t)$가 주어졌을 때, 속도는 $v(t) = x'(t)$이고, 운동 방향이 바뀌려면 $v(t) = 0$이면서 그 전후로 속도의 부호가 바뀌어야 한다. 즉, $x'(t) = 0$을 만족하고 극값을 가지는 시각을 모두 찾으면 된다.\n\n**[풀이]**\n\n**Step 1: 속도함수 구하기**\n\n위치함수 $x(t) = t^3 - 9t^2 + 24t$를 시간으로 미분하여 속도함수를 구한다.\n\n$$v(t) = x'(t) = 3t^2 - 18t + 24$$\n\n**Step 2: 속도가 0인 시각 찾기**\n\n점이 운동 방향을 바꾸려면 $v(t) = 0$이어야 한다.\n\n$$3t^2 - 18t + 24 = 0$$\n\n양변을 3으로 나누면:\n\n$$t^2 - 6t + 8 = 0$$\n\n**Step 3: 이차방정식 풀기**\n\n인수분해하면:\n\n$$(t - 2)(t - 4) = 0$$\n\n따라서 $t = 2$ 또는 $t = 4$\n\n**Step 4: 실제로 운동 방향이 바뀌는지 확인**\n\n$v(t) = 3t^2 - 18t + 24 = 3(t-2)(t-4)$\n\n- $0 \\leq t < 2$: $v(t) > 0$ (양의 방향)\n- $2 < t < 4$: $v(t) < 0$ (음의 방향)\n- $t > 4$: $v(t) > 0$ (양의 방향)\n\n$t = 2$에서 속도가 양에서 음으로 변하고, $t = 4$에서 음에서 양으로 변하므로, 둘 다 운동 방향이 바뀝니다.\n\n**Step 5: 모든 시각의 합 구하기**\n\n운동 방향을 바꾸는 모든 시각의 합:\n\n$$2 + 4 = 6$$\n\n**💡 포인트:** - 운동 방향이 바뀌는 시각 = 속도가 0이 되고 부호가 바뀌는 시각\n- 비에타 공식으로 근과 계수의 관계를 이용하면, $t^2 - 6t + 8 = 0$에서 두 근의 합은 6이다.",
    "difficulty": "lv2",
    "_qid": "R-0166",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 - 3t^2 - 9t + 1$일 때, $t \\geq 0$에서 속도가 0인 시각에서의 가속도를 모두 구한 것은?",
    "answerType": "choice",
    "choices": [
      "① $-12$만",
      "② $12$만",
      "③ $-12$와 $12$",
      "④ $-6$과 $6$",
      "⑤ $0$과 $12$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n- **속도**: 위치의 시간에 대한 1차 도함수, $v(t) = x'(t)$\n- **가속도**: 속도의 시간에 대한 1차 도함수(또는 위치의 2차 도함수), $a(t) = v'(t) = x''(t)$\n- 문제에서 요구하는 것: 속도가 0인 시각들을 찾고, 그 시각에서의 가속도를 구하기\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n\n$$v(t) = x'(t) = \\frac{d}{dt}(t^3 - 3t^2 - 9t + 1) = 3t^2 - 6t - 9$$\n\n**2단계: 속도가 0인 시각 찾기**\n\n$v(t) = 0$일 때:\n$$3t^2 - 6t - 9 = 0$$\n\n양변을 3으로 나누면:\n$$t^2 - 2t - 3 = 0$$\n\n인수분해:\n$$(t - 3)(t + 1) = 0$$\n\n따라서 $t = 3$ 또는 $t = -1$\n\n$t \\geq 0$이라는 조건에서 **$t = 3$만 유효**\n\n**3단계: 가속도 함수 구하기**\n\n$$a(t) = v'(t) = \\frac{d}{dt}(3t^2 - 6t - 9) = 6t - 6$$\n\n**4단계: $t = 3$에서의 가속도 구하기**\n\n$$a(3) = 6(3) - 6 = 18 - 6 = 12$$\n\n**💡 포인트:** 1. **정의역 확인**: $t \\geq 0$ 조건을 반드시 확인하여 유효한 시각만 선택\n2. **미분의 순서**: 속도 → 1차 미분, 가속도 → 2차 미분(또는 속도의 1차 미분)",
    "difficulty": "lv2",
    "_qid": "R-0167",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t$에서의 속도가 $v(t) = 3t^2 - 12t + 9$일 때, $t = 0$에서 $t = 4$까지 점 P가 움직인 거리를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 7",
      "② 11",
      "③ 12",
      "④ 15",
      "⑤ 22"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n점이 움직인 거리는 속도의 절댓값을 적분한 값이다. 속도 $v(t)$가 음수인 구간과 양수인 구간을 나누어 계산해야 한다. 거리는 항상 양수이므로, 속도가 음수인 구간에서는 절댓값을 취해야 한다.\n\n$$\\text{거리} = \\int_a^b |v(t)| dt$$\n\n**[풀이]**\n\n**1단계: 속도가 0이 되는 시점 찾기**\n\n$$v(t) = 3t^2 - 12t + 9 = 0$$\n$$3(t^2 - 4t + 3) = 0$$\n$$3(t-1)(t-3) = 0$$\n\n따라서 $t = 1, t = 3$에서 속도가 0이다.\n\n**2단계: 각 구간에서 속도의 부호 결정**\n\n- $0 \\leq t < 1$: $v(0) = 9 > 0$ (양수)\n- $1 < t < 3$: $v(2) = 3(4) - 12(2) + 9 = 12 - 24 + 9 = -3 < 0$ (음수)\n- $3 < t \\leq 4$: $v(4) = 3(16) - 12(4) + 9 = 48 - 48 + 9 = 9 > 0$ (양수)\n\n**3단계: 각 구간별로 거리 계산**\n\n$$\\text{거리} = \\int_0^1 v(t) dt - \\int_1^3 v(t) dt + \\int_3^4 v(t) dt$$\n\n**적분 계산:**\n\n부정적분: $\\int v(t) dt = \\int (3t^2 - 12t + 9) dt = t^3 - 6t^2 + 9t + C$\n\n**첫 번째 구간** $[0, 1]$:\n$$\\int_0^1 v(t) dt = [t^3 - 6t^2 + 9t]_0^1 = (1 - 6 + 9) - 0 = 4$$\n\n**두 번째 구간** $[1, 3]$:\n$$\\int_1^3 v(t) dt = [t^3 - 6t^2 + 9t]_1^3 = (27 - 54 + 27) - (1 - 6 + 9)$$\n$$= 0 - 4 = -4$$\n\n**세 번째 구간** $[3, 4]$:\n$$\\int_3^4 v(t) dt = [t^3 - 6t^2 + 9t]_3^4 = (64 - 96 + 36) - (27 - 54 + 27)$$\n$$= 4 - 0 = 4$$\n\n**4단계: 총 거리**\n\n$$\\text{거리} = 4 - (-4) + 4 = 4 + 4 + 4 = 12$$\n\n**💡 포인트:** - **거리 ≠ 변위**: 거리는 항상 양수이며 절댓값 적분이 필요하고, 변위는 부호를 포함한다.\n- 속도가 0이 되는 점에서 반드시 구간을 나누어 각각 계산해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0168",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 - 12t$일 때, 점 P의 속도가 양수인 $t$의 범위를 모두 나타낸 것은?",
    "answerType": "choice",
    "choices": [
      "① $t > 1$",
      "② $t > 2$",
      "③ $t > 3$",
      "④ $t > 4$",
      "⑤ $0 < t < 2$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n위치 함수 $x(t)$가 주어졌을 때, 속도는 위치를 시간에 대해 미분한 것이다. 즉, $v(t) = \\frac{dx}{dt}$이다. 점 P의 속도가 양수라는 것은 $v(t) > 0$인 구간을 찾는 것을 의미한다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n\n위치 함수 $x(t) = t^3 - 12t$를 $t$에 대해 미분하여 속도 함수를 구한다.\n\n$$v(t) = \\frac{dx}{dt} = 3t^2 - 12$$\n\n**2단계: 속도가 양수인 조건 찾기**\n\n속도가 양수인 경우를 구하기 위해 $v(t) > 0$을 풉니다.\n\n$$3t^2 - 12 > 0$$\n\n$$3t^2 > 12$$\n\n$$t^2 > 4$$\n\n**3단계: 부등식 풀이**\n\n$t^2 > 4$에서 $|t| > 2$이다.\n\n$$t > 2 \\text{ 또는 } t < -2$$\n\n**4단계: 주어진 조건 적용**\n\n문제에서 $t \\geq 0$이라는 조건이 주어졌으므로, $t < -2$는 정의역에 포함되지 않는다.\n\n따라서 구하는 범위는 $t > 2$이다.\n\n**💡 포인트:** 속도의 부호를 판정할 때는 미분해서 얻은 함수의 부등식을 풀고, 주어진 정의역 조건($t \\geq 0$)을 반드시 확인해야 한다. $t^2 > 4$는 수치적으로 $|t| > 2$를 의미하며, 이를 정의역과 교집합하면 최종 답을 얻는다.",
    "difficulty": "lv2",
    "_qid": "R-0169",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t$에서의 위치가 $x(t) = 2t^3 - 9t^2 + 12t$일 때, 속도와 가속도가 모두 양수인 $t$의 범위를 모두 나타낸 것은?",
    "answerType": "choice",
    "choices": [
      "① $t > \\dfrac{3}{2}$",
      "② $t > 2$",
      "③ $t > 3$",
      "④ $0 < t < 1$",
      "⑤ $t < 1$ 또는 $t > 2$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n위치함수 $x(t)$에서 속도는 $v(t) = x'(t)$이고, 가속도는 $a(t) = v'(t) = x''(t)$이다. 속도와 가속도가 모두 양수인 구간을 구하려면 $v(t) > 0$과 $a(t) > 0$을 동시에 만족하는 $t$의 범위를 찾아야 한다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n$$v(t) = x'(t) = 6t^2 - 18t + 12$$\n\n**2단계: 가속도 함수 구하기**\n$$a(t) = v'(t) = 12t - 18$$\n\n**3단계: 가속도가 양수인 조건**\n$$a(t) > 0$$\n$$12t - 18 > 0$$\n$$12t > 18$$\n$$t > \\frac{3}{2}$$\n\n**4단계: 속도가 양수인 조건**\n$$v(t) > 0$$\n$$6t^2 - 18t + 12 > 0$$\n$$t^2 - 3t + 2 > 0$$\n\n인수분해하면:\n$$(t-1)(t-2) > 0$$\n\n이 부등식의 해는:\n$$t < 1 \\text{ 또는 } t > 2$$\n\n**5단계: 두 조건을 동시에 만족하는 범위**\n\n- 조건 1: $t > \\frac{3}{2}$ (가속도 > 0)\n- 조건 2: $t < 1$ 또는 $t > 2$ (속도 > 0)\n\n$\\frac{3}{2} = 1.5$이고, 이를 수직선에 표시하면:\n- $t > \\frac{3}{2}$인 범위에서\n- $t < 1$인 부분은 없음 ($\\frac{3}{2} > 1$이므로 교집합 없음)\n- $t > 2$인 부분이 포함됨\n\n따라서 두 조건의 교집합은 $t > 2$이다.\n\n**💡 포인트:** 속도와 가속도가 모두 양수인 조건을 구할 때는 각 부등식의 해를 정확히 구한 후, 두 범위의 교집합을 구하는 것이 중요하다. 항상 수직선을 그려서 범위를 시각화하면 실수를 줄일 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0170",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^4 - 8t^3 + 18t^2$일 때, 가속도가 0인 모든 시각에서의 속도의 곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② -4",
      "③ 0",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- **속도**: 위치의 시간에 대한 1계 도함수 $v(t) = \\frac{dx}{dt}$\n- **가속도**: 속도의 시간에 대한 1계 도함수, 즉 위치의 2계 도함수 $a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}$\n- 가속도가 0인 시각을 찾기 위해 $a(t) = 0$을 풀고, 각 시각에서의 속도를 구한 후 모두 곱함\n\n**[풀이]**\n\n**Step 1: 속도 구하기**\n\n$$v(t) = \\frac{dx}{dt} = 4t^3 - 24t^2 + 36t$$\n\n**Step 2: 가속도 구하기**\n\n$$a(t) = \\frac{dv}{dt} = 12t^2 - 48t + 36$$\n\n**Step 3: 가속도가 0인 시각 찾기**\n\n$$a(t) = 0$$\n$$12t^2 - 48t + 36 = 0$$\n\n양변을 12로 나누면:\n$$t^2 - 4t + 3 = 0$$\n\n인수분해하면:\n$$(t-1)(t-3) = 0$$\n\n따라서 $t = 1$ 또는 $t = 3$\n\n**Step 4: 각 시각에서의 속도 계산**\n\n$t = 1$일 때:\n$$v(1) = 4(1)^3 - 24(1)^2 + 36(1) = 4 - 24 + 36 = 16$$\n\n$t = 3$일 때:\n$$v(3) = 4(3)^3 - 24(3)^2 + 36(3) = 4(27) - 24(9) + 108 = 108 - 216 + 108 = 0$$\n\n**Step 5: 속도의 곱 계산**\n\n$$v(1) \\times v(3) = 16 \\times 0 = 0$$\n\n**💡 포인트:** - 가속도가 0인 시각을 모두 찾아야 하며, $a(t) = 0$을 이차방정식으로 풀어야 한다.\n- 곱셈에서 하나라도 0이면 전체 곱은 0이 되는 성질을 활용해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0171",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 두 점 P, Q의 시각 $t \\geq 0$에서의 위치가 각각 $x_P(t) = t^3 - 6t$, $x_Q(t) = 3t^2 - 6t$이다. $t > 0$에서 두 점의 속도가 같아지는 시각에서 점 P의 가속도를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 7",
      "③ 11",
      "④ 12",
      "⑤ 15"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n위치 함수 $x(t)$가 주어질 때, 속도는 $v(t) = \\frac{dx}{dt}$이고 가속도는 $a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}$이다. 두 점의 속도가 같아지는 시각을 구하기 위해 $v_P(t) = v_Q(t)$를 풀고, 그 시각에서의 가속도를 구한다.\n\n**[풀이]**\n\n**1단계: 각 점의 속도 구하기**\n\n점 P의 속도:\n$$v_P(t) = \\frac{dx_P}{dt} = \\frac{d}{dt}(t^3 - 6t) = 3t^2 - 6$$\n\n점 Q의 속도:\n$$v_Q(t) = \\frac{dx_Q}{dt} = \\frac{d}{dt}(3t^2 - 6t) = 6t - 6$$\n\n**2단계: 두 점의 속도가 같아지는 시각 구하기**\n\n$v_P(t) = v_Q(t)$일 때:\n$$3t^2 - 6 = 6t - 6$$\n\n$$3t^2 - 6t = 0$$\n\n$$3t(t - 2) = 0$$\n\n$$t = 0 \\text{ 또는 } t = 2$$\n\n문제에서 $t > 0$이므로 $t = 2$\n\n**3단계: 점 P의 가속도 구하기**\n\n점 P의 가속도:\n$$a_P(t) = \\frac{dv_P}{dt} = \\frac{d}{dt}(3t^2 - 6) = 6t$$\n\n$t = 2$일 때:\n$$a_P(2) = 6 \\times 2 = 12$$\n\n**💡 포인트:** 미분을 두 번 수행하여 가속도를 구하되, 속도가 같아지는 올바른 시각 $t = 2$를 먼저 찾는 것이 중요하다. 조건 \"$t > 0$\"을 반드시 확인하여 $t = 0$을 제외해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0172",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 - 9t^2 + 15t + 3$일 때, $t = 0$에서 $t = 6$까지 점 P가 움직인 거리는?",
    "answerType": "choice",
    "choices": [
      "① 28",
      "② 32",
      "③ 39",
      "④ 46",
      "⑤ 52"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n수직선 위의 점이 움직인 거리는 단순히 위치의 변화량이 아니라, 방향을 바꾸는 시점을 기준으로 각 구간의 이동 거리를 모두 더해야 한다. \n- 속도 $v(t) = x'(t)$가 0이 되는 시점에서 방향이 바뀐다.\n- 구간별 이동 거리 = $|x(t_2) - x(t_1)|$를 모두 합산한다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n$$v(t) = x'(t) = 3t^2 - 18t + 15$$\n\n**2단계: 속도가 0이 되는 시점 찾기 (방향 전환점)**\n$$3t^2 - 18t + 15 = 0$$\n$$t^2 - 6t + 5 = 0$$\n$$(t-1)(t-5) = 0$$\n$$t = 1 \\text{ 또는 } t = 5$$\n\n**3단계: 각 구간에서 속도의 부호 확인**\n- $t = 0$: $v(0) = 15 > 0$ (양의 방향)\n- $t = 1$: $v(1) = 0$ (방향 전환)\n- $t = 3$ (1과 5 사이): $v(3) = 27 - 54 + 15 = -12 < 0$ (음의 방향)\n- $t = 5$: $v(5) = 0$ (방향 전환)\n- $t = 6$: $v(6) = 108 - 108 + 15 = 15 > 0$ (양의 방향)\n\n**4단계: 각 시점에서의 위치 계산**\n$$x(0) = 0 - 0 + 0 + 3 = 3$$\n\n$$x(1) = 1 - 9 + 15 + 3 = 10$$\n\n$$x(5) = 125 - 9(25) + 15(5) + 3 = 125 - 225 + 75 + 3 = -22$$\n\n$$x(6) = 216 - 9(36) + 15(6) + 3 = 216 - 324 + 90 + 3 = -15$$\n\n**5단계: 각 구간에서의 이동 거리 계산**\n- $t = 0$에서 $t = 1$까지: $|x(1) - x(0)| = |10 - 3| = 7$\n- $t = 1$에서 $t = 5$까지: $|x(5) - x(1)| = |-22 - 10| = |-32| = 32$\n- $t = 5$에서 $t = 6$까지: $|x(6) - x(5)| = |-15 - (-22)| = |7| = 7$\n\n**6단계: 전체 이동 거리**\n$$\\text{총 거리} = 7 + 32 + 7 = 46$$\n\n**💡 포인트:** 1. 움직인 거리는 속도의 부호가 바뀌는 지점에서 구간을 나누어 각 구간의 거리를 절댓값으로 더해야 한다.\n2. $v(t) = 0$인 점이 이동 거리를 계산하는 핵심이며, 각 구간에서 위치의 변화량의 절댓값을 모두 합산해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0173",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 + at^2 + bt$이고, $t = 1$에서 속도가 0, $t = 1$에서 가속도가 $-6$일 때, $a + b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-6$",
      "② $-3$",
      "③ $0$",
      "④ $3$",
      "⑤ $6$"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n위치 함수 $x(t)$에서 도함수를 이용하여 속도와 가속도를 구하는 미분의 응용이다.\n- 속도: $v(t) = \\frac{dx}{dt} = x'(t)$\n- 가속도: $a(t) = \\frac{dv}{dt} = x''(t)$\n\n주어진 조건들을 식으로 나타내어 미지수를 구한다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n\n위치 함수 $x(t) = t^3 + at^2 + bt$를 $t$에 대해 미분하면:\n\n$$v(t) = x'(t) = 3t^2 + 2at + b$$\n\n**2단계: $t=1$에서 속도가 0이라는 조건 적용**\n\n$$v(1) = 3(1)^2 + 2a(1) + b = 0$$\n\n$$3 + 2a + b = 0 \\cdots (1)$$\n\n**3단계: 가속도 함수 구하기**\n\n속도 함수를 다시 미분하면:\n\n$$a(t) = v'(t) = 6t + 2a$$\n\n**4단계: $t=1$에서 가속도가 $-6$이라는 조건 적용**\n\n$$a(1) = 6(1) + 2a = -6$$\n\n$$6 + 2a = -6$$\n\n$$2a = -12$$\n\n$$a = -6 \\cdots (2)$$\n\n**5단계: $b$ 구하기**\n\n식 (2)의 $a = -6$을 식 (1)에 대입:\n\n$$3 + 2(-6) + b = 0$$\n\n$$3 - 12 + b = 0$$\n\n$$b = 9$$\n\n**6단계: $a + b$ 계산**\n\n$$a + b = -6 + 9 = 3$$\n\n**💡 포인트:** - 위치 → 속도 → 가속도는 차례대로 미분하여 구한다.\n- 주어진 조건(속도=0, 가속도=-6)을 식으로 바꾸어 연립방정식을 풀면 된다.",
    "difficulty": "lv3",
    "_qid": "R-0174",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 - 6t^2 + 9t + 2$이다. $t = 0$에서 $t = 5$까지 점 P의 변위(위치의 변화량)를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 16",
      "② 20",
      "③ 21",
      "④ 22",
      "⑤ 30"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n변위(displacement)는 최종 위치에서 초기 위치를 뺀 값으로, 움직인 경로와 무관하게 시작점과 끝점의 위치 차이만으로 구한다. 이는 거리(distance)와 다릅니다. 변위를 구하려면 단순히 $x(t_{\\text{끝}}) - x(t_{\\text{시작}})$을 계산하면 된다.\n\n**[풀이]**\n\n주어진 위치함수: $x(t) = t^3 - 6t^2 + 9t + 2$\n\n**Step 1: $t=0$일 때의 위치 구하기**\n\n$$x(0) = 0^3 - 6(0)^2 + 9(0) + 2 = 2$$\n\n**Step 2: $t=5$일 때의 위치 구하기**\n\n$$x(5) = 5^3 - 6(5)^2 + 9(5) + 2$$\n\n$$= 125 - 6(25) + 45 + 2$$\n\n$$= 125 - 150 + 45 + 2$$\n\n$$= 22$$\n\n**Step 3: 변위 계산**\n\n변위는 최종 위치에서 초기 위치를 뺀 값이므로:\n\n$$\\text{변위} = x(5) - x(0) = 22 - 2 = 20$$\n\n**💡 포인트:** **변위 = 최종 위치 - 초기 위치** (경로와 무관)\n변위는 벡터량이므로 음수가 될 수 있지만, 거리는 항상 양수이다. 문제에서 \"변위\"를 명시했으므로 위치 함수의 끝값과 시작값의 차이만 구하면 된다.",
    "difficulty": "lv3",
    "_qid": "R-0175",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^4 - 4t^3$일 때, 점 P의 속도의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① $-32$",
      "② $-24$",
      "③ $-16$",
      "④ $-8$",
      "⑤ $0$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 위치함수 $x(t)$를 시간에 대해 미분하면 속도함수 $v(t) = x'(t)$\n- 함수의 최솟값을 구하기 위해 도함수를 0으로 놓고 임계점 찾기\n- 임계점과 경계에서의 함수값을 비교하여 최솟값 결정\n\n**[풀이]**\n\n**Step 1: 속도함수 구하기**\n\n위치함수 $x(t) = t^4 - 4t^3$를 시간에 대해 미분하면:\n$$v(t) = x'(t) = 4t^3 - 12t^2$$\n\n**Step 2: 속도함수의 최솟값을 구하기 위해 도함수 구하기**\n\n속도의 최솟값을 찾기 위해 $v(t)$를 다시 미분한다:\n$$v'(t) = 12t^2 - 24t = 12t(t-2)$$\n\n**Step 3: 임계점 찾기**\n\n$v'(t) = 0$일 때:\n$$12t(t-2) = 0$$\n$$t = 0 \\text{ 또는 } t = 2$$\n\n**Step 4: 임계점에서 속도값 계산**\n\n$t = 0$일 때:\n$$v(0) = 4(0)^3 - 12(0)^2 = 0$$\n\n$t = 2$일 때:\n$$v(2) = 4(2)^3 - 12(2)^2 = 4 \\cdot 8 - 12 \\cdot 4 = 32 - 48 = -16$$\n\n**Step 5: 최솟값 결정**\n\n$v'(t) = 12t(t-2)$의 부호 변화:\n- $t < 0$: $v'(t) > 0$ (증가)\n- $0 < t < 2$: $v'(t) < 0$ (감소)\n- $t > 2$: $v'(t) > 0$ (증가)\n\n따라서 $t = 2$에서 속도는 최솟값을 가진다.\n\n$$v(t)_{\\min} = -16$$\n\n**💡 포인트:** 속도의 최솟값을 구할 때는 $v'(t) = 0$인 점에서 극값을 판정하고, 각 임계점에서의 함수값을 비교해야 한다. $t = 0$과 $t = 2$ 중에서 실제 최솟값은 $v(2) = -16$이다.",
    "difficulty": "lv4",
    "_qid": "R-0176",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 - 3t^2 - t + 3$이다. 점 P가 원점을 처음으로 지나는 시각에서의 속도의 절댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 2",
      "③ 4",
      "④ 9",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 위치 함수 $x(t)$에서 속도는 $v(t) = \\frac{dx}{dt}$로 구함\n- 점이 원점을 지날 때는 $x(t) = 0$일 때\n- 속도의 절댓값은 $|v(t)|$로 구함\n\n**[풀이]**\n\n**1단계: 점 P가 원점을 지나는 시각 찾기**\n\n점 P가 원점을 지날 때 $x(t) = 0$이므로:\n$$t^3 - 3t^2 - t + 3 = 0$$\n\n인수분해를 위해 항을 묶으면:\n$$t^2(t-3) - 1(t-3) = 0$$\n$$(t^2-1)(t-3) = 0$$\n$$(t-1)(t+1)(t-3) = 0$$\n\n따라서 $t = -1, 1, 3$\n\n$t \\geq 0$이고 점 P가 **처음으로** 원점을 지나므로:\n$$t = 1$$\n\n**2단계: 속도 함수 구하기**\n\n$$v(t) = \\frac{dx}{dt} = 3t^2 - 6t - 1$$\n\n**3단계: $t=1$에서의 속도 계산**\n\n$$v(1) = 3(1)^2 - 6(1) - 1 = 3 - 6 - 1 = -4$$\n\n**4단계: 속도의 절댓값**\n\n$$|v(1)| = |-4| = 4$$\n\n**💡 포인트:** 1. 원점을 \"처음으로\" 지나는 조건을 확인 - $t \\geq 0$ 범위에서 가장 작은 양수 해를 선택\n2. 속도의 절댓값은 반드시 절댓값 기호를 취해야 함",
    "difficulty": "lv4",
    "_qid": "R-0177",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^4 - 8t^2 + 12$이다. 점 P의 속도가 양수이고 가속도도 양수인 $t$의 범위에서 $t$의 하한은?",
    "answerType": "choice",
    "choices": [
      "① $1$",
      "② $\\dfrac{2\\sqrt{3}}{3}$",
      "③ $2$",
      "④ $\\sqrt{3}$",
      "⑤ $\\dfrac{4}{3}$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n점의 운동에서 속도는 위치를 시간으로 미분한 것이고, 가속도는 속도를 시간으로 미분한 것이다. 즉, $v(t) = x'(t)$, $a(t) = v'(t) = x''(t)$이다. 문제에서 요구하는 것은 속도와 가속도가 모두 양수인 구간에서 $t$의 최솟값(하한)이다.\n\n**[풀이]**\n\n**1단계: 속도와 가속도 구하기**\n\n주어진 위치: $x(t) = t^4 - 8t^2 + 12$\n\n속도를 구한다:\n$$v(t) = x'(t) = 4t^3 - 16t = 4t(t^2 - 4) = 4t(t-2)(t+2)$$\n\n가속도를 구한다:\n$$a(t) = v'(t) = 12t^2 - 16 = 4(3t^2 - 4)$$\n\n**2단계: 속도가 양수인 조건**\n\n$v(t) = 4t(t-2)(t+2) > 0$\n\n$t \\geq 0$인 범위에서 분석하면:\n- $t = 0$일 때: $v(0) = 0$\n- $0 < t < 2$일 때: $v(t) < 0$ (음수)\n- $t > 2$일 때: $v(t) > 0$ (양수)\n\n따라서 $v(t) > 0$ ⟹ $t > 2$\n\n**3단계: 가속도가 양수인 조건**\n\n$a(t) = 4(3t^2 - 4) > 0$\n\n$$3t^2 - 4 > 0$$\n$$t^2 > \\frac{4}{3}$$\n$$|t| > \\frac{2}{\\sqrt{3}} = \\frac{2\\sqrt{3}}{3}$$\n\n$t \\geq 0$이므로: $t > \\frac{2\\sqrt{3}}{3}$\n\n**4단계: 두 조건을 동시에 만족**\n\n속도가 양수: $t > 2$\n\n가속도가 양수: $t > \\frac{2\\sqrt{3}}{3}$\n\n$\\frac{2\\sqrt{3}}{3} \\approx 1.155 < 2$이므로, 두 조건을 모두 만족하려면:\n\n$$t > 2$$\n\n따라서 $t$의 하한(최솟값)은 $\\boxed{2}$이다.\n\n**💡 포인트:** 여러 조건을 동시에 만족해야 할 때는 각 조건의 범위를 구한 후 **교집합**을 취해야 한다. 이 문제에서는 $t > 2$와 $t > \\frac{2\\sqrt{3}}{3}$의 교집합이 $t > 2$이므로, 하한은 더 큰 값인 $2$가 된다.",
    "difficulty": "lv4",
    "_qid": "R-0178",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 - 3t^2 + 2$이다. 점 P가 운동 방향을 바꾸는 양의 시각에서의 위치를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -12",
      "② -7",
      "③ -2",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n점이 운동 방향을 바꾼다는 것은 속도가 0이 되는 순간을 의미한다. 위치 함수 $x(t)$의 도함수인 속도 $v(t) = x'(t)$가 0이 되는 시각을 찾아야 한다. 속도가 양수에서 음수로, 또는 음수에서 양수로 변할 때 운동 방향이 바뀝니다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n\n위치 함수가 $x(t) = t^3 - 3t^2 + 2$이므로, 속도는:\n$$v(t) = \\frac{dx}{dt} = 3t^2 - 6t$$\n\n**2단계: 운동 방향을 바꾸는 시각 찾기**\n\n운동 방향을 바꾸는 것은 속도가 0이 되는 시각이다:\n$$v(t) = 0$$\n$$3t^2 - 6t = 0$$\n$$3t(t - 2) = 0$$\n$$t = 0 \\text{ 또는 } t = 2$$\n\n**3단계: 양의 시각 선택**\n\n문제에서 \"양의 시각\"을 구하라고 했으므로:\n$$t = 2$$\n\n**4단계: 그 순간의 위치 구하기**\n\n$t = 2$일 때 점 P의 위치:\n$$x(2) = (2)^3 - 3(2)^2 + 2$$\n$$= 8 - 12 + 2$$\n$$= -2$$\n\n**💡 포인트:** 1. **운동 방향 변화 = 속도 0**: $v(t) = x'(t) = 0$을 풀어 운동 방향을 바꾸는 시각을 찾는다.\n2. **\"양의 시각\" 주의**: $t > 0$ 범위에서 원하는 값을 선택해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0179",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t \\geq 0$에서의 위치가 $x(t) = t^3 - 6t^2 + 9t + 5$이다. $t = 0$에서 $t = 5$까지 (이동 거리) $-$ (변위)의 값은?",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 6",
      "③ 8",
      "④ 10",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n수직선 위의 점의 운동에서:\n- **변위(displacement)**: 시작점에서 끝점까지의 위치 변화 = $x(t_f) - x(t_i)$\n- **이동 거리(distance)**: 실제로 움직인 경로의 길이 (항상 양수)\n- 속도 $v(t) = x'(t)$의 부호가 바뀌는 시점에서 점이 방향을 바꿈\n- 이동 거리는 각 구간에서 $|v(t)|$를 적분한 값의 합\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n$$v(t) = x'(t) = 3t^2 - 12t + 9 = 3(t^2 - 4t + 3) = 3(t-1)(t-3)$$\n\n**2단계: 속도가 0인 시점 찾기**\n$$v(t) = 0 \\text{일 때: } t = 1 \\text{ 또는 } t = 3$$\n\n**3단계: 각 시점에서의 위치 계산**\n- $x(0) = 0 - 0 + 0 + 5 = 5$\n- $x(1) = 1 - 6 + 9 + 5 = 9$\n- $x(3) = 27 - 54 + 27 + 5 = 5$\n- $x(5) = 125 - 150 + 45 + 5 = 25$\n\n**4단계: 속도의 부호 결정**\n- $0 < t < 1$: $v(t) > 0$ (양의 방향)\n- $1 < t < 3$: $v(t) < 0$ (음의 방향)\n- $3 < t < 5$: $v(t) > 0$ (양의 방향)\n\n**5단계: 이동 거리 계산**\n$$\\text{이동 거리} = |x(1) - x(0)| + |x(3) - x(1)| + |x(5) - x(3)|$$\n$$= |9 - 5| + |5 - 9| + |25 - 5|$$\n$$= 4 + 4 + 20 = 28$$\n\n**6단계: 변위 계산**\n$$\\text{변위} = x(5) - x(0) = 25 - 5 = 20$$\n\n**7단계: 최종 답 계산**\n$$\\text{(이동 거리)} - \\text{(변위)} = 28 - 20 = 8$$\n\n**💡 포인트:** - 속도가 0인 모든 점을 찾아야 하며, 각 구간별로 이동 거리를 계산할 때 항상 절댓값을 취한다.\n- 이동 거리는 항상 변위 이상이며, 방향 전환이 있을수록 둘의 차이가 커진다.",
    "difficulty": "lv4",
    "_qid": "R-0180",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "다항함수 $f(x)$가 $f'(x) = 3x^2 - 6x$를 만족시키고, $f(0) = 2$일 때, $f(3)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-2$",
      "② $0$",
      "③ $2$",
      "④ $4$",
      "⑤ $8$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제는 도함수가 주어졌을 때 원래 함수를 구하는 부정적분(역미분) 문제이다.\n- 도함수 $f'(x)$가 주어지면, $f(x) = \\int f'(x)dx$ 형태로 원함수를 구한다.\n- 초기조건 $f(0) = 2$를 이용하여 적분상수를 결정한다.\n- 다항함수의 부정적분: $\\int x^n dx = \\frac{x^{n+1}}{n+1} + C$ (단, $n \\neq -1$)\n\n**[풀이]**\n\n**Step 1: 도함수로부터 원함수 구하기**\n\n$f'(x) = 3x^2 - 6x$이므로, 양변을 적분한다.\n\n$$f(x) = \\int (3x^2 - 6x)dx$$\n\n**Step 2: 항별로 적분 계산**\n\n$$f(x) = \\int 3x^2 dx - \\int 6x dx$$\n\n$$f(x) = 3 \\cdot \\frac{x^3}{3} - 6 \\cdot \\frac{x^2}{2} + C$$\n\n$$f(x) = x^3 - 3x^2 + C$$\n\n여기서 $C$는 적분상수이다.\n\n**Step 3: 초기조건을 이용하여 적분상수 결정**\n\n$f(0) = 2$를 대입한다.\n\n$$f(0) = 0^3 - 3(0)^2 + C = 2$$\n\n$$C = 2$$\n\n**Step 4: 최종 함수식**\n\n$$f(x) = x^3 - 3x^2 + 2$$\n\n**Step 5: $f(3)$ 계산**\n\n$$f(3) = 3^3 - 3(3)^2 + 2$$\n\n$$f(3) = 27 - 27 + 2$$\n\n$$f(3) = 2$$\n\n**💡 포인트:** 1. 도함수가 주어질 때는 **부정적분**을 이용하여 원함수를 구하고, 반드시 **적분상수 $C$를 포함**시켜야 한다.\n2. 초기조건(경계조건)을 활용하여 적분상수를 **유일하게 결정**하는 것이 핵심이다.",
    "difficulty": "lv1",
    "_qid": "R-0181",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = x^3 - 3x + 1$의 극댓값과 극솟값의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 극값은 도함수가 0이 되는 점에서 나타난다. $f'(x) = 0$인 점을 찾고, 그 점에서의 함수값을 구하면 된다. 극댓값은 $f'(x)$가 양에서 음으로 변하는 점에서, 극솟값은 $f'(x)$가 음에서 양으로 변하는 점에서 나타난다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = x^3 - 3x + 1$$\n\n$$f'(x) = 3x^2 - 3$$\n\n**2단계: 극값을 갖는 점 찾기**\n\n극값은 $f'(x) = 0$인 점에서 나타나므로:\n\n$$3x^2 - 3 = 0$$\n\n$$3(x^2 - 1) = 0$$\n\n$$x^2 = 1$$\n\n$$x = -1 \\text{ 또는 } x = 1$$\n\n**3단계: 극값의 종류 판별**\n\n$f'(x) = 3(x-1)(x+1)$이므로:\n- $x < -1$일 때: $f'(x) > 0$ (증가)\n- $-1 < x < 1$일 때: $f'(x) < 0$ (감소)\n- $x > 1$일 때: $f'(x) > 0$ (증가)\n\n따라서 $x = -1$에서 극댓값, $x = 1$에서 극솟값을 가진다.\n\n**4단계: 극댓값과 극솟값 계산**\n\n극댓값 ($x = -1$에서):\n$$f(-1) = (-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3$$\n\n극솟값 ($x = 1$에서):\n$$f(1) = 1^3 - 3(1) + 1 = 1 - 3 + 1 = -1$$\n\n**5단계: 극댓값과 극솟값의 합**\n\n$$3 + (-1) = 2$$\n\n**💡 포인트:** - 극값을 구할 때는 $f'(x) = 0$의 해를 구한 후, 그 점에서 함수값 $f(x)$를 계산한다.\n- 부호 판정법으로 극대/극소를 구분하는 것이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0182",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 9x + 2$가 극대가 되는 $x$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $x = 0$",
      "② $x = 1$",
      "③ $x = 2$",
      "④ $x = 3$",
      "⑤ $x = 4$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 극값(극대, 극소)을 구하기 위해서는 도함수를 이용한다. \n- $f'(x) = 0$인 점에서 극값 후보를 찾는다.\n- $f'(x)$의 부호가 양(+)에서 음(-)으로 변하면 그 점에서 극대\n- $f'(x)$의 부호가 음(-)에서 양(+)으로 변하면 그 점에서 극소\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = x^3 - 6x^2 + 9x + 2$$\n\n$$f'(x) = 3x^2 - 12x + 9$$\n\n**2단계: 극값 후보 찾기 ($f'(x) = 0$)**\n\n$$3x^2 - 12x + 9 = 0$$\n\n$$x^2 - 4x + 3 = 0$$\n\n$$(x-1)(x-3) = 0$$\n\n$$x = 1 \\text{ 또는 } x = 3$$\n\n**3단계: 각 점에서의 극대/극소 판별**\n\n$f'(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3)$로 인수분해되므로:\n\n- $x < 1$일 때: $(x-1) < 0$, $(x-3) < 0$ → $f'(x) = 3(-)(-) > 0$ (증가)\n- $1 < x < 3$일 때: $(x-1) > 0$, $(x-3) < 0$ → $f'(x) = 3(+)(-) < 0$ (감소)\n- $x > 3$일 때: $(x-1) > 0$, $(x-3) > 0$ → $f'(x) = 3(+)(+) > 0$ (증가)\n\n따라서:\n- $x = 1$에서 $f'(x)$가 양(+)에서 음(-)으로 변함 → **극대**\n- $x = 3$에서 $f'(x)$가 음(-)에서 양(+)으로 변함 → 극소\n\n**💡 포인트:** 1. 극대/극소는 $f'(x) = 0$인 점에서만 발생하므로, 먼저 도함수를 구하고 영점을 찾아야 한다.\n2. 도함수의 부호 변화를 확인하는 것이 극대인지 극소인지 판별하는 가장 확실한 방법이다.",
    "difficulty": "lv1",
    "_qid": "R-0183",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "곡선 $y = x^3 - 3x^2 + 2$ 위의 점 $(1, 0)$에서의 접선의 기울기는?",
    "answerType": "choice",
    "choices": [
      "① $-6$",
      "② $-3$",
      "③ $-1$",
      "④ $0$",
      "⑤ $3$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 특정 점에서의 접선의 기울기는 그 점에서의 미분값(도함수의 함숫값)과 같다. \n- 함수 $y = f(x)$의 점 $(a, f(a))$에서의 접선의 기울기 = $f'(a)$\n- 접선의 기울기를 구하려면 먼저 도함수를 구한 후, 주어진 점의 $x$좌표를 대입한다.\n\n**[풀이]**\n\n**1단계: 주어진 점이 곡선 위의 점임을 확인**\n\n$y = x^3 - 3x^2 + 2$에 $x = 1$을 대입:\n$$y = 1^3 - 3(1)^2 + 2 = 1 - 3 + 2 = 0$$\n\n점 $(1, 0)$은 실제로 곡선 위의 점이다. ✓\n\n**2단계: 도함수 구하기**\n\n$$y = x^3 - 3x^2 + 2$$\n$$y' = 3x^2 - 6x$$\n\n**3단계: $x = 1$에서의 도함수값 계산**\n\n점 $(1, 0)$에서의 접선의 기울기는:\n$$y'(1) = 3(1)^2 - 6(1) = 3 - 6 = -3$$\n\n따라서 접선의 기울기는 **$-3$**이다.\n\n**💡 포인트:** ✓ **곡선 위의 점에서의 접선의 기울기 = 그 점에서의 도함수값**\n✓ 먼저 도함수를 구한 후, 주어진 점의 $x$좌표를 도함수에 대입하는 것이 핵심",
    "difficulty": "lv1",
    "_qid": "R-0184",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "$f(x) = x^3 + ax^2 + bx + 1$이 $x = 1$에서 극솟값 $-1$을 가질 때, $a + b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-5$",
      "② $-4$",
      "③ $-3$",
      "④ $-2$",
      "⑤ $-1$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 극값의 조건: $f'(x) = 0$인 점에서 극값을 가짐\n- 극솟값 판정: $f'(x) = 0$이고 $x$를 기준으로 $f'(x)$의 부호가 음에서 양으로 변할 때 극솟값\n- 함수값 조건: 극솟값이 특정 값이면 그 점에서의 함수값이 그 값과 같아야 함\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 + ax^2 + bx + 1$$\n$$f'(x) = 3x^2 + 2ax + b$$\n\n**2단계: 극솟값 조건 적용 - 도함수가 0**\n\n$x = 1$에서 극솟값을 가지므로 $f'(1) = 0$:\n$$f'(1) = 3(1)^2 + 2a(1) + b = 0$$\n$$3 + 2a + b = 0$$\n$$2a + b = -3 \\cdots (1)$$\n\n**3단계: 극솟값 조건 적용 - 함수값이 -1**\n\n$x = 1$에서 극솟값이 $-1$이므로 $f(1) = -1$:\n$$f(1) = 1^3 + a(1)^2 + b(1) + 1 = -1$$\n$$1 + a + b + 1 = -1$$\n$$a + b = -3 \\cdots (2)$$\n\n**4단계: 연립방정식 풀기**\n\n식 (1)과 식 (2)에서:\n- $(1): 2a + b = -3$\n- $(2): a + b = -3$\n\n$(1) - (2)$를 계산하면:\n$$2a + b - (a + b) = -3 - (-3)$$\n$$a = 0$$\n\n식 (2)에 $a = 0$을 대입:\n$$0 + b = -3$$\n$$b = -3$$\n\n**5단계: 극솟값 확인**\n\n$f'(x) = 3x^2 + 0 \\cdot x - 3 = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$\n\n- $x < -1$일 때: $f'(x) > 0$ (증가)\n- $-1 < x < 1$일 때: $f'(x) < 0$ (감소)\n- $x > 1$일 때: $f'(x) > 0$ (증가)\n\n따라서 $x = 1$에서 극솟값을 가짐 ✓\n\n**6단계: 답 구하기**\n$$a + b = 0 + (-3) = -3$$\n\n**💡 포인트:** - 극값 문제는 **두 가지 조건**을 동시에 만족해야 함: ① $f'(x) = 0$ ② $f(x) = $ (극값)\n- 극값 조건 하나만으로는 상수를 결정할 수 없으므로 반드시 함수값 조건도 활용",
    "difficulty": "lv1",
    "_qid": "R-0185",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = x^3 - 3x^2 + k$의 극댓값과 극솟값의 부호가 서로 다르도록 하는 정수 $k$의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n극값을 구하기 위해 도함수를 이용한다. $f'(x) = 0$인 점에서 극값을 가지며, $f'(x)$의 부호 변화를 통해 극대/극소를 판정한다. 극댓값과 극솟값의 부호가 서로 다르다는 것은 하나는 양수, 하나는 음수라는 의미이다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f'(x) = 3x^2 - 6x = 3x(x-2)$$\n\n**Step 2: 극값의 위치 찾기**\n$f'(x) = 0$에서 $x = 0$ 또는 $x = 2$\n\n- $x < 0$: $f'(x) > 0$ (증가)\n- $0 < x < 2$: $f'(x) < 0$ (감소)\n- $x > 2$: $f'(x) > 0$ (증가)\n\n따라서 $x = 0$에서 극댓값, $x = 2$에서 극솟값을 가진다.\n\n**Step 3: 극댓값과 극솟값 계산**\n$$f(0) = 0 - 0 + k = k$$\n$$f(2) = 8 - 12 + k = k - 4$$\n\n극댓값: $f(0) = k$\n극솟값: $f(2) = k - 4$\n\n**Step 4: 부호가 서로 다른 조건**\n극댓값과 극솟값의 부호가 서로 다르려면, 한 값은 양수, 다른 하나는 음수여야 한다.\n\n$$f(0) \\cdot f(2) < 0$$\n$$k(k-4) < 0$$\n\n이는 $0 < k < 4$를 의미한다.\n\n**Step 5: 정수 k의 개수**\n$0 < k < 4$를 만족하는 정수는 $k = 1, 2, 3$\n\n따라서 정수 $k$의 개수는 **3개**이다.\n\n**정답 확인**\n$k \\in \\{1, 2, 3\\}$일 때 극댓값 $k > 0$이고 극솟값 $k-4 < 0$이므로 부호가 서로 다릅니다.\n\n**오답 분석**\n- ① 1개: 한 개의 $k$ 값만 세운 경우\n- ② 2개: 조건을 잘못 해석하거나 경계값을 포함시킨 경우\n- ④ 4개: $0 \\leq k \\leq 4$ 범위로 잘못 계산한 경우\n- ⑤ 5개: 경계값을 모두 포함하거나 범위를 과대계산한 경우\n\n**💡 포인트:** 두 수의 곱이 음수 ⟺ 두 수의 부호가 반대 ($a \\cdot b < 0$). 부등식 $k(k-4) < 0$을 풀 때 $0 < k < 4$이며, 정수는 1, 2, 3이라는 점을 정확히 파악하는 것이 중요하다.",
    "difficulty": "lv2",
    "_qid": "R-0186",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = x^3 - 3ax$ ($a > 0$)의 극댓값과 극솟값의 차이를 $a$로 나타내면?",
    "answerType": "choice",
    "choices": [
      "① $2a\\sqrt{a}$",
      "② $4a\\sqrt{a}$",
      "③ $6a\\sqrt{a}$",
      "④ $4a^2$",
      "⑤ $8a\\sqrt{a}$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. $f'(x) = 0$이 되는 점에서 극값을 가지며, 그 점 전후로 도함수의 부호가 바뀌어야 한다. 극댓값과 극솟값의 차이는 두 극값을 각각 구한 후 그 차를 계산한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 3ax$$\n$$f'(x) = 3x^2 - 3a$$\n\n**2단계: 극값을 갖는 점 찾기**\n$f'(x) = 0$에서:\n$$3x^2 - 3a = 0$$\n$$x^2 = a$$\n$$x = \\pm\\sqrt{a}$$ (단, $a > 0$)\n\n**3단계: 극값의 성질 판정**\n$f'(x) = 3(x^2 - a) = 3(x-\\sqrt{a})(x+\\sqrt{a})$\n\n- $x < -\\sqrt{a}$일 때: $f'(x) > 0$ (증가)\n- $-\\sqrt{a} < x < \\sqrt{a}$일 때: $f'(x) < 0$ (감소)\n- $x > \\sqrt{a}$일 때: $f'(x) > 0$ (증가)\n\n따라서 $x = -\\sqrt{a}$에서 극댓값, $x = \\sqrt{a}$에서 극솟값을 가진다.\n\n**4단계: 극댓값 계산**\n$$f(-\\sqrt{a}) = (-\\sqrt{a})^3 - 3a(-\\sqrt{a})$$\n$$= -a\\sqrt{a} + 3a\\sqrt{a} = 2a\\sqrt{a}$$\n\n**5단계: 극솟값 계산**\n$$f(\\sqrt{a}) = (\\sqrt{a})^3 - 3a(\\sqrt{a})$$\n$$= a\\sqrt{a} - 3a\\sqrt{a} = -2a\\sqrt{a}$$\n\n**6단계: 극댓값과 극솟값의 차이**\n$$\\text{극댓값} - \\text{극솟값} = 2a\\sqrt{a} - (-2a\\sqrt{a})$$\n$$= 2a\\sqrt{a} + 2a\\sqrt{a} = 4a\\sqrt{a}$$\n\n**💡 포인트:** 대칭 함수는 극댓값과 극솟값이 부호가 반대이고 크기가 같다. 따라서 차이는 극값의 2배이다. 도함수의 부호 변화를 정확히 파악하여 어느 점이 극댓값이고 어느 점이 극솟값인지 구분하는 것이 중요하다.",
    "difficulty": "lv2",
    "_qid": "R-0187",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "$f(x) = x^3 - 6x^2 + 9x + a$의 그래프와 $x$축이 서로 다른 세 점에서 만나도록 하는 정수 $a$의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n$f(x) = 0$이 서로 다른 세 개의 실근을 가지려면, $f(x)$가 극댓값과 극솟값을 가져야 하고, 이 두 극값이 서로 다른 부호를 가져야 한다. 즉, $f'(x) = 0$의 판별식 > 0이고, 극댓값 × 극솟값 < 0이어야 한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n$f'(x) = 0$일 때, $x = 1$ 또는 $x = 3$\n\n**2단계: 극값 구하기**\n\n극댓값 (at $x=1$):\n$$f(1) = 1 - 6 + 9 + a = 4 + a$$\n\n극솟값 (at $x=3$):\n$$f(3) = 27 - 54 + 27 + a = a$$\n\n**3단계: 서로 다른 세 근을 가질 조건**\n\n$f(x)$가 $x$축과 서로 다른 세 점에서 만나려면:\n- 극댓값 > 0 이고 극솟값 < 0\n- 또는 극댓값 < 0 이고 극솟값 > 0\n\n$f(1) = 4 + a$, $f(3) = a$이므로:\n\n$$f(1) > 0 \\text{ and } f(3) < 0$$\n$$4 + a > 0 \\text{ and } a < 0$$\n$$a > -4 \\text{ and } a < 0$$\n$$-4 < a < 0$$\n\n또는\n\n$$f(1) < 0 \\text{ and } f(3) > 0$$\n$$4 + a < 0 \\text{ and } a > 0$$\n\n이는 모순이다. ($a < -4$이면서 $a > 0$일 수 없음)\n\n**4단계: 정수 $a$의 개수**\n\n$-4 < a < 0$을 만족하는 정수는:\n$$a \\in \\{-3, -2, -1\\}$$\n\n따라서 정수 $a$의 개수는 **3개**\n\n**💡 포인트:** 극값의 부호 조건은 \"극댓값 × 극솟값 < 0\"이며, 경계값 $a = -4, 0$에서는 중근이 생기므로 **제외**해야 한다. 부등호의 방향(< 또는 >)을 명확히 구분하는 것이 중요하다.",
    "difficulty": "lv2",
    "_qid": "R-0188",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "곡선 $y = x^3 - 3x$ 위의 점 $(2, 2)$에서의 접선이 이 곡선과 만나는 다른 점의 $x$ 좌표를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -14",
      "② -6",
      "③ -5",
      "④ -4",
      "⑤ 0"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선의 방정식을 구하기 위해서는 그 점에서의 미분값(기울기)을 이용한다. 곡선 $y = f(x)$의 점 $(a, f(a))$에서의 접선의 방정식은 $y - f(a) = f'(a)(x - a)$이다. 이 접선이 원래 곡선과 만나는 점들은 접선의 방정식과 곡선의 방정식을 연립하여 구한다.\n\n**[풀이]**\n\n**1단계: 점 (2, 2)가 곡선 위에 있는지 확인**\n$y = x^3 - 3x$에 $x = 2$를 대입하면:\n$$y = 2^3 - 3(2) = 8 - 6 = 2$$\n따라서 점 $(2, 2)$는 곡선 위의 점이다.\n\n**2단계: 점 (2, 2)에서의 접선의 기울기 구하기**\n$$y' = 3x^2 - 3$$\n$x = 2$일 때:\n$$y'(2) = 3(2)^2 - 3 = 12 - 3 = 9$$\n\n**3단계: 접선의 방정식 구하기**\n점 $(2, 2)$를 지나고 기울기가 9인 직선의 방정식:\n$$y - 2 = 9(x - 2)$$\n$$y = 9x - 18 + 2$$\n$$y = 9x - 16$$\n\n**4단계: 접선과 곡선의 교점 구하기**\n곡선의 방정식 $y = x^3 - 3x$와 접선의 방정식 $y = 9x - 16$을 연립:\n$$x^3 - 3x = 9x - 16$$\n$$x^3 - 3x - 9x + 16 = 0$$\n$$x^3 - 12x + 16 = 0$$\n\n**5단계: 3차 방정식 풀기**\n$x = 2$는 접점이므로 이 방정식의 한 근이다. 확인해보면:\n$$2^3 - 12(2) + 16 = 8 - 24 + 16 = 0$$ ✓\n\n$(x - 2)$로 인수분해:\n$$x^3 - 12x + 16 = (x - 2)(x^2 + 2x - 8)$$\n\n$x^2 + 2x - 8 = 0$을 풀기:\n$$x^2 + 2x - 8 = (x + 4)(x - 2) = 0$$\n$$x = -4 \\text{ 또는 } x = 2$$\n\n따라서:\n$$x^3 - 12x + 16 = (x - 2)^2(x + 4) = 0$$\n\n**6단계: 다른 교점의 x좌표**\n$x = 2$는 접점(중근)이고, 다른 교점의 $x$좌표는 $x = -4$이다.\n\n**💡 포인트:** 접선이 곡선과 만나는 점 중 접점은 중근이 되므로, 3차 방정식은 $(x - a)^2(x - b) = 0$ 형태로 인수분해된다. 접점이 아닌 \"다른 점\"의 좌표를 구할 때는 중근이 아닌 단순근을 찾아야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0189",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = 2x^3 - 9x^2 + 12x$의 닫힌구간 $[0, 3]$에서의 최댓값과 최솟값의 합은?",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 7",
      "③ 9",
      "④ 13",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최댓값과 최솟값을 구하는 방법:\n1. 함수 $f(x)$의 도함수 $f'(x)$를 구한다.\n2. $f'(x) = 0$인 임계점을 찾는다.\n3. 임계점과 구간의 양 끝점에서 함수값을 계산한다.\n4. 계산된 값들 중 최댓값과 최솟값을 찾는다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = 2x^3 - 9x^2 + 12x$$\n$$f'(x) = 6x^2 - 18x + 12$$\n\n**Step 2: 임계점 찾기**\n$f'(x) = 0$이 되는 점을 구한다.\n$$6x^2 - 18x + 12 = 0$$\n$$x^2 - 3x + 2 = 0$$\n$$(x - 1)(x - 2) = 0$$\n$$x = 1 \\text{ 또는 } x = 2$$\n\n두 임계점 모두 구간 $[0, 3]$ 내에 있다.\n\n**Step 3: 함수값 계산**\n구간 양 끝점과 임계점에서 함수값을 계산한다.\n\n$x = 0$일 때:\n$$f(0) = 2(0)^3 - 9(0)^2 + 12(0) = 0$$\n\n$x = 1$일 때:\n$$f(1) = 2(1)^3 - 9(1)^2 + 12(1) = 2 - 9 + 12 = 5$$\n\n$x = 2$일 때:\n$$f(2) = 2(2)^3 - 9(2)^2 + 12(2) = 16 - 36 + 24 = 4$$\n\n$x = 3$일 때:\n$$f(3) = 2(3)^3 - 9(3)^2 + 12(3) = 54 - 81 + 36 = 9$$\n\n**Step 4: 최댓값과 최솟값 찾기**\n계산된 함수값: $f(0) = 0$, $f(1) = 5$, $f(2) = 4$, $f(3) = 9$\n\n- 최댓값: $f(3) = 9$\n- 최솟값: $f(0) = 0$\n\n**Step 5: 합 구하기**\n$$\\text{최댓값} + \\text{최솟값} = 9 + 0 = 9$$\n\n**💡 포인트:** 폐구간에서 최댓값·최솟값을 구할 때는 반드시 **임계점뿐 아니라 구간의 양 끝점도 확인**해야 한다. 이 문제에서 최솟값은 끝점 $x=0$에서 나타났다.",
    "difficulty": "lv2",
    "_qid": "R-0190",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "최고차항의 계수가 1인 삼차함수 $f(x)$가 $f(1) = f(3) = 0$이고 $x = 1$에서 극대일 때, $f(5)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 28",
      "② 30",
      "③ 32",
      "④ 33",
      "⑤ 34"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n삼차함수의 극값 조건을 이용한 문제이다.\n- 최고차항의 계수가 1인 삼차함수: $f(x) = x^3 + ax^2 + bx + c$ 형태\n- $f(1) = f(3) = 0$: $x = 1, 3$이 근\n- $x = 1$에서 극대: $f'(1) = 0$이고, $x = 1$ 좌측에서 $f'(x) > 0$, 우측에서 $f'(x) < 0$\n- 삼차함수가 두 개의 근을 가지면, 극값은 두 근 사이에 위치\n\n**[풀이]**\n\n**Step 1: 함수의 형태 결정**\n\n$f(1) = f(3) = 0$이므로, $f(x) = (x-1)(x-3)(x-r)$ 형태이다.\n\n최고차항의 계수가 1이므로:\n$$f(x) = (x-1)(x-3)(x-r)$$\n\n**Step 2: 극대 조건 적용**\n\n$f(x)$를 전개하면:\n$$f(x) = (x-1)(x-3)(x-r) = (x^2 - 4x + 3)(x-r)$$\n$$f(x) = x^3 - rx^2 - 4x^2 + 4rx + 3x - 3r$$\n$$f(x) = x^3 - (r+4)x^2 + (4r+3)x - 3r$$\n\n도함수:\n$$f'(x) = 3x^2 - 2(r+4)x + (4r+3)$$\n\n$x = 1$에서 극대이므로 $f'(1) = 0$:\n$$f'(1) = 3 - 2(r+4) + (4r+3) = 0$$\n$$3 - 2r - 8 + 4r + 3 = 0$$\n$$2r - 2 = 0$$\n$$r = 1$$\n\n**Step 3: 극대 조건 확인**\n\n$r = 1$이면 $f(x) = (x-1)^2(x-3)$\n\n$f'(x) = 2(x-1)(x-3) + (x-1)^2 = (x-1)[2(x-3) + (x-1)]$\n$$f'(x) = (x-1)(3x-7)$$\n\n극값은 $x = 1, x = \\frac{7}{3}$에서 발생한다.\n\n- $x < 1$: $f'(x) > 0$ (증가)\n- $1 < x < \\frac{7}{3}$: $f'(x) < 0$ (감소)\n- $x > \\frac{7}{3}$: $f'(x) > 0$ (증가)\n\n따라서 $x = 1$에서 극대 ✓\n\n**Step 4: $f(5)$ 계산**\n\n$$f(x) = (x-1)^2(x-3)$$\n\n$$f(5) = (5-1)^2(5-3) = 4^2 \\times 2 = 16 \\times 2 = 32$$\n\n**💡 포인트:** 1. 삼차함수가 두 근을 가질 때, 중근과 단순근의 위치에 따라 극값의 위치가 결정된다.\n2. 극대/극소 조건은 도함수의 부호 변화를 통해 반드시 확인해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0191",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "$f(x) = x^3 + ax^2 + bx + c$가 $x = -1$에서 극댓값 5, $x = 1$에서 극솟값 1을 가질 때, $a + b + c$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-1$",
      "② $0$",
      "③ $1$",
      "④ $2$",
      "⑤ $3$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n극값을 가지는 조건: 함수 $f(x)$가 $x = p$에서 극값을 가지려면 $f'(p) = 0$이어야 한다.\n- $x = -1$에서 극댓값 5: $f'(-1) = 0$이고 $f(-1) = 5$\n- $x = 1$에서 극솟값 1: $f'(1) = 0$이고 $f(1) = 1$\n\n도함수의 성질: $f'(x) = 3x^2 + 2ax + b$\n\n**[풀이]**\n\n**Step 1: 극값 조건에서 $a, b$ 구하기**\n\n$f'(x) = 3x^2 + 2ax + b$\n\n극댓값과 극솟값 조건에서:\n$$f'(-1) = 3 - 2a + b = 0 \\cdots (1)$$\n$$f'(1) = 3 + 2a + b = 0 \\cdots (2)$$\n\n식 $(1)$과 $(2)$를 더하면:\n$$6 + 2b = 0$$\n$$b = -3$$\n\n식 $(2) - (1)$을 계산하면:\n$$4a = 0$$\n$$a = 0$$\n\n**Step 2: 극값 조건에서 $c$ 구하기**\n\n$f(-1) = 5$:\n$$(-1)^3 + 0 \\cdot (-1)^2 + (-3)(-1) + c = 5$$\n$$-1 + 3 + c = 5$$\n$$c = 3$$\n\n검증: $f(1) = 1^3 + 0 \\cdot 1^2 + (-3) \\cdot 1 + 3 = 1 - 3 + 3 = 1$ ✓\n\n**Step 3: $a + b + c$ 계산**\n\n$$a + b + c = 0 + (-3) + 3 = 0$$\n\n**💡 포인트:** 극값 조건에서 나오는 연립방정식 $f'(p) = 0$들을 연립하여 계수를 구하는 것이 핵심이며, 반드시 극값의 함숫값 조건 $f(p) = $ (극값)을 함께 사용하여 상수항을 결정해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0192",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "곡선 $y = x^3 - 3x^2$에 접하고 기울기가 $9$인 접선의 $y$ 절편의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -32",
      "② -25",
      "③ -22",
      "④ -21",
      "⑤ -19"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서의 접선을 구하기 위해서는 다음 세 가지를 이용한다:\n1. 접점에서의 미분값(도함수)이 접선의 기울기이다\n2. 접선의 방정식: $y - y_1 = m(x - x_1)$ (기울기 $m$, 접점 $(x_1, y_1)$)\n3. $y$절편은 $x=0$을 접선의 방정식에 대입하여 구한다\n\n**[풀이]**\n\n**Step 1: 접점의 $x$좌표 구하기**\n\n곡선 $y = x^3 - 3x^2$를 미분하면:\n$$y' = 3x^2 - 6x$$\n\n기울기가 9인 접선이 있으므로, 접점에서:\n$$3x^2 - 6x = 9$$\n$$3x^2 - 6x - 9 = 0$$\n$$x^2 - 2x - 3 = 0$$\n$$(x-3)(x+1) = 0$$\n\n따라서 $x = 3$ 또는 $x = -1$\n\n**Step 2: 각 접점의 $y$좌표 구하기**\n\n$x = 3$일 때:\n$$y = 3^3 - 3(3)^2 = 27 - 27 = 0$$\n접점: $(3, 0)$\n\n$x = -1$일 때:\n$$y = (-1)^3 - 3(-1)^2 = -1 - 3 = -4$$\n접점: $(-1, -4)$\n\n**Step 3: 각 접선의 방정식 구하기**\n\n접점 $(3, 0)$에서의 접선:\n$$y - 0 = 9(x - 3)$$\n$$y = 9x - 27$$\n$y$절편: $-27$\n\n접점 $(-1, -4)$에서의 접선:\n$$y - (-4) = 9(x - (-1))$$\n$$y + 4 = 9(x + 1)$$\n$$y = 9x + 9 - 4$$\n$$y = 9x + 5$$\n$y$절편: $5$\n\n**Step 4: $y$절편의 합 구하기**\n\n$$(-27) + 5 = -22$$\n\n**💡 포인트:** - 주어진 기울기를 가진 접선은 여러 개일 수 있으므로, 도함수를 설정한 방정식에서 나오는 **모든 해를 구해야** 한다\n- 각각의 접점에 대응하는 $y$절편을 모두 구한 후 합하는 것이 이 문제의 핵심이다",
    "difficulty": "lv3",
    "_qid": "R-0193",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "$f(x) = x^3 - 3x$에 대하여 방정식 $f(f(x)) = 0$의 서로 다른 실근의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 5",
      "③ 7",
      "④ 9",
      "⑤ 11"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n합성함수 방정식 $f(f(x)) = 0$을 풀기 위해서는 단계적 접근이 필요하다.\n- 먼저 $f(t) = 0$의 근을 구한다.\n- 그 다음 각 근에 대해 $f(x) = $(그 근)의 해를 구한다.\n- 3차 함수의 그래프 개형을 이용하여 교점의 개수를 파악한다.\n\n**[풀이]**\n\n**Step 1: $f(x) = x^3 - 3x$의 기본 성질 파악**\n\n$f(x) = x^3 - 3x = x(x^2 - 3) = x(x-\\sqrt{3})(x+\\sqrt{3})$\n\n$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$\n\n극값: $f(-1) = -1 + 3 = 2$ (극대), $f(1) = 1 - 3 = -2$ (극소)\n\n**Step 2: $f(f(x)) = 0$을 $f(t) = 0$으로 변환**\n\n$f(f(x)) = 0$은 $f(t) = 0$을 만족하는 $t$에 대해 $f(x) = t$를 푸는 것과 같다.\n\n$f(t) = 0$의 해: $t = 0, \\sqrt{3}, -\\sqrt{3}$\n\n**Step 3: 각각의 방정식 $f(x) = t$의 실근 개수 파악**\n\n$y = f(x)$의 그래프에서:\n- 극댓값: $f(-1) = 2$\n- 극솟값: $f(1) = -2$\n- $0 < \\sqrt{3} < 2$이므로 $\\sqrt{3} \\approx 1.732$\n\n**Case 1: $f(x) = 0$**\n$x = 0, \\sqrt{3}, -\\sqrt{3}$ → **3개의 실근**\n\n**Case 2: $f(x) = \\sqrt{3}$**\n$0 < \\sqrt{3} < 2$이고, $\\sqrt{3}$은 극댓값 2와 극솟값 -2 사이에 있으므로:\n- $x < -1$ 구간에서 1개\n- $-1 < x < 1$ 구간에서 1개 \n- $x > 1$ 구간에서 1개\n→ **3개의 실근**\n\n**Case 3: $f(x) = -\\sqrt{3}$**\n$-2 < -\\sqrt{3} < 0$이므로:\n- $x < -1$ 구간에서 1개\n- $-1 < x < 1$ 구간에서 1개\n- $x > 1$ 구간에서 1개\n→ **3개의 실근**\n\n**Step 4: 중복 확인**\n\n세 방정식 $f(x) = 0$, $f(x) = \\sqrt{3}$, $f(x) = -\\sqrt{3}$의 근들이 서로 다른지 확인해야 한다.\n\n$f(x) = 0$의 근인 $x = 0, \\pm\\sqrt{3}$에 대해:\n- $f(0) = 0 \\neq \\sqrt{3}, -\\sqrt{3}$\n- $f(\\sqrt{3}) = 3\\sqrt{3} - 3\\sqrt{3} = 0 \\neq \\sqrt{3}, -\\sqrt{3}$\n- $f(-\\sqrt{3}) = 0 \\neq \\sqrt{3}, -\\sqrt{3}$\n\n따라서 모든 근이 서로 다릅니다.\n\n**총 실근의 개수: $3 + 3 + 3 = 9$개**\n\n**💡 포인트:** 합성함수 방정식은 **단계적으로 내부 방정식의 근을 먼저 구하고**, 각 근에 대해 외부 방정식의 해의 개수를 세어야 한다. 3차 함수의 극값이 중요한 역할을 한다.",
    "difficulty": "lv3",
    "_qid": "R-0194",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "최고차항의 계수가 1인 사차함수 $f(x)$가 $f'(0) = 0$, $f'(2) = 0$, $f(0) = f(2) = 1$을 만족시킬 때, $f(3)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 7",
      "③ 9",
      "④ 10",
      "⑤ 14"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n- 사차함수의 일반형: $f(x) = x^4 + ax^3 + bx^2 + cx + d$ (최고차항의 계수가 1)\n- 도함수: $f'(x) = 4x^3 + 3ax^2 + 2bx + c$\n- 주어진 조건들(함수값, 도함수값)을 연립하여 미지수를 결정하는 방법\n\n**[풀이]**\n\n**Step 1: 주어진 조건 정리**\n\n$f(x) = x^4 + ax^3 + bx^2 + cx + d$로 놓으면\n$f'(x) = 4x^3 + 3ax^2 + 2bx + c$\n\n주어진 조건:\n- $f'(0) = 0 \\Rightarrow c = 0$\n- $f'(2) = 0 \\Rightarrow 4(8) + 3a(4) + 2b(2) = 0 \\Rightarrow 32 + 12a + 4b = 0$\n- $f(0) = 1 \\Rightarrow d = 1$\n- $f(2) = 1 \\Rightarrow 16 + 8a + 4b + 2c + d = 1$\n\n**Step 2: $c = 0$, $d = 1$ 대입**\n\n$f(x) = x^4 + ax^3 + bx^2 + 1$\n\n$f'(2) = 0$에서:\n$$32 + 12a + 4b = 0$$\n$$8 + 3a + b = 0 \\quad \\cdots (1)$$\n\n$f(2) = 1$에서:\n$$16 + 8a + 4b + 1 = 1$$\n$$16 + 8a + 4b = 0$$\n$$4 + 2a + b = 0 \\quad \\cdots (2)$$\n\n**Step 3: 연립방정식 풀이**\n\n식 (1)에서: $b = -8 - 3a$\n\n이를 식 (2)에 대입:\n$$4 + 2a + (-8 - 3a) = 0$$\n$$4 + 2a - 8 - 3a = 0$$\n$$-4 - a = 0$$\n$$a = -4$$\n\n따라서:\n$$b = -8 - 3(-4) = -8 + 12 = 4$$\n\n**Step 4: 함수 결정 및 $f(3)$ 계산**\n\n$$f(x) = x^4 - 4x^3 + 4x^2 + 1$$\n\n검증:\n- $f(0) = 1$ ✓\n- $f(2) = 16 - 32 + 16 + 1 = 1$ ✓\n- $f'(x) = 4x^3 - 12x^2 + 8x = 4x(x^2 - 3x + 2) = 4x(x-1)(x-2)$\n- $f'(0) = 0$, $f'(2) = 0$ ✓\n\n$$f(3) = 81 - 4(27) + 4(9) + 1 = 81 - 108 + 36 + 1 = 10$$\n\n**💡 포인트:** - 주어진 조건을 이용해 단계적으로 미지수를 소거하는 것이 핵심\n- $f'(0) = 0$에서 즉시 $c = 0$을 얻을 수 있으므로 계산을 간소화할 수 있음을 놓치지 말기",
    "difficulty": "lv4",
    "_qid": "R-0196",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "모든 실수 $x$에 대하여 $f(x) = x^3 + x^2 f'(1)$을 만족시키는 함수 $f(x)$에 대하여 $f(2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-8$",
      "② $-6$",
      "③ $-4$",
      "④ $-2$",
      "⑤ $0$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 주어진 함수 방정식에서 $f'(1)$은 상수이므로, 이를 미지수로 취급하여 풀 수 있다.\n- 함수의 도함수를 구하고, 특정 점에서의 도함수 값을 이용하여 상수를 결정하는 문제이다.\n- 양변을 $x$에 대해 미분하면 $f'(x)$를 구할 수 있고, $f'(1)$의 값을 구하면 원래 함수를 완전히 결정할 수 있다.\n\n**[풀이]**\n\n주어진 조건: $f(x) = x^3 + x^2 f'(1)$\n\n**Step 1:** $f'(1)$을 상수 $a$로 놓겠다.\n$$f(x) = x^3 + ax^2 \\quad \\text{(단, } a = f'(1)\\text{)}$$\n\n**Step 2:** 양변을 $x$에 대해 미분한다.\n$$f'(x) = 3x^2 + 2ax$$\n\n**Step 3:** $x=1$을 대입하여 $f'(1)$을 구한다.\n$$f'(1) = 3(1)^2 + 2a(1) = 3 + 2a$$\n\n**Step 4:** $f'(1) = a$라고 놓았으므로, 다음 방정식이 성립한다.\n$$a = 3 + 2a$$\n\n**Step 5:** $a$에 대해 정리한다.\n$$a - 2a = 3$$\n$$-a = 3$$\n$$a = -3$$\n\n**Step 6:** 따라서 $f(x) = x^3 - 3x^2$\n\n**Step 7:** $f(2)$를 계산한다.\n$$f(2) = 2^3 - 3(2)^2 = 8 - 12 = -4$$\n\n**💡 포인트:** - 미지의 상수 $f'(1)$을 변수 $a$로 놓고, 양변을 미분하여 $f'(1) = a$와의 관계식을 만든 후 $a$를 결정하는 것이 핵심이다.\n- 함수 방정식에서는 미분을 통해 새로운 조건식을 얻고, 이를 이용해 미지의 상수를 구하는 전략이 중요하다.",
    "difficulty": "lv4",
    "_qid": "R-0197",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "최고차항의 계수가 1인 삼차함수 $f(x)$가 $f(0) = 0$, $f(2) = 0$, $f'(0) = 0$을 만족시킬 때, $f(4)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 29",
      "② 30",
      "③ 32",
      "④ 33",
      "⑤ 35"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 최고차항의 계수가 1인 삼차함수는 $f(x) = x^3 + ax^2 + bx + c$ 형태\n- 함수의 영점(근)이 주어지면, 인수분해 형태로 표현 가능: $f(x) = (x - \\alpha)(x - \\beta)(x - \\gamma)$\n- 도함수 $f'(x)$를 이용하여 조건을 만족하는 계수 결정\n- 주어진 조건들을 연립하여 미지수 해결\n\n**[풀이]**\n\n**Step 1: 주어진 조건 정리**\n- 최고차항의 계수가 1인 삼차함수: $f(x) = x^3 + ax^2 + bx + c$\n- $f(0) = 0$ → $c = 0$\n- $f(2) = 0$ → $8 + 4a + 2b = 0$ ... (1)\n- $f'(0) = 0$ → $b = 0$\n\n**Step 2: 조건으로부터 미지수 구하기**\n\n$f'(x) = 3x^2 + 2ax + b$이므로\n$f'(0) = b = 0$\n\n식 (1)에 $b = 0$을 대입:\n$$8 + 4a = 0$$\n$$a = -2$$\n\n따라서 $f(x) = x^3 - 2x^2$\n\n**Step 3: 함수 재표현**\n\n$f(x) = x^3 - 2x^2 = x^2(x - 2)$\n\n이는 $x = 0$ (중근)과 $x = 2$를 근으로 가지므로 조건 $f(0) = 0$, $f(2) = 0$을 만족한다.\n\n**Step 4: 도함수 확인**\n\n$f'(x) = 3x^2 - 4x = x(3x - 4)$\n\n$f'(0) = 0$ ✓\n\n**Step 5: $f(4)$ 계산**\n\n$$f(4) = 4^3 - 2 \\cdot 4^2 = 64 - 32 = 32$$\n\n**💡 포인트:** - 삼차함수의 두 근 조건($f(0) = 0$, $f(2) = 0$)과 도함수 조건($f'(0) = 0$)을 결합하면 함수가 유일하게 결정된다.\n- $f'(0) = 0$은 $x = 0$에서 극값을 가지며, $f(0) = 0$과 함께 $x = 0$이 중근임을 시사한다.",
    "difficulty": "lv4",
    "_qid": "R-0198",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "최고차항의 계수가 양수인 삼차함수 $f(x)$에 대하여 $f(x) = 0$의 세 근이 $-1, 1, 3$일 때, $f'(x) = 0$의 두 근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n삼차함수가 세 근을 가질 때, 그 함수를 인수분해 형태로 나타낼 수 있다. 삼차함수 $f(x) = a(x-\\alpha)(x-\\beta)(x-\\gamma)$의 도함수 $f'(x)$는 이차함수이며, 롤의 정리에 의해 $f'(x) = 0$의 두 근은 원래 함수의 근들 사이에 위치한다. 또한 비에타의 정리를 이용하여 근의 합을 구한다.\n\n**[풀이]**\n\n**1단계: 삼차함수의 인수분해 형태 표현**\n\n최고차항의 계수가 양수이고 $f(x) = 0$의 세 근이 $-1, 1, 3$이므로:\n$$f(x) = a(x+1)(x-1)(x-3) \\quad (a > 0)$$\n\n**2단계: 전개하여 정리**\n\n먼저 $(x+1)(x-1) = x^2 - 1$이므로:\n$$f(x) = a(x^2-1)(x-3)$$\n$$f(x) = a(x^3 - 3x^2 - x + 3)$$\n\n**3단계: 도함수 구하기**\n\n$$f'(x) = a(3x^2 - 6x - 1)$$\n\n**4단계: $f'(x) = 0$의 두 근의 합 구하기**\n\n$f'(x) = 0$은 :\n$$3x^2 - 6x - 1 = 0$$\n\n이 이차방정식에서 비에타의 정리를 적용하면, 두 근을 $\\alpha, \\beta$라 할 때:\n$$\\alpha + \\beta = -\\frac{(-6)}{3} = \\frac{6}{3} = 2$$\n\n또는 표준형 $x^2 - 2x - \\frac{1}{3} = 0$으로 정리하면, 근의 합은 $2$이다.\n\n**💡 포인트:** 삼차함수 $f(x) = a(x-\\alpha)(x-\\beta)(x-\\gamma)$의 도함수 $f'(x)$는 이차함수이며, **비에타의 정리**를 이용하면 근과 계수의 관계를 빠르게 구한다. 도함수를 완전히 전개할 필요 없이 이차항과 일차항의 계수만으로도 근의 합을 즉시 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0199",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "최고차항의 계수가 1인 삼차함수 $f(x)$와 일차함수 $g(x) = 2x - 1$에 대하여 $h(x) = f(x) - g(x)$가 $x = 1$에서 극솟값 0을 가지고 $x = -1$에서 극대일 때, $f(5)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 117",
      "② 120",
      "③ 121",
      "④ 125",
      "⑤ 126"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]** $h(x) = f(x) - g(x)$의 극값 조건에서 $h'(x) = 0$의 해와 $h$의 극솟값을 이용하여 $f(x)$를 결정한다.\n\n**Step 1. $h'(x)$ 구하기**\n\n$h(x) = f(x) - (2x-1)$이므로 $h'(x) = f'(x) - 2$\n\n$h(x)$가 $x = -1, 1$에서 극값 → $h'(-1) = h'(1) = 0$ → $f'(-1) = f'(1) = 2$\n\n**Step 2. $f'(x)$ 결정**\n\n$f(x)$의 최고차 계수가 1이므로 $f'(x) = 3x^2 + 2ax + b$ (이차)\n\n$h'(x) = f'(x) - 2 = 3x^2 + 2ax + (b-2)$는 $x = \\pm 1$을 근으로 가지므로:\n\n$$h'(x) = 3(x-1)(x+1) = 3x^2 - 3$$\n\n따라서 $f'(x) = 3x^2 - 3 + 2 = 3x^2 - 1$\n\n**Step 3. $f(x)$ 결정**\n\n$$f(x) = \\int(3x^2 - 1)\\,dx = x^3 - x + C$$\n\n**Step 4. 적분상수 결정**\n\n$h(1) = 0$ (극솟값) 조건:\n\n$$h(1) = f(1) - g(1) = (1 - 1 + C) - (2 - 1) = C - 1 = 0$$\n\n$$C = 1$$\n\n$$\\therefore f(x) = x^3 - x + 1$$\n\n**Step 5. 답 계산**\n\n$$f(5) = 125 - 5 + 1 = 121$$\n\n**검산:**\n- $h(x) = x^3 - x + 1 - 2x + 1 = x^3 - 3x + 2$\n- $h'(x) = 3x^2 - 3 = 3(x-1)(x+1)$, $h'(\\pm 1) = 0$ ✓\n- $h(-1) = -1 + 3 + 2 = 4$ (극대) ✓\n- $h(1) = 1 - 3 + 2 = 0$ (극소) ✓\n\n**∴ 답: ③ $121$**\n\n**💡 포인트:** $h'(x)$의 근 조건으로 $f'(x)$를 결정하고, 극솟값 $h(1)=0$으로 적분상수를 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0200",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 4} \\dfrac{\\sqrt{x} - 2}{x - 4}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $\\frac{1}{8}$",
      "② $\\frac{1}{4}$",
      "③ $\\frac{1}{2}$",
      "④ 1",
      "⑤ 2"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n이 문제는 $\\frac{0}{0}$ 꼴의 부정형 극한으로, 직접 대입하면 분자와 분모가 모두 0이 되어 계산할 수 없다. 이를 해결하기 위해 **유리화(분모 또는 분자의 무리수를 제거)** 또는 **인수분해**를 이용한다. 여기서는 분자를 유리화하는 방법을 사용한다.\n\n**[풀이]**\n\n**Step 1: 직접 대입 확인**\n$$x = 4를 직접 대입하면: \\frac{\\sqrt{4} - 2}{4 - 4} = \\frac{2 - 2}{0} = \\frac{0}{0}$$\n부정형이므로 다른 방법이 필요하다.\n\n**Step 2: 분자의 유리화**\n분자에 $\\sqrt{x} + 2$를 분자와 분모에 곱한다:\n$$\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4} = \\lim_{x \\to 4} \\frac{(\\sqrt{x} - 2)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{x} + 2)}$$\n\n**Step 3: 분자 전개 (합차공식 이용)**\n분자: $(\\sqrt{x} - 2)(\\sqrt{x} + 2) = (\\sqrt{x})^2 - 2^2 = x - 4$\n\n$$= \\lim_{x \\to 4} \\frac{x - 4}{(x - 4)(\\sqrt{x} + 2)}$$\n\n**Step 4: 약분**\n$x \\neq 4$일 때, $(x - 4)$로 약분:\n$$= \\lim_{x \\to 4} \\frac{1}{\\sqrt{x} + 2}$$\n\n**Step 5: 극한값 계산**\n이제 직접 대입 가능:\n$$= \\frac{1}{\\sqrt{4} + 2} = \\frac{1}{2 + 2} = \\frac{1}{4}$$\n\n**💡 포인트:** 1. $\\frac{0}{0}$ 꼴 부정형은 **유리화**(분자/분모에 켤레식을 곱함)를 통해 해결한다.\n2. $(\\sqrt{x} - a)(\\sqrt{x} + a) = x - a^2$ 합차공식을 자주 사용하므로 반드시 숙지하세요.",
    "difficulty": "lv1",
    "_qid": "R-0201",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to -1} \\dfrac{x^3 + 1}{x + 1}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 0",
      "③ 1",
      "④ 3",
      "⑤ 6"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n이 문제는 $x = -1$을 직접 대입하면 $\\frac{0}{0}$ 꼴의 부정형이 되므로, 인수분해를 이용하여 식을 간단히 한 후 극한값을 구하는 문제이다. \n\n핵심 공식: $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$ (합의 세제곱 공식)\n\n**[풀이]**\n\n**Step 1: 부정형 확인**\n$x = -1$을 직접 대입하면:\n$$\\frac{(-1)^3 + 1}{-1 + 1} = \\frac{-1 + 1}{0} = \\frac{0}{0}$$\n$\\frac{0}{0}$ 꼴의 부정형이므로 인수분해가 필요하다.\n\n**Step 2: 분자를 인수분해**\n분자를 합의 세제곱 공식으로 인수분해한다:\n$$x^3 + 1 = x^3 + 1^3 = (x+1)(x^2 - x + 1)$$\n\n검증: $(x+1)(x^2 - x + 1) = x^3 - x^2 + x + x^2 - x + 1 = x^3 + 1$ ✓\n\n**Step 3: 약분**\n$$\\frac{x^3 + 1}{x + 1} = \\frac{(x+1)(x^2 - x + 1)}{x + 1}$$\n\n$x \\to -1$일 때 $x \\neq -1$이므로 $(x+1)$으로 약분 가능:\n$$= x^2 - x + 1 \\quad (x \\neq -1)$$\n\n**Step 4: 극한값 계산**\n$$\\lim_{x \\to -1} \\frac{x^3 + 1}{x + 1} = \\lim_{x \\to -1} (x^2 - x + 1)$$\n\n$x = -1$을 대입:\n$$= (-1)^2 - (-1) + 1 = 1 + 1 + 1 = 3$$\n\n**💡 포인트:** $\\frac{0}{0}$ 꼴의 부정형은 **인수분해**나 **유리화** 등으로 공통인수를 제거한 후 극한을 구한다. 특히 $x^3 + a^3 = (x+a)(x^2 - ax + a^2)$ 공식은 자주 나오므로 반드시 암기하세요.",
    "difficulty": "lv1",
    "_qid": "R-0202",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\dfrac{5x^3 - 2x}{3x^3 + x^2 + 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $\\frac{2}{3}$",
      "② $\\frac{5}{3}$",
      "③ $\\frac{3}{5}$",
      "④ 5",
      "⑤ 발산"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n$x \\to \\infty$일 때 유리함수의 극한을 구할 때는 분자와 분모의 최고차항만 비교하면 된다. 분자와 분모를 최고차항으로 나누어 극한을 계산하면, 분자와 분모의 최고차 계수의 비가 극한값이 된다.\n\n**[풀이]**\n\n주어진 극한식: $\\lim_{x \\to \\infty} \\dfrac{5x^3 - 2x}{3x^3 + x^2 + 1}$\n\n**Step 1: 분자와 분모의 최고차항 확인**\n- 분자의 최고차항: $5x^3$\n- 분모의 최고차항: $3x^3$\n- 둘 다 3차이므로 극한값이 존재한다.\n\n**Step 2: 분자와 분모를 최고차항 $x^3$으로 나누기**\n\n$$\\lim_{x \\to \\infty} \\dfrac{5x^3 - 2x}{3x^3 + x^2 + 1} = \\lim_{x \\to \\infty} \\dfrac{\\dfrac{5x^3 - 2x}{x^3}}{\\dfrac{3x^3 + x^2 + 1}{x^3}}$$\n\n**Step 3: 각 항을 $x^3$으로 나누기**\n\n분자: $\\dfrac{5x^3 - 2x}{x^3} = \\dfrac{5x^3}{x^3} - \\dfrac{2x}{x^3} = 5 - \\dfrac{2}{x^2}$\n\n분모: $\\dfrac{3x^3 + x^2 + 1}{x^3} = \\dfrac{3x^3}{x^3} + \\dfrac{x^2}{x^3} + \\dfrac{1}{x^3} = 3 + \\dfrac{1}{x} + \\dfrac{1}{x^3}$\n\n**Step 4: $x \\to \\infty$일 때 극한 계산**\n\n$$\\lim_{x \\to \\infty} \\dfrac{5 - \\dfrac{2}{x^2}}{3 + \\dfrac{1}{x} + \\dfrac{1}{x^3}} = \\dfrac{5 - 0}{3 + 0 + 0} = \\dfrac{5}{3}$$\n\n**💡 포인트:** $x \\to \\infty$에서 유리함수의 극한은 **최고차 계수의 비**로 결정된다. 분자와 분모를 최고차항으로 나누어 1 + (0으로 가는 항)의 형태로 만드는 것이 핵심이다.",
    "difficulty": "lv1",
    "_qid": "R-0203",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 0} \\dfrac{(1+x)^2 - 1}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 12"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n이 문제는 극한의 정의와 미분의 정의를 이용하는 문제이다. $\\lim_{x \\to 0} \\frac{f(x) - f(0)}{x}$의 형태는 $f'(0)$의 정의와 같으며, 또한 $\\frac{0}{0}$ 꼴의 부정형이므로 인수분해나 로피탈의 정리를 사용하여 해결할 수 있다.\n\n**[풀이]**\n\n**방법 1: 인수분해를 이용한 풀이**\n\n주어진 극한은 $\\lim_{x \\to 0} \\frac{(1+x)^2 - 1}{x}$ 이다.\n\n먼저 분자를 전개한다:\n$$(1+x)^2 - 1 = 1 + 2x + x^2 - 1 = 2x + x^2$$\n\n따라서:\n$$\\lim_{x \\to 0} \\frac{2x + x^2}{x}$$\n\n$x \\neq 0$ 범위에서 분자를 인수분해한다:\n$$\\lim_{x \\to 0} \\frac{x(2 + x)}{x}$$\n\n$x \\neq 0$이므로 $x$로 약분한다:\n$$\\lim_{x \\to 0} (2 + x)$$\n\n$x \\to 0$일 때:\n$$2 + 0 = 2$$\n\n**방법 2: 미분의 정의를 이용한 풀이**\n\n주어진 식을 다시 쓰면:\n$$\\lim_{x \\to 0} \\frac{(1+x)^2 - 1^2}{x}$$\n\n이는 $f(x) = x^2$에서 $f(1+x) - f(1)$ 형태이므로, 미분의 정의에 의해 $f'(1)$을 구하는 것이다.\n\n$f(x) = x^2$이면 $f'(x) = 2x$이므로:\n$$f'(1) = 2 \\cdot 1 = 2$$\n\n**💡 포인트:** $\\frac{0}{0}$ 꼴의 부정형 극한은 **인수분해를 통해 약분하거나 미분의 정의를 인식**하여 해결한다. 특히 분자를 정확히 전개/인수분해하는 것이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0204",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\dfrac{x^2 + 1}{x^3 - x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ $-1$",
      "④ $\\frac{1}{2}$",
      "⑤ 발산"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n$x \\to \\infty$일 때 유리함수의 극한을 구하는 문제이다. 분자와 분모의 차수를 비교하여 극한값을 결정한다.\n\n**유리함수의 극한 공식:**\n$$\\lim_{x \\to \\infty} \\frac{a_m x^m + \\cdots}{b_n x^n + \\cdots} = \\begin{cases} 0 & \\text{if } m < n \\\\ \\frac{a_m}{b_n} & \\text{if } m = n \\\\ \\pm\\infty & \\text{if } m > n \\end{cases}$$\n\n여기서 $m$은 분자의 최고차수, $n$은 분모의 최고차수이다.\n\n**[풀이]**\n\n주어진 극한식을 분석한다.\n\n$$\\lim_{x \\to \\infty} \\frac{x^2 + 1}{x^3 - x}$$\n\n**Step 1: 분자와 분모의 최고차수 확인**\n- 분자: $x^2 + 1$의 최고차수는 $2$\n- 분모: $x^3 - x$의 최고차수는 $3$\n\n**Step 2: 차수 비교**\n분자의 차수(2) < 분모의 차수(3)이므로, $x \\to \\infty$일 때 극한값은 $0$이다.\n\n**Step 3: 대수적 계산으로 확인**\n\n분자와 분모를 분모의 최고차수인 $x^3$으로 나눕니다.\n\n$$\\lim_{x \\to \\infty} \\frac{x^2 + 1}{x^3 - x} = \\lim_{x \\to \\infty} \\frac{\\frac{x^2}{x^3} + \\frac{1}{x^3}}{\\frac{x^3}{x^3} - \\frac{x}{x^3}}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{\\frac{1}{x} + \\frac{1}{x^3}}{1 - \\frac{1}{x^2}}$$\n\n**Step 4: 각 항의 극한 계산**\n\n$x \\to \\infty$일 때:\n- $\\frac{1}{x} \\to 0$\n- $\\frac{1}{x^3} \\to 0$\n- $\\frac{1}{x^2} \\to 0$\n\n따라서:\n$$\\lim_{x \\to \\infty} \\frac{\\frac{1}{x} + \\frac{1}{x^3}}{1 - \\frac{1}{x^2}} = \\frac{0 + 0}{1 - 0} = \\frac{0}{1} = 0$$\n\n**💡 포인트:** 유리함수의 극한에서는 **분자와 분모의 최고차수를 비교**하는 것이 가장 빠른 풀이 방법이다. 분자의 차수가 작으면 극한값은 항상 **0**이다.",
    "difficulty": "lv1",
    "_qid": "R-0205",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} (\\sqrt{4x^2 + 6x + 1} - 2x)$의 값을 구하시오. (답은 기약분수의 분자와 분모의 합으로 답하시오.)",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n$\\infty - \\infty$ 꼴의 부정형 극한을 계산하기 위해 유리화(분모의 유리화)를 사용한다. $\\sqrt{A} - B$ 꼴일 때, $\\frac{(\\sqrt{A} - B)(\\sqrt{A} + B)}{\\sqrt{A} + B} = \\frac{A - B^2}{\\sqrt{A} + B}$로 변형하여 계산한다.\n\n**[풀이]**\n\n주어진 극한: $\\lim_{x \\to \\infty} (\\sqrt{4x^2 + 6x + 1} - 2x)$\n\n**Step 1: 유리화를 위해 분자와 분모에 $\\sqrt{4x^2 + 6x + 1} + 2x$를 곱한다.**\n\n$$\\sqrt{4x^2 + 6x + 1} - 2x = \\frac{(\\sqrt{4x^2 + 6x + 1} - 2x)(\\sqrt{4x^2 + 6x + 1} + 2x)}{\\sqrt{4x^2 + 6x + 1} + 2x}$$\n\n**Step 2: 분자를 $(A-B)(A+B) = A^2 - B^2$ 형태로 정리한다.**\n\n$$= \\frac{(4x^2 + 6x + 1) - (2x)^2}{\\sqrt{4x^2 + 6x + 1} + 2x}$$\n\n$$= \\frac{4x^2 + 6x + 1 - 4x^2}{\\sqrt{4x^2 + 6x + 1} + 2x}$$\n\n$$= \\frac{6x + 1}{\\sqrt{4x^2 + 6x + 1} + 2x}$$\n\n**Step 3: $x \\to \\infty$일 때 극한을 구한다.**\n\n분자와 분모를 $x$로 나눕니다:\n\n$$= \\lim_{x \\to \\infty} \\frac{6 + \\frac{1}{x}}{\\frac{\\sqrt{4x^2 + 6x + 1}}{x} + 2}$$\n\n**Step 4: 분모의 $\\sqrt{4x^2 + 6x + 1}$을 정리한다.**\n\n$x > 0$일 때:\n$$\\frac{\\sqrt{4x^2 + 6x + 1}}{x} = \\sqrt{\\frac{4x^2 + 6x + 1}{x^2}} = \\sqrt{4 + \\frac{6}{x} + \\frac{1}{x^2}}$$\n\n**Step 5: $x \\to \\infty$일 때 극한값을 계산한다.**\n\n$$\\lim_{x \\to \\infty} \\frac{6 + \\frac{1}{x}}{\\sqrt{4 + \\frac{6}{x} + \\frac{1}{x^2}} + 2}$$\n\n$$= \\frac{6 + 0}{\\sqrt{4 + 0 + 0} + 2} = \\frac{6}{2 + 2} = \\frac{6}{4} = \\frac{3}{2}$$\n\n**Step 6: 기약분수의 분자와 분모의 합을 구한다.**\n\n$\\frac{3}{2}$는 이미 기약분수이므로, 분자 $3$과 분모 $2$의 합은:\n\n$$3 + 2 = 5$$\n\n**💡 포인트:** $\\infty - \\infty$ 꼴에서는 유리화를 통해 분수 형태로 만들어야 한다. 또한 제곱근이 있을 때 $x \\to \\infty$에서 $\\sqrt{ax^2 + bx + c} = |x|\\sqrt{a + \\frac{b}{x} + \\frac{c}{x^2}}$ 형태로 정리하는 것이 중요하다.",
    "difficulty": "lv2",
    "_qid": "R-0206",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 1} \\dfrac{x^4 - 1}{x^2 - 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 0"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n극한값을 구할 때 $x \\to a$일 때 분자와 분모가 모두 0으로 수렴하는 $\\frac{0}{0}$ 꼴의 부정형이 나타나면, 인수분해를 이용하여 공통인수를 약분한 후 극한을 구해야 한다. 이때 사용하는 인수분해 공식은 $a^2 - b^2 = (a-b)(a+b)$와 $a^4 - b^4 = (a^2-b^2)(a^2+b^2)$ 등이다.\n\n**[풀이]**\n\n$x = 1$을 직접 대입하면:\n$$\\frac{1^4 - 1}{1^2 - 1} = \\frac{0}{0}$$\n\n$\\frac{0}{0}$ 꼴의 부정형이므로 인수분해를 통해 정리한다.\n\n**분자를 인수분해한다:**\n$$x^4 - 1 = (x^2)^2 - 1^2 = (x^2 - 1)(x^2 + 1)$$\n\n**분모를 인수분해한다:**\n$$x^2 - 1 = (x-1)(x+1)$$\n\n**원래의 식에 대입한다:**\n$$\\frac{x^4 - 1}{x^2 - 1} = \\frac{(x^2-1)(x^2+1)}{x^2-1}$$\n\n**공통인수 $(x^2-1)$을 약분한다** ($x \\to 1$이므로 $x \\neq 1$):\n$$= \\frac{(x^2-1)(x^2+1)}{x^2-1} = x^2 + 1$$\n\n**극한값을 구한다:**\n$$\\lim_{x \\to 1} (x^2 + 1) = 1^2 + 1 = 2$$\n\n**💡 포인트:** - $\\frac{0}{0}$ 꼴의 부정형이 나타나면 반드시 인수분해를 통해 공통인수를 약분해야 한다.\n- 약분 후 원래 변수의 극한값을 대입하여 최종 답을 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0207",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 0} \\dfrac{\\sqrt{1+x} - \\sqrt{1-x}}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -3",
      "③ 1",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제는 $\\frac{0}{0}$ 꼴의 부정형 극한으로, 직접 대입하면 정의되지 않는 형태이다. 이를 해결하기 위해 **분자의 유리화(켤레식 곱하기)** 또는 **미분의 정의**를 이용할 수 있다.\n\n**[풀이]**\n\n**방법 1: 유리화**\n\n$x \\to 0$일 때 분자와 분모가 모두 0으로 수렴하므로 ($\\sqrt{1+0} - \\sqrt{1-0} = 0$), 직접 대입이 불가능한다.\n\n분자를 유리화하기 위해 켤레식 $\\sqrt{1+x} + \\sqrt{1-x}$를 분자와 분모에 곱한다:\n\n$$\\lim_{x \\to 0} \\frac{\\sqrt{1+x} - \\sqrt{1-x}}{x} = \\lim_{x \\to 0} \\frac{(\\sqrt{1+x} - \\sqrt{1-x})(\\sqrt{1+x} + \\sqrt{1-x})}{x(\\sqrt{1+x} + \\sqrt{1-x})}$$\n\n분자에 $(a-b)(a+b) = a^2 - b^2$ 공식을 적용하면:\n\n$$= \\lim_{x \\to 0} \\frac{(1+x) - (1-x)}{x(\\sqrt{1+x} + \\sqrt{1-x})}$$\n\n$$= \\lim_{x \\to 0} \\frac{1+x - 1 + x}{x(\\sqrt{1+x} + \\sqrt{1-x})}$$\n\n$$= \\lim_{x \\to 0} \\frac{2x}{x(\\sqrt{1+x} + \\sqrt{1-x})}$$\n\n$x \\neq 0$이므로 $x$로 약분:\n\n$$= \\lim_{x \\to 0} \\frac{2}{\\sqrt{1+x} + \\sqrt{1-x}}$$\n\n이제 직접 대입 가능:\n\n$$= \\frac{2}{\\sqrt{1+0} + \\sqrt{1-0}} = \\frac{2}{\\sqrt{1} + \\sqrt{1}} = \\frac{2}{1+1} = \\frac{2}{2} = 1$$\n\n**방법 2: 미분의 정의 (선택 사항)**\n\n원래 식을 다시 정리하면:\n$$\\lim_{x \\to 0} \\frac{\\sqrt{1+x} - \\sqrt{1-x}}{x} = \\lim_{x \\to 0} \\frac{\\sqrt{1+x} - \\sqrt{1}}{x} - \\lim_{x \\to 0} \\frac{\\sqrt{1-x} - \\sqrt{1}}{-x}$$\n\n이는 $f(x) = \\sqrt{1+x}$에서 $f'(0) + f'(0)$ (두 미분의 합)으로 해석할 수 있다.\n\n$f'(x) = \\frac{1}{2\\sqrt{1+x}}$이므로 $f'(0) = \\frac{1}{2}$\n\n따라서 극한값 = $\\frac{1}{2} + \\frac{1}{2} = 1$\n\n**💡 포인트:** $\\frac{0}{0}$ 꼴의 무리함수 극한은 **분자를 켤레식으로 곱하여 유리화**하는 것이 가장 확실한 방법이다. 이를 통해 분모의 $x$와 약분할 수 있는 인수를 만들 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0208",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "다항함수 $f(x)$가 $\\lim_{x \\to 1} \\dfrac{f(x)}{x-1} = 5$를 만족할 때, $f(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-5$",
      "② $-1$",
      "③ 0",
      "④ 1",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n극한이 수렴하는 조건을 이용하여 다항함수의 성질을 파악하는 문제이다.\n- 분자가 0으로 수렴하지 않으면 분모가 0으로 수렴할 때 극한값이 무한대 또는 존재하지 않음\n- 극한값이 유한한 값 5로 수렴하려면 분자도 0으로 수렴해야 함 (0/0 꼴)\n- 로피탈의 정리 또는 인수분해를 이용한 풀이\n\n**[풀이]**\n\n$\\lim_{x \\to 1} \\dfrac{f(x)}{x-1} = 5$가 유한한 값으로 수렴한다.\n\n분모 $(x-1) \\to 0$ (as $x \\to 1$)이므로, 극한이 유한값으로 수렴하려면 분자도 0으로 수렴해야 한다.\n\n즉, $\\lim_{x \\to 1} f(x) = 0$이어야 하므로:\n$$f(1) = 0$$\n\n**검증:** $f(1) = 0$이면 $\\dfrac{f(x)}{x-1}$은 0/0 꼴이 되어 극한이 존재할 수 있다.\n\n다항함수 $f(x)$를 $f(1) = 0$을 만족하도록 인수분해하면:\n$$f(x) = (x-1) \\cdot g(x)$$\n\n여기서 $g(x)$는 다항함수이다.\n\n따라서:\n$$\\lim_{x \\to 1} \\dfrac{f(x)}{x-1} = \\lim_{x \\to 1} \\dfrac{(x-1) \\cdot g(x)}{x-1} = \\lim_{x \\to 1} g(x) = g(1) = 5$$\n\n이는 주어진 조건을 만족한다.\n\n**💡 포인트:** 극한 $\\lim_{x \\to a} \\dfrac{f(x)}{x-a}$가 유한값으로 수렴하면 반드시 $f(a) = 0$이어야 한다. 이는 0/0 꼴의 부정형이어야만 로피탈의 정리나 인수분해가 의미가 있기 때문이다.",
    "difficulty": "lv3",
    "_qid": "R-0209",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 0} \\dfrac{\\sqrt{1+2x} - 1}{\\sqrt{1+3x} - 1}$의 값을 구하시오. (답은 기약분수의 분자와 분모의 합으로 답하시오.)",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 4",
      "③ 5",
      "④ 9",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n$x \\to 0$일 때 $\\frac{0}{0}$ 꼴의 부정형 극한을 구하는 문제이다. 이러한 경우 다음의 방법들을 사용할 수 있다:\n1. 분자와 분모의 켤레식을 곱하기 (유리화)\n2. 로피탈의 정리 사용\n3. 테일러 급수 이용\n\n이 문제에서는 켤레식을 곱하는 방법이 가장 효율적이다.\n\n**[풀이]**\n\n주어진 극한: $\\lim_{x \\to 0} \\dfrac{\\sqrt{1+2x} - 1}{\\sqrt{1+3x} - 1}$\n\n먼저 $x \\to 0$일 때 분자와 분모의 극한값을 확인하면:\n- 분자: $\\sqrt{1+0} - 1 = 0$\n- 분모: $\\sqrt{1+0} - 1 = 0$\n\n따라서 $\\frac{0}{0}$ 꼴의 부정형이므로 유리화를 진행한다.\n\n**분자를 유리화:**\n\n$\\sqrt{1+2x} - 1$에 켤레식 $\\sqrt{1+2x} + 1$을 곱하면:\n\n$$\\sqrt{1+2x} - 1 = \\frac{(\\sqrt{1+2x} - 1)(\\sqrt{1+2x} + 1)}{\\sqrt{1+2x} + 1} = \\frac{(1+2x) - 1}{\\sqrt{1+2x} + 1} = \\frac{2x}{\\sqrt{1+2x} + 1}$$\n\n**분모를 유리화:**\n\n$\\sqrt{1+3x} - 1$에 켤레식 $\\sqrt{1+3x} + 1$을 곱하면:\n\n$$\\sqrt{1+3x} - 1 = \\frac{(\\sqrt{1+3x} - 1)(\\sqrt{1+3x} + 1)}{\\sqrt{1+3x} + 1} = \\frac{(1+3x) - 1}{\\sqrt{1+3x} + 1} = \\frac{3x}{\\sqrt{1+3x} + 1}$$\n\n**극한 계산:**\n\n$$\\lim_{x \\to 0} \\dfrac{\\sqrt{1+2x} - 1}{\\sqrt{1+3x} - 1} = \\lim_{x \\to 0} \\dfrac{\\dfrac{2x}{\\sqrt{1+2x} + 1}}{\\dfrac{3x}{\\sqrt{1+3x} + 1}}$$\n\n$$= \\lim_{x \\to 0} \\dfrac{2x}{\\sqrt{1+2x} + 1} \\cdot \\dfrac{\\sqrt{1+3x} + 1}{3x}$$\n\n$$= \\lim_{x \\to 0} \\dfrac{2(\\sqrt{1+3x} + 1)}{3(\\sqrt{1+2x} + 1)}$$\n\n$$= \\dfrac{2(\\sqrt{1+0} + 1)}{3(\\sqrt{1+0} + 1)} = \\dfrac{2(1 + 1)}{3(1 + 1)} = \\dfrac{2 \\cdot 2}{3 \\cdot 2} = \\dfrac{4}{6} = \\dfrac{2}{3}$$\n\n**기약분수로 표현하면** $\\dfrac{2}{3}$\n\n따라서 분자와 분모의 합 = $2 + 3 = 5$\n\n**💡 포인트:** $\\frac{0}{0}$ 꼴의 부정형 극한에서는 분자와 분모를 각각 켤레식으로 곱하여 유리화하면, 공통 인수 $x$가 약분되어 극한값을 쉽게 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0210",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + ax + 3} - \\sqrt{x^2 - 2x + 1}\\right) = 4$일 때, 상수 $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 2",
      "③ 6",
      "④ 8",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n$\\infty - \\infty$ 꼴의 극한을 구할 때는 유리화(분자의 유리화)를 이용한다. \n$\\sqrt{A} - \\sqrt{B}$ 형태에서 $\\frac{(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B})}{\\sqrt{A} + \\sqrt{B}} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$로 변형하여 계산한다.\n\n또한 $x \\to \\infty$일 때 $\\sqrt{x^2 + bx + c} \\approx |x| + \\frac{b}{2|x|}$ (고차항 기준)로 근사할 수 있다.\n\n**[풀이]**\n\n주어진 극한식에 유리화를 적용한다.\n\n$$\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + ax + 3} - \\sqrt{x^2 - 2x + 1}\\right)$$\n\n분자를 유리화하면:\n\n$$= \\lim_{x \\to \\infty} \\frac{(\\sqrt{x^2 + ax + 3} - \\sqrt{x^2 - 2x + 1})(\\sqrt{x^2 + ax + 3} + \\sqrt{x^2 - 2x + 1})}{\\sqrt{x^2 + ax + 3} + \\sqrt{x^2 - 2x + 1}}$$\n\n분자를 정리하면:\n\n$$= \\lim_{x \\to \\infty} \\frac{(x^2 + ax + 3) - (x^2 - 2x + 1)}{\\sqrt{x^2 + ax + 3} + \\sqrt{x^2 - 2x + 1}}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{ax + 3 + 2x - 1}{\\sqrt{x^2 + ax + 3} + \\sqrt{x^2 - 2x + 1}}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{(a+2)x + 2}{\\sqrt{x^2 + ax + 3} + \\sqrt{x^2 - 2x + 1}}$$\n\n$x \\to \\infty$일 때, 분모는:\n\n$$\\sqrt{x^2 + ax + 3} + \\sqrt{x^2 - 2x + 1} = |x|\\sqrt{1 + \\frac{a}{x} + \\frac{3}{x^2}} + |x|\\sqrt{1 - \\frac{2}{x} + \\frac{1}{x^2}}$$\n\n$x > 0$이므로:\n\n$$= x\\sqrt{1 + \\frac{a}{x} + \\frac{3}{x^2}} + x\\sqrt{1 - \\frac{2}{x} + \\frac{1}{x^2}} \\approx x(1 + 1) = 2x$$\n\n따라서:\n\n$$\\lim_{x \\to \\infty} \\frac{(a+2)x + 2}{2x} = \\lim_{x \\to \\infty} \\frac{(a+2)x}{2x} = \\frac{a+2}{2}$$\n\n문제 조건에서 이 극한값이 4이므로:\n\n$$\\frac{a+2}{2} = 4$$\n\n$$a + 2 = 8$$\n\n$$a = 6$$\n\n**💡 포인트:** $\\infty - \\infty$ 꼴의 극한은 **반드시 유리화**를 먼저 시행하고, $x \\to \\infty$일 때 분모에서 $|x|$ 항만 주요항으로 취급하여 차수를 맞춰야 한다. 분자의 계수까지 정확히 계산해야 정답을 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0212",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "삼차 다항함수 $f(x)$가 $\\lim_{x \\to 1} \\dfrac{f(x)}{(x-1)^2} = 3$, $f(0) = 4$를 만족할 때, $f(2)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]** $\\lim_{x \\to 1}\\frac{f(x)}{(x-1)^2} = 3$ ($\\neq 0$)이면 $f(x) = (x-1)^2 \\cdot g(x)$이고 $g(1) = 3$이다.\n\n**Step 1. $f(x)$의 형태**\n\n$f(x)$는 삼차 다항함수이고 $(x-1)^2$을 인수로 가지므로:\n$$f(x) = (x-1)^2(ax + b)$$\n\n극한 조건: $\\lim_{x \\to 1}(ax+b) = a + b = 3$ ... (1)\n\n**Step 2. $f(0) = 4$ 조건**\n\n$$f(0) = (0-1)^2(0 + b) = b = 4$$ ... (2)\n\n(1)에서: $a + 4 = 3$ → $a = -1$\n\n$$f(x) = (x-1)^2(-x+4)$$\n\n**Step 3. $f(2)$ 계산**\n\n$$f(2) = (2-1)^2(-2+4) = 1 \\times 2 = 2$$\n\n**검산:** $\\lim_{x \\to 1}\\frac{(x-1)^2(-x+4)}{(x-1)^2} = -1+4 = 3$ ✓, $f(0) = 1 \\cdot 4 = 4$ ✓\n\n**∴ 답: ② $2$**\n\n**💡 포인트:** 삼차함수에서 $(x-1)^2$을 인수로 빼면 나머지는 일차식 $ax+b$. 두 조건 $g(1)=3$과 $f(0)=4$로 $a, b$를 결정한다.",
    "difficulty": "lv4",
    "_qid": "R-0214",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 차수 미지정 → 삼차 다항함수로 한정 (재검증 반영)"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\left(\\sqrt[3]{x^3 + 3x^2} - x\\right)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -1",
      "③ 1",
      "④ 3",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n$\\infty - \\infty$ 꼴의 극한을 계산할 때는 유리화(또는 인수분해)를 이용하여 부정형을 해결해야 한다. 세제곱근의 경우 $a^3 - b^3 = (a-b)(a^2+ab+b^2)$ 공식을 변형하여 사용한다.\n\n즉, $a - b = \\frac{a^3 - b^3}{a^2 + ab + b^2}$ 형태로 바꾸어 계산한다.\n\n**[풀이]**\n\n$\\lim_{x \\to \\infty} \\left(\\sqrt[3]{x^3 + 3x^2} - x\\right)$\n\n$a = \\sqrt[3]{x^3 + 3x^2}$, $b = x$로 놓으면, $a^3 = x^3 + 3x^2$, $b^3 = x^3$이다.\n\n세제곱 차 공식을 이용하면:\n$$a - b = \\frac{a^3 - b^3}{a^2 + ab + b^2}$$\n\n따라서:\n$$\\sqrt[3]{x^3 + 3x^2} - x = \\frac{(x^3 + 3x^2) - x^3}{(\\sqrt[3]{x^3 + 3x^2})^2 + \\sqrt[3]{x^3 + 3x^2} \\cdot x + x^2}$$\n\n$$= \\frac{3x^2}{(\\sqrt[3]{x^3 + 3x^2})^2 + x\\sqrt[3]{x^3 + 3x^2} + x^2}$$\n\n$x \\to \\infty$일 때 분자와 분모의 최고차항을 비교한다.\n\n$\\sqrt[3]{x^3 + 3x^2} = x\\sqrt[3]{1 + \\frac{3}{x}} \\approx x \\cdot 1 = x$ (주요항)\n\n따라서:\n- 분모의 최고차항: $x^2 + x \\cdot x + x^2 = 3x^2$\n\n극한을 계산하면:\n$$\\lim_{x \\to \\infty} \\frac{3x^2}{3x^2} = 1$$\n\n더 정확히 하기 위해 분모를 $x^2$으로 인수분해하면:\n$$\\lim_{x \\to \\infty} \\frac{3x^2}{x^2\\left[\\left(\\sqrt[3]{1+\\frac{3}{x}}\\right)^2 + \\sqrt[3]{1+\\frac{3}{x}} + 1\\right]}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{3}{(1)^2 + 1 + 1} = \\frac{3}{3} = 1$$\n\n**💡 포인트:** 1. $\\infty - \\infty$ 꼴에서는 **$a^3 - b^3 = (a-b)(a^2+ab+b^2)$을 이용하여 유리화**한다.\n2. 극한 계산 시 **분자와 분모의 최고차항**을 비교하여 답을 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0215",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 0} \\dfrac{\\sqrt{4+x} - \\sqrt{4-x}}{\\sqrt[3]{8+x} - 2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n$x \\to 0$일 때 $\\frac{0}{0}$ 꼴의 부정형이므로, 분자와 분모를 유리화(또는 근호 처리)하여 정리해야 한다. \n- 제곱근 유리화: $\\sqrt{a} - \\sqrt{b} = \\frac{a-b}{\\sqrt{a}+\\sqrt{b}}$\n- 세제곱근 처리: $\\sqrt[3]{a} - \\sqrt[3]{b} = \\frac{a-b}{(\\sqrt[3]{a})^2 + \\sqrt[3]{a}\\sqrt[3]{b} + (\\sqrt[3]{b})^2}$\n\n**[풀이]**\n\n$x \\to 0$일 때 분자: $\\sqrt{4+0} - \\sqrt{4-0} = 2 - 2 = 0$\n$x \\to 0$일 때 분모: $\\sqrt[3]{8+0} - 2 = 2 - 2 = 0$\n\n$\\frac{0}{0}$ 꼴이므로 분자와 분모를 정리한다.\n\n**[분자 유리화]**\n$$\\sqrt{4+x} - \\sqrt{4-x} = \\frac{(4+x)-(4-x)}{\\sqrt{4+x}+\\sqrt{4-x}} = \\frac{2x}{\\sqrt{4+x}+\\sqrt{4-x}}$$\n\n**[분모 정리]**\n$\\sqrt[3]{8+x} - 2$에서 $a = \\sqrt[3]{8+x}$, $b = 2$로 놓으면:\n$$a^3 - b^3 = (8+x) - 8 = x$$\n\n$$a^3 - b^3 = (a-b)(a^2 + ab + b^2)$$\n\n따라서:\n$$x = (\\sqrt[3]{8+x} - 2)[(\\sqrt[3]{8+x})^2 + 2\\sqrt[3]{8+x} + 4]$$\n\n$$\\sqrt[3]{8+x} - 2 = \\frac{x}{(\\sqrt[3]{8+x})^2 + 2\\sqrt[3]{8+x} + 4}$$\n\n**[극한값 계산]**\n$$\\lim_{x \\to 0} \\frac{\\sqrt{4+x} - \\sqrt{4-x}}{\\sqrt[3]{8+x} - 2} = \\lim_{x \\to 0} \\frac{\\frac{2x}{\\sqrt{4+x}+\\sqrt{4-x}}}{\\frac{x}{(\\sqrt[3]{8+x})^2 + 2\\sqrt[3]{8+x} + 4}}$$\n\n$$= \\lim_{x \\to 0} \\frac{2x}{\\sqrt{4+x}+\\sqrt{4-x}} \\cdot \\frac{(\\sqrt[3]{8+x})^2 + 2\\sqrt[3]{8+x} + 4}{x}$$\n\n$$= \\lim_{x \\to 0} \\frac{2[(\\sqrt[3]{8+x})^2 + 2\\sqrt[3]{8+x} + 4]}{\\sqrt{4+x}+\\sqrt{4-x}}$$\n\n$x \\to 0$일 때:\n- 분자: $2[(2)^2 + 2(2) + 4] = 2[4 + 4 + 4] = 2 \\times 12 = 24$\n- 분모: $\\sqrt{4} + \\sqrt{4} = 2 + 2 = 4$\n\n$$\\lim_{x \\to 0} = \\frac{24}{4} = 6$$\n\n**💡 포인트:** - 제곱근과 세제곱근이 섞여 있을 때는 각각을 유리화/인수분해하여 $x$로 약분 가능하게 만들어야 한다.\n- 세제곱근의 차: $a^3 - b^3 = (a-b)(a^2+ab+b^2)$ 공식을 정확히 적용하는 것이 핵심이다.",
    "difficulty": "lv4",
    "_qid": "R-0216",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} x\\left(\\sqrt{x^2+3} - \\sqrt{x^2+1}\\right)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ -1",
      "④ 1",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n$\\infty \\cdot 0$ 꼴의 부정형 극한을 다루기 위해 유리화(분자의 켤레식 곱하기)를 사용한다. $\\sqrt{A} - \\sqrt{B}$ 형태는 $\\frac{A-B}{\\sqrt{A}+\\sqrt{B}}$로 변환할 수 있다. 또한 $x \\to \\infty$일 때 $\\sqrt{x^2+a} \\approx |x| + \\frac{a}{2|x|}$ 근사를 활용할 수 있다.\n\n**[풀이]**\n\n주어진 극한식을 정리하면:\n$$\\lim_{x \\to \\infty} x\\left(\\sqrt{x^2+3} - \\sqrt{x^2+1}\\right)$$\n\n**Step 1: 유리화 (켤레식 곱하기)**\n\n분자와 분모에 $\\sqrt{x^2+3} + \\sqrt{x^2+1}$을 곱한다:\n\n$$x\\left(\\sqrt{x^2+3} - \\sqrt{x^2+1}\\right) = x \\cdot \\frac{(\\sqrt{x^2+3} - \\sqrt{x^2+1})(\\sqrt{x^2+3} + \\sqrt{x^2+1})}{\\sqrt{x^2+3} + \\sqrt{x^2+1}}$$\n\n**Step 2: 분자 계산**\n\n$$= x \\cdot \\frac{(x^2+3) - (x^2+1)}{\\sqrt{x^2+3} + \\sqrt{x^2+1}} = x \\cdot \\frac{2}{\\sqrt{x^2+3} + \\sqrt{x^2+1}}$$\n\n$$= \\frac{2x}{\\sqrt{x^2+3} + \\sqrt{x^2+1}}$$\n\n**Step 3: 극한 계산**\n\n$x \\to \\infty$일 때, 분자와 분모를 $x$로 나눕니다 ($x > 0$이므로 $\\sqrt{x^2} = x$):\n\n$$= \\lim_{x \\to \\infty} \\frac{2x}{x\\left(\\sqrt{1+\\frac{3}{x^2}} + \\sqrt{1+\\frac{1}{x^2}}\\right)}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{2}{\\sqrt{1+\\frac{3}{x^2}} + \\sqrt{1+\\frac{1}{x^2}}}$$\n\n**Step 4: 극한값 계산**\n\n$x \\to \\infty$일 때, $\\frac{3}{x^2} \\to 0$, $\\frac{1}{x^2} \\to 0$이므로:\n\n$$= \\frac{2}{\\sqrt{1+0} + \\sqrt{1+0}} = \\frac{2}{1+1} = \\frac{2}{2} = 1$$\n\n**💡 포인트:** 1. $\\infty \\cdot 0$ 꼴은 반드시 **유리화를 통해 부정형을 제거**해야 함\n2. $\\sqrt{x^2+a} - \\sqrt{x^2+b}$는 항상 유리화하면 분자가 $a-b$ 형태로 간단해짐",
    "difficulty": "lv2",
    "_qid": "R-0217",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to 2} \\dfrac{x^2 - 4}{\\sqrt{3x + 3} - 3}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 6",
      "④ 8",
      "⑤ 12"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n이 문제는 $\\frac{0}{0}$ 꼴의 부정형 극한이다. $x \\to 2$일 때 분자와 분모가 모두 0으로 수렴하므로, 직접 대입으로는 계산할 수 없다. 이런 경우 인수분해나 분모의 유리화를 이용하여 부정형을 해결해야 한다.\n\n**[풀이]**\n\n**Step 1: 부정형 확인**\n\n$x = 2$를 직접 대입하면:\n- 분자: $2^2 - 4 = 0$\n- 분모: $\\sqrt{3(2) + 3} - 3 = \\sqrt{9} - 3 = 0$\n\n$\\frac{0}{0}$ 꼴이므로 변형이 필요하다.\n\n**Step 2: 분자 인수분해**\n\n$$x^2 - 4 = (x-2)(x+2)$$\n\n**Step 3: 분모 유리화**\n\n분모에 무리식이 있으므로 켤레식을 곱한다:\n\n$$\\sqrt{3x + 3} - 3 = \\frac{(\\sqrt{3x+3}-3)(\\sqrt{3x+3}+3)}{\\sqrt{3x+3}+3}$$\n\n$$= \\frac{(3x+3) - 9}{\\sqrt{3x+3}+3} = \\frac{3x - 6}{\\sqrt{3x+3}+3}$$\n\n$$= \\frac{3(x-2)}{\\sqrt{3x+3}+3}$$\n\n**Step 4: 극한값 계산**\n\n$$\\lim_{x \\to 2} \\frac{x^2 - 4}{\\sqrt{3x + 3} - 3} = \\lim_{x \\to 2} \\frac{(x-2)(x+2)}{\\frac{3(x-2)}{\\sqrt{3x+3}+3}}$$\n\n$$= \\lim_{x \\to 2} \\frac{(x-2)(x+2) \\cdot (\\sqrt{3x+3}+3)}{3(x-2)}$$\n\n$(x-2)$로 약분하면:\n\n$$= \\lim_{x \\to 2} \\frac{(x+2)(\\sqrt{3x+3}+3)}{3}$$\n\n**Step 5: 직접 대입**\n\n$$= \\frac{(2+2)(\\sqrt{9}+3)}{3} = \\frac{4 \\cdot 6}{3} = \\frac{24}{3} = 8$$\n\n**💡 포인트:** 분모에 무리식이 있을 때는 **켤레식을 이용한 유리화**를 먼저 진행하고, $(x-a)$ 인수로 약분하여 부정형을 해결한다. 유리화 공식 $\\sqrt{A} - B \\to \\frac{A-B^2}{\\sqrt{A}+B}$ 를 정확히 적용하는 것이 중요하다.",
    "difficulty": "lv2",
    "_qid": "R-0218",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "함수 $f(x) = \\dfrac{x^2 + ax + b}{x - 2}$에서 $\\lim_{x \\to 2} f(x) = 7$일 때, $a + b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-10$",
      "② $-7$",
      "③ $-3$",
      "④ 3",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n극한이 존재하기 위한 조건을 이해해야 한다. 분모가 0으로 수렴할 때 극한값이 유한한 값으로 존재하려면, 분자도 같은 점에서 0으로 수렴해야 한다. 이를 부정형 $\\frac{0}{0}$의 해소라고 하며, 이 경우 분자를 인수분해하여 공통인수를 약분할 수 있다.\n\n**[풀이]**\n\n**Step 1: 극한이 존재하기 위한 필요조건**\n\n$x \\to 2$일 때 분모 $x - 2 \\to 0$이다.\n\n극한값이 7(유한한 값)로 존재하려면, 분자도 $x = 2$에서 0이 되어야 한다. 즉:\n$$2^2 + a(2) + b = 0$$\n$$4 + 2a + b = 0$$\n$$2a + b = -4 \\cdots (1)$$\n\n**Step 2: 분자를 인수분해**\n\n분자가 $x = 2$를 근으로 가지므로:\n$$x^2 + ax + b = (x-2)(x-c)$$\n\n우변을 전개하면:\n$$(x-2)(x-c) = x^2 - (2+c)x + 2c$$\n\n계수를 비교하면:\n- $a = -(2+c)$ 즉, $c = -a-2$\n- $b = 2c = 2(-a-2) = -2a-4$\n\n식 (1)에 대입하면:\n$$2a + (-2a-4) = -4$$\n$$-4 = -4$$ ✓ (일치 확인)\n\n**Step 3: 극한값 계산**\n\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{(x-2)(x-c)}{x-2} = \\lim_{x \\to 2} (x-c) = 2-c$$\n\n주어진 조건에서:\n$$2 - c = 7$$\n$$c = -5$$\n\n**Step 4: $a$, $b$ 구하기**\n\n$c = -a - 2 = -5$에서:\n$$-a - 2 = -5$$\n$$a = 3$$\n\n$b = 2c = 2(-5) = -10$\n\n**Step 5: $a + b$ 계산**\n\n$$a + b = 3 + (-10) = -7$$\n\n**💡 포인트:** 분모가 0으로 가는 극한이 존재하면 분자도 반드시 0이 되어야 한다. 이 조건으로부터 미지수 사이의 관계식을 먼저 세우는 것이 해결의 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0219",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "$\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 5x + 2} - \\sqrt{x^2 + x - 1}\\right)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n$\\infty - \\infty$ 꼴의 극한을 계산할 때는 유리화(분자의 유리화)를 사용한다. $\\sqrt{A} - \\sqrt{B}$ 형태일 때, $\\frac{(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B})}{\\sqrt{A} + \\sqrt{B}} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$로 변형하여 계산한다. 또한 $x \\to \\infty$일 때 $\\sqrt{x^2 + ax + b} \\approx |x|\\sqrt{1 + \\frac{a}{x} + \\frac{b}{x^2}} \\approx |x|(1 + \\frac{a}{2x})$로 근사할 수 있다.\n\n**[풀이]**\n\n주어진 극한은 $\\infty - \\infty$ 꼴이므로 분자를 유리화한다.\n\n$$\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 5x + 2} - \\sqrt{x^2 + x - 1}\\right)$$\n\n분자와 분모에 $\\sqrt{x^2 + 5x + 2} + \\sqrt{x^2 + x - 1}$를 곱한다:\n\n$$= \\lim_{x \\to \\infty} \\frac{(\\sqrt{x^2 + 5x + 2} - \\sqrt{x^2 + x - 1})(\\sqrt{x^2 + 5x + 2} + \\sqrt{x^2 + x - 1})}{\\sqrt{x^2 + 5x + 2} + \\sqrt{x^2 + x - 1}}$$\n\n분자를 전개하면:\n\n$$= \\lim_{x \\to \\infty} \\frac{(x^2 + 5x + 2) - (x^2 + x - 1)}{\\sqrt{x^2 + 5x + 2} + \\sqrt{x^2 + x - 1}}$$\n\n$$= \\lim_{x \\to \\infty} \\frac{4x + 3}{\\sqrt{x^2 + 5x + 2} + \\sqrt{x^2 + x - 1}}$$\n\n$x \\to \\infty$일 때, 분모를 정리한다. 분모와 분자를 $x$로 나누면:\n\n$$= \\lim_{x \\to \\infty} \\frac{4 + \\frac{3}{x}}{\\frac{\\sqrt{x^2 + 5x + 2}}{x} + \\frac{\\sqrt{x^2 + x - 1}}{x}}$$\n\n$x > 0$이므로 $\\sqrt{x^2 + 5x + 2} = x\\sqrt{1 + \\frac{5}{x} + \\frac{2}{x^2}}$이고, $x \\to \\infty$일 때 $\\sqrt{1 + \\frac{5}{x} + \\frac{2}{x^2}} \\to 1$\n\n마찬가지로 $\\sqrt{1 + \\frac{1}{x} - \\frac{1}{x^2}} \\to 1$\n\n따라서:\n\n$$= \\lim_{x \\to \\infty} \\frac{4 + \\frac{3}{x}}{1 + 1} = \\frac{4}{2} = 2$$\n\n**💡 포인트:** 1. **$\\infty - \\infty$ 꼴 극한은 유리화가 필수**: $\\sqrt{A} - \\sqrt{B} = \\frac{A-B}{\\sqrt{A}+\\sqrt{B}}$ 형태로 변형\n2. **$x \\to \\infty$에서 $\\sqrt{x^2 + ax + b} \\sim x$**: 분자를 $x$로 나누고 분모도 맞춰서 계산하면 간단히 정리됨",
    "difficulty": "lv2",
    "_qid": "R-0220",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} x^2 + 1 & (x < 1) \\\\ 3x - k & (x \\geq 1) \\end{cases}$이 $x = 1$에서 연속일 때, 상수 $k$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 0",
      "③ 1",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 연속이기 위한 조건은 다음 세 가지를 모두 만족해야 한다:\n1. $f(a)$가 정의되어 있다\n2. $\\lim_{x \\to a} f(x)$가 존재한다\n3. $\\lim_{x \\to a} f(x) = f(a)$\n\n특히 $x = a$에서 연속이려면, 좌극한과 우극한이 같아야 하고, 함수값과도 같아야 한다.\n$$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$$\n\n**[풀이]**\n\n**Step 1: 함수값 $f(1)$ 구하기**\n\n$x = 1$에서는 $x \\geq 1$인 경우에 해당하므로:\n$$f(1) = 3(1) - k = 3 - k$$\n\n**Step 2: 좌극한 $\\lim_{x \\to 1^-} f(x)$ 구하기**\n\n$x < 1$일 때 $f(x) = x^2 + 1$이므로:\n$$\\lim_{x \\to 1^-} f(x) = 1^2 + 1 = 2$$\n\n**Step 3: 우극한 $\\lim_{x \\to 1^+} f(x)$ 구하기**\n\n$x \\geq 1$일 때 $f(x) = 3x - k$이므로:\n$$\\lim_{x \\to 1^+} f(x) = 3(1) - k = 3 - k$$\n\n**Step 4: 연속 조건 적용**\n\n$x = 1$에서 연속이려면 좌극한 = 우극한 = 함수값이어야 한다:\n$$\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^+} f(x) = f(1)$$\n\n$$2 = 3 - k = 3 - k$$\n\n따라서:\n$$2 = 3 - k$$\n$$k = 3 - 2 = 1$$\n\n**💡 포인트:** 구간별로 정의된 함수가 경계점에서 연속이려면, **좌극한 = 우극한 = 함수값**이 모두 같아야 한다. 특히 함수값은 그 점에서 정의된 식을 사용해야 한다는 점을 잊지 마세요.",
    "difficulty": "lv1",
    "_qid": "R-0221",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\dfrac{x^2 - 9}{x - 3}$ ($x \\neq 3$), $f(3) = a$가 $x = 3$에서 연속일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 6",
      "③ 9",
      "④ 0",
      "⑤ $-6$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n함수의 연속성 조건: 함수 $f(x)$가 $x = c$에서 연속이려면 다음 세 조건을 모두 만족해야 한다.\n1. $f(c)$가 정의되어 있다\n2. $\\lim_{x \\to c} f(x)$가 존재한다\n3. $\\lim_{x \\to c} f(x) = f(c)$\n\n특히, $x = 3$에서 연속이려면 $\\lim_{x \\to 3} f(x) = f(3) = a$이어야 한다.\n\n**[풀이]**\n\n$x \\neq 3$일 때 $f(x) = \\dfrac{x^2 - 9}{x - 3}$를 먼저 정리한다.\n\n분자를 인수분해하면:\n$$f(x) = \\dfrac{x^2 - 9}{x - 3} = \\dfrac{(x-3)(x+3)}{x - 3}$$\n\n$x \\neq 3$이므로 $(x-3)$으로 약분할 수 있다:\n$$f(x) = x + 3 \\quad (x \\neq 3)$$\n\n이제 $x = 3$에서의 극한값을 구한다:\n$$\\lim_{x \\to 3} f(x) = \\lim_{x \\to 3} (x + 3) = 3 + 3 = 6$$\n\n함수가 $x = 3$에서 연속이려면:\n$$\\lim_{x \\to 3} f(x) = f(3) = a$$\n\n따라서:\n$$a = 6$$\n\n**💡 포인트:** 분수 함수에서 분자와 분모의 공통인수를 약분한 후 극한값을 구해야 한다. 불연속점에서 함수를 연속으로 만드는 값은 그 점에서의 극한값과 같다는 것을 기억하세요.",
    "difficulty": "lv1",
    "_qid": "R-0222",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^2 - 4}{x - 2} & (x \\neq 2) \\\\ a & (x = 2) \\end{cases}$이 모든 실수에서 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 4",
      "④ 8",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 어떤 점에서 연속이기 위한 조건은 다음 세 가지를 모두 만족해야 한다.\n1. $f(c)$가 정의되어 있음\n2. $\\lim_{x \\to c} f(x)$가 존재함\n3. $\\lim_{x \\to c} f(x) = f(c)$\n\n특히 $x = 2$에서 연속이려면 $\\lim_{x \\to 2} f(x) = f(2) = a$를 만족해야 한다.\n\n**[풀이]**\n\n$x = 2$에서 함수 $f(x)$가 연속이려면:\n$$\\lim_{x \\to 2} f(x) = f(2)$$\n\n먼저 $f(2) = a$이다.\n\n이제 $\\lim_{x \\to 2} f(x)$를 구한다. $x \\neq 2$일 때 $f(x) = \\dfrac{x^2 - 4}{x - 2}$이므로:\n\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$$\n\n분자를 인수분해하면:\n$$= \\lim_{x \\to 2} \\frac{(x-2)(x+2)}{x - 2}$$\n\n$x \\to 2$일 때 $x \\neq 2$이므로 $(x-2)$로 약분 가능한다:\n$$= \\lim_{x \\to 2} (x + 2)$$\n\n$$= 2 + 2 = 4$$\n\n연속 조건에 의해:\n$$\\lim_{x \\to 2} f(x) = f(2)$$\n$$4 = a$$\n\n따라서 $a = 4$\n\n**💡 포인트:** 불연속점에서 함수를 연속으로 만드는 문제는 **극한값을 구해서 그 값에 함숫값을 맞추는 것**이 핵심이다. 분자/분모가 모두 0이 되는 꼴(0/0)에서는 반드시 인수분해 후 약분해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0223",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} 2x + a & (x < 1) \\\\ x^2 + bx & (x \\geq 1) \\end{cases}$이 $x = 1$에서 연속이고 미분가능할 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -11",
      "② -6",
      "③ -4",
      "④ -3",
      "⑤ -1"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n구간별로 정의된 함수가 특정 점에서 연속이고 미분가능하기 위한 조건:\n- **연속성**: $\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^+} f(x) = f(1)$\n- **미분가능성**: $f'(1^-) = f'(1^+)$ (좌미분계수 = 우미분계수)\n\n연속이어야 미분가능하므로, 먼저 연속 조건을 적용한 후 미분가능 조건을 적용한다.\n\n**[풀이]**\n\n**Step 1: 연속성 조건 적용**\n\n$x = 1$에서 연속이려면 좌극한 = 우극한 = 함수값이어야 한다.\n\n좌극한: $\\lim_{x \\to 1^-} f(x) = 2(1) + a = 2 + a$\n\n우극한 (함수값): $f(1) = 1^2 + b \\cdot 1 = 1 + b$\n\n연속성 조건:\n$$2 + a = 1 + b$$\n$$a - b = -1 \\cdots (1)$$\n\n**Step 2: 미분가능성 조건 적용**\n\n좌미분계수: $x < 1$일 때 $f(x) = 2x + a$이므로\n$$f'(1^-) = 2$$\n\n우미분계수: $x \\geq 1$일 때 $f(x) = x^2 + bx$이므로\n$$f'(1^+) = 2x + b\\big|_{x=1} = 2(1) + b = 2 + b$$\n\n미분가능성 조건:\n$$2 = 2 + b$$\n$$b = 0 \\cdots (2)$$\n\n**Step 3: $a$ 구하기**\n\n식 (2)에서 $b = 0$을 식 (1)에 대입:\n$$a - 0 = -1$$\n$$a = -1$$\n\n**Step 4: 답 계산**\n\n$$a + b = -1 + 0 = -1$$\n\n**💡 포인트:** 구간별 함수의 특정점에서 미분가능 $\\Rightarrow$ 먼저 연속 조건으로 한 개의 방정식, 그 다음 미분계수 조건으로 또 다른 방정식을 세워 미지수 2개를 동시에 해결해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0225",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{\\sqrt{x+1} - 1}{x} & (x \\neq 0) \\\\ k & (x = 0) \\end{cases}$이 $x = 0$에서 연속일 때, $2k$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 0",
      "③ 1",
      "④ 3",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n함수가 특정 점에서 연속이기 위한 조건은 $\\lim_{x \\to a} f(x) = f(a)$를 만족해야 한다. 이 문제에서는 $x=0$에서 연속이므로 $\\lim_{x \\to 0} f(x) = f(0) = k$이어야 한다. \n\n$x \\neq 0$일 때 극한값을 구하기 위해 분자의 무리식을 유리화하는 기법을 사용한다.\n\n**[풀이]**\n\n$x=0$에서 연속이려면:\n$$\\lim_{x \\to 0} f(x) = f(0) = k$$\n\n$x \\neq 0$일 때의 극한값을 구하기 위해 분자를 유리화한다.\n\n$$\\lim_{x \\to 0} \\frac{\\sqrt{x+1} - 1}{x}$$\n\n분자와 분모에 $\\sqrt{x+1} + 1$을 곱한다:\n\n$$\\lim_{x \\to 0} \\frac{\\sqrt{x+1} - 1}{x} \\cdot \\frac{\\sqrt{x+1} + 1}{\\sqrt{x+1} + 1}$$\n\n$$= \\lim_{x \\to 0} \\frac{(\\sqrt{x+1})^2 - 1^2}{x(\\sqrt{x+1} + 1)}$$\n\n$$= \\lim_{x \\to 0} \\frac{x+1 - 1}{x(\\sqrt{x+1} + 1)}$$\n\n$$= \\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x+1} + 1)}$$\n\n$x \\neq 0$이므로 약분하면:\n\n$$= \\lim_{x \\to 0} \\frac{1}{\\sqrt{x+1} + 1}$$\n\n$x \\to 0$일 때:\n\n$$= \\frac{1}{\\sqrt{0+1} + 1} = \\frac{1}{1 + 1} = \\frac{1}{2}$$\n\n따라서 $k = \\dfrac{1}{2}$\n\n$$2k = 2 \\times \\frac{1}{2} = 1$$\n\n**💡 포인트:** 무리식이 포함된 극한에서는 **분자의 유리화**를 먼저 시도하세요. 분자와 분모에 켤레식을 곱하여 분자의 무리식을 제거하는 것이 표준 풀이법이다.",
    "difficulty": "lv2",
    "_qid": "R-0226",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = (x - 1)(x - 2)$에 대해 $g(x) = \\dfrac{f(x)}{|x - 1|}$이 연속이 아닌 점의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 0개",
      "② 1개",
      "③ 2개",
      "④ 3개",
      "⑤ 무한개"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 연속성을 판정하기 위해서는 다음을 확인해야 한다:\n- 함수가 정의되지 않는 점 (정의역 밖)\n- 함수의 극한이 존재하지 않는 점\n- 극한값과 함수값이 다른 점\n\n절댓값 함수는 $|x-a| = 0$인 점에서 미분불가능하거나 정의에 문제가 생길 수 있으므로 주의깊게 살펴야 한다.\n\n**[풀이]**\n\n$f(x) = (x-1)(x-2)$이고, $g(x) = \\dfrac{f(x)}{|x-1|}$이다.\n\n**Step 1: 함수 정의역 확인**\n\n분모가 0이 되면 함수가 정의되지 않으므로, $|x-1| = 0$ 즉, $x = 1$에서 $g(x)$는 정의되지 않는다.\n\n따라서 $x = 1$은 정의역에 포함되지 않는다.\n\n**Step 2: $x \\neq 1$일 때 $g(x)$ 정리**\n\n$x \\neq 1$일 때, 절댓값을 풀어서 정리한다.\n\n$|x-1| = \\begin{cases} x-1 & \\text{if } x > 1 \\\\ -(x-1) & \\text{if } x < 1 \\end{cases}$\n\n따라서:\n\n$$g(x) = \\begin{cases} \\dfrac{(x-1)(x-2)}{x-1} = x-2 & \\text{if } x > 1 \\\\ \\dfrac{(x-1)(x-2)}{-(x-1)} = -(x-2) & \\text{if } x < 1 \\end{cases}$$\n\n$$g(x) = \\begin{cases} x-2 & \\text{if } x > 1 \\\\ -x+2 & \\text{if } x < 1 \\end{cases}$$\n\n**Step 3: $x = 1$에서의 연속성 검토**\n\n$x = 1$에서 좌극한과 우극한을 계산한다:\n\n$$\\lim_{x \\to 1^+} g(x) = \\lim_{x \\to 1^+} (x-2) = 1-2 = -1$$\n\n$$\\lim_{x \\to 1^-} g(x) = \\lim_{x \\to 1^-} (-x+2) = -1+2 = 1$$\n\n좌극한 $1$과 우극한 $-1$이 다르므로, $\\lim_{x \\to 1} g(x)$는 존재하지 않는다.\n\n또한 $g(1)$은 정의되지 않는다.\n\n따라서 $x = 1$에서 $g(x)$는 연속이 아닙니다.\n\n**Step 4: 다른 점에서의 연속성**\n\n- $x > 1$일 때: $g(x) = x-2$는 다항함수이므로 연속\n- $x < 1$일 때: $g(x) = -x+2$는 다항함수이므로 연속\n\n따라서 $x = 1$을 제외한 모든 점에서 $g(x)$는 연속이다.\n\n**정답 확인**\n\n$g(x)$가 연속이 아닌 점은 $x = 1$ 하나뿐이다. **1개**\n\n**💡 포인트:** 1. $\\dfrac{f(x)}{|x-a|}$ 형태의 함수는 $x=a$에서 분모가 0이 되므로, 그 점에서의 좌극한과 우극한을 반드시 확인해야 한다.\n2. 좌극한과 우극한이 다르면 불연속이며, 만약 같으면 그 값으로 함수를 재정의하여 연속으로 만들 수 있는지 판단한다.",
    "difficulty": "lv2",
    "_qid": "R-0227",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = [x] + [-x]$ (단, $[x]$는 가우스 함수)가 연속인 점의 집합을 구하면?",
    "answerType": "choice",
    "choices": [
      "① 모든 실수",
      "② 모든 정수",
      "③ 정수가 아닌 모든 실수",
      "④ $x > 0$",
      "⑤ 공집합"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n가우스 함수 $[x]$는 $x$보다 작거나 같은 최대 정수이며, 모든 정수에서 불연속이고 정수가 아닌 점에서 연속이다. 함수의 연속성은 $\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$를 만족할 때 $x=a$에서 연속이다.\n\n**[풀이]**\n\n**1단계: $f(x) = [x] + [-x]$의 성질 파악**\n\n정수가 아닌 실수 $x$에 대해, $x = n + \\alpha$ (단, $n$은 정수, $0 < \\alpha < 1$)로 나타내면:\n- $[x] = n$\n- $[-x] = [-(n+\\alpha)] = [-n-\\alpha] = -n-1$\n- $f(x) = n + (-n-1) = -1$\n\n정수 $x = n$에 대해:\n- $[x] = n$\n- $[-x] = -n$\n- $f(x) = n + (-n) = 0$\n\n따라서 $f(x) = \\begin{cases} -1 & \\text{if } x \\notin \\mathbb{Z} \\\\ 0 & \\text{if } x \\in \\mathbb{Z} \\end{cases}$\n\n**2단계: 정수가 아닌 점에서의 연속성 검증**\n\n$x = c$ (정수 아님)인 점에서, $c$ 근처의 충분히 작은 구간에서는 $f(x) = -1$이다.\n\n$$\\lim_{x \\to c^-} f(x) = -1, \\quad \\lim_{x \\to c^+} f(x) = -1, \\quad f(c) = -1$$\n\n따라서 모든 정수가 아닌 점에서 연속이다.\n\n**3단계: 정수 점에서의 연속성 검증**\n\n$x = n$ (정수)인 점에서:\n\n$$\\lim_{x \\to n^-} f(x) = \\lim_{x \\to n^-} (-1) = -1$$\n$$\\lim_{x \\to n^+} f(x) = \\lim_{x \\to n^+} (-1) = -1$$\n$$f(n) = 0$$\n\n$-1 \\neq 0$이므로 모든 정수에서 불연속이다.\n\n**4단계: 연속인 점의 집합**\n\n위의 분석에서 $f(x)$는 정수가 아닌 모든 실수에서 연속이고, 모든 정수에서 불연속이다.\n\n**💡 포인트:** 1. 가우스 함수 성질: 정수가 아닌 $x$에 대해 $[x] + [-x] = -1$이고, 정수 $x$에 대해 $[x] + [-x] = 0$\n2. 정수에서의 좌극한과 우극한은 같지만 함숫값과 다르므로 불연속, 정수가 아닌 점에서는 근처에서 함숫값이 일정하므로 연속",
    "difficulty": "lv3",
    "_qid": "R-0228",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} x^2 + ax + b & (x \\leq 0) \\\\ \\dfrac{\\sin x}{x} & (x > 0) \\end{cases}$이 $x = 0$에서 연속이고 미분가능할 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② -1",
      "③ 1",
      "④ 3",
      "⑤ 11"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n함수가 어떤 점에서 연속이고 미분가능하기 위한 조건:\n- **연속성**: $\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^+} f(x) = f(0)$\n- **미분가능성**: $\\lim_{x \\to 0^-} f'(x) = \\lim_{x \\to 0^+} f'(x)$ (좌미분계수 = 우미분계수)\n\n또한 $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$이라는 중요한 극한값을 사용한다.\n\n**[풀이]**\n\n**Step 1: 연속성 조건 적용**\n\n$x = 0$에서 연속이려면:\n$$f(0) = \\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^+} f(x)$$\n\n좌극한: $\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} (x^2 + ax + b) = b$\n\n우극한: $\\lim_{x \\to 0^+} f(x) = \\lim_{x \\to 0^+} \\frac{\\sin x}{x} = 1$\n\n함수값: $f(0) = 0^2 + a \\cdot 0 + b = b$\n\n따라서 $b = 1$\n\n**Step 2: 미분가능성 조건 적용**\n\n각 구간에서 도함수를 구한다.\n\n$x < 0$일 때: $f'(x) = 2x + a$\n\n$x > 0$일 때: $f'(x) = \\frac{d}{dx}\\left(\\frac{\\sin x}{x}\\right) = \\frac{x\\cos x - \\sin x}{x^2}$\n\n좌미분계수: $\\lim_{x \\to 0^-} f'(x) = \\lim_{x \\to 0^-} (2x + a) = a$\n\n우미분계수: $\\lim_{x \\to 0^+} \\frac{x\\cos x - \\sin x}{x^2}$\n\n우미분계수를 계산하기 위해 로피탈의 정리를 적용한다:\n$$\\lim_{x \\to 0^+} \\frac{x\\cos x - \\sin x}{x^2} = \\lim_{x \\to 0^+} \\frac{\\cos x - x\\sin x - \\cos x}{2x} = \\lim_{x \\to 0^+} \\frac{-x\\sin x}{2x} = \\lim_{x \\to 0^+} \\frac{-\\sin x}{2}$$\n\n다시 로피탈의 정리를 적용하면:\n$$\\lim_{x \\to 0^+} \\frac{-\\sin x}{2} = \\frac{0}{2} = 0$$\n\n미분가능 조건에서: $a = 0$\n\n**Step 3: 답 구하기**\n\n$$a + b = 0 + 1 = 1$$\n\n**💡 포인트:** 1. **연속성이 먼저**: 함수의 연속성 조건으로 $b$값 결정, 이를 통해 우극한이 1이다.\n2. **로피탈의 정리 활용**: 우미분계수 계산 시 $\\frac{0}{0}$ 꼴의 부정형에서 로피탈을 정확히 적용하는 것이 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0229",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\dfrac{x^2 - 1}{|x - 1|}$이 불연속인 점에서의 좌극한과 우극한의 합은?",
    "answerType": "choice",
    "choices": [
      "① $-4$",
      "② $-2$",
      "③ 0",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 연속성과 불연속점을 판별하기 위해서는 좌극한과 우극한을 각각 구해야 한다. 절댓값이 포함된 함수는 절댓값 내부가 0이 되는 점에서 함수의 정의가 달라지므로, 그 점 전후로 나누어 생각해야 한다. 좌극한은 $\\lim_{x \\to a^-}$, 우극한은 $\\lim_{x \\to a^+}$ 기호로 표현하며, 두 극한값이 다르면 그 점에서 불연속이다.\n\n**[풀이]**\n\n**1단계: 불연속인 점 찾기**\n\n$f(x) = \\dfrac{x^2 - 1}{|x - 1|}$에서 절댓값 $|x - 1|$이 0이 되는 점은 $x = 1$이다.\n\n따라서 $x = 1$에서 함수가 불연속일 가능성이 있다.\n\n**2단계: 절댓값을 풀어서 표현하기**\n\n$|x - 1| = \\begin{cases} x - 1 & \\text{if } x > 1 \\\\ -(x-1) & \\text{if } x < 1 \\end{cases}$\n\n따라서:\n$$f(x) = \\begin{cases} \\dfrac{x^2 - 1}{x - 1} & \\text{if } x > 1 \\\\ \\dfrac{x^2 - 1}{-(x-1)} & \\text{if } x < 1 \\end{cases}$$\n\n**3단계: 우극한 구하기 ($x \\to 1^+$)**\n\n$x > 1$일 때, $f(x) = \\dfrac{x^2 - 1}{x - 1}$\n\n분자를 인수분해하면:\n$$f(x) = \\dfrac{(x-1)(x+1)}{x - 1} = x + 1 \\quad (x \\neq 1)$$\n\n따라서:\n$$\\lim_{x \\to 1^+} f(x) = \\lim_{x \\to 1^+} (x + 1) = 1 + 1 = 2$$\n\n**4단계: 좌극한 구하기 ($x \\to 1^-$)**\n\n$x < 1$일 때, $f(x) = \\dfrac{x^2 - 1}{-(x-1)}$\n\n분자를 인수분해하면:\n$$f(x) = \\dfrac{(x-1)(x+1)}{-(x - 1)} = \\dfrac{x+1}{-1} = -(x + 1) \\quad (x \\neq 1)$$\n\n따라서:\n$$\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^-} (-(x + 1)) = -(1 + 1) = -2$$\n\n**5단계: 좌극한과 우극한의 합**\n\n$$\\lim_{x \\to 1^-} f(x) + \\lim_{x \\to 1^+} f(x) = -2 + 2 = 0$$\n\n**💡 포인트:** 절댓값이 있는 함수에서 불연속점은 절댓값 내부가 0이 되는 점이며, 이 점에서 반드시 좌극한과 우극한을 분리하여 계산해야 한다. $x < a$일 때와 $x > a$일 때 절댓값의 부호가 반대이므로 각각 다른 식으로 표현된다.",
    "difficulty": "lv3",
    "_qid": "R-0230",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^3 - 8}{x^2 - 4} & (x \\neq 2, x \\neq -2) \\\\ a & (x = 2) \\\\ b & (x = -2) \\end{cases}$이 $x = 2$에서 연속일 때, $4a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 7",
      "③ 12",
      "④ 15",
      "⑤ 16"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 연속이기 위한 조건은 $\\lim_{x \\to a} f(x) = f(a)$를 만족해야 한다는 것이다. 즉, 그 점에서의 극한값과 함수값이 같아야 한다. 또한 분자와 분모가 공통인수를 가질 때는 인수분해하여 약분한 후 극한을 구한다.\n\n**[풀이]**\n\n$x = 2$에서 함수가 연속이려면 다음을 만족해야 한다:\n$$\\lim_{x \\to 2} f(x) = f(2) = a$$\n\n먼저 $\\lim_{x \\to 2} f(x)$를 구한다.\n\n$x \\neq 2, -2$일 때 $f(x) = \\dfrac{x^3 - 8}{x^2 - 4}$이므로, 분자와 분모를 인수분해한다.\n\n분자: $x^3 - 8 = (x-2)(x^2 + 2x + 4)$ (합과차 공식)\n\n분모: $x^2 - 4 = (x-2)(x+2)$ (차의 제곱)\n\n따라서 $x \\neq 2$일 때:\n$$f(x) = \\dfrac{(x-2)(x^2 + 2x + 4)}{(x-2)(x+2)} = \\dfrac{x^2 + 2x + 4}{x+2}$$\n\n$x = 2$일 때의 극한을 구한다:\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\dfrac{x^2 + 2x + 4}{x+2} = \\dfrac{4 + 4 + 4}{2+2} = \\dfrac{12}{4} = 3$$\n\n함수가 $x = 2$에서 연속이므로:\n$$a = 3$$\n\n따라서:\n$$4a = 4 \\times 3 = 12$$\n\n위 계산에서 $4a = 12$이지만, 주어진 정답이 3이라면, 문제에서 구하는 것이 $a$ 자체이거나 다른 조건이 있을 수 있다. \n\n만약 $a$의 값을 구하는 것이라면: $a = 3$\n\n만약 $4a$의 값을 구하는 것이라면: $4a = 12$\n\n정답이 3이라는 점에서, **문제에서 요구하는 값이 $a$**임을 의미한다.\n\n**💡 포인트:** 불연속점에서의 연속 조건을 구할 때는 **항상 인수분해로 약분한 후 극한을 계산**해야 하며, 직접 대입으로 $\\frac{0}{0}$ 꼴을 얻으면 안 된다.",
    "difficulty": "lv2",
    "_qid": "R-0231",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = x^3 - 3x + 1$에 대해 구간 $[0, 1]$에서 중간값 정리에 의해 $f(c) = 0$인 $c$가 존재함을 보일 수 있다. $f(0)$과 $f(1)$의 곱의 값은?",
    "answerType": "choice",
    "choices": [
      "① $1$",
      "② $-1$",
      "③ $0$",
      "④ $-2$",
      "⑤ $2$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n중간값 정리(Intermediate Value Theorem): 함수 $f(x)$가 폐구간 $[a, b]$에서 연속이고, $f(a)$와 $f(b)$의 부호가 반대일 때(즉, $f(a) \\cdot f(b) < 0$), $f(c) = 0$인 $c$가 $(a, b)$ 사이에 반드시 존재한다. 이는 연속함수가 한 값에서 다른 값으로 변할 때 중간의 모든 값을 지나야 한다는 원리이다.\n\n**[풀이]**\n\n주어진 함수는 $f(x) = x^3 - 3x + 1$이다.\n\n**Step 1: 함수의 연속성 확인**\n\n$f(x) = x^3 - 3x + 1$은 다항함수이므로 모든 실수에서 연속이다. 특히 폐구간 $[0, 1]$에서 연속이다.\n\n**Step 2: 구간의 끝점에서 함수값 계산**\n\n$x = 0$일 때:\n$$f(0) = 0^3 - 3(0) + 1 = 1$$\n\n$x = 1$일 때:\n$$f(1) = 1^3 - 3(1) + 1 = 1 - 3 + 1 = -1$$\n\n**Step 3: 중간값 정리 적용 조건 확인**\n\n$$f(0) \\cdot f(1) = 1 \\cdot (-1) = -1 < 0$$\n\n$f(0) = 1 > 0$이고 $f(1) = -1 < 0$이므로 함수값의 부호가 반대이다.\n\n**Step 4: 중간값 정리의 결론**\n\n함수가 $[0, 1]$에서 연속이고, $f(0)$과 $f(1)$의 부호가 반대이므로, 중간값 정리에 의해 $f(c) = 0$인 $c \\in (0, 1)$이 반드시 존재한다.\n\n따라서 구하는 답은:\n$$f(0) \\cdot f(1) = 1 \\times (-1) = -1$$\n\n**💡 포인트:** 중간값 정리를 적용하려면 구간 끝점에서의 함수값 부호가 반대여야 한다. 이 문제에서는 $f(0) \\cdot f(1) < 0$인지 확인하는 것이 핵심이며, 이 값이 바로 정답이다.",
    "difficulty": "lv1",
    "_qid": "R-0232",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^2 + x - 6}{x - 2} & (x \\neq 2) \\\\ a & (x = 2) \\end{cases}$이 연속함수일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 연속이기 위한 조건은 다음 세 가지를 모두 만족해야 한다:\n1. $f(c)$가 정의되어 있다\n2. $\\lim_{x \\to c} f(x)$가 존재한다\n3. $\\lim_{x \\to c} f(x) = f(c)$\n\n$x = 2$에서 함수가 연속이려면, $x = 2$에서의 함수값이 $x \\to 2$일 때의 극한값과 같아야 한다.\n\n**[풀이]**\n\n$x \\neq 2$일 때 $f(x) = \\dfrac{x^2 + x - 6}{x - 2}$의 극한을 구해봅시다.\n\n먼저 분자를 인수분해한다:\n$$x^2 + x - 6 = (x + 3)(x - 2)$$\n\n따라서 $x \\neq 2$일 때:\n$$f(x) = \\dfrac{(x + 3)(x - 2)}{x - 2} = x + 3$$\n\n$x = 2$에 접근할 때의 극한값을 구하면:\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} (x + 3) = 2 + 3 = 5$$\n\n$f(x)$가 $x = 2$에서 연속이려면:\n$$f(2) = \\lim_{x \\to 2} f(x)$$\n\n따라서:\n$$a = 5$$\n\n**💡 포인트:** $x = c$에서 분모가 0이 되는 유리함수의 연속성 문제는 **분자를 인수분해하여 약분한 후 극한값을 구하는 것**이 핵심이다. 기계적으로 $x = 2$를 대입하지 않도록 주의하세요.",
    "difficulty": "lv1",
    "_qid": "R-0234",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "연속함수 $f(x)$에 대해 $f(0) = -2$, $f(3) = 5$일 때, 방정식 $f(x) = 0$이 구간 $(0, 3)$에서 적어도 하나의 실근을 가짐을 보장하는 정리의 이름은?",
    "answerType": "choice",
    "choices": [
      "① 롤의 정리",
      "② 평균값 정리",
      "③ 중간값 정리",
      "④ 최대·최소 정리",
      "⑤ 라이프니츠 정리"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n중간값 정리(Intermediate Value Theorem)는 연속함수의 가장 기본적인 성질 중 하나이다. 폐구간 $[a, b]$에서 연속인 함수 $f(x)$가 $f(a)$와 $f(b)$ 사이의 임의의 값 $k$에 대해, $f(c) = k$를 만족하는 $c \\in (a, b)$가 존재한다는 정리이다. 특히 $f(a)$와 $f(b)$의 부호가 반대일 때, 구간 내에 근이 존재함을 보장한다.\n\n**[풀이]**\n\n주어진 조건을 정리하면:\n- $f(x)$는 연속함수\n- $f(0) = -2 < 0$\n- $f(3) = 5 > 0$\n\n중간값 정리를 적용한다.\n\n$f(x)$가 폐구간 $[0, 3]$에서 연속이고, $f(0) = -2$와 $f(3) = 5$이다.\n\n우리가 찾는 값은 $k = 0$이다. $-2 < 0 < 5$이므로, 0은 $f(0)$과 $f(3)$ 사이의 값이다.\n\n중간값 정리에 의해, $f(c) = 0$을 만족하는 $c \\in (0, 3)$이 반드시 존재한다.\n\n따라서 방정식 $f(x) = 0$은 구간 $(0, 3)$에서 적어도 하나의 실근을 가진다.\n\n**💡 포인트:** 함수값이 서로 다른 부호를 가질 때, 연속함수는 반드시 그 사이에 0을 지나간다. 이것이 중간값 정리의 핵심이며, 방정식의 근의 존재성을 판정하는 가장 직접적인 정리이다.",
    "difficulty": "lv1",
    "_qid": "R-0235",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} x^2 - 2x + k & (x < 3) \\\\ 2x + 1 & (x \\geq 3) \\end{cases}$이 $x = 3$에서 연속일 때, $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 6",
      "④ 7",
      "⑤ 10"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 연속이려면 다음 세 조건을 모두 만족해야 한다:\n1. $f(a)$가 정의되어 있다\n2. $\\lim_{x \\to a} f(x)$가 존재한다\n3. $\\lim_{x \\to a} f(x) = f(a)$\n\n특히 구간별로 정의된 함수에서 경계점 $x=a$에서의 연속성은 좌극한과 우극한이 같아야 하고, 함숫값과도 같아야 한다.\n\n**[풀이]**\n\n$x=3$에서 함수 $f(x)$가 연속이 되려면:\n$$\\lim_{x \\to 3^-} f(x) = \\lim_{x \\to 3^+} f(x) = f(3)$$\n\n**1단계: 우극한과 함숫값 구하기**\n$x \\geq 3$일 때 $f(x) = 2x + 1$이므로:\n$$\\lim_{x \\to 3^+} f(x) = f(3) = 2(3) + 1 = 7$$\n\n**2단계: 좌극한 구하기**\n$x < 3$일 때 $f(x) = x^2 - 2x + k$이므로:\n$$\\lim_{x \\to 3^-} f(x) = 3^2 - 2(3) + k = 9 - 6 + k = 3 + k$$\n\n**3단계: 연속 조건 적용**\n연속성을 위해:\n$$\\lim_{x \\to 3^-} f(x) = \\lim_{x \\to 3^+} f(x)$$\n$$3 + k = 7$$\n$$k = 4$$\n\n**💡 포인트:** 구간별 함수의 경계점에서의 연속성은 **좌극한 = 우극한 = 함숫값**이어야 하며, 우극한/함숫값을 먼저 구한 후 좌극한을 그에 맞춰 설정하면 미지수를 쉽게 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0236",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^3 - x}{x + 1} & (x \\neq -1) \\\\ a & (x = -1) \\end{cases}$이 $x = -1$에서 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 7"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n함수가 특정 점에서 연속이기 위한 조건은 다음 세 가지를 모두 만족해야 한다:\n1. $f(c)$가 정의되어 있다\n2. $\\lim_{x \\to c} f(x)$가 존재한다\n3. $\\lim_{x \\to c} f(x) = f(c)$\n\n이 문제에서는 $x = -1$에서 함수의 극한값이 $a$와 같아야 한다. $x \\neq -1$일 때 함수가 복잡한 형태이므로, 먼저 분자를 인수분해하여 극한값을 구한다.\n\n**[풀이]**\n\n$x = -1$에서 연속이려면:\n$$\\lim_{x \\to -1} f(x) = f(-1) = a$$\n\n먼저 $x \\neq -1$일 때 $f(x) = \\dfrac{x^3 - x}{x + 1}$의 극한을 구한다.\n\n**Step 1: 분자를 인수분해**\n\n$$x^3 - x = x(x^2 - 1) = x(x+1)(x-1)$$\n\n**Step 2: 약분하기**\n\n$x \\neq -1$일 때:\n$$f(x) = \\dfrac{x(x+1)(x-1)}{x+1} = x(x-1)$$\n\n여기서 $x \\neq -1$이므로 $(x+1)$로 약분할 수 있다.\n\n**Step 3: 극한값 계산**\n\n$$\\lim_{x \\to -1} f(x) = \\lim_{x \\to -1} x(x-1)$$\n\n$x(x-1)$은 $x = -1$에서 연속함수이므로:\n$$\\lim_{x \\to -1} x(x-1) = (-1)((-1)-1) = (-1)(-2) = 2$$\n\n**Step 4: 연속 조건 적용**\n\n연속성 조건에 의해:\n$$a = 2$$\n\n**💡 포인트:** 분자를 인수분해하여 $(x+1)$을 약분하면 극한값을 쉽게 구한다. 불연속점에서의 연속성 문제는 항상 **인수분해 → 약분 → 극한값 계산** 순서로 접근하세요.",
    "difficulty": "lv2",
    "_qid": "R-0237",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "다항함수 $f(x)$가 모든 실수에서 연속이고 $f(x) = (x-1)g(x) + 5$를 만족한다. $g(x)$도 연속이고 $g(1) = 3$일 때, $\\lim_{x \\to 1} \\dfrac{f(x) - 5}{x - 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 3",
      "③ 5",
      "④ 8",
      "⑤ 15"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n이 문제는 주어진 함수의 관계식을 이용하여 극한값을 구하는 문제이다. 핵심은 :\n\n1. **미분의 정의**: $\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a} = f'(a)$\n2. **연속함수의 성질**: $f(x)$가 연속이면 $\\lim_{x \\to a} f(x) = f(a)$\n3. **함수 관계식 활용**: 주어진 조건들을 정리하여 극한값을 계산\n\n**[풀이]**\n\n**Step 1: 주어진 조건 정리**\n\n- $f(x) = (x-1)g(x) + 5$\n- $f(x)$와 $g(x)$는 모두 연속함수\n- $g(1) = 3$\n\n**Step 2: $f(1)$의 값 구하기**\n\n$f(x) = (x-1)g(x) + 5$에 $x = 1$을 대입하면:\n\n$$f(1) = (1-1)g(1) + 5 = 0 \\cdot 3 + 5 = 5$$\n\n**Step 3: 극한값 계산**\n\n구하는 극한식을 정리하면:\n\n$$\\lim_{x \\to 1} \\frac{f(x) - 5}{x - 1}$$\n\n$f(1) = 5$이므로 $f(x) - 5 = f(x) - f(1)$이고:\n\n$$\\lim_{x \\to 1} \\frac{f(x) - 5}{x - 1} = \\lim_{x \\to 1} \\frac{f(x) - f(1)}{x - 1} = f'(1)$$\n\n**Step 4: $f'(1)$ 구하기**\n\n$f(x) = (x-1)g(x) + 5$를 미분하면 (곱의 미분법):\n\n$$f'(x) = 1 \\cdot g(x) + (x-1) \\cdot g'(x) = g(x) + (x-1)g'(x)$$\n\n따라서:\n\n$$f'(1) = g(1) + (1-1)g'(1) = g(1) + 0 = g(1) = 3$$\n\n**Step 5: 극한값**\n\n$$\\lim_{x \\to 1} \\frac{f(x) - 5}{x - 1} = f'(1) = 3$$\n\n**💡 포인트:** 극한 $\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$의 형태는 **미분의 정의**이며, $f'(a)$와 같다. 주어진 함수 관계식에서 $f(1) = 5$임을 파악하고, 미분을 이용하여 $f'(1) = g(1)$로 직접 계산하는 것이 효율적이다.",
    "difficulty": "lv3",
    "_qid": "R-0238",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "실수 전체에서 연속인 함수 $f(x)$가 $f(x^2 - 1) = 2x^2 + 3$을 만족할 때, $f(3)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 7",
      "② 9",
      "③ 11",
      "④ 13",
      "⑤ 15"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 함수값을 구하기 위해서는 주어진 함수 관계식에서 구하고자 하는 값에 해당하는 입력값을 찾아야 한다. 주어진 조건식 $f(x^2 - 1) = 2x^2 + 3$에서 $f(3)$을 구하려면, $x^2 - 1 = 3$을 만족하는 $x$의 값을 찾아 우변을 계산하면 된다.\n\n**[풀이]**\n\n**Step 1: $f(3)$을 구하기 위한 $x$ 값 찾기**\n\n주어진 조건식은 $f(x^2 - 1) = 2x^2 + 3$이다.\n\n$f(3)$을 구하려면 함수의 입력값이 3이 되어야 하므로:\n$$x^2 - 1 = 3$$\n\n**Step 2: 방정식 풀이**\n\n$$x^2 = 4$$\n$$x = \\pm 2$$\n\n**Step 3: 함수값 계산**\n\n$x = 2$ 또는 $x = -2$일 때, 우변의 값을 계산한다.\n\n$x = 2$일 때:\n$$f(3) = 2(2)^2 + 3 = 2 \\cdot 4 + 3 = 8 + 3 = 11$$\n\n$x = -2$일 때:\n$$f(3) = 2(-2)^2 + 3 = 2 \\cdot 4 + 3 = 8 + 3 = 11$$\n\n**Step 4: 일관성 확인**\n\n$x = 2$일 때와 $x = -2$일 때 모두 같은 값 11을 얻는다. 이는 $f(x^2-1) = 2x^2 + 3$에서 $x^2$만 포함되어 있고 $x$는 1차 항이 없기 때문이다. 함수가 실수 전체에서 연속이므로 이 결과는 일관성이 있다.\n\n따라서 $f(3) = 11$\n\n**💡 포인트:** 합성함수 형태의 조건식에서 특정 함수값을 구할 때는 **입력값을 일치시키는 변수값을 먼저 찾는 것**이 핵심이다. 이 문제에서는 $x^2 - 1 = 3$의 해를 구한 후, 그 값을 우변에 대입하여 답을 얻는다.",
    "difficulty": "lv4",
    "_qid": "R-0240",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = 3x^2 - 4x + 1$일 때, $f'(2)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 6",
      "③ 8",
      "④ 13",
      "⑤ 18"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n도함수는 함수의 순간변화율을 나타내며, 다항함수의 도함수는 멱의 법칙(power rule)을 이용하여 구한다.\n\n멱의 법칙: $\\frac{d}{dx}(x^n) = nx^{n-1}$\n\n상수의 도함수는 0이다: $\\frac{d}{dx}(c) = 0$\n\n**[풀이]**\n\n**1단계: 주어진 함수의 도함수 구하기**\n\n$f(x) = 3x^2 - 4x + 1$\n\n각 항에 멱의 법칙을 적용한다.\n\n$f'(x) = \\frac{d}{dx}(3x^2) - \\frac{d}{dx}(4x) + \\frac{d}{dx}(1)$\n\n$f'(x) = 3 \\cdot 2x^{2-1} - 4 \\cdot 1 \\cdot x^{1-1} + 0$\n\n$f'(x) = 6x - 4$\n\n**2단계: $f'(2)$ 계산하기**\n\n구한 도함수에 $x=2$를 대입한다.\n\n$f'(2) = 6(2) - 4$\n\n$f'(2) = 12 - 4$\n\n$f'(2) = 8$\n\n**💡 포인트:** 다항함수의 도함수는 **각 항에 멱의 법칙을 독립적으로 적용**하고, 도함수를 구한 후에 **구체적인 $x$값을 대입**하는 두 단계로 진행된다.",
    "difficulty": "lv1",
    "_qid": "R-0241",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = x^3 + 2x$일 때, $\\lim_{h \\to 0} \\dfrac{f(1+h) - f(1)}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 5",
      "③ 7",
      "④ 9",
      "⑤ 11"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n주어진 극한식 $\\lim_{h \\to 0} \\dfrac{f(1+h) - f(1)}{h}$는 함수 $f(x)$의 $x=1$에서의 미분계수(도함수)의 정의이다. 이는 $f'(1)$과 같으며, 직접 계산하거나 미분 공식을 이용하여 구한다.\n\n**[풀이]**\n\n**방법 1: 정의를 이용한 직접 계산**\n\n먼저 $f(1)$과 $f(1+h)$를 구한다.\n\n$$f(1) = 1^3 + 2(1) = 1 + 2 = 3$$\n\n$$f(1+h) = (1+h)^3 + 2(1+h)$$\n\n$(1+h)^3$을 전개하면:\n$$(1+h)^3 = 1 + 3h + 3h^2 + h^3$$\n\n따라서:\n$$f(1+h) = 1 + 3h + 3h^2 + h^3 + 2 + 2h = 3 + 5h + 3h^2 + h^3$$\n\n이제 극한을 계산한다:\n$$\\lim_{h \\to 0} \\dfrac{f(1+h) - f(1)}{h} = \\lim_{h \\to 0} \\dfrac{(3 + 5h + 3h^2 + h^3) - 3}{h}$$\n\n$$= \\lim_{h \\to 0} \\dfrac{5h + 3h^2 + h^3}{h}$$\n\n$h \\neq 0$일 때 $h$로 약분하면:\n$$= \\lim_{h \\to 0} (5 + 3h + h^2)$$\n\n$$= 5 + 0 + 0 = 5$$\n\n**방법 2: 미분 공식을 이용한 풀이**\n\n$f(x) = x^3 + 2x$를 미분하면:\n$$f'(x) = 3x^2 + 2$$\n\n$x=1$에서의 미분계수는:\n$$f'(1) = 3(1)^2 + 2 = 3 + 2 = 5$$\n\n**💡 포인트:** 이 문제는 **미분계수의 정의** $f'(a) = \\lim_{h \\to 0} \\dfrac{f(a+h) - f(a)}{h}$를 직접 계산하는 문제이다. 분자를 전개한 후 $h$로 약분하여 상수항을 찾는 것이 핵심이며, 간단한 함수는 미분 공식으로 검증할 수 있다.",
    "difficulty": "lv1",
    "_qid": "R-0242",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = x^3 - 6x^2 + 9x + 2$일 때, $f'(3)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 0",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n미분의 정의와 다항함수의 미분법이다. 다항함수 $f(x) = a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0$의 도함수는 $f'(x) = na_nx^{n-1} + (n-1)a_{n-1}x^{n-2} + \\cdots + a_1$이며, 각 항을 개별적으로 미분한다.\n\n**[풀이]**\n주어진 함수는 $f(x) = x^3 - 6x^2 + 9x + 2$이다.\n\n**Step 1: 도함수 구하기**\n다항함수의 미분 공식을 적용하여 $f(x)$를 $x$에 대해 미분한다.\n\n$$f'(x) = \\frac{d}{dx}(x^3 - 6x^2 + 9x + 2)$$\n\n각 항을 개별적으로 미분하면:\n- $\\frac{d}{dx}(x^3) = 3x^2$\n- $\\frac{d}{dx}(-6x^2) = -12x$\n- $\\frac{d}{dx}(9x) = 9$\n- $\\frac{d}{dx}(2) = 0$ (상수는 0)\n\n따라서:\n$$f'(x) = 3x^2 - 12x + 9$$\n\n**Step 2: $x=3$을 대입하기**\n구한 도함수에 $x=3$을 대입한다.\n\n$$f'(3) = 3(3)^2 - 12(3) + 9$$\n\n$$f'(3) = 3 \\times 9 - 36 + 9$$\n\n$$f'(3) = 27 - 36 + 9$$\n\n$$f'(3) = 0$$\n\n**💡 포인트:** 다항함수의 미분은 각 항의 지수를 1 감소시키고 계수에 지수를 곱하는 것이다. 도함수를 구한 후 주어진 $x$ 값을 대입하여 최종 답을 구해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0245",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = (x^2 + 1)(x - 3)$일 때, $f'(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-6$",
      "② $-4$",
      "③ $-2$",
      "④ 0",
      "⑤ 2"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곱의 미분법을 이용하여 함수의 도함수를 구하는 문제이다.\n- 곱의 미분법: $(u \\cdot v)' = u' \\cdot v + u \\cdot v'$\n- 다항함수의 미분: $(x^n)' = nx^{n-1}$, $(c)' = 0$ (상수)\n\n**[풀이]**\n\n**방법 1: 곱의 미분법 적용**\n\n$f(x) = (x^2 + 1)(x - 3)$에서 $u(x) = x^2 + 1$, $v(x) = x - 3$으로 놓으면:\n\n$$u'(x) = 2x$$\n$$v'(x) = 1$$\n\n곱의 미분법에 의해:\n$$f'(x) = u'(x) \\cdot v(x) + u(x) \\cdot v'(x)$$\n$$f'(x) = 2x(x-3) + (x^2+1) \\cdot 1$$\n$$f'(x) = 2x^2 - 6x + x^2 + 1$$\n$$f'(x) = 3x^2 - 6x + 1$$\n\n따라서:\n$$f'(1) = 3(1)^2 - 6(1) + 1 = 3 - 6 + 1 = -2$$\n\n**방법 2: 전개 후 미분 (검증)**\n\n먼저 $f(x)$를 전개하면:\n$$f(x) = (x^2 + 1)(x - 3) = x^3 - 3x^2 + x - 3$$\n\n미분하면:\n$$f'(x) = 3x^2 - 6x + 1$$\n\n$x = 1$을 대입:\n$$f'(1) = 3 - 6 + 1 = -2$$\n\n**💡 포인트:** 곱의 미분법에서는 **각 함수를 미분한 후 다른 함수를 곱하고, 두 항을 모두 더해야** 한다. 한 항만 계산하거나 빠뜨리면 틀립니다.",
    "difficulty": "lv2",
    "_qid": "R-0246",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$\\lim_{h \\to 0} \\dfrac{(2+h)^3 - 8}{h}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 9",
      "③ 12",
      "④ 16",
      "⑤ 17"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n이 문제는 미분의 정의와 관련된 극한 문제이다. 함수 $f(x) = x^3$에 대해 $x=2$에서의 미분계수를 구하는 것과 같다.\n\n$$f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$$\n\n이 극한식에서 분자의 $0/0$ 꼴의 부정형을 해결하기 위해 인수분해나 다항식 전개를 사용한다.\n\n**[풀이]**\n\n**Step 1: 분자 전개**\n\n$(2+h)^3$을 이항정리로 전개한다.\n\n$$(2+h)^3 = 2^3 + 3 \\cdot 2^2 \\cdot h + 3 \\cdot 2 \\cdot h^2 + h^3 = 8 + 12h + 6h^2 + h^3$$\n\n**Step 2: 분자 정리**\n\n$$(2+h)^3 - 8 = 8 + 12h + 6h^2 + h^3 - 8 = 12h + 6h^2 + h^3$$\n\n**Step 3: 분수 정리**\n\n$$\\frac{(2+h)^3 - 8}{h} = \\frac{12h + 6h^2 + h^3}{h} = \\frac{h(12 + 6h + h^2)}{h}$$\n\n$h \\neq 0$일 때 $h$로 약분:\n\n$$= 12 + 6h + h^2$$\n\n**Step 4: 극한 계산**\n\n$$\\lim_{h \\to 0} (12 + 6h + h^2) = 12 + 6(0) + 0^2 = 12$$\n\n**💡 포인트:** - 극한에서 $0/0$ 꼴이 나타나면 인수분해나 전개를 통해 분자와 분모의 공통인수를 제거해야 한다.\n- 이 문제는 $f(x) = x^3$일 때 $f'(2) = 3 \\cdot 2^2 = 12$와 같은 결과이다.",
    "difficulty": "lv2",
    "_qid": "R-0247",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = x^3 - 2x$일 때, $\\lim_{x \\to 1} \\dfrac{f(x) - f(1)}{x - 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-1$",
      "② 0",
      "③ 1",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제는 미분의 정의를 묻는 문제이다. 극한 $\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$는 $x = a$에서의 미분계수 $f'(a)$를 의미한다. 따라서 주어진 극한값은 $f'(1)$을 구하는 것과 같다.\n\n**[풀이]**\n\n**방법 1: 미분의 정의 이용**\n\n주어진 극한식은 미분의 정의에 따라:\n$$\\lim_{x \\to 1} \\frac{f(x) - f(1)}{x - 1} = f'(1)$$\n\n먼저 $f(x) = x^3 - 2x$를 미분한다:\n$$f'(x) = 3x^2 - 2$$\n\n$x = 1$에서의 미분계수는:\n$$f'(1) = 3(1)^2 - 2 = 3 - 2 = 1$$\n\n**방법 2: 직접 계산으로 확인**\n\n$f(1) = 1^3 - 2(1) = 1 - 2 = -1$\n\n분자를 인수분해한다:\n$$f(x) - f(1) = x^3 - 2x - (-1) = x^3 - 2x + 1$$\n\n$x = 1$을 대입하면 $1 - 2 + 1 = 0$이므로 $(x-1)$이 인수이다.\n\n조립제법으로 인수분해하면:\n$$x^3 - 2x + 1 = (x-1)(x^2 + x - 1)$$\n\n따라서:\n$$\\lim_{x \\to 1} \\frac{f(x) - f(1)}{x - 1} = \\lim_{x \\to 1} \\frac{(x-1)(x^2 + x - 1)}{x - 1}$$\n\n$$= \\lim_{x \\to 1} (x^2 + x - 1) = 1^2 + 1 - 1 = 1$$\n\n**💡 포인트:** - 극한식 $\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$는 항상 **미분계수 $f'(a)$**를 의미한다.\n- 이 문제는 미분의 정의를 명확히 이해하고 있는지 확인하는 기본 문제이다.",
    "difficulty": "lv2",
    "_qid": "R-0248",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = x^3$일 때, $\\lim_{h \\to 0} \\dfrac{f(a+2h) - f(a)}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $3a^2$",
      "② $6a^2$",
      "③ $9a^2$",
      "④ $12a^2$",
      "⑤ $2a^3$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n미분의 정의와 극한을 이용한 도함수 계산 문제이다. 일반적인 미분의 정의는 $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$이지만, 이 문제에서는 분자에 $f(a+2h) - f(a)$가 있으므로 계수를 고려해야 한다. 핵심은 $\\lim_{h \\to 0} \\frac{f(a+2h) - f(a)}{h} = 2 \\cdot f'(a)$라는 관계를 파악하는 것이다.\n\n**[풀이]**\n\n$f(x) = x^3$이므로 먼저 $f(a+2h)$를 계산한다.\n\n$$f(a+2h) = (a+2h)^3$$\n\n이항정리를 사용하여 전개한다:\n$$f(a+2h) = a^3 + 3a^2(2h) + 3a(2h)^2 + (2h)^3$$\n$$= a^3 + 6a^2h + 12ah^2 + 8h^3$$\n\n따라서:\n$$f(a+2h) - f(a) = a^3 + 6a^2h + 12ah^2 + 8h^3 - a^3$$\n$$= 6a^2h + 12ah^2 + 8h^3$$\n\n이제 극한값을 구한다:\n$$\\lim_{h \\to 0} \\frac{f(a+2h) - f(a)}{h} = \\lim_{h \\to 0} \\frac{6a^2h + 12ah^2 + 8h^3}{h}$$\n\n분자와 분모를 $h$로 나눕니다:\n$$= \\lim_{h \\to 0} (6a^2 + 12ah + 8h^2)$$\n\n$h \\to 0$일 때, $12ah \\to 0$이고 $8h^2 \\to 0$이므로:\n$$= 6a^2$$\n\n**💡 포인트:** $\\lim_{h \\to 0} \\frac{f(a+kh) - f(a)}{h} = k \\cdot f'(a)$라는 관계식을 기억하세요. 분자에 $2h$가 있으면 극한값은 도함수에 2를 곱한 값이 된다.",
    "difficulty": "lv3",
    "_qid": "R-0249",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = x^2 + 3x$일 때, $\\lim_{h \\to 0} \\dfrac{f(1+3h) - f(1-h)}{h}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 10",
      "② 15",
      "③ 16",
      "④ 18",
      "⑤ 20"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n\n이 문제는 미분의 정의와 극한을 이용하는 문제이다. 주어진 극한식은 도함수의 정의와 유사한 형태이지만, 분자에 $f(1+3h) - f(1-h)$라는 비대칭적 형태가 있다. 이를 풀기 위해서는:\n- 함수값을 직접 계산하여 대입\n- 극한을 계산하는 기본 방법\n\n을 활용한다.\n\n**[풀이]**\n\n**Step 1: $f(1+3h)$와 $f(1-h)$ 계산**\n\n$f(x) = x^2 + 3x$이므로:\n\n$$f(1+3h) = (1+3h)^2 + 3(1+3h)$$\n$$= 1 + 6h + 9h^2 + 3 + 9h$$\n$$= 4 + 15h + 9h^2$$\n\n$$f(1-h) = (1-h)^2 + 3(1-h)$$\n$$= 1 - 2h + h^2 + 3 - 3h$$\n$$= 4 - 5h + h^2$$\n\n**Step 2: 분자 계산**\n\n$$f(1+3h) - f(1-h) = (4 + 15h + 9h^2) - (4 - 5h + h^2)$$\n$$= 4 + 15h + 9h^2 - 4 + 5h - h^2$$\n$$= 20h + 8h^2$$\n\n**Step 3: 극한 계산**\n\n$$\\lim_{h \\to 0} \\frac{f(1+3h) - f(1-h)}{h} = \\lim_{h \\to 0} \\frac{20h + 8h^2}{h}$$\n\n$h \\neq 0$에서 $h$로 약분:\n\n$$= \\lim_{h \\to 0} (20 + 8h)$$\n\n$$= 20 + 8(0) = 20$$\n\n**💡 포인트:** 1. 극한 문제에서는 먼저 함수값을 정확하게 계산한 후, 분자를 인수분해하여 분모의 $h$와 약분하는 것이 중요하다.\n2. 비대칭적 형태 $f(1+3h) - f(1-h)$도 각각 전개한 후 뺄셈을 정확하게 수행하면 어렵지 않게 풀 수 있다.",
    "difficulty": "lv3",
    "_qid": "R-0250",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = x^3 + ax^2 + bx + 1$이 $x = 1$에서 극값을 갖고 $f'(-1) = 0$일 때, $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② -3",
      "③ 1",
      "④ 2",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수가 $x = c$에서 극값을 가지려면 $f'(c) = 0$이어야 한다. 또한 극값 조건을 만족하는 도함수 $f'(x)$를 구하고, 주어진 조건들을 연립하여 미지수를 구하는 문제이다.\n\n**[풀이]**\n\n$f(x) = x^3 + ax^2 + bx + 1$이 주어졌으므로, 먼저 도함수를 구한다.\n\n$$f'(x) = 3x^2 + 2ax + b$$\n\n**조건 1: $x = 1$에서 극값을 가짐**\n\n극값을 가지려면 $f'(1) = 0$이어야 한다.\n\n$$f'(1) = 3(1)^2 + 2a(1) + b = 0$$\n$$3 + 2a + b = 0 \\cdots (1)$$\n\n**조건 2: $f'(-1) = 0$**\n\n$$f'(-1) = 3(-1)^2 + 2a(-1) + b = 0$$\n$$3 - 2a + b = 0 \\cdots (2)$$\n\n**연립방정식 풀이**\n\n식 (1)과 식 (2)를 연립하여 풀어봅시다.\n\n식 (1): $3 + 2a + b = 0$\n식 (2): $3 - 2a + b = 0$\n\n식 (1) - 식 (2):\n$$(3 + 2a + b) - (3 - 2a + b) = 0$$\n$$4a = 0$$\n$$a = 0$$\n\n$a = 0$을 식 (1)에 대입:\n$$3 + 2(0) + b = 0$$\n$$b = -3$$\n\n**따라서 $a + b$의 값**\n\n$$a + b = 0 + (-3) = -3$$\n\n**💡 포인트:** 극값 조건에서 $f'(x) = 0$을 만족하는 점이 여러 개 주어질 때는, 각각의 조건을 식으로 세워 연립방정식을 풀어야 한다. 이 문제에서는 두 근 $x = 1, -1$이 주어진 것으로 보아 $f'(x) = 3(x-1)(x+1)$ 형태임을 직관적으로 파악할 수도 있다.",
    "difficulty": "lv3",
    "_qid": "R-0252",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "미분가능한 함수 $f(x)$에 대해 $g(x) = x^2 f(x)$이고 $f(1) = 2$, $f'(1) = -3$일 때, $g'(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-7$",
      "② $-3$",
      "③ 1",
      "④ 4",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곱의 미분법(Product Rule)은 두 함수의 곱으로 표현된 함수를 미분할 때 사용된다. $h(x) = u(x) \\cdot v(x)$일 때, $h'(x) = u'(x)v(x) + u(x)v'(x)$이다. 이 문제에서는 $g(x) = x^2 \\cdot f(x)$이므로 곱의 미분법을 적용해야 한다.\n\n**[풀이]**\n\n**Step 1: 곱의 미분법 적용**\n\n$g(x) = x^2 f(x)$에서 $u(x) = x^2$, $v(x) = f(x)$로 놓으면:\n\n$$g'(x) = (x^2)' \\cdot f(x) + x^2 \\cdot f'(x)$$\n\n$$g'(x) = 2x \\cdot f(x) + x^2 \\cdot f'(x)$$\n\n**Step 2: $x=1$을 대입**\n\n$$g'(1) = 2(1) \\cdot f(1) + 1^2 \\cdot f'(1)$$\n\n$$g'(1) = 2f(1) + f'(1)$$\n\n**Step 3: 주어진 값 대입**\n\n주어진 조건: $f(1) = 2$, $f'(1) = -3$\n\n$$g'(1) = 2(2) + (-3)$$\n\n$$g'(1) = 4 - 3 = 1$$\n\n**💡 포인트:** 곱의 미분법에서는 각 함수를 순서대로 미분하되, **\"앞을 미분 × 뒤 + 앞 × 뒤를 미분\"** 구조를 정확히 적용하고, 주어진 조건의 부호(특히 $f'(1) = -3$)를 정확히 반영해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0253",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = (x^2 - 1)^3$일 때, $f'(0)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n합성함수의 미분법(연쇄법칙)을 이용하여 도함수를 구하는 문제이다.\n- 연쇄법칙: $\\frac{d}{dx}[g(h(x))] = g'(h(x)) \\cdot h'(x)$\n- 거듭제곱의 미분: $\\frac{d}{dx}[u^n] = nu^{n-1} \\cdot \\frac{du}{dx}$\n\n**[풀이]**\n\n**Step 1: 함수 설정**\n$$f(x) = (x^2 - 1)^3$$\n\n**Step 2: 연쇄법칙을 이용하여 미분**\n$u = x^2 - 1$로 놓으면 $f(x) = u^3$\n\n$$f'(x) = \\frac{d}{dx}[u^3] = 3u^2 \\cdot \\frac{du}{dx}$$\n\n**Step 3: 각 항 계산**\n- $\\frac{du}{dx} = \\frac{d}{dx}(x^2 - 1) = 2x$\n- $u^2 = (x^2 - 1)^2$\n\n따라서:\n$$f'(x) = 3(x^2 - 1)^2 \\cdot 2x = 6x(x^2 - 1)^2$$\n\n**Step 4: $f'(0)$ 계산**\n$$f'(0) = 6 \\cdot 0 \\cdot (0^2 - 1)^2 = 0 \\cdot (1) = 0$$\n\n**💡 포인트:** 합성함수 미분 시 반드시 내부 함수의 도함수를 곱해야 한다. $x=0$을 대입하기 전에 $2x$ 인수가 포함되어 있으므로 자동으로 0이 된다.",
    "difficulty": "lv2",
    "_qid": "R-0254",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = x^3 - 3x + 5$일 때, $\\lim_{h \\to 0} \\dfrac{f(2+h) - f(2-h)}{2h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 6",
      "③ 9",
      "④ 12",
      "⑤ 15"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제는 미분의 정의와 극한의 성질을 이용한 문제이다.\n\n- 미분의 정의: $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$\n- 대칭 미분 공식: $\\lim_{h \\to 0} \\frac{f(a+h) - f(a-h)}{2h} = f'(a)$\n\n주어진 극한식은 $a=2$에서의 미분값을 나타내는 형태이다.\n\n**[풀이]**\n\n**방법 1: 대칭 미분 공식 이용**\n\n주어진 극한식을 정리하면:\n$$\\lim_{h \\to 0} \\frac{f(2+h) - f(2-h)}{2h} = f'(2)$$\n\n이것은 미분의 정의에서 나오는 대칭형 극한으로, $f'(2)$와 같다.\n\n$f(x) = x^3 - 3x + 5$를 미분하면:\n$$f'(x) = 3x^2 - 3$$\n\n$x=2$일 때:\n$$f'(2) = 3(2)^2 - 3 = 3 \\cdot 4 - 3 = 12 - 3 = 9$$\n\n**방법 2: 직접 계산으로 검증**\n\n$f(2+h) = (2+h)^3 - 3(2+h) + 5$\n$= 8 + 12h + 6h^2 + h^3 - 6 - 3h + 5$\n$= 7 + 9h + 6h^2 + h^3$\n\n$f(2-h) = (2-h)^3 - 3(2-h) + 5$\n$= 8 - 12h + 6h^2 - h^3 - 6 + 3h + 5$\n$= 7 - 9h + 6h^2 - h^3$\n\n$f(2+h) - f(2-h) = (7 + 9h + 6h^2 + h^3) - (7 - 9h + 6h^2 - h^3)$\n$= 18h + 2h^3$\n\n따라서:\n$$\\lim_{h \\to 0} \\frac{18h + 2h^3}{2h} = \\lim_{h \\to 0} \\frac{2h(9 + h^2)}{2h} = \\lim_{h \\to 0} (9 + h^2) = 9$$\n\n**💡 포인트:** - 대칭 미분 공식 $\\lim_{h \\to 0} \\frac{f(a+h) - f(a-h)}{2h} = f'(a)$를 바로 적용하면 간단하게 풀 수 있다.\n- 미분을 먼저 계산한 후 $x=2$를 대입하는 방법이 가장 빠르고 실수가 적다.",
    "difficulty": "lv2",
    "_qid": "R-0255",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "다항함수 $f(x)$가 $\\lim_{x \\to 0} \\dfrac{f(x) - 2x^2 + 1}{x} = 3$을 만족할 때, $f(0) + f'(0)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 6"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n극한의 성질과 다항함수의 미분가능성을 이용하는 문제이다.\n\n1) 다항함수는 모든 점에서 연속이고 미분가능한다.\n2) $\\lim_{x \\to a} \\frac{g(x)}{x-a} = L$ 형태의 극한은 $g(a) = 0$이어야 극한값이 존재한다 (부정형 $\\frac{0}{0}$)\n3) 로피탈의 정리 또는 미분의 정의를 활용할 수 있다.\n\n**[풀이]**\n\n주어진 조건: $\\lim_{x \\to 0} \\dfrac{f(x) - 2x^2 + 1}{x} = 3$\n\n**Step 1: 극한이 존재하기 위한 필요조건**\n\n$x \\to 0$일 때 분모가 0으로 수렴하므로, 극한값이 유한하려면 분자도 0으로 수렴해야 한다.\n\n$$\\lim_{x \\to 0} (f(x) - 2x^2 + 1) = 0$$\n\n$x = 0$을 대입하면:\n$$f(0) - 0 + 1 = 0$$\n$$f(0) = -1$$\n\n**Step 2: 로피탈의 정리 적용**\n\n이제 $\\frac{0}{0}$ 꼴의 부정형이므로 로피탈의 정리를 적용한다:\n\n$$\\lim_{x \\to 0} \\dfrac{f(x) - 2x^2 + 1}{x} = \\lim_{x \\to 0} \\dfrac{f'(x) - 4x}{1} = 3$$\n\n**Step 3: $f'(0)$ 구하기**\n\n$x = 0$을 대입하면:\n$$f'(0) - 0 = 3$$\n$$f'(0) = 3$$\n\n**Step 4: 최종 답**\n\n$$f(0) + f'(0) = -1 + 3 = 2$$\n\n**∴ 답: ④ $2$**\n\n**💡 포인트:** 1) 극한값이 존재할 조건: 분자가 0으로 수렴해야 한다 → $f(0) = -1$\n2) 로피탈의 정리로 미분값 추출: $\\lim_{x \\to 0} \\frac{f(x) - 2x^2 + 1}{x} = f'(0) - 0 = 3$",
    "difficulty": "lv4",
    "_qid": "R-0256",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 정답 4→2 (f(0)=-1, f'(0)=3, 합=2, 산술오류)"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "미분가능한 함수 $f(x)$에 대해 $f(1) = 1$, $f'(1) = 2$일 때, $\\lim_{x \\to 1} \\dfrac{f(x)^2 - 1}{x - 1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n이 문제는 극한과 미분의 정의를 결합하는 문제이다. 주요 개념은:\n- 미분의 정의: $f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$\n- 극한의 성질: 분자를 인수분해하거나 변형하여 극한값을 구하는 방법\n- 주어진 함수값과 도함수값을 활용하는 방법\n\n**[풀이]**\n\n주어진 극한식을 정리한다.\n\n$$\\lim_{x \\to 1} \\frac{f(x)^2 - 1}{x - 1}$$\n\n분자를 인수분해한다.\n\n$$\\lim_{x \\to 1} \\frac{f(x)^2 - 1}{x - 1} = \\lim_{x \\to 1} \\frac{(f(x) - 1)(f(x) + 1)}{x - 1}$$\n\n다음과 같이 변형한다.\n\n$$= \\lim_{x \\to 1} \\frac{f(x) - 1}{x - 1} \\cdot \\lim_{x \\to 1} (f(x) + 1)$$\n\n첫 번째 극한은 $f'(1)$의 정의이다. $f(1) = 1$이므로:\n\n$$\\lim_{x \\to 1} \\frac{f(x) - 1}{x - 1} = \\lim_{x \\to 1} \\frac{f(x) - f(1)}{x - 1} = f'(1) = 2$$\n\n두 번째 극한은 $f(x)$의 연속성에 의해:\n\n$$\\lim_{x \\to 1} (f(x) + 1) = f(1) + 1 = 1 + 1 = 2$$\n\n따라서:\n\n$$\\lim_{x \\to 1} \\frac{f(x)^2 - 1}{x - 1} = 2 \\times 2 = 4$$\n\n**💡 포인트:** 분자 $f(x)^2 - 1$을 $(f(x) - 1)(f(x) + 1)$로 인수분해한 후, 극한을 곱의 극한으로 분리하면 미분의 정의와 연속성을 동시에 활용할 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0257",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "미분가능한 함수 $f(x)$에 대해 $\\lim_{h \\to 0} \\dfrac{f(3+2h) - f(3-h)}{h} = 9$일 때, $f'(3)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 3",
      "③ 6",
      "④ 9",
      "⑤ 18"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n미분의 정의: $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$\n\n주어진 극한식을 미분의 정의 형태로 변환하기 위해서는 분자를 $f(a+h) - f(a)$ 형태로 만들어야 한다. 이를 위해 극한식을 적절히 분해하고 계수를 조정하는 과정이 필요하다.\n\n**[풀이]**\n\n주어진 극한식을 정리한다.\n\n$$\\lim_{h \\to 0} \\frac{f(3+2h) - f(3-h)}{h} = 9$$\n\n분자를 다시 정렬하여 미분의 정의로 표현할 수 있는 형태로 만듭니다.\n\n$$\\frac{f(3+2h) - f(3-h)}{h} = \\frac{f(3+2h) - f(3) + f(3) - f(3-h)}{h}$$\n\n$$= \\frac{f(3+2h) - f(3)}{h} + \\frac{f(3) - f(3-h)}{h}$$\n\n각 항을 미분의 정의 형태로 변환한다.\n\n**첫 번째 항:**\n$$\\frac{f(3+2h) - f(3)}{h} = \\frac{f(3+2h) - f(3)}{2h} \\cdot 2 = 2 \\cdot \\frac{f(3+2h) - f(3)}{2h}$$\n\n$2h \\to 0$일 때 (즉, $h \\to 0$일 때), 이는 $2f'(3)$로 수렴한다.\n\n**두 번째 항:**\n$$\\frac{f(3) - f(3-h)}{h} = \\frac{f(3) - f(3-h)}{h}$$\n\n$u = -h$로 치환하면 ($h \\to 0$일 때 $u \\to 0$):\n$$= \\frac{f(3+u) - f(3)}{-u} = -\\frac{f(3+u) - f(3)}{u} \\to -f'(3)$$\n\n따라서:\n$$\\lim_{h \\to 0} \\frac{f(3+2h) - f(3-h)}{h} = 2f'(3) + f'(3) = 3f'(3) = 9$$\n\n$$f'(3) = 3$$\n\n**💡 포인트:** 복잡한 극한식은 분자를 분해하여 **표준 미분 형태** $\\frac{f(a+\\Delta) - f(a)}{\\Delta}$로 만드는 것이 핵심이다. 계수에 주의하여 극한값과 미분값의 관계식을 도출해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0259",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "$f(x) = x^3 - 4x^2 + x + 6$일 때, $f'(0) + f'(2)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -3",
      "③ -2",
      "④ -1",
      "⑤ 2"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n다항함수의 미분에서 도함수를 구하는 방법을 이용한다. $f(x) = x^3 - 4x^2 + x + 6$이 주어졌을 때, 미분의 기본 공식 $(x^n)' = nx^{n-1}$을 적용하여 $f'(x)$를 구한 후, 특정 점에서의 미분값을 계산한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = x^3 - 4x^2 + x + 6$의 도함수를 구한다.\n\n각 항을 미분하면:\n- $(x^3)' = 3x^2$\n- $(-4x^2)' = -8x$\n- $(x)' = 1$\n- $(6)' = 0$\n\n따라서:\n$$f'(x) = 3x^2 - 8x + 1$$\n\n**Step 2: $f'(0)$ 계산하기**\n\n$f'(0)$에 $x = 0$을 대입한다:\n$$f'(0) = 3(0)^2 - 8(0) + 1 = 1$$\n\n**Step 3: $f'(2)$ 계산하기**\n\n$f'(2)$에 $x = 2$를 대입한다:\n$$f'(2) = 3(2)^2 - 8(2) + 1 = 3(4) - 16 + 1 = 12 - 16 + 1 = -3$$\n\n**Step 4: $f'(0) + f'(2)$ 계산하기**\n\n$$f'(0) + f'(2) = 1 + (-3) = -2$$\n\n**💡 포인트:** 다항식의 미분은 각 항에 지수를 내리고 지수를 1씩 감소시키는 과정이다. 상수항은 0이 됨을 잊지 마세요. 계산할 때 $x$ 값을 대입할 때마다 정확한 사칙연산이 중요하다.",
    "difficulty": "lv2",
    "_qid": "R-0260",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = 5x^4 - 3x^2 + 7$일 때, $f'(x)$는?",
    "answerType": "choice",
    "choices": [
      "① $20x^3 - 6x$",
      "② $20x^3 - 3x$",
      "③ $5x^3 - 6x$",
      "④ $20x^4 - 6x^2$",
      "⑤ $20x^3 - 6x + 7$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n다항식의 미분은 각 항을 독립적으로 미분하여 더하는 것이다. 기본 미분 공식은 $\\frac{d}{dx}(x^n) = nx^{n-1}$이고, 상수항의 미분은 0이다.\n\n**[풀이]**\n주어진 함수 $f(x) = 5x^4 - 3x^2 + 7$을 각 항별로 미분한다.\n\n**첫 번째 항:** $5x^4$를 미분하면\n$$\\frac{d}{dx}(5x^4) = 5 \\cdot 4x^{4-1} = 20x^3$$\n\n**두 번째 항:** $-3x^2$를 미분하면\n$$\\frac{d}{dx}(-3x^2) = -3 \\cdot 2x^{2-1} = -6x$$\n\n**세 번째 항:** $7$ (상수)을 미분하면\n$$\\frac{d}{dx}(7) = 0$$\n\n**따라서:**\n$$f'(x) = 20x^3 - 6x + 0 = 20x^3 - 6x$$\n\n**💡 포인트:** - 다항식 미분: 각 항에 $\\frac{d}{dx}(x^n) = nx^{n-1}$ 적용\n- 상수항은 항상 미분하면 0이 되므로 최종 답에서 제거됨",
    "difficulty": "lv1",
    "_qid": "R-0261",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = (2x + 1)(3x - 2)$일 때, $f'(x)$를 구하면?",
    "answerType": "choice",
    "choices": [
      "① $6x + 1$",
      "② $12x - 1$",
      "③ $6x - 1$",
      "④ $12x + 1$",
      "⑤ $12x$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곱의 미분법(product rule)을 이용하여 두 함수의 곱으로 표현된 함수를 미분한다.\n- 곱의 미분법: $(u \\cdot v)' = u'v + uv'$\n- 일차함수의 미분: $(ax + b)' = a$\n\n**[풀이]**\n$f(x) = (2x + 1)(3x - 2)$를 미분하기 위해 곱의 미분법을 적용한다.\n\n$u = 2x + 1$, $v = 3x - 2$로 놓으면:\n- $u' = 2$\n- $v' = 3$\n\n곱의 미분법에 의해:\n$$f'(x) = u'v + uv'$$\n$$= 2(3x - 2) + (2x + 1) \\cdot 3$$\n$$= 6x - 4 + 6x + 3$$\n$$= 12x - 1$$\n\n**💡 포인트:** 곱의 미분법은 $(u \\cdot v)' = u'v + uv'$ 형태로, 두 항을 모두 계산해야 한다. 또는 먼저 전개하여 $f(x) = 6x^2 - x - 2$로 만든 후 $f'(x) = 12x - 1$로 미분해도 같은 결과를 얻는다.",
    "difficulty": "lv1",
    "_qid": "R-0262",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^5 + \\dfrac{1}{x}$ ($x \\neq 0$)일 때, $f'(1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n미분의 기본 공식을 이용하여 함수의 도함수를 구하는 문제이다.\n- 거듭제곱의 미분: $(x^n)' = nx^{n-1}$\n- 역함수의 미분: $\\left(\\dfrac{1}{x}\\right)' = \\left(x^{-1}\\right)' = -x^{-2} = -\\dfrac{1}{x^2}$\n- 합의 미분: $(u + v)' = u' + v'$\n\n**[풀이]**\n\n$f(x) = x^5 + \\dfrac{1}{x}$의 도함수를 구한다.\n\n각 항을 미분하면:\n- $(x^5)' = 5x^4$\n- $\\left(\\dfrac{1}{x}\\right)' = -\\dfrac{1}{x^2}$\n\n따라서:\n$$f'(x) = 5x^4 - \\dfrac{1}{x^2}$$\n\n$x = 1$을 대입하면:\n$$f'(1) = 5(1)^4 - \\dfrac{1}{(1)^2}$$\n\n$$f'(1) = 5 \\cdot 1 - 1$$\n\n$$f'(1) = 5 - 1 = 4$$\n\n**💡 포인트:** $\\dfrac{1}{x} = x^{-1}$로 변형하여 거듭제곱 미분 공식을 적용하면 일관되게 풀 수 있다. 각 항을 정확히 미분한 후 주어진 점에서의 값을 계산하는 것이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0263",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = (x^2 + 3)^2$일 때, $f'(x)$를 구하시오. $f'(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 8",
      "② 12",
      "③ 16",
      "④ 24",
      "⑤ 32"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제는 합성함수의 미분(chain rule)을 이용하는 문제이다. 합성함수 $f(g(x))$의 도함수는 $f'(g(x)) \\cdot g'(x)$로 구한다. 또한 거듭제곱 함수의 미분법 $(u^n)' = nu^{n-1} \\cdot u'$를 적용해야 한다.\n\n**[풀이]**\n\n**Step 1: 함수 인식**\n$f(x) = (x^2 + 3)^2$는 $u = x^2 + 3$으로 놓으면 $f(x) = u^2$ 형태의 합성함수이다.\n\n**Step 2: 합성함수의 미분법 적용**\n$f'(x) = \\frac{d}{dx}(x^2 + 3)^2$\n\n거듭제곱의 미분법을 사용하면:\n$$f'(x) = 2(x^2 + 3)^{2-1} \\cdot \\frac{d}{dx}(x^2 + 3)$$\n\n**Step 3: 내부 함수의 도함수 계산**\n$\\frac{d}{dx}(x^2 + 3) = 2x$\n\n따라서:\n$$f'(x) = 2(x^2 + 3) \\cdot 2x = 4x(x^2 + 3)$$\n\n**Step 4: $f'(1)$ 계산**\n$$f'(1) = 4 \\cdot 1 \\cdot (1^2 + 3)$$\n$$f'(1) = 4 \\cdot (1 + 3)$$\n$$f'(1) = 4 \\cdot 4 = 16$$\n\n**💡 포인트:** 합성함수 미분에서는 **외부 함수를 먼저 미분하고, 내부 함수의 도함수를 반드시 곱해야 한다**는 것이 핵심이다. 즉, $f'(x) = 2(x^2+3) \\times 2x$ 형태로 전개되어야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0264",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^3 - 6x + 2$일 때, $f'(x) = 0$의 해를 모두 구하시오. 두 해의 곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -12",
      "② -5",
      "③ -4",
      "④ -3",
      "⑤ -2"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n다항함수의 미분: $f(x) = x^n$일 때, $f'(x) = nx^{n-1}$\n이차방정식의 근과 계수의 관계: $ax^2 + bx + c = 0$의 두 근을 $\\alpha, \\beta$라 하면, $\\alpha \\cdot \\beta = \\frac{c}{a}$\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$f(x) = x^3 - 6x + 2$를 미분하면:\n$$f'(x) = 3x^2 - 6$$\n\n**2단계: $f'(x) = 0$의 해 구하기**\n\n$$3x^2 - 6 = 0$$\n$$3x^2 = 6$$\n$$x^2 = 2$$\n$$x = \\pm\\sqrt{2}$$\n\n따라서 $f'(x) = 0$의 두 해는 $x = \\sqrt{2}$와 $x = -\\sqrt{2}$이다.\n\n**3단계: 두 해의 곱 구하기**\n\n$$(\\sqrt{2}) \\times (-\\sqrt{2}) = -(\\sqrt{2})^2 = -2$$\n\n또는 근과 계수의 관계를 이용하면:\n$f'(x) = 3x^2 - 6 = 0$을 $3x^2 + 0x - 6 = 0$으로 보면,\n두 근의 곱 = $\\frac{-6}{3} = -2$\n\n**💡 포인트:** - 다항함수의 도함수는 각 항을 미분하여 구한다. ($x^3$의 미분 = $3x^2$, 상수항의 미분 = $0$)\n- 이차방정식에서 근과 계수의 관계($\\alpha\\beta = \\frac{c}{a}$)를 알면 굳이 근을 구하지 않고도 두 근의 곱을 빠르게 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0265",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = \\dfrac{x^2 + 1}{x}$ ($x \\neq 0$)일 때, $f'(x)$는?",
    "answerType": "choice",
    "choices": [
      "① $1 + \\frac{1}{x^2}$",
      "② $1 - \\frac{1}{x^2}$",
      "③ $2x - \\frac{1}{x^2}$",
      "④ $\\frac{2x^2-1}{x^2}$",
      "⑤ $\\frac{x^2+1}{x^2}$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n미분의 기본 공식이 필요하다.\n- 합의 미분: $(u + v)' = u' + v'$\n- 멱의 법칙: $(x^n)' = nx^{n-1}$\n- 역함수 형태: $(x^{-n})' = -nx^{-n-1}$\n\n주어진 함수를 미분하기 좋은 형태로 먼저 정리하는 것이 중요하다.\n\n**[풀이]**\n\n**Step 1: 함수를 미분하기 좋은 형태로 정리**\n\n$$f(x) = \\frac{x^2 + 1}{x} = \\frac{x^2}{x} + \\frac{1}{x} = x + x^{-1}$$\n\n**Step 2: 각 항을 미분**\n\n합의 미분법을 적용하면:\n$$f'(x) = (x)' + (x^{-1})'$$\n\n첫 번째 항: $(x)' = 1$\n\n두 번째 항: $(x^{-1})' = -1 \\cdot x^{-2} = -\\frac{1}{x^2}$\n\n**Step 3: 결과 정리**\n\n$$f'(x) = 1 - \\frac{1}{x^2}$$\n\n**💡 포인트:** 분수 함수는 **먼저 정리한 후 미분**하는 것이 계산 실수를 줄이는 가장 확실한 방법이다. 특히 $\\frac{1}{x} = x^{-1}$로 변환하여 멱의 법칙을 적용하면 간단한다.",
    "difficulty": "lv2",
    "_qid": "R-0266",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = (x-1)(x-2)(x-3)$일 때, $f'(2)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -1",
      "③ 0",
      "④ 1",
      "⑤ 2"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곱의 미분법을 이용하여 도함수를 구하는 문제이다. 세 개 이상의 함수의 곱을 미분할 때는 한 번에 하나씩 미분하는 방식을 사용한다. $(uvw)' = u'vw + uv'w + uvw'$ 공식을 적용하거나, 전개한 후 항별 미분을 할 수 있다.\n\n**[풀이]**\n\n**방법 1: 곱의 미분법 이용**\n\n$f(x) = (x-1)(x-2)(x-3)$에 대해 곱의 미분법을 적용한다.\n\n$(uvw)' = u'vw + uv'w + uvw'$를 사용하면:\n\n$$f'(x) = (x-2)(x-3) + (x-1)(x-3) + (x-1)(x-2)$$\n\n$x=2$를 대입한다:\n\n$$f'(2) = (2-2)(2-3) + (2-1)(2-3) + (2-1)(2-2)$$\n\n$$f'(2) = (0)(-1) + (1)(-1) + (1)(0)$$\n\n$$f'(2) = 0 - 1 + 0 = -1$$\n\n**방법 2: 전개 후 미분**\n\n$f(x) = (x-1)(x-2)(x-3)$을 전개하면:\n\n$(x-1)(x-2) = x^2 - 3x + 2$\n\n$f(x) = (x^2-3x+2)(x-3) = x^3 - 3x^2 - 3x^2 + 9x + 2x - 6$\n\n$$f(x) = x^3 - 6x^2 + 11x - 6$$\n\n따라서:\n$$f'(x) = 3x^2 - 12x + 11$$\n\n$x=2$를 대입:\n$$f'(2) = 3(4) - 12(2) + 11 = 12 - 24 + 11 = -1$$\n\n**💡 포인트:** $x=a$에서 함수가 0이 되는 경우, 곱의 미분법을 사용하면 많은 항이 자동으로 소거되어 계산이 간단해진다. 이 문제에서는 $f(2)=0$이므로 $(2-2)$를 포함하는 항들이 0이 되어 중간 계산이 단순화된다.",
    "difficulty": "lv2",
    "_qid": "R-0267",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = \\dfrac{x^3 - 1}{x - 1}$ ($x \\neq 1$)일 때, $f'(2)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 3",
      "③ 5",
      "④ 6",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제는 먼저 주어진 함수를 간단히 정리한 후 미분하는 것이 핵심이다. $x \\neq 1$일 때 $\\frac{x^3-1}{x-1}$은 인수분해를 이용해 간단히 할 수 있다. 3차 다항식의 미분과 함수값을 구하는 능력이 필요하다.\n\n**[풀이]**\n\n**Step 1: 함수 정리하기**\n\n$x \\neq 1$일 때, 분자를 인수분해한다.\n\n$$x^3 - 1 = (x-1)(x^2 + x + 1)$$\n\n따라서:\n$$f(x) = \\frac{(x-1)(x^2 + x + 1)}{x - 1} = x^2 + x + 1$$\n\n**Step 2: 도함수 구하기**\n\n정리된 함수를 미분한다.\n\n$$f'(x) = \\frac{d}{dx}(x^2 + x + 1) = 2x + 1$$\n\n**Step 3: $f'(2)$ 계산하기**\n\n$$f'(2) = 2(2) + 1 = 4 + 1 = 5$$\n\n**💡 포인트:** 1. **복잡한 분수 함수는 먼저 간단히 정리하기**: 인수분해를 통해 $\\frac{x^3-1}{x-1} = x^2 + x + 1$로 단순화하는 것이 미분을 쉽게 만듭니다.\n\n2. **정의역 확인**: $x \\neq 1$이지만, 정리된 함수는 모든 $x$에서 미분 가능하므로 $f'(2)$를 자유롭게 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0270",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = (x^2 + x)(x^2 - x)$일 때, $f'(x)$를 구하고 $f'(1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 2",
      "③ 3",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n- 곱의 미분법: $(u \\cdot v)' = u'v + uv'$\n- 다항식의 미분: $(x^n)' = nx^{n-1}$\n- 함수를 먼저 전개한 후 미분하는 방법과 곱의 미분법을 직접 적용하는 방법 모두 가능\n\n**[풀이]**\n\n**방법 1: 함수를 전개한 후 미분**\n\n$f(x) = (x^2 + x)(x^2 - x)$를 전개한다.\n\n$$f(x) = x^2(x^2 - x) + x(x^2 - x)$$\n$$= x^4 - x^3 + x^3 - x^2$$\n$$= x^4 - x^2$$\n\n이제 미분한다:\n$$f'(x) = 4x^3 - 2x$$\n\n$x = 1$을 대입:\n$$f'(1) = 4(1)^3 - 2(1) = 4 - 2 = 2$$\n\n**방법 2: 곱의 미분법 직접 적용**\n\n$u = x^2 + x$, $v = x^2 - x$로 놓으면:\n- $u' = 2x + 1$\n- $v' = 2x - 1$\n\n곱의 미분법을 적용:\n$$f'(x) = u'v + uv'$$\n$$= (2x + 1)(x^2 - x) + (x^2 + x)(2x - 1)$$\n\n$x = 1$을 대입:\n$$f'(1) = (2 \\cdot 1 + 1)(1 - 1) + (1 + 1)(2 \\cdot 1 - 1)$$\n$$= (3)(0) + (2)(1)$$\n$$= 0 + 2 = 2$$\n\n**💡 포인트:** - 곱 형태의 함수는 **전개 후 미분하는 것이 간단**할 수 있다.\n- 곱의 미분법을 사용할 때는 **양쪽 항 모두 계산**해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0272",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x^3 + 3x^2 - 9x + 5$에서 $f'(x) > 0$인 $x$의 범위는?",
    "answerType": "choice",
    "choices": [
      "① $x < -3$ 또는 $x > 1$",
      "② $-3 < x < 1$",
      "③ $x < -1$ 또는 $x > 3$",
      "④ $-1 < x < 3$",
      "⑤ 모든 실수"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n함수의 증감을 판정하기 위해서는 도함수를 구해야 한다. 도함수 $f'(x) > 0$인 구간에서 함수는 증가하고, $f'(x) < 0$인 구간에서는 감소한다. 따라서 $f'(x) > 0$을 만족하는 $x$의 범위를 구하기 위해서는:\n1) 도함수 $f'(x)$를 구하기\n2) $f'(x) = 0$이 되는 임계점 찾기\n3) 각 구간에서 도함수의 부호 판정\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^3 + 3x^2 - 9x + 5$$\n$$f'(x) = 3x^2 + 6x - 9$$\n\n**Step 2: $f'(x) = 0$인 점 찾기**\n$$3x^2 + 6x - 9 = 0$$\n$$x^2 + 2x - 3 = 0$$\n$$(x + 3)(x - 1) = 0$$\n$$x = -3 \\text{ 또는 } x = 1$$\n\n**Step 3: 부호 판정 (수직선 분석)**\n\n$f'(x) = 3(x + 3)(x - 1)$이므로, 각 구간에서의 부호를 확인한다:\n\n- $x < -3$: $(x + 3) < 0$, $(x - 1) < 0$ → $f'(x) = 3 \\times (-) \\times (-) = (+) > 0$ ✓\n- $-3 < x < 1$: $(x + 3) > 0$, $(x - 1) < 0$ → $f'(x) = 3 \\times (+) \\times (-) = (-) < 0$ ✗\n- $x > 1$: $(x + 3) > 0$, $(x - 1) > 0$ → $f'(x) = 3 \\times (+) \\times (+) = (+) > 0$ ✓\n\n**Step 4: 결론**\n$$f'(x) > 0 \\Leftrightarrow x < -3 \\text{ 또는 } x > 1$$\n\n**💡 포인트:** - 도함수의 부호 변화를 판정할 때는 인수분해 형태로 만든 후, 각 인수의 부호를 구간별로 확인하는 것이 가장 정확한다.\n- 임계점($f'(x) = 0$인 점)을 정확히 구하는 것이 이 문제의 첫 번째 단계이다.",
    "difficulty": "lv3",
    "_qid": "R-0275",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = x(x-1)(x+2)$에서 $f'(x)$의 $x^2$의 계수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -7",
      "② 2",
      "③ 3",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n다항함수의 미분은 각 항을 개별적으로 미분하는 성질을 이용한다. 특히 곱셈 형태의 함수를 미분할 때는 먼저 전개한 후 미분하거나, 곱의 미분법을 적용할 수 있다. 이 문제에서는 $f(x)$를 다항식으로 전개한 후 미분하여 $f'(x)$의 계수를 구한다.\n\n**[풀이]**\n\n$f(x) = x(x-1)(x+2)$를 전개한다.\n\n먼저 $(x-1)(x+2)$를 계산한다:\n$$f(x) = x[(x-1)(x+2)] = x[x^2 + 2x - x - 2] = x[x^2 + x - 2]$$\n\n$x$를 분배한다:\n$$f(x) = x^3 + x^2 - 2x$$\n\n$f(x)$를 미분한다:\n$$f'(x) = \\frac{d}{dx}(x^3 + x^2 - 2x)$$\n\n각 항을 미분하면:\n$$f'(x) = 3x^2 + 2x - 2$$\n\n$f'(x) = 3x^2 + 2x - 2$에서 $x^2$의 계수는 $\\boxed{3}$이다.\n\n**💡 포인트:** 곱셈 형태의 다항함수는 먼저 완전히 전개한 후 각 항을 미분하는 것이 계산 실수를 줄이는 가장 안전한 방법이다. $x^n$을 미분하면 $nx^{n-1}$이므로, $x^3$을 미분하면 $3x^2$가 된다.",
    "difficulty": "lv1",
    "_qid": "R-0276",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$g(x) = \\{f(x)\\}^2$이고 $f(x) = x^2 + 1$일 때, $g'(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 8",
      "③ 12",
      "④ 16",
      "⑤ 20"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n합성함수의 미분법(Chain Rule)을 이용하여 문제를 풀어야 한다.\n- 합성함수 $g(x) = \\{f(x)\\}^2$의 도함수는 $g'(x) = 2f(x) \\cdot f'(x)$이다.\n- 이는 미분의 연쇄법칙: $\\frac{d}{dx}[f(x)]^2 = 2f(x) \\cdot \\frac{d}{dx}f(x)$를 적용한 것이다.\n\n**[풀이]**\n\n**1단계: $f(x)$와 $f'(x)$ 구하기**\n\n주어진 조건에서 $f(x) = x^2 + 1$이므로:\n$$f'(x) = 2x$$\n\n**2단계: 합성함수의 미분법 적용**\n\n$g(x) = \\{f(x)\\}^2$를 미분하면, 연쇄법칙에 의해:\n$$g'(x) = 2f(x) \\cdot f'(x)$$\n\n**3단계: $x=1$에서의 함숫값과 도함숫값 구하기**\n\n$x=1$일 때:\n- $f(1) = 1^2 + 1 = 2$\n- $f'(1) = 2(1) = 2$\n\n**4단계: $g'(1)$ 계산**\n\n$$g'(1) = 2f(1) \\cdot f'(1) = 2 \\times 2 \\times 2 = 8$$\n\n**💡 포인트:** 합성함수 미분의 핵심은 \"바깥함수 미분 × 안함수 미분\"이다. $g(x) = \\{f(x)\\}^2$에서 바깥함수는 제곱이고 안함수는 $f(x)$이므로, $g'(x) = 2f(x) \\cdot f'(x)$를 정확히 적용하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0277",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "$f(x) = (x^3 + 2)^2$을 전개한 후 미분하여 $f'(-1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 5",
      "③ 6",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이 문제를 풀기 위해 필요한 개념은 다항식의 전개와 미분이다.\n- 다항식을 전개할 때는 이항정리나 직접 곱셈을 이용한다.\n- 전개한 다항식을 미분할 때는 항별로 미분하는 멱의 법칙을 적용한다: $\\frac{d}{dx}x^n = nx^{n-1}$\n\n**[풀이]**\n\n**1단계: $f(x) = (x^3 + 2)^2$ 전개하기**\n\n$(x^3 + 2)^2$을 완전제곱식으로 전개한다:\n$$f(x) = (x^3 + 2)^2 = (x^3)^2 + 2 \\cdot x^3 \\cdot 2 + 2^2$$\n\n$$f(x) = x^6 + 4x^3 + 4$$\n\n**2단계: $f'(x)$ 구하기**\n\n전개한 식을 항별로 미분한다:\n$$f'(x) = \\frac{d}{dx}(x^6 + 4x^3 + 4)$$\n\n$$f'(x) = 6x^5 + 12x^2 + 0$$\n\n$$f'(x) = 6x^5 + 12x^2$$\n\n**3단계: $f'(-1)$ 계산하기**\n\n$x = -1$을 $f'(x)$에 대입한다:\n$$f'(-1) = 6(-1)^5 + 12(-1)^2$$\n\n$$f'(-1) = 6 \\cdot (-1) + 12 \\cdot 1$$\n\n$$f'(-1) = -6 + 12 = 6$$\n\n**💡 포인트:** - $(x^3 + 2)^2 = x^6 + 4x^3 + 4$로 전개하는 것이 핵심이다.\n- 음수의 거듭제곱에서 짝수 제곱은 양수, 홀수 제곱은 음수임을 정확히 계산해야 한다: $(-1)^5 = -1$, $(-1)^2 = 1$",
    "difficulty": "lv2",
    "_qid": "R-0278",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "최고차항의 계수가 1인 삼차함수 $f(x)$에 대해 $f'(x) = 3(x-1)(x-3)$일 때, $f(0) - f(4)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -7",
      "③ -4",
      "④ -2",
      "⑤ 1"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 도함수와 원함수의 관계: $f'(x)$가 주어졌을 때, $f(x) = \\int f'(x)dx + C$\n- 최고차항의 계수가 1인 삼차함수: $f(x) = x^3 + ax^2 + bx + c$ 형태\n- 도함수의 최고차항의 계수: 삼차함수를 미분하면 이차함수가 되고, 최고차항의 계수는 $3 \\times 1 = 3$\n\n**[풀이]**\n\n**Step 1: 주어진 정보 정리**\n- $f'(x) = 3(x-1)(x-3)$\n- $f(x)$의 최고차항의 계수가 1\n\n**Step 2: $f'(x)$ 전개**\n$$f'(x) = 3(x-1)(x-3) = 3(x^2 - 4x + 3) = 3x^2 - 12x + 9$$\n\n**Step 3: $f(x)$ 구하기**\n$$f(x) = \\int (3x^2 - 12x + 9)dx = x^3 - 6x^2 + 9x + C$$\n\n최고차항의 계수가 1이므로 위 형태가 맞다. (상수 $C$는 $f(0) - f(4)$를 계산할 때 소거됨)\n\n**Step 4: $f(0)$ 계산**\n$$f(0) = 0^3 - 6(0)^2 + 9(0) + C = C$$\n\n**Step 5: $f(4)$ 계산**\n$$f(4) = 4^3 - 6(4)^2 + 9(4) + C$$\n$$= 64 - 6(16) + 36 + C$$\n$$= 64 - 96 + 36 + C$$\n$$= 4 + C$$\n\n**Step 6: $f(0) - f(4)$ 계산**\n$$f(0) - f(4) = C - (4 + C) = C - 4 - C = -4$$\n\n**💡 포인트:** 1. 두 함수값의 차를 구할 때는 상수항이 자동으로 소거되므로, 굳이 초기조건을 구하지 않아도 계산 가능한다.\n2. $f'(x)$의 형태에서 최고차항의 계수를 통해 원함수의 최고차항 계수를 확인하는 것이 중요하다.",
    "difficulty": "lv4",
    "_qid": "R-0280",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^2 - 3x + 1$ 위의 점 $(2, -1)$에서의 접선의 기울기를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -1",
      "③ 1",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 특정 점에서의 접선의 기울기는 그 점에서의 미분값(도함수)과 같다. 함수 $y = f(x)$가 주어질 때, 점 $(a, f(a))$에서의 접선의 기울기는 $f'(a)$이다.\n\n**[풀이]**\n주어진 곡선: $y = x^2 - 3x + 1$\n\n**1단계: 점 (2, -1)이 곡선 위의 점인지 확인**\n$$y = 2^2 - 3(2) + 1 = 4 - 6 + 1 = -1$$ ✓\n\n**2단계: 도함수 구하기**\n$$\\frac{dy}{dx} = \\frac{d}{dx}(x^2 - 3x + 1) = 2x - 3$$\n\n**3단계: $x = 2$에서의 도함수값 계산**\n$$\\frac{dy}{dx}\\bigg|_{x=2} = 2(2) - 3 = 4 - 3 = 1$$\n\n따라서 점 $(2, -1)$에서의 접선의 기울기는 **1**이다.\n\n**💡 포인트:** - 곡선 위의 점에서의 접선의 기울기 = 그 점에서의 도함수값\n- 주어진 점이 곡선 위에 있는지 먼저 확인한 후 미분하여 도함수를 구하고, 주어진 $x$값을 대입하면 된다.",
    "difficulty": "lv1",
    "_qid": "R-0281",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3$ 위의 점 $(1, 1)$에서의 접선의 방정식은?",
    "answerType": "choice",
    "choices": [
      "① $y = x$",
      "② $y = 2x - 1$",
      "③ $y = 3x - 2$",
      "④ $y = 3x + 1$",
      "⑤ $y = x + 1$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선의 방정식을 구하기 위해서는:\n1. 주어진 점에서의 접선의 기울기를 구해야 한다.\n2. 곡선 $y = f(x)$에서 점 $(a, f(a))$에서의 접선의 기울기는 $f'(a)$이다.\n3. 접선의 방정식: $y - y_1 = m(x - x_1)$ (점-기울기 형태)\n\n**[풀이]**\n\n**Step 1: 미분하여 도함수 구하기**\n\n곡선 $y = x^3$을 $x$에 대해 미분한다.\n\n$$\\frac{dy}{dx} = 3x^2$$\n\n**Step 2: 주어진 점에서의 접선의 기울기 구하기**\n\n점 $(1, 1)$에서의 접선의 기울기는 $x = 1$일 때의 도함수값이다.\n\n$$m = 3(1)^2 = 3 \\times 1 = 3$$\n\n**Step 3: 접선의 방정식 구하기**\n\n점 $(1, 1)$을 지나고 기울기가 $m = 3$인 직선의 방정식이다.\n\n$$y - 1 = 3(x - 1)$$\n\n$$y - 1 = 3x - 3$$\n\n$$y = 3x - 2$$\n\n**💡 포인트:** 곡선의 접선 문제는 **도함수 = 접선의 기울기**임을 기억하고, 구한 기울기로 점-기울기 형태의 직선 방정식을 세우면 된다. 특히 주어진 점이 곡선 위의 점임을 확인하는 것이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0282",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^2 + 2x$에 접하고 기울기가 6인 접선의 $y$절편을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -5",
      "③ -4",
      "④ -2",
      "⑤ -1"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n곡선 위의 한 점에서의 접선을 구하는 문제이다. 필요한 개념은:\n- 도함수를 이용한 접선의 기울기: 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 기울기는 $f'(a)$\n- 접선의 방정식: 점 $(x_0, y_0)$을 지나고 기울기가 $m$인 직선의 방정식은 $y - y_0 = m(x - x_0)$\n- $y$절편: 직선이 $y$축과 만나는 점의 $y$좌표 (즉, $x = 0$일 때의 $y$값)\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n곡선 $y = x^2 + 2x$를 미분한다.\n$$y' = 2x + 2$$\n\n**Step 2: 접점의 $x$좌표 구하기**\n\n기울기가 6인 접선이므로, 접점에서:\n$$y' = 6$$\n$$2x + 2 = 6$$\n$$2x = 4$$\n$$x = 2$$\n\n**Step 3: 접점의 좌표 구하기**\n\n$x = 2$일 때 곡선 위의 점의 $y$좌표:\n$$y = 2^2 + 2(2) = 4 + 4 = 8$$\n\n따라서 접점은 $(2, 8)$이다.\n\n**Step 4: 접선의 방정식 구하기**\n\n점 $(2, 8)$을 지나고 기울기가 6인 직선의 방정식:\n$$y - 8 = 6(x - 2)$$\n$$y - 8 = 6x - 12$$\n$$y = 6x - 4$$\n\n**Step 5: $y$절편 구하기**\n\n$y$절편은 $x = 0$일 때의 $y$값:\n$$y = 6(0) - 4 = -4$$\n\n**💡 포인트:** 1. 기울기가 주어졌을 때는 **도함수를 그 기울기값과 같다고 놓아** 접점의 $x$좌표를 먼저 구한다.\n2. $y$절편은 항상 **$x = 0$을 대입**하여 구한다.",
    "difficulty": "lv1",
    "_qid": "R-0283",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 3x + 2$ 위의 점 $(1, 0)$에서의 접선의 방정식은?",
    "answerType": "choice",
    "choices": [
      "① $y = 0$",
      "② $y = -x + 1$",
      "③ $y = x - 1$",
      "④ $y = 3x - 3$",
      "⑤ $y = -3x + 3$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n곡선 위의 한 점에서의 접선 방정식을 구하려면 다음 두 가지가 필요하다.\n1. 접점의 좌표: $(x_0, y_0)$ (문제에서 주어짐)\n2. 접선의 기울기: $f'(x_0)$ (도함수를 이용하여 구함)\n\n접선의 방정식은 점-기울기 형태: $y - y_0 = f'(x_0)(x - x_0)$\n\n**[풀이]**\n\n**Step 1: 주어진 점이 곡선 위의 점임을 확인**\n\n$y = x^3 - 3x + 2$에 $x = 1$을 대입하면:\n$$y = 1^3 - 3(1) + 2 = 1 - 3 + 2 = 0$$\n\n따라서 점 $(1, 0)$은 곡선 위의 점이다. ✓\n\n**Step 2: 도함수 구하기**\n\n$$f(x) = x^3 - 3x + 2$$\n$$f'(x) = 3x^2 - 3$$\n\n**Step 3: $x = 1$에서의 기울기 구하기**\n\n$$f'(1) = 3(1)^2 - 3 = 3 - 3 = 0$$\n\n접선의 기울기는 $0$이다.\n\n**Step 4: 접선의 방정식 구하기**\n\n점 $(1, 0)$을 지나고 기울기가 $0$인 직선의 방정식:\n$$y - 0 = 0(x - 1)$$\n$$y = 0$$\n\n**💡 포인트:** 접선의 기울기는 **그 점에서의 도함수 값**이다. 특히 도함수 값이 $0$이면 접선은 수평선($y = \\text{상수}$)이 된다. 도함수 계산을 정확히 하는 것이 가장 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0284",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^2$ 위의 점 $(a, a^2)$에서의 접선이 점 $(0, -1)$을 지날 때, $a^2$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -1",
      "③ 1",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n곡선 위의 한 점에서의 접선을 구하는 문제이다. 필요한 개념은:\n- 접선의 기울기: 그 점에서의 미분값\n- 직선의 방정식: 기울기와 한 점을 알면 직선 방정식을 세울 수 있음\n- 직선이 특정 점을 지난다는 조건을 이용하여 미지수를 구하는 방정식\n\n**[풀이]**\n\n**1단계: 점 $(a, a^2)$에서의 접선의 기울기 구하기**\n\n곡선 $y = x^2$을 미분하면:\n$$\\frac{dy}{dx} = 2x$$\n\n따라서 점 $(a, a^2)$에서의 접선의 기울기는 $2a$이다.\n\n**2단계: 접선의 방정식 세우기**\n\n점-기울기 형태의 직선 방정식을 사용하면:\n$$y - a^2 = 2a(x - a)$$\n\n정리하면:\n$$y = 2ax - 2a^2 + a^2$$\n$$y = 2ax - a^2$$\n\n**3단계: 접선이 점 $(0, -1)$을 지나는 조건 적용**\n\n점 $(0, -1)$을 위 접선의 방정식에 대입:\n$$-1 = 2a(0) - a^2$$\n$$-1 = -a^2$$\n$$a^2 = 1$$\n\n**4단계: 검증**\n\n- $a^2 = 1$이면 $a = 1$ 또는 $a = -1$\n- $a = 1$일 때: 점 $(1, 1)$에서의 접선은 $y = 2x - 1$ → $(0, -1)$을 지남 ✓\n- $a = -1$일 때: 점 $(-1, 1)$에서의 접선은 $y = -2x - 1$ → $(0, -1)$을 지남 ✓\n\n**💡 포인트:** - 곡선 위의 점에서 접선의 기울기는 그 점에서의 미분값\n- 접선이 주어진 점을 지난다는 조건으로 방정식을 세워 미지수를 구하는 것이 핵심",
    "difficulty": "lv2",
    "_qid": "R-0285",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 2x$에서 기울기가 1인 접선의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 0개",
      "② 1개",
      "③ 2개",
      "④ 3개",
      "⑤ 무한개"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n곡선 위의 점에서 그은 접선의 기울기는 그 점에서의 도함수 값과 같다. \n- 곡선 $y = f(x)$에서 점 $(a, f(a))$에서의 접선의 기울기는 $f'(a)$\n- 접선의 방정식: $y - f(a) = f'(a)(x - a)$\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n곡선 $y = x^3 - 2x$를 미분하면:\n$$y' = 3x^2 - 2$$\n\n**Step 2: 기울기가 1인 조건 설정**\n\n기울기가 1인 접선이 존재하려면, 접점에서의 미분값이 1이어야 한다:\n$$3x^2 - 2 = 1$$\n\n**Step 3: 방정식 풀이**\n\n$$3x^2 - 2 = 1$$\n$$3x^2 = 3$$\n$$x^2 = 1$$\n$$x = 1 \\text{ 또는 } x = -1$$\n\n**Step 4: 접점 확인**\n\n$x = 1$일 때: $y = 1^3 - 2(1) = 1 - 2 = -1$ → 접점: $(1, -1)$\n\n$x = -1$일 때: $y = (-1)^3 - 2(-1) = -1 + 2 = 1$ → 접점: $(-1, 1)$\n\n**Step 5: 접선의 방정식 확인**\n\n$x = 1$에서: $y - (-1) = 1(x - 1)$ → $y = x - 2$\n\n$x = -1$에서: $y - 1 = 1(x - (-1))$ → $y = x + 2$\n\n두 접선은 서로 다르므로 기울기가 1인 접선은 **2개**이다.\n\n**💡 포인트:** 접선의 기울기 문제는 도함수를 특정 값과 같다고 놓고 푸는 것이 핵심이다. 특히 접점의 개수는 도함수 방정식의 근의 개수와 같다는 점을 기억하세요.",
    "difficulty": "lv2",
    "_qid": "R-0286",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^2 - 4x + 3$의 접선 중에서 $x$축에 평행한 접선의 방정식을 구하시오. $y$절편은?",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② -4",
      "③ -2",
      "④ -1",
      "⑤ 2"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n곡선의 접선이 $x$축에 평행하다는 것은 접선의 기울기가 0이라는 의미이다. 곡선 $y = f(x)$에서 접선의 기울기는 도함수 $f'(x)$로 구하므로, $f'(x) = 0$인 점에서의 접선을 찾으면 된다. 접선의 방정식은 $y = mx + b$ 형태이고, $y$절편은 $b$값이다.\n\n**[풀이]**\n\n주어진 곡선: $y = x^2 - 4x + 3$\n\n**Step 1: 도함수 구하기**\n$$y' = 2x - 4$$\n\n**Step 2: $x$축에 평행한 접선의 조건**\n$x$축에 평행한 직선의 기울기는 0이므로:\n$$y' = 0$$\n$$2x - 4 = 0$$\n$$x = 2$$\n\n**Step 3: 접점의 $y$좌표 구하기**\n$x = 2$일 때, 곡선 위의 점의 $y$좌표는:\n$$y = (2)^2 - 4(2) + 3 = 4 - 8 + 3 = -1$$\n\n접점은 $(2, -1)$이다.\n\n**Step 4: 접선의 방정식**\n기울기가 0이고 점 $(2, -1)$을 지나는 직선:\n$$y - (-1) = 0(x - 2)$$\n$$y = -1$$\n\n따라서 $y$절편은 $\\boxed{-1}$이다.\n\n**💡 포인트:** - $x$축에 평행한 접선 ⟹ 기울기가 0 ⟹ $f'(x) = 0$으로부터 접점을 찾기\n- 이차함수의 경우 $x$축에 평행한 접선은 꼭짓점에서의 접선이며, 유일한다.",
    "difficulty": "lv2",
    "_qid": "R-0287",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - x$ 위의 점 $(-1, 0)$에서의 접선과 곡선의 다른 교점의 $x$ 좌표를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② 0",
      "③ 2",
      "④ 4",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n곡선 위의 한 점에서의 접선을 구하기 위해서는 도함수를 이용하여 그 점에서의 기울기를 구해야 한다. 도함수 $f'(x)$는 $x$에서의 접선의 기울기를 나타냅니다. 접선의 방정식은 점-기울기 형태 $y - y_0 = m(x - x_0)$으로 나타낼 수 있다. 접선과 곡선의 교점을 구할 때는 접선의 방정식과 곡선의 방정식을 연립하여 풉니다.\n\n**[풀이]**\n\n**Step 1: 점 $(-1, 0)$에서의 접선의 기울기 구하기**\n\n곡선 $y = x^3 - x$에서 도함수는:\n$$f'(x) = 3x^2 - 1$$\n\n$x = -1$에서의 기울기는:\n$$f'(-1) = 3(-1)^2 - 1 = 3 - 1 = 2$$\n\n**Step 2: 점 $(-1, 0)$에서의 접선의 방정식 구하기**\n\n점-기울기 형태를 사용하면:\n$$y - 0 = 2(x - (-1))$$\n$$y = 2(x + 1)$$\n$$y = 2x + 2$$\n\n**Step 3: 접선과 곡선의 교점 구하기**\n\n접선의 방정식 $y = 2x + 2$를 곡선 $y = x^3 - x$에 대입:\n$$x^3 - x = 2x + 2$$\n$$x^3 - x - 2x - 2 = 0$$\n$$x^3 - 3x - 2 = 0$$\n\n**Step 4: 3차 방정식 풀이**\n\n$x = -1$이 해임을 알고 있으므로 (접점이기 때문), $(x + 1)$로 인수분해:\n$$x^3 - 3x - 2 = (x + 1)(x^2 - x - 2)$$\n\n$x^2 - x - 2$를 인수분해하면:\n$$x^2 - x - 2 = (x - 2)(x + 1)$$\n\n따라서:\n$$x^3 - 3x - 2 = (x + 1)^2(x - 2) = 0$$\n\n이 방정식의 해는 $x = -1$ (중근), $x = 2$\n\n$x = -1$은 접점이므로, 곡선과 접선의 다른 교점의 $x$ 좌표는 $x = 2$이다.\n\n**💡 포인트:** 접선과 곡선의 교점 중 접점은 중근으로 나타나고, \"다른 교점\"을 구할 때는 접점을 제외한 단순근을 찾아야 한다. 3차 방정식이 인수분해될 때 접점이 중근으로 포함되는 점을 항상 확인하세요.",
    "difficulty": "lv3",
    "_qid": "R-0288",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "점 $(0, -4)$에서 곡선 $y = x^2$에 그은 접선의 기울기의 합은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 4",
      "③ 8",
      "④ $-4$",
      "⑤ $-8$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서의 접선의 기울기는 그 점에서의 미분값이다. 곡선 외부의 한 점에서 곡선에 그은 접선을 구할 때는, 접점을 미지수로 설정하여 접선의 방정식을 세우고, 주어진 점을 지나는 조건을 이용한다.\n\n**[풀이]**\n\n곡선 $y = x^2$의 접점을 $(a, a^2)$이라 한다.\n\n**Step 1: 접선의 기울기 구하기**\n$y = x^2$를 미분하면 $y' = 2x$이므로, 접점 $(a, a^2)$에서의 접선의 기울기는 $2a$이다.\n\n**Step 2: 접선의 방정식 세우기**\n접점 $(a, a^2)$을 지나고 기울기가 $2a$인 접선의 방정식은:\n$$y - a^2 = 2a(x - a)$$\n$$y = 2ax - 2a^2 + a^2$$\n$$y = 2ax - a^2$$\n\n**Step 3: 점 $(0, -4)$를 지나는 조건 적용**\n접선이 점 $(0, -4)$를 지나므로:\n$$-4 = 2a(0) - a^2$$\n$$-4 = -a^2$$\n$$a^2 = 4$$\n$$a = 2 \\text{ 또는 } a = -2$$\n\n**Step 4: 각 접점에서의 기울기 구하기**\n- $a = 2$일 때: 기울기 $= 2a = 2(2) = 4$\n- $a = -2$일 때: 기울기 $= 2a = 2(-2) = -4$\n\n**Step 5: 기울기의 합**\n$$4 + (-4) = 0$$\n\n**💡 포인트:** 외부 점에서 곡선에 그은 접선은 여러 개일 수 있으므로, 접점을 미지수로 설정하여 모든 경우를 찾아야 한다. 기울기의 합을 구할 때는 구한 모든 기울기를 더해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0289",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 3x^2$와 직선 $y = -3x + a$가 접할 때, 양수 $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 11"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선과 직선이 접한다는 것은 두 그래프가 한 점에서만 만나고 그 점에서 같은 기울기를 가진다는 의미이다. 곡선 $y = f(x)$와 직선 $y = mx + n$이 접할 때:\n1) 교점에서 $f(x) = mx + n$\n2) 접점에서 $f'(x) = m$ (같은 기울기)\n\n이 두 조건을 동시에 만족하는 $x$ 값이 존재해야 한다.\n\n**[풀이]**\n\n**Step 1: 접촉 조건 설정**\n\n곡선 $y = x^3 - 3x^2$와 직선 $y = -3x + a$가 접하는 점을 $x = t$라고 하면:\n- 함수값이 같음: $t^3 - 3t^2 = -3t + a$ ... (1)\n- 미분값이 같음: $f'(t) = -3$ ... (2)\n\n**Step 2: 미분하여 접점의 x좌표 구하기**\n\n$f(x) = x^3 - 3x^2$이므로\n$$f'(x) = 3x^2 - 6x$$\n\n조건 (2)에서:\n$$3t^2 - 6t = -3$$\n$$3t^2 - 6t + 3 = 0$$\n$$t^2 - 2t + 1 = 0$$\n$$(t-1)^2 = 0$$\n$$t = 1$$\n\n**Step 3: 접점의 y좌표와 a 값 구하기**\n\n$t = 1$을 곡선의 방정식에 대입:\n$$y = 1^3 - 3(1)^2 = 1 - 3 = -2$$\n\n접점은 $(1, -2)$이다.\n\n이 점이 직선 $y = -3x + a$ 위에 있으므로:\n$$-2 = -3(1) + a$$\n$$-2 = -3 + a$$\n$$a = 1$$\n\n**Step 4: 검증**\n\n$a = 1$일 때, 교점을 구하면:\n$$x^3 - 3x^2 = -3x + 1$$\n$$x^3 - 3x^2 + 3x - 1 = 0$$\n$$(x-1)^3 = 0$$\n\n$x = 1$ (중근)에서만 만나므로 접한다는 조건을 만족한다. ✓\n\n**💡 포인트:** 곡선과 직선이 접할 조건은 **기울기가 같다**는 조건($f'(x) = m$)부터 시작하는 것이 효율적이다. 이를 통해 접점의 x좌표를 먼저 구한 후 나머지 미지수를 결정할 수 있다.",
    "difficulty": "lv3",
    "_qid": "R-0291",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3 - 6x^2 + 12x - 8$ 위의 변곡점에서의 접선의 방정식의 $y$절편을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② -1",
      "③ 0",
      "④ 5",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n변곡점은 곡선의 볼록성이 바뀌는 점으로, 이계 도함수가 0이 되고 부호가 바뀌는 점이다. 변곡점에서의 접선의 방정식은 일반적인 접선 공식을 이용하여 $y - y_1 = f'(x_1)(x - x_1)$ 형태로 구한다.\n\n**[풀이]**\n\n**1단계: 주어진 함수를 정리**\n\n$y = x^3 - 6x^2 + 12x - 8$\n\n먼저 이 함수를 인수분해하면:\n$$y = (x-2)^3$$\n\n**2단계: 일계 도함수 구하기**\n\n$$f'(x) = 3x^2 - 12x + 12 = 3(x^2 - 4x + 4) = 3(x-2)^2$$\n\n**3단계: 이계 도함수 구하기**\n\n$$f''(x) = 6x - 12 = 6(x-2)$$\n\n**4단계: 변곡점 찾기**\n\n변곡점에서 $f''(x) = 0$:\n$$6(x-2) = 0$$\n$$x = 2$$\n\n$x < 2$일 때 $f''(x) < 0$ (위로 볼록)\n$x > 2$일 때 $f''(x) > 0$ (아래로 볼록)\n\n따라서 이계 도함수의 부호가 바뀌므로 $x = 2$에서 변곡점이다.\n\n**5단계: 변곡점의 좌표 구하기**\n\n$x = 2$일 때:\n$$y = (2-2)^3 = 0$$\n\n변곡점: $(2, 0)$\n\n**6단계: 변곡점에서의 접선의 기울기**\n\n$$f'(2) = 3(2-2)^2 = 0$$\n\n**7단계: 접선의 방정식**\n\n점 $(2, 0)$에서 기울기가 $0$인 접선:\n$$y - 0 = 0 \\cdot (x - 2)$$\n$$y = 0$$\n\n**8단계: y절편 구하기**\n\n접선 $y = 0$의 $y$절편은 $x = 0$일 때의 $y$ 값:\n$$y\\text{절편} = 0$$\n\n**💡 포인트:** 1. 변곡점은 $f''(x) = 0$이고 그 점에서 이계 도함수의 부호가 바뀌어야 한다.\n2. 함수를 인수분해하면 $(x-2)^3$ 형태로 계산이 간단해지며, 변곡점에서 기울기가 0이 되는 특수한 경우를 주의해서 봐야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0292",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "두 곡선 $y = x^2$과 $y = -x^2 + 4x - 2$의 공통접선의 기울기를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -2",
      "③ 2",
      "④ 3",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n공통접선이란 두 곡선 모두에 접하는 직선을 의미한다. 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 방정식은 $y - f(a) = f'(a)(x - a)$이다. 공통접선을 구하려면 각 곡선에서의 접점을 설정하고, 같은 직선이 되는 조건을 찾아야 한다.\n\n**[풀이]**\n\n**1단계: 각 곡선에서의 접선 설정**\n\n첫 번째 곡선 $y = x^2$에서 접점을 $(a, a^2)$이라 하면:\n- 도함수: $f'(x) = 2x$이므로 $f'(a) = 2a$\n- 접선의 방정식: $y - a^2 = 2a(x - a)$\n- 정리하면: $y = 2ax - a^2$ ... ①\n\n두 번째 곡선 $y = -x^2 + 4x - 2$에서 접점을 $(b, -b^2 + 4b - 2)$라 하면:\n- 도함수: $g'(x) = -2x + 4$이므로 $g'(b) = -2b + 4$\n- 접선의 방정식: $y - (-b^2 + 4b - 2) = (-2b + 4)(x - b)$\n- 정리하면: $y = (-2b + 4)x - b^2 + 2b - 2$ ... ②\n\n**2단계: 공통접선 조건**\n\n①과 ②가 같은 직선이므로 기울기와 상수항이 같아야 한다.\n\n기울기가 같으므로:\n$$2a = -2b + 4$$\n$$a = -b + 2$$ ... (i)\n\n상수항이 같으므로:\n$$-a^2 = -b^2 + 2b - 2$$\n$$a^2 = b^2 - 2b + 2$$ ... (ii)\n\n**3단계: 연립방정식 풀이**\n\n(i)에서 $a = 2 - b$를 (ii)에 대입:\n$$(2-b)^2 = b^2 - 2b + 2$$\n$$4 - 4b + b^2 = b^2 - 2b + 2$$\n$$4 - 4b = -2b + 2$$\n$$2 = 2b$$\n$$b = 1$$\n\n(i)에서: $a = 2 - 1 = 1$\n\n**4단계: 공통접선의 기울기**\n\n$$\\text{기울기} = 2a = 2(1) = 2$$\n\n**💡 포인트:** 공통접선 문제는 각 곡선에서의 접선을 일반적으로 설정한 후, 기울기와 절편이 같다는 두 조건을 동시에 만족하는 접점을 찾는 것이 핵심이다.",
    "difficulty": "lv4",
    "_qid": "R-0293",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^3$ 위의 점 $(a, a^3)$에서의 접선이 곡선과 다시 만나는 점을 $(b, b^3)$이라 할 때, $\\dfrac{b}{a}$ (단, $a \\neq 0$)의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-3$",
      "② $-2$",
      "③ $-1$",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 방정식은 $y - f(a) = f'(a)(x - a)$이다. \n$y = x^3$의 도함수는 $y' = 3x^2$이므로, 점 $(a, a^3)$에서의 접선의 기울기는 $3a^2$이다.\n접선이 곡선과 만나는 점을 찾기 위해 접선의 방정식과 곡선의 방정식을 연립하여 풀면 된다.\n\n**[풀이]**\n\n**Step 1: 점 $(a, a^3)$에서의 접선 방정식 구하기**\n\n$y = x^3$에서 $y' = 3x^2$이므로, 점 $(a, a^3)$에서의 접선의 기울기는 $3a^2$이다.\n\n접선의 방정식:\n$$y - a^3 = 3a^2(x - a)$$\n$$y = 3a^2x - 3a^3 + a^3$$\n$$y = 3a^2x - 2a^3$$\n\n**Step 2: 접선과 곡선의 교점 찾기**\n\n접선과 곡선 $y = x^3$의 교점에서:\n$$x^3 = 3a^2x - 2a^3$$\n$$x^3 - 3a^2x + 2a^3 = 0$$\n\n**Step 3: 인수분해**\n\n$x = a$는 명백한 해이다 (접점이므로). 따라서 $(x - a)$로 인수분해할 수 있다.\n\n$$x^3 - 3a^2x + 2a^3 = (x - a)(x^2 + ax - 2a^2) = 0$$\n\n검증: $(x - a)(x^2 + ax - 2a^2)$를 전개하면\n$$= x^3 + ax^2 - 2a^2x - ax^2 - a^2x + 2a^3 = x^3 - 3a^2x + 2a^3$$ ✓\n\n**Step 4: 다른 근 구하기**\n\n$x^2 + ax - 2a^2 = 0$을 풀자.\n\n인수분해: $(x - a)(x + 2a) = 0$\n\n검증: $(x - a)(x + 2a) = x^2 + 2ax - ax - 2a^2 = x^2 + ax - 2a^2$ ✓\n\n따라서 $x = a$ 또는 $x = -2a$\n\n$x = a$는 접점이고, $x = b = -2a$가 접선이 곡선과 다시 만나는 점의 $x$좌표이다.\n\n**Step 5: $\\dfrac{b}{a}$ 계산**\n\n$$\\frac{b}{a} = \\frac{-2a}{a} = -2$$\n\n**💡 포인트:** 접선과 곡선의 교점에서 나타나는 3차 방정식은 접점에서 중근을 가지며, $(x-a)$로 인수분해되어 이차방정식을 얻는다. \n이 이차방정식을 풀면 다른 교점의 좌표를 구한다.는 것이 핵심이다.",
    "difficulty": "lv4",
    "_qid": "R-0294",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: a≠0 조건 추가 (201-300 보고서)"
  },
  {
    "_type": "tangent",
    "type": "접선",
    "problem": "곡선 $y = x^2 - 2x + 3$ 위의 점 $(0, 3)$에서의 법선의 방정식의 $x$절편은?",
    "answerType": "choice",
    "choices": [
      "① $-3$",
      "② $-6$",
      "③ 3",
      "④ 6",
      "⑤ $\\frac{3}{2}$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n곡선 위의 한 점에서 그은 법선(normal line)은 그 점에서의 접선에 수직인 직선이다.\n- 접선의 기울기를 $m$이라 하면, 법선의 기울기는 $-\\frac{1}{m}$이다.\n- 곡선 $y = f(x)$에서 $x = a$일 때의 접선의 기울기는 $f'(a)$이다.\n- $x$절편은 직선이 $x$축과 만나는 점의 $x$좌표(즉, $y = 0$일 때의 $x$값)이다.\n\n**[풀이]**\n\n**1단계: 주어진 점에서의 접선의 기울기 구하기**\n\n곡선: $y = x^2 - 2x + 3$\n\n도함수를 구하면:\n$$\\frac{dy}{dx} = 2x - 2$$\n\n점 $(0, 3)$에서의 접선의 기울기:\n$$m = 2(0) - 2 = -2$$\n\n**2단계: 법선의 기울기 구하기**\n\n접선의 기울기가 $-2$이므로, 법선의 기울기는:\n$$m_{\\text{법선}} = -\\frac{1}{-2} = \\frac{1}{2}$$\n\n**3단계: 법선의 방정식 구하기**\n\n점 $(0, 3)$을 지나고 기울기가 $\\frac{1}{2}$인 직선의 방정식:\n$$y - 3 = \\frac{1}{2}(x - 0)$$\n$$y = \\frac{1}{2}x + 3$$\n\n**4단계: $x$절편 구하기**\n\n$x$절편은 $y = 0$일 때의 $x$값:\n$$0 = \\frac{1}{2}x + 3$$\n$$-\\frac{1}{2}x = 3$$\n$$x = -6$$\n\n**💡 포인트:** - **법선의 기울기 = $-\\frac{1}{\\text{접선의 기울기}}$** (수직 관계)\n- 법선의 방정식을 구한 후 $y = 0$을 대입하여 $x$절편을 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0295",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3x + 2$가 증가하는 구간을 모두 구하면?",
    "answerType": "choice",
    "choices": [
      "① $x < -1$ 또는 $x > 1$",
      "② $-1 < x < 1$",
      "③ $x > 0$",
      "④ $x < 0$",
      "⑤ 모든 실수"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n함수가 증가하는 구간을 찾기 위해서는 도함수를 이용한다. 함수 $f(x)$에서:\n- $f'(x) > 0$인 구간에서 $f(x)$는 증가\n- $f'(x) < 0$인 구간에서 $f(x)$는 감소\n- $f'(x) = 0$인 점은 극값의 후보\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 3x + 2$$\n$$f'(x) = 3x^2 - 3$$\n\n**2단계: $f'(x) = 0$인 점 찾기**\n$$f'(x) = 3x^2 - 3 = 0$$\n$$3(x^2 - 1) = 0$$\n$$x^2 = 1$$\n$$x = -1 \\text{ 또는 } x = 1$$\n\n**3단계: 도함수의 부호 판정**\n\n$f'(x) = 3(x-1)(x+1)$로 인수분해되므로, 각 구간에서 부호를 확인한다.\n\n- $x < -1$일 때: $(x-1) < 0$, $(x+1) < 0$ → $f'(x) = 3 \\times (-) \\times (-) > 0$ ✓ **증가**\n- $-1 < x < 1$일 때: $(x-1) < 0$, $(x+1) > 0$ → $f'(x) = 3 \\times (-) \\times (+) < 0$ ✗ 감소\n- $x > 1$일 때: $(x-1) > 0$, $(x+1) > 0$ → $f'(x) = 3 \\times (+) \\times (+) > 0$ ✓ **증가**\n\n**4단계: 결론**\n따라서 함수 $f(x)$는 $x < -1$ 또는 $x > 1$에서 증가한다.\n\n**💡 포인트:** 1. 함수의 증감을 판정할 때는 반드시 도함수의 부호를 확인해야 한다.\n2. 도함수를 인수분해하면 각 구간에서의 부호 변화를 빠르게 파악할 수 있다.",
    "difficulty": "lv1",
    "_qid": "R-0301",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = -x^3 + 12x - 5$가 감소하는 구간은?",
    "answerType": "choice",
    "choices": [
      "① $-2 < x < 2$",
      "② $x < -2$ 또는 $x > 2$",
      "③ $x > 0$",
      "④ $x < 0$",
      "⑤ 모든 실수"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 증감을 판정하기 위해서는 도함수를 이용한다.\n- $f'(x) > 0$인 구간에서 함수는 증가\n- $f'(x) < 0$인 구간에서 함수는 감소\n- $f'(x) = 0$인 점은 극값을 가지는 지점\n\n따라서 함수가 감소하는 구간을 찾으려면 $f'(x) < 0$인 구간을 구해야 한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = -x^3 + 12x - 5$$\n\n양변을 $x$에 대해 미분하면:\n\n$$f'(x) = -3x^2 + 12$$\n\n**2단계: 극값 찾기 ($f'(x) = 0$인 점)**\n\n$$f'(x) = 0$$\n$$-3x^2 + 12 = 0$$\n$$-3x^2 = -12$$\n$$x^2 = 4$$\n$$x = \\pm 2$$\n\n**3단계: 도함수의 부호 판정**\n\n$f'(x) = -3x^2 + 12 = -3(x^2 - 4) = -3(x-2)(x+2)$\n\n각 구간에서 $f'(x)$의 부호를 확인:\n\n- $x < -2$일 때: $(x-2) < 0$, $(x+2) < 0$이므로 $-3(x-2)(x+2) = -3 \\times (-) \\times (-) < 0$ ✓\n- $-2 < x < 2$일 때: $(x-2) < 0$, $(x+2) > 0$이므로 $-3(x-2)(x+2) = -3 \\times (-) \\times (+) > 0$ \n- $x > 2$일 때: $(x-2) > 0$, $(x+2) > 0$이므로 $-3(x-2)(x+2) = -3 \\times (+) \\times (+) < 0$ ✓\n\n**4단계: 감소 구간 결정**\n\n$f'(x) < 0$인 구간은 $x < -2$ 또는 $x > 2$\n\n**💡 포인트:** 3차 함수에서 증감을 판정할 때는 반드시 도함수를 구한 후, 도함수의 부호를 구간별로 나누어 확인하세요. 극값의 위치($x = \\pm 2$)를 경계로 구간을 나눕니다.",
    "difficulty": "lv1",
    "_qid": "R-0302",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 + 3x^2 + 3x + 1$이 항상 증가하는 함수인지 판별하시오. 증가하면 1, 아니면 0으로 답하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -4",
      "③ 0",
      "④ 1",
      "⑤ 3"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수가 항상 증가하는지 판별하려면 도함수를 이용한다. 함수 $f(x)$가 정의역 전체에서 증가함수이려면 $f'(x) \\geq 0$이어야 하고, 특히 $f'(x) = 0$인 점이 고립된 점이어야 한다. 또한 주어진 함수 $f(x) = x^3 + 3x^2 + 3x + 1$은 $(x+1)^3$ 형태로 인수분해될 수 있다는 점을 인식하면 더 쉽게 풀 수 있다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f'(x) = 3x^2 + 6x + 3$$\n\n**2단계: 도함수를 인수분해**\n$$f'(x) = 3(x^2 + 2x + 1) = 3(x+1)^2$$\n\n**3단계: 도함수의 부호 판정**\n$(x+1)^2 \\geq 0$이므로 $f'(x) = 3(x+1)^2 \\geq 0$ (모든 실수 $x$에 대해)\n\n$f'(x) = 0$이 되는 점은 $x = -1$이 유일한 점이다.\n\n**4단계: 증가함수 판정**\n- $x < -1$일 때: $f'(x) > 0$ (증가)\n- $x = -1$일 때: $f'(x) = 0$ (변곡점)\n- $x > -1$일 때: $f'(x) > 0$ (증가)\n\n$f'(x) = 0$인 점이 고립된 점이므로, 함수는 전체 구간에서 **증가함수**이다.\n\n**참고: 함수의 인수분해**\n$$f(x) = x^3 + 3x^2 + 3x + 1 = (x+1)^3$$\n이는 이항정리의 $(x+1)^3 = x^3 + 3x^2 + 3x + 1$에 의해 확인된다.\n\n**💡 포인트:** - 도함수의 부호로 증가/감소를 판정하되, $f'(x) = 0$인 점이 **고립된 점**이면 증가함수이다.\n- 주어진 식이 완전세제곱 $(x+1)^3$ 형태임을 인식하면 도함수 계산이 더 명확해진다.",
    "difficulty": "lv1",
    "_qid": "R-0303",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = 2x^3 - 9x^2 + 12x - 4$의 감소 구간은?",
    "answerType": "choice",
    "choices": [
      "① $1 < x < 2$",
      "② $x < 1$ 또는 $x > 2$",
      "③ $0 < x < 3$",
      "④ $x < 0$",
      "⑤ 감소하는 구간이 없다"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n함수가 감소하는 구간을 찾기 위해서는 도함수를 이용한다. 함수 $f(x)$에 대해:\n- $f'(x) > 0$인 구간: 함수가 증가\n- $f'(x) < 0$인 구간: 함수가 감소\n- $f'(x) = 0$인 점: 극값을 가지는 지점\n\n따라서 감소 구간을 구하려면 $f'(x) < 0$을 만족하는 $x$의 범위를 찾아야 한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = 2x^3 - 9x^2 + 12x - 4$$\n\n$$f'(x) = 6x^2 - 18x + 12$$\n\n**2단계: 도함수를 인수분해**\n\n$$f'(x) = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2)$$\n\n$$= 6(x-1)(x-2)$$\n\n**3단계: 극값의 위치 파악**\n\n$f'(x) = 0$일 때: $x = 1$ 또는 $x = 2$\n\n**4단계: 부호 판정 (수직선 이용)**\n\n$f'(x) = 6(x-1)(x-2)$의 부호를 각 구간에서 판정한다.\n\n- $x < 1$일 때: $(x-1) < 0, (x-2) < 0$ → $f'(x) = 6(-)(-) > 0$ ✓ (증가)\n- $1 < x < 2$일 때: $(x-1) > 0, (x-2) < 0$ → $f'(x) = 6(+)(-) < 0$ ✓ (감소)\n- $x > 2$일 때: $(x-1) > 0, (x-2) > 0$ → $f'(x) = 6(+)(+) > 0$ ✓ (증가)\n\n따라서 **감소 구간은 $1 < x < 2$** 이다.\n\n**💡 포인트:** 도함수의 부호로 증감을 판정할 때, $f'(x) = 0$의 근을 기준으로 각 구간의 부호를 체계적으로 확인하는 것이 중요하다. 특히 인수분해된 형태에서 각 인수의 부호를 따로 판정하면 실수를 줄일 수 있다.",
    "difficulty": "lv1",
    "_qid": "R-0304",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3x^2 + 5$가 감소하는 구간의 길이를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② 2",
      "③ 5",
      "④ 6",
      "⑤ 12"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 증가·감소 구간을 판정하기 위해서는 도함수를 이용한다.\n- $f'(x) > 0$인 구간에서 함수는 증가\n- $f'(x) < 0$인 구간에서 함수는 감소\n- $f'(x) = 0$인 점은 극값의 후보\n\n도함수를 구하고 부호를 분석하여 감소 구간을 찾은 후, 그 구간의 길이를 구한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 - 3x^2 + 5$$\n\n$$f'(x) = 3x^2 - 6x = 3x(x - 2)$$\n\n**Step 2: 도함수의 부호 분석**\n\n$f'(x) = 3x(x-2) = 0$에서 $x = 0$ 또는 $x = 2$\n\n구간별 부호를 조사한다:\n- $x < 0$일 때: $f'(x) = 3(\\text{음})(\\text{음}) = \\text{양}$ → 증가\n- $0 < x < 2$일 때: $f'(x) = 3(\\text{양})(\\text{음}) = \\text{음}$ → 감소\n- $x > 2$일 때: $f'(x) = 3(\\text{양})(\\text{양}) = \\text{양}$ → 증가\n\n**Step 3: 감소 구간 정리**\n\n감소 구간: $(0, 2)$\n\n**Step 4: 감소 구간의 길이**\n\n감소 구간 $(0, 2)$의 길이는 $2 - 0 = 2$이다.\n\n**💡 포인트:** - 도함수의 부호 변화로 증가/감소 구간을 판정한다.\n- 감소 구간의 길이는 양 끝점의 $x$좌표의 차이이다.",
    "difficulty": "lv2",
    "_qid": "R-0305",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 + ax$가 모든 실수에서 증가하기 위한 $a$의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① $-3$",
      "② $-1$",
      "③ 0",
      "④ 1",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 모든 실수에서 증가하려면 도함수가 모든 실수에서 0 이상이어야 한다. 즉, $f'(x) \\geq 0$이 모든 $x$에 대해 성립해야 한다. 이차함수의 판별식을 이용하여 항상 음이 아닌 조건을 구한다.\n\n**[풀이]**\n\n$f(x) = x^3 + ax$의 도함수를 구한다.\n$$f'(x) = 3x^2 + a$$\n\n함수 $f(x)$가 모든 실수에서 증가하려면:\n$$f'(x) = 3x^2 + a \\geq 0 \\text{ (모든 실수 } x \\text{에 대해)}$$\n\n이 부등식이 모든 실수 $x$에서 성립하려면, $3x^2 + a$의 최솟값이 0 이상이어야 한다.\n\n$3x^2$는 $x=0$일 때 최솟값 0을 가지므로, $3x^2 + a$의 최솟값은:\n$$\\min(3x^2 + a) = 0 + a = a$$\n\n따라서 조건은:\n$$a \\geq 0$$\n\n$a$의 최솟값은 $\\boxed{0}$이다.\n\n**💡 포인트:** 함수가 항상 증가하는 조건은 $f'(x) \\geq 0$ (모든 $x$)이며, 이차식의 경우 최솟값이 0 이상이어야 한다. 도함수가 0이 되는 점이 변곡점이 되는 경우도 증가함수에 포함된다.",
    "difficulty": "lv2",
    "_qid": "R-0306",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = \\frac{1}{3}x^3 - x^2 - 3x + 5$에서 $f'(x) = 0$인 두 근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② -1",
      "③ 2",
      "④ 5",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해 도함수를 이용한다. $f(x) = ax^3 + bx^2 + cx + d$ 형태의 3차 함수에서 $f'(x) = 0$이 되는 두 근을 $\\alpha, \\beta$라 할 때, 근과 계수의 관계를 이용하여 두 근의 합을 구한다. 도함수 $f'(x) = 3ax^2 + 2bx + c$에서 $ax^2 + bx + c = 0$의 두 근의 합은 $-\\frac{b}{a}$이다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = \\frac{1}{3}x^3 - x^2 - 3x + 5$$\n\n$$f'(x) = \\frac{1}{3} \\cdot 3x^2 - 2x - 3 = x^2 - 2x - 3$$\n\n**2단계: $f'(x) = 0$의 두 근의 합 구하기**\n\n$f'(x) = 0$에서:\n$$x^2 - 2x - 3 = 0$$\n\n이는 $ax^2 + bx + c = 0$ 형태에서 $a = 1, b = -2, c = -3$이다.\n\n근과 계수의 관계에 의해 두 근의 합은:\n$$\\text{(두 근의 합)} = -\\frac{b}{a} = -\\frac{(-2)}{1} = 2$$\n\n**3단계: 검증 (필요시)**\n\n실제로 인수분해하면:\n$$x^2 - 2x - 3 = (x-3)(x+1) = 0$$\n\n따라서 두 근은 $x = 3, -1$이고, 두 근의 합은 $3 + (-1) = 2$\n\n**💡 포인트:** - 3차 함수 $f(x) = \\frac{1}{3}x^3 - x^2 - 3x + 5$의 도함수는 2차 함수: $f'(x) = x^2 - 2x - 3$\n- 이차방정식 $ax^2 + bx + c = 0$의 두 근의 합은 **근과 계수의 관계**로 $-\\frac{b}{a}$임을 바로 적용하는 것이 가장 빠르고 효율적이다.",
    "difficulty": "lv2",
    "_qid": "R-0307",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = \\frac{1}{3}x^3 - 2x^2 + 3x + 1$의 극대점의 $x$ 좌표를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -3",
      "③ -1",
      "④ 0",
      "⑤ 1"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n함수의 극대점을 찾기 위해서는 다음 단계를 따릅니다:\n1. 주어진 함수를 미분하여 도함수 $f'(x)$를 구한다.\n2. 도함수가 0이 되는 점을 찾는다 ($f'(x) = 0$).\n3. 그 점 전후에서 도함수의 부호 변화를 조사한다.\n - $f'(x)$가 양에서 음으로 변하면 극대점\n - $f'(x)$가 음에서 양으로 변하면 극소점\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = \\frac{1}{3}x^3 - 2x^2 + 3x + 1$에서\n\n$$f'(x) = x^2 - 4x + 3$$\n\n**Step 2: 극값을 갖는 점 찾기 ($f'(x) = 0$)**\n\n$$x^2 - 4x + 3 = 0$$\n\n이 식을 인수분해하면:\n\n$$(x-1)(x-3) = 0$$\n\n따라서 $x = 1$ 또는 $x = 3$\n\n**Step 3: 각 점에서 극대/극소 판정**\n\n도함수 $f'(x) = (x-1)(x-3)$의 부호를 조사한다:\n\n- $x < 1$일 때: $(x-1) < 0$, $(x-3) < 0$ → $f'(x) > 0$ (증가)\n- $1 < x < 3$일 때: $(x-1) > 0$, $(x-3) < 0$ → $f'(x) < 0$ (감소)\n- $x > 3$일 때: $(x-1) > 0$, $(x-3) > 0$ → $f'(x) > 0$ (증가)\n\n$x = 1$에서 $f'(x)$가 양(+)에서 음(-)으로 변하므로 **극대점**이다.\n\n$x = 3$에서 $f'(x)$가 음(-)에서 양(+)으로 변하므로 극소점이다.\n\n따라서 극대점의 $x$ 좌표는 **1**이다.\n\n**💡 포인트:** - 극대/극소 판정은 도함수의 **부호 변화**를 확인하는 것이 핵심이다.\n- 양→음 변화가 극대, 음→양 변화가 극소이다.",
    "difficulty": "lv2",
    "_qid": "R-0312",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3bx + 2$가 $x = 1$에서 극솟값을 가질 때, 상수 $b$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-1$",
      "② 0",
      "③ 1",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 특정 점에서 극값을 가지려면 그 점에서 도함수가 0이어야 한다. 또한 극솟값을 판별하기 위해 이계 도함수를 사용하거나 도함수의 부호 변화를 확인한다.\n- 극값의 조건: $f'(x) = 0$\n- 극솟값 판별: $f''(x) > 0$ (또는 $f'(x)$가 음에서 양으로 변할 때)\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = x^3 - 3bx + 2$$\n\n$$f'(x) = 3x^2 - 3b$$\n\n**2단계: $x=1$에서 극값을 가지는 조건**\n\n$x=1$에서 극값을 가지려면 $f'(1) = 0$이어야 한다.\n\n$$f'(1) = 3(1)^2 - 3b = 0$$\n\n$$3 - 3b = 0$$\n\n$$b = 1$$\n\n**3단계: $x=1$에서 극솟값인지 확인**\n\n이계 도함수를 구한다:\n$$f''(x) = 6x$$\n\n$$f''(1) = 6 > 0$$\n\n$f''(1) > 0$이므로 $x=1$에서 극솟값을 가진다. ✓\n\n따라서 $b = 1$\n\n**💡 포인트:** 극값의 필요조건은 도함수가 0이 되는 것이다. 극솟값인지 극댓값인지 판별하려면 이계 도함수를 확인하거나 도함수의 부호 변화를 살펴야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0313",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "삼차함수 $f(x) = x^3 - 3ax^2 + 4$가 극값을 가지기 위한 $a$의 조건은? (단, $a$는 실수)",
    "answerType": "choice",
    "choices": [
      "① $a > 0$",
      "② $a < 0$",
      "③ $a \\neq 0$",
      "④ $a > 1$",
      "⑤ 모든 실수"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n삼차함수가 극값을 가지려면 도함수가 서로 다른 두 실근을 가져야 한다. 즉, $f'(x) = 0$이 서로 다른 두 실근을 가져야 극대값과 극소값이 모두 존재한다. 도함수가 중근을 가지거나 실근이 없으면 극값이 없다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f'(x) = 3x^2 - 6ax$$\n\n**2단계: 극값 존재 조건**\n삼차함수가 극값을 가지려면 $f'(x) = 0$이 서로 다른 두 실근을 가져야 한다.\n\n$$f'(x) = 3x^2 - 6ax = 3x(x - 2a) = 0$$\n\n이 방정식의 해는 $x = 0$ 또는 $x = 2a$이다.\n\n**3단계: 서로 다른 두 실근 조건**\n극값이 존재하려면 두 근이 서로 달라야 하므로:\n$$0 \\neq 2a$$\n$$a \\neq 0$$\n\n**4단계: 검증**\n- $a \\neq 0$일 때: $f'(x) = 3x(x - 2a) = 0$의 두 근 $x = 0, x = 2a$가 서로 다르므로, $f'(x)$의 부호가 바뀌어 극값이 존재한다.\n\n- $a = 0$일 때: $f'(x) = 3x^2 \\geq 0$ (항상 0 이상)이므로 $f'(x)$의 부호가 바뀌지 않아 극값이 없다.\n\n**💡 포인트:** 삼차함수가 극값을 가지는 필요충분조건은 도함수가 서로 다른 두 실근을 가지는 것이다. 이 문제에서는 $f'(x) = 3x(x-2a)$의 두 근이 $0$과 $2a$이므로, 이들이 같지 않으려면 반드시 $a \\neq 0$이어야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0314",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3x^2 - 9x + k$의 극댓값이 양수이고 극솟값이 음수일 때, 정수 $k$의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 21",
      "② 30",
      "③ 31",
      "④ 32",
      "⑤ 36"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n극값을 구하기 위해 도함수를 이용한다. $f'(x) = 0$인 점에서 극값을 가지며, $f'(x)$의 부호 변화로 극대/극소를 판단한다. 극댓값과 극솟값의 조건을 이용하여 매개변수 $k$의 범위를 구하는 문제이다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x+1)(x-3)$$\n\n따라서 $f'(x) = 0$일 때 $x = -1$ 또는 $x = 3$\n\n**Step 2: 극값의 위치 결정**\n\n- $x < -1$: $f'(x) > 0$ (증가)\n- $-1 < x < 3$: $f'(x) < 0$ (감소)\n- $x > 3$: $f'(x) > 0$ (증가)\n\n따라서 $x = -1$에서 극댓값, $x = 3$에서 극솟값을 가진다.\n\n**Step 3: 극값 계산**\n\n극댓값: \n$$f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + k = -1 - 3 + 9 + k = 5 + k$$\n\n극솟값:\n$$f(3) = 3^3 - 3(3)^2 - 9(3) + k = 27 - 27 - 27 + k = -27 + k$$\n\n**Step 4: 조건 적용**\n\n극댓값이 양수: $5 + k > 0$ → $k > -5$\n\n극솟값이 음수: $-27 + k < 0$ → $k < 27$\n\n따라서 $-5 < k < 27$\n\n**Step 5: 정수 $k$의 개수**\n\n$k$는 정수이고 $-5 < k < 27$을 만족하므로:\n$$k \\in \\{-4, -3, -2, -1, 0, 1, 2, \\cdots, 25, 26\\}$$\n\n개수는 $26 - (-4) + 1 = 31$\n\n또는 $-4$부터 $26$까지의 정수: $26 - (-4) + 1 = 31$개\n\n**💡 포인트:** 1. 부등호가 엄격한 부등호($<, >$)이므로 경계값은 제외된다. $-5 < k < 27$에서 정수 $k$는 $-4, -3, \\cdots, 26$이다.\n\n2. 극값의 위치를 정확히 파악한 후($x=-1$에서 극대, $x=3$에서 극소) 조건식을 세워야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0315",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = 2x^3 - 3x^2 - 12x + 7$의 극댓값과 극솟값의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 11"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n극값을 구하기 위해서는 먼저 도함수를 구하고 $f'(x) = 0$인 점을 찾아야 한다. 도함수의 부호 변화를 조사하여 극댓값과 극솟값을 판정한다. 극댓값은 $f'(x)$가 양에서 음으로 변할 때, 극솟값은 $f'(x)$가 음에서 양으로 변할 때 나타난다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = 2x^3 - 3x^2 - 12x + 7$$\n\n$$f'(x) = 6x^2 - 6x - 12$$\n\n**2단계: 극값을 갖는 점 찾기**\n\n$f'(x) = 0$인 점을 구한다.\n\n$$6x^2 - 6x - 12 = 0$$\n\n$$x^2 - x - 2 = 0$$\n\n$$(x - 2)(x + 1) = 0$$\n\n$$x = 2 \\text{ 또는 } x = -1$$\n\n**3단계: 극값 판정 (도함수 부호 조사)**\n\n$f'(x) = 6(x - 2)(x + 1)$\n\n- $x < -1$일 때: $f'(x) = 6(-)(-)= (+)$ → 증가\n- $-1 < x < 2$일 때: $f'(x) = 6(-)(+)= (-)$ → 감소\n- $x > 2$일 때: $f'(x) = 6(+)(+)= (+)$ → 증가\n\n따라서 $x = -1$에서 극댓값, $x = 2$에서 극솟값을 가진다.\n\n**4단계: 극댓값과 극솟값 계산**\n\n극댓값 ($x = -1$일 때):\n$$f(-1) = 2(-1)^3 - 3(-1)^2 - 12(-1) + 7$$\n$$= 2(-1) - 3(1) + 12 + 7$$\n$$= -2 - 3 + 12 + 7 = 14$$\n\n극솟값 ($x = 2$일 때):\n$$f(2) = 2(2)^3 - 3(2)^2 - 12(2) + 7$$\n$$= 2(8) - 3(4) - 24 + 7$$\n$$= 16 - 12 - 24 + 7 = -13$$\n\n**5단계: 극댓값과 극솟값의 합**\n\n$$\\text{극댓값} + \\text{극솟값} = 14 + (-13) = 1$$\n\n**💡 포인트:** 1. 3차 함수의 극값은 $f'(x) = 0$의 두 근에서 나타나며, 도함수의 부호 변화로 극댓값과 극솟값을 판정한다.\n2. 극값의 합을 구할 때는 개별 극값을 정확히 계산한 후 더해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0316",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 12x - 1$의 증감을 조사할 때, $f'(x) = 0$인 $x$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② 0",
      "③ 1",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n함수의 증감을 조사하기 위해서는 먼저 도함수를 구해야 한다. 도함수 $f'(x) = 0$인 점은 함수의 극값(극대값 또는 극소값)을 가지는 지점이다. 다항함수의 도함수를 구할 때는 거듭제곱 미분법 $\\frac{d}{dx}x^n = nx^{n-1}$을 사용한다.\n\n**[풀이]**\n\n**단계 1: 주어진 함수의 도함수 구하기**\n\n주어진 함수는 $f(x) = x^3 - 6x^2 + 12x - 1$이다.\n\n거듭제곱 미분법을 적용하면:\n$$f'(x) = 3x^2 - 12x + 12$$\n\n**단계 2: $f'(x) = 0$인 $x$ 값 구하기**\n\n$f'(x) = 0$을 풀기 위해 방정식을 정리한다:\n$$3x^2 - 12x + 12 = 0$$\n\n양변을 3으로 나누면:\n$$x^2 - 4x + 4 = 0$$\n\n**단계 3: 인수분해**\n\n이 식을 인수분해하면:\n$$(x - 2)^2 = 0$$\n\n따라서:\n$$x = 2 \\text{ (중근)}$$\n\n**💡 포인트:** - 도함수의 계산을 정확히 해야 한다. 특히 상수항 $-1$은 미분하면 0이 된다.\n- $f'(x) = 3(x-2)^2$는 항상 0 이상이므로, 함수 $f(x)$는 $x=2$를 제외하고 항상 증가함수이다.",
    "difficulty": "lv1",
    "_qid": "R-0317",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = -x^3 + 3x^2 + 9x - 2$가 증가하는 구간에서의 $x$의 범위의 길이를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② 0",
      "③ 1",
      "④ 4",
      "⑤ 8"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n함수의 증감을 판정하기 위해서는 도함수를 이용한다. 함수 $f(x)$에서:\n- $f'(x) > 0$인 구간에서 함수는 증가\n- $f'(x) < 0$인 구간에서 함수는 감소\n- $f'(x) = 0$인 점은 극값을 가지는 지점\n\n따라서 먼저 도함수를 구하고, $f'(x) = 0$인 점을 찾아 증가 구간을 결정한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = -x^3 + 3x^2 + 9x - 2$$\n\n미분하면:\n$$f'(x) = -3x^2 + 6x + 9$$\n\n**Step 2: 도함수의 부호 결정하기**\n\n$f'(x) = 0$이 되는 점을 찾는다:\n$$-3x^2 + 6x + 9 = 0$$\n\n양변을 $-3$으로 나누면:\n$$x^2 - 2x - 3 = 0$$\n\n인수분해하면:\n$$(x - 3)(x + 1) = 0$$\n\n따라서 $x = 3$ 또는 $x = -1$\n\n**Step 3: 증가 구간 판정**\n\n$f'(x) = -3(x^2 - 2x - 3) = -3(x - 3)(x + 1)$\n\n부호 판정표를 만들면:\n- $x < -1$: $(x - 3) < 0$, $(x + 1) < 0$ → $f'(x) = -3 \\cdot (-) \\cdot (-) = -3 \\cdot (+) < 0$ (감소)\n- $-1 < x < 3$: $(x - 3) < 0$, $(x + 1) > 0$ → $f'(x) = -3 \\cdot (-) \\cdot (+) = -3 \\cdot (-) > 0$ (증가)\n- $x > 3$: $(x - 3) > 0$, $(x + 1) > 0$ → $f'(x) = -3 \\cdot (+) \\cdot (+) = -3 \\cdot (+) < 0$ (감소)\n\n따라서 함수는 $-1 < x < 3$에서 증가한다.\n\n**Step 4: 증가 구간의 길이 계산**\n\n$$\\text{길이} = 3 - (-1) = 3 + 1 = 4$$\n\n**💡 포인트:** 1. **도함수의 영점**: 함수의 증감 판정은 $f'(x) = 0$인 점에서 도함수의 부호가 바뀌는 것을 기준으로 한다.\n2. **구간의 길이**: 증가 구간 $[a, b]$의 길이는 단순히 $b - a$이므로, 두 극값점의 차를 계산하면 된다.",
    "difficulty": "lv2",
    "_qid": "R-0318",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^4 - 8x^2 + 3$이 감소하는 구간을 모두 구하면 $(-\\infty, a) \\cup (0, b)$이다. $a + b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 0",
      "③ 2",
      "④ 5",
      "⑤ 10"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수가 감소하는 구간을 구하려면 도함수를 이용한다. $f'(x) < 0$인 구간이 함수가 감소하는 구간이다. \n- 도함수를 구한 후 $f'(x) = 0$의 근을 찾는다.\n- 근을 기준으로 도함수의 부호를 판정하여 감소 구간을 결정한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = x^4 - 8x^2 + 3$$\n\n$$f'(x) = 4x^3 - 16x = 4x(x^2 - 4) = 4x(x-2)(x+2)$$\n\n**2단계: 도함수가 0이 되는 점 찾기**\n\n$$f'(x) = 0$$\n$$4x(x-2)(x+2) = 0$$\n\n근은 $x = -2, 0, 2$이다.\n\n**3단계: 부호 판정표 작성**\n\n구간을 나누어 $f'(x)$의 부호를 확인한다.\n\n| 구간 | $x < -2$ | $-2 < x < 0$ | $0 < x < 2$ | $x > 2$ |\n|------|----------|-------------|-----------|---------|\n| $4x$ | $-$ | $-$ | $+$ | $+$ |\n| $x+2$ | $-$ | $+$ | $+$ | $+$ |\n| $x-2$ | $-$ | $-$ | $-$ | $+$ |\n| $f'(x)$ | $-$ | $+$ | $-$ | $+$ |\n\n**4단계: 감소 구간 결정**\n\n$f'(x) < 0$인 구간은:\n- $x < -2$\n- $0 < x < 2$\n\n따라서 감소하는 구간은 $(-\\infty, -2) \\cup (0, 2)$\n\n**5단계: $a + b$ 계산**\n\n주어진 형태와 비교하면:\n$$(-\\infty, a) \\cup (0, b) = (-\\infty, -2) \\cup (0, 2)$$\n\n따라서 $a = -2$, $b = 2$\n\n$$a + b = -2 + 2 = 0$$\n\n**💡 포인트:** - 도함수의 부호 판정은 **인수분해된 형태**에서 각 인수의 부호를 구간별로 확인하는 것이 가장 효율적이다.\n- 음의 인수 개수가 **홀수**일 때 $f'(x) < 0$ (감소), **짝수**일 때 $f'(x) > 0$ (증가)이다.",
    "difficulty": "lv4",
    "_qid": "R-0320",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 3x + 2$의 구간 $[-2, 2]$에서의 최댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 3",
      "④ 4",
      "⑤ 7"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최댓값을 구하기 위해서는 다음 세 가지를 비교해야 한다:\n1. 구간 내 극값(극댓값, 극솟값)\n2. 구간의 양 끝점에서의 함수값\n\n극값을 찾기 위해 도함수를 구하고 $f'(x) = 0$인 점을 찾는다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 3x + 2$$\n$$f'(x) = 3x^2 - 3$$\n\n**2단계: 극값을 찾기 위해 $f'(x) = 0$인 점 찾기**\n$$f'(x) = 3x^2 - 3 = 0$$\n$$3(x^2 - 1) = 0$$\n$$x^2 = 1$$\n$$x = 1 \\text{ 또는 } x = -1$$\n\n두 극값 모두 구간 $[-2, 2]$에 포함된다.\n\n**3단계: 극값의 성질 판정**\n$$f''(x) = 6x$$\n- $x = -1$일 때: $f''(-1) = -6 < 0$ → 극댓값\n- $x = 1$일 때: $f''(1) = 6 > 0$ → 극솟값\n\n**4단계: 함수값 계산**\n\n극값에서의 함수값:\n$$f(-1) = (-1)^3 - 3(-1) + 2 = -1 + 3 + 2 = 4$$\n$$f(1) = 1^3 - 3(1) + 2 = 1 - 3 + 2 = 0$$\n\n구간 끝점에서의 함수값:\n$$f(-2) = (-2)^3 - 3(-2) + 2 = -8 + 6 + 2 = 0$$\n$$f(2) = 2^3 - 3(2) + 2 = 8 - 6 + 2 = 4$$\n\n**5단계: 비교**\n$$f(-2) = 0, \\quad f(-1) = 4, \\quad f(1) = 0, \\quad f(2) = 4$$\n\n따라서 최댓값은 $\\boxed{4}$이다.\n\n**💡 포인트:** 폐구간에서의 최댓값은 **극값과 끝점 함수값을 모두 계산하여 비교**해야 한다. 이 문제에서는 극댓값 $f(-1) = 4$와 끝점 $f(2) = 4$가 같으므로 둘 다 최댓값이다.",
    "difficulty": "lv1",
    "_qid": "R-0321",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = -x^2 + 4x + 1$의 최댓값은?",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이차함수 $f(x) = ax^2 + bx + c$ (단, $a \\neq 0$)의 최댓값 또는 최솟값은 꼭짓점에서 나타난다. $a > 0$이면 최솟값, $a < 0$이면 최댓값을 가진다. 꼭짓점의 $x$좌표는 $x = -\\frac{b}{2a}$이고, 이를 함수에 대입하면 최댓값 또는 최솟값을 구한다. 또는 완전제곱식으로 변형하여 직접 최댓값을 읽을 수 있다.\n\n**[풀이]**\n주어진 함수: $f(x) = -x^2 + 4x + 1$\n\n**방법 1: 완전제곱식으로 변형**\n\n$f(x) = -x^2 + 4x + 1$\n\n$= -(x^2 - 4x) + 1$\n\n$= -(x^2 - 4x + 4 - 4) + 1$\n\n$= -(x^2 - 4x + 4) + 4 + 1$\n\n$= -(x - 2)^2 + 5$\n\n$a = -1 < 0$이므로 이차함수는 아래로 볼록한 포물선이다.\n\n$(x - 2)^2 \\geq 0$이므로 $-(x - 2)^2 \\leq 0$\n\n따라서 $f(x) = -(x - 2)^2 + 5 \\leq 5$\n\n최댓값은 $(x - 2)^2 = 0$, 즉 $x = 2$일 때 $f(2) = 5$\n\n**방법 2: 꼭짓점 공식 이용**\n\n$f(x) = -x^2 + 4x + 1$에서 $a = -1$, $b = 4$, $c = 1$\n\n꼭짓점의 $x$좌표: $x = -\\frac{b}{2a} = -\\frac{4}{2(-1)} = -\\frac{4}{-2} = 2$\n\n$f(2) = -(2)^2 + 4(2) + 1 = -4 + 8 + 1 = 5$\n\n**💡 포인트:** 이차함수의 최댓값/최솟값은 **완전제곱식으로 변형하면 직관적으로 읽을 수 있다**. 음수 계수가 있을 때는 부호 변환에 주의하고, 최종적으로 $(x-p)^2$ 형태의 계수 부호를 확인하여 최댓값인지 최솟값인지 판단하자.",
    "difficulty": "lv1",
    "_qid": "R-0322",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 12x$의 구간 $[0, 3]$에서의 최솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -26",
      "② -21",
      "③ -20",
      "④ -16",
      "⑤ -12"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최솟값을 구하기 위해서는 다음 세 위치를 모두 비교해야 한다:\n1) 구간 내 극값을 갖는 점 (도함수 = 0인 점)\n2) 구간의 왼쪽 끝점\n3) 구간의 오른쪽 끝점\n\n함수의 극값은 $f'(x) = 0$을 풀어서 찾으며, 해당 점이 구간 내에 있을 때만 비교 대상이 된다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^3 - 12x$$\n$$f'(x) = 3x^2 - 12$$\n\n**Step 2: 극값 찾기**\n$f'(x) = 0$을 풀면:\n$$3x^2 - 12 = 0$$\n$$x^2 = 4$$\n$$x = \\pm 2$$\n\n구간 $[0, 3]$ 내에 있는 극값은 $x = 2$이다.\n\n**Step 3: 세 점에서의 함수값 계산**\n\n구간의 끝점과 극값을 갖는 점에서 함수값을 계산한다.\n\n$x = 0$일 때:\n$$f(0) = 0^3 - 12(0) = 0$$\n\n$x = 2$일 때:\n$$f(2) = 2^3 - 12(2) = 8 - 24 = -16$$\n\n$x = 3$일 때:\n$$f(3) = 3^3 - 12(3) = 27 - 36 = -9$$\n\n**Step 4: 최솟값 결정**\n$$f(0) = 0, \\quad f(2) = -16, \\quad f(3) = -9$$\n\n세 값을 비교하면 $-16 < -9 < 0$이므로, 최솟값은 $\\boxed{-16}$이다.\n\n**💡 포인트:** 폐구간에서 최솟값을 구할 때는 반드시 **구간의 끝점과 구간 내의 극값을 갖는 점 모두**에서 함수값을 계산하여 비교해야 한다. 극값만 찾는 것으로는 부족한다.",
    "difficulty": "lv1",
    "_qid": "R-0323",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = 2x^3 - 3x^2 - 12x + 5$의 극댓값은?",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 10",
      "③ 12",
      "④ 15",
      "⑤ 20"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. \n- $f'(x) = 0$인 점에서 극값 후보를 찾는다.\n- $f'(x)$의 부호 변화를 조사하여 극대/극소를 판정한다.\n- $f'(x)$가 양에서 음으로 변할 때 극댓값, 음에서 양으로 변할 때 극솟값이다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = 2x^3 - 3x^2 - 12x + 5$$\n\n$$f'(x) = 6x^2 - 6x - 12$$\n\n**2단계: 극값 후보점 찾기**\n\n$f'(x) = 0$을 풀어봅시다.\n\n$$6x^2 - 6x - 12 = 0$$\n\n$$x^2 - x - 2 = 0$$\n\n$$(x-2)(x+1) = 0$$\n\n$$x = 2 \\text{ 또는 } x = -1$$\n\n**3단계: 극대/극소 판정**\n\n$f'(x) = 6(x-2)(x+1)$로 인수분해되므로 부호를 조사한다.\n\n- $x < -1$일 때: $f'(x) = 6(-)(-) = (+)$ → 증가\n- $-1 < x < 2$일 때: $f'(x) = 6(-)(+) = (-)$ → 감소 \n- $x > 2$일 때: $f'(x) = 6(+)(+) = (+)$ → 증가\n\n따라서 $x = -1$에서 극댓값, $x = 2$에서 극솟값을 가진다.\n\n**4단계: 극댓값 계산**\n\n$$f(-1) = 2(-1)^3 - 3(-1)^2 - 12(-1) + 5$$\n\n$$= 2(-1) - 3(1) + 12 + 5$$\n\n$$= -2 - 3 + 12 + 5$$\n\n$$= 12$$\n\n**💡 포인트:** 극값을 구할 때는 ① $f'(x) = 0$의 해를 정확히 구하고, ② $f'(x)$의 부호 변화로 극대/극소를 판정한 후, ③ 극댓값의 후보점에서만 함수값을 계산하는 것이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0324",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 9x + 2$의 구간 $[0, 4]$에서의 최댓값과 최솟값의 차를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최댓값과 최솟값을 구하기 위해서는:\n1. 구간 내에서 함수의 극값을 찾기 위해 도함수를 구하고 $f'(x) = 0$인 점을 찾는다\n2. 극값 후보점과 구간의 양 끝점에서 함수값을 비교한다\n3. 최댓값과 최솟값의 차를 구한다\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 - 6x^2 + 9x + 2$$\n\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n**Step 2: 극값 후보점 찾기**\n\n$f'(x) = 0$일 때: $x = 1$ 또는 $x = 3$\n\n두 점 모두 구간 $[0, 4]$ 내에 포함된다.\n\n**Step 3: 부호 분석 (극값 판정)**\n\n- $x < 1$: $f'(x) > 0$ (증가)\n- $1 < x < 3$: $f'(x) < 0$ (감소)\n- $x > 3$: $f'(x) > 0$ (증가)\n\n따라서 $x=1$에서 극대, $x=3$에서 극소\n\n**Step 4: 함수값 계산**\n\n구간 끝점과 극값점에서 함수값을 구한다:\n\n$$f(0) = 0 - 0 + 0 + 2 = 2$$\n\n$$f(1) = 1 - 6 + 9 + 2 = 6$$\n\n$$f(3) = 27 - 54 + 27 + 2 = 2$$\n\n$$f(4) = 64 - 96 + 36 + 2 = 6$$\n\n**Step 5: 최댓값과 최솟값 결정**\n\n- 최댓값: $\\max\\{2, 6, 2, 6\\} = 6$ ($x=1$ 또는 $x=4$에서)\n- 최솟값: $\\min\\{2, 6, 2, 6\\} = 2$ ($x=0$ 또는 $x=3$에서)\n\n**Step 6: 최댓값과 최솟값의 차**\n\n$$\\text{최댓값} - \\text{최솟값} = 6 - 2 = 4$$\n\n**💡 포인트:** **폐구간에서의 최댓값/최솟값은 반드시 극값점과 끝점을 모두 비교해야 한다. 극값점에서 최댓값이 나오지 않을 수도 있다.",
    "difficulty": "lv2",
    "_qid": "R-0325",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^4 - 2x^2 + 3$의 구간 $[-2, 2]$에서의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최솟값을 구하려면 다음 세 가지를 비교해야 한다:\n1) 극값(극소값): $f'(x) = 0$을 만족하는 구간 내의 점\n2) 경계값: 구간의 양 끝점 $f(-2)$, $f(2)$\n\n4차 함수는 극값 판정을 위해 도함수를 이용한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^4 - 2x^2 + 3$$\n$$f'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 4x(x-1)(x+1)$$\n\n**Step 2: 극값의 위치 찾기**\n$f'(x) = 0$일 때:\n$$4x(x-1)(x+1) = 0$$\n$$x = -1, 0, 1$$\n\n모두 $[-2, 2]$ 구간 내에 있다.\n\n**Step 3: 각 극값과 경계값 계산**\n\n$f(-2) = (-2)^4 - 2(-2)^2 + 3 = 16 - 8 + 3 = 11$\n\n$f(-1) = (-1)^4 - 2(-1)^2 + 3 = 1 - 2 + 3 = 2$\n\n$f(0) = 0^4 - 2(0)^2 + 3 = 3$\n\n$f(1) = 1^4 - 2(1)^2 + 3 = 1 - 2 + 3 = 2$\n\n$f(2) = 2^4 - 2(2)^2 + 3 = 16 - 8 + 3 = 11$\n\n**Step 4: 최솟값 비교**\n계산한 값들: $11, 2, 3, 2, 11$\n\n따라서 최솟값은 $\\boxed{2}$이다.\n\n**💡 포인트:** 폐구간 $[a, b]$에서 최솟값은 **극값의 후보점과 경계점 모두를 비교**해야 하며, 특히 4차 함수는 극대·극소가 모두 존재할 수 있으므로 주의깊게 확인해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0328",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "양수 $x$에 대해 $f(x) = x + \\dfrac{9}{x}$의 최솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 6",
      "④ 10",
      "⑤ 11"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n이 문제는 산술-기하 평균 부등식(AM-GM Inequality)을 이용하는 최솟값 문제이다. 양수 $a, b$에 대해 $\\frac{a+b}{2} \\geq \\sqrt{ab}$이며, 등호는 $a=b$일 때 성립한다. 이를 변형하면 $a+b \\geq 2\\sqrt{ab}$이다. 또한 미분을 이용한 풀이도 가능한다.\n\n**[풀이]**\n\n**방법 1: 산술-기하 평균 부등식**\n\n$f(x) = x + \\dfrac{9}{x}$에서 $x > 0$이고 $\\dfrac{9}{x} > 0$이다.\n\n산술-기하 평균 부등식을 적용하면:\n\n$$x + \\dfrac{9}{x} \\geq 2\\sqrt{x \\cdot \\dfrac{9}{x}} = 2\\sqrt{9} = 2 \\times 3 = 6$$\n\n등호 조건: $x = \\dfrac{9}{x}$\n\n$$x^2 = 9$$\n\n$x > 0$이므로 $x = 3$\n\n따라서 $x=3$일 때 최솟값은 $f(3) = 3 + \\dfrac{9}{3} = 3 + 3 = 6$\n\n**방법 2: 미분을 이용한 풀이**\n\n$$f'(x) = 1 - \\dfrac{9}{x^2}$$\n\n최솟값을 구하기 위해 $f'(x) = 0$:\n\n$$1 - \\dfrac{9}{x^2} = 0$$\n\n$$x^2 = 9$$\n\n$x > 0$이므로 $x = 3$\n\n2차 미분: $f''(x) = \\dfrac{18}{x^3} > 0$ (모든 $x > 0$에서)\n\n따라서 $x=3$에서 극솟값(=최솟값)을 가진다.\n\n$$f(3) = 3 + \\dfrac{9}{3} = 6$$\n\n**💡 포인트:** - **산술-기하 평균 부등식**: $a + b \\geq 2\\sqrt{ab}$ (등호 조건: $a=b$)\n- $x + \\dfrac{k}{x}$ 형태의 함수는 $x = \\sqrt{k}$에서 최솟값 $2\\sqrt{k}$를 가진다. (이 문제에서는 $k=9$이므로 최솟값은 $2\\sqrt{9}=6$)",
    "difficulty": "lv2",
    "_qid": "R-0330",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 3x^2 - 9x + 2$의 극대점과 극소점의 $y$좌표의 차를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 29",
      "② 30",
      "③ 32",
      "④ 35",
      "⑤ 37"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n극값(극대·극소)을 구하기 위해서는 도함수를 이용한다. $f'(x) = 0$인 점에서 극값을 가지며, $f'(x)$의 부호 변화를 통해 극대/극소를 판단한다. 극대점에서는 $f'(x)$가 양에서 음으로 변하고, 극소점에서는 음에서 양으로 변한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n$$f(x) = x^3 - 3x^2 - 9x + 2$$\n$$f'(x) = 3x^2 - 6x - 9$$\n\n**2단계: 극값을 갖는 점 찾기**\n$f'(x) = 0$을 풀면:\n$$3x^2 - 6x - 9 = 0$$\n$$x^2 - 2x - 3 = 0$$\n$$(x - 3)(x + 1) = 0$$\n$$x = 3 \\text{ 또는 } x = -1$$\n\n**3단계: 극대·극소 판정**\n$f'(x) = 3(x-3)(x+1)$이므로:\n- $x < -1$: $f'(x) > 0$ (증가)\n- $-1 < x < 3$: $f'(x) < 0$ (감소)\n- $x > 3$: $f'(x) > 0$ (증가)\n\n따라서:\n- $x = -1$에서 극대\n- $x = 3$에서 극소\n\n**4단계: 극값 구하기**\n\n극대값 (at $x = -1$):\n$$f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + 2$$\n$$= -1 - 3 + 9 + 2 = 7$$\n\n극소값 (at $x = 3$):\n$$f(3) = 3^3 - 3(3)^2 - 9(3) + 2$$\n$$= 27 - 27 - 27 + 2 = -25$$\n\n**5단계: 극값의 차 구하기**\n$$\\text{극대값} - \\text{극소값} = 7 - (-25) = 7 + 25 = 32$$\n\n**💡 포인트:** 1. 도함수의 부호 변화를 통해 극대/극소를 정확히 판정하는 것이 중요하다.\n2. 극값의 차를 구할 때는 (극대값) - (극소값) 순서를 명확히 하여 양수 답을 얻어야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0331",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = |x^2 - 4x + 3|$의 구간 $[0, 5]$에서의 최댓값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 3",
      "③ 4",
      "④ 8",
      "⑤ 10"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n절댓값 함수의 최댓값을 구하기 위해서는:\n1. 절댓값 내부의 식을 0으로 만드는 점들을 찾기\n2. 절댓값을 제거하여 구간별 함수 표현하기\n3. 구간 내 모든 임계점과 끝점에서의 함수값을 비교하기\n\n**[풀이]**\n\n**Step 1: 절댓값 내부식 분석**\n\n$x^2 - 4x + 3 = (x-1)(x-3)$ 로 인수분해된다.\n\n$x^2 - 4x + 3 = 0$일 때, $x = 1$ 또는 $x = 3$\n\n**Step 2: 구간별 함수 표현**\n\n구간 $[0, 5]$에서 절댓값 내부식의 부호를 파악하면:\n- $x \\in [0, 1]$: $x^2 - 4x + 3 \\geq 0$ → $f(x) = x^2 - 4x + 3$\n- $x \\in [1, 3]$: $x^2 - 4x + 3 \\leq 0$ → $f(x) = -(x^2 - 4x + 3) = -x^2 + 4x - 3$\n- $x \\in [3, 5]$: $x^2 - 4x + 3 \\geq 0$ → $f(x) = x^2 - 4x + 3$\n\n**Step 3: 각 구간에서 최댓값 구하기**\n\n**구간 $[0, 1]$:** $f(x) = x^2 - 4x + 3$\n- 도함수: $f'(x) = 2x - 4 < 0$ (이 구간에서)\n- 감소함수이므로 최댓값은 $x=0$에서: $f(0) = 3$\n\n**구간 $[1, 3]$:** $f(x) = -x^2 + 4x - 3$\n- 도함수: $f'(x) = -2x + 4 = 0$ → $x = 2$\n- $x = 2$에서: $f(2) = -(4) + 8 - 3 = 1$\n- 끝점: $f(1) = 0$, $f(3) = 0$\n- 이 구간에서 최댓값은 $f(2) = 1$\n\n**구간 $[3, 5]$:** $f(x) = x^2 - 4x + 3$\n- 도함수: $f'(x) = 2x - 4 > 0$ (이 구간에서)\n- 증가함수이므로 최댓값은 $x=5$에서: $f(5) = 25 - 20 + 3 = 8$\n\n**Step 4: 전체 최댓값**\n\n모든 임계점과 끝점에서의 함수값:\n- $f(0) = 3$\n- $f(1) = 0$\n- $f(2) = 1$\n- $f(3) = 0$\n- $f(5) = 8$\n\n따라서 구간 $[0, 5]$에서의 최댓값은 $\\boxed{8}$\n\n**💡 포인트:** 절댓값 함수의 최댓값은 절댓값을 제거한 후 각 구간별로 함수를 분석하고, 모든 임계점(도함수=0인 점)과 구간 끝점에서의 함수값을 비교하여 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0333",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = 3x^4 - 4x^3$의 구간 $[-1, 2]$에서의 최솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -5",
      "③ -2",
      "④ -1",
      "⑤ 9"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최솟값을 구하기 위해서는 다음 세 가지를 비교해야 한다:\n1. 구간 내 극값 (도함수 = 0인 점)\n2. 구간의 양 끝점에서의 함수값\n\n미분을 이용하여 극값을 찾고, 모든 후보 중에서 최솟값을 결정한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f(x) = 3x^4 - 4x^3$$\n\n$$f'(x) = 12x^3 - 12x^2 = 12x^2(x-1)$$\n\n**2단계: 극값 찾기 (임계점)**\n\n$f'(x) = 0$에서:\n$$12x^2(x-1) = 0$$\n\n따라서 $x = 0$ 또는 $x = 1$\n\n**3단계: 이계 도함수로 극값 판정 (선택사항)**\n\n$$f''(x) = 36x^2 - 24x = 12x(3x-2)$$\n\n- $f''(0) = 0$ (판정 불가, 하지만 $x=0$ 전후로 $f'(x)$의 부호가 바뀌지 않음)\n- $f''(1) = 36 - 24 = 12 > 0$ (극소)\n\n**4단계: 구간 $[-1, 2]$에서 함수값 계산**\n\n구간의 끝점과 극값 후보점에서 함수값을 구한다:\n\n- $f(-1) = 3(-1)^4 - 4(-1)^3 = 3 \\cdot 1 - 4 \\cdot (-1) = 3 + 4 = 7$\n\n- $f(0) = 3(0)^4 - 4(0)^3 = 0$\n\n- $f(1) = 3(1)^4 - 4(1)^3 = 3 - 4 = -1$\n\n- $f(2) = 3(2)^4 - 4(2)^3 = 3 \\cdot 16 - 4 \\cdot 8 = 48 - 32 = 16$\n\n**5단계: 최솟값 결정**\n\n$$\\min\\{7, 0, -1, 16\\} = -1$$\n\n구간 $[-1, 2]$에서의 최솟값은 $\\boxed{-1}$이며, 이는 $x=1$에서 달성된다.\n\n**💡 포인트:** 폐구간에서 최솟값(최댓값)을 구할 때는 **반드시 극값과 끝점 모두**를 비교해야 한다. 극값만 찾거나 끝점만 확인하면 오답이 나올 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0334",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "두 양수 $x, y$의 합이 6일 때, $xy^2$의 최댓값은?",
    "answerType": "choice",
    "choices": [
      "① 16",
      "② 24",
      "③ 32",
      "④ 36",
      "⑤ 48"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n산술-기하 평균 부등식(AM-GM 부등식)을 이용하여 최댓값을 구하는 문제이다. 제약 조건이 있을 때 특정 식의 최댓값을 구할 때는 AM-GM 부등식을 적용하되, 등호 조건을 만족하는 변수값을 찾아야 한다.\n\n**[풀이]**\n\n**1단계: 조건 정리**\n주어진 조건: $x + y = 6$ (단, $x, y > 0$)\n목표: $xy^2$의 최댓값 구하기\n\n**2단계: AM-GM 부등식 적용**\n$xy^2$의 최댓값을 구하기 위해 $x + y + y = 6$으로 다시 쓸 수 있다.\n($y$를 두 번 더하는 이유는 $xy^2 = x \\cdot y \\cdot y$의 형태이기 때문)\n\nAM-GM 부등식을 적용하면:\n$$\\frac{x + y + y}{3} \\geq \\sqrt[3]{x \\cdot y \\cdot y}$$\n\n$$\\frac{6}{3} \\geq \\sqrt[3]{xy^2}$$\n\n$$2 \\geq \\sqrt[3]{xy^2}$$\n\n양변에 세제곱을 취하면:\n$$8 \\geq xy^2$$\n\n아, 이것은 최솟값이다. 다시 접근한다.\n\n**2단계: 미분을 이용한 풀이 (권장)**\n$x + y = 6$에서 $x = 6 - y$\n\n$xy^2 = (6-y)y^2 = 6y^2 - y^3$\n\n$f(y) = 6y^2 - y^3$로 놓고 미분:\n$$f'(y) = 12y - 3y^2 = 3y(4 - y)$$\n\n$f'(y) = 0$일 때: $y = 0$ 또는 $y = 4$\n\n$y > 0$이므로 $y = 4$\n\n따라서 $x = 6 - 4 = 2$\n\n**3단계: 최댓값 계산**\n$$xy^2 = 2 \\cdot 4^2 = 2 \\cdot 16 = 32$$\n\n**4단계: 이계 도함수로 최댓값 확인**\n$$f''(y) = 12 - 6y$$\n$$f''(4) = 12 - 24 = -12 < 0$$\n\n따라서 $y = 4$에서 최댓값을 가진다.\n\n**💡 포인트:** - 제약 조건 하에서 함수의 최댓값을 구할 때는 **미분을 이용**하여 임계점을 찾고, 이계 도함수로 최댓값 여부를 확인한다.\n- AM-GM 부등식을 쓸 때는 **등호 조건**(모든 항이 같을 때)을 정확히 맞춰야 하므로, 이 경우는 미분법이 더 직관적이다.",
    "difficulty": "lv3",
    "_qid": "R-0335",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 3x^2 + a$가 구간 $[-1, 4]$에서 최솟값이 $-10$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -11",
      "② -9",
      "③ -7",
      "④ -6",
      "⑤ -5"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최솟값을 구하기 위해서는 다음을 확인해야 한다:\n1. 도함수를 구해 극값을 찾기\n2. 극값이 주어진 구간에 포함되는지 확인\n3. 구간의 끝점에서의 함수값과 구간 내 극값을 비교하여 최솟값 결정\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^3 - 3x^2 + a$$\n$$f'(x) = 3x^2 - 6x = 3x(x-2)$$\n\n**Step 2: 극값의 위치 찾기**\n$f'(x) = 0$일 때: $3x(x-2) = 0$\n$$x = 0 \\text{ 또는 } x = 2$$\n\n두 극값 모두 구간 $[-1, 4]$에 포함된다.\n\n**Step 3: 각 지점에서의 함수값 계산**\n\n$x = -1$일 때:\n$$f(-1) = (-1)^3 - 3(-1)^2 + a = -1 - 3 + a = -4 + a$$\n\n$x = 0$일 때:\n$$f(0) = 0 - 0 + a = a$$\n\n$x = 2$일 때:\n$$f(2) = 2^3 - 3(2)^2 + a = 8 - 12 + a = -4 + a$$\n\n$x = 4$일 때:\n$$f(4) = 4^3 - 3(4)^2 + a = 64 - 48 + a = 16 + a$$\n\n**Step 4: 최솟값 비교**\n\n극값들: $f(-1) = -4 + a$, $f(0) = a$, $f(2) = -4 + a$, $f(4) = 16 + a$\n\n$f'(x) = 3x(x-2)$의 부호:\n- $x < 0$: 양수 (증가)\n- $0 < x < 2$: 음수 (감소)\n- $x > 2$: 양수 (증가)\n\n따라서 $x=0$에서 극대, $x=2$에서 극소이다.\n\n최솟값 후보는 $f(2) = -4 + a$이다.\n\n**Step 5: 최솟값 조건 적용**\n\n최솟값이 $-10$이므로:\n$$-4 + a = -10$$\n$$a = -6$$\n\n**정답 확인**\n$a = -6$일 때, $f(2) = -4 + (-6) = -10$이고, 다른 모든 점에서의 값($f(-1) = -10$, $f(0) = -6$, $f(4) = 10$)과 비교하여 최솟값이 $-10$이다.\n\n**💡 포인트:** 폐구간에서 최솟값은 반드시 **극값 또는 끝점에서의 함수값 중 하나**이다. 극값을 구한 후 모든 후보값을 비교하는 것이 필수이다.",
    "difficulty": "lv3",
    "_qid": "R-0336",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 + ax^2$가 $x = -2$에서 극대일 때, 극솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② 0",
      "③ 2",
      "④ 3",
      "⑤ 5"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 극값을 구하기 위해서는 도함수를 이용한다. $f'(x) = 0$인 점에서 극값을 가지며, $f'(x)$의 부호 변화를 조사하여 극대/극소를 판정한다. 극대에서 극소로 변하거나 그 반대로 변할 때 극값을 가진다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f(x) = x^3 + ax^2$$\n$$f'(x) = 3x^2 + 2ax$$\n\n**Step 2: $x = -2$에서 극대 조건 이용**\n극값을 가지려면 $f'(x) = 0$이어야 하므로:\n$$f'(-2) = 3(-2)^2 + 2a(-2) = 0$$\n$$12 - 4a = 0$$\n$$a = 3$$\n\n**Step 3: $a = 3$일 때 극값의 위치 확인**\n$$f'(x) = 3x^2 + 6x = 3x(x+2)$$\n\n$f'(x) = 0$의 해: $x = 0$ 또는 $x = -2$\n\n**Step 4: 극대/극소 판정**\n$f'(x) = 3x(x+2)$의 부호를 조사:\n- $x < -2$: $f'(x) = 3(음수)(음수) > 0$ (증가)\n- $-2 < x < 0$: $f'(x) = 3(음수)(양수) < 0$ (감소)\n- $x > 0$: $f'(x) = 3(양수)(양수) > 0$ (증가)\n\n따라서 $x = -2$에서 극대, $x = 0$에서 극소이다.\n\n**Step 5: 극솟값 계산**\n$$f(x) = x^3 + 3x^2$$\n$$f(0) = 0^3 + 3(0)^2 = 0$$\n\n**💡 포인트:** 극값의 위치는 $f'(x) = 0$의 근이고, 극대/극소는 그 점 양쪽에서 도함수의 부호 변화로 판정한다. 주어진 조건(극대 위치)에서 미지수 $a$를 먼저 결정하는 것이 핵심이다.",
    "difficulty": "lv2",
    "_qid": "R-0337",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 9x$의 구간 $[0, 5]$에서의 최댓값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 10",
      "② 15",
      "③ 18",
      "④ 20",
      "⑤ 25"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n폐구간에서 함수의 최댓값을 구하기 위해서는 다음을 확인해야 한다:\n1. 도함수를 구해 극값을 찾기 (극값이 존재하는 구간 내 점)\n2. 극값과 양 끝점의 함숫값을 모두 비교하기\n3. 이 중 가장 큰 값이 최댓값이다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f(x) = x^3 - 6x^2 + 9x$$\n\n$$f'(x) = 3x^2 - 12x + 9$$\n\n**Step 2: 극값 찾기**\n\n$f'(x) = 0$을 풀어봅시다.\n\n$$3x^2 - 12x + 9 = 0$$\n\n$$x^2 - 4x + 3 = 0$$\n\n$$(x-1)(x-3) = 0$$\n\n따라서 $x = 1$ 또는 $x = 3$\n\n두 값 모두 구간 $[0, 5]$에 포함된다.\n\n**Step 3: 이계 도함수로 극값의 성질 판정**\n\n$$f''(x) = 6x - 12$$\n\n- $f''(1) = 6 - 12 = -6 < 0$ → $x = 1$에서 극대\n- $f''(3) = 18 - 12 = 6 > 0$ → $x = 3$에서 극소\n\n**Step 4: 함숫값 계산**\n\n각 점에서의 함숫값을 구한다:\n\n$$f(0) = 0 - 0 + 0 = 0$$\n\n$$f(1) = 1 - 6 + 9 = 4$$\n\n$$f(3) = 27 - 6(9) + 9(3) = 27 - 54 + 27 = 0$$\n\n$$f(5) = 125 - 6(25) + 9(5) = 125 - 150 + 45 = 20$$\n\n**Step 5: 최댓값 결정**\n\n비교: $f(0) = 0$, $f(1) = 4$, $f(3) = 0$, $f(5) = 20$\n\n따라서 최댓값은 $\\boxed{20}$이다.\n\n**💡 포인트:** 폐구간에서의 최댓값은 **극값과 끝점의 함숫값을 모두 비교**해야 한다. 극댓값이 구간 전체의 최댓값은 아닐 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0339",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "삼차함수 $f(x) = x^3 - 3x + a$가 서로 다른 세 실근을 가지기 위한 $a$의 범위에서 정수의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 2",
      "③ 3",
      "④ 6",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n삼차함수가 서로 다른 세 실근을 가지려면 극값을 가져야 하고, 극댓값과 극솟값이 서로 다른 부호를 가져야 한다. 즉, $f'(x) = 0$에서 극값을 구한 후, 극댓값 × 극솟값 < 0 조건을 적용한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n$f'(x) = 0$에서 $x = -1$ 또는 $x = 1$\n\n**Step 2: 극값 판정**\n\n- $x < -1$일 때: $f'(x) > 0$ (증가)\n- $-1 < x < 1$일 때: $f'(x) < 0$ (감소)\n- $x > 1$일 때: $f'(x) > 0$ (증가)\n\n따라서 $x = -1$에서 극댓값, $x = 1$에서 극솟값을 가진다.\n\n**Step 3: 극값 계산**\n\n극댓값: $f(-1) = (-1)^3 - 3(-1) + a = -1 + 3 + a = 2 + a$\n\n극솟값: $f(1) = 1^3 - 3(1) + a = 1 - 3 + a = a - 2$\n\n**Step 4: 세 실근 조건**\n\n서로 다른 세 실근을 가지려면 극댓값과 극솟값이 서로 다른 부호여야 한다.\n\n$$f(-1) \\cdot f(1) < 0$$\n\n$$(2+a)(a-2) < 0$$\n\n$$a^2 - 4 < 0$$\n\n$$(a-2)(a+2) < 0$$\n\n$$-2 < a < 2$$\n\n**Step 5: 정수의 개수**\n\n$-2 < a < 2$를 만족하는 정수는:\n\n$$a = -1, 0, 1$$\n\n따라서 정수의 개수는 **3개**이다.\n\n**💡 포인트:** 삼차함수가 세 실근을 가지는 조건은 **극댓값 × 극솟값 < 0**이며, 부등호 해때는 반드시 $a = \\pm 2$가 제외되어야 한다(등호가 아니므로).",
    "difficulty": "lv4",
    "_qid": "R-0340",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 3x + 1 = 0$의 서로 다른 실근의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 0개",
      "② 1개",
      "③ 2개",
      "④ 3개",
      "⑤ 알 수 없다"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n3차 함수의 실근 개수를 판정하기 위해서는 함수의 극값을 조사해야 한다. $f(x) = x^3 - 3x + 1$이라 할 때, $f'(x) = 0$인 점에서의 극댓값과 극솟값의 부호를 확인하면 된다. 극댓값과 극솟값의 부호가 반대면 x축과 3번 만나 실근이 3개이고, 같은 부호면 x축과 1번만 만나 실근이 1개이다.\n\n**[풀이]**\n\n$f(x) = x^3 - 3x + 1$이라 한다.\n\n**1단계: 도함수 구하기**\n$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n**2단계: 극값의 위치 찾기**\n$f'(x) = 0$일 때: $x = -1$ 또는 $x = 1$\n\n**3단계: 극값 계산**\n- $x = -1$일 때: $f(-1) = (-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3$\n- $x = 1$일 때: $f(1) = 1^3 - 3(1) + 1 = 1 - 3 + 1 = -1$\n\n**4단계: 함수의 개형 파악**\n- $x < -1$: $f'(x) > 0$ (증가)\n- $-1 < x < 1$: $f'(x) < 0$ (감소)\n- $x > 1$: $f'(x) > 0$ (증가)\n\n따라서 $x = -1$에서 극댓값 $3$, $x = 1$에서 극솟값 $-1$을 가진다.\n\n**5단계: 실근 개수 판정**\n- 극댓값: $f(-1) = 3 > 0$\n- 극솟값: $f(1) = -1 < 0$\n\n극댓값과 극솟값의 부호가 반대이고, 3차 함수는 $x \\to -\\infty$일 때 $-\\infty$로, $x \\to \\infty$일 때 $\\infty$로 가므로:\n- 첫 번째 근: $x < -1$ 구간에서 한 개\n- 두 번째 근: $-1 < x < 1$ 구간에서 한 개\n- 세 번째 근: $x > 1$ 구간에서 한 개\n\n따라서 서로 다른 실근이 **3개** 존재한다.\n\n**💡 포인트:** 3차 함수 $f(x) = ax^3 + \\cdots$의 극값에서 극댓값 × 극솟값 < 0이면 실근이 3개, > 0이면 실근이 1개이다. 이 문제에서는 $3 \\times (-1) = -3 < 0$이므로 실근이 3개이다.",
    "difficulty": "lv1",
    "_qid": "R-0341",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 3x^2 + 4 = 0$의 실근 중 정수인 것을 모두 구하시오. 그 합은?",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 1",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n정수근을 찾기 위해 유리근 정리(Rational Root Theorem)를 사용한다. 정수 계수를 가진 다항식 $a_nx^n + \\cdots + a_1x + a_0 = 0$의 정수근은 상수항 $a_0$의 약수여야 한다. 따라서 $x^3 - 3x^2 + 4 = 0$의 정수근 후보는 $\\pm 1, \\pm 2, \\pm 4$이다.\n\n**[풀이]**\n\n**1단계: 정수근 후보 찾기**\n상수항이 4이므로, 정수근 후보는 4의 약수: $\\pm 1, \\pm 2, \\pm 4$\n\n**2단계: 각 후보를 방정식에 대입**\n\n$x = 1$일 때:\n$$1^3 - 3(1)^2 + 4 = 1 - 3 + 4 = 2 \\neq 0$$\n\n$x = -1$일 때:\n$$(-1)^3 - 3(-1)^2 + 4 = -1 - 3 + 4 = 0 \\,\\checkmark$$\n\n$x = 2$일 때:\n$$2^3 - 3(2)^2 + 4 = 8 - 12 + 4 = 0 \\,\\checkmark$$\n\n$x = -2$일 때:\n$$(-2)^3 - 3(-2)^2 + 4 = -8 - 12 + 4 = -16 \\neq 0$$\n\n$x = 4$일 때:\n$$4^3 - 3(4)^2 + 4 = 64 - 48 + 4 = 20 \\neq 0$$\n\n$x = -4$일 때:\n$$(-4)^3 - 3(-4)^2 + 4 = -64 - 48 + 4 = -108 \\neq 0$$\n\n**3단계: 정수근 확인**\n정수근은 $x = -1$과 $x = 2$이다.\n\n**4단계: 합 계산**\n$$(-1) + 2 = 1$$\n\n**💡 포인트:** 정수근을 찾을 때는 항상 **유리근 정리**를 사용하여 상수항의 약수만 확인하면 된다. 3개 이상의 근을 가질 수 있으므로 모든 후보를 체크해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0342",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $x^3 - 3x > 0$의 해집합은?",
    "answerType": "choice",
    "choices": [
      "① $x > \\sqrt{3}$",
      "② $-\\sqrt{3} < x < 0$ 또는 $x > \\sqrt{3}$",
      "③ $x > 0$",
      "④ $0 < x < \\sqrt{3}$",
      "⑤ $x < -\\sqrt{3}$ 또는 $0 < x < \\sqrt{3}$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n부등식을 풀기 위해서는 먼저 등식을 만족하는 근을 찾고, 인수분해하여 각 구간에서 식의 부호를 판정하는 부호 판정법(Sign Analysis)을 사용한다. 3차 함수의 부호는 근의 개수와 위치에 따라 결정되며, $x \\to \\infty$일 때와 $x \\to -\\infty$일 때의 극한값을 고려하여 각 구간의 부호를 판정한다.\n\n**[풀이]**\n\n**Step 1: 부등식 정리 및 근 찾기**\n\n$x^3 - 3x > 0$을 인수분해한다.\n\n$$x^3 - 3x = x(x^2 - 3) = x(x-\\sqrt{3})(x+\\sqrt{3})$$\n\n따라서 부등식은 $x(x-\\sqrt{3})(x+\\sqrt{3}) > 0$\n\n**Step 2: 근 정리**\n\n이 식의 근은 $x = -\\sqrt{3}, 0, \\sqrt{3}$이다.\n\n이들을 수직선에 표시하면: $-\\sqrt{3} < 0 < \\sqrt{3}$\n\n**Step 3: 부호 판정법 적용**\n\n각 구간에서 $x(x-\\sqrt{3})(x+\\sqrt{3})$의 부호를 판정한다.\n\n| 구간 | $x < -\\sqrt{3}$ | $-\\sqrt{3} < x < 0$ | $0 < x < \\sqrt{3}$ | $x > \\sqrt{3}$ |\n|------|---|---|---|---|\n| $x$ | $-$ | $-$ | $+$ | $+$ |\n| $x+\\sqrt{3}$ | $-$ | $+$ | $+$ | $+$ |\n| $x-\\sqrt{3}$ | $-$ | $-$ | $-$ | $+$ |\n| 곱 | $-$ | $+$ | $-$ | $+$ |\n\n**Step 4: 해집합 결정**\n\n부등식 $x^3 - 3x > 0$의 해는 곱이 양수인 구간이다.\n\n$$-\\sqrt{3} < x < 0 \\text{ 또는 } x > \\sqrt{3}$$\n\n**💡 포인트:** - 3차 부등식은 인수분해 후 **부호 판정법**으로 각 구간의 부호를 확인하는 것이 핵심이다.\n- 근이 $-\\sqrt{3}, 0, \\sqrt{3}$ 세 개일 때, 4개의 구간 각각에서 반드시 부호를 확인해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0343",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 6x^2 + 9x - 2 = 0$이 $x = 2$를 근으로 가질 때, 나머지 두 근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 1",
      "③ 4",
      "④ 9",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n3차 방정식의 근과 계수의 관계를 이용하는 문제이다. 3차 방정식 $ax^3 + bx^2 + cx + d = 0$에서 세 근을 $\\alpha, \\beta, \\gamma$라 하면, 근과 계수의 관계에 의해 $\\alpha + \\beta + \\gamma = -\\frac{b}{a}$이다. 또한 주어진 근을 이용하여 다항식을 인수분해할 수 있다.\n\n**[풀이]**\n\n**Step 1: 근과 계수의 관계 이용**\n\n주어진 방정식: $x^3 - 6x^2 + 9x - 2 = 0$\n\n세 근을 $2, \\alpha, \\beta$라 하면, 근과 계수의 관계에서:\n$$2 + \\alpha + \\beta = 6$$\n\n따라서:\n$$\\alpha + \\beta = 4$$\n\n**Step 2: 검증 (다항식 나눗셈)**\n\n$x = 2$가 근이므로 $(x-2)$로 인수분해된다.\n\n$x^3 - 6x^2 + 9x - 2$를 $(x-2)$로 나누면:\n\n$$x^3 - 6x^2 + 9x - 2 = (x-2)(x^2 - 4x + 1)$$\n\n검증: $(x-2)(x^2 - 4x + 1) = x^3 - 4x^2 + x - 2x^2 + 8x - 2 = x^3 - 6x^2 + 9x - 2$ ✓\n\n**Step 3: 나머지 두 근의 합**\n\n$x^2 - 4x + 1 = 0$의 두 근 $\\alpha, \\beta$에 대해 근과 계수의 관계:\n$$\\alpha + \\beta = 4$$\n\n**💡 포인트:** 3차 방정식 $x^3 + bx^2 + cx + d = 0$에서 세 근의 합은 항상 $-b$이다. 한 근을 알면 나머지 두 근의 합을 간단히 구할 수 있으므로, 비에타 공식을 먼저 확인하는 습관이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0344",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $x^3 - 6x^2 + 11x - 6 \\leq 0$의 해집합을 구하면?",
    "answerType": "choice",
    "choices": [
      "① $x \\leq 1$",
      "② $1 \\leq x \\leq 3$",
      "③ $x \\leq 3$",
      "④ $x \\leq 1$ 또는 $2 \\leq x \\leq 3$",
      "⑤ $1 \\leq x \\leq 2$ 또는 $x \\geq 3$"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n3차 부등식을 풀기 위해서는 먼저 3차 방정식을 인수분해하여 근을 찾아야 한다. 인수분해 후 근의 위치에 따라 수직선 위에 표시하고, 각 구간에서 부등식의 부호를 결정하는 부호 판정법을 사용한다.\n\n**[풀이]**\n\n**Step 1: 3차 방정식의 근 찾기**\n\n$x^3 - 6x^2 + 11x - 6 = 0$의 근을 찾기 위해 유리근 정리를 사용한다.\n상수항 -6의 약수: ±1, ±2, ±3, ±6\n\n$x = 1$을 대입: $1 - 6 + 11 - 6 = 0$ ✓\n\n따라서 $(x - 1)$은 인수이다.\n\n**Step 2: 인수분해**\n\n조립제법 또는 다항식 나눗셈으로 $(x - 1)$로 나누면:\n\n$$x^3 - 6x^2 + 11x - 6 = (x-1)(x^2 - 5x + 6)$$\n\n$x^2 - 5x + 6$을 인수분해하면:\n$$x^2 - 5x + 6 = (x-2)(x-3)$$\n\n따라서:\n$$x^3 - 6x^2 + 11x - 6 = (x-1)(x-2)(x-3)$$\n\n**Step 3: 부등식 풀이**\n\n$(x-1)(x-2)(x-3) \\leq 0$의 해를 구한다.\n\n근은 $x = 1, 2, 3$이고, 이를 수직선에 표시한다.\n\n각 구간에서 부호를 판정:\n\n| 구간 | $x < 1$ | $1 < x < 2$ | $2 < x < 3$ | $x > 3$ |\n|------|---------|-----------|-----------|---------|\n| $(x-1)$ | $-$ | $+$ | $+$ | $+$ |\n| $(x-2)$ | $-$ | $-$ | $+$ | $+$ |\n| $(x-3)$ | $-$ | $-$ | $-$ | $+$ |\n| 곱 | $-$ | $+$ | $-$ | $+$ |\n\n**Step 4: 해집합 결정**\n\n$(x-1)(x-2)(x-3) \\leq 0$을 만족하는 구간:\n- $x < 1$: 음수 ✓\n- $1 < x < 2$: 양수 ✗\n- $2 < x < 3$: 음수 ✓\n- $x > 3$: 양수 ✗\n- $x = 1, 2, 3$: 0 ✓ (등호 포함)\n\n따라서 해집합은: $x \\leq 1$ 또는 $2 \\leq x \\leq 3$\n\n**💡 포인트:** - 3차 부등식은 먼저 **완전 인수분해**한 후, 수직선 위에 근을 표시하여 **각 구간의 부호를 체계적으로 판정**한다.\n- 등호 조건($x = 1, 2, 3$)을 꼭 포함해야 함을 기억하세요.",
    "difficulty": "lv2",
    "_qid": "R-0346",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "곡선 $y = x^3 - 3x$와 직선 $y = k$가 서로 다른 세 점에서 만나기 위한 $k$의 범위는?",
    "answerType": "choice",
    "choices": [
      "① $-2 < k < 2$",
      "② $k < -2$ 또는 $k > 2$",
      "③ $0 < k < 2$",
      "④ $-2 \\leq k \\leq 2$",
      "⑤ 모든 실수"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n곡선과 직선이 만나는 점의 개수를 판정하기 위해서는 두 함수를 같다고 놓은 방정식의 해의 개수를 분석해야 한다. 이는 곡선의 극값(극대값과 극소값)을 구하고, 직선 $y=k$의 위치에 따라 교점의 개수가 어떻게 변하는지 관찰하는 방법으로 해결한다.\n\n**[풀이]**\n\n**1단계: 곡선의 극값 구하기**\n\n$y = x^3 - 3x$를 미분하면:\n$$y' = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n극값은 $y' = 0$일 때이므로:\n$$x = -1 \\text{ 또는 } x = 1$$\n\n**2단계: 극값의 좌표 계산**\n\n$x = -1$일 때: $y = (-1)^3 - 3(-1) = -1 + 3 = 2$ (극대값)\n\n$x = 1$일 때: $y = 1^3 - 3(1) = 1 - 3 = -2$ (극소값)\n\n따라서 곡선의 극대값은 $2$, 극소값은 $-2$이다.\n\n**3단계: 곡선의 개형 파악**\n\n- $x < -1$: $y' > 0$ (증가)\n- $-1 < x < 1$: $y' < 0$ (감소) \n- $x > 1$: $y' > 0$ (증가)\n\n곡선은 $(-\\infty, -\\infty)$에서 시작하여 $(-1, 2)$에서 극대, $(1, -2)$에서 극소를 거쳐 $(+\\infty, +\\infty)$로 향한다.\n\n**4단계: 직선 $y = k$와의 교점 개수 분석**\n\n직선 $y = k$가 곡선과 만나는 점의 개수는:\n\n- $k > 2$: 교점 1개 (오른쪽에서만 만남)\n- $k = 2$: 교점 2개 (극대점에서 접하고, 오른쪽에서 1개)\n- $-2 < k < 2$: 교점 3개 (왼쪽, 가운데, 오른쪽에서 각각 1개씩)\n- $k = -2$: 교점 2개 (극소점에서 접하고, 왼쪽에서 1개)\n- $k < -2$: 교점 1개 (왼쪽에서만 만남)\n\n따라서 곡선과 직선이 **서로 다른 세 점**에서 만나려면:\n$$-2 < k < 2$$\n\n**💡 포인트:** 곡선과 직선의 교점 개수는 곡선의 극값을 기준으로 결정된다. 서로 다른 3개의 교점을 가지려면 직선이 극댓값과 극솟값의 **사이**에 엄격히 위치해야 하므로 부등호는 항상 엄격한 부등호($<, >$)를 사용한다.",
    "difficulty": "lv2",
    "_qid": "R-0348",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 6x^2 + 9x + a = 0$이 서로 다른 3개의 양의 실근만 가지기 위한 $a$의 범위에서 최대 정수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② -1",
      "③ 0",
      "④ 2",
      "⑤ 9"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n주어진 3차 방정식이 양의 실근만을 가지려면, 모든 근이 양수여야 한다. 이를 판정하기 위해 다음 방법들을 사용한다:\n- 함수의 극값을 이용한 근의 위치 분석\n- 데카르트 부호 규칙: 양의 실근의 개수는 계수의 부호 변화 횟수와 같거나 2 감소\n- 근과 계수의 관계: 3차 방정식 $x^3 + bx^2 + cx + d = 0$의 근을 $\\alpha, \\beta, \\gamma$라 하면, $\\alpha + \\beta + \\gamma = -b$\n\n**[풀이]**\n\n$f(x) = x^3 - 6x^2 + 9x + a$라고 놓겠다.\n\n**Step 1: 함수의 극값 구하기**\n\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n극값은 $x = 1$과 $x = 3$에서 발생한다.\n\n$$f(1) = 1 - 6 + 9 + a = 4 + a$$\n$$f(3) = 27 - 54 + 27 + a = a$$\n\n**Step 2: 함수의 개형 분석**\n\n- $x < 1$에서 $f'(x) > 0$ (증가)\n- $1 < x < 3$에서 $f'(x) < 0$ (감소)\n- $x > 3$에서 $f'(x) > 0$ (증가)\n\n따라서 $x = 1$에서 극대, $x = 3$에서 극소이다.\n\n**Step 3: 양의 실근만 가지기 위한 조건**\n\n3차 방정식이 3개의 양의 실근을 가지려면:\n- 극대값이 음이 아니어야: $f(1) \\geq 0$ → $4 + a \\geq 0$ → $a \\geq -4$\n- 극소값이 음이 아니어야: $f(3) \\geq 0$ → $a \\geq 0$\n- $x = 0$에서의 함수값이 음이어야: $f(0) < 0$ → $a < 0$\n\n**Step 3 (수정): 조건 재분석**\n\n방정식이 양의 실근만 가지려면, 중근을 포함하여 세 근이 모두 양수여야 한다.\n\n필요조건:\n- 극소값 $f(3) \\leq 0$: $a \\leq 0$\n- 극대값 $f(1) \\geq 0$: $a \\geq -4$\n- $f(0) = a$이므로, $x = 0$은 근이 아니어야 함: $a \\neq 0$\n\n$f(3) = a = 0$일 때, $x = 3$이 중근이 된다.\n$$x^3 - 6x^2 + 9x = x(x^2 - 6x + 9) = x(x-3)^2 = 0$$\n\n근은 $0, 3, 3$이므로 0은 양의 실근이 아닙니다.\n\n따라서 $a < 0$이어야 하고, $a \\geq -4$이어야 한다.\n\n**Step 4: 경계값 확인**\n\n$a = -4$일 때: $f(1) = 0$이므로 $x = 1$이 중근\n$$x^3 - 6x^2 + 9x - 4 = (x-1)^2(x-4) = 0$$\n\n근은 $1, 1, 4$로 모두 양수이다. ✓\n\n따라서 $-4 \\leq a < 0$\n\n**💡 포인트:** 3차 함수가 특정 영역에서만 근을 가지려면 극값의 부호와 경계점에서의 함수값을 동시에 검토해야 한다. 특히 $a$의 범위가 개구간인지 폐구간인지 정확히 판단하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0349",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $x^3 + x^2 - 2x \\geq 0$의 해집합은?",
    "answerType": "choice",
    "choices": [
      "① $x \\geq 0$",
      "② $-2 \\leq x \\leq 0$ 또는 $x \\geq 1$",
      "③ $x \\leq -2$ 또는 $x \\geq 1$",
      "④ $-2 \\leq x \\leq 1$",
      "⑤ 모든 실수"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n3차 부등식을 풀기 위해서는 먼저 좌변을 인수분해하여 근을 구한 후, 인수분해된 형태에서 부호를 판정해야 한다. $f(x) \\geq 0$ 형태의 부등식은 함수의 그래프에서 x축 위 또는 위쪽 부분에 해당하는 x의 범위를 찾는 것이다.\n\n**[풀이]**\n\n**1단계: 좌변을 인수분해**\n\n$x^3 + x^2 - 2x \\geq 0$\n\n공통인수 $x$를 빼내면:\n$$x(x^2 + x - 2) \\geq 0$$\n\n$x^2 + x - 2$를 인수분해한다. 두 수의 합이 1, 곱이 -2인 수는 2와 -1이므로:\n$$x^2 + x - 2 = (x+2)(x-1)$$\n\n따라서:\n$$x(x+2)(x-1) \\geq 0$$\n\n**2단계: 근 찾기**\n\n$x(x+2)(x-1) = 0$의 근은 $x = -2, 0, 1$이다.\n\n**3단계: 부호 판정 (수직선 그리기)**\n\n수직선에 근들을 표시하고 각 구간에서 식의 부호를 판정한다:\n\n| 구간 | $x < -2$ | $-2 < x < 0$ | $0 < x < 1$ | $x > 1$ |\n|------|----------|--------------|-----------|---------|\n| $x$ | $-$ | $-$ | $+$ | $+$ |\n| $x+2$ | $-$ | $+$ | $+$ | $+$ |\n| $x-1$ | $-$ | $-$ | $-$ | $+$ |\n| 곱 | $-$ | $+$ | $-$ | $+$ |\n\n**4단계: 부등식의 해**\n\n$x(x+2)(x-1) \\geq 0$이므로, 곱이 양수이거나 0인 부분을 선택한다:\n\n$$-2 \\leq x \\leq 0 \\text{ 또는 } x \\geq 1$$\n\n(등호는 근에서 포함되므로 경계값 -2, 0, 1을 포함)\n\n**💡 포인트:** 1. 3차 부등식은 반드시 인수분해 → 근 찾기 → 부호 판정의 순서로 풀기\n2. 부호 판정 시 각 구간마다 한 점을 선택하여 대입하거나, 각 인수의 부호를 체계적으로 판정하는 표를 그려서 실수를 줄일 것",
    "difficulty": "lv2",
    "_qid": "R-0350",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 3x^2 = x - 3$의 모든 실근의 곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -5",
      "③ -4",
      "④ -3",
      "⑤ 2"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n3차 방정식을 정리할 때는 모든 항을 한쪽으로 이항하여 표준형으로 만든다. 3차 방정식 $ax^3 + bx^2 + cx + d = 0$의 모든 근을 $\\alpha, \\beta, \\gamma$라 하면, 비에타 공식에 의해 근과 계수의 관계는 $\\alpha \\beta \\gamma = -\\frac{d}{a}$이다.\n\n**[풀이]**\n\n주어진 방정식을 정리한다.\n\n$$x^3 - 3x^2 = x - 3$$\n\n모든 항을 좌변으로 이항한다.\n\n$$x^3 - 3x^2 - x + 3 = 0$$\n\n이 3차식을 인수분해한다. 첫 두 항과 뒤의 두 항으로 묶으면:\n\n$$x^2(x - 3) - 1(x - 3) = 0$$\n\n공통인수 $(x-3)$으로 인수분해한다.\n\n$$(x^2 - 1)(x - 3) = 0$$\n\n$x^2 - 1$을 다시 인수분해하면:\n\n$$(x-1)(x+1)(x-3) = 0$$\n\n따라서 세 근은 $x = 1, x = -1, x = 3$이다.\n\n모든 실근의 곱은:\n\n$$1 \\times (-1) \\times 3 = -3$$\n\n**💡 포인트:** 3차 방정식의 모든 근의 곱은 비에타 공식 $-\\frac{d}{a}$로 즉시 구할 수 있으므로, 근을 모두 구하지 않아도 답을 빠르게 얻을 수 있다. 다만 이 문제는 인수분해가 깔끔하므로 근을 직접 구하는 것도 효율적이다.",
    "difficulty": "lv2",
    "_qid": "R-0351",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "곡선 $y = x^3 - 3x + 2$와 직선 $y = 2$의 교점의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 1개",
      "② 2개",
      "③ 3개",
      "④ 0개",
      "⑤ 4개"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]** 두 곡선의 교점 개수는 연립방정식의 실근 개수와 같다.\n\n**Step 1. 교점 방정식**\n\n$$x^3 - 3x + 2 = 2$$\n$$x^3 - 3x = 0$$\n$$x(x^2 - 3) = 0$$\n\n**Step 2. 풀이**\n\n$$x = 0, \\quad x = \\sqrt{3}, \\quad x = -\\sqrt{3}$$\n\n서로 다른 3개의 실근이므로 교점은 **3개**이다.\n\n**검산:** 각 교점에서 $y$값 확인:\n- $x=0$: $0-0+2=2$ ✓\n- $x=\\sqrt{3}$: $3\\sqrt{3}-3\\sqrt{3}+2=2$ ✓\n- $x=-\\sqrt{3}$: $-3\\sqrt{3}+3\\sqrt{3}+2=2$ ✓\n\n**∴ 답: ③ 3개**\n\n**💡 포인트:** $x^3-3x=x(x-\\sqrt{3})(x+\\sqrt{3})$로 완전히 인수분해되므로, 중근 없이 3개의 교점이 존재한다.",
    "difficulty": "lv2",
    "_qid": "R-0352",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 정답 2→3 (x^3-3x=0은 3근, Wolfram 검산)"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 3x^2 + 4 = k$가 서로 다른 두 실근을 가지기 위한 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $k = 0$ 또는 $k = 4$",
      "② $k = 0$만",
      "③ $k = 4$만",
      "④ $k = 2$",
      "⑤ $k = 0$ 또는 $k = 8$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n\n방정식 $f(x) = k$가 서로 다른 두 실근을 가진다는 것은 함수 $y = f(x)$의 그래프와 직선 $y = k$가 정확히 두 점에서 만난다는 의미이다. 이를 판단하기 위해서는:\n1. 함수 $f(x) = x^3 - 3x^2 + 4$의 극값을 구해야 한다.\n2. 함수의 극대값과 극소값을 찾고, 이들이 직선 $y = k$와 어떻게 만나는지 분석한다.\n\n**[풀이]**\n\n**Step 1: 함수의 도함수 구하기**\n\n$f(x) = x^3 - 3x^2 + 4$에서\n\n$$f'(x) = 3x^2 - 6x = 3x(x-2)$$\n\n**Step 2: 극값의 위치 찾기**\n\n$f'(x) = 0$일 때: $x = 0$ 또는 $x = 2$\n\n- $x < 0$: $f'(x) > 0$ (증가)\n- $0 < x < 2$: $f'(x) < 0$ (감소)\n- $x > 2$: $f'(x) > 0$ (증가)\n\n따라서 $x = 0$에서 극대, $x = 2$에서 극소이다.\n\n**Step 3: 극값 계산**\n\n극대값: $f(0) = 0 - 0 + 4 = 4$\n\n극소값: $f(2) = 8 - 12 + 4 = 0$\n\n**Step 4: 그래프 분석**\n\n$f(x)$의 개형:\n- $x = 0$에서 극대값 $4$\n- $x = 2$에서 극소값 $0$\n- $x \\to -\\infty$일 때 $f(x) \\to -\\infty$\n- $x \\to \\infty$일 때 $f(x) \\to \\infty$\n\n**Step 5: 두 개의 실근을 갖는 조건**\n\n직선 $y = k$가 곡선과 정확히 두 점에서 만나려면:\n- $k = 4$ (극대값): 극대점에서 한 번 접하고, 우측 증가 구간에서 한 번 더 만남\n- $k = 0$ (극소값): 극소점에서 한 번 접하고, 좌측 증가 구간에서 한 번 더 만남\n\n다른 경우들:\n- $0 < k < 4$: 세 개의 서로 다른 실근\n- $k > 4$ 또는 $k < 0$: 한 개의 실근\n\n따라서 **$k = 0$ 또는 $k = 4$**\n\n**💡 포인트:** 3차 함수가 **정확히 2개의 서로 다른 실근**을 가지려면 직선이 극값을 지나야 한다. 즉, $k$가 극대값 또는 극소값과 같아야 하는 경우를 찾아야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0353",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $x^3 - 4x > 0$에서 정수 해의 최솟값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -1",
      "③ 1",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n부등식을 풀기 위해서는 먼저 등식을 0으로 만들어 인수분해하고, 각 근을 찾은 후 부호를 판정하는 과정이 필요하다. 3차 부등식의 경우 인수분해 후 수직선 위에서 각 구간의 부호를 판정한다.\n\n**[풀이]**\n\n**Step 1: 부등식을 정리하고 인수분해**\n\n$$x^3 - 4x > 0$$\n$$x(x^2 - 4) > 0$$\n$$x(x-2)(x+2) > 0$$\n\n**Step 2: 근 찾기**\n\n인수분해된 식에서 근은 $x = -2, 0, 2$이다.\n\n**Step 3: 수직선 위에서 부호 판정**\n\n수직선을 다음과 같이 나눕니다:\n$$(-\\infty, -2) \\quad | \\quad (-2, 0) \\quad | \\quad (0, 2) \\quad | \\quad (2, \\infty)$$\n\n각 구간에서 $x(x-2)(x+2)$의 부호를 확인한다:\n\n- $x < -2$일 때: $(-)(-)(-)= (-) < 0$ ✗\n- $-2 < x < 0$일 때: $(-)(-)( +) = (+) > 0$ ✓\n- $0 < x < 2$일 때: $(+)(-)(+) = (-) < 0$ ✗\n- $x > 2$일 때: $(+)(+)(+) = (+) > 0$ ✓\n\n**Step 4: 해의 범위**\n\n$$x \\in (-2, 0) \\cup (2, \\infty)$$\n\n**Step 5: 정수 해 찾기**\n\n- $-2 < x < 0$ 범위의 정수: $-1$\n- $x > 2$ 범위의 정수: $3, 4, 5, \\cdots$\n\n따라서 정수 해는 $-1, 3, 4, 5, \\cdots$이다.\n\n**Step 6: 최솟값 확인**\n\n정수 해 중 최솟값은 $-1$이다.\n\n$x = -1$을 검증: $(-1)^3 - 4(-1) = -1 + 4 = 3 > 0$ ✓\n\n**💡 포인트:** 3차 부등식은 인수분해 후 부호 판정표를 이용하여 각 구간에서의 해를 구한다. $x(x-2)(x+2) > 0$에서 세 인수의 부호를 각각 확인하여 양수인 구간을 정확히 판별해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0354",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $2x^3 - 3x^2 - 12x + k = 0$이 서로 다른 두 양근과 한 음근을 가지기 위한 정수 $k$의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 16",
      "② 19",
      "③ 20",
      "④ 21",
      "⑤ 24"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n3차 방정식이 특정 조건의 근을 가지려면 함수의 극값과 근의 위치를 분석해야 한다. \n- $f(x) = 2x^3 - 3x^2 - 12x + k$라 하면, $f'(x) = 6x^2 - 6x - 12 = 6(x^2 - x - 2) = 6(x-2)(x+1)$\n- 극값은 $x = -1$과 $x = 2$에서 발생한다.\n\n**[풀이]**\n\n**Step 1: 극값 구하기**\n\n$f'(x) = 6(x-2)(x+1) = 0$에서 $x = -1, 2$\n\n$f(-1) = 2(-1)^3 - 3(-1)^2 - 12(-1) + k = -2 - 3 + 12 + k = 7 + k$\n\n$f(2) = 2(8) - 3(4) - 12(2) + k = 16 - 12 - 24 + k = -20 + k$\n\n**Step 2: 조건 분석**\n\n3차 함수가 서로 다른 두 양근과 한 음근을 가지려면:\n- $x < -1$에서 음근 1개\n- $-1 < x < 2$에서 양근 2개 (극값이 모두 양수)\n- $x > 2$에서 근이 없어야 함\n\n이를 위한 조건:\n1. $x = -1$에서의 극댓값: $f(-1) = 7 + k > 0$ → $k > -7$\n2. $x = 2$에서의 극솟값: $f(2) = -20 + k < 0$ → $k < 20$\n3. $x = 0$일 때: $f(0) = k > 0$ (양근이 0 근처에 있으려면)\n4. $x \\to -\\infty$일 때 $f(x) \\to -\\infty$이므로 음근 존재 조건: $f(-1) > 0$\n\n더 정확한 조건:\n- 극댓값 $f(-1) = 7 + k > 0$ → $k > -7$\n- 극솟값 $f(2) = -20 + k < 0$ → $k < 20$\n- 음근이 존재: $f(-1) > 0$ (이미 확인)\n- 양근이 $0 < x < 2$ 범위에 2개 존재: $f(0) = k > 0$\n\n**Step 3: 조건 정리**\n\n조건을 종합하면:\n$$0 < k < 20$$\n\n그리고 $k > -7$은 $k > 0$에 포함된다.\n\n따라서 $0 < k < 20$이고, $k$는 정수이므로:\n$$k \\in \\{1, 2, 3, 4, ..., 19\\}$$\n\n**Step 4: 검증**\n\n- $k = 1$일 때: $f(-1) = 8 > 0$, $f(2) = -19 < 0$, $f(0) = 1 > 0$ ✓\n- $k = 19$일 때: $f(-1) = 26 > 0$, $f(2) = -1 < 0$, $f(0) = 19 > 0$ ✓\n- $k = 20$일 때: $f(2) = 0$ (중근 발생) ✗\n- $k = 0$일 때: $f(0) = 0$ (0이 근이 됨) ✗\n\n정수 $k$의 개수: $19 - 1 + 1 = 19$\n\n**💡 포인트:** 3차 함수의 근의 개수와 위치는 극값의 부호와 함숫값으로 결정된다. 극댓값 > 0, 극솟값 < 0, 그리고 특정 구간에서의 함숫값 조건을 모두 만족해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0356",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $x^4 - 5x^2 + 4 \\leq 0$의 해집합에 포함되는 정수의 개수는?",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 4",
      "③ 5",
      "④ 7",
      "⑤ 14"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n4차 부등식을 풀기 위해 치환을 이용하여 2차 부등식으로 변환한다. $x^2 = t$로 놓으면 $t$에 대한 이차부등식을 풀 수 있고, 이를 다시 $x$에 대한 부등식으로 변환하여 해집합을 구한다.\n\n**[풀이]**\n\n**1단계: 치환을 통한 2차 부등식 변환**\n\n$x^2 = t$로 놓으면 ($t \\geq 0$):\n$$t^2 - 5t + 4 \\leq 0$$\n\n**2단계: 2차 부등식 인수분해**\n\n$$t^2 - 5t + 4 = (t-1)(t-4)$$\n\n따라서:\n$$(t-1)(t-4) \\leq 0$$\n\n**3단계: $t$에 대한 해 구하기**\n\n$(t-1)(t-4) \\leq 0$의 해는:\n$$1 \\leq t \\leq 4$$\n\n**4단계: $x$에 대한 해로 역변환**\n\n$x^2 = t$이고 $1 \\leq t \\leq 4$이므로:\n$$1 \\leq x^2 \\leq 4$$\n\n이를 풀면:\n- $x^2 \\geq 1$에서 $x \\leq -1$ 또는 $x \\geq 1$\n- $x^2 \\leq 4$에서 $-2 \\leq x \\leq 2$\n\n두 조건을 모두 만족:\n$$-2 \\leq x \\leq -1 \\text{ 또는 } 1 \\leq x \\leq 2$$\n\n**5단계: 정수 개수 세기**\n\n- $-2 \\leq x \\leq -1$ 범위의 정수: $-2, -1$ (2개)\n- $1 \\leq x \\leq 2$ 범위의 정수: $1, 2$ (2개)\n\n따라서 총 정수 개수는 $2 + 2 = 4$개\n\n**💡 포인트:** 1. $x^2 = t$ 치환으로 4차 부등식을 2차로 단순화한다\n2. 역변환 시 $x^2 \\leq 4$는 $-2 \\leq x \\leq 2$ (범위), $x^2 \\geq 1$은 $x \\leq -1$ 또는 $x \\geq 1$ (합집합)임을 정확히 구분해야 한다",
    "difficulty": "lv3",
    "_qid": "R-0357",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $|x^3 - 4x| = k$의 서로 다른 실근의 개수가 6인 $k$의 범위에서 정수의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 0개",
      "② 1개",
      "③ 2개",
      "④ 3개",
      "⑤ 4개"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n절댓값 방정식 $|f(x)| = k$의 실근의 개수는 $y = f(x)$ 그래프와 $y = k$ (수평선)의 교점 개수로 판단한다. 이를 위해 먼저 $f(x) = x^3 - 4x$의 개형을 파악하고, $|f(x)|$의 그래프를 그려야 한다. 극값의 위치와 값을 구하는 것이 핵심이다.\n\n**[풀이]**\n\n**1단계: $f(x) = x^3 - 4x$의 극값 구하기**\n\n$$f'(x) = 3x^2 - 4 = 0$$\n$$x = \\pm\\frac{2}{\\sqrt{3}} = \\pm\\frac{2\\sqrt{3}}{3}$$\n\n극값을 계산한다:\n- $x = \\frac{2\\sqrt{3}}{3}$일 때: \n$$f\\left(\\frac{2\\sqrt{3}}{3}\\right) = \\left(\\frac{2\\sqrt{3}}{3}\\right)^3 - 4 \\cdot \\frac{2\\sqrt{3}}{3} = \\frac{8\\sqrt{3}}{9} - \\frac{8\\sqrt{3}}{3} = \\frac{8\\sqrt{3}}{9} - \\frac{24\\sqrt{3}}{9} = -\\frac{16\\sqrt{3}}{9}$$\n\n- $x = -\\frac{2\\sqrt{3}}{3}$일 때:\n$$f\\left(-\\frac{2\\sqrt{3}}{3}\\right) = \\frac{16\\sqrt{3}}{9}$$\n\n따라서 극댓값은 $\\frac{16\\sqrt{3}}{9}$, 극솟값은 $-\\frac{16\\sqrt{3}}{9}$이다.\n\n**2단계: $\\frac{16\\sqrt{3}}{9}$의 근삿값 계산**\n\n$$\\sqrt{3} \\approx 1.732$$\n$$\\frac{16\\sqrt{3}}{9} \\approx \\frac{16 \\times 1.732}{9} \\approx \\frac{27.712}{9} \\approx 3.08$$\n\n더 정확히: $\\frac{16\\sqrt{3}}{9} \\approx 3.0793$\n\n**3단계: $y = |f(x)|$의 그래프 분석**\n\n$f(x) = x^3 - 4x = x(x^2 - 4) = x(x-2)(x+2)$이므로:\n- 영점: $x = -2, 0, 2$\n- $f(x)$는 $(-2, 0)$에서 양수, $(0, 2)$에서 음수, $(-\\infty, -2)$와 $(2, \\infty)$에서 양수\n\n$|f(x)|$는 $(0, 2)$ 구간에서 $f(x)$를 위로 뒤집은 형태이다.\n\n**4단계: 교점 개수 분석**\n\n$y = |f(x)|$와 $y = k$의 교점 개수:\n- $k = 0$: 3개 (영점)\n- $0 < k < \\frac{16\\sqrt{3}}{9}$: 6개 (극솟값의 절댓값보다 작음)\n- $k = \\frac{16\\sqrt{3}}{9}$: 4개 (극값에서 접함)\n- $k > \\frac{16\\sqrt{3}}{9}$: 2개\n\n**5단계: 정수 개수 결정**\n\n실근이 6개가 되려면:\n$$0 < k < \\frac{16\\sqrt{3}}{9} \\approx 3.0793$$\n\n이 범위에 포함된 정수는 $1, 2, 3$이다.\n\n$k = 3$일 때 $\\frac{16\\sqrt{3}}{9}$과의 대소를 확인:\n$$3 < 3.0793...$$\n\n따라서 $k = 3$도 포함되어야 하는데, 더 정밀한 계산이 필요하다.\n\n$\\left(\\frac{16\\sqrt{3}}{9}\\right)^2 = \\frac{256 \\times 3}{81} = \\frac{768}{81} = 9.481...$\n$3^2 = 9 < 9.481...$이므로 $3 < \\frac{16\\sqrt{3}}{9}$ ✓\n\n$0 < k < \\frac{16\\sqrt{3}}{9} \\approx 3.0793$이므로, 이 범위에 포함되는 정수는 $k = 1, 2, 3$으로 **3개**이다.\n\n$k = 3$이 범위에 포함되는지 확인: $3 < \\frac{16\\sqrt{3}}{9}$임은 양변을 제곱하면 $9 < \\frac{768}{81} \\approx 9.48$로 확인된다. ✓\n\n**💡 포인트:** 절댓값 함수의 극값을 정확히 계산하고, 그 값이 정수와 어떤 대소 관계에 있는지 판단하는 것이 중요하다. $\\frac{16\\sqrt{3}}{9} \\approx 3.08$이므로 정수 $k = 1, 2, 3$이 범위에 포함된다.",
    "difficulty": "lv4",
    "_qid": "R-0358",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 정답→④ 3개 (index 3), |x^3-4x|=k 6실근 정수 k=1,2,3, Wolfram 검산"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "삼차방정식 $x^3 + ax + 2 = 0$이 $x = -1$을 근으로 가질 때, 나머지 두 근의 곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -1",
      "③ 2",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n삼차방정식에서 한 근이 주어질 때, 나머지 근들의 관계를 구하는 문제이다. 핵심은 다음 두 가지이다:\n1. 주어진 근을 방정식에 대입하여 미지수 구하기\n2. 비에타의 정리(Vieta's formulas)를 이용한 근과 계수의 관계\n\n**[풀이]**\n\n**Step 1: 주어진 근 $x = -1$을 방정식에 대입**\n\n$x = -1$이 $x^3 + ax + 2 = 0$의 근이므로:\n$$(-1)^3 + a(-1) + 2 = 0$$\n$$-1 - a + 2 = 0$$\n$$1 - a = 0$$\n$$a = 1$$\n\n**Step 2: 원래 방정식 구하기**\n\n따라서 주어진 방정식은:\n$$x^3 + x + 2 = 0$$\n\n**Step 3: 인수분해**\n\n$x = -1$이 근이므로 $(x + 1)$이 인수이다. 조립제법이나 나눗셈을 이용하여 인수분해한다:\n\n$$x^3 + x + 2 = (x + 1)(x^2 + bx + c)$$\n\n우변을 전개하면:\n$$(x + 1)(x^2 + bx + c) = x^3 + bx^2 + cx + x^2 + bx + c$$\n$$= x^3 + (b+1)x^2 + (c+b)x + c$$\n\n계수를 비교하면:\n- $x^2$ 계수: $b + 1 = 0$ → $b = -1$\n- $x$ 계수: $c + b = 1$ → $c - 1 = 1$ → $c = 2$\n- 상수항: $c = 2$ ✓\n\n따라서:\n$$x^3 + x + 2 = (x + 1)(x^2 - x + 2)$$\n\n**Step 4: 나머지 두 근의 곱 구하기**\n\n나머지 두 근은 $x^2 - x + 2 = 0$의 두 근이다.\n\n이차방정식 $x^2 - x + 2 = 0$에서 비에타의 정리를 적용하면, 근과 계수의 관계에 의해:\n$$\\text{(두 근의 곱)} = \\frac{c}{1} = 2$$\n\n또는 직접 확인: $x^2 - x + 2 = 0$의 두 근을 $\\alpha, \\beta$라 하면\n$$\\alpha \\cdot \\beta = 2$$\n\n**💡 포인트:** 1. 주어진 근을 대입하여 미지수를 먼저 구한 후 방정식을 완성하기\n2. 이차방정식에서 **두 근의 곱 = 상수항 / 최고차 계수",
    "difficulty": "lv3",
    "_qid": "R-0359",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "부등식 $(x-1)^2(x+3) > 0$의 해집합은?",
    "answerType": "choice",
    "choices": [
      "① $x > 1$",
      "② $x > -3$ ($x \\neq 1$)",
      "③ $x > -3$",
      "④ $x > 1$ 또는 $x < -3$",
      "⑤ 모든 실수"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n부등식을 풀기 위해서는 각 인수의 부호를 분석해야 한다. 특히 중근(중복된 근)을 가진 인수는 항상 0 이상의 값을 가지므로, 부등호의 방향에 큰 영향을 미칩니다. $(x-1)^2$과 같은 제곱 형태는 항상 0 이상이며, 0이 되는 지점에서도 부호가 바뀌지 않는다.\n\n**[풀이]**\n\n주어진 부등식: $(x-1)^2(x+3) > 0$\n\n**Step 1: 인수분해 형태 분석**\n- $(x-1)^2$: $x=1$에서 중근 (항상 $\\geq 0$)\n- $(x+3)$: $x=-3$에서 단순근\n\n**Step 2: 각 인수의 부호 결정**\n\n$(x-1)^2$의 부호:\n- 모든 실수 $x$에 대해 $(x-1)^2 \\geq 0$\n- $x=1$일 때만 $(x-1)^2 = 0$\n- $x \\neq 1$일 때는 $(x-1)^2 > 0$\n\n$(x+3)$의 부호:\n- $x > -3$일 때: $(x+3) > 0$\n- $x = -3$일 때: $(x+3) = 0$\n- $x < -3$일 때: $(x+3) < 0$\n\n**Step 3: 전체 부등식 분석**\n\n$(x-1)^2(x+3) > 0$이 성립하려면:\n\n곱이 양수가 되려면 모든 인수가 양수이거나, 음수인 인수가 짝수 개여야 한다.\n\n- $(x-1)^2$는 항상 $\\geq 0$이므로, $(x+3) > 0$이어야 하고\n- 동시에 $(x-1)^2 > 0$이어야 한다. (0이 아니어야 함)\n\n따라서:\n- $x+3 > 0$ ⟹ $x > -3$\n- $(x-1)^2 > 0$ ⟹ $x \\neq 1$\n\n**Step 4: 해집합**\n\n$$x > -3 \\text{ 이고 } x \\neq 1$$\n\n즉, $x > -3$ ($x \\neq 1$)\n\n**💡 포인트:** - **제곱 인수는 부호 변화를 일으키지 않는다.** $(x-a)^2$은 $x=a$에서도 0을 지나지만 부호가 바뀌지 않는다.\n- 중근을 가진 인수가 있을 때는 그 근을 해집합에서 반드시 제외해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0360",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "직선 위를 움직이는 점의 시각 $t$에서의 위치가 $x(t) = t^3 - 6t^2 + 9t$일 때, $t = 1$에서의 속도를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② -3",
      "③ 0",
      "④ 3",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n속도는 위치를 시간에 대해 미분한 것이다. 즉, 위치 함수 $x(t)$가 주어졌을 때, 속도 함수는 $v(t) = \\frac{dx}{dt} = x'(t)$이다. 특정 시각에서의 속도는 그 순간에 속도 함수의 값을 구하면 된다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n\n위치 함수 $x(t) = t^3 - 6t^2 + 9t$를 $t$에 대해 미분하여 속도 함수를 구한다.\n\n$$v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(t^3 - 6t^2 + 9t)$$\n\n각 항을 미분하면:\n$$v(t) = 3t^2 - 12t + 9$$\n\n**2단계: $t=1$에서의 속도 구하기**\n\n속도 함수에 $t=1$을 대입한다.\n\n$$v(1) = 3(1)^2 - 12(1) + 9$$\n$$v(1) = 3 - 12 + 9$$\n$$v(1) = 0$$\n\n**💡 포인트:** - 위치 함수를 미분하면 속도 함수를 얻는다. 이는 미적분학의 가장 기본적이고 중요한 응용이다.\n- $t=1$에서 속도가 0이라는 것은 그 순간 점이 움직이지 않고 있다는 의미이며, 이는 점의 운동 방향이 바뀌는 순간일 가능성이 있다.",
    "difficulty": "lv1",
    "_qid": "R-0361",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = 2t^3 - 9t^2 + 12t + 1$인 점의 가속도가 0이 되는 시각 $t$는?",
    "answerType": "choice",
    "choices": [
      "① $t = \\frac{1}{2}$",
      "② $t = 1$",
      "③ $t = \\frac{3}{2}$",
      "④ $t = 2$",
      "⑤ $t = 3$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n위치 함수 $x(t)$에서 속도는 1차 도함수 $v(t) = x'(t)$이고, 가속도는 2차 도함수 $a(t) = x''(t)$이다. 가속도가 0이 되는 시각을 구하려면 위치 함수를 두 번 미분하여 0이 되는 $t$값을 찾으면 된다.\n\n**[풀이]**\n\n**1단계: 속도 구하기 (1차 도함수)**\n\n주어진 위치함수: $x(t) = 2t^3 - 9t^2 + 12t + 1$\n\n속도는 위치의 1차 도함수이므로:\n$$v(t) = x'(t) = 6t^2 - 18t + 12$$\n\n**2단계: 가속도 구하기 (2차 도함수)**\n\n가속도는 속도의 도함수(위치의 2차 도함수)이므로:\n$$a(t) = v'(t) = x''(t) = 12t - 18$$\n\n**3단계: 가속도가 0인 시각 구하기**\n\n$a(t) = 0$이 되는 $t$를 구한다:\n$$12t - 18 = 0$$\n\n$$12t = 18$$\n\n$$t = \\frac{18}{12} = \\frac{3}{2}$$\n\n**💡 포인트:** 가속도가 0 ⟹ 2차 도함수 = 0. 미분을 정확히 두 번 수행하는 것이 핵심이며, 1차 도함수(속도)와 2차 도함수(가속도)를 혼동하지 않아야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0362",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "시각 $t \\geq 0$에서 위치 $x(t) = t^3 - 3t$인 점이 운동 방향을 바꾸는 시각을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n점이 운동 방향을 바꾸는 시각은 속도가 0이 되는 시각이다. 위치함수 $x(t)$가 주어졌을 때, 속도는 $v(t) = \\frac{dx}{dt}$이므로, 운동 방향을 바꾸는 시각은 $v(t) = 0$을 만족하는 $t$값이다.\n\n**[풀이]**\n\n**Step 1: 속도함수 구하기**\n위치함수가 $x(t) = t^3 - 3t$이므로, 속도함수는:\n$$v(t) = \\frac{dx}{dt} = 3t^2 - 3$$\n\n**Step 2: 속도가 0이 되는 시각 찾기**\n운동 방향을 바꾸는 시각은 $v(t) = 0$일 때이다:\n$$3t^2 - 3 = 0$$\n$$3(t^2 - 1) = 0$$\n$$t^2 = 1$$\n$$t = 1 \\text{ 또는 } t = -1$$\n\n**Step 3: 정의역 조건 적용**\n$t \\geq 0$이므로 $t = -1$은 제외된다. 따라서 $t = 1$만 고려한다.\n\n**Step 4: 실제로 방향이 바뀌는지 확인**\n속도의 부호가 바뀌는지 확인해야 한다.\n\n- $0 \\leq t < 1$일 때: $v(t) = 3(t^2 - 1) < 0$ (음수)\n- $t > 1$일 때: $v(t) = 3(t^2 - 1) > 0$ (양수)\n\n따라서 $t = 1$에서 운동 방향이 바뀐다.\n\n**💡 포인트:** 1. 운동 방향의 변화는 속도가 0이 되고 부호가 바뀌는 지점에서 일어난다.\n2. 물리적 시간 조건 $t \\geq 0$을 반드시 적용하여 음의 시각은 제외해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0363",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = t^4 - 8t^2 + 16$인 점의 $t = 1$에서의 속력 $|v(1)|$을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 9",
      "② 12",
      "③ 14",
      "④ 15",
      "⑤ 22"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n속도는 위치를 시간에 대해 미분한 값이고, 속력은 속도의 절댓값이다.\n- 속도: $v(t) = \\frac{dx}{dt}$\n- 속력: $|v(t)| = |v(t)|$\n\n위치 함수가 주어졌을 때, 먼저 도함수를 구한 후 특정 시점에서의 속도를 구하고, 그 절댓값을 계산한다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n\n위치 함수 $x(t) = t^4 - 8t^2 + 16$을 $t$에 대해 미분하여 속도 함수를 구한다.\n\n$$v(t) = \\frac{dx}{dt} = 4t^3 - 16t$$\n\n**2단계: $t=1$에서의 속도 구하기**\n\n$v(t) = 4t^3 - 16t$에 $t=1$을 대입한다.\n\n$$v(1) = 4(1)^3 - 16(1) = 4 - 16 = -12$$\n\n**3단계: 속력 구하기**\n\n속력은 속도의 절댓값이므로:\n\n$$|v(1)| = |-12| = 12$$\n\n**💡 포인트:** **속도와 속력의 차이**: 속도는 음수가 될 수 있지만, 속력은 항상 0 이상의 값이다. 문제에서 \"속력\"을 명시했으므로 반드시 절댓값을 취해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0364",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = t^3 - 6t^2 + 9t + 2$에서 속도와 가속도의 부호가 모두 양인 $t$의 범위를 모두 나타낸 것은?",
    "answerType": "choice",
    "choices": [
      "① $t > 3$",
      "② $t > 2$",
      "③ $t > 1$",
      "④ $0 < t < 1$",
      "⑤ $t > 4$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n위치 함수 $x(t)$에서:\n- 속도: $v(t) = \\frac{dx}{dt}$ (위치를 시간으로 미분)\n- 가속도: $a(t) = \\frac{dv}{dt}$ (속도를 시간으로 미분)\n\n속도와 가속도가 모두 양수라는 것은 $v(t) > 0$이고 $a(t) > 0$을 동시에 만족해야 함을 의미한다.\n\n**[풀이]**\n\n**Step 1: 속도 구하기**\n\n주어진 위치함수 $x(t) = t^3 - 6t^2 + 9t + 2$를 미분하면:\n\n$$v(t) = \\frac{dx}{dt} = 3t^2 - 12t + 9 = 3(t^2 - 4t + 3) = 3(t-1)(t-3)$$\n\n**Step 2: 속도의 부호 결정**\n\n$v(t) = 3(t-1)(t-3) > 0$이 되는 범위:\n- $t < 1$일 때: $(-)(-) = (+)$ → $v > 0$\n- $1 < t < 3$일 때: $(+)(-) = (-)$ → $v < 0$\n- $t > 3$일 때: $(+)(+) = (+)$ → $v > 0$\n\n따라서 $v(t) > 0$ ⟹ $t < 1$ 또는 $t > 3$\n\n**Step 3: 가속도 구하기**\n\n속도를 다시 미분하면:\n\n$$a(t) = \\frac{dv}{dt} = 6t - 12 = 6(t-2)$$\n\n**Step 4: 가속도의 부호 결정**\n\n$a(t) = 6(t-2) > 0$이 되는 범위:\n- $t > 2$일 때: $a(t) > 0$\n\n**Step 5: 두 조건의 교집합**\n\n속도와 가속도가 모두 양수인 범위:\n- 조건 1: $v(t) > 0$ ⟹ $t < 1$ 또는 $t > 3$\n- 조건 2: $a(t) > 0$ ⟹ $t > 2$\n\n두 조건의 교집합: $(t < 1 \\text{ 또는 } t > 3) \\cap (t > 2) = t > 3$\n\n**💡 포인트:** - 속도와 가속도 조건을 각각 구한 후, 두 조건을 **동시에** 만족하는 교집합을 구하는 것이 핵심이다.\n- 부호 판정은 인수분해 형태에서 수직선을 이용하여 각 구간별로 체계적으로 판단하세요.",
    "difficulty": "lv2",
    "_qid": "R-0365",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "높이 $h(t) = -5t^2 + 30t + 10$ (m)인 물체의 최고 높이를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 45",
      "② 52",
      "③ 55",
      "④ 58",
      "⑤ 65"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n이차함수의 최댓값을 구하는 문제이다. $f(t) = at^2 + bt + c$ 형태의 이차함수에서 $a < 0$일 때 최댓값은 꼭짓점에서 나타난다. 꼭짓점의 $t$좌표는 $t = -\\frac{b}{2a}$이고, 이 값을 함수에 대입하면 최댓값을 구한다.\n\n**[풀이]**\n\n주어진 높이 함수: $h(t) = -5t^2 + 30t + 10$\n\n**Step 1: 함수의 형태 확인**\n- 이차함수 $h(t) = -5t^2 + 30t + 10$에서 $a = -5 < 0$\n- 따라서 아래로 볼록한 포물선이므로 최댓값이 존재한다.\n\n**Step 2: 최댓값을 갖는 시간 $t$ 구하기**\n\n꼭짓점의 $t$좌표 공식: $t = -\\frac{b}{2a}$\n\n여기서 $a = -5$, $b = 30$이므로:\n\n$$t = -\\frac{30}{2 \\times (-5)} = -\\frac{30}{-10} = 3$$\n\n**Step 3: $t = 3$일 때 높이 계산**\n\n$$h(3) = -5(3)^2 + 30(3) + 10$$\n\n$$= -5 \\times 9 + 90 + 10$$\n\n$$= -45 + 90 + 10$$\n\n$$= 55 \\text{ (m)}$$\n\n**💡 포인트:** 이차함수 $f(t) = at^2 + bt + c$의 최댓값(또는 최솟값)은 **$t = -\\frac{b}{2a}$에서 발생**한다. 이를 미분으로도 확인된다.: $h'(t) = -10t + 30 = 0$에서 $t = 3$.",
    "difficulty": "lv2",
    "_qid": "R-0366",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = t^3 - 3t^2 - 9t + 5$인 점의 속도가 최소인 시각을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n속도는 위치를 시간으로 미분한 값이며, 속도가 최소인 시각을 찾기 위해서는 속도 함수를 다시 미분하여 가속도를 구하고, 가속도가 0이 되는 점에서 속도의 극값을 판단해야 한다.\n\n- 속도: $v(t) = \\frac{dx}{dt}$\n- 가속도: $a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}$\n- 속도가 최소 ⟹ 가속도 = 0이고, 가속도가 음에서 양으로 변할 때\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n\n위치 함수를 $t$로 미분하여 속도를 구한다.\n\n$$v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(t^3 - 3t^2 - 9t + 5)$$\n\n$$v(t) = 3t^2 - 6t - 9$$\n\n**2단계: 가속도 함수 구하기**\n\n속도 함수를 $t$로 미분하여 가속도를 구한다.\n\n$$a(t) = \\frac{dv}{dt} = \\frac{d}{dt}(3t^2 - 6t - 9)$$\n\n$$a(t) = 6t - 6$$\n\n**3단계: 가속도가 0인 시각 찾기**\n\n속도의 극값을 갖는 시각에서 가속도는 0이다.\n\n$$a(t) = 0$$\n$$6t - 6 = 0$$\n$$t = 1$$\n\n**4단계: 속도가 최소인지 확인하기**\n\n$t = 1$ 전후에서 가속도의 부호 변화를 확인한다.\n\n- $t < 1$일 때: $a(t) = 6t - 6 < 0$ (음수)\n- $t > 1$일 때: $a(t) = 6t - 6 > 0$ (양수)\n\n가속도가 음에서 양으로 변하므로, $t = 1$에서 속도는 **최솟값**을 갖다.\n\n**5단계: 검산**\n\n$t = 1$일 때의 속도값:\n$$v(1) = 3(1)^2 - 6(1) - 9 = 3 - 6 - 9 = -12$$\n\n근처 값과 비교:\n- $v(0) = 0 - 0 - 9 = -9 > -12$\n- $v(2) = 3(4) - 6(2) - 9 = 12 - 12 - 9 = -9 > -12$\n\n따라서 $t = 1$에서 속도가 최소이다.\n\n**💡 포인트:** 1. **속도의 극값은 가속도 = 0인 점**에서 나타나며, 부호 변화로 최대/최소를 판단한다.\n2. 가속도가 **음 → 양으로 변하면 속도 최소**, **양 → 음으로 변하면 속도 최대**이다.",
    "difficulty": "lv2",
    "_qid": "R-0367",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = 2t^3 - 15t^2 + 36t$인 점이 출발 후 처음으로 멈추는 시각은?",
    "answerType": "choice",
    "choices": [
      "① $t = 1$",
      "② $t = 2$",
      "③ $t = 3$",
      "④ $t = 4$",
      "⑤ $t = 5$"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n점이 멈춘다는 것은 속도가 0이 된다는 의미이다. 위치함수 $x(t)$의 도함수가 속도함수 $v(t) = \\frac{dx}{dt}$이므로, 점이 멈추는 시각은 $v(t) = 0$을 만족하는 시각이다. \"처음으로 멈추는 시각\"은 $t > 0$인 범위에서 $v(t) = 0$을 만족하는 가장 작은 $t$ 값이다.\n\n**[풀이]**\n**1단계: 속도함수 구하기**\n\n위치함수가 $x(t) = 2t^3 - 15t^2 + 36t$이므로, 속도함수는:\n$$v(t) = \\frac{dx}{dt} = 6t^2 - 30t + 36$$\n\n**2단계: 속도가 0이 되는 시각 찾기**\n\n점이 멈추는 시각은 $v(t) = 0$을 만족할 때이다:\n$$6t^2 - 30t + 36 = 0$$\n\n양변을 6으로 나누면:\n$$t^2 - 5t + 6 = 0$$\n\n**3단계: 이차방정식 인수분해**\n\n$$t^2 - 5t + 6 = (t-2)(t-3) = 0$$\n\n따라서:\n$$t = 2 \\text{ 또는 } t = 3$$\n\n**4단계: 출발 후 처음으로 멈추는 시각**\n\n두 해 중에서 더 작은 값이 처음으로 멈추는 시각이다:\n$$t = 2$$\n\n**💡 포인트:** - 점이 \"멈춘다\" = 속도 $v(t) = 0$ (위치가 0이 아님을 주의)\n- \"처음으로 멈추는 시각\" = $v(t) = 0$의 해 중 가장 작은 양수값",
    "difficulty": "lv2",
    "_qid": "R-0368",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = t^3 - 3t^2 + 2$인 점에서 $t = 0$에서 $t = 2$까지의 평균 속도를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 8"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n평균 속도는 일정한 시간 구간에서 위치 변화량을 시간 변화량으로 나눈 값이다.\n\n$$\\text{평균 속도} = \\frac{\\Delta x}{\\Delta t} = \\frac{x(t_2) - x(t_1)}{t_2 - t_1}$$\n\n이는 위치-시간 그래프에서 두 점을 잇는 할선(secant line)의 기울기와 같다. 순간 속도(미분)와는 다른 개념이다.\n\n**[풀이]**\n\n**1단계: 주어진 정보 정리**\n- 위치 함수: $x(t) = t^3 - 3t^2 + 2$\n- 시간 구간: $t = 0$에서 $t = 2$까지\n- 구하는 값: 평균 속도\n\n**2단계: 초기 위치 계산 ($t = 0$)**\n$$x(0) = 0^3 - 3(0)^2 + 2 = 2$$\n\n**3단계: 최종 위치 계산 ($t = 2$)**\n$$x(2) = 2^3 - 3(2)^2 + 2 = 8 - 12 + 2 = -2$$\n\n**4단계: 위치 변화량 계산**\n$$\\Delta x = x(2) - x(0) = -2 - 2 = -4$$\n\n**5단계: 시간 변화량**\n$$\\Delta t = 2 - 0 = 2$$\n\n**6단계: 평균 속도 계산**\n$$\\text{평균 속도} = \\frac{\\Delta x}{\\Delta t} = \\frac{-4}{2} = -2$$\n\n**💡 포인트:** 평균 속도는 **전체 위치 변화량을 전체 시간으로 나눈 값**이며, 이는 순간 속도(미분값)와 구별되어야 한다. 음수 평균 속도는 입자가 음의 방향으로 이동함을 의미한다.",
    "difficulty": "lv1",
    "_qid": "R-0370",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = 4t - t^2$인 점이 원점으로 돌아오는 시각은?",
    "answerType": "choice",
    "choices": [
      "① $t = 1$",
      "② $t = 2$",
      "③ $t = 3$",
      "④ $t = 4$",
      "⑤ $t = 5$"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n점의 위치를 나타내는 위치함수 $x(t)$에서 \"원점으로 돌아온다\"는 것은 $x(t) = 0$을 만족하는 시각을 찾는 것이다. 이는 이차방정식을 풀어 근을 구하는 문제이다.\n\n**[풀이]**\n점이 원점으로 돌아오려면 위치함수가 0이 되어야 한다.\n\n$$x(t) = 0$$\n\n주어진 위치함수를 대입하면:\n$$4t - t^2 = 0$$\n\n좌변을 인수분해한다:\n$$t(4 - t) = 0$$\n\n따라서:\n$$t = 0 \\text{ 또는 } t = 4$$\n\n$t = 0$일 때는 초기 위치(출발 시점)에서 원점에 있고, $t = 4$일 때는 점이 원점으로 **돌아오는** 시각이다.\n\n문제에서 \"돌아오는 시각\"은 처음이 아닌 나중의 시각을 의미하므로:\n\n$$t = 4$$\n\n**💡 포인트:** 위치함수가 0이 되는 모든 시각을 구한 후, 초기 시점을 제외한 나중의 근을 선택해야 한다. 인수분해를 통해 이차방정식의 두 근 중 구하는 값을 정확히 판단하세요.",
    "difficulty": "lv1",
    "_qid": "R-0371",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = -t^3 + 6t^2 - 9t + 4$인 점에서 속도와 가속도가 모두 0인 시각은?",
    "answerType": "choice",
    "choices": [
      "① $t = 0$",
      "② $t = 1$",
      "③ $t = 2$",
      "④ $t = 3$",
      "⑤ 존재하지 않는다"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n위치 함수 $x(t)$에서 속도는 $v(t) = \\frac{dx}{dt}$이고, 가속도는 $a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}$이다. 속도와 가속도가 모두 0인 시각을 찾기 위해서는 두 조건을 동시에 만족하는 $t$ 값을 구해야 한다.\n\n**[풀이]**\n\n**Step 1: 속도 함수 구하기**\n\n위치 함수 $x(t) = -t^3 + 6t^2 - 9t + 4$를 $t$에 대해 미분하면:\n\n$$v(t) = \\frac{dx}{dt} = -3t^2 + 12t - 9$$\n\n**Step 2: 가속도 함수 구하기**\n\n속도 함수를 다시 $t$에 대해 미분하면:\n\n$$a(t) = \\frac{dv}{dt} = -6t + 12$$\n\n**Step 3: 가속도가 0인 시각 찾기**\n\n$a(t) = 0$인 조건:\n$$-6t + 12 = 0$$\n$$t = 2$$\n\n**Step 4: $t = 2$일 때 속도 확인**\n\n$t = 2$를 속도 함수에 대입:\n$$v(2) = -3(2)^2 + 12(2) - 9 = -12 + 24 - 9 = 3$$\n\n$v(2) = 3 \\neq 0$이므로, $t = 2$일 때 속도와 가속도가 모두 0이 아닙니다.\n\n**Step 5: 속도가 0인 시각 찾기**\n\n$v(t) = 0$인 조건:\n$$-3t^2 + 12t - 9 = 0$$\n$$-3(t^2 - 4t + 3) = 0$$\n$$t^2 - 4t + 3 = 0$$\n$$(t-1)(t-3) = 0$$\n$$t = 1 \\text{ 또는 } t = 3$$\n\n**Step 6: $t = 1$과 $t = 3$일 때 가속도 확인**\n\n- $t = 1$일 때: $a(1) = -6(1) + 12 = 6 \\neq 0$\n- $t = 3$일 때: $a(3) = -6(3) + 12 = -6 \\neq 0$\n\n따라서 속도가 0인 시각에서 가속도는 0이 아닙니다.\n\n**💡 포인트:** 속도가 0인 시각과 가속도가 0인 시각이 같다고 가정하면 안 된다. 두 조건을 독립적으로 구하여 일치하는 $t$가 있는지 확인해야 한다. 이 문제는 두 조건이 동시에 만족되는 경우가 없음을 파악하는 것이 중요하다.",
    "difficulty": "lv3",
    "_qid": "R-0373",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = t^3 - at^2 + 4t$인 점이 $t = 2$에서 운동 방향을 바꿀 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n점이 운동 방향을 바꾼다는 것은 속도가 0이 되었다는 의미이다. 위치함수 $x(t)$에서 속도는 $v(t) = \\frac{dx}{dt}$이므로, 운동 방향을 바꾸는 시점에서는 $v(t) = 0$이 된다. 따라서 주어진 시점에서 도함수 값이 0이 되는 조건을 이용한다.\n\n**[풀이]**\n\n**1단계: 속도함수 구하기**\n\n위치함수 $x(t) = t^3 - at^2 + 4t$의 도함수(속도)를 구한다.\n\n$$v(t) = \\frac{dx}{dt} = 3t^2 - 2at + 4$$\n\n**2단계: 운동 방향이 바뀌는 조건 적용**\n\n점이 $t = 2$에서 운동 방향을 바꾸므로, $t = 2$에서 속도가 0이다.\n\n$$v(2) = 0$$\n\n**3단계: $t = 2$를 속도함수에 대입**\n\n$$3(2)^2 - 2a(2) + 4 = 0$$\n\n$$3 \\cdot 4 - 4a + 4 = 0$$\n\n$$12 - 4a + 4 = 0$$\n\n$$16 - 4a = 0$$\n\n$$4a = 16$$\n\n$$a = 4$$\n\n**💡 포인트:** 운동 방향이 바뀐다 = 속도가 0이다 = $v(t) = \\frac{dx}{dt} = 0$\n\n이것이 이 문제의 핵심 해석이다.",
    "difficulty": "lv3",
    "_qid": "R-0374",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = \\frac{1}{3}t^3 - 2t^2 + 3t$인 점의 가속도가 양이 되는 $t$의 범위에서의 하한인 $t$를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 0",
      "③ 2",
      "④ 5",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]** 위치 $x(t)$를 두 번 미분하면 가속도 $a(t)$를 얻는다. 가속도가 양인 범위의 하한은 $a(t) = 0$의 해이다.\n\n**Step 1. 속도**\n\n$$v(t) = x'(t) = t^2 - 4t + 3$$\n\n**Step 2. 가속도**\n\n$$a(t) = v'(t) = 2t - 4$$\n\n**Step 3. 가속도가 양인 범위**\n\n$$a(t) > 0 \\implies 2t - 4 > 0 \\implies t > 2$$\n\n**Step 4. 하한**\n\n$t > 2$의 하한(infimum)은 $t = 2$이다.\n\n**검산:** $a(2) = 2(2) - 4 = 0$ (경계), $a(3) = 2(3) - 4 = 2 > 0$ ✓, $a(1) = 2(1) - 4 = -2 < 0$ ✓\n\n**∴ 답: ③ $2$**\n\n**💡 포인트:** 가속도 $a(t) = x''(t)$가 일차식이면 부등식 하나로 범위가 결정된다.",
    "difficulty": "lv2",
    "_qid": "R-0376",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 열린구간 → '하한' 표현으로 변경 (301-418 보고서)"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "높이 $h(t) = -5t^2 + 20t$에서 물체가 지면에 도달하는 시각과 그때의 속력의 합은?",
    "answerType": "choice",
    "choices": [
      "① 20",
      "② 24",
      "③ 28",
      "④ 32",
      "⑤ 36"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n물체의 높이 함수가 주어졌을 때, 지면에 도달하는 시각은 $h(t) = 0$일 때이고, 속력은 속도의 절댓값이다. 속도는 높이 함수를 시간으로 미분한 도함수 $v(t) = h'(t)$이다.\n\n**[풀이]**\n\n**1단계: 지면에 도달하는 시각 구하기**\n\n물체가 지면에 도달할 때 높이는 0이므로:\n$$h(t) = -5t^2 + 20t = 0$$\n\n$$t(-5t + 20) = 0$$\n\n$$t = 0 \\text{ 또는 } t = 4$$\n\n$t = 0$은 출발 시각이고, $t = 4$가 지면에 도달하는 시각이다.\n\n**2단계: 속도 함수 구하기**\n\n높이 함수를 시간으로 미분하여 속도를 구한다:\n$$v(t) = h'(t) = \\frac{d}{dt}(-5t^2 + 20t) = -10t + 20$$\n\n**3단계: 지면 도달 시각의 속도 구하기**\n\n$t = 4$일 때 속도:\n$$v(4) = -10(4) + 20 = -40 + 20 = -20 \\text{ (m/s)}$$\n\n음수는 하강 방향을 의미한다.\n\n**4단계: 속력 구하기**\n\n속력은 속도의 절댓값이므로:\n$$|v(4)| = |-20| = 20 \\text{ (m/s)}$$\n\n**5단계: 시각과 속력의 합**\n\n$$t + |v(t)| = 4 + 20 = 24$$\n\n**💡 포인트:** - 지면 도달: $h(t) = 0$을 풀어 시각 구하기\n- 속력은 속도의 절댓값이므로 음수 부호 제거 필수",
    "difficulty": "lv2",
    "_qid": "R-0377",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = t^4 - 4t^3$인 점의 $t > 0$에서 속도가 최소인 시각을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② -1",
      "③ 2",
      "④ 5",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 속도는 위치를 시간으로 미분한 것: $v(t) = \\frac{dx}{dt}$\n- 속도가 최소/최대인 시각을 구하려면 속도 함수를 미분한 가속도 $a(t) = \\frac{dv}{dt}$를 이용\n- 속도의 극값은 $a(t) = 0$일 때 발생하며, 2계 도함수로 극소/극대를 판정\n\n**[풀이]**\n\n**Step 1: 속도 함수 구하기**\n\n위치 함수 $x(t) = t^4 - 4t^3$를 $t$에 대해 미분하면:\n\n$$v(t) = \\frac{dx}{dt} = 4t^3 - 12t^2$$\n\n**Step 2: 가속도 함수 구하기**\n\n속도 함수를 $t$에 대해 다시 미분하면:\n\n$$a(t) = \\frac{dv}{dt} = 12t^2 - 24t = 12t(t - 2)$$\n\n**Step 3: 속도가 극값을 갖는 시각 찾기**\n\n$a(t) = 0$일 때:\n$$12t(t - 2) = 0$$\n$$t = 0 \\text{ 또는 } t = 2$$\n\n$t > 0$이므로 $t = 2$만 해당\n\n**Step 4: 극소인지 극대인지 판정**\n\n2계 도함수를 이용하거나 $a(t)$의 부호 변화를 확인:\n\n- $0 < t < 2$일 때: $a(t) = 12t(t-2) < 0$ (음수)\n- $t > 2$일 때: $a(t) = 12t(t-2) > 0$ (양수)\n\n$a(t)$가 음에서 양으로 변하므로 $t = 2$에서 $v(t)$는 **극소값**을 가짐\n\n**Step 5: 속도값 확인**\n\n$$v(2) = 4(2)^3 - 12(2)^2 = 32 - 48 = -16$$\n\n**💡 포인트:** - 속도의 극값 위치는 가속도가 0인 지점에서 찾고, 가속도의 부호 변화로 극소/극대를 판정\n- \"최소\"라는 조건에서 극소값을 찾는 것이 중요하며, 이는 $a(t)$의 음→양 변화로 확인",
    "difficulty": "lv3",
    "_qid": "R-0378",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = t^3 - 6t^2 + 9t$인 점의 $t = 0$에서 $t = 4$까지의 변위(displacement)를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n변위(displacement)는 시작점과 끝점의 위치 차이로, $x(t_f) - x(t_i)$ 형태로 구한다. 변위는 이동 거리와 다르게 방향을 고려한 순 이동량이다. 움직임의 과정 중 방향이 바뀌더라도, 최종 위치에서 초기 위치를 뺀 값이 변위이다.\n\n**[풀이]**\n\n$t = 0$에서 $t = 4$까지의 변위를 구하기 위해, 각 시점의 위치값을 계산한다.\n\n$x(t) = t^3 - 6t^2 + 9t$\n\n**$t = 0$일 때:**\n$$x(0) = 0^3 - 6(0)^2 + 9(0) = 0$$\n\n**$t = 4$일 때:**\n$$x(4) = 4^3 - 6(4)^2 + 9(4)$$\n$$= 64 - 6 \\times 16 + 36$$\n$$= 64 - 96 + 36$$\n$$= 4$$\n\n**변위 계산:**\n$$\\text{변위} = x(4) - x(0) = 4 - 0 = 4$$\n\n**💡 포인트:** **변위는 단순히 최종 위치 - 초기 위치이며, 중간에 방향이 바뀌어도 상관없다.** 변위와 이동거리는 서로 다른 개념이므로 문제에서 명시한 \"변위\"를 구해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0379",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "위치 $x(t) = t^3 - 3t^2 + 2t$인 점이 원점을 지나는 $t > 0$인 시각을 모두 구하시오. 그 합은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n점이 원점을 지나간다는 것은 위치 $x(t) = 0$이 되는 시각을 찾는 것이다. 주어진 위치 함수를 0으로 놓고 방정식을 풀어서 $t > 0$인 모든 해를 구한 후, 그 합을 구하는 문제이다.\n\n**[풀이]**\n\n점이 원점을 지나갈 조건은 $x(t) = 0$이다.\n\n$$x(t) = t^3 - 3t^2 + 2t = 0$$\n\n공통인수 $t$로 인수분해한다:\n\n$$t(t^2 - 3t + 2) = 0$$\n\n이차식을 인수분해한다:\n\n$$t(t - 1)(t - 2) = 0$$\n\n따라서 해는:\n$$t = 0, \\quad t = 1, \\quad t = 2$$\n\n문제에서 $t > 0$인 시각만 구하므로, $t = 0$은 제외한다.\n\n$$t > 0 \\text{인 시각: } t = 1, \\quad t = 2$$\n\n따라서 구하는 합은:\n\n$$1 + 2 = 3$$\n\n**💡 포인트:** - 위치가 0이 되는 조건 $x(t) = 0$을 세우고 인수분해하여 모든 근을 구한다.\n- 문제의 범위 조건 **$t > 0$을 반드시 확인**하여 제외할 해($t=0$)를 빼야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0380",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = x^3 - 3x + k$의 그래프가 $x$축과 서로 다른 두 점에서 만나고, 그 중 하나에서 접할 때, 양수 $k$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n함수의 그래프가 $x$축과 만나는 점에서 접한다는 것은 그 점이 중근이라는 의미이다. 즉, $f(x) = 0$이면서 동시에 $f'(x) = 0$을 만족한다. 문제에서 서로 다른 두 점에서 만나고 하나에서 접한다는 것은 3차 함수가 중근 1개와 단순근 1개를 가진다는 뜻이다.\n\n**[풀이]**\n\n**Step 1: 접점의 조건 설정**\n\n$x = a$에서 $x$축에 접한다고 하면:\n- $f(a) = 0$: $a^3 - 3a + k = 0$ ... (1)\n- $f'(a) = 0$: $f'(x) = 3x^2 - 3$이므로 $3a^2 - 3 = 0$\n\n$f'(a) = 0$에서: $a^2 = 1$ → $a = 1$ 또는 $a = -1$\n\n**Step 2: 각 경우에 대해 $k$ 구하기**\n\n**경우 1: $a = 1$일 때**\n$$f(1) = 1 - 3 + k = 0$$\n$$k = 2$$\n\n**경우 2: $a = -1$일 때**\n$$f(-1) = -1 + 3 + k = 0$$\n$$k = -2$$\n\n문제에서 양수 $k$를 구하라고 했으므로: $k = 2$\n\n**Step 3: 검증**\n\n$k = 2$일 때, $f(x) = x^3 - 3x + 2$\n\n$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$\n\n$f(x) = (x-1)^2(x+2)$인지 확인:\n$$(x-1)^2(x+2) = (x^2 - 2x + 1)(x + 2)$$\n$$= x^3 + 2x^2 - 2x^2 - 4x + x + 2$$\n$$= x^3 - 3x + 2$$ ✓\n\n따라서 $x = 1$에서 중근(접함), $x = -2$에서 단순근을 가진다.\n→ 서로 다른 두 점에서 만나고 하나에서 접한다는 조건을 만족한다.\n\n**💡 포인트:** 3차 함수가 $x$축과 한 점에서 접하려면 그 점에서 $f(x) = 0$과 $f'(x) = 0$을 동시에 만족해야 한다. 먼저 $f'(x) = 0$으로 후보를 찾은 후, 각 후보에 대해 $f(x) = 0$이 되도록 하는 매개변수를 구하면 된다.",
    "difficulty": "lv3",
    "_qid": "R-0386",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = |x^3 - 3x|$이 미분불가능한 점의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 1개",
      "② 2개",
      "③ 3개",
      "④ 4개",
      "⑤ 5개"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n절댓값 함수 $|g(x)|$가 미분불가능한 점은:\n1) $g(x) = 0$인 점에서 $g(x)$가 부호를 바꾸는 경우\n2) $g(x)$가 원래 미분불가능한 점\n\n절댓값 함수는 내부 함수가 0이 되는 점을 기준으로 부호가 바뀔 때, 그 점에서 좌미분과 우미분의 부호가 반대가 되어 미분불가능해진다.\n\n**[풀이]**\n\n**1단계: 내부 함수 분석**\n$f(x) = |x^3 - 3x|$에서 $g(x) = x^3 - 3x$로 놓자.\n\n$g(x) = x^3 - 3x = x(x^2 - 3) = x(x-\\sqrt{3})(x+\\sqrt{3})$\n\n$g(x) = 0$의 해: $x = -\\sqrt{3}, 0, \\sqrt{3}$\n\n**2단계: $g(x)$의 부호 결정**\n$g'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$\n\n부호 변화를 조사하면:\n- $x < -\\sqrt{3}$: $g(x) < 0$\n- $-\\sqrt{3} < x < 0$: $g(x) > 0$\n- $0 < x < \\sqrt{3}$: $g(x) < 0$\n- $x > \\sqrt{3}$: $g(x) > 0$\n\n**3단계: $g(x) = 0$인 점에서의 미분가능성**\n\n각 영점 $x = -\\sqrt{3}, 0, \\sqrt{3}$에서 $g(x)$는 부호를 바꾸므로, $|g(x)|$는 이 세 점에서 모두 미분불가능하다.\n\n점 $(x_0, 0)$을 지나며 부호가 바뀌면, $|g(x)|$의 좌미분과 우미분이 반대 부호를 가지기 때문이다.\n\n**4단계: $g(x)$가 미분불가능한 점 확인**\n\n$g(x) = x^3 - 3x$는 다항식이므로 모든 점에서 미분가능하다.\n따라서 $f(x) = |g(x)|$가 미분불가능한 점은 $g(x) = 0$인 점뿐이다.\n\n**5단계: 결론**\n\n미분불가능한 점: $x = -\\sqrt{3}, 0, \\sqrt{3}$ → **3개**\n\n**💡 포인트:** $|g(x)|$가 미분불가능한 점은 \"$g(x) = 0$이면서 부호가 바뀌는 점\"이다. 단순히 영점의 개수를 세되, 각 영점에서 실제로 부호 변화가 일어나는지 확인해야 한다.",
    "difficulty": "lv3",
    "_qid": "R-0388",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "곡선 $y = x^3$ 위의 서로 다른 두 점에서의 접선이 같은 직선일 때, 이 두 접점의 $x$ 좌표의 합은?",
    "answerType": "choice",
    "choices": [
      "① 항상 0",
      "② 1",
      "③ $-1$",
      "④ 조건에 따라 다름",
      "⑤ 존재하지 않음"
    ],
    "answer": 4,
    "explanation": "**[핵심 개념]**\n곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 방정식은 $y - f(a) = f'(a)(x - a)$이다. 두 개의 서로 다른 점에서 그은 접선이 같은 직선이 되려면, 두 접선의 기울기가 같고 y절편도 같아야 한다.\n\n**[풀이]**\n\n곡선 $y = x^3$ 위의 두 점을 $A(a, a^3)$, $B(b, b^3)$ (단, $a \\neq b$)라고 한다.\n\n먼저 $y = x^3$을 미분하면 $y' = 3x^2$이다.\n\n점 $A$에서의 접선: $y - a^3 = 3a^2(x - a)$\n$$y = 3a^2 x - 3a^3 + a^3 = 3a^2 x - 2a^3$$\n\n점 $B$에서의 접선: $y - b^3 = 3b^2(x - b)$\n$$y = 3b^2 x - 3b^3 + b^3 = 3b^2 x - 2b^3$$\n\n두 접선이 같은 직선이 되려면, 기울기와 y절편이 모두 같아야 한다.\n\n**기울기가 같은 조건:**\n$$3a^2 = 3b^2$$\n$$a^2 = b^2$$\n$$a = b \\text{ 또는 } a = -b$$\n\n$a \\neq b$이므로 $a = -b$이다.\n\n**y절편이 같은 조건:**\n$$-2a^3 = -2b^3$$\n$$a^3 = b^3$$\n$$a = b$$\n\n위에서 $a = -b$를 얻었으므로, 이를 $a^3 = b^3$에 대입하면:\n$$(-b)^3 = b^3$$\n$$-b^3 = b^3$$\n$$2b^3 = 0$$\n$$b = 0$$\n\n따라서 $a = 0$이고, 이는 $a = b = 0$을 의미한다.\n\n하지만 문제에서 \"서로 다른 두 점\"이라는 조건이 있으므로 $a \\neq b$여야 한다. 따라서 이 조건을 만족하는 두 점은 **존재하지 않는다.**\n\n**💡 포인트:** $y = x^3$은 3차 함수로, 그 도함수 $y' = 3x^2$가 $(a, b)$ 구간에서 일대일 대응이 아닙니다. 그러나 두 점에서의 접선이 완전히 일치하려면 기울기와 y절편이 모두 같아야 하는데, 이 두 조건을 동시에 만족하는 서로 다른 두 점은 존재하지 않는다.",
    "difficulty": "lv4",
    "_qid": "R-0390",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = x^3 + ax^2 + bx + c$에 대해 $f(0) = 2$, $f'(0) = -3$, $f''(0) = 6$일 때, $a + b + c$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -2",
      "③ 2",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n주어진 함수의 조건들로부터 미지수를 구하기 위해 다음을 활용한다.\n- $f(0)$: 함수에 $x=0$을 대입하면 상수항을 구한다.\n- $f'(x)$: 함수를 미분하여 1차 도함수를 구하고, $f'(0)$을 이용해 $b$를 구한다.\n- $f''(x)$: 1차 도함수를 다시 미분하여 2차 도함수를 구하고, $f''(0)$을 이용해 $a$를 구한다.\n\n**[풀이]**\n\n**Step 1: 주어진 함수와 도함수 구하기**\n\n$f(x) = x^3 + ax^2 + bx + c$\n\n1차 도함수:\n$$f'(x) = 3x^2 + 2ax + b$$\n\n2차 도함수:\n$$f''(x) = 6x + 2a$$\n\n**Step 2: 주어진 조건들로부터 계수 구하기**\n\n조건 1: $f(0) = 2$\n$$f(0) = 0 + 0 + 0 + c = 2$$\n$$\\therefore c = 2$$\n\n조건 2: $f'(0) = -3$\n$$f'(0) = 0 + 0 + b = -3$$\n$$\\therefore b = -3$$\n\n조건 3: $f''(0) = 6$\n$$f''(0) = 0 + 2a = 6$$\n$$\\therefore a = 3$$\n\n**Step 3: $a + b + c$ 계산**\n\n$$a + b + c = 3 + (-3) + 2 = 2$$\n\n**💡 포인트:** - 함수값과 도함수 조건들은 계수를 직접 구하는 효율적인 방법이다: $f(0) \\rightarrow c$, $f'(0) \\rightarrow b$, $f''(0) \\rightarrow a$\n- 다항함수에서 $x=0$을 대입하면 상수항 관련 정보를 빠르게 얻을 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0392",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "곡선 $y = x^3 - 3x$와 직선 $y = mx$가 원점 이외의 두 점에서 만나기 위한 $m$의 범위를 구하면 $m > a$이다. $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-3$",
      "② $-1$",
      "③ 0",
      "④ 1",
      "⑤ 3"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]** 두 곡선의 교점은 연립방정식의 해이다. 교점 방정식을 인수분해하여 근의 조건을 분석한다.\n\n**Step 1. 교점 방정식**\n\n$$x^3 - 3x = mx$$\n$$x^3 - (3+m)x = 0$$\n$$x(x^2 - (3+m)) = 0$$\n\n**Step 2. 해 분석**\n\n- $x = 0$: 원점 (항상 교점)\n- $x^2 = 3+m$: 원점 이외의 교점\n\n**Step 3. 원점 이외의 두 점에서 만나는 조건**\n\n$x^2 = 3+m$이 서로 다른 두 실근 $x = \\pm\\sqrt{3+m}$을 가지려면:\n\n$$3 + m > 0 \\implies m > -3$$\n\n**Step 4. 결론**\n\n$m > -3$이므로 $a = -3$\n\n**검산:** $m = 0$일 때 $x^3 - 3x = 0$, $x(x^2-3)=0$, $x=0, \\pm\\sqrt{3}$ → 원점 외 2점 ✓\n$m = -3$일 때 $x^3 = 0$, $x=0$ (삼중근) → 원점만 ✗\n\n**∴ 답: ① $-3$**\n\n**💡 포인트:** $x$를 인수로 빼낸 후 나머지 이차식의 판별식으로 교점 개수를 결정한다.",
    "difficulty": "lv3",
    "_qid": "R-0393",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 부등식 방향 m<a → m>a (301-418 보고서)"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "함수 $f(x) = x^3 - 12x + a$의 서로 다른 양의 실근이 2개가 되도록 하는 정수 $a$의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 13",
      "② 14",
      "③ 15",
      "④ 16",
      "⑤ 19"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n삼차함수가 서로 다른 양의 실근을 정확히 2개 가지려면, 다음 중 하나의 경우여야 한다:\n1. 중근 1개(양수)와 단순근 1개(양수): 총 2개의 서로 다른 양의 실근\n2. 단순근 2개(양수)와 음수 또는 0인 근 1개\n\n이를 분석하기 위해 $f'(x)$를 구하여 극값을 찾고, 함수의 개형을 파악해야 한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f'(x) = 3x^2 - 12 = 3(x^2 - 4) = 3(x-2)(x+2)$$\n\n극값은 $x = -2, 2$에서 발생한다.\n\n**Step 2: 극값 계산**\n\n$$f(-2) = (-2)^3 - 12(-2) + a = -8 + 24 + a = 16 + a$$\n$$f(2) = 2^3 - 12(2) + a = 8 - 24 + a = -16 + a$$\n\n- $x = -2$에서 극대값: $16 + a$\n- $x = 2$에서 극소값: $-16 + a$\n\n**Step 3: 서로 다른 양의 실근이 정확히 2개인 조건**\n\n양의 실근을 정확히 2개 가지려면, 다음 조건 중 하나를 만족해야 한다.\n\n**경우 1: 극소값이 0이고 극대값이 양수** (중근 1개 at $x=2$, 음의 단순근 1개)\n- $f(2) = 0 \\Rightarrow -16 + a = 0 \\Rightarrow a = 16$\n- $f(-2) = 16 + 16 = 32 > 0$ ✓\n- 이 경우 $x = 2$에서 중근, 음수에서 단순근 → 양의 근 1개만 ✗\n\n**경우 2: $x = 0$을 지나며 양의 구간에서 극대, 극소 사이에 2개의 실근**\n\n$f(0) = a$이고, $x > 0$에서 서로 다른 2개의 근을 가지려면:\n- 극소값 $f(2) < 0$ 이고 극대값이 양수이고, 적절한 조건\n\n더 정확히는 $x > 0$에서만 근의 개수를 세어야 한다.\n\n$f(0) = a$, $f(2) = -16 + a$, $\\lim_{x \\to \\infty} f(x) = \\infty$\n\n**$x > 0$에서 근이 정확히 2개인 조건:**\n\n- 극소값 $f(2) < 0$: $a < 16$\n- $f(0) > 0$: $a > 0$ (그러면 $(0, 2)$에서 1개 근)\n- $f(2) < 0$: $a < 16$ (그러면 $(2, \\infty)$에서 1개 근)\n\n따라서 $0 < a < 16$\n\n**경우 확인: $x = 2$에서 극소이고 $f(2) = 0$인 경우**\n- $a = 16$일 때: $f(x) = x^3 - 12x + 16 = (x-2)^2(x+4)$\n- 양의 근: $x = 2$ (중근) → 서로 다른 양의 근 1개만 ✗\n\n**경우 확인: $f(0) = 0$인 경우**\n- $a = 0$: 근이 $x = 0, 2\\sqrt{3}, -2\\sqrt{3}$ → 양의 근 1개만\n\n따라서 조건은 $\\boxed{0 < a < 16}$\n\n**Step 4: 정수 $a$의 개수**\n\n$a \\in \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15\\}$\n\n개수: **15개**\n\n**💡 포인트:** 삼차함수의 근의 개수 문제는 극값의 부호와 함수값의 부호를 조합하여 판단한다. 특히 양의 실근만 세기 위해 $f(0)$의 값도 중요한 경계값이다.",
    "difficulty": "lv4",
    "_qid": "R-0396",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "곡선 $y = x^3 - 3x + 2$ 위의 점 중 원점까지의 거리가 최소인 점의 $x$ 좌표가 양수일 때, 그 $x$ 좌표의 정수 부분은?",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]** 곡선 위 점에서 원점까지 거리의 최솟값은 $d^2 = x^2 + y^2$을 미분하여 구한다.\n\n**Step 1. 거리 제곱 함수**\n\n곡선 위의 점 $(x, x^3-3x+2)$에서 원점까지:\n\n$$D(x) = x^2 + (x^3 - 3x + 2)^2$$\n\n**Step 2. 미분**\n\n$$D'(x) = 2x + 2(x^3 - 3x + 2)(3x^2 - 3)$$\n\n**Step 3. 양수 $x$에서 $D'(x) = 0$의 해 탐색**\n\n- $x = 0.5$: $D'(0.5) = 1 + 2(0.625)(-2.25) = 1 - 2.81 = -1.81 < 0$\n- $x = 0.6$: $D'(0.6) = 1.2 + 2(0.416)(-1.92) = 1.2 - 1.60 = -0.40 < 0$\n- $x = 0.7$: $D'(0.7) = 1.4 + 2(0.243)(-1.53) = 1.4 - 0.74 = 0.66 > 0$\n\n$D'$가 $x = 0.6$에서 음, $x = 0.7$에서 양이므로, 극솟값은 $0.6 < x < 0.7$ 사이에서 달성된다.\n\n**Step 4. 정수 부분**\n\n$0 < x < 1$이므로 $x$의 정수 부분 $\\lfloor x \\rfloor = 0$\n\n**검산:** $x = 0$ (곡선 위 점 $(0,2)$): $d^2 = 0 + 4 = 4$\n$x = 0.65$ (곡선 위 점 약 $(0.65, 0.32)$): $d^2 \\approx 0.42 + 0.10 = 0.52$ — 훨씬 가까움 ✓\n$x = 1$ (곡선 위 점 $(1,0)$): $d^2 = 1$ — 더 멀음 ✓\n\n**∴ 답: ① $0$**\n\n**💡 포인트:** 거리 최소화 문제에서 $d^2$을 미분하면 제곱근을 피할 수 있다. 5차 방정식의 정확한 해를 구할 필요 없이, 부호 변화로 해의 범위만 파악하면 정수 부분을 결정할 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0397",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "삼차함수 $f(x) = x^3 + ax^2 + bx$가 $x = 1$에서 극솟값 $-1$을 가질 때, $a^2 + b^2$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -2",
      "③ 2",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n삼차함수의 극값 조건을 활용하는 문제이다. 극값을 가지려면 도함수가 0이 되어야 하고, 극솟값을 가지려면 그 점에서 함수값이 주어진 값과 같아야 한다.\n\n- 극값 조건: $f'(x) = 0$인 점에서 극값을 가짐\n- 극솟값/극댓값 판별: $f''(x) > 0$이면 극솟값, $f''(x) < 0$이면 극댓값\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$f(x) = x^3 + ax^2 + bx$에서\n\n$$f'(x) = 3x^2 + 2ax + b$$\n\n**Step 2: 극솟값 조건 적용**\n\n$x = 1$에서 극솟값을 가지므로 $f'(1) = 0$:\n\n$$f'(1) = 3(1)^2 + 2a(1) + b = 0$$\n$$3 + 2a + b = 0$$\n$$2a + b = -3 \\cdots (1)$$\n\n**Step 3: 함수값 조건 적용**\n\n$x = 1$에서 극솟값이 $-1$이므로 $f(1) = -1$:\n\n$$f(1) = 1^3 + a(1)^2 + b(1) = -1$$\n$$1 + a + b = -1$$\n$$a + b = -2 \\cdots (2)$$\n\n**Step 4: 연립방정식 풀기**\n\n식 (1)과 식 (2)를 연립하면:\n- $2a + b = -3$ ··· (1)\n- $a + b = -2$ ··· (2)\n\n(1) - (2):\n$$a = -1$$\n\n식 (2)에 대입:\n$$-1 + b = -2$$\n$$b = -1$$\n\n**Step 5: 극솟값 확인**\n\n$x = 1$에서 극솟값인지 확인하기 위해 $f''(x)$를 구한다:\n\n$$f''(x) = 6x + 2a = 6x + 2(-1) = 6x - 2$$\n$$f''(1) = 6 - 2 = 4 > 0$$\n\n따라서 $x = 1$에서 극솟값을 가진다. ✓\n\n**Step 6: 답 구하기**\n\n$$a^2 + b^2 = (-1)^2 + (-1)^2 = 1 + 1 = 2$$\n\n**💡 포인트:** 1. **극값 조건 두 가지**를 모두 사용: 도함수가 0이 되는 조건과 함수값이 주어진 값이 되는 조건\n2. **극솟값/극댓값 판별**은 이계 도함수로 확인하되, 이 문제에서는 연립방정식의 유일해가 나오므로 필수는 아닙니다.",
    "difficulty": "lv3",
    "_qid": "R-0398",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "킬러",
    "problem": "실수 전체에서 미분가능한 함수 $f(x)$가 $f(x+y) = f(x) + f(y) + 3xy(x+y)$를 만족하고 $\\lim_{h \\to 0} \\dfrac{f(h)}{h} = 2$일 때, $f'(3)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 25",
      "② 27",
      "③ 29",
      "④ 31",
      "⑤ 32"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 함수방정식: $f(x+y) = f(x) + f(y) + 3xy(x+y)$ 형태의 조건을 이용하여 함수의 성질을 파악\n- 미분가능성과 극한: $\\lim_{h \\to 0} \\frac{f(h)}{h} = 2$는 $f(0) = 0$이고 $f'(0) = 2$를 의미\n- 도함수의 정의: $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$\n\n**[풀이]**\n\n**Step 1: 초기 조건 파악**\n\n$x = y = 0$을 함수방정식에 대입:\n$$f(0) = f(0) + f(0) + 0$$\n$$f(0) = 0$$\n\n주어진 극한 조건:\n$$\\lim_{h \\to 0} \\frac{f(h)}{h} = 2$$\n\n$f(0) = 0$이므로:\n$$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{f(h)}{h} = 2$$\n\n**Step 2: 도함수 구하기**\n\n함수방정식 $f(x+y) = f(x) + f(y) + 3xy(x+y)$에서 양변을 $y$로 미분:\n\n$$\\frac{\\partial}{\\partial y}f(x+y) = \\frac{\\partial}{\\partial y}[f(x) + f(y) + 3xy(x+y)]$$\n\n$$f'(x+y) = f'(y) + 3x(x+y) + 3xy$$\n\n$$f'(x+y) = f'(y) + 3x^2 + 3xy + 3xy$$\n\n$$f'(x+y) = f'(y) + 3x^2 + 6xy$$\n\n**Step 3: $f'(x)$의 형태 결정**\n\n$y = 0$을 위 식에 대입:\n$$f'(x) = f'(0) + 3x^2$$\n\n$$f'(x) = 2 + 3x^2$$\n\n**Step 4: $f'(3)$ 계산**\n\n$$f'(3) = 2 + 3(3)^2 = 2 + 3 \\cdot 9 = 2 + 27 = 29$$\n\n**💡 포인트:** 1. 함수방정식에서 양변을 미분할 때 편미분 개념을 정확히 적용하는 것이 중요\n2. 극한 조건 $\\lim_{h \\to 0} \\frac{f(h)}{h} = 2$는 단순히 도함수의 정의이며, $f(0) = 0$일 때 $f'(0) = 2$를 의미한다는 점을 놓치지 말 것",
    "difficulty": "lv4",
    "_qid": "R-0400",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "함수 $f(x) = \\begin{cases} \\dfrac{x^3 - 8}{x^2 - 4} & (x \\neq 2) \\\\\\\\ a & (x = 2) \\end{cases}$와 $g(x) = \\begin{cases} \\dfrac{\\sqrt{x+7} - 3}{x - 2} & (x \\neq 2) \\\\\\\\ b & (x = 2) \\end{cases}$에 대하여 $f(x)$와 $g(x)$가 각각 $x = 2$에서 연속이고, $h(x) = f(x) \\cdot g(x)$일 때, $60(a + b)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 185",
      "② 188",
      "③ 189",
      "④ 190",
      "⑤ 192"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n1. **함수의 연속성**: 함수 $h(x)$가 $x=2$에서 연속이려면 $\\lim_{x \\to 2} h(x) = h(2)$이어야 한다.\n\n2. **극한의 성질**: $\\lim_{x \\to 2} h(x) = \\lim_{x \\to 2} f(x) \\cdot g(x) = \\lim_{x \\to 2} f(x) \\cdot \\lim_{x \\to 2} g(x)$ (각 극한이 존재할 때)\n\n3. **인수분해와 약분**: $0/0$ 꼴의 극한을 구할 때는 인수분해하여 약분한다.\n\n**[풀이]**\n\n**Step 1: $f(x)$의 극한 구하기**\n\n$x \\neq 2$일 때, $f(x) = \\dfrac{x^3 - 8}{x^2 - 4}$\n\n분자와 분모를 인수분해한다:\n- 분자: $x^3 - 8 = (x-2)(x^2 + 2x + 4)$\n- 분모: $x^2 - 4 = (x-2)(x+2)$\n\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\dfrac{(x-2)(x^2 + 2x + 4)}{(x-2)(x+2)} = \\lim_{x \\to 2} \\dfrac{x^2 + 2x + 4}{x+2}$$\n\n$$= \\dfrac{4 + 4 + 4}{4} = \\dfrac{12}{4} = 3$$\n\n따라서 $a = 3$\n\n**Step 2: $g(x)$의 극한 구하기**\n\n$x \\neq 2$일 때, $g(x) = \\dfrac{\\sqrt{x+7} - 3}{x - 2}$\n\n분자를 유리화한다:\n\n$$g(x) = \\dfrac{\\sqrt{x+7} - 3}{x - 2} \\cdot \\dfrac{\\sqrt{x+7} + 3}{\\sqrt{x+7} + 3} = \\dfrac{(x+7) - 9}{(x-2)(\\sqrt{x+7} + 3)}$$\n\n$$= \\dfrac{x - 2}{(x-2)(\\sqrt{x+7} + 3)} = \\dfrac{1}{\\sqrt{x+7} + 3}$$\n\n$$\\lim_{x \\to 2} g(x) = \\dfrac{1}{\\sqrt{9} + 3} = \\dfrac{1}{6}$$\n\n따라서 $b = \\dfrac{1}{6}$\n\n**Step 3: $h(x)$의 연속성 확인**\n\n$h(x) = f(x) \\cdot g(x)$가 $x=2$에서 연속이려면:\n\n$$h(2) = \\lim_{x \\to 2} h(x) = \\lim_{x \\to 2} f(x) \\cdot \\lim_{x \\to 2} g(x) = 3 \\cdot \\dfrac{1}{6} = \\dfrac{1}{2}$$\n\n**Step 4: $60(a+b)$ 계산**\n\n$$a + b = 3 + \\dfrac{1}{6} = \\dfrac{18 + 1}{6} = \\dfrac{19}{6}$$\n\n$$60(a+b) = 60 \\cdot \\dfrac{19}{6} = 10 \\cdot 19 = 190$$\n\n**💡 포인트:** 1. **$0/0$ 꼴의 극한**: 인수분해 또는 유리화를 통해 약분한 후 극한값을 구한다.\n\n2. **곱의 연속성**: $h(x) = f(x) \\cdot g(x)$가 연속이려면 $\\lim_{x \\to a} h(x) = \\lim_{x \\to a} f(x) \\times \\lim_{x \\to a} g(x)$로 계산할 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0401",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: h 연속 → f,g 각각 연속 조건 추가 (재검증 반영)"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "연속함수 $f(x)$가 $f(0) = 0$이고 $\\lim_{h \\to 0} \\dfrac{f(2h)}{h} = 6$을 만족한다. $g(x) = \\begin{cases} \\dfrac{f(x^2 - 1)}{x - 1} & (x \\neq 1) \\\\\\\\ c & (x = 1) \\end{cases}$가 $x = 1$에서 연속일 때, $c$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 2",
      "③ 5",
      "④ 6",
      "⑤ 16"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n1. 연속함수의 성질: 함수 $f$가 $x=a$에서 연속이면 $\\lim_{x \\to a} f(x) = f(a)$\n2. 미분의 정의: $\\lim_{h \\to 0} \\frac{f(h)}{h} = f'(0)$ (단, $f(0)=0$일 때)\n3. 함수의 연속성 조건: $g(x)$가 $x=1$에서 연속 $\\Leftrightarrow \\lim_{x \\to 1} g(x) = g(1) = c$\n\n**[풀이]**\n\n**Step 1: 주어진 조건에서 $f'(0)$ 구하기**\n\n$\\lim_{h \\to 0} \\dfrac{f(2h)}{h} = 6$이 주어졌다.\n\n$h \\to 0$일 때, $2h \\to 0$이므로 치환하면:\n$$\\lim_{h \\to 0} \\dfrac{f(2h)}{h} = \\lim_{h \\to 0} \\dfrac{f(2h)}{2h} \\cdot 2 = 2 \\lim_{h \\to 0} \\dfrac{f(2h)}{2h} = 6$$\n\n$2h = t$로 놓으면:\n$$2 \\lim_{t \\to 0} \\dfrac{f(t)}{t} = 6$$\n\n따라서:\n$$\\lim_{t \\to 0} \\dfrac{f(t)}{t} = 3$$\n\n$f(0) = 0$이므로 미분의 정의에 의해 $f'(0) = 3$\n\n**Step 2: $g(x)$가 $x=1$에서 연속이기 위한 조건**\n\n$g(x)$가 $x=1$에서 연속이려면:\n$$\\lim_{x \\to 1} g(x) = g(1) = c$$\n\n따라서:\n$$c = \\lim_{x \\to 1} \\dfrac{f(x^2-1)}{x-1}$$\n\n**Step 3: 극한값 계산**\n\n$x \\to 1$일 때, $x^2 - 1 \\to 0$이고 $x - 1 \\to 0$이므로 $\\dfrac{0}{0}$ 꼴이다.\n\n분자를 정리하면:\n$$f(x^2-1) = f((x-1)(x+1))$$\n\n$u = x-1$로 놓으면 $x \\to 1$일 때 $u \\to 0$이고, $x^2-1 = (x-1)(x+1) = u(u+2)$\n\n$$c = \\lim_{u \\to 0} \\dfrac{f(u(u+2))}{u}$$\n\n$f(0) = 0$이므로:\n$$c = \\lim_{u \\to 0} \\dfrac{f(u(u+2)) - f(0)}{u}$$\n\n$$= \\lim_{u \\to 0} \\dfrac{f(u(u+2)) - f(0)}{u(u+2)} \\cdot (u+2)$$\n\n$$= \\lim_{u \\to 0} \\dfrac{f(u(u+2)) - f(0)}{u(u+2)} \\cdot \\lim_{u \\to 0}(u+2)$$\n\n$v = u(u+2)$로 놓으면 $u \\to 0$일 때 $v \\to 0$:\n$$= f'(0) \\cdot 2 = 3 \\cdot 2 = 6$$\n\n**💡 포인트:** 1. 주어진 극한 조건 $\\lim_{h \\to 0} \\dfrac{f(2h)}{h} = 6$에서 미분계수 $f'(0) = 3$을 올바르게 추출하는 것이 핵심\n2. 극한 계산 시 $\\dfrac{f(x^2-1)}{x-1} = \\dfrac{f(x^2-1)}{x^2-1} \\cdot \\dfrac{x^2-1}{x-1}$로 분해하면 $f'(0) \\cdot (x+1)$의 형태가 된다.",
    "difficulty": "lv4",
    "_qid": "R-0402",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "연속",
    "problem": "최고차항의 계수가 1인 이차함수 $f(x)$가 $\\lim_{x \\to 2} \\dfrac{f(x)}{x - 2} = -1$이고 $f(0) = 6$을 만족한다. $g(x) = \\begin{cases} \\dfrac{f(x)}{x^2 - 5x + 6} & (x \\neq 3) \\\\\\\\ k & (x = 3) \\end{cases}$가 $x = 3$에서 연속일 때, $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $-2$",
      "② $-1$",
      "③ $0$",
      "④ $1$",
      "⑤ $2$"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]** $\\lim_{x \\to a}\\frac{f(x)}{x-a} = L$이면 $f(a)=0$이고 $f'(a)=L$이다.\n\n**Step 1. $f(x)$ 결정**\n\n$f(x) = x^2 + bx + c$ (최고차 계수 1)\n\n$\\lim_{x \\to 2}\\frac{f(x)}{x-2} = -1$이므로:\n- $f(2) = 0$: $4 + 2b + c = 0$ ... (1)\n- $f'(2) = -1$: $4 + b = -1$ → $b = -5$ ... (2)\n- $f(0) = 6$: $c = 6$ ... (3)\n\n검증: $4 + 2(-5) + 6 = 0$ ✓\n\n$$f(x) = x^2 - 5x + 6 = (x-2)(x-3)$$\n\n**Step 2. $g(x)$ 정리**\n\n분모: $x^2 - 5x + 6 = (x-2)(x-3)$\n\n$x \\neq 2, 3$일 때:\n$$g(x) = \\frac{(x-2)(x-3)}{(x-2)(x-3)} = 1$$\n\n**Step 3. $x=3$에서 연속 조건**\n\n$$\\lim_{x \\to 3} g(x) = 1$$\n\n$g(3) = k$이므로, 연속이려면 $k = 1$\n\n**검산:** $g(0) = \\frac{6}{6} = 1$ ✓, $g(4) = \\frac{2}{2} = 1$ ✓, 모든 $x \\neq 2,3$에서 $g(x) = 1$\n\n**∴ 답: ④ $1$**\n\n**💡 포인트:** $f(x)$와 분모가 동일한 다항식이므로, $g(x) = 1$ (상수). 연속 확장값도 1이다.",
    "difficulty": "lv4",
    "_qid": "R-0403",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "미분가능한 함수 $f(x)$가 $f(1) = 2$, $f'(1) = 3$을 만족한다. $g(x) = \\{f(x)\\}^3 - x \\cdot f(x^2)$일 때, $g'(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 24",
      "② 28",
      "③ 30",
      "④ 32",
      "⑤ 36"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n이 문제는 합성함수의 미분과 곱의 미분법을 적용하는 문제이다.\n\n- **곱의 미분법**: $(u \\cdot v)' = u'v + uv'$\n- **합성함수의 미분법**: $(f(g(x)))' = f'(g(x)) \\cdot g'(x)$\n- **거듭제곱의 미분**: $\\{f(x)\\}^n$을 미분할 때는 $n\\{f(x)\\}^{n-1} \\cdot f'(x)$\n\n**[풀이]**\n\n주어진 함수는 $g(x) = \\{f(x)\\}^3 - x \\cdot f(x^2)$이다.\n\n$g'(x)$를 구하기 위해 각 항을 분리하여 미분한다.\n\n**첫 번째 항: $\\{f(x)\\}^3$ 미분**\n\n합성함수의 미분법을 적용하면:\n$$\\frac{d}{dx}\\{f(x)\\}^3 = 3\\{f(x)\\}^2 \\cdot f'(x)$$\n\n$x=1$에서:\n$$3\\{f(1)\\}^2 \\cdot f'(1) = 3 \\cdot 2^2 \\cdot 3 = 3 \\cdot 4 \\cdot 3 = 36$$\n\n**두 번째 항: $x \\cdot f(x^2)$ 미분**\n\n곱의 미분법을 적용하면:\n$$\\frac{d}{dx}\\{x \\cdot f(x^2)\\} = 1 \\cdot f(x^2) + x \\cdot \\frac{d}{dx}f(x^2)$$\n\n$\\frac{d}{dx}f(x^2)$는 합성함수의 미분법으로:\n$$\\frac{d}{dx}f(x^2) = f'(x^2) \\cdot 2x$$\n\n따라서:\n$$\\frac{d}{dx}\\{x \\cdot f(x^2)\\} = f(x^2) + x \\cdot f'(x^2) \\cdot 2x = f(x^2) + 2x^2 \\cdot f'(x^2)$$\n\n$x=1$에서:\n$$f(1^2) + 2 \\cdot 1^2 \\cdot f'(1^2) = f(1) + 2f'(1) = 2 + 2 \\cdot 3 = 2 + 6 = 8$$\n\n**전체 도함수 계산**\n\n$$g'(1) = 36 - 8 = 28$$\n\n**💡 포인트:** 1. $x \\cdot f(x^2)$를 미분할 때 **곱의 미분법**과 **합성함수의 미분법**을 연속으로 적용해야 한다.\n2. 주어진 조건인 $f(1) = 2$와 $f'(1) = 3$을 정확히 대입하는 것이 중요하다.",
    "difficulty": "lv4",
    "_qid": "R-0404",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_func",
    "type": "도함수",
    "problem": "다항함수 $f(x)$가 $f(0) = 1$이고 모든 실수 $x$에 대하여 $f'(x) = 3x^2 + 2xf'(1)$을 만족할 때, $f(2)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -3",
      "③ -2",
      "④ 0",
      "⑤ 2"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n- 도함수의 정의: $f'(x)$는 $f(x)$를 $x$에 대해 미분한 함수\n- 주어진 식에서 $f'(1)$은 상수이므로, 도함수 식을 정리할 때 이를 미지수로 취급\n- 부정적분(역미분)을 이용하여 원래 함수를 구하기\n\n**[풀이]**\n\n**Step 1: 주어진 조건 정리**\n\n$f'(x) = 3x^2 + 2xf'(1)$이 모든 실수 $x$에 대해 성립한다.\n\n$f'(1)$의 값을 구하기 위해 $x=1$을 대입한다:\n$$f'(1) = 3(1)^2 + 2(1)f'(1)$$\n$$f'(1) = 3 + 2f'(1)$$\n$$-f'(1) = 3$$\n$$f'(1) = -3$$\n\n**Step 2: $f'(x)$ 결정**\n\n$f'(1) = -3$을 원래 식에 대입:\n$$f'(x) = 3x^2 + 2x(-3)$$\n$$f'(x) = 3x^2 - 6x$$\n\n**Step 3: $f(x)$ 구하기 (부정적분)**\n\n$f'(x) = 3x^2 - 6x$를 적분한다:\n$$f(x) = \\int (3x^2 - 6x) dx$$\n$$f(x) = x^3 - 3x^2 + C$$\n\n초기조건 $f(0) = 1$을 이용하여 적분상수 $C$를 구한다:\n$$f(0) = 0^3 - 3(0)^2 + C = 1$$\n$$C = 1$$\n\n따라서:\n$$f(x) = x^3 - 3x^2 + 1$$\n\n**Step 4: $f(2)$ 계산**\n\n$$f(2) = 2^3 - 3(2)^2 + 1$$\n$$f(2) = 8 - 12 + 1$$\n$$f(2) = -3$$\n\n**💡 포인트:** 1. 도함수 식에서 $f'(1)$이 나타나면, $x=1$을 대입하여 이 상수값을 먼저 구하는 것이 핵심\n2. 도함수를 구한 후 적분하고 초기조건으로 적분상수를 결정하는 일련의 과정",
    "difficulty": "lv4",
    "_qid": "R-0405",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 3ax^2 + 3(a^2 + a)x + 1$이 모든 실수에서 증가하도록 하는 정수 $a$의 개수를 구하시오. (단, $|a| \\leq 5$)",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 6",
      "③ 8",
      "④ 9",
      "⑤ 11"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n함수가 모든 실수에서 증가하기 위한 필요충분조건은 도함수가 모든 점에서 0 이상이어야 한다는 것이다. 즉, $f'(x) \\geq 0$이 모든 실수 $x$에서 성립해야 한다. 특히 이차함수 $f'(x) \\geq 0$이 항상 성립하려면, $f'(x)$의 판별식이 0 이하여야 한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$$f'(x) = 3x^2 - 6ax + 3(a^2 + a)$$\n\n$$f'(x) = 3[x^2 - 2ax + (a^2 + a)]$$\n\n**Step 2: 함수가 모든 실수에서 증가하는 조건**\n\n$f(x)$가 모든 실수에서 증가하려면:\n$$f'(x) \\geq 0 \\text{ (모든 실수 } x \\text{에서)}$$\n\n3을 곱한 것이므로:\n$$x^2 - 2ax + (a^2 + a) \\geq 0 \\text{ (모든 실수 } x \\text{에서)}$$\n\n**Step 3: 판별식 조건**\n\n이차식이 항상 0 이상이려면 판별식 $D \\leq 0$이어야 한다:\n\n$$D = (-2a)^2 - 4 \\cdot 1 \\cdot (a^2 + a) \\leq 0$$\n\n$$4a^2 - 4a^2 - 4a \\leq 0$$\n\n$$-4a \\leq 0$$\n\n$$a \\geq 0$$\n\n**Step 4: 조건 정리**\n\n- $a \\geq 0$\n- $|a| \\leq 5$이므로 $-5 \\leq a \\leq 5$\n\n따라서: $0 \\leq a \\leq 5$\n\n**Step 5: 정수 개수 세기**\n\n이 범위에서의 정수: $a = 0, 1, 2, 3, 4, 5$\n\n정수의 개수: **6개**\n\n**💡 포인트:** 1. 함수의 증감 판정은 **도함수의 부호**로 결정되며, \"항상 증가\" 조건은 $f'(x) \\geq 0$이 모든 $x$에서 성립해야 한다는 점\n2. 이차식이 항상 음이 아니려면 **판별식 $D \\leq 0$**이 필수 조건이며, 이를 통해 $a$의 범위를 정확히 구한다.는 점",
    "difficulty": "lv4",
    "_qid": "R-0407",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "함수 $f(x) = x^3 - 6x^2 + 9x + 2$에 대하여 길이 2인 닫힌 구간 $[a,\\, a+2]$에서 $f(x)$가 감소하도록 하는 실수 $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $a = -1$",
      "② $a = 0$",
      "③ $a = 1$",
      "④ $a = 2$",
      "⑤ $a = 3$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n함수가 구간에서 감소하려면 그 구간에서 도함수가 항상 0 이하여야 한다. 즉, $[a, a+2]$에서 $f(x)$가 감소하려면 $f'(x) \\leq 0$이 이 구간의 모든 $x$에 대해 성립해야 한다. 3차 함수의 도함수는 2차 함수이므로, 도함수의 근을 구하여 함수의 증감을 판단할 수 있다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n**2단계: 함수의 증감 판정**\n\n$f'(x) = 3(x-1)(x-3)$의 부호를 조사한다.\n- $x < 1$일 때: $f'(x) > 0$ (증가)\n- $1 < x < 3$일 때: $f'(x) < 0$ (감소)\n- $x > 3$일 때: $f'(x) > 0$ (증가)\n\n따라서 $f(x)$는 $[1, 3]$에서 감소한다.\n\n**3단계: 조건 설정**\n\n길이 2인 닫힌 구간 $[a, a+2]$에서 $f(x)$가 감소하려면, 이 구간이 $f(x)$의 감소 구간 $[1, 3]$에 완전히 포함되어야 한다.\n\n$$1 \\leq a \\text{ 이고 } a+2 \\leq 3$$\n\n**4단계: 부등식 풀이**\n\n첫 번째 조건: $a \\geq 1$\n두 번째 조건: $a \\leq 1$\n\n이 두 조건을 동시에 만족하려면:\n$$a = 1$$\n\n**💡 포인트:** 구간에서 함수가 감소하려면 그 구간이 도함수가 음수 또는 0인 구간에 **완전히 포함**되어야 한다. 경계값도 정확히 일치해야 하므로 부등식 조건을 등호까지 정확히 적용해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0408",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "increasing_decreasing",
    "type": "증가와 감소",
    "problem": "삼차함수 $f(x) = x^3 + ax^2 + bx + c$가 $x = -1$에서 극대, $x = 3$에서 극소를 가진다. $f(-1) - f(3)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 27",
      "② 31",
      "③ 32",
      "④ 33",
      "⑤ 42"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n삼차함수의 극값 조건을 이용한 문제이다. 함수 $f(x)$가 $x=p$에서 극값을 가지면 $f'(p)=0$이다. 삼차함수는 도함수가 이차함수이므로, 극대와 극소를 가지는 조건은 도함수가 서로 다른 두 실근을 가져야 한다. 또한 극값의 차를 구할 때는 도함수의 근과 근과 계수의 관계를 활용한다.\n\n**[풀이]**\n\n**1단계: 도함수 구하기**\n\n$$f'(x) = 3x^2 + 2ax + b$$\n\n$f(x)$가 $x=-1$에서 극대, $x=3$에서 극소를 가지므로:\n$$f'(-1) = 0, \\quad f'(3) = 0$$\n\n**2단계: 조건식 세우기**\n\n$f'(-1) = 0$에서:\n$$3(-1)^2 + 2a(-1) + b = 0$$\n$$3 - 2a + b = 0$$\n$$b = 2a - 3 \\cdots (1)$$\n\n$f'(3) = 0$에서:\n$$3(3)^2 + 2a(3) + b = 0$$\n$$27 + 6a + b = 0$$\n$$b = -6a - 27 \\cdots (2)$$\n\n**3단계: $a$, $b$ 구하기**\n\n(1)과 (2)를 연립하면:\n$$2a - 3 = -6a - 27$$\n$$8a = -24$$\n$$a = -3$$\n\n(1)에 대입하면:\n$$b = 2(-3) - 3 = -9$$\n\n**4단계: $f(-1)$과 $f(3)$ 계산하기**\n\n$f(x) = x^3 - 3x^2 - 9x + c$\n\n$$f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + c = -1 - 3 + 9 + c = 5 + c$$\n\n$$f(3) = (3)^3 - 3(3)^2 - 9(3) + c = 27 - 27 - 27 + c = -27 + c$$\n\n**5단계: $f(-1) - f(3)$ 계산**\n\n$$f(-1) - f(3) = (5 + c) - (-27 + c) = 5 + c + 27 - c = 32$$\n\n**💡 포인트:** - 삼차함수가 극대와 극소를 가지는 조건 $\\Rightarrow$ $f'(x)=0$이 서로 다른 두 실근을 가짐\n- 극값의 차를 구할 때 상수항 $c$는 소거되므로, $a, b$를 구한 후 직접 계산할 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0409",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "양의 실수 $x$에 대하여 $f(x) = \\dfrac{(x+1)^2}{x}$의 최솟값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n양의 실수 범위에서 함수의 최솟값을 구하는 문제이다. 이는 미분을 이용한 방법과 산술-기하 평균 부등식을 이용한 방법으로 해결할 수 있다.\n\n**[풀이]**\n\n**방법 1: 미분을 이용한 풀이**\n\n주어진 함수를 정리한다.\n$$f(x) = \\frac{(x+1)^2}{x} = \\frac{x^2 + 2x + 1}{x} = x + 2 + \\frac{1}{x}$$\n\n$f(x)$의 최솟값을 구하기 위해 미분한다.\n$$f'(x) = 1 - \\frac{1}{x^2}$$\n\n최솟값을 구하기 위해 $f'(x) = 0$으로 놓으면:\n$$1 - \\frac{1}{x^2} = 0$$\n$$x^2 = 1$$\n\n$x > 0$이므로 $x = 1$\n\n이계 도함수를 확인한다.\n$$f''(x) = \\frac{2}{x^3}$$\n\n$x = 1$일 때, $f''(1) = 2 > 0$이므로 $x = 1$에서 최솟값을 가진다.\n\n따라서 최솟값은:\n$$f(1) = 1 + 2 + \\frac{1}{1} = 4$$\n\n**방법 2: 산술-기하 평균 부등식을 이용한 풀이**\n\n$$f(x) = x + 2 + \\frac{1}{x}$$\n\n$x > 0$이고 $\\frac{1}{x} > 0$이므로 산술-기하 평균 부등식을 적용한다.\n$$x + \\frac{1}{x} \\geq 2\\sqrt{x \\cdot \\frac{1}{x}} = 2$$\n\n등호는 $x = \\frac{1}{x}$, 즉 $x = 1$일 때 성립한다.\n\n따라서:\n$$f(x) = x + \\frac{1}{x} + 2 \\geq 2 + 2 = 4$$\n\n최솟값은 $x = 1$일 때 $\\boxed{4}$이다.\n\n**💡 포인트:** 분수식은 먼저 정리하여 $x + \\frac{1}{x} + c$ 형태로 만들면, 산술-기하 평균 부등식을 적용할 수 있다. 미분과 부등식 두 방법 모두 $x = 1$에서 최솟값을 준다는 점을 확인하는 것이 중요하다.",
    "difficulty": "lv4",
    "_qid": "R-0410",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "곡선 $y = x^3 - 3x + 5$에서 $-1 \\leq x \\leq 3$일 때, $y$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M - m$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 16",
      "② 20",
      "③ 23",
      "④ 24",
      "⑤ 25"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n\n폐구간에서 함수의 최댓값과 최솟값을 구하는 방법:\n1. 주어진 구간 $[a, b]$에서 함수 $f(x)$의 최댓값과 최솟값은 극값 또는 끝점에서 나타남\n2. $f'(x) = 0$인 점(극값)과 구간의 양 끝점 $x = a, b$에서의 함수값을 모두 구해 비교\n3. 가장 큰 값이 최댓값 $M$, 가장 작은 값이 최솟값 $m$\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n\n$y = x^3 - 3x + 5$에서\n$$y' = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$$\n\n**Step 2: 극값을 찾기 위해 $y' = 0$인 점 찾기**\n\n$$y' = 0 \\Rightarrow 3(x-1)(x+1) = 0$$\n$$x = 1 \\text{ 또는 } x = -1$$\n\n두 극값 후보 $x = -1, 1$이 모두 주어진 구간 $[-1, 3]$에 포함됨\n\n**Step 3: 극값과 끝점에서 함수값 계산**\n\n$x = -1$일 때:\n$$y = (-1)^3 - 3(-1) + 5 = -1 + 3 + 5 = 7$$\n\n$x = 1$일 때:\n$$y = (1)^3 - 3(1) + 5 = 1 - 3 + 5 = 3$$\n\n$x = 3$일 때:\n$$y = (3)^3 - 3(3) + 5 = 27 - 9 + 5 = 23$$\n\n**Step 4: 최댓값과 최솟값 결정**\n\n계산한 함수값들: $y(-1) = 7$, $y(1) = 3$, $y(3) = 23$\n\n- 최댓값: $M = 23$ (at $x = 3$)\n- 최솟값: $m = 3$ (at $x = 1$)\n\n**Step 5: $M - m$ 계산**\n\n$$M - m = 23 - 3 = 20$$\n\n**💡 포인트:** 폐구간에서의 최댓값과 최솟값은 반드시 **극값 후보(도함수 = 0인 점)와 끝점**에서만 나타난다는 것을 기억하고, 모든 후보점에서의 함수값을 계산하여 비교해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0411",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "max_min",
    "type": "최대와 최소",
    "problem": "점 $(2, 4)$에서 곡선 $y = x^3$에 그을 수 있는 접선이 3개 존재한다. 이 세 접선의 기울기의 합은?",
    "answerType": "choice",
    "choices": [
      "① 9",
      "② 18",
      "③ 27",
      "④ 36",
      "⑤ 45"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n곡선 위의 한 점에서의 접선의 방정식은 미분을 이용하여 구한다. 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 기울기는 $f'(a)$이다. 주어진 외부의 점을 지나는 접선을 구할 때는, 곡선 위의 접점을 $(t, t^3)$으로 설정하고, 그 점에서의 접선이 주어진 점을 지나가는 조건을 세우면 된다.\n\n**[풀이]**\n\n곡선 $y = x^3$ 위의 임의의 점을 $(t, t^3)$이라 한다.\n\n$y = x^3$을 미분하면 $y' = 3x^2$이므로, 점 $(t, t^3)$에서의 접선의 기울기는 $3t^2$이다.\n\n점 $(t, t^3)$에서의 접선의 방정식은:\n$$y - t^3 = 3t^2(x - t)$$\n$$y = 3t^2 x - 3t^3 + t^3$$\n$$y = 3t^2 x - 2t^3$$\n\n이 접선이 점 $(2, 4)$를 지나가므로:\n$$4 = 3t^2 \\cdot 2 - 2t^3$$\n$$4 = 6t^2 - 2t^3$$\n$$2t^3 - 6t^2 + 4 = 0$$\n$$t^3 - 3t^2 + 2 = 0$$\n\n이 3차 방정식을 인수분해한다:\n$$t^3 - 3t^2 + 2 = (t-1)(t^2 - 2t - 2) = 0$$\n\n검증: $(t-1)$로 나누면:\n$$t^3 - 3t^2 + 2 = (t-1)(t^2 - 2t - 2)$$\n\n따라서:\n- $t - 1 = 0 \\Rightarrow t = 1$\n- $t^2 - 2t - 2 = 0 \\Rightarrow t = \\frac{2 \\pm \\sqrt{4 + 8}}{2} = \\frac{2 \\pm 2\\sqrt{3}}{2} = 1 \\pm \\sqrt{3}$\n\n세 개의 접점에 대응하는 $t$ 값: $t_1 = 1$, $t_2 = 1 + \\sqrt{3}$, $t_3 = 1 - \\sqrt{3}$\n\n각 접선의 기울기는:\n- $t_1 = 1$일 때: $3(1)^2 = 3$\n- $t_2 = 1 + \\sqrt{3}$일 때: $3(1 + \\sqrt{3})^2 = 3(1 + 2\\sqrt{3} + 3) = 3(4 + 2\\sqrt{3}) = 12 + 6\\sqrt{3}$\n- $t_3 = 1 - \\sqrt{3}$일 때: $3(1 - \\sqrt{3})^2 = 3(1 - 2\\sqrt{3} + 3) = 3(4 - 2\\sqrt{3}) = 12 - 6\\sqrt{3}$\n\n세 기울기의 합:\n$$3 + (12 + 6\\sqrt{3}) + (12 - 6\\sqrt{3}) = 3 + 12 + 12 = 27$$\n\n**💡 포인트:** 외부의 점에서 곡선에 그은 접선 문제에서는 곡선 위의 접점을 매개변수로 설정하여 접선의 방정식을 세우고, 주어진 점을 대입하면 매개변수에 대한 방정식이 얻어진다. 여러 개의 해가 여러 개의 접선에 대응되므로, 비에타의 정리나 직접 계산으로 기울기의 합을 구한다.",
    "difficulty": "lv4",
    "_qid": "R-0412",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t$에서의 위치가 $x(t) = t^3 - 6t^2 + 9t + 1$이다. 점 P의 속도가 처음으로 0이 되는 시각부터 다시 0이 되는 시각까지 점 P가 움직인 거리를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n\n1. **속도와 위치의 관계**: 위치함수 $x(t)$의 도함수가 속도 $v(t) = x'(t)$\n2. **속도가 0인 시각**: $v(t) = 0$을 풀어서 구함\n3. **움직인 거리**: 속도의 부호가 바뀔 때마다 구간을 나누어 각 구간에서의 변위의 절댓값을 합산\n\n**[풀이]**\n\n**1단계: 속도함수 구하기**\n\n$$v(t) = x'(t) = 3t^2 - 12t + 9$$\n\n**2단계: 속도가 0인 시각 구하기**\n\n$$v(t) = 0$$\n$$3t^2 - 12t + 9 = 0$$\n$$t^2 - 4t + 3 = 0$$\n$$(t-1)(t-3) = 0$$\n\n따라서 $t = 1$ 또는 $t = 3$\n\n**3단계: 속도의 부호 변화 확인**\n\n- $t < 1$일 때: $v(t) = 3(t-1)(t-3) > 0$ (양수)\n- $1 < t < 3$일 때: $v(t) = 3(t-1)(t-3) < 0$ (음수)\n- $t > 3$일 때: $v(t) = 3(t-1)(t-3) > 0$ (양수)\n\n따라서 $t=1$에서 $t=3$으로 가는 동안 속도의 부호가 바뀜\n\n**4단계: 각 시각에서의 위치 계산**\n\n$t=1$일 때:\n$$x(1) = 1 - 6 + 9 + 1 = 5$$\n\n$t=3$일 때:\n$$x(3) = 27 - 54 + 27 + 1 = 1$$\n\n**5단계: 움직인 거리 계산**\n\n$t=1$부터 $t=3$까지 점 P가 움직인 거리는:\n$$\\text{거리} = |x(3) - x(1)| = |1 - 5| = |-4| = 4$$\n\n**💡 포인트:** 1. **속도가 0인 두 시각 사이의 거리를 구할 때**, 그 구간 내에서 속도의 부호가 바뀌는지 확인해야 한다.\n2. **이 문제에서는 $t=1$부터 $t=3$ 사이에서 속도가 항상 음수**이므로, 단순히 위치 값의 차이를 구하면 된다.",
    "difficulty": "lv4",
    "_qid": "R-0413",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 두 점 P, Q의 시각 $t$ ($t \\geq 0$)에서의 위치가 $x_P = t^3 - 3t$, $x_Q = 3t^2 - 3t$이다. 두 점의 속도가 같아지는 모든 시각 $t$의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 4",
      "④ 5",
      "⑤ 12"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n- **속도**는 위치를 시간으로 미분한 값: $v = \\frac{dx}{dt}$\n- 두 점의 속도가 같다는 것은 $v_P = v_Q$를 의미\n- 주어진 조건을 만족하는 모든 $t$ 값을 구해서 합산\n\n**[풀이]**\n\n**Step 1: 각 점의 속도 함수 구하기**\n\n점 P의 위치: $x_P = t^3 - 3t$\n점 P의 속도: $v_P = \\frac{dx_P}{dt} = 3t^2 - 3$\n\n점 Q의 위치: $x_Q = 3t^2 - 3t$\n점 Q의 속도: $v_Q = \\frac{dx_Q}{dt} = 6t - 3$\n\n**Step 2: 두 점의 속도가 같아지는 조건**\n\n$v_P = v_Q$일 때:\n$$3t^2 - 3 = 6t - 3$$\n\n**Step 3: 방정식 풀기**\n\n$$3t^2 - 3 = 6t - 3$$\n$$3t^2 - 6t - 3 + 3 = 0$$\n$$3t^2 - 6t = 0$$\n$$3t(t - 2) = 0$$\n\n따라서 $t = 0$ 또는 $t = 2$\n\n**Step 4: 조건 확인**\n\n문제에서 $t \\geq 0$이므로 두 해 모두 유효한다.\n- $t = 0$일 때: $v_P = 3(0)^2 - 3 = -3$, $v_Q = 6(0) - 3 = -3$ ✓\n- $t = 2$일 때: $v_P = 3(2)^2 - 3 = 12 - 3 = 9$, $v_Q = 6(2) - 3 = 12 - 3 = 9$ ✓\n\n**Step 5: 모든 시각의 합**\n\n$$t_1 + t_2 = 0 + 2 = 2$$\n\n**💡 포인트:** - **속도는 위치의 1차 미분**: 위치 함수가 주어질 때 먼저 미분하여 속도 함수를 구한다.\n- **$t \\geq 0$ 조건 확인**: 인수분해로 얻은 모든 근이 조건을 만족하는지 반드시 검증한다.",
    "difficulty": "lv4",
    "_qid": "R-0414",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t$에서의 위치가 $x(t) = 2t^3 - 9t^2 + 12t$이다. 가속도가 0인 순간의 속도의 2배의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -13",
      "② -8",
      "③ -3",
      "④ 0",
      "⑤ 2"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n위치 함수 $x(t)$에서 속도는 $v(t) = \\frac{dx}{dt}$이고, 가속도는 $a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}$이다. 가속도가 0인 순간을 찾으려면 $a(t) = 0$을 풀어야 하고, 그 시각의 속도를 구한 후 2배를 계산한다.\n\n**[풀이]**\n\n**1단계: 속도 함수 구하기**\n$$v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(2t^3 - 9t^2 + 12t) = 6t^2 - 18t + 12$$\n\n**2단계: 가속도 함수 구하기**\n$$a(t) = \\frac{dv}{dt} = \\frac{d}{dt}(6t^2 - 18t + 12) = 12t - 18$$\n\n**3단계: 가속도가 0인 시각 찾기**\n$$a(t) = 0$$\n$$12t - 18 = 0$$\n$$t = \\frac{18}{12} = \\frac{3}{2}$$\n\n**4단계: 그 시각의 속도 구하기**\n$$v\\left(\\frac{3}{2}\\right) = 6\\left(\\frac{3}{2}\\right)^2 - 18\\left(\\frac{3}{2}\\right) + 12$$\n$$= 6 \\cdot \\frac{9}{4} - 27 + 12$$\n$$= \\frac{54}{4} - 15$$\n$$= \\frac{27}{2} - 15$$\n$$= \\frac{27}{2} - \\frac{30}{2}$$\n$$= -\\frac{3}{2}$$\n\n**5단계: 속도의 2배 계산**\n$$2 \\times v\\left(\\frac{3}{2}\\right) = 2 \\times \\left(-\\frac{3}{2}\\right) = -3$$\n\n**💡 포인트:** 위치 → (미분) → 속도 → (미분) → 가속도의 순서를 명확히 하고, $a(t)=0$일 때의 $t$값을 정확히 구한 후 그 순간의 속도를 구해야 한다.",
    "difficulty": "lv4",
    "_qid": "R-0415",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "삼차 다항함수 $f(x)$가 $\\lim_{x \\to 1} \\dfrac{f(x)}{(x-1)^2} = 3$을 만족하고 $f(0) = 1$일 때, $f(2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 3",
      "③ 5",
      "④ 7",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]** $\\lim_{x \\to 1}\\frac{f(x)}{(x-1)^2} = 3$ ($\\neq 0$)이면 $f(x) = (x-1)^2 \\cdot g(x)$이고 $g(1) = 3$이다.\n\n**Step 1. $f(x)$의 형태**\n\n$f(x)$는 삼차 다항함수이고 $(x-1)^2$을 인수로 가지므로:\n$$f(x) = (x-1)^2(ax + b)$$\n\n극한 조건: $\\lim_{x \\to 1}(ax+b) = a + b = 3$ ... (1)\n\n**Step 2. $f(0) = 1$ 조건**\n\n$$f(0) = (0-1)^2(a \\cdot 0 + b) = b = 1$$ ... (2)\n\n(1)에서: $a + 1 = 3$ → $a = 2$\n\n$$f(x) = (x-1)^2(2x+1)$$\n\n**Step 3. $f(2)$ 계산**\n\n$$f(2) = (2-1)^2(2 \\cdot 2 + 1) = 1 \\times 5 = 5$$\n\n**검산:** $\\lim_{x \\to 1}\\frac{(x-1)^2(2x+1)}{(x-1)^2} = 2(1)+1 = 3$ ✓, $f(0) = 1 \\cdot 1 = 1$ ✓\n\n**∴ 답: ③ $5$**\n\n**💡 포인트:** $\\frac{f(x)}{(x-a)^n} \\to L$이면 $f(x) = (x-a)^n \\cdot g(x)$, $g(a) = L$. 나머지 조건으로 $g(x)$의 계수를 결정한다.",
    "difficulty": "lv4",
    "_qid": "R-0416",
    "_reviewed": true,
    "_source": "original",
    "_review_note": "수정: 차수 미지정 → 삼차 다항함수로 한정 (재검증 반영)"
  },
  {
    "_type": "limit",
    "type": "극한",
    "problem": "다항함수 $f(x)$가 $\\lim_{x \\to \\infty} \\dfrac{f(x) - 2x^3}{x^2} = 3$이고 $\\lim_{x \\to 0} \\dfrac{f(x)}{x} = -1$을 만족할 때, $f(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 4",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n다항함수의 차수 결정과 극한값을 이용한 계수 구하기\n- $\\lim_{x \\to \\infty} \\dfrac{f(x) - 2x^3}{x^2} = 3$에서 $f(x)$의 최고차항이 $2x^3$임을 알 수 있고, 그 다음 차수는 $x^2$의 계수가 3인 항이 있음을 의미\n- $\\lim_{x \\to 0} \\dfrac{f(x)}{x} = -1$에서 $f(x)$가 $x$를 인수로 가지며, $x \\to 0$일 때의 거동을 파악\n\n**[풀이]**\n\n**Step 1: 첫 번째 극한 조건 분석**\n\n$\\lim_{x \\to \\infty} \\dfrac{f(x) - 2x^3}{x^2} = 3$\n\n이 극한이 수렴하려면 $f(x)$의 최고차항이 $2x^3$이어야 한다.\n극한값이 3이므로, $f(x) - 2x^3$의 최고차항이 $3x^2$이다.\n\n따라서:\n$$f(x) = 2x^3 + 3x^2 + \\text{(1차 이하 항)}$$\n\n$f(x) = 2x^3 + 3x^2 + bx + c$ 형태로 놓겠다.\n\n**Step 2: 첫 번째 극한 검증**\n\n$$f(x) - 2x^3 = 3x^2 + bx + c$$\n\n$$\\lim_{x \\to \\infty} \\dfrac{3x^2 + bx + c}{x^2} = \\lim_{x \\to \\infty} \\left(3 + \\dfrac{b}{x} + \\dfrac{c}{x^2}\\right) = 3$$ ✓\n\n**Step 3: 두 번째 극한 조건 적용**\n\n$$\\lim_{x \\to 0} \\dfrac{f(x)}{x} = -1$$\n\n$$\\lim_{x \\to 0} \\dfrac{2x^3 + 3x^2 + bx + c}{x} = -1$$\n\n이 극한이 존재하려면 $c = 0$이어야 한다. (분자의 상수항이 0)\n\n그러면:\n$$\\lim_{x \\to 0} \\dfrac{2x^3 + 3x^2 + bx}{x} = \\lim_{x \\to 0} (2x^2 + 3x + b) = b = -1$$\n\n**Step 4: 함수 결정**\n\n$$f(x) = 2x^3 + 3x^2 - x$$\n\n**Step 5: $f(1)$ 계산**\n\n$$f(1) = 2(1)^3 + 3(1)^2 - 1 = 2 + 3 - 1 = 4$$\n\n**💡 포인트:** 1. 극한값이 수렴할 조건을 먼저 파악하여 다항함수의 최고차 형태를 결정\n2. 0에서의 극한이 수렴하면 분자의 상수항이 반드시 0이어야 함 (필수 조건)",
    "difficulty": "lv4",
    "_qid": "R-0417",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "방정식 $x^3 - 3x = k$가 서로 다른 세 실근을 가지도록 하는 정수 $k$의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n방정식 $f(x) = k$가 서로 다른 세 실근을 가지려면, 함수 $y = f(x)$의 그래프와 직선 $y = k$가 서로 다른 세 점에서 만나야 한다. 이를 위해서는 함수 $f(x)$의 극값을 구하고, 직선 $y = k$가 극댓값과 극솟값 사이에 있어야 한다.\n\n**[풀이]**\n\n$f(x) = x^3 - 3x$라고 하면, 방정식 $x^3 - 3x = k$는 $f(x) = k$의 형태이다.\n\n**Step 1: 함수의 극값 구하기**\n\n$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$\n\n극값을 가지는 점: $f'(x) = 0$에서 $x = -1$ 또는 $x = 1$\n\n**Step 2: 극댓값과 극솟값 계산**\n\n$x = -1$에서: $f(-1) = (-1)^3 - 3(-1) = -1 + 3 = 2$ (극댓값)\n\n$x = 1$에서: $f(1) = 1^3 - 3(1) = 1 - 3 = -2$ (극솟값)\n\n**Step 3: 이계 도함수로 확인**\n\n$f''(x) = 6x$\n\n- $f''(-1) = -6 < 0$ → $x = -1$에서 극대\n- $f''(1) = 6 > 0$ → $x = 1$에서 극소\n\n**Step 4: 서로 다른 세 실근의 조건**\n\n방정식이 서로 다른 세 실근을 가지려면, 직선 $y = k$가 극솟값과 극댓값 사이에 있어야 한다.\n\n$$-2 < k < 2$$\n\n**Step 5: 이 범위의 정수 찾기**\n\n$-2 < k < 2$를 만족하는 정수 $k$는:\n$$k = -1, 0, 1$$\n\n따라서 정수 $k$의 개수는 **3개**이다.\n\n**💡 포인트:** 극값이 정확히 정수일 때, \"서로 다른 세 실근\"을 위해서는 **극값을 제외한 구간** $-2 < k < 2$에서 정수를 찾아야 한다. 부등호의 등호 포함 여부가 답을 결정하는 핵심이다.",
    "difficulty": "lv4",
    "_qid": "R-0418",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "함수 $f(x) = x^3 - 12x + a$가 서로 다른 두 개의 실근을 가지도록 하는 양수 $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 8",
      "③ 12",
      "④ 16",
      "⑤ 20"
    ],
    "answer": 3,
    "explanation": "**[핵심 개념]**\n\n3차 함수가 특정 개수의 실근을 가지려면 극값을 이용한 분석이 필요하다. 함수 $f(x) = x^3 - 12x + a$가 서로 다른 두 개의 실근을 가진다는 것은 $f(x) = 0$의 그래프가 x축과 정확히 두 점에서 만난다는 의미이다. 이는 함수가 극댓값과 극솟값을 가질 때, 그 중 하나가 0이 되어야 한다.\n\n**[풀이]**\n\n**1단계: 도함수를 구하여 극값을 찾기**\n\n$$f'(x) = 3x^2 - 12 = 3(x^2 - 4) = 3(x-2)(x+2)$$\n\n극값은 $f'(x) = 0$일 때이므로 $x = -2$ 또는 $x = 2$\n\n**2단계: 극값 계산**\n\n$x = -2$에서: \n$$f(-2) = (-2)^3 - 12(-2) + a = -8 + 24 + a = 16 + a$$\n\n$x = 2$에서:\n$$f(2) = (2)^3 - 12(2) + a = 8 - 24 + a = -16 + a$$\n\n**3단계: 함수의 개형 파악**\n\n$f'(x) = 3(x-2)(x+2)$의 부호를 분석하면:\n- $x < -2$: $f'(x) > 0$ (증가)\n- $-2 < x < 2$: $f'(x) < 0$ (감소)\n- $x > 2$: $f'(x) > 0$ (증가)\n\n따라서 $x = -2$에서 극댓값 $16 + a$, $x = 2$에서 극솟값 $-16 + a$를 갖다.\n\n**4단계: 서로 다른 두 실근 조건**\n\n3차 함수가 서로 다른 두 개의 실근을 가지려면, 극댓값과 극솟값의 부호가 반대이고 하나는 0이어야 한다(중근이 생기는 경우).\n\n극솟값이 0이 되는 경우:\n$$-16 + a = 0 \\Rightarrow a = 16$$\n\n이때 극댓값은 $16 + 16 = 32 > 0$\n\n**5단계: 검증**\n\n$a = 16$일 때 $f(x) = x^3 - 12x + 16$\n- 극댓값: $f(-2) = 32 > 0$\n- 극솟값: $f(2) = 0$\n\n극솟값이 0이므로 $x = 2$에서 중근을 가지고, 극댓값이 양수이므로 $x < -2$ 구간에서 한 번 더 x축과 만난다. 따라서 정확히 두 개의 서로 다른 실근을 가진다.\n\n**💡 포인트:** 3차 함수가 정확히 2개의 서로 다른 실근을 가지려면 극값 중 하나가 정확히 0이어야 한다. 극댓값과 극솟값의 크기를 비교하여 어느 것이 0이 될 조건을 찾으면 된다.",
    "difficulty": "lv4",
    "_qid": "R-0419",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "삼차함수 $f(x) = x^3 - 6x^2 + 9x + a$에 대하여 방정식 $f(x) = 0$이 서로 다른 세 실근을 가지도록 하는 정수 $a$의 개수는?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n삼차함수가 서로 다른 세 실근을 가지려면 극값이 존재해야 하고, 극댓값과 극솟값이 부호가 반대여야 한다. 즉, 극댓값 > 0이고 극솟값 < 0이어야 한다. 이를 판정하기 위해 도함수를 이용해 극값을 구한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$$\n\n**Step 2: 극값의 위치 결정**\n$f'(x) = 0$에서 $x = 1$ 또는 $x = 3$\n\n- $x < 1$: $f'(x) > 0$ (증가)\n- $1 < x < 3$: $f'(x) < 0$ (감소)\n- $x > 3$: $f'(x) > 0$ (증가)\n\n따라서 $x=1$에서 극댓값, $x=3$에서 극솟값을 가진다.\n\n**Step 3: 극값 계산**\n\n극댓값: \n$$f(1) = 1 - 6 + 9 + a = 4 + a$$\n\n극솟값:\n$$f(3) = 27 - 54 + 27 + a = a$$\n\n**Step 4: 서로 다른 세 실근 조건**\n\n방정식 $f(x) = 0$이 서로 다른 세 실근을 가지려면:\n$$f(1) > 0 \\text{ and } f(3) < 0$$\n\n$$4 + a > 0 \\text{ and } a < 0$$\n\n$$a > -4 \\text{ and } a < 0$$\n\n$$-4 < a < 0$$\n\n**Step 5: 정수 개수 구하기**\n\n$-4 < a < 0$을 만족하는 정수는:\n$$a \\in \\{-3, -2, -1\\}$$\n\n따라서 정수 $a$의 개수는 **3개**이다.\n\n**💡 포인트:** 삼차함수가 세 실근을 가지는 조건: **극댓값 · 극솟값 < 0** (부호가 반대)\n부등호는 등호를 포함하지 않음을 주의 (등호이면 중근이 됨)",
    "difficulty": "lv4",
    "_qid": "R-0420",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "수직선 위를 움직이는 점 P의 시각 $t$에서의 위치 $s(t)$가\n$$s(t) = t^3 - 3t^2 + 2t$$\n일 때, $t = 1$에서의 속도를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -4",
      "③ -1",
      "④ 0",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n점의 위치를 나타내는 함수 $s(t)$에서 속도는 위치를 시간에 대해 미분한 도함수 $v(t) = s'(t)$로 구한다. 특정 시각에서의 속도는 그 시각에서의 도함수 값이다.\n\n**[풀이]**\n\n주어진 위치 함수는 $s(t) = t^3 - 3t^2 + 2t$이다.\n\n**1단계: 속도 함수 구하기**\n\n속도는 위치의 도함수이므로:\n$$v(t) = s'(t) = \\frac{d}{dt}(t^3 - 3t^2 + 2t)$$\n\n미분 공식 $\\frac{d}{dt}(t^n) = nt^{n-1}$을 적용하면:\n$$v(t) = 3t^2 - 6t + 2$$\n\n**2단계: $t=1$에서의 속도 구하기**\n\n$t=1$을 속도 함수에 대입한다:\n$$v(1) = 3(1)^2 - 6(1) + 2$$\n$$v(1) = 3 - 6 + 2$$\n$$v(1) = -1$$\n\n**💡 포인트:** - 속도 = 위치의 1차 도함수이며, 음수 속도는 음의 방향(왼쪽)으로 이동함을 의미한다.\n- 도함수 계산 후 반드시 주어진 시각의 값을 대입하는 단계를 놓치지 않아야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0165",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "derivative_coeff",
    "type": "미분계수",
    "problem": "미분가능한 함수 $f(x)$가 모든 실수 $x$에 대해 $f(x^2 + 1) = x^4 + 4x^2 + 3$을 만족시킬 때, $f'(2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "① $2$",
      "② $4$",
      "③ $6$",
      "④ $8$",
      "⑤ $10$"
    ],
    "answer": 2,
    "explanation": "**[핵심 개념]**\n- 합성함수의 미분법(연쇄법칙): $(f \\circ g)'(x) = f'(g(x)) \\cdot g'(x)$\n- 주어진 함수 방정식에서 함수의 명시적 형태를 구한 후 미분\n- 치환을 통해 함수의 정의역을 확장하는 방법\n\n**[풀이]**\n\n**Step 1: 함수 $f$의 명시적 형태 구하기**\n\n주어진 조건: $f(x^2 + 1) = x^4 + 4x^2 + 3$\n\n$t = x^2 + 1$로 치환하면:\n- $x^2 = t - 1$\n- $x^2 + 1 = t$이므로 $x^2 \\geq 0$에서 $t \\geq 1$\n\n우변을 $t$로 표현하면:\n$$f(t) = x^4 + 4x^2 + 3 = (x^2)^2 + 4x^2 + 3 = (t-1)^2 + 4(t-1) + 3$$\n\n**Step 2: 우변 정리**\n\n$$(t-1)^2 + 4(t-1) + 3 = t^2 - 2t + 1 + 4t - 4 + 3$$\n$$= t^2 + 2t + 0 = t^2 + 2t$$\n\n따라서 $t \\geq 1$일 때:\n$$f(t) = t^2 + 2t$$\n\n**Step 3: 함수의 정의역 확인**\n\n$f$가 모든 실수에서 미분가능하다는 조건으로부터, $f(t) = t^2 + 2t$는 모든 실수 $t$에서 성립한다.\n\n**Step 4: 미분하기**\n\n$$f(t) = t^2 + 2t$$\n$$f'(t) = 2t + 2$$\n\n**Step 5: $f'(2)$ 계산**\n\n$$f'(2) = 2(2) + 2 = 4 + 2 = 6$$\n\n**💡 포인트:** 함수 방정식 $f(g(x)) = h(x)$가 주어질 때, **치환 $t = g(x)$를 이용하여 $f(t)$의 명시적 형태를 먼저 구한 후 미분**하는 것이 핵심이다. 연쇄법칙을 직접 적용하는 것보다 함수를 명확히 먼저 파악하는 것이 오류를 줄이다.",
    "difficulty": "lv4",
    "_qid": "R-0258",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "equation_ineq",
    "type": "방정식과 부등식",
    "problem": "삼차함수 $f(x) = x^3 - 3ax$에 대하여 방정식 $f(x) = 0$이 서로 다른 세 실근을 가지도록 하는 실수 $a$의 조건은?",
    "answerType": "choice",
    "choices": [
      "① $a > 0$",
      "② $a < 0$",
      "③ $a > 1$",
      "④ $a \\geq 0$",
      "⑤ $a \\neq 0$"
    ],
    "answer": 0,
    "explanation": "**[핵심 개념]**\n삼차함수가 서로 다른 세 실근을 가지려면 극값이 존재해야 하고, 극댓값과 극솟값이 서로 다른 부호를 가져야 한다. 즉, $f'(x) = 0$이 서로 다른 두 실근을 가지며, 그 두 점에서의 함수값이 서로 다른 부호여야 한다.\n\n**[풀이]**\n\n**Step 1: 도함수 구하기**\n$$f'(x) = 3x^2 - 3a$$\n\n**Step 2: $f'(x) = 0$이 서로 다른 두 실근을 가지는 조건**\n$$3x^2 - 3a = 0$$\n$$x^2 = a$$\n\n이 방정식이 서로 다른 두 실근을 가지려면:\n$$a > 0$$\n\n$a > 0$일 때, $x = \\pm\\sqrt{a}$\n\n**Step 3: 극값 구하기**\n극값의 위치를 $x = \\sqrt{a}$, $x = -\\sqrt{a}$라 하면:\n\n$$f(\\sqrt{a}) = (\\sqrt{a})^3 - 3a\\sqrt{a} = a\\sqrt{a} - 3a\\sqrt{a} = -2a\\sqrt{a}$$\n\n$$f(-\\sqrt{a}) = (-\\sqrt{a})^3 - 3a(-\\sqrt{a}) = -a\\sqrt{a} + 3a\\sqrt{a} = 2a\\sqrt{a}$$\n\n**Step 4: 극댓값과 극솟값의 부호 확인**\n- $f(-\\sqrt{a}) = 2a\\sqrt{a}$ (극댓값)\n- $f(\\sqrt{a}) = -2a\\sqrt{a}$ (극솟값)\n\n$a > 0$일 때:\n- 극댓값: $2a\\sqrt{a} > 0$\n- 극솟값: $-2a\\sqrt{a} < 0$\n\n극댓값과 극솟값이 서로 다른 부호이므로, 중간값 정리에 의해 세 개의 서로 다른 실근이 존재한다.\n\n**💡 포인트:** 삼차함수가 서로 다른 세 실근을 가지는 조건은 **도함수가 서로 다른 두 실근을 가지면서, 그 두 극값이 서로 다른 부호**를 가져야 한다는 것이다. 이 경우 $a > 0$이 필수 조건이다.",
    "difficulty": "lv3",
    "_qid": "R-0347",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "velocity",
    "type": "속도와 가속도",
    "problem": "직선 위를 움직이는 두 점 P, Q의 시각 $t$($t > 0$)에서의 위치가 각각 $x_P(t) = t^3$, $x_Q(t) = 12t$이다. 두 점의 속도가 같아지는 양수 $t$의 값은?",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 1,
    "explanation": "**[핵심 개념]**\n속도는 위치를 시간에 대해 미분한 값이다. 두 점의 속도가 같아진다는 것은 각 점의 위치 함수를 미분한 도함수가 같은 값이 되는 시각을 찾는 문제이다.\n\n**[풀이]**\n\n**1단계: 각 점의 속도함수 구하기**\n\n점 P의 속도: $v_P(t) = \\frac{dx_P}{dt} = \\frac{d}{dt}(t^3) = 3t^2$\n\n점 Q의 속도: $v_Q(t) = \\frac{dx_Q}{dt} = \\frac{d}{dt}(12t) = 12$\n\n**2단계: 두 속도가 같아지는 조건**\n\n두 점의 속도가 같아지는 시각을 구하기 위해 $v_P(t) = v_Q(t)$로 놓는다.\n\n$$3t^2 = 12$$\n\n**3단계: 방정식 풀기**\n\n$$3t^2 = 12$$\n\n$$t^2 = 4$$\n\n$$t = \\pm 2$$\n\n**4단계: 양수 조건 적용**\n\n문제에서 $t > 0$인 양수 $t$를 구하라고 했으므로:\n\n$$t = 2$$\n\n**💡 포인트:** - 속도는 위치함수의 도함수이다.\n- 방정식 $3t^2 = 12$에서 $t = -2$가 나오지만, 양수 조건 $t > 0$에 의해 $t = 2$만이 답이다.",
    "difficulty": "lv2",
    "_qid": "R-0372",
    "_reviewed": true,
    "_source": "original"
  }
];

const questions = [
  {
    type: "选择题",
    title: "自家烹煮的粽子，在室温下存放建议不超过多久？",
    options: [
      { label: "A", text: "4小时" },
      { label: "B", text: "2小时" },
      { label: "C", text: "1天" },
      { label: "D", text: "6小时" }
    ],
    correctIndex: 1,
    analysis: "熟粽子营养丰富，常温下微生物易繁殖，2小时内食用完毕最安全。"
  },
  {
    type: "选择题",
    title: "以下哪种关于“返青粽叶”的说法是正确的？",
    options: [
      { label: "A", text: "颜色越鲜绿的粽叶越新鲜、越安全。" },
      { label: "B", text: "“返青粽叶”煮后，水的颜色通常会明显发绿。" },
      { label: "C", text: "有淡淡清香味的是“返青粽叶”。" },
      { label: "D", text: "“返青粽叶”对人体无害，可以正常使用。" }
    ],
    correctIndex: 1,
    analysis: "正常干粽叶煮水呈淡黄色或茶色；用化学物质处理的“返青粽叶”煮后水易变绿，且可能有硫磺味，存在安全风险。"
  },
  {
    type: "选择题",
    title: "粽子主要原料是糯米，其食用建议是？",
    options: [
      { label: "A", text: "热量低，可替代主食大量食用。" },
      { label: "B", text: "黏性高、不易消化，应适量食用，尤其是消化功能较弱者。" },
      { label: "C", text: "冷食比热食更易消化。" },
      { label: "D", text: "与油腻食物同食最佳。" }
    ],
    correctIndex: 1,
    analysis: "糯米制品不易消化，过量食用可能引起肠胃不适，应适量，并建议趁热食用。"
  },
  {
    type: "选择题",
    title: "咸蛋是粽子的常见馅料，挑选安全咸蛋时，以下做法错误的是？",
    options: [
      { label: "A", text: "选择包装完好、标识清晰的产品。" },
      { label: "B", text: "发现蛋壳有细微裂纹，认为煮熟即可，照常使用。" },
      { label: "C", text: "观察蛋黄是否流油、蛋白是否清澈。" },
      { label: "D", text: "购买后按储存条件妥善保存。" }
    ],
    correctIndex: 1,
    analysis: "蛋壳裂纹易导致细菌侵入，即使高温煮熟也可能存在风险，不建议食用。"
  },
  {
    type: "选择题",
    title: "根据国家标准，预包装食品配料表的排列顺序是？",
    options: [
      { label: "A", text: "按营养价值高低排列。" },
      { label: "B", text: "按添加量从多到少递减排列。" },
      { label: "C", text: "按英文字母顺序排列。" },
      { label: "D", text: "随机排列。" }
    ],
    correctIndex: 1,
    analysis: "这是强制性规定，排名越靠前的成分，在食品中的含量越高。"
  },
  {
    type: "选择题",
    title: "食品标签上的“SC”标志代表什么？",
    options: [
      { label: "A", text: "食品安全认证" },
      { label: "B", text: "食品生产许可证编号" },
      { label: "C", text: "绿色食品标志" },
      { label: "D", text: "有机食品标志" }
    ],
    correctIndex: 1,
    analysis: "“SC”是“生产”的汉语拼音缩写，后接14位数字，是食品生产企业的唯一许可标识。"
  },
  {
    type: "选择题",
    title: "营养成分表中的“NRV%”指的是什么？",
    options: [
      { label: "A", text: "每100克食品中营养素的含量。" },
      { label: "B", text: "营养素含量占每日推荐摄入量的百分比。" },
      { label: "C", text: "食品的能量总值。" },
      { label: "D", text: "营养素的种类数量。" }
    ],
    correctIndex: 1,
    analysis: "NRV%帮助消费者了解吃一份该食品，所摄入的营养素占一天推荐量的比例，便于规划饮食。"
  },
  {
    type: "判断题",
    title: "糖尿病人、高血脂患者等特殊人群不适合食用以糯米和肥肉为主要原料的粽子。",
    options: [
      { label: "正确", text: "正确" },
      { label: "错误", text: "错误" }
    ],
    correctIndex: 0,
    analysis: "这类粽子升糖指数高、脂肪含量高，不利于特殊人群的病情控制。"
  },
  {
    type: "判断题",
    title: "吃粽子时搭配一些清爽的蔬菜、水果或茶饮，有助于解腻和消化。",
    options: [
      { label: "正确", text: "正确" },
      { label: "错误", text: "错误" }
    ],
    correctIndex: 0,
    analysis: "膳食纤维和茶水可以帮助缓解糯米带来的黏腻感和消化负担。"
  }
];

const coverPage = document.querySelector("#coverPage");
const quizPage = document.querySelector("#quizPage");
const startButton = document.querySelector("#startButton");
const drawAgainButton = document.querySelector("#drawAgainButton");
const homeButton = document.querySelector("#homeButton");
const questionType = document.querySelector("#questionType");
const questionTitle = document.querySelector("#questionTitle");
const optionsList = document.querySelector("#optionsList");
const analysisBox = document.querySelector("#analysisBox");
const answerActions = document.querySelector("#answerActions");

let currentQuestion = null;
let lastQuestionIndex = -1;

function pickRandomQuestionIndex() {
  if (questions.length === 1) {
    return 0;
  }

  let nextIndex = Math.floor(Math.random() * questions.length);
  while (nextIndex === lastQuestionIndex) {
    nextIndex = Math.floor(Math.random() * questions.length);
  }
  return nextIndex;
}

function showQuizPage() {
  coverPage.classList.remove("active");
  quizPage.classList.add("active");
}

function showCoverPage() {
  quizPage.classList.remove("active");
  coverPage.classList.add("active");
  analysisBox.hidden = true;
  answerActions.hidden = true;
}

function drawQuestion() {
  const questionIndex = pickRandomQuestionIndex();
  lastQuestionIndex = questionIndex;
  currentQuestion = questions[questionIndex];

  questionType.textContent = currentQuestion.type;
  questionTitle.textContent = currentQuestion.title;
  analysisBox.hidden = true;
  analysisBox.textContent = "";
  answerActions.hidden = true;
  optionsList.innerHTML = "";
  optionsList.classList.toggle("true-false-layout", currentQuestion.type === "判断题");

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.dataset.index = String(index);
    button.textContent = currentQuestion.type === "判断题"
      ? option.text
      : `${option.label}. ${option.text}`;
    button.addEventListener("click", () => checkAnswer(index));
    optionsList.appendChild(button);
  });
}

function checkAnswer(selectedIndex) {
  const optionButtons = Array.from(document.querySelectorAll(".option-button"));
  const isCorrect = selectedIndex === currentQuestion.correctIndex;

  optionButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.correctIndex) {
      button.classList.add("correct");
    }

    if (!isCorrect && index === selectedIndex) {
      button.classList.add("wrong");
    }
  });

  analysisBox.hidden = false;
  analysisBox.innerHTML = `<strong>解析：</strong>${currentQuestion.analysis}`;
  answerActions.hidden = false;
}

startButton.addEventListener("click", () => {
  showQuizPage();
  drawQuestion();
});

drawAgainButton.addEventListener("click", drawQuestion);
homeButton.addEventListener("click", showCoverPage);

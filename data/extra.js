/* إضافات بعد ما وضّح الدكتور شكل الاختبار النظري:
   أغلبه: عرّف، الفرق بين، عدّد، اختيارات، صح وخطأ، واكتب Algorithm أو Pseudocode أو ارسم Flowchart.
   الجزء العملي (كتابة برامج جافا وتشغيلها وتتبّعها) انتهى، فينزل وزنه هنا بدون حذف أي سلايد.
   هذا الملف يُحمَّل بعد ملفات الشباتر وقبل app.js. */
(function () {
const ch = id => DB.chs.find(c => c.id === id);
const sl = (id, n) => ch(id).slides.find(s => s.n === n);
const addQ = (id, n, q) => { const s = sl(id, n); (s.q = s.q || []).push(q); };
const addT = (id, n, t) => { const s = sl(id, n); (s.tr = s.tr || []).push(t); };

/* ---------- 1) أسئلة الـ Flowchart: نفس خطوات الـ Algorithm في نفس السلايد ---------- */
const I = t => ['I', t], P = t => ['P', t], O = t => ['O', t], R = t => ['R', t], END = ['E'];
const IF = (c, y, n, flip) => ['?', c, y, n, flip]; // Y يسار و N يمين (مثل المثال 5)، و flip يعكسهما (مثل المثال 1)
const IFS = (rows, els) => ['C', rows, els];   // else if متتالية، أو if بدون else
const WH = (c, b) => ['W', c, b];              // حلقة while
const BASE = 'مرسومة بنفس رموز الدكتور في أمثلة ش1.1 (START و STOP بيضاوي، Input متوازي أضلاع، Print بالشكل الهجين، الشرط معيّن)، وبنفس خطوات الـ Algorithm في هذا السلايد.';
const LOOP = ' الحلقة ما لها رسم في سلايدات الدكتور، فرسمتها بالطريقة المعروفة: Y تدخل جسم الحلقة، وسهم يرجع للشرط، و N تطلع من الحلقة.';
function F(id, n, fc, p, note) {
  const a = (sl(id, n).q || []).find(q => q.k === 'algo');
  const q = a.q.replace(/^Write (an|a detailed) algorithm/, 'Draw a flowchart');
  const loop = JSON.stringify(fc).indexOf('"W"') >= 0;
  addQ(id, n, { k: 'flow', q, fc, p, aa: note || (BASE + (loop ? LOOP : '')) });
}

// ش1.1: أمثلة الدكتور نفسها
F('c11', 25, [I('M1, M2, M3, M4'), P('GRADE ← (M1+M2+M3+M4)/4'), IF('IS\nGRADE < 50', [O('"FAIL"')], [O('"PASS"')], true)], 3, 'نفس رسم الدكتور للمثال 1 في سلايد 26.');
F('c11', 28, [I('Lft'), P('Lcm ← Lft x 30'), O('Lcm')], 3, 'نفس رسم الدكتور في سلايد 28.');
F('c11', 31, [I('W, L'), P('A ← L x W'), O('A')], 3, 'نفس رسم الدكتور في سلايد 31.');
F('c11', 34, [I('Ww, Lw, Wn, Ln'), P('Aw ← Ww * Lw'), P('An ← Wn * Ln'), P('A ← Aw - An'), O('A')], 3, 'نفس رسم الدكتور في سلايد 34.');
F('c11', 40, [I('VALUE1, VALUE2'), IF('is\nVALUE1 > VALUE2', [P('MAX ← VALUE1')], [P('MAX ← VALUE2')]), O('"The largest value is", MAX')], 3, 'نفس رسم الدكتور للمثال 5 في سلايد 41.');
// ش2
F('c2', 8, [I('radius'), P('area ← radius * radius * 3.14159'), O('area')], 3);
F('c2', 18, [I('number1, number2, number3'), P('average ← (number1 + number2\n+ number3) / 3'), O('"The average is", average')], 3);
F('c2', 38, [I('N'), IF('is\nN % 2 = 0', [O('"Even"')], [O('"Odd"')])], 3);
F('c2', 39, [I('seconds'), P('minutes ← seconds / 60'), P('remainingSeconds ← seconds % 60'), O('minutes, remainingSeconds')], 2);
F('c2', 44, [I('fahrenheit'), P('celsius ← (5.0 / 9) * (fahrenheit - 32)'), O('celsius')], 3);
// ش3
F('c3', 17, [I('number'), IFS([['is\nnumber % 5 = 0', [O('"HiFive"')]]], []), IFS([['is\nnumber % 2 = 0', [O('"HiEven"')]]], [])], 2);
F('c3', 21, [I('radius'), IF('is\nradius >= 0', [P('area ← radius * radius * 3.14159'), O('area')], [O('"Negative input"')])], 3);
F('c3', 25, [I('score'), IFS([['is\nscore >= 90', [O('"A"')]], ['is\nscore >= 80', [O('"B"')]], ['is\nscore >= 70', [O('"C"')]], ['is\nscore >= 60', [O('"D"')]]], [O('"F"')])], 3);
F('c3', 42, [I('year'), IF('is (year % 4 = 0 AND\nyear % 100 ≠ 0) OR\nyear % 400 = 0', [O('"Leap year"')], [O('"Not a leap year"')])], 3);
// ش4
F('c4', 3, [P('count ← 0'), WH('is\ncount < 100', [O('"Welcome to Java!"'), P('count ← count + 1')])], 3);
F('c4', 23, [P('number ← random integer\nbetween 0 and 100'), P('guess ← -1'), WH('is\nguess ≠ number', [I('guess'), IFS([['is\nguess = number', [O('"Yes, the number is", number')]], ['is\nguess > number', [O('"Your guess is too high"')]]], [O('"Your guess is too low"')])])], 2);
F('c4', 51, [I('n1, n2'), P('gcd ← 1'), P('k ← 2'), WH('is k <= n1\nAND k <= n2', [IFS([['is n1 % k = 0\nAND n2 % k = 0', [P('gcd ← k')]]], []), P('k ← k + 1')]), O('"The GCD is", gcd')], 3);
F('c4', 52, [P('tuition ← 10000'), P('year ← 0'), WH('is\ntuition < 20000', [P('tuition ← tuition * 1.07'), P('year ← year + 1')]), O('"Tuition will be doubled in",\nyear, "years"')], 2);
// ش6
F('c6', 3, [I('i1, i2'), P('result ← 0'), P('i ← i1'), WH('is\ni <= i2', [P('result ← result + i'), P('i ← i + 1')]), O('result')], 2);
// ش7
F('c7', 2, [P('sum ← 0'), P('i ← 0'), WH('is\ni < 100', [I('numbers[i]'), P('sum ← sum + numbers[i]'), P('i ← i + 1')]), P('average ← sum / 100'), P('count ← 0'), P('i ← 0'), WH('is\ni < 100', [IFS([['is\nnumbers[i] > average', [P('count ← count + 1')]]], []), P('i ← i + 1')]), O('average, count')], 3);
F('c7', 39, [P('total ← 0'), P('i ← 0'), WH('is\ni < myList.length', [P('total ← total + myList[i]'), P('i ← i + 1')]), O('total')], 3);
F('c7', 40, [P('max ← myList[0]'), P('i ← 1'), WH('is\ni < myList.length', [IFS([['is\nmyList[i] > max', [P('max ← myList[i]')]]], []), P('i ← i + 1')]), O('max')], 3);
F('c7', 90, [I('list, key'), P('i ← 0'), WH('is\ni < list.length', [IFS([['is\nkey = list[i]', [R('i'), END]]], []), P('i ← i + 1')]), R('-1')], 3);
F('c7', 101, [I('list, key'), P('low ← 0'), P('high ← list.length - 1'), WH('is\nhigh >= low', [P('mid ← (low + high) / 2'), IFS([['is\nkey < list[mid]', [P('high ← mid - 1')]], ['is\nkey = list[mid]', [R('mid'), END]]], [P('low ← mid + 1')])]), R('-1 - low')], 3);
F('c7', 103, [P('i ← 0'), WH('is\ni < list.length - 1', [P('min ← list[i]'), P('minIndex ← i'), P('j ← i + 1'), WH('is\nj < list.length', [IFS([['is\nlist[j] < min', [P('min ← list[j]'), P('minIndex ← j')]]], []), P('j ← j + 1')]), IFS([['is\nminIndex ≠ i', [P('list[minIndex] ← list[i]'), P('list[i] ← min')]]], []), P('i ← i + 1')])], 2);
// ش8
F('c8', 20, [P('row ← 0'), WH('is\nrow < matrix.length', [P('column ← 0'), WH('is column <\nmatrix[row].length', [O('matrix[row][column], " "'), P('column ← column + 1')]), O('new line'), P('row ← row + 1')])], 2);
F('c8', 21, [P('total ← 0'), P('row ← 0'), WH('is\nrow < matrix.length', [P('column ← 0'), WH('is column <\nmatrix[row].length', [P('total ← total + matrix[row][column]'), P('column ← column + 1')]), P('row ← row + 1')]), O('total')], 3);
F('c8', 22, [P('column ← 0'), WH('is column <\nmatrix[0].length', [P('total ← 0'), P('row ← 0'), WH('is\nrow < matrix.length', [P('total ← total + matrix[row][column]'), P('row ← row + 1')]), O('"Sum for column ", column,\n" is ", total'), P('column ← column + 1')])], 3);
F('c8', 24, [P('maxRow ← 0'), P('indexOfMaxRow ← 0'), P('column ← 0'), WH('is column <\nmatrix[0].length', [P('maxRow ← maxRow + matrix[0][column]'), P('column ← column + 1')]), P('row ← 1'), WH('is\nrow < matrix.length', [P('totalOfThisRow ← 0'), P('column ← 0'), WH('is column <\nmatrix[row].length', [P('totalOfThisRow ← totalOfThisRow\n+ matrix[row][column]'), P('column ← column + 1')]), IFS([['is totalOfThisRow\n> maxRow', [P('maxRow ← totalOfThisRow'), P('indexOfMaxRow ← row')]]], []), P('row ← row + 1')]), O('"Row ", indexOfMaxRow, " has the\nmaximum sum of ", maxRow')], 2);
F('c8', 28, [I('answers, keys'), P('i ← 0'), WH('is\ni < answers.length', [P('correctCount ← 0'), P('j ← 0'), WH('is j <\nanswers[i].length', [IFS([['is\nanswers[i][j] = keys[j]', [P('correctCount ← correctCount + 1')]]], []), P('j ← j + 1')]), O('"Student ", i, "\'s correct\ncount is ", correctCount'), P('i ← i + 1')])], 3);

/* ---------- 2) أسئلة «ناتج الكود»: تنزل إلى «احتمال ضعيف» ----------
   إلا الأسطر القصيرة التي تختبر مفهومًا (القسمة، الأولوية، ++، طول المصفوفة…) لأنها تأتي عادة اختيارات أو صح وخطأ. */
const KEEP = { c11: [76], c2: [40, 43, 45, 47], c3b: [20, 25], c4: [11, 28, 34], c6b: [7, 11], c7: [38], c8: [9, 12, 14] };
DB.chs.forEach(c => c.slides.forEach(s => (s.q || []).forEach(q => {
  if (q.k === 'code' && (KEEP[c.id] || []).indexOf(s.n) < 0) q.p = 1;
})));

/* ---------- 3) سلايدات الكود البحت: أهميتها «للفهم فقط» ----------
   سلايد أغلب أسطره كود، وليس فيه سؤال نظري ولا فخ ← ينزل إلى 1. */
DB.chs.forEach(c => c.slides.forEach(s => {
  if (s.skip || s.i < 2 || (s.tr && s.tr.length)) return;
  if ((s.q || []).some(q => q.p > 1)) return;
  const ps = s.p || [], code = ps.filter(p => (typeof p === 'string' ? p : p[0])[0] === '$').length;
  if (code && code * 2 >= ps.length) s.i = 1;
}));

/* ---------- 4) معلومات نظرية في سلايدات مهمة لم يكن عليها سؤال ولا فخ ----------
   الأجوبة كلها من كلام السلايد نفسه. */
// ش1
addT('c1', 21, `الكمبيوتر **لا يفهم لغات البشر**؛ وكل برنامج، بأي لغة كُتب، لازم **يتحول** إلى تعليمات يقدر الكمبيوتر ينفذها.`);
// ش1.1
addQ('c11', 7, { k: 'explain', q: `Why is Java robust?`, a: `- Java compilers can detect many problems that would first show up at execution time in other languages.\n- Java has eliminated certain types of error-prone programming constructs found in other languages.\n- Java has a runtime exception-handling feature to provide programming support for robustness.`, b: 1, p: 2 });
addQ('c11', 12, { k: 'explain', q: `What does it mean that Java is multithreaded?`, a: `Multithread programming is smoothly integrated in Java, whereas in other languages you have to call procedures specific to the operating system to enable multithreading.`, b: 1, p: 2 });
addQ('c11', 13, { k: 'explain', q: `What does it mean that Java is dynamic?`, a: `Java was designed to adapt to an evolving environment. New code can be loaded on the fly without recompilation. There is no need for developers to create, and for users to install, major new software versions. New features can be incorporated transparently as needed.`, b: 1, p: 2 });
addQ('c11', 20, { k: 'list', q: `What does a flowchart show?`, a: `- Shows logic of an algorithm\n- Emphasizes individual steps and their interconnections (e.g. control flow from one action to the next)`, b: 1, p: 2 });
addQ('c11', 32, { k: 'diff', q: `What is the difference between Example 3 (area of a rectangle) and Example 4 (area of a wall with one window)?`, tb: [[`Example 3: area of a rectangle`, `Example 4: area of a wall with one window`], [`Input two values: W, L.`, `Input four values: Ww, Lw, Wn, Ln.`], [`One process: A ← L x W.`, `Three processes: Aw ← Ww * Lw, An ← Wn * Ln, then A ← Aw - An (the window area is subtracted).`]], aa: `السؤال مكتوب في سلايد الدكتور نفسه، والجواب من خطوات المثالين في سلايد 31 و34.`, p: 2 });
// ش2
addQ('c2', 5, { k: 'explain', q: `What does writing a program involve?`, a: `Writing a program involves designing a strategy for solving the problem and then using a programming language to implement that strategy.`, b: 1, p: 2 });
addQ('c2', 22, { k: 'explain', q: `What does the variable declaration tell the compiler?`, a: `To use a variable, you declare it by telling the compiler its name as well as what type of data it can store. The variable declaration tells the compiler to allocate appropriate memory space for the variable based on its data type.`, b: 1, p: 3 });
// ش3
addQ('c3', 8, { k: 'def', q: `Define the boolean data type.`, a: `The boolean data type declares a variable with the value either true or false.`, b: 1, p: 3 });
addQ('c3', 19, { k: 'explain', q: `When do you use a two-way if-else statement?`, a: `When you want to take alternative actions when the condition is false. The actions that a two-way if-else statement specifies differ based on whether the condition is true or false.`, b: 2, p: 2 });
addQ('c3', 22, { k: 'def', q: `What is a nested if statement?`, a: `An if statement can be inside another if statement to form a nested if statement.`, b: 1, p: 3 });
addT('c3', 37, `العامل **!** يعكس القيمة: لو p = true فإن !p = false، ولو p = false فإن !p = true.`);
// ش3 ب
addQ('c3b', 2, { k: 'explain', q: `Why do we need the switch statement?`, a: `The if statement makes selections based on a single true or false condition. To fully account for all the cases, nested if statements were used, and overuse of nested if statements makes a program difficult to read.`, b: 2, p: 2 });
addQ('c3b', 4, { k: 'explain', q: `How does the switch statement work?`, a: `The switch statement evaluates an expression, then attempts to match the result to one of several possible cases. Each case contains a value and a list of statements. The flow of control transfers to the statement associated with the first case value that matches.`, b: 2, p: 3 });
addQ('c3b', 22, { k: 'def', q: `What do operator precedence and associativity determine?`, a: `Operator precedence and associativity determine the order in which operators are evaluated.`, b: 1, p: 3 });
// ش4
addQ('c4', 5, { k: 'def', q: `What is a loop (repetition statement)?`, a: `A loop, or repetition statement, allows us to execute a programming statement over and over again. Like a conditional, a loop is based on a boolean expression that determines how many times the statement is executed.`, b: 1, p: 3 });
addQ('c4', 7, { k: 'def', q: `Define the while loop.`, a: `A while loop repeats a statement or group of statements while a given condition is true. It tests the condition before executing the loop body.`, b: 2, p: 3 });
addT('c4', 10, `في while: لما يصير الشرط **false** ينتقل التحكم إلى **السطر اللي بعد الحلقة مباشرة**.`);
addT('c4', 26, `while تفحص الشرط **قبل** الجسم، و do-while شرطها **في نهاية** الجسم.`);
addT('c4', 37, `في for: إذا الشرط false **لا يُنفَّذ** جسم الحلقة أبدًا، وينتقل التحكم لما بعد الحلقة.`);
addT('c4', 39, `في for: بعد تنفيذ الجسم يرجع التحكم إلى جملة **update**، وهذه الجملة **ممكن تكون فارغة** مع فاصلة منقوطة.`);
// ش6
addQ('c6', 12, { k: 'def', q: `What is the method body?`, a: `The method body defines what the method does with the statements.`, b: 1, p: 2 });
addT('c6', 19, `رأس main دائمًا نفسه: **public static void main(String[] args)**، و String[] تعني أن المعامل **مصفوفة من String**.`);
addQ('c6', 21, { k: 'explain', q: `What happens to the flow of control when a method is invoked?`, a: `When the method is invoked, the values of the arguments are passed to the parameters, and the flow of control transfers to the method, which is executed. When its return statement is executed, the method returns the control to its caller.`, b: 2, p: 2 });
// ش6 ب
addT('c6b', 6, `إذا كان الوسيط **متغيرًا**، تُمرَّر **قيمته** إلى المعامل (pass-by-value).`);
addT('c6b', 17, `المتغير المعرَّف **داخل جسم for** نطاقه داخل جسم الحلقة فقط، من مكان تعريفه حتى نهاية الكتلة.`);
// ش7
addT('c7', 7, `myList هو **متغير مرجع** (reference) يشير للمصفوفة، وليس المصفوفة نفسها.`);
// ش8
addQ('c8', 5, { k: 'code', q: `Write the syntax for declaring a two-dimensional array, with an example.`, a: `elementType[][] arrayRefVar;\nor elementType arrayRefVar[][]; // Allowed, but not preferred\nExample: int[][] matrix;`, b: 2, p: 2 });
})();

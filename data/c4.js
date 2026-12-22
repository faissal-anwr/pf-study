DB.ch({
id:'c4', no:4, tab:'ش4', short:'الحلقات', pdf:'5-Chapter 4.1 Loops.pdf',
t:'Loops', ta:'الحلقات (التكرار)',
intro:`الحلقات الثلاث while و do-while و for، الفرق بينها ومتى تستخدم كل واحدة، الأخطاء الشائعة (الفاصلة المنقوطة)، و break و continue. للـ Algorithm: طباعة رسالة 100 مرة، القاسم المشترك الأكبر، مضاعفة الرسوم الدراسية، تخمين الرقم.`,
slides:[
{n:1, t:`Chapter 5 Loops`, ta:`الحلقات`, i:0, skip:`صفحة الغلاف (مكتوب Chapter 5 حسب ترقيم الكتاب، وهو ش4 في ترتيب الدكتور).`},
{n:2, t:`Introduction`, ta:`مقدمة`, i:2,
p:[[`Suppose that you need to display a string (e.g., Welcome to Java!) a hundred times. It would be tedious to have to write the following statement a hundred times:`,`افترض أنك تحتاج أن تعرض نصًا (مثل Welcome to Java!) مئة مرة. سيكون مملًا أن تكتب الجملة التالية مئة مرة:`],
[`$System.out.println("Welcome to Java!");
System.out.println("Welcome to Java!");
...
System.out.println("Welcome to Java!");   // 100 times`,`نفس الجملة مكررة 100 مرة.`],
[`So, how do you solve this problem?`,`إذن كيف تحل هذه المشكلة؟`]]},
{n:3, t:`Introduction (loop)`, ta:`مقدمة (الحلقة)`, i:3,
p:[[`Java provides a powerful construct called a loop that controls how many times an operation or a sequence of operations is performed in succession.`,`جافا توفر تركيبًا قويًا اسمه الحلقة (loop)، يتحكم في عدد مرات تنفيذ عملية أو سلسلة عمليات متتالية.`],
[`Using a loop statement, you simply tell the computer to display a string a hundred times without having to code the print statement a hundred times, as follows:`,`باستخدام جملة حلقة، تخبر الحاسب ببساطة أن يعرض النص مئة مرة بدون أن تكتب جملة الطباعة مئة مرة، هكذا:`],
[`$int count = 0;
while (count < 100) {
  System.out.println("Welcome to Java!");
  count++;
}`,`العداد يبدأ من 0، وطالما أقل من 100 نطبع ونزيده واحدًا.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to display "Welcome to Java!" a hundred times.`, code:`• Set count to 0
• while count is less than 100
      Print "Welcome to Java!"
      Add 1 to count`, aa:`مسألة السلايد. لا توجد في سلايدات الدكتور صيغة خاصة لحلقات الخوارزمية، فكُتبت while … endwhile على نمط if … endif عنده.`, p:3},
{k:'algo', q:`Write an algorithm to display "Welcome to Java!" a hundred times.`, code:`Step 1: count ← 0
Step 2: while (count < 100) do
            Print "Welcome to Java!"
            count ← count + 1
        endwhile`, p:3}
]},
{n:4, t:`Introduction (types of loops)`, ta:`مقدمة (أنواع الحلقات)`, i:3,
p:[[`Loops are constructs that control repeated executions of a block of statements.`,`الحلقات تراكيب تتحكم في التنفيذ المتكرر لكتلة من الجمل.`],
[`The concept of looping is fundamental to programming.`,`مفهوم التكرار أساسي في البرمجة.`],
[`Java provides three types of loop statements: while loops, do-while loops, and for loops.`,`جافا توفر ثلاثة أنواع من جمل التكرار: while و do-while و for.`]],
q:[
{k:'def', q:`Define loops.`, a:`Loops are constructs that control repeated executions of a block of statements.`, aa:`تراكيب تتحكم في التنفيذ المتكرر لكتلة جمل.`, b:1, p:3},
{k:'list', q:`List the three types of loop statements in Java.`, a:`- while loops\n- do-while loops\n- for loops`, b:1, p:3}
]},
{n:5, t:`Repetitions`, ta:`التكرار`, i:2,
p:[[`A loop, or repetition statement, allows us to execute a programming statement over and over again.`,`الحلقة، أو جملة التكرار، تسمح لنا بتنفيذ جملة برمجية مرة بعد مرة.`],
[`Like a conditional, a loop is based on a boolean expression that determines how many times the statement is executed.`,`مثل الجملة الشرطية، الحلقة تعتمد على تعبير منطقي يحدد كم مرة تُنفذ الجملة.`],
[`Java has three types of loop statements: the while statement, the do-while statement, and the for statement. Each type of loop statement has unique characteristics that distinguish it from the others.`,`جافا فيها ثلاثة أنواع: while و do-while و for. ولكل نوع خصائص فريدة تميّزه عن غيره.`]]},
{n:6, t:`Repetitions (conditions)`, ta:`التكرار (الشروط)`, i:1,
p:[[`The boolean expressions on which conditionals and loops are based use equality operators, relational operators, and logical operators to make decisions.`,`التعابير المنطقية التي تعتمد عليها الشروط والحلقات تستخدم عوامل المساواة والمقارنة والعوامل المنطقية لاتخاذ القرارات.`],
[`We cover the while statement, explore do-while loops and for loops in this Chapter.`,`نشرح في هذا الشابتر while ثم do-while ثم for.`]]},
{n:7, t:`Loops (while)`, ta:`الحلقات (while)`, i:3,
p:[[`A loop statement allows us to execute a statement or group of statements multiple times.`,`جملة الحلقة تسمح لنا بتنفيذ جملة أو مجموعة جمل عدة مرات.`],
[`**while Loops:** Repeats a statement or group of statements while a given condition is true. It tests the condition before executing the loop body.`,`**حلقة while:** تكرر جملة أو مجموعة جمل طالما الشرط صحيح. تفحص الشرط قبل تنفيذ جسم الحلقة.`]]},
{n:8, t:`Loops (do-while, for, break, continue)`, ta:`الحلقات (do-while و for و break و continue)`, i:3,
p:[[`**do-while Loops:** Like a while statement, except that it tests the condition at the end of the loop body.`,`**حلقة do-while:** مثل while، إلا أنها تفحص الشرط في نهاية جسم الحلقة.`],
[`**for Loops:** Execute a sequence of statements multiple times and abbreviates the code that manages the loop variable.`,`**حلقة for:** تنفّذ سلسلة جمل عدة مرات وتختصر الكود الذي يدير متغير الحلقة.`],
[`**break statement:** Terminates the loop or switch statement and transfers execution to the statement immediately following the loop or switch.`,`**جملة break:** تنهي الحلقة أو جملة switch وتنقل التنفيذ إلى الجملة التي بعدها مباشرة.`],
[`**continue statement:** Causes the loop to skip the remainder of its body and immediately retest its condition prior to reiterating.`,`**جملة continue:** تجعل الحلقة تتخطى باقي جسمها وتعيد فحص الشرط فورًا قبل التكرار التالي.`]],
q:[{k:'def', q:`Define each of: while loop, do-while loop, for loop, break statement, continue statement.`, a:`- **while loop:** repeats a statement or group of statements while a given condition is true. It tests the condition before executing the loop body.\n- **do-while loop:** like a while statement, except that it tests the condition at the end of the loop body.\n- **for loop:** executes a sequence of statements multiple times and abbreviates the code that manages the loop variable.\n- **break statement:** terminates the loop or switch statement and transfers execution to the statement immediately following the loop or switch.\n- **continue statement:** causes the loop to skip the remainder of its body and immediately retest its condition prior to reiterating.`, aa:`خمسة تعاريف قصيرة من سلايدين متتاليين.`, b:1, p:3}]},
{n:9, t:`while Loop`, ta:`حلقة while`, i:2,
p:[[`A while loop executes statements repeatedly while the condition is true.`,`حلقة while تنفّذ الجمل بشكل متكرر طالما الشرط صحيح.`]]},
{n:10, t:`while Loop (how it works)`, ta:`كيف تعمل while`, i:3,
p:[[`A while loop statement in Java programming language repeatedly executes a target statement as long as a given condition is true.`,`جملة while في جافا تنفّذ الجملة المستهدفة مرارًا طالما الشرط المعطى صحيح.`],
[`When executing, if the boolean_expression result is true, then the actions inside the loop will be executed. This will continue as long as the expression result is true.`,`عند التنفيذ، إذا كان ناتج التعبير المنطقي true، تُنفذ الأفعال داخل الحلقة، ويستمر ذلك طالما الناتج true.`],
[`When the condition becomes false, program control passes to the line immediately following the loop.`,`عندما يصبح الشرط false، ينتقل التحكم إلى السطر الذي يلي الحلقة مباشرة.`]]},
{n:11, t:`while Loop Flow Chart`, ta:`خريطة تدفق while`, i:3, img:1,
p:[[`$while (loop-continuation-condition) {
  // loop-body;
  Statement(s);
}`,`الصيغة العامة لحلقة while.`],
[`$int count = 0;
while (count < 100) {
  System.out.println("Welcome to Java!");
  count++;
}`,`مثال: طباعة الرسالة 100 مرة.`]],
q:[{k:'code', q:`Write the syntax of the while loop.`, code:`while (loop-continuation-condition) {
  // loop-body;
  Statement(s);
}`, b:1, p:2}]},
{n:12, t:`while Loop (may never run)`, ta:`while قد لا تعمل أبدًا`, i:3,
p:[[`However, unlike the if statement, after the body is executed, the condition is evaluated again. If it is still true, the body is executed again.`,`لكن على عكس جملة if، بعد تنفيذ الجسم يُفحص الشرط مرة أخرى. إذا كان لا يزال صحيحًا، يُنفذ الجسم مرة أخرى.`],
[`Here, key point of the while loop is that the loop might not ever run.`,`النقطة المهمة في حلقة while أن الحلقة قد لا تعمل أبدًا.`],
[`When the expression is tested and the result is false, the loop body will be skipped and the first statement after the while loop will be executed.`,`عندما يُفحص التعبير ويكون الناتج false، يُتخطى جسم الحلقة وتُنفذ أول جملة بعدها.`]],
tr:[`حلقة while <b>قد لا تعمل ولا مرة</b> (إذا كان الشرط false من البداية).`]},
{n:13, t:`Trace while Loop`, ta:`تتبع حلقة while`, i:2,
p:[[`$int count = 0;
while (count < 2) {
  System.out.println("Welcome to Java!");
  count++;
}`,`تتبع الحلقة مع count < 2.`]],
x:`التتبع في السلايدات 13 إلى 21: count = 0 ← الشرط صح ← طباعة ← count = 1 ← الشرط صح ← طباعة ← count = 2 ← الشرط خطأ ← الخروج. الرسالة تُطبع <b>مرتين</b>.`,
q:[{k:'code', q:`How many times is "Welcome to Java!" printed? int count = 0; while (count < 2) { System.out.println("Welcome to Java!"); count++; }`, a:`2 times. count is 0 then 1; when count becomes 2, (count < 2) is false and the loop exits.`, b:2, p:2}]},
{n:14, t:`Trace while Loop, cont.`, ta:`تتبع while`, i:1, img:1, skip:`(count < 2) صحيح.`},
{n:15, t:`Trace while Loop, cont.`, ta:`تتبع while`, i:1, img:1, skip:`طباعة Welcome to Java.`},
{n:16, t:`Trace while Loop, cont.`, ta:`تتبع while`, i:1, img:1, skip:`زيادة count، الآن 1.`},
{n:17, t:`Trace while Loop, cont.`, ta:`تتبع while`, i:1, img:1, skip:`(count < 2) ما زال صحيحًا لأن count = 1.`},
{n:18, t:`Trace while Loop, cont.`, ta:`تتبع while`, i:1, img:1, skip:`طباعة Welcome to Java.`},
{n:19, t:`Trace while Loop, cont.`, ta:`تتبع while`, i:1, img:1, skip:`زيادة count، الآن 2.`},
{n:20, t:`Trace while Loop, cont.`, ta:`تتبع while`, i:1, img:1, skip:`(count < 2) خطأ لأن count = 2.`},
{n:21, t:`Trace while Loop`, ta:`تتبع while`, i:1, img:1, skip:`الخروج من الحلقة وتنفيذ الجملة التالية.`},
{n:22, t:`Problem: Repeat Addition Until Correct`, ta:`مسألة: كرر الجمع حتى يصح الجواب`, i:1,
p:[[`Recall that Listing 3.1 AdditionQuiz.java gives a program that prompts the user to enter an answer for a question on addition of two single digits. Using a loop, you can now rewrite the program to let the user enter a new answer until it is correct.`,`تذكّر برنامج AdditionQuiz الذي يطلب جواب سؤال جمع رقمين من خانة واحدة. باستخدام حلقة، تقدر الآن إعادة كتابته ليسمح للمستخدم بإدخال جواب جديد حتى يكون صحيحًا.`]]},
{n:23, t:`Problem: Guessing Numbers`, ta:`مسألة: تخمين الرقم`, i:3,
p:[[`Write a program that randomly generates an integer between 0 and 100, inclusive. The program prompts the user to enter a number continuously until the number matches the randomly generated number.`,`اكتب برنامجًا يولّد عشوائيًا عددًا صحيحًا بين 0 و 100 (شاملًا). البرنامج يطلب من المستخدم إدخال رقم باستمرار حتى يطابق الرقم المولّد.`],
[`For each user input, the program tells the user whether the input is too low or too high, so the user can choose the next input intelligently.`,`لكل إدخال، يخبر البرنامج المستخدم هل رقمه منخفض جدًا أو مرتفع جدًا، ليختار الإدخال التالي بذكاء.`]],
q:[
{k:'pseudo', q:`Write a pseudocode for the guessing numbers problem.`, code:`• Generate a random number between 0 and 100
• Repeat
      Input a guess
      if guess equals the number, Print "Yes, the number is" number
      else if guess is greater than the number, Print "Your guess is too high"
      else Print "Your guess is too low"
  until guess equals the number`, p:2, w:`مسألة السلايد نفسها`},
{k:'algo', q:`Write an algorithm for the guessing numbers problem.`, code:`Step 1: number ← random integer between 0 and 100
Step 2: guess ← -1
Step 3: while (guess ≠ number) do
            Input guess
            if (guess = number) then
                Print "Yes, the number is", number
            else if (guess > number) then
                Print "Your guess is too high"
            else
                Print "Your guess is too low"
            endif
        endwhile`, p:2}
]},
{n:24, t:`Problem: An Advanced Math Learning Tool`, ta:`مسألة: أداة تعلم الطرح المتقدمة`, i:1,
p:[[`The Math subtraction learning tool program generates just one question for each run. You can use a loop to generate questions repeatedly. This example gives a program that generates five questions and reports the number of the correct answers after a student answers all five questions.`,`برنامج تعلم الطرح يولّد سؤالًا واحدًا فقط في كل تشغيل. تقدر استخدام حلقة لتوليد الأسئلة بشكل متكرر. هذا المثال برنامج يولّد خمسة أسئلة ويبلّغ عن عدد الإجابات الصحيحة بعد أن يجيب الطالب عن الخمسة.`]]},
{n:25, t:`do-while Loop`, ta:`حلقة do-while`, i:3,
p:[[`A do-while loop is the same as a while loop except that it executes the loop body first and then checks the loop continuation condition.`,`حلقة do-while مثل حلقة while، إلا أنها تنفّذ جسم الحلقة أولًا ثم تفحص شرط الاستمرار.`]],
q:[{k:'def', q:`Define the do-while loop.`, a:`A do-while loop is the same as a while loop except that it executes the loop body first and then checks the loop continuation condition.`, b:1, p:3}]},
{n:26, t:`do-while Loop (condition at the end)`, ta:`do-while (الشرط في النهاية)`, i:2,
p:[[`While statement first examines its condition, then executes its body if that condition is true.`,`جملة while تفحص الشرط أولًا، ثم تنفّذ جسمها إذا كان صحيحًا.`],
[`The do statement is similar to the while statement except that its termination condition is at the end of the loop body.`,`جملة do تشبه while إلا أن شرط إنهائها في نهاية جسم الحلقة.`]]},
{n:27, t:`do-while Loop (at least once)`, ta:`do-while (مرة واحدة على الأقل)`, i:3,
p:[[`Like the while loop, the do loop executes the statement in the loop body until the condition becomes false.`,`مثل حلقة while، حلقة do تنفّذ جسمها حتى يصبح الشرط false.`],
[`The condition is written at the end of the loop to indicate that it is not evaluated until the loop body is executed.`,`الشرط مكتوب في نهاية الحلقة ليدل أنه لا يُفحص إلا بعد تنفيذ جسم الحلقة.`],
[`Note that the body of a do loop is always executed at least once.`,`لاحظ أن جسم حلقة do يُنفذ دائمًا مرة واحدة على الأقل.`]],
q:[{k:'diff', q:`What is the difference between the while loop and the do-while loop?`, tb:[[`while loop`,`do-while loop`],[`Tests the condition before executing the loop body.`,`Executes the loop body first, then tests the condition at the end.`],[`The loop might not ever run (if the condition is false at the start).`,`The body is always executed at least once.`],[`while (condition) { body }`,`do { body } while (condition);`]], aa:`while تفحص أولًا وقد لا تعمل؛ do-while تعمل أولًا ومرة على الأقل.`, b:2, p:3, w:`أشهر سؤال «الفرق بين» في هذا الشابتر`}],
tr:[`do-while تُنفذ <b>مرة واحدة على الأقل</b> دائمًا.`]},
{n:28, t:`do-while Loop (syntax)`, ta:`صيغة do-while`, i:3, img:1,
p:[[`$do {
  // Loop body;
  Statement(s);
} while (loop-continuation-condition);`,`الصيغة العامة: الجسم ثم while والشرط ثم فاصلة منقوطة.`],
[`Notice that the Boolean expression appears at the end of the loop, so the statements in the loop execute once before the Boolean is tested.`,`لاحظ أن التعبير المنطقي يظهر في نهاية الحلقة، فتُنفذ الجمل مرة قبل فحصه.`]],
q:[{k:'code', q:`Write the syntax of the do-while loop.`, code:`do {
  // Loop body;
  Statement(s);
} while (loop-continuation-condition);`, b:1, p:2}],
tr:[`في do-while الفاصلة المنقوطة بعد <b>while (…);</b> <b>مطلوبة</b>.`]},
{n:29, t:`do-while Loop (repeats)`, ta:`do-while (التكرار)`, i:1,
p:[[`If the Boolean expression is true, the control jumps back up to do statement, and the statements in the loop execute again.`,`إذا كان التعبير المنطقي true، يقفز التحكم إلى جملة do، وتُنفذ جمل الحلقة مرة أخرى.`],
[`This process repeats until the Boolean expression is false.`,`تتكرر هذه العملية حتى يصبح التعبير المنطقي false.`]]},
{n:30, t:`do-while Loop (1 to 5)`, ta:`do-while (من 1 إلى 5)`, i:2,
p:[[`The following code prints the numbers from 1 to 5 using a do loop.`,`الكود التالي يطبع الأرقام من 1 إلى 5 باستخدام حلقة do.`],
[`$int count = 0;
do
{
  count++;
  System.out.println(count);
}
while (count < 5);`,`يزيد count ثم يطبعه، ويستمر طالما count أقل من 5.`]]},
{n:31, t:`The Do-while Loop Example`, ta:`مثال do-while`, i:2, img:1,
p:[[`$int x = 10;
do {
  System.out.print("value of x : " + x);
  x++;
  System.out.print("\n");
} while (x < 20);`,`يطبع x من 10 إلى 19.`],
[`Output: value of x : 10 … value of x : 19`,`الناتج: value of x : 10 حتى value of x : 19`]],
q:[{k:'code', q:`What is the output of: int x = 10; do { System.out.print("value of x : " + x); x++; System.out.print("\\n"); } while (x < 20);`, a:`It prints "value of x : 10" up to "value of x : 19", each on a new line (10 lines).`, b:1, p:2}],
tr:[`لو كانت x = 25 من البداية، do-while تطبع <b>مرة واحدة</b> (value of x : 25)، أما while فلا تطبع شيئًا.`]},
{n:32, t:`for Loops`, ta:`حلقة for`, i:3,
p:[[`A for loop is a repetition control structure that allows you to efficiently write a loop that needs to be executed a specific number of times.`,`حلقة for تركيب تحكم تكراري يسمح لك بكتابة حلقة بكفاءة عندما تحتاج أن تُنفذ عددًا محددًا من المرات.`],
[`A for loop is useful when you know how many times a task is to be repeated.`,`حلقة for مفيدة عندما تعرف كم مرة ستتكرر المهمة.`]],
q:[{k:'def', q:`Define the for loop.`, a:`A for loop is a repetition control structure that allows you to efficiently write a loop that needs to be executed a specific number of times. It is useful when you know how many times a task is to be repeated.`, b:1, p:3}]},
{n:33, t:`for Loops (header)`, ta:`رأس حلقة for`, i:3,
p:[[`Before the loop begins, the header of a for loop contains three parts separated by semicolons.`,`قبل أن تبدأ الحلقة، رأس حلقة for فيه ثلاثة أجزاء مفصولة بفواصل منقوطة.`],
[`1. The first part of the header is called the initialization.`,`1. الجزء الأول يسمى التهيئة (initialization).`],
[`2. The second part of the header is the boolean condition.`,`2. الجزء الثاني هو الشرط المنطقي.`],
[`3. The third part of the header, which is called the increment.`,`3. الجزء الثالث يسمى الزيادة (increment).`]],
q:[{k:'list', q:`List the three parts of the for loop header.`, a:`1. The initialization\n2. The boolean condition\n3. The increment (action after each iteration)\nThey are separated by semicolons.`, b:1, p:3}],
tr:[`أجزاء رأس for مفصولة بـ <b>;</b> (فاصلة منقوطة)، وليس بفاصلة عادية.`]},
{n:34, t:`for Loops (syntax)`, ta:`صيغة حلقة for`, i:3, img:1,
p:[[`$for (initial-action; loop-continuation-condition; action-after-each-iteration) {
  // loop body;
  Statement(s);
}`,`الصيغة العامة لحلقة for.`],
[`$int i;
for (i = 0; i < 100; i++) {
  System.out.println("Welcome to Java!");
}`,`طباعة الرسالة 100 مرة بحلقة for.`],
[`A for loop performs an initial action once, then repeatedly executes the statements in the loop body, and performs an action after an iteration when the loop-continuation-condition evaluates to true.`,`حلقة for تنفّذ الفعل الابتدائي مرة واحدة، ثم تنفّذ جسم الحلقة مرارًا، وتنفّذ فعلًا بعد كل دورة، طالما شرط الاستمرار true.`]],
q:[{k:'code', q:`Write the syntax of the for loop.`, code:`for (initial-action; loop-continuation-condition; action-after-each-iteration) {
  // loop body;
  Statement(s);
}`, b:1, p:2}]},
{n:35, t:`Trace for Loop (initialization)`, ta:`تتبع for (التهيئة)`, i:2, img:1,
p:[[`The initialization step is executed first, and only once. This step allows you to declare and initialize any loop control variables and this step ends with a semi colon (;).`,`خطوة التهيئة تُنفذ أولًا، ومرة واحدة فقط. تسمح لك بتعريف متغيرات التحكم في الحلقة وإعطائها قيمًا، وتنتهي بفاصلة منقوطة.`]],
tr:[`التهيئة تُنفذ <b>مرة واحدة فقط</b>.`]},
{n:36, t:`Trace for Loop, cont.`, ta:`تتبع for`, i:1, img:1, skip:`تنفيذ التهيئة: i الآن 0.`},
{n:37, t:`Trace for Loop (condition)`, ta:`تتبع for (الشرط)`, i:2, img:1,
p:[[`Next, the Boolean expression is evaluated. If it is true, the body of the loop is executed. If it is false, the body of the loop will not be executed and control jumps to the next statement past the for loop.`,`بعدها يُحسب التعبير المنطقي. إذا كان true يُنفذ جسم الحلقة. وإذا كان false لا يُنفذ الجسم، وينتقل التحكم إلى الجملة بعد حلقة for.`]]},
{n:38, t:`Trace for Loop, cont.`, ta:`تتبع for`, i:1, img:1, skip:`طباعة Welcome to Java.`},
{n:39, t:`Trace for Loop (update)`, ta:`تتبع for (التحديث)`, i:2, img:1,
p:[[`After the body of the for loop gets executed, the control jumps back up to the update statement. This statement allows you to update any loop control variables. This statement can be left blank with a semicolon at the end.`,`بعد تنفيذ جسم الحلقة، يقفز التحكم إلى جملة التحديث. هذه الجملة تسمح بتحديث متغيرات التحكم، ويمكن تركها فارغة مع فاصلة منقوطة.`]]},
{n:40, t:`Trace for Loop (repeat)`, ta:`تتبع for (التكرار)`, i:2, img:1,
p:[[`The Boolean expression is now evaluated again. If it is true, the loop executes and the process repeats (body of loop, then update step, then Boolean expression). After the Boolean expression is false, the for loop terminates.`,`الآن يُحسب التعبير المنطقي مرة أخرى. إذا كان true تتكرر العملية (الجسم، ثم التحديث، ثم الشرط). وعندما يصبح false تنتهي الحلقة.`]],
q:[{k:'explain', q:`Explain the order of execution of a for loop.`, a:`1. The initialization step is executed first, and only once.\n2. The Boolean condition is evaluated. If it is false, control jumps to the statement after the loop.\n3. If it is true, the body of the loop is executed.\n4. Control jumps to the update statement.\n5. The condition is evaluated again, and the process repeats until the condition is false.`, b:2, p:3, w:`السلايدات 35 و 37 و 39 و 40`}]},
{n:41, t:`Trace for Loop, cont.`, ta:`تتبع for`, i:1, img:1, skip:`طباعة Welcome to Java.`},
{n:42, t:`Trace for Loop, cont.`, ta:`تتبع for`, i:1, img:1, skip:`تنفيذ التحديث: i الآن 2.`},
{n:43, t:`Trace for Loop, cont.`, ta:`تتبع for`, i:1, img:1, skip:`(i < 2) خطأ لأن i = 2.`},
{n:44, t:`Trace for Loop, cont.`, ta:`تتبع for`, i:1, img:1, skip:`الخروج من الحلقة وتنفيذ الجملة التالية.`},
{n:45, t:`Caution (semicolon after for)`, ta:`تنبيه (فاصلة منقوطة بعد for)`, i:3,
p:[[`Adding a semicolon at the end of the for clause before the loop body is a common mistake, as shown below:`,`إضافة فاصلة منقوطة في نهاية سطر for قبل جسم الحلقة خطأ شائع، كما يلي:`],
[`$for (int i=0; i<10; i++);   // Wrong: Logic Error
{
  System.out.println("i is " + i);
}`,`الفاصلة المنقوطة تجعل جسم الحلقة فارغًا، فالكتلة لا تتكرر.`]],
tr:[`<b>for (…);</b> = خطأ <b>منطقي</b> (Logic Error).`]},
{n:46, t:`Caution, cont.`, ta:`تنبيه (تكملة)`, i:3,
p:[[`Similarly, the following loop is also wrong:`,`وبالمثل، الحلقة التالية خاطئة أيضًا:`],
[`$int i=0;
while (i < 10);   // Wrong: Logic Error
{
  System.out.println("i is " + i);
  i++;
}`,`الفاصلة المنقوطة بعد while تجعل الحلقة لا تنتهي (i لا تزيد أبدًا).`],
[`In the case of the do loop, the following semicolon is needed to end the loop.`,`في حالة حلقة do، الفاصلة المنقوطة التالية مطلوبة لإنهاء الحلقة.`],
[`$int i=0;
do {
  System.out.println("i is " + i);
  i++;
} while (i<10);   // Correct`,`هنا الفاصلة المنقوطة صحيحة.`]],
tr:[`الفاصلة المنقوطة بعد <b>while (…)</b> خطأ في while، لكنها <b>صحيحة ومطلوبة</b> في نهاية do-while.`]},
{n:47, t:`Which Loop to Use?`, ta:`أي حلقة نستخدم؟`, i:2, img:1,
p:[[`The three forms of loop statements, while, do-while, and for, are expressively equivalent; that is, you can write a loop in any of these three forms.`,`الأشكال الثلاثة while و do-while و for متكافئة في التعبير؛ أي تقدر تكتب الحلقة بأي واحد منها.`],
[`For example, a while loop in (a) can always be converted into the following for loop in (b):`,`مثلًا، حلقة while في (أ) يمكن دائمًا تحويلها إلى حلقة for في (ب):`],
[`$while (loop-continuation-condition) {   // (a)
  // Loop body
}
for ( ; loop-continuation-condition; ) {   // (b)
  // Loop body
}`,`while بشرطها فقط = for بجزأين فارغين.`],
[`A for loop in (a) can generally be converted into the following while loop in (b) except in certain special cases:`,`وحلقة for في (أ) يمكن عمومًا تحويلها إلى while في (ب) إلا في حالات خاصة:`],
[`$for (initial-action; loop-continuation-condition; action-after-each-iteration) {
  // Loop body;
}
// Equivalent
initial-action;
while (loop-continuation-condition) {
  // Loop body;
  action-after-each-iteration;
}`,`التهيئة قبل while، والتحديث في آخر جسمها.`]],
tr:[`الحلقات الثلاث <b>متكافئة</b> (expressively equivalent).`]},
{n:48, t:`Recommendations`, ta:`توصيات: متى نستخدم كل حلقة`, i:3,
p:[[`Use the one that is most intuitive and comfortable for you.`,`استخدم الحلقة الأسهل والأوضح لك.`],
[`In general, a for loop may be used if the number of repetitions is known, as, for example, when you need to print a message 100 times.`,`عمومًا، حلقة for تُستخدم إذا كان عدد التكرارات معروفًا، مثل طباعة رسالة 100 مرة.`],
[`A while loop may be used if the number of repetitions is not known, as in the case of reading the numbers until the input is 0.`,`حلقة while تُستخدم إذا كان عدد التكرارات غير معروف، مثل قراءة أرقام حتى يكون الإدخال 0.`],
[`A do-while loop can be used to replace a while loop if the loop body has to be executed before testing the continuation condition.`,`حلقة do-while تُستخدم بدل while إذا كان جسم الحلقة يجب أن يُنفذ قبل فحص شرط الاستمرار.`]],
q:[{k:'diff', q:`When do we use a for loop, a while loop and a do-while loop?`, tb:[[`for loop`,`while loop`,`do-while loop`],[`When the number of repetitions is known (e.g. print a message 100 times).`,`When the number of repetitions is not known (e.g. read numbers until the input is 0).`,`When the loop body has to be executed before testing the continuation condition.`]], b:1, p:3}]},
{n:49, t:`Nested Loops`, ta:`الحلقات المتداخلة`, i:2,
p:[[`Problem: Write a program that uses nested for loops to print a multiplication table.`,`مسألة: اكتب برنامجًا يستخدم حلقات for متداخلة لطباعة جدول الضرب.`]],
x:`حلقة خارجية للصفوف (i من 1 إلى 9) وحلقة داخلية للأعمدة (j من 1 إلى 9)، وتُطبع i * j. الحلقة الداخلية تكتمل كلها في كل دورة من الخارجية.`},
{n:50, t:`Minimizing Numerical Errors`, ta:`تقليل الأخطاء العددية`, i:1,
p:[[`Numeric errors involving floating-point numbers are inevitable. This section discusses how to minimize such errors through an example.`,`الأخطاء العددية في الأعداد العشرية لا يمكن تجنبها. هذا الجزء يناقش كيف نقللها بمثال.`],
[`Here is an example that sums a series that starts with 0.01 and ends with 1.0. The numbers in the series will increment by 0.01, as follows: 0.01 + 0.02 + 0.03 and so on.`,`مثال يجمع متسلسلة تبدأ من 0.01 وتنتهي بـ 1.0، وتزيد 0.01 كل مرة: 0.01 + 0.02 + 0.03 وهكذا.`]]},
{n:51, t:`Problem: Finding the Greatest Common Divisor`, ta:`مسألة: القاسم المشترك الأكبر`, i:3,
p:[[`Problem: Write a program that prompts the user to enter two positive integers and finds their greatest common divisor.`,`مسألة: اكتب برنامجًا يطلب من المستخدم عددين صحيحين موجبين ويجد القاسم المشترك الأكبر لهما.`],
[`Solution: Suppose you enter two integers 4 and 2, their greatest common divisor is 2. Suppose you enter two integers 16 and 24, their greatest common divisor is 8.`,`الحل: إذا أدخلت 4 و 2 فالقاسم المشترك الأكبر 2. وإذا أدخلت 16 و 24 فهو 8.`],
[`So, how do you find the greatest common divisor? Let the two input integers be n1 and n2. You know number 1 is a common divisor, but it may not be the greatest commons divisor. So you can check whether k (for k = 2, 3, 4, and so on) is a common divisor for n1 and n2, until k is greater than n1 or n2.`,`كيف تجده؟ ليكن العددان n1 و n2. تعرف أن 1 قاسم مشترك، لكنه قد لا يكون الأكبر. فتفحص هل k (من 2، 3، 4 وهكذا) قاسم مشترك لـ n1 و n2، حتى يصبح k أكبر من n1 أو n2.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to find the greatest common divisor (GCD) of two positive integers.`, code:`• Input two positive integers n1 and n2
• Set gcd to 1 and k to 2
• while k is less than or equal to n1 and k is less than or equal to n2
      if k divides both n1 and n2, set gcd to k
      Add 1 to k
• Print gcd`, p:3, w:`طريقة الحل مكتوبة في السلايد نفسه`},
{k:'algo', q:`Write an algorithm to find the GCD of two positive integers.`, code:`Step 1: Input n1, n2
Step 2: gcd ← 1
Step 3: k ← 2
Step 4: while (k <= n1 AND k <= n2) do
            if (n1 % k = 0 AND n2 % k = 0) then
                gcd ← k
            endif
            k ← k + 1
        endwhile
Step 5: Print "The GCD is", gcd`, p:3}
]},
{n:52, t:`Problem: Predicting the Future Tuition`, ta:`مسألة: توقع الرسوم الدراسية`, i:3,
p:[[`Problem: Suppose that the tuition for a university is $10,000 this year and tuition increases 7% every year. In how many years will the tuition be doubled?`,`مسألة: افترض أن رسوم الجامعة 10,000 دولار هذه السنة وتزيد 7% كل سنة. بعد كم سنة تتضاعف الرسوم؟`],
[`$double tuition = 10000;   int year = 0;  // Year 0
tuition = tuition * 1.07; year++;          // Year 1
tuition = tuition * 1.07; year++;          // Year 2
tuition = tuition * 1.07; year++;          // Year 3
...`,`كل سنة نضرب الرسوم في 1.07 ونزيد عدد السنوات، حتى تصل الرسوم 20,000.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to find in how many years the tuition ($10,000, increasing 7% every year) will be doubled.`, code:`• Set tuition to 10000 and year to 0
• while tuition is less than 20000
      Multiply tuition by 1.07
      Add 1 to year
• Print year`, p:3, w:`مسألة السلايد نفسها`},
{k:'algo', q:`Write an algorithm for the future tuition problem.`, code:`Step 1: tuition ← 10000
Step 2: year ← 0
Step 3: while (tuition < 20000) do
            tuition ← tuition * 1.07
            year ← year + 1
        endwhile
Step 4: Print "Tuition will be doubled in", year, "years"`, p:3}
],
tr:[`الجواب في الكتاب: <b>11</b> سنة.`]},
{n:53, t:`Keywords break and continue`, ta:`الكلمتان break و continue`, i:2,
p:[[`The break and continue keywords provide additional controls in a loop.`,`الكلمتان break و continue توفران تحكمًا إضافيًا في الحلقة.`]]},
{n:54, t:`Using break`, ta:`استخدام break`, i:3, img:1,
p:[[`The break statement in Java programming language has the following two usages:`,`جملة break في جافا لها استخدامان:`],
[`- When the break statement is encountered inside a loop, the loop is immediately terminated and the program control resumes at the next statement following the loop.`,`- عندما تُصادف break داخل حلقة، تنتهي الحلقة فورًا ويكمل البرنامج من الجملة التي بعد الحلقة.`],
[`- It can be used to terminate a case in the switch statement.`,`- يمكن استخدامها لإنهاء حالة (case) في جملة switch.`]],
q:[{k:'list', q:`List the two usages of the break statement.`, a:`- When it is encountered inside a loop, the loop is immediately terminated and the program control resumes at the next statement following the loop.\n- It can be used to terminate a case in the switch statement.`, b:1, p:3}]},
{n:55, t:`break (TestBreak)`, ta:`مثال break`, i:3,
p:[[`$public class TestBreak {
  public static void main(String[] args) {
    int sum = 0;
    int number = 0;

    while (number < 20) {
      number++;
      sum += number;
      if (sum >= 100)
        break;
    }

    System.out.println("The number is " + number);
    System.out.println("The sum is " + sum);
  }
}`,`نجمع الأرقام 1، 2، 3… وعندما يصل المجموع 100 أو أكثر نخرج من الحلقة.`]],
q:[{k:'code', q:`What is the output of TestBreak?`, a:`The number is 14\nThe sum is 105`, aa:`1 + 2 + … + 13 = 91 (أقل من 100)، وبإضافة 14 يصبح 105، فتعمل break.`, b:2, p:3}]},
{n:56, t:`Using break and continue (run)`, ta:`مثال break (تشغيل)`, i:0, skip:`زر تشغيل TestBreak.`},
{n:57, t:`Using continue`, ta:`استخدام continue`, i:3,
p:[[`The continue keyword can be used in any of the loop control structures. It causes the loop to immediately jump to the next iteration of the loop.`,`الكلمة continue يمكن استخدامها في أي نوع من الحلقات. تجعل الحلقة تقفز فورًا إلى الدورة التالية.`],
[`1. In a for loop, the continue keyword causes control to immediately jump to the update statement.`,`1. في حلقة for، continue تجعل التحكم يقفز فورًا إلى جملة التحديث.`],
[`2. In a while loop or do/while loop, control immediately jumps to the Boolean expression.`,`2. في حلقة while أو do-while، يقفز التحكم فورًا إلى التعبير المنطقي.`],
[`The continue statement is similar to a break, but the loop condition is evaluated again, and the loop body is executed again if it is still true.`,`جملة continue تشبه break، لكن شرط الحلقة يُفحص مرة أخرى، ويُنفذ جسم الحلقة مرة أخرى إذا كان لا يزال صحيحًا.`]],
q:[{k:'diff', q:`What is the difference between break and continue?`, tb:[[`break`,`continue`],[`Terminates the loop immediately; control resumes at the statement after the loop.`,`Skips the remainder of the loop body and jumps to the next iteration.`],[`The loop does not continue.`,`The loop condition is evaluated again, and the body is executed again if it is still true.`],[`Also used to terminate a case in switch.`,`In a for loop it jumps to the update statement; in while / do-while it jumps to the Boolean expression.`]], aa:`break تخرج من الحلقة كلها. continue تتخطى باقي هذه الدورة فقط.`, b:2, p:3}],
tr:[`continue في for تقفز إلى <b>التحديث</b> (i++)، وفي while تقفز إلى <b>الشرط</b>.`]},
{n:58, t:`continue (flowchart)`, ta:`خريطة تدفق continue`, i:1, img:1, skip:`خريطة تدفق: عند continue يرجع التحكم إلى فحص الشرط بدل إكمال باقي الجسم.`},
{n:59, t:`continue (TestContinue)`, ta:`مثال continue`, i:3,
p:[[`$public class TestContinue {
  public static void main(String[] args) {
    int sum = 0;
    int number = 0;

    while (number < 20) {
      number++;
      if (number == 10 || number == 11)
        continue;
      sum += number;
    }

    System.out.println("The sum is " + sum);
  }
}`,`نجمع الأرقام من 1 إلى 20 ما عدا 10 و 11.`]],
q:[{k:'code', q:`What is the output of TestContinue?`, a:`The sum is 189`, aa:`مجموع 1 إلى 20 = 210، نطرح 10 و 11 (لأن continue تتخطاهما) فيصبح 189.`, b:2, p:3}]},
{n:60, t:`Using break and continue (run)`, ta:`مثال continue (تشغيل)`, i:0, skip:`زر تشغيل TestContinue.`},
{n:61, t:`Problem: Checking Palindrome`, ta:`مسألة: فحص الكلمة المتناظرة`, i:2, img:1,
p:[[`A string is a palindrome if it reads the same forward and backward. The words “mom,” “dad,” and “noon,” for instance, are all palindromes.`,`النص متناظر (palindrome) إذا قُرئ بنفس الطريقة من الأمام والخلف. مثل mom و dad و noon.`],
[`The problem is to write a program that prompts the user to enter a string and reports whether the string is a palindrome.`,`المطلوب برنامج يطلب من المستخدم نصًا ويخبره هل هو متناظر.`],
[`One solution is to check whether the first character in the string is the same as the last character. If so, check whether the second character is the same as the second-to-last character. This process continues until a mismatch is found or all the characters in the string are checked, except for the middle character if the string has an odd number of characters.`,`أحد الحلول: افحص هل الحرف الأول مثل الأخير. إذا نعم، افحص الثاني مع ما قبل الأخير. وتستمر حتى تجد اختلافًا أو تنتهي كل الحروف، ما عدا الحرف الأوسط إذا كان عدد الحروف فرديًا.`]],
q:[{k:'pseudo', q:`Write a pseudocode to check whether a string is a palindrome.`, code:`• Input a string s
• Set low to the index of the first character and high to the index of the last character
• Set isPalindrome to true
• while low is less than high
      if the character at low is not the same as the character at high
          Set isPalindrome to false and stop the loop
      Add 1 to low and subtract 1 from high
• if isPalindrome, Print s "is a palindrome"
  else Print s "is not a palindrome"`, aa:`طريقة السلايد نفسها (low و high في الرسم).`, p:2}]}
]});

DB.ch({
id:'c3b', no:3.5, tab:'ش3 ب', short:'switch والشرطي', pdf:'4.1-Chapter 3 Selections2.pdf',
t:'Selections (Part 2)', ta:'جمل الاختيار (الجزء 2)',
intro:`جملة switch وقواعدها (break و default والـ fall through)، تحويل if المتداخلة إلى switch، العامل الشرطي ?:، وأولوية العوامل.`,
slides:[
{n:1, t:`Chapter 3 Selections`, ta:`الشابتر 3: جمل الاختيار`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`The Switch Statement (why)`, ta:`جملة switch (لماذا)`, i:2,
p:[[`The if statement makes selections based on a single true or false condition.`,`جملة if تختار بناءً على شرط واحد صحيح أو خاطئ.`],
[`To fully account for all the cases, nested if statements were used.`,`لتغطية كل الحالات استُخدمت جمل if متداخلة.`],
[`Overuse of nested if statements makes a program difficult to read.`,`الإكثار من جمل if المتداخلة يجعل البرنامج صعب القراءة.`]]},
{n:3, t:`The Switch Statement`, ta:`جملة switch`, i:3,
p:[[`Another conditional statement in Java is called the switch statement,`,`جملة شرطية أخرى في جافا اسمها switch،`],
[`- which causes the executing program to follow one of several paths based on a single value. (Usually makes code easier to read)`,`- تجعل البرنامج يسلك أحد عدة مسارات بناءً على قيمة واحدة (وعادة تجعل الكود أسهل في القراءة).`],
[`A switch statement allows a variable to be tested for equality against a list of values.`,`جملة switch تسمح باختبار مساواة متغير مع قائمة من القيم.`],
[`Each value is called a case, and the variable being switched on is checked for each case.`,`كل قيمة تسمى case (حالة)، والمتغير يُفحص مع كل حالة.`]],
q:[{k:'def', q:`Define the switch statement.`, a:`The switch statement is a conditional statement that causes the executing program to follow one of several paths based on a single value. It allows a variable to be tested for equality against a list of values; each value is called a case.`, aa:`جملة تختار مسارًا من عدة مسارات حسب قيمة واحدة؛ تفحص مساواة المتغير مع قائمة قيم، كل قيمة اسمها case.`, b:1, p:3}],
tr:[`switch تختبر <b>المساواة فقط</b> (equality)، لا تختبر أكبر أو أصغر.`]},
{n:4, t:`The Switch Statement (how it works)`, ta:`كيف تعمل switch`, i:2,
p:[[`The switch statement provides another way to decide which statement to execute next.`,`جملة switch طريقة أخرى لتحديد الجملة التالية التي تُنفذ.`],
[`The switch statement evaluates an expression, then attempts to match the result to one of several possible cases.`,`تحسب switch تعبيرًا، ثم تحاول مطابقة الناتج مع إحدى الحالات الممكنة.`],
[`Each case contains a value and a list of statements.`,`كل حالة فيها قيمة وقائمة جمل.`],
[`The flow of control transfers to statement associated with the first case value that matches.`,`التنفيذ ينتقل إلى الجمل المرتبطة بأول حالة تطابق قيمتها.`]]},
{n:5, t:`switch Statement Rules`, ta:`قواعد جملة switch`, i:3, img:1,
p:[[`$switch (switch-expression) {
  case value1: statement(s)1;
               break;
  case value2: statement(s)2;
               break;
  …
  case valueN: statement(s)N;
               break;
  default: statement(s)-for-default;
}`,`الصيغة العامة لجملة switch.`],
[`The switch-expression must yield a value of char, byte, short, or int type and must always be enclosed in parentheses.`,`تعبير switch يجب أن يعطي قيمة من نوع char أو byte أو short أو int، ويجب أن يكون دائمًا بين أقواس.`],
[`The value1, ..., and valueN must have the same data type as the value of the switch-expression.`,`القيم value1 … valueN يجب أن تكون من نفس نوع قيمة تعبير switch.`],
[`The resulting statements in the case statement are executed when the value in the case statement matches the value of the switch-expression.`,`جمل الحالة تُنفذ عندما تطابق قيمتها قيمة تعبير switch.`],
[`Note that value1, ..., and valueN are constant expressions, meaning that they cannot contain variables in the expression, such as 1 + x.`,`لاحظ أن value1 … valueN تعابير ثابتة، أي لا يمكن أن تحتوي متغيرات، مثل 1 + x.`]],
q:[{k:'list', q:`List the rules of the switch statement.`, a:`- The switch-expression must yield a value of char, byte, short, or int type and must always be enclosed in parentheses.\n- value1, ..., valueN must have the same data type as the value of the switch-expression.\n- value1, ..., valueN are constant expressions: they cannot contain variables, such as 1 + x.\n- The keyword break is optional, but it should be used at the end of each case to terminate the rest of the switch statement.\n- The default case is optional; it is used when none of the cases matches the switch-expression.`, aa:`خمس قواعد: نوع التعبير، نوع القيم، القيم ثابتة، break اختيارية، default اختيارية.`, b:2, p:3, w:`السلايدان 5 و 6`}],
tr:[`تعبير switch: <b>char أو byte أو short أو int</b> (حسب السلايد). double <b>لا</b> يصلح.`,`<b>case 1 + x:</b> خطأ، لأن قيم case يجب أن تكون ثابتة.`]},
{n:6, t:`switch Statement Rules (break and default)`, ta:`قواعد switch (break و default)`, i:3, img:1,
p:[[`The keyword break is optional, but it should be used at the end of each case in order to terminate the remainder of the switch statement. If the break statement is not present, the next case statement will be executed.`,`الكلمة break اختيارية، لكن يجب استخدامها في نهاية كل حالة لإنهاء باقي جملة switch. إذا لم توجد break، ستُنفذ الحالة التالية.`],
[`The default case, which is optional, can be used to perform actions when none of the specified cases matches the switch-expression.`,`حالة default اختيارية، وتُستخدم لتنفيذ أفعال عندما لا تطابق أي حالة قيمة التعبير.`],
[`When the value in a case statement matches the value of the switch-expression, the statements starting from this case are executed until either a break statement or the end of the switch statement is reached.`,`عندما تطابق قيمة حالة قيمة التعبير، تُنفذ الجمل بدءًا من هذه الحالة حتى تصل إلى break أو نهاية جملة switch.`]],
q:[
{k:'explain', q:`What happens if the break statement is not present in a case?`, a:`If the break statement is not present, the next case statement will be executed. The statements are executed until either a break statement or the end of the switch statement is reached (fall through).`, aa:`تُنفذ الحالة التالية أيضًا، ويستمر التنفيذ حتى break أو نهاية switch.`, b:1, p:3},
{k:'def', q:`What is the default case?`, a:`The default case, which is optional, can be used to perform actions when none of the specified cases matches the switch-expression.`, b:1, p:2}
],
tr:[`break و default كلاهما <b>اختياري</b> (optional).`,`نسيان break لا يسبب خطأ ترجمة؛ يسبب تنفيذ الحالات التالية.`]},
{n:7, t:`switch Statements (example)`, ta:`مثال switch`, i:2,
p:[[`$switch (status) {
  case 0: compute taxes for single filers;
          break;
  case 1: compute taxes for married file jointly;
          break;
  case 2: compute taxes for married file separately;
          break;
  case 3: compute taxes for head of household;
          break;
  default: System.out.println("Errors: invalid status");
           System.exit(1);
}`,`حسب حالة دافع الضريبة (0 إلى 3) نحسب الضريبة بطريقة مختلفة، وأي قيمة أخرى خطأ.`]]},
{n:8, t:`switch Statement Flow Chart`, ta:`خريطة تدفق switch`, i:1, img:1, skip:`خريطة تدفق: كل case تُفحص بالترتيب، وعند المطابقة تُنفذ جملها ثم break تخرج من switch.`},
{n:9, t:`Trace switch statement`, ta:`تتبع جملة switch`, i:2,
p:[[`$switch (day) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5: System.out.println("Weekday"); break;
  case 0:
  case 6: System.out.println("Weekend");
}`,`الأيام 1 إلى 5 تطبع Weekday، والأيام 0 و 6 تطبع Weekend.`],
[`Suppose day is 2:`,`افترض أن day = 2:`]],
x:`السلايدات 10 إلى 15 تتبّع التنفيذ: تطابق case 2، ثم تنزل (fall through) إلى 3 و 4 و 5 لأن لا break بينها، فتطبع <b>Weekday</b>، ثم break تخرج.`,
q:[{k:'code', q:`What is printed by the switch (day) code if day is 2? And if day is 0?`, a:`- day = 2: Weekday (it matches case 2 and falls through cases 3, 4 and 5 until break).\n- day = 0: Weekend (it falls through to case 6).`, b:2, p:3}]},
{n:10, t:`Trace switch statement`, ta:`تتبع switch`, i:1, img:1, skip:`مطابقة case 2.`},
{n:11, t:`Trace switch statement`, ta:`تتبع switch`, i:1, img:1, skip:`النزول (fall through) إلى case 3.`},
{n:12, t:`Trace switch statement`, ta:`تتبع switch`, i:1, img:1, skip:`النزول إلى case 4.`},
{n:13, t:`Trace switch statement`, ta:`تتبع switch`, i:1, img:1, skip:`النزول إلى case 5 وطباعة Weekday.`},
{n:14, t:`Trace switch statement`, ta:`تتبع switch`, i:1, img:1, skip:`الوصول إلى break.`},
{n:15, t:`Trace switch statement`, ta:`تتبع switch`, i:1, img:1, skip:`الخروج من جملة switch.`},
{n:16, t:`Question: nested if to switch`, ta:`سؤال: تحويل if المتداخلة إلى switch`, i:3,
p:[[`Transform the following nested if statement into an equivalent switch statement.`,`حوّل جملة if المتداخلة التالية إلى جملة switch مكافئة.`],
[`$if (num1 == 5)
  myChar = 'W';
else
  if (num1 == 6)
    myChar = 'X';
  else
    if (num1 == 7)
      myChar = 'Y';
    else
      myChar = 'Z';`,`5 ← W، 6 ← X، 7 ← Y، وأي قيمة أخرى ← Z.`]],
x:`جواب السلايد كتب <b>Case 8</b> للحرف Z، وهذا غير مكافئ: في if الأصلية Z لأي قيمة غير 5 و 6 و 7، لذلك الصحيح <b>default</b>. واكتب switch و case بحروف صغيرة.`,
q:[{k:'code', q:`Transform the nested if statement (num1 == 5 → 'W', 6 → 'X', 7 → 'Y', else 'Z') into an equivalent switch statement.`, code:`switch (num1) {
  case 5: myChar = 'W';
          break;
  case 6: myChar = 'X';
          break;
  case 7: myChar = 'Y';
          break;
  default: myChar = 'Z';
}`, aa:`مثل جواب السلايد، مع تصحيح Case 8 إلى default.`, b:2, p:3, w:`سؤال مكتوب في سلايد الدكتور نفسه`}],
tr:[`الـ else الأخيرة في if تقابل <b>default</b> في switch.`]},
{n:17, t:`Convert If-else statement to switch statement`, ta:`تحويل if-else إلى switch`, i:2, img:1,
p:[[`$int size = scan.nextInt();

if (size > 59)
  System.out.println("Big");
else
  if (size > 29)
    System.out.println("Average");
  else
    System.out.println("Small");`,`أكبر من 59 = Big، من 30 إلى 59 = Average، 29 فأقل = Small.`],
[`$switch (size) {
  case 1:  System.out.println("Small");
           break;
  case 0:  System.out.println("Average");
           break;
  default: System.out.println("Big");
           break;
}`,`نسخة switch كما في السلايد.`]],
x:`انتبه: switch تختبر <b>المساواة فقط</b>، فلا تستطيع اختبار size > 59 مباشرة. نسخة السلايد كما هي ليست مكافئة (size = 1 تطبع Small و size = 0 تطبع Average وكل ما عداهما Big). الفكرة المقصودة تعمل لو كان التعبير <b>size / 30</b>: الناتج 0 ← Small (من 0 إلى 29)، 1 ← Average (من 30 إلى 59)، وdefault ← Big.`,
tr:[`switch لا تختبر المدى (> أو <)؛ تختبر قيمًا ثابتة متساوية فقط.`]},
{n:18, t:`Problem: Chinese Zodiac`, ta:`مسألة: الأبراج الصينية`, i:1,
p:[[`Write a program that prompts the user to enter a year and displays the animal for the year.`,`اكتب برنامجًا يطلب من المستخدم سنة ويعرض الحيوان الخاص بتلك السنة.`]],
x:`فكرة البرنامج في الكتاب: <b>year % 12</b> يعطي رقمًا من 0 إلى 11، وكل رقم له case يطبع حيوانًا.`},
{n:19, t:`Conditional Statement`, ta:`الجملة الشرطية`, i:3,
p:[[`A conditional statement is sometimes called a selection statement, because it allows us to choose which statement will be executed next.`,`الجملة الشرطية تسمى أحيانًا جملة اختيار، لأنها تسمح لنا باختيار الجملة التي ستُنفذ بعدها.`],
[`The conditional statements in Java are: 1) if statement 2) if-else statement 3) switch statement`,`الجمل الشرطية في جافا: 1) if 2) if-else 3) switch`]],
q:[
{k:'def', q:`Why is a conditional statement called a selection statement?`, a:`Because it allows us to choose which statement will be executed next.`, b:1, p:2},
{k:'list', q:`List the conditional statements in Java.`, a:`1) if statement\n2) if-else statement\n3) switch statement`, b:1, p:3}
]},
{n:20, t:`Conditional Operators`, ta:`العامل الشرطي`, i:3,
p:[[`A conditional expression evaluates an expression based on a condition.`,`التعبير الشرطي يحسب تعبيرًا بناءً على شرط.`],
[`You might want to assign a value to a variable that is restricted by certain conditions. For example, the following statement assigns 1 to y if x is greater than 0, and -1 to y if x is less than or equal to 0.`,`قد تريد إسناد قيمة لمتغير حسب شروط معينة. مثلًا هذه الجملة تسند 1 إلى y إذا كانت x أكبر من 0، و -1 إذا كانت x أصغر من أو تساوي 0.`],
[`$if (x > 0)
  y = 1;
else
  y = -1;
// is equivalent to
y = (x > 0) ? 1 : -1;`,`الجملتان متكافئتان.`],
[`$(boolean-expression) ? expression1 : expression2`,`الصيغة العامة للتعبير الشرطي.`],
[`The result of this conditional expression is expression1 if boolean-expression is true; otherwise the result is expression2.`,`ناتج التعبير الشرطي هو expression1 إذا كان الشرط true، وإلا expression2.`]],
q:[
{k:'def', q:`Define the conditional expression and write its syntax.`, a:`A conditional expression evaluates an expression based on a condition. The result is expression1 if boolean-expression is true; otherwise the result is expression2.`, code:`(boolean-expression) ? expression1 : expression2`, b:1, p:3},
{k:'code', q:`Rewrite using the conditional operator: if (x > 0) y = 1; else y = -1;`, code:`y = (x > 0) ? 1 : -1;`, b:1, p:3}
],
tr:[`إذا الشرط true ← <b>الأول</b> (بعد ?). إذا false ← <b>الثاني</b> (بعد :).`]},
{n:21, t:`Conditional Operator (even / odd)`, ta:`العامل الشرطي (زوجي / فردي)`, i:2,
p:[[`For example, the following statement displays the message “num is even” if num is even, and otherwise displays “num is odd.”`,`مثلًا الجملة التالية تعرض «num is even» إذا كان العدد زوجيًا، وإلا تعرض «num is odd».`],
[`$if (num % 2 == 0)
  System.out.println(num + " is even");
else
  System.out.println(num + " is odd");
// is equivalent to
System.out.println((num % 2 == 0) ? num + " is even" : num + " is odd");`,`نفس النتيجة بسطر واحد.`]]},
{n:22, t:`Operator Precedence`, ta:`أولوية العوامل`, i:2,
p:[[`Operator precedence and associativity determine the order in which operators are evaluated.`,`أولوية العوامل وترابطها يحددان ترتيب حساب العوامل.`],
[`Suppose that you have this expression: 3 + 4 * 4 > 5 * (4 + 3) – 1 && (4 - 3 > 5). What is its value? What is the execution order of the operators?`,`افترض هذا التعبير: 3 + 4 * 4 > 5 * (4 + 3) – 1 && (4 - 3 > 5). ما قيمته؟ وما ترتيب تنفيذ العوامل؟`]]},
{n:23, t:`Operator Precedence (parentheses)`, ta:`أولوية العوامل (الأقواس)`, i:3,
p:[[`The expression within parentheses is evaluated first. (Parentheses can be nested, in which case the expression within the inner parentheses is executed first.)`,`التعبير داخل الأقواس يُحسب أولًا. (يمكن أن تتداخل الأقواس، وعندها يُنفذ التعبير في الأقواس الداخلية أولًا.)`],
[`When evaluating an expression without parentheses, the operators are applied according to the precedence rule and the associativity rule.`,`عند حساب تعبير بدون أقواس، تُطبق العوامل حسب قاعدة الأولوية وقاعدة الترابط.`]],
tr:[`الأقواس <b>الداخلية</b> أولًا.`]},
{n:24, t:`Operator Precedence (table)`, ta:`جدول أولوية العوامل`, i:3, img:1,
p:[[`Operator precedence and associativity determine the order in which operators are evaluated.`,`أولوية العوامل وترابطها يحددان ترتيب الحساب.`],
[`# From highest to lowest: var++ var-- → + - (unary) ++var --var → (type) casting → ! → * / % → + - → < <= > >= → == != → ^ → && → || → = += -= *= /= %=`,`# من الأعلى إلى الأدنى: الزيادة البعدية ← الإشارة والزيادة القبلية ← التحويل ← النفي ← الضرب والقسمة والباقي ← الجمع والطرح ← المقارنة ← المساواة ← ^ ← && ← || ← الإسناد`]],
q:[{k:'list', q:`List the operators from the highest precedence to the lowest.`, a:`var++, var-- → +, - (unary), ++var, --var → (type) casting → ! → *, /, % → +, - (binary) → <, <=, >, >= → ==, != → ^ → && → || → =, +=, -=, *=, /=, %=`, aa:`احفظ الترتيب العام: حسابي ← مقارنة ← منطقي ← إسناد.`, b:2, p:2, w:`جدول السلايد (صورة) من كتاب Liang`}],
tr:[`<b>&&</b> أولويته أعلى من <b>||</b>.`,`المقارنة (< >) قبل المساواة (== !=)، وكلها قبل && و ||.`,`الإسناد (=) <b>آخر</b> شيء.`]},
{n:25, t:`Example: evaluating with precedence`, ta:`مثال: الحساب حسب الأولوية`, i:3,
p:[[`Applying the operator precedence and associativity rule, the expression 3 + 4 * 4 > 5 * (4 + 3) - 1 is evaluated as follows:`,`بتطبيق قواعد الأولوية والترابط، يُحسب التعبير 3 + 4 * 4 > 5 * (4 + 3) - 1 هكذا:`],
[`$3 + 4 * 4 > 5 * (4 + 3) - 1
3 + 4 * 4 > 5 * 7 - 1    (1) inside parentheses first
3 + 16 > 5 * 7 - 1       (2) multiplication
3 + 16 > 35 - 1          (3) multiplication
19 > 35 - 1              (4) addition
19 > 34                  (5) subtraction
false                    (6) greater than`,`الأقواس، ثم الضرب، ثم الجمع والطرح، ثم المقارنة. الناتج false.`]],
q:[{k:'code', q:`Evaluate: 3 + 4 * 4 > 5 * (4 + 3) - 1`, code:`3 + 4 * 4 > 5 * (4 + 3) - 1
= 3 + 4 * 4 > 5 * 7 - 1   (parentheses)
= 3 + 16 > 5 * 7 - 1      (multiplication)
= 3 + 16 > 35 - 1         (multiplication)
= 19 > 35 - 1             (addition)
= 19 > 34                 (subtraction)
= false                   (greater than)`, b:1, p:3}],
tr:[`المقارنة <b>></b> تأتي بعد كل العمليات الحسابية، والناتج <b>false</b>.`]}
]});

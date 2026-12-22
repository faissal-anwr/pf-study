DB.ch({
id:'c3', no:3, tab:'ش3', short:'الاختيار (if)', pdf:'4.0-Chapter 3 Selections.pdf',
t:'Selections (Part 1)', ta:'جمل الاختيار (الجزء 1)',
intro:`النوع boolean وعوامل المقارنة، أنواع جمل if (الأحادية، الثنائية، المتداخلة، المتعددة)، الأخطاء الشائعة، والعوامل المنطقية ! && || ^ مع جداول الصدق. للـ Algorithm: تحديد التقدير من الدرجة، والسنة الكبيسة، والزوجي ومضاعفات 5.`,
slides:[
{n:1, t:`Chapter 3 Selections`, ta:`الشابتر 3: جمل الاختيار`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Objectives`, ta:`الأهداف`, i:0, skip:`قائمة أهداف الشابتر (أرقام أقسام الكتاب).`},
{n:3, t:`Introduction`, ta:`مقدمة`, i:2,
p:[[`The program can decide which statements to execute based on a condition.`,`البرنامج يستطيع أن يقرر أي الجمل ينفّذ بناءً على شرط.`],
[`If you assigned a negative value for radius in “ComputeAreaWithConsoleInput.java”, the program would print an invalid result. If the radius is negative, you don't want the program to compute the area. How can you deal with this situation?`,`لو أعطيت radius قيمة سالبة في برنامج المساحة، سيطبع نتيجة غير صحيحة. إذا كان نصف القطر سالبًا فلا تريد أن يحسب البرنامج المساحة. كيف تتعامل مع هذا؟`]]},
{n:4, t:`Introduction (figure)`, ta:`مقدمة (شكل)`, i:0, img:1, skip:`شكل توضيحي للمقدمة.`},
{n:5, t:`Introduction (selection statements)`, ta:`مقدمة (جمل الاختيار)`, i:2,
p:[[`Like all high-level programming languages, Java provides selection statements: statements that let you choose actions with alternative courses.`,`مثل كل اللغات عالية المستوى، جافا توفر جمل الاختيار: جمل تسمح لك أن تختار أفعالًا لها مسارات بديلة.`],
[`$if (radius < 0) {
  System.out.println("Incorrect input");
}
else {
  area = radius * radius * 3.14159;
  System.out.println("Area is " + area);
}`,`إذا كان نصف القطر سالبًا اطبع «إدخال غير صحيح»، وإلا احسب المساحة واطبعها.`]],
q:[{k:'def', q:`What are selection statements?`, a:`Selection statements are statements that let you choose actions with alternative courses.`, aa:`جمل تسمح لك أن تختار بين أفعال بديلة.`, b:1, p:2}]},
{n:6, t:`Introduction (Boolean expressions)`, ta:`مقدمة (التعابير المنطقية)`, i:3,
p:[[`Selection statements use conditions that are Boolean expressions.`,`جمل الاختيار تستخدم شروطًا هي تعابير منطقية (Boolean).`],
[`A Boolean expression is an expression that evaluates to a Boolean value: true or false.`,`التعبير المنطقي تعبير ناتجه قيمة منطقية: true أو false.`],
[`We now introduce Boolean types and relational operators.`,`الآن نعرّف النوع المنطقي وعوامل المقارنة.`]],
q:[{k:'def', q:`Define a Boolean expression.`, a:`A Boolean expression is an expression that evaluates to a Boolean value: true or false.`, aa:`تعبير ناتجه true أو false.`, b:1, p:3}]},
{n:7, t:`The Boolean Type and Operators`, ta:`النوع المنطقي وعوامله`, i:1,
p:[[`Boolean Data type and Operations: Relational or Comparison Operators, Logical or Boolean Operators, Truth Tables for the operators !, &&, || and ^.`,`النوع المنطقي وعملياته: عوامل المقارنة، العوامل المنطقية، وجداول الصدق للعوامل ! و && و || و ^.`]]},
{n:8, t:`The Boolean Type and Operators (data type)`, ta:`النوع المنطقي`, i:2,
p:[[`The Boolean data type declares a variable with the value either true or false.`,`النوع boolean يعرّف متغيرًا قيمته إما true أو false.`],
[`How do you compare two values, such as whether a radius is greater than 0, equal to 0, or less than 0?`,`كيف تقارن قيمتين، مثل هل نصف القطر أكبر من 0، أو يساوي 0، أو أصغر من 0؟`]]},
{n:9, t:`The boolean Type and Operators (comparison)`, ta:`المقارنة`, i:3,
p:[[`Often in a program you need to compare two values, such as whether i is greater than j.`,`كثيرًا تحتاج في البرنامج أن تقارن قيمتين، مثل هل i أكبر من j.`],
[`Java provides six comparison operators (also known as relational operators) that can be used to compare two values.`,`جافا توفر ستة عوامل مقارنة (تسمى أيضًا العوامل العلائقية) لمقارنة قيمتين.`],
[`The result of the comparison is a Boolean value: true or false. For example, the following statement displays true:`,`ناتج المقارنة قيمة منطقية: true أو false. مثلًا الجملة التالية تطبع true:`],
[`$double radius = 1;
System.out.println(radius > 0);`,`1 أكبر من 0، فيطبع true.`]],
tr:[`جافا فيها <b>ستة</b> عوامل مقارنة، وناتجها دائمًا <b>boolean</b>.`]},
{n:10, t:`Relational Operators`, ta:`عوامل المقارنة`, i:3, img:1,
p:[[`**<** less than: radius < 0 → false`,`**<** أصغر من`],[`**<=** (≤) less than or equal to: radius <= 0 → false`,`**<=** أصغر من أو يساوي`],[`**>** greater than: radius > 0 → true`,`**>** أكبر من`],[`**>=** (≥) greater than or equal to: radius >= 0 → true`,`**>=** أكبر من أو يساوي`],[`**==** (=) equal to: radius == 0 → false`,`**==** يساوي`],[`**!=** (≠) not equal to: radius != 0 → true`,`**!=** لا يساوي`],[`# Assume the radius is 5 in the table`,`# افترض أن نصف القطر 5 في الجدول`]],
q:[{k:'list', q:`List the six relational (comparison) operators in Java.`, tb:[[`Java operator`,`Math symbol`,`Name`],[`<`,`<`,`less than`],[`<=`,`≤`,`less than or equal to`],[`>`,`>`,`greater than`],[`>=`,`≥`,`greater than or equal to`],[`==`,`=`,`equal to`],[`!=`,`≠`,`not equal to`]], b:1, p:3}],
tr:[`«يساوي» في جافا <b>==</b> (مرتين). علامة = واحدة للإسناد.`]},
{n:11, t:`Comparison Operators (Boolean variable)`, ta:`المتغير المنطقي`, i:2,
p:[[`A variable that holds a Boolean value is known as a Boolean variable.`,`المتغير الذي يحمل قيمة منطقية يسمى متغيرًا منطقيًا.`],
[`The Boolean data type is used to declare Boolean variables. A Boolean variable can hold one of the two values: true or false.`,`النوع boolean يُستخدم لتعريف المتغيرات المنطقية. المتغير المنطقي يحمل إحدى قيمتين: true أو false.`],
[`For example, the following statement assigns true to the variable lightsOn:`,`مثلًا الجملة التالية تسند true إلى المتغير lightsOn:`],[`$boolean lightsOn = true;`,`المتغير lightsOn قيمته true.`]],
q:[{k:'def', q:`What is a Boolean variable?`, a:`A variable that holds a Boolean value (true or false) is known as a Boolean variable. It is declared with the boolean data type, e.g. boolean lightsOn = true;`, b:1, p:2}]},
{n:12, t:`Problem: A Simple Math Learning Tool`, ta:`مسألة: أداة بسيطة لتعلم الجمع`, i:1,
p:[[`This example creates a program to let a first grader practice additions. The program randomly generates two single-digit integers number1 and number2 and displays a question such as “What is 7 + 9?” to the student.`,`هذا المثال برنامج يساعد طالب الصف الأول على تمرين الجمع. البرنامج يولّد عشوائيًا رقمين من خانة واحدة ويعرض سؤالًا مثل «كم 7 + 9؟».`],
[`After the student types the answer, the program displays a message to indicate whether the answer is true or false.`,`بعد أن يكتب الطالب الجواب، يعرض البرنامج رسالة تبيّن هل الجواب صحيح أم خطأ.`]]},
{n:13, t:`if Statements`, ta:`جمل if`, i:3,
p:[[`An if statement is a construct that enables a program to specify alternative paths of execution.`,`جملة if تركيب يسمح للبرنامج بتحديد مسارات تنفيذ بديلة.`],
[`Java has several types of selection statements:`,`جافا فيها عدة أنواع من جمل الاختيار:`],
[`- One-way if statements.`,`- جمل if أحادية الاتجاه.`],[`- Two-way if-else statements.`,`- جمل if-else ثنائية الاتجاه.`],[`- nested if statements.`,`- جمل if متداخلة.`],[`- Multi-way if-else statements.`,`- جمل if-else متعددة الاتجاهات.`],[`- switch statements.`,`- جمل switch.`],[`- conditional expressions.`,`- التعابير الشرطية.`]],
q:[{k:'list', q:`List the types of selection statements in Java.`, a:`- One-way if statements\n- Two-way if-else statements\n- Nested if statements\n- Multi-way if-else statements\n- switch statements\n- Conditional expressions`, aa:`ستة أنواع.`, b:1, p:3}]},
{n:14, t:`One-way if Statements`, ta:`جملة if أحادية الاتجاه`, i:3, img:1,
p:[[`A one-way if statement executes an action if and only if the condition is true.`,`جملة if الأحادية تنفّذ فعلًا إذا وفقط إذا كان الشرط صحيحًا.`],
[`The syntax for a one-way if statement is:`,`صيغة جملة if الأحادية:`],[`$if (boolean-expression) {
  statement(s);
}`,`إذا كان التعبير المنطقي صحيحًا نفّذ الجمل.`]],
q:[{k:'def', q:`Define a one-way if statement and write its syntax.`, a:`A one-way if statement executes an action if and only if the condition is true.`, code:`if (boolean-expression) {
  statement(s);
}`, b:1, p:3}]},
{n:15, t:`One-way if Statements (example)`, ta:`جملة if الأحادية (مثال)`, i:2,
p:[[`$if (radius >= 0) {
  area = radius * radius * PI;
  System.out.println("The area for the circle of radius " + radius + " is " + area);
}`,`إذا كان نصف القطر 0 أو أكثر احسب المساحة واطبعها.`],
[`A one-way if statement performs an action if the specified condition is true.`,`جملة if الأحادية تنفّذ فعلًا إذا كان الشرط المحدد صحيحًا.`],
[`- If the condition is false, nothing is done.`,`- إذا كان الشرط خطأ، لا يُفعل شيء.`],
[`- If the boolean-expression evaluates to true, the statements in the block are executed.`,`- إذا كان ناتج التعبير المنطقي true، تُنفذ الجمل التي في الكتلة.`]],
tr:[`في if الأحادية إذا كان الشرط خطأ <b>لا يحدث شيء</b>.`]},
{n:16, t:`Caution`, ta:`تنبيه`, i:3, img:1,
p:[[`$if i > 0 {                          // (a) Wrong
  System.out.println("i is positive");
}

if (i > 0) {                        // (b) Correct
  System.out.println("i is positive");
}`,`(أ) خطأ لأن الشرط بلا أقواس. (ب) صحيح.`],
[`The boolean-expression is enclosed in parentheses. For example, the code in (a) is wrong. It should be corrected, as shown in (b).`,`التعبير المنطقي يجب أن يكون بين أقواس. الكود (أ) خطأ ويجب تصحيحه كما في (ب).`],
[`The block braces can be omitted if they enclose a single statement. For example, the following statements are equivalent.`,`يمكن حذف أقواس الكتلة { } إذا كانت تحيط بجملة واحدة فقط. مثلًا الجملتان التاليتان متكافئتان.`],
[`$if (i > 0) {
  System.out.println("i is positive");
}
// Equivalent
if (i > 0)
  System.out.println("i is positive");`,`مع أقواس أو بدونها، نفس النتيجة لأن داخلها جملة واحدة.`]],
tr:[`<b>if i > 0</b> بدون أقواس حول الشرط = خطأ صياغة.`,`حذف { } مسموح فقط إذا كانت داخلها <b>جملة واحدة</b>.`]},
{n:17, t:`Simple if Demo`, ta:`مثال if بسيط`, i:3,
p:[[`Write a program that prompts the user to enter an integer. If the number is a multiple of 5, print HiFive. If the number is divisible by 2, print HiEven.`,`اكتب برنامجًا يطلب من المستخدم عددًا صحيحًا. إذا كان العدد من مضاعفات 5 اطبع HiFive، وإذا كان يقبل القسمة على 2 اطبع HiEven.`]],
q:[
{k:'pseudo', q:`Write a pseudocode that reads an integer; if it is a multiple of 5 print HiFive, and if it is divisible by 2 print HiEven.`, code:`• Input an integer (number)
• if number % 5 is 0
      Print "HiFive"
• if number % 2 is 0
      Print "HiEven"`, aa:`شرطان مستقلان (if ثم if)، وليس if-else: العدد 10 يطبع الاثنين.`, p:3, w:`مسألة السلايد نفسها`},
{k:'algo', q:`Write an algorithm for the SimpleIfDemo problem (HiFive / HiEven).`, code:`Step 1: Input number
Step 2: if (number % 5 = 0) then
            Print "HiFive"
        endif
Step 3: if (number % 2 = 0) then
            Print "HiEven"
        endif`, p:3}
]},
{n:18, t:`Simple if Demo (code)`, ta:`مثال if بسيط (الكود)`, i:2, img:1,
p:[[`$import java.util.Scanner;

public class SimpleIfDemo {
  public static void main(String[] args) {
    Scanner input = new Scanner(System.in);
    System.out.println("Enter an integer: ");
    int number = input.nextInt();

    if (number % 5 == 0)
      System.out.println("HiFive");

    if (number % 2 == 0)
      System.out.println("HiEven");
  }
}`,`جملتا if أحاديتان منفصلتان.`]]},
{n:19, t:`The Two-way if Statement`, ta:`جملة if ثنائية الاتجاه`, i:2,
p:[[`What if you want to take alternative actions when the condition is false? You can use a two-way if-else statement.`,`ماذا لو أردت فعلًا بديلًا عندما يكون الشرط خطأ؟ تستخدم جملة if-else ثنائية الاتجاه.`],
[`The actions that a two-way if-else statement specifies differ based on whether the condition is true or false.`,`الأفعال التي تحددها جملة if-else تختلف حسب الشرط: صحيح أو خطأ.`]]},
{n:20, t:`The Two-way if Statement (syntax)`, ta:`جملة if-else (الصيغة)`, i:3, img:1,
p:[[`An if-else statement executes statements for the true case if the Boolean expression evaluates to true; otherwise, statements for the false case are executed.`,`جملة if-else تنفّذ جمل الحالة الصحيحة إذا كان التعبير المنطقي true، وإلا تنفّذ جمل الحالة الخاطئة.`],
[`$if (boolean-expression) {
  statement(s)-for-the-true-case;
}
else {
  statement(s)-for-the-false-case;
}`,`إذا كان الشرط صحيحًا نفّذ الأولى، وإلا نفّذ الثانية.`]],
q:[
{k:'def', q:`Define a two-way if-else statement and write its syntax.`, a:`An if-else statement executes statements for the true case if the Boolean expression evaluates to true; otherwise, statements for the false case are executed.`, code:`if (boolean-expression) {
  statement(s)-for-the-true-case;
}
else {
  statement(s)-for-the-false-case;
}`, b:1, p:3},
{k:'diff', q:`What is the difference between a one-way if statement and a two-way if-else statement?`, tb:[[`One-way if`,`Two-way if-else`],[`Executes an action if and only if the condition is true.`,`Executes statements for the true case if the condition is true; otherwise, executes statements for the false case.`],[`If the condition is false, nothing is done.`,`If the condition is false, the else part is executed.`]], aa:`الأحادية: لا شيء إذا كان الشرط خطأ. الثنائية: تنفّذ else.`, b:2, p:3}
]},
{n:21, t:`if-else Example`, ta:`مثال if-else`, i:2,
p:[[`$if (radius >= 0) {
  area = radius * radius * 3.14159;
  System.out.println("The area for the circle of radius " + radius + " is " + area);
}
else {
  System.out.println("Negative input");
}`,`إذا كان نصف القطر غير سالب احسب المساحة واطبعها، وإلا اطبع «إدخال سالب».`]],
q:[
{k:'pseudo', q:`Write a pseudocode that reads the radius of a circle; if it is negative print "Negative input", otherwise compute and print the area.`, code:`• Input the radius
• if radius is greater than or equal to 0
      Calculate area = radius * radius * 3.14159
      Print area
  else
      Print "Negative input"`, p:2, w:`كود السلايد مكتوب كـ Pseudocode`},
{k:'algo', q:`Write an algorithm that computes the area of a circle only if the radius is not negative.`, code:`Step 1: Input radius
Step 2: if (radius >= 0) then
            area ← radius * radius * 3.14159
            Print area
        else
            Print "Negative input"
        endif`, p:2}
]},
{n:22, t:`Nested if and Multi-Way if-else Statements`, ta:`جمل if المتداخلة ومتعددة الاتجاهات`, i:2,
p:[[`An if statement can be inside another if statement to form a nested if statement.`,`يمكن أن تكون جملة if داخل جملة if أخرى، فتكوّن جملة if متداخلة.`]]},
{n:23, t:`Nested if Statements`, ta:`جمل if المتداخلة`, i:3,
p:[[`The statement in an if or if-else statement can be any legal Java statement, including another if or if-else statement.`,`الجملة داخل if أو if-else يمكن أن تكون أي جملة جافا صحيحة، بما فيها if أو if-else أخرى.`],
[`The inner if statement is said to be nested inside the outer if statement.`,`جملة if الداخلية يقال إنها متداخلة داخل جملة if الخارجية.`],
[`The inner if statement can contain another if statement; in fact, there is no limit to the depth of the nesting.`,`جملة if الداخلية يمكن أن تحتوي if أخرى؛ في الحقيقة لا يوجد حد لعمق التداخل.`]],
q:[{k:'def', q:`What is a nested if statement?`, a:`A nested if statement is an if statement inside another if statement. The inner if statement is nested inside the outer if statement, and there is no limit to the depth of the nesting.`, b:2, p:3}],
tr:[`<b>لا يوجد حد</b> لعمق التداخل.`]},
{n:24, t:`Nested if (example)`, ta:`جملة if متداخلة (مثال)`, i:2,
p:[[`For example, the following is a nested if statement:`,`مثلًا هذه جملة if متداخلة:`],
[`$if (i > k) {
  if (j > k)
    System.out.println("i and j are greater than k");
}
else
  System.out.println("i is less than or equal to k");`,`إذا i > k: نفحص هل j > k أيضًا. وإلا: i أصغر من أو يساوي k.`],
[`The if (j > k) statement is nested inside the if (i > k) statement.`,`جملة if (j > k) متداخلة داخل جملة if (i > k).`]]},
{n:25, t:`Multiple Alternative if Statements`, ta:`جمل if متعددة البدائل`, i:3, img:1,
p:[[`$if (score >= 90.0)
  System.out.print("A");
else if (score >= 80.0)
  System.out.print("B");
else if (score >= 70.0)
  System.out.print("C");
else if (score >= 60.0)
  System.out.print("D");
else
  System.out.print("F");`,`يطبع التقدير حسب الدرجة: 90 فأكثر A، 80 فأكثر B، 70 فأكثر C، 60 فأكثر D، وإلا F.`],
[`The nested if statement can be used to implement multiple alternatives.`,`جملة if المتداخلة يمكن استخدامها لتنفيذ بدائل متعددة.`],
[`The statement given in Figure a, for instance, prints a letter grade according to the score, with multiple alternatives.`,`الجملة في الشكل (أ) مثلًا تطبع التقدير بالحرف حسب الدرجة، ببدائل متعددة.`],
[`A preferred format for multiple alternatives is shown in (b) using a multi-way if-else statement.`,`الشكل المفضّل للبدائل المتعددة هو (ب) باستخدام جملة if-else متعددة الاتجاهات.`]],
x:`الشكلان (أ) و(ب) متكافئان. (أ) كل else فيها if بإزاحة أعمق، و(ب) تكتب <b>else if</b> في سطر واحد، وهي الأفضل لأنها أسهل في القراءة.`,
q:[
{k:'algo', q:`Write an algorithm that reads a score and prints the letter grade (A: 90+, B: 80+, C: 70+, D: 60+, otherwise F).`, code:`Step 1: Input score
Step 2: if (score >= 90) then
            Print "A"
        else if (score >= 80) then
            Print "B"
        else if (score >= 70) then
            Print "C"
        else if (score >= 60) then
            Print "D"
        else
            Print "F"
        endif`, aa:`نفس منطق كود السلايد بأسلوب خوارزمية الدكتور.`, p:3, w:`مثال الدرجات من أشهر أسئلة الخوارزميات في هذا الشابتر`},
{k:'pseudo', q:`Write a pseudocode that prints the letter grade of a score.`, code:`• Input the score
• if score is 90 or more, Print "A"
  else if score is 80 or more, Print "B"
  else if score is 70 or more, Print "C"
  else if score is 60 or more, Print "D"
  else Print "F"`, p:3}
],
tr:[`الترتيب مهم: نبدأ من الأعلى (90). لو بدأنا بـ score >= 60 لأخذ كل من فوق 60 التقدير D.`]},
{n:26, t:`Multi-Way if-else Statements (flowchart)`, ta:`جمل if-else المتعددة (خريطة تدفق)`, i:1, img:1, skip:`خريطة تدفق لمثال الدرجات: كل شرط خطأ ينتقل للشرط التالي.`},
{n:27, t:`Trace if-else statement`, ta:`تتبع جملة if-else`, i:1, img:1, skip:`تتبع متحرك، الدرجة 70.0: الشرط الأول (>= 90) خطأ.`},
{n:28, t:`Trace if-else statement`, ta:`تتبع جملة if-else`, i:1, img:1, skip:`الشرط الثاني (>= 80) خطأ.`},
{n:29, t:`Trace if-else statement`, ta:`تتبع جملة if-else`, i:1, img:1, skip:`الشرط الثالث (>= 70) صحيح.`},
{n:30, t:`Trace if-else statement`, ta:`تتبع جملة if-else`, i:1, img:1, skip:`التقدير C.`},
{n:31, t:`Trace if-else statement`, ta:`تتبع جملة if-else`, i:1, img:1, skip:`الخروج من جملة if (باقي الشروط لا تُفحص).`},
{n:32, t:`Note (dangling else)`, ta:`ملاحظة (else المعلّقة)`, i:3, img:1,
p:[[`The else clause matches the most recent if clause in the same block.`,`جزء else يرتبط بأقرب if قبله في نفس الكتلة.`],
[`$int i = 1, j = 2, k = 3;
if (i > j)
  if (i > k)
    System.out.println("A");
  else
    System.out.println("B");`,`مهما كانت الإزاحة، else هنا تتبع if (i > k) الأقرب.`]],
tr:[`else تتبع <b>أقرب if</b> في نفس الكتلة، والإزاحة (المسافات) لا تغيّر ذلك.`]},
{n:33, t:`Note, cont.`, ta:`ملاحظة (تكملة)`, i:3,
p:[[`Nothing is printed from the preceding statement. To force the else clause to match the first if clause, you must add a pair of braces:`,`الجملة السابقة لا تطبع شيئًا. لإجبار else أن ترتبط بأول if، يجب أن تضيف زوج أقواس:`],
[`$int i = 1;
int j = 2;
int k = 3;
if (i > j) {
  if (i > k)
    System.out.println("A");
}
else
  System.out.println("B");`,`الآن else تتبع if (i > j)، وبما أن 1 > 2 خطأ يُطبع B.`],
[`This statement prints B.`,`هذه الجملة تطبع B.`]],
q:[{k:'code', q:`int i = 1, j = 2, k = 3; What is printed by the code without braces and with braces (slides 32–33)?`, a:`- Without braces: nothing is printed, because the else matches the most recent if (i > k), and the outer if (i > j) is false.\n- With braces around the inner if: B is printed, because the else now matches if (i > j).`, b:2, p:3}],
tr:[`بدون أقواس: <b>لا يُطبع شيء</b>. مع الأقواس: يُطبع <b>B</b>.`]},
{n:34, t:`Common Errors`, ta:`أخطاء شائعة`, i:3,
p:[[`Adding a semicolon at the end of an if clause is a common mistake.`,`إضافة فاصلة منقوطة في نهاية سطر if خطأ شائع.`],
[`$if (radius >= 0);   // Wrong
{
  area = radius*radius*PI;
  System.out.println("The area for the circle of radius " + radius + " is " + area);
}`,`الفاصلة المنقوطة بعد الشرط تنهي if، فتُنفذ الكتلة دائمًا.`],
[`This mistake is hard to find, because it is not a compilation error or a runtime error, it is a logic error.`,`هذا الخطأ صعب الاكتشاف، لأنه ليس خطأ ترجمة ولا خطأ تشغيل، بل خطأ منطقي.`],
[`This error often occurs when you use the next-line block style.`,`هذا الخطأ يحدث غالبًا عند استخدام نمط السطر التالي للكتل.`]],
tr:[`<b>if (radius >= 0);</b> = خطأ <b>منطقي</b>، وليس خطأ صياغة ولا خطأ تشغيل.`,`هذا الخطأ يكثر مع نمط <b>next-line</b>.`]},
{n:35, t:`Logical Operators`, ta:`العوامل المنطقية`, i:3,
p:[[`Logical operators, also known as Boolean operators, operate on Boolean values to create a new Boolean value.`,`العوامل المنطقية (وتسمى أيضًا Boolean operators) تعمل على قيم منطقية لتكوّن قيمة منطقية جديدة.`]],
q:[{k:'def', q:`Define logical operators.`, a:`Logical operators, also known as Boolean operators, operate on Boolean values to create a new Boolean value.`, b:1, p:3}]},
{n:36, t:`Logical Operators (table)`, ta:`العوامل المنطقية (الجدول)`, i:3, img:1,
p:[[`**!** not: logical negation`,`**!** النفي (not)`],[`**&&** and: logical conjunction`,`**&&** و (and)`],[`**||** or: logical disjunction`,`**||** أو (or)`],[`**^** exclusive or: logical exclusion`,`**^** أو الحصرية (exclusive or)`],
[`NOT (!) operator, which negates true to false and false to true.`,`العامل NOT (!) يقلب true إلى false و false إلى true.`],
[`AND (&&) operator of two Boolean operands is true if and only if both operands are true.`,`العامل AND (&&) لقيمتين منطقيتين يكون true إذا وفقط إذا كانت القيمتان true.`],
[`OR (||) operator of two Boolean operands is true if at least one of the operands is true.`,`العامل OR (||) يكون true إذا كانت إحدى القيمتين على الأقل true.`],
[`Exclusive or (^) operator of two Boolean operands is true if and only if the two operands have different Boolean values. Note that p1 ^ p2 is the same as p1 != p2.`,`العامل exclusive or (^) يكون true إذا وفقط إذا كانت القيمتان مختلفتين. لاحظ أن p1 ^ p2 مثل p1 != p2.`]],
q:[{k:'list', q:`List the logical operators in Java and the meaning of each.`, tb:[[`Operator`,`Name`,`Meaning`],[`!`,`not`,`Negates true to false and false to true.`],[`&&`,`and`,`True if and only if both operands are true.`],[`||`,`or`,`True if at least one of the operands is true.`],[`^`,`exclusive or`,`True if and only if the two operands have different Boolean values.`]], b:1, p:3}],
tr:[`<b>^</b> صحيح فقط إذا كانت القيمتان <b>مختلفتين</b>؛ وهو مثل <b>!=</b>.`,`<b>&&</b> يحتاج الاثنين true. <b>||</b> يكفيه واحد.`]},
{n:37, t:`Truth Table for Operator !`, ta:`جدول الصدق للعامل !`, i:2, img:1,
p:[[`p = true → !p = false: !(age > 18) is false, because (age > 18) is true.`,`p صحيح ← !p خطأ: !(age > 18) خطأ لأن (age > 18) صحيح.`],
[`p = false → !p = true: !(weight == 150) is true, because (weight == 150) is false.`,`p خطأ ← !p صحيح: !(weight == 150) صحيح لأن (weight == 150) خطأ.`],
[`# Example values: age = 24, weight = 140`,`# القيم: العمر 24، الوزن 140`]]},
{n:38, t:`Truth Table for Operator &&`, ta:`جدول الصدق للعامل &&`, i:3, img:1,
p:[[`false && false → false`,`خطأ و خطأ ← خطأ`],[`false && true → false: (age > 28) && (weight <= 140) is false, because (age > 28) is false.`,`خطأ و صح ← خطأ: لأن (age > 28) خطأ.`],[`true && false → false: (age > 18) && (weight > 140) is false, because (weight > 140) is false.`,`صح و خطأ ← خطأ: لأن (weight > 140) خطأ.`],[`true && true → true: (age > 18) && (weight >= 140) is true, because both are true.`,`صح و صح ← صح: لأن الاثنين صحيحان.`]],
x:`في السلايد الأصلي مكتوب في السطر الثاني «is true» وهذا خطأ مطبعي: الصحيح <b>false</b> لأن أحد الطرفين خطأ.`,
tr:[`&& ناتجه <b>true في حالة واحدة فقط</b>: الطرفان true.`]},
{n:39, t:`Truth Table for Operator ||`, ta:`جدول الصدق للعامل ||`, i:3, img:1,
p:[[`false || false → false: (age > 34) || (weight >= 150) is false.`,`خطأ أو خطأ ← خطأ.`],[`false || true → true: (age > 34) || (weight <= 140) is true, because (weight <= 140) is true.`,`خطأ أو صح ← صح.`],[`true || false → true: (age > 14) || (weight >= 150) is true, because (age > 14) is true.`,`صح أو خطأ ← صح.`],[`true || true → true`,`صح أو صح ← صح`]],
x:`في السلايد الأصلي مكتوب في السطر الثالث «is false» وهذا خطأ مطبعي: الصحيح <b>true</b> لأن (age > 14) صحيح.`,
tr:[`|| ناتجه <b>false في حالة واحدة فقط</b>: الطرفان false.`]},
{n:40, t:`Truth Table for Operator ^`, ta:`جدول الصدق للعامل ^`, i:3, img:1,
p:[[`false ^ false → false: (age > 34) ^ (weight > 140) is false, because both are false.`,`خطأ ^ خطأ ← خطأ (متساويان).`],[`false ^ true → true: (age > 34) ^ (weight >= 140) is true.`,`خطأ ^ صح ← صح (مختلفان).`],[`true ^ false → true: (age > 14) ^ (weight > 140) is true.`,`صح ^ خطأ ← صح (مختلفان).`],[`true ^ true → false`,`صح ^ صح ← خطأ (متساويان).`],
[`Exclusive or (^) operator of two Boolean operands is true if and only if the two operands have different Boolean values. Note that p1 ^ p2 is the same as p1 != p2.`,`العامل ^ صحيح إذا وفقط إذا كانت القيمتان مختلفتين. و p1 ^ p2 مثل p1 != p2.`]],
x:`في السلايد الأصلي مكتوب في السطر الأول «is true» وهذا خطأ مطبعي: الصحيح <b>false</b> لأن الطرفين متساويان (كلاهما false).`,
q:[{k:'list', q:`Write the truth tables of &&, || and ^.`, tb:[[`p1`,`p2`,`p1 && p2`,`p1 || p2`,`p1 ^ p2`],[`false`,`false`,`false`,`false`,`false`],[`false`,`true`,`false`,`true`,`true`],[`true`,`false`,`false`,`true`,`true`],[`true`,`true`,`true`,`true`,`false`]], aa:`جدول واحد يجمع الثلاثة.`, b:2, p:3}]},
{n:41, t:`Examples (TestBooleanOperators)`, ta:`أمثلة على العوامل المنطقية`, i:2, img:1,
p:[[`$if (number % 2 == 0 && number % 3 == 0)
  System.out.println(number + " is divisible by 2 and 3.");

if (number % 2 == 0 || number % 3 == 0)
  System.out.println(number + " is divisible by 2 or 3.");

if (number % 2 == 0 ^ number % 3 == 0)
  System.out.println(number + " divisible by 2 or 3, but not both.");`,`&& يقبل القسمة على الاثنين. || على أحدهما على الأقل. ^ على واحد فقط وليس الاثنين.`]],
q:[{k:'code', q:`If number is 6, which messages are printed by TestBooleanOperators? And if number is 4?`, a:`- number = 6: "6 is divisible by 2 and 3." and "6 is divisible by 2 or 3." (not the ^ message, because both conditions are true).\n- number = 4: "4 is divisible by 2 or 3." and "4 divisible by 2 or 3, but not both."`, aa:`طبّق جداول الصدق على كل شرط.`, b:2, p:2}]},
{n:42, t:`Problem: Determining Leap Year?`, ta:`مسألة: هل السنة كبيسة؟`, i:3,
p:[[`This program first prompts the user to enter a year as an int value and checks if it is a leap year.`,`البرنامج يطلب من المستخدم إدخال سنة كعدد صحيح، ويفحص هل هي كبيسة.`],
[`A year is a leap year if it is divisible by 4 but not by 100, or it is divisible by 400.`,`السنة كبيسة إذا كانت تقبل القسمة على 4 ولا تقبل القسمة على 100، أو تقبل القسمة على 400.`],
[`$(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)`,`الشرط مكتوبًا بجافا.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to check whether a year is a leap year.`, code:`• Input a year
• if (the year is divisible by 4 but not by 100) or (the year is divisible by 400)
      Print "Leap year"
  else
      Print "Not a leap year"`, p:3, w:`مسألة السلايد نفسها، وشرطها مركّب بالعوامل المنطقية`},
{k:'algo', q:`Write an algorithm to check whether a year is a leap year.`, code:`Step 1: Input year
Step 2: if ((year % 4 = 0 AND year % 100 ≠ 0) OR (year % 400 = 0)) then
            Print "Leap year"
        else
            Print "Not a leap year"
        endif`, p:3}
],
tr:[`2000 كبيسة (تقبل القسمة على 400). 1900 <b>ليست</b> كبيسة (على 100 وليست على 400). 2024 كبيسة.`]},
{n:43, t:`Problem: Lottery`, ta:`مسألة: اليانصيب`, i:1,
p:[[`Write a program that randomly generates a lottery of a two-digit number, prompts the user to enter a two-digit number, and determines whether the user wins according to the following rule:`,`اكتب برنامجًا يولّد عشوائيًا رقم يانصيب من خانتين، ويطلب من المستخدم رقمًا من خانتين، ويحدد هل فاز حسب القاعدة:`],
[`- If the user input matches the lottery in exact order, the award is $10,000.`,`- إذا طابق الرقم اليانصيب بنفس الترتيب، الجائزة 10,000 دولار.`],
[`- If the user input matches the lottery, the award is $3,000.`,`- إذا طابق الأرقام (بترتيب مختلف)، الجائزة 3,000 دولار.`],
[`- If one digit in the user input matches a digit in the lottery, the award is $1,000.`,`- إذا طابق رقم واحد من الإدخال رقمًا في اليانصيب، الجائزة 1,000 دولار.`]]}
]});

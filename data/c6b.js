DB.ch({
id:'c6b', no:6.5, tab:'ش6 ب', short:'الدوال 2', pdf:'7-Chapter 6 Methods-2.pdf',
t:'Methods (Part 2)', ta:'الدوال (الجزء 2)',
intro:`تمرير المعاملات بالقيمة (pass-by-value)، التحميل الزائد للدوال (overloading) والاستدعاء الغامض، نطاق المتغيرات المحلية، تجريد الدوال (الصندوق الأسود)، والتحسين التدريجي (top-down)، وفوائد الدوال.`,
slides:[
{n:1, t:`Chapter 6.2 Methods`, ta:`الشابتر 6.2: الدوال`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Passing Arguments by Values (questions)`, ta:`تمرير المعاملات بالقيمة (أسئلة)`, i:2,
p:[[`Suppose you invoke the method using nPrintln("Welcome to Java", 5); What is the output?`,`افترض أنك استدعيت الدالة بـ nPrintln("Welcome to Java", 5); ما الناتج؟`],
[`Suppose you invoke the method using nPrintln("Computer Science", 15); What is the output?`,`وإذا استدعيتها بـ nPrintln("Computer Science", 15); ما الناتج؟`],
[`Can you invoke the method using nPrintln(15, "Computer Science");`,`هل تستطيع استدعاءها بـ nPrintln(15, "Computer Science")؟`]],
q:[{k:'code', q:`For nPrintln(String message, int n): what is the output of nPrintln("Welcome to Java", 5) and nPrintln("Computer Science", 15)? Can you call nPrintln(15, "Computer Science")?`, a:`- nPrintln("Welcome to Java", 5) prints "Welcome to Java" 5 times (each on a new line).\n- nPrintln("Computer Science", 15) prints "Computer Science" 15 times.\n- nPrintln(15, "Computer Science") is wrong (compile error): the arguments must be in the same order and type as the parameters (String first, then int).`, b:2, p:3, w:`أسئلة مكتوبة في سلايد الدكتور`}]},
{n:3, t:`Passing Arguments by Values (parameter order)`, ta:`ترتيب المعاملات`, i:3,
p:[[`$public static void nPrintln(String message, int n) {
  for (int i = 0; i < n; i++)
    System.out.println(message);
}`,`دالة تطبع الرسالة n مرة.`],
[`The power of a method is its ability to work with parameters.`,`قوة الدالة في قدرتها على العمل مع المعاملات.`],
[`You can use println to print any string and max to find the maximum of any two int values.`,`تقدر تستخدم println لطباعة أي نص، و max لإيجاد الأكبر من أي قيمتين int.`],
[`When calling a method, you need to provide arguments, which must be given in the same order as their respective parameters in the method signature. This is known as parameter order association.`,`عند استدعاء دالة يجب أن تعطي وسائط بنفس ترتيب المعاملات المقابلة لها في توقيع الدالة. هذا يسمى parameter order association (ربط المعاملات بالترتيب).`],
[`For example, the method above prints a message n times.`,`مثلًا الدالة أعلاه تطبع رسالة n مرة.`]],
q:[{k:'def', q:`What is parameter order association?`, a:`When calling a method, the arguments must be given in the same order as their respective parameters in the method signature. This is known as parameter order association.`, b:1, p:3}]},
{n:4, t:`Passing Arguments by Values (example)`, ta:`مثال على الترتيب`, i:2,
p:[[`You can use nPrintln("Hello", 3) to print Hello three times.`,`تقدر تستخدم nPrintln("Hello", 3) لطباعة Hello ثلاث مرات.`],
[`The nPrintln("Hello",3) statement passes the actual string parameter Hello to the parameter message, passes 3 to n, and prints Hello three times.`,`الجملة nPrintln("Hello",3) تمرر النص Hello إلى المعامل message، وتمرر 3 إلى n، وتطبع Hello ثلاث مرات.`],
[`However, the statement nPrintln(3, "Hello") would be wrong.`,`لكن الجملة nPrintln(3, "Hello") خاطئة.`],
[`The data type of 3 does not match the data type for the first parameter, message, nor does the second argument, Hello, match the second parameter, n.`,`نوع 3 لا يطابق نوع المعامل الأول message، ولا الوسيط الثاني Hello يطابق المعامل الثاني n.`]],
tr:[`<b>nPrintln(3, "Hello")</b> خطأ لأن الترتيب والنوع لا يطابقان المعاملات.`]},
{n:5, t:`Pass-by-value`, ta:`التمرير بالقيمة`, i:3,
p:[[`Parameters can be passed by value or by reference.`,`المعاملات يمكن تمريرها بالقيمة أو بالمرجع.`],
[`Pass-by-value means that when you call a method, a copy of the value of each actual parameter is passed to the method.`,`التمرير بالقيمة يعني أنه عند استدعاء الدالة، تُمرر نسخة من قيمة كل معامل فعلي إلى الدالة.`],
[`You can change that copy inside the method, but this will have no effect on the actual parameter. (Any changes to one variable don’t modify the other.)`,`تقدر تغيّر هذه النسخة داخل الدالة، لكن هذا لا يؤثر على المعامل الفعلي (أي تغيير في متغير لا يعدّل الآخر).`],
[`The following program shows an example of passing parameter by value. The values of the arguments remains the same even after the method invocation.`,`البرنامج التالي مثال على التمرير بالقيمة. قيم الوسائط تبقى كما هي حتى بعد استدعاء الدالة.`]],
q:[{k:'def', q:`Define pass-by-value.`, a:`Pass-by-value means that when you call a method, a copy of the value of each actual parameter is passed to the method. You can change that copy inside the method, but this will have no effect on the actual parameter.`, aa:`تُمرر نسخة من القيمة؛ تغيير النسخة داخل الدالة لا يغيّر المتغير الأصلي.`, b:1, p:3}],
tr:[`في pass-by-value المتغير الأصلي <b>لا يتغير</b> مهما فعلت الدالة.`]},
{n:6, t:`Passing Arguments by Values (variable)`, ta:`تمرير متغير بالقيمة`, i:2,
p:[[`When you invoke a method with an argument, the value of the argument is passed to the parameter. This is referred to as pass-by-value.`,`عند استدعاء دالة بوسيط، تُمرر قيمة الوسيط إلى المعامل. هذا يسمى التمرير بالقيمة.`],
[`If the argument is a variable rather than a literal value, the value of the variable is passed to the parameter.`,`إذا كان الوسيط متغيرًا وليس قيمة حرفية، تُمرر قيمة المتغير إلى المعامل.`]]},
{n:7, t:`Passing Arguments by Values (Listing 6.4)`, ta:`مثال increment`, i:3,
p:[[`The variable is not affected, regardless of the changes made to the parameter inside the method.`,`المتغير لا يتأثر، مهما كانت التغييرات على المعامل داخل الدالة.`],
[`As shown in Listing 6.4, the value of x (1) is passed to the parameter n to invoke the increment method (line 5).`,`كما في Listing 6.4، قيمة x (وهي 1) تُمرر إلى المعامل n عند استدعاء الدالة increment (السطر 5).`],
[`The parameter n is incremented by 1 in the method (line 10), but x is not changed no matter what the method does.`,`المعامل n يزيد بواحد داخل الدالة (السطر 10)، لكن x لا تتغير مهما فعلت الدالة.`]],
x:`كود Listing 6.4 في الكتاب: x = 1 في main، ثم increment(x) تزيد n فيصبح 2 داخل الدالة، وبعد الرجوع تُطبع x = <b>1</b>.`,
q:[{k:'code', q:`int x = 1; increment(x); where increment(int n) does n++. What is the value of x after the call?`, a:`x is still 1. Only the copy n is incremented to 2 inside the method; x is not changed (pass-by-value).`, b:2, p:3}]},
{n:8, t:`Pass by Value (TestPassByValue)`, ta:`مثال التمرير بالقيمة`, i:0, skip:`زر تشغيل TestPassByValue.`},
{n:9, t:`Overloading Methods`, ta:`التحميل الزائد للدوال`, i:3,
p:[[`Overloading methods enables you to define the methods with the same name as long as their signatures are different.`,`التحميل الزائد يسمح لك بتعريف دوال بنفس الاسم طالما توقيعاتها مختلفة.`],
[`The max method that was used earlier works only with the int data type.`,`الدالة max السابقة تعمل فقط مع النوع int.`],
[`But what if you need to determine which of two floating-point numbers has the maximum value? The solution is to create another method with the same name but different parameters, as shown in the following code:`,`لكن ماذا لو احتجت أن تعرف الأكبر من رقمين عشريين؟ الحل إنشاء دالة أخرى بنفس الاسم لكن بمعاملات مختلفة، كما في الكود:`],
[`$public static double max(double num1, double num2) {
  if (num1 > num2)
    return num1;
  else
    return num2;
}`,`نسخة max للأعداد العشرية.`]]},
{n:10, t:`Overloading Methods (definition)`, ta:`تعريف التحميل الزائد`, i:3,
p:[[`If you call max with int parameters, the max method that expects int parameters will be invoked;`,`إذا استدعيت max بمعاملات int، تُستدعى max التي تتوقع int؛`],
[`if you call max with double parameters, the max method that expects double parameters will be invoked.`,`وإذا استدعيتها بمعاملات double، تُستدعى max التي تتوقع double.`],
[`This is referred to as method overloading; that is, two methods have the same name but different parameter lists within one class.`,`هذا يسمى التحميل الزائد للدوال (method overloading): دالتان بنفس الاسم لكن بقوائم معاملات مختلفة داخل كلاس واحد.`],
[`The Java compiler determines which method to use based on the method signature.`,`مترجم جافا يحدد أي دالة يستخدم بناءً على توقيع الدالة.`]],
q:[{k:'def', q:`Define method overloading.`, a:`Method overloading means two methods have the same name but different parameter lists within one class. The Java compiler determines which method to use based on the method signature.`, aa:`دالتان بنفس الاسم وقوائم معاملات مختلفة في نفس الكلاس، والمترجم يختار حسب التوقيع.`, b:1, p:3}],
tr:[`الدوال المحمّلة تختلف في <b>قائمة المعاملات</b>. الاختلاف في نوع القيمة المرجعة وحده <b>لا يكفي</b>.`]},
{n:11, t:`TestMethodOverloading (code)`, ta:`مثال التحميل الزائد`, i:2, img:1,
p:[[`$System.out.println("The maximum of 3 and 4 is " + max(3, 4));
System.out.println("The maximum of 3.0 and 5.4 is " + max(3.0, 5.4));
System.out.println("The maximum of 3.0, 5.4, and 10.14 is " + max(3.0, 5.4, 10.14));

public static int max(int num1, int num2) { ... }
public static double max(double num1, double num2) { ... }
public static double max(double num1, double num2, double num3) {
  return max(max(num1, num2), num3);
}`,`ثلاث دوال max: اثنان int، اثنان double، ثلاثة double.`],
[`Output: The maximum of 3 and 4 is 4 · The maximum of 3.0 and 5.4 is 5.4 · The maximum of 3.0, 5.4, and 10.14 is 10.14`,`الناتج: 4، ثم 5.4، ثم 10.14`]],
q:[{k:'code', q:`Which max method is invoked by max(3, 4), max(3.0, 5.4) and max(3.0, 5.4, 10.14)?`, a:`- max(3, 4) invokes max(int, int) and returns 4.\n- max(3.0, 5.4) invokes max(double, double) and returns 5.4.\n- max(3.0, 5.4, 10.14) invokes max(double, double, double) and returns 10.14.`, b:2, p:2}]},
{n:12, t:`Overloading the max Method`, ta:`التحميل الزائد لـ max`, i:0, skip:`نفس دالة max للأعداد العشرية مع زر تشغيل.`},
{n:13, t:`Note: Ambiguous Invocation`, ta:`ملاحظة: الاستدعاء الغامض`, i:3,
p:[[`Sometimes there may be two or more possible matches for an invocation of a method, but the compiler cannot determine the most specific match.`,`أحيانًا يكون هناك تطابقان ممكنان أو أكثر لاستدعاء دالة، لكن المترجم لا يستطيع تحديد الأنسب.`],
[`This is referred to as ambiguous invocation. Ambiguous invocation is a compile error.`,`هذا يسمى الاستدعاء الغامض (ambiguous invocation)، وهو خطأ ترجمة.`]],
q:[{k:'def', q:`What is ambiguous invocation?`, a:`Ambiguous invocation is when there are two or more possible matches for an invocation of a method, but the compiler cannot determine the most specific match. It is a compile error.`, b:1, p:3}],
tr:[`الاستدعاء الغامض = خطأ <b>ترجمة</b> (compile error)، وليس خطأ تشغيل.`]},
{n:14, t:`Ambiguous Invocation (example)`, ta:`مثال الاستدعاء الغامض`, i:2,
p:[[`$public class AmbiguousOverloading {
  public static void main(String[] args) {
    System.out.println(max(1, 2));
  }
  public static double max(int num1, double num2) {
    if (num1 > num2) return num1;
    else return num2;
  }
  public static double max(double num1, int num2) {
    if (num1 > num2) return num1;
    else return num2;
  }
}`,`max(1, 2): الاثنان int، والدالتان كل واحدة تقبلها بتحويل أحد المعاملين.`],
[`Both max(int, double) and max(double, int) are possible candidates to match max(1, 2). Because neither is better than the other, the invocation is ambiguous, resulting in a compile error.`,`كلتا الدالتين max(int, double) و max(double, int) تصلح لـ max(1, 2). ولأن لا واحدة أفضل من الأخرى، الاستدعاء غامض ويحدث خطأ ترجمة.`]]},
{n:15, t:`The Scope of Variables`, ta:`نطاق المتغيرات`, i:3,
p:[[`The scope of a variable is the part of the program where the variable can be referenced.`,`نطاق المتغير هو جزء البرنامج الذي يمكن فيه الرجوع إلى المتغير.`],
[`A variable defined inside a method is referred to as a local variable.`,`المتغير المعرّف داخل دالة يسمى متغيرًا محليًا (local variable).`],
[`The scope of a local variable starts from its declaration and continues to the end of the block that contains the variable.`,`نطاق المتغير المحلي يبدأ من تعريفه ويستمر حتى نهاية الكتلة التي تحتويه.`],
[`A local variable must be declared and assigned a value before it can be used.`,`المتغير المحلي يجب أن يُعرَّف ويُعطى قيمة قبل استخدامه.`]],
q:[
{k:'def', q:`What is a local variable? What is its scope?`, a:`A variable defined inside a method is referred to as a local variable. The scope of a local variable starts from its declaration and continues to the end of the block that contains the variable.`, b:1, p:3}
]},
{n:16, t:`The Scope of Variables, cont. (parameters and for)`, ta:`نطاق المعاملات ومتغير for`, i:3, img:1,
p:[[`A parameter is actually a local variable. The scope of a method parameter covers the entire method.`,`المعامل في الحقيقة متغير محلي. نطاق معامل الدالة يغطي الدالة كلها.`],
[`A variable declared in the initial-action part of a for-loop header has its scope in the entire loop.`,`المتغير المعرّف في جزء التهيئة من رأس حلقة for نطاقه الحلقة كلها.`],
[`$public static void method1() {
  for (int i = 1; i < 10; i++) {   // the scope of i: the entire loop
    int j;                          // the scope of j: from here to the end of the loop body
  }
}`,`i نطاقها الحلقة كلها، و j من تعريفها حتى نهاية جسم الحلقة.`]],
tr:[`المعامل <b>متغير محلي</b>، ونطاقه <b>الدالة كلها</b>.`]},
{n:17, t:`The Scope of Variables, cont. (loop body)`, ta:`نطاق متغير داخل جسم الحلقة`, i:2, img:1,
p:[[`However, a variable declared inside a for-loop body has its scope limited in the loop body from its declaration to the end of the block that contains the variable, as shown in Figure.`,`لكن المتغير المعرّف داخل جسم حلقة for نطاقه محدود بجسم الحلقة: من تعريفه حتى نهاية الكتلة التي تحتويه، كما في الشكل.`]]},
{n:18, t:`The Scope of Variables, cont. (same name)`, ta:`نفس الاسم في كتل مختلفة`, i:3, img:1,
p:[[`$public static void method1() {   // It is fine to declare i in two non-nesting blocks
  int x = 1;
  int y = 1;
  for (int i = 1; i < 10; i++) {
    x += i;
  }
  for (int i = 1; i < 10; i++) {
    y += i;
  }
}

public static void method2() {   // It is wrong to declare i in two nesting blocks
  int i = 1;
  int sum = 0;
  for (int i = 1; i < 10; i++)
    sum += i;
}`,`method1 صحيحة: i معرّفة في حلقتين منفصلتين. method2 خاطئة: i معرّفة مرتين في كتل متداخلة.`],
[`You can declare a local variable with the same name in different blocks in a method, but you cannot declare a local variable twice in the same block or in nested blocks, as shown in Figure.`,`تقدر تعرّف متغيرًا محليًا بنفس الاسم في كتل مختلفة داخل الدالة، لكن لا تقدر تعرّفه مرتين في نفس الكتلة أو في كتل متداخلة.`]]},
{n:19, t:`The Scope of Variables, cont. (rule)`, ta:`القاعدة`, i:3, img:1,
p:[[`A variable can be declared multiple times in nonnested blocks, but only once in nested blocks.`,`المتغير يمكن تعريفه عدة مرات في كتل غير متداخلة، لكن مرة واحدة فقط في الكتل المتداخلة.`]],
tr:[`نفس الاسم: <b>مسموح</b> في كتل غير متداخلة، <b>ممنوع</b> في كتل متداخلة.`]},
{n:20, t:`Method Abstraction`, ta:`تجريد الدوال`, i:3,
p:[[`The key to developing software is to apply the concept of abstraction.`,`مفتاح تطوير البرمجيات تطبيق مفهوم التجريد.`],
[`Method abstraction is achieved by separating the use of a method from its implementation.`,`تجريد الدالة يتحقق بفصل استخدام الدالة عن طريقة تنفيذها.`],
[`The client can use a method without knowing how it is implemented.`,`المستخدم يستطيع استخدام الدالة بدون أن يعرف كيف نُفّذت.`],
[`The details of the implementation are encapsulated in the method and hidden from the client who invokes the method.`,`تفاصيل التنفيذ مغلّفة داخل الدالة ومخفية عن المستخدم الذي يستدعيها.`],
[`This is also known as information hiding or encapsulation.`,`هذا يسمى أيضًا إخفاء المعلومات أو التغليف.`]],
q:[{k:'def', q:`Define method abstraction.`, a:`Method abstraction is achieved by separating the use of a method from its implementation. The client can use a method without knowing how it is implemented. This is also known as information hiding or encapsulation.`, aa:`فصل استخدام الدالة عن تنفيذها؛ يسمى أيضًا إخفاء المعلومات أو التغليف.`, b:1, p:3}]},
{n:21, t:`Method Abstraction (black box)`, ta:`الصندوق الأسود`, i:3, img:1,
p:[[`If you decide to change the implementation, the client program will not be affected, provided that you do not change the method signature.`,`إذا قررت تغيير التنفيذ، لن يتأثر برنامج المستخدم، بشرط ألا تغيّر توقيع الدالة.`],
[`The implementation of the method is hidden from the client in a “black box,” as shown in Figure.`,`تنفيذ الدالة مخفي عن المستخدم في «صندوق أسود»، كما في الشكل.`],
[`# Optional arguments for input → Method Header / Method body (Black Box) → Optional return value`,`# وسائط اختيارية كمدخلات ← رأس الدالة / جسمها (الصندوق الأسود) ← قيمة مرجعة اختيارية`],
[`You can think of the method body as a black box that contains the detailed implementation for the method.`,`تقدر تعتبر جسم الدالة صندوقًا أسود يحتوي التنفيذ التفصيلي للدالة.`]],
tr:[`تغيير التنفيذ <b>لا يؤثر</b> على المستخدم، طالما التوقيع لم يتغير.`]},
{n:22, t:`Method Abstraction (stepwise refinement)`, ta:`التحسين التدريجي`, i:3,
p:[[`The concept of method abstraction can be applied to the process of developing programs.`,`مفهوم تجريد الدوال يمكن تطبيقه على عملية تطوير البرامج.`],
[`When writing a large program, you can use the divide-and-conquer strategy, also known as stepwise refinement, to decompose it into subproblems.`,`عند كتابة برنامج كبير، تستخدم استراتيجية «فرّق تسد»، وتسمى أيضًا التحسين التدريجي (stepwise refinement)، لتقسيمه إلى مشكلات فرعية.`],
[`The subproblems can be further decomposed into smaller, more manageable problems.`,`والمشكلات الفرعية يمكن تقسيمها أكثر إلى مشكلات أصغر يسهل التحكم بها.`],
[`Suppose you write a program that displays the calendar for a given month of the year. The program prompts the user to enter the year and the month, then displays the entire calendar for the month.`,`افترض أنك تكتب برنامجًا يعرض تقويم شهر معيّن. البرنامج يطلب السنة والشهر، ثم يعرض تقويم الشهر كاملًا.`]],
q:[{k:'def', q:`What is stepwise refinement?`, a:`Stepwise refinement, also known as the divide-and-conquer strategy, is used when writing a large program to decompose it into subproblems. The subproblems can be further decomposed into smaller, more manageable problems.`, b:1, p:3}]},
{n:23, t:`PrintCalendar Case Study`, ta:`دراسة حالة: طباعة التقويم`, i:1,
p:[[`Let us use the PrintCalendar example to demonstrate the stepwise refinement approach.`,`لنستخدم مثال PrintCalendar لتوضيح طريقة التحسين التدريجي.`]]},
{n:24, t:`Design Diagram (Top-Down Design)`, ta:`مخطط التصميم (من الأعلى للأسفل)`, i:2,
p:[[`Top-Down Design`,`التصميم من الأعلى إلى الأسفل`],[`How would you get started on such a program? Would you immediately start coding?`,`كيف تبدأ برنامجًا كهذا؟ هل تبدأ كتابة الكود فورًا؟`]],
x:`الجواب: لا. تبدأ بتقسيم المشكلة إلى دوال صغيرة (كما في السلايدات 25 إلى 31)، ثم تكتب كل دالة لوحدها.`},
{n:25, t:`Design Diagram`, ta:`مخطط التصميم`, i:2, img:1,
p:[[`# printCalendar (main) → readInput, printMonth`,`# الدالة الرئيسية ← قراءة المدخلات، طباعة الشهر`],
[`# printMonth → printMonthTitle, printMonthBody`,`# طباعة الشهر ← طباعة العنوان، طباعة الجسم`],
[`# printMonthTitle → getMonthName · printMonthBody → getStartDay, getNumOfDaysInMonth`,`# العنوان يحتاج اسم الشهر؛ الجسم يحتاج يوم البداية وعدد أيام الشهر`],
[`# getStartDay → getTotalNumOfDays → getNumOfDaysInMonth → isLeapYear`,`# يوم البداية ← مجموع الأيام ← أيام كل شهر ← هل السنة كبيسة`]]},
{n:26, t:`Design Diagram`, ta:`مخطط التصميم`, i:0, img:1, skip:`نفس المخطط مع تمييز جزء منه (تحريك).`},
{n:27, t:`Design Diagram`, ta:`مخطط التصميم`, i:0, img:1, skip:`نفس المخطط مع تمييز جزء منه (تحريك).`},
{n:28, t:`Design Diagram`, ta:`مخطط التصميم`, i:0, img:1, skip:`نفس المخطط مع تمييز جزء منه (تحريك).`},
{n:29, t:`Design Diagram`, ta:`مخطط التصميم`, i:0, img:1, skip:`نفس المخطط مع تمييز جزء منه (تحريك).`},
{n:30, t:`Design Diagram`, ta:`مخطط التصميم`, i:0, img:1, skip:`نفس المخطط مع تمييز جزء منه (تحريك).`},
{n:31, t:`Design Diagram`, ta:`مخطط التصميم`, i:0, img:1, skip:`المخطط كاملًا.`},
{n:32, t:`Benefits of Stepwise Refinement`, ta:`فوائد التحسين التدريجي`, i:3,
p:[[`Simpler Program`,`برنامج أبسط`],[`Reusing Methods (Write a method once and reuse it anywhere).`,`إعادة استخدام الدوال (اكتب الدالة مرة واستخدمها في أي مكان).`],[`Easier Developing, Debugging, and Testing`,`تطوير وتصحيح أخطاء واختبار أسهل`],[`Better Facilitating Teamwork`,`تسهيل أفضل للعمل الجماعي`]],
q:[{k:'list', q:`List the benefits of stepwise refinement.`, a:`- Simpler program\n- Reusing methods (write a method once and reuse it anywhere)\n- Easier developing, debugging, and testing\n- Better facilitating teamwork`, b:1, p:3}]},
{n:33, t:`Benefits of Methods`, ta:`فوائد الدوال`, i:3,
p:[[`Avoid repeating code`,`تجنب تكرار الكود`],[`Information hiding. Hide the implementation from the user.`,`إخفاء المعلومات: إخفاء التنفيذ عن المستخدم.`],[`Reduce complexity.`,`تقليل التعقيد.`],[`Makes program development more manageable`,`تجعل تطوير البرنامج أسهل في التحكم`],[`Software reusability`,`إعادة استخدام البرمجيات`]],
q:[{k:'list', q:`List the benefits of methods.`, a:`- Avoid repeating code\n- Information hiding: hide the implementation from the user\n- Reduce complexity\n- Makes program development more manageable\n- Software reusability`, b:1, p:3}],
tr:[`لا تخلط بين القائمتين: «فوائد الدوال» (5) و«فوائد التحسين التدريجي» (4).`]}
]});

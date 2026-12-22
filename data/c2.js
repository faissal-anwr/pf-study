DB.ch({
id:'c2', no:2, tab:'ش2', short:'أساسيات البرمجة', pdf:'3-Chapter 2 Elementary Programming.pdf',
t:'Elementary Programming', ta:'أساسيات البرمجة',
intro:`المتغيرات، الثوابت، المعرّفات وقواعدها، أنواع البيانات العددية، العوامل (% و / والقسمة الصحيحة)، ++ و --، وقراءة المدخلات بـ Scanner، ثم مراحل دورة حياة البرمجيات. فيه مسائل جاهزة للـ Algorithm والـ Pseudocode: مساحة الدائرة، متوسط ثلاثة أرقام، تحويل الحرارة، الدقائق والثواني.`,
slides:[
{n:1, t:`Chapter 2: Elementary Programming`, ta:`الشابتر 2: أساسيات البرمجة`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Motivations`, ta:`الدوافع`, i:1,
p:[[`In the preceding chapter, you learned how to create, compile, and run a Java program.`,`في الشابتر السابق تعلمت كيف تنشئ برنامج جافا وتترجمه وتشغّله.`],
[`Starting from this chapter, you will learn how to solve practical problems programmatically.`,`من هذا الشابتر ستتعلم كيف تحل مشكلات عملية برمجيًا.`],
[`Through these problems, you will learn Java primitive data types and related subjects, such as variables, constants, data types, operators, expressions, and input and output.`,`ومن خلالها ستتعلم أنواع البيانات الأساسية في جافا ومواضيع مرتبطة، مثل المتغيرات، الثوابت، أنواع البيانات، العوامل، التعابير، والإدخال والإخراج.`]]},
{n:3, t:`Objectives`, ta:`الأهداف`, i:0, skip:`قائمة أهداف الشابتر (أرقام أقسام الكتاب). كلها مشروحة في السلايدات التالية.`},
{n:4, t:`Introducing Programming with an Example`, ta:`مدخل إلى البرمجة بمثال`, i:0, skip:`Listing 2.1: برنامج يحسب مساحة الدائرة (زر تشغيل). الكود في السلايد 10.`},

{n:5, t:`Writing a Simple Program`, ta:`كتابة برنامج بسيط`, i:2,
p:[[`Writing a program involves designing a strategy for solving the problem and then using a programming language to implement that strategy.`,`كتابة البرنامج تتضمن تصميم استراتيجية لحل المشكلة، ثم استخدام لغة برمجة لتنفيذ تلك الاستراتيجية.`],
[`Let’s first consider the simple problem of computing the area of a circle. How do we write a program for solving this problem?`,`لنبدأ بمسألة بسيطة: حساب مساحة الدائرة. كيف نكتب برنامجًا لحلها؟`]]},

{n:6, t:`Writing a Simple Program (algorithm)`, ta:`كتابة برنامج بسيط (الخوارزمية)`, i:3,
p:[[`Writing a program involves designing algorithms and translating algorithms into programming instructions, or code.`,`كتابة البرنامج تتضمن تصميم الخوارزميات وترجمتها إلى تعليمات برمجية، أي كود.`],
[`An algorithm describes how a problem is solved by listing the actions that need to be taken and the order of their execution.`,`الخوارزمية تصف كيف تُحل المشكلة بسرد الأفعال المطلوبة وترتيب تنفيذها.`]],
q:[{k:'def', q:`What does an algorithm describe?`, a:`An algorithm describes how a problem is solved by listing the actions that need to be taken and the order of their execution.`, aa:`كيف تُحل المشكلة: الأفعال المطلوبة وترتيب تنفيذها.`, b:1, p:3, w:`تعريف ثانٍ للخوارزمية بصياغة الكتاب`}]},

{n:7, t:`Writing a Simple Program (pseudocode)`, ta:`كتابة برنامج بسيط (الـ Pseudocode)`, i:3,
p:[[`Algorithms can help the programmer plan a program before writing it in a programming language.`,`الخوارزميات تساعد المبرمج على تخطيط البرنامج قبل كتابته بلغة برمجة.`],
[`Algorithms can be described in natural languages or in pseudocode (natural language mixed with some programming code).`,`يمكن وصف الخوارزميات باللغات الطبيعية أو بالـ pseudocode (لغة طبيعية مخلوطة ببعض الكود البرمجي).`]],
q:[{k:'def', q:`What is pseudocode? (Chapter 2 wording)`, a:`Pseudocode is natural language mixed with some programming code.`, aa:`لغة طبيعية مخلوطة ببعض الكود.`, b:1, p:2}]},

{n:8, t:`Algorithm: area of a circle`, ta:`خوارزمية: مساحة الدائرة`, i:3,
p:[[`The algorithm for calculating the area of a circle can be described as follows:`,`خوارزمية حساب مساحة الدائرة يمكن وصفها هكذا:`],
[`1- Read in the circle’s radius.`,`1- اقرأ نصف قطر الدائرة.`],
[`2- Compute the area using the following formula: Area = radius * radius * PI (3.14159)`,`2- احسب المساحة بالقانون: المساحة = نصف القطر × نصف القطر × π (3.14159)`],
[`3- Display the result`,`3- اعرض النتيجة`]],
q:[
{k:'pseudo', q:`Write a pseudocode to calculate the area of a circle.`, code:`• Read in the circle's radius
• Compute the area using the formula: area = radius * radius * PI (3.14159)
• Display the area`, b:2, p:3, w:`خطوات السلايد نفسها`},
{k:'algo', q:`Write an algorithm to calculate the area of a circle.`, code:`Step 1: Input radius
Step 2: area ← radius * radius * 3.14159
Step 3: Print area`, aa:`نفس خطوات السلايد بشكل خوارزمية الدكتور في ش1.1 (Step والسهم).`, b:2, p:3}
]},

{n:9, t:`Trace a Program Execution`, ta:`تتبع تنفيذ البرنامج`, i:1, img:1, skip:`تتبع متحرك: بداية البرنامج، radius بلا قيمة بعد.`},
{n:10, t:`Trace: declare radius`, ta:`التتبع: تعريف radius`, i:3,
p:[[`$public class ComputeArea {
  /** Main method */
  public static void main(String[] args) {
    double radius;
    double area;
    // Step 1: Assign a radius
    radius = 20;
    // Step 2: Compute area
    area = radius * radius * 3.14159;
    // Step 3: Display results
    System.out.println("The area for the circle of radius " +
      radius + " is " + area);
  }
}`,`برنامج مساحة الدائرة كاملًا.`],
[`In order to store the radius, the program needs to declare a symbol called a variable.`,`لكي يخزّن البرنامج نصف القطر، يحتاج أن يعرّف رمزًا اسمه متغير.`],
[`A variable represents a value stored in the computer’s memory.`,`المتغير يمثّل قيمة مخزّنة في ذاكرة الحاسب.`],
[`Rather than using x and y as variable names, choose descriptive names: in this case, radius for radius, and area for area.`,`بدل استخدام x و y كأسماء للمتغيرات، اختر أسماء واصفة: هنا radius لنصف القطر و area للمساحة.`]],
q:[{k:'def', q:`What is a variable?`, a:`A variable represents a value stored in the computer’s memory.`, aa:`قيمة مخزّنة في الذاكرة.`, b:1, p:3}]},
{n:11, t:`Trace: declare area`, ta:`التتبع: تعريف area`, i:2, img:1,
p:[[`To let the compiler know what radius and area are, specify their data types.`,`لكي يعرف المترجم ما هما radius و area، حدّد نوع بياناتهما.`],
[`The reserved word double indicates that radius and area are floating-point values stored in the computer.`,`الكلمة المحجوزة double تدل على أن radius و area قيم عشرية (floating-point) مخزنة في الحاسب.`]],
tr:[`<b>double</b> = عدد عشري (floating-point).`]},
{n:12, t:`Trace: assign 20 to radius`, ta:`التتبع: إسناد 20 إلى radius`, i:1, img:1,
p:[[`The first step is to prompt the user to designate the circle’s radius.`,`الخطوة الأولى أن تطلب من المستخدم تحديد نصف قطر الدائرة.`],
[`For now, you can assign a fixed value to radius in the program as you write the code; later, you’ll modify the program to prompt the user for this value.`,`حاليًا تقدر تعطي radius قيمة ثابتة داخل الكود؛ لاحقًا ستعدّل البرنامج ليطلب القيمة من المستخدم.`]]},
{n:13, t:`Trace: compute area`, ta:`التتبع: حساب المساحة`, i:1, img:1,
p:[[`The second step is to compute area by assigning the result of the expression radius * radius * 3.14159 to area.`,`الخطوة الثانية حساب المساحة بإسناد ناتج التعبير radius * radius * 3.14159 إلى area.`],[`# area = 1256.636`,`# المساحة = 1256.636`]]},
{n:14, t:`Trace: print the result`, ta:`التتبع: طباعة النتيجة`, i:1, img:1,
p:[[`In the final step, the program will display the value of area on the console by using the System.out.println method.`,`في الخطوة الأخيرة يعرض البرنامج قيمة area على الشاشة باستخدام الدالة System.out.println.`]]},

{n:15, t:`Reading Input from the Console`, ta:`قراءة المدخلات من لوحة المفاتيح`, i:3,
p:[[`1. Create a Scanner object`,`1. أنشئ كائن Scanner`],[`$Scanner input = new Scanner(System.in);`,`إنشاء كائن Scanner يقرأ من لوحة المفاتيح.`],
[`2. Use the method nextDouble() to obtain to a double value. For example,`,`2. استخدم الدالة nextDouble() للحصول على قيمة double. مثلًا:`],
[`$System.out.print("Enter a double value: ");
Scanner input = new Scanner(System.in);
double radius = input.nextDouble();`,`اطبع رسالة تطلب قيمة، أنشئ Scanner، واقرأ عددًا عشريًا في radius.`]],
q:[{k:'list', q:`What are the two steps to read input from the console?`, a:`1. Create a Scanner object: Scanner input = new Scanner(System.in);\n2. Use a method such as nextDouble() to obtain a double value: double radius = input.nextDouble();`, b:1, p:2}],
tr:[`Scanner يقرأ من <b>System.in</b>، والطباعة على <b>System.out</b>.`]},

{n:16, t:`Specific Import & Wildcard Import`, ta:`الاستيراد المحدد والاستيراد الشامل`, i:3,
p:[[`Imports can be categorized as:`,`الاستيراد نوعان:`],
[`$import java.util.Scanner; // specific import`,`استيراد محدد.`],
[`The specific import specifies a single class in the import statement. For example, the following statement imports Scanner from the package java.util.`,`الاستيراد المحدد يحدد كلاسًا واحدًا في جملة import. مثلًا هذه الجملة تستورد Scanner من الحزمة java.util.`],
[`$import java.util.*; // wildcard import`,`استيراد شامل.`],
[`The wildcard import imports all the classes in a package by using the asterisk as the wildcard. For example, the following statement imports all the classes from the package java.util.`,`الاستيراد الشامل يستورد كل الكلاسات في الحزمة باستخدام النجمة (*) كرمز شامل. مثلًا هذه الجملة تستورد كل كلاسات java.util.`],
[`The import statement simply tells the compiler where to locate the classes.`,`جملة import فقط تخبر المترجم أين يجد الكلاسات.`],
[`There is no performance difference between a specific import and a wildcard import declaration.`,`لا يوجد فرق في الأداء بين الاستيراد المحدد والشامل.`]],
q:[{k:'diff', q:`What is the difference between a specific import and a wildcard import?`, tb:[[`Specific import`,`Wildcard import`],[`Specifies a single class in the import statement.`,`Imports all the classes in a package by using the asterisk (*) as the wildcard.`],[`import java.util.Scanner;`,`import java.util.*;`]], aa:`المحدد: كلاس واحد. الشامل: كل الكلاسات بالنجمة. ولا فرق في الأداء.`, b:1, p:3}],
tr:[`<b>لا يوجد فرق في الأداء</b> بين الاستيراد المحدد والشامل.`,`Scanner موجود في الحزمة <b>java.util</b>.`]},

{n:17, t:`ComputeAreaWithConsoleInput`, ta:`مساحة الدائرة مع إدخال المستخدم`, i:2, img:1,
p:[[`$import java.util.Scanner; // Scanner is in the java.util package

public class ComputeAreaWithConsoleInput {
  public static void main(String[] args) {
    // Create a Scanner object
    Scanner input = new Scanner(System.in);
    // Prompt the user to enter a radius
    System.out.print("Enter a number for radius: ");
    double radius = input.nextDouble();
    // Compute area
    double area = radius * radius * 3.14159;
    // Display results
    System.out.println("The area for the circle of radius " +
      radius + " is " + area);
  }
}`,`نفس برنامج المساحة، لكن نصف القطر يُقرأ من المستخدم.`]]},

{n:18, t:`ComputeAverageWithConsoleInput`, ta:`متوسط ثلاثة أرقام مع إدخال المستخدم`, i:3,
p:[[`$import java.util.Scanner; // Scanner is in the java.util package

public class ComputeAverage {
  public static void main(String[] args) {
    // Create a Scanner object
    Scanner input = new Scanner(System.in);
    // Prompt the user to enter three numbers
    System.out.print("Enter three numbers: ");
    double number1 = input.nextDouble();
    double number2 = input.nextDouble();
    double number3 = input.nextDouble();
    // Compute average
    double average = (number1 + number2 + number3) / 3;
    // Display result
    System.out.println("The average of " + number1 + " " + number2
      + " " + number3 + " is " + average);
  }
}`,`يقرأ ثلاثة أرقام، يحسب متوسطها، ويطبعه.`]],
q:[
{k:'pseudo', q:`Write a pseudocode that reads three numbers and displays their average.`, code:`• Input three numbers (number1, number2, number3)
• Calculate the average by summing them and dividing by 3
• Print the average`, aa:`مسألة السلايد نفسها بأسلوب أمثلة الدكتور.`, p:3},
{k:'algo', q:`Write an algorithm that reads three numbers and displays their average.`, code:`Step 1: Input number1, number2, number3
Step 2: average ← (number1 + number2 + number3) / 3
Step 3: Print "The average is", average`, p:3}
]},

{n:19, t:`Identifiers`, ta:`المعرّفات`, i:3,
p:[[`Identifiers are the names that identify the elements such as classes, methods, and variables in a program.`,`المعرّفات هي الأسماء التي تعرّف عناصر البرنامج مثل الكلاسات والدوال والمتغيرات.`],
[`ComputeAverage, main, input, number1, number2, number3, and so on are the names of things that appear in the program. In programming terminology, such names are called identifiers.`,`ComputeAverage و main و input و number1… أسماء أشياء تظهر في البرنامج. في مصطلحات البرمجة تسمى هذه الأسماء معرّفات.`]],
q:[{k:'def', q:`Define identifiers.`, a:`Identifiers are the names that identify the elements such as classes, methods, and variables in a program.`, aa:`أسماء عناصر البرنامج: الكلاسات والدوال والمتغيرات.`, b:1, p:3}]},

{n:20, t:`Identifiers (rules)`, ta:`قواعد المعرّفات`, i:3,
p:[[`All identifiers must obey the following rules:`,`كل المعرّفات يجب أن تتبع القواعد التالية:`],
[`- An identifier is a sequence of characters that consist of letters, digits, underscores (_), and dollar signs ($).`,`- المعرّف سلسلة من الحروف والأرقام والشرطة السفلية (_) وعلامة الدولار ($).`],
[`- An identifier must start with a letter, an underscore (_), or a dollar sign ($). It cannot start with a digit.`,`- يجب أن يبدأ بحرف أو _ أو $. لا يمكن أن يبدأ برقم.`],
[`- An identifier cannot be a reserved word.`,`- لا يمكن أن يكون كلمة محجوزة.`],
[`- An identifier cannot be true, false, or null.`,`- لا يمكن أن يكون true أو false أو null.`],
[`- An identifier can be of any length.`,`- يمكن أن يكون بأي طول.`],
[`Since Java is case sensitive, area, Area, and AREA are all different identifiers.`,`لأن جافا تفرّق بين الحروف الكبيرة والصغيرة، area و Area و AREA معرّفات مختلفة.`]],
q:[{k:'list', q:`List the rules of identifiers.`, a:`- An identifier is a sequence of characters that consist of letters, digits, underscores (_), and dollar signs ($).\n- It must start with a letter, an underscore (_), or a dollar sign ($). It cannot start with a digit.\n- It cannot be a reserved word.\n- It cannot be true, false, or null.\n- It can be of any length.`, aa:`خمس قواعد. وأضف أن جافا case sensitive.`, b:1, p:3}],
tr:[`<b>2name</b> غير صحيح (يبدأ برقم). <b>_name</b> و <b>$name</b> صحيحان.`,`<b>class</b> و <b>true</b> و <b>null</b> لا تصلح أسماء.`,`المعرّف يمكن أن يكون <b>بأي طول</b>.`,`area و Area <b>مختلفان</b> لأن جافا case sensitive.`]},

{n:21, t:`Variables`, ta:`المتغيرات`, i:3,
p:[[`Variables are used to represent values that may be changed in the program.`,`المتغيرات تُستخدم لتمثيل قيم قد تتغير في البرنامج.`],
[`$// Compute the first area
radius = 1.0;
area = radius * radius * 3.14159;
System.out.println("The area is " + area + " for radius " + radius);
// Compute the second area
radius = 2.0;
area = radius * radius * 3.14159;
System.out.println("The area is " + area + " for radius " + radius);`,`نحسب مساحتين بنفس المتغيرين: نصف القطر 1.0 ثم 2.0.`],
[`For example, in the following code, radius is initially 1.0 and then changed to 2.0, and area is set to 3.14159 and then reset to 12.56636.`,`في هذا الكود radius أولًا 1.0 ثم يتغير إلى 2.0، و area تصبح 3.14159 ثم 12.56636.`]],
q:[{k:'def', q:`What are variables used for?`, a:`Variables are used to represent values that may be changed in the program.`, aa:`لتمثيل قيم قد تتغير في البرنامج.`, b:1, p:3}]},

{n:22, t:`Variables (declaration)`, ta:`المتغيرات (التعريف)`, i:2,
p:[[`Variables are for representing data of a certain type.`,`المتغيرات لتمثيل بيانات من نوع معيّن.`],
[`To use a variable, you declare it by telling the compiler its name as well as what type of data it can store.`,`لاستخدام متغير، تعرّفه بإخبار المترجم باسمه ونوع البيانات التي يخزّنها.`],
[`The variable declaration tells the compiler to allocate appropriate memory space for the variable based on its data type.`,`تعريف المتغير يخبر المترجم أن يحجز مساحة مناسبة في الذاكرة حسب نوع بياناته.`]]},

{n:23, t:`Declaring Variables`, ta:`تعريف المتغيرات`, i:3,
p:[[`The syntax for declaring a variable is`,`صيغة تعريف المتغير:`],[`$datatype variableName;`,`نوع البيانات ثم اسم المتغير.`],
[`$int x;         // Declare x to be an integer variable;
double radius; // Declare radius to be a double variable;
char a;        // Declare a to be a character variable;`,`x عدد صحيح، radius عدد عشري، a حرف.`],
[`These examples use the data types int and double. Later you will be introduced to additional data types, such as byte, short, long, float, char, and boolean.`,`هذه الأمثلة تستخدم int و double. لاحقًا ستتعرف على أنواع أخرى مثل byte و short و long و float و char و boolean.`]]},

{n:24, t:`Declaring Variables (together)`, ta:`تعريف عدة متغيرات معًا`, i:2,
p:[[`If variables are of the same type, they can be declared together, as follows:`,`إذا كانت المتغيرات من نفس النوع، يمكن تعريفها معًا هكذا:`],
[`$datatype variable1, variable2, ..., variablen;`,`نوع واحد ثم أسماء مفصولة بفواصل.`],
[`The variables are separated by commas. For example,`,`المتغيرات مفصولة بفواصل. مثلًا:`],
[`$int i, j, k; // Declare i, j, and k as int variables`,`i و j و k كلها int.`]]},

{n:25, t:`Assignment Statements`, ta:`جمل الإسناد`, i:1,
p:[[`$x = 1;          // Assign 1 to x;
radius = 1.0;   // Assign 1.0 to radius;
a = 'A';        // Assign 'A' to a;`,`أسند 1 إلى x، و 1.0 إلى radius، والحرف A إلى a.`]],
tr:[`الحرف الواحد (char) بين علامتي تنصيص <b>مفردة</b> 'A'، والنص (String) بين <b>مزدوجة</b> "A".`]},

{n:26, t:`Declaring and Initializing in One Step`, ta:`التعريف وإعطاء القيمة في خطوة واحدة`, i:2,
p:[[`A variable must be declared before it can be assigned a value.`,`يجب تعريف المتغير قبل إسناد قيمة له.`],
[`$int x = 1;
double d = 1.4;`,`تعريف وإسناد معًا.`],
[`This is equivalent to the next two statements:`,`هذا يساوي الجملتين التاليتين:`],[`$int x;
x = 1;`,`تعريف ثم إسناد.`],
[`You can also use a shorthand form to declare and initialize variables of the same type together. For example, int i = 1, j = 2;`,`ويمكن استخدام صيغة مختصرة لتعريف متغيرات من نفس النوع وإعطائها قيمًا معًا. مثل int i = 1, j = 2;`]],
tr:[`المتغير <b>يجب أن يُعرَّف قبل</b> أن يُسند له قيمة.`]},

{n:27, t:`Assignment Statements and Assignment Expressions`, ta:`جمل وتعابير الإسناد`, i:3,
p:[[`After a variable is declared, you can assign a value to it by using an assignment statement.`,`بعد تعريف المتغير تقدر تعطيه قيمة بجملة إسناد.`],
[`In Java, the equal sign (=) is used as the assignment operator.`,`في جافا، علامة = تُستخدم كعامل الإسناد.`],
[`The syntax for assignment statements is as follows:`,`صيغة جملة الإسناد:`],[`$variable = expression;`,`المتغير = التعبير؛`],
[`An expression represents a computation involving values, variables, and operators that, taking them together, evaluates to a value.`,`التعبير يمثّل عملية حسابية فيها قيم ومتغيرات وعوامل، تُحسب معًا لتعطي قيمة واحدة.`]],
q:[{k:'def', q:`Define an expression.`, a:`An expression represents a computation involving values, variables, and operators that, taking them together, evaluates to a value.`, aa:`عملية حسابية من قيم ومتغيرات وعوامل تعطي قيمة واحدة.`, b:1, p:3}],
tr:[`في جافا <b>=</b> للإسناد، و <b>==</b> للمقارنة.`]},

{n:28, t:`Assignment Statements (x = x + 1)`, ta:`جمل الإسناد (x = x + 1)`, i:2,
p:[[`You can use a variable in an expression. A variable can also be used in both sides of the = operator. For example, x = x + 1;`,`يمكن استخدام المتغير داخل تعبير، ويمكن استخدامه في طرفي = . مثل x = x + 1;`],
[`In this assignment statement, the result of x + 1 is assigned to x. If x is 1 before the statement is executed, then it becomes 2 after the statement is executed.`,`في هذه الجملة، ناتج x + 1 يُسند إلى x. إذا كانت x = 1 قبل التنفيذ، تصبح 2 بعده.`],
[`To assign a value to a variable, you must place the variable name to the left of the assignment operator. Thus, the following statement is wrong:`,`لإسناد قيمة لمتغير، يجب أن يكون اسم المتغير على يسار عامل الإسناد. لذلك الجملة التالية خاطئة:`],
[`$1 = x; // Wrong
x = 1; // Correct`,`الأولى خطأ، والثانية صحيحة.`]],
tr:[`<b>1 = x;</b> خطأ. المتغير يكون دائمًا على <b>يسار</b> =.`]},

{n:29, t:`Scope of a Variable`, ta:`نطاق المتغير`, i:2,
p:[[`Every variable has a scope. The scope of a variable is the part of the program where the variable can be referenced.`,`كل متغير له نطاق. نطاق المتغير هو جزء البرنامج الذي يمكن فيه الرجوع للمتغير.`],
[`The rules that define the scope of a variable will be introduced gradually later in the book.`,`قواعد تحديد النطاق ستأتي تدريجيًا لاحقًا في الكتاب.`],
[`For now, all you need to know is that a variable must be declared and initialized before it can be used.`,`الآن يكفي أن تعرف أن المتغير يجب أن يُعرَّف ويُعطى قيمة قبل استخدامه.`]],
q:[{k:'def', q:`What is the scope of a variable?`, a:`The scope of a variable is the part of the program where the variable can be referenced.`, aa:`الجزء من البرنامج الذي يمكن فيه استخدام المتغير.`, b:1, p:3}]},

{n:30, t:`Named Constants`, ta:`الثوابت المسماة`, i:3,
p:[[`A named constant is an identifier that represents a permanent value.`,`الثابت المسمّى معرّف يمثّل قيمة دائمة.`],
[`The value of a variable may change during the execution of the program, but a constant represent permanent data that never changes. (PI = 3.14159)`,`قيمة المتغير قد تتغير أثناء التنفيذ، لكن الثابت يمثل بيانات دائمة لا تتغير أبدًا (مثل PI = 3.14159).`],
[`$final datatype CONSTANTNAME = VALUE;
final double PI = 3.14159; // Declare a constant
final int SIZE = 3;`,`صيغة الثابت: final ثم النوع ثم الاسم بحروف كبيرة ثم القيمة.`],
[`A constant must be declared and initialized in the same statement.`,`الثابت يجب أن يُعرَّف ويُعطى قيمته في نفس الجملة.`],
[`The word final is a Java keyword for declaring a constant.`,`الكلمة final كلمة محجوزة في جافا لتعريف الثابت.`]],
q:[
{k:'def', q:`Define a named constant.`, a:`A named constant is an identifier that represents a permanent value. It is declared with the keyword final, for example: final double PI = 3.14159;`, aa:`معرّف يمثل قيمة دائمة لا تتغير، يُعرَّف بـ final.`, b:1, p:3},
{k:'diff', q:`What is the difference between a variable and a constant?`, tb:[[`Variable`,`Constant`],[`Its value may change during the execution of the program.`,`Represents permanent data that never changes.`],[`Can be declared first and assigned later.`,`Must be declared and initialized in the same statement, using the keyword final.`]], aa:`المتغير قيمته تتغير؛ الثابت لا يتغير ويُعرَّف بـ final في نفس الجملة.`, b:2, p:3, w:`السلايد يقارن بينهما صراحة`}
],
tr:[`الثابت يُعرَّف ويُعطى قيمته <b>في نفس الجملة</b>.`,`الكلمة المستخدمة للثابت <b>final</b> (وليست const).`]},

{n:31, t:`Naming Conventions`, ta:`أعراف التسمية`, i:3,
p:[[`Sticking with the Java naming conventions makes your programs easy to read and avoids errors.`,`الالتزام بأعراف التسمية في جافا يجعل برامجك سهلة القراءة ويجنبك الأخطاء.`],
[`- Use lowercase for variables and methods. If a name consists of several words, concatenate them into one, making the first word lowercase and capitalizing the first letter of each subsequent word—for example, the variables radius and area and the method print.`,`- استخدم حروفًا صغيرة للمتغيرات والدوال. إذا كان الاسم من عدة كلمات، اجمعها في كلمة واحدة: الأولى صغيرة، وأول حرف من كل كلمة بعدها كبير. مثل المتغيرين radius و area والدالة print.`]]},

{n:32, t:`Naming Conventions, cont.`, ta:`أعراف التسمية (تكملة)`, i:3,
p:[[`- Capitalize the first letter of each word in a class name—for example, the class names ComputeArea and System.`,`- اجعل أول حرف من كل كلمة في اسم الكلاس كبيرًا، مثل ComputeArea و System.`],
[`- Capitalize every letter in a constant, and use underscores between words—for example, the constants PI and MAX_VALUE.`,`- اجعل كل حروف الثابت كبيرة، واستخدم _ بين الكلمات، مثل PI و MAX_VALUE.`]],
q:[{k:'list', q:`List the Java naming conventions for variables, methods, classes and constants.`, tb:[[`Element`,`Convention`,`Example`],[`Variables and methods`,`Lowercase; if several words, the first word lowercase and the first letter of each next word capitalized.`,`radius, area, print, numberOfStudents`],[`Classes`,`Capitalize the first letter of each word.`,`ComputeArea, System`],[`Constants`,`Capitalize every letter and use underscores between words.`,`PI, MAX_VALUE`]], b:2, p:3}],
tr:[`<b>MAX_VALUE</b> = ثابت. <b>ComputeArea</b> = كلاس. <b>computeArea</b> = متغير أو دالة.`]},

{n:33, t:`Numerical Data Types`, ta:`أنواع البيانات العددية`, i:3, img:1,
p:[[`**byte:** –2^7 to 2^7 – 1 (-128 to 127) · 8-bit signed`,`**byte:** من -128 إلى 127 · 8 بت`],
[`**short:** –2^15 to 2^15 – 1 (-32768 to 32767) · 16-bit signed`,`**short:** من -32768 إلى 32767 · 16 بت`],
[`**int:** –2^31 to 2^31 – 1 (-2147483648 to 2147483647) · 32-bit signed`,`**int:** 32 بت`],
[`**long:** –2^63 to 2^63 – 1 · 64-bit signed`,`**long:** 64 بت`],
[`**float:** 32-bit IEEE 754 (approx. ±1.4E-45 to ±3.4028235E+38)`,`**float:** عشري 32 بت`],
[`**double:** 64-bit IEEE 754 (approx. ±4.9E-324 to ±1.7976931348623157E+308)`,`**double:** عشري 64 بت`]],
q:[{k:'list', q:`List the numeric data types in Java with their storage size.`, tb:[[`Type`,`Storage size`],[`byte`,`8-bit signed`],[`short`,`16-bit signed`],[`int`,`32-bit signed`],[`long`,`64-bit signed`],[`float`,`32-bit IEEE 754`],[`double`,`64-bit IEEE 754`]], aa:`أربعة صحيحة (byte, short, int, long) واثنان عشريان (float, double).`, b:1, p:3}],
tr:[`مدى byte من <b>-128 إلى 127</b>.`,`int = <b>32</b> بت، long = <b>64</b> بت، float = <b>32</b> بت، double = <b>64</b> بت.`,`float و double <b>عشريان</b>؛ الأربعة الباقية <b>صحيحة</b>.`]},
{n:34, t:`Number of bits`, ta:`عدد البتات`, i:1, img:1,
p:[[`The number of bits used determines the number of items that can be represented.`,`عدد البتات المستخدمة يحدد عدد القيم التي يمكن تمثيلها.`]]},
{n:35, t:`Numerical Data Types (figure)`, ta:`أنواع البيانات العددية (شكل)`, i:1, img:1, skip:`شكل يوضّح أحجام الأنواع العددية. نفس جدول السلايد 33.`},

{n:36, t:`Reading Numbers from the Keyboard`, ta:`قراءة الأرقام من لوحة المفاتيح`, i:3,
p:[[`$Scanner input = new Scanner(System.in);
int value = input.nextInt();`,`قراءة عدد صحيح.`],
[`**nextByte()** reads an integer of the byte type.`,`**nextByte()** تقرأ عددًا صحيحًا من نوع byte.`],
[`**nextShort()** reads an integer of the short type.`,`**nextShort()** تقرأ عددًا صحيحًا من نوع short.`],
[`**nextInt()** reads an integer of the int type.`,`**nextInt()** تقرأ عددًا صحيحًا من نوع int.`],
[`**nextLong()** reads an integer of the long type.`,`**nextLong()** تقرأ عددًا صحيحًا من نوع long.`],
[`**nextFloat()** reads a number of the float type.`,`**nextFloat()** تقرأ عددًا من نوع float.`],
[`**nextDouble()** reads a number of the double type.`,`**nextDouble()** تقرأ عددًا من نوع double.`]],
tr:[`لقراءة عدد صحيح من نوع int: <b>nextInt()</b>. لقراءة عشري: <b>nextDouble()</b>.`]},

{n:37, t:`Numeric Operators`, ta:`العوامل العددية`, i:3,
p:[[`**+** Addition: 34 + 1 → 35`,`**+** الجمع`],[`**-** Subtraction: 34.0 – 0.1 → 33.9`,`**-** الطرح`],[`***** Multiplication: 300 * 30 → 9000`,`***** الضرب`],[`**/** Division: 1.0 / 2.0 → 0.5`,`**/** القسمة`],[`**%** Remainder: 20 % 3 → 2`,`**%** باقي القسمة`],
[`The operators for numeric data types include the standard arithmetic operators: addition (+), subtraction (–), multiplication (*), division (/), and remainder (%).`,`عوامل الأنواع العددية تشمل العوامل الحسابية القياسية: الجمع والطرح والضرب والقسمة وباقي القسمة.`]],
q:[{k:'list', q:`List the numeric operators in Java.`, a:`- + Addition (34 + 1 is 35)\n- - Subtraction (34.0 – 0.1 is 33.9)\n- * Multiplication (300 * 30 is 9000)\n- / Division (1.0 / 2.0 is 0.5)\n- % Remainder (20 % 3 is 2)`, b:1, p:2}],
tr:[`<b>20 % 3 = 2</b> (الباقي)، وليس 6.`]},

{n:38, t:`Remainder Operator`, ta:`عامل باقي القسمة`, i:3,
p:[[`Remainder is very useful in programming. For example, an even number % 2 is always 0 and an odd number % 2 is always 1. So you can use this property to determine whether a number is even or odd.`,`الباقي مفيد جدًا في البرمجة. مثلًا العدد الزوجي % 2 دائمًا 0، والفردي % 2 دائمًا 1. فتقدر تستخدم هذه الخاصية لتعرف هل العدد زوجي أو فردي.`],
[`Suppose today is Saturday and you and your friends are going to meet in 10 days. What day is in 10 days? You can find that day is Tuesday using the following expression:`,`افترض أن اليوم السبت وستقابل أصدقاءك بعد 10 أيام. أي يوم سيكون؟ تجد أنه الثلاثاء بهذا التعبير:`],
[`$(6 + 10) % 7 is 2`,`السبت هو اليوم 6، بعد 10 أيام، والأسبوع 7 أيام؛ الناتج 2 = الثلاثاء.`],
[`Note: Day 0 in a week is Sunday`,`ملاحظة: اليوم 0 في الأسبوع هو الأحد.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to determine whether a number is even or odd.`, code:`• Input a number
• if number % 2 is 0
      Print "Even"
  else
      Print "Odd"`, aa:`فكرة السلايد نفسها (الزوجي % 2 = 0) بأسلوب الدكتور.`, p:2},
{k:'algo', q:`Write an algorithm to determine whether a number is even or odd.`, code:`Step 1: Input N
Step 2: if (N % 2 = 0) then
            Print "Even"
        else
            Print "Odd"
        endif`, p:2}
],
tr:[`الأحد = <b>اليوم 0</b>، فيكون السبت = 6.`]},

{n:39, t:`Displaying Time`, ta:`عرض الوقت`, i:3,
p:[[`Write a program that obtains minutes and remaining seconds from seconds.`,`اكتب برنامجًا يستخرج الدقائق والثواني المتبقية من عدد ثوانٍ.`],
[`The program in Listing 2.5 obtains minutes and remaining seconds from an amount of time in seconds. For example, 500 seconds contains 8 minutes and 20 seconds.`,`البرنامج يستخرج الدقائق والثواني المتبقية من وقت بالثواني. مثلًا 500 ثانية = 8 دقائق و 20 ثانية.`]],
x:`الفكرة: الدقائق = <b>seconds / 60</b> (قسمة صحيحة)، والثواني المتبقية = <b>seconds % 60</b>. مثلًا 500 / 60 = 8 و 500 % 60 = 20.`,
q:[
{k:'pseudo', q:`Write a pseudocode that obtains minutes and remaining seconds from an amount of time in seconds.`, code:`• Input the time in seconds
• Calculate minutes by dividing seconds by 60 (integer division)
• Calculate remaining seconds as the remainder of seconds divided by 60
• Print minutes and remaining seconds`, p:3, w:`مسألة السلايد نفسها`},
{k:'algo', q:`Write an algorithm that obtains minutes and remaining seconds from seconds.`, code:`Step 1: Input seconds
Step 2: minutes ← seconds / 60
Step 3: remainingSeconds ← seconds % 60
Step 4: Print minutes, remainingSeconds`, p:3}
]},

{n:40, t:`Integer Division`, ta:`القسمة الصحيحة`, i:3,
p:[[`+, -, *, /, and %`,`العوامل الخمسة`],[`5 / 2 yields an integer 2.`,`5 / 2 تعطي عددًا صحيحًا 2.`],[`5.0 / 2 yields a double value 2.5`,`5.0 / 2 تعطي قيمة double وهي 2.5`],[`5 % 2 yields 1 (the remainder of the division)`,`5 % 2 تعطي 1 (باقي القسمة)`]],
q:[{k:'code', q:`What are the results of 5 / 2, 5.0 / 2 and 5 % 2?`, a:`- 5 / 2 is 2 (integer division)\n- 5.0 / 2 is 2.5 (a double value)\n- 5 % 2 is 1 (the remainder)`, b:1, p:3}],
tr:[`إذا كان الطرفان صحيحين فالناتج <b>صحيح</b> والكسر يُحذف: 5 / 2 = <b>2</b>.`]},

{n:41, t:`Number Literals`, ta:`القيم الحرفية العددية`, i:2,
p:[[`A literal is a constant value that appears directly in the program.`,`القيمة الحرفية (literal) قيمة ثابتة تظهر مباشرة في البرنامج.`],
[`For example, 34, 1,000,000, and 5.0 are literals in the following statements:`,`مثلًا 34 و 1,000,000 و 5.0 قيم حرفية في الجمل التالية:`],
[`$int i = 34;
long x = 1000000;
double d = 5.0;`,`القيم بعد = هي literals.`]],
q:[{k:'def', q:`What is a literal?`, a:`A literal is a constant value that appears directly in the program.`, aa:`قيمة ثابتة مكتوبة مباشرة في البرنامج.`, b:1, p:3}]},

{n:42, t:`Arithmetic Expressions`, ta:`التعابير الحسابية`, i:2, img:1,
p:[[`The arithmetic expression in the figure is translated to:`,`التعبير الحسابي في الشكل يُترجم إلى:`],[`$(3+4*x)/5 – 10*(y-5)*(a+b+c)/x + 9*(4/x + (9+x)/y)`,`الكسور تصبح قسمة بأقواس، والضرب يُكتب صراحة بـ *.`],
[`Java expressions are evaluated in the same way as arithmetic expressions.`,`تعابير جافا تُحسب بنفس طريقة التعابير الحسابية.`]],
tr:[`في جافا يجب كتابة الضرب صراحة: <b>4*x</b> وليس 4x.`]},

{n:43, t:`How to Evaluate an Expression`, ta:`كيف يُحسب التعبير`, i:3,
p:[[`Though Java has its own way to evaluate an expression behind the scene, the result of a Java expression and its corresponding arithmetic expression are the same.`,`مع أن جافا لها طريقتها الخاصة في حساب التعبير، ناتج تعبير جافا ونظيره الحسابي متساويان.`],
[`Therefore, you can safely apply the arithmetic rule for evaluating a Java expression.`,`لذلك تقدر تطبّق قاعدة الحساب العادية على تعابير جافا.`],
[`$3 + 4 * 4 + 5 * (4 + 3) - 1
3 + 4 * 4 + 5 * 7 - 1     (1) inside parentheses first
3 + 16 + 5 * 7 - 1        (2) multiplication
3 + 16 + 35 - 1           (3) multiplication
19 + 35 - 1               (4) addition
54 - 1                    (5) addition
53                        (6) subtraction`,`الأقواس أولًا، ثم الضرب من اليسار، ثم الجمع والطرح من اليسار. الناتج 53.`]],
q:[{k:'code', q:`Evaluate: 3 + 4 * 4 + 5 * (4 + 3) - 1`, code:`3 + 4 * 4 + 5 * (4 + 3) - 1
= 3 + 4 * 4 + 5 * 7 - 1   (parentheses first)
= 3 + 16 + 5 * 7 - 1      (multiplication)
= 3 + 16 + 35 - 1         (multiplication)
= 19 + 35 - 1             (addition)
= 54 - 1                  (addition)
= 53                      (subtraction)`, b:1, p:3}],
tr:[`الترتيب: <b>الأقواس</b> ← <b>* / %</b> ← <b>+ -</b>، ومن اليسار لليمين عند التساوي.`]},

{n:44, t:`Problem: Converting Temperatures`, ta:`مسألة: تحويل درجات الحرارة`, i:3,
p:[[`Write a program that converts a Fahrenheit degree to Celsius using the formula: celsius = (5/9)(fahrenheit – 32)`,`اكتب برنامجًا يحوّل درجة فهرنهايت إلى مئوية بالقانون: المئوية = (5/9)(الفهرنهايت – 32)`],
[`Note: you have to write celsius = (5.0 / 9) * (fahrenheit – 32)`,`ملاحظة: يجب أن تكتب celsius = (5.0 / 9) * (fahrenheit – 32)`]],
x:`لماذا 5.0 وليس 5؟ لأن 5 / 9 قسمة صحيحة = <b>0</b>، فيصبح الناتج دائمًا صفرًا (خطأ منطقي).`,
q:[
{k:'pseudo', q:`Write a pseudocode that converts a Fahrenheit degree to Celsius.`, code:`• Input the degree in Fahrenheit
• Calculate Celsius by subtracting 32 from Fahrenheit and multiplying the result by 5.0 / 9
• Print the degree in Celsius`, p:3, w:`مسألة السلايد نفسها`},
{k:'algo', q:`Write an algorithm that converts a Fahrenheit degree to Celsius.`, code:`Step 1: Input fahrenheit
Step 2: celsius ← (5.0 / 9) * (fahrenheit - 32)
Step 3: Print celsius`, p:3}
],
tr:[`<b>5 / 9 = 0</b> في جافا. اكتب <b>5.0 / 9</b>.`]},

{n:45, t:`Augmented Assignment Operators`, ta:`عوامل الإسناد المركّبة`, i:3, img:1,
p:[[`The operators +, -, *, /, and % can be combined with the assignment operator to form augmented operators.`,`العوامل + و - و * و / و % يمكن دمجها مع عامل الإسناد لتكوين عوامل مركّبة.`],
[`**+=** i += 8 is i = i + 8 · **-=** i -= 8 is i = i – 8 · ***=** i *= 8 is i = i * 8 · **/=** i /= 8 is i = i / 8 · **%=** i %= 8 is i = i % 8`,`**+=** و **-=** و ***=** و **/=** و **%=**: كل واحد يعني تطبيق العملية على المتغير نفسه ثم الإسناد.`],
[`The augmented assignment operator is performed last after all the other operators in the expression are evaluated. For example,`,`عامل الإسناد المركّب يُنفذ في الآخر، بعد حساب كل العوامل الأخرى في التعبير. مثلًا:`],
[`$x /= 4 + 5.5 * 1.5;
// is same as
x = x / (4 + 5.5 * 1.5);`,`الطرف الأيمن كله يُحسب أولًا، ثم تُقسم x عليه.`]],
q:[{k:'code', q:`x /= 4 + 5.5 * 1.5; is the same as what?`, a:`x = x / (4 + 5.5 * 1.5);`, aa:`الإسناد المركّب يُنفذ آخر شيء، فالطرف الأيمن كله بين أقواس.`, b:1, p:2}],
tr:[`x /= 4 + 5.5 * 1.5 = x / <b>(</b>4 + 5.5 * 1.5<b>)</b>، وليس x / 4 + …`]},

{n:46, t:`Increment and Decrement Operators`, ta:`عوامل الزيادة والنقصان`, i:3, img:1,
p:[[`**++var** (preincrement): Increment var by 1, and use the new var value in the statement.`,`**++var** (زيادة قبلية): زِد var بواحد، واستخدم القيمة الجديدة في الجملة.`],
[`**var++** (postincrement): Increment var by 1, but use the original var value in the statement.`,`**var++** (زيادة بعدية): زِد var بواحد، لكن استخدم القيمة الأصلية في الجملة.`],
[`**--var** (predecrement): Decrement var by 1, and use the new var value in the statement.`,`**--var** (نقصان قبلي): أنقص var بواحد، واستخدم القيمة الجديدة.`],
[`**var--** (postdecrement): Decrement var by 1, and use the original var value in the statement.`,`**var--** (نقصان بعدي): أنقص var بواحد، واستخدم القيمة الأصلية.`]],
q:[{k:'diff', q:`What is the difference between preincrement (++i) and postincrement (i++)?`, tb:[[`++i (preincrement)`,`i++ (postincrement)`],[`Increments i by 1, and uses the new value of i in the statement.`,`Increments i by 1, but uses the original (old) value of i in the statement.`],[`int i = 10; int newNum = 10 * (++i); → i is 11, newNum is 110`,`int i = 10; int newNum = 10 * i++; → i is 11, newNum is 100`]], aa:`القبلي يزيد أولًا ثم يستخدم الجديدة؛ البعدي يستخدم القديمة ثم يزيد. في الحالتين i تصبح 11.`, b:2, p:3, w:`هدف صريح في الشابتر: To distinguish between postincrement and preincrement`}]},

{n:47, t:`Increment and Decrement Operators, cont.`, ta:`عوامل الزيادة والنقصان (تكملة)`, i:3,
p:[[`$int i = 10;
int newNum = 10 * i++;
// Same effect as
int newNum = 10 * i;
i = i + 1;`,`الضرب بالقيمة القديمة 10، ثم i تصبح 11.`],
[`In this case, i is incremented by 1, then the old value of i is used in the multiplication. So i is 11, newNum becomes 100.`,`هنا i تزيد بواحد، لكن القيمة القديمة هي التي تُستخدم في الضرب. إذن i = 11 و newNum = 100.`],
[`$int i = 10;
int newNum = 10 * (++i);
// Same effect as
i = i + 1;
int newNum = 10 * i;`,`i تصبح 11 أولًا، ثم الضرب بها.`],
[`If i++ is replaced by ++i as follows, i is incremented by 1, and the new value of i is used in the multiplication. Thus i is 11, newNum becomes 110.`,`إذا استبدلنا i++ بـ ++i، تزيد i بواحد وتُستخدم القيمة الجديدة في الضرب. إذن i = 11 و newNum = 110.`]],
q:[{k:'code', q:`int i = 10; int newNum = 10 * i++; What are i and newNum? And with ++i?`, a:`- With i++: i is 11 and newNum is 100.\n- With ++i: i is 11 and newNum is 110.`, b:1, p:3}],
tr:[`في الحالتين <b>i = 11</b>. الفرق فقط في newNum: <b>100</b> مع i++ و <b>110</b> مع ++i.`]},

{n:48, t:`Software Development Process`, ta:`عملية تطوير البرمجيات`, i:3, img:1,
p:[[`The software development life cycle is a multistage process that includes: Requirement Specification, System Analysis, System Design, Implementation, Testing, Deployment, and Maintenance.`,`دورة حياة تطوير البرمجيات عملية متعددة المراحل تشمل: تحديد المتطلبات، تحليل النظام، تصميم النظام، التنفيذ، الاختبار، النشر، والصيانة.`],
[`At any stage of the software development life cycle, it may be necessary to go back to a previous stage to correct errors or deal with other issues that might prevent the software from functioning as expected.`,`في أي مرحلة من دورة الحياة قد تحتاج للرجوع إلى مرحلة سابقة لتصحيح أخطاء أو معالجة مشكلات قد تمنع البرنامج من العمل كما هو متوقع.`]],
q:[{k:'list', q:`List the stages of the software development life cycle.`, a:`1. Requirement specification\n2. System analysis\n3. System design\n4. Implementation\n5. Testing\n6. Deployment\n7. Maintenance`, aa:`سبع مراحل بالترتيب.`, b:1, p:3}],
tr:[`يمكن <b>الرجوع</b> لمرحلة سابقة في أي وقت لتصحيح الأخطاء.`]},

{n:49, t:`Requirement Specification`, ta:`تحديد المتطلبات`, i:3,
p:[[`A formal process that seeks to understand the problem and document in detail what the software system needs to do.`,`عملية رسمية تسعى لفهم المشكلة وتوثيق ما يحتاج النظام البرمجي أن يفعله بالتفصيل.`],
[`This phase involves close interaction between users and designers.`,`هذه المرحلة فيها تواصل قريب بين المستخدمين والمصممين.`],
[`In the real world, however, problems are not well defined. You need to study a problem carefully to identify its requirements.`,`لكن في الواقع المشكلات ليست محددة جيدًا، فتحتاج أن تدرس المشكلة بعناية لتحدد متطلباتها.`]],
q:[{k:'def', q:`Define requirement specification.`, a:`A formal process that seeks to understand the problem and document in detail what the software system needs to do. This phase involves close interaction between users and designers.`, b:1, p:3}]},

{n:50, t:`System Analysis`, ta:`تحليل النظام`, i:3,
p:[[`Seeks to analyze the business process in terms of data flow, and to identify the system’s input and output.`,`يسعى لتحليل عملية العمل من ناحية تدفق البيانات، وتحديد مدخلات النظام ومخرجاته.`],
[`Part of the analysis entails modeling the system’s behavior. The model is intended to capture the essential elements of the system and to define services to the system.`,`جزء من التحليل نمذجة سلوك النظام. النموذج يهدف لالتقاط العناصر الأساسية للنظام وتحديد خدماته.`]],
q:[{k:'def', q:`Define system analysis.`, a:`System analysis seeks to analyze the business process in terms of data flow, and to identify the system’s input and output.`, b:1, p:3}]},

{n:51, t:`System Design`, ta:`تصميم النظام`, i:3,
p:[[`The process of designing the system’s components.`,`عملية تصميم مكونات النظام.`],
[`This phase involves the use of many levels of abstraction to decompose the problem into manageable components, identify classes and interfaces, and establish relationships among the classes and interfaces.`,`هذه المرحلة تستخدم مستويات تجريد كثيرة لتقسيم المشكلة إلى مكونات يمكن التحكم بها، وتحديد الكلاسات والواجهات، وبناء العلاقات بينها.`]],
q:[{k:'def', q:`Define system design.`, a:`System design is the process of designing the system’s components. It uses many levels of abstraction to decompose the problem into manageable components, identify classes and interfaces, and establish relationships among them.`, b:1, p:3}]},

{n:52, t:`IPO`, ta:`المدخلات والمعالجة والمخرجات`, i:3,
p:[[`The essence of system analysis and design is input, process, and output. This is called IPO.`,`جوهر تحليل النظام وتصميمه هو المدخلات والمعالجة والمخرجات، ويسمى IPO.`]],
q:[{k:'def', q:`What is IPO?`, a:`The essence of system analysis and design is input, process, and output. This is called IPO.`, aa:`Input, Process, Output: جوهر التحليل والتصميم.`, b:1, p:3}]},

{n:53, t:`Implementation`, ta:`التنفيذ`, i:3,
p:[[`The process of translating the system design into programs. Separate programs are written for each component and put to work together.`,`عملية ترجمة تصميم النظام إلى برامج. تُكتب برامج منفصلة لكل مكون ثم تُجعل تعمل معًا.`],
[`This phase requires the use of a programming language like Java. The implementation involves coding, testing, and debugging.`,`هذه المرحلة تتطلب لغة برمجة مثل جافا. التنفيذ يشمل كتابة الكود، والاختبار، وتصحيح الأخطاء.`]],
q:[{k:'def', q:`Define implementation.`, a:`Implementation is the process of translating the system design into programs. It involves coding, testing, and debugging.`, b:1, p:3}]},

{n:54, t:`Testing`, ta:`الاختبار`, i:3,
p:[[`Ensures that the code meets the requirements specification and weeds out bugs.`,`يتأكد أن الكود يحقق المتطلبات المحددة، ويزيل الأخطاء.`],
[`An independent team of software engineers not involved in the design and implementation of the project usually conducts such testing.`,`عادة يقوم بالاختبار فريق مستقل من مهندسي البرمجيات لم يشارك في تصميم المشروع وتنفيذه.`]],
q:[{k:'def', q:`Define testing.`, a:`Testing ensures that the code meets the requirements specification and weeds out bugs. It is usually conducted by an independent team of software engineers not involved in the design and implementation.`, b:1, p:3}],
tr:[`الاختبار يقوم به عادة فريق <b>مستقل</b> لم يشارك في التصميم والتنفيذ.`]},

{n:55, t:`Deployment`, ta:`النشر`, i:3,
p:[[`Deployment makes the project available for use.`,`النشر يجعل المشروع متاحًا للاستخدام.`],[`For a Java program, this means installing it on a desktop or on the Web.`,`لبرنامج جافا يعني هذا تثبيته على جهاز مكتبي أو على الويب.`]],
q:[{k:'def', q:`Define deployment.`, a:`Deployment makes the project available for use. For a Java program, this means installing it on a desktop or on the Web.`, b:1, p:3}]},

{n:56, t:`Maintenance`, ta:`الصيانة`, i:3,
p:[[`Maintenance is concerned with changing and improving the product.`,`الصيانة تهتم بتغيير المنتج وتحسينه.`],
[`A software product must continue to perform and improve in a changing environment. This requires periodic upgrades of the product to fix newly discovered bugs and incorporate changes.`,`المنتج البرمجي يجب أن يستمر في العمل والتحسن في بيئة متغيرة، وهذا يتطلب تحديثات دورية لإصلاح الأخطاء المكتشفة حديثًا وإضافة التغييرات.`]],
q:[{k:'def', q:`Define maintenance.`, a:`Maintenance is concerned with changing and improving the product. It requires periodic upgrades of the product to fix newly discovered bugs and incorporate changes.`, b:1, p:3}]}
]});

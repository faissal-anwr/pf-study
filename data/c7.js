DB.ch({
id:'c7', no:7, tab:'ش7', short:'المصفوفات', pdf:'8-Chapter 7 Single-Dimensional Arrays.pdf',
t:'Single-Dimensional Arrays', ta:'المصفوفات أحادية البعد',
intro:`تعريف المصفوفة والفهرس، التعريف والإنشاء والقيم الافتراضية، معالجة المصفوفات (المجموع، الأكبر، الخلط، الإزاحة، foreach)، نسخ المصفوفات، تمريرها للدوال وإرجاعها، البحث الخطي والثنائي، والترتيب بالاختيار. صفحات التتبّع المتحركة (18–33 و66–87) مختصرة في سطر واحد لكل صفحة، والنتيجة النهائية مكتوبة في أول صفحة من كل تتبّع.`,
slides:[
{n:1, t:`Chapter 7 Single-Dimensional Arrays`, ta:`الشابتر 7: المصفوفات أحادية البعد`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Opening Problem`, ta:`المسألة الافتتاحية`, i:3,
p:[[`Read one hundred numbers, compute their average, and find out how many numbers are above the average.`,`اقرأ مئة رقم، احسب متوسطها، واعرف كم رقمًا منها أكبر من المتوسط.`]],
x:`هذه المسألة هي سبب وجود المصفوفة: لازم نحفظ الـ 100 رقم كلها، لأننا نحتاجها مرة ثانية بعد حساب المتوسط لنعدّ الأكبر منه. نفس المسألة ترجع في سلايد 46 باسم AnalyzeNumbers.`,
q:[
{k:'pseudo', q:`Write a pseudocode to read one hundred numbers, compute their average, and find out how many numbers are above the average.`, code:`• Input 100 numbers and store them in an array
• Calculate the sum of the numbers
• Calculate the average = sum / 100
• Count how many numbers are greater than the average
• Print the average and the count`, aa:`مسألة السلايد. الحل مكتوب بنمط أمثلة الدكتور في ش1.1 (جمل إنجليزية قصيرة بنقاط).`, p:3},
{k:'algo', q:`Write an algorithm to read one hundred numbers, compute their average, and find out how many numbers are above the average.`, code:`Step 1: sum ← 0
Step 2: i ← 0
Step 3: while (i < 100) do
            Input numbers[i]
            sum ← sum + numbers[i]
            i ← i + 1
        endwhile
Step 4: average ← sum / 100
Step 5: count ← 0
Step 6: i ← 0
Step 7: while (i < 100) do
            if (numbers[i] > average) then
                count ← count + 1
            endif
            i ← i + 1
        endwhile
Step 8: Print average, count`, aa:`مكتوبة على نمط Step / ← / if … endif عند الدكتور، و while … endwhile على نفس النمط.`, p:3}
]},
{n:3, t:`Introducing Arrays`, ta:`مقدمة في المصفوفات`, i:3,
p:[[`In many programs, you need to manipulate collections of related values.`,`في برامج كثيرة تحتاج أن تتعامل مع مجموعة من القيم المترابطة.`],
[`It would be impractical to use a sequence of variables such as value1, value2, value3, . . . , and so on.`,`ليس عمليًا أن تستخدم سلسلة متغيرات مثل value1 و value2 و value3 وهكذا.`],
[`Java provides a data structure, the array, which stores a fixed-size sequential collection of elements of the same type.`,`جافا توفر بنية بيانات اسمها المصفوفة (array)، تخزن مجموعة متتالية ثابتة الحجم من عناصر من **نفس النوع**.`],
[`An array is a data structure (container object) that holds a fixed number of values of a single type.`,`المصفوفة بنية بيانات (كائن حاوٍ) تحمل عددًا ثابتًا من القيم من نوع واحد.`],
[`The values that are stored in an array are called its “elements”.`,`القيم المخزنة في المصفوفة تسمى «عناصرها» (elements).`]],
q:[
{k:'def', q:`Define an array.`, a:`An array is a data structure (container object) that holds a fixed number of values of a single type. Java provides the array to store a fixed-size sequential collection of elements of the same type.`, aa:`بنية بيانات تحمل عددًا ثابتًا من القيم من نوع واحد.`, b:1, p:3},
{k:'def', q:`What are the elements of an array?`, a:`The values that are stored in an array are called its elements.`, b:1, p:2}],
tr:[`المصفوفة حجمها **ثابت** (fixed-size) وكل عناصرها من **نفس النوع**.`]},
{n:4, t:`Introducing Arrays (one array variable)`, ta:`متغير مصفوفة واحد بدل مئة متغير`, i:2,
p:[[`An array is used to store a collection of data, but it is often more useful to think of an array as a collection of variables of the same type.`,`المصفوفة تُستخدم لتخزين مجموعة بيانات، لكن الأفضل غالبًا أن تفكر فيها كمجموعة متغيرات من نفس النوع.`],
[`Instead of declaring individual variables, such as number0, number1, ..., and number99,`,`بدل أن تعرّف متغيرات منفصلة مثل number0 و number1 … و number99،`],
[`You declare one array variable such as numbers and use numbers[0], numbers[1], and ..., numbers[99] to represent individual variables.`,`تعرّف متغير مصفوفة واحد مثل numbers، وتستخدم numbers[0] و numbers[1] … و numbers[99] لتمثيل المتغيرات المنفصلة.`]]},
{n:5, t:`Introducing Arrays (why arrays)`, ta:`لماذا المصفوفات`, i:2,
p:[[`An array is a simple but powerful programming language construct used to group and organize data.`,`المصفوفة تركيب بسيط لكنه قوي في لغة البرمجة، يُستخدم لتجميع البيانات وتنظيمها.`],
[`When writing a program that manages a large amount of information, such as a list of 100 names, it is not practical to declare separate variables for each piece of data.`,`عند كتابة برنامج يدير كمية كبيرة من المعلومات، مثل قائمة 100 اسم، ليس عمليًا أن تعرّف متغيرًا منفصلًا لكل قطعة بيانات.`],
[`Arrays solve this problem by letting us declare one variable that can hold multiple, individually accessible values.`,`المصفوفات تحل هذه المشكلة: نعرّف متغيرًا واحدًا يحمل قيمًا متعددة، كل قيمة يمكن الوصول إليها لوحدها.`]],
q:[{k:'explain', q:`Why do we use arrays?`, a:`When a program manages a large amount of information, such as a list of 100 names, it is not practical to declare separate variables for each piece of data. Arrays solve this problem by letting us declare one variable that can hold multiple, individually accessible values.`, b:2, p:2}]},
{n:6, t:`Introducing Arrays (index)`, ta:`الفهرس (index)`, i:3,
p:[[`An array is a list of values.`,`المصفوفة قائمة من القيم.`],
[`Each value is stored at a specific, numbered position in the array.`,`كل قيمة مخزنة في موضع محدد ومرقّم في المصفوفة.`],
[`The number corresponding to each position is called an index or a subscript.`,`الرقم المقابل لكل موضع يسمى **index** أو **subscript** (فهرس).`],
[`In Java, array indexes always begin at zero.`,`في جافا الفهارس تبدأ دائمًا من **صفر**.`],
[`Therefore the value stored at index 5 is actually the sixth value in the array.`,`لذلك القيمة في الفهرس 5 هي في الحقيقة **القيمة السادسة** في المصفوفة.`]],
q:[{k:'def', q:`What is an index (subscript)?`, a:`Each value in an array is stored at a specific, numbered position. The number corresponding to each position is called an index or a subscript. In Java, array indexes always begin at zero.`, b:2, p:3}],
tr:[`الفهرس يبدأ من **0**، فـ myList[5] هو العنصر **السادس** وليس الخامس.`]},
{n:7, t:`Introducing Arrays (figure)`, ta:`رسم المصفوفة myList`, i:2, img:1,
p:[[`Array is a data structure that represents a collection of the same types of data.`,`المصفوفة بنية بيانات تمثل مجموعة من بيانات من نفس النوع.`],
[`$double[] myList = new double[10];`,`مصفوفة من 10 أعداد double.`],
[`# myList is the array reference variable. myList[5] is the array element at index 5, and 34.33 is its element value.`,`# myList هو «متغير مرجع المصفوفة» (يشير للمصفوفة). myList[5] هو العنصر في الفهرس 5، و 34.33 هي قيمة العنصر.`]],
x:`في الرسم: myList لا يحتوي القيم نفسها، بل يحتوي **reference** (مرجع) يشير إلى المصفوفة في الذاكرة. الفهارس من 0 إلى 9.`},
{n:8, t:`Declaring Array Variables`, ta:`تعريف متغيرات المصفوفة`, i:3,
p:[[`The declaration of an array variable creates only a storage location for the reference to an array.`,`تعريف متغير المصفوفة ينشئ فقط مكانًا لتخزين **المرجع** إلى المصفوفة.`],
[`The syntax for declaring an arrays variable.`,`صيغة تعريف متغير مصفوفة:`],
[`$datatype[] arrayRefVar;
double[] myList;`,`الطريقة المفضلة.`],
[`$datatype arrayRefVar[]; // This style is allowed, but not preferred
double myList[];`,`مسموحة لكنها غير مفضلة.`]],
tr:[`التعريف وحده (double[] myList;) **لا ينشئ المصفوفة**، فقط مكان للمرجع.`,`double myList[]; **صحيحة** (مسموحة) لكنها غير مفضلة.`]},
{n:9, t:`Creating Arrays`, ta:`إنشاء المصفوفات`, i:3,
p:[[`After an array variable is declared, you can create an array by using new operator.`,`بعد تعريف متغير المصفوفة، تنشئ المصفوفة باستخدام العامل **new**.`],
[`$arrayRefVar = new datatype[arraySize];`,`الصيغة.`],
[`The above statement does two things:-`,`الجملة أعلاه تعمل شيئين:`],
[`- 1) It creates an array using new datatype[arraySize];`,`- 1) تنشئ مصفوفة باستخدام new datatype[arraySize]؛`],
[`- 2) It assigns the reference of the newly created array to the variable arrayRefVar.`,`- 2) تسند مرجع المصفوفة الجديدة إلى المتغير arrayRefVar.`],
[`Example: myList = new double[10]; myList[0] references the first element in the array. myList[9] references the last element in the array.`,`مثال: myList = new double[10]; فـ myList[0] يشير لأول عنصر، و myList[9] يشير لآخر عنصر.`]],
q:[{k:'list', q:`The statement arrayRefVar = new datatype[arraySize]; does two things. List them.`, a:`1. It creates an array using new datatype[arraySize].\n2. It assigns the reference of the newly created array to the variable arrayRefVar.`, b:1, p:2}],
tr:[`new double[10] آخر فهرس فيها **9** وليس 10.`]},
{n:10, t:`Declaring and Creating in One Step`, ta:`التعريف والإنشاء في خطوة واحدة`, i:2,
p:[[`Declaring an array variable, creating an array, and assigning the reference of the array to the variable can be combined in one statement, as shown below:-`,`تعريف متغير المصفوفة وإنشاء المصفوفة وإسناد مرجعها للمتغير يمكن دمجها في جملة واحدة:`],
[`$datatype[] arrayRefVar = new datatype[arraySize];
double[] myList = new double[10]; // Preferred way.`,`الطريقة المفضلة.`],
[`$datatype arrayRefVar[] = new datatype[arraySize];
double myList[] = new double[10]; //works but not preferred way.`,`تعمل لكنها غير مفضلة.`]],
q:[{k:'diff', q:`What is the difference between declaring an array variable and creating an array?`, tb:[[`Declaring an array variable`,`Creating an array`],[`Creates only a storage location for the reference to an array (e.g. double[] myList;).`,`Uses the new operator: it creates the array and assigns the reference of the newly created array to the variable (e.g. myList = new double[10];).`]], aa:`مجمّع من كلام سلايد 8 وسلايد 9.`, p:2}]},
{n:11, t:`Array Size`, ta:`حجم المصفوفة`, i:3,
p:[[`When space for an array is allocated, the array size must be given, specifying the number of elements that can be stored in it.`,`عند حجز مساحة للمصفوفة لازم تعطي حجمها، أي عدد العناصر التي يمكن تخزينها فيها.`],
[`The size of an array cannot be changed after the array is created.`,`حجم المصفوفة **لا يمكن تغييره** بعد إنشائها.`],
[`Size can be obtained using arrayRefVar.length. For example, myList.length is 10.`,`تحصل على الحجم بـ arrayRefVar.length. مثلًا myList.length تساوي 10.`]],
tr:[`حجم المصفوفة **لا يتغير** بعد الإنشاء.`,`length في المصفوفة تُكتب **بدون أقواس**: myList.length`]},
{n:12, t:`Default Values`, ta:`القيم الافتراضية`, i:3,
p:[[`When an array is created, its elements are assigned the default value of`,`عند إنشاء المصفوفة، تُعطى عناصرها قيمة افتراضية:`],
[`- 0 for the numeric primitive data types,`,`- 0 للأنواع الرقمية،`],
[`- \\u0000 for char types,`,`- \\u0000 لنوع char،`],
[`- false for boolean types.`,`- false لنوع boolean.`]],
q:[{k:'list', q:`List the default values assigned to array elements when an array is created.`, a:`- 0 for the numeric primitive data types\n- \\u0000 for char types\n- false for boolean types`, b:1, p:3}],
tr:[`القيمة الافتراضية لعناصر boolean هي **false**، وللأرقام **0**، ولـ char هي **\\u0000**.`]},
{n:13, t:`Indexed Variables`, ta:`المتغيرات المفهرسة`, i:3,
p:[[`The array elements are accessed through the index. Array indices are 0 based; that is, they range from 0 to arrayRefVar.length-1.`,`عناصر المصفوفة يُوصل لها عن طريق الفهرس. الفهارس تبدأ من 0، أي من 0 إلى arrayRefVar.length-1.`],
[`In the example in Figure, myList holds ten double values, and the indices are from 0 to 9.`,`في مثال الرسم، myList تحمل عشر قيم double، والفهارس من 0 إلى 9.`],
[`Each element in the array is represented using the following syntax, known as an indexed variable: arrayRefVar[index];`,`كل عنصر يُمثّل بالصيغة التالية، وتسمى indexed variable (متغير مفهرس): arrayRefVar[index];`]],
q:[{k:'def', q:`What is an indexed variable?`, a:`Each element in the array is represented using the syntax arrayRefVar[index]; this is known as an indexed variable. Array indices are 0 based; they range from 0 to arrayRefVar.length-1.`, b:2, p:2}],
tr:[`آخر فهرس = **length - 1**.`]},
{n:14, t:`Using Indexed Variables`, ta:`استخدام المتغيرات المفهرسة`, i:2,
p:[[`An indexed variable can be used in the same way as a regular variable.`,`المتغير المفهرس يُستخدم مثل أي متغير عادي.`],
[`For example, the following code adds the values in myList[0] and myList[1] to myList[2].`,`مثلًا الكود التالي يجمع قيمتي myList[0] و myList[1] ويضع الناتج في myList[2].`],
[`$myList[2] = myList[0] + myList[1];`,``],
[`The following loop assigns 0 to myList[0], 1 to myList[1], . . . , and 9 to myList[9]:`,`الحلقة التالية تسند 0 إلى myList[0]، و 1 إلى myList[1]، … و 9 إلى myList[9]:`],
[`$for (int i = 0; i < myList.length; i++) {
  myList[i] = i;
}`,``]]},
{n:15, t:`Array Initializers`, ta:`مُهيِّئ المصفوفة`, i:3,
p:[[`Java has a shorthand notation, known as the array initializer, which combines the declaration, creation, and initialization of an array in one statement using the following syntax:`,`جافا فيها صيغة مختصرة اسمها array initializer، تدمج التعريف والإنشاء والتهيئة (إعطاء القيم) في جملة واحدة:`],
[`$elementType[] arrayRefVar = {value0, value1, ..., valuek};`,``],
[`For example, the statement double[] myList = {1.9, 2.9, 3.4, 3.5};`,`مثلًا: double[] myList = {1.9, 2.9, 3.4, 3.5};`]],
q:[{k:'def', q:`What is an array initializer?`, a:`The array initializer is a shorthand notation which combines the declaration, creation, and initialization of an array in one statement, e.g. double[] myList = {1.9, 2.9, 3.4, 3.5};`, aa:`صيغة مختصرة تعرّف وتنشئ وتهيئ المصفوفة في جملة واحدة.`, b:2, p:3}]},
{n:16, t:`Declaring, creating, initializing Using the Shorthand Notation`, ta:`المكافئ للصيغة المختصرة`, i:2,
p:[[`double[] myList = {1.9, 2.9, 3.4, 3.5}; declares, creates, and initializes the array myList with four elements, which is equivalent to the following statements:`,`الجملة تعرّف وتنشئ وتهيئ المصفوفة myList بأربعة عناصر، وتكافئ الجمل التالية:`],
[`$double[] myList = new double[4];
myList[0] = 1.9;
myList[1] = 2.9;
myList[2] = 3.4;
myList[3] = 3.5;`,``]]},
{n:17, t:`CAUTION`, ta:`تنبيه`, i:3,
p:[[`Using the shorthand notation, you have to declare, create, and initialize the array all in one statement.`,`في الصيغة المختصرة لازم تعرّف وتنشئ وتهيئ المصفوفة كلها في **جملة واحدة**.`],
[`Splitting it would cause a syntax error. For example, the following is wrong:`,`تقسيمها يسبب **syntax error**. مثلًا هذا خطأ:`],
[`$double[] myList;
myList = {1.9, 2.9, 3.4, 3.5};`,`خطأ: الصيغة المختصرة مقسومة على جملتين.`]],
tr:[`**myList = {1.9, 2.9};** بعد تعريف myList في سطر سابق = **خطأ syntax**. الصيغة المختصرة لازم في نفس جملة التعريف.`]},
{n:18, t:`Trace Program with Arrays`, ta:`تتبّع برنامج بالمصفوفات`, i:3,
p:[[`$public class Test {
  public static void main(String[] args) {
    int[] values = new int[5];
    for (int i = 1; i < 5; i++) {
      values[i] = i + values[i-1];
    }
    values[0] = values[1] + values[4];
  }
}`,`بعد الإنشاء كل العناصر 0. الحلقة تبدأ من i = 1.`]],
x:`ملخص التتبّع (صفحات 18–33):<br>بعد الإنشاء: [0, 0, 0, 0, 0]<br>i = 1: values[1] = 1 + 0 = 1<br>i = 2: values[2] = 2 + 1 = 3<br>i = 3: values[3] = 3 + 3 = 6<br>i = 4: values[4] = 4 + 6 = 10<br>i = 5: الشرط خطأ، نخرج.<br>بعد الحلقة: values[0] = values[1] + values[4] = 1 + 10 = **11**<br>النتيجة: **[11, 1, 3, 6, 10]**`,
q:[{k:'code', q:`Trace the program: int[] values = new int[5]; for (int i = 1; i < 5; i++) values[i] = i + values[i-1]; values[0] = values[1] + values[4]; What are the values of the array at the end?`, a:`values = {11, 1, 3, 6, 10}\n- values[1] = 1, values[2] = 3, values[3] = 6, values[4] = 10\n- then values[0] = values[1] + values[4] = 1 + 10 = 11`, aa:`النتيجة من صفحات التتبّع في السلايدات نفسها.`, p:3}]},
{n:19, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 1.`},
{n:20, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`(i = 1) أقل من 5.`},
{n:21, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`values[1] تصبح 1.`},
{n:22, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`بعد i++ تصبح i = 2.`},
{n:23, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`(i = 2) أقل من 5.`},
{n:24, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`values[2] تصبح 3 (2 + 1).`},
{n:25, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 3.`},
{n:26, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`(i = 3) ما زالت أقل من 5.`},
{n:27, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`values[3] تصبح 6 (3 + 3).`},
{n:28, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 4.`},
{n:29, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`(i = 4) ما زالت أقل من 5.`},
{n:30, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`values[4] تصبح 10 (4 + 6).`},
{n:31, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`بعد i++ تصبح i = 5.`},
{n:32, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`(i = 5) < 5 خطأ، نخرج من الحلقة.`},
{n:33, t:`Trace Program with Arrays`, ta:`تتبّع`, i:1, img:1, skip:`values[0] تصبح 11 (1 + 10). النتيجة [11, 1, 3, 6, 10].`},
{n:34, t:`Processing Arrays`, ta:`معالجة المصفوفات`, i:3,
p:[[`When processing array elements, you will often use a for loop—for two reasons:`,`عند معالجة عناصر المصفوفة تستخدم غالبًا حلقة for، لسببين:`],
[`- 1) All of the elements in an array are of the same type. They are evenly processed in the same fashion repeatedly using a loop.`,`- 1) كل عناصر المصفوفة من نفس النوع، فتُعالج بنفس الطريقة بشكل متكرر باستخدام حلقة.`],
[`- 2) Since the size of the array is known, it is natural to use a for loop.`,`- 2) بما أن حجم المصفوفة معروف، من الطبيعي استخدام for.`],
[`Assume the array is created as follows: double[] myList = new double[10];`,`افترض أن المصفوفة أُنشئت هكذا: double[] myList = new double[10];`]],
q:[{k:'list', q:`Why do we often use a for loop when processing array elements? (two reasons)`, a:`1. All of the elements in an array are of the same type. They are evenly processed in the same fashion repeatedly using a loop.\n2. Since the size of the array is known, it is natural to use a for loop.`, b:1, p:3}]},
{n:35, t:`Processing Arrays (examples)`, ta:`أمثلة معالجة المصفوفات`, i:2,
p:[[`The following are some examples of processing arrays.`,`هذه أمثلة على معالجة المصفوفات:`],
[`- 1. Initializing arrays with input values`,`- 1. تهيئة المصفوفة بقيم من المستخدم`],
[`- 2. Initializing arrays with random values`,`- 2. تهيئة المصفوفة بقيم عشوائية`],
[`- 3. Displaying OR Printing arrays`,`- 3. عرض أو طباعة المصفوفة`],
[`- 4. Summing all elements`,`- 4. جمع كل العناصر`],
[`- 5. Finding the largest element`,`- 5. إيجاد أكبر عنصر`],
[`- 6. Finding the smallest index of the largest element`,`- 6. إيجاد أصغر فهرس لأكبر عنصر`],
[`- 7. Random shuffling`,`- 7. الخلط العشوائي`],
[`- 8. Shifting elements`,`- 8. إزاحة العناصر`]],
q:[{k:'list', q:`List some examples of processing arrays.`, a:`1. Initializing arrays with input values\n2. Initializing arrays with random values\n3. Displaying (printing) arrays\n4. Summing all elements\n5. Finding the largest element\n6. Finding the smallest index of the largest element\n7. Random shuffling\n8. Shifting elements`, b:1, p:2}]},
{n:36, t:`Initializing arrays with input values`, ta:`تهيئة المصفوفة بقيم من المستخدم`, i:2,
p:[[`The following loop initializes the array myList with user input values.`,`الحلقة التالية تهيئ المصفوفة myList بقيم يدخلها المستخدم.`],
[`$java.util.Scanner input = new java.util.Scanner(System.in);
System.out.print("Enter " + myList.length + " values: ");
for (int i = 0; i < myList.length; i++)
    myList[i] = input.nextDouble();`,``]]},
{n:37, t:`Initializing arrays with random values`, ta:`تهيئة المصفوفة بقيم عشوائية`, i:2,
p:[[`The following loop initializes the array myList with random values between 0.0 and 100.0, but less than 100.0.`,`الحلقة التالية تهيئ myList بقيم عشوائية بين 0.0 و 100.0، لكن أقل من 100.0.`],
[`$for (int i = 0; i < myList.length; i++) {
  myList[i] = Math.random() * 100;
}`,``]],
tr:[`Math.random() * 100 تعطي قيمة من 0.0 إلى **أقل من** 100.0 (لا تصل 100).`]},
{n:38, t:`Printing arrays`, ta:`طباعة المصفوفة`, i:2,
p:[[`To print an array, you have to print each element in the array using a loop like the following:`,`لطباعة مصفوفة لازم تطبع كل عنصر باستخدام حلقة مثل:`],
[`$for (int i = 0; i < myList.length; i++) {
  System.out.print(myList[i] + " ");
}`,``],
[`For an array of the char[] type, it can be printed using one print statement. For example, the following code displays Dallas:`,`أما مصفوفة من نوع char[] فتُطبع بجملة print واحدة. مثلًا الكود التالي يطبع Dallas:`],
[`$char[] city = {'D', 'a', 'l', 'l', 'a', 's'};
System.out.println(city);`,``]],
q:[{k:'code', q:`What is the output of: char[] city = {'D', 'a', 'l', 'l', 'a', 's'}; System.out.println(city);`, a:`Dallas\nAn array of the char[] type can be printed using one print statement.`, b:2, p:2}],
tr:[`فقط مصفوفة **char[]** تُطبع كاملة بـ println واحدة. باقي الأنواع تحتاج حلقة.`]},
{n:39, t:`Summing all elements`, ta:`جمع كل العناصر`, i:3,
p:[[`Use a variable named total to store the sum. Initially total is 0. Add each element in the array to total using a loop like this:`,`استخدم متغيرًا اسمه total لتخزين المجموع. يبدأ total بـ 0. أضف كل عنصر إلى total بحلقة هكذا:`],
[`$double total = 0;
for (int i = 0; i < myList.length; i++) {
  total += myList[i];
}`,``]],
q:[
{k:'pseudo', q:`Write a pseudocode to find the sum of all elements of an array.`, code:`• Set total to 0
• For each element in the array, add the element to total
• Print total`, aa:`مبنية على شرح السلايد (total يبدأ 0 ونضيف كل عنصر).`, p:3},
{k:'algo', q:`Write an algorithm to find the sum of all elements of an array myList.`, code:`Step 1: total ← 0
Step 2: i ← 0
Step 3: while (i < myList.length) do
            total ← total + myList[i]
            i ← i + 1
        endwhile
Step 4: Print total`, aa:`نفس كود السلايد مكتوب بنمط Step / ← عند الدكتور.`, p:3}
]},
{n:40, t:`Finding the largest element`, ta:`إيجاد أكبر عنصر`, i:3,
p:[[`Use a variable named max to store the largest element. Initially max is myList[0]. To find the largest element in the array myList, compare each element with max, and update max if the element is greater than max.`,`استخدم متغيرًا اسمه max لتخزين الأكبر. يبدأ max بـ myList[0]. قارن كل عنصر مع max، وحدّث max إذا كان العنصر أكبر منه.`],
[`$double max = myList[0];
for (int i = 1; i < myList.length; i++) {
   if (myList[i] > max) max = myList[i];
}`,`لاحظ: الحلقة تبدأ من 1 لأن myList[0] صار قيمة max.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to find the largest element in an array.`, code:`• Set max to the first element of the array
• Compare each of the remaining elements with max
      if the element is greater than max, set max to the element
• Print max`, aa:`مبنية على شرح السلايد.`, p:3},
{k:'algo', q:`Write an algorithm to find the largest element in an array myList.`, code:`Step 1: max ← myList[0]
Step 2: i ← 1
Step 3: while (i < myList.length) do
            if (myList[i] > max) then
                max ← myList[i]
            endif
            i ← i + 1
        endwhile
Step 4: Print max`, aa:`نفس كود السلايد بنمط الدكتور. لأصغر عنصر: نفس الخطوات مع تغيير > إلى <.`, p:3}
],
tr:[`max يبدأ بـ **myList[0]** وليس بـ 0 (لو كل القيم سالبة، 0 يعطي جوابًا خطأ).`]},
{n:41, t:`Finding the smallest index of the largest element`, ta:`أصغر فهرس لأكبر عنصر`, i:2,
p:[[`Often you need to locate the largest element in an array.`,`كثيرًا تحتاج أن تحدد مكان أكبر عنصر في المصفوفة.`],
[`If an array has multiple elements with the same largest value, find the smallest index of such an element.`,`إذا كان في المصفوفة أكثر من عنصر بنفس القيمة الكبرى، أوجد أصغر فهرس لها.`],
[`Suppose the array myList is {1, 5, 3, 4, 5, 5}. The largest element is 5 and the smallest index for 5 is 1.`,`افترض myList = {1, 5, 3, 4, 5, 5}. الأكبر 5، وأصغر فهرس له هو **1**.`]],
q:[{k:'code', q:`For myList = {1, 5, 3, 4, 5, 5}, what is the largest element and its smallest index?`, a:`The largest element is 5 and the smallest index for 5 is 1.`, b:1, p:2}]},
{n:42, t:`Finding the smallest index of the largest element (code)`, ta:`الكود`, i:2,
p:[[`Use a variable named max to store the largest element and a variable named indexOfMax to denote the index of the largest element. Initially max is myList[0], and indexOfMax is 0. Compare each element in myList with max, and update max and indexOfMax if the element is greater than max.`,`استخدم max للأكبر و indexOfMax لفهرسه. يبدآن بـ myList[0] و 0. قارن كل عنصر مع max، وحدّث الاثنين إذا كان العنصر أكبر من max.`],
[`$double max = myList[0];
int indexOfMax = 0;
for (int i = 1; i < myList.length; i++) {
   if (myList[i] > max) {
      max = myList[i];
      indexOfMax = i;
   }
}`,``]],
q:[{k:'algo', q:`Write an algorithm to find the smallest index of the largest element in an array myList.`, code:`Step 1: max ← myList[0]
Step 2: indexOfMax ← 0
Step 3: i ← 1
Step 4: while (i < myList.length) do
            if (myList[i] > max) then
                max ← myList[i]
                indexOfMax ← i
            endif
            i ← i + 1
        endwhile
Step 5: Print indexOfMax`, aa:`كود السلايد بنمط الدكتور.`, p:2}],
tr:[`الشرط **&gt;** وليس &gt;= ، لهذا يبقى أصغر فهرس. لو كتبت &gt;= تحصل على آخر فهرس.`]},
{n:43, t:`Random shuffling`, ta:`الخلط العشوائي`, i:2,
p:[[`In many applications, you need to randomly reorder the elements in an array. This is called shuffling.`,`في تطبيقات كثيرة تحتاج أن تعيد ترتيب عناصر المصفوفة عشوائيًا. هذا يسمى **shuffling** (خلط).`],
[`To accomplish this, for each element myList[i], randomly generate an index j and swap myList[i] with myList[j], as follows:`,`لعمل ذلك: لكل عنصر myList[i]، ولّد فهرسًا عشوائيًا j وبدّل myList[i] مع myList[j]:`],
[`$for (int i = 0; i < myList.length - 1; i++) {
  // Generate an index j randomly
  int j = (int)(Math.random() * myList.length);
  // Swap myList[i] with myList[j]
  double temp = myList[i];
  myList[i] = myList[j];
  myList[j] = temp;
}`,`التبديل يحتاج متغيرًا مؤقتًا temp.`]],
q:[{k:'def', q:`What is shuffling?`, a:`Shuffling is randomly reordering the elements in an array. For each element myList[i], randomly generate an index j and swap myList[i] with myList[j].`, b:2, p:2}]},
{n:44, t:`Shifting Elements`, ta:`إزاحة العناصر`, i:2, img:1,
p:[[`Sometimes you need to shift the elements left or right. Here is an example of shifting the elements one position to the left and filling the last element with the first element:`,`أحيانًا تحتاج إزاحة العناصر يسارًا أو يمينًا. هذا مثال لإزاحة العناصر خانة واحدة لليسار، ووضع العنصر الأول في آخر خانة:`],
[`$double temp = myList[0]; // Retain the first element
// Shift elements left
for (int i = 1; i < myList.length; i++) {
  myList[i - 1] = myList[i];
}
// Move the first element to fill in the last position
myList[myList.length - 1] = temp;`,`نحفظ الأول في temp، ننقل كل عنصر خانة لليسار، ثم نضع temp في الأخير.`]],
q:[{k:'code', q:`If myList = {1, 2, 3, 4, 5}, what is myList after the shifting code (shift left and fill the last element with the first)?`, a:`{2, 3, 4, 5, 1}`, aa:`مثال بأرقام من عندنا لتطبيق كود السلايد.`, p:2}]},
{n:45, t:`Enhanced for Loop (for-each loop)`, ta:`حلقة for المحسّنة (foreach)`, i:3,
p:[[`Java supports a convenient for loop, known as a foreach loop, which enables you to traverse the complete array sequentially without using an index variable. For example, the following code displays all elements in the array myList:`,`جافا تدعم حلقة for مريحة اسمها foreach، تسمح لك بالمرور على المصفوفة كاملة بالترتيب **بدون متغير فهرس**. مثلًا الكود التالي يعرض كل عناصر myList:`],
[`$for (double value: myList)
  System.out.println(value);`,`اقرأها: «لكل عنصر value في myList، نفّذ…».`],
[`Note that the variable, value, must be declared as the same type as the elements in myList.`,`لاحظ أن المتغير value لازم يُعرّف بنفس نوع عناصر myList.`],
[`In general, the syntax for a foreach loop is`,`الصيغة العامة:`],
[`$for (elementType value: arrayRefVar) {
  // Process the value
}`,``],
[`You still have to use an index variable if you wish to traverse the array in a different order or change the elements in the array.`,`ما زلت تحتاج متغير فهرس إذا أردت المرور على المصفوفة بترتيب مختلف أو **تغيير** عناصرها.`]],
q:[
{k:'def', q:`What is the foreach (enhanced for) loop?`, a:`A foreach loop enables you to traverse the complete array sequentially without using an index variable.\nSyntax: for (elementType value: arrayRefVar) { // Process the value }`, b:2, p:2},
{k:'diff', q:`What is the difference between the foreach loop and the for loop with an index when processing an array?`, tb:[[`foreach loop`,`for loop with an index variable`],[`Traverses the complete array sequentially without using an index variable.`,`Uses an index variable. You still have to use it if you wish to traverse the array in a different order or change the elements in the array.`]], aa:`مبني على كلام سلايد 45 نفسه.`, p:2}],
tr:[`المتغير في foreach لازم يكون **بنفس نوع** عناصر المصفوفة.`,`foreach **لا تصلح** لتغيير عناصر المصفوفة أو المرور بترتيب مختلف.`]},
{n:46, t:`Analyze Numbers`, ta:`تحليل الأرقام`, i:1, skip:`نفس مسألة سلايد 2 (مئة رقم، المتوسط، كم رقم أكبر منه) مع زر تشغيل AnalyzeNumbers. الحل في سلايد 2.`},
{n:47, t:`Problem: Deck of Cards`, ta:`مسألة: أوراق اللعب`, i:1,
p:[[`The problem is to write a program that picks four cards randomly from a deck of 52 cards. All the cards can be represented using an array named deck, filled with initial values 0 to 51, as follows:`,`المسألة: برنامج يختار 4 أوراق عشوائيًا من 52 ورقة. الأوراق كلها تمثَّل بمصفوفة اسمها deck، قيمها الأولية من 0 إلى 51:`],
[`$int[] deck = new int[52];
// Initialize cards
for (int i = 0; i < deck.length; i++)
  deck[i] = i;`,``]]},
{n:48, t:`Problem: Deck of Cards, cont.`, ta:`أوراق اللعب (تكملة)`, i:1, img:1,
p:[[`# 0–12: 13 Spades, 13–25: 13 Hearts, 26–38: 13 Diamonds, 39–51: 13 Clubs. After a random shuffle, card number / 13 gives the suit and card number % 13 gives the rank.`,`# 0–12 بستوني، 13–25 قلوب، 26–38 ديناري، 39–51 سباتي. بعد الخلط: رقم الورقة / 13 يعطي النوع، ورقم الورقة % 13 يعطي الرتبة.`]],
x:`مثال من الرسم: الورقة 48 → 48 % 13 = 9 أي الرتبة «10»، و 48 / 13 = 3 أي Clubs. الورقة 24 → 24 % 13 = 11 أي Queen، و 24 / 13 = 1 أي Hearts.<br>في الرسم مكتوب «Spades (7 / 13 is 0)» للورقة 6، والصحيح **6 / 13 is 0** (غلطة طباعية في السلايد، والنتيجة نفسها Spades).`},
{n:49, t:`Problem: Deck of Cards, cont.`, ta:`أوراق اللعب (تشغيل)`, i:0, skip:`زر تشغيل DeckOfCards.`},
{n:50, t:`Problem: Deck of Cards`, ta:`أوراق اللعب`, i:0, skip:`إشارة لتمرين 20.15 ورابط رسوم متحركة.`},
{n:51, t:`Copying Arrays`, ta:`نسخ المصفوفات`, i:2,
p:[[`To copy the contents of one array into another, you have to copy the array’s individual elements into the other array.`,`لنسخ محتوى مصفوفة إلى أخرى، لازم تنسخ عناصرها واحدًا واحدًا إلى المصفوفة الأخرى.`],
[`Often, in a program, you need to duplicate an array or a part of an array. In such cases you could attempt to use the assignment statement (=), as follows: list2 = list1;`,`كثيرًا تحتاج تكرار مصفوفة أو جزء منها. قد تحاول استخدام جملة الإسناد (=) هكذا: list2 = list1;`]]},
{n:52, t:`Copying Arrays (assignment copies the reference)`, ta:`الإسناد ينسخ المرجع فقط`, i:3,
p:[[`However, this statement does not copy the contents of the array referenced by list1 to list2, but instead merely copies the reference value from list1 to list2.`,`لكن هذه الجملة **لا تنسخ المحتوى**، بل تنسخ فقط قيمة المرجع من list1 إلى list2.`],
[`After this statement, list1 and list2 reference the same array.`,`بعدها list1 و list2 يشيران إلى **نفس المصفوفة**.`],
[`The array previously referenced by list2 is no longer referenced; it becomes garbage, which will be automatically collected by the Java Virtual Machine (this process is called garbage collection).`,`المصفوفة التي كان list2 يشير لها لم يعد يشير لها أحد؛ تصبح garbage (مهملات)، وتجمعها آلة جافا الافتراضية تلقائيًا (هذا يسمى garbage collection).`]],
q:[{k:'def', q:`What is garbage collection?`, a:`After list2 = list1; the array previously referenced by list2 is no longer referenced; it becomes garbage, which will be automatically collected by the Java Virtual Machine. This process is called garbage collection.`, b:2, p:2}],
tr:[`list2 = list1 **لا تنسخ** المصفوفة؛ تجعل الاثنين يشيران لنفس المصفوفة، فأي تغيير عبر list2 يظهر في list1.`]},
{n:53, t:`Copying Arrays (three ways)`, ta:`ثلاث طرق للنسخ`, i:3,
p:[[`In Java, you can use assignment statements to copy primitive data type variables, but not arrays.`,`في جافا تقدر تنسخ متغيرات الأنواع الأساسية بالإسناد، لكن **ليس المصفوفات**.`],
[`Assigning one array variable to another array variable actually copies one reference to another and makes both variables point to the same memory location.`,`إسناد متغير مصفوفة لآخر ينسخ مرجعًا إلى مرجع، ويجعل المتغيرين يشيران لنفس المكان في الذاكرة.`],
[`There are three ways to copy arrays:`,`هناك ثلاث طرق لنسخ المصفوفات:`],
[`- Use a loop to copy individual elements one by one.`,`- حلقة تنسخ العناصر واحدًا واحدًا.`],
[`- Use the static arraycopy method in the System class.`,`- الدالة الساكنة arraycopy في الكلاس System.`],
[`- Use the clone method to copy arrays; (this will be introduced in Chapter 13, Abstract Classes and Interfaces.)`,`- الدالة clone (تُشرح في الشابتر 13).`]],
q:[
{k:'list', q:`List the three ways to copy arrays.`, a:`1. Use a loop to copy individual elements one by one.\n2. Use the static arraycopy method in the System class.\n3. Use the clone method to copy arrays.`, b:1, p:3},
{k:'diff', q:`What is the difference between list2 = list1; and copying the array with a loop (or arraycopy)?`, tb:[[`list2 = list1; (assignment)`,`Copying with a loop or arraycopy`],[`Does not copy the contents. It merely copies the reference value from list1 to list2, so both variables point to the same memory location (the same array).`,`Copies the array’s individual elements into the other array. After copying, the two arrays have the same content but independent memory locations.`]], aa:`مجمّع من سلايدات 52 و53 و56.`, p:3}]},
{n:54, t:`Copying Arrays (using a loop)`, ta:`النسخ بحلقة`, i:2,
p:[[`You can write a loop to copy every element from the source array to the corresponding element in the target array. The following code, for instance, copies sourceArray to targetArray using a for loop.`,`تقدر تكتب حلقة تنسخ كل عنصر من المصفوفة المصدر إلى العنصر المقابل في المصفوفة الهدف. مثلًا:`],
[`$int[] sourceArray = {2, 3, 1, 5, 10};
int[] targetArray = new int[sourceArray.length];
for (int i = 0; i < sourceArray.length; i++) {
    targetArray[i] = sourceArray[i];
}`,`الهدف يُنشأ أولًا بنفس الطول.`]],
q:[{k:'algo', q:`Write an algorithm to copy sourceArray to targetArray using a loop.`, code:`Step 1: targetArray ← new array of size sourceArray.length
Step 2: i ← 0
Step 3: while (i < sourceArray.length) do
            targetArray[i] ← sourceArray[i]
            i ← i + 1
        endwhile`, aa:`كود السلايد بنمط الدكتور.`, p:1}]},
{n:55, t:`The arraycopy Utility`, ta:`الدالة arraycopy`, i:3,
p:[[`Another approach is to use the arraycopy method in the java.lang.System class to copy arrays instead of using a loop. The syntax for arraycopy is:`,`طريقة أخرى: الدالة arraycopy في java.lang.System بدل الحلقة. صيغتها:`],
[`$arraycopy(sourceArray, srcPos, targetArray, tarPos, length);`,``],
[`The parameters srcPos and tarPos indicate the starting positions in sourceArray and targetArray, respectively.`,`srcPos و tarPos هما موضعا البداية في المصفوفة المصدر والهدف بالترتيب.`],
[`The number of elements copied from sourceArray to targetArray is indicated by length.`,`عدد العناصر المنسوخة يحدده length.`]],
q:[{k:'explain', q:`Explain the parameters of arraycopy(sourceArray, srcPos, targetArray, tarPos, length).`, a:`- srcPos and tarPos indicate the starting positions in sourceArray and targetArray, respectively.\n- length indicates the number of elements copied from sourceArray to targetArray.`, b:2, p:2}]},
{n:56, t:`The arraycopy Utility (example)`, ta:`مثال arraycopy`, i:2,
p:[[`For example, you can rewrite the loop using the following statement:`,`مثلًا تقدر تعيد كتابة الحلقة بهذه الجملة:`],
[`$System.arraycopy(sourceArray, 0, targetArray, 0, sourceArray.length);`,``],
[`The arraycopy method does not allocate memory space for the target array. The target array must have already been created with its memory space allocated.`,`arraycopy **لا تحجز** ذاكرة للمصفوفة الهدف. لازم تكون المصفوفة الهدف منشأة مسبقًا.`],
[`After the copying takes place, targetArray and sourceArray have the same content but independent memory locations.`,`بعد النسخ للمصفوفتين نفس المحتوى لكن مكانين مستقلين في الذاكرة.`]],
tr:[`arraycopy **لا تنشئ** المصفوفة الهدف؛ لازم تنشئها بـ new قبلها.`,`اسمها arraycopy بحروف صغيرة (وليس arrayCopy).`]},
{n:57, t:`Passing Arrays to Methods`, ta:`تمرير المصفوفات للدوال`, i:2,
p:[[`When passing an array to a method, the reference of the array is passed to the method.`,`عند تمرير مصفوفة لدالة، يُمرَّر **مرجع** المصفوفة.`],
[`Just as you can pass primitive type values to methods, you can also pass arrays to methods.`,`مثل ما تمرر قيم الأنواع الأساسية للدوال، تقدر تمرر المصفوفات.`],
[`For example, the following method displays the elements in an int array:`,`مثلًا الدالة التالية تعرض عناصر مصفوفة int:`]]},
{n:58, t:`Passing Arrays to Methods (printArray)`, ta:`الدالة printArray`, i:2,
p:[[`$public static void printArray(int[] array) {
  for (int i = 0; i < array.length; i++) {
    System.out.print(array[i] + " ");
  }
}`,``],
[`$int[] list = {3, 1, 2, 6, 4, 2};
printArray(list);`,`استدعاء بمتغير مصفوفة.`],
[`$printArray(new int[]{3, 1, 2, 6, 4, 2});`,`استدعاء بمصفوفة مجهولة (anonymous array).`]]},
{n:59, t:`Anonymous Array`, ta:`المصفوفة المجهولة`, i:3,
p:[[`$printArray(new int[]{3, 1, 2, 6, 4, 2});`,``],
[`The preceding statement creates an array using the following syntax: new elementType[]{value0, value1, ..., valuek};`,`الجملة السابقة تنشئ مصفوفة بالصيغة: new elementType[]{value0, value1, ..., valuek};`],
[`There is no explicit reference variable for the array. Such array is called an anonymous array.`,`لا يوجد متغير مرجع صريح لهذه المصفوفة. مصفوفة كهذه تسمى **anonymous array** (مصفوفة مجهولة).`]],
q:[{k:'def', q:`What is an anonymous array?`, a:`An anonymous array is an array created using the syntax new elementType[]{value0, value1, ..., valuek}; with no explicit reference variable for the array. Example: printArray(new int[]{3, 1, 2, 6, 4, 2});`, b:2, p:3}]},
{n:60, t:`Pass By Value`, ta:`التمرير بالقيمة مع المصفوفات`, i:3,
p:[[`Java uses pass by value to pass arguments to a method. There are important differences between passing a value of variables of primitive data types and passing arrays.`,`جافا تمرر الوسائط للدوال بالقيمة. لكن هناك فروق مهمة بين تمرير متغيرات الأنواع الأساسية وتمرير المصفوفات.`],
[`For a parameter of a primitive type value, the actual value is passed. Changing the value of the local parameter inside the method does not affect the value of the variable outside the method.`,`معامل من نوع أساسي: تُمرر القيمة نفسها. تغييرها داخل الدالة **لا يؤثر** على المتغير خارجها.`],
[`For a parameter of an array type, the value of the parameter contains a reference to an array; this reference is passed to the method. Any changes to the array that occur inside the method body will affect the original array that was passed as the argument.`,`معامل من نوع مصفوفة: قيمته مرجع للمصفوفة، وهذا المرجع يُمرر للدالة. أي تغيير على المصفوفة داخل الدالة **يؤثر** على المصفوفة الأصلية.`]],
q:[{k:'diff', q:`What is the difference between passing a primitive type value and passing an array to a method?`, tb:[[`Primitive type parameter`,`Array type parameter`],[`The actual value is passed. Changing the value of the local parameter inside the method does not affect the value of the variable outside the method.`,`The value of the parameter contains a reference to an array; this reference is passed to the method. Any changes to the array inside the method body will affect the original array.`]], b:2, p:3}],
tr:[`المصفوفات أيضًا تُمرر **بالقيمة** (pass by value)، لكن القيمة هنا **مرجع**؛ لذلك التغيير داخل الدالة يغيّر المصفوفة الأصلية.`]},
{n:61, t:`Simple Example`, ta:`مثال بسيط`, i:3,
p:[[`$public class Test {
  public static void main(String[] args) {
    int x = 1; // x represents an int value
    int[] y = new int[10]; // y represents an array of int values
    m(x, y); // Invoke m with arguments x and y
    System.out.println("x is " + x);
    System.out.println("y[0] is " + y[0]);
  }
  public static void m(int number, int[] numbers) {
    number = 1001; // Assign a new value to number
    numbers[0] = 5555; // Assign a new value to numbers[0]
  }
}`,``]],
q:[{k:'code', q:`What is the output of the Simple Example program (x = 1, y = new int[10], m(x, y) sets number = 1001 and numbers[0] = 5555)?`, a:`x is 1\ny[0] is 5555\n- x remains 1 because the primitive value is passed.\n- y[0] becomes 5555 because y and numbers reference the same array.`, aa:`الجواب من سلايد 62.`, b:2, p:3}]},
{n:62, t:`Simple Example (explanation)`, ta:`شرح المثال`, i:3,
p:[[`You may wonder why after m is invoked, x remains 1, but y[0] become 5555.`,`قد تتساءل: لماذا بعد استدعاء m تبقى x = 1، بينما y[0] تصبح 5555؟`],
[`This is because y and numbers, although they are independent variables, reference the same array.`,`لأن y و numbers، مع أنهما متغيران مستقلان، يشيران لنفس المصفوفة.`],
[`When m(x, y) is invoked, the values of x and y are passed to number and numbers.`,`عند استدعاء m(x, y)، تُمرر قيمتا x و y إلى number و numbers.`],
[`Since y contains the reference value to the array, numbers now contains the same reference value to the same array.`,`وبما أن y يحتوي قيمة المرجع للمصفوفة، صار numbers يحتوي نفس المرجع لنفس المصفوفة.`]]},
{n:63, t:`Call Stack`, ta:`مكدس الاستدعاء`, i:1, img:1,
p:[[`The primitive type value in x is passed to number, and the reference value in y is passed to numbers.`,`القيمة الأساسية في x تُمرر إلى number، وقيمة المرجع في y تُمرر إلى numbers.`]],
x:`الرسم: في stack سجل main فيه x = 1 و y (مرجع)، وسجل m فيه number = 1001 و numbers (نفس المرجع). المصفوفة نفسها في **heap**، و y و numbers يشيران لها معًا.`},
{n:64, t:`Passing Arrays as Arguments`, ta:`تمرير المصفوفات كوسائط`, i:0, skip:`الهدف: توضيح الفرق بين تمرير المتغيرات الأساسية والمصفوفات. زر تشغيل TestPassArray.`},
{n:65, t:`Returning an Array from a Method`, ta:`إرجاع مصفوفة من دالة`, i:3,
p:[[`When a method returns an array, the reference of the array is returned.`,`عندما ترجع الدالة مصفوفة، يُرجَع **مرجع** المصفوفة.`],
[`$public static int[] reverse(int[] list) {
  int[] result = new int[list.length];
  for (int i = 0, j = result.length - 1;
       i < list.length; i++, j--) {
    result[j] = list[i];
  }
  return result;
}

int[] list1 = {1, 2, 3, 4, 5, 6};
int[] list2 = reverse(list1);`,`i يمشي من البداية و j من النهاية، فينقلب الترتيب.`]],
x:`ملخص التتبّع (صفحات 66–87): result تبدأ [0,0,0,0,0,0]، ثم list[0] تذهب إلى result[5]، و list[1] إلى result[4] … حتى list[5] إلى result[0]. عندما i = 6 يتوقف. النتيجة list2 = **{6, 5, 4, 3, 2, 1}**.`,
q:[
{k:'code', q:`What is list2 after: int[] list1 = {1, 2, 3, 4, 5, 6}; int[] list2 = reverse(list1);`, a:`list2 = {6, 5, 4, 3, 2, 1}\nThe method returns the reference of the new array result.`, aa:`النتيجة من صفحات التتبّع.`, p:3},
{k:'algo', q:`Write an algorithm to reverse an array list into a new array result.`, code:`Step 1: result ← new array of size list.length
Step 2: i ← 0
Step 3: j ← list.length - 1
Step 4: while (i < list.length) do
            result[j] ← list[i]
            i ← i + 1
            j ← j - 1
        endwhile
Step 5: return result`, aa:`كود reverse من السلايد بنمط الدكتور.`, p:2}]},
{n:66, t:`Trace the reverse Method`, ta:`تتبّع reverse`, i:1, img:1, skip:`تعريف result وإنشاء المصفوفة [0,0,0,0,0,0].`},
{n:67, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`i = 0 و j = 5.`},
{n:68, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`(i = 0) أقل من 6.`},
{n:69, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`list[0] إلى result[5].`},
{n:70, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 1 و j تصبح 4.`},
{n:71, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`(i = 1) أقل من 6.`},
{n:72, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`list[1] إلى result[4].`},
{n:73, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 2 و j تصبح 3.`},
{n:74, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`(i = 2) ما زالت أقل من 6.`},
{n:75, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`list[2] إلى result[3].`},
{n:76, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 3 و j تصبح 2.`},
{n:77, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`(i = 3) ما زالت أقل من 6.`},
{n:78, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`list[3] إلى result[2].`},
{n:79, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 4 و j تصبح 1.`},
{n:80, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`(i = 4) ما زالت أقل من 6.`},
{n:81, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`list[4] إلى result[1].`},
{n:82, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 5 و j تصبح 0.`},
{n:83, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`(i = 5) ما زالت أقل من 6.`},
{n:84, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`list[5] إلى result[0]. صارت result = [6,5,4,3,2,1].`},
{n:85, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`i تصبح 6 و j تصبح -1.`},
{n:86, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`(i = 6) < 6 خطأ، نخرج من الحلقة.`},
{n:87, t:`Trace the reverse Method, cont.`, ta:`تتبّع`, i:1, img:1, skip:`return result، و list2 يشير إلى [6,5,4,3,2,1].`},
{n:88, t:`Variable-Length Arguments`, ta:`عدد متغير من الوسائط`, i:1,
p:[[`You can pass a variable number of arguments of the same type to a method.`,`تقدر تمرر عددًا متغيرًا من الوسائط من نفس النوع إلى دالة.`]],
x:`السلايد فيه هذه الجملة وزر تشغيل VarArgsDemo فقط.`},
{n:89, t:`Searching Arrays`, ta:`البحث في المصفوفات`, i:3,
p:[[`Searching is the process of looking for a specific element in an array; for example, discovering whether a certain score is included in a list of scores.`,`البحث هو عملية البحث عن عنصر معيّن في مصفوفة؛ مثلًا معرفة هل درجة معيّنة موجودة في قائمة درجات.`],
[`Searching is a common task in computer programming. There are many algorithms and data structures devoted to searching.`,`البحث مهمة شائعة في البرمجة، وهناك خوارزميات وبنى بيانات كثيرة مخصصة له.`],
[`In this section, two commonly used approaches are discussed, linear search and binary search.`,`في هذا الجزء طريقتان شائعتان: البحث الخطي (linear search) والبحث الثنائي (binary search).`],
[`$public class LinearSearch {
  /** The method for finding a key in the list */
  public static int linearSearch(int[] list, int key) {
    for (int i = 0; i < list.length; i++)
      if (key == list[i])
        return i;
    return -1;
  }
}`,`قارن key مع list[i] لكل i = 0، 1، …`]],
q:[
{k:'def', q:`What is searching?`, a:`Searching is the process of looking for a specific element in an array; for example, discovering whether a certain score is included in a list of scores.`, b:1, p:2},
{k:'list', q:`List the two commonly used approaches for searching arrays.`, a:`1. Linear search\n2. Binary search`, b:1, p:2}]},
{n:90, t:`Linear Search`, ta:`البحث الخطي`, i:3,
p:[[`The linear search approach compares the key element, key, sequentially with each element in the array list.`,`البحث الخطي يقارن المفتاح key **بالتتابع** مع كل عنصر في المصفوفة list.`],
[`The method continues to do so until the key matches an element in the list or the list is exhausted without a match being found.`,`يستمر حتى يطابق key عنصرًا في القائمة، أو تنتهي القائمة بدون تطابق.`],
[`If a match is made, the linear search returns the index of the element in the array that matches the key. If no match is found, the search returns -1.`,`إذا وُجد تطابق يرجع **فهرس** العنصر المطابق. وإذا لم يوجد يرجع **-1**.`]],
q:[
{k:'def', q:`Define linear search.`, a:`The linear search approach compares the key element, key, sequentially with each element in the array list. It continues until the key matches an element in the list or the list is exhausted without a match. If a match is made, it returns the index of the matching element; if no match is found, it returns -1.`, aa:`يقارن المفتاح مع كل عنصر بالترتيب؛ يرجع الفهرس إذا وجده، وإلا يرجع -1.`, b:2, p:3},
{k:'pseudo', q:`Write a pseudocode for linear search.`, code:`• Input the list and the key
• Compare the key with each element of the list, starting from the first element
• If the key matches an element, return the index of the element
• If the list is exhausted without a match, return -1`, aa:`مبنية على شرح السلايد.`, p:3},
{k:'algo', q:`Write an algorithm for linear search.`, code:`Step 1: Input list, key
Step 2: i ← 0
Step 3: while (i < list.length) do
            if (key = list[i]) then
                return i
            endif
            i ← i + 1
        endwhile
Step 4: return -1`, aa:`كود linearSearch من السلايد بنمط الدكتور.`, p:3}],
tr:[`البحث الخطي إذا لم يجد المفتاح يرجع **-1**.`]},
{n:91, t:`Linear Search Animation`, ta:`رسوم البحث الخطي`, i:0, skip:`رسوم متحركة: البحث عن 3 في القائمة 6 4 1 9 7 3 2 8؛ يقارن عنصرًا عنصرًا حتى يجده في الفهرس 5.`},
{n:92, t:`Linear Search Animation`, ta:`رسوم البحث الخطي`, i:0, skip:`رابط رسوم متحركة.`},
{n:93, t:`From Idea to Solution (linear search)`, ta:`من الفكرة إلى الحل`, i:3,
p:[[`$public static int linearSearch(int[] list, int key) {
  for (int i = 0; i < list.length; i++)
    if (key == list[i])
      return i;
  return -1;
}`,``],
[`$int[] list = {1, 4, 4, 2, 5, -3, 6, 2};
int i = linearSearch(list, 4);  // returns 1
int j = linearSearch(list, -4); // returns -1
int k = linearSearch(list, -3); // returns 5`,`4 موجودة مرتين، يرجع أول فهرس (1).`]],
q:[{k:'code', q:`For list = {1, 4, 4, 2, 5, -3, 6, 2}, what do linearSearch(list, 4), linearSearch(list, -4) and linearSearch(list, -3) return?`, a:`- linearSearch(list, 4) returns 1\n- linearSearch(list, -4) returns -1\n- linearSearch(list, -3) returns 5`, b:1, p:3}],
tr:[`إذا تكرر المفتاح، البحث الخطي يرجع فهرس **أول** ظهور.`]},
{n:94, t:`Binary Search`, ta:`البحث الثنائي`, i:3,
p:[[`For binary search to work, the elements in the array must already be ordered. Without loss of generality, assume that the array is in ascending order.`,`لكي يعمل البحث الثنائي لازم تكون عناصر المصفوفة **مرتبة مسبقًا**. نفترض أنها تصاعدية.`],
[`e.g., 2 4 7 10 11 45 50 59 60 66 69 70 79`,`مثال: 2 4 7 10 11 45 50 59 60 66 69 70 79`],
[`The binary search first compares the key with the element in the middle of the array.`,`البحث الثنائي يقارن المفتاح أولًا مع العنصر في **منتصف** المصفوفة.`]],
q:[{k:'diff', q:`What is the difference between linear search and binary search?`, tb:[[`Linear search`,`Binary search`],[`Compares the key sequentially with each element in the array.`,`First compares the key with the element in the middle of the array, then searches only the first half or the second half.`],[`The array does not need to be ordered.`,`The elements in the array must already be ordered.`],[`Returns -1 if no match is found.`,`Returns -insertion point - 1 if the key is not found.`]], aa:`مجمّع من سلايدات 90 و94 و95 و100.`, p:3}],
tr:[`البحث الثنائي **لا يعمل** إلا على مصفوفة مرتبة.`]},
{n:95, t:`Binary Search, cont. (three cases)`, ta:`الحالات الثلاث`, i:3,
p:[[`Consider the following three cases:`,`خذ الحالات الثلاث التالية:`],
[`- If the key is less than the middle element, you only need to search the key in the first half of the array.`,`- إذا كان المفتاح أصغر من العنصر الأوسط، تبحث فقط في **النصف الأول**.`],
[`- If the key is equal to the middle element, the search ends with a match.`,`- إذا كان المفتاح يساوي العنصر الأوسط، ينتهي البحث بتطابق.`],
[`- If the key is greater than the middle element, you only need to search the key in the second half of the array.`,`- إذا كان المفتاح أكبر من العنصر الأوسط، تبحث فقط في **النصف الثاني**.`]],
q:[
{k:'def', q:`Define binary search.`, a:`For binary search, the elements in the array must already be ordered. The binary search first compares the key with the element in the middle of the array:\n- If the key is less than the middle element, search the key in the first half of the array.\n- If the key is equal to the middle element, the search ends with a match.\n- If the key is greater than the middle element, search the key in the second half of the array.`, b:2, p:3},
{k:'list', q:`List the three cases of binary search.`, a:`1. If the key is less than the middle element, you only need to search the key in the first half of the array.\n2. If the key is equal to the middle element, the search ends with a match.\n3. If the key is greater than the middle element, you only need to search the key in the second half of the array.`, b:1, p:3}]},
{n:96, t:`Binary Search (animation)`, ta:`رسوم البحث الثنائي`, i:0, skip:`رسوم متحركة: البحث عن 8 في 1 2 3 4 6 7 8 9.`},
{n:97, t:`Binary Search Animation`, ta:`رسوم البحث الثنائي`, i:0, skip:`رابط رسوم متحركة.`},
{n:98, t:`Binary Search, cont. (key is 11)`, ta:`مثال: المفتاح 11`, i:2, img:1,
p:[[`# list = 2 4 7 10 11 45 50 59 60 66 69 70 79 (indexes 0–12), key is 11.`,`# القائمة من الفهرس 0 إلى 12، والمفتاح 11.`]],
x:`الخطوات من الرسم:<br>1) low = 0، high = 12 ← mid = 6 (القيمة 50). 11 &lt; 50 ← high = 5<br>2) low = 0، high = 5 ← mid = 2 (القيمة 7). 11 &gt; 7 ← low = 3<br>3) low = 3، high = 5 ← mid = 4 (القيمة 11). 11 == 11 ← يرجع **4**`,
q:[{k:'code', q:`Trace binary search for key = 11 in list = {2, 4, 7, 10, 11, 45, 50, 59, 60, 66, 69, 70, 79}.`, a:`- low = 0, high = 12, mid = 6: key < 50, so high = 5\n- low = 0, high = 5, mid = 2: key > 7, so low = 3\n- low = 3, high = 5, mid = 4: key == 11, return 4`, aa:`نفس خطوات رسم السلايد.`, p:3}]},
{n:99, t:`Binary Search, cont. (key is 54)`, ta:`مثال: المفتاح 54 (غير موجود)`, i:2, img:1,
p:[[`# Same list, key is 54: key > 50, then key < 66, then key < 59.`,`# نفس القائمة والمفتاح 54: أكبر من 50، ثم أصغر من 66، ثم أصغر من 59.`]],
x:`الخطوات:<br>1) low = 0، high = 12 ← mid = 6 (50). 54 &gt; 50 ← low = 7<br>2) low = 7، high = 12 ← mid = 9 (66). 54 &lt; 66 ← high = 8<br>3) low = 7، high = 8 ← mid = 7 (59). 54 &lt; 59 ← high = 6<br>4) high (6) &lt; low (7) ← توقف. المفتاح غير موجود، ويرجع -1 - low = -1 - 7 = **-8** (نقطة الإدراج 7).`,
q:[{k:'code', q:`Trace binary search for key = 54 in list = {2, 4, 7, 10, 11, 45, 50, 59, 60, 66, 69, 70, 79}. What does binarySearch return?`, a:`- low = 0, high = 12, mid = 6: key > 50, so low = 7\n- low = 7, high = 12, mid = 9: key < 66, so high = 8\n- low = 7, high = 8, mid = 7: key < 59, so high = 6\n- high < low, the key is not found. It returns -1 - low = -1 - 7 = -8 (the insertion point is 7).`, aa:`الخطوات من رسم السلايد، والقيمة -8 محسوبة من كود سلايد 101.`, p:2}]},
{n:100, t:`Binary Search, cont. (return value)`, ta:`القيمة المرجعة`, i:3,
p:[[`The binarySearch method returns the index of the element in the list that matches the search key if it is contained in the list. Otherwise, it returns -insertion point - 1.`,`binarySearch ترجع فهرس العنصر المطابق للمفتاح إذا كان موجودًا. وإلا ترجع **-insertion point - 1**.`],
[`The insertion point is the point at which the key would be inserted into the list.`,`نقطة الإدراج (insertion point) هي الموضع الذي كان سيُدرج فيه المفتاح في القائمة.`]],
q:[{k:'def', q:`What is the insertion point in binary search?`, a:`The insertion point is the point at which the key would be inserted into the list. If the key is not found, binarySearch returns -insertion point - 1.`, b:2, p:2}],
tr:[`البحث الثنائي إذا لم يجد المفتاح يرجع **-insertion point - 1** (رقم سالب)، وليس دائمًا -1.`]},
{n:101, t:`From Idea to Solution (binary search)`, ta:`كود البحث الثنائي`, i:3,
p:[[`$/** Use binary search to find the key in the list */
public static int binarySearch(int[] list, int key) {
  int low = 0;
  int high = list.length - 1;
  while (high >= low) {
    int mid = (low + high) / 2;
    if (key < list[mid])
      high = mid - 1;
    else if (key == list[mid])
      return mid;
    else
      low = mid + 1;
  }
  return -1 - low;
}`,`عنوان السلايد مكتوب «Soluton» (غلطة طباعية).`]],
q:[
{k:'pseudo', q:`Write a pseudocode for binary search.`, code:`• Input a sorted list (ascending order) and the key
• Set low to the first index and high to the last index
• while high is greater than or equal to low
      Set mid to (low + high) / 2
      if key is less than list[mid], set high to mid - 1
      else if key equals list[mid], return mid
      else set low to mid + 1
• Return -1 - low (the key is not found)`, aa:`مبنية على كود السلايد وشرح الحالات الثلاث.`, p:3},
{k:'algo', q:`Write an algorithm for binary search.`, code:`Step 1: Input list, key
Step 2: low ← 0
Step 3: high ← list.length - 1
Step 4: while (high ≥ low) do
            mid ← (low + high) / 2
            if (key < list[mid]) then
                high ← mid - 1
            else if (key = list[mid]) then
                return mid
            else
                low ← mid + 1
            endif
        endwhile
Step 5: return -1 - low`, aa:`كود binarySearch من السلايد بنمط الدكتور.`, p:3}],
tr:[`شرط الحلقة **high &gt;= low** (فيه يساوي).`]},
{n:102, t:`Sorting Arrays`, ta:`ترتيب المصفوفات`, i:2,
p:[[`Sorting, like searching, is also a common task in computer programming.`,`الترتيب، مثل البحث، مهمة شائعة في البرمجة.`],
[`Many different algorithms have been developed for sorting. This section introduces a simple, intuitive sorting algorithms: selection sort.`,`طُورت خوارزميات ترتيب كثيرة. هذا الجزء يقدم خوارزمية بسيطة وبديهية: الترتيب بالاختيار (selection sort).`]]},
{n:103, t:`Selection Sort`, ta:`الترتيب بالاختيار`, i:3, img:1,
p:[[`Selection sort finds the smallest number in the list and places it first. It then finds the smallest number remaining and places it second, and so on until the list contains only a single number.`,`الترتيب بالاختيار يجد **أصغر** رقم في القائمة ويضعه أولًا. ثم يجد أصغر رقم من الباقي ويضعه ثانيًا، وهكذا حتى يبقى رقم واحد فقط.`],
[`# Example: 2 9 5 4 8 1 6 → 1 2 4 5 6 8 9`,`# مثال الرسم: 2 9 5 4 8 1 6 ← 1 2 4 5 6 8 9`]],
x:`خطوات الرسم:<br>2 9 5 4 8 1 6 ← نختار 1 ونبدله مع 2<br>1 | 9 5 4 8 2 6 ← نختار 2 ونبدله مع 9<br>1 2 | 5 4 8 9 6 ← نختار 4 ونبدله مع 5<br>1 2 4 | 5 8 9 6 ← 5 في مكانه، لا تبديل<br>1 2 4 5 | 8 9 6 ← نختار 6 ونبدله مع 8<br>1 2 4 5 6 | 9 8 ← نختار 8 ونبدله مع 9<br>1 2 4 5 6 8 | 9 ← بقي عنصر واحد، انتهى الترتيب.`,
q:[
{k:'def', q:`Define selection sort.`, a:`Selection sort finds the smallest number in the list and places it first. It then finds the smallest number remaining and places it second, and so on until the list contains only a single number.`, b:1, p:3},
{k:'pseudo', q:`Write a pseudocode for selection sort.`, code:`• Repeat for each position i from the first to the one before the last
      Find the smallest number in the remaining list (from position i to the end)
      Swap the smallest number with the number at position i (if necessary)
• The list is sorted when only a single number remains`, aa:`مبنية على تعريف السلايد. كود selection sort نفسه ليس في السلايدات.`, p:3},
{k:'algo', q:`Write an algorithm for selection sort.`, code:`Step 1: i ← 0
Step 2: while (i < list.length - 1) do
            min ← list[i]
            minIndex ← i
            j ← i + 1
            while (j < list.length) do
                if (list[j] < min) then
                    min ← list[j]
                    minIndex ← j
                endif
                j ← j + 1
            endwhile
            if (minIndex ≠ i) then
                list[minIndex] ← list[i]
                list[i] ← min
            endif
            i ← i + 1
        endwhile`, aa:`مبنية على دالة selectionSort في كتاب Liang (Listing 7.8)، لأن السلايدات فيها التعريف والرسم فقط.`, p:2},
{k:'code', q:`Sort the list 2 9 5 4 8 1 6 using selection sort. Show the list after each step.`, a:`- Select 1 and swap it with 2: 1 9 5 4 8 2 6\n- Select 2 and swap it with 9: 1 2 5 4 8 9 6\n- Select 4 and swap it with 5: 1 2 4 5 8 9 6\n- 5 is in the right position, no swap: 1 2 4 5 8 9 6\n- Select 6 and swap it with 8: 1 2 4 5 6 9 8\n- Select 8 and swap it with 9: 1 2 4 5 6 8 9\n- Only one element remains, the sort is completed.`, aa:`نفس خطوات رسم السلايد.`, b:2, p:3}],
tr:[`الترتيب بالاختيار يبحث عن **الأصغر** ويضعه في **البداية** (وليس الأكبر في النهاية).`]},
{n:104, t:`Selection Sort Animation`, ta:`رسوم الترتيب بالاختيار`, i:0, skip:`رابط رسوم متحركة.`}
]});

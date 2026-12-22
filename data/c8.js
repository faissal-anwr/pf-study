DB.ch({
id:'c8', no:8, tab:'ش8', short:'مصفوفات ثنائية', pdf:'9-Chapter 8 Multidimensional Arrays.pdf',
t:'Multidimensional Arrays', ta:'المصفوفات متعددة الأبعاد',
intro:`المصفوفة ثنائية البعد (جدول من صفوف وأعمدة): تعريفها وإنشاؤها وطولها، المصفوفة غير المنتظمة (ragged)، ومعالجتها بحلقتين متداخلتين (الإدخال، الطباعة، المجموع، مجموع كل عمود، الصف صاحب أكبر مجموع، الخلط)، وتمريرها للدوال، ومسألة تصحيح اختبار الاختيارات.`,
slides:[
{n:1, t:`Chapter 8 Multidimensional Arrays`, ta:`الشابتر 8: المصفوفات متعددة الأبعاد`, i:2,
p:[[`Data in a table or a matrix can be represented using a two-dimensional array.`,`البيانات في جدول أو مصفوفة رياضية (matrix) يمكن تمثيلها بمصفوفة **ثنائية البعد**.`]]},
{n:2, t:`Motivations`, ta:`الدافع`, i:3,
p:[[`Thus far, you have used one-dimensional arrays to model linear collections of elements.`,`حتى الآن استخدمت المصفوفات أحادية البعد لتمثيل مجموعات **خطية** من العناصر.`],
[`You can use a two-dimensional array to represent a matrix or a table.`,`تقدر تستخدم مصفوفة ثنائية البعد لتمثيل matrix أو **جدول**.`],
[`For example, the following table that describes the distances between the cities can be represented using a two-dimensional array.`,`مثلًا جدول المسافات بين المدن (Chicago و Boston و New York …) يمكن تمثيله بمصفوفة ثنائية البعد.`]],
q:[
{k:'def', q:`What is a two-dimensional array used for?`, a:`A two-dimensional array is used to represent a matrix or a table. For example, a table that describes the distances between cities can be represented using a two-dimensional array.`, b:2, p:3},
{k:'diff', q:`What is the difference between a one-dimensional array and a two-dimensional array?`, tb:[[`One-dimensional array`,`Two-dimensional array`],[`Models linear collections of elements.`,`Represents a matrix or a table.`],[`An element is accessed through one index, e.g. myList[i].`,`An element is accessed through a row and column index (two subscripts), e.g. matrix[row][column].`],[`Declared as elementType[] arrayRefVar;`,`Declared as elementType[][] arrayRefVar;`]], aa:`مجمّع من سلايدات 2 و4 و5 و8.`, p:3}]},
{n:3, t:`Motivations (distances array)`, ta:`مصفوفة المسافات`, i:1, img:1,
p:[[`$double[][] distances = {
  {0, 983, 787, 714, 1375, 967, 1087},
  {983, 0, 214, 1102, 1763, 1723, 1842},
  {787, 214, 0, 888, 1549, 1548, 1627},
  {714, 1102, 888, 0, 661, 781, 810},
  {1375, 1763, 1549, 661, 0, 1426, 1187},
  {967, 1723, 1548, 781, 1426, 0, 239},
  {1087, 1842, 1627, 810, 1187, 239, 0},
};`,`جدول المسافات نفسه مكتوبًا كمصفوفة ثنائية: 7 صفوف و 7 أعمدة.`]]},
{n:4, t:`Two-Dimensional Array Basics`, ta:`أساسيات المصفوفة ثنائية البعد`, i:3,
p:[[`An element in a two-dimensional array is accessed through a row and column index.`,`العنصر في المصفوفة ثنائية البعد يُوصل له عن طريق **فهرس الصف وفهرس العمود**.`],
[`- How do you declare a variable for two-dimensional arrays?`,`- كيف تعرّف متغيرًا لمصفوفة ثنائية؟`],
[`- How do you create a two-dimensional array?`,`- كيف تنشئ مصفوفة ثنائية؟`],
[`- How do you access elements in a two-dimensional array?`,`- كيف توصل لعناصرها؟`]]},
{n:5, t:`Declaring Variables of Two-dimensional Arrays`, ta:`تعريف متغير مصفوفة ثنائية`, i:3,
p:[[`The syntax for declaring a two-dimensional array is:`,`صيغة تعريف مصفوفة ثنائية البعد:`],
[`$elementType[][] arrayRefVar;
or
elementType arrayRefVar[][]; // Allowed, but not preferred`,`الثانية مسموحة لكنها غير مفضلة.`],
[`As an example, here is how you would declare a two-dimensional array variable matrix of int values: int[][] matrix;`,`مثال: تعريف متغير مصفوفة ثنائية اسمه matrix من قيم int: int[][] matrix;`]]},
{n:6, t:`Declaring Variables of Two-dimensional Arrays (example)`, ta:`مثال التعريف`, i:1,
p:[[`$int[][] matrix;
or
int matrix[][]; // This style is allowed, but not preferred`,`نفس المثال السابق.`]],
tr:[`int matrix[][]; **صحيحة** (مسموحة) لكنها غير مفضلة.`]},
{n:7, t:`Creating Two-dimensional Arrays`, ta:`إنشاء مصفوفة ثنائية`, i:2,
p:[[`You can create a two-dimensional array of 5-by-5 int values and assign it to matrix using this syntax:`,`تقدر تنشئ مصفوفة ثنائية 5 في 5 من قيم int وتسندها إلى matrix بهذه الصيغة:`],
[`$matrix = new int[5][5];`,``]]},
{n:8, t:`Two subscripts`, ta:`فهرسان: صف وعمود`, i:3,
p:[[`Two subscripts are used in a two-dimensional array, one for the row and the other for the column.`,`في المصفوفة ثنائية البعد نستخدم فهرسين: واحد **للصف** والثاني **للعمود**.`],
[`As in a one-dimensional array, the index for each subscript is of the int type and starts from 0`,`مثل المصفوفة الأحادية، كل فهرس من نوع **int** ويبدأ من **0**.`]],
tr:[`في matrix[2][1] الرقم الأول **2 هو الصف** والثاني **1 هو العمود**.`,`فهارس الصفوف والأعمدة كلها تبدأ من **0**.`]},
{n:9, t:`Two-dimensional Arrays (figure and lengths)`, ta:`الرسم والأطوال`, i:3, img:1,
p:[[`# (a) matrix = new int[5][5]; all elements are 0. (b) matrix[2][1] = 7; (c) int[][] array = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}, {10, 11, 12}};`,`# (a) كل العناصر 0 بعد الإنشاء. (b) العنصر في الصف 2 والعمود 1 صار 7. (c) مصفوفة 4 صفوف و 3 أعمدة.`],
[`matrix.length? 5 · matrix[0].length? 5`,`matrix.length = 5 (عدد الصفوف)، matrix[0].length = 5 (عدد أعمدة الصف 0).`],
[`array.length? 4 · array[0].length? 3`,`array.length = 4 (عدد الصفوف)، array[0].length = 3 (عدد الأعمدة).`],
[`The index of each subscript of a two-dimensional array is an int value, starting from 0.`,`فهرس كل بُعد قيمة int تبدأ من 0.`]],
q:[{k:'code', q:`For int[][] array = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}, {10, 11, 12}}; what are array.length, array[0].length and array[2][1]?`, a:`- array.length is 4 (number of rows)\n- array[0].length is 3 (number of columns in row 0)\n- array[2][1] is 8`, aa:`الطولان من السلايد. قيمة array[2][1] من نفس الرسم (الصف 2، العمود 1).`, p:3}],
tr:[`x.length = عدد **الصفوف**، و x[0].length = عدد **أعمدة** الصف 0.`,`بعد new int[5][5] كل العناصر **0** (القيمة الافتراضية).`]},
{n:10, t:`Declaring, Creating, and Initializing Using Shorthand Notations`, ta:`التهيئة بالصيغة المختصرة`, i:3, img:1,
p:[[`You can also use an array initializer to declare, create and initialize a two-dimensional array. For example,`,`تقدر أيضًا تستخدم array initializer لتعريف وإنشاء وتهيئة مصفوفة ثنائية البعد. مثلًا:`],
[`$int[][] array = {
  {1, 2, 3},
  {4, 5, 6},
  {7, 8, 9},
  {10, 11, 12}
};`,`(a) الصيغة المختصرة.`],
[`$int[][] array = new int[4][3];
array[0][0] = 1; array[0][1] = 2; array[0][2] = 3;
array[1][0] = 4; array[1][1] = 5; array[1][2] = 6;
array[2][0] = 7; array[2][1] = 8; array[2][2] = 9;
array[3][0] = 10; array[3][1] = 11; array[3][2] = 12;`,`(b) المكافئ لها.`],
[`(a) Creates an array with the specified initial values as shown in (c). And this is equivalent to the code in (b).`,`(a) تنشئ مصفوفة بالقيم المحددة كما في الرسم (c) في سلايد 9، وهي تكافئ الكود (b).`]]},
{n:11, t:`Lengths of Two-dimensional Arrays`, ta:`أطوال المصفوفة ثنائية البعد`, i:3,
p:[[`$int[][] x = new int[3][4];`,``],
[`A two-dimensional array is actually an array in which each element is a one-dimensional array.`,`المصفوفة ثنائية البعد هي في الحقيقة **مصفوفة كل عنصر فيها مصفوفة أحادية البعد**.`],
[`The length of an array x is the number of elements in the array, which can be obtained using x.length. x[0], x[1], . . . , and x[x.length-1] are arrays.`,`طول المصفوفة x هو عدد عناصرها، ونحصل عليه بـ x.length. و x[0] و x[1] … و x[x.length-1] كلها مصفوفات.`],
[`Their lengths can be obtained using x[0].length, x[1].length, . . . , and x[x.length-1].length.`,`وأطوالها نحصل عليها بـ x[0].length و x[1].length … و x[x.length-1].length.`]],
q:[{k:'def', q:`Define a two-dimensional array.`, a:`A two-dimensional array is actually an array in which each element is a one-dimensional array. An element in a two-dimensional array is accessed through a row and column index.`, aa:`مصفوفة كل عنصر فيها مصفوفة أحادية، والعنصر يُوصل له بفهرس صف وفهرس عمود.`, b:2, p:3}]},
{n:12, t:`Lengths of Two-dimensional Arrays (example)`, ta:`مثال الأطوال`, i:3, img:1,
p:[[`For example, suppose x = new int[3][4], x[0], x[1], and x[2] are one-dimensional arrays and each contains four elements, as shown in the figure.`,`مثلًا x = new int[3][4]: كل من x[0] و x[1] و x[2] مصفوفة أحادية فيها أربعة عناصر.`],
[`x.length is 3, and x[0].length, x[1].length, and x[2].length are 4.`,`x.length = **3**، و x[0].length و x[1].length و x[2].length = **4**.`]],
q:[{k:'code', q:`int[][] x = new int[3][4]; What is x.length and x[0].length?`, a:`x.length is 3, and x[0].length, x[1].length, and x[2].length are 4.`, b:1, p:3}]},
{n:13, t:`Ragged Arrays`, ta:`المصفوفة غير المنتظمة (ragged)`, i:3, img:1,
p:[[`Each row in a two-dimensional array is itself an array.`,`كل صف في المصفوفة ثنائية البعد هو بنفسه مصفوفة.`],
[`Thus, the rows can have different lengths.`,`لذلك الصفوف يمكن أن تكون بأطوال **مختلفة**.`],
[`An array of this kind is known as a ragged array.`,`مصفوفة من هذا النوع تسمى **ragged array**.`],
[`Here is an example of creating a ragged array:`,`هذا مثال على إنشاء ragged array:`],
[`$int[][] triangleArray = {
  {1, 2, 3, 4, 5},
  {2, 3, 4, 5},
  {3, 4, 5},
  {4, 5},
  {5}
};`,`كل صف أقصر من الذي قبله.`]],
q:[{k:'def', q:`What is a ragged array?`, a:`Each row in a two-dimensional array is itself an array. Thus, the rows can have different lengths. An array of this kind is known as a ragged array.`, aa:`مصفوفة ثنائية صفوفها بأطوال مختلفة.`, b:1, p:3}],
tr:[`صفوف المصفوفة الثنائية **ليس لازم** تكون بنفس الطول (ragged array).`]},
{n:14, t:`Ragged Arrays, cont.`, ta:`أطوال صفوف triangleArray`, i:2,
p:[[`As you can see, triangleArray[0].length is 5, triangleArray[1].length is 4, triangleArray[2].length is 3, triangleArray[3].length is 2, and triangleArray[4].length is 1.`,`triangleArray[0].length = 5، و [1] = 4، و [2] = 3، و [3] = 2، و [4] = 1.`]],
q:[{k:'code', q:`For the ragged array triangleArray = {{1, 2, 3, 4, 5}, {2, 3, 4, 5}, {3, 4, 5}, {4, 5}, {5}}; what are triangleArray.length and triangleArray[1].length?`, a:`- triangleArray.length is 5 (five rows)\n- triangleArray[1].length is 4\n(triangleArray[0].length is 5, [2] is 3, [3] is 2, [4] is 1)`, aa:`أطوال الصفوف من السلايد. triangleArray.length = 5 لأن فيها خمسة صفوف.`, p:2}]},
{n:15, t:`Ragged Arrays, cont. (creating with sizes)`, ta:`إنشاء ragged array بالأحجام`, i:2,
p:[[`If you don’t know the values in a ragged array in advance, but do know the sizes—say, the same as before—you can create a ragged array using the following syntax:`,`إذا لا تعرف القيم مسبقًا لكن تعرف الأحجام، تقدر تنشئ ragged array بهذه الصيغة:`],
[`$int[][] triangleArray = new int[5][ ];
triangleArray[0] = new int[5];
triangleArray[1] = new int[4];
triangleArray[2] = new int[3];
triangleArray[3] = new int[2];
triangleArray[4] = new int[1];`,`عدد الصفوف يُعطى أولًا، وطول كل صف بعدها.`],
[`You can now assign values to the array. For example, triangleArray[0][3] = 50; triangleArray[4][0] = 45;`,`الآن تقدر تسند قيمًا. مثلًا: triangleArray[0][3] = 50; و triangleArray[4][0] = 45;`]],
tr:[`new int[5][ ] صحيحة (عدد الصفوف فقط). أما new int[ ][5] فخطأ؛ **عدد الصفوف** لازم يُكتب.`]},
{n:16, t:`Multidimensional Array Illustration`, ta:`مثال كامل: إدخال وطباعة`, i:2, img:1,
p:[[`$int row, col, i, j;
int arr[][] = new int[10][10];
Scanner scan = new Scanner(System.in);
System.out.print("Enter Number of Row for Array (max 10) : ");
row = scan.nextInt();
System.out.print("Enter Number of Column for Array (max 10) : ");
col = scan.nextInt();
System.out.print("Enter " + (row*col) + " Array Elements : ");
for (i=0; i<row; i++) {
  for (j=0; j<col; j++) {
    arr[i][j] = scan.nextInt();
  }
}
System.out.print("The Array is :\n");
for (i=0; i<row; i++) {
  for (j=0; j<col; j++) {
    System.out.print(arr[i][j]+ "  ");
  }
  System.out.println();
}`,`برنامج يقرأ عدد الصفوف والأعمدة، ثم العناصر، ثم يطبعها على شكل جدول.`]],
q:[{k:'code', q:`In the ArrayTest program, the user enters 4 rows, 3 columns, then the numbers 1 to 12. What is printed after "The Array is :"?`, a:`1  2  3\n4  5  6\n7  8  9\n10  11  12`, b:1, p:2, w:`الناتج مكتوب في السلايد نفسه`}],
tr:[`System.out.println() بعد الحلقة الداخلية هي التي تنقل لسطر جديد بعد كل **صف**.`]},
{n:17, t:`Processing Two-Dimensional Arrays`, ta:`معالجة المصفوفات ثنائية البعد`, i:2,
p:[[`See the examples in the text.`,`شوف الأمثلة في الكتاب:`],
[`- 1. Initializing arrays with input values.`,`- 1. تهيئة المصفوفة بقيم من المستخدم.`],
[`- 2. Initializing arrays with random values.`,`- 2. تهيئة المصفوفة بقيم عشوائية.`],
[`- 3. Printing arrays.`,`- 3. طباعة المصفوفة.`],
[`- 4. Summing all elements`,`- 4. جمع كل العناصر.`],
[`- 5. Summing elements by column.`,`- 5. جمع العناصر لكل عمود.`],
[`- 6. Which row has the largest sum?`,`- 6. أي صف له أكبر مجموع؟`],
[`- 7. Random shuffling`,`- 7. الخلط العشوائي.`]],
q:[{k:'list', q:`List some examples of processing two-dimensional arrays.`, a:`1. Initializing arrays with input values\n2. Initializing arrays with random values\n3. Printing arrays\n4. Summing all elements\n5. Summing elements by column\n6. Which row has the largest sum\n7. Random shuffling`, b:1, p:2}]},
{n:18, t:`Initializing arrays with input values`, ta:`تهيئة بقيم من المستخدم`, i:2,
p:[[`The following loop initializes the array with user input values:`,`الحلقة التالية تهيئ المصفوفة بقيم يدخلها المستخدم:`],
[`$java.util.Scanner input = new Scanner(System.in);
System.out.println("Enter " + matrix.length + " rows and " +
    matrix[0].length + " columns: ");
for (int row = 0; row < matrix.length; row++) {
    for (int column = 0; column < matrix[row].length; column++) {
        matrix[row][column] = input.nextInt();
    }
}`,`حلقة خارجية للصفوف وحلقة داخلية للأعمدة.`]]},
{n:19, t:`Initializing arrays with random values`, ta:`تهيئة بقيم عشوائية`, i:2,
p:[[`The following loop initializes the array with random values between 0 and 99:`,`الحلقة التالية تهيئ المصفوفة بقيم عشوائية بين 0 و 99:`],
[`$for (int row = 0; row < matrix.length; row++) {
    for (int column = 0; column < matrix[row].length; column++) {
       matrix[row][column] = (int)(Math.random() * 100);
    }
}`,``]],
tr:[`(int)(Math.random() * 100) تعطي عددًا صحيحًا من **0 إلى 99** (لا تصل 100).`]},
{n:20, t:`Printing arrays`, ta:`طباعة المصفوفة الثنائية`, i:3,
p:[[`To print a two-dimensional array, you have to print each element in the array using a loop like the following:`,`لطباعة مصفوفة ثنائية لازم تطبع كل عنصر بحلقة مثل:`],
[`$for (int row = 0; row < matrix.length; row++) {
    for (int column = 0; column < matrix[row].length; column++) {
        System.out.print(matrix[row][column] + " ");
    }
    System.out.println();
}`,`بعد كل صف ننزل سطرًا جديدًا.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to print a two-dimensional array (matrix) row by row.`, code:`• For each row in the matrix
      Print each element in the row followed by a space
      Move to a new line`, aa:`مبنية على كود السلايد.`, p:2},
{k:'algo', q:`Write an algorithm to print a two-dimensional array matrix row by row.`, code:`Step 1: row ← 0
Step 2: while (row < matrix.length) do
            column ← 0
            while (column < matrix[row].length) do
                Print matrix[row][column], " "
                column ← column + 1
            endwhile
            Print new line
            row ← row + 1
        endwhile`, aa:`كود السلايد بنمط الدكتور.`, p:2}]},
{n:21, t:`Summing all elements`, ta:`جمع كل العناصر`, i:3,
p:[[`Use a variable named total to store the sum. Initially total is 0. Add each element in the array to total using a loop like this:`,`استخدم متغيرًا اسمه total لتخزين المجموع. يبدأ total بـ 0. أضف كل عنصر إلى total بحلقة هكذا:`],
[`$int total = 0;
for (int row = 0; row < matrix.length; row++) {
    for (int column = 0; column < matrix[row].length; column++) {
        total += matrix[row][column];
    }
}`,``]],
q:[
{k:'pseudo', q:`Write a pseudocode to find the sum of all elements in a two-dimensional array.`, code:`• Set total to 0
• For each row in the matrix
      For each column in the row
            Add the element to total
• Print total`, aa:`مبنية على شرح السلايد.`, p:3},
{k:'algo', q:`Write an algorithm to find the sum of all elements in a two-dimensional array matrix.`, code:`Step 1: total ← 0
Step 2: row ← 0
Step 3: while (row < matrix.length) do
            column ← 0
            while (column < matrix[row].length) do
                total ← total + matrix[row][column]
                column ← column + 1
            endwhile
            row ← row + 1
        endwhile
Step 4: Print total`, aa:`كود السلايد بنمط الدكتور.`, p:3}]},
{n:22, t:`Summing elements by column`, ta:`مجموع كل عمود`, i:3,
p:[[`For each column, use a variable named total to store its sum. Add each element in the column to total using a loop like this:`,`لكل عمود، استخدم متغيرًا اسمه total لمجموعه. أضف كل عنصر في العمود إلى total بحلقة هكذا:`],
[`$for (int column = 0; column < matrix[0].length; column++) {
    int total = 0;
    for (int row = 0; row < matrix.length; row++)
       total += matrix[row][column];
    System.out.println("Sum for column " + column + " is " + total);
}`,`هنا الحلقة الخارجية للأعمدة، والداخلية للصفوف. total يرجع 0 مع كل عمود.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to find the sum of each column in a two-dimensional array.`, code:`• For each column in the matrix
      Set total to 0
      For each row, add the element in this column to total
      Print "Sum for column" column "is" total`, aa:`مبنية على شرح السلايد.`, p:3},
{k:'algo', q:`Write an algorithm to find the sum of each column in a two-dimensional array matrix.`, code:`Step 1: column ← 0
Step 2: while (column < matrix[0].length) do
            total ← 0
            row ← 0
            while (row < matrix.length) do
                total ← total + matrix[row][column]
                row ← row + 1
            endwhile
            Print "Sum for column ", column, " is ", total
            column ← column + 1
        endwhile`, aa:`كود السلايد بنمط الدكتور.`, p:3}],
tr:[`في مجموع الأعمدة: الحلقة **الخارجية للأعمدة** (matrix[0].length) والداخلية للصفوف (matrix.length).`,`total يُصفّر **داخل** الحلقة الخارجية (لكل عمود من جديد).`]},
{n:23, t:`Which row has the largest sum?`, ta:`أي صف له أكبر مجموع؟`, i:3,
p:[[`Use variables maxRow and indexOfMaxRow to track the largest sum and index of the row. For each row, compute its sum and update maxRow and indexOfMaxRow if the new sum is greater.`,`استخدم maxRow و indexOfMaxRow لتتبع أكبر مجموع وفهرس صفه. لكل صف احسب مجموعه، وحدّث الاثنين إذا كان المجموع الجديد أكبر.`]],
q:[{k:'pseudo', q:`Write a pseudocode to find the row that has the largest sum in a two-dimensional array.`, code:`• Set maxRow to the sum of the first row and indexOfMaxRow to 0
• For each of the remaining rows
      Compute the sum of the row
      if the sum is greater than maxRow, set maxRow to the sum and indexOfMaxRow to the row index
• Print indexOfMaxRow and maxRow`, aa:`مبنية على شرح السلايد وكود سلايد 24.`, p:3}]},
{n:24, t:`Which row has the largest sum? (code)`, ta:`الكود`, i:3,
p:[[`$int maxRow = 0;
int indexOfMaxRow = 0;
// Get sum of the first row in maxRow
for (int column = 0; column < matrix[0].length; column++) {
   maxRow += matrix[0][column];
}
for (int row = 1; row < matrix.length; row++) {
    int totalOfThisRow = 0;
    for (int column = 0; column < matrix[row].length; column++)
        totalOfThisRow += matrix[row][column];
    if (totalOfThisRow > maxRow) {
      maxRow = totalOfThisRow;
      indexOfMaxRow = row;
    }
}
System.out.println("Row " + indexOfMaxRow + " has the maximum sum of " + maxRow);`,`أولًا مجموع الصف 0 في maxRow، ثم نقارن باقي الصفوف من الصف 1.`]],
q:[{k:'algo', q:`Write an algorithm to find the row that has the largest sum in a two-dimensional array matrix.`, code:`Step 1: maxRow ← 0
Step 2: indexOfMaxRow ← 0
Step 3: column ← 0
Step 4: while (column < matrix[0].length) do
            maxRow ← maxRow + matrix[0][column]
            column ← column + 1
        endwhile
Step 5: row ← 1
Step 6: while (row < matrix.length) do
            totalOfThisRow ← 0
            column ← 0
            while (column < matrix[row].length) do
                totalOfThisRow ← totalOfThisRow + matrix[row][column]
                column ← column + 1
            endwhile
            if (totalOfThisRow > maxRow) then
                maxRow ← totalOfThisRow
                indexOfMaxRow ← row
            endif
            row ← row + 1
        endwhile
Step 7: Print "Row ", indexOfMaxRow, " has the maximum sum of ", maxRow`, aa:`كود السلايد بنمط الدكتور.`, p:3}]},
{n:25, t:`Random shuffling`, ta:`الخلط العشوائي`, i:2,
p:[[`Shuffling the elements in a one-dimensional array was introduced in Section 7.2.6. How do you shuffle all the elements in a two-dimensional array?`,`خلط عناصر المصفوفة الأحادية شُرح في الشابتر 7. فكيف تخلط كل عناصر مصفوفة ثنائية؟`],
[`To accomplish this, for each element matrix[i][j], randomly generate indices i1 and j1 and swap matrix[i][j] with matrix[i1][j1], as follows:`,`لكل عنصر matrix[i][j]، ولّد فهرسين عشوائيين i1 و j1 وبدّل matrix[i][j] مع matrix[i1][j1]:`],
[`$for (int i = 0; i < matrix.length; i++) {
  for (int j = 0; j < matrix[i].length; j++) {
    int i1 = (int)(Math.random() * matrix.length);
    int j1 = (int)(Math.random() * matrix[i].length);
    // Swap matrix[i][j] with matrix[i1][j1]
    int temp = matrix[i][j];
    matrix[i][j] = matrix[i1][j1];
    matrix[i1][j1] = temp;
  }
}`,`التبديل بمتغير مؤقت temp مثل الأحادية.`]]},
{n:26, t:`Passing Two-Dimensional Arrays to Methods`, ta:`تمرير المصفوفة الثنائية للدوال`, i:3,
p:[[`When passing a two-dimensional array to a method, the reference of the array is passed to the method.`,`عند تمرير مصفوفة ثنائية لدالة، يُمرر **مرجع** المصفوفة.`],
[`You can pass a two-dimensional array to a method just as you pass a one-dimensional array.`,`تمررها بنفس طريقة تمرير المصفوفة الأحادية.`],
[`You can also return an array from a method.`,`وتقدر أيضًا ترجع مصفوفة من دالة.`],
[`Listing PassTwoDimensionalArray.java gives an example with two methods.`,`المثال PassTwoDimensionalArray فيه دالتان.`],
[`The first method, getArray(), returns a two-dimensional array, and the second method, sum(int[][] m), returns the sum of all the elements in a matrix.`,`الأولى getArray() ترجع مصفوفة ثنائية، والثانية sum(int[][] m) ترجع مجموع كل عناصر المصفوفة.`]],
x:`عنوان السلايد مكتوب «Tow-Dimensional» وهي غلطة طباعية؛ الصحيح Two-Dimensional.`,
tr:[`تمرير المصفوفة الثنائية يمرر **المرجع**، فأي تغيير داخل الدالة يغيّر المصفوفة الأصلية (مثل الأحادية).`]},
{n:27, t:`Passing Two-Dimensional Arrays to Methods (run)`, ta:`تشغيل المثال`, i:0, skip:`زر تشغيل PassTwoDimensionalArray.`},
{n:28, t:`Problem: Grading Multiple-Choice Test`, ta:`مسألة: تصحيح اختبار اختيارات`, i:3,
p:[[`The problem is to write a program that will grade multiple-choice tests.`,`المسألة: برنامج يصحح اختبارات الاختيار من متعدد.`],
[`Assume there are eight students and ten questions, and the answers are stored in a two-dimensional array.`,`افترض 8 طلاب و 10 أسئلة، والإجابات مخزنة في مصفوفة ثنائية.`],
[`Each row records a student’s answers to the questions, as shown in the following array.`,`كل **صف** يسجل إجابات طالب واحد على الأسئلة.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to grade a multiple-choice test (answers of 8 students to 10 questions are stored in a two-dimensional array, and the key is stored in a one-dimensional array).`, code:`• Store the students' answers in a two-dimensional array (one row for each student)
• Store the key to the questions in a one-dimensional array
• For each student
      Set correctCount to 0
      For each question, if the student's answer equals the key, add 1 to correctCount
      Print the student's correctCount`, aa:`المسألة من السلايد. الحل مبني على برنامج GradeExam في كتاب Liang لأن السلايد فيه المسألة فقط.`, p:3},
{k:'algo', q:`Write an algorithm to grade a multiple-choice test.`, code:`Step 1: Input answers (8 × 10 two-dimensional array), keys (array of 10)
Step 2: i ← 0
Step 3: while (i < answers.length) do
            correctCount ← 0
            j ← 0
            while (j < answers[i].length) do
                if (answers[i][j] = keys[j]) then
                    correctCount ← correctCount + 1
                endif
                j ← j + 1
            endwhile
            Print "Student ", i, "'s correct count is ", correctCount
            i ← i + 1
        endwhile`, aa:`مبنية على برنامج GradeExam في الكتاب، بنمط الدكتور.`, p:3}]},
{n:29, t:`Problem: Grading Multiple-Choice Test (data)`, ta:`إجابات الطلاب والمفتاح`, i:2, img:1,
p:[[`# Students’ answers (rows = students 0–7, columns = questions 0–9). Key to the Questions: D B D C C D A E A D`,`# إجابات الطلاب (الصفوف = الطلاب 0–7، الأعمدة = الأسئلة 0–9). مفتاح الإجابات: D B D C C D A E A D`]],
x:`لو صحّحنا بالرسم نفسه: الطالب 0 = 7 صح، 1 = 6، 2 = 5، 3 = 4، 4 = 8، 5 = 7، 6 = 7، 7 = 7.<br>مثال الطالب 0: A B A C C D E E A D مقابل D B D C C D A E A D ← الصح في الأسئلة 1، 3، 4، 5، 7، 8، 9 = <b>7</b>.<br>زر التشغيل في السلايد مكتوب عليه PassTwoDimensionalArray، والبرنامج المقصود GradeExam.`,
q:[{k:'code', q:`Using the key D B D C C D A E A D, how many correct answers does Student 0 (A B A C C D E E A D) have?`, a:`7 correct answers (questions 1, 3, 4, 5, 7, 8 and 9).`, aa:`محسوبة من بيانات السلايد.`, p:2}]}
]});

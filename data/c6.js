DB.ch({
id:'c6', no:6, tab:'ش6', short:'الدوال 1', pdf:'7-Chapter 6 Methods-1.pdf',
t:'Methods (Part 1)', ta:'الدوال (الجزء 1)',
intro:`ما هي الدالة (method)، أجزاؤها (modifier، نوع القيمة المرجعة، الاسم، المعاملات، الجسم)، الفرق بين المعاملات الشكلية والفعلية، توقيع الدالة، void، طريقتا الاستدعاء، و call stack. للـ Algorithm: مجموع الأعداد من رقم إلى رقم، وأكبر رقمين بدالة max.`,
slides:[
{n:1, t:`Chapter 6.1 Methods`, ta:`الشابتر 6.1: الدوال`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Introduction`, ta:`مقدمة`, i:2,
p:[[`Suppose that you need to find the sum of integers from 1 to 10, from 20 to 37, and from 35 to 49, respectively. You may write the code as follows:`,`افترض أنك تحتاج إيجاد مجموع الأعداد الصحيحة من 1 إلى 10، ومن 20 إلى 37، ومن 35 إلى 49. قد تكتب الكود هكذا:`],
[`$int sum = 0;
for (int i = 1; i <= 10; i++)
  sum += i;
System.out.println("Sum from 1 to 10 is " + sum);

sum = 0;
for (int i = 20; i <= 37; i++)
  sum += i;
System.out.println("Sum from 20 to 37 is " + sum);

sum = 0;
for (int i = 35; i <= 49; i++)
  sum += i;
System.out.println("Sum from 35 to 49 is " + sum);`,`نفس الحلقة مكررة ثلاث مرات، تختلف فقط البداية والنهاية.`],
[`We can observe that computing these sums from 1 to 10, from 20 to 37, and from 35 to 49 are very similar except that the starting and ending integers are different.`,`نلاحظ أن حساب هذه المجاميع متشابه جدًا، إلا أن عدد البداية والنهاية مختلفان.`]]},
{n:3, t:`Introduction (define and reuse)`, ta:`مقدمة (عرّف مرة وأعد الاستخدام)`, i:3,
p:[[`Wouldn’t it be nice if we could write the common code once and reuse it? We can do so by defining a method and invoking it. The preceding code can be simplified as follows:`,`أليس جميلًا أن نكتب الكود المشترك مرة واحدة ونعيد استخدامه؟ نستطيع ذلك بتعريف دالة واستدعائها. الكود السابق يُبسّط هكذا:`],
[`$public static int sum(int i1, int i2) {
  int result = 0;
  for (int i = i1; i <= i2; i++)
    result += i;
  return result;
}

public static void main(String[] args) {
  System.out.println("Sum from 1 to 10 is " + sum(1, 10));
  System.out.println("Sum from 20 to 37 is " + sum(20, 37));
  System.out.println("Sum from 35 to 49 is " + sum(35, 49));
}`,`دالة sum تجمع من i1 إلى i2، وتُستدعى ثلاث مرات بقيم مختلفة.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to find the sum of integers from i1 to i2.`, code:`• Input two integers i1 and i2
• Set result to 0
• for each integer i from i1 to i2
      Add i to result
• Print result`, p:3, w:`مسألة الشابتر نفسها`},
{k:'algo', q:`Write an algorithm to find the sum of integers from i1 to i2.`, code:`Step 1: Input i1, i2
Step 2: result ← 0
Step 3: i ← i1
Step 4: while (i <= i2) do
            result ← result + i
            i ← i + 1
        endwhile
Step 5: Print result`, p:3}
]},
{n:4, t:`Introduction (explained)`, ta:`مقدمة (الشرح)`, i:2,
p:[[`Lines 1–7 define the method named sum with two parameters i1 and i2.`,`الأسطر 1 إلى 7 تعرّف الدالة sum بمعاملين i1 و i2.`],
[`The statements in the main method invoke sum(1, 10) to compute the sum from 1 to 10, sum(20, 37) to compute the sum from 20 to 37, and sum(35, 49) to compute the sum from 35 to 49.`,`جمل الدالة main تستدعي sum(1, 10) لحساب المجموع من 1 إلى 10، و sum(20, 37) من 20 إلى 37، و sum(35, 49) من 35 إلى 49.`]]},
{n:5, t:`Solution (MethodDemo)`, ta:`الحل`, i:0, skip:`نفس كود السلايد 3 مع زر تشغيل.`},
{n:6, t:`Defining Methods`, ta:`تعريف الدوال`, i:3, img:1,
p:[[`A method is a collection of statements that are grouped together to perform an operation.`,`الدالة مجموعة من الجمل مجمّعة معًا لتنفيذ عملية.`],
[`Using a method, you can write the code once for performing the function in a program and reuse it in many other programs.`,`باستخدام الدالة، تكتب الكود مرة واحدة لأداء وظيفة في برنامج، وتعيد استخدامه في برامج أخرى كثيرة.`],
[`$public static int max(int num1, int num2) {   // method header
  int result;                                   // method body
  if (num1 > num2)
    result = num1;
  else
    result = num2;
  return result;                                // return value
}

int z = max(x, y);   // invoke a method; x and y are actual parameters (arguments)`,`public static = modifier، int = نوع القيمة المرجعة، max = اسم الدالة، (int num1, int num2) = المعاملات الشكلية.`]],
q:[{k:'def', q:`Define a method.`, a:`A method is a collection of statements that are grouped together to perform an operation.`, aa:`مجموعة جمل مجمّعة معًا لتنفيذ عملية.`, b:1, p:3}]},
{n:7, t:`Defining Methods (header)`, ta:`رأس الدالة`, i:3, img:1,
p:[[`The method header specifies the modifiers, return value type, method name, and parameters of the method.`,`رأس الدالة يحدد المعدِّلات (modifiers)، ونوع القيمة المرجعة، واسم الدالة، ومعاملاتها.`]],
q:[{k:'list', q:`What does the method header specify?`, a:`The method header specifies the modifiers, return value type, method name, and parameters of the method.`, aa:`أربعة: modifiers، نوع القيمة المرجعة، الاسم، المعاملات.`, b:1, p:3}]},
{n:8, t:`Defining Methods (parts)`, ta:`أجزاء الدالة`, i:3, img:1,
p:[[`**modifier** − It defines the access type of the method and it is optional to use.`,`**المعدِّل (modifier)** − يحدد نوع الوصول للدالة، واستخدامه اختياري.`],
[`**returnType** − Method may return a value.`,`**نوع القيمة المرجعة** − الدالة قد تُرجع قيمة.`],
[`**nameOfMethod** − This is the method name. The method signature consists of the method name and the parameter list.`,`**اسم الدالة** − هذا اسم الدالة. توقيع الدالة يتكون من اسمها وقائمة معاملاتها.`]],
q:[{k:'list', q:`List the parts of a method definition and explain each.`, a:`- **Modifier:** defines the access type of the method; it is optional.\n- **Return value type:** the data type of the value the method returns (void if it returns no value).\n- **Method name:** the name of the method.\n- **Parameter list (formal parameters):** the type, order, and number of the parameters.\n- **Method body:** defines what the method does with the statements.`, aa:`خمسة أجزاء، ومثالها في رأس max: public static / int / max / (int num1, int num2) / { … }.`, b:2, p:3, w:`السلايدات 6 إلى 15 كلها تشرح أجزاء رسم max`}],
tr:[`الـ modifier <b>اختياري</b>.`]},
{n:9, t:`Actual Parameters`, ta:`المعاملات الفعلية`, i:3, img:1,
p:[[`A parameter is like a placeholder: when a method is invoked, you pass a value to the parameter. This value is referred to as an actual parameter or argument.`,`المعامل مثل مكان محجوز: عند استدعاء الدالة تمرر قيمة للمعامل. هذه القيمة تسمى المعامل الفعلي أو الوسيط (argument).`]],
q:[{k:'def', q:`What is an actual parameter (argument)?`, a:`When a method is invoked, you pass a value to the parameter. This value is referred to as an actual parameter or argument.`, aa:`القيمة التي تُمرر للدالة عند استدعائها.`, b:1, p:3}]},
{n:10, t:`Formal Parameters`, ta:`المعاملات الشكلية`, i:3, img:1,
p:[[`The variables defined in the method header are known as formal parameters.`,`المتغيرات المعرّفة في رأس الدالة تسمى المعاملات الشكلية.`],
[`The parameter list refers to the method’s type, order, and number of the parameters.`,`قائمة المعاملات تعني نوع معاملات الدالة وترتيبها وعددها.`]],
q:[
{k:'def', q:`What are formal parameters?`, a:`The variables defined in the method header are known as formal parameters.`, b:1, p:3},
{k:'diff', q:`What is the difference between formal parameters and actual parameters?`, tb:[[`Formal parameters`,`Actual parameters (arguments)`],[`The variables defined in the method header.`,`The values passed to the parameters when the method is invoked.`],[`e.g. num1 and num2 in max(int num1, int num2)`,`e.g. x and y in max(x, y)`]], aa:`الشكلية في تعريف الدالة؛ الفعلية في الاستدعاء.`, b:2, p:3, w:`الرسم يضع الاثنين متقابلين`}
],
tr:[`قائمة المعاملات = <b>النوع والترتيب والعدد</b>.`]},
{n:11, t:`Method Signature`, ta:`توقيع الدالة`, i:3, img:1,
p:[[`The method name and the parameter list together constitute the method signature.`,`اسم الدالة وقائمة معاملاتها معًا يكوّنان توقيع الدالة.`]],
q:[{k:'def', q:`What is the method signature?`, a:`The method name and the parameter list together constitute the method signature.`, aa:`الاسم + قائمة المعاملات.`, b:1, p:3}],
tr:[`نوع القيمة المرجعة <b>ليس</b> جزءًا من التوقيع.`]},
{n:12, t:`Defining Methods (body)`, ta:`جسم الدالة`, i:2, img:1,
p:[[`method body − The method body defines what the method does with the statements.`,`جسم الدالة − يحدد ماذا تفعل الدالة بالجمل.`]]},
{n:13, t:`Return Value Type`, ta:`نوع القيمة المرجعة`, i:3, img:1,
p:[[`A method may return a value. The returnValueType is the data type of the value the method returns.`,`الدالة قد تُرجع قيمة. returnValueType هو نوع بيانات القيمة التي تُرجعها الدالة.`],
[`If the method does not return a value, the returnValueType is the keyword void. For example, the returnValueType in the main method is void.`,`إذا كانت الدالة لا تُرجع قيمة، فنوعها هو الكلمة void. مثلًا نوع القيمة المرجعة للدالة main هو void.`]],
q:[{k:'def', q:`What is the return value type? When is it void?`, a:`The returnValueType is the data type of the value the method returns. If the method does not return a value, the returnValueType is the keyword void (for example, the main method).`, b:1, p:3}],
tr:[`<b>void</b> = الدالة لا تُرجع قيمة. main نوعها void.`]},
{n:14, t:`Return Value Type (method body of max)`, ta:`جسم دالة max`, i:1, img:1,
p:[[`The method body contains a collection of statements that implement the method.`,`جسم الدالة يحتوي مجموعة جمل تنفّذ الدالة.`],
[`The method body of the max method uses an if statement to determine which number is larger and return the value of that number.`,`جسم الدالة max يستخدم جملة if لتحديد الرقم الأكبر وإرجاع قيمته.`]]},
{n:15, t:`Return Value Type (return statement)`, ta:`جملة return`, i:3, img:1,
p:[[`In order for a value-returning method to return a result, a return statement using the keyword return is required.`,`لكي تُرجع الدالة نتيجة، يجب وجود جملة return باستخدام الكلمة return.`],
[`The method terminates when a return statement is executed.`,`الدالة تنتهي عندما تُنفذ جملة return.`]],
tr:[`الدالة <b>تنتهي</b> فور تنفيذ return.`]},
{n:16, t:`Calling Methods`, ta:`استدعاء الدوال`, i:3,
p:[[`To execute the method, you have to call or invoke it. There are two ways to call a method, depending on whether the method returns a value or not.`,`لتنفيذ الدالة يجب أن تستدعيها. هناك طريقتان لاستدعاء الدالة، حسب هل تُرجع قيمة أم لا.`],
[`If a method returns a value, a call to the method is usually treated as a value. For example, int larger = max(3, 4); calls max(3, 4) and assigns the result of the method to the variable larger.`,`إذا كانت الدالة تُرجع قيمة، يُعامل استدعاؤها كقيمة. مثلًا int larger = max(3, 4); تستدعي max(3, 4) وتسند النتيجة إلى المتغير larger.`],
[`Another example of a call that is treated as a value is System.out.println(max(3, 4)); which prints the return value of the method call max(3, 4).`,`مثال آخر: System.out.println(max(3, 4)); تطبع القيمة التي أرجعتها max(3, 4).`],
[`If a method returns void, a call to the method must be a statement. For example, the method println returns void. The following call is a statement: System.out.println("Welcome to Java!");`,`إذا كانت الدالة void، يجب أن يكون استدعاؤها جملة مستقلة. مثلًا println ترجع void، فهذا الاستدعاء جملة: System.out.println("Welcome to Java!");`]],
q:[{k:'list', q:`What are the two ways to call a method?`, a:`- If the method returns a value, a call to the method is usually treated as a value, e.g. int larger = max(3, 4); or System.out.println(max(3, 4));\n- If the method returns void, a call to the method must be a statement, e.g. System.out.println("Welcome to Java!");`, b:1, p:3}]},
{n:17, t:`Calling Methods (TestMax)`, ta:`استدعاء الدوال (TestMax)`, i:2,
p:[[`Testing the max method: This program demonstrates calling a method max to return the largest of the int values.`,`اختبار الدالة max: البرنامج يوضّح استدعاء max لإرجاع الأكبر من قيم int.`],
[`$public class TestMax {
  public static void main(String[] args) {
    int i = 5;
    int j = 2;
    int k = max(i, j);
    System.out.println("The maximum between " + i + " and " + j + " is " + k);
  }

  public static int max(int num1, int num2) {
    int result;
    if (num1 > num2)
      result = num1;
    else
      result = num2;
    return result;
  }
}`,`main تمرر 5 و 2 إلى max، فترجع 5 وتُخزن في k.`]],
q:[{k:'code', q:`What is the output of TestMax?`, a:`The maximum between 5 and 2 is 5`, b:1, p:2}]},
{n:18, t:`Calling Methods, cont. (main)`, ta:`استدعاء الدوال (main)`, i:2, img:1,
p:[[`This program contains the main method and the max method. The main method is just like any other method except that it is invoked by the JVM to start the program.`,`هذا البرنامج فيه الدالة main والدالة max. الدالة main مثل أي دالة أخرى، إلا أن الـ JVM هي التي تستدعيها لبدء البرنامج.`]],
tr:[`main يستدعيها <b>الـ JVM</b>.`]},
{n:19, t:`Calling Methods, cont. (main header)`, ta:`رأس الدالة main`, i:2, img:1,
p:[[`The main method’s header is always the same. Like the one in this example, it includes the modifiers public and static, return value type void, method name main, and a parameter of the String[] type. String[] indicates that the parameter is an array of String.`,`رأس الدالة main دائمًا نفسه: يحتوي المعدِّلين public و static، ونوع القيمة void، والاسم main، ومعاملًا من نوع String[]. و String[] تعني أن المعامل مصفوفة من String.`]]},
{n:20, t:`Calling Methods, cont.`, ta:`استدعاء الدوال (تكملة)`, i:1, img:1,
p:[[`The statements in main may invoke other methods that are defined in the class that contains the main method or in other classes. In this example, the main method invokes max(i, j), which is defined in the same class with the main method.`,`جمل main قد تستدعي دوالًا معرّفة في نفس الكلاس أو في كلاسات أخرى. هنا main تستدعي max(i, j) المعرّفة في نفس الكلاس.`]]},
{n:21, t:`Calling Methods, cont. (flow of control)`, ta:`انتقال التحكم`, i:2, img:1,
p:[[`When the max method is invoked, variable i’s value 5 is passed to num1, and variable j’s value 2 is passed to num2 in the max method.`,`عند استدعاء max، قيمة i وهي 5 تُمرر إلى num1، وقيمة j وهي 2 تُمرر إلى num2.`],
[`The flow of control transfers to the max method, and the max method is executed. When the return statement in the max method is executed, the max method returns the control to its caller (in this case the caller is the main method).`,`ينتقل التحكم إلى max وتُنفذ. وعند تنفيذ return فيها، ترجع max التحكم إلى من استدعاها (هنا main).`]]},
{n:22, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`تتبع متحرك: i الآن 5.`},
{n:23, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`j الآن 2.`},
{n:24, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`استدعاء max(i, j).`},
{n:25, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`تمرير قيمة i إلى num1 وقيمة j إلى num2.`},
{n:26, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`تعريف المتغير result.`},
{n:27, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`(num1 > num2) صحيح لأن 5 > 2.`},
{n:28, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`result الآن 5.`},
{n:29, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`إرجاع result وهي 5.`},
{n:30, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`max(i, j) ترجع وتُسند القيمة إلى k.`},
{n:31, t:`Trace Method Invocation`, ta:`تتبع الاستدعاء`, i:1, img:1, skip:`تنفيذ جملة الطباعة.`},
{n:32, t:`Calling Methods, cont. (memory)`, ta:`الاستدعاء في الذاكرة`, i:1, img:1, skip:`رسم: main فيها i = 5 و j = 2 و k = 5، و max فيها num1 = 5 و num2 = 2 و result = 5. القيم تُمرر (نسخ) من main إلى max.`},
{n:33, t:`CAUTION (return statement)`, ta:`تنبيه (جملة return)`, i:3, img:1,
p:[[`A return statement is required for a value-returning method.`,`جملة return مطلوبة في الدالة التي ترجع قيمة.`],
[`The method shown below in (a) is logically correct, but it has a compilation error because the Java compiler thinks it possible that this method does not return any value.`,`الدالة في (أ) صحيحة منطقيًا، لكن فيها خطأ ترجمة لأن مترجم جافا يرى أنه من الممكن ألا ترجع أي قيمة.`],
[`$public static int sign(int n) {   // (a)
  if (n > 0)
    return 1;
  else if (n == 0)
    return 0;
  else if (n < 0)
    return -1;
}

public static int sign(int n) {   // (b) Should be
  if (n > 0)
    return 1;
  else if (n == 0)
    return 0;
  else
    return -1;
}`,`(أ) تنتهي بـ else if، فالمترجم يظن أن هناك مسارًا بلا return. (ب) تنتهي بـ else فكل المسارات فيها return.`],
[`To fix this problem, delete if (n < 0) in (a), so that the compiler will see a return statement to be reached regardless of how the if statement is evaluated.`,`لإصلاح المشكلة احذف if (n < 0) في (أ)، حتى يرى المترجم جملة return تُنفذ مهما كانت نتيجة if.`]],
tr:[`الدالة (أ) خطأ <b>ترجمة</b> (compilation error)، مع أنها صحيحة منطقيًا.`]},
{n:34, t:`Reuse Methods from Other Classes`, ta:`إعادة استخدام دوال من كلاسات أخرى`, i:2,
p:[[`NOTE: One of the benefits of methods is for reuse. The max method can be invoked from any class besides TestMax. If you create a new class Test, you can invoke the max method using ClassName.methodName (e.g., TestMax.max).`,`ملاحظة: من فوائد الدوال إعادة الاستخدام. الدالة max يمكن استدعاؤها من أي كلاس غير TestMax. إذا أنشأت كلاسًا جديدًا Test، تستدعي max بالصيغة ClassName.methodName (مثل TestMax.max).`]],
tr:[`الاستدعاء من كلاس آخر: <b>ClassName.methodName</b> مثل TestMax.max.`]},
{n:35, t:`Call Stacks`, ta:`مكدس الاستدعاءات`, i:3,
p:[[`Each time a method is invoked, the system creates an activation record (also called an activation frame) that stores parameters and variables for the method and places the activation record in an area of memory known as a call stack.`,`في كل مرة تُستدعى دالة، ينشئ النظام سجل تنشيط (activation record، ويسمى أيضًا activation frame) يخزن معاملات الدالة ومتغيراتها، ويضعه في منطقة من الذاكرة تسمى مكدس الاستدعاءات (call stack).`]],
q:[{k:'def', q:`What is an activation record?`, a:`Each time a method is invoked, the system creates an activation record (also called an activation frame) that stores parameters and variables for the method and places it in an area of memory known as a call stack.`, b:1, p:3}]},
{n:36, t:`Call Stacks (how it works)`, ta:`كيف يعمل المكدس`, i:3,
p:[[`A call stack is also known as an execution stack, runtime stack, or machine stack, and it is often shortened to just “the stack.”`,`مكدس الاستدعاءات يسمى أيضًا مكدس التنفيذ، أو مكدس وقت التشغيل، أو مكدس الآلة، ويُختصر غالبًا إلى «المكدس».`],
[`When a method calls another method, the caller’s activation record is kept intact, and a new activation record is created for the new method called.`,`عندما تستدعي دالة دالة أخرى، يبقى سجل الدالة المستدعية كما هو، ويُنشأ سجل جديد للدالة الجديدة.`],
[`When a method finishes its work and returns to its caller, its activation record is removed from the call stack.`,`عندما تنهي الدالة عملها وترجع، يُحذف سجلها من المكدس.`]],
q:[
{k:'def', q:`Define the call stack and give its other names.`, a:`A call stack is the area of memory where activation records are placed. It is also known as an execution stack, runtime stack, or machine stack, and it is often shortened to just "the stack."`, b:1, p:3},
{k:'explain', q:`What happens to activation records when a method calls another method and when it returns?`, a:`When a method calls another method, the caller’s activation record is kept intact, and a new activation record is created for the new method called. When a method finishes its work and returns to its caller, its activation record is removed from the call stack.`, b:1, p:2}
]},
{n:37, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`تتبع متحرك: main تُستدعى، i = 5.`},
{n:38, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`j = 2.`},
{n:39, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`تعريف k (مساحة main في المكدس).`},
{n:40, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`استدعاء max(i, j).`},
{n:41, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`سجل max فوق سجل main: num1 = 5 و num2 = 2.`},
{n:42, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`تعريف result.`},
{n:43, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`(num1 > num2) صحيح.`},
{n:44, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`result = 5.`},
{n:45, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`إرجاع result وإسنادها إلى k = 5.`},
{n:46, t:`Trace Call Stack`, ta:`تتبع المكدس`, i:1, img:1, skip:`سجل max حُذف من المكدس؛ تنفيذ جملة الطباعة في main.`},
{n:47, t:`void Method Example`, ta:`مثال دالة void`, i:2,
p:[[`This type of method does not return a value. The method performs some actions.`,`هذا النوع من الدوال لا يُرجع قيمة، بل ينفّذ أفعالًا.`]],
x:`في الكتاب: <b>TestVoidMethod</b> فيه دالة void اسمها printGrade تطبع التقدير مباشرة، و<b>TestReturnGradeMethod</b> فيه دالة getGrade ترجع التقدير كقيمة char. نفس العمل، والفرق: الأولى تطبع، والثانية ترجع.`,
q:[{k:'diff', q:`What is the difference between a void method and a value-returning method?`, tb:[[`void method`,`Value-returning method`],[`Does not return a value; it performs some actions.`,`Returns a value of its returnValueType using a return statement.`],[`A call to it must be a statement.`,`A call to it is usually treated as a value.`],[`e.g. System.out.println("Hi");`,`e.g. int larger = max(3, 4);`]], b:2, p:3}]}
]});

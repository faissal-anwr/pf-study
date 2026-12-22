DB.ch({
id:'c11', no:1.1, tab:'ش1.1', short:'الخوارزميات وجافا', pdf:'2-Chapter 1.1 Introduction to Computers, Programs, Algorithms and  Flowcharts and Java.pdf',
t:'Algorithms, Flowcharts and Java', ta:'الخوارزميات وخرائط التدفق وجافا',
intro:`أهم شابتر لأسئلة <b>Algorithm و Pseudocode</b>: هنا طريقة الدكتور في كتابتهما (الأمثلة 1 إلى 5). وفيه أيضًا خصائص جافا، رموز الـ Flowchart، أجزاء برنامج جافا، وأنواع الأخطاء الثلاثة.`,
slides:[
{n:1, t:`Chapter 1.1`, ta:`الشابتر 1.1`, i:0, skip:`صفحة الغلاف.`},

{n:2, t:`Characteristics of Java`, ta:`خصائص جافا`, i:3,
p:[
[`Java Is Simple`,`جافا بسيطة`],[`Java Is Object-Oriented`,`جافا كائنية التوجه`],[`Java Is Distributed`,`جافا موزّعة`],[`Java Is Interpreted`,`جافا مُفسَّرة`],[`Java Is Robust`,`جافا متينة (قوية)`],[`Java Is Secure`,`جافا آمنة`],[`Java Is Architecture-Neutral`,`جافا محايدة للمعمارية`],[`Java Is Portable`,`جافا قابلة للنقل`],[`Java's Performance`,`أداء جافا`],[`Java Is Multithreaded`,`جافا متعددة الخيوط`],[`Java Is Dynamic`,`جافا ديناميكية`]
],
x:`هذه القائمة هي محور السلايدات 3 إلى 13؛ كل سلايد يشرح خاصية واحدة.`,
q:[
{k:'list', q:`List the characteristics of Java.`, a:`- Java is simple\n- Java is object-oriented\n- Java is distributed\n- Java is interpreted\n- Java is robust\n- Java is secure\n- Java is architecture-neutral\n- Java is portable\n- Java's performance\n- Java is multithreaded\n- Java is dynamic`, aa:`إحدى عشرة خاصية. لو طُلب عدد أقل (مثل: اذكر 5) اكتب أول خمس.`, b:1, p:3, w:`قائمة تتكرر في 12 سلايد`}
]},

{n:3, t:`Java Is Simple`, ta:`جافا بسيطة`, i:2,
p:[[`Java is partially modeled on C++, but greatly simplified and improved. Some people refer to Java as "C++--" because it is like C++ but with more functionality and fewer negative aspects.`,`جافا مبنية جزئيًا على نموذج C++، لكنها مبسّطة ومحسّنة كثيرًا. بعض الناس يسمّونها «C++--» لأنها مثل C++ لكن بوظائف أكثر وسلبيات أقل.`]],
tr:[`جافا تُسمى «<b>C++--</b>» لأنها مثل C++ بوظائف <b>أكثر</b> وسلبيات <b>أقل</b>.`]},

{n:4, t:`Java Is Object-Oriented`, ta:`جافا كائنية التوجه`, i:2,
p:[
[`Java is inherently object-oriented. Although many object-oriented languages began strictly as procedural languages, Java was designed from the start to be object-oriented.`,`جافا كائنية التوجه في أصلها. مع أن لغات كائنية كثيرة بدأت كلغات إجرائية، جافا صُممت من البداية لتكون كائنية.`],
[`Object-oriented programming (OOP) is a popular programming approach that is replacing traditional procedural programming techniques.`,`البرمجة الكائنية (OOP) أسلوب برمجة شائع يحل محل تقنيات البرمجة الإجرائية التقليدية.`],
[`One of the central issues in software development is how to reuse code. Object-oriented programming provides great flexibility, modularity, clarity, and reusability through encapsulation, inheritance, and polymorphism.`,`من القضايا الأساسية في تطوير البرمجيات كيفية إعادة استخدام الكود. البرمجة الكائنية توفر مرونة كبيرة، وتقسيمًا لوحدات، ووضوحًا، وإعادة استخدام، عن طريق التغليف والوراثة وتعدد الأشكال.`]
],
q:[
{k:'list', q:`What does object-oriented programming provide, and through what?`, a:`OOP provides great flexibility, modularity, clarity, and reusability through encapsulation, inheritance, and polymorphism.`, aa:`يوفر: المرونة، التقسيم لوحدات، الوضوح، إعادة الاستخدام. عن طريق: التغليف، الوراثة، تعدد الأشكال.`, b:1, p:2}
],
tr:[`جافا صُممت <b>من البداية</b> لتكون كائنية، ولم تبدأ إجرائية.`,`الثلاثة: encapsulation (التغليف)، inheritance (الوراثة)، polymorphism (تعدد الأشكال).`]},

{n:5, t:`Java Is Distributed`, ta:`جافا موزّعة`, i:2,
p:[[`Distributed computing involves several computers working together on a network. Java is designed to make distributed computing easy.`,`الحوسبة الموزعة تعني عدة حواسيب تعمل معًا على شبكة. جافا مصممة لتسهّل الحوسبة الموزعة.`],
[`Since networking capability is inherently integrated into Java, writing network programs is like sending and receiving data to and from a file.`,`ولأن قدرات الشبكات مدمجة أصلًا في جافا، كتابة برامج الشبكة تشبه إرسال البيانات واستقبالها من ملف.`]],
q:[{k:'def', q:`What is distributed computing?`, a:`Distributed computing involves several computers working together on a network.`, aa:`عدة حواسيب تعمل معًا على شبكة.`, b:1, p:2}]},

{n:6, t:`Java Is Interpreted`, ta:`جافا مُفسَّرة`, i:3,
p:[[`You need an interpreter to run Java programs.`,`تحتاج مفسِّرًا لتشغيل برامج جافا.`],
[`The programs are compiled into the Java Virtual Machine code called bytecode.`,`البرامج تُترجم إلى كود آلة جافا الافتراضية، ويسمى bytecode.`],
[`The bytecode is machine-independent and can run on any machine that has a Java interpreter, which is part of the Java Virtual Machine (JVM).`,`الـ bytecode مستقل عن الجهاز، ويعمل على أي جهاز فيه مفسِّر جافا، وهو جزء من آلة جافا الافتراضية (JVM).`]],
q:[
{k:'def', q:`What is bytecode?`, a:`Bytecode is the Java Virtual Machine code that Java programs are compiled into. It is machine-independent and can run on any machine that has a Java interpreter (part of the JVM).`, aa:`الكود الذي تُترجم إليه برامج جافا؛ مستقل عن الجهاز ويعمل على أي جهاز فيه JVM.`, b:2, p:3},
{k:'explain', q:`Why is Java called interpreted?`, a:`Because you need an interpreter to run Java programs. The programs are compiled into bytecode, and the bytecode runs on any machine that has a Java interpreter, which is part of the JVM.`, aa:`لأن تشغيلها يحتاج مفسرًا: الكود يُترجم إلى bytecode، ثم يشغّله مفسّر الـ JVM.`, b:2, p:2}
],
tr:[`الـ bytecode <b>مستقل عن الجهاز</b> (machine-independent).`,`مفسّر جافا <b>جزء من الـ JVM</b>.`]},

{n:7, t:`Java Is Robust`, ta:`جافا متينة`, i:2,
p:[[`Java compilers can detect many problems that would first show up at execution time in other languages.`,`مترجمات جافا تكتشف مشكلات كثيرة كانت ستظهر أول مرة وقت التنفيذ في لغات أخرى.`],
[`Java has eliminated certain types of error-prone programming constructs found in other languages.`,`جافا ألغت أنواعًا معينة من تراكيب البرمجة المعرّضة للأخطاء الموجودة في لغات أخرى.`],
[`Java has a runtime exception-handling feature to provide programming support for robustness.`,`جافا لديها ميزة معالجة الاستثناءات وقت التشغيل لدعم المتانة.`]]},

{n:8, t:`Java Is Secure`, ta:`جافا آمنة`, i:1,
p:[[`Java implements several security mechanisms to protect your system against harm caused by stray programs.`,`جافا تطبّق عدة آليات أمان لحماية نظامك من الضرر الذي تسببه البرامج الضالة.`]]},

{n:9, t:`Java Is Architecture-Neutral`, ta:`جافا محايدة للمعمارية`, i:3,
p:[[`Write once, run anywhere`,`اكتب مرة واحدة، شغّل في أي مكان`],
[`With a Java Virtual Machine (JVM), you can write one program that will run on any platform.`,`مع آلة جافا الافتراضية (JVM) تقدر تكتب برنامجًا واحدًا يعمل على أي منصة.`]],
tr:[`شعار «<b>Write once, run anywhere</b>» يخص خاصية <b>Architecture-Neutral</b>.`]},

{n:10, t:`Java Is Portable`, ta:`جافا قابلة للنقل`, i:2,
p:[[`Because Java is architecture neutral, Java programs are portable. They can be run on any platform without being recompiled.`,`لأن جافا محايدة للمعمارية، برامجها قابلة للنقل؛ تعمل على أي منصة بدون إعادة ترجمة.`]],
tr:[`Portable = تعمل على أي منصة <b>بدون إعادة ترجمة</b> (without being recompiled).`]},

{n:11, t:`Java's Performance`, ta:`أداء جافا`, i:1,
p:[[`Java’s performance Because Java is architecture neutral, Java programs are portable. They can be run on any platform without being recompiled.`,`أداء جافا: لأن جافا محايدة للمعمارية فبرامجها قابلة للنقل وتعمل على أي منصة بدون إعادة ترجمة.`]],
x:`نص هذا السلايد منسوخ من سلايد Portable نفسه، ولا يشرح الأداء فعلًا. احفظ الاسم فقط ضمن القائمة.`},

{n:12, t:`Java Is Multithreaded`, ta:`جافا متعددة الخيوط`, i:2,
p:[[`Multithread programming is smoothly integrated in Java, whereas in other languages you have to call procedures specific to the operating system to enable multithreading.`,`البرمجة متعددة الخيوط مدمجة بسلاسة في جافا، بينما في لغات أخرى يجب أن تستدعي إجراءات خاصة بنظام التشغيل لتفعيلها.`]]},

{n:13, t:`Java Is Dynamic`, ta:`جافا ديناميكية`, i:2,
p:[[`Java was designed to adapt to an evolving environment. New code can be loaded on the fly without recompilation.`,`جافا صُممت لتتكيف مع بيئة متطورة. يمكن تحميل كود جديد أثناء التشغيل بدون إعادة ترجمة.`],
[`There is no need for developers to create, and for users to install, major new software versions. New features can be incorporated transparently as needed.`,`لا حاجة لأن ينشئ المطورون، ولا أن يثبّت المستخدمون، إصدارات جديدة كبيرة. الميزات الجديدة تُضاف بشفافية عند الحاجة.`]]},

{n:14, t:`Algorithms and Flowcharts`, ta:`الخوارزميات وخرائط التدفق`, i:0, skip:`عنوان القسم.`},

{n:15, t:`Algorithms and Flowcharts`, ta:`الخوارزميات وخرائط التدفق`, i:3,
p:[
[`Two types of tools to explain the process of a program.`,`نوعان من الأدوات لشرح عملية البرنامج.`],
[`Two different tools used for creating new programs, especially in computer programming.`,`أداتان مختلفتان تُستخدمان لإنشاء برامج جديدة، خاصة في برمجة الحاسب.`],
[`An algorithm is a step-by-step analysis of the process, while a flowchart explains the steps of a program in a graphical way.`,`الخوارزمية تحليل للعملية خطوة بخطوة، بينما خريطة التدفق تشرح خطوات البرنامج بطريقة رسومية.`]
],
q:[
{k:'diff', q:`What is the difference between an algorithm and a flowchart?`, tb:[[`Algorithm`,`Flowchart`],[`A step-by-step analysis of the process.`,`Explains the steps of a program in a graphical way.`]], aa:`الخوارزمية خطوات مكتوبة؛ خريطة التدفق رسم.`, b:1, p:3, w:`جملة «while» في السلايد مقارنة صريحة`}
]},

{n:16, t:`Two phases of a programming task`, ta:`مرحلتا المهمة البرمجية`, i:3,
p:[
[`A typical programming task can be divided into two phases:`,`المهمة البرمجية المعتادة تنقسم إلى مرحلتين:`],
[`**Problem solving phase**`,`**مرحلة حل المشكلة**`],
[`- produce an ordered sequence of steps that describe solution of problem`,`- إنتاج سلسلة مرتبة من الخطوات تصف حل المشكلة`],
[`- this sequence of steps is called an algorithm`,`- هذه السلسلة من الخطوات تسمى خوارزمية`],
[`**Implementation phase**`,`**مرحلة التنفيذ**`],
[`- implement the program in some programming language`,`- تنفيذ البرنامج بلغة برمجة ما`]
],
q:[
{k:'list', q:`List the two phases of a typical programming task.`, a:`- **Problem solving phase:** produce an ordered sequence of steps that describe the solution of the problem (this sequence is called an algorithm).\n- **Implementation phase:** implement the program in some programming language.`, aa:`حل المشكلة (كتابة الخوارزمية)، ثم التنفيذ (كتابتها بلغة برمجة).`, b:1, p:3}
],
tr:[`الخوارزمية تُكتب في مرحلة <b>حل المشكلة</b>، وليس في مرحلة التنفيذ.`]},

{n:17, t:`Steps in Problem Solving`, ta:`خطوات حل المشكلة`, i:3,
p:[
[`First produce a general algorithm (one can use pseudocode)`,`أولًا أنتج خوارزمية عامة (يمكن استخدام الـ pseudocode)`],
[`Refine the algorithm successively to get step by step detailed algorithm that is very close to a computer language.`,`حسّن الخوارزمية على مراحل حتى تحصل على خوارزمية مفصلة خطوة بخطوة، قريبة جدًا من لغة الحاسب.`],
[`Pseudocode is an artificial and informal language that helps programmers develop algorithms. Pseudocode is very similar to everyday English.`,`الـ Pseudocode لغة مصطنعة وغير رسمية تساعد المبرمجين على تطوير الخوارزميات. وهي تشبه جدًا الإنجليزية اليومية.`]
],
x:`هذا السلايد يشرح الفرق الذي يطبّقه الدكتور في كل مثال:<br>• <b>Pseudocode</b> = الخوارزمية <b>العامة</b>: جمل إنجليزية عادية (Input…، Calculate…، Print…).<br>• <b>Algorithm</b> = الخوارزمية <b>المفصلة</b>: Step 1، Step 2… برموز قريبة من لغة البرمجة (← للتخزين، if…then…else…endif).`,
q:[
{k:'def', q:`Define pseudocode.`, a:`Pseudocode is an artificial and informal language that helps programmers develop algorithms. Pseudocode is very similar to everyday English.`, aa:`لغة مصطنعة غير رسمية تساعد المبرمج على تطوير الخوارزميات، وتشبه الإنجليزية اليومية.`, b:1, p:3},
{k:'list', q:`What are the steps in problem solving?`, a:`- First produce a general algorithm (one can use pseudocode).\n- Refine the algorithm successively to get a step by step detailed algorithm that is very close to a computer language.`, aa:`خوارزمية عامة (pseudocode)، ثم تحسينها إلى خوارزمية مفصلة قريبة من لغة الحاسب.`, b:1, p:2}
],
tr:[`الـ Pseudocode <b>غير رسمية</b> (informal) و<b>مصطنعة</b> (artificial)، وليست لغة برمجة.`]},

{n:18, t:`Algorithm`, ta:`الخوارزمية`, i:3,
p:[
[`To write a logical step-by-step method to solve the problem is called algorithm, in other words, an algorithm is a procedure for solving problems.`,`كتابة طريقة منطقية خطوة بخطوة لحل المشكلة تسمى خوارزمية؛ بعبارة أخرى، الخوارزمية إجراء لحل المشكلات.`],
[`In order to solve a mathematical or computer problem, this is the first step of the procedure.`,`لحل مشكلة رياضية أو حاسوبية، هذه هي الخطوة الأولى في الإجراء.`],
[`An algorithm includes calculations, reasoning and data processing.`,`الخوارزمية تتضمن حسابات واستدلالًا ومعالجة بيانات.`],
[`Algorithms can be presented by natural languages, pseudocode and flowcharts, etc.`,`يمكن عرض الخوارزميات باللغات الطبيعية، والـ pseudocode، وخرائط التدفق، وغيرها.`]
],
q:[
{k:'def', q:`Define an algorithm.`, a:`An algorithm is a logical step-by-step method to solve the problem. In other words, an algorithm is a procedure for solving problems.`, aa:`طريقة منطقية خطوة بخطوة لحل المشكلة؛ إجراء لحل المشكلات.`, b:1, p:3},
{k:'list', q:`How can algorithms be presented?`, a:`Algorithms can be presented by natural languages, pseudocode and flowcharts.`, aa:`باللغة الطبيعية، أو pseudocode، أو flowchart.`, b:1, p:2}
],
tr:[`الخوارزمية هي <b>الخطوة الأولى</b> في حل المشكلة.`,`الخوارزمية تتضمن: حسابات، استدلال، معالجة بيانات.`]},

{n:19, t:`The Flowchart`, ta:`خريطة التدفق`, i:2,
p:[
[`(Dictionary) A schematic representation of a sequence of operations, as in a manufacturing process or computer program.`,`(المعجم) تمثيل تخطيطي لسلسلة من العمليات، كما في عملية تصنيع أو برنامج حاسب.`],
[`(Technical) A graphical representation of the sequence of operations in an information system or program.`,`(تقنيًا) تمثيل رسومي لتسلسل العمليات في نظام معلومات أو برنامج.`],
[`- Information system flowcharts show how data flows from source documents through the computer to final distribution to users.`,`- خرائط تدفق نظم المعلومات تُظهر كيف تنتقل البيانات من المستندات المصدرية عبر الحاسب حتى التوزيع النهائي للمستخدمين.`],
[`- Program flowcharts show the sequence of instructions in a single program or subroutine. Different symbols are used to draw each type of flowchart.`,`- خرائط تدفق البرامج تُظهر تسلسل التعليمات في برنامج واحد أو روتين فرعي. ولكل نوع رموز مختلفة.`]
],
q:[
{k:'diff', q:`What is the difference between information system flowcharts and program flowcharts?`, tb:[[`Information system flowcharts`,`Program flowcharts`],[`Show how data flows from source documents through the computer to final distribution to users.`,`Show the sequence of instructions in a single program or subroutine.`]], aa:`الأولى: حركة البيانات حتى تصل للمستخدمين. الثانية: تسلسل التعليمات داخل برنامج واحد.`, b:1, p:2}
]},

{n:20, t:`The Flowchart (what it shows)`, ta:`خريطة التدفق (ماذا تُظهر)`, i:2,
p:[[`A Flowchart`,`خريطة التدفق`],[`- Shows logic of an algorithm`,`- تُظهر منطق الخوارزمية`],[`- Emphasizes individual steps and their interconnections`,`- تُبرز الخطوات المنفردة وترابطها`],[`- e.g. control flow from one action to the next`,`- مثل انتقال التحكم من فعل إلى الذي يليه`]]},

{n:21, t:`The Flowchart (definition)`, ta:`خريطة التدفق (التعريف)`, i:3,
p:[
[`A flowchart is the graphical or pictorial representation of an algorithm with the help of different symbols, shapes and arrows in order to demonstrate a process or a program.`,`خريطة التدفق هي التمثيل الرسومي أو التصويري للخوارزمية بمساعدة رموز وأشكال وأسهم مختلفة، لتوضيح عملية أو برنامج.`],
[`With algorithms, we can easily understand a program.`,`بالخوارزميات نستطيع أن نفهم البرنامج بسهولة.`],
[`The main purpose of a flowchart is to analyze different processes.`,`الغرض الأساسي من خريطة التدفق هو تحليل العمليات المختلفة.`]
],
q:[
{k:'def', q:`Define a flowchart.`, a:`A flowchart is the graphical or pictorial representation of an algorithm with the help of different symbols, shapes and arrows in order to demonstrate a process or a program.`, aa:`رسم للخوارزمية برموز وأشكال وأسهم لتوضيح عملية أو برنامج.`, b:1, p:3}
]},

{n:22, t:`Flowchart Symbols`, ta:`رموز خريطة التدفق`, i:3, img:1,
p:[
[`Several standard graphics are applied in a flowchart:`,`تُستخدم عدة رموز قياسية في خريطة التدفق:`],
[`**Oval:** Denotes the beginning or end of the program`,`**الشكل البيضاوي:** يدل على بداية البرنامج أو نهايته`],
[`**Parallelogram:** Denotes an input operation`,`**متوازي الأضلاع:** يدل على عملية إدخال`],
[`**Rectangle:** Denotes a process to be carried out e.g. addition, subtraction, division etc.`,`**المستطيل:** يدل على عملية معالجة تُنفَّذ، مثل الجمع والطرح والقسمة`],
[`**Diamond:** Denotes a decision (or branch) to be made. The program should continue along one of two routes. (e.g. IF/THEN/ELSE)`,`**المعيّن:** يدل على قرار (أو تفرّع)؛ البرنامج يكمل في أحد طريقين (مثل IF/THEN/ELSE)`],
[`**Hybrid:** Denotes an output operation`,`**الشكل الهجين:** يدل على عملية إخراج`],
[`**Flow line:** Denotes the direction of logic flow in the program`,`**خط التدفق (السهم):** يدل على اتجاه سير المنطق في البرنامج`]
],
q:[
{k:'list', q:`List the flowchart symbols and the use of each.`, tb:[[`Name`,`Use in flowchart`],[`Oval`,`Denotes the beginning or end of the program.`],[`Parallelogram`,`Denotes an input operation.`],[`Rectangle`,`Denotes a process to be carried out (e.g. addition, subtraction, division).`],[`Diamond`,`Denotes a decision (or branch) to be made. The program continues along one of two routes (e.g. IF/THEN/ELSE).`],[`Hybrid`,`Denotes an output operation.`],[`Flow line`,`Denotes the direction of logic flow in the program.`]], aa:`ارسم الشكل بجانب الاسم إن طُلب، كما في السلايد.`, b:1, p:3}
],
tr:[`<b>Diamond</b> = قرار. <b>Rectangle</b> = معالجة. <b>Parallelogram</b> = إدخال. <b>Hybrid</b> = إخراج (في جدول هذا السلايد). <b>Oval</b> = بداية/نهاية.`,`في كل رسومات الأمثلة بعده (سلايد 26 و28 و31 و34 و41) يرسم الدكتور <b>Print بالشكل الهجين</b> (رأس مدبب يسار وطرف مدوّر يمين)، و Input بمتوازي الأضلاع. ارسمها مثله.`,`فرعا المعيّن: الدكتور مرة يحط Y يسار (المثال 5) ومرة يمين (المثال 1). المهم تكتب <b>Y</b> و <b>N</b> على الفرعين.`]},

{n:23, t:`Pseudocode & Algorithm: Example 1`, ta:`الـ Pseudocode والخوارزمية: المثال 1`, i:3,
p:[[`**Example 1:** Write an algorithm to determine a student’s final grade and indicate whether it is passing or failing. The final grade is calculated as the average of four marks.`,`**المثال 1:** اكتب خوارزمية لتحديد الدرجة النهائية للطالب وبيان هل هو ناجح أم راسب. الدرجة النهائية = متوسط أربع درجات.`]],
x:`كل مثال في هذا الشابتر يُحل بثلاث طرق متتالية: <b>Pseudocode</b> ثم <b>Algorithm</b> ثم <b>Flowchart</b>. هذا هو شكل سؤال الاختبار.`},

{n:24, t:`Example 1: Pseudocode`, ta:`المثال 1: الـ Pseudocode`, i:3,
p:[[`$Pseudocode:
• Input a set of 4 marks
• Calculate their average by summing and dividing by 4
• if average is below 50
      Print "FAIL"
  else
      Print "PASS"`,`أدخل 4 درجات، احسب متوسطها بجمعها والقسمة على 4، إذا كان المتوسط أقل من 50 اطبع راسب، وإلا اطبع ناجح.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to determine a student’s final grade (the average of four marks) and indicate whether it is passing or failing.`, code:`• Input a set of 4 marks
• Calculate their average by summing and dividing by 4
• if average is below 50
      Print "FAIL"
  else
      Print "PASS"`, aa:`جمل إنجليزية عادية، بدون Step ولا رموز.`, b:1, p:3, w:`مثال الدكتور نفسه`}
]},

{n:25, t:`Example 1: Detailed Algorithm`, ta:`المثال 1: الخوارزمية المفصلة`, i:3,
p:[[`$Step 1: Input M1,M2,M3,M4
Step 2: GRADE ← (M1+M2+M3+M4)/4
Step 3: if (GRADE < 50) then
            Print "FAIL"
        else
            Print "PASS"
        endif`,`الخطوة 1: أدخل الدرجات الأربع. الخطوة 2: خزّن متوسطها في GRADE. الخطوة 3: إذا GRADE أقل من 50 اطبع FAIL، وإلا اطبع PASS.`]],
x:`السهم <b>←</b> يعني «خزّن الناتج في هذا المتغير». و <b>endif</b> تقفل جملة الشرط.`,
q:[
{k:'algo', q:`Write a detailed algorithm to determine a student’s final grade (the average of four marks) and indicate whether it is passing or failing.`, code:`Step 1: Input M1,M2,M3,M4
Step 2: GRADE ← (M1+M2+M3+M4)/4
Step 3: if (GRADE < 50) then
            Print "FAIL"
        else
            Print "PASS"
        endif`, aa:`Step مرقمة، والسهم للتخزين، و if…then…else…endif.`, b:1, p:3, w:`مثال الدكتور نفسه`}
],
tr:[`لا تنسَ الأقواس في (M1+M2+M3+M4)/4؛ بدونها تُقسم M4 وحدها على 4.`]},

{n:26, t:`Example 1: Flowchart`, ta:`المثال 1: خريطة التدفق`, i:2, img:1,
p:[[`# START → Input M1,M2,M3,M4 → GRADE ← (M1+M2+M3+M4)/4 → is GRADE<50? → Y: PRINT “FAIL” / N: PRINT “PASS” → STOP`,`# ابدأ ← أدخل الدرجات ← احسب GRADE ← هل GRADE أقل من 50؟ ← نعم: اطبع FAIL / لا: اطبع PASS ← توقف`]]},

{n:27, t:`Example 2: feet to centimeter`, ta:`المثال 2: من القدم إلى السنتيمتر`, i:3,
p:[[`Write an algorithm and draw a flowchart to convert the length in feet to centimeter.`,`اكتب خوارزمية وارسم خريطة تدفق لتحويل الطول من القدم إلى السنتيمتر.`],
[`$Pseudocode:
• Input the length in feet (Lft)
• Calculate the length in cm (Lcm) by multiplying Lft with 30
• Print length in cm (Lcm)`,`أدخل الطول بالقدم، احسب الطول بالسنتيمتر بضربه في 30، اطبع الطول بالسنتيمتر.`]],
q:[
{k:'pseudo', q:`Write a pseudocode to convert the length in feet to centimeter.`, code:`• Input the length in feet (Lft)
• Calculate the length in cm (Lcm) by multiplying Lft with 30
• Print length in cm (Lcm)`, b:1, p:3, w:`مثال الدكتور نفسه`}
]},

{n:28, t:`Example 2: Algorithm and Flowchart`, ta:`المثال 2: الخوارزمية وخريطة التدفق`, i:3, img:1,
p:[[`$Step 1: Input Lft
Step 2: Lcm ← Lft x 30
Step 3: Print Lcm`,`أدخل Lft، خزّن Lft × 30 في Lcm، اطبع Lcm.`],
[`# Flowchart: START → Input Lft → Lcm ← Lft x 30 → Print Lcm → STOP`,`# الخريطة: ابدأ ← أدخل Lft ← احسب Lcm ← اطبع Lcm ← توقف`]],
q:[
{k:'algo', q:`Write an algorithm to convert the length in feet to centimeter.`, code:`Step 1: Input Lft
Step 2: Lcm ← Lft x 30
Step 3: Print Lcm`, b:1, p:3, w:`مثال الدكتور نفسه`}
]},

{n:29, t:`Example 3: area of a rectangle`, ta:`المثال 3: مساحة المستطيل`, i:3,
p:[[`Write an algorithm and draw a flowchart that will read the two sides of a rectangle and calculate its area.`,`اكتب خوارزمية وارسم خريطة تدفق تقرأ ضلعي مستطيل وتحسب مساحته.`]]},

{n:30, t:`Example 3: Pseudocode`, ta:`المثال 3: الـ Pseudocode`, i:3,
p:[[`$Pseudocode:
• Input the width (W) and Length (L) of a rectangle
• Calculate the area (A) by multiplying L with W
• Print A`,`أدخل العرض والطول، احسب المساحة بضرب الطول في العرض، اطبع المساحة.`]],
q:[
{k:'pseudo', q:`Write a pseudocode that will read the two sides of a rectangle and calculate its area.`, code:`• Input the width (W) and Length (L) of a rectangle
• Calculate the area (A) by multiplying L with W
• Print A`, b:1, p:3, w:`مثال الدكتور نفسه`}
]},

{n:31, t:`Example 3: Algorithm and Flowchart`, ta:`المثال 3: الخوارزمية وخريطة التدفق`, i:3, img:1,
p:[[`$Step 1: Input W,L
Step 2: A ← L x W
Step 3: Print A`,`أدخل W و L، خزّن L × W في A، اطبع A.`]],
q:[
{k:'algo', q:`Write an algorithm that will read the two sides of a rectangle and calculate its area.`, code:`Step 1: Input W,L
Step 2: A ← L x W
Step 3: Print A`, b:1, p:3, w:`مثال الدكتور نفسه`}
]},

{n:32, t:`Example 4: area of a wall with one window`, ta:`المثال 4: مساحة جدار فيه نافذة`, i:3,
p:[[`Write an algorithm and draw a flowchart that will calculate the area of a wall with one window.`,`اكتب خوارزمية وارسم خريطة تدفق تحسب مساحة جدار فيه نافذة واحدة.`],
[`What is the deference between this and the pervious example?`,`ما الفرق بين هذا المثال والسابق؟`]],
x:`الفرق: هنا مستطيلان (الجدار والنافذة)، نحسب مساحة كل واحد، ثم <b>نطرح</b> مساحة النافذة من مساحة الجدار.`},

{n:33, t:`Example 4: Pseudocode`, ta:`المثال 4: الـ Pseudocode`, i:3,
p:[[`$Pseudocode:
• Input the width (Ww) and Length (Lw) of wall
• Input the width (Wn) and Length (Ln) of window
• Calculate the wall area (Aw) by multiplying Lw with Ww
• Calculate the window area (An) by multiplying Ln with Wn
• Calculate the area (A) by subtracting An form Aw
• Print A`,`أدخل أبعاد الجدار، أدخل أبعاد النافذة، احسب مساحة الجدار، احسب مساحة النافذة، اطرح مساحة النافذة من مساحة الجدار، اطبع الناتج.`]],
q:[
{k:'pseudo', q:`Write a pseudocode that will calculate the area of a wall with one window.`, code:`• Input the width (Ww) and Length (Lw) of wall
• Input the width (Wn) and Length (Ln) of window
• Calculate the wall area (Aw) by multiplying Lw with Ww
• Calculate the window area (An) by multiplying Ln with Wn
• Calculate the area (A) by subtracting An from Aw
• Print A`, b:1, p:3, w:`مثال الدكتور نفسه`}
]},

{n:34, t:`Example 4: Algorithm and Flowchart`, ta:`المثال 4: الخوارزمية وخريطة التدفق`, i:3, img:1,
p:[[`$Step 1: Input Ww, Lw, Wn, Ln
Step 2: Aw ← Ww * Lw
Step 3: An ← Wn * Ln
Step 4: A ← Aw - An
Step 5: Print A`,`أدخل الأبعاد الأربعة، احسب مساحة الجدار، احسب مساحة النافذة، اطرح، اطبع.`]],
q:[
{k:'algo', q:`Write an algorithm that will calculate the area of a wall with one window.`, code:`Step 1: Input Ww, Lw, Wn, Ln
Step 2: Aw ← Ww * Lw
Step 3: An ← Wn * Ln
Step 4: A ← Aw - An
Step 5: Print A`, b:1, p:3, w:`مثال الدكتور نفسه`}
]},

{n:35, t:`Decision Structures`, ta:`تراكيب القرار`, i:3,
p:[
[`The expression A>B is a logical expression`,`التعبير A>B تعبير منطقي`],
[`it describes a condition we want to test`,`يصف شرطًا نريد اختباره`],
[`if A>B is true (if A is greater than B) we take the action on left: print the value of A`,`إذا كان A>B صحيحًا (A أكبر من B) ننفّذ الفعل الذي على اليسار: اطبع قيمة A`],
[`if A>B is false (if A is not greater than B) we take the action on right: print the value of B`,`إذا كان A>B خطأ (A ليس أكبر من B) ننفّذ الفعل الذي على اليمين: اطبع قيمة B`]
],
tr:[`A>B تعبير <b>منطقي</b> (logical expression) ناتجه صح أو خطأ.`]},

{n:36, t:`Decision Structures (flowchart)`, ta:`تراكيب القرار (الرسم)`, i:1, img:1,
p:[[`# is A>B? → Y: Print A / N: Print B`,`# هل A>B؟ ← نعم: اطبع A / لا: اطبع B`]]},

{n:37, t:`IF–THEN–ELSE Structure`, ta:`تركيب IF–THEN–ELSE`, i:3,
p:[[`The structure is as follows`,`التركيب كالتالي`],
[`$If condition then
    true alternative
else
    false alternative
endif`,`إذا تحقق الشرط نفّذ البديل الصحيح، وإلا نفّذ البديل الخاطئ، ثم أنهِ الشرط.`]],
q:[
{k:'algo', q:`Write the general form of the IF–THEN–ELSE structure.`, code:`If condition then
    true alternative
else
    false alternative
endif`, b:1, p:2}
]},

{n:38, t:`IF–THEN–ELSE Structure (example)`, ta:`تركيب IF–THEN–ELSE (مثال)`, i:2, img:1,
p:[[`The algorithm for the flowchart is as follows:`,`الخوارزمية لخريطة التدفق هي:`],
[`$If A>B then
    print A
else
    print B
endif`,`إذا A أكبر من B اطبع A، وإلا اطبع B.`]]},

{n:39, t:`Relational Operators`, ta:`عوامل المقارنة`, i:3, img:1,
p:[
[`**>** Greater than`,`**>** أكبر من`],[`**<** Less than`,`**<** أصغر من`],[`**= (==)** Equal to`,`**= (==)** يساوي`],[`**≥ (>=)** Greater than or equal to`,`**≥ (>=)** أكبر من أو يساوي`],[`**≤ (<=)** Less than or equal to`,`**≤ (<=)** أصغر من أو يساوي`],[`**≠ (!=)** Not equal to`,`**≠ (!=)** لا يساوي`]
],
tr:[`في الخوارزمية نكتب = و ≠، وفي جافا نكتب <b>==</b> و <b>!=</b>.`]},

{n:40, t:`Example 5: the largest of two values`, ta:`المثال 5: الأكبر بين قيمتين`, i:3,
p:[[`Write an algorithm that reads two values, determines the largest value and prints the largest value with an identifying message.`,`اكتب خوارزمية تقرأ قيمتين، تحدد الأكبر، وتطبعها مع رسالة توضيحية.`],
[`$Step 1: Input VALUE1, VALUE2
Step 2: if (VALUE1 > VALUE2) then
            MAX ← VALUE1
        else
            MAX ← VALUE2
        endif
Step 3: Print "The largest value is", MAX`,`أدخل القيمتين، إذا كانت الأولى أكبر خزّنها في MAX وإلا خزّن الثانية، ثم اطبع الرسالة مع MAX.`]],
q:[
{k:'algo', q:`Write an algorithm that reads two values, determines the largest value and prints the largest value with an identifying message.`, code:`Step 1: Input VALUE1, VALUE2
Step 2: if (VALUE1 > VALUE2) then
            MAX ← VALUE1
        else
            MAX ← VALUE2
        endif
Step 3: Print "The largest value is", MAX`, b:1, p:3, w:`مثال الدكتور نفسه`},
{k:'pseudo', q:`Write a pseudocode that reads two values and prints the largest value with an identifying message.`, code:`• Input two values (VALUE1 and VALUE2)
• if VALUE1 is greater than VALUE2
      MAX is VALUE1
  else
      MAX is VALUE2
• Print "The largest value is" and MAX`, aa:`السلايد أعطى الخوارزمية فقط؛ هذا الـ Pseudocode مكتوب بنفس أسلوب أمثلة الدكتور 1 إلى 4.`, p:2, w:`الدكتور طلب Pseudocode في الاختبار، وهذا المثال بلا Pseudocode في السلايد`}
]},

{n:41, t:`Example 5: Flowchart`, ta:`المثال 5: خريطة التدفق`, i:2, img:1,
p:[[`# START → Input VALUE1,VALUE2 → is VALUE1>VALUE2? → Y: MAX ← VALUE1 / N: MAX ← VALUE2 → Print “The largest value is”, MAX → STOP`,`# ابدأ ← أدخل القيمتين ← هل الأولى أكبر؟ ← نعم/لا ← اطبع MAX ← توقف`]]},

{n:42, t:`A Simple Java Program`, ta:`برنامج جافا بسيط`, i:0, skip:`عنوان القسم.`},

{n:43, t:`A Simple Java Program (Listing 1.1)`, ta:`برنامج جافا بسيط`, i:3,
p:[[`$// This program prints Welcome to Java!
public class Welcome {
  public static void main(String[] args) {
    System.out.println("Welcome to Java!");
  }
}`,`برنامج يطبع الجملة Welcome to Java! على الشاشة.`]],
x:`هذا البرنامج هو المثال الذي تشرح عليه السلايدات 48 إلى 60 كل جزء: اسم الكلاس، الـ main، الجملة، الفاصلة المنقوطة، الكلمات المحجوزة، التعليق، والكتل.`},
{n:44, t:`Trace a Program Execution`, ta:`تتبع تنفيذ البرنامج`, i:1, img:1, skip:`تتبع متحرك: البرنامج يدخل الدالة main أولًا.`},
{n:45, t:`Trace a Program Execution`, ta:`تتبع تنفيذ البرنامج`, i:1, img:1, skip:`تتبع متحرك: تنفيذ جملة الطباعة.`},
{n:46, t:`Trace a Program Execution`, ta:`تتبع تنفيذ البرنامج`, i:1, img:1, skip:`تتبع متحرك: الرسالة تُطبع على الشاشة (console).`},
{n:47, t:`Two More Simple Examples`, ta:`مثالان بسيطان آخران`, i:0, skip:`أزرار تشغيل أمثلة من موقع الكتاب فقط.`},

{n:48, t:`Anatomy of a Java Program`, ta:`أجزاء برنامج جافا`, i:3,
p:[[`Class name`,`اسم الكلاس`],[`Main method`,`الدالة الرئيسية main`],[`Statements`,`الجمل`],[`Statement terminator`,`منهي الجملة`],[`Reserved words`,`الكلمات المحجوزة`],[`Comments`,`التعليقات`],[`Blocks`,`الكتل`]],
q:[
{k:'list', q:`List the parts (anatomy) of a Java program.`, a:`- Class name\n- Main method\n- Statements\n- Statement terminator\n- Reserved words\n- Comments\n- Blocks`, aa:`سبعة أجزاء.`, b:1, p:3}
]},

{n:49, t:`Class Name`, ta:`اسم الكلاس`, i:3,
p:[[`Every Java program must have at least one class. Each class has a name.`,`كل برنامج جافا يجب أن يحتوي على كلاس واحد على الأقل. ولكل كلاس اسم.`],
[`By convention, class names start with an uppercase letter. In this example, the class name is Welcome.`,`حسب العرف، أسماء الكلاسات تبدأ بحرف كبير. في هذا المثال اسم الكلاس Welcome.`]],
tr:[`كل برنامج جافا فيه <b>كلاس واحد على الأقل</b>.`,`اسم الكلاس يبدأ بحرف <b>كبير</b> (عُرف، وليس إجباريًا).`]},

{n:50, t:`Main Method`, ta:`الدالة الرئيسية`, i:3,
p:[[`Line 2 defines the main method. In order to run a class, the class must contain a method named main.`,`السطر 2 يعرّف الدالة main. لكي يُشغَّل الكلاس، يجب أن يحتوي على دالة اسمها main.`],
[`The program is executed from the main method.`,`البرنامج يبدأ تنفيذه من الدالة main.`]],
tr:[`التنفيذ يبدأ من <b>main</b>، وليس من أول سطر في الملف.`]},

{n:51, t:`Statement`, ta:`الجملة`, i:2,
p:[[`A statement represents an action or a sequence of actions.`,`الجملة تمثّل فعلًا أو سلسلة من الأفعال.`],
[`The statement System.out.println("Welcome to Java!") in the program in Listing 1.1 is a statement to display the greeting "Welcome to Java!".`,`الجملة System.out.println("Welcome to Java!") في البرنامج جملة لعرض التحية Welcome to Java!.`]],
q:[{k:'def', q:`What is a statement in Java?`, a:`A statement represents an action or a sequence of actions.`, aa:`فعل أو سلسلة أفعال.`, b:1, p:2}]},

{n:52, t:`Statement Terminator`, ta:`منهي الجملة`, i:3,
p:[[`Every statement in Java ends with a semicolon (;).`,`كل جملة في جافا تنتهي بفاصلة منقوطة (;).`]],
tr:[`كل جملة تنتهي بـ <b>;</b> (semicolon). نسيانها = Syntax error.`]},

{n:53, t:`Reserved words`, ta:`الكلمات المحجوزة`, i:3,
p:[[`Reserved words or keywords are words that have a specific meaning to the compiler and cannot be used for other purposes in the program.`,`الكلمات المحجوزة (keywords) كلمات لها معنى محدد عند المترجم، ولا يمكن استخدامها لأغراض أخرى في البرنامج.`],
[`For example, when the compiler sees the word class, it understands that the word after class is the name for the class.`,`مثلًا عندما يرى المترجم الكلمة class، يفهم أن الكلمة التي بعدها هي اسم الكلاس.`]],
q:[{k:'def', q:`Define reserved words (keywords).`, a:`Reserved words or keywords are words that have a specific meaning to the compiler and cannot be used for other purposes in the program.`, aa:`كلمات لها معنى محدد عند المترجم ولا تُستخدم لغرض آخر.`, b:1, p:3}],
tr:[`لا يمكن استخدام كلمة محجوزة (مثل class أو public) اسمًا لمتغير.`]},

{n:54, t:`Blocks`, ta:`الكتل`, i:2, img:1,
p:[[`A pair of braces in a program forms a block that groups components of a program.`,`زوج من الأقواس المعقوفة { } يكوّن كتلة تجمع مكونات البرنامج.`],
[`$public class Test {
  public static void main(String[] args) {
    System.out.println("Welcome to Java!");
  }
}`,`الكتلة الخارجية = كتلة الكلاس، والداخلية = كتلة الدالة.`]],
q:[{k:'def', q:`What is a block?`, a:`A pair of braces in a program forms a block that groups components of a program.`, aa:`زوج أقواس { } يجمع أجزاء البرنامج.`, b:1, p:2}]},

{n:55, t:`Special Symbols`, ta:`الرموز الخاصة`, i:3, img:1,
p:[
[`**{}** Opening and closing braces: Denotes a block to enclose statements.`,`**{}** الأقواس المعقوفة: تدل على كتلة تحيط بالجمل.`],
[`**()** Opening and closing parentheses: Used with methods.`,`**()** الأقواس العادية: تُستخدم مع الدوال.`],
[`**[]** Opening and closing brackets: Denotes an array.`,`**[]** الأقواس المربعة: تدل على مصفوفة.`],
[`**//** Double slashes: Precedes a comment line.`,`**//** الشرطتان: تسبق سطر تعليق.`],
[`**" "** Opening and closing quotation marks: Enclosing a string (i.e., sequence of characters).`,`**" "** علامات التنصيص: تحيط بنص (سلسلة من الحروف).`],
[`**;** Semicolon: Marks the end of a statement.`,`**;** الفاصلة المنقوطة: تحدد نهاية الجملة.`]
],
q:[{k:'list', q:`List the special symbols in Java and the use of each.`, tb:[[`Character`,`Name`,`Description`],[`{}`,`Opening and closing braces`,`Denotes a block to enclose statements.`],[`()`,`Opening and closing parentheses`,`Used with methods.`],[`[]`,`Opening and closing brackets`,`Denotes an array.`],[`//`,`Double slashes`,`Precedes a comment line.`],[`" "`,`Opening and closing quotation marks`,`Enclosing a string (sequence of characters).`],[`;`,`Semicolon`,`Marks the end of a statement.`]], b:1, p:3}],
tr:[`<b>[]</b> = مصفوفة. <b>()</b> = دوال. <b>{}</b> = كتلة. لا تخلط بينها.`]},
{n:56, t:`Special Symbols: { … }`, ta:`الرموز الخاصة: الأقواس المعقوفة`, i:1, img:1, skip:`نفس البرنامج مع تمييز { } (الكتل).`},
{n:57, t:`Special Symbols: ( … )`, ta:`الرموز الخاصة: الأقواس العادية`, i:1, img:1, skip:`نفس البرنامج مع تمييز ( ) بعد main و println.`},
{n:58, t:`Special Symbols: ;`, ta:`الرموز الخاصة: الفاصلة المنقوطة`, i:1, img:1, skip:`نفس البرنامج مع تمييز ; في نهاية الجملة.`},
{n:59, t:`Special Symbols: // …`, ta:`الرموز الخاصة: التعليق`, i:1, img:1, skip:`نفس البرنامج مع تمييز سطر التعليق //.`},
{n:60, t:`Special Symbols: " … "`, ta:`الرموز الخاصة: علامات التنصيص`, i:1, img:1, skip:`نفس البرنامج مع تمييز النص بين " ".`},

{n:61, t:`Programming Style and Documentation`, ta:`أسلوب البرمجة والتوثيق`, i:2,
p:[[`Appropriate Comments`,`تعليقات مناسبة`],[`Naming Conventions`,`أعراف التسمية`],[`Proper Indentation and Spacing Lines`,`إزاحة ومسافات مناسبة بين الأسطر`],[`Block Styles`,`أنماط الكتل`]],
q:[{k:'list', q:`List the elements of good programming style and documentation.`, a:`- Appropriate comments\n- Naming conventions\n- Proper indentation and spacing lines\n- Block styles`, b:1, p:2}]},

{n:62, t:`Appropriate Comments`, ta:`التعليقات المناسبة`, i:1,
p:[[`Include a summary at the beginning of the program to explain what the program does, its key features, its supporting data structures, and any unique techniques it uses.`,`ضع ملخصًا في بداية البرنامج يشرح ماذا يفعل البرنامج، وأهم ميزاته، وهياكل البيانات التي يستخدمها، وأي تقنيات خاصة.`],
[`Include your name, class section, instructor, date, and a brief description at the beginning of the program.`,`ضع اسمك، والشعبة، والمدرّس، والتاريخ، ووصفًا مختصرًا في بداية البرنامج.`]]},

{n:63, t:`Naming Conventions`, ta:`أعراف التسمية`, i:2,
p:[[`Choose meaningful and descriptive names.`,`اختر أسماء ذات معنى وواصفة.`],
[`Class names: Capitalize the first letter of each word in the name. For example, the class name ComputeExpression.`,`أسماء الكلاسات: اجعل أول حرف من كل كلمة في الاسم كبيرًا. مثل ComputeExpression.`]],
tr:[`اسم الكلاس: أول حرف من <b>كل كلمة</b> كبير (ComputeExpression).`]},

{n:64, t:`Proper Indentation and Spacing`, ta:`الإزاحة والمسافات`, i:1,
p:[[`Indentation: Indent two spaces.`,`الإزاحة: أزِح بمسافتين.`],[`Spacing: Use blank line to separate segments of the code.`,`المسافات: استخدم سطرًا فارغًا للفصل بين أجزاء الكود.`]]},

{n:65, t:`Block Styles`, ta:`أنماط الكتل`, i:2, img:1,
p:[[`Use end-of-line style for braces.`,`استخدم نمط نهاية السطر للأقواس.`],
[`$// Next-line style
public class Test
{
  public static void main(String[] args)
  {
    System.out.println("Block Styles");
  }
}

// End-of-line style
public class Test {
  public static void main(String[] args) {
    System.out.println("Block Styles");
  }
}`,`نمط السطر التالي: القوس { في سطر جديد. نمط نهاية السطر: القوس { في آخر نفس السطر.`]],
q:[{k:'diff', q:`What is the difference between next-line style and end-of-line style?`, a:`- **Next-line style:** the opening brace { is put on the next line.\n- **End-of-line style:** the opening brace { is put at the end of the same line. This is the recommended style.`, aa:`الفرق مكان القوس {. المنصوح به نمط نهاية السطر.`, b:2, p:1}]},

{n:66, t:`Programming Errors`, ta:`أخطاء البرمجة`, i:3,
p:[[`Programming errors are unavoidable, even for experienced programmers.`,`أخطاء البرمجة لا يمكن تجنبها، حتى عند المبرمجين ذوي الخبرة.`],
[`Programming errors can be categorized into three types:`,`أخطاء البرمجة تُصنَّف إلى ثلاثة أنواع:`],
[`- Syntax Errors or Compiler Errors: Detected by the compiler`,`- أخطاء الصياغة (أو أخطاء المترجم): يكتشفها المترجم`],
[`- Runtime Errors: Causes the program to abort`,`- أخطاء وقت التشغيل: تجعل البرنامج يتوقف فجأة`],
[`- Logic Errors: Produces incorrect result`,`- الأخطاء المنطقية: تعطي نتيجة خاطئة`]],
q:[
{k:'list', q:`List the three types of programming errors.`, a:`- **Syntax errors (compile errors):** detected by the compiler.\n- **Runtime errors:** cause the program to abort.\n- **Logic errors:** produce incorrect results.`, aa:`صياغة، وقت تشغيل، منطقية. ومع كل واحد جملته القصيرة.`, b:1, p:3},
{k:'diff', q:`What is the difference between syntax errors, runtime errors and logic errors?`, tb:[[`Syntax errors`,`Runtime errors`,`Logic errors`],[`Detected by the compiler.`,`Cause the program to abort (terminate abnormally).`,`The program compiles and runs, but produces incorrect results.`],[`e.g. mistyping a keyword, missing punctuation.`,`e.g. division by zero, wrong input type.`,`e.g. using 9 / 5 instead of 9.0 / 5.`]], aa:`المترجم يكتشف الأول. الثاني يوقف البرنامج. الثالث يعمل لكن الجواب خطأ.`, b:2, p:3}
]},

{n:67, t:`Syntax Errors / Compilation Errors`, ta:`أخطاء الصياغة / الترجمة`, i:3,
p:[[`Syntax errors result from errors in code construction, such as:`,`أخطاء الصياغة تنتج عن أخطاء في بناء الكود، مثل:`],
[`- mistyping a keyword,`,`- كتابة كلمة محجوزة بشكل خاطئ،`],[`- omitting some necessary punctuation,`,`- حذف علامة ترقيم ضرورية،`],[`- or using an opening brace without a corresponding closing brace.`,`- أو استخدام قوس فتح بدون قوس إغلاق مقابل.`],
[`These errors are usually easy to detect because the compiler tells you where they are and what caused them.`,`هذه الأخطاء عادة سهلة الاكتشاف لأن المترجم يخبرك أين هي وما سببها.`]],
q:[{k:'def', q:`Define syntax errors and give examples.`, a:`Syntax errors result from errors in code construction, such as mistyping a keyword, omitting some necessary punctuation, or using an opening brace without a corresponding closing brace. They are detected by the compiler.`, aa:`أخطاء في بناء الكود، يكتشفها المترجم. أمثلة: خطأ في كتابة كلمة محجوزة، نسيان علامة، قوس بلا إغلاق.`, b:1, p:3}]},

{n:68, t:`Syntax Errors (example)`, ta:`أخطاء الصياغة (مثال)`, i:2,
p:[[`$public class ShowSyntaxErrors {
  public static main(String[] args) {
    System.out.println("Welcome to Java);
  }
}`,`برنامج فيه خطآن.`],
[`Four errors are reported, but the program actually has two errors:`,`المترجم يُبلغ عن أربعة أخطاء، لكن البرنامج فيه خطآن فقط:`],
[`- The keyword void is missing before main in line 2.`,`- الكلمة void ناقصة قبل main في السطر 2.`],
[`- The string Welcome to Java should be closed with a closing quotation mark in line 3.`,`- النص Welcome to Java يجب أن يُغلق بعلامة تنصيص في السطر 3.`]],
tr:[`عدد الأخطاء التي يعرضها المترجم قد يكون <b>أكثر</b> من الأخطاء الحقيقية.`]},

{n:69, t:`Syntax Errors (fixing)`, ta:`أخطاء الصياغة (الإصلاح)`, i:2,
p:[[`Since a single error will often display many lines of compile errors, it is a good practice to fix errors from the top line and work downward.`,`لأن خطأ واحدًا غالبًا يعرض أسطرًا كثيرة من أخطاء الترجمة، من الأفضل إصلاح الأخطاء من السطر الأعلى نزولًا.`],
[`Fixing errors that occur earlier in the program may also fix additional errors that occur later.`,`إصلاح الأخطاء الأولى في البرنامج قد يصلح أيضًا أخطاء أخرى بعدها.`]],
tr:[`أصلح الأخطاء <b>من الأعلى إلى الأسفل</b>.`]},
{n:70, t:`Syntax Errors (run)`, ta:`أخطاء الصياغة (تشغيل)`, i:0, skip:`نفس البرنامج مع زر تشغيل.`},

{n:71, t:`Runtime Errors`, ta:`أخطاء وقت التشغيل`, i:3,
p:[[`Runtime errors are errors that cause a program to terminate abnormally.`,`أخطاء وقت التشغيل هي أخطاء تجعل البرنامج ينتهي بشكل غير طبيعي.`],
[`They occur while a program is running if the environment detects an operation that is impossible to carry out.`,`تحدث أثناء تشغيل البرنامج إذا اكتشفت البيئة عملية مستحيلة التنفيذ.`],
[`Input mistakes typically cause runtime errors.`,`أخطاء الإدخال عادة تسبب أخطاء وقت التشغيل.`],
[`An input error occurs when the program is waiting for the user to enter a value, but the user enters a value that the program cannot handle.`,`خطأ الإدخال يحدث عندما ينتظر البرنامج من المستخدم قيمة، فيدخل المستخدم قيمة لا يستطيع البرنامج التعامل معها.`]],
q:[{k:'def', q:`Define runtime errors.`, a:`Runtime errors are errors that cause a program to terminate abnormally. They occur while a program is running if the environment detects an operation that is impossible to carry out.`, aa:`أخطاء تجعل البرنامج ينتهي بشكل غير طبيعي أثناء التشغيل، عند عملية مستحيلة.`, b:1, p:3}]},

{n:72, t:`Runtime Errors (examples)`, ta:`أخطاء وقت التشغيل (أمثلة)`, i:3,
p:[[`For instance, if the program expects to read in a number, but instead the user enters a string, this causes data-type errors to occur in the program.`,`مثلًا، إذا كان البرنامج ينتظر رقمًا لكن المستخدم أدخل نصًا، يحدث خطأ في نوع البيانات.`],
[`Another example of runtime errors is division by zero. This happens when the divisor is zero for integer divisions.`,`مثال آخر: القسمة على صفر. يحدث عندما يكون المقسوم عليه صفرًا في قسمة الأعداد الصحيحة.`]],
q:[{k:'list', q:`Give two examples of runtime errors.`, a:`- An input error: the program expects a number, but the user enters a string (data-type error).\n- Division by zero: the divisor is zero for integer divisions.`, b:1, p:3}],
tr:[`القسمة على صفر = خطأ <b>وقت تشغيل</b>، وليس خطأ صياغة (المترجم لا يكتشفه).`]},

{n:73, t:`Runtime Errors (ShowRuntimeErrors)`, ta:`أخطاء وقت التشغيل (مثال)`, i:2,
p:[[`$public class ShowRuntimeErrors {
  public static void main(String[] args) {
    System.out.println(1 / 0);
  }
}`,`البرنامج يقسم 1 على 0.`],
[`The runtime error causes the program to terminate abnormally.`,`خطأ وقت التشغيل يجعل البرنامج ينتهي بشكل غير طبيعي.`]]},
{n:74, t:`Runtime Errors (run)`, ta:`أخطاء وقت التشغيل (تشغيل)`, i:0, skip:`نفس البرنامج مع زر تشغيل.`},

{n:75, t:`Logic Errors`, ta:`الأخطاء المنطقية`, i:3,
p:[[`In logical error, the software compiles and executes without complaint, but it produces incorrect results.`,`في الخطأ المنطقي، البرنامج يُترجم ويعمل بدون اعتراض، لكنه يعطي نتائج خاطئة.`],
[`Logic errors occur when a program does not perform the way it was intended to.`,`الأخطاء المنطقية تحدث عندما لا يعمل البرنامج بالطريقة المقصودة.`],
[`For example, suppose you wrote the program to convert Celsius 35 degrees to a Fahrenheit degree.`,`مثلًا، افترض أنك كتبت برنامجًا يحول 35 درجة مئوية إلى فهرنهايت.`]],
q:[{k:'def', q:`Define logic errors.`, a:`In a logic error, the software compiles and executes without complaint, but it produces incorrect results. Logic errors occur when a program does not perform the way it was intended to.`, aa:`البرنامج يُترجم ويعمل، لكن النتيجة خاطئة.`, b:1, p:3}]},

{n:76, t:`Logic Errors (example)`, ta:`الأخطاء المنطقية (مثال)`, i:3,
p:[[`$public class ShowLogicErrors {
  public static void main(String[] args) {
    System.out.println("Celsius 35 is Fahrenheit degree ");
    System.out.println((9 / 5) * 35 + 32);
  }
}`,`يحسب (9 / 5) × 35 + 32.`],
[`Celsius 35 is Fahrenheit degree 67 (wrong). It should be 95.0.`,`الناتج 67 (خطأ)، والصحيح 95.0.`],
[`In Java, the division for integers is the quotient - the fractional part is truncated - so in Java 9 / 5 is 1.`,`في جافا، قسمة الأعداد الصحيحة تعطي خارج القسمة فقط، والجزء العشري يُحذف، لذلك 9 / 5 في جافا = 1.`],
[`You need to use 9.0 / 5, which results in 1.8.`,`يجب أن تكتب 9.0 / 5، وناتجها 1.8.`]],
q:[{k:'code', q:`What is the output of System.out.println((9 / 5) * 35 + 32); and why is it wrong?`, a:`The output is 67. It is a logic error: 9 / 5 is integer division, so the result is 1 (the fractional part is truncated). Use 9.0 / 5 (= 1.8) to get 95.0.`, aa:`67 لأن 9/5 = 1 في قسمة الأعداد الصحيحة. الحل 9.0 / 5.`, b:2, p:3}],
tr:[`في جافا <b>9 / 5 = 1</b>، و <b>9.0 / 5 = 1.8</b>.`]},
{n:77, t:`Logic Errors (run)`, ta:`الأخطاء المنطقية (تشغيل)`, i:0, skip:`نفس البرنامج مع زر تشغيل.`}
]});

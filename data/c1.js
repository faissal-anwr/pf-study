DB.ch({
id:'c1', no:1, tab:'ش1', short:'الحاسب واللغات', pdf:'1-Chapter1 Introduction.pdf',
t:'Introduction to Computers, Programs, and Java', ta:'مقدمة في الحاسب والبرامج وجافا',
intro:`شابتر تعاريف بالكامل: البرمجة، الحاسب، الـ Hardware والـ Software، مكونات الحاسب (CPU، الذاكرة، التخزين…)، أنواع لغات البرمجة الثلاثة، والفرق بين الـ Interpreter والـ Compiler. أغلب أسئلته: عرّف، عدّد، الفرق بين، واختيارات.`,
slides:[
{n:1, t:`Introduction to Computers, Programs, and Java`, ta:`مقدمة في الحاسب والبرامج وجافا`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Technical details`, ta:`معلومات المقرر`, i:0, skip:`بيانات تواصل الدكتور. لم تُنقل هنا.`},
{n:3, t:`Grades`, ta:`توزيع الدرجات`, i:1, img:1,
p:[
[`Theoretical Assignments 5% · Quizzes 5% · Attendance 5%`,`الواجبات النظرية 5% · الاختبارات القصيرة 5% · الحضور 5%`],
[`Midterm Exam 20% · Midterm Lab Exam 10%`,`الاختبار النصفي 20% · الاختبار النصفي للعملي 10%`],
[`Lab Assignments and Lab Performance 5% · Final Lab Examination 10%`,`واجبات العملي والأداء فيه 5% · الاختبار النهائي للعملي 10%`],
[`Final Examination 40%`,`الاختبار النهائي 40%`]
],
x:`النهائي النظري وحده <b>40%</b>، وهو اللي يجهّزك له هذا الموقع.`},
{n:4, t:`Technical details`, ta:`معلومات تقنية`, i:0,
p:[
[`We will be using eclipse programming environment in this course.`,`سنستخدم بيئة البرمجة Eclipse في هذا المقرر.`],
[`You can use any compiler you wish. Before submitting, make sure that it works on eclipse.`,`تقدر تستخدم أي مترجم تريده. قبل التسليم تأكد أن البرنامج يعمل على Eclipse.`]
]},

{n:5, t:`What is a Programming?`, ta:`ما هي البرمجة؟`, i:3,
p:[
[`The central theme of this course is to learn how to solve problems by writing a programs.`,`الفكرة الأساسية لهذا المقرر هي أن تتعلم كيف تحل المشكلات بكتابة البرامج.`],
[`The term programming means to create (or develop) software, which is also called a program.`,`مصطلح البرمجة يعني إنشاء (أو تطوير) برمجيات، وتسمى أيضًا برنامجًا.`],
[`In basic terms, software contains the instructions that tell a computer—or a computerized device—what to do.`,`ببساطة، البرمجيات تحتوي على التعليمات التي تخبر الحاسب (أو أي جهاز محوسب) ماذا يفعل.`]
],
q:[
{k:'def', q:`Define programming.`, a:`The term programming means to create (or develop) software, which is also called a program.`, aa:`البرمجة = إنشاء (تطوير) برمجيات، وتسمى برنامجًا.`, b:1, p:3, w:`تعريف صريح في السلايد`},
{k:'def', q:`What is software?`, a:`Software contains the instructions that tell a computer (or a computerized device) what to do.`, aa:`البرمجيات = التعليمات التي تخبر الحاسب ماذا يفعل.`, b:1, p:2}
]},

{n:6, t:`What is a computer?`, ta:`ما هو الحاسب؟`, i:3,
p:[
[`A computer is an electronic device that stores and processes data.`,`الحاسب جهاز إلكتروني يخزّن البيانات ويعالجها.`],
[`A computer includes both hardware and software.`,`الحاسب يتكوّن من عتاد (Hardware) وبرمجيات (Software).`],
[`Hardware comprises the visible, physical elements of the computer,`,`العتاد يشمل العناصر المادية المرئية في الحاسب،`],
[`Software provides the invisible instructions that control the hardware and make it perform specific tasks.`,`والبرمجيات توفّر التعليمات غير المرئية التي تتحكم في العتاد وتجعله ينفّذ مهامًا محددة.`]
],
q:[
{k:'def', q:`Define a computer.`, a:`A computer is an electronic device that stores and processes data.`, aa:`جهاز إلكتروني يخزّن البيانات ويعالجها.`, b:1, p:3},
{k:'diff', q:`What is the difference between hardware and software?`, tb:[[`Hardware`,`Software`],[`The visible, physical elements of the computer.`,`The invisible instructions that control the hardware and make it perform specific tasks.`]], aa:`العتاد = الأجزاء المادية التي تراها. البرمجيات = التعليمات غير المرئية التي تشغّل العتاد.`, b:1, p:3, w:`السلايد تضع التعريفين متقابلين`}
],
tr:[`الـ Hardware <b>مرئي ومادي</b>، والـ Software <b>غير مرئي</b>. انتبه إذا بدّلوا الكلمتين.`]},

{n:7, t:`Components of a Computer`, ta:`مكونات الحاسب`, i:1,
p:[[`Knowing computer hardware isn’t essential to learning a programming language, but it can help you better understand the effects that a program’s instructions have on the computer and its components.`,`معرفة عتاد الحاسب ليست ضرورية لتعلم لغة برمجة، لكنها تساعدك تفهم أكثر تأثير تعليمات البرنامج على الحاسب ومكوناته.`]]},

{n:8, t:`What is a computer? (hardware components)`, ta:`ما هو الحاسب؟ (مكونات العتاد)`, i:3,
p:[
[`This section introduces computer hardware components and their functions.`,`هذا الجزء يعرّف بمكونات عتاد الحاسب ووظائفها.`],
[`A computer consists of the following major hardware components:`,`الحاسب يتكوّن من مكونات العتاد الرئيسية التالية:`],
[`- A central processing unit (CPU)`,`- وحدة المعالجة المركزية (CPU)`],
[`- Memory (main memory)`,`- الذاكرة (الذاكرة الرئيسية)`],
[`- Storage devices (such as disks and CDs)`,`- أجهزة التخزين (مثل الأقراص والـ CD)`],
[`- Input devices (such as the mouse and keyboard)`,`- أجهزة الإدخال (مثل الفأرة ولوحة المفاتيح)`],
[`- Output devices (such as monitors and printers)`,`- أجهزة الإخراج (مثل الشاشات والطابعات)`],
[`- Communication devices (such as modems and network interface cards)`,`- أجهزة الاتصال (مثل المودم وبطاقات الشبكة)`]
],
q:[
{k:'list', q:`List the major hardware components of a computer.`, a:`- A central processing unit (CPU)\n- Memory (main memory)\n- Storage devices (such as disks and CDs)\n- Input devices (such as the mouse and keyboard)\n- Output devices (such as monitors and printers)\n- Communication devices (such as modems and network interface cards)`, aa:`ستة: المعالج، الذاكرة، التخزين، الإدخال، الإخراج، الاتصال. اكتب مثالًا بجانب كل واحد.`, b:1, p:3, w:`قائمة مرقمة في السلايد`}
],
tr:[`الطابعة والشاشة = <b>إخراج</b>. الفأرة ولوحة المفاتيح = <b>إدخال</b>. المودم وبطاقة الشبكة (NIC) = <b>اتصال</b>. الأقراص والـ CD = <b>تخزين</b>.`]},

{n:9, t:`What is a computer? (bus)`, ta:`ما هو الحاسب؟ (الناقل Bus)`, i:2,
p:[
[`A computer’s components are interconnected by a subsystem called a bus.`,`مكونات الحاسب متصلة ببعضها عن طريق نظام فرعي اسمه الناقل (bus).`],
[`You can think of a bus as a sort of system of roads running among the computer’s components; data and power travel along the bus from one part of the computer to another.`,`تقدر تتخيل الناقل كشبكة طرق بين مكونات الحاسب؛ البيانات والطاقة تنتقل عبره من جزء إلى آخر.`],
[`In personal computers, the bus is built into the computer’s motherboard, which is a circuit case that connects all of the parts of a computer together.`,`في الحواسيب الشخصية، الناقل مبني داخل اللوحة الأم، وهي لوحة دوائر تربط كل أجزاء الحاسب ببعضها.`]
],
q:[
{k:'def', q:`What is a bus?`, a:`A bus is a subsystem that interconnects the computer’s components. Data and power travel along the bus from one part of the computer to another.`, aa:`نظام فرعي يربط مكونات الحاسب، تنتقل عبره البيانات والطاقة.`, b:2, p:2},
{k:'def', q:`What is the motherboard?`, a:`The motherboard is a circuit case that connects all of the parts of a computer together. The bus is built into it.`, aa:`لوحة دوائر تربط كل أجزاء الحاسب، والناقل مبني فيها.`, b:2, p:1}
]},

{n:10, t:`What is a Computer? (diagram)`, ta:`ما هو الحاسب؟ (رسم المكونات)`, i:1, img:1,
p:[[`A computer consists of a CPU, memory, hard disk, floppy disk, monitor, printer, and communication devices.`,`الحاسب يتكوّن من معالج، ذاكرة، قرص صلب، قرص مرن، شاشة، طابعة، وأجهزة اتصال.`],
[`# All components are connected by the Bus.`,`# كل المكونات متصلة بالناقل (Bus).`]]},

{n:11, t:`CPU`, ta:`وحدة المعالجة المركزية`, i:3,
p:[
[`The central processing unit (CPU) is the brain of a computer. It retrieves instructions from memory and executes them.`,`وحدة المعالجة المركزية (CPU) هي دماغ الحاسب. تجلب التعليمات من الذاكرة وتنفّذها.`],
[`The CPU usually has two components: a control unit and an arithmetic/logic unit.`,`المعالج عادة له جزآن: وحدة التحكم، ووحدة الحساب والمنطق.`],
[`The control unit controls and coordinates the actions of the other components.`,`وحدة التحكم تتحكم في أعمال المكونات الأخرى وتنسّقها.`],
[`The arithmetic/logic unit performs numeric operations (addition, subtraction, multiplication, division) and logical operations (comparisons).`,`وحدة الحساب والمنطق تنفّذ العمليات العددية (جمع، طرح، ضرب، قسمة) والعمليات المنطقية (المقارنات).`]
],
q:[
{k:'def', q:`Define the CPU.`, a:`The central processing unit (CPU) is the brain of a computer. It retrieves instructions from memory and executes them.`, aa:`دماغ الحاسب: يجلب التعليمات من الذاكرة وينفّذها.`, b:1, p:3},
{k:'list', q:`List the two components of the CPU and the job of each.`, a:`- **Control unit:** controls and coordinates the actions of the other components.\n- **Arithmetic/logic unit (ALU):** performs numeric operations (addition, subtraction, multiplication, division) and logical operations (comparisons).`, aa:`وحدة التحكم: تنسّق. وحدة الحساب والمنطق: تحسب وتقارن.`, b:1, p:3}
],
tr:[`المقارنات (comparisons) تنفذها <b>وحدة الحساب والمنطق ALU</b>، وليس وحدة التحكم.`,`المعالج يجلب التعليمات من <b>الذاكرة</b> (memory)، وليس من القرص مباشرة.`]},

{n:12, t:`CPU (speed)`, ta:`المعالج (السرعة)`, i:2,
p:[
[`Every computer has an internal clock, which emits electronic pulses at a constant rate.`,`كل حاسب له ساعة داخلية تُصدر نبضات إلكترونية بمعدل ثابت.`],
[`The CPU speed is measured in megahertz (MHz), with 1 megahertz equaling 1 million pulses per second.`,`سرعة المعالج تقاس بالميجاهرتز (MHz)، والميجاهرتز الواحد = مليون نبضة في الثانية.`],
[`The speed of the CPU has been improved continuously. If you buy a PC now, you can get an Intel Pentium 4 Processor at 3 gigahertz (1 gigahertz is 1000 megahertz).`,`سرعة المعالج تتحسن باستمرار. لو اشتريت حاسبًا الآن تقدر تحصل على معالج Intel Pentium 4 بسرعة 3 جيجاهرتز (الجيجاهرتز = 1000 ميجاهرتز).`]
],
tr:[`1 MHz = <b>مليون</b> نبضة في الثانية. 1 GHz = <b>1000</b> MHz.`,`سرعة المعالج تقاس بالـ <b>هرتز</b> (MHz / GHz)، وليس بالبايت.`]},

{n:13, t:`Memory`, ta:`الذاكرة`, i:3,
p:[
[`Memory is to store data and program instructions for CPU to execute.`,`الذاكرة لتخزين البيانات وتعليمات البرنامج لكي ينفّذها المعالج.`],
[`A memory unit is an ordered sequence of bytes, each holds eight bits.`,`وحدة الذاكرة سلسلة مرتبة من البايتات، كل بايت يحمل ثمانية بتات.`],
[`A program and its data must be brought to memory before they can be executed.`,`البرنامج وبياناته يجب أن يُنقلا إلى الذاكرة قبل أن يمكن تنفيذهما.`]
],
q:[
{k:'def', q:`What is memory used for?`, a:`Memory is to store data and program instructions for the CPU to execute. A memory unit is an ordered sequence of bytes, each holds eight bits.`, aa:`تخزّن البيانات والتعليمات التي سينفّذها المعالج. هي بايتات مرتبة، كل بايت 8 بتات.`, b:1, p:3}
],
tr:[`البايت = <b>8 بتات</b>.`,`البرنامج <b>يجب</b> أن يُنقل للذاكرة قبل تنفيذه.`]},

{n:14, t:`Memory (addresses and RAM)`, ta:`الذاكرة (العناوين و RAM)`, i:3, img:1,
p:[
[`Every byte in the memory has a unique address, as shown in Figure.`,`كل بايت في الذاكرة له عنوان فريد، كما في الشكل.`],
[`The address is used to locate the byte for storing and retrieving the data.`,`العنوان يُستخدم لتحديد مكان البايت عند تخزين البيانات واسترجاعها.`],
[`Since the bytes in the memory can be accessed in any order, the memory is also referred to as random-access memory (RAM).`,`ولأن بايتات الذاكرة يمكن الوصول إليها بأي ترتيب، تسمى الذاكرة أيضًا ذاكرة الوصول العشوائي (RAM).`],
[`# Figure: addresses 2000–2004 hold the encodings of ‘J’, ‘a’, ‘v’, ‘a’ and the number 3.`,`# الشكل: العناوين 2000 إلى 2004 تحمل ترميز الحروف J و a و v و a والرقم 3.`]
],
q:[
{k:'explain', q:`Why is memory called random-access memory (RAM)?`, a:`Because the bytes in the memory can be accessed in any order.`, aa:`لأن البايتات يمكن الوصول إليها بأي ترتيب.`, b:1, p:3}
],
tr:[`كل بايت له عنوان <b>فريد</b> (unique).`]},

{n:15, t:`How Data is Stored?`, ta:`كيف تُخزَّن البيانات؟`, i:2, img:1,
p:[
[`Data of various kinds, such as numbers, characters, and strings, are encoded as a series of bits (zeros and ones).`,`البيانات بأنواعها، مثل الأرقام والحروف والنصوص، تُرمَّز كسلسلة من البتات (أصفار وآحاد).`],
[`Computers use zeros and ones because digital devices have two stable states, which are referred to as zero and one by convention.`,`الحواسيب تستخدم الأصفار والآحاد لأن الأجهزة الرقمية لها حالتان مستقرتان، يُسمّيان صفرًا وواحدًا اصطلاحًا.`],
[`The programmers need not to be concerned about the encoding and decoding of data, which is performed automatically by the system based on the encoding scheme.`,`المبرمج لا يحتاج أن يهتم بترميز البيانات وفك ترميزها، فالنظام يقوم بها تلقائيًا حسب نظام الترميز.`],
[`The encoding scheme varies. For example, character ‘J’ is represented by 01001010 in one byte.`,`نظام الترميز يختلف. مثلًا الحرف J يُمثَّل بـ 01001010 في بايت واحد.`],
[`A small number such as three can be stored in a single byte. If computer needs to store a large number that cannot fit into a single byte, it uses a number of adjacent bytes.`,`رقم صغير مثل 3 يمكن تخزينه في بايت واحد. وإذا احتاج الحاسب لتخزين رقم كبير لا يتسع في بايت، يستخدم عدة بايتات متجاورة.`],
[`No two data can share or split a same byte. A byte is the minimum storage unit.`,`لا يمكن لبيانين أن يتشاركا أو يقتسما نفس البايت. البايت هو أصغر وحدة تخزين.`]
],
tr:[`<b>البايت</b> هو أصغر وحدة تخزين (minimum storage unit)، وليس البت.`,`لا يمكن لبيانين أن يتشاركا نفس البايت.`,`الحاسب يستخدم 0 و 1 لأن الأجهزة الرقمية لها <b>حالتان مستقرتان</b>.`]},

{n:16, t:`How Data is Stored? (sizes)`, ta:`كيف تُخزَّن البيانات؟ (الأحجام)`, i:1,
p:[[`A typical one-page word document might take 20 KB. Therefore, 1 MB can store 50 pages of documents and 1 GB can store 50,000 pages of documents.`,`مستند وورد من صفحة واحدة قد يأخذ 20 كيلوبايت. إذن 1 ميجابايت يخزن 50 صفحة، و1 جيجابايت يخزن 50,000 صفحة.`],
[`A typical two-hour high-resolution movie might take 8 GB, so it would require 160 GB to store 20 movies.`,`فيلم عالي الدقة مدته ساعتان قد يأخذ 8 جيجابايت، إذن تحتاج 160 جيجابايت لتخزين 20 فيلمًا.`]]},

{n:17, t:`Storage Devices`, ta:`أجهزة التخزين`, i:3,
p:[
[`Memory is volatile, because information is lost when the power is off.`,`الذاكرة متطايرة (volatile)، لأن المعلومات تضيع عند انقطاع الكهرباء.`],
[`Programs and data are permanently stored on storage devices and are moved to memory when the computer actually uses them.`,`البرامج والبيانات تُخزَّن بشكل دائم في أجهزة التخزين، وتُنقل إلى الذاكرة عندما يستخدمها الحاسب فعلًا.`],
[`There are three main types of storage devices: Magnetic Disk drives (hard disks and floppy disks), Optical disk drives (CD and DVD), and USB (Universal serial bus) flash drives.`,`هناك ثلاثة أنواع رئيسية لأجهزة التخزين: الأقراص المغناطيسية (الأقراص الصلبة والمرنة)، الأقراص الضوئية (CD و DVD)، وذاكرات الفلاش USB.`]
],
q:[
{k:'list', q:`List the three main types of storage devices.`, a:`- Magnetic disk drives (hard disks and floppy disks)\n- Optical disk drives (CD and DVD)\n- USB (Universal Serial Bus) flash drives`, aa:`مغناطيسية، ضوئية، فلاش USB.`, b:1, p:3},
{k:'explain', q:`Why is memory called volatile?`, a:`Because information is lost when the power is off.`, aa:`لأن المعلومات تضيع عند انقطاع الكهرباء.`, b:1, p:3},
{k:'diff', q:`What is the difference between memory and storage devices?`, tb:[[`Memory`,`Storage devices`],[`Volatile: information is lost when the power is off.`,`Store programs and data permanently.`],[`Holds programs and data while the computer uses them.`,`Programs and data are moved from them to memory when the computer uses them.`]], aa:`الذاكرة مؤقتة وتضيع بانقطاع الكهرباء، والتخزين دائم وينقل منه للذاكرة عند الاستخدام.`, b:2, p:2}
],
tr:[`الـ <b>ذاكرة</b> متطايرة (volatile)، والـ <b>تخزين</b> دائم (permanent).`,`الـ CD و DVD = أقراص <b>ضوئية</b> (Optical). الصلب والمرن = <b>مغناطيسية</b> (Magnetic).`]},

{n:18, t:`Output Devices: Monitor`, ta:`أجهزة الإخراج: الشاشة`, i:1,
p:[[`The monitor displays information (text and graphics). The resolution and dot pitch determine the quality of the display.`,`الشاشة تعرض المعلومات (نصوص ورسومات). الدقة (resolution) والمسافة بين النقاط (dot pitch) تحددان جودة العرض.`]],
tr:[`جودة العرض تحددها <b>resolution و dot pitch</b>.`]},

{n:19, t:`Communication Devices`, ta:`أجهزة الاتصال`, i:1,
p:[
[`A regular modem uses a phone line and can transfer data in a speed up to 56,000 bps (bits per second).`,`المودم العادي يستخدم خط الهاتف وينقل البيانات بسرعة تصل إلى 56,000 بت في الثانية.`],
[`A DSL (digital subscriber line) also uses a phone line and can transfer data in a speed 20 times faster than a regular modem.`,`الـ DSL (خط المشترك الرقمي) يستخدم خط الهاتف أيضًا، وينقل البيانات أسرع من المودم العادي بـ 20 مرة.`],
[`A cable modem uses the TV cable line maintained by the cable company. A cable modem is as fast as a DSL.`,`مودم الكابل يستخدم خط كابل التلفزيون التابع لشركة الكابل، وسرعته مثل سرعة DSL.`],
[`Network interface card (NIC) is a device to connect a computer to a local area network (LAN).`,`بطاقة الشبكة (NIC) جهاز يوصل الحاسب بشبكة محلية (LAN).`],
[`The LAN is commonly used in business, universities, and government organizations. A typical type of NIC, called 10BaseT, can transfer data at 10 mbps (million bits per second).`,`الشبكة المحلية شائعة في الشركات والجامعات والجهات الحكومية. نوع شائع من بطاقات الشبكة اسمه 10BaseT ينقل البيانات بسرعة 10 ميجابت في الثانية.`]
],
tr:[`المودم العادي حتى <b>56,000 bps</b>. الـ DSL أسرع منه <b>20 مرة</b>. مودم الكابل <b>بنفس سرعة</b> DSL.`,`الـ NIC يوصل الحاسب بشبكة <b>LAN</b>.`]},

{n:20, t:`What is a computer program?`, ta:`ما هو برنامج الحاسب؟`, i:3,
p:[
[`Computer programs, known as software, are instructions that tell a computer what to do.`,`برامج الحاسب، المعروفة بالبرمجيات، هي تعليمات تخبر الحاسب ماذا يفعل.`],
[`A sequence of processor instructions designed to achieve a specific purpose.`,`سلسلة من تعليمات المعالج مصممة لتحقيق غرض محدد.`],
[`The instructions are executed sequentially.`,`التعليمات تُنفَّذ بالتتابع (واحدة بعد الأخرى).`],
[`Each instruction has a numerical code.`,`كل تعليمة لها رمز رقمي.`]
],
q:[
{k:'def', q:`What is a computer program?`, a:`Computer programs, known as software, are instructions that tell a computer what to do. A program is a sequence of processor instructions designed to achieve a specific purpose.`, aa:`تعليمات تخبر الحاسب ماذا يفعل؛ سلسلة تعليمات لتحقيق غرض محدد.`, b:1, p:3}
],
tr:[`التعليمات تُنفذ <b>بالتتابع</b> (sequentially).`]},

{n:21, t:`Programming Languages`, ta:`لغات البرمجة`, i:2,
p:[
[`Computers do not understand human languages, so programs must be written in a language a computer can use.`,`الحواسيب لا تفهم لغات البشر، لذلك يجب أن تُكتب البرامج بلغة يستطيع الحاسب استخدامها.`],
[`There are hundreds of programming languages, and they were developed to make the programming process easier for people.`,`هناك مئات لغات البرمجة، وطُوّرت لتجعل عملية البرمجة أسهل على الناس.`],
[`However, all programs must be converted into the instructions the computer can execute.`,`لكن كل البرامج يجب أن تُحوَّل إلى تعليمات يستطيع الحاسب تنفيذها.`]
]},

{n:22, t:`Programming Languages (overview)`, ta:`لغات البرمجة (نظرة عامة)`, i:3,
p:[
[`Machine Language    Assembly Language    High-Level Language`,`لغة الآلة    لغة التجميع    اللغة عالية المستوى`],
[`Computers understand only machine language.`,`الحواسيب لا تفهم إلا لغة الآلة.`],
[`- Every processor has its own machine language.`,`- كل معالج له لغة آلة خاصة به.`],
[`- Basically looks like a sequence of 1’s and 0’s.`,`- تبدو أساسًا كسلسلة من الآحاد والأصفار.`],
[`- Very inconvenient to work with and non intuitive.`,`- صعبة جدًا في التعامل وغير بديهية.`],
[`All other computer languages were created for human convenience`,`كل لغات الحاسب الأخرى أُنشئت لراحة البشر`],
[`- The computer does not understand Java.`,`- الحاسب لا يفهم جافا.`],
[`- Must be converted into machine language.`,`- يجب أن تُحوَّل إلى لغة الآلة.`]
],
q:[
{k:'list', q:`List the three types (levels) of programming languages.`, a:`- Machine language\n- Assembly language\n- High-level language`, aa:`الآلة، التجميع، عالية المستوى.`, b:1, p:3}
],
tr:[`الحاسب يفهم <b>لغة الآلة فقط</b>. الحاسب <b>لا يفهم جافا</b> مباشرة.`,`لغة الآلة <b>تختلف</b> من معالج لآخر.`]},

{n:23, t:`Machine Language`, ta:`لغة الآلة`, i:3,
p:[
[`A computer’s native language, which differs among different types of computers, is its machine language—a set of built-in primitive instructions.`,`اللغة الأصلية للحاسب، وتختلف بين أنواع الحواسيب، هي لغة الآلة: مجموعة من التعليمات البدائية المبنية فيه.`],
[`These instructions are in the form of binary code, so if you want to give a computer an instruction in its native language, you have to enter the instruction as binary code.`,`هذه التعليمات على شكل كود ثنائي، فإذا أردت أن تعطي الحاسب تعليمة بلغته الأصلية، يجب أن تدخلها ككود ثنائي.`],
[`For example, to add two numbers, you might have to write an instruction in binary code, like this:`,`مثلًا، لجمع رقمين قد تحتاج أن تكتب تعليمة بالكود الثنائي هكذا:`],
[`$1101101010011010`,`تعليمة جمع مكتوبة بالأصفار والآحاد.`]
],
q:[
{k:'def', q:`Define machine language.`, a:`Machine language is a computer’s native language, which differs among different types of computers. It is a set of built-in primitive instructions in the form of binary code.`, aa:`لغة الحاسب الأصلية، تختلف بين الأجهزة، تعليمات بدائية بالكود الثنائي.`, b:1, p:3}
]},

{n:24, t:`Assembly Language`, ta:`لغة التجميع`, i:3,
p:[
[`Programs written in machine language are very difficult to read and modify.`,`البرامج المكتوبة بلغة الآلة صعبة جدًا في القراءة والتعديل.`],
[`For this reason, assembly language was created in the early days of computing as an alternative to machine languages.`,`لهذا السبب أُنشئت لغة التجميع في بدايات الحوسبة كبديل للغات الآلة.`],
[`Assembly language uses a short descriptive word to represent each of the machine-language instructions.`,`لغة التجميع تستخدم كلمة وصفية قصيرة لتمثيل كل تعليمة من تعليمات لغة الآلة.`],
[`For example, add typically means to add numbers and sub means to subtract numbers.`,`مثلًا add تعني عادة جمع الأرقام، و sub تعني طرحها.`],
[`To add the numbers 2 and 3 and get the result, you might write an instruction in assembly code like this:`,`لجمع الرقمين 2 و 3 والحصول على الناتج قد تكتب تعليمة تجميع هكذا:`],
[`$add 2, 3, result`,`اجمع 2 و 3 وضع الناتج في result.`]
],
q:[
{k:'def', q:`Define assembly language.`, a:`Assembly language uses a short descriptive word to represent each of the machine-language instructions. For example, add means to add numbers and sub means to subtract numbers.`, aa:`لغة تستخدم كلمة وصفية قصيرة لكل تعليمة من لغة الآلة، مثل add و sub.`, b:1, p:3}
]},

{n:25, t:`Assembly Language (assembler)`, ta:`لغة التجميع (المجمِّع)`, i:3,
p:[
[`Assembly languages were developed to make programming easier.`,`لغات التجميع طُوّرت لتجعل البرمجة أسهل.`],
[`However, because the computer cannot execute assembly language, another program—called an assembler—is used to translate assembly-language programs into machine code.`,`لكن لأن الحاسب لا يستطيع تنفيذ لغة التجميع، يُستخدم برنامج آخر اسمه المجمِّع (assembler) لترجمة برامج التجميع إلى كود الآلة.`]
],
q:[
{k:'def', q:`What is an assembler?`, a:`An assembler is a program that is used to translate assembly-language programs into machine code.`, aa:`برنامج يترجم برامج لغة التجميع إلى كود الآلة.`, b:1, p:3}
],
tr:[`الـ <b>assembler</b> يترجم من <b>التجميع</b>. الـ compiler والـ interpreter يترجمان من <b>اللغة عالية المستوى</b>.`]},

{n:26, t:`High-Level Language`, ta:`اللغة عالية المستوى`, i:3,
p:[
[`In the 1950s, a new generation of programming languages known as high-level languages emerged.`,`في الخمسينيات ظهر جيل جديد من لغات البرمجة يُعرف باللغات عالية المستوى.`],
[`They are platform independent, which means that you can write a program in a high-level language and run it in different types of machines.`,`هي مستقلة عن المنصة، أي تقدر تكتب برنامجًا بلغة عالية المستوى وتشغّله على أنواع مختلفة من الأجهزة.`],
[`High-level languages are English-like and easy to learn and use.`,`اللغات عالية المستوى تشبه الإنجليزية، وسهلة التعلم والاستخدام.`]
],
q:[
{k:'def', q:`Define high-level languages.`, a:`High-level languages are English-like and easy to learn and use. They are platform independent, which means that you can write a program in a high-level language and run it in different types of machines.`, aa:`لغات تشبه الإنجليزية وسهلة، ومستقلة عن المنصة (يعمل البرنامج على أجهزة مختلفة).`, b:1, p:3},
{k:'diff', q:`Compare machine language, assembly language and high-level language.`, tb:[[`Machine language`,`Assembly language`,`High-level language`],[`Binary code (1’s and 0’s).`,`Short descriptive words (add, sub).`,`English-like statements.`],[`The computer’s native language; differs among computers.`,`Translated to machine code by an assembler.`,`Translated by a compiler or an interpreter.`],[`Very difficult to read and modify.`,`Easier than machine language.`,`Easy to learn and use; platform independent.`]], aa:`الآلة: أصفار وآحاد وصعبة. التجميع: كلمات قصيرة ويحتاج assembler. عالية المستوى: تشبه الإنجليزية ومستقلة عن المنصة.`, b:2, p:2, w:`السلايدات تعرض الثلاثة جنبًا إلى جنب في كل صفحة`}
],
tr:[`اللغات عالية المستوى ظهرت في <b>الخمسينيات</b> (1950s).`,`<b>Platform independent</b> = يعمل على أنواع مختلفة من الأجهزة.`]},

{n:27, t:`High-Level Language (statements)`, ta:`اللغة عالية المستوى (الجمل)`, i:2,
p:[
[`The instructions in a high-level programming language are called statements.`,`التعليمات في لغة البرمجة عالية المستوى تسمى جملًا (statements).`],
[`Here, for example, is a high-level language statement that computes the area of a circle with a radius of 5:`,`هذا مثال لجملة بلغة عالية المستوى تحسب مساحة دائرة نصف قطرها 5:`],
[`$area = 5 * 5 * 3.14159;`,`المساحة = 5 × 5 × 3.14159`]
],
q:[
{k:'def', q:`What is a statement?`, a:`The instructions in a high-level programming language are called statements.`, aa:`تعليمات اللغة عالية المستوى تسمى statements.`, b:1, p:2}
]},

{n:28, t:`Popular High-Level Languages`, ta:`لغات عالية المستوى مشهورة`, i:2, img:1,
p:[
[`**Ada:** Named for Ada Lovelace. Developed for the Department of Defense and used mainly in defense projects.`,`**Ada:** سُمّيت باسم Ada Lovelace. طُوّرت لوزارة الدفاع وتُستخدم غالبًا في مشاريع الدفاع.`],
[`**BASIC:** Beginner’s All-purpose Symbolic Instruction Code. Designed to be learned and used easily by beginners.`,`**BASIC:** صُممت ليتعلمها المبتدئون ويستخدموها بسهولة.`],
[`**C:** Developed at Bell Laboratories. Combines the power of an assembly language with the ease of use and portability of a high-level language.`,`**C:** طُوّرت في مختبرات Bell. تجمع قوة لغة التجميع مع سهولة وقابلية نقل اللغة عالية المستوى.`],
[`**C++:** an object-oriented language, based on C.`,`**C++:** لغة كائنية، مبنية على C.`],
[`**C#:** Pronounced “C Sharp.” A hybrid of Java and C++, developed by Microsoft.`,`**C#:** تُنطق «سي شارب». خليط من جافا و C++، طوّرتها مايكروسوفت.`],
[`**COBOL:** COmmon Business Oriented Language. Used for business applications.`,`**COBOL:** لتطبيقات الأعمال.`],
[`**FORTRAN:** FORmula TRANslation. Popular for scientific and mathematical applications.`,`**FORTRAN:** للتطبيقات العلمية والرياضية.`],
[`**Java:** Developed by Sun Microsystems, now part of Oracle. Widely used for developing platform-independent Internet applications.`,`**Java:** طوّرتها Sun Microsystems، والآن جزء من Oracle. تُستخدم كثيرًا لتطوير تطبيقات إنترنت مستقلة عن المنصة.`],
[`**Pascal:** Named for Blaise Pascal. A simple, structured, general-purpose language primarily for teaching programming.`,`**Pascal:** سُمّيت باسم Blaise Pascal. لغة بسيطة منظمة عامة الغرض، أساسًا لتعليم البرمجة.`],
[`**Python:** A simple general-purpose scripting language good for writing short programs.`,`**Python:** لغة سكربت بسيطة عامة الغرض، جيدة لكتابة البرامج القصيرة.`],
[`**Visual Basic:** Developed by Microsoft; enables programmers to rapidly develop graphical user interfaces.`,`**Visual Basic:** طوّرتها مايكروسوفت؛ تسمح بتطوير واجهات رسومية بسرعة.`]
],
tr:[`COBOL = <b>أعمال</b>. FORTRAN = <b>علمية ورياضية</b>. Ada = <b>الدفاع</b>. BASIC = <b>المبتدئين</b>. Pascal = <b>تعليم البرمجة</b>.`,`Java من <b>Sun Microsystems</b> (الآن Oracle). C# و Visual Basic من <b>Microsoft</b>. C من <b>Bell Laboratories</b>.`,`C++ مبنية على <b>C</b>. C# خليط من <b>Java و C++</b>.`]},

{n:29, t:`Interpreting/Compiling Source Code`, ta:`تفسير وترجمة الكود المصدري`, i:3,
p:[
[`A program written in a high-level language is called a source program or source code.`,`البرنامج المكتوب بلغة عالية المستوى يسمى برنامجًا مصدريًا أو كودًا مصدريًا.`],
[`Because a computer cannot execute a source program, a source program must be translated into machine code for execution.`,`لأن الحاسب لا يستطيع تنفيذ البرنامج المصدري، يجب أن يُترجم إلى كود الآلة لكي يُنفَّذ.`],
[`The translation can be done using another programming tool called an interpreter or a compiler.`,`الترجمة تتم باستخدام أداة برمجية أخرى اسمها المفسِّر (interpreter) أو المترجم (compiler).`]
],
q:[
{k:'def', q:`What is source code?`, a:`A program written in a high-level language is called a source program or source code.`, aa:`البرنامج المكتوب بلغة عالية المستوى.`, b:1, p:3}
]},

{n:30, t:`Interpreting Source Code`, ta:`تفسير الكود المصدري`, i:3, img:1,
p:[
[`An interpreter reads one statement from the source code, translates it to the machine code or virtual machine code, and then executes it right away, as shown in the following figure.`,`المفسِّر يقرأ جملة واحدة من الكود المصدري، يترجمها إلى كود الآلة أو كود الآلة الافتراضية، ثم ينفّذها فورًا، كما في الشكل.`],
[`Note that a statement from the source code may be translated into several machine instructions.`,`لاحظ أن جملة واحدة من الكود المصدري قد تُترجم إلى عدة تعليمات آلة.`]
],
q:[
{k:'def', q:`Define an interpreter.`, a:`An interpreter reads one statement from the source code, translates it to the machine code or virtual machine code, and then executes it right away.`, aa:`يقرأ جملة واحدة، يترجمها، وينفذها فورًا.`, b:1, p:3}
]},

{n:31, t:`Compiling Source Code`, ta:`ترجمة الكود المصدري`, i:3, img:1,
p:[[`A compiler translates the entire source code into a machine-code file, and the machine-code file is then executed, as shown in the following figure.`,`المترجم (compiler) يترجم الكود المصدري كله إلى ملف بكود الآلة، ثم يُنفَّذ ملف كود الآلة، كما في الشكل.`]],
q:[
{k:'def', q:`Define a compiler.`, a:`A compiler translates the entire source code into a machine-code file, and the machine-code file is then executed.`, aa:`يترجم الكود كله إلى ملف كود آلة، ثم يُنفَّذ الملف.`, b:1, p:3},
{k:'diff', q:`What is the difference between an interpreter and a compiler?`, tb:[[`Interpreter`,`Compiler`],[`Reads one statement at a time.`,`Translates the entire source code.`],[`Translates the statement and executes it right away.`,`Produces a machine-code file, then the file is executed.`]], aa:`المفسّر: جملة جملة وينفذ فورًا. المترجم: الكود كله إلى ملف، ثم ينفذ الملف.`, b:1, p:3, w:`السلايدان 30 و 31 متتاليان بنفس الصياغة`}
],
tr:[`المفسّر يعمل <b>جملة جملة</b>. المترجم يترجم <b>الكود كله</b> مرة واحدة.`]}
]});

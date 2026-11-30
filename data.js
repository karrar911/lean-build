/* All plan content, English + Arabic. anim = movement drawing key, vid = YouTube id. */
const T = (en, ar) => ({ en, ar });

window.VIDS = {"pullup":"Hdc7Mw6BIEE","rowchest":"ro2vfHfD0DQ","ohp":"rO_iEImwHyo","lateral":"v_ZkxWzYnMc","facepull":"3pToT5_DUiY","ezcurl":"zG2xJ0Q5QtI","hacksquat":"fE5BWPy7uRc","rdl":"_oyxCn2iSjU","bulgarian":"SkNsa3eBwLA","legcurl":"i6m3Vp9H40Y","calf":"-qsRtp_PbVM","backext":"OMb1VFQK9Tk","dips":"KoS_NMmuxMM","pike":"lIZ_C4VJnmc","cablelateral":"BGw_YA3KiHs","tricepoh":"u4sEGN7FlzQ","lsit":"HxDP7SqggpI","explosive":"DpAoHo3T3f0","frontlever":"AGhb8V8M758","pulldown":"O94yEoGXtBY","bbrow":"axoeDmW0oAY","reardelt":"0GSu6Z-Oj7U","inclinecurl":"DCe8f6vMe9A","deadlift":"MBbyAqvTNkU","legpress":"K5n2vg3oZa4","legext":"ljO4jkwv8wQ","lunge":"Pbmj6xPo-Hw","hollow":"HAfUt2Cco74","legraise":"Pr1ieGZ5atk","chintuck":"u8C5LgpK3r4","thoracic":"BNKLoFZqFGk","wallangel":"1UU4VvklQ44","pecstretch":"CEQMx4zFwYs","birddog":"S1QbyYZaXIg","sideplank":"NXr4Fw8q60o","curlup":"I_drRVYlHbc","bridge":"L9KZfxT654Y","deadhang":"lR6fl7q2C5k","muscleup":"6pPrCjNfSYg","handstand":"lGIFTWsBXdw","hspu":"JF17btuY04c","pistol":"vq5-vdgJc0I","inclinedb":"OC7Qs_SAO2E","bench":"4Y2ZdHCOXok","hammer":"8XLxfXROrTo","pullapart":"bYsgk9SrJ48"};

window.UI = {
  eyebrow: T("Lean bulk · Gym + calisthenics", "تضخيم نظيف · حديد + كالستنكس"),
  title: T("Lean Build Plan", "خطة البناء النظيف"),
  lede: T("Your full program: five training days, the lifts worth tracking, calisthenics skill ladders, a daily posture routine and a nutrition course. Every exercise has a moving demo and a coach video.",
          "خطتك الكاملة: خمس أيام تمرين، أهم التمارين اللي تتطور عليها، مراحل مهارات الكالستنكس، روتين يومي للوضعية، وكورس تغذية. كل تمرين وياه رسمة متحركة وفيديو شرح من مدرب."),
  stats: [[T("Age","العمر"),"21"],[T("Height","الطول"),T("180 cm","180 سم")],[T("Now","الحين"),T("58 kg","58 كغ")],[T("Target","الهدف"),T("68–70 kg","68–70 كغ")],[T("Timeline","المدة"),T("12–24 months","12–24 شهر")]],
  tabs: { program: T("Program","البرنامج"), lifts: T("Key Lifts","أهم التمارين"), skills: T("Skills","المهارات"), posture: T("Posture","الوضعية"), nutrition: T("Nutrition","التغذية") },
  langBtn: T("عربي", "English"),
  start: T("Start","البداية"), rest: T("Rest","الراحة"), progress: T("Progress","التطور"), fixes: T("Fixes","يعالج"),
  demo: T("Demo","رسمة"), video: T("Video","فيديو"),
  tapPlay: T("Tap to play here","اضغط للتشغيل هنا"),
  offlineVid: T("The video needs internet. The moving demo works offline.","الفيديو يحتاج إنترنت. الرسمة المتحركة تشتغل بدون إنترنت."),
  openYt: T("Open on YouTube","افتح على يوتيوب"),
  noEmbed: T("Videos can't play inside this view. Open the installed app, or watch on YouTube.","الفيديو ما يشتغل داخل هذي الصفحة. افتح التطبيق المثبت، أو شوفه على يوتيوب."),
  min: T("min","د"), sec: T("s","ث"),
  install: T("Install on iPhone: open in Safari → Share → Add to Home Screen. It then works offline.","للتثبيت على الآيفون: افتحها بـ Safari ← زر المشاركة ← إضافة إلى الشاشة الرئيسية. بعدها تشتغل بدون إنترنت."),
  offlineReady: T("Saved for offline use","محفوظة للاستخدام بدون إنترنت"),
  footer: T("Videos are from independent coaches on YouTube. This plan is general guidance, not medical advice.","الفيديوهات من مدربين على يوتيوب. هذي الخطة إرشادات عامة وليست استشارة طبية.")
};

window.PROGRAM = {
  h: T("Training program","برنامج التمرين"),
  p: T("Five days a week. Pulling volume is double the pushing volume to fix forward shoulders. Side delts are trained three times a week because they create the width you want.",
       "خمس أيام بالأسبوع. تمارين السحب ضعف تمارين الدفع حتى تتعدل الأكتاف المتقدمة. الكتف الجانبي يتمرن ثلاث مرات بالأسبوع لأنه هو اللي يعطيك العرض."),
  week: [[T("Sat","السبت"),T("Upper A","علوي A"),"red"],[T("Sun","الأحد"),T("Lower A","سفلي A"),"blue"],[T("Mon","الإثنين"),T("Rest","راحة"),""],[T("Tue","الثلاثاء"),T("Upper B","علوي B"),"yellow"],[T("Wed","الأربعاء"),T("Pull + Skills","سحب + مهارات"),"green"],[T("Thu","الخميس"),T("Legs + Core","رجل + بطن"),"white"],[T("Fri","الجمعة"),T("Rest","راحة"),""]],
  rules: [
    [T("Stop 1–2 reps short","وقف قبل الفشل بعدة أو عدتين"),T("End every set when you could do only 1–2 more clean reps. No grinding, no failure on big lifts.","كل مجموعة توقفها وأنت تقدر تسوي عدة أو عدتين بعد بشكل نظيف. لا توصل للفشل بالتمارين الكبيرة.")],
    [T("Double progression","التطور المزدوج"),T("Hit the top of the rep range on every set, then add weight next session (2.5 kg upper body, 5–10 kg legs).","لما توصل للحد الأعلى من العدات بكل المجموعات، زيد الوزن بالحصة الجاية (2.5 كغ للجزء العلوي، 5–10 كغ للرجل).")],
    [T("Log everything","سجّل كل شي"),T("Use Hevy or Strong. If a number hasn't moved in 3 weeks, eat more or sleep better before changing exercises.","استخدم تطبيق Hevy أو Strong. إذا رقم ما تحرك 3 أسابيع، زيد أكلك أو نومك قبل ما تغير التمرين.")],
    [T("Rest times","أوقات الراحة"),T("Big lifts 2–3 min. Isolation 60–90 s. Holds and skills 2 min.","التمارين الكبيرة 2–3 دقائق. تمارين العزل 60–90 ثانية. الثبات والمهارات دقيقتين.")],
    [T("Warm-up (8 min)","الإحماء (8 دقائق)"),T("3 min bike, band pull-aparts ×20, then 2 lighter sets of the first exercise.","3 دقائق دراجة، Band Pull-Aparts ×20، وبعدها مجموعتين خفاف من أول تمرين.")],
    [T("Cardio","الكارديو"),T("Keep it to 10 min easy walking after training. You need the calories for growth.","خليه 10 دقائق مشي خفيف بعد التمرين وبس. تحتاج السعرات حتى تكبر.")]
  ],
  exam: [T("Exam weeks / low motivation","أيام الامتحانات / قلة الخلق"),T("Drop to 3 days (Upper A, Lower A, Pull + Skills), 45 min each. Keep eating the same. On a bad day do only the first two exercises and leave. Never miss two sessions in a row.","انزل لـ3 أيام (علوي A، سفلي A، سحب + مهارات)، 45 دقيقة لكل حصة. الأكل يبقى نفسه. باليوم اللي ما عندك خلق، سوِّ أول تمرينين بس وارجع. لا تفوّت حصتين ورا بعض أبداً.")]
};

const R = (lo, hi, u) => ({ lo, hi, u });
window.DAYS = [
 { key: T("Upper A","علوي A"), plate: "red", sub: T("Pull focus + shoulders","تركيز سحب + أكتاف"), ex: [
  { anim:"pullup", vid:"pullup", name:T("Pull-up","العقلة"), rx:"4 × 6–10", start:T("Bodyweight","وزن الجسم"), rest:R(2,3,"m"),
    cue:T("Start from a dead hang, pull chest toward the bar, ribs down, no swinging.","ابدأ من تعليق كامل، اسحب صدرك للبار، القفص الصدري لتحت، بدون تأرجح."),
    prog:T("At 4 × 10 add 2.5 kg on a dip belt.","لما توصل 4 × 10 ضيف 2.5 كغ بحزام.") },
  { anim:"rowchest", vid:"rowchest", name:T("Chest-Supported Dumbbell Row","تجديف دمبل مسنود على الصدر"), rx:"3 × 8–12", start:T("14–16 kg / hand","14–16 كغ لكل يد"), rest:R(2,2,"m"),
    cue:T("Chest on a 30–45° bench. Drive elbows toward your hips, pause 1 s at the top.","صدرك على بنش مايل 30–45°. اسحب الكوع باتجاه الورك، وثبّت ثانية فوق."),
    prog:T("Top of range → next dumbbell.","توصل الحد الأعلى ← الدمبل اللي بعده.") },
  { anim:"incline", vid:"inclinedb", name:T("Incline Dumbbell Press","ضغط دمبل مايل"), rx:"3 × 6–10", start:T("14 kg / hand","14 كغ لكل يد"), rest:R(2,3,"m"),
    cue:T("30° bench. Shoulder blades back and down, lower to the upper chest, elbows ~45°.","بنش 30°. لوح الكتف لورا ولتحت، نزّل للصدر العلوي، الكوع تقريباً 45°."),
    prog:T("Top of range → next dumbbell.","توصل الحد الأعلى ← الدمبل اللي بعده.") },
  { anim:"ohp", vid:"ohp", name:T("Seated Dumbbell Shoulder Press","ضغط أكتاف دمبل جالس"), rx:"3 × 8–10", start:T("12 kg / hand","12 كغ لكل يد"), rest:R(2,2,"m"),
    cue:T("Back on the pad, ribs down, press up and slightly in. Don't arch.","ظهرك على المسند، القفص لتحت، ادفع لفوق وللداخل شوي. لا تقوّس ظهرك."),
    prog:T("Top of range → next dumbbell.","توصل الحد الأعلى ← الدمبل اللي بعده.") },
  { anim:"lateral", vid:"lateral", name:T("Lateral Raise","رفرفة جانبي"), rx:"3 × 12–20", start:T("6–8 kg / hand","6–8 كغ لكل يد"), rest:R(60,90,"s"),
    cue:T("Lead with the elbows, slight forward lean, stop at shoulder height. Slow down.","الكوع يقود الحركة، ميلان خفيف لقدام، وقف بمستوى الكتف. نزّل ببطء."),
    prog:T("Add reps first, then weight.","زيد العدات أول، بعدين الوزن.") },
  { anim:"facepull", vid:"facepull", name:T("Face Pull","فيس بول"), rx:"3 × 15–20", start:T("Light","خفيف"), rest:R(60,60,"s"),
    cue:T("Rope to forehead, pull the ends apart, thumbs back. Squeeze rear delts.","الحبل باتجاه الجبهة، افتح الطرفين، الإبهام لورا. اعصر الكتف الخلفي."),
    prog:T("Form over load, always.","التكنيك أهم من الوزن دائماً.") },
  { anim:"ezcurl", vid:"ezcurl", name:T("EZ-Bar Curl","بايسبس بار EZ"), rx:"2 × 10–12", start:T("20 kg","20 كغ"), rest:R(60,90,"s"),
    cue:T("Elbows pinned, full stretch at the bottom, no hip swing.","الكوع ثابت، فرد كامل تحت، بدون مرجحة."),
    prog:T("Add 2.5 kg at top of range.","ضيف 2.5 كغ لما توصل الحد الأعلى.") }
 ]},
 { key: T("Lower A","سفلي A"), plate: "blue", sub: T("Leg size + lower back","حجم الرجل + أسفل الظهر"), ex: [
  { anim:"hacksquat", vid:"hacksquat", name:T("Hack Squat","هاك سكوات"), rx:"4 × 8–12", start:T("140 kg","140 كغ"), rest:R(2,3,"m"),
    cue:T("3-second lowering, go as deep as you can with heels down, no bouncing. Lower weight and deeper reps build more size.","نزول 3 ثواني، انزل أعمق ما تقدر والكعب على الأرض، بدون ارتداد. وزن أقل ومدى أعمق يبني حجم أكثر."),
    prog:T("At 4 × 12 add 10 kg.","لما توصل 4 × 12 ضيف 10 كغ.") },
  { anim:"rdl", vid:"rdl", name:T("Romanian Deadlift","رومانيان ديدلفت"), rx:"3 × 8–10", start:T("40 kg","40 كغ"), rest:R(2,3,"m"),
    cue:T("Soft knees, push hips back, bar slides down the thighs, flat back. Stop when hips can't go further back.","ركبة مثنية شوي، ادفع الورك لورا، البار ينزل لاصق بالفخذ، ظهر مستقيم. وقف لما الورك ما يقدر يروح لورا أكثر."),
    prog:T("At 3 × 10 add 5 kg.","لما توصل 3 × 10 ضيف 5 كغ.") },
  { anim:"bulgarian", vid:"bulgarian", name:T("Bulgarian Split Squat","بلغاري سبليت سكوات"), rx:"3 × 10–12", start:T("Bodyweight → 8 kg DBs","وزن الجسم ← دمبل 8 كغ"), rest:R(90,90,"s"),
    cue:T("Rear foot on bench, front foot far enough that the knee tracks over toes. Slight forward lean for glutes.","الرجل الخلفية على البنش، الأمامية بعيدة كفاية حتى الركبة تمشي فوق الأصابع. ميلان خفيف لقدام للأرداف."),
    prog:T("Add dumbbells once bodyweight is easy.","ضيف دمبلات لما يصير وزن الجسم سهل.") },
  { anim:"legcurl", vid:"legcurl", name:T("Leg Curl","ليق كيرل"), rx:"3 × 10–15", start:T("Machine","جهاز"), rest:R(60,90,"s"),
    cue:T("Control the way down, full stretch, pause at the top.","تحكم بالنزول، فرد كامل، وثبّت فوق."),
    prog:T("Top of range → next pin.","توصل الحد الأعلى ← الوزن اللي بعده.") },
  { anim:"calf", vid:"calf", name:T("Standing Calf Raise","سمانة واقف"), rx:"4 × 10–15", start:T("Machine","جهاز"), rest:R(60,60,"s"),
    cue:T("2-second pause in the deep stretch at the bottom, full rise at top.","ثبات ثانيتين بالأسفل بأقصى مطّ، وارتفاع كامل فوق."),
    prog:T("Top of range → add load.","توصل الحد الأعلى ← زيد الوزن.") },
  { anim:"backext", vid:"backext", name:T("Back Extension (45°)","تمديد ظهر 45°"), rx:"3 × 12–15", start:T("Bodyweight","وزن الجسم"), rest:R(60,90,"s"),
    cue:T("Hinge from the hips, squeeze glutes at the top, don't hyperextend.","انثني من الورك، اعصر الأرداف فوق، لا تقوّس ظهرك لورا زيادة."),
    prog:T("At 3 × 15, hold a 5 kg plate.","لما توصل 3 × 15 امسك صحن 5 كغ.") }
 ]},
 { key: T("Upper B","علوي B"), plate: "yellow", sub: T("Push + calisthenics","دفع + كالستنكس"), ex: [
  { anim:"bench", vid:"bench", name:T("Barbell Bench Press","بنش برس بار"), rx:"3 × 5–8", start:T("35 kg","35 كغ"), rest:R(2,3,"m"),
    cue:T("Shoulder blades pinched, feet planted, bar to lower chest, press back over shoulders.","لوح الكتف مضموم، الرجل ثابتة بالأرض، البار ينزل لأسفل الصدر، وادفع باتجاه الأكتاف."),
    prog:T("At 3 × 8 add 2.5 kg.","لما توصل 3 × 8 ضيف 2.5 كغ.") },
  { anim:"dip", vid:"dips", name:T("Dips","ديبس"), rx:"3 × 6–10", start:T("Bodyweight","وزن الجسم"), rest:R(2,2,"m"),
    cue:T("Slight forward lean, go down until elbows reach ~90°. Skip if the front of the shoulder hurts.","ميلان خفيف لقدام، انزل لين الكوع يصير تقريباً 90°. اتركه إذا قدام الكتف يوجعك."),
    prog:T("At 3 × 10 add weight on a belt.","لما توصل 3 × 10 ضيف وزن بحزام.") },
  { anim:"pike", vid:"pike", name:T("Pike Push-up","بايك بوش أب"), rx:"3 × 6–10", start:T("Bodyweight","وزن الجسم"), rest:R(2,2,"m"),
    cue:T("Hips high, head goes forward of the hands, making a triangle. This leads to the handstand push-up.","الورك عالي، الراس ينزل قدام اليدين ويصير مثلث. هذا يوصلك للهاندستاند بوش أب."),
    prog:T("Raise feet on a box as it gets easy.","ارفع رجلك على صندوق لما يصير سهل.") },
  { anim:"cablelateral", vid:"cablelateral", name:T("Cable Lateral Raise","رفرفة جانبي كيبل"), rx:"4 × 12–20", start:T("Light","خفيف"), rest:R(60,60,"s"),
    cue:T("Cable from the side, arm slightly bent, raise out to shoulder height.","الكيبل من الجنب، الذراع مثنية شوي، ارفع لمستوى الكتف."),
    prog:T("Reps first, then weight.","العدات أول، بعدين الوزن.") },
  { anim:"tricepoh", vid:"tricepoh", name:T("Overhead Cable Triceps Extension","ترايسبس كيبل فوق الراس"), rx:"3 × 10–15", start:T("Moderate","متوسط"), rest:R(60,90,"s"),
    cue:T("Face away from the cable, deep stretch behind the head, lock out fully.","ظهرك للكيبل، مطّ كامل ورا الراس، وافرد كامل."),
    prog:T("Top of range → next pin.","توصل الحد الأعلى ← الوزن اللي بعده.") },
  { anim:"lsit", vid:"lsit", name:T("L-Sit Hold","ثبات L-Sit"), rx:T("3 × max hold","3 × أقصى ثبات"), start:T("Bodyweight","وزن الجسم"), rest:R(2,2,"m"),
    cue:T("On parallettes or dip bars. Shoulders pushed down, legs locked straight. Tuck the knees if needed.","على باراليت أو بار الديبس. الأكتاف مدفوعة لتحت، الرجل مفرودة. اثنِ الركبة إذا احتجت."),
    prog:T("See the Skills tab.","شوف قسم المهارات.") }
 ]},
 { key: T("Pull + Skills","سحب + مهارات"), plate: "green", sub: T("Back width + muscle-up / front lever","عرض الظهر + مسل أب / فرونت ليفر"), ex: [
  { anim:"explosive", vid:"explosive", name:T("Explosive Pull-up","عقلة انفجارية"), rx:"4 × 3–5", start:T("Bodyweight","وزن الجسم"), rest:R(2,3,"m"),
    cue:T("Pull as high and fast as possible, aim for chest or belly to the bar. This builds the muscle-up.","اسحب لأعلى ما تقدر وبسرعة، خلي صدرك أو بطنك يوصل للبار. هذا يبني المسل أب."),
    prog:T("See the Skills tab.","شوف قسم المهارات.") },
  { anim:"frontlever", vid:"frontlever", name:T("Tuck Front Lever Hold","ثبات تك فرونت ليفر"), rx:"4 × 8–15 s", start:T("Bodyweight","وزن الجسم"), rest:R(2,2,"m"),
    cue:T("Arms straight, shoulders pulled down, back flat and parallel to the floor, knees to chest.","الذراع مفرودة، الأكتاف لتحت، الظهر مستقيم وموازي للأرض، الركبة للصدر."),
    prog:T("See the Skills tab.","شوف قسم المهارات.") },
  { anim:"pulldown", vid:"pulldown", name:T("Lat Pulldown","سحب أمامي"), rx:"3 × 8–12", start:T("45 kg","45 كغ"), rest:R(2,2,"m"),
    cue:T("Slight lean back, drive elbows down to your sides, full stretch at top.","ميلان خفيف لورا، نزّل الكوع لجنبك، ومطّ كامل فوق."),
    prog:T("Top of range → next pin.","توصل الحد الأعلى ← الوزن اللي بعده.") },
  { anim:"row", vid:"bbrow", name:T("Barbell Row","تجديف بار"), rx:"3 × 8–10", start:T("40 kg","40 كغ"), rest:R(2,2,"m"),
    cue:T("Hinge to ~45°, flat back, pull to lower ribs, control down.","انحني تقريباً 45°، ظهر مستقيم، اسحب لأسفل الضلوع، ونزّل بتحكم."),
    prog:T("At 3 × 10 add 5 kg.","لما توصل 3 × 10 ضيف 5 كغ.") },
  { anim:"reardelt", vid:"reardelt", name:T("Rear Delt Fly","رفرفة خلفي"), rx:"3 × 15–20", start:T("Light","خفيف"), rest:R(60,60,"s"),
    cue:T("Machine or cables. Arms wide, pull out not back, pause 1 s.","جهاز أو كيبل. الذراع عريضة، اسحب للجنب مو لورا، وثبّت ثانية."),
    prog:T("Reps first, then weight.","العدات أول، بعدين الوزن.") },
  { anim:"lateral", vid:"lateral", name:T("Lateral Raise","رفرفة جانبي"), rx:"3 × 15–20", start:T("6 kg / hand","6 كغ لكل يد"), rest:R(60,60,"s"),
    cue:T("Third side-delt session of the week. Strict and slow.","ثالث مرة للكتف الجانبي بالأسبوع. نظيف وبطيء."),
    prog:T("Reps first.","العدات أول.") },
  { anim:"curl", vid:"inclinecurl", name:T("Incline Dumbbell Curl","بايسبس دمبل مايل"), rx:"2 × 10–12", start:T("8 kg / hand","8 كغ لكل يد"), rest:R(60,60,"s"),
    cue:T("On a 45–60° bench, arms hang behind the body for a full stretch.","على بنش 45–60°، الذراع نازلة ورا الجسم حتى تنمط كامل."),
    prog:T("Top of range → next dumbbell.","توصل الحد الأعلى ← الدمبل اللي بعده.") },
  { anim:"curl", vid:"hammer", name:T("Hammer Curl","هامر كيرل"), rx:"2 × 10–12", start:T("10 kg / hand","10 كغ لكل يد"), rest:R(60,60,"s"),
    cue:T("Neutral grip, no swinging. Builds forearms and arm thickness.","مسكة محايدة، بدون مرجحة. يبني الساعد وسماكة الذراع."),
    prog:T("Top of range → next dumbbell.","توصل الحد الأعلى ← الدمبل اللي بعده.") }
 ]},
 { key: T("Legs + Core","رجل + بطن"), plate: "white", sub: T("Quads, hamstrings, abs","الفخذ الأمامي، الخلفي، البطن"),
   note: T("Weeks 1–4 build your lower back with weighted back extensions. From week 5 the deadlift replaces them. Film your first deadlift sessions from the side and keep your back flat.",
           "أول 4 أسابيع تقوّي أسفل ظهرك بتمديد الظهر بوزن. من الأسبوع 5 الديدلفت يصير بمكانه. صوّر أول حصص الديدلفت من الجنب وخلي ظهرك مستقيم."), ex: [
  { anim:"deadlift", vid:"deadlift", name:T("Deadlift (from week 5)","ديدلفت (من الأسبوع 5)"), rx:"3 × 5", start:T("50 kg, +5 kg / week","50 كغ، +5 كغ كل أسبوع"), rest:R(3,3,"m"),
    cue:T("Bar over mid-foot, push the floor away, bar stays touching the legs, flat back. Weeks 1–4: weighted back extension 3 × 12.","البار فوق نص القدم، ادفع الأرض، البار لاصق بالرجل، ظهر مستقيم. الأسابيع 1–4: تمديد ظهر بوزن 3 × 12."),
    prog:T("+5 kg every week while form stays clean.","+5 كغ كل أسبوع ما دام التكنيك نظيف.") },
  { anim:"legpress", vid:"legpress", name:T("Leg Press","ليق بريس"), rx:"3 × 10–15", start:T("Moderate","متوسط"), rest:R(2,2,"m"),
    cue:T("Slow 3-second lowering, knees deep toward the chest, lower back stays on the pad.","نزول بطيء 3 ثواني، الركبة تنزل عميق للصدر، أسفل الظهر يبقى لاصق بالمسند."),
    prog:T("Top of range → add load.","توصل الحد الأعلى ← زيد الوزن.") },
  { anim:"legext", vid:"legext", name:T("Leg Extension","ليق إكستنشن"), rx:"3 × 12–15", start:T("Machine","جهاز"), rest:R(60,90,"s"),
    cue:T("Squeeze 1 s at the top, slow lowering.","اعصر ثانية فوق، ونزّل ببطء."),
    prog:T("Top of range → next pin.","توصل الحد الأعلى ← الوزن اللي بعده.") },
  { anim:"lunge", vid:"lunge", name:T("Walking Lunges","طعنات مشي"), rx:T("2 × 12 / leg","2 × 12 لكل رجل"), start:T("Bodyweight → DBs","وزن الجسم ← دمبلات"), rest:R(90,90,"s"),
    cue:T("Long steps, back knee nearly touches the floor, torso tall.","خطوات طويلة، الركبة الخلفية تقرب من الأرض، الجسم مستقيم."),
    prog:T("Add dumbbells.","ضيف دمبلات.") },
  { anim:"legcurl", vid:"legcurl", name:T("Leg Curl","ليق كيرل"), rx:"3 × 10–15", start:T("Machine","جهاز"), rest:R(60,90,"s"),
    cue:T("Control the negative, full range.","تحكم بالنزول، مدى حركة كامل."),
    prog:T("Top of range → next pin.","توصل الحد الأعلى ← الوزن اللي بعده.") },
  { anim:"hollow", vid:"hollow", name:T("Hollow Body Hold","ثبات هولو بودي"), rx:"3 × 20–40 s", start:T("Bodyweight","وزن الجسم"), rest:R(60,60,"s"),
    cue:T("Lower back pressed into the floor, arms and legs long. The base for every calisthenics skill.","أسفل الظهر لاصق بالأرض، الذراع والرجل ممدودة. هذا أساس كل مهارات الكالستنكس."),
    prog:T("Extend arms overhead to make it harder.","مد ذراعك فوق راسك حتى يصعب.") },
  { anim:"legraise", vid:"legraise", name:T("Hanging Leg Raise","رفع رجل معلق"), rx:"3 × 10–15", start:T("Bodyweight","وزن الجسم"), rest:R(60,90,"s"),
    cue:T("No swinging, curl the pelvis up, not just the legs.","بدون تأرجح، ارفع الحوض لفوق مو بس الرجل."),
    prog:T("Toes-to-bar once 15 is easy.","Toes-to-bar لما تصير 15 سهلة.") }
 ]}
];

window.LIFTS = {
  h: T("Key lifts to progress on","أهم التمارين اللي تتطور عليها"),
  p: T("These carry the most progressive overload and build exactly what's in your reference photo: upper chest, wide shoulders, a wide back and a strong lower back. Track these first, everything else follows.",
       "هذي التمارين اللي تتحمل أكبر تطور بالأوزان، وتبني بالضبط اللي بالصورة اللي اخترتها: صدر علوي، أكتاف عريضة، ظهر عريض، وأسفل ظهر قوي. تابع هذي أول، والباقي يمشي وياها."),
  cols: [T("Lift","التمرين"),T("Builds","يبني"),T("Now","الحين"),T("Start at","تبدأ بـ"),T("6 months","6 أشهر"),T("12+ months","12+ شهر")],
  rows: [
   ["incline","inclinedb",T("Incline Dumbbell Press","ضغط دمبل مايل"),T("Upper chest","الصدر العلوي"),"—","14 kg × 6–10","22 kg × 8","28 kg × 8"],
   ["bench","bench",T("Barbell Bench Press","بنش برس"),T("Chest, triceps","الصدر، الترايسبس"),"40 × 8","35 × 5–8","60–70 × 8","80 × 8"],
   ["ohp","ohp",T("Dumbbell Shoulder Press","ضغط أكتاف دمبل"),T("Front/side delts","الكتف الأمامي والجانبي"),"14 kg","12 kg × 8–10","22–24 kg × 8","28 kg × 8"],
   ["pullup","pullup",T("Weighted Pull-up","عقلة بوزن"),T("Lats, back width","عرض الظهر"),"BW × 10","BW × 6–10","+10 kg × 8","+20 kg × 8"],
   ["dip","dips",T("Weighted Dip","ديبس بوزن"),T("Chest, triceps","الصدر، الترايسبس"),"—","BW × 6–10","+15 kg × 8","+25 kg × 8"],
   ["row","bbrow",T("Barbell Row","تجديف بار"),T("Upper back thickness","سماكة الظهر"),"—","40 × 8–10","65 × 8","80 × 8"],
   ["rdl","rdl",T("Romanian Deadlift","رومانيان ديدلفت"),T("Hamstrings, lower back","الفخذ الخلفي، أسفل الظهر"),"—","40 × 8–10","80 × 10","100 × 10"],
   ["deadlift","deadlift",T("Deadlift","ديدلفت"),T("Lower back, total strength","أسفل الظهر، القوة العامة"),"50 × 6",T("50 × 5 (week 5)","50 × 5 (أسبوع 5)"),"90–100 × 5","130 × 5"],
   ["hacksquat","hacksquat",T("Hack Squat (deep, 3 s down)","هاك سكوات (عميق، نزول 3 ث)"),T("Quad size","حجم الفخذ"),"160 × 8","140 × 8–12","160 × 12","180 × 12"],
   ["lateral","lateral",T("Lateral Raise","رفرفة جانبي"),T("Shoulder width","عرض الأكتاف"),"—","6–8 kg × 12–20","10–12 kg × 15","14 kg × 15"]
  ],
  why: [T("Why these?","ليش هذي بالذات؟"),T("Incline press and weighted pull-ups build the V-taper. Lateral raises are the fastest way to wider shoulders. Romanian deadlift and deadlift rebuild your weak lower back. Hack squat stays because your legs are already strong; slow, deep reps will now add size.",
     "الضغط المايل والعقلة بوزن يبنون شكل V. الرفرفة الجانبي أسرع طريق لأكتاف عريضة. الرومانيان والديدلفت يقوّون أسفل ظهرك الضعيف. الهاك سكوات باقي لأن رجلك قوية أصلاً، والعدات البطيئة والعميقة راح تزيد حجمها.")]
};

window.SKILLS = {
  h: T("Calisthenics skill ladders","مراحل مهارات الكالستنكس"),
  p: T("Move to the next step only when you own the current one (clean reps or holds, 3 sessions in a row). Train skills fresh, at the start of a session.",
       "انتقل للمرحلة الجاية بس لما تتقن الحالية (عدات أو ثبات نظيف 3 حصص ورا بعض). تمرّن المهارات وأنت مرتاح، ببداية الحصة."),
  list: [
   { anim:"muscleup", vid:"muscleup", name:T("Muscle-up","مسل أب"), when:T("First rep: 3–6 months","أول عدة: 3–6 أشهر"), steps:[
     [T("15 strict pull-ups","15 عقلة نظيفة"),T("Clean, dead hang to chin over bar.","من تعليق كامل لين الذقن فوق البار.")],
     [T("8 chest-to-bar pull-ups","8 عقلات للصدر"),T("Explosive, chest touches the bar.","انفجارية، الصدر يلمس البار.")],
     [T("Straight-bar dips × 10","ديبس على بار مستقيم × 10"),T("Builds the top half of the move.","يبني النص الفوقاني من الحركة.")],
     [T("Negative muscle-ups 4 × 3","مسل أب سلبي 4 × 3"),T("Jump to the top, lower slowly through the transition.","اقفز للأعلى، ونزّل ببطء من نقطة الانتقال.")],
     [T("Band-assisted muscle-ups","مسل أب بمساعدة مطاط"),T("Thinner band each week.","مطاط أخف كل أسبوع.")],
     [T("First strict muscle-up","أول مسل أب نظيف"),T("Then build to 3 × 5.","بعدها وصل لـ3 × 5.")]]},
   { anim:"frontlever", vid:"frontlever", name:T("Front Lever","فرونت ليفر"), when:T("Full lever: 1.5–2+ years","كامل: 1.5–2+ سنة"), steps:[
     [T("Tuck front lever 15 s","تك فرونت ليفر 15 ث"),T("Knees to chest, back flat.","الركبة للصدر، الظهر مستقيم.")],
     [T("Advanced tuck 15 s","أدفانسد تك 15 ث"),T("Back fully flat, hips open to 90°.","الظهر مستقيم كامل، الورك مفتوح 90°.")],
     [T("One-leg front lever 10 s","فرونت ليفر رجل وحدة 10 ث"),T("Alternate legs.","بدّل الرجلين.")],
     [T("Straddle front lever 10 s","سترادل فرونت ليفر 10 ث"),T("Legs wide and straight.","الرجلين مفتوحة ومفرودة.")],
     [T("Full front lever","فرونت ليفر كامل"),T("Body straight, parallel to the floor.","الجسم مستقيم وموازي للأرض.")]]},
   { anim:"handstand", vid:"handstand", name:T("Handstand","وقفة اليدين"), when:T("Freestanding: 6–12 months","حرة: 6–12 شهر"), steps:[
     [T("Chest-to-wall hold 60 s","ثبات وجهك للحيط 60 ث"),T("Belly facing the wall, body straight, push tall.","البطن مقابل الحيط، الجسم مستقيم، ادفع لفوق.")],
     [T("Wall toe-pulls","سحب الأصابع من الحيط"),T("Take feet off the wall one at a time to find balance.","شيل رجلك من الحيط وحدة وحدة حتى تلقى التوازن.")],
     [T("Kick-up practice","تمرين الصعود"),T("10 min, 3 times a week, at home.","10 دقائق، 3 مرات بالأسبوع، بالبيت.")],
     [T("Freestanding 10 s","حرة 10 ث"),T("Balance with the fingers.","توازن بالأصابع.")],
     [T("Freestanding 30 s+","حرة 30 ث+"),T("Clean line, consistent.","خط مستقيم وثابت.")]]},
   { anim:"pike", vid:"hspu", name:T("Handstand Push-up","هاندستاند بوش أب"), when:T("Wall HSPU: 6–9 months","على الحيط: 6–9 أشهر"), steps:[
     [T("Pike push-up 3 × 10","بايك بوش أب 3 × 10"),T("Hips high, head forward.","الورك عالي، الراس لقدام.")],
     [T("Elevated pike push-up 3 × 8","بايك مرفوع 3 × 8"),T("Feet on a box, hips over hands.","الرجل على صندوق، الورك فوق اليدين.")],
     [T("Wall HSPU negatives 4 × 3","نزول سلبي على الحيط 4 × 3"),T("Lower slowly over 4–5 s.","نزّل ببطء 4–5 ثواني.")],
     [T("Wall HSPU 3 × 5","HSPU على الحيط 3 × 5"),T("Full range, head to a cushion.","مدى كامل، الراس لمخدة.")],
     [T("Deficit / freestanding HSPU","HSPU عميق / حر"),T("Long-term goal.","هدف بعيد المدى.")]]},
   { anim:"lsit", vid:"lsit", name:T("L-Sit → V-Sit","L-Sit ← V-Sit"), when:T("L-sit 20 s: 2–4 months","L-Sit 20 ث: 2–4 أشهر"), steps:[
     [T("Tuck L-sit 20 s","تك L-Sit 20 ث"),T("Knees to chest, shoulders pushed down.","الركبة للصدر، الأكتاف لتحت.")],
     [T("One-leg L-sit 15 s / side","L-Sit رجل وحدة 15 ث لكل جهة"),T("Extend one leg straight.","افرد رجل وحدة.")],
     [T("Full L-sit 20 s","L-Sit كامل 20 ث"),T("Both legs straight, toes pointed.","الرجلين مفرودة، الأصابع ممدودة.")],
     [T("L-sit 30 s on the floor","L-Sit 30 ث على الأرض"),T("Harder than on parallettes.","أصعب من الباراليت.")],
     [T("V-sit progressions","تدرجات V-Sit"),T("Legs rise above horizontal.","الرجل ترتفع فوق المستوى الأفقي.")]]},
   { anim:"pistol", vid:"pistol", name:T("Pistol Squat","بيستول سكوات"), when:T("Full pistol: 2–4 months","كامل: 2–4 أشهر"), steps:[
     [T("Box pistol to a bench","بيستول على بنش"),T("Sit down on one leg, stand up.","اقعد على رجل وحدة وقوم.")],
     [T("Lower box each week","نزّل الصندوق كل أسبوع"),T("Keep the heel down.","الكعب يبقى على الأرض.")],
     [T("Assisted pistol","بيستول بمساعدة"),T("Hold a pole or band.","امسك عمود أو مطاط.")],
     [T("Full pistol 3 × 5 / leg","بيستول كامل 3 × 5 لكل رجل"),T("Arms forward for balance.","الذراع لقدام للتوازن.")]]}
  ]
};

window.POSTURE = {
  h: T("Posture & lower back","الوضعية وأسفل الظهر"),
  p: T("15 minutes every day at home, including rest days. This targets the rounded upper back, forward head, forward shoulders and weak lower back. Take a side-view photo now and again in 4 weeks.",
       "15 دقيقة كل يوم بالبيت، حتى بأيام الراحة. يستهدف الحدبة، الرقبة المتقدمة، الأكتاف المتقدمة، وضعف أسفل الظهر. صوّر نفسك من الجنب الحين وبعد 4 أسابيع."),
  warn: [T("Get the hump checked once","افحص الحدبة مرة وحدة"),T("See a physiotherapist or orthopedic doctor and ask for a spine X-ray. If the curve straightens when you lie flat or stand against a wall, it is postural and this routine works. If it stays fixed (e.g. Scheuermann's), you need a specialist plan. Stop any drill that causes sharp pain, numbness or tingling.",
     "راجع أخصائي علاج طبيعي أو دكتور عظام واطلب أشعة للعمود الفقري. إذا الانحناء يستقيم لما تنام على ظهرك أو توقف على الحيط، فهو من الوضعية وهذا الروتين يفيدك. إذا يبقى ثابت (مثل Scheuermann) تحتاج خطة من مختص. وقّف أي تمرين يسبب ألم حاد أو تنميل.")],
  day: [T("Daily routine · 15 min","الروتين اليومي · 15 دقيقة"),T("Every day, including rest days","كل يوم، حتى أيام الراحة")],
  list: [
   ["chintuck","chintuck",T("Chin Tucks","سحب الذقن"),T("3 × 10, hold 2 s","3 × 10، ثبات ثانيتين"),T("Forward head","الرقبة المتقدمة"),T("Glide the head straight back, making a double chin. Eyes stay level.","اسحب راسك لورا بشكل مستقيم كأنك تسوي دبل تشن. العيون تبقى مستوية.")],
   ["thoracic","thoracic",T("Thoracic Extension on Foam Roller","تمديد الظهر على فوم رولر"),T("2 min","دقيقتين"),T("Rounded upper back","الحدبة"),T("Roller under the upper back, hands behind head, extend back over it, move up a few cm each time. A chair back works too.","الرولر تحت أعلى الظهر، اليدين ورا الراس، انحني لورا فوقه، وحركه كم سانتي كل مرة. ظهر الكرسي يفيد هم.")],
   ["wallangel","wallangel",T("Wall Angels","وول آنجلز"),T("2 × 10","2 × 10"),T("Forward shoulders","الأكتاف المتقدمة"),T("Back, head and arms on the wall, slide arms up and down slowly without losing contact.","الظهر والراس والذراع على الحيط، حرّك ذراعك لفوق وتحت ببطء بدون ما تفارق الحيط.")],
   ["pullapart","pullapart",T("Band Pull-Aparts","فتح المطاط"),T("3 × 20","3 × 20"),T("Forward shoulders","الأكتاف المتقدمة"),T("Arms straight at chest height, pull the band apart to touch the chest, squeeze shoulder blades.","الذراع مفرودة بمستوى الصدر، افتح المطاط لين يلمس صدرك، واعصر لوح الكتف.")],
   ["pecstretch","pecstretch",T("Doorway Pec Stretch","إطالة الصدر على الباب"),T("2 × 30 s / side","2 × 30 ث لكل جهة"),T("Tight chest","شد الصدر"),T("Forearm on the door frame, elbow at shoulder height, step through gently.","الساعد على إطار الباب، الكوع بمستوى الكتف، اخطِ لقدام بهدوء.")],
   ["birddog","birddog",T("Bird Dog","بيرد دوق"),T("2 × 8 / side, hold 5 s","2 × 8 لكل جهة، ثبات 5 ث"),T("Weak lower back","ضعف أسفل الظهر"),T("On all fours, reach opposite arm and leg long, hips level, no rotation.","على أربع، مد اليد والرجل المعاكسة، الورك مستوي، بدون لف.")],
   ["sideplank","sideplank",T("Side Plank","بلانك جانبي"),T("2 × 20–30 s / side","2 × 20–30 ث لكل جهة"),T("Weak lower back","ضعف أسفل الظهر"),T("Straight line from head to feet, hips high.","خط مستقيم من الراس للقدم، الورك مرفوع.")],
   ["curlup","curlup",T("McGill Curl-up","ماكغيل كيرل أب"),T("2 × 8, hold 8 s","2 × 8، ثبات 8 ث"),T("Core without stressing the back","بطن بدون ضغط على الظهر"),T("One knee bent, hands under the lower back, lift head and shoulders slightly as one unit.","ركبة وحدة مثنية، اليدين تحت أسفل الظهر، ارفع الراس والأكتاف شوي كقطعة وحدة.")],
   ["bridge","bridge",T("Glute Bridge","جسر الأرداف"),T("3 × 15","3 × 15"),T("Weak glutes / lower back","ضعف الأرداف / أسفل الظهر"),T("Drive through heels, squeeze glutes at the top, ribs down. Don't arch the lower back.","ادفع بالكعب، اعصر الأرداف فوق، القفص لتحت. لا تقوّس أسفل ظهرك.")],
   ["deadhang","deadhang",T("Dead Hang","تعليق حر"),T("2 × 30–45 s","2 × 30–45 ث"),T("Spine and shoulders","العمود والأكتاف"),T("Relaxed hang from a bar. Breathe slowly.","تعلّق على البار مرتاح. تنفّس ببطء.")]
  ],
  tips: [
   [T("Screen height","ارتفاع الشاشة"),T("Top of the screen at eye level. Lift the phone up to your face, don't drop your head to it.","أعلى الشاشة بمستوى عيونك. ارفع التلفون لوجهك، لا تنزّل راسك له.")],
   [T("Sitting","الجلوس"),T("Stand up for 2 minutes every 45 minutes. Set a timer while studying.","قوم دقيقتين كل 45 دقيقة. حط منبه وأنت تدرس.")],
   [T("In the gym","بالجيم"),T("2 pulling sets for every pushing set. Face pulls and rear delt flies every week.","مجموعتين سحب مقابل كل مجموعة دفع. فيس بول ورفرفة خلفي كل أسبوع.")]
  ]
};

window.NUTRITION = {
  h: T("Nutrition course","كورس التغذية"),
  p: T("Twelve short modules. Your training has been fine; under-eating is what held you back. Read this once fully, then use Module 6 and Module 7 daily.",
       "12 درس قصير. تمرينك كان زين، قلة الأكل هي اللي وقفتك. اقرأه مرة كاملة، وبعدها استخدم الدرس 6 والدرس 7 كل يوم."),
  mod: T("Module","الدرس"),
  modules: [
   { t:T("Why you were stuck","ليش كنت واقف"), en:`<p>At 180 cm and 58 kg your BMI is about 17.9, which is underweight. Muscle is built out of surplus energy. If you eat at or below maintenance, the best program in the world only maintains what you have. Six years of training with about 1.5 years of real progress is the result of under-eating, not bad genetics.</p><p class="muted">"Ectomorphs" usually eat less than they think. When you track honestly, the problem tends to be obvious.</p>`,
     ar:`<p>بطول 180 ووزن 58 كيلو، مؤشر كتلة جسمك تقريباً 17.9، يعني تحت الوزن الطبيعي. العضل ينبني من فائض الطاقة. إذا تاكل على قد حاجتك أو أقل، أحسن برنامج بالعالم يحافظ بس على اللي عندك. ست سنين تمرين وتقدم حقيقي سنة ونص سببها قلة الأكل، مو الجينات.</p><p class="muted">"الأكتومورف" غالباً ياكل أقل مما يتوقع. لما تحسب أكلك بصدق، تبين المشكلة بوضوح.</p>` },
   { t:T("Your numbers","أرقامك"), en:`<p>Estimated maintenance for you is about <b>2,550 kcal</b>. Start at <b>2,900 kcal</b> for a lean bulk.</p>MACRO`, ar:`<p>احتياجك اليومي تقريباً <b>2,550 سعرة</b>. ابدأ بـ <b>2,900 سعرة</b> للتضخيم النظيف.</p>MACRO` },
   { t:T("Rate of gain","سرعة الزيادة"),
     en:`<p>You want a lean, light physique, so gain slowly and keep your abs visible the whole way.</p><div class="table-wrap"><table><thead><tr><th>Weekly average change</th><th>What it means</th><th>Action</th></tr></thead><tbody><tr><td class="num">&lt; +0.2 kg</td><td>Not enough food</td><td>Add 250 kcal (half a shake)</td></tr><tr><td class="num">+0.25 to +0.4 kg</td><td>Ideal lean gain</td><td>Change nothing</td></tr><tr><td class="num">&gt; +0.6 kg</td><td>Too much fat</td><td>Remove 150–200 kcal</td></tr></tbody></table></div><p class="muted">Change calories only after 2 weeks of the same trend. Water and food in the gut make single days noisy.</p>`,
     ar:`<p>تريد جسم خفيف ونشف، فزيد ببطء وخلي بطنك ظاهر طول الوقت.</p><div class="table-wrap"><table><thead><tr><th>معدل التغير بالأسبوع</th><th>شنو معناه</th><th>شنو تسوي</th></tr></thead><tbody><tr><td class="num">أقل من 0.2+ كغ</td><td>أكلك قليل</td><td>زيد 250 سعرة (نص شيك)</td></tr><tr><td class="num">0.25+ إلى 0.4+ كغ</td><td>زيادة نظيفة مثالية</td><td>لا تغير شي</td></tr><tr><td class="num">أكثر من 0.6+ كغ</td><td>دهون زيادة</td><td>نقّص 150–200 سعرة</td></tr></tbody></table></div><p class="muted">غيّر السعرات بس بعد أسبوعين بنفس الاتجاه. الماي والأكل بالمعدة يخربطون أرقام اليوم الواحد.</p>` },
   { t:T("How to build a plate","شلون ترتب صحنك"),
     en:`<p>Every main meal has four parts. Use your hand as a portion guide.</p><ul><li><b>Protein:</b> 1–2 palms (chicken, meat, fish, eggs, tuna).</li><li><b>Carbs:</b> 2 cupped hands (rice, bread, pasta, potatoes).</li><li><b>Fat:</b> 1 thumb (olive oil, butter, nuts, tahini).</li><li><b>Vegetables:</b> 1 fist (salad, cucumber, tomato, cooked veg).</li></ul>`,
     ar:`<p>كل وجبة رئيسية فيها أربع أجزاء. استخدم يدك كمقياس.</p><ul><li><b>بروتين:</b> كف أو كفين (دجاج، لحم، سمك، بيض، تونة).</li><li><b>كارب:</b> كفين مضمومة (تمن، خبز، معكرونة، بطاطا).</li><li><b>دهون:</b> قد الإبهام (زيت زيتون، زبدة، مكسرات، طحينة).</li><li><b>خضار:</b> قبضة يد (سلطة، خيار، طماطة، خضار مطبوخة).</li></ul>` },
   { t:T("Food list","قائمة الأكل"),
     en:`<div class="foods"><div><h4>Protein</h4><ul><li>Eggs</li><li>Chicken (breast or thigh)</li><li>Beef / lamb (kebab, tikka)</li><li>Tuna, fish</li><li>Greek yogurt, laban, labneh</li><li>Cheese</li><li>Whey protein</li><li>Lentils, chickpeas</li></ul></div><div><h4>Carbs</h4><ul><li>Rice</li><li>Samoon, khubz</li><li>Oats</li><li>Pasta</li><li>Potatoes</li><li>Dates</li><li>Bananas</li><li>Honey</li></ul></div><div><h4>Fats (calorie dense)</h4><ul><li>Olive oil</li><li>Peanut butter</li><li>Nuts, almonds</li><li>Tahini</li><li>Whole milk</li><li>Avocado</li></ul></div></div>`,
     ar:`<div class="foods"><div><h4>بروتين</h4><ul><li>بيض</li><li>دجاج (صدر أو فخذ)</li><li>لحم بقر / غنم (كباب، تكة)</li><li>تونة، سمك</li><li>لبن يوناني، لبن، لبنة</li><li>جبن</li><li>واي بروتين</li><li>عدس، حمص</li></ul></div><div><h4>كارب</h4><ul><li>تمن</li><li>صمون، خبز</li><li>شوفان</li><li>معكرونة</li><li>بطاطا</li><li>تمر</li><li>موز</li><li>عسل</li></ul></div><div><h4>دهون (سعرات عالية)</h4><ul><li>زيت زيتون</li><li>زبدة فول سوداني</li><li>مكسرات، لوز</li><li>طحينة</li><li>حليب كامل الدسم</li><li>أفوكادو</li></ul></div></div>` },
   { t:T("Sample day (~3,000 kcal)","مثال ليوم كامل (~3,000 سعرة)"),
     en:`<p>Eat the same amount on rest days. Rest days are when muscle is built.</p><div class="table-wrap"><table><thead><tr><th>Meal</th><th>Food</th><th class="num">kcal</th><th class="num">Protein</th></tr></thead><tbody><tr><td>Breakfast</td><td>4 eggs, 2 samoon, 30 g cheese, 1 tbsp honey</td><td class="num">840</td><td class="num">43 g</td></tr><tr><td>Lunch</td><td>Big plate of rice (300 g cooked), 150 g chicken or meat, salad with 1 tbsp olive oil</td><td class="num">790</td><td class="num">52 g</td></tr><tr><td>Shake</td><td>The gainer shake (Module 7)</td><td class="num">895</td><td class="num">54 g</td></tr><tr><td>Dinner</td><td>Tuna sandwiches (1 can tuna, 2 khubz) + 150 g yogurt</td><td class="num">500</td><td class="num">35 g</td></tr><tr><td><b>Total</b></td><td></td><td class="num"><b>3,025</b></td><td class="num"><b>184 g</b></td></tr></tbody></table></div><p class="muted">Values are approximate. Weigh your rice and meat for the first two weeks to learn what portions look like.</p>`,
     ar:`<p>كل نفس الكمية بأيام الراحة. أيام الراحة هي اللي ينبني بيها العضل.</p><div class="table-wrap"><table><thead><tr><th>الوجبة</th><th>الأكل</th><th class="num">سعرات</th><th class="num">بروتين</th></tr></thead><tbody><tr><td>الفطور</td><td>4 بيضات، صمونتين، 30 غ جبن، ملعقة عسل</td><td class="num">840</td><td class="num">43 غ</td></tr><tr><td>الغدا</td><td>صحن تمن كبير (300 غ مطبوخ)، 150 غ دجاج أو لحم، سلطة بملعقة زيت زيتون</td><td class="num">790</td><td class="num">52 غ</td></tr><tr><td>الشيك</td><td>شيك التضخيم (الدرس 7)</td><td class="num">895</td><td class="num">54 غ</td></tr><tr><td>العشا</td><td>سندويشات تونة (علبة تونة، خبزتين) + 150 غ لبن</td><td class="num">500</td><td class="num">35 غ</td></tr><tr><td><b>المجموع</b></td><td></td><td class="num"><b>3,025</b></td><td class="num"><b>184 غ</b></td></tr></tbody></table></div><p class="muted">الأرقام تقريبية. وزّن التمن واللحم أول أسبوعين حتى تتعلم شكل الكميات.</p>` },
   { t:T("The gainer shake","شيك التضخيم"),
     en:`<p>The most important habit in this whole plan: one shake every day, no exceptions. It needs no appetite.</p><div class="table-wrap"><table><thead><tr><th>Ingredient</th><th class="num">kcal</th><th class="num">Protein</th></tr></thead><tbody><tr><td>400 ml whole milk</td><td class="num">260</td><td class="num">13 g</td></tr><tr><td>1 banana</td><td class="num">105</td><td class="num">1 g</td></tr><tr><td>60 g oats</td><td class="num">230</td><td class="num">8 g</td></tr><tr><td>2 tbsp peanut butter (30 g)</td><td class="num">180</td><td class="num">8 g</td></tr><tr><td>1 scoop whey</td><td class="num">120</td><td class="num">24 g</td></tr><tr><td><b>Total</b></td><td class="num"><b>895</b></td><td class="num"><b>54 g</b></td></tr></tbody></table></div><p class="muted">Variations: swap banana for 4 dates, add 1 tbsp honey or cocoa, use frozen banana for a thicker shake. Blend oats first so it's smooth.</p>`,
     ar:`<p>أهم عادة بكل الخطة: شيك واحد كل يوم بدون استثناء. ما يحتاج شهية.</p><div class="table-wrap"><table><thead><tr><th>المكون</th><th class="num">سعرات</th><th class="num">بروتين</th></tr></thead><tbody><tr><td>400 مل حليب كامل الدسم</td><td class="num">260</td><td class="num">13 غ</td></tr><tr><td>موزة</td><td class="num">105</td><td class="num">1 غ</td></tr><tr><td>60 غ شوفان</td><td class="num">230</td><td class="num">8 غ</td></tr><tr><td>ملعقتين زبدة فول سوداني (30 غ)</td><td class="num">180</td><td class="num">8 غ</td></tr><tr><td>سكوب واي</td><td class="num">120</td><td class="num">24 غ</td></tr><tr><td><b>المجموع</b></td><td class="num"><b>895</b></td><td class="num"><b>54 غ</b></td></tr></tbody></table></div><p class="muted">بدائل: بدّل الموزة بـ4 تمرات، ضيف ملعقة عسل أو كاكاو، استخدم موز مجمد حتى يصير أثخن. اطحن الشوفان أول حتى يصير ناعم.</p>` },
   { t:T("Eating out","الأكل برا"),
     en:`<ul><li><b>Best:</b> chicken or meat tikka / kebab with rice, grilled chicken plate, shawarma plate (not just the sandwich).</li><li><b>Fine:</b> burger with fries, pizza once a week. Calories count on a bulk.</li><li><b>Weak:</b> falafel only, salads only. Low protein. Add eggs or yogurt later in the day.</li><li>Order a protein you can see on the plate. If you can't, assume protein is low.</li></ul>`,
     ar:`<ul><li><b>الأفضل:</b> تكة أو كباب دجاج أو لحم ويا تمن، صحن دجاج مشوي، صحن شاورما (مو بس السندويشة).</li><li><b>مقبول:</b> برگر ويا بطاطا، بيتزا مرة بالأسبوع. السعرات تفيد بالتضخيم.</li><li><b>ضعيف:</b> فلافل بس، سلطات بس. البروتين قليل. ضيف بيض أو لبن بعدين باليوم.</li><li>اطلب بروتين تشوفه بالصحن. إذا ما تشوفه، اعتبر البروتين قليل.</li></ul>` },
   { t:T("Low appetite tricks","حيل لضعف الشهية"),
     en:`<ul><li>Drink calories: milk, shakes, laban. Liquids don't fill you like solid food.</li><li>Eat on a schedule, not on hunger. 3 meals + shake at fixed times.</li><li>Add calorie-dense extras: olive oil on rice, peanut butter on bread, nuts as a snack.</li><li>Don't drink a lot of water right before meals.</li><li>Your appetite will grow. The first 2–3 weeks are the hardest.</li></ul>`,
     ar:`<ul><li>اشرب سعراتك: حليب، شيك، لبن. السوائل ما تشبّع مثل الأكل الصلب.</li><li>كل حسب جدول مو حسب الجوع. 3 وجبات + شيك بأوقات ثابتة.</li><li>ضيف إضافات عالية السعرات: زيت زيتون على التمن، زبدة فول سوداني على الخبز، مكسرات كسناك.</li><li>لا تشرب ماي هواي قبل الأكل مباشرة.</li><li>شهيتك راح تكبر. أول 2–3 أسابيع هي الأصعب.</li></ul>` },
   { t:T("Supplements","المكملات"),
     en:`<ul><li><b>Creatine monohydrate, 5 g every day.</b> The only supplement with strong proof for muscle and strength. Timing doesn't matter, consistency does.</li><li><b>Whey protein.</b> Convenience only; food is fine too.</li><li><b>Vitamin D</b>, only if your blood test shows it's low.</li><li>Everything else is optional. Food, sleep and training matter far more.</li></ul>`,
     ar:`<ul><li><b>كرياتين مونوهيدرات، 5 غرام كل يوم.</b> المكمل الوحيد اللي عنده دليل قوي للعضل والقوة. التوقيت ما يهم، الاستمرار هو المهم.</li><li><b>واي بروتين.</b> للسهولة بس، الأكل يكفي هم.</li><li><b>فيتامين D</b>، بس إذا التحليل يبين إنه ناقص.</li><li>الباقي كله اختياري. الأكل والنوم والتمرين أهم بهواي.</li></ul>` },
   { t:T("Energy, face and blood work","الطاقة والوجه والتحاليل"),
     en:`<p>Your tired look and low energy likely come from low body weight, forward head posture and possibly a deficiency. Gaining 8–10 kg will fill out your face noticeably.</p><ul><li><b>Blood tests to ask for:</b> CBC, ferritin, vitamin D, B12, TSH, testosterone.</li><li><b>Water:</b> 2.5–3 L a day.</li><li><b>Morning sun:</b> 10–15 minutes.</li><li><b>Sleep:</b> a fixed bedtime matters more than 10 hours.</li><li>If you also feel low inside for weeks, not just look tired, talk to a doctor or someone you trust. It can also explain the "laziness."</li></ul>`,
     ar:`<p>شكلك التعبان وطاقتك القليلة غالباً سببها الوزن القليل، الرقبة المتقدمة، وممكن نقص بشي. لما تزيد 8–10 كيلو وجهك راح يمتلي بشكل واضح.</p><ul><li><b>التحاليل:</b> CBC، فيريتين، فيتامين D، B12، TSH، تستوستيرون.</li><li><b>الماي:</b> 2.5–3 لتر باليوم.</li><li><b>شمس الصبح:</b> 10–15 دقيقة.</li><li><b>النوم:</b> وقت نوم ثابت أهم من 10 ساعات.</li><li>إذا تحس من داخلك بحزن لأسابيع، مو بس شكلك تعبان، احچي ويا دكتور أو شخص تثق بيه. هذا ممكن يفسر "الكسل" هم.</li></ul>` },
   { t:T("Weekly checklist","قائمة الأسبوع"),
     en:`<ul><li>Weigh every morning after the bathroom, before food. Use the weekly average.</li><li>Measure your waist at the navel every 2 weeks.</li><li>Front, side and back photos every 4 weeks, same light.</li><li>Shake every day, 3 meals minimum.</li><li>Creatine every day.</li><li>Key lifts going up? Weight going up 0.25–0.4 kg/week? Then you're on track.</li></ul>`,
     ar:`<ul><li>وزّن نفسك كل صبح بعد الحمام وقبل الأكل. اعتمد على معدل الأسبوع.</li><li>قيس خصرك عند السرة كل أسبوعين.</li><li>صور من قدام والجنب والظهر كل 4 أسابيع، بنفس الإضاءة.</li><li>شيك كل يوم، و3 وجبات كحد أدنى.</li><li>كرياتين كل يوم.</li><li>أهم التمارين دا تزيد؟ الوزن دا يزيد 0.25–0.4 كغ بالأسبوع؟ إذن أنت ماشي صح.</li></ul>` }
  ],
  macro: [[T("Calories","السعرات"),"2,900",T("start point","نقطة البداية")],[T("Protein","البروتين"),T("130 g","130 غ"),T("minimum, up to 180 g is fine","حد أدنى، لحد 180 غ زين")],[T("Fat","الدهون"),T("80 g","80 غ"),T("~25% of calories","~25% من السعرات")],[T("Carbs","الكارب"),T("~400 g","~400 غ"),T("the rest; fuels training","الباقي، طاقة التمرين")]]
};

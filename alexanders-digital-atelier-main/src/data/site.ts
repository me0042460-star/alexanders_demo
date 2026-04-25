import post1 from "@/assets/post-1.jpg";
import post2 from "@/assets/post-2.jpg";
import post3 from "@/assets/post-3.jpg";
import post4 from "@/assets/post-4.jpg";
import post5 from "@/assets/post-5.jpg";
import post6 from "@/assets/post-6.png";

export const COMMITTEES = [
  {
    slug: "media-comm",
    name: "لجنة الإعلام",
    icon: "Megaphone",
    desc: "نوصل صوت المجتمع للعالم — تغطية إعلامية، كتابة محتوى، وصناعة قصص تلهم.",
    color: "#2F80ED",
    president: { name: "مريم حسن", image: "https://i.pravatar.cc/100?img=47" },
    vicePresident: { name: "يوسف عادل", image: "https://i.pravatar.cc/100?img=12" },
  },
  {
    slug: "pr",
    name: "العلاقات العامة",
    icon: "Handshake",
    desc: "بناء جسور التعاون مع الكليات والجهات الطلابية وتعزيز صورة المجتمع.",
    color: "#F59E0B",
    president: { name: "ليلى سمير", image: "https://i.pravatar.cc/100?img=20" },
    vicePresident: { name: "أحمد طارق", image: "https://i.pravatar.cc/100?img=31" },
  },
  {
    slug: "programming",
    name: "لجنة البرمجة",
    icon: "Code2",
    desc: "تطوير حلول تقنية مبتكرة، مواقع، تطبيقات، وأدوات تخدم المجتمع.",
    color: "#10B981",
    president: { name: "كريم يوسف", image: "https://i.pravatar.cc/100?img=15" },
    vicePresident: { name: "هنا محمود", image: "https://i.pravatar.cc/100?img=48" },
  },
  {
    slug: "media-prod",
    name: "لجنة الميديا",
    icon: "Video",
    desc: "إنتاج فيديوهات، تصاميم، وموشن جرافيك بجودة احترافية تعكس هويتنا.",
    color: "#8B5CF6",
    president: { name: "سارة خالد", image: "https://i.pravatar.cc/100?img=32" },
    vicePresident: { name: "عمر ناصر", image: "https://i.pravatar.cc/100?img=60" },
  },
  {
    slug: "events",
    name: "لجنة التنظيم",
    icon: "CalendarCheck",
    desc: "تنظيم الفعاليات والرحلات والحفلات وكل اللحظات اللي بتجمعنا.",
    color: "#EF4444",
    president: { name: "نور عماد", image: "https://i.pravatar.cc/100?img=43" },
    vicePresident: { name: "زياد شريف", image: "https://i.pravatar.cc/100?img=67" },
  },
  {
    slug: "hr",
    name: "الموارد البشرية",
    icon: "Users",
    desc: "بناء فريق متكامل ورعاية روح العائلة بين الأعضاء وتطوير مهاراتهم.",
    color: "#EC4899",
    president: { name: "ياسمين عاطف", image: "https://i.pravatar.cc/100?img=5" },
    vicePresident: { name: "محمود رامي", image: "https://i.pravatar.cc/100?img=52" },
  },
];

export const POSTS = [
  {
    image: post1,
    title: "يوم اليتيم 2025",
    desc: "يوم مليء بالبهجة قضيناه مع أطفالنا الصغار — العاب، هدايا، وضحكات لا تُنسى.",
    tag: "نشاط تطوعي",
  },
  {
    image: post2,
    title: "حملة التبرع بالدم",
    desc: "بمشاركة أكثر من 200 طالب، نقذنا أرواحاً وأكدنا أن العطاء أسلوب حياة.",
    tag: "حملة",
  },
  {
    image: post3,
    title: "رحلة الكوميونيتي السنوية",
    desc: "يومان من المرح، الأنشطة الجماعية، والذكريات اللي بتفضل في القلب.",
    tag: "رحلة",
  },
  {
    image: post4,
    title: "ورشة تطوير المهارات",
    desc: "تدريب شامل على مهارات القيادة والاتصال الفعال مع الخبراء.",
    tag: "ورشة عمل",
  },
  {
    image: post5,
    title: "حفل تكريم المتطوعين",
    desc: "احتفينا بجهود فريقنا الرائع وشكرنا كل من ساهم في نجاح رسالتنا.",
    tag: "حفل",
  },
  {
    image: post6,
    title: "حملة توعية صحية",
    desc: "نشر الوعي الصحي والنصائح الطبية لحياة أفضل وأكثر صحة.",
    tag: "توعية",
  },
];

export const SERVICES = [
  { icon: "HeartHandshake", title: "أنشطة تطوعية", desc: "حملات إنسانية وأيام ميدانية لخدمة المجتمع وصنع أثر حقيقي." },
  { icon: "PartyPopper", title: "فعاليات وحفلات", desc: "رحلات، حفلات، ومسابقات تجمعنا في أجواء مليانة طاقة وبهجة." },
  { icon: "BookOpen", title: "ورش ودورات", desc: "ورش تطوير مهارات شخصية وأكاديمية بقيادة كبار الطلاب والخبراء." },
];

export const LEADERSHIP = [
  { name: "أحمد القائد", role: "الرئيس", initial: "أ" },
  { name: "محمد ناصر", role: "نائب الرئيس", initial: "م" },
  { name: "سارة فؤاد", role: "رئيس اللجنة الأكاديمية", initial: "س" },
  { name: "ليلى حسن", role: "رئيس لجنة التصميم", initial: "ل" },
  { name: "كريم عماد", role: "رئيس اللجنة الإعلامية", initial: "ك" },
  { name: "نور الدين", role: "رئيس لجنة الفعاليات", initial: "ن" },
  { name: "ياسمين طارق", role: "رئيس لجنة الميديا", initial: "ي" },
  { name: "عمر خالد", role: "رئيس لجنة البرمجة", initial: "ع" },
  { name: "هنا مصطفى", role: "رئيس العلاقات العامة", initial: "هـ" },
  { name: "يوسف إبراهيم", role: "رئيس لجنة التنظيم", initial: "ي" },
  { name: "مريم الشافعي", role: "نائب رئيس اللجنة الأكاديمية", initial: "م" },
  { name: "أمير وليد", role: "نائب رئيس لجنة البرمجة", initial: "أ" },
  { name: "رنا سمير", role: "نائب رئيس لجنة الميديا", initial: "ر" },
  { name: "خالد حسام", role: "الموارد البشرية", initial: "خ" },
];

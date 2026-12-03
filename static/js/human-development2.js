/**
 * Lumo Human Development — Application Script
 * human-development.js
 *
 * Modules:
 * 1. Internationalization (i18n) Engine with RTL Support
 * 2. Responsive Mobile Navigation Drawer & Header Controller
 * 3. Student Dashboard: Study Planner & Goal Progress Tracker
 * 4. Student Dashboard: Focus Session Timer & Chime
 * 5. Lumo Bridge: Global Resource Finder, Filters, Bookmarks & Export
 * 6. Tutor Mentorship Directory & Interactive Review Engine
 */

(function () {
  'use strict';

  /* =============================================================
   * 1. Internationalization (i18n) Catalog
   * ============================================================= */
  const I18N_TRANSLATIONS = {
    en: {
      pageTitle: "Lumo | Technology for human development",
      skipLink: "Skip to content",
      topLine: "Technology for human development and education",
      topNote: "Learning grows stronger together",
      homeAria: "Lumo home",
      studentTools: "Study tools",
      findSupport: "Find support",
      findTutors: "Find tutors",
      learnerExperience: "Learner experience",
      ourApproach: "Our approach",
      chooseLanguage: "Choose language",
      joinPilot: "Join the pilot",
      heroTag: "Education is a human right—and a path forward",
      heroTitle: "Learning that helps people thrive.",
      heroDescription: "Lumo brings learners, educators, and communities together with practical, inclusive tools for learning and growth—wherever life happens.",
      discoverApproach: "Discover our approach",
      heroNote: "Designed around people first: accessible, encouraging, and ready for real life.",
      heroSticker: "Learn at your own pace",
      audienceLearners: "For learners",
      audienceEducators: "Alongside educators",
      audienceFamilies: "With families",
      audienceCommunity: "Rooted in community",
      toolkitKicker: "Your learning dashboard",
      toolkitTitle: "Make a little progress, every week.",
      toolkitDescription: "Turn a big goal into doable study steps, track your effort, and focus in short sessions.",
      plannerEyebrow: "Plan and track",
      plannerTitle: "My study plan",
      taskLabel: "What will you work on?",
      taskPlaceholder: "e.g. Practice algebra",
      taskMinutesLabel: "Study time",
      minutes15: "15 min",
      minutes25: "25 min",
      minutes45: "45 min",
      minutes60: "60 min",
      addTask: "Add study step",
      weeklyGoalLabel: "Weekly study goal (minutes)",
      weeklyProgress: "Weekly study progress",
      studyPlan: "Study task list",
      toolLocalNote: "Your plan is saved only in this browser on this device.",
      focusEyebrow: "One thing at a time",
      focusTitle: "Focus session",
      focusDescription: "Choose a short sprint, put distractions aside, and take a break when the timer ends.",
      timerLengthLabel: "Session length",
      timerReady: "Ready when you are.",
      timerRunning: "Focus sprint in progress…",
      timerPaused: "Session paused. Press Start to resume.",
      timerDone: "Well done! Take a restful break.",
      timerStart: "Start focus",
      timerPause: "Pause",
      timerReset: "Reset",
      timerLocalNote: "The timer runs in this tab and does not send data anywhere.",
      finderKicker: "Lumo Bridge · Global resource finder",
      finderTitle: "Find your next learning opportunity",
      finderDescription: "Explore trusted learning resources from around the world. Filter by your interests, save useful links, or add a resource for yourself.",
      searchLabel: "Search resources",
      searchPlaceholder: "Search by topic or skill…",
      categoryLabel: "Learning goal",
      allGoals: "All goals",
      goalLearning: "School & learning",
      goalDigital: "Digital skills",
      goalEducators: "Educator resources",
      goalWellbeing: "Health & wellbeing",
      regionLabel: "Available in",
      worldwide: "Worldwide",
      regionAfrica: "Africa",
      regionAsia: "Asia",
      regionEurope: "Europe",
      regionNorthAmerica: "North America",
      regionSouthAmerica: "South America",
      regionOceania: "Oceania",
      savedOnly: "Saved",
      exportSaved: "Download saved links",
      noResultsTitle: "No matches yet",
      noResultsDescription: "Try another search or choose a different filter.",
      resetFilters: "Clear filters",
      suggestSummary: "Have a helpful resource? Save it on this device",
      localStorageNote: "Your suggestion stays in this browser and is not shared with other visitors.",
      resourceName: "Resource name",
      resourceUrl: "Website link",
      resourceDescription: "Why is it useful?",
      descriptionPlaceholder: "Add a short note about this resource…",
      resourceGoal: "Learning goal",
      resourceRegion: "Region",
      saveResource: "Save resource",
      directoryNote: "External resources are independently managed. Check language, access, and availability for your location.",
      languageNote: "The interface is available in English and Myanmar.",
      tutorKicker: "Learn together",
      tutorTitle: "Meet a learning mentor",
      tutorDescription: "Explore example tutor profiles by subject, language, and region.",
      tutorDemoNotice: "These are sample profiles, not real or verified tutors. Session booking is not available in this prototype.",
      reviewKicker: "Learner voices",
      reviewTitle: "Share a tutor review",
      reviewPrivacy: "Reviews are saved only in this browser and are not shared publicly.",
      reviewTutor: "Tutor profile",
      reviewRating: "Your rating",
      chooseRating: "Choose a rating",
      ratingExcellent: "5 — Excellent",
      ratingVeryGood: "4 — Very good",
      ratingGood: "3 — Good",
      ratingNeedsWork: "2 — Needs improvement",
      ratingPoor: "1 — Poor",
      reviewName: "Display name (optional)",
      reviewMessage: "Your review",
      submitReview: "Save review",
      impactKicker: "What matters",
      impactTitle: "Technology should open doors, not add barriers",
      impactDescription: "We start with the realities people face, then make learning tools that fit into everyday life.",
      impactAccessTitle: "Access for everyone",
      impactAccessDescription: "Clear, welcoming learning experiences designed for different needs, languages, and devices.",
      impactGrowthTitle: "Confidence to grow",
      impactGrowthDescription: "Short lessons and kind feedback help learners build skills one achievable step at a time.",
      impactEducatorTitle: "Support for educators",
      impactEducatorDescription: "Simple ways to guide learning, notice progress, and focus support where it is needed.",
      impactCommunityTitle: "Stronger communities",
      impactCommunityDescription: "Tools that help families, teachers, and local mentors take part in a learner's journey.",
      approachKicker: "People first, always",
      approachTitle: "Progress is more than a lesson completed",
      approachDescription: "Education helps people build knowledge, confidence, and choices for the future. Lumo is shaped with learners and educators so technology supports human connection instead of replacing it.",
      missionTitle: "Our mission",
      missionDescription: "Make useful learning easier to reach and continue.",
      beliefTitle: "Our belief",
      beliefDescription: "Every person deserves the chance and support to grow.",
      journeyKicker: "A practical path",
      journeyTitle: "Small steps can lead to lasting change",
      journeyDescription: "Learning works best when the right people and support are connected.",
      journeyStepOneTitle: "Find a starting point",
      journeyStepOneDescription: "Choose goals, language, and learning activities that feel relevant to the learner.",
      journeyStepTwoTitle: "Learn in real life",
      journeyStepTwoDescription: "Use bite-sized lessons on a phone, with options that support different learning needs.",
      journeyStepThreeTitle: "Grow together",
      journeyStepThreeDescription: "Recognize progress and bring educators, families, and mentors into the journey.",
      joinKicker: "Build with us",
      joinTitle: "Help shape a future where everyone can learn",
      joinDescription: "Join learners, teachers, and community mentors exploring a more inclusive way to grow.",
      footerLabel: "© 2026 Lumo · Human-centered learning prototype",
      backHome: "Back to Lumo home",
      footerContact: "Contact Lumo"
    },
    my: {
      pageTitle: "Lumo | လူသားဘဝဖွံ့ဖြိုးတိုးတက်ရေး နည်းပညာ",
      skipLink: "အဓိကအကြောင်းအရာသို့ ကျော်ရန်",
      topLine: "လူသားဖွံ့ဖြိုးတိုးတက်ရေးနှင့် ပညာရေးအတွက် နည်းပညာ",
      topNote: "အတူတကွ လေ့လာသင်ယူရင်း ပိုမိုခိုင်မာလာပါသည်",
      homeAria: "Lumo ပင်မစာမျက်နှာ",
      studentTools: "လေ့လာမှု ကိရိယာများ",
      findSupport: "အကူအညီရှာရန်",
      findTutors: "ဆရာများရှာရန်",
      learnerExperience: "သင်ယူသူ အတွေ့အကြုံ",
      ourApproach: "ကျွန်ုပ်တို့၏ ချဉ်းကပ်ပုံ",
      chooseLanguage: "ဘာသာစကား ရွေးချယ်ပါ",
      joinPilot: "ရှေ့ပြေးပရောဂျက်တွင် ပါဝင်ပါ",
      heroTag: "ပညာရေးသည် လူ့အခွင့်အရေးဖြစ်ပြီး ရှေ့သို့လျှောက်လှမ်းနိုင်မည့် လမ်းစဖြစ်သည်",
      heroTitle: "လူသားများရှင်သန်ဖွံ့ဖြိုးစေရန် အထောက်အကူပြုသော သင်ယူမှု။",
      heroDescription: "Lumo သည် သင်ယူသူများ၊ ဆရာများနှင့် လူထုအဖွဲ့အစည်းများကို လက်တွေ့ကျပြီး အားလုံးပါဝင်နိုင်သော သင်ယူမှုကိရိယာများဖြင့် ချိတ်ဆက်ပေးပါသည်။",
      discoverApproach: "ကျွန်ုပ်တို့၏ ချဉ်းကပ်ပုံကို လေ့လာပါ",
      heroNote: "လူကိုဗဟိုပြု၍ ဒီဇိုင်းထုတ်ထားသည်- လက်လှမ်းမီလွယ်ခြင်း၊ အားပေးအားမြှောက်ဖြစ်စေခြင်းနှင့် လက်တွေ့ဘဝအတွက် အဆင်သင့်ဖြစ်စေခြင်း။",
      heroSticker: "မိမိစိတ်ကြိုက် အရှိန်ဖြင့် လေ့လာပါ",
      audienceLearners: "သင်ယူသူများအတွက်",
      audienceEducators: "ဆရာဆရာမများနှင့်အတူ",
      audienceFamilies: "မိသားစုများနှင့်အတူ",
      audienceCommunity: "လူထုအတွင်း အမြစ်တွယ်လျက်",
      toolkitKicker: "သင့်လေ့လာမှု ဒက်ရှ်ဘုတ်",
      toolkitTitle: "အပတ်စဉ် တိုးတက်မှု အနည်းငယ်စီ ရယူပါ။",
      toolkitDescription: "ကြီးမားသော ပန်းတိုင်များကို လက်တွေ့လုပ်ဆောင်နိုင်သော အဆင့်များအဖြစ် ခွဲခြမ်းပြီး အချိန်တိုအတွင်း အာရုံစိုက်လေ့လာပါ။",
      plannerEyebrow: "စီစဉ်ပြီး ခြေရာခံပါ",
      plannerTitle: "ကျွန်ုပ်၏ လေ့လာမှု အစီအစဉ်",
      taskLabel: "သင် ဘာကို လေ့လာမည်နည်း။",
      taskPlaceholder: "ဥပမာ- သင်္ချာလေ့ကျင့်ခန်း လုပ်ရန်",
      taskMinutesLabel: "လေ့လာချိန်",
      minutes15: "၁၅ မိနစ်",
      minutes25: "၂၅ မိနစ်",
      minutes45: "၄၅ မိနစ်",
      minutes60: "၆၀ မိနစ်",
      addTask: "လေ့လာမှုအဆင့် ထည့်သွင်းပါ",
      weeklyGoalLabel: "အပတ်စဉ် လေ့လာမှုပန်းတိုင် (မိနစ်)",
      weeklyProgress: "အပတ်စဉ် လေ့လာမှု တိုးတက်မှု",
      studyPlan: "လေ့လာမှု အစီအစဉ်စာရင်း",
      toolLocalNote: "သင့်အစီအစဉ်ကို ဤစက်ပစ္စည်း၏ ဘရောက်ဇာတွင်သာ သိမ်းဆည်းထားပါသည်။",
      focusEyebrow: "တစ်ကြိမ်လျှင် တစ်ခုသာ အာရုံစိုက်ပါ",
      focusTitle: "အာရုံစိုက်လေ့လာချိန်",
      focusDescription: "အချိန်တိုတစ်ခု သတ်မှတ်ပါ၊ အာရုံပျံ့လွင့်မှုများကို ဖယ်ရှားပြီး အချိန်ပြည့်သောအခါ အနားယူပါ။",
      timerLengthLabel: "လေ့လာချိန် အရှည်",
      timerReady: "သင်အဆင်သင့်ဖြစ်ပါက စတင်နိုင်ပါသည်။",
      timerRunning: "အာရုံစိုက်လေ့လာနေပါသည်…",
      timerPaused: "ခေတ္တရပ်ထားသည်။ ပြန်လည်စတင်ရန် 'စတင်ပါ' ကို နှိပ်ပါ။",
      timerDone: "အလွန်ကောင်းပါသည်! ခေတ္တအနားယူပါ။",
      timerStart: "လေ့လာမှု စတင်ပါ",
      timerPause: "ခေတ္တရပ်မည်",
      timerReset: "အစမှ ပြန်စမည်",
      timerLocalNote: "အချိန်မှတ်နာရီသည် ဤတက်ဘ်အတွင်းသာ အလုပ်လုပ်ပြီး မည်သည့်ဒေတာမျှ အပြင်သို့ မပို့ပါ။",
      finderKicker: "Lumo Bridge · ကမ္ဘာလုံးဆိုင်ရာ အရင်းအမြစ် ရှာဖွေရေး",
      finderTitle: "သင့်အတွက် လေ့လာမှု အခွင့်အလမ်းများကို ရှာဖွေပါ",
      finderDescription: "ကမ္ဘာတစ်ဝှမ်းရှိ ယုံကြည်စိတ်ချရသော လေ့လာမှုအရင်းအမြစ်များကို ရှာဖွေပါ။ စိတ်ဝင်စားမှုအလိုက် စစ်ထုတ်နိုင်ပြီး အသုံးဝင်သောလင့်ခ်များကို သိမ်းဆည်းပါ။",
      searchLabel: "အရင်းအမြစ်များ ရှာဖွေရန်",
      searchPlaceholder: "ဘာသာရပ် သို့မဟုတ် ကျွမ်းကျင်မှုဖြင့် ရှာရန်…",
      categoryLabel: "သင်ယူမှု ပန်းတိုင်",
      allGoals: "ပန်းတိုင် အားလုံး",
      goalLearning: "ကျောင်းနှင့် ပညာရေး",
      goalDigital: "ဒစ်ဂျစ်တယ် ကျွမ်းကျင်မှု",
      goalEducators: "ဆရာများအတွက် အရင်းအမြစ်",
      goalWellbeing: "ကျန်းမာရေးနှင့် စိတ်ချမ်းသာမှု",
      regionLabel: "ရရှိနိုင်သော ဒေသ",
      worldwide: "တစ်ကမ္ဘာလုံး",
      regionAfrica: "အာဖရိက",
      regionAsia: "အာရှ",
      regionEurope: "ဥရောပ",
      regionNorthAmerica: "မြောက်အမေရိက",
      regionSouthAmerica: "တောင်အမေရိက",
      regionOceania: "အိုရှန်းနီးယား",
      savedOnly: "သိမ်းဆည်းထားသည်များ",
      exportSaved: "သိမ်းဆည်းထားသော လင့်ခ်များ ဒေါင်းလုဒ်ရယူရန်",
      noResultsTitle: "ကိုက်ညီမှု မရှိသေးပါ",
      noResultsDescription: "အခြားစကားလုံးဖြင့် ရှာဖွေပါ သို့မဟုတ် စစ်ထုတ်မှု ပြောင်းလဲကြည့်ပါ။",
      resetFilters: "စစ်ထုတ်မှုများ ဖျက်ပါ",
      suggestSummary: "အထောက်အကူပြု အရင်းအမြစ်ရှိပါသလား။ ဤစက်တွင် သိမ်းဆည်းပါ",
      localStorageNote: "သင့်ထည့်သွင်းချက်သည် ဤဘရောက်ဇာတွင်သာ ရှိနေမည်ဖြစ်ပြီး အခြားသူများထံ မျှဝေမည်မဟုတ်ပါ။",
      resourceName: "အရင်းအမြစ် အမည်",
      resourceUrl: "ဝဘ်ဆိုဒ် လင့်ခ်",
      resourceDescription: "အဘယ်ကြောင့် အသုံးဝင်သနည်း။",
      descriptionPlaceholder: "ဤအရင်းအမြစ်အကြောင်း အကျဉ်းချုပ် မှတ်စုရေးပါ…",
      resourceGoal: "သင်ယူမှု ပန်းတိုင်",
      resourceRegion: "ဒေသ",
      saveResource: "အရင်းအမြစ် သိမ်းဆည်းမည်",
      directoryNote: "ပြင်ပအရင်းအမြစ်များကို သီးခြားစီမံခန့်ခွဲထားပါသည်။ သင့်ဒေသအတွက် အသုံးပြုနိုင်မှုနှင့် ဘာသာစကားကို စစ်ဆေးပါ။",
      languageNote: "လက်ရှိတွင် အင်္ဂလိပ်နှင့် မြန်မာဘာသာစကားများကိုသာ ပံ့ပိုးထားပါသည်။",
      tutorKicker: "အတူတကွ သင်ယူပါ",
      tutorTitle: "လမ်းညွှန်ဆရာများနှင့် တွေ့ဆုံပါ",
      tutorDescription: "ဘာသာရပ်၊ ဘာသာစကားနှင့် ဒေသအလိုက် နမူနာဆရာများ၏ အချက်အလက်များကို လေ့လာပါ။",
      tutorDemoNotice: "ဤအရာများသည် နမူနာပရိုဖိုင်များသာဖြစ်ပြီး အစစ်အမှန်မဟုတ်ပါ။ ဤရှေ့ပြေးစနစ်တွင် အတန်းကြိုတင်မှာယူ၍ မရနိုင်ပါ။",
      reviewKicker: "သင်ယူသူများ၏ အသံများ",
      reviewTitle: "ဆရာနှင့်ပတ်သက်သော သုံးသပ်ချက် မျှဝေပါ",
      reviewPrivacy: "သုံးသပ်ချက်များကို ဤဘရောက်ဇာတွင်သာ သိမ်းဆည်းထားပြီး လူသိရှင်ကြား မမျှဝေပါ။",
      reviewTutor: "ဆရာ ပရိုဖိုင်",
      reviewRating: "သင့်အဆင့်သတ်မှတ်ချက်",
      chooseRating: "အဆင့်သတ်မှတ်ချက် ရွေးပါ",
      ratingExcellent: "၅ — အလွန်ကောင်းမွန်သည်",
      ratingVeryGood: "၄ — အထူးကောင်းသည်",
      ratingGood: "၃ — ကောင်းသည်",
      ratingNeedsWork: "၂ — တိုးတက်ရန် လိုအပ်သည်",
      ratingPoor: "၁ — ညံ့သည်",
      reviewName: "ဖော်ပြမည့် အမည် (ရွေးချယ်နိုင်သည်)",
      reviewMessage: "သင့်သုံးသပ်ချက်",
      submitReview: "သုံးသပ်ချက် သိမ်းဆည်းမည်",
      impactKicker: "အရေးကြီးသောအရာများ",
      impactTitle: "နည်းပညာသည် တံခါးများကို ဖွင့်ပေးသင့်သည်၊ အတားအဆီးများ မဖြစ်သင့်ပါ",
      impactDescription: "လူတို့၏ လက်တွေ့ဘဝမှစတင်ကာ နေ့စဉ်ဘဝနှင့် သဟဇာတဖြစ်သော သင်ယူမှုကိရိယာများကို တည်ဆောက်ပါသည်။",
      impactAccessTitle: "လူတိုင်းအတွက် လက်လှမ်းမီမှု",
      impactAccessDescription: "လိုအပ်ချက်အမျိုးမျိုး၊ ဘာသာစကားများနှင့် စက်ပစ္စည်းများအတွက် ရည်ရွယ်ဒီဇိုင်းထုတ်ထားသော သင်ယူမှု အတွေ့အကြုံ။",
      impactGrowthTitle: "တိုးတက်ရန် ယုံကြည်မှု",
      impactGrowthDescription: "တိုတိုတုတ်တုတ် သင်ခန်းစာများနှင့် အားပေးစကားများက သင်ယူသူများကို တစ်လှမ်းချင်း တိုးတက်စေပါသည်။",
      impactEducatorTitle: "ဆရာများအတွက် အထောက်အကူ",
      impactEducatorDescription: "သင်ယူမှုကို လမ်းညွှန်ရန်နှင့် အမှန်တကယ် လိုအပ်သောနေရာတွင် ကူညီပံ့ပိုးပေးနိုင်သော နည်းလမ်းများ။",
      impactCommunityTitle: "ပိုမိုခိုင်မာသော လူထုအဖွဲ့အစည်းများ",
      impactCommunityDescription: "မိသားစုများ၊ ဆရာများနှင့် ဒေသခံဆရာများ သင်ယူမှုခရီးစဉ်တွင် ပါဝင်နိုင်စေမည့် ကိရိယာများ။",
      approachKicker: "လူကို အမြဲတမ်း ဦးစားပေးသည်",
      approachTitle: "တိုးတက်မှုဆိုသည်မှာ သင်ခန်းစာတစ်ခု ပြီးဆုံးရုံထက်မကပါ",
      approachDescription: "ပညာရေးသည် လူတို့အား အသိပညာ၊ ယုံကြည်မှုနှင့် အနာဂတ်အတွက် ရွေးချယ်ခွင့်များကို တည်ဆောက်ပေးပါသည်။",
      missionTitle: "ကျွန်ုပ်တို့၏ ရည်မှန်းချက်",
      missionDescription: "အသုံးဝင်သော သင်ယူမှုကို လက်လှမ်းမီရန်နှင့် ဆက်လက်လေ့လာနိုင်ရန် ပိုမိုလွယ်ကူစေခြင်း။",
      beliefTitle: "ကျွန်ုပ်တို့၏ ယုံကြည်ချက်",
      beliefDescription: "လူတိုင်းတွင် ကြီးထွားဖွံ့ဖြိုးရန် အခွင့်အလမ်းနှင့် အထောက်အပံ့ ရပိုင်ခွင့်ရှိသည်။",
      journeyKicker: "လက်တွေ့ကျသော လမ်းကြောင်း",
      journeyTitle: "သေးငယ်သော ခြေလှမ်းများသည် ရေရှည်ပြောင်းလဲမှုကို ဖန်တီးနိုင်သည်",
      journeyDescription: "သင့်လျော်သော လူများနှင့် ပံ့ပိုးမှုများ ချိတ်ဆက်မိသောအခါ သင်ယူမှုသည် အကောင်းဆုံး အလုပ်ဖြစ်ပါသည်။",
      journeyStepOneTitle: "စတင်မည့်နေရာကို ရှာဖွေပါ",
      journeyStepOneDescription: "မိမိနှင့် သင့်လျော်သော ပန်းတိုင်များ၊ ဘာသာစကားနှင့် သင်ယူမှုများကို ရွေးချယ်ပါ။",
      journeyStepTwoTitle: "လက်တွေ့ဘဝတွင် လေ့လာပါ",
      journeyStepTwoDescription: "ဖုန်းပေါ်တွင် အချိန်တို သင်ခန်းစာများကို အသုံးပြုပြီး အဆင်ပြေစွာ လေ့လာပါ။",
      journeyStepThreeTitle: "အတူတကွ တိုးတက်ပါ",
      journeyStepThreeDescription: "တိုးတက်မှုကို အသိအမှတ်ပြုပြီး မိသားစု၊ ဆရာများနှင့်အတူ ခရီးဆက်ပါ။",
      joinKicker: "ကျွန်ုပ်တို့နှင့်အတူ တည်ဆောက်ပါ",
      joinTitle: "လူတိုင်း သင်ယူနိုင်မည့် အနာဂတ်ကို ဖန်တီးရာတွင် ကူညီပါ",
      joinDescription: "ပိုမိုလွှမ်းခြုံနိုင်သော နည်းလမ်းကို စူးစမ်းရှာဖွေနေသည့် သင်ယူသူများ၊ ဆရာများနှင့်အတူ ပါဝင်လိုက်ပါ။",
      footerLabel: "© ၂၀၂၆ Lumo · လူသားဗဟိုပြု သင်ယူမှု ရှေ့ပြေးပုံစံ",
      backHome: "Lumo ပင်မသို့ ပြန်သွားရန်",
      footerContact: "Lumo ကို ဆက်သွယ်ရန်"
    },
    es: {
      pageTitle: "Lumo | Tecnología para el desarrollo humano",
      skipLink: "Saltar al contenido",
      topLine: "Tecnología para el desarrollo humano y la educación",
      topNote: "El aprendizaje se fortalece en comunidad",
      homeAria: "Inicio de Lumo",
      studentTools: "Herramientas de estudio",
      findSupport: "Buscar apoyo",
      findTutors: "Buscar tutores",
      learnerExperience: "Experiencia del estudiante",
      ourApproach: "Nuestro enfoque",
      chooseLanguage: "Seleccionar idioma",
      joinPilot: "Unirse al piloto",
      heroTag: "La educación es un derecho humano y un camino hacia adelante",
      heroTitle: "Aprendizaje que ayuda a las personas a prosperar.",
      heroDescription: "Lumo conecta a estudiantes, educadores y comunidades con herramientas prácticas e inclusivas.",
      discoverApproach: "Descubre nuestro enfoque",
      heroNote: "Diseñado para personas: accesible, motivador y listo para la vida real.",
      heroSticker: "Aprende a tu propio ritmo",
      audienceLearners: "Para estudiantes",
      audienceEducators: "Junto a educadores",
      audienceFamilies: "Con las familias",
      audienceCommunity: "Arraigado en la comunidad"
    },
    fr: {
      pageTitle: "Lumo | Technologie pour le développement humain",
      skipLink: "Passer au contenu",
      topLine: "Technologie pour le développement humain et l'éducation",
      topNote: "L'apprentissage grandit ensemble",
      homeAria: "Accueil Lumo",
      studentTools: "Outils d'étude",
      findSupport: "Trouver de l'aide",
      findTutors: "Trouver des tuteurs",
      learnerExperience: "Expérience apprenant",
      ourApproach: "Notre approche",
      chooseLanguage: "Choisir la langue",
      joinPilot: "Rejoindre le pilote",
      heroTag: "L'éducation est un droit humain et un chemin vers l'avenir",
      heroTitle: "Un apprentissage qui aide chacun à s'épanouir.",
      heroDescription: "Lumo réunit apprenants, éducateurs et communautés autour d'outils inclusifs et pratiques.",
      discoverApproach: "Découvrez notre approche",
      heroNote: "Conçu d'abord pour l'humain : accessible, encourageant et adapté au quotidien.",
      heroSticker: "Apprenez à votre rythme",
      audienceLearners: "Pour les apprenants",
      audienceEducators: "Avec les éducateurs",
      audienceFamilies: "Avec les familles",
      audienceCommunity: "Ancré dans la communauté"
    },
    ar: {
      pageTitle: "لومو | التكنولوجيا من أجل التنمية البشرية",
      skipLink: "الانتقال إلى المحتوى",
      topLine: "التكنولوجيا للتنمية البشرية والتعليم",
      topNote: "التعلم ينمو معاً بشكل أقوى",
      homeAria: "صفحة لومو الرئيسية",
      studentTools: "أدوات الدراسة",
      findSupport: "البحث عن الدعم",
      findTutors: "البحث عن معلمين",
      learnerExperience: "تجربة المتعلم",
      ourApproach: "نهجنا",
      chooseLanguage: "اختر اللغة",
      joinPilot: "انضم إلى التجربة",
      heroTag: "التعليم حق من حقوق الإنسان وطريق نحو المستقبل",
      heroTitle: "تعلم يساعد الناس على الازدهار.",
      heroDescription: "يجمع لومو بين المتعلمين والمعلمين والمجتمعات بأدوات عملية وشاملة للتعلم والنمو.",
      discoverApproach: "اكتشف نهجنا",
      heroNote: "مصمم للإنسان أولاً: ميسر، مشجع، وجاهز للحياة الحقيقية.",
      heroSticker: "تعلم بالسرعة التي تناسبك",
      audienceLearners: "للمتعلمين",
      audienceEducators: "إلى جانب المعلمين",
      audienceFamilies: "مع العائلات",
      audienceCommunity: "متجذر في المجتمع"
    },
    hi: {
      pageTitle: "लुमो | मानव विकास के लिए प्रौद्योगिकी",
      skipLink: "सीधे सामग्री पर जाएं",
      topLine: "मानव विकास और शिक्षा के लिए प्रौद्योगिकी",
      topNote: "साथ मिलकर सीखना अधिक प्रभावी होता है",
      homeAria: "लुमो होम",
      studentTools: "अध्ययन उपकरण",
      findSupport: "सहायता खोजें",
      findTutors: "ट्यूटर खोजें",
      learnerExperience: "शिक्षार्थी अनुभव",
      ourApproach: "हमारा दृष्टिकोण",
      chooseLanguage: "भाषा चुनें",
      joinPilot: "पायलट से जुड़ें",
      heroTag: "शिक्षा एक मानवाधिकार और प्रगति का मार्ग है",
      heroTitle: "सीखना जो लोगों को सशक्त बनाता है।",
      heroDescription: "लुमो शिक्षार्थियों, शिक्षकों और समुदायों को व्यावहारिक और समावेशी उपकरणों से जोड़ता है।",
      discoverApproach: "हमारा दृष्टिकोण जानें",
      heroNote: "लोगों को प्राथमिकता देकर डिज़ाइन किया गया: सुलभ, उत्साहवर्धक और वास्तविक जीवन के अनुकूल।",
      heroSticker: "अपनी गति से सीखें",
      audienceLearners: "शिक्षार्थियों के लिए",
      audienceEducators: "शिक्षकों के साथ",
      audienceFamilies: "परिवारों के साथ",
      audienceCommunity: "समुदाय में निहित"
    }
  };

  /* =============================================================
   * Initial Educational Catalog & Data Sources (Myanmar Centric)
   * ============================================================= */
  const INITIAL_RESOURCES = [
    {
      id: "khan-academy",
      name: "Khan Academy",
      url: "https://www.khanacademy.org/",
      description: "Free lessons and practice in subjects including math, science, computing, and more.",
      category: "learning",
      region: "Global"
    },
    {
      id: "bbc-learning",
      name: "BBC Learning English",
      url: "https://www.bbc.co.uk/learningenglish",
      description: "Free English lessons, grammar, vocabulary, and listening practice.",
      category: "learning",
      region: "Global"
    },
    {
      id: "mit-ocw",
      name: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/",
      description: "Free course materials in mathematics, science, engineering, computing, and other subjects.",
      category: "learning",
      region: "Global"
    },
    {
      id: "code-org",
      name: "Code.org",
      url: "https://code.org/",
      description: "Free computer science and coding lessons for learners of all ages.",
      category: "digital",
      region: "Global"
    },
    {
      id: "medg-monastic",
      name: "Monastic Education Development Group (MEDG)",
      url: "https://medgmyanmar.org",
      description: "Teacher development toolkits, child-centered curriculum materials, and community reading programs supporting over 1,500 Monastic Schools (ဘက) across Myanmar.",
      category: "educators",
      region: "Asia"
    },
    {
      id: "pyinya-tagar",
      name: "Pyinya Tagar Distance Academy",
      url: "https://pyinyatagar.academy",
      description: "Tuition-free open distance learning platform for Myanmar youth, offering foundational science, humanities, and critical thinking courses.",
      category: "learning",
      region: "Asia"
    },
    {
      id: "beyond-access-mbapf",
      name: "Beyond Access Myanmar (MBAPF)",
      url: "https://beyondaccess.net",
      description: "Practical digital literacy, mobile technology manuals, and tablet learning guides implemented across 55+ public community libraries in Myanmar.",
      category: "digital",
      region: "Asia"
    },
    {
      id: "teach-for-myanmar",
      name: "Teach For Myanmar Open Hub",
      url: "https://teachformyanmar.org",
      description: "Community-led STEM lesson plans, bilingual English worksheets, and habit-building guides designed by volunteer educators for high school students.",
      category: "educators",
      region: "Asia"
    },
    {
      id: "code-for-myanmar",
      name: "Code for Myanmar & Digital Youth Hub",
      url: "https://codeformyanmar.org",
      description: "Hands-on introductory coding (HTML, CSS, Python) and digital livelihood modules optimized for low-end smartphones and offline editors.",
      category: "digital",
      region: "Asia"
    },
    {
      id: "open-dev-myanmar",
      name: "Open Development Myanmar Education Hub",
      url: "https://opendevelopmentmyanmar.net",
      description: "Open-access educational research, national curriculum standards, vocational training benchmarks, and community learning repositories.",
      category: "learning",
      region: "Asia"
    },
    {
      id: "counselling-corner-mm",
      name: "Youth Mental Wellness & Stress Guides",
      url: "https://counsellingcornermyanmar.com",
      description: "Exam anxiety management, youth mindfulness exercises, and mental wellbeing resources for students overcoming learning disruptions.",
      category: "wellbeing",
      region: "Asia"
    },
    {
      id: "bbc-learning-myanmar",
      name: "BBC Learning English Myanmar Archive",
      url: "https://www.bbc.co.uk/learningenglish/burmese",
      description: "Everyday conversational English, grammar lessons, and workplace vocabulary explained with clear bilingual Myanmar audio and notes.",
      category: "learning",
      region: "Asia"
    },
    {
      id: "tvet-skills-lab",
      name: "Myanmar TVET & Practical Skills Lab",
      url: "https://tvetmyanmar.org",
      description: "Vocational guides on mobile phone hardware repair, home solar electrical setups, and basic bookkeeping for self-reliant youth.",
      category: "digital",
      region: "Asia"
    },
    {
      id: "who-community-myanmar",
      name: "WHO Community Health & First Aid Guides",
      url: "https://www.who.int/myanmar",
      description: "School health protocols, seasonal disease prevention, and community first-aid guides essential for teachers and monastic school administrators.",
      category: "wellbeing",
      region: "Asia"
    }
  ];

  const SAMPLE_TUTORS = [
    {
      id: "sayar-u-win-naing",
      name: "Sayar U Win Naing",
      role: "Matriculation Physics & Mathematics Specialist",
      region: "Asia (Mandalay)",
      languages: ["Burmese", "English"],
      bio: "15+ years mentoring high school and monastic school candidates to master Physics formulas and Advanced Mathematics using intuitive everyday analogies."
    },
    {
      id: "daw-htet-htet-aung",
      name: "Daw Htet Htet Aung",
      role: "High School English & Grammar Guide",
      region: "Asia (Yangon)",
      languages: ["Burmese", "English"],
      bio: "Community educator focused on building student confidence in English grammar, essay composition, and reading comprehension for distance learners."
    },
    {
      id: "ko-sai-naw-kham",
      name: "Ko Sai Naw Kham",
      role: "Applied Digital Skills & Web Development Mentor",
      region: "Asia (Shan State)",
      languages: ["Burmese", "Shan", "English"],
      bio: "Volunteer tech educator conducting mobile coding and digital literacy workshops for youth across rural community learning labs."
    },
    {
      id: "daw-thinzar-myint",
      name: "Daw Thinzar Myint",
      role: "Chemistry & Biology High School Educator",
      region: "Asia (Ayeyarwady)",
      languages: ["Burmese", "English"],
      bio: "Specializes in demystifying Organic Chemistry and Cell Biology through safe, low-cost home experiments without requiring expensive laboratory equipment."
    }
  ];

  /* =============================================================
   * 2. State & Local Storage Management
   * ============================================================= */
  const Storage = {
    get(key, fallback) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.warn('Storage set failed:', e);
      }
    }
  };

  /* =============================================================
   * 3. Internationalization (i18n) Engine
   * ============================================================= */
  let currentLanguage = 'en';

  function setLanguage(lang) {
    currentLanguage = Object.prototype.hasOwnProperty.call(I18N_TRANSLATIONS, lang) ? lang : 'en';
    document.documentElement.lang = currentLanguage;
    document.documentElement.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
    const languagePicker = document.getElementById('language-picker');
    if (languagePicker) {
      languagePicker.value = currentLanguage;
    }

    const dict = I18N_TRANSLATIONS[currentLanguage];

    // 1. Text content
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const text = dict[key];
      if (text) {
        el.textContent = text;
      }
    });

    // 2. Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const placeholder = dict[key];
      if (placeholder) {
        el.setAttribute('placeholder', placeholder);
      }
    });

    // 3. Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const aria = dict[key];
      if (aria) {
        el.setAttribute('aria-label', aria);
      }
    });

    updateStudyProgressUI();
  }

  function initI18n() {
    const languagePicker = document.getElementById('language-picker');
    setLanguage(document.documentElement.lang || (languagePicker && languagePicker.value) || 'en');
    if (languagePicker) {
      languagePicker.addEventListener('change', () => setLanguage(languagePicker.value));
    }
  }

  /* =============================================================
   * 4. Responsive Mobile Navigation Drawer
   * ============================================================= */
  function initMobileNavigation() {
    const header = document.getElementById('site-header');
    const toggleBtn = document.getElementById('nav-toggle');
    const drawer = document.getElementById('nav-drawer');
    const backdrop = document.getElementById('nav-backdrop');
    const navLinks = document.querySelectorAll('#nav-menu a');

    if (!toggleBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', 'Close navigation menu');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
    }

    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    backdrop.addEventListener('click', closeDrawer);

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 900) {
          closeDrawer();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        toggleBtn.focus();
      }
    });

    // Sticky header shadow on scroll
    window.addEventListener('scroll', () => {
      if (header) {
        if (window.scrollY > 20) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      }
    }, { passive: true });
  }

  /* =============================================================
   * 5. Student Dashboard: Study Planner & Goal Progress
   * ============================================================= */
  let studyTasks = Storage.get('lumo_tasks', [
    { id: 1, title: 'Grade 11 Physics: Boyle\'s Law & gas pressure', minutes: 25, done: true },
    { id: 2, title: 'English Essay: Practice paragraph writing on water festival', minutes: 25, done: false },
    { id: 3, title: 'Grade 10 Math: Simultaneous equations tea shop practice', minutes: 15, done: false }
  ]);
  let weeklyGoal = Storage.get('lumo_goal', 180);

  function updateStudyProgressUI() {
    const progressBar = document.getElementById('study-progress');
    const progressText = document.getElementById('study-progress-text');
    const goalInput = document.getElementById('weekly-goal');

    if (!progressBar || !progressText) return;

    if (goalInput && Number(goalInput.value) !== weeklyGoal) {
      goalInput.value = weeklyGoal;
    }

    const completedMinutes = studyTasks
      .filter((t) => t.done)
      .reduce((sum, t) => sum + Number(t.minutes), 0);

    progressBar.max = weeklyGoal;
    progressBar.value = Math.min(completedMinutes, weeklyGoal);

    const percentage = weeklyGoal > 0 ? Math.round((completedMinutes / weeklyGoal) * 100) : 0;

    progressText.textContent = `${completedMinutes} of ${weeklyGoal} minutes completed (${percentage}%)`;
  }

  function renderStudyTasks() {
    const list = document.getElementById('study-task-list');
    if (!list) return;

    list.innerHTML = '';

    if (studyTasks.length === 0) {
      const emptyNote = document.createElement('li');
      emptyNote.className = 'tool-note';
      emptyNote.style.padding = '0.5rem 0';
      emptyNote.textContent = 'No study steps yet. Add your first step above!';
      list.appendChild(emptyNote);
      updateStudyProgressUI();
      return;
    }

    studyTasks.forEach((task) => {
      const li = document.createElement('li');
      li.className = `task-item ${task.done ? 'is-done' : ''}`;

      const left = document.createElement('div');
      left.className = 'task-left';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-checkbox';
      checkbox.checked = !!task.done;
      checkbox.setAttribute('aria-label', `Mark "${task.title}" as complete`);

      checkbox.addEventListener('change', () => {
        task.done = checkbox.checked;
        Storage.set('lumo_tasks', studyTasks);
        li.classList.toggle('is-done', task.done);
        updateStudyProgressUI();
      });

      const title = document.createElement('span');
      title.className = 'task-title';
      title.textContent = task.title;

      left.appendChild(checkbox);
      left.appendChild(title);

      const minutes = document.createElement('span');
      minutes.className = 'task-minutes';
      minutes.textContent = `${task.minutes}m`;

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'task-delete';
      deleteBtn.setAttribute('aria-label', `Delete task: ${task.title}`);
      deleteBtn.innerHTML = '✕';

      deleteBtn.addEventListener('click', () => {
        studyTasks = studyTasks.filter((t) => t.id !== task.id);
        Storage.set('lumo_tasks', studyTasks);
        renderStudyTasks();
      });

      li.appendChild(left);
      li.appendChild(minutes);
      li.appendChild(deleteBtn);

      list.appendChild(li);
    });

    updateStudyProgressUI();
  }

  function initStudyPlanner() {
    const form = document.getElementById('study-task-form');
    const goalInput = document.getElementById('weekly-goal');
    const feedback = document.getElementById('study-feedback');

    if (goalInput) {
      goalInput.value = weeklyGoal;
      goalInput.addEventListener('change', (e) => {
        const val = parseInt(e.target.value, 10);
        if (!isNaN(val) && val >= 30) {
          weeklyGoal = val;
          Storage.set('lumo_goal', weeklyGoal);
          updateStudyProgressUI();
        }
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskInput = form.elements['task'];
        const minSelect = form.elements['minutes'];

        const title = taskInput.value.trim();
        const minutes = parseInt(minSelect.value, 10);

        if (!title) return;

        const newTask = {
          id: Date.now(),
          title: title,
          minutes: minutes,
          done: false
        };

        studyTasks.push(newTask);
        Storage.set('lumo_tasks', studyTasks);
        taskInput.value = '';
        renderStudyTasks();

        if (feedback) {
          feedback.textContent = 'Study step added to your plan!';
          feedback.className = 'study-feedback feedback-success';
          setTimeout(() => {
            feedback.textContent = '';
          }, 3000);
        }
      });
    }

    renderStudyTasks();
  }

  /* =============================================================
   * 6. Student Dashboard: Focus Session Timer
   * ============================================================= */
  let timerInterval = null;
  let timerTotalSeconds = 25 * 60;
  let timerRemainingSeconds = 25 * 60;
  let timerState = 'idle'; // 'idle' | 'running' | 'paused'

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  function playGentleChime() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 chord
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);

        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + idx * 0.12 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.12 + 0.9);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.12);
        osc.stop(ctx.currentTime + idx * 0.12 + 1.0);
      });
    } catch (e) {
      // Audio autoplay policy catch
    }
  }

  function initFocusTimer() {
    const lengthSelect = document.getElementById('timer-length');
    const display = document.getElementById('timer-display');
    const statusText = document.getElementById('timer-status');
    const startBtn = document.getElementById('timer-start');
    const pauseBtn = document.getElementById('timer-pause');
    const resetBtn = document.getElementById('timer-reset');

    if (!display || !startBtn || !pauseBtn || !resetBtn) return;

    function updateDisplay() {
      display.textContent = formatTime(timerRemainingSeconds);
      if (timerState === 'running') {
        document.title = `(${formatTime(timerRemainingSeconds)}) Lumo Focus`;
      } else {
        document.title = I18N_TRANSLATIONS[currentLanguage]?.pageTitle || 'Lumo | Technology for human development';
      }
    }

    function setStatus(textKey) {
      const dict = I18N_TRANSLATIONS[currentLanguage] || I18N_TRANSLATIONS['en'];
      statusText.textContent = dict[textKey] || textKey;
    }

    if (lengthSelect) {
      lengthSelect.addEventListener('change', () => {
        if (timerState === 'running') {
          clearInterval(timerInterval);
        }
        timerState = 'idle';
        const mins = parseInt(lengthSelect.value, 10) || 25;
        timerTotalSeconds = mins * 60;
        timerRemainingSeconds = timerTotalSeconds;
        updateDisplay();
        setStatus('timerReady');
        startBtn.textContent = (I18N_TRANSLATIONS[currentLanguage] || I18N_TRANSLATIONS.en).timerStart;
        pauseBtn.disabled = true;
      });
    }

    startBtn.addEventListener('click', () => {
      if (timerState === 'running') return;

      timerState = 'running';
      pauseBtn.disabled = false;
      setStatus('timerRunning');
      startBtn.textContent = 'Running…';

      clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        if (timerRemainingSeconds > 0) {
          timerRemainingSeconds--;
          updateDisplay();
        } else {
          clearInterval(timerInterval);
          timerState = 'idle';
          setStatus('timerDone');
          startBtn.textContent = (I18N_TRANSLATIONS[currentLanguage] || I18N_TRANSLATIONS.en).timerStart;
          pauseBtn.disabled = true;
          playGentleChime();
        }
      }, 1000);
    });

    pauseBtn.addEventListener('click', () => {
      if (timerState === 'running') {
        clearInterval(timerInterval);
        timerState = 'paused';
        setStatus('timerPaused');
        startBtn.textContent = 'Resume';
        pauseBtn.disabled = true;
      }
    });

    resetBtn.addEventListener('click', () => {
      clearInterval(timerInterval);
      timerState = 'idle';
      const mins = lengthSelect ? parseInt(lengthSelect.value, 10) : 25;
      timerTotalSeconds = mins * 60;
      timerRemainingSeconds = timerTotalSeconds;
      updateDisplay();
      setStatus('timerReady');
      startBtn.textContent = (I18N_TRANSLATIONS[currentLanguage] || I18N_TRANSLATIONS.en).timerStart;
      pauseBtn.disabled = true;
    });

    updateDisplay();
  }

  /* =============================================================
   * 7. Lumo Bridge: Global Resource Finder & Bookmarks
   * ============================================================= */
  let savedResourceIds = new Set(Storage.get('lumo_saved_resources', ['khan-academy', 'bbc-learning']));
  let customResources = Storage.get('lumo_custom_resources', []);
  let showSavedOnly = false;

  function getAllResources() {
    return [...customResources, ...INITIAL_RESOURCES];
  }

  const subjectTerms = {
    math: ["math", "mathematics", "algebra", "geometry", "calculus", "arithmetic"],
    science: ["science", "physics", "chemistry", "biology"],
    computing: ["computing", "computer", "coding", "programming", "digital", "technology"],
    languages: ["language", "english", "grammar", "reading", "writing", "literacy"],
    teaching: ["teaching", "teacher", "educator", "curriculum", "instruction"],
    health: ["health", "wellbeing", "well-being", "medical", "healthcare", "first aid"]
  };

  function matchesSubject(resource, subject) {
    if (subject === 'all') return true;
    const searchable = `${resource.name} ${resource.description}`.toLowerCase();
    return subjectTerms[subject].some((term) => searchable.includes(term));
  }

  function getSafeResourceUrl(rawUrl) {
    try {
      const parsed = new URL(String(rawUrl || '').trim());
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch (e) {
      // Fall through to safe fallback
    }
    return '#find-support';
  }

  function renderResources() {
    const grid = document.getElementById('resource-grid');
    const emptyState = document.getElementById('finder-empty');
    const countDisplay = document.getElementById('resource-count');
    const savedCountBadge = document.getElementById('saved-count');

    if (!grid) return;

    if (savedCountBadge) {
      savedCountBadge.textContent = savedResourceIds.size;
    }

    const searchInput = document.getElementById('resource-search');
    const categorySelect = document.getElementById('category-filter');
    const subjectSelect = document.getElementById('subject-filter');
    const regionSelect = document.getElementById('region-filter');

    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const selectedCategory = categorySelect ? categorySelect.value : 'all';
    const selectedSubject = subjectSelect ? subjectSelect.value : 'all';
    const selectedRegion = regionSelect ? regionSelect.value : 'all';

    const all = getAllResources();
    const filtered = all.filter((item) => {
      if (showSavedOnly && !savedResourceIds.has(item.id)) {
        return false;
      }
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!matchesSubject(item, selectedSubject)) {
        return false;
      }
      if (selectedRegion !== 'all') {
        if (selectedRegion === 'Global' && item.region !== 'Global') return false;
        if (selectedRegion !== 'Global' && item.region !== selectedRegion && item.region !== 'Global') return false;
      }
      if (query) {
        const matchTitle = item.name.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchRegion = item.region.toLowerCase().includes(query);
        if (!matchTitle && !matchDesc && !matchRegion) {
          return false;
        }
      }
      return true;
    });

    grid.innerHTML = '';

    if (countDisplay) {
      countDisplay.textContent = `Showing ${filtered.length} learning resources`;
    }

    if (filtered.length === 0) {
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    filtered.forEach((res) => {
      const card = document.createElement('article');
      card.className = 'resource-card';

      const isSaved = savedResourceIds.has(res.id);
      const safeUrl = getSafeResourceUrl(res.url);

      card.innerHTML = `
        <div class="resource-card-top">
          <span class="resource-badge badge-${res.category}">${res.category}</span>
          <button class="bookmark-btn ${isSaved ? 'is-saved' : ''}" type="button"
            aria-label="${isSaved ? 'Remove from saved' : 'Save resource'}: ${res.name}"
            title="${isSaved ? 'Remove from saved' : 'Save resource'}">
            ${isSaved ? '♥' : '♡'}
          </button>
        </div>
        <h3>${res.name}</h3>
        <p>${res.description}</p>
        <div class="resource-card-bottom">
          <span class="resource-region">📍 ${res.region}</span>
          <a class="btn resource-link" href="${safeUrl}" target="_blank" rel="noopener noreferrer"
            aria-label="Visit ${res.name} official website">
            Visit <span aria-hidden="true">↗</span>
          </a>
        </div>
      `;

      const bookmarkBtn = card.querySelector('.bookmark-btn');
      bookmarkBtn.addEventListener('click', () => {
        if (savedResourceIds.has(res.id)) {
          savedResourceIds.delete(res.id);
        } else {
          savedResourceIds.add(res.id);
        }
        Storage.set('lumo_saved_resources', Array.from(savedResourceIds));
        renderResources();
      });

      grid.appendChild(card);
    });
  }

  function initResourceFinder() {
    const searchInput = document.getElementById('resource-search');
    const categorySelect = document.getElementById('category-filter');
    const subjectSelect = document.getElementById('subject-filter');
    const regionSelect = document.getElementById('region-filter');
    const savedToggle = document.getElementById('saved-toggle');
    const resetBtn = document.getElementById('reset-filters');
    const exportBtn = document.getElementById('export-saved');
    const suggestForm = document.getElementById('suggest-resource-form');
    const suggestFeedback = document.getElementById('suggest-feedback');

    if (searchInput) {
      searchInput.addEventListener('input', renderResources);
    }
    if (categorySelect) {
      categorySelect.addEventListener('change', renderResources);
    }
    if (subjectSelect) {
      subjectSelect.addEventListener('change', renderResources);
    }
    if (regionSelect) {
      regionSelect.addEventListener('change', renderResources);
    }

    if (savedToggle) {
      savedToggle.addEventListener('click', () => {
        showSavedOnly = !showSavedOnly;
        savedToggle.setAttribute('aria-pressed', showSavedOnly ? 'true' : 'false');
        renderResources();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (categorySelect) categorySelect.value = 'all';
        if (subjectSelect) subjectSelect.value = 'all';
        if (regionSelect) regionSelect.value = 'all';
        showSavedOnly = false;
        if (savedToggle) savedToggle.setAttribute('aria-pressed', 'false');
        renderResources();
      });
    }

    // Export saved links to file
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const all = getAllResources();
        const saved = all.filter((r) => savedResourceIds.has(r.id));
        if (saved.length === 0) {
          alert('You have not saved any resources yet.');
          return;
        }

        const lines = [
          '=== LUMO BRIDGE - SAVED LEARNING LINKS ===',
          `Exported on: ${new Date().toLocaleDateString()}`,
          `Total links: ${saved.length}`,
          '--------------------------------------------\n'
        ];

        saved.forEach((item, idx) => {
          lines.push(`${idx + 1}. ${item.name} (${item.category} · ${item.region})`);
          lines.push(`   Link: ${item.url}`);
          lines.push(`   Description: ${item.description}\n`);
        });

        const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `lumo-saved-resources-${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }

    // User Suggestion Form
    if (suggestForm) {
      suggestForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = suggestForm.elements['name'];
        const urlInput = suggestForm.elements['url'];
        const descInput = suggestForm.elements['description'];
        const catSelect = suggestForm.elements['category'];
        const regSelect = suggestForm.elements['region'];

        const newResource = {
          id: `custom-${Date.now()}`,
          name: nameInput.value.trim(),
          url: urlInput.value.trim(),
          description: descInput.value.trim() || 'User suggested resource',
          category: catSelect.value,
          region: regSelect.value
        };

        customResources.unshift(newResource);
        savedResourceIds.add(newResource.id);
        Storage.set('lumo_custom_resources', customResources);
        Storage.set('lumo_saved_resources', Array.from(savedResourceIds));

        suggestForm.reset();
        renderResources();

        if (suggestFeedback) {
          suggestFeedback.textContent = 'Resource saved and added to your list!';
          suggestFeedback.className = 'form-feedback feedback-success';
          setTimeout(() => {
            suggestFeedback.textContent = '';
          }, 3500);
        }
      });
    }

    renderResources();
  }

  /* =============================================================
   * 8. Tutor Mentorship Directory & Reviews
   * ============================================================= */
  let tutorReviews = Storage.get('lumo_reviews', [
    {
      id: 1,
      tutor: 'Sayar U Win Naing',
      rating: 5,
      name: 'Thura Aung (Grade 11 BEHS)',
      message: 'Sayar explains Boyle\'s Law using a bicycle pump analogy. For the first time, gas pressure math clicked for me!',
      date: 'Nov 14, 2026'
    },
    {
      id: 2,
      tutor: 'Daw Htet Htet Aung',
      rating: 5,
      name: 'Nang Kham (Monastic School Candidate)',
      message: 'Very patient guidance with English prepositions and essay structure. Her practice exercises are practical and easy to follow.',
      date: 'Nov 16, 2026'
    },
    {
      id: 3,
      tutor: 'Ko Sai Naw Kham',
      rating: 5,
      name: 'Min Hein (Vocational Youth)',
      message: 'Learned how to build HTML and CSS websites right on an Android phone. Truly impactful mentorship for community learners!',
      date: 'Nov 18, 2026'
    }
  ]);

  function renderTutors() {
    const grid = document.getElementById('tutor-grid');
    const tutorSelect = document.querySelector('#review-form select[name="tutor"]');

    if (grid) {
      grid.innerHTML = '';
      SAMPLE_TUTORS.forEach((tutor) => {
        const card = document.createElement('article');
        card.className = 'tutor-card';

        const initials = tutor.name
          .split(' ')
          .map((n) => n[0])
          .join('');

        card.innerHTML = `
          <div class="tutor-header">
            <div class="tutor-avatar">${initials}</div>
            <div class="tutor-meta">
              <h3>${tutor.name}</h3>
              <p class="tutor-role">${tutor.role}</p>
            </div>
          </div>
          <div class="tutor-tags">
            <span class="tutor-tag">📍 ${tutor.region}</span>
            ${tutor.languages.map((l) => `<span class="tutor-tag">${l}</span>`).join('')}
          </div>
          <p class="tutor-bio">${tutor.bio}</p>
        `;
        grid.appendChild(card);
      });
    }

    if (tutorSelect && tutorSelect.options.length <= 1) {
      tutorSelect.innerHTML = '';
      SAMPLE_TUTORS.forEach((tutor) => {
        const opt = document.createElement('option');
        opt.value = tutor.name;
        opt.textContent = `${tutor.name} (${tutor.role})`;
        tutorSelect.appendChild(opt);
      });
    }
  }

  function renderReviews() {
    const list = document.getElementById('review-list');
    if (!list) return;

    list.innerHTML = '';

    tutorReviews.forEach((rev) => {
      const card = document.createElement('div');
      card.className = 'review-card';

      const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);

      card.innerHTML = `
        <div class="review-card-top">
          <span class="review-author">${rev.name || 'Anonymous learner'} on ${rev.tutor}</span>
          <span class="review-stars" aria-label="${rev.rating} out of 5 stars">${stars}</span>
        </div>
        <p class="review-text">${rev.message}</p>
      `;

      list.appendChild(card);
    });
  }

  function initTutorReviews() {
    const form = document.getElementById('review-form');
    const feedback = document.getElementById('review-feedback');

    renderTutors();
    renderReviews();

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const tutor = form.elements['tutor'].value;
        const rating = parseInt(form.elements['rating'].value, 10);
        const name = form.elements['name'].value.trim();
        const message = form.elements['review'].value.trim();

        if (!tutor || !rating || !message) return;

        const newReview = {
          id: Date.now(),
          tutor: tutor,
          rating: rating,
          name: name || (currentLanguage === 'my' ? 'အမည်မဖော်လိုသူ' : 'Anonymous learner'),
          message: message,
          date: new Date().toLocaleDateString()
        };

        tutorReviews.unshift(newReview);
        Storage.set('lumo_reviews', tutorReviews);

        form.reset();
        renderReviews();

        if (feedback) {
          feedback.textContent = 'Review saved locally! Thank you for sharing.';
          feedback.className = 'review-feedback feedback-success';
          setTimeout(() => {
            feedback.textContent = '';
          }, 3500);
        }
      });
    }
  }

  /* =============================================================
   * 9. Myanmar AI Mentor (Saya Lumo) Knowledge Engine
   * ============================================================= */
  const AI_MENTOR_KNOWLEDGE_BASE = {
    "physics-boyle": {
      topic: "Physics: Boyle's Law & Gas Pressure",
      grade_level: "O level Science",
      concept_summary: "Boyle's Law states that for a fixed mass of gas at constant temperature, pressure and volume are inversely proportional (P1V1 = P2V2).",
      myanmar_analogy: "Think of pumping air into a bicycle tire before riding to school. When you push the pump handle down, you squeeze the air into a smaller volume. The air molecules resist and push back harder against your hand because pressure increases as volume decreases!",
      step_by_step_solution: [
        "1. Identify given variables: Initial pressure (P1) and initial volume (V1).",
        "2. Note the container change: If volume is halved (V2 = 0.5 × V1), the pressure must double.",
        "3. Apply formula: P2 = (P1 × V1) / V2 to calculate final pressure."
      ],
      common_exam_pitfalls: "Temperature MUST remain constant. If the problem states heating occurred, Boyle's Law cannot be applied alone.",
      actionable_15min_practice: "Take an empty plastic water bottle with its cap screwed on tight. Squeeze it with both hands. Note how resistance increases as volume shrinks. Write P1V1 = P2V2 in your notebook.",
      encouragement: "Every great scientist started by observing simple things around them. You have a sharp mind—keep learning step by step!"
    },
    "math-linear": {
      topic: "Mathematics: Simultaneous Linear Equations in Market Commerce",
      grade_level: "O level Mathematics",
      concept_summary: "Simultaneous linear equations involve two unknown variables (like prices of two items) that must satisfy two different equations at the same time.",
      myanmar_analogy: "Imagine visiting a local tea shop. Monday's order: 2 cups of tea (x) and 3 samosas (y) costs 1,100 Kyats. Tuesday's order: 1 cup of tea (x) and 1 samosa (y) costs 450 Kyats. Finding 'x' and 'y' is simply calculating the individual price of one tea and one samosa from your bills!",
      step_by_step_solution: [
        "1. Double the second bill: (x + y = 450) × 2 gives 2x + 2y = 900.",
        "2. Subtract this from the first bill (2x + 3y = 1100): (2x - 2x) + (3y - 2y) = (1100 - 900) → y = 200 Kyats (price of 1 samosa).",
        "3. Substitute y = 200 into x + y = 450 → x + 200 = 450 → x = 250 Kyats (price of 1 cup of tea)."
      ],
      common_exam_pitfalls: "Forgetting to multiply both sides of the equal sign when scaling an equation.",
      actionable_15min_practice: "Solve on paper: 3x + y = 700 and x + y = 300. (Hint: Subtract directly to eliminate y!).",
      encouragement: "Math is the tool of smart everyday thinkers. Daily practice turns tricky numbers into effortless habit!"
    },
    "chemistry-mole": {
      topic: "Chemistry: The Mole Concept & Avogadro's Number",
      grade_level: "O level Science",
      concept_summary: "One mole (mol) represents exactly 6.022 × 10^23 elementary particles (atoms or molecules), just as one dozen represents 12 items.",
      myanmar_analogy: "When you go to the market to buy chicken eggs, you don't count 36 eggs one by one—you ask for '3 dozen'. In chemistry, atoms are too microscopic to count individually, so chemists use '1 mole' as a giant counting package of 6.022 × 10^23 particles!",
      step_by_step_solution: [
        "1. Understand the package: 1 mole of any element contains Avogadro's number (6.022 × 10^23) of atoms.",
        "2. Relate to mass: The mass of 1 mole (molar mass in grams) equals the relative atomic mass on the Periodic Table.",
        "3. Calculate moles: Number of moles (n) = Given Mass (g) / Molar Mass (g/mol)."
      ],
      common_exam_pitfalls: "Confusing relative atomic mass (unitless) with molar mass (measured in g/mol).",
      actionable_15min_practice: "Calculate how many moles are in 36 grams of pure water (H2O). (Hint: Molar mass of H2O = 1×2 + 16 = 18 g/mol).",
      encouragement: "Chemistry reveals the invisible building blocks of everything in our world. You are making real progress!"
    },
    "english-essay": {
      topic: "O level English: Structuring an Effective 3-Paragraph Essay",
      grade_level: "O level English",
      concept_summary: "A strong short essay consists of an engaging introduction with a clear main idea, a supportive body paragraph with specific examples, and a reflective conclusion.",
      myanmar_analogy: "Think of an essay like greeting guests during a community festival. First, you welcome them warmly at the gate (Introduction). Next, you serve them delicious tea and local treats with rich hospitality (Body paragraph with details). Finally, you wish them a blessed journey and safe return (Conclusion).",
      step_by_step_solution: [
        "1. Paragraph 1 (Introduction): Hook the reader and state your main point clearly (e.g., 'The Water Festival is a time of renewal across Myanmar communities').",
        "2. Paragraph 2 (Body): Give 2-3 vivid details or reasons explaining how people celebrate together with kindness and respect.",
        "3. Paragraph 3 (Conclusion): Summarize your reflections in 2 sentences about why this tradition strengthens community bonds."
      ],
      common_exam_pitfalls: "Writing one giant continuous paragraph without indentation or transition words (such as 'First', 'Moreover', 'In conclusion').",
      actionable_15min_practice: "Write 3 sentences on paper about your favorite subject in school: 1 sentence stating your choice, 1 sentence explaining why, and 1 sentence on how it helps your future.",
      encouragement: "Clear writing expresses clear thinking. Your voice and your stories matter!"
    },
    "digital-html": {
      topic: "Vocational & Digital Skills: HTML Building Blocks on Mobile",
      grade_level: "O level Digital Skills",
      concept_summary: "HTML (HyperText Markup Language) is the structural skeleton of every webpage, using tags like <header>, <main>, and <p> to organize content.",
      myanmar_analogy: "Imagine building a traditional wooden house. Before painting or decorating, the carpenters must assemble the sturdy wooden posts and floor beams (the skeleton). HTML is exactly that wooden framework for websites; CSS is the beautiful paint and finish, and JavaScript is the electrical wiring!",
      step_by_step_solution: [
        "1. Recognize tags: Most HTML tags come in pairs: an opening tag <tag> and a closing tag </tag>.",
        "2. Organize hierarchy: Nest content logically: <h1> for the main sign, <p> for paragraphs, and <button> for clickable actions.",
        "3. Practice on mobile: You can write HTML using any free offline text editor app on your Android phone without needing Wi-Fi."
      ],
      common_exam_pitfalls: "Forgetting to close tags (e.g. leaving <p> without </p>), which causes layout confusion.",
      actionable_15min_practice: "Write on paper the HTML tags needed to display a title 'My Village Learning Center' and a paragraph 'Open to all students daily'.",
      encouragement: "Digital literacy opens boundless opportunities. Coding is a skill you can master starting today!"
    }
  };

  function initAiMentor() {
    const form = document.getElementById('ai-mentor-form');
    const select = document.getElementById('ai-topic-select');
    const resultContainer = document.getElementById('ai-mentor-result');
    const askBtn = document.getElementById('ask-mentor-btn');

    if (!form || !select || !resultContainer) return;

    function renderAiResponse(key) {
      const data = AI_MENTOR_KNOWLEDGE_BASE[key] || AI_MENTOR_KNOWLEDGE_BASE['physics-boyle'];
      resultContainer.innerHTML = `
        <div class="ai-mentor-card-body">
          <div class="ai-mentor-header">
            <h4 class="ai-mentor-topic">${data.topic}</h4>
            <span class="ai-mentor-badge">${data.grade_level}</span>
          </div>
          <p><strong>Definition:</strong> ${data.concept_summary}</p>
          <div class="ai-analogy-box">
            <strong>💡 Everyday Myanmar Analogy:</strong><br>
            ${data.myanmar_analogy}
          </div>
          <div>
            <strong>Step-by-Step Breakdown:</strong>
            <ul class="ai-steps-list">
              ${data.step_by_step_solution.map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>
          <p><strong>⚠️ Exam Tip:</strong> ${data.common_exam_pitfalls}</p>
          <div class="ai-practice-box">
            <strong>✍️ Actionable 15-Minute Practice:</strong><br>
            ${data.actionable_15min_practice}
          </div>
          <p class="ai-encouragement">"${data.encouragement}"</p>
        </div>
      `;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (askBtn) {
        askBtn.textContent = 'Consulting Saya Lumo…';
        askBtn.disabled = true;
      }
      setTimeout(() => {
        renderAiResponse(select.value);
        if (askBtn) {
          askBtn.textContent = 'Ask Saya Lumo ✦';
          askBtn.disabled = false;
        }
      }, 400);
    });

    renderAiResponse(select.value);
  }

  /* =============================================================
   * 10. DOM Ready Initialization
   * ============================================================= */
  function onReady() {
    initI18n();
    initMobileNavigation();
    initStudyPlanner();
    initFocusTimer();
    initAiMentor();
    initResourceFinder();
    initTutorReviews();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();

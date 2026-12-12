// ======================================
// SPELLS DATABASE - OLLIVANDER'S ACADEMY
// ======================================
// عشان تضيف تعويذة جديدة:
// 1. ضيف object جديد في الـ array
// 2. الحقول المطلوبة: name, category, stance, levels
// 3. requiresScroll: true — لازم سكرول + !use قبل !train
// 4. كل level فيها: damage/healing, accuracy, mana, critChance, effect, flavorText

const spells = [

  // ===== STARTER SPELLS (6) - متاحة لكل ساحر من الأول =====

  // --- AGGRESSIVE ---
  {
    name: 'Stupefy',
    category: 'charms',
    stance: 'aggressive',
    combatSpell: true,
    requiresScroll: false,
    levels: [
      { damage: 22, accuracy: 70, mana: 18, critChance: 5,  effect: null, flavorText: ' Stupefy! — شعاع أحمر يصيب الخصم ويبطئ حركته.' },
      { damage: 28, accuracy: 74, mana: 17, critChance: 7,  effect: null, flavorText: 'يصوب بعناية... Stupefy! — الخصم يتزعزع.' },
      { damage: 35, accuracy: 78, mana: 16, critChance: 9,  effect: null, flavorText: 'Stupefy! — الشعاع الأحمر يصيب في مقتل.' },
      { damage: 43, accuracy: 82, mana: 15, critChance: 12, effect: null, flavorText: 'بقوة ساحر متمرس... الخصم يصعق.' },
      { damage: 52, accuracy: 86, mana: 14, critChance: 15, effect: null, flavorText: 'STUPEFY! — شعاع أحمر هائل يوقع الخصم أرضا.' },
    ],
  },
  {
    name: 'Oppugno',
    category: 'transfiguration',
    stance: 'aggressive',
    combatSpell: true,
    requiresScroll: false,
    levels: [
      { damage: 18, accuracy: 68, mana: 20, critChance: 5,  effect: null, flavorText: 'Oppugno! — جسم صغير ينقض على الخصم.' },
      { damage: 24, accuracy: 72, mana: 19, critChance: 7,  effect: null, flavorText: 'يحول ما حوله سلاحا... الخصم يتراجع.' },
      { damage: 30, accuracy: 76, mana: 18, critChance: 9,  effect: { type: 'bleed', duration: 1, value: 5 }, flavorText: 'Oppugno! — أشياء متعددة تنقض على الخصم.' },
      { damage: 37, accuracy: 80, mana: 17, critChance: 12, effect: { type: 'bleed', duration: 1, value: 8 }, flavorText: 'بقدرة تحويلية... سرب كامل يهجم على الخصم.' },
      { damage: 45, accuracy: 84, mana: 16, critChance: 15, effect: { type: 'bleed', duration: 2, value: 8 }, flavorText: 'OPPUGNO! — جيش من المخلوقات المحولة تنقض.' },
    ],
  },

  // --- SNEAKY ---
  {
    name: 'Rictusempra',
    category: 'charms',
    stance: 'sneaky',
    combatSpell: true,
    requiresScroll: false,
    levels: [
      { damage: 14, accuracy: 75, mana: 14, critChance: 5,  effect: null, flavorText: 'Rictusempra! — الخصم يشعر بدغدغة خفيفة تشتت تركيزه.' },
      { damage: 18, accuracy: 79, mana: 13, critChance: 7,  effect: null, flavorText: 'بابتسامة خبيثة... الخصم يضحك رغم إرادته.' },
      { damage: 23, accuracy: 83, mana: 12, critChance: 9,  effect: null, flavorText: 'Rictusempra! — ضحكة لا تكبح تعيق الخصم.' },
      { damage: 28, accuracy: 87, mana: 11, critChance: 12, effect: null, flavorText: 'الخصم يضحك حتى الدموع.' },
      { damage: 34, accuracy: 91, mana: 10, critChance: 15, effect: null, flavorText: 'RICTUSEMPRA! — الخصم منهك من الضحك.' },
    ],
  },
  {
    name: 'Levicorpus',
    category: 'charms',
    stance: 'sneaky',
    combatSpell: true,
    requiresScroll: false,
    levels: [
      { damage: 12, accuracy: 65, mana: 16, critChance: 5,  effect: null, flavorText: 'Levicorpus! — الخصم يرتفع قدما عن الأرض.' },
      { damage: 16, accuracy: 69, mana: 15, critChance: 7,  effect: null, flavorText: 'يهمس التعويذة... الخصم يجد نفسه يطفو.' },
      { damage: 20, accuracy: 73, mana: 14, critChance: 9,  effect: { type: 'stun', duration: 1 }, flavorText: 'Levicorpus! — الخصم معلق في الهواء عاجزا.' },
      { damage: 25, accuracy: 77, mana: 13, critChance: 12, effect: { type: 'stun', duration: 1 }, flavorText: 'بخفة... الخصم يتأرجح في الهواء.' },
      { damage: 30, accuracy: 81, mana: 12, critChance: 15, effect: { type: 'stun', duration: 1 }, flavorText: 'LEVICORPUS! — الخصم في الهواء تماما عاجز عن الحركة.' },
    ],
  },

  // --- DEFENSIVE ---
  {
    name: 'Protego',
    category: 'charms',
    stance: 'defensive',
    combatSpell: true,
    requiresScroll: false,
    levels: [
      { damage: 0, healing: 10, accuracy: 80, mana: 16, critChance: 5,  effect: { type: 'shield', duration: 1, value: 12 }, flavorText: 'Protego! — درع شفاف خفيف يتشكل أمام الساحر.' },
      { damage: 0, healing: 14, accuracy: 84, mana: 15, critChance: 7,  effect: { type: 'shield', duration: 1, value: 16 }, flavorText: 'يرفع العصا بثبات... الدرع يصبح أكثر صلابة.' },
      { damage: 0, healing: 18, accuracy: 88, mana: 14, critChance: 9,  effect: { type: 'shield', duration: 2, value: 18 }, flavorText: 'Protego! — درع قوي يحيط الساحر.' },
      { damage: 0, healing: 23, accuracy: 91, mana: 13, critChance: 12, effect: { type: 'shield', duration: 2, value: 22 }, flavorText: 'بإتقان تام... الدرع يلمع.' },
      { damage: 0, healing: 28, accuracy: 94, mana: 12, critChance: 15, effect: { type: 'shield', duration: 2, value: 28 }, flavorText: 'PROTEGO! — درع منيع يحيط الساحر.' },
    ],
  },
  {
    name: 'Episkey',
    category: 'healing',
    stance: 'defensive',
    combatSpell: true,
    requiresScroll: false,
    levels: [
      { damage: 0, healing: 16, accuracy: 85, mana: 15, critChance: 5,  effect: null, flavorText: 'Episkey! — إصابة بسيطة تعالج بلمسة سحرية خفيفة.' },
      { damage: 0, healing: 21, accuracy: 88, mana: 14, critChance: 7,  effect: null, flavorText: 'توجه العصا بدقة... الألم يتراجع.' },
      { damage: 0, healing: 27, accuracy: 91, mana: 13, critChance: 9,  effect: null, flavorText: 'Episkey! — عظام مكسورة تعود لمكانها.' },
      { damage: 0, healing: 34, accuracy: 94, mana: 12, critChance: 12, effect: null, flavorText: 'شفاء سريع ومؤثر... الجسد يعود لحالته.' },
      { damage: 0, healing: 42, accuracy: 97, mana: 11, critChance: 15, effect: null, flavorText: 'EPISKEY! — علاج فوري وكامل.' },
    ],
  },

  // ===== SCROLL SPELLS - لازم سكرول + !use =====

  {
    name: 'PetrificusTotalus',
    requiresScroll: true,
    combatSpell: true,
    category: 'defense',
    stance: 'sneaky',
    levels: [
      { damage: 12, accuracy: 65, mana: 22, critChance: 5,  effect: { type: 'stun', duration: 1 }, flavorText: 'Petrificus Totalus! — الخصم يتصلب فجأة.' },
      { damage: 16, accuracy: 69, mana: 21, critChance: 7,  effect: { type: 'stun', duration: 1 }, flavorText: 'يطلق التعويذة بهدوء... جسد الخصم يتجمد.' },
      { damage: 20, accuracy: 73, mana: 20, critChance: 9,  effect: { type: 'stun', duration: 1 }, flavorText: 'Petrificus Totalus! — الخصم يسقط كالتمثال.' },
      { damage: 25, accuracy: 77, mana: 19, critChance: 12, effect: { type: 'stun', duration: 2 }, flavorText: 'تجمد كامل... الخصم عاجز عن الحركة.' },
      { damage: 31, accuracy: 81, mana: 18, critChance: 15, effect: { type: 'stun', duration: 2 }, flavorText: 'PETRIFICUS TOTALUS! — الخصم حجر لا يتحرك ولا يتكلم.' },
    ],
  },

  // ===== DARK ARTS SPELLS =====

  {
    name: 'Crucio',
    requiresScroll: true,
    combatSpell: true,
    category: 'darkArts',
    stance: 'aggressive',
    levels: [
      { damage: 35, accuracy: 65, mana: 30, critChance: 8,  effect: { type: 'burn', duration: 2, value: 10 }, flavorText: 'Crucio! — ألم لا يطاق يمزق جسد الخصم.' },
      { damage: 42, accuracy: 68, mana: 29, critChance: 10, effect: { type: 'burn', duration: 2, value: 12 }, flavorText: 'صرخات ألم... الخصم يتلوى من الوجع.' },
      { damage: 50, accuracy: 71, mana: 28, critChance: 12, effect: { type: 'burn', duration: 3, value: 12 }, flavorText: 'CRUCIO! — عذاب لا ينتهي يحرق أعصاب الخصم.' },
      { damage: 59, accuracy: 74, mana: 27, critChance: 15, effect: { type: 'burn', duration: 3, value: 15 }, flavorText: 'بقسوة تامة... الخصم يتمنى الموت.' },
      { damage: 69, accuracy: 77, mana: 26, critChance: 18, effect: { type: 'burn', duration: 4, value: 15 }, flavorText: 'CRUCIO MAXIMA! — ألم أبدي يشل كل حركة.' },
    ],
  },

  {
    name: 'SectumsempraDark',
    requiresScroll: true,
    combatSpell: true,
    category: 'darkArts',
    stance: 'aggressive',
    levels: [
      { damage: 40, accuracy: 60, mana: 32, critChance: 10, effect: { type: 'bleed', duration: 3, value: 12 }, flavorText: 'Sectumsempra! — جروح عميقة تظهر على جسد الخصم.' },
      { damage: 48, accuracy: 63, mana: 31, critChance: 12, effect: { type: 'bleed', duration: 3, value: 15 }, flavorText: 'سيوف خفية تقطع الخصم من كل اتجاه.' },
      { damage: 57, accuracy: 66, mana: 30, critChance: 14, effect: { type: 'bleed', duration: 4, value: 15 }, flavorText: 'SECTUMSEMPRA! — دماء تسيل من جروح لا تلتئم.' },
      { damage: 67, accuracy: 69, mana: 29, critChance: 17, effect: { type: 'bleed', duration: 4, value: 18 }, flavorText: 'نزيف شديد... الخصم يترنح من فقدان الدم.' },
      { damage: 78, accuracy: 72, mana: 28, critChance: 20, effect: { type: 'bleed', duration: 5, value: 18 }, flavorText: 'SECTUMSEMPRA MAXIMA! — الخصم يغرق في دمه.' },
    ],
  },

  {
    name: 'Fiendfyre',
    requiresScroll: true,
    combatSpell: true,
    category: 'darkArts',
    stance: 'aggressive',
    levels: [
      { damage: 45, accuracy: 55, mana: 35, critChance: 12, effect: { type: 'burn', duration: 4, value: 15 }, flavorText: 'Fiendfyre! — نيران ملعونة تلتهم كل شيء.' },
      { damage: 54, accuracy: 58, mana: 34, critChance: 14, effect: { type: 'burn', duration: 4, value: 18 }, flavorText: 'وحوش نارية تنقض على الخصم بشراسة.' },
      { damage: 64, accuracy: 61, mana: 33, critChance: 16, effect: { type: 'burn', duration: 5, value: 18 }, flavorText: 'FIENDFYRE! — جحيم حي يحرق الروح قبل الجسد.' },
      { damage: 75, accuracy: 64, mana: 32, critChance: 19, effect: { type: 'burn', duration: 5, value: 22 }, flavorText: 'تنانين نارية تحيط بالخصم من كل جانب.' },
      { damage: 87, accuracy: 67, mana: 31, critChance: 22, effect: { type: 'burn', duration: 6, value: 22 }, flavorText: 'FIENDFYRE INFERNO! — نار لا تنطفئ تحرق كل شيء.' },
    ],
  },

  {
    name: 'MorsMordre',
    requiresScroll: true,
    combatSpell: false,
    category: 'darkArts',
    stance: 'aggressive',
    levels: [
      { damage: 0, accuracy: 95, mana: 25, critChance: 0, effect: null, flavorText: 'Morsmordre! — العلامة المظلمة تظهر في السماء.' },
      { damage: 0, accuracy: 97, mana: 24, critChance: 0, effect: null, flavorText: 'الجمجمة الخضراء تضيء الظلام.' },
      { damage: 0, accuracy: 98, mana: 23, critChance: 0, effect: null, flavorText: 'العلامة أكبر وأوضح... الرعب ينتشر.' },
      { damage: 0, accuracy: 99, mana: 22, critChance: 0, effect: null, flavorText: 'العلامة المظلمة تملأ السماء بالخوف.' },
      { damage: 0, accuracy: 100, mana: 21, critChance: 0, effect: null, flavorText: 'MORSMORDRE MAXIMA! — الجمجمة العملاقة ترعب الجميع.' },
    ],
  },

  // ===== ADVANCED CHARMS =====

  {
    name: 'Expelliarmus',
    requiresScroll: false,
    combatSpell: true,
    category: 'charms',
    stance: 'defensive',
    levels: [
      { damage: 8, accuracy: 85, mana: 12, critChance: 5, effect: null, flavorText: 'Expelliarmus! — العصا تطير من يد الخصم.' },
      { damage: 11, accuracy: 88, mana: 11, critChance: 7, effect: null, flavorText: 'تعويذة نزع السلاح تصيب بدقة.' },
      { damage: 14, accuracy: 91, mana: 10, critChance: 9, effect: null, flavorText: 'Expelliarmus! — الخصم يفقد توازنه.' },
      { damage: 18, accuracy: 94, mana: 9, critChance: 12, effect: null, flavorText: 'ضربة قوية تنزع السلاح والثقة معا.' },
      { damage: 22, accuracy: 97, mana: 8, critChance: 15, effect: null, flavorText: 'EXPELLIARMUS! — الخصم يطير مع عصاه.' },
    ],
  },

  {
    name: 'Accio',
    requiresScroll: false,
    combatSpell: false,
    category: 'charms',
    stance: 'defensive',
    levels: [
      { damage: 0, accuracy: 75, mana: 15, critChance: 0, effect: null, flavorText: 'Accio! — شيء صغير يطير نحوك.' },
      { damage: 0, accuracy: 80, mana: 14, critChance: 0, effect: null, flavorText: 'تعويذة الاستدعاء تعمل بسلاسة.' },
      { damage: 0, accuracy: 85, mana: 13, critChance: 0, effect: null, flavorText: 'Accio! — أشياء أكبر تستجيب للنداء.' },
      { damage: 0, accuracy: 90, mana: 12, critChance: 0, effect: null, flavorText: 'استدعاء دقيق وسريع.' },
      { damage: 0, accuracy: 95, mana: 11, critChance: 0, effect: null, flavorText: 'ACCIO! — أي شيء يأتي فورا.' },
    ],
  },

  {
    name: 'Lumos',
    requiresScroll: false,
    combatSpell: false,
    category: 'charms',
    stance: 'defensive',
    levels: [
      { damage: 0, accuracy: 100, mana: 5, critChance: 0, effect: null, flavorText: 'Lumos! — ضوء خفيف ينير الطريق.' },
      { damage: 0, accuracy: 100, mana: 4, critChance: 0, effect: null, flavorText: 'الضوء أقوى وأبعد مدى.' },
      { damage: 0, accuracy: 100, mana: 3, critChance: 0, effect: null, flavorText: 'Lumos! — إضاءة ساطعة.' },
      { damage: 0, accuracy: 100, mana: 2, critChance: 0, effect: null, flavorText: 'ضوء يبدد أي ظلام.' },
      { damage: 0, accuracy: 100, mana: 1, critChance: 0, effect: null, flavorText: 'LUMOS MAXIMA! — ضوء كالشمس.' },
    ],
  },

  {
    name: 'ExpectoPatronum',
    requiresScroll: true,
    combatSpell: true,
    category: 'charms',
    stance: 'defensive',
    levels: [
      { damage: 20, healing: 15, accuracy: 70, mana: 28, critChance: 10, effect: { type: 'shield', duration: 2, value: 20 }, flavorText: 'Expecto Patronum! — ضباب فضي يحمي من الظلام.' },
      { damage: 26, healing: 20, accuracy: 74, mana: 27, critChance: 12, effect: { type: 'shield', duration: 2, value: 25 }, flavorText: 'شكل غير واضح يظهر... ذكرى سعيدة قوية.' },
      { damage: 33, healing: 25, accuracy: 78, mana: 26, critChance: 14, effect: { type: 'shield', duration: 3, value: 25 }, flavorText: 'EXPECTO PATRONUM! — باترونس شبه مكتمل!' },
      { damage: 41, healing: 31, accuracy: 82, mana: 25, critChance: 17, effect: { type: 'shield', duration: 3, value: 30 }, flavorText: 'باترونس مجسد يندفع نحو الظلام!' },
      { damage: 50, healing: 38, accuracy: 86, mana: 24, critChance: 20, effect: { type: 'shield', duration: 4, value: 35 }, flavorText: 'EXPECTO PATRONUM! — باترونس كامل يملأ المكان بالنور!' },
    ],
  },

  {
    name: 'Riddikulus',
    requiresScroll: false,
    combatSpell: true,
    category: 'charms',
    stance: 'sneaky',
    levels: [
      { damage: 10, accuracy: 80, mana: 14, critChance: 15, effect: null, flavorText: 'Riddikulus! — الخصم يبدو مضحكا فجأة.' },
      { damage: 14, accuracy: 83, mana: 13, critChance: 17, effect: null, flavorText: 'ضحكات تملأ المكان من شكل الخصم.' },
      { damage: 18, accuracy: 86, mana: 12, critChance: 19, effect: null, flavorText: 'Riddikulus! — الخصم في موقف محرج للغاية.' },
      { damage: 23, accuracy: 89, mana: 11, critChance: 22, effect: null, flavorText: 'الجميع يضحك على الخصم.' },
      { damage: 28, accuracy: 92, mana: 10, critChance: 25, effect: null, flavorText: 'RIDDIKULUS! — منظر لا يصدق يثير السخرية.' },
    ],
  },

  // ===== ADVANCED TRANSFIGURATION =====

  {
    name: 'Vera Verto',
    requiresScroll: false,
    combatSpell: false,
    category: 'transfiguration',
    stance: 'sneaky',
    levels: [
      { damage: 0, accuracy: 70, mana: 20, critChance: 0, effect: null, flavorText: 'Vera Verto! — تحول بسيط ينجح.' },
      { damage: 0, accuracy: 76, mana: 19, critChance: 0, effect: null, flavorText: 'التحول أكثر دقة وإتقانا.' },
      { damage: 0, accuracy: 82, mana: 18, critChance: 0, effect: null, flavorText: 'Vera Verto! — تحول معقد يتم بنجاح.' },
      { damage: 0, accuracy: 88, mana: 17, critChance: 0, effect: null, flavorText: 'مهارة تحويل متقدمة.' },
      { damage: 0, accuracy: 94, mana: 16, critChance: 0, effect: null, flavorText: 'VERA VERTO! — تحول مثالي.' },
    ],
  },

  {
    name: 'Avis',
    requiresScroll: false,
    combatSpell: true,
    category: 'transfiguration',
    stance: 'sneaky',
    levels: [
      { damage: 15, accuracy: 72, mana: 18, critChance: 8, effect: null, flavorText: 'Avis! — سرب صغير من الطيور يهاجم.' },
      { damage: 20, accuracy: 76, mana: 17, critChance: 10, effect: null, flavorText: 'طيور أكبر وأقوى تنقض على الخصم.' },
      { damage: 25, accuracy: 80, mana: 16, critChance: 12, effect: null, flavorText: 'Avis! — طيور جارحة تهاجم بضراوة.' },
      { damage: 31, accuracy: 84, mana: 15, critChance: 15, effect: null, flavorText: 'سرب ضخم يغطي السماء.' },
      { damage: 38, accuracy: 88, mana: 14, critChance: 18, effect: null, flavorText: 'AVIS MAXIMA! — جيش من الطيور الجارحة!' },
    ],
  },

  {
    name: 'Duro',
    requiresScroll: false,
    combatSpell: true,
    category: 'transfiguration',
    stance: 'defensive',
    levels: [
      { damage: 18, accuracy: 75, mana: 20, critChance: 5, effect: { type: 'shield', duration: 1, value: 15 }, flavorText: 'Duro! — جزء من الأرض يتحول لحجر.' },
      { damage: 24, accuracy: 78, mana: 19, critChance: 7, effect: { type: 'shield', duration: 1, value: 20 }, flavorText: 'جدار حجري يرتفع للحماية.' },
      { damage: 30, accuracy: 81, mana: 18, critChance: 9, effect: { type: 'shield', duration: 2, value: 20 }, flavorText: 'Duro! — حصن حجري قوي.' },
      { damage: 37, accuracy: 84, mana: 17, critChance: 12, effect: { type: 'shield', duration: 2, value: 25 }, flavorText: 'تحجير متقدم يصد الهجمات.' },
      { damage: 45, accuracy: 87, mana: 16, critChance: 15, effect: { type: 'shield', duration: 3, value: 30 }, flavorText: 'DURO MAXIMA! — قلعة حجرية منيعة!' },
    ],
  },

  {
    name: 'Piertotum Locomotor',
    requiresScroll: true,
    combatSpell: true,
    category: 'transfiguration',
    stance: 'aggressive',
    levels: [
      { damage: 32, accuracy: 68, mana: 30, critChance: 10, effect: null, flavorText: 'Piertotum Locomotor! — تمثال ينبض بالحياة.' },
      { damage: 40, accuracy: 71, mana: 29, critChance: 12, effect: null, flavorText: 'جيش صغير من التماثيل يتحرك.' },
      { damage: 49, accuracy: 74, mana: 28, critChance: 14, effect: null, flavorText: 'تماثيل ضخمة تهاجم بقوة.' },
      { damage: 59, accuracy: 77, mana: 27, critChance: 17, effect: null, flavorText: 'جيش كامل من الحجر يزحف.' },
      { damage: 70, accuracy: 80, mana: 26, critChance: 20, effect: null, flavorText: 'PIERTOTUM LOCOMOTOR! — جحافل من المحاربين الحجريين!' },
    ],
  },

  // ===== ADVANCED HEALING =====

  {
    name: 'Vulnera Sanentur',
    requiresScroll: true,
    combatSpell: true,
    category: 'healing',
    stance: 'defensive',
    levels: [
      { damage: 0, healing: 30, accuracy: 80, mana: 25, critChance: 10, effect: { type: 'cleanse', duration: 1 }, flavorText: 'Vulnera Sanentur... — جروح عميقة تبدأ بالالتئام.' },
      { damage: 0, healing: 38, accuracy: 84, mana: 24, critChance: 12, effect: { type: 'cleanse', duration: 1 }, flavorText: 'الجروح تغلق ببطء... الألم يتلاشى.' },
      { damage: 0, healing: 47, accuracy: 88, mana: 23, critChance: 14, effect: { type: 'cleanse', duration: 1 }, flavorText: 'شفاء متقدم للجروح الخطيرة.' },
      { damage: 0, healing: 57, accuracy: 92, mana: 22, critChance: 17, effect: { type: 'cleanse', duration: 1 }, flavorText: 'الجسد يشفى بمعدل مذهل.' },
      { damage: 0, healing: 68, accuracy: 96, mana: 21, critChance: 20, effect: { type: 'cleanse', duration: 1 }, flavorText: 'VULNERA SANENTUR! — شفاء معجزي كامل!' },
    ],
  },

  {
    name: 'Rennervate',
    requiresScroll: false,
    combatSpell: true,
    category: 'healing',
    stance: 'defensive',
    levels: [
      { damage: 0, healing: 20, accuracy: 90, mana: 18, critChance: 5, effect: null, flavorText: 'Rennervate! — وعي يعود تدريجيا.' },
      { damage: 0, healing: 26, accuracy: 92, mana: 17, critChance: 7, effect: null, flavorText: 'استعادة سريعة للقوة.' },
      { damage: 0, healing: 33, accuracy: 94, mana: 16, critChance: 9, effect: null, flavorText: 'Rennervate! — طاقة تتدفق في الجسد.' },
      { damage: 0, healing: 41, accuracy: 96, mana: 15, critChance: 12, effect: null, flavorText: 'إنعاش كامل وفوري.' },
      { damage: 0, healing: 50, accuracy: 98, mana: 14, critChance: 15, effect: null, flavorText: 'RENNERVATE! — عودة القوة بالكامل!' },
    ],
  },

  {
    name: 'Anapneo',
    requiresScroll: false,
    combatSpell: false,
    category: 'healing',
    stance: 'defensive',
    levels: [
      { damage: 0, healing: 15, accuracy: 95, mana: 12, critChance: 0, effect: null, flavorText: 'Anapneo! — الممرات الهوائية تفتح.' },
      { damage: 0, healing: 19, accuracy: 96, mana: 11, critChance: 0, effect: null, flavorText: 'تنفس أسهل وأعمق.' },
      { damage: 0, healing: 24, accuracy: 97, mana: 10, critChance: 0, effect: null, flavorText: 'Anapneo! — أكسجين يتدفق بحرية.' },
      { damage: 0, healing: 30, accuracy: 98, mana: 9, critChance: 0, effect: null, flavorText: 'تنفس طبيعي تماما.' },
      { damage: 0, healing: 37, accuracy: 99, mana: 8, critChance: 0, effect: null, flavorText: 'ANAPNEO! — رئتان نقيتان تماما!' },
    ],
  },

  // ===== ADVANCED DEFENSE =====

  {
    name: 'Protego Maxima',
    requiresScroll: true,
    combatSpell: true,
    category: 'defense',
    stance: 'defensive',
    levels: [
      { damage: 0, healing: 20, accuracy: 75, mana: 32, critChance: 5, effect: { type: 'shield', duration: 3, value: 35 }, flavorText: 'Protego Maxima! — درع قوي يحيط بك.' },
      { damage: 0, healing: 26, accuracy: 78, mana: 31, critChance: 7, effect: { type: 'shield', duration: 3, value: 42 }, flavorText: 'حاجز دفاعي متقدم.' },
      { damage: 0, healing: 33, accuracy: 81, mana: 30, critChance: 9, effect: { type: 'shield', duration: 4, value: 42 }, flavorText: 'قبة حماية ضخمة.' },
      { damage: 0, healing: 41, accuracy: 84, mana: 29, critChance: 12, effect: { type: 'shield', duration: 4, value: 50 }, flavorText: 'درع لا يمكن اختراقه تقريبا.' },
      { damage: 0, healing: 50, accuracy: 87, mana: 28, critChance: 15, effect: { type: 'shield', duration: 5, value: 60 }, flavorText: 'PROTEGO MAXIMA! — قلعة سحرية منيعة!' },
    ],
  },

  {
    name: 'Protego Totalum',
    requiresScroll: true,
    combatSpell: false,
    category: 'defense',
    stance: 'defensive',
    levels: [
      { damage: 0, healing: 15, accuracy: 85, mana: 28, critChance: 0, effect: { type: 'shield', duration: 5, value: 25 }, flavorText: 'Protego Totalum! — حماية شاملة.' },
      { damage: 0, healing: 19, accuracy: 87, mana: 27, critChance: 0, effect: { type: 'shield', duration: 5, value: 30 }, flavorText: 'حاجز يحمي منطقة كاملة.' },
      { damage: 0, healing: 24, accuracy: 89, mana: 26, critChance: 0, effect: { type: 'shield', duration: 6, value: 30 }, flavorText: 'قبة واسعة من الحماية.' },
      { damage: 0, healing: 30, accuracy: 91, mana: 25, critChance: 0, effect: { type: 'shield', duration: 6, value: 35 }, flavorText: 'حماية متقدمة تغطي الجميع.' },
      { damage: 0, healing: 37, accuracy: 93, mana: 24, critChance: 0, effect: { type: 'shield', duration: 7, value: 40 }, flavorText: 'PROTEGO TOTALUM! — حصن كامل!' },
    ],
  },

  {
    name: 'Salvio Hexia',
    requiresScroll: false,
    combatSpell: true,
    category: 'defense',
    stance: 'defensive',
    levels: [
      { damage: 5, healing: 12, accuracy: 80, mana: 20, critChance: 5, effect: { type: 'shield', duration: 2, value: 18 }, flavorText: 'Salvio Hexia! — حماية من اللعنات.' },
      { damage: 7, healing: 16, accuracy: 83, mana: 19, critChance: 7, effect: { type: 'shield', duration: 2, value: 22 }, flavorText: 'درع يصد التعاويذ الضارة.' },
      { damage: 9, healing: 20, accuracy: 86, mana: 18, critChance: 9, effect: { type: 'shield', duration: 3, value: 22 }, flavorText: 'Salvio Hexia! — حماية أقوى.' },
      { damage: 12, healing: 25, accuracy: 89, mana: 17, critChance: 12, effect: { type: 'shield', duration: 3, value: 27 }, flavorText: 'حاجز متخصص ضد السحر الأسود.' },
      { damage: 15, healing: 31, accuracy: 92, mana: 16, critChance: 15, effect: { type: 'shield', duration: 4, value: 32 }, flavorText: 'SALVIO HEXIA! — مناعة شبه كاملة!' },
    ],
  },

  {
    name: 'Fianto Duri',
    requiresScroll: false,
    combatSpell: true,
    category: 'defense',
    stance: 'defensive',
    levels: [
      { damage: 8, healing: 10, accuracy: 82, mana: 22, critChance: 5, effect: { type: 'shield', duration: 2, value: 20 }, flavorText: 'Fianto Duri! — الدرع يصلب ويقوى.' },
      { damage: 11, healing: 13, accuracy: 85, mana: 21, critChance: 7, effect: { type: 'shield', duration: 2, value: 25 }, flavorText: 'صلابة أكبر للحاجز الدفاعي.' },
      { damage: 14, healing: 17, accuracy: 88, mana: 20, critChance: 9, effect: { type: 'shield', duration: 3, value: 25 }, flavorText: 'Fianto Duri! — درع كالفولاذ.' },
      { damage: 18, healing: 21, accuracy: 91, mana: 19, critChance: 12, effect: { type: 'shield', duration: 3, value: 30 }, flavorText: 'حاجز لا يتزعزع.' },
      { damage: 22, healing: 26, accuracy: 94, mana: 18, critChance: 15, effect: { type: 'shield', duration: 4, value: 35 }, flavorText: 'FIANTO DURI! — جدار من الماس!' },
    ],
  },

  {
    name: 'Repello Inimicum',
    requiresScroll: true,
    combatSpell: true,
    category: 'defense',
    stance: 'aggressive',
    levels: [
      { damage: 25, accuracy: 70, mana: 26, critChance: 8, effect: null, flavorText: 'Repello Inimicum! — الأعداء يتراجعون.' },
      { damage: 32, accuracy: 73, mana: 25, critChance: 10, effect: null, flavorText: 'قوة تدفع الخصوم بعيدا.' },
      { damage: 40, accuracy: 76, mana: 24, critChance: 12, effect: null, flavorText: 'Repello Inimicum! — طرد قوي للأعداء.' },
      { damage: 49, accuracy: 79, mana: 23, critChance: 15, effect: null, flavorText: 'موجة صادمة تقذف الخصوم.' },
      { damage: 59, accuracy: 82, mana: 22, critChance: 18, effect: null, flavorText: 'REPELLO INIMICUM! — قوة طاردة هائلة!' },
    ],
  },

];

module.exports = spells;

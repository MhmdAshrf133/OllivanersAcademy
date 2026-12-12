const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, StringSelectMenuBuilder } = require('discord.js');
const SpellData = require('../models/SpellData');
const spellsDB  = require('../data/spells');

const categoryEmoji = {
  darkArts:        '🌑',
  charms:          '✨',
  transfiguration: '🔄',
  healing:         '💚',
  defense:         '🛡️',
};

const categoryColor = {
  darkArts:        '#1a0a2e',
  charms:          '#2e1a6e',
  transfiguration: '#1a2e6e',
  healing:         '#1a4e2e',
  defense:         '#2e2e1a',
};

const stanceEmoji = {
  aggressive: '⚔️',
  sneaky:     '🥷',
  defensive:  '🛡️',
};

// تخزين حالة كل مستخدم
const userStates = new Map();

// دالة لجلب تعاويذ المستخدم
async function getUserSpellsList(userId) {
  const userSpellData = await SpellData.find({ userId });
  const spells = [];
  
  for (const entry of userSpellData) {
    const spellInfo = spellsDB.find(s => s.name === entry.spellName);
    if (!spellInfo) continue;
    
    spells.push({
      name: spellInfo.name,
      level: entry.level,
      totalXP: entry.totalXP,
      category: spellInfo.category,
      stance: spellInfo.stance,
      combatSpell: spellInfo.combatSpell ?? true,
      requiresScroll: spellInfo.requiresScroll ?? false,
      stats: spellInfo.levels[entry.level - 1],
    });
  }
  
  return spells;
}

// دالة للفلترة
function filterSpells(spells, filters) {
  let result = [...spells];
  
  // فلتر حسب الـ category
  if (filters.category && filters.category !== 'all') {
    result = result.filter(s => s.category === filters.category);
  }
  
  // فلتر حسب combat/training
  if (filters.spellType === 'combat') {
    result = result.filter(s => s.combatSpell !== false);
  } else if (filters.spellType === 'training') {
    result = result.filter(s => s.combatSpell === false);
  }
  
  // فلتر حسب stance
  if (filters.stance && filters.stance !== 'all') {
    result = result.filter(s => s.stance === filters.stance);
  }
  
  // فلتر حسب scroll requirement
  if (filters.scrollType === 'scroll') {
    result = result.filter(s => s.requiresScroll === true);
  } else if (filters.scrollType === 'free') {
    result = result.filter(s => s.requiresScroll === false);
  }
  
  return result;
}

// دالة للترتيب
function sortSpells(spells, sortBy, sortOrder = 'desc') {
  const sorted = [...spells];
  
  switch (sortBy) {
    case 'name':
      sorted.sort((a, b) => {
        return sortOrder === 'asc' 
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      });
      break;
    case 'damage':
      sorted.sort((a, b) => {
        const aDmg = a.stats.damage || a.stats.healing || 0;
        const bDmg = b.stats.damage || b.stats.healing || 0;
        return sortOrder === 'desc' ? bDmg - aDmg : aDmg - bDmg;
      });
      break;
    case 'mana':
      sorted.sort((a, b) => {
        return sortOrder === 'asc' ? a.stats.mana - b.stats.mana : b.stats.mana - a.stats.mana;
      });
      break;
    case 'accuracy':
      sorted.sort((a, b) => {
        return sortOrder === 'desc' ? b.stats.accuracy - a.stats.accuracy : a.stats.accuracy - b.stats.accuracy;
      });
      break;
    case 'crit':
      sorted.sort((a, b) => {
        return sortOrder === 'desc' ? b.stats.critChance - a.stats.critChance : a.stats.critChance - b.stats.critChance;
      });
      break;
    case 'level':
      sorted.sort((a, b) => {
        return sortOrder === 'desc' ? b.level - a.level : a.level - b.level;
      });
      break;
    default:
      // alphabetical by default
      sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  
  return sorted;
}

// دالة لبناء embed الصفحة
function buildSpellsEmbed(spells, page, sortBy, sortOrder, filters, username) {
  const SPELLS_PER_PAGE = 5;
  const totalPages = Math.ceil(spells.length / SPELLS_PER_PAGE);
  const start = page * SPELLS_PER_PAGE;
  const end = start + SPELLS_PER_PAGE;
  const pageSpells = spells.slice(start, end);
  
  const embed = new EmbedBuilder()
    .setColor('#2B2D31')
    .setTitle(`📖 تعويذات ${username}`)
    .setFooter({ text: `Page ${page + 1}/${totalPages || 1} • Total: ${spells.length} spells` });
  
  // عرض الفلاتر النشطة
  const activeFilters = [];
  if (filters.category && filters.category !== 'all') {
    activeFilters.push(`Category: ${filters.category}`);
  }
  if (filters.spellType && filters.spellType !== 'all') {
    activeFilters.push(`Type: ${filters.spellType}`);
  }
  if (filters.stance && filters.stance !== 'all') {
    activeFilters.push(`Stance: ${filters.stance}`);
  }
  if (filters.scrollType && filters.scrollType !== 'all') {
    activeFilters.push(`Scroll: ${filters.scrollType}`);
  }
  if (sortBy && sortBy !== 'name') {
    const orderEmoji = sortOrder === 'asc' ? '⬆️' : '⬇️';
    activeFilters.push(`Sort: ${sortBy} ${orderEmoji}`);
  }
  
  if (activeFilters.length > 0) {
    embed.setDescription(`🔍 **Filters:** ${activeFilters.join(' • ')}\n`);
  }
  
  if (pageSpells.length === 0) {
    embed.setDescription((embed.data.description || '') + '\n❌ لا توجد تعاويذ مطابقة للفلاتر!');
    return embed;
  }
  
  // عرض التعاويذ
  pageSpells.forEach(s => {
    const dmg = s.stats.damage ? `💥 ${s.stats.damage}` : s.stats.healing ? `💚 ${s.stats.healing}` : '—';
    const combatBadge = s.combatSpell ? '⚔️' : '📚';
    const scrollBadge = s.requiresScroll ? '📜' : '';
    const categoryIcon = categoryEmoji[s.category] || '🪄';
    
    const effText = s.stats.effect ? ` • ${s.stats.effect.type}` : '';
    
    embed.addFields({
      name: `${combatBadge}${scrollBadge} ${s.name} ${stanceEmoji[s.stance]} ${categoryIcon}`,
      value: `\`Lv.${s.level}\` • ${dmg} • 🎯 ${s.stats.accuracy}% • 🔮 ${s.stats.mana} • ⭐ ${s.stats.critChance}%${effText}`,
      inline: false
    });
  });
  
  return embed;
}

// دالة لبناء الأزرار
function buildNavigationButtons(userId, page, totalPages, hasFilters) {
  const row1 = new ActionRowBuilder();
  
  // أزرار التنقل
  row1.addComponents(
    new ButtonBuilder()
      .setCustomId(`spells_prev_${userId}_${page}`)
      .setLabel('Previous')
      .setEmoji('⬅️')
      .setStyle(ButtonStyle.Primary)
      .setDisabled(page === 0),
    new ButtonBuilder()
      .setCustomId(`spells_page_${userId}_${page}`)
      .setLabel(`${page + 1}/${totalPages || 1}`)
      .setStyle(ButtonStyle.Secondary)
      .setDisabled(true),
    new ButtonBuilder()
      .setCustomId(`spells_next_${userId}_${page}`)
      .setLabel('Next')
      .setEmoji('➡️')
      .setStyle(ButtonStyle.Primary)
      .setDisabled(page >= totalPages - 1 || totalPages === 0)
  );
  
  const row2 = new ActionRowBuilder();
  
  // أزرار الفلاتر
  row2.addComponents(
    new ButtonBuilder()
      .setCustomId(`spells_filter_${userId}`)
      .setLabel('Filters')
      .setEmoji('🔍')
      .setStyle(ButtonStyle.Secondary),
    new ButtonBuilder()
      .setCustomId(`spells_sort_${userId}`)
      .setLabel('Sort')
      .setEmoji('🔢')
      .setStyle(ButtonStyle.Secondary),
    new ButtonBuilder()
      .setCustomId(`spells_reset_${userId}`)
      .setLabel('Reset')
      .setEmoji('🔄')
      .setStyle(hasFilters ? ButtonStyle.Danger : ButtonStyle.Secondary)
      .setDisabled(!hasFilters)
  );
  
  return [row1, row2];
}

// دالة لبناء قائمة الفلاتر
function buildFilterMenu(userId, currentFilters) {
  const categories = ['all', 'darkArts', 'charms', 'transfiguration', 'healing', 'defense'];
  const spellTypes = ['all', 'combat', 'training'];
  const stances = ['all', 'aggressive', 'sneaky', 'defensive'];
  const scrollTypes = ['all', 'free', 'scroll'];
  
  const categoryMenu = new StringSelectMenuBuilder()
    .setCustomId(`spells_filter_cat_${userId}`)
    .setPlaceholder('📂 Category')
    .addOptions(
      categories.map(cat => ({
        label: cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1),
        value: cat,
        emoji: cat === 'all' ? '📋' : categoryEmoji[cat] || '🪄',
        default: currentFilters.category === cat
      }))
    );
  
  const typeMenu = new StringSelectMenuBuilder()
    .setCustomId(`spells_filter_type_${userId}`)
    .setPlaceholder('⚔️ Spell Type')
    .addOptions(
      spellTypes.map(type => ({
        label: type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1),
        value: type,
        emoji: type === 'combat' ? '⚔️' : type === 'training' ? '📚' : '📋',
        default: currentFilters.spellType === type
      }))
    );
  
  const stanceMenu = new StringSelectMenuBuilder()
    .setCustomId(`spells_filter_stance_${userId}`)
    .setPlaceholder('🎯 Stance')
    .addOptions(
      stances.map(stance => ({
        label: stance === 'all' ? 'All Stances' : stance.charAt(0).toUpperCase() + stance.slice(1),
        value: stance,
        emoji: stance === 'all' ? '📋' : stanceEmoji[stance],
        default: currentFilters.stance === stance
      }))
    );
  
  const scrollMenu = new StringSelectMenuBuilder()
    .setCustomId(`spells_filter_scroll_${userId}`)
    .setPlaceholder('📜 Scroll Type')
    .addOptions(
      scrollTypes.map(type => ({
        label: type === 'all' ? 'All Scrolls' : type === 'free' ? 'Free Spells' : 'Scroll Required',
        value: type,
        emoji: type === 'scroll' ? '📜' : type === 'free' ? '✅' : '📋',
        default: currentFilters.scrollType === type
      }))
    );
  
  const applyButton = new ButtonBuilder()
    .setCustomId(`spells_apply_filter_${userId}`)
    .setLabel('Apply Filters')
    .setEmoji('✅')
    .setStyle(ButtonStyle.Success);
  
  const cancelButton = new ButtonBuilder()
    .setCustomId(`spells_cancel_filter_${userId}`)
    .setLabel('Cancel')
    .setEmoji('❌')
    .setStyle(ButtonStyle.Danger);
  
  return [
    new ActionRowBuilder().addComponents(categoryMenu),
    new ActionRowBuilder().addComponents(typeMenu),
    new ActionRowBuilder().addComponents(stanceMenu),
    new ActionRowBuilder().addComponents(scrollMenu),
    new ActionRowBuilder().addComponents(applyButton, cancelButton)
  ];
}

// دالة لبناء قائمة الترتيب
function buildSortMenu(userId, currentSort, currentOrder) {
  const sortOptions = [
    { value: 'name', label: 'Alphabetical', emoji: '🔤', description: 'Sort by name' },
    { value: 'damage', label: 'Damage/Healing', emoji: '💥', description: 'Sort by power' },
    { value: 'mana', label: 'Mana Cost', emoji: '🔮', description: 'Sort by mana' },
    { value: 'accuracy', label: 'Accuracy', emoji: '🎯', description: 'Sort by accuracy' },
    { value: 'crit', label: 'Crit Chance', emoji: '⭐', description: 'Sort by crit' },
    { value: 'level', label: 'Level', emoji: '📊', description: 'Sort by level' }
  ];
  
  const sortMenu = new StringSelectMenuBuilder()
    .setCustomId(`spells_sort_select_${userId}`)
    .setPlaceholder('🔢 Sort by...')
    .addOptions(
      sortOptions.map(opt => ({
        ...opt,
        default: currentSort === opt.value
      }))
    );
  
  const orderMenu = new StringSelectMenuBuilder()
    .setCustomId(`spells_sort_order_${userId}`)
    .setPlaceholder('📊 Order...')
    .addOptions([
      {
        value: 'desc',
        label: 'Descending (High → Low)',
        emoji: '⬇️',
        description: 'Z→A, High→Low',
        default: currentOrder === 'desc'
      },
      {
        value: 'asc',
        label: 'Ascending (Low → High)',
        emoji: '⬆️',
        description: 'A→Z, Low→High',
        default: currentOrder === 'asc'
      }
    ]);
  
  const applyButton = new ButtonBuilder()
    .setCustomId(`spells_apply_sort_${userId}`)
    .setLabel('Apply Sort')
    .setEmoji('✅')
    .setStyle(ButtonStyle.Success);
  
  const cancelButton = new ButtonBuilder()
    .setCustomId(`spells_cancel_sort_${userId}`)
    .setLabel('Cancel')
    .setEmoji('❌')
    .setStyle(ButtonStyle.Danger);
  
  return [
    new ActionRowBuilder().addComponents(sortMenu),
    new ActionRowBuilder().addComponents(orderMenu),
    new ActionRowBuilder().addComponents(applyButton, cancelButton)
  ];
}

module.exports = {
  name: 'spells',

  async execute(message, args) {
    const userId = message.author.id;
    const username = getDisplayName(message.member);
    
    // جلب جميع تعاويذ المستخدم
    const allSpells = await getUserSpellsList(userId);
    
    if (allSpells.length === 0) {
      return message.reply('❌ ما عندكش أي تعويذات! ابدأ التدريب بـ `!train <spell>`');
    }
    
    // تهيئة الحالة
    userStates.set(userId, {
      allSpells: allSpells,
      filters: { category: 'all', spellType: 'all', stance: 'all', scrollType: 'all' },
      sortBy: 'name',
      sortOrder: 'asc',
      page: 0,
      pendingFilters: null,
      pendingSort: null,
      pendingSortOrder: null
    });
    
    const state = userStates.get(userId);
    
    // تطبيق الفلترة والترتيب
    let filteredSpells = filterSpells(state.allSpells, state.filters);
    filteredSpells = sortSpells(filteredSpells, state.sortBy, state.sortOrder);
    
    const totalPages = Math.ceil(filteredSpells.length / 5);
    const hasFilters = state.filters.category !== 'all' || 
                       state.filters.spellType !== 'all' || 
                       state.filters.stance !== 'all' || 
                       state.filters.scrollType !== 'all' ||
                       state.sortBy !== 'name' ||
                       state.sortOrder !== 'asc';
    
    const embed = buildSpellsEmbed(filteredSpells, state.page, state.sortBy, state.sortOrder, state.filters, username);
    const buttons = buildNavigationButtons(userId, state.page, totalPages, hasFilters);
    
    await message.reply({ embeds: [embed], components: buttons });
  },

  async handleButton(interaction) {
    const parts = interaction.customId.split('_');
    
    // Handle different button formats:
    // spells_prev_userId_page
    // spells_apply_filter_userId
    // spells_apply_sort_userId
    
    let action, userId, pageStr;
    
    if (parts.length === 4 && (parts[1] === 'prev' || parts[1] === 'next' || parts[1] === 'page')) {
      // spells_prev_userId_page
      action = parts[1];
      userId = parts[2];
      pageStr = parts[3];
    } else if (parts.length === 4 && (parts[1] === 'apply' || parts[1] === 'cancel')) {
      // spells_apply_filter_userId OR spells_apply_sort_userId
      action = parts[1];
      pageStr = parts[2]; // filter or sort
      userId = parts[3];
    } else if (parts.length === 3) {
      // spells_filter_userId OR spells_sort_userId OR spells_reset_userId
      action = parts[1];
      userId = parts[2];
    } else {
      return interaction.reply({ content: '❌ خطأ في الأمر!', ephemeral: true });
    }
    
    if (interaction.user.id !== userId) {
      return interaction.reply({ content: '❌ هذه القائمة ليست لك!', ephemeral: true });
    }
    
    const state = userStates.get(userId);
    if (!state) {
      return interaction.reply({ content: '❌ انتهت الجلسة! استخدم `!spells` مرة أخرى.', ephemeral: true });
    }
    
    const username = getDisplayName(interaction.member);
    
    // التعامل مع الأزرار المختلفة
    if (action === 'prev') {
      state.page = Math.max(0, state.page - 1);
    } else if (action === 'next') {
      const filteredSpells = sortSpells(filterSpells(state.allSpells, state.filters), state.sortBy, state.sortOrder);
      const totalPages = Math.ceil(filteredSpells.length / 5);
      state.page = Math.min(totalPages - 1, state.page + 1);
    } else if (action === 'filter') {
      // عرض قائمة الفلاتر
      state.pendingFilters = { ...state.filters };
      const filterMenus = buildFilterMenu(userId, state.pendingFilters);
      const embed = new EmbedBuilder()
        .setColor('#2B2D31')
        .setTitle('🔍 Filter Options')
        .setDescription('اختر الفلاتر التي تريدها واضغط **Apply Filters**');
      
      return interaction.update({ embeds: [embed], components: filterMenus });
    } else if (action === 'sort') {
      // عرض قائمة الترتيب
      state.pendingSort = state.sortBy;
      state.pendingSortOrder = state.sortOrder;
      const sortMenus = buildSortMenu(userId, state.pendingSort, state.pendingSortOrder);
      const embed = new EmbedBuilder()
        .setColor('#2B2D31')
        .setTitle('🔢 Sort Options')
        .setDescription('اختر طريقة الترتيب والاتجاه واضغط **Apply Sort**');
      
      return interaction.update({ embeds: [embed], components: sortMenus });
    } else if (action === 'reset') {
      // إعادة تعيين الفلاتر والترتيب
      state.filters = { category: 'all', spellType: 'all', stance: 'all', scrollType: 'all' };
      state.sortBy = 'name';
      state.sortOrder = 'asc';
      state.page = 0;
    } else if (action === 'apply' && pageStr === 'filter') {
      // تطبيق الفلاتر
      if (state.pendingFilters) {
        state.filters = { ...state.pendingFilters };
        state.page = 0;
        state.pendingFilters = null;
      }
    } else if (action === 'cancel' && pageStr === 'filter') {
      // إلغاء الفلاتر
      state.pendingFilters = null;
    } else if (action === 'apply' && pageStr === 'sort') {
      // تطبيق الترتيب
      if (state.pendingSort) {
        state.sortBy = state.pendingSort;
        state.sortOrder = state.pendingSortOrder || 'desc';
        state.page = 0;
        state.pendingSort = null;
        state.pendingSortOrder = null;
      }
    } else if (action === 'cancel' && pageStr === 'sort') {
      // إلغاء الترتيب
      state.pendingSort = null;
      state.pendingSortOrder = null;
    }
    
    // تطبيق الفلترة والترتيب
    let filteredSpells = filterSpells(state.allSpells, state.filters);
    filteredSpells = sortSpells(filteredSpells, state.sortBy, state.sortOrder);
    
    const totalPages = Math.ceil(filteredSpells.length / 5);
    const hasFilters = state.filters.category !== 'all' || 
                       state.filters.spellType !== 'all' || 
                       state.filters.stance !== 'all' || 
                       state.filters.scrollType !== 'all' ||
                       state.sortBy !== 'name' ||
                       state.sortOrder !== 'asc';
    
    const embed = buildSpellsEmbed(filteredSpells, state.page, state.sortBy, state.sortOrder, state.filters, username);
    const buttons = buildNavigationButtons(userId, state.page, totalPages, hasFilters);
    
    await interaction.update({ embeds: [embed], components: buttons });
  },

  async handleSelect(interaction) {
    const parts = interaction.customId.split('_');
    // spells_filter_cat_userId أو spells_sort_select_userId أو spells_sort_order_userId
    const type = parts[2]; // cat, type, stance, scroll, select, order
    const userId = parts[3]; // user ID
    
    if (interaction.user.id !== userId) {
      return interaction.reply({ content: '❌ هذه القائمة ليست لك!', ephemeral: true });
    }
    
    const state = userStates.get(userId);
    if (!state) {
      return interaction.reply({ content: '❌ انتهت الجلسة! استخدم `!spells` مرة أخرى.', ephemeral: true });
    }
    
    const value = interaction.values[0];
    
    // تحديث الفلاتر المؤقتة
    if (type === 'cat') {
      if (!state.pendingFilters) state.pendingFilters = { ...state.filters };
      state.pendingFilters.category = value;
    } else if (type === 'type') {
      if (!state.pendingFilters) state.pendingFilters = { ...state.filters };
      state.pendingFilters.spellType = value;
    } else if (type === 'stance') {
      if (!state.pendingFilters) state.pendingFilters = { ...state.filters };
      state.pendingFilters.stance = value;
    } else if (type === 'scroll') {
      if (!state.pendingFilters) state.pendingFilters = { ...state.filters };
      state.pendingFilters.scrollType = value;
    } else if (type === 'select') {
      // هذا للترتيب (نوع الترتيب)
      state.pendingSort = value;
    } else if (type === 'order') {
      // هذا لاتجاه الترتيب (asc/desc)
      state.pendingSortOrder = value;
    }
    
    // تحديث القائمة لإظهار الاختيار الجديد
    if (state.pendingFilters) {
      const filterMenus = buildFilterMenu(userId, state.pendingFilters);
      const embed = new EmbedBuilder()
        .setColor('#2B2D31')
        .setTitle('🔍 Filter Options')
        .setDescription('اختر الفلاتر التي تريدها واضغط **Apply Filters**');
      
      await interaction.update({ embeds: [embed], components: filterMenus });
    } else if (state.pendingSort !== null || state.pendingSortOrder !== null) {
      const sortMenus = buildSortMenu(userId, state.pendingSort || state.sortBy, state.pendingSortOrder || state.sortOrder);
      const embed = new EmbedBuilder()
        .setColor('#2B2D31')
        .setTitle('🔢 Sort Options')
        .setDescription('اختر طريقة الترتيب والاتجاه واضغط **Apply Sort**');
      
      await interaction.update({ embeds: [embed], components: sortMenus });
    }
  },
};

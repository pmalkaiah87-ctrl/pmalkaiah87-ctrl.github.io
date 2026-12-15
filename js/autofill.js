/* 拆解台 · 识图补全引擎（纯函数，浏览器 / Node 双用） */
(function (root) {
  'use strict';

  /* 品类 → 模板产品（用现有真实 BOM 当模板，保证材料与结构一致） */
  const TEMPLATE_MAP = {
    '走步机': 'wp-01',
    '跑步机': 'wp-01',
    '动感单车': 'sb-01',
    '单车': 'sb-01',
    '铁架床': 'bed-2401',
    '床架': 'bed-2401',
    '置物架': 'ts-0125001'
  };

  const CATEGORY_RULES = [
    { re: /走步机|跑步机|treadmill/i, sub: '走步机', cat: 'fitness', catName: '健身器材' },
    { re: /动感单车|单车|健身车|spin|bike/i, sub: '动感单车', cat: 'fitness', catName: '健身器材' },
    { re: /铁架床|床架|床\b|bed/i, sub: '铁架床', cat: 'furniture', catName: '家居家具' },
    { re: /置物架|货架|收纳架|shelf/i, sub: '置物架', cat: 'furniture', catName: '家居家具' }
  ];

  function clone(value) { return JSON.parse(JSON.stringify(value)); }

  function core() { return root.TDCore || null; }

  function guessCategory(name) {
    const text = String(name || '');
    for (let i = 0; i < CATEGORY_RULES.length; i += 1) {
      if (CATEGORY_RULES[i].re.test(text)) {
        return { subCategory: CATEGORY_RULES[i].sub, category: CATEGORY_RULES[i].cat, categoryName: CATEGORY_RULES[i].catName, guessed: true };
      }
    }
    return { subCategory: '', category: 'fitness', categoryName: '健身器材', guessed: false };
  }

  function templateIdFor(subCategory, products) {
    const id = TEMPLATE_MAP[subCategory];
    if (id && (products || []).some(function (p) { return p.id === id; })) return id;
    const found = (products || []).filter(function (p) { return p.subCategory === subCategory; })[0];
    if (found) return found.id;
    return ((products || [])[0] || {}).id || '';
  }

  /* 从 1688/电商页面粘贴的文本或 HTML 里抽字段 */
  function parsePastedText(text) {
    let raw = String(text || '').replace(/\r/g, '');
    if (/<[a-z][\s\S]*>/i.test(raw)) {
      raw = raw.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, '\n');
    }
    const lines = raw.split('\n').map(function (s) { return s.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
    const out = { title: '', price: null, priceText: '', supplier: '', attrs: {}, url: '', raw: raw.slice(0, 1500) };
    const urlMatch = raw.match(/https?:\/\/[^\s"'<>]+/);
    if (urlMatch) out.url = urlMatch[0];
    const attrRe = /^([^:：]{2,14})[:：]\s*(.{1,120})$/;
    const titleLines = [];
    lines.forEach(function (line) {
      const price = line.match(/(?:价格|售价|单价|批发价|起批价|¥|￥)\s*[:：]?\s*([0-9][0-9,.]*)/i) || line.match(/^([0-9]+(?:\.[0-9]+)?)\s*(?:元|CNY|RMB)/i);
      if (price && out.price == null) {
        const n = Number(String(price[1]).replace(/,/g, ''));
        if (isFinite(n) && n > 0) { out.price = n; out.priceText = line.slice(0, 120); }
      }
      const supplier = line.match(/(?:供应商|厂家|公司|店铺|供应商名称)[:：]\s*(.{2,60})/);
      if (supplier && !out.supplier) out.supplier = supplier[1].trim();
      const attr = line.match(attrRe);
      if (attr && !/^(价格|售价|单价|供应商|厂家)/.test(attr[1]) && out.attrs[attr[1]] == null) {
        out.attrs[attr[1].trim()] = attr[2].trim();
      }
      if (!attr && line.length >= 6 && line.length <= 80) titleLines.push(line);
    });
    if (!out.title) {
      const sorted = titleLines.slice().sort(function (a, b) { return b.length - a.length; });
      out.title = (sorted[0] || '').slice(0, 80);
    }
    if (!out.supplier && out.attrs['供应商']) out.supplier = out.attrs['供应商'];
    return out;
  }

  function roleProfile(role) {
    const c = core();
    if (c && c.ROLE_PROFILES && c.ROLE_PROFILES[role]) return c.ROLE_PROFILES[role];
    return { strength: 4, light: 3, cost: 3, weather: 3, feel: 2, process: 3, eco: 2, safety: 3 };
  }

  function requirementFor(role) {
    const req = {};
    const profile = roleProfile(role);
    (core() ? core().DIM_KEYS : Object.keys(profile)).forEach(function (k) { req[k] = profile[k]; });
    return req;
  }

  /* 生成草稿：模板 BOM + 规格 + 来源 + 置信度 */
  function buildDraft(state, input) {
    const market = input.market || {};
    const products = (state && state.products) || [];
    const name = String(input.name || market.title || '').trim() || '未命名产品';
    const cat = guessCategory(name + ' ' + (market.title || ''));
    const subCategory = input.subCategory || cat.subCategory || '';
    const tplId = templateIdFor(subCategory, products);
    const tpl = products.filter(function (p) { return p.id === tplId; })[0] || products[0];
    if (!tpl) throw new Error('没有可用的模板产品');

    const stamp = Date.now().toString(36);
    const specs = [];
    Object.keys(tpl.specs || {}).forEach(function (k) {
      specs.push({ key: k, value: String(tpl.specs[k]), confidence: 'low', source: 'template' });
    });
    Object.keys(market.attrs || {}).forEach(function (k) {
      const hit = specs.filter(function (s) { return s.key === k; })[0];
      if (hit) { hit.value = String(market.attrs[k]); hit.confidence = 'high'; hit.source = 'market'; }
      else specs.push({ key: k, value: String(market.attrs[k]), confidence: 'high', source: 'market' });
    });

    const idMap = {};
    const components = [];
    (tpl.components || []).forEach(function (c, i) {
      if (c.kind === 'group') {
        const nid = 'af-g-' + stamp + '-' + i;
        idMap[c.id] = nid;
        components.push({ id: nid, parentId: '', kind: 'group', name: c.name, role: '', qty: 1, importance: 0, materialId: '', note: c.note || '', source: 'template', confidence: 'low' });
      } else {
        components.push({
          id: 'af-p-' + stamp + '-' + i,
          parentId: '',
          kind: 'part',
          name: c.name,
          role: c.role,
          qty: c.qty || 1,
          importance: c.importance || 3,
          materialId: c.materialId,
          requirement: c.requirement ? clone(c.requirement) : requirementFor(c.role),
          weightKg: c.weightKg,
          note: c.note || '',
          source: 'template',
          confidence: 'low',
          confirmed: false
        });
      }
    });
    (tpl.components || []).forEach(function (c) { if (c.kind === 'group') { /* 分组 id 已在上面登记 */ } });
    components.forEach(function (c) {
      if (c.kind === 'part') {
        const src = tpl.components.filter(function (t) { return t.name === c.name && t.kind === 'part'; })[0];
        if (src && idMap[src.parentId]) c.parentId = idMap[src.parentId];
      }
    });

    const warnings = [];
    if (!market.title) warnings.push('没有抓到商品标题，名称使用了你输入的内容');
    if (market.price == null) warnings.push('没有抓到价格，价格带需要你手动补');
    if (!market.supplier) warnings.push('没有抓到供应商');
    if (!subCategory) warnings.push('品类未识别，已按健身器材处理，请手动确认');

    return {
      state: 'draft',
      name: name,
      category: cat.category,
      categoryName: cat.categoryName,
      subCategory: subCategory || '走步机',
      specs: specs,
      components: components,
      templateId: tplId,
      templateName: tpl.name,
      market: {
        provider: market.provider || 'manual',
        url: market.url || '',
        offerId: market.offerId || '',
        title: market.title || '',
        price: market.price == null ? null : market.price,
        currency: market.currency || 'CNY',
        supplier: market.supplier || '',
        imageUrl: market.imageUrl || ''
      },
      image: input.image || market.imageUrl || '',
      warnings: warnings,
      fieldsConfirmed: false
    };
  }

  function toProduct(draft, stamp) {
    const s = stamp || Date.now().toString(36);
    const specMap = {};
    (draft.specs || []).forEach(function (s2) { specMap[s2.key] = s2.value; });
    const notes = [];
    if (draft.market && draft.market.supplier) notes.push({ label: '供应商', value: draft.market.supplier });
    if (draft.market && draft.market.price != null) notes.push({ label: '1688 报价', value: draft.market.currency + ' ' + draft.market.price });
    if (draft.market && draft.market.url) notes.push({ label: '来源', value: draft.market.url });
    notes.push({ label: '生成方式', value: '识图补全 · 模板 ' + draft.templateName });
    return {
      id: 'pr-af-' + s,
      name: draft.name,
      brand: '',
      category: draft.category,
      categoryName: draft.categoryName,
      subCategory: draft.subCategory,
      market: '巴西',
      priceBand: draft.priceBand || '',
      launchYear: 2026,
      positioning: '识图补全生成，待核对',
      targetUser: '',
      competitors: [],
      specs: specMap,
      marketNotes: notes,
      constraints: [],
      components: draft.components,
      image: draft.image || '',
      source: draft.market,
      fieldMeta: {
        name: 'high',
        specs: (draft.specs || []).reduce(function (m, x) { m[x.key] = x.confidence; return m; }, {}),
        components: 'template'
      }
    };
  }

  /* 草稿的可确认字段清单（名称/价格带/供应商/每个规格） */
  function makeFields(draft) {
    const fields = [
      { key: 'name', label: '产品名称', value: draft.name, confidence: 'high', source: 'input', confirmed: false },
      { key: 'priceBand', label: '价格带（BRL，可后补）', value: '', confidence: 'low', source: 'manual', confirmed: false },
      { key: 'supplier', label: '供应商', value: draft.market.supplier || '', confidence: draft.market.supplier ? 'high' : 'low', source: draft.market.supplier ? 'market' : 'manual', confirmed: false }
    ];
    (draft.specs || []).forEach(function (s) {
      fields.push({ key: 'spec:' + s.key, label: s.key, value: s.value, confidence: s.confidence, source: s.source, confirmed: false });
    });
    return fields;
  }

  function applyFields(draft, fields) {
    (fields || []).forEach(function (f) {
      if (f.key === 'name') draft.name = f.value;
      else if (f.key === 'supplier') draft.market.supplier = f.value;
      else if (f.key === 'priceBand') draft.priceBand = f.value;
      else if (f.key.indexOf('spec:') === 0) {
        const k = f.key.slice(5);
        const spec = (draft.specs || []).filter(function (s) { return s.key === k; })[0];
        if (spec) spec.value = f.value;
      }
    });
    return draft;
  }

  /* 链接抓取结果 → 可粘贴文本（回填到文本框，便于用户修改后重新解析） */
  function formatLinkText(info) {
    const i = info || {};
    const lines = [];
    if (i.title) lines.push(String(i.title));
    if (i.price != null) lines.push('价格: ' + i.price + ' ' + (i.currency || 'CNY'));
    if (i.supplier) lines.push('供应商: ' + i.supplier);
    const params = i.params || {};
    Object.keys(params).forEach(function (k) { if (params[k] != null && params[k] !== '') lines.push(k + ': ' + params[k]); });
    if (i.url) lines.push('链接: ' + i.url);
    return lines.join('\n').slice(0, 4000);
  }

  /* 链接抓取结果 → buildDraft 的 market 入参 */
  function linkToMarket(info) {
    const i = info || {};
    return {
      provider: i.platform === '1688' ? '1688-link' : 'link',
      url: i.url || '',
      offerId: i.offerId || '',
      title: i.title || '',
      price: i.price == null ? null : i.price,
      priceText: i.price == null ? '' : String(i.price),
      currency: i.currency || 'CNY',
      supplier: i.supplier || '',
      attrs: i.params || {},
      imageUrl: i.image || ''
    };
  }

  root.TD_AUTOFILL = {
    TEMPLATE_MAP: TEMPLATE_MAP,
    guessCategory: guessCategory,
    templateIdFor: templateIdFor,
    parsePastedText: parsePastedText,
    buildDraft: buildDraft,
    makeFields: makeFields,
    applyFields: applyFields,
    toProduct: toProduct,
    requirementFor: requirementFor,
    formatLinkText: formatLinkText,
    linkToMarket: linkToMarket
  };
})(typeof window !== 'undefined' ? window : globalThis);

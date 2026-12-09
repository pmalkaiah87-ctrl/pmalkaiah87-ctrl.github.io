/* 拆解台 · 种子数据：走步机 / 动感单车 / 铁架床（巴西市场） */
window.TD_SEED = {
  version: 1,
  categories: [
    { id: 'fitness', name: '健身器材', note: '走步机 / 动感单车，巴西家用市场' },
    { id: 'furniture', name: '家居家具', note: '铁架床，巴西可拆装家具市场' }
  ],
  roles: ['结构件', '功能件', '外观件', '软性件', '表面处理', '电子件', '紧固件', '包装'],
  products: [
    /* ================= 走步机 ================= */
    {
      id: 'wp-01',
      name: '家用折叠走步机 WP-200',
      brand: '自有品牌',
      category: 'fitness',
      categoryName: '健身器材',
      subCategory: '走步机',
      market: '巴西',
      priceBand: 'R$ 899 – 1,299',
      launchYear: 2026,
      positioning: '小户型家用轻运动，折叠收纳、静音不扰邻',
      targetUser: '公寓/居家办公人群，日均 20-40 分钟快走',
      competitors: ['Mercado Livre 千元档走步机', '本土健身品牌入门款'],
      specs: {
        '电压 / 频率': '127V / 220V · 60Hz',
        '插头标准': 'N 型（巴西）',
        '额定承重': '100 kg',
        '电机': 'DC 1.5HP 有刷',
        '跑带尺寸': '420 × 1050 mm',
        '折叠': '支持，折叠厚度约 13cm',
        '整机净重': '约 30 kg',
        '认证': 'ANATEL（蓝牙/遥控）；INMETRO 按 NCM 核实'
      },
      marketNotes: [
        { label: '渠道', value: 'Mercado Livre / Shopee BR / Amazon BR，主图强调折叠与静音' },
        { label: '电压', value: '巴西 127V/220V 双电压、60Hz，插头 N 型；电机与电源板需按此匹配' },
        { label: '认证', value: '蓝牙与遥控发射属 ANATEL 管制；INMETRO 是否强制按实际 NCM 核实' },
        { label: '物流', value: '折叠后约 30kg，海运整柜或海外仓；包装需通过跌落与堆码测试' },
        { label: '用户', value: '公寓用户为主，噪音、占地、承重是差评高发点' }
      ],
      constraints: [
        { id: 'wp-c1', label: '承重 ≥ 100kg', type: 'minCapability', roles: ['结构件'], dim: 'strength', min: 4 },
        { id: 'wp-c2', label: '折叠收纳', type: 'note', roles: ['结构件'], effect: { process: 1 }, note: '折叠铰链与锁止件增加成本与疲劳测试项' },
        { id: 'wp-c3', label: '蓝牙 / 遥控（ANATEL）', type: 'note', roles: ['电子件', '外观件'], effect: { safety: 1 }, note: '蓝牙与遥控发射需 ANATEL 认证，外壳建议阻燃' },
        { id: 'wp-c4', label: '静音 ≤ 55dB', type: 'note', roles: ['功能件'], effect: { process: 1 }, note: '电机与传动需低噪选型，跑带与减震直接影响噪音' }
      ],
      components: [
        { id: 'wp-g1', parentId: '', kind: 'group', name: '机架系统', role: '', qty: 1, importance: 0, materialId: '', note: '承重与折叠结构' },
        { id: 'wp-p1', parentId: 'wp-g1', kind: 'part', name: '主框架钢管', role: '结构件', qty: 1, importance: 5, materialId: 'steel-q235', requirement: { strength: 5, light: 3, cost: 4, weather: 3, feel: 2, process: 3, eco: 2, safety: 3 }, note: '承重核心，管壁厚与焊缝决定寿命' },
        { id: 'wp-p2', parentId: 'wp-g1', kind: 'part', name: '折叠铰链', role: '结构件', qty: 2, importance: 4, materialId: 'steel-cr', requirement: { strength: 5, light: 3, cost: 3, weather: 3, feel: 2, process: 3, eco: 2, safety: 4 }, note: '折叠寿命与异响关键件' },
        { id: 'wp-p3', parentId: 'wp-g1', kind: 'part', name: '底座横梁', role: '结构件', qty: 2, importance: 4, materialId: 'steel-q235', requirement: { strength: 5, light: 3, cost: 4, weather: 3, feel: 2, process: 3, eco: 2, safety: 3 } },
        { id: 'wp-p4', parentId: 'wp-g1', kind: 'part', name: '橡胶脚垫', role: '软性件', families: ['橡胶/弹性体', '软性材料'], qty: 4, importance: 2, materialId: 'rubber-natural', requirement: { strength: 2, light: 4, cost: 4, weather: 4, feel: 2, process: 3, eco: 3, safety: 3 } },
        { id: 'wp-g2', parentId: '', kind: 'group', name: '行走系统', role: '', qty: 1, importance: 0, materialId: '', note: '跑带、跑板、滚筒与减震' },
        { id: 'wp-p5', parentId: 'wp-g2', kind: 'part', name: '跑带', role: '功能件', families: ['橡胶/弹性体'], candidates: ['pvc', 'tpu', 'tpr', 'rubber-natural'], qty: 1, importance: 4, materialId: 'pvc', requirement: { strength: 3, light: 3, cost: 4, weather: 3, feel: 2, process: 4, eco: 2, safety: 3 }, note: '耐磨与防滑纹理，厚度 1.6-2.0mm' },
        { id: 'wp-p6', parentId: 'wp-g2', kind: 'part', name: '跑板', role: '结构件', families: ['板材', '金属'], candidates: ['mdf', 'plywood', 'al-6063'], qty: 1, importance: 4, materialId: 'mdf', requirement: { strength: 3, light: 3, cost: 5, weather: 2, feel: 3, process: 4, eco: 2, safety: 2 }, note: '受潮变形是巴西雨季投诉点，需防潮处理' },
        { id: 'wp-p7', parentId: 'wp-g2', kind: 'part', name: '前后滚筒', role: '功能件', qty: 2, importance: 4, materialId: 'al-6063', requirement: { strength: 4, light: 4, cost: 3, weather: 3, feel: 3, process: 4, eco: 2, safety: 3 } },
        { id: 'wp-p8', parentId: 'wp-g2', kind: 'part', name: '滚筒轴承', role: '功能件', qty: 4, importance: 3, materialId: 'bearing-steel', requirement: { strength: 5, light: 3, cost: 3, weather: 4, feel: 2, process: 2, eco: 2, safety: 5 } },
        { id: 'wp-p9', parentId: 'wp-g2', kind: 'part', name: '减震垫', role: '软性件', families: ['软性材料', '橡胶/弹性体'], qty: 6, importance: 3, materialId: 'eva', requirement: { strength: 2, light: 4, cost: 4, weather: 3, feel: 2, process: 3, eco: 3, safety: 3 } },
        { id: 'wp-g3', parentId: '', kind: 'group', name: '驱动系统', role: '', qty: 1, importance: 0, materialId: '', note: '电机、传动与控制板' },
        { id: 'wp-p10', parentId: 'wp-g3', kind: 'part', name: '直流电机', role: '功能件', families: ['电子/磁材'], qty: 1, importance: 5, materialId: 'copper-motor', requirement: { strength: 4, light: 3, cost: 2, weather: 3, feel: 2, process: 3, eco: 3, safety: 4 }, note: '整机成本大头，电压需按巴西 127/220V 定制' },
        { id: 'wp-p11', parentId: 'wp-g3', kind: 'part', name: '电机罩', role: '外观件', qty: 1, importance: 2, materialId: 'abs', requirement: { strength: 2, light: 4, cost: 4, weather: 3, feel: 3, process: 5, eco: 2, safety: 3 } },
        { id: 'wp-p12', parentId: 'wp-g3', kind: 'part', name: '传动多楔带', role: '功能件', families: ['橡胶/弹性体'], qty: 1, importance: 4, materialId: 'rubber-natural', requirement: { strength: 4, light: 3, cost: 4, weather: 3, feel: 2, process: 3, eco: 3, safety: 3 } },
        { id: 'wp-p13', parentId: 'wp-g3', kind: 'part', name: '控制器主板', role: '电子件', candidates: ['pcb'], qty: 1, importance: 5, materialId: 'pcb', requirement: { strength: 1, light: 5, cost: 2, weather: 3, feel: 2, process: 2, eco: 3, safety: 5 }, note: '过流/过热保护与 EMC 需按巴西要求测试' },
        { id: 'wp-g4', parentId: '', kind: 'group', name: '操控系统', role: '', qty: 1, importance: 0, materialId: '', note: '扶手、面板、遥控与电源' },
        { id: 'wp-p14', parentId: 'wp-g4', kind: 'part', name: '扶手管', role: '结构件', families: ['金属'], qty: 1, importance: 3, materialId: 'steel-q235', requirement: { strength: 5, light: 3, cost: 4, weather: 3, feel: 3, process: 3, eco: 2, safety: 3 } },
        { id: 'wp-p15', parentId: 'wp-g4', kind: 'part', name: '扶手泡棉', role: '软性件', families: ['软性材料', '橡胶/弹性体'], qty: 2, importance: 2, materialId: 'foam-pu', requirement: { strength: 1, light: 5, cost: 4, weather: 3, feel: 4, process: 3, eco: 2, safety: 3 } },
        { id: 'wp-p16', parentId: 'wp-g4', kind: 'part', name: '控制面板外壳', role: '外观件', qty: 1, importance: 3, materialId: 'abs', requirement: { strength: 2, light: 4, cost: 4, weather: 3, feel: 4, process: 5, eco: 2, safety: 3 } },
        { id: 'wp-p17', parentId: 'wp-g4', kind: 'part', name: '显示屏', role: '外观件', families: ['塑料'], candidates: ['pmma', 'pc', 'abs'], qty: 1, importance: 3, materialId: 'pmma', requirement: { strength: 2, light: 4, cost: 3, weather: 3, feel: 5, process: 4, eco: 3, safety: 3 } },
        { id: 'wp-p18', parentId: 'wp-g4', kind: 'part', name: '遥控器外壳', role: '外观件', qty: 1, importance: 2, materialId: 'abs', requirement: { strength: 2, light: 4, cost: 4, weather: 3, feel: 4, process: 5, eco: 2, safety: 5 } },
        { id: 'wp-p19', parentId: 'wp-g4', kind: 'part', name: '电源线', role: '功能件', families: ['塑料', '金属'], qty: 1, importance: 3, materialId: 'pvc', requirement: { strength: 2, light: 3, cost: 4, weather: 3, feel: 1, process: 4, eco: 1, safety: 5 } },
        { id: 'wp-g5', parentId: '', kind: 'group', name: '外观与辅料', role: '', qty: 1, importance: 0, materialId: '', note: '饰条、丝印与润滑' },
        { id: 'wp-p20', parentId: 'wp-g5', kind: 'part', name: '侧饰条', role: '外观件', qty: 2, importance: 2, materialId: 'pp', requirement: { strength: 2, light: 4, cost: 5, weather: 3, feel: 3, process: 5, eco: 4, safety: 3 } },
        { id: 'wp-p21', parentId: 'wp-g5', kind: 'part', name: '跑带润滑硅油', role: '功能件', families: ['电子/磁材', '软性材料'], qty: 1, importance: 1, materialId: 'silicone-oil', requirement: { strength: 1, light: 5, cost: 4, weather: 4, feel: 1, process: 5, eco: 3, safety: 4 } },
        { id: 'wp-g6', parentId: '', kind: 'group', name: '包装', role: '', qty: 1, importance: 0, materialId: '', note: '海运包装与说明书' },
        { id: 'wp-p22', parentId: 'wp-g6', kind: 'part', name: '整机纸箱', role: '包装', qty: 1, importance: 2, materialId: 'corrugated', requirement: { strength: 3, light: 5, cost: 5, weather: 1, feel: 1, process: 5, eco: 3, safety: 4 } },
        { id: 'wp-p23', parentId: 'wp-g6', kind: 'part', name: 'EPE 内衬', role: '包装', qty: 1, importance: 2, materialId: 'epe', requirement: { strength: 1, light: 5, cost: 4, weather: 2, feel: 1, process: 4, eco: 3, safety: 4 } },
        { id: 'wp-p24', parentId: 'wp-g6', kind: 'part', name: '说明书', role: '包装', qty: 1, importance: 1, materialId: 'paper', requirement: { strength: 1, light: 5, cost: 5, weather: 2, feel: 2, process: 4, eco: 4, safety: 4 }, note: '巴西需葡语说明书' }
      ]
    },

    /* ================= 动感单车 ================= */
    {
      id: 'sb-01',
      name: '磁控动感单车 SB-500',
      brand: '自有品牌',
      category: 'fitness',
      categoryName: '健身器材',
      subCategory: '动感单车',
      market: '巴西',
      priceBand: 'R$ 1,199 – 1,899',
      launchYear: 2026,
      positioning: '家用磁控静音单车，8kg 飞轮、皮带传动、可调座椅与把手',
      targetUser: '家庭健身与减脂人群，公寓使用、在意噪音与占地',
      competitors: ['Mercado Livre 磁控单车爆款', '巴西本土健身器材品牌'],
      specs: {
        '飞轮': '8kg 铸铁',
        '阻力': '磁控 + 毛毡微调',
        '传动': '多楔带',
        '额定承重': '120 kg',
        '电子表': '电池供电，速度/时间/距离/卡路里',
        '整机尺寸': '1200 × 520 × 1250 mm',
        '净重': '约 32 kg',
        '认证': '无无线发射则免 ANATEL；电池与电子表按 NCM 核实'
      },
      marketNotes: [
        { label: '渠道', value: 'Mercado Livre / Shopee BR / Amazon BR，详情页强调静音与承重' },
        { label: '认证', value: '无蓝牙/WiFi 版本免 ANATEL；电子表电池安全按 NCM 核实' },
        { label: '物流', value: '净重约 32kg，海运+海外仓，包装需抗跌落、防飞轮磕碰' },
        { label: '用户', value: '公寓用户在意噪音与占地，座垫舒适度是差评高发点' }
      ],
      constraints: [
        { id: 'sb-c1', label: '承重 ≥ 120kg', type: 'minCapability', roles: ['结构件'], dim: 'strength', min: 4 },
        { id: 'sb-c2', label: '磁控静音', type: 'note', roles: ['功能件'], effect: { process: 1 }, note: '磁控+皮带传动降低噪音，飞轮动平衡需测试' },
        { id: 'sb-c3', label: '电子表电池供电', type: 'note', roles: ['电子件'], effect: { safety: 1 }, note: '电池仓与纽扣电池安全需符合当地要求' },
        { id: 'sb-c4', label: '座椅/把手可调', type: 'note', roles: ['结构件'], effect: { process: 1 }, note: '调节范围影响管材长度、包装尺寸与装配公差' }
      ],
      components: [
        { id: 'sb-g1', parentId: '', kind: 'group', name: '车架系统', role: '', qty: 1, importance: 0, materialId: '', note: '承重与调节结构' },
        { id: 'sb-p1', parentId: 'sb-g1', kind: 'part', name: '主车架', role: '结构件', qty: 1, importance: 5, materialId: 'steel-q235', requirement: { strength: 5, light: 3, cost: 4, weather: 3, feel: 3, process: 3, eco: 2, safety: 4 } },
        { id: 'sb-p2', parentId: 'sb-g1', kind: 'part', name: '前后底管', role: '结构件', qty: 2, importance: 4, materialId: 'steel-q235', requirement: { strength: 5, light: 3, cost: 4, weather: 3, feel: 3, process: 3, eco: 2, safety: 4 } },
        { id: 'sb-p3', parentId: 'sb-g1', kind: 'part', name: '座管 / 把手管', role: '结构件', qty: 2, importance: 3, materialId: 'steel-galv', requirement: { strength: 4, light: 3, cost: 3, weather: 4, feel: 3, process: 3, eco: 2, safety: 4 } },
        { id: 'sb-p4', parentId: 'sb-g1', kind: 'part', name: '快拆旋钮', role: '紧固件', qty: 2, importance: 2, materialId: 'zinc-alloy', requirement: { strength: 4, light: 3, cost: 3, weather: 3, feel: 4, process: 4, eco: 2, safety: 4 } },
        { id: 'sb-p5', parentId: 'sb-g1', kind: 'part', name: '脚垫', role: '软性件', qty: 4, importance: 2, materialId: 'tpr', requirement: { strength: 2, light: 4, cost: 4, weather: 4, feel: 2, process: 4, eco: 3, safety: 4 } },
        { id: 'sb-g2', parentId: '', kind: 'group', name: '传动系统', role: '', qty: 1, importance: 0, materialId: '', note: '飞轮、皮带、曲柄与踏板' },
        { id: 'sb-p6', parentId: 'sb-g2', kind: 'part', name: '飞轮', role: '功能件', families: ['金属'], qty: 1, importance: 5, materialId: 'iron-ht200', requirement: { strength: 5, light: 1, cost: 3, weather: 2, feel: 3, process: 2, eco: 2, safety: 4 }, note: '动平衡与重量直接决定骑行质感' },
        { id: 'sb-p7', parentId: 'sb-g2', kind: 'part', name: '传动皮带', role: '功能件', families: ['橡胶/弹性体'], qty: 1, importance: 4, materialId: 'rubber-natural', requirement: { strength: 4, light: 3, cost: 4, weather: 3, feel: 2, process: 3, eco: 3, safety: 3 } },
        { id: 'sb-p8', parentId: 'sb-g2', kind: 'part', name: '曲柄', role: '结构件', qty: 2, importance: 4, materialId: 'steel-cr', requirement: { strength: 5, light: 3, cost: 3, weather: 3, feel: 3, process: 3, eco: 2, safety: 4 } },
        { id: 'sb-p9', parentId: 'sb-g2', kind: 'part', name: '踏板', role: '功能件', qty: 2, importance: 3, materialId: 'pa6', requirement: { strength: 4, light: 3, cost: 3, weather: 3, feel: 3, process: 3, eco: 2, safety: 4 } },
        { id: 'sb-g3', parentId: '', kind: 'group', name: '阻力系统', role: '', qty: 1, importance: 0, materialId: '', note: '磁控与阻力微调' },
        { id: 'sb-p10', parentId: 'sb-g3', kind: 'part', name: '磁控组件', role: '功能件', qty: 1, importance: 4, materialId: 'al-6061', requirement: { strength: 3, light: 4, cost: 2, weather: 3, feel: 3, process: 3, eco: 2, safety: 4 }, note: '磁铁与铝盘间距决定阻力线性度' },
        { id: 'sb-p11', parentId: 'sb-g3', kind: 'part', name: '阻力毛毡', role: '软性件', qty: 2, importance: 2, materialId: 'felt', requirement: { strength: 1, light: 5, cost: 3, weather: 3, feel: 3, process: 3, eco: 4, safety: 4 } },
        { id: 'sb-p12', parentId: 'sb-g3', kind: 'part', name: '阻力旋钮', role: '外观件', qty: 1, importance: 2, materialId: 'abs', requirement: { strength: 2, light: 4, cost: 4, weather: 3, feel: 4, process: 5, eco: 2, safety: 3 } },
        { id: 'sb-g4', parentId: '', kind: 'group', name: '乘坐系统', role: '', qty: 1, importance: 0, materialId: '', note: '坐垫与把手舒适性' },
        { id: 'sb-p13', parentId: 'sb-g4', kind: 'part', name: '坐垫面层', role: '外观件', families: ['软性材料', '橡胶/弹性体'], qty: 1, importance: 4, materialId: 'leather-pu', requirement: { strength: 2, light: 4, cost: 3, weather: 3, feel: 5, process: 3, eco: 2, safety: 3 } },
        { id: 'sb-p14', parentId: 'sb-g4', kind: 'part', name: '坐垫填充', role: '软性件', qty: 1, importance: 3, materialId: 'foam-pu', requirement: { strength: 1, light: 5, cost: 4, weather: 3, feel: 4, process: 3, eco: 2, safety: 3 } },
        { id: 'sb-p15', parentId: 'sb-g4', kind: 'part', name: '坐垫底板', role: '结构件', qty: 1, importance: 2, materialId: 'pp', requirement: { strength: 3, light: 4, cost: 4, weather: 3, feel: 2, process: 4, eco: 4, safety: 3 } },
        { id: 'sb-p16', parentId: 'sb-g4', kind: 'part', name: '把手泡棉', role: '软性件', qty: 2, importance: 2, materialId: 'foam-pu', requirement: { strength: 1, light: 5, cost: 4, weather: 3, feel: 4, process: 3, eco: 2, safety: 3 } },
        { id: 'sb-g5', parentId: '', kind: 'group', name: '电子系统', role: '', qty: 1, importance: 0, materialId: '', note: '电子表与传感器' },
        { id: 'sb-p17', parentId: 'sb-g5', kind: 'part', name: '电子表外壳', role: '外观件', qty: 1, importance: 2, materialId: 'abs', requirement: { strength: 2, light: 4, cost: 4, weather: 3, feel: 4, process: 5, eco: 2, safety: 3 } },
        { id: 'sb-p18', parentId: 'sb-g5', kind: 'part', name: '显示屏', role: '外观件', families: ['塑料'], candidates: ['pmma', 'pc', 'abs'], qty: 1, importance: 2, materialId: 'pmma', requirement: { strength: 2, light: 4, cost: 3, weather: 3, feel: 5, process: 4, eco: 3, safety: 3 } },
        { id: 'sb-p19', parentId: 'sb-g5', kind: 'part', name: '霍尔传感器', role: '电子件', qty: 1, importance: 3, materialId: 'hall-sensor', requirement: { strength: 1, light: 5, cost: 3, weather: 3, feel: 1, process: 3, eco: 3, safety: 4 } },
        { id: 'sb-g6', parentId: '', kind: 'group', name: '表面处理', role: '', qty: 1, importance: 0, materialId: '', note: '车架涂装与防锈' },
        { id: 'sb-p20', parentId: 'sb-g6', kind: 'part', name: '车架喷塑层', role: '表面处理', qty: 1, importance: 4, materialId: 'powder-coat', requirement: { strength: 2, light: 5, cost: 3, weather: 5, feel: 4, process: 4, eco: 3, safety: 4 } },
        { id: 'sb-g7', parentId: '', kind: 'group', name: '包装', role: '', qty: 1, importance: 0, materialId: '', note: '海运包装与五金' },
        { id: 'sb-p21', parentId: 'sb-g7', kind: 'part', name: '整机纸箱', role: '包装', qty: 1, importance: 2, materialId: 'corrugated', requirement: { strength: 3, light: 5, cost: 5, weather: 1, feel: 1, process: 5, eco: 3, safety: 4 } },
        { id: 'sb-p22', parentId: 'sb-g7', kind: 'part', name: 'EPE 内衬', role: '包装', qty: 1, importance: 2, materialId: 'epe', requirement: { strength: 1, light: 5, cost: 4, weather: 2, feel: 1, process: 4, eco: 3, safety: 4 } },
        { id: 'sb-p23', parentId: 'sb-g7', kind: 'part', name: '五金包', role: '紧固件', qty: 1, importance: 2, materialId: 'steel-galv', requirement: { strength: 4, light: 3, cost: 4, weather: 4, feel: 2, process: 3, eco: 2, safety: 3 } },
        { id: 'sb-p24', parentId: 'sb-g7', kind: 'part', name: '说明书', role: '包装', qty: 1, importance: 1, materialId: 'paper', requirement: { strength: 1, light: 5, cost: 5, weather: 2, feel: 2, process: 4, eco: 4, safety: 4 }, note: '巴西需葡语说明书' }
      ]
    },

    /* ================= 铁架床 ================= */
    {
      id: 'bed-01',
      name: '可拆装金属床架 MB-150（双人）',
      brand: '自有品牌',
      category: 'furniture',
      categoryName: '家居家具',
      subCategory: '铁架床',
      market: '巴西',
      priceBand: 'R$ 399 – 699',
      launchYear: 2026,
      positioning: '螺丝连接、平板包装的金属床架，适配巴西 casal 床垫',
      targetUser: '租房/公寓/民宿用户，看重承重、防锈与易组装',
      competitors: ['Mercado Livre 金属床架', '本地家具店平板包装款'],
      specs: {
        '适配床垫': '138 × 188 cm（casal）',
        '管材': '38mm 圆管 + 25mm 方管',
        '壁厚': '1.2 mm',
        '额定承重': '200 kg',
        '表面': '静电喷塑',
        '拆装': '螺丝连接，平板包装',
        '净重': '约 22 kg',
        '认证': '按 ABNT 家具标准与 NCM 核实'
      },
      marketNotes: [
        { label: '渠道', value: 'Mercado Livre / Shopee BR / 本地家具店，主图强调承重与免工具' },
        { label: '尺寸', value: '巴西 casal 床垫 138×188cm，solteiro 88×188cm；床架内空需留 2-3cm 余量' },
        { label: '法规', value: 'ABNT 家具标准与儿童安全（上下铺护栏）按型号核实；出口需 NCM 与葡语说明' },
        { label: '物流', value: '平板包装走 40HQ 海运，装柜量高；护角防磕碰是破损投诉重点' },
        { label: '用户', value: '潮湿地区看重防锈；租房人群看重拆装与搬运' }
      ],
      constraints: [
        { id: 'bed-c1', label: '承重 ≥ 200kg', type: 'minCapability', roles: ['结构件'], dim: 'strength', min: 4 },
        { id: 'bed-c2', label: '可拆装 / 平板包装', type: 'note', roles: ['结构件'], effect: { process: 1 }, note: '螺丝连接+平板包装，需控制装配公差与五金件数量' },
        { id: 'bed-c3', label: '喷塑层耐盐雾 ≥ 48h', type: 'minCapability', roles: ['表面处理'], dim: 'weather', min: 4 },
        { id: 'bed-c4', label: '适配巴西 casal 床垫', type: 'note', note: '床架内空 141×191cm，适配 138×188cm 床垫' }
      ],
      components: [
        { id: 'bed-g1', parentId: '', kind: 'group', name: '框架', role: '', qty: 1, importance: 0, materialId: '', note: '立柱、横管与纵梁' },
        { id: 'bed-p1', parentId: 'bed-g1', kind: 'part', name: '床头 / 床尾立柱', role: '结构件', qty: 4, importance: 5, materialId: 'steel-q235', requirement: { strength: 5, light: 3, cost: 4, weather: 3, feel: 3, process: 3, eco: 2, safety: 4 } },
        { id: 'bed-p2', parentId: 'bed-g1', kind: 'part', name: '床头 / 床尾横管', role: '结构件', qty: 4, importance: 4, materialId: 'steel-q235', requirement: { strength: 5, light: 3, cost: 4, weather: 3, feel: 3, process: 3, eco: 2, safety: 4 } },
        { id: 'bed-p3', parentId: 'bed-g1', kind: 'part', name: '床边纵梁', role: '结构件', qty: 2, importance: 5, materialId: 'steel-q235', requirement: { strength: 5, light: 3, cost: 4, weather: 3, feel: 3, process: 3, eco: 2, safety: 4 } },
        { id: 'bed-p4', parentId: 'bed-g1', kind: 'part', name: '中间横撑', role: '结构件', qty: 5, importance: 4, materialId: 'steel-cr', requirement: { strength: 4, light: 3, cost: 4, weather: 3, feel: 2, process: 3, eco: 2, safety: 4 } },
        { id: 'bed-p5', parentId: 'bed-g1', kind: 'part', name: '床板条', role: '结构件', families: ['板材', '金属'], qty: 10, importance: 4, materialId: 'plywood', requirement: { strength: 3, light: 4, cost: 4, weather: 2, feel: 3, process: 4, eco: 3, safety: 3 }, note: '木条需干燥与防霉，或改用钢条' },
        { id: 'bed-g2', parentId: '', kind: 'group', name: '连接系统', role: '', qty: 1, importance: 0, materialId: '', note: '角码、螺栓与脚垫' },
        { id: 'bed-p6', parentId: 'bed-g2', kind: 'part', name: '连接角码', role: '结构件', qty: 8, importance: 3, materialId: 'steel-cr', requirement: { strength: 5, light: 3, cost: 3, weather: 3, feel: 2, process: 3, eco: 2, safety: 4 } },
        { id: 'bed-p7', parentId: 'bed-g2', kind: 'part', name: '螺栓螺母', role: '紧固件', qty: 24, importance: 4, materialId: 'steel-galv', requirement: { strength: 4, light: 3, cost: 3, weather: 4, feel: 2, process: 3, eco: 2, safety: 4 } },
        { id: 'bed-p8', parentId: 'bed-g2', kind: 'part', name: '防滑脚垫', role: '软性件', qty: 4, importance: 2, materialId: 'tpr', requirement: { strength: 2, light: 4, cost: 4, weather: 4, feel: 2, process: 4, eco: 3, safety: 4 } },
        { id: 'bed-g3', parentId: '', kind: 'group', name: '表面处理', role: '', qty: 1, importance: 0, materialId: '', note: '喷塑与焊缝防锈' },
        { id: 'bed-p9', parentId: 'bed-g3', kind: 'part', name: '喷塑层', role: '表面处理', qty: 1, importance: 4, materialId: 'powder-coat', requirement: { strength: 2, light: 5, cost: 3, weather: 5, feel: 4, process: 4, eco: 3, safety: 4 } },
        { id: 'bed-p10', parentId: 'bed-g3', kind: 'part', name: '防锈底漆', role: '表面处理', qty: 1, importance: 3, materialId: 'primer', requirement: { strength: 1, light: 5, cost: 4, weather: 4, feel: 2, process: 4, eco: 4, safety: 4 }, note: '焊缝与内腔补强防锈' },
        { id: 'bed-g4', parentId: '', kind: 'group', name: '辅件', role: '', qty: 1, importance: 0, materialId: '', note: '堵头与五金' },
        { id: 'bed-p11', parentId: 'bed-g4', kind: 'part', name: '装饰堵头', role: '外观件', qty: 8, importance: 2, materialId: 'pp', requirement: { strength: 2, light: 4, cost: 5, weather: 3, feel: 3, process: 5, eco: 4, safety: 3 } },
        { id: 'bed-p12', parentId: 'bed-g4', kind: 'part', name: '五金包', role: '紧固件', qty: 1, importance: 2, materialId: 'steel-galv', requirement: { strength: 4, light: 3, cost: 4, weather: 4, feel: 2, process: 3, eco: 2, safety: 3 } },
        { id: 'bed-g5', parentId: '', kind: 'group', name: '包装', role: '', qty: 1, importance: 0, materialId: '', note: '平板包装与护角' },
        { id: 'bed-p13', parentId: 'bed-g5', kind: 'part', name: '纸箱', role: '包装', qty: 1, importance: 2, materialId: 'corrugated', requirement: { strength: 3, light: 5, cost: 5, weather: 1, feel: 1, process: 5, eco: 3, safety: 4 } },
        { id: 'bed-p14', parentId: 'bed-g5', kind: 'part', name: 'EPE 护角', role: '包装', qty: 4, importance: 2, materialId: 'epe', requirement: { strength: 1, light: 5, cost: 4, weather: 2, feel: 1, process: 4, eco: 3, safety: 4 } },
        { id: 'bed-p15', parentId: 'bed-g5', kind: 'part', name: '说明书', role: '包装', qty: 1, importance: 1, materialId: 'paper', requirement: { strength: 1, light: 5, cost: 5, weather: 2, feel: 2, process: 4, eco: 4, safety: 4 }, note: '巴西需葡语安装说明' }
      ]
    }
  ]
};

// ModelCompare - AI 模型对比工具

// ============ 数据 ============

// 模型数据
const modelsData = [
    {
        id: "gpt-4o",
        name: "GPT-4o",
        provider: "OpenAI",
        releaseDate: "2024-05-13",
        inputPrice: 5.0,
        outputPrice: 15.0,
        contextLength: 128000,
        capabilities: ["文本生成", "代码编写", "图像分析", "函数调用", "JSON输出"],
        tpm: 500000,
        rpm: 500,
        badge: "hot",
        affiliateLink: "https://platform.openai.com/docs",
        description: "最新旗舰模型，全面能力强"
    },
    {
        id: "gpt-4-turbo",
        name: "GPT-4 Turbo",
        provider: "OpenAI",
        releaseDate: "2023-11-06",
        inputPrice: 10.0,
        outputPrice: 30.0,
        contextLength: 128000,
        capabilities: ["文本生成", "代码编写", "图像分析", "函数调用"],
        tpm: 500000,
        rpm: 500,
        badge: null,
        affiliateLink: "https://platform.openai.com/docs",
        description: "性价比高的GPT-4版本"
    },
    {
        id: "gpt-3.5-turbo",
        name: "GPT-3.5 Turbo",
        provider: "OpenAI",
        releaseDate: "2022-11-30",
        inputPrice: 0.5,
        outputPrice: 1.5,
        contextLength: 16385,
        capabilities: ["文本生成", "代码编写"],
        tpm: 500000,
        rpm: 500,
        badge: "value",
        affiliateLink: "https://platform.openai.com/docs",
        description: "最便宜的入门级模型"
    },
    {
        id: "claude-3-opus",
        name: "Claude 3 Opus",
        provider: "Anthropic",
        releaseDate: "2024-02-29",
        inputPrice: 15.0,
        outputPrice: 75.0,
        contextLength: 200000,
        capabilities: ["文本生成", "代码编写", "图像分析", "函数调用"],
        tpm: 500000,
        rpm: 200,
        badge: "new",
        affiliateLink: "https://www.anthropic.com/claude",
        description: "最强大的Claude模型"
    },
    {
        id: "claude-3-sonnet",
        name: "Claude 3 Sonnet",
        provider: "Anthropic",
        releaseDate: "2024-02-29",
        inputPrice: 3.0,
        outputPrice: 15.0,
        contextLength: 200000,
        capabilities: ["文本生成", "代码编写", "图像分析"],
        tpm: 500000,
        rpm: 500,
        badge: "value",
        affiliateLink: "https://www.anthropic.com/claude",
        description: "平衡性能与价格"
    },
    {
        id: "claude-3-haiku",
        name: "Claude 3 Haiku",
        provider: "Anthropic",
        releaseDate: "2024-02-29",
        inputPrice: 0.25,
        outputPrice: 1.25,
        contextLength: 200000,
        capabilities: ["文本生成", "代码编写"],
        tpm: 500000,
        rpm: 500,
        badge: "value",
        affiliateLink: "https://www.anthropic.com/claude",
        description: "最便宜的Claude模型"
    },
    {
        id: "gemini-1.5-pro",
        name: "Gemini 1.5 Pro",
        provider: "Google",
        releaseDate: "2024-05-14",
        inputPrice: 1.25,
        outputPrice: 5.0,
        contextLength: 128000,
        capabilities: ["文本生成", "代码编写", "图像分析", "视频理解"],
        tpm: 500000,
        rpm: 500,
        badge: "hot",
        affiliateLink: "https://ai.google.dev/docs",
        description: "超长上下文，性价比高"
    },
    {
        id: "gemini-1.5-flash",
        name: "Gemini 1.5 Flash",
        provider: "Google",
        releaseDate: "2024-05-14",
        inputPrice: 0.075,
        outputPrice: 0.3,
        contextLength: 128000,
        capabilities: ["文本生成", "代码编写"],
        tpm: 500000,
        rpm: 1500,
        badge: "value",
        affiliateLink: "https://ai.google.dev/docs",
        description: "最便宜的顶级模型"
    },
    {
        id: "llama-3.1-70b",
        name: "Llama 3.1 70B",
        provider: "Meta",
        releaseDate: "2024-07-23",
        inputPrice: 0.88,
        outputPrice: 0.88,
        contextLength: 128000,
        capabilities: ["文本生成", "代码编写"],
        tpm: 500000,
        rpm: 500,
        badge: null,
        affiliateLink: "https://ai.meta.com/llama/",
        description: "开源大模型，商用免费"
    },
    {
        id: "llama-3.1-8b",
        name: "Llama 3.1 8B",
        provider: "Meta",
        releaseDate: "2024-07-23",
        inputPrice: 0.2,
        outputPrice: 0.2,
        contextLength: 128000,
        capabilities: ["文本生成", "代码编写"],
        tpm: 500000,
        rpm: 500,
        badge: "value",
        affiliateLink: "https://ai.meta.com/llama/",
        description: "最小模型，本地可跑"
    },
    {
        id: "deepseek-chat",
        name: "DeepSeek Chat",
        provider: "DeepSeek",
        releaseDate: "2024-11-20",
        inputPrice: 0.27,
        outputPrice: 0.54,
        contextLength: 64000,
        capabilities: ["文本生成", "代码编写"],
        tpm: 500000,
        rpm: 500,
        badge: "new",
        affiliateLink: "https://deepseek.com",
        description: "中国模型，性价比高"
    }
];

// 联盟链接配置
const affiliateLinks = {
    "OpenAI": { url: "https://platform.openai.com/signup", commission: "$10/100消费" },
    "Anthropic": { url: "https://www.anthropic.com/claude", commission: "首月20%" },
    "Azure": { url: "https://azure.microsoft.com/services/cognitive-services/openai/", commission: "$50/新用户" },
    "Google": { url: "https://aistudio.google.com/apikey", commission: "新用户优惠" }
};

// ============ 状态 ============
let selectedModels = [];
let filteredModels = [...modelsData];

// ============ 工具函数 ============

/**
 * 格式化数字（K/M单位）
 */
function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000) + 'M';
    if (num >= 1000) return (num / 1000) + 'K';
    return num;
}

/**
 * 获取Badge HTML
 */
function getBadgeHtml(badge) {
    if (!badge) return '';
    const labels = { 'hot': '热门', 'new': '新', 'value': '性价比' };
    return `<span class="model-badge badge-${badge}">${labels[badge]}</span>`;
}

// ============ 渲染函数 ============

/**
 * 渲染模型卡片列表
 */
function renderModels(models) {
    const grid = document.getElementById('modelsGrid');
    if (!grid) return;
    
    grid.innerHTML = models.map(model => {
        const isSelected = selectedModels.includes(model.id);
        
        return `
            <div class="model-card ${isSelected ? 'selected' : ''}" data-id="${model.id}">
                <div class="model-header">
                    <div>
                        <div class="model-name">${model.name}</div>
                        <div class="model-provider">${model.provider}</div>
                    </div>
                    ${getBadgeHtml(model.badge)}
                </div>
                <div class="model-price">
                    <div class="price-row">
                        <span class="price-label">输入价格</span>
                        <span class="price-value">$${model.inputPrice}/M</span>
                    </div>
                    <div class="price-row">
                        <span class="price-label">输出价格</span>
                        <span class="price-value">$${model.outputPrice}/M</span>
                    </div>
                    <div class="price-row">
                        <span class="price-label">上下文</span>
                        <span class="price-value">${formatNumber(model.contextLength)}</span>
                    </div>
                </div>
                <div class="model-capabilities">
                    ${model.capabilities.map(c => `<span class="capability-tag">${c}</span>`).join('')}
                </div>
                <div class="model-actions">
                    <button class="btn-compare ${isSelected ? 'added' : ''}" onclick="toggleCompare('${model.id}')">
                        ${isSelected ? '已添加' : '加入对比'}
                    </button>
                    <a href="${model.affiliateLink}" target="_blank" class="btn-affiliate">获取API</a>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * 更新对比栏
 */
function updateCompareBar() {
    const bar = document.getElementById('compareBar');
    const items = document.getElementById('compareItems');
    const btn = document.getElementById('compareBtn');
    
    if (!bar || !items || !btn) return;
    
    if (selectedModels.length > 0) {
        bar.classList.add('active');
        items.innerHTML = selectedModels.map(id => {
            const model = modelsData.find(m => m.id === id);
            return `<div class="compare-item">${model.name}<span class="remove" onclick="toggleCompare('${id}')">×</span></div>`;
        }).join('');
        btn.disabled = selectedModels.length < 2;
        btn.textContent = `开始对比 (${selectedModels.length})`;
    } else {
        bar.classList.remove('active');
    }
}

/**
 * 渲染对比表格
 */
function renderCompareTable() {
    const table = document.getElementById('compareTable');
    if (!table) return;
    
    const selected = selectedModels.map(id => modelsData.find(m => m.id === id));
    
    // 表头
    let thead = '<thead><tr><th>对比维度</th>';
    selected.forEach(model => {
        thead += `<th>${model.name}</th>`;
    });
    thead += '</tr></thead>';
    
    // 表体
    let tbody = '<tbody>';
    const rows = [
        { label: '厂商', key: 'provider' },
        { label: '发布日期', key: 'releaseDate' },
        { label: '输入价格$/M', key: 'inputPrice', type: 'price' },
        { label: '输出价格$/M', key: 'outputPrice', type: 'price' },
        { label: '上下文长度', key: 'contextLength', type: 'number' },
        { label: 'TPM', key: 'tpm', type: 'number' },
        { label: 'RPM', key: 'rpm', type: 'number' },
        { label: '支持能力', key: 'capabilities', type: 'array' },
        { label: '简介', key: 'description' }
    ];
    
    rows.forEach(row => {
        tbody += `<tr><td><strong>${row.label}</strong></td>`;
        selected.forEach(model => {
            let value = model[row.key];
            if (row.type === 'price') value = `$${value}`;
            else if (row.type === 'number') value = formatNumber(value);
            else if (row.type === 'array') value = value.join(', ');
            tbody += `<td>${value}</td>`;
        });
        tbody += '</tr>';
    });
    tbody += '</tbody>';
    
    table.innerHTML = thead + tbody;
}

// ============ 交互函数 ============

/**
 * 加入/移除对比
 */
function toggleCompare(modelId) {
    const index = selectedModels.indexOf(modelId);
    if (index > -1) {
        selectedModels.splice(index, 1);
    } else if (selectedModels.length < 4) {
        selectedModels.push(modelId);
    }
    updateCompareBar();
    renderModels(filteredModels);
}

/**
 * 打开对比弹窗
 */
function openCompareModal() {
    if (selectedModels.length < 2) return;
    
    renderCompareTable();
    document.getElementById('compareModal').classList.add('active');
}

/**
 * 关闭对比弹窗
 */
function closeCompareModal() {
    document.getElementById('compareModal').classList.remove('active');
}

/**
 * 筛选模型
 */
function filterModels() {
    const provider = document.getElementById('filterProvider')?.value || '';
    const capability = document.getElementById('filterCapability')?.value || '';
    const priceRange = document.getElementById('filterPrice')?.value || '';
    const search = document.getElementById('searchInput')?.value?.toLowerCase() || '';
    
    filteredModels = modelsData.filter(model => {
        if (provider && model.provider !== provider) return false;
        if (capability && !model.capabilities.includes(capability)) return false;
        if (priceRange) {
            const [min, max] = priceRange.split('-').map(p => parseFloat(p) || Infinity);
            if (model.inputPrice < min || model.inputPrice > max) return false;
        }
        if (search && !model.name.toLowerCase().includes(search) && 
            !model.capabilities.some(c => c.toLowerCase().includes(search))) return false;
        return true;
    });
    
    renderModels(filteredModels);
}

/**
 * 智能推荐
 */
function recommendModel() {
    const input = document.getElementById('recommendInput')?.value?.toLowerCase() || '';
    const resultEl = document.getElementById('recommendResult');
    const modelEl = document.getElementById('recommendModel');
    const reasonEl = document.getElementById('recommendReason');
    
    if (!input || !resultEl) return;
    
    let best = modelsData[0];
    let reason = "";
    
    // 简单推荐逻辑
    if (input.includes('便宜') || input.includes('省钱') || input.includes('预算')) {
        best = modelsData.filter(m => m.inputPrice < 1).sort((a, b) => a.inputPrice - b.inputPrice)[0];
        reason = `基于您的预算需求，推荐 ${best.name}，输入价格仅 $${best.inputPrice}/M tokens。`;
    } else if (input.includes('最强') || input.includes('厉害') || input.includes('专业')) {
        best = modelsData.filter(m => m.inputPrice >= 10).sort((a, b) => b.inputPrice - a.inputPrice)[0];
        reason = `基于您对性能的需求，推荐 ${best.name}，是目前最强大的模型之一。`;
    } else if (input.includes('代码') || input.includes('编程')) {
        best = modelsData.find(m => m.capabilities.includes('代码编写') && m.inputPrice < 5) || modelsData[0];
        reason = `基于您的编程需求，推荐 ${best.name}，支持代码编写能力。`;
    } else if (input.includes('中文')) {
        best = modelsData[0];
        reason = `推荐 ${best.name}，对中文支持较好，性价比较高。`;
    } else {
        best = modelsData.find(m => m.badge === 'hot') || modelsData[0];
        reason = `综合您的需求，推荐 ${best.name}，是目前最受欢迎的热门模型。`;
    }
    
    modelEl.textContent = `推荐：${best.name} (${best.provider})`;
    reasonEl.textContent = reason;
    resultEl.classList.add('active');
}

// ============ 初始化 ============

document.addEventListener('DOMContentLoaded', () => {
    // 初始渲染
    renderModels(modelsData);
    
    // 搜索
    document.getElementById('searchBtn')?.addEventListener('click', filterModels);
    
    // 筛选
    document.getElementById('filterProvider')?.addEventListener('change', filterModels);
    document.getElementById('filterCapability')?.addEventListener('change', filterModels);
    document.getElementById('filterPrice')?.addEventListener('change', filterModels);
    
    // 对比
    document.getElementById('compareBtn')?.addEventListener('click', openCompareModal);
    document.getElementById('modalClose')?.addEventListener('click', closeCompareModal);
    document.getElementById('compareModal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeCompareModal();
    });
    
    // 推荐
    document.getElementById('recommendBtn')?.addEventListener('click', recommendModel);
    document.getElementById('recommendInput')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') recommendModel();
    });
});

// 导出全局函数
window.toggleCompare = toggleCompare;
window.openCompareModal = openCompareModal;
window.closeCompareModal = closeCompareModal;
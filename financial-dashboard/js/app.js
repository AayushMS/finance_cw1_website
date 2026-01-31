// ============================================================================
// ABC PRIVATE LIMITED - PRESENTATION APPLICATION
// Main application logic for investor presentation
// Updated for 7-year data with all sections
// ============================================================================

// Helper function to format numbers
function formatNumber(num, decimals = 2) {
    if (num === undefined || num === null) return '-';
    return num.toFixed(decimals);
}

// Helper function to get year class based on status
function getYearClass(index) {
    const status = YEAR_STATUS[index];
    return `year-${status}`;
}

// Smooth scroll to slide
function scrollToSlide(slideId) {
    const element = document.getElementById(slideId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ============================================================================
// EXECUTIVE SUMMARY KPIs
// ============================================================================
function renderSummaryKPIs() {
    const container = document.getElementById('summaryKPIs');
    if (!container) return;

    const y4 = 3; // Year 4 index (current year)

    const kpis = [
        {
            value: 'Rs. ' + formatNumber(INCOME_STATEMENT.revenue[y4], 1) + ' Cr',
            label: 'Revenue (Y4)',
            trend: 'CAGR: ' + KEY_METRICS.revenueCAGR,
            trendClass: 'positive'
        },
        {
            value: 'Rs. ' + formatNumber(INCOME_STATEMENT.netProfit[y4], 1) + ' Cr',
            label: 'Net Profit (Y4)',
            trend: '+61% YoY',
            trendClass: 'positive'
        },
        {
            value: formatNumber(RATIOS.profitability.roe[y4], 1) + '%',
            label: 'ROE (Y4)',
            trend: 'Above cost of capital',
            trendClass: 'positive'
        },
        {
            value: formatNumber(RATIOS.leverage.debtToEquity[y4], 2) + 'x',
            label: 'Debt/Equity',
            trend: 'Below 1.0x benchmark',
            trendClass: 'positive'
        }
    ];

    container.innerHTML = kpis.map(kpi => `
        <div class="kpi-card">
            <div class="kpi-value">${kpi.value}</div>
            <div class="kpi-label">${kpi.label}</div>
            <div class="kpi-trend ${kpi.trendClass}">${kpi.trend}</div>
        </div>
    `).join('');
}

// ============================================================================
// KEY STRENGTHS
// ============================================================================
function renderKeyStrengths() {
    const container = document.getElementById('keyStrengthsList');
    if (!container) return;

    const strengths = PRESENTATION_CONTENT.bulletPoints.keyStrengths;
    container.innerHTML = strengths.map(s => `<li>${s}</li>`).join('');
}

// ============================================================================
// COMPANY DETAILS
// ============================================================================
function renderCompanyDetails() {
    const container = document.getElementById('companyDetailsList');
    if (!container) return;

    const details = [
        { label: 'Industry', value: COMPANY_INFO.industry },
        { label: 'Location', value: COMPANY_INFO.location },
        { label: 'Established', value: COMPANY_INFO.established },
        { label: 'Products', value: PRODUCTS.variants.map(p => p.name).join(', ') },
        { label: 'Capacity', value: COMPANY_INFO.capacity },
        { label: 'Employees', value: COMPANY_INFO.employees }
    ];

    container.innerHTML = details.map(d => `
        <li><strong>${d.label}:</strong> ${d.value}</li>
    `).join('');
}

// ============================================================================
// INCOME STATEMENT TABLE
// ============================================================================
function renderIncomeTable() {
    const container = document.getElementById('incomeTable');
    if (!container) return;

    const rows = [
        { label: 'Revenue', data: INCOME_STATEMENT.revenue, bold: false },
        { label: 'Less: COGS', data: INCOME_STATEMENT.cogs, negative: true },
        { label: 'Gross Profit', data: INCOME_STATEMENT.grossProfit, bold: true },
        { label: 'Less: Admin Expenses', data: INCOME_STATEMENT.adminExpenses, negative: true },
        { label: 'EBITDA', data: INCOME_STATEMENT.ebitda, bold: true },
        { label: 'Less: Depreciation', data: INCOME_STATEMENT.depreciation, negative: true },
        { label: 'EBIT', data: INCOME_STATEMENT.ebit, bold: false },
        { label: 'Less: Interest', data: INCOME_STATEMENT.interest, negative: true },
        { label: 'EBT', data: INCOME_STATEMENT.ebt, bold: false },
        { label: 'Less: Tax (25%)', data: INCOME_STATEMENT.tax, negative: true },
        { label: 'Net Profit', data: INCOME_STATEMENT.netProfit, bold: true, total: true }
    ];

    let html = `
        <thead>
            <tr>
                <th>Particulars (Rs. Cr)</th>
                ${YEAR_DATA.map((y, i) => `<th class="${getYearClass(i)}">${y.label}</th>`).join('')}
            </tr>
        </thead>
        <tbody>
    `;

    rows.forEach(row => {
        const rowClass = row.total ? 'row-total' : (row.bold ? 'row-subtotal' : '');
        html += `<tr class="${rowClass}">
            <td>${row.label}</td>
            ${row.data.map((d, i) => {
                const value = row.negative ? `(${formatNumber(d)})` : formatNumber(d);
                return `<td class="${getYearClass(i)}">${value}</td>`;
            }).join('')}
        </tr>`;
    });

    html += '</tbody>';
    container.innerHTML = html;
}

// ============================================================================
// BALANCE SHEET TABLE
// ============================================================================
function renderBalanceTable() {
    const container = document.getElementById('balanceTable');
    if (!container) return;

    const rows = [
        { label: 'ASSETS', header: true },
        { label: 'Fixed Assets', data: BALANCE_SHEET.fixedAssets },
        { label: 'Inventory', data: BALANCE_SHEET.inventory },
        { label: 'Receivables', data: BALANCE_SHEET.receivables },
        { label: 'Cash', data: BALANCE_SHEET.cash },
        { label: 'Total Assets', data: BALANCE_SHEET.totalAssets, bold: true },
        { label: '', spacer: true },
        { label: 'EQUITY & LIABILITIES', header: true },
        { label: 'Share Capital', data: BALANCE_SHEET.shareCapital },
        { label: 'Reserves', data: BALANCE_SHEET.reserves },
        { label: 'Total Equity', data: BALANCE_SHEET.totalEquity, bold: true },
        { label: 'Long-term Debt', data: BALANCE_SHEET.longTermDebt },
        { label: 'Current Liabilities', data: BALANCE_SHEET.totalCurrentLiabilities },
        { label: 'Total Liabilities', data: BALANCE_SHEET.totalLiabilities, bold: true }
    ];

    let html = `
        <thead>
            <tr>
                <th>Particulars (Rs. Cr)</th>
                ${YEAR_DATA.map((y, i) => `<th class="${getYearClass(i)}">${y.label}</th>`).join('')}
            </tr>
        </thead>
        <tbody>
    `;

    rows.forEach(row => {
        if (row.header) {
            html += `<tr class="row-header"><td colspan="${YEAR_DATA.length + 1}">${row.label}</td></tr>`;
        } else if (row.spacer) {
            html += `<tr><td colspan="${YEAR_DATA.length + 1}"></td></tr>`;
        } else {
            const rowClass = row.bold ? 'row-subtotal' : '';
            html += `<tr class="${rowClass}">
                <td>${row.label}</td>
                ${row.data.map((d, i) => `<td class="${getYearClass(i)}">${formatNumber(d)}</td>`).join('')}
            </tr>`;
        }
    });

    html += '</tbody>';
    container.innerHTML = html;
}

// ============================================================================
// PROFITABILITY TABLE
// ============================================================================
function renderProfitabilityTable() {
    const container = document.getElementById('profitabilityTable');
    if (!container) return;

    const rows = [
        { label: 'Gross Margin (%)', data: RATIOS.profitability.grossMargin, suffix: '%', benchmark: RATIO_BENCHMARKS.grossMargin.benchmark },
        { label: 'Operating Margin (%)', data: RATIOS.profitability.operatingMargin, suffix: '%', benchmark: RATIO_BENCHMARKS.operatingMargin.benchmark },
        { label: 'Net Margin (%)', data: RATIOS.profitability.netMargin, suffix: '%', benchmark: RATIO_BENCHMARKS.netMargin.benchmark },
        { label: 'ROA (%)', data: RATIOS.profitability.roa, suffix: '%', benchmark: RATIO_BENCHMARKS.roa.benchmark },
        { label: 'ROE (%)', data: RATIOS.profitability.roe, suffix: '%', benchmark: RATIO_BENCHMARKS.roe.benchmark },
        { label: 'ROCE (%)', data: RATIOS.profitability.roce, suffix: '%', benchmark: RATIO_BENCHMARKS.roce.benchmark }
    ];

    renderRatioTable(container, rows);
}

// ============================================================================
// LIQUIDITY TABLE
// ============================================================================
function renderLiquidityTable() {
    const container = document.getElementById('liquidityTable');
    if (!container) return;

    const rows = [
        { label: 'Current Ratio', data: RATIOS.liquidity.currentRatio, suffix: 'x', benchmark: RATIO_BENCHMARKS.currentRatio.benchmark },
        { label: 'Quick Ratio', data: RATIOS.liquidity.quickRatio, suffix: 'x', benchmark: RATIO_BENCHMARKS.quickRatio.benchmark },
        { label: 'Asset Turnover', data: RATIOS.efficiency.assetTurnover, suffix: 'x', benchmark: RATIO_BENCHMARKS.assetTurnover.benchmark },
        { label: 'Fixed Asset Turnover', data: RATIOS.efficiency.fixedAssetTurnover, suffix: 'x', benchmark: '> 2.0x' }
    ];

    renderRatioTable(container, rows);
}

// ============================================================================
// LEVERAGE TABLE
// ============================================================================
function renderLeverageTable() {
    const container = document.getElementById('leverageTable');
    if (!container) return;

    const rows = [
        { label: 'Debt/Equity Ratio', data: RATIOS.leverage.debtToEquity, suffix: 'x', benchmark: RATIO_BENCHMARKS.debtToEquity.benchmark },
        { label: 'Debt/Assets (%)', data: RATIOS.leverage.debtToAssets, suffix: '%', benchmark: '< 50%' },
        { label: 'Interest Coverage', data: RATIOS.leverage.interestCoverage, suffix: 'x', benchmark: RATIO_BENCHMARKS.interestCoverage.benchmark }
    ];

    renderRatioTable(container, rows);
}

// ============================================================================
// GENERIC RATIO TABLE RENDERER
// ============================================================================
function renderRatioTable(container, rows) {
    let html = `
        <thead>
            <tr>
                <th>Ratio</th>
                ${YEAR_DATA.map((y, i) => `<th class="${getYearClass(i)}">${y.label}</th>`).join('')}
                <th>Benchmark</th>
            </tr>
        </thead>
        <tbody>
    `;

    rows.forEach(row => {
        html += `<tr>
            <td>${row.label}</td>
            ${row.data.map((d, i) => `<td class="${getYearClass(i)}">${formatNumber(d)}${row.suffix || ''}</td>`).join('')}
            <td>${row.benchmark || '-'}</td>
        </tr>`;
    });

    html += '</tbody>';
    container.innerHTML = html;
}

// ============================================================================
// SPEAKER NOTES
// ============================================================================
function renderSpeakerNotes() {
    const notesMappings = {
        'notes-title': SPEAKER_NOTES.title,
        'notes-summary': SPEAKER_NOTES.executiveSummary,
        'notes-overview': SPEAKER_NOTES.companyOverview,
        'notes-income': SPEAKER_NOTES.incomeStatement,
        'notes-balance': SPEAKER_NOTES.balanceSheet,
        'notes-profitability': SPEAKER_NOTES.profitabilityRatios,
        'notes-liquidity': SPEAKER_NOTES.liquidityRatios + '\n\n' + SPEAKER_NOTES.efficiencyRatios,
        'notes-leverage': SPEAKER_NOTES.leverageRatios,
        // Ratio Analysis Section (Section 1B) - NEW 1-CHART-PER-SLIDE speaker notes
        'notes-ratio-intro': RATIO_SPEAKER_NOTES.ratioIntro,
        'notes-ra-gross-margin': RATIO_SPEAKER_NOTES.grossProfitMargin,
        'notes-ra-operating-net-margin': RATIO_SPEAKER_NOTES.operatingNetMargin,
        'notes-ra-roe': RATIO_SPEAKER_NOTES.returnOnEquity,
        'notes-ra-roce': RATIO_SPEAKER_NOTES.returnOnCapitalEmployed,
        'notes-ra-eps': RATIO_SPEAKER_NOTES.earningsPerShare,
        'notes-ra-dividend': RATIO_SPEAKER_NOTES.dividendAnalysis,
        'notes-ra-bvs': RATIO_SPEAKER_NOTES.bookValuePerShare,
        'notes-ra-pe-ratio': RATIO_SPEAKER_NOTES.peRatioAnalysis,
        'notes-ra-asset-turnover': RATIO_SPEAKER_NOTES.assetTurnoverRatios,
        'notes-ra-working-capital': RATIO_SPEAKER_NOTES.workingCapitalTurnover,
        'notes-ra-liquidity-large': RATIO_SPEAKER_NOTES.liquidityRatios,
        'notes-ra-debt-equity': RATIO_SPEAKER_NOTES.debtToEquity,
        'notes-ra-interest-coverage': RATIO_SPEAKER_NOTES.interestCoverage,
        'notes-ra-summary': RATIO_SPEAKER_NOTES.ratioSummary,
        // Continuing with original notes
        'notes-health': SPEAKER_NOTES.financialHealth,
        'notes-initiative': SPEAKER_NOTES.initiative,
        'notes-market': SPEAKER_NOTES.marketOpportunity,
        'notes-investment-req': SPEAKER_NOTES.investmentReq,
        'notes-rationale': SPEAKER_NOTES.rationale,
        'notes-trajectory': SPEAKER_NOTES.trajectory,
        'notes-comparison': SPEAKER_NOTES.comparison,
        'notes-funding': SPEAKER_NOTES.funding,
        'notes-timeline': SPEAKER_NOTES.timeline,
        'notes-risk': SPEAKER_NOTES.risk,
        'notes-ask': SPEAKER_NOTES.investmentAsk,
        'notes-thankyou': SPEAKER_NOTES.conclusion
    };

    Object.entries(notesMappings).forEach(([id, content]) => {
        const el = document.getElementById(id);
        if (el && content) {
            el.textContent = content.trim();
        }
    });
}

// ============================================================================
// INITIALIZE APPLICATION
// ============================================================================
function initializeApp() {
    console.log('Initializing ABC Private Limited Presentation...');

    // Render Executive Summary
    renderSummaryKPIs();
    renderKeyStrengths();

    // Render Company Overview
    renderCompanyDetails();

    // Render Financial Tables
    renderIncomeTable();
    renderBalanceTable();

    // Render Ratio Tables
    renderProfitabilityTable();
    renderLiquidityTable();
    renderLeverageTable();

    // Render Speaker Notes
    renderSpeakerNotes();

    // Initialize Charts
    if (typeof initializeCharts === 'function') {
        initializeCharts();
    }

    console.log('ABC Private Limited - Investor Presentation Loaded');
    console.log('Total Slides: 36 | Data Units: Rs. Crores');
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', initializeApp);

// ============================================================================
// SIDEBAR TOGGLE
// ============================================================================
let sidebarVisible = true;

function toggleSidebar() {
    sidebarVisible = !sidebarVisible;
    const sidebar = document.getElementById('slideSidebar');
    const container = document.getElementById('presentationContainer');
    const btn = document.getElementById('toggleSidebar');

    if (sidebarVisible) {
        sidebar.classList.remove('hidden');
        container.classList.remove('sidebar-hidden');
        btn.classList.remove('active');
    } else {
        sidebar.classList.add('hidden');
        container.classList.add('sidebar-hidden');
        btn.classList.add('active');
    }
}

// ============================================================================
// SPEAKER NOTES TOGGLE
// ============================================================================
let notesVisible = false;

function toggleNotes() {
    notesVisible = !notesVisible;
    const notes = document.querySelectorAll('.speaker-notes');
    const btn = document.getElementById('toggleNotes');

    notes.forEach(note => {
        if (notesVisible) {
            note.classList.add('visible');
        } else {
            note.classList.remove('visible');
        }
    });

    btn.classList.toggle('active', notesVisible);
}

// ============================================================================
// TEXT-TO-SPEECH ENGINE (Web Speech API)
// ============================================================================
let ttsActive = false;
let ttsUtterance = null;
let ttsSpeed = 1.3; // Faster than normal (user preference)
let selectedVoice = null;
// Note: currentSlide is defined in index.html's script section

// Initialize TTS with best available voice
function initTTS() {
    if (!('speechSynthesis' in window)) {
        console.warn('Web Speech API not supported in this browser');
        const ttsControls = document.querySelector('.tts-controls');
        if (ttsControls) ttsControls.style.display = 'none';
        return;
    }

    // Load voices (may be async in some browsers)
    if (speechSynthesis.getVoices().length > 0) {
        selectBestVoice();
    }
    speechSynthesis.onvoiceschanged = selectBestVoice;
}

function selectBestVoice() {
    const voices = speechSynthesis.getVoices();
    if (voices.length === 0) return;

    // Prefer natural-sounding English voices
    const preferredVoices = [
        'Google UK English Female',
        'Google UK English Male',
        'Google US English',
        'Microsoft Zira',
        'Microsoft David',
        'Samantha',
        'Daniel',
        'Karen',
        'Moira'
    ];

    for (const preferred of preferredVoices) {
        const found = voices.find(v => v.name.includes(preferred));
        if (found) {
            selectedVoice = found;
            console.log('Selected TTS voice:', selectedVoice.name);
            return;
        }
    }

    // Fallback to first English voice
    selectedVoice = voices.find(v => v.lang.startsWith('en')) || voices[0];
    console.log('Fallback TTS voice:', selectedVoice?.name);
}

function toggleTTS() {
    if (ttsActive) {
        stopTTS();
    } else {
        playCurrentSlideNotes();
    }
}

function playCurrentSlideNotes() {
    // Find current slide's notes
    const currentSlideEl = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
    const notesEl = currentSlideEl?.querySelector('.speaker-notes');

    if (!notesEl || !notesEl.textContent.trim()) {
        console.log('No notes found for current slide');
        return;
    }

    stopTTS();

    // Create utterance
    ttsUtterance = new SpeechSynthesisUtterance(notesEl.textContent.trim());

    if (selectedVoice) {
        ttsUtterance.voice = selectedVoice;
    }

    ttsUtterance.rate = ttsSpeed;
    ttsUtterance.pitch = 1.0;
    ttsUtterance.volume = 1.0;

    // Event handlers
    ttsUtterance.onstart = () => {
        ttsActive = true;
        updateTTSButton(true);
        // Auto-show notes when playing
        if (!notesVisible) {
            toggleNotes();
        }
    };

    ttsUtterance.onend = () => {
        ttsActive = false;
        updateTTSButton(false);
    };

    ttsUtterance.onerror = (event) => {
        console.error('TTS Error:', event.error);
        ttsActive = false;
        updateTTSButton(false);
    };

    // Start speaking
    speechSynthesis.speak(ttsUtterance);
}

function stopTTS() {
    if (speechSynthesis.speaking || speechSynthesis.pending) {
        speechSynthesis.cancel();
    }
    ttsActive = false;
    updateTTSButton(false);
}

function updateTTSButton(playing) {
    const btn = document.getElementById('ttsPlay');
    const icon = document.getElementById('ttsIcon');
    const text = document.getElementById('ttsText');

    if (!btn || !icon || !text) return;

    if (playing) {
        btn.classList.add('playing');
        icon.innerHTML = '&#9209;'; // Stop icon
        text.textContent = 'Stop';
    } else {
        btn.classList.remove('playing');
        icon.innerHTML = '&#128266;'; // Speaker icon
        text.textContent = 'Play';
    }
}

function updateTTSSpeed(value) {
    ttsSpeed = parseFloat(value);

    // Update speed label
    const speedLabel = document.getElementById('speedLabel');
    if (speedLabel) {
        speedLabel.textContent = ttsSpeed.toFixed(1) + 'x';
    }

    // If currently playing, restart with new speed
    if (ttsActive) {
        stopTTS();
        setTimeout(playCurrentSlideNotes, 100);
    }
}

// Auto-stop TTS when changing slides
function onSlideChange(newSlide) {
    // currentSlide is managed by index.html
    stopTTS();
}

// ============================================================================
// KEYBOARD SHORTCUTS FOR TTS
// ============================================================================
document.addEventListener('keydown', (e) => {
    // P key to toggle TTS play/pause
    if (e.key === 'p' || e.key === 'P') {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            toggleTTS();
        }
    }

    // N key to toggle notes
    if (e.key === 'n' || e.key === 'N') {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            toggleNotes();
        }
    }

    // S key to toggle sidebar
    if (e.key === 's' || e.key === 'S') {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            toggleSidebar();
        }
    }
});

// Initialize TTS on page load
document.addEventListener('DOMContentLoaded', initTTS);

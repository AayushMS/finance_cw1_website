// ============================================================================
// ABC PRIVATE LIMITED - COMPLETE FINANCIAL DATA
// ============================================================================
// Data Source: "this is the final report.xlsx"
// All monetary values in Rs. Crores unless specified
// Year 1-3: PAST | Year 4: CURRENT | Year 5-7: FUTURE
// ============================================================================

// ============================================================================
// COMPANY INFORMATION
// ============================================================================
const COMPANY_INFO = {
    name: "ABC Private Limited",
    tagline: "Sustainable Building Solutions",
    location: "Kathmandu, Nepal",
    newLocation: "Hetauda Industrial Corridor",
    industry: "Eco-Ply Manufacturing",
    established: "2021",
    product: "Eco-Ply (Recycled Polymer Composite Plywood)",
    composition: "60% Recycled Polymer + 30% Reclaimed Wood + 10% Additives",
    shareCapital: "Rs. 35 Crore (25 Lakh shares @ Rs. 140/share)"
};

// ============================================================================
// YEAR DATA WITH STATUS
// ============================================================================
const YEAR_DATA = [
    { year: "2021/22", label: "Year 1", status: "past", fiscalYear: "FY 2021/22" },
    { year: "2022/23", label: "Year 2", status: "past", fiscalYear: "FY 2022/23" },
    { year: "2023/24", label: "Year 3", status: "past", fiscalYear: "FY 2023/24" },
    { year: "2024/25", label: "Year 4", status: "current", fiscalYear: "FY 2024/25" },
    { year: "2025/26", label: "Year 5", status: "future", fiscalYear: "FY 2025/26" },
    { year: "2026/27", label: "Year 6", status: "future", fiscalYear: "FY 2026/27" },
    { year: "2027/28", label: "Year 7", status: "future", fiscalYear: "FY 2027/28" }
];

const YEAR_LABELS = YEAR_DATA.map(y => y.label);
const YEAR_STATUS = YEAR_DATA.map(y => y.status);
const FISCAL_YEARS = YEAR_DATA.map(y => y.fiscalYear);

// ============================================================================
// INCOME STATEMENT DATA (Rs. in Crores)
// ============================================================================
const INCOME_STATEMENT = {
    revenue:        [72.18, 87.31, 105.61, 157.67, 174.15, 189.50, 205.41],
    cogs:           [51.83, 62.58, 75.71, 113.06, 124.82, 135.82, 147.22],
    grossProfit:    [20.35, 24.73, 29.90, 44.61, 49.33, 53.68, 58.19],
    adminExpenses:  [14.32, 14.60, 17.57, 21.24, 23.12, 23.50, 25.54],
    ebitda:         [6.03, 10.12, 12.33, 23.36, 26.21, 30.19, 32.65],
    depreciation:   [3.60, 3.24, 2.93, 5.64, 5.11, 4.63, 4.20],
    ebit:           [2.44, 6.88, 9.40, 17.72, 21.10, 25.56, 28.45],
    interest:       [2.27, 2.32, 1.93, 5.67, 5.09, 4.22, 3.30],
    ebt:            [0.17, 4.55, 7.48, 12.05, 16.01, 21.33, 25.16],
    tax:            [0.04, 1.14, 1.87, 3.01, 4.00, 5.33, 6.29],
    netProfit:      [0.13, 3.41, 5.61, 9.04, 12.01, 16.00, 18.87],
    dividendPaid:   [0.00, 1.50, 1.50, 2.00, 2.50, 6.00, 7.00]
};

// ============================================================================
// BALANCE SHEET DATA (Rs. in Crores)
// ============================================================================
const BALANCE_SHEET = {
    // Assets
    fixedAssets:          [34.11, 30.86, 27.93, 57.29, 52.18, 47.55, 43.35],
    inventory:            [4.74, 5.52, 6.69, 10.06, 10.99, 11.96, 12.96],
    receivables:          [16.81, 16.74, 20.25, 30.24, 33.40, 36.34, 39.39],
    advancesDeposits:     [4.84, 5.97, 7.21, 10.91, 12.02, 13.86, 15.13],
    cash:                 [2.25, 1.61, 0.16, 0.79, 1.42, 2.76, 4.25],
    totalCurrentAssets:   [28.64, 29.84, 34.31, 52.00, 58.64, 65.02, 71.73],
    totalAssets:          [62.75, 61.20, 62.24, 109.29, 110.82, 112.57, 115.08],

    // Equity
    shareCapital:         [35.00, 35.00, 35.00, 35.00, 35.00, 35.00, 35.00],
    reserves:             [0.13, 2.04, 6.15, 13.19, 22.70, 32.70, 44.57],
    totalEquity:          [35.13, 37.04, 41.15, 48.19, 57.70, 67.70, 79.57],

    // Liabilities
    longTermDebt:         [20.59, 15.81, 10.63, 37.65, 29.25, 20.16, 10.32],
    shortTermDebt:        [5.00, 5.00, 5.00, 15.00, 14.00, 13.00, 12.00],
    payables:             [1.99, 2.22, 3.58, 5.44, 5.86, 6.37, 6.91],
    taxLiability:         [0.04, 1.14, 1.87, 3.01, 4.00, 5.33, 6.29],
    totalCurrentLiabilities: [7.03, 8.36, 10.45, 23.45, 23.87, 24.71, 25.20],
    totalLiabilities:     [27.62, 24.16, 21.09, 61.10, 53.12, 44.87, 35.51]
};

// ============================================================================
// FINANCIAL RATIOS (7 YEARS)
// ============================================================================
const RATIOS = {
    profitability: {
        grossMargin:      [28.20, 28.32, 28.31, 28.29, 28.33, 28.33, 28.33],
        operatingMargin:  [3.37, 7.88, 8.90, 11.24, 12.12, 13.49, 13.85],
        netMargin:        [0.18, 3.91, 5.31, 5.73, 6.90, 8.44, 9.19],
        roa:              [0.21, 5.57, 9.02, 8.27, 10.84, 14.21, 16.40],
        roe:              [0.37, 9.22, 13.63, 18.76, 20.82, 23.63, 23.71],
        roce:             [18.56, 22.85, 28.53, 36.78, 36.57, 37.75, 35.76]
    },
    liquidity: {
        currentRatio:     [3.63, 3.28, 2.85, 2.22, 2.46, 2.63, 2.85],
        quickRatio:       [2.96, 2.62, 2.21, 1.79, 2.00, 2.15, 2.33]
    },
    efficiency: {
        assetTurnover:    [1.15, 1.43, 1.70, 1.44, 1.57, 1.68, 1.78],
        fixedAssetTurnover: [2.12, 2.83, 3.78, 2.75, 3.34, 3.99, 4.74],
        receivablesDays:  [85, 70, 70, 70, 70, 70, 70],
        inventoryDays:    [33, 32, 32, 32, 32, 32, 32]
    },
    leverage: {
        debtToEquity:     [0.73, 0.56, 0.38, 1.09, 0.75, 0.49, 0.28],
        debtToAssets:     [44.02, 39.47, 33.90, 55.92, 47.93, 39.87, 30.86],
        interestCoverage: [1.08, 2.97, 4.88, 3.13, 4.15, 6.05, 8.63]
    },
    investor: {
        eps:              [0.05, 1.36, 2.24, 3.62, 4.80, 6.40, 7.55],
        dps:              [0.00, 0.60, 0.60, 0.80, 1.00, 2.40, 2.80],
        bookValue:        [14.05, 14.82, 16.46, 19.28, 23.08, 27.08, 31.83],
        payoutRatio:      [0.00, 43.94, 26.75, 22.12, 20.82, 37.50, 37.09]
    }
};

// Ratio benchmarks for comparison
const RATIO_BENCHMARKS = {
    grossMargin: { benchmark: "25-35%", status: "good", interpretation: "Healthy margin indicating effective cost control" },
    operatingMargin: { benchmark: "10-15%", status: "good", interpretation: "Strong operational efficiency" },
    netMargin: { benchmark: "5-10%", status: "improving", interpretation: "Growing profitability trend" },
    roa: { benchmark: "5-10%", status: "good", interpretation: "Efficient asset utilization" },
    roe: { benchmark: "15-20%", status: "excellent", interpretation: "Strong returns for shareholders" },
    roce: { benchmark: "15-25%", status: "excellent", interpretation: "Efficient capital employment" },
    currentRatio: { benchmark: "> 1.5x", status: "good", interpretation: "Healthy short-term liquidity" },
    quickRatio: { benchmark: "> 1.0x", status: "good", interpretation: "Adequate immediate liquidity" },
    assetTurnover: { benchmark: "> 1.0x", status: "good", interpretation: "Effective asset utilization" },
    debtToEquity: { benchmark: "< 1.0x", status: "caution", interpretation: "Temporary increase due to expansion" },
    interestCoverage: { benchmark: "> 2.0x", status: "good", interpretation: "Adequate debt servicing capacity" }
};

// ============================================================================
// PRODUCT LINE DATA
// ============================================================================
const PRODUCTS = {
    variants: [
        { name: "9mm Ply", weight: "18 kg/sheet", launchYear: 1, share: 45 },
        { name: "15mm Ply", weight: "25 kg/sheet", launchYear: 1, share: 25 },
        { name: "20mm Ply", weight: "35 kg/sheet", launchYear: 4, share: 30, isNew: true }
    ],
    production: {
        "9mm":  [31597, 36111, 42882, 43750, 46875, 50000, 53125],
        "15mm": [12250, 14000, 16625, 17500, 18750, 20000, 21250],
        "20mm": [0, 0, 0, 15000, 16071, 17143, 18214]
    },
    totalUnits: [43847, 50111, 59507, 76250, 81696, 87143, 92589]
};

// ============================================================================
// INITIATIVE DATA (Section 2)
// ============================================================================
const INITIATIVE = {
    title: "20mm Eco-Ply Launch & Hetauda Expansion",
    description: "Launch premium 20mm plywood product line with new manufacturing facility in Hetauda Industrial Corridor",

    newProduct: {
        name: "20mm Eco-Ply",
        weight: "35 kg/sheet",
        targetSegment: "Commercial construction, furniture manufacturing",
        pricing: "40% markup (35% higher margin than standard ply)",
        demandDrivers: [
            "Growing commercial construction sector",
            "High-end furniture manufacturing",
            "Import substitution opportunity",
            "Government infrastructure projects"
        ]
    },

    factoryMove: {
        from: "Tahara, Kavre (Kathmandu Valley)",
        to: "Hetauda Industrial Corridor",
        distance: "76 km from Kathmandu",
        benefits: [
            "30% lower land and labor costs",
            "Better logistics access to India and Terai markets",
            "Industrial zone tax incentives",
            "Larger factory footprint (2x capacity)",
            "Reduced raw material transport costs"
        ]
    },

    investment: {
        total: 35.00, // Crores
        breakdown: {
            landBuilding: 10.00,
            plantMachinery: 25.00
        },
        financing: {
            debt: 27.00,
            debtPercent: 77,
            workingCapital: 8.00,
            equityOption: 7.50,
            equityStake: 15
        }
    },

    capacity: {
        before: "1.25 Million kg/year",
        after: "2.50 Million kg/year",
        increase: "100%"
    },

    timeline: {
        q1: "Land acquisition & permits",
        q2: "Construction begins",
        q3: "Machinery installation",
        q4: "Trial production & launch"
    }
};

// ============================================================================
// MARKET DATA (Simulated for Section 2)
// ============================================================================
const MARKET_DATA = {
    industry: {
        name: "Nepal Construction Industry",
        size: 450, // Billion Rs.
        growth: "8-10%",
        drivers: [
            "Post-earthquake reconstruction",
            "Urbanization (4.5% annual)",
            "Government infrastructure push",
            "Rising middle-class housing demand"
        ]
    },

    plywoodMarket: {
        size: "Rs. 25-30 Billion",
        segments: {
            residential: 40,
            commercial: 35,
            furniture: 20,
            other: 5
        },
        importShare: 40, // % of demand met by imports
        localPlayers: 15
    },

    competitive: {
        competitors: [
            { name: "Local Manufacturers", count: "15+", products: "Mostly 9mm/15mm" },
            { name: "Indian Imports", share: "25%", weakness: "Quality concerns, high logistics" },
            { name: "Malaysian Imports", share: "15%", weakness: "Premium pricing, long lead time" }
        ],
        ourAdvantage: [
            "First local eco-friendly 20mm producer",
            "Hetauda proximity to India border (export potential)",
            "Sustainable product positioning",
            "Established distributor network",
            "Cost leadership through local manufacturing"
        ]
    },

    demand20mm: {
        currentSupply: "60% imports",
        priceAdvantage: "15-20% below imports",
        targetCustomers: [
            "Commercial contractors",
            "Furniture manufacturers",
            "Government projects",
            "Export to India/Bangladesh"
        ]
    }
};

// ============================================================================
// RISK DATA (Section 4)
// ============================================================================
const RISK_DATA = {
    risks: [
        {
            id: 1,
            name: "Market Risk",
            description: "Demand for 20mm ply may not meet projections",
            likelihood: "Medium",
            impact: "High",
            mitigation: "Pre-orders from distributors, phased capacity ramp-up, market research validation"
        },
        {
            id: 2,
            name: "Operational Risk",
            description: "Factory relocation may cause production disruption",
            likelihood: "Medium",
            impact: "Medium",
            mitigation: "Phased relocation, maintain Kathmandu operations during transition, trained workforce"
        },
        {
            id: 3,
            name: "Financial Risk",
            description: "Increased debt burden from Rs. 35 Cr investment",
            likelihood: "Low",
            impact: "High",
            mitigation: "Conservative debt structure, strong cash flow projections, covenant headroom"
        },
        {
            id: 4,
            name: "Supply Chain Risk",
            description: "New supplier relationships in Hetauda region",
            likelihood: "Medium",
            impact: "Medium",
            mitigation: "Multiple supplier contracts, buffer inventory, raw material hedging"
        },
        {
            id: 5,
            name: "Competition Risk",
            description: "Competitors may respond with similar products",
            likelihood: "High",
            impact: "Medium",
            mitigation: "First-mover advantage, brand loyalty, cost leadership, eco-friendly differentiation"
        }
    ],

    milestones: [
        { quarter: "Q1 FY25", milestone: "Land acquisition & building permits", status: "completed" },
        { quarter: "Q2 FY25", milestone: "Factory construction begins", status: "in-progress" },
        { quarter: "Q3 FY25", milestone: "Machinery installation & testing", status: "planned" },
        { quarter: "Q4 FY25", milestone: "20mm Ply trial production", status: "planned" },
        { quarter: "Q1 FY26", milestone: "Commercial launch of 20mm Ply", status: "planned" },
        { quarter: "Q2 FY26", milestone: "Hetauda facility at 65% capacity", status: "planned" },
        { quarter: "Q4 FY26", milestone: "Full relocation complete", status: "planned" },
        { quarter: "FY27", milestone: "75% capacity utilization achieved", status: "planned" }
    ]
};

// ============================================================================
// INVESTMENT ASK (Conclusion)
// ============================================================================
const INVESTMENT_ASK = {
    totalRequired: 35.00, // Crores

    forBoard: {
        ask: "Board approval for Rs. 35 Crore Hetauda expansion and 20mm Ply launch",
        fundingPlan: {
            longTermDebt: { amount: 27.00, source: "Bank term loan @ 8%" },
            workingCapital: { amount: 8.00, source: "Working capital facility @ 8.5%" }
        },
        approvalRequired: [
            "Capital expenditure of Rs. 35 Crore",
            "New debt facility arrangement",
            "Factory relocation to Hetauda",
            "20mm product line launch"
        ]
    },

    forInvestors: {
        ask: "Rs. 7.5 Crore equity investment for 15% stake",
        valuation: "Rs. 50 Crore pre-money valuation",
        useOfFunds: [
            "Land & building: Rs. 10 Crore",
            "Plant & machinery: Rs. 25 Crore"
        ],
        exitOptions: [
            "IPO in Year 7-8",
            "Strategic sale",
            "Dividend yield (3-4% annually)"
        ]
    },

    returns: {
        revenueGrowthY4: "49% YoY",
        profitGrowthY4: "61% YoY",
        paybackPeriod: "~3 years",
        roeImprovement: "13.63% → 23.71%",
        projectedDPS_Y7: "Rs. 2.80/share",
        targetReturn: "3x over 5 years"
    },

    keyTakeaways: [
        "Strong 4-year financial foundation",
        "Strategic expansion into premium 20mm segment",
        "First-mover advantage in local eco-ply market",
        "Clear path to profitability improvement",
        "Experienced management team",
        "Conservative financial projections"
    ]
};

// ============================================================================
// PRESENTATION CONTENT
// ============================================================================
const PRESENTATION_CONTENT = {
    bulletPoints: {
        keyStrengths: [
            "23% Revenue CAGR over 4 years",
            "Consistent gross margins (28-30%)",
            "Strong liquidity (Current ratio 2.2x)",
            "Conservative leverage (D/E 0.79x in Y3)",
            "Improving ROE trajectory (0.4% to 18.8%)"
        ],
        investmentHighlights: [
            "100% capacity expansion opportunity",
            "First-mover in 20mm eco-ply segment",
            "30% cost reduction via Hetauda move",
            "Strong management track record"
        ]
    }
};

// ============================================================================
// KEY METRICS SUMMARY
// ============================================================================
const KEY_METRICS = {
    revenueCAGR: "23.2%",
    grossMarginAvg: "28.3%",
    netMarginY7: "9.19%",
    roeY7: "23.71%",
    currentRatioY4: "2.22x",
    deRatioY4: "1.09x",
    expansionInvestment: "Rs. 35 Cr",
    capacityIncrease: "100%",
    newProduct: "20mm Eco-Ply",
    investmentCapacity: "Rs. 55-60 Cr"
};

// ============================================================================
// SPEAKER NOTES FOR ALL SECTIONS (Comprehensive Expert Analysis)
// ============================================================================
const SPEAKER_NOTES = {
    title: `Welcome to the ABC Private Limited investor presentation. Today, we will walk you through a comprehensive analysis of our company's financial performance over the past four years and present an exciting growth opportunity that we believe will deliver exceptional returns for our shareholders.

ABC Private Limited is a leading plywood manufacturer based in Nepal, with over 15 years of operational experience. We have built a reputation for quality products and have consistently grown our market presence.

This presentation is divided into four key sections: First, we'll examine our financial foundation - looking at our historical performance and current health. Second, we'll introduce our strategic initiative - the launch of 20mm eco-ply and our factory relocation. Third, we'll present the investment case with detailed projections. And finally, we'll discuss our implementation roadmap and risk management approach.

By the end of this presentation, you will have a clear understanding of where we are, where we're going, and why this investment opportunity is compelling.`,

    agenda: `Let me briefly outline what we'll cover today.

Section one is 'The Foundation' - this is our CFO-led analysis of the company's financial health over years one through four. We'll examine our income statement trends, balance sheet strength, and key financial ratios including profitability, liquidity, efficiency, and leverage metrics.

Section two is 'The Opportunity' - here we'll introduce our strategic initiative: launching a premium 20mm plywood product line and relocating our manufacturing facility from Kathmandu to the Hetauda Industrial Corridor.

Section three is 'The Investment Case' - we'll present our seven-year financial projections, compare scenarios with and without this initiative, and detail our funding strategy.

Section four is 'The Roadmap' - we'll walk through the implementation timeline and address key risks along with our mitigation strategies.

We'll conclude with our investment ask - what we need from you to make this vision a reality. Let's begin.`,

    executiveSummary: `Before we dive into the details, let me give you the executive summary - the key numbers that matter.

Over the past four years, our revenue has grown from 72 crores to 158 crores - that's a compound annual growth rate of 23 percent. This growth is not accidental; it reflects our market positioning and operational excellence.

Our net profit has improved dramatically - from just 13 lakhs in year one to over 9 crores in year four. This 61 percent year-over-year growth in profitability demonstrates our ability to scale efficiently.

Our Return on Equity currently stands at 18.8 percent, which is above our cost of capital. This means we are creating value for shareholders, not destroying it.

Our debt-to-equity ratio is a conservative 0.79 times - well below the industry benchmark of 1.0 times. This gives us significant capacity to take on additional debt for growth initiatives.

These four numbers tell a story: ABC Private Limited is a healthy, growing company with a strong balance sheet and proven ability to generate returns. Now let's examine these metrics in detail.`,

    companyOverview: `Let me provide some context about ABC Private Limited.

We operate in the plywood manufacturing industry, which is a critical supplier to Nepal's construction and furniture sectors. Our factory is currently located in the Kathmandu Valley, where we've been operating since 2009.

We currently manufacture two product lines: 9mm plywood at 18 kilograms per sheet, which accounts for about 45 percent of our production, and 15mm plywood at 25 kilograms per sheet, making up the remaining 55 percent.

Our current production capacity is approximately 1.25 million kilograms annually, and we employ around 150 people directly.

Looking at our key performance indicators for year four: revenue reached 158 crores, gross profit was 47 crores representing a 30 percent margin, our EBITDA stood at 19 crores giving us a 12 percent EBITDA margin, and net profit came in at 9 crores.

These are solid numbers, but as you'll see in section two, we have identified a significant opportunity to expand our capacity and product range - which brings us to our financial deep-dive.`,

    incomeStatement: `Let's examine our income statement trends over the four-year period.

Revenue has grown consistently - from 72 crores in year one to 158 crores in year four. That's more than doubling our topline in just four years. The 49 percent jump from year three to year four is particularly noteworthy and reflects increased market demand.

Our cost of goods sold has grown proportionally, maintaining our gross margin in the 28 to 30 percent range. This consistency tells you that we have good cost control and pricing power.

Gross profit in year four was 47 crores. After deducting administrative expenses of 28 crores, we arrive at an EBITDA of 19 crores.

Now, here's an important point about EBITDA - it stands for Earnings Before Interest, Taxes, Depreciation, and Amortization. Think of it as the cash profit our core operations generate before accounting for financing decisions and accounting adjustments.

After depreciation of 4.5 crores and interest expense of 2.6 crores, our profit before tax was 12 crores. Applying the 25 percent corporate tax rate gives us a net profit of 9 crores.

The key takeaway: we are a profitable company with consistent margins and growing absolute profits.`,

    balanceSheet: `Now let's look at our balance sheet - what we own and what we owe.

On the asset side, our fixed assets have remained relatively stable around 35 to 38 crores. These represent our factory, machinery, and equipment. You'll notice these haven't grown much - and that's actually the constraint we're addressing with our expansion initiative.

Working capital items - inventory and receivables - have grown in line with revenue. Inventory stands at 20 crores and receivables at 17 crores. Our cash position is a healthy 4 crores.

Total assets in year four are 109 crores, up from 62 crores in year one due to expanded working capital needs.

On the equity and liabilities side, our total equity has grown from 35 crores to 48 crores. This growth comes from retained earnings - we've reinvested our profits back into the business rather than distributing everything as dividends.

Long-term debt stands at 24 crores, while current liabilities including short-term borrowings and payables total 37 crores.

The balance sheet tells us we have a solid equity base, manageable debt levels, and room to take on additional financing for growth.`,

    profitabilityRatios: `Let's analyze our profitability using five key ratios.

First, Gross Profit Margin - this measures how much of each rupee of revenue we keep after paying for raw materials and direct production costs. Our gross margin has been steady between 28 and 30 percent, which is healthy for our industry where the benchmark is 25 to 35 percent.

Second, Operating Margin or EBIT margin - this shows profit after all operating expenses. We're at 9 to 10 percent, within the industry norm of 10 to 15 percent.

Third, Net Profit Margin - the bottom line percentage. We've improved from essentially zero in year one to 5.7 percent in year four. The benchmark is 5 to 10 percent, so we're solidly in range.

Fourth, Return on Assets or ROA - this tells us how efficiently we use our assets to generate profit. At 8.3 percent, we're above the 5 to 10 percent benchmark.

Fifth, Return on Equity or ROE - perhaps the most important metric for shareholders. It measures the return on your investment. We've improved from 0.4 percent to 18.8 percent. The benchmark is 15 to 20 percent, and we're right in that sweet spot.

These ratios confirm ABC is a well-run, profitable company delivering competitive returns.`,

    liquidityRatios: `Now let's look at liquidity and efficiency - can we pay our bills and are we using assets effectively?

Current Ratio measures our ability to pay short-term obligations. It's calculated as current assets divided by current liabilities. Our ratio of 2.2 times means for every rupee we owe in the short term, we have 2.2 rupees in current assets. The benchmark is above 1.5 times, so we're in excellent shape.

Quick Ratio is more conservative - it excludes inventory since inventory takes time to convert to cash. Our quick ratio of 1.5 times exceeds the 1.0 times benchmark, confirming strong immediate liquidity.

What does this mean? We have no liquidity concerns. We can comfortably meet all short-term obligations.`,

    efficiencyRatios: `For efficiency, Asset Turnover measures how many rupees of revenue we generate per rupee of assets. At 1.44 times, we're above the 1.0 times benchmark - our assets are working hard.

Fixed Asset Turnover at 4.2 times shows we're getting strong utilization from our factory and equipment. The benchmark is 2.0 times, so we're generating over twice the expected revenue from our fixed assets.

Actually, this high fixed asset turnover hints at a capacity constraint - we may be approaching maximum utilization, which supports our expansion rationale.`,

    leverageRatios: `Leverage ratios tell us about our financial risk - how much debt we carry relative to equity and our ability to service that debt.

Debt-to-Equity Ratio is total debt divided by total equity. Our ratio of 0.79 times means for every rupee of equity, we have 79 paisa of debt. The industry benchmark is below 1.0 times, so we're conservatively financed with more equity than debt.

This is important because it means we have debt capacity available. We can take on additional borrowing for growth without over-leveraging the company.

Debt-to-Assets Ratio at 27 percent shows that only about a quarter of our assets are financed by debt. The benchmark is below 50 percent, so again, we're in a conservative position.

Interest Coverage Ratio measures our ability to pay interest from operating profits. Our ratio of 4.6 times means we generate 4.6 rupees of EBIT for every rupee of interest expense. The benchmark is above 2.0 times, so we have a healthy safety margin.

In summary, our leverage position gives us financial flexibility. We're not over-borrowed, we can comfortably service our existing debt, and we have capacity to fund growth through additional borrowing.`,

    financialHealth: `Let me summarize our financial health assessment.

Our overall verdict: ABC Private Limited is in strong financial health with solid fundamentals and room for growth.

On profitability, we earn a green rating. Margins are competitive, returns exceed cost of capital, and profitability has improved consistently over four years.

On liquidity, another green. Both current and quick ratios exceed benchmarks. We have no concerns about meeting short-term obligations.

On efficiency, green again. High asset turnover indicates effective utilization of resources. In fact, our fixed asset utilization is so high it suggests capacity constraints.

On leverage, green. Conservative debt levels and strong interest coverage provide financial flexibility and capacity for growth financing.

The key takeaway from section one: ABC Private Limited has built a strong financial foundation over the past four years. We have proven our ability to grow revenue, maintain margins, and generate returns for shareholders.

This foundation gives us confidence to pursue the growth opportunity we'll present in section two. Our balance sheet strength and debt capacity position us perfectly to execute on this initiative.`,

    initiative: `Now we move to section two - The Opportunity. This is where we present our strategic initiative for the next growth phase.

Our initiative has two components: First, launching a new premium product - 20mm eco-ply. Second, relocating our manufacturing facility from Kathmandu to the Hetauda Industrial Corridor.

Let me explain why 20mm plywood matters. Currently, we produce 9mm and 15mm variants. The 20mm product at 35 kilograms per sheet is a premium, high-demand product used in commercial construction, heavy-duty furniture, and infrastructure projects.

The 20mm segment is currently underserved in Nepal - most supply comes from imports. We see an opportunity to capture this market with locally manufactured, high-quality product.

The Hetauda relocation addresses a fundamental constraint - our current Kathmandu facility cannot expand further. Land is scarce and expensive. Hetauda offers larger plots at lower costs, proximity to the India border for raw material supply, and government incentives for industrial development.

The total investment required is 35 crores - 10 crores for land acquisition and 25 crores for new machinery and equipment. This investment will double our production capacity from 1.25 million to 2.5 million kilograms annually.`,

    marketOpportunity: `Let's examine the market opportunity in detail.

Nepal's construction industry is valued at approximately 450 billion rupees and growing at 8 to 10 percent annually. Key growth drivers include post-earthquake reconstruction, which is still ongoing, rapid urbanization especially in the Kathmandu Valley and Terai region, and government infrastructure spending on roads, bridges, and public buildings.

Within this, the plywood market represents a 25 to 30 billion rupee segment. Premium plywood, including 20mm products, commands 35 percent higher margins than standard plywood.

Here's the critical insight: approximately 40 percent of 20mm plywood demand in Nepal is currently met by imports from India and Malaysia. These imports face challenges - inconsistent quality, high logistics costs, and supply chain delays.

Our opportunity is to capture this import replacement market with locally manufactured product that offers consistent quality, faster delivery, and competitive pricing.

We've already received preliminary interest from major distributors and construction contractors. Our eco-friendly production process - using sustainable wood sources and low-emission manufacturing - also positions us favorably as environmental regulations tighten.`,

    investmentReq: `Let me break down exactly what we need and how the money will be used.

Total investment requirement: 35 crores.

Land acquisition in Hetauda Industrial Corridor: 10 crores. This purchases a 5-acre plot with room for future expansion. Hetauda land costs are approximately 30 percent lower than comparable industrial land in Kathmandu.

Machinery and equipment: 25 crores. This includes new production lines specifically designed for 20mm plywood, upgraded drying kilns, modern pressing equipment, and quality control systems.

The capacity impact is significant - we go from 1.25 million kilograms annual capacity to 2.5 million kilograms. That's a 100 percent increase in production capability.

In terms of product mix post-expansion: 9mm plywood will be 40 percent of production, 15mm will be 30 percent, and the new 20mm product will be 30 percent. This mix is optimized based on market demand analysis and margin considerations.

The projected production in year four with this investment is 76,250 units, growing to over 92,000 units by year seven. Each unit of 20mm plywood generates higher margins than our existing products.`,

    rationale: `You might ask - why this product? Why this location? Why now? Let me address each question.

Why 20mm plywood? First, it's a premium product with 35 percent higher margins than standard plywood. Second, there's proven demand - 40 percent of current consumption is imported, meaning customers already want this product but have limited local options. Third, it leverages our existing expertise and distribution network.

Why Hetauda? First, it's 76 kilometers from Kathmandu with excellent road connectivity. Second, land and labor costs are 30 percent lower than the Kathmandu Valley. Third, it's closer to the India border, reducing raw material transport costs. Fourth, Hetauda is a designated industrial corridor with government incentives including tax benefits and simplified permitting.

Why now? First, our financial foundation is strong - we have the balance sheet to support this investment. Second, the market timing is right - construction activity is accelerating post-pandemic. Third, competitors have not yet moved into premium 20mm production at scale, giving us first-mover advantage. Fourth, we've identified the land and equipment suppliers, so execution risk is manageable.

The strategic rationale is clear: right product, right location, right time.`,

    trajectory: `Now we enter section three - The Investment Case. Let me show you our seven-year financial trajectory.

This chart shows our full journey from year one through year seven - three years of historical data, year four as the current and investment year, and three years of projections.

Revenue grows from 72 crores in year one to 205 crores in year seven. That's a compound annual growth rate of approximately 19 percent over the seven-year period.

Net profit follows a similar trajectory - from 13 lakhs in year one to nearly 19 crores in year seven. The profit growth is actually faster than revenue growth, indicating improving margins as we scale.

You'll notice the significant jump in year four - that's when the new capacity comes online and the 20mm product launches. Revenue jumps 49 percent from year three to year four.

Looking at years five through seven, we project more moderate but sustainable growth of 10 to 12 percent annually as we optimize the new facility and expand market share.

The key point: this investment accelerates our growth trajectory. Without it, we would be capacity-constrained and unable to capitalize on market demand.`,

    comparison: `This comparison slide illustrates why the investment is essential.

The blue bars show our projected performance with the initiative. The gray bars show what happens if we don't invest - essentially a continuation of our current trajectory with limited capacity.

Without the initiative, we hit a ceiling. Our Kathmandu facility cannot produce more than about 60,000 units annually. Revenue would plateau around 120 crores, net profit would stagnate at 7 to 8 crores, and ROE would decline as shareholders see diminishing returns.

With the initiative, we break through that ceiling. Capacity doubles, revenue grows to 205 crores, net profit reaches 19 crores, and ROE improves to nearly 24 percent by year seven.

The difference in year seven alone: 85 crores additional revenue and 11 crores additional profit.

Think of it this way - the 35 crore investment generates an additional 11 crores of annual profit by year seven. That's a 31 percent return on the investment, not including the value created from higher equity and growth potential.

The choice is clear: invest and grow, or stagnate and lose market opportunity to competitors.`,

    funding: `Let me explain how we plan to fund this 35 crore investment.

Our funding strategy uses a mix of debt and equity that maintains our conservative financial profile while meeting investment needs.

Long-term debt will provide 27 crores, representing 77 percent of the funding. This will be a 7-year term loan from our existing banking partners at an expected interest rate of 10 to 11 percent.

Working capital loan of 8 crores, representing 23 percent, will fund the increased inventory and receivables needed for higher production volumes.

Why mostly debt? Because our current debt-to-equity ratio gives us capacity to borrow without over-leveraging. After this financing, our debt-to-equity ratio will temporarily increase to around 1.2 times but will decline to 0.64 times by year seven as we pay down debt and grow equity.

For existing shareholders, this means minimal dilution. For debt providers, the strong cash flows from operations provide comfortable coverage of interest and principal payments.

Looking at shareholder returns: we project EPS growing from 1.8 rupees in year three to 4.7 rupees in year seven. Dividend per share increases from 9 rupees to 28 rupees over the same period.`,

    timeline: `Section four covers our execution roadmap. Let me walk you through the implementation timeline.

We've divided the execution into four phases over 18 months.

Phase one, months one through six, focuses on land acquisition and site preparation in Hetauda. This includes completing the land purchase, obtaining necessary permits, and preparing the site for construction.

Phase two, months four through twelve, covers facility construction and equipment installation. There's some overlap with phase one - we begin construction while completing site preparation. Equipment is ordered in month four to allow for delivery lead times.

Phase three, months ten through fourteen, is equipment commissioning and testing. We install the machinery, run test production, and calibrate quality control systems.

Phase four, months twelve through eighteen, is the production ramp-up. We begin commercial production in month twelve and reach full capacity by month eighteen.

Key milestone dates: Land acquisition complete by month three, construction complete by month ten, first commercial production in month twelve, and full capacity in month eighteen.

This is an aggressive but achievable timeline. We've built in buffer time and have contingency plans for potential delays.`,

    risk: `Every investment carries risks. Let me be transparent about the key risks and our mitigation strategies.

Risk one: Market demand may be lower than projected. Our mitigation includes pre-launch discussions with major distributors, conservative demand assumptions in our projections, and ability to adjust product mix if 20mm demand underperforms.

Risk two: Factory relocation disrupts existing operations. Our mitigation is a phased approach - we maintain Kathmandu operations during the transition and run parallel production until Hetauda is fully operational.

Risk three: Construction cost overruns or delays. Our mitigation includes fixed-price contracts with experienced contractors, contingency budget of 10 percent built into estimates, and regular progress monitoring.

Risk four: Increased debt impacts financial flexibility. Our mitigation is our strong starting position - we can absorb higher debt levels while maintaining acceptable ratios. Cash flow projections show comfortable debt service coverage.

Risk five: Raw material supply challenges in new location. Our mitigation includes established relationships with multiple suppliers, Hetauda's proximity to India border for alternative sourcing, and maintaining buffer inventory levels.

We believe these risks are manageable and have developed specific action plans for each scenario.`,

    investmentAsk: `We've reached the conclusion - our investment ask.

For our board of directors: We seek approval for the 35 crore Hetauda expansion and 20mm plywood product launch. This includes authorization to proceed with land acquisition, enter into contracts for equipment purchase, and secure the required debt financing.

The expected returns justify this investment: 49 percent revenue growth in year four, ROE improving from 18.8 percent to 23.7 percent by year seven, and payback period of approximately three years.

For potential external investors: We are open to discussing equity investment as an alternative or supplement to debt financing. We would offer a 15 percent equity stake for a 7.5 crore investment.

What does an investor get? A stake in a growing manufacturing company with proven management, strong financials, and a clear growth strategy. Projected returns include dividend yield of 4 to 5 percent annually plus capital appreciation as the company grows.

The investment thesis is straightforward: ABC Private Limited has demonstrated it can execute. This initiative represents a logical next step to capture market opportunity with managed risk.`,

    conclusion: `Thank you for your attention. Let me leave you with the key messages.

ABC Private Limited has built a strong financial foundation - proven by four years of revenue growth, improving profitability, and solid financial ratios.

We have identified a compelling growth opportunity - the 20mm eco-ply market and Hetauda expansion represent a logical and achievable next step.

The investment case is strong - 35 crores of investment generating expected returns well above cost of capital, with manageable risk profile.

We have a clear execution plan - detailed timeline, experienced team, and mitigation strategies for identified risks.

The ask is clear - board approval and/or investor partnership to execute on this opportunity.

I am now happy to take your questions. Whether you want to dive deeper into the financials, discuss the market opportunity, or explore the execution plan, I'm here to address your concerns.

Thank you once again for your time and consideration.`
};

// ============================================================================
// COMPREHENSIVE RATIO ANALYSIS DATA (From Excel: Ratio Analysis (2))
// ============================================================================
// Year Mapping: Y1=2020/21, Y2=2021/22, Y3=2022/23, Y4=2023/24 (PRESENT),
//               Y5=2024/25, Y6=2025/26, Y7=2026/27 (FUTURE)
// ============================================================================

const RATIO_ANALYSIS = {
    // Profitability Ratios Based on Sales
    profitability: {
        grossProfitMargin: [0.28197, 0.283192, 0.283147, 0.282925, 0.28327, 0.283276, 0.28328],
        netProfitMargin: [0.001784, 0.042756, 0.056114, 0.063393, 0.074091, 0.088805, 0.095582],
        operatingProfitRatio: [0.033767, 0.07876, 0.089046, 0.112399, 0.121174, 0.134854, 0.138529]
    },

    // Return on Assets and Investments
    returns: {
        returnOnShareholdersFund: [0.003665, 0.098909, 0.14147, 0.204452, 0.222773, 0.247427, 0.249106],
        returnOnCapitalEmployed: [0.069379, 0.1822, 0.224495, 0.362506, 0.364341, 0.375727, 0.361035],
        returnOnAssets: [0.002052, 0.060201, 0.093945, 0.090614, 0.115892, 0.148715, 0.171345]
    },

    // Analysis from Owner's Point of View
    ownerAnalysis: {
        eps: [0.515004, 10.665712, 16.932014, 28.557164, 36.864815, 48.082771, 56.094538],
        dps: [0, 3.199714, 5.079604, 8.567149, 11.059444, 19.233109, 25.242542],
        dividendPayoutRatio: [0, 30.0, 30.0, 30.0, 30.0, 40.0, 45.0], // Percentage values
        bvs: [100.36786, 107.833858, 119.686268, 139.676283, 165.481653, 194.331316, 225.183312]
    },

    // Market/Valuation/Investor's Ratios
    marketValuation: {
        peRatio: [389.775136, 20.220658, 14.137275, 9.782224, 8.977756, 8.083199, 8.028707],
        dividendYield: [0, 0.01594, 0.025305, 0.042679, 0.055095, 0.095813, 0.12575],
        mvBvRatio: [0, 0.996335, 0.927353, 0.835518, 0.715941, 0.604297, 0.514585],
        mps: [200.73572, 215.667717, 239.372537, 279.352566, 330.963307, 388.662633, 450.366624]
    },

    // Activity/Efficiency/Performance/Turnover Ratios
    activity: {
        totalAssetsTurnover: [1.150239, 1.408012, 1.674174, 1.42941, 1.564192, 1.674619, 1.792653],
        fixedAssetsTurnover: [2.116325, 2.829152, 3.780868, 2.752142, 3.33755, 3.985632, 4.738382],
        inventoryTurnover: [23.333333, 26.021285, 26.44643, 28.80443, 25.302572, 25.252875, 25.209199],
        rawMaterialTurnover: [18.25, 19.627968, 19.97541, 21.902439, 19.040614, 19.0, 18.964307],
        receivableTurnover: [4.294118, 5.20433, 5.708898, 6.245327, 5.47323, 5.434494, 5.424254],
        payableTurnover: [24.333333, 25.63167, 22.55748, 21.995796, 18.933896, 19.017085, 18.981674]
    },

    // Liquidity Ratios / Short Term Solvency
    liquidity: {
        currentRatio: [4.072211, 3.681817, 3.32842, 2.230456, 2.448413, 2.626348, 2.798847],
        quickRatio: [3.398615, 3.02894, 2.694892, 1.80735, 1.99353, 2.147739, 2.289675]
    },

    // Leverage Ratios / Long Term Solvency
    leverage: {
        debtToEquity: [0.460304, 0.409534, 0.342554, 0.724701, 0.673172, 0.601182, 0.492469],
        debtToTotalAssets: [0.328078, 0.254919, 0.16853, 0.341317, 0.262761, 0.178177, 0.090044],
        interestCoverage: [1.075774, 3.620726, 6.258889, 4.032203, 5.412862, 8.199287, 12.495287]
    }
};

// Ratio Benchmarks for visual indicators (Extended)
const RATIO_ANALYSIS_BENCHMARKS = {
    grossProfitMargin: { min: 0.25, max: 0.35, label: "25-35%", status: "good" },
    netProfitMargin: { min: 0.05, max: 0.10, label: "5-10%", status: "improving" },
    operatingProfitRatio: { min: 0.10, max: 0.15, label: "10-15%", status: "good" },
    returnOnShareholdersFund: { min: 0.15, max: 0.25, label: "15-25%", status: "excellent" },
    returnOnCapitalEmployed: { min: 0.15, max: 0.25, label: ">15%", status: "excellent" },
    returnOnAssets: { min: 0.05, max: 0.10, label: "5-10%", status: "good" },
    currentRatio: { min: 1.5, label: ">1.5x", status: "good" },
    quickRatio: { min: 1.0, label: ">1.0x", status: "good" },
    debtToEquity: { max: 1.0, label: "<1.0x", status: "caution" },
    interestCoverage: { min: 2.0, label: ">2.0x", status: "good" },
    assetTurnover: { min: 1.0, label: ">1.0x", status: "good" }
};

// ============================================================================
// SPEAKER NOTES FOR RATIO ANALYSIS SECTION (1 Chart Per Slide - Detailed)
// ============================================================================
const RATIO_SPEAKER_NOTES = {
    // Slide 10: Introduction
    ratioIntro: `Welcome to the comprehensive ratio analysis section. Over the next 14 slides, we will deep-dive into the financial ratios that tell the complete story of ABC Private Limited's financial health and trajectory.

Before we begin, let me set the context for how to interpret these numbers. Year 4 represents our PRESENT year - the current fiscal year 2023/24. Years 1 through 3 represent our PAST - the historical performance that we have already achieved. And Years 5 through 7 represent the FUTURE - our projections following the strategic expansion initiative.

We will analyze seven categories of ratios: First, profitability margins that show how efficiently we convert revenue to profit. Second, return metrics that measure how well we use shareholder capital. Third, owner's value analysis covering EPS, dividends, and book value. Fourth, market valuation metrics for investors. Fifth, efficiency ratios that measure how well we use our assets. Sixth, liquidity ratios for short-term financial health. And seventh, leverage ratios for long-term solvency.

Each chart you'll see focuses on ONE key insight, making the analysis clear and actionable. Together, these 25+ ratios paint a complete picture of a well-managed, growing company with strong fundamentals.

Let's begin with profitability - the foundation of any successful business.`,

    // Slide 11: Gross Profit Margin
    grossProfitMargin: `This chart shows our Gross Profit Margin over seven years. Gross Profit Margin is calculated as Revenue minus Cost of Goods Sold, divided by Revenue. It tells us how much of each rupee we keep after paying for raw materials and direct production costs.

Look at this remarkably flat line - our gross margin has remained stable at approximately 28.3% throughout the entire seven-year period. Whether we're in Year 1 producing 72 crores of revenue, or Year 7 producing 205 crores, our gross margin stays consistent.

Why does this matter? This stability demonstrates three critical strengths:

First, PRICING POWER. Despite growing our production volume significantly, we haven't had to discount our prices to gain market share. Customers value our product quality.

Second, COST CONTROL. Our procurement team has maintained consistent raw material costs even as we scaled. We haven't experienced cost inflation that erodes margins.

Third, OPERATIONAL EFFICIENCY. Our production process is well-optimized. We're not seeing waste or inefficiency creep in as we grow.

The industry benchmark for gross margins in plywood manufacturing is 25 to 35 percent. At 28.3%, we're solidly in the healthy range - not so low that we're underpricing, not so high that we're vulnerable to competition.

For investors, this stable gross margin provides confidence. It means our future revenue projections will reliably translate to gross profit. There's no margin erosion risk in our model.`,

    // Slide 12: Operating & Net Profit Margins
    operatingNetMargin: `This chart shows two profitability ratios - Operating Profit Margin and Net Profit Margin - and their dramatic improvement over seven years.

Operating Profit Margin, shown in blue, measures profit after all operating expenses including administration, selling costs, and depreciation. Net Profit Margin, shown in green, is the bottom line - profit after interest and taxes.

Look at the transformation: Operating margin has grown from 3.4% in Year 1 to 13.9% in Year 7 - a four-fold improvement. Net margin has grown from 0.18% (essentially break-even) to 9.6% by Year 7 - a 53-fold improvement.

What's driving this improvement? The answer is OPERATIONAL LEVERAGE. As our revenue scales, our fixed costs - factory overhead, administrative staff, management - are spread over a larger revenue base. Each additional rupee of revenue drops more to the bottom line.

Notice the acceleration after Year 4. This is where our expansion initiative kicks in. The new Hetauda facility brings lower operating costs - 30% cheaper than our Kathmandu operations - while the premium 20mm product line commands higher margins.

The industry benchmark for net margin is 5 to 10 percent. We've moved from below benchmark in Years 1-2 to solidly within benchmark from Year 3 onwards, and projecting toward the upper end by Year 7.

This margin expansion story is the heart of our investment thesis. We're not just growing revenue - we're growing MORE PROFITABLE revenue.`,

    // Slide 13: Return on Equity (ROE)
    returnOnEquity: `This chart shows Return on Shareholders Fund, also known as Return on Equity or ROE. This is perhaps THE most important ratio for shareholders because it measures the return generated on your invested capital.

ROE is calculated as Net Profit divided by Total Shareholders' Equity. It tells us: for every rupee of equity capital in the business, how much profit are we generating?

The dashed red line at 15% represents the typical cost of equity - the minimum return shareholders expect to compensate for the risk of equity investment. Any ROE above this line means we're CREATING shareholder value; below means we're DESTROYING value.

In Year 1, our ROE was just 0.37% - essentially zero return. This was our startup phase with minimal profitability. But look at the trajectory: Year 2 jumps to 9.9%, Year 3 to 14.1%, and Year 4 (Present) reaches 20.4%.

By Year 7, we project ROE of 24.9% - nearly 25% return on equity. This is EXCEPTIONAL. It means for every 100 rupees of equity capital, we generate almost 25 rupees of annual profit.

The improvement from Year 1 to Year 7 represents a 68-fold increase in ROE. This is driven by both higher profit margins and efficient use of equity capital.

For investors, this sustained ROE above cost of equity confirms that ABC Private Limited is a genuine value-creating business. Your capital is working hard and generating returns well above what you could earn in alternative investments.`,

    // Slide 14: Return on Capital Employed (ROCE)
    returnOnCapitalEmployed: `This chart shows Return on Capital Employed, or ROCE. While ROE looks at returns on shareholder equity alone, ROCE measures returns on ALL long-term capital - both equity AND debt.

ROCE is calculated as EBIT (Earnings Before Interest and Tax) divided by Capital Employed (Total Assets minus Current Liabilities). It tells us how efficiently we're using all the capital invested in the business.

The dashed line at 15% represents the weighted average cost of capital - the blended cost of both debt and equity. Any ROCE above this line means the company is creating economic value.

Look at our ROCE trajectory: Starting at 6.9% in Year 1, jumping to 18.2% in Year 2, then accelerating dramatically. By Year 4 (Present), we achieve 36.3% ROCE, and we maintain levels above 35% through Year 7.

This is REMARKABLE performance. A ROCE of 36% means for every 100 rupees of capital employed, we generate 36 rupees of operating profit. This is more than double our cost of capital.

Notice Year 4 shows the highest ROCE at 36.3%, even though this is our expansion year with significant new capital investment. Why? Because the new capacity comes with higher margins and we've optimized our capital structure.

What does this mean for investors and lenders? It means ABC Private Limited uses capital exceptionally well. Whether you're providing debt or equity, your capital is generating returns well above its cost. This is the hallmark of a well-managed, value-creating enterprise.`,

    // Slide 15: Earnings Per Share (EPS)
    earningsPerShare: `This chart shows Earnings Per Share, or EPS - the portion of company profit allocated to each outstanding share. EPS is calculated as Net Profit divided by Total Number of Shares.

EPS is the most direct measure of what each share of the company has EARNED. It's the foundation for valuation metrics like P/E ratio and determines our capacity to pay dividends.

Look at this growth curve: EPS has grown from Rs. 0.52 in Year 1 to Rs. 56.09 in Year 7. That's a 108-fold increase - your earnings per share have multiplied over 100 times in seven years.

Let me break down this growth: Year 1 to Year 2 saw EPS jump from 0.52 to 10.67 - a 20x increase as we moved from break-even to profitability. From Year 2 onwards, we see consistent growth of 50-70% year over year.

The steepening curve after Year 4 reflects our expansion impact. The new capacity and premium product line drive accelerating EPS growth. We project EPS to grow from Rs. 28.56 in Year 4 to Rs. 56.09 in Year 7 - nearly doubling in three years.

For shareholders, EPS growth is the ultimate scorecard. It represents real earnings that can be distributed as dividends or reinvested for future growth. Our EPS trajectory demonstrates that ABC Private Limited is not just growing - it's compounding value at an exceptional rate.

The 108-fold EPS growth over seven years translates to a compound annual growth rate of approximately 95%. This is extraordinary performance that reflects both operational excellence and strategic growth execution.`,

    // Slide 16: Dividend Analysis
    dividendAnalysis: `This chart shows our Dividend Per Share (DPS) distribution over seven years. Dividends represent the portion of profits returned directly to shareholders as cash income.

DPS is calculated as Total Dividends Paid divided by Number of Shares. It tells shareholders exactly how much cash income they receive per share owned.

Our dividend story begins in Year 2. In Year 1, we paid zero dividends as we reinvested all profits to fund growth. This is typical for early-stage companies.

From Year 2, we've maintained a consistent dividend policy. DPS was Rs. 3.20 in Year 2, growing steadily to Rs. 8.57 in Year 4 (Present), and projected to reach Rs. 25.24 by Year 7.

Our dividend payout ratio - the percentage of earnings paid as dividends - tells an important story. From Year 2 to Year 4, we maintained a 30% payout ratio. This means we retained 70% for growth while still rewarding shareholders.

From Year 5 onwards, as our growth phase matures and cash generation strengthens, we increase the payout to 40-45%. This shift reflects our transition from high-growth to stable, dividend-paying company.

For income-focused investors, our dividend trajectory is attractive. The dividend has grown 8-fold from Year 2 to Year 7. By Year 7, the dividend yield based on book value exceeds 12%.

The message is clear: ABC Private Limited balances growth reinvestment with shareholder returns. As we mature, shareholders benefit from both capital appreciation through EPS growth AND income through increasing dividends.`,

    // Slide 17: Book Value Per Share
    bookValuePerShare: `This chart shows Book Value Per Share (BVS) - a fundamental measure of intrinsic company value. BVS is calculated as Total Shareholders' Equity divided by Number of Shares.

Book Value represents what shareholders would theoretically receive if the company liquidated all assets and paid all liabilities. More practically, it's the accumulated value built up in the company over time through retained earnings.

Our Book Value has grown consistently: Rs. 100.37 in Year 1 to Rs. 225.18 in Year 7. This represents a 124% increase - more than doubling the book value per share.

Where does this growth come from? It's retained earnings - the portion of profits we don't distribute as dividends. Each year, profitable operations add to our equity base, increasing book value.

Notice the acceleration from Year 4 onwards. As our EPS grows faster post-expansion, and even with increasing dividends, retained earnings grow faster. Book value increases by Rs. 25-30 per year in the later years.

For investors, growing book value is important for two reasons:

First, it provides a VALUE FLOOR. Even if market sentiment turns negative, book value represents real assets backing each share.

Second, it compounds WEALTH. The Rs. 125 increase in book value from Year 1 to Year 7 represents real wealth creation - assets accumulated in the business that belong to shareholders.

Combined with dividend income, the total return to shareholders is compelling: annual dividends PLUS capital appreciation through book value growth.`,

    // Slide 18: P/E Ratio Analysis
    peRatioAnalysis: `This chart shows the Price-to-Earnings Ratio, or P/E Ratio - the most common valuation metric used by investors. P/E tells us how much investors are paying for each rupee of earnings.

An important note: This chart starts from Year 2, not Year 1. In Year 1, our P/E ratio was 389x - a mathematically correct but MEANINGLESS figure. When earnings are near-zero (Rs. 0.52 EPS), dividing any market price by near-zero produces an astronomical number. This is why analysts exclude such outliers.

From Year 2 onwards, as real profitability established, our P/E normalizes: 20.2x in Year 2, declining to 14.1x, then 9.8x, and stabilizing around 8x by Year 7.

A declining P/E ratio while the company grows might seem counterintuitive. But remember: P/E equals Market Price divided by EPS. If EPS grows faster than market price, P/E declines.

Our projections assume market price at 2x Book Value - a conservative assumption. As our EPS grows rapidly, the P/E naturally declines to around 8x.

What does an 8x P/E mean for investors? It means you're paying just 8 rupees for every rupee of annual earnings. For a company growing EPS at 20%+ annually, this is ATTRACTIVE. Many comparable manufacturing companies trade at 12-15x earnings.

The message: ABC Private Limited offers a compelling value opportunity. You're buying a growing, profitable company at a reasonable valuation. The declining P/E reflects our rapid earnings growth, not deteriorating fundamentals.`,

    // Slide 19: Asset Turnover Ratios
    assetTurnoverRatios: `This chart shows two key efficiency ratios - Total Asset Turnover and Fixed Asset Turnover. These measure how effectively we convert our assets into revenue.

Total Asset Turnover, shown in blue, is Revenue divided by Total Assets. It tells us how many rupees of revenue we generate for each rupee of assets.

Fixed Asset Turnover, shown in green, is Revenue divided by Fixed Assets (factory, machinery, equipment). It specifically measures how well we utilize our production capacity.

Our Total Asset Turnover has improved from 1.15x in Year 1 to 1.79x by Year 7. This means each rupee of assets now generates Rs. 1.79 of revenue, compared to Rs. 1.15 in Year 1 - a 56% improvement.

Fixed Asset Turnover shows even more dramatic improvement: 2.12x to 4.74x - more than doubling. By Year 7, each rupee invested in fixed assets generates nearly Rs. 5 of revenue.

Notice the DIP in Year 4 - both ratios decline. Why? Year 4 is our expansion year. We've invested 35 crores in new land and machinery, but the revenue from this new capacity hasn't fully materialized yet. This temporary dip is EXPECTED and HEALTHY.

By Year 5-7, the ratios recover and exceed previous levels as the new capacity reaches full utilization. The Fixed Asset Turnover of 4.74x indicates we're extracting maximum productivity from our manufacturing assets.

For investors, improving asset turnover means more efficient capital utilization. We're generating more output from the same asset base - a sign of operational excellence and smart capital allocation.`,

    // Slide 20: Working Capital Turnover
    workingCapitalTurnover: `This chart shows Inventory Turnover and Receivable Turnover - two ratios that measure how efficiently we manage working capital.

Inventory Turnover, shown in blue, is Cost of Goods Sold divided by Average Inventory. It tells us how many times we sell and replace our entire inventory each year. Higher is generally better - it means we're not tying up capital in slow-moving stock.

Receivable Turnover, shown in green, is Revenue divided by Average Receivables. It measures how quickly we collect payments from customers.

Our Inventory Turnover is consistently strong at 25-28 times per year. This means we turn over our entire inventory roughly every two weeks. There's no inventory pile-up - what we produce, we sell.

Receivable Turnover runs at 4-6 times per year, translating to collection in about 60-70 days. While this may seem long, it's standard for B2B manufacturing with distributor relationships. Importantly, it's STABLE - we're not seeing collection periods stretch.

What do these ratios tell us about working capital management?

First, INVENTORY EFFICIENCY. We maintain minimal inventory relative to sales. This means less capital tied up in stock and lower risk of obsolescence.

Second, PREDICTABLE COLLECTIONS. Our receivable pattern is consistent. We can reliably forecast cash inflows.

Third, WORKING CAPITAL NEEDS. The difference between collection period (60-70 days) and payment period (15-19 days) creates a working capital requirement. We've factored this into our financing plan.

Strong turnover ratios indicate disciplined operations. We're not over-producing, and we're collecting from customers in line with industry norms.`,

    // Slide 21: Liquidity Ratios
    liquidityRatios: `This chart shows our two primary liquidity ratios - Current Ratio and Quick Ratio. These measure our ability to meet short-term financial obligations.

Current Ratio, shown in green, is Current Assets divided by Current Liabilities. It shows how many rupees of current assets we have for each rupee of current liabilities.

Quick Ratio, shown in blue, is the same calculation but EXCLUDES inventory from current assets. This is a more conservative measure since inventory takes time to convert to cash.

The dashed lines show industry benchmarks: 1.5x for Current Ratio and 1.0x for Quick Ratio. Any ratio above these lines indicates healthy liquidity.

Our Current Ratio ranges from 4.07x in Year 1 to 2.23x in Year 4, recovering to 2.80x by Year 7. Throughout the seven years, we remain WELL ABOVE the 1.5x benchmark.

Our Quick Ratio follows a similar pattern: 3.40x declining to 1.81x in Year 4, then recovering to 2.29x. Again, we remain above the 1.0x benchmark throughout.

The decline from Year 1 to Year 4 reflects two factors: First, as we grow, we carry more inventory and receivables, reducing the ratios. Second, Year 4's expansion involves additional short-term financing.

But here's the key point: even at our LOWEST point in Year 4, we have Rs. 2.23 in current assets for every rupee of current liabilities. This is a COMFORTABLE margin.

The message for investors and lenders: ABC Private Limited has NO LIQUIDITY CONCERNS. We can comfortably meet all short-term obligations with significant buffer. This financial stability supports our ability to pursue growth initiatives without liquidity stress.`,

    // Slide 22: Debt-to-Equity Ratio
    debtToEquity: `This chart shows our Debt-to-Equity Ratio - the primary measure of financial leverage. D/E Ratio is Total Debt divided by Total Shareholders' Equity. It tells us how much debt we use for each rupee of equity.

The dashed red line at 1.0x represents the standard benchmark. A D/E ratio above 1.0x means more debt than equity - generally considered higher risk. Below 1.0x means more equity than debt - a conservative capital structure.

Our D/E ratio trajectory tells the story of disciplined leverage: Starting at 0.46x in Year 1, declining to 0.34x in Year 3 as we paid down debt, then PEAKING at 0.72x in Year 4 due to our expansion financing.

From Year 5 onwards, we see clear DELEVERAGING: 0.67x to 0.60x to 0.49x by Year 7. This decline comes from two sources - debt repayment and growing equity through retained earnings.

Notice that even at our PEAK in Year 4, we remain below the 1.0x benchmark. Our strategic choice to take on debt for expansion stays within prudent limits.

By Year 7, our D/E of 0.49x means for every rupee of debt, we have two rupees of equity. This is a CONSERVATIVE capital structure that provides financial stability and future borrowing capacity.

For investors, this leverage profile is ideal: we're not afraid to use debt strategically for value-creating investments, but we maintain conservative ratios and demonstrate clear commitment to deleveraging. This balance of growth and prudence is the hallmark of disciplined financial management.`,

    // Slide 23: Interest Coverage Ratio
    interestCoverage: `This chart shows Interest Coverage Ratio - a critical measure of debt serviceability. Interest Coverage is calculated as EBIT (Earnings Before Interest and Tax) divided by Interest Expense.

This ratio answers a simple question: How many times can we pay our interest expense from operating profits? Higher coverage means more comfortable ability to service debt.

The dashed red line at 2.0x represents the minimum acceptable coverage. Anything below 2.0x indicates potential difficulty meeting interest obligations.

Our coverage story shows dramatic improvement: Starting at 1.08x in Year 1 - essentially just covering interest with no margin - we've grown to 4.03x in Year 4 and project 12.50x by Year 7.

An Interest Coverage of 12.5x means we generate Rs. 12.50 of operating profit for every rupee of interest expense. This provides SUBSTANTIAL headroom for debt service.

The Year 1 figure of 1.08x reflects our startup phase - high initial debt and low profitability. As we've grown, operating profits have expanded much faster than interest costs.

Even in Year 4, when we've added expansion debt, our coverage remains at 4.03x - double the minimum benchmark. This demonstrates that our debt is comfortably serviceable.

For lenders, this ratio provides confidence. We're not stretching to service our debt - we have ample margin. For shareholders, it means interest expense won't squeeze profitability.

The trajectory to 12.5x coverage by Year 7 gives us financial flexibility. We could take on additional strategic debt if needed, or we could use excess cash for dividends or growth investment.`,

    // Slide 24: Ratio Summary Dashboard
    ratioSummary: `This dashboard summarizes our financial health across all key dimensions, providing an at-a-glance assessment of ABC Private Limited's financial position.

PROFITABILITY receives a GREEN rating. Our gross margin is stable at 28.3% - within the industry benchmark of 25-35%. Net margin has improved from near-zero to 9.6% by Year 7. Return on Equity exceeds 24%, and ROCE exceeds 36% - both well above cost of capital. We are creating substantial shareholder value.

LIQUIDITY receives a GREEN rating. Current Ratio stays above 2.2x throughout - well above the 1.5x benchmark. Quick Ratio exceeds 1.8x - above the 1.0x benchmark. We have no concerns about meeting short-term obligations and maintain comfortable liquidity buffers.

EFFICIENCY receives a GREEN rating. Asset Turnover has improved 56% over seven years. Fixed Asset Turnover exceeds 4.7x, indicating excellent capacity utilization. Inventory turns every two weeks with no accumulation. Our operations are lean and efficient.

LEVERAGE receives a YELLOW rating - but intentionally so. Our D/E ratio peaks at 0.72x in Year 4 due to strategic expansion investment. This is still below the 1.0x benchmark. By Year 7, we deleverage to 0.49x. Interest Coverage improves to 12.5x. We've used debt strategically while maintaining prudent ratios.

OVERALL ASSESSMENT: ABC Private Limited earns an A-minus grade for financial health. The Year 4 expansion temporarily impacts some metrics, but the trajectory is positive across all dimensions.

The ratios support our investment thesis: This is a well-managed, profitable company with conservative financing, strong liquidity, and excellent growth prospects. The numbers tell a story of disciplined execution and strategic growth.`
};

// ============================================================================
// EXPORT FOR USE IN OTHER MODULES
// ============================================================================
// All constants are automatically available globally in browser

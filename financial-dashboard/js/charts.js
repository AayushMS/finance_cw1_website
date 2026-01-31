// ============================================================================
// ABC PRIVATE LIMITED - CHART CONFIGURATIONS
// ALL charts display data labels WITHOUT hover
// Updated for 7-year data (Rs. in Crores)
// ============================================================================

// Plugin registration moved to initializeCharts function

// Color configurations based on year status
const COLORS = {
    past: 'rgba(113, 128, 150, 0.8)',
    pastBorder: 'rgba(113, 128, 150, 1)',
    present: 'rgba(43, 108, 176, 0.8)',
    presentBorder: 'rgba(43, 108, 176, 1)',
    future: 'rgba(72, 187, 120, 0.7)',
    futureBorder: 'rgba(72, 187, 120, 1)',
    revenue: 'rgba(56, 161, 105, 0.8)',
    revenueBorder: 'rgba(56, 161, 105, 1)',
    profit: 'rgba(43, 108, 176, 0.8)',
    profitBorder: 'rgba(43, 108, 176, 1)',
    expense: 'rgba(229, 62, 62, 0.8)',
    expenseBorder: 'rgba(229, 62, 62, 1)',
    equity: 'rgba(56, 161, 105, 0.7)',
    debt: 'rgba(229, 62, 62, 0.7)'
};

// Get background colors array based on year status
function getYearColors(alpha = 0.8) {
    return YEAR_STATUS.map(status => {
        if (status === 'past') return `rgba(113, 128, 150, ${alpha})`;
        if (status === 'present') return `rgba(43, 108, 176, ${alpha})`;
        return `rgba(72, 187, 120, ${alpha})`; // future - green
    });
}

// Get border colors array based on year status
function getYearBorderColors() {
    return YEAR_STATUS.map(status => {
        if (status === 'past') return 'rgba(113, 128, 150, 1)';
        if (status === 'present') return 'rgba(43, 108, 176, 1)';
        return 'rgba(72, 187, 120, 1)'; // future - green
    });
}

// Common chart options with ALWAYS visible data labels
const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'top',
            labels: {
                usePointStyle: true,
                padding: 12,
                font: { size: 10 }
            }
        },
        tooltip: {
            enabled: true,
            backgroundColor: 'rgba(26, 54, 93, 0.95)',
            padding: 10,
            titleFont: { size: 11, weight: 'bold' },
            bodyFont: { size: 10 }
        },
        datalabels: {
            display: true, // ALWAYS show labels
            color: '#1a202c',
            font: { size: 9, weight: 'bold' },
            anchor: 'end',
            align: 'top',
            offset: 2
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: { font: { size: 9 } }
        },
        x: {
            grid: { display: false },
            ticks: { font: { size: 9 } }
        }
    }
};

// ============================================================================
// CHART CREATION FUNCTIONS - ALL WITH VISIBLE DATA LABELS
// ============================================================================

// 1. Revenue & Profit Chart (Overview Slide) - Shows BOTH revenue AND profit labels
function createRevenueProfitChart() {
    const ctx = document.getElementById('revenueProfitChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Revenue (Rs. Cr)',
                    data: INCOME_STATEMENT.revenue,
                    backgroundColor: getYearColors(0.7),
                    borderColor: getYearBorderColors(),
                    borderWidth: 2,
                    borderRadius: 4,
                    datalabels: {
                        display: true,
                        anchor: 'end',
                        align: 'top',
                        color: '#1a202c',
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(1)
                    }
                },
                {
                    label: 'Net Profit (Rs. Cr)',
                    data: INCOME_STATEMENT.netProfit,
                    type: 'line',
                    borderColor: COLORS.profitBorder,
                    backgroundColor: COLORS.profit,
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: COLORS.profitBorder,
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        anchor: 'end',
                        align: 'bottom',
                        offset: 6,
                        color: COLORS.profitBorder,
                        font: { size: 8, weight: 'bold' },
                        backgroundColor: 'rgba(255,255,255,0.8)',
                        borderRadius: 3,
                        padding: 2,
                        formatter: (value) => value.toFixed(1)
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    display: false // Using per-dataset config
                }
            }
        }
    });
}

// 2. Revenue Growth Chart (Income Statement Slide)
function createRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Revenue (Rs. Cr)',
                data: INCOME_STATEMENT.revenue,
                backgroundColor: getYearColors(0.7),
                borderColor: getYearBorderColors(),
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                legend: { display: false },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#1a202c',
                    font: { size: 9, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => value.toFixed(1)
                }
            }
        }
    });
}

// 3. Waterfall Chart (Year 4 Profit Breakdown)
function createWaterfallChart() {
    const ctx = document.getElementById('waterfallChart');
    if (!ctx) return;

    const y4 = 3; // Year 4 index (current year)
    const labels = ['Revenue', 'COGS', 'Gross Profit', 'Admin Exp', 'EBITDA', 'Dep & Int & Tax', 'Net Profit'];
    const values = [
        INCOME_STATEMENT.revenue[y4],
        -INCOME_STATEMENT.cogs[y4],
        INCOME_STATEMENT.grossProfit[y4],
        -INCOME_STATEMENT.adminExpenses[y4],
        INCOME_STATEMENT.ebitda[y4],
        -(INCOME_STATEMENT.depreciation[y4] + INCOME_STATEMENT.interest[y4] + INCOME_STATEMENT.tax[y4]),
        INCOME_STATEMENT.netProfit[y4]
    ];

    const backgroundColors = [
        COLORS.revenue, COLORS.expense, 'rgba(56, 161, 105, 0.6)',
        COLORS.expense, 'rgba(56, 161, 105, 0.6)', COLORS.expense, COLORS.present
    ];

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                data: values.map(Math.abs),
                backgroundColor: backgroundColors,
                borderColor: backgroundColors.map(c => c.replace('0.6', '1').replace('0.8', '1').replace('0.7', '1')),
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                legend: { display: false },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#1a202c',
                    font: { size: 9, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    formatter: (value, context) => {
                        const originalValue = values[context.dataIndex];
                        return (originalValue < 0 ? '-' : '') + value.toFixed(1);
                    }
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Rs. Crores', font: { size: 10 } }
                }
            }
        }
    });
}

// 4. Asset Pie Chart (Balance Sheet Slide) - Shows % AND values
function createAssetPieChart() {
    const ctx = document.getElementById('assetPieChart');
    if (!ctx) return;

    const y4 = 3;
    const data = [
        BALANCE_SHEET.fixedAssets[y4],
        BALANCE_SHEET.inventory[y4],
        BALANCE_SHEET.receivables[y4],
        BALANCE_SHEET.cash[y4] + (BALANCE_SHEET.advancesDeposits ? BALANCE_SHEET.advancesDeposits[y4] : 0)
    ];

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Fixed Assets', 'Inventory', 'Receivables', 'Cash & Others'],
            datasets: [{
                data: data,
                backgroundColor: [
                    'rgba(26, 54, 93, 0.85)',
                    'rgba(43, 108, 176, 0.85)',
                    'rgba(66, 153, 225, 0.85)',
                    'rgba(144, 205, 244, 0.85)'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { padding: 10, font: { size: 10 } }
                },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#fff',
                    font: { size: 10, weight: 'bold' },
                    formatter: (value, context) => {
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(0);
                        return percentage + '%\n(' + value.toFixed(1) + ')';
                    },
                    textAlign: 'center'
                }
            }
        }
    });
}

// 5. Capital Structure Chart (Balance Sheet Slide) - Shows BOTH equity and debt labels
function createCapitalStructureChart() {
    const ctx = document.getElementById('capitalStructureChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Equity',
                    data: BALANCE_SHEET.totalEquity,
                    backgroundColor: 'rgba(56, 161, 105, 0.7)',
                    borderColor: 'rgba(56, 161, 105, 1)',
                    borderWidth: 1,
                    datalabels: {
                        display: true,
                        anchor: 'center',
                        align: 'center',
                        color: '#fff',
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(0)
                    }
                },
                {
                    label: 'Debt',
                    data: BALANCE_SHEET.longTermDebt.map((v, i) => v + (BALANCE_SHEET.shortTermDebt ? BALANCE_SHEET.shortTermDebt[i] : 0)),
                    backgroundColor: 'rgba(229, 62, 62, 0.7)',
                    borderColor: 'rgba(229, 62, 62, 1)',
                    borderWidth: 1,
                    datalabels: {
                        display: true,
                        anchor: 'end',
                        align: 'top',
                        color: '#1a202c',
                        font: { size: 8, weight: 'bold' },
                        formatter: (value, context) => {
                            const equity = BALANCE_SHEET.totalEquity[context.dataIndex];
                            return 'T: ' + (value + equity).toFixed(0);
                        }
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            scales: {
                ...commonOptions.scales,
                x: { stacked: true, grid: { display: false } },
                y: { stacked: true, title: { display: true, text: 'Rs. Crores', font: { size: 10 } } }
            },
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    display: false // Using per-dataset config
                }
            }
        }
    });
}

// 6. Profitability Margin Chart - Shows ALL years, ALL metrics
function createMarginChart() {
    const ctx = document.getElementById('marginChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Gross Margin %',
                    data: RATIOS.profitability.grossMargin,
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.1)',
                    borderWidth: 2,
                    pointRadius: 4,
                    pointBackgroundColor: 'rgba(56, 161, 105, 1)',
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true, // ALL labels visible
                        color: 'rgba(56, 161, 105, 1)',
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                },
                {
                    label: 'Operating Margin %',
                    data: RATIOS.profitability.operatingMargin,
                    borderColor: 'rgba(43, 108, 176, 1)',
                    backgroundColor: 'rgba(43, 108, 176, 0.1)',
                    borderWidth: 2,
                    pointRadius: 4,
                    pointBackgroundColor: 'rgba(43, 108, 176, 1)',
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true, // ALL labels visible
                        color: 'rgba(43, 108, 176, 1)',
                        anchor: 'start',
                        align: 'bottom',
                        offset: 4,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                },
                {
                    label: 'Net Margin %',
                    data: RATIOS.profitability.netMargin,
                    borderColor: 'rgba(159, 122, 234, 1)',
                    backgroundColor: 'rgba(159, 122, 234, 0.1)',
                    borderWidth: 2,
                    pointRadius: 4,
                    pointBackgroundColor: 'rgba(159, 122, 234, 1)',
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true, // ALL labels visible
                        color: 'rgba(159, 122, 234, 1)',
                        anchor: 'end',
                        align: 'right',
                        offset: 4,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    display: false // Using per-dataset config
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Percentage (%)', font: { size: 10 } }
                }
            }
        }
    });
}

// 7. Return Metrics Chart (ROA, ROE, ROCE) - Shows ALL values
function createReturnChart() {
    const ctx = document.getElementById('returnChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'ROA %',
                    data: RATIOS.profitability.roa,
                    backgroundColor: 'rgba(66, 153, 225, 0.7)',
                    borderColor: 'rgba(66, 153, 225, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true, // ALL labels
                        color: 'rgba(66, 153, 225, 1)',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 7, weight: 'bold' },
                        formatter: (value) => value.toFixed(0) + '%'
                    }
                },
                {
                    label: 'ROE %',
                    data: RATIOS.profitability.roe,
                    backgroundColor: 'rgba(56, 161, 105, 0.7)',
                    borderColor: 'rgba(56, 161, 105, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true, // ALL labels
                        color: 'rgba(56, 161, 105, 1)',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 7, weight: 'bold' },
                        formatter: (value) => value.toFixed(0) + '%'
                    }
                },
                {
                    label: 'ROCE %',
                    data: RATIOS.profitability.roce,
                    backgroundColor: 'rgba(159, 122, 234, 0.7)',
                    borderColor: 'rgba(159, 122, 234, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true, // ALL labels
                        color: 'rgba(159, 122, 234, 1)',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 7, weight: 'bold' },
                        formatter: (value) => value.toFixed(0) + '%'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    display: false // Using per-dataset config
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Percentage (%)', font: { size: 10 } }
                }
            }
        }
    });
}

// 8. Liquidity Chart - Shows ALL values
function createLiquidityChart() {
    const ctx = document.getElementById('liquidityChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Current Ratio',
                    data: RATIOS.liquidity.currentRatio,
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.2)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointBackgroundColor: 'rgba(56, 161, 105, 1)',
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true, // ALL labels visible
                        color: 'rgba(56, 161, 105, 1)',
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        font: { size: 9, weight: 'bold' },
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'Quick Ratio',
                    data: RATIOS.liquidity.quickRatio,
                    borderColor: 'rgba(43, 108, 176, 1)',
                    backgroundColor: 'rgba(43, 108, 176, 0.2)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointBackgroundColor: 'rgba(43, 108, 176, 1)',
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true, // ALL labels visible
                        color: 'rgba(43, 108, 176, 1)',
                        anchor: 'start',
                        align: 'bottom',
                        offset: 4,
                        font: { size: 9, weight: 'bold' },
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    display: false // Using per-dataset config
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Ratio (times)', font: { size: 10 } },
                    suggestedMin: 0,
                    suggestedMax: 4
                }
            }
        }
    });
}

// 9. Efficiency Chart - Shows ALL values
function createEfficiencyChart() {
    const ctx = document.getElementById('efficiencyChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Asset Turnover',
                    data: RATIOS.efficiency.assetTurnover,
                    backgroundColor: getYearColors(0.6),
                    borderColor: getYearBorderColors(),
                    borderWidth: 2,
                    borderRadius: 4,
                    datalabels: {
                        display: true, // ALL labels visible
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'Fixed Asset Turnover',
                    data: RATIOS.efficiency.fixedAssetTurnover,
                    type: 'line',
                    borderColor: 'rgba(159, 122, 234, 1)',
                    backgroundColor: 'rgba(159, 122, 234, 0.2)',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: 'rgba(159, 122, 234, 1)',
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true, // ALL labels visible
                        color: 'rgba(159, 122, 234, 1)',
                        anchor: 'start',
                        align: 'bottom',
                        offset: 6,
                        font: { size: 8, weight: 'bold' },
                        backgroundColor: 'rgba(255,255,255,0.8)',
                        borderRadius: 3,
                        padding: 2,
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    display: false // Using per-dataset config
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Turnover (times)', font: { size: 10 } }
                }
            }
        }
    });
}

// 10. Leverage Chart (D/E Ratio) - Shows ALL values
function createLeverageChart() {
    const ctx = document.getElementById('leverageChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Debt/Equity Ratio',
                data: RATIOS.leverage.debtToEquity,
                backgroundColor: getYearColors(0.7),
                borderColor: getYearBorderColors(),
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                legend: { display: false },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => value.toFixed(2) + 'x'
                },
                // Add benchmark line annotation
                annotation: {
                    annotations: {
                        benchmark: {
                            type: 'line',
                            yMin: 1.0,
                            yMax: 1.0,
                            borderColor: 'rgba(229, 62, 62, 0.7)',
                            borderWidth: 2,
                            borderDash: [5, 5],
                            label: {
                                display: true,
                                content: 'Benchmark: 1.0x',
                                position: 'end'
                            }
                        }
                    }
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'D/E Ratio', font: { size: 10 } },
                    suggestedMax: 1.5
                }
            }
        }
    });
}

// 11. Interest Coverage Chart - Shows ALL values
function createCoverageChart() {
    const ctx = document.getElementById('coverageChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Interest Coverage',
                data: RATIOS.leverage.interestCoverage,
                borderColor: 'rgba(56, 161, 105, 1)',
                backgroundColor: 'rgba(56, 161, 105, 0.3)',
                borderWidth: 3,
                pointRadius: 6,
                pointBackgroundColor: getYearBorderColors(),
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                legend: { display: false },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 4,
                    formatter: (value) => value.toFixed(2) + 'x'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Coverage (times)', font: { size: 10 } },
                    suggestedMin: 0
                }
            }
        }
    });
}

// 12. 7-Year Trajectory Chart - Shows ALL values for revenue and profit
function createFutureChart() {
    const ctx = document.getElementById('futureChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Revenue (Rs. Cr)',
                    data: INCOME_STATEMENT.revenue,
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.1)',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: getYearBorderColors(),
                    fill: true,
                    tension: 0.3,
                    yAxisID: 'y',
                    datalabels: {
                        display: true, // ALL labels visible
                        color: 'rgba(56, 161, 105, 1)',
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(0)
                    }
                },
                {
                    label: 'Net Profit (Rs. Cr)',
                    data: INCOME_STATEMENT.netProfit,
                    borderColor: 'rgba(43, 108, 176, 1)',
                    backgroundColor: 'rgba(43, 108, 176, 0.1)',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: getYearBorderColors(),
                    fill: true,
                    tension: 0.3,
                    yAxisID: 'y1',
                    datalabels: {
                        display: true, // ALL labels visible
                        color: 'rgba(43, 108, 176, 1)',
                        anchor: 'start',
                        align: 'bottom',
                        offset: 4,
                        font: { size: 8, weight: 'bold' },
                        backgroundColor: 'rgba(255,255,255,0.8)',
                        borderRadius: 3,
                        padding: 2,
                        formatter: (value) => value.toFixed(1)
                    }
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { usePointStyle: true, padding: 12, font: { size: 10 } }
                },
                datalabels: {
                    display: false // Using per-dataset config
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: { display: true, text: 'Revenue (Rs. Cr)', font: { size: 10 } },
                    grid: { color: 'rgba(0,0,0,0.05)' },
                    ticks: { font: { size: 9 } }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: { display: true, text: 'Net Profit (Rs. Cr)', font: { size: 10 } },
                    grid: { drawOnChartArea: false },
                    ticks: { font: { size: 9 } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 9 } }
                }
            }
        }
    });
}

// 13. NEW: With vs Without Initiative Comparison Chart
function createInitiativeComparisonChart() {
    const ctx = document.getElementById('initiativeComparisonChart');
    if (!ctx) return;

    // Simulated data: What would happen without the initiative
    const withoutInitiativeRevenue = [72.18, 87.31, 105.61, 115.0, 123.0, 131.0, 140.0];
    const withInitiativeRevenue = INCOME_STATEMENT.revenue;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'With Initiative',
                    data: withInitiativeRevenue,
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.2)',
                    borderWidth: 3,
                    pointRadius: 5,
                    fill: true,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(56, 161, 105, 1)',
                        anchor: 'end',
                        align: 'top',
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(0)
                    }
                },
                {
                    label: 'Without Initiative',
                    data: withoutInitiativeRevenue,
                    borderColor: 'rgba(229, 62, 62, 0.8)',
                    backgroundColor: 'rgba(229, 62, 62, 0.1)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 4,
                    fill: true,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(229, 62, 62, 1)',
                        anchor: 'start',
                        align: 'bottom',
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(0)
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    display: false // Using per-dataset config
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Revenue (Rs. Cr)', font: { size: 10 } }
                }
            }
        }
    });
}

// 14. NEW: Investment Breakdown Pie Chart
function createInvestmentPieChart() {
    const ctx = document.getElementById('investmentPieChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Land (Hetauda)', 'Machinery & Equipment', 'Working Capital'],
            datasets: [{
                data: [10, 25, 8],
                backgroundColor: [
                    'rgba(26, 54, 93, 0.85)',
                    'rgba(43, 108, 176, 0.85)',
                    'rgba(72, 187, 120, 0.85)'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { padding: 10, font: { size: 10 } }
                },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#fff',
                    font: { size: 11, weight: 'bold' },
                    formatter: (value) => 'Rs. ' + value + ' Cr'
                }
            }
        }
    });
}

// 15. NEW: Risk Matrix Visual
function createRiskMatrixChart() {
    const ctx = document.getElementById('riskMatrixChart');
    if (!ctx) return;

    // Risk data: [impact (1-5), likelihood (1-5)]
    const risks = [
        { name: 'Market', x: 3, y: 3, r: 15 },
        { name: 'Operational', x: 4, y: 2, r: 12 },
        { name: 'Financial', x: 3, y: 2, r: 14 },
        { name: 'Supply Chain', x: 2, y: 3, r: 10 },
        { name: 'Competition', x: 3, y: 4, r: 13 }
    ];

    new Chart(ctx, {
        type: 'bubble',
        data: {
            datasets: [{
                label: 'Risks',
                data: risks.map(r => ({ x: r.x, y: r.y, r: r.r })),
                backgroundColor: [
                    'rgba(229, 62, 62, 0.6)',
                    'rgba(237, 137, 54, 0.6)',
                    'rgba(245, 208, 66, 0.6)',
                    'rgba(72, 187, 120, 0.6)',
                    'rgba(43, 108, 176, 0.6)'
                ],
                borderColor: [
                    'rgba(229, 62, 62, 1)',
                    'rgba(237, 137, 54, 1)',
                    'rgba(245, 208, 66, 1)',
                    'rgba(72, 187, 120, 1)',
                    'rgba(43, 108, 176, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 9, weight: 'bold' },
                    formatter: (value, context) => risks[context.dataIndex].name
                }
            },
            scales: {
                x: {
                    min: 0,
                    max: 5,
                    title: { display: true, text: 'Impact', font: { size: 10, weight: 'bold' } },
                    ticks: { stepSize: 1, font: { size: 9 } },
                    grid: { color: 'rgba(0,0,0,0.1)' }
                },
                y: {
                    min: 0,
                    max: 5,
                    title: { display: true, text: 'Likelihood', font: { size: 10, weight: 'bold' } },
                    ticks: { stepSize: 1, font: { size: 9 } },
                    grid: { color: 'rgba(0,0,0,0.1)' }
                }
            }
        }
    });
}

// 16. NEW: ROE Trend Chart for Investment Slide
function createROETrendChart() {
    const ctx = document.getElementById('roeTrendChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'ROE (%)',
                data: RATIOS.profitability.roe,
                borderColor: 'rgba(56, 161, 105, 1)',
                backgroundColor: 'rgba(56, 161, 105, 0.3)',
                borderWidth: 3,
                pointRadius: 6,
                pointBackgroundColor: getYearBorderColors(),
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                legend: { display: false },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 4,
                    formatter: (value) => value.toFixed(1) + '%'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Return on Equity (%)', font: { size: 10 } }
                }
            }
        }
    });
}

// 17. NEW: Funding Structure Chart
function createFundingStructureChart() {
    const ctx = document.getElementById('fundingStructureChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Long-term Debt', 'Working Capital Loan', 'Internal Accruals'],
            datasets: [{
                data: [27, 8, 3.5],
                backgroundColor: [
                    'rgba(229, 62, 62, 0.8)',
                    'rgba(237, 137, 54, 0.8)',
                    'rgba(56, 161, 105, 0.8)'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { padding: 10, font: { size: 10 } }
                },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#fff',
                    font: { size: 10, weight: 'bold' },
                    formatter: (value, context) => {
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const pct = ((value / total) * 100).toFixed(0);
                        return pct + '%\nRs.' + value + 'Cr';
                    },
                    textAlign: 'center'
                }
            }
        }
    });
}

// 18. NEW: Market Size Chart
function createMarketSizeChart() {
    const ctx = document.getElementById('marketSizeChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['2023', '2024', '2025E', '2026E', '2027E'],
            datasets: [{
                label: 'Nepal Plywood Market (Rs. Bn)',
                data: [22, 25, 28, 31, 35],
                backgroundColor: [
                    'rgba(113, 128, 150, 0.7)',
                    'rgba(113, 128, 150, 0.7)',
                    'rgba(43, 108, 176, 0.7)',
                    'rgba(72, 187, 120, 0.7)',
                    'rgba(72, 187, 120, 0.7)'
                ],
                borderColor: [
                    'rgba(113, 128, 150, 1)',
                    'rgba(113, 128, 150, 1)',
                    'rgba(43, 108, 176, 1)',
                    'rgba(72, 187, 120, 1)',
                    'rgba(72, 187, 120, 1)'
                ],
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                legend: { display: false },
                datalabels: {
                    display: true, // ALL labels visible
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => value + 'Bn'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Market Size (Rs. Billion)', font: { size: 10 } }
                }
            }
        }
    });
}

// ============================================================================
// RATIO ANALYSIS SECTION CHARTS (NEW)
// ============================================================================

// RA-1: Profitability Margins Chart (Gross, Net, Operating)
function createRAProfitabilityMarginsChart() {
    const ctx = document.getElementById('raProfitabilityMarginsChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Gross Profit Margin',
                    data: RATIO_ANALYSIS.profitability.grossProfitMargin.map(v => v * 100),
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.1)',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: getYearBorderColors(),
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(56, 161, 105, 1)',
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        font: { size: 9, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                },
                {
                    label: 'Operating Profit Ratio',
                    data: RATIO_ANALYSIS.profitability.operatingProfitRatio.map(v => v * 100),
                    borderColor: 'rgba(43, 108, 176, 1)',
                    backgroundColor: 'rgba(43, 108, 176, 0.1)',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: getYearBorderColors(),
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(43, 108, 176, 1)',
                        anchor: 'center',
                        align: 'right',
                        offset: 8,
                        font: { size: 9, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                },
                {
                    label: 'Net Profit Margin',
                    data: RATIO_ANALYSIS.profitability.netProfitMargin.map(v => v * 100),
                    borderColor: 'rgba(159, 122, 234, 1)',
                    backgroundColor: 'rgba(159, 122, 234, 0.1)',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: getYearBorderColors(),
                    fill: false,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(159, 122, 234, 1)',
                        anchor: 'start',
                        align: 'bottom',
                        offset: 4,
                        font: { size: 9, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Profitability Ratios Based on Sales',
                    font: { size: 12, weight: 'bold' }
                },
                datalabels: { display: false }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Percentage (%)', font: { size: 10 } },
                    suggestedMax: 35
                }
            }
        }
    });
}

// RA-2: Return Metrics Chart (ROE, ROCE, ROA)
function createRAReturnMetricsChart() {
    const ctx = document.getElementById('raReturnMetricsChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Return on Shareholders Fund (ROE)',
                    data: RATIO_ANALYSIS.returns.returnOnShareholdersFund.map(v => v * 100),
                    backgroundColor: 'rgba(56, 161, 105, 0.7)',
                    borderColor: 'rgba(56, 161, 105, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 7, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                },
                {
                    label: 'Return on Capital Employed (ROCE)',
                    data: RATIO_ANALYSIS.returns.returnOnCapitalEmployed.map(v => v * 100),
                    backgroundColor: 'rgba(43, 108, 176, 0.7)',
                    borderColor: 'rgba(43, 108, 176, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 7, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                },
                {
                    label: 'Return on Assets (ROA)',
                    data: RATIO_ANALYSIS.returns.returnOnAssets.map(v => v * 100),
                    backgroundColor: 'rgba(159, 122, 234, 0.7)',
                    borderColor: 'rgba(159, 122, 234, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 7, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Return on Assets and Investments',
                    font: { size: 12, weight: 'bold' }
                },
                datalabels: { display: false }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Return (%)', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-3: EPS Trend Chart
function createRAEPSChart() {
    const ctx = document.getElementById('raEPSChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Earning per Share (EPS)',
                data: RATIO_ANALYSIS.ownerAnalysis.eps,
                borderColor: 'rgba(43, 108, 176, 1)',
                backgroundColor: 'rgba(43, 108, 176, 0.2)',
                borderWidth: 3,
                pointRadius: 6,
                pointBackgroundColor: getYearBorderColors(),
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Earning per Share (EPS)',
                    font: { size: 12, weight: 'bold' }
                },
                legend: { display: false },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 4,
                    formatter: (value) => 'Rs. ' + value.toFixed(2)
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'EPS (Rs.)', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-4: DPS Bar Chart
function createRADPSChart() {
    const ctx = document.getElementById('raDPSChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Dividend per Share (DPS)',
                data: RATIO_ANALYSIS.ownerAnalysis.dps,
                backgroundColor: getYearColors(0.7),
                borderColor: getYearBorderColors(),
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Dividend per Share (DPS)',
                    font: { size: 12, weight: 'bold' }
                },
                legend: { display: false },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => 'Rs. ' + value.toFixed(2)
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'DPS (Rs.)', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-5: Book Value per Share Chart
function createRABVSChart() {
    const ctx = document.getElementById('raBVSChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Book Value per Share (BVS)',
                data: RATIO_ANALYSIS.ownerAnalysis.bvs,
                borderColor: 'rgba(56, 161, 105, 1)',
                backgroundColor: 'rgba(56, 161, 105, 0.2)',
                borderWidth: 3,
                pointRadius: 6,
                pointBackgroundColor: getYearBorderColors(),
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Book Value per Share (BVS)',
                    font: { size: 12, weight: 'bold' }
                },
                legend: { display: false },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 9, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 4,
                    formatter: (value) => 'Rs. ' + value.toFixed(0)
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'BVS (Rs.)', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-6: P/E Ratio Chart (Starting from Year 2)
function createRAPERatioChart() {
    const ctx = document.getElementById('raPERatioChart');
    if (!ctx) return;

    // Exclude Year 1 (index 0) because P/E was meaningless (389x)
    const labelsY2to7 = YEAR_LABELS.slice(1);
    const peDataY2to7 = RATIO_ANALYSIS.marketValuation.peRatio.slice(1);
    const colorsY2to7 = getYearColors(0.7).slice(1);
    const borderColorsY2to7 = getYearBorderColors().slice(1);

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labelsY2to7,
            datasets: [{
                label: 'P/E Ratio',
                data: peDataY2to7,
                borderColor: 'rgba(43, 108, 176, 1)',
                backgroundColor: 'rgba(43, 108, 176, 0.2)',
                borderWidth: 3,
                pointRadius: 6,
                pointBackgroundColor: borderColorsY2to7,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'P/E Ratio (Year 2-7)',
                    font: { size: 12, weight: 'bold' }
                },
                subtitle: {
                    display: true,
                    text: 'Year 1 excluded: P/E was 389x due to near-zero earnings',
                    font: { size: 9, style: 'italic' },
                    color: '#718096'
                },
                legend: { display: false },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 4,
                    formatter: (value) => value.toFixed(1) + 'x'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'P/E Multiple', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-7: Dividend Yield Chart (Starting from Year 2)
function createRADividendYieldChart() {
    const ctx = document.getElementById('raDividendYieldChart');
    if (!ctx) return;

    const labelsY2to7 = YEAR_LABELS.slice(1);
    const yieldDataY2to7 = RATIO_ANALYSIS.marketValuation.dividendYield.slice(1).map(v => v * 100);
    const colorsY2to7 = getYearColors(0.7).slice(1);
    const borderColorsY2to7 = getYearBorderColors().slice(1);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labelsY2to7,
            datasets: [{
                label: 'Dividend Yield',
                data: yieldDataY2to7,
                backgroundColor: colorsY2to7,
                borderColor: borderColorsY2to7,
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Dividend Yield',
                    font: { size: 12, weight: 'bold' }
                },
                legend: { display: false },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => value.toFixed(1) + '%'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Yield (%)', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-8: MV/BV Ratio Chart (Starting from Year 2)
function createRAMVBVChart() {
    const ctx = document.getElementById('raMVBVChart');
    if (!ctx) return;

    const labelsY2to7 = YEAR_LABELS.slice(1);
    const mvbvDataY2to7 = RATIO_ANALYSIS.marketValuation.mvBvRatio.slice(1);
    const borderColorsY2to7 = getYearBorderColors().slice(1);

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labelsY2to7,
            datasets: [{
                label: 'MV/BV Ratio',
                data: mvbvDataY2to7,
                borderColor: 'rgba(159, 122, 234, 1)',
                backgroundColor: 'rgba(159, 122, 234, 0.2)',
                borderWidth: 3,
                pointRadius: 6,
                pointBackgroundColor: borderColorsY2to7,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'MV/BV Ratio',
                    font: { size: 12, weight: 'bold' }
                },
                legend: { display: false },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 4,
                    formatter: (value) => value.toFixed(2) + 'x'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'MV/BV Multiple', font: { size: 10 } },
                    suggestedMin: 0,
                    suggestedMax: 1.2
                }
            }
        }
    });
}

// RA-9: Asset Turnover Ratios Chart
function createRAAssetTurnoverChart() {
    const ctx = document.getElementById('raAssetTurnoverChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Total Assets Turnover Ratio',
                    data: RATIO_ANALYSIS.activity.totalAssetsTurnover,
                    backgroundColor: 'rgba(43, 108, 176, 0.7)',
                    borderColor: 'rgba(43, 108, 176, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'Fixed Assets Turnover Ratio',
                    data: RATIO_ANALYSIS.activity.fixedAssetsTurnover,
                    backgroundColor: 'rgba(56, 161, 105, 0.7)',
                    borderColor: 'rgba(56, 161, 105, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Asset Turnover Ratios',
                    font: { size: 12, weight: 'bold' }
                },
                datalabels: { display: false }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Turnover (times)', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-10: Inventory Turnover Ratios Chart
function createRAInventoryTurnoverChart() {
    const ctx = document.getElementById('raInventoryTurnoverChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Inventory Turnover Ratio',
                    data: RATIO_ANALYSIS.activity.inventoryTurnover,
                    backgroundColor: 'rgba(43, 108, 176, 0.7)',
                    borderColor: 'rgba(43, 108, 176, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + 'x'
                    }
                },
                {
                    label: 'Raw Material Inventory Turnover Ratio',
                    data: RATIO_ANALYSIS.activity.rawMaterialTurnover,
                    backgroundColor: 'rgba(159, 122, 234, 0.7)',
                    borderColor: 'rgba(159, 122, 234, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + 'x'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Inventory Turnover Ratios',
                    font: { size: 12, weight: 'bold' }
                },
                datalabels: { display: false }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Turnover (times)', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-11: Receivable/Payable Turnover Chart
function createRAReceivablePayableChart() {
    const ctx = document.getElementById('raReceivablePayableChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Receivable (Debtors) Turnover Ratio',
                    data: RATIO_ANALYSIS.activity.receivableTurnover,
                    backgroundColor: 'rgba(56, 161, 105, 0.7)',
                    borderColor: 'rgba(56, 161, 105, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'Payable (Creditors) Turnover Ratio',
                    data: RATIO_ANALYSIS.activity.payableTurnover,
                    backgroundColor: 'rgba(229, 62, 62, 0.7)',
                    borderColor: 'rgba(229, 62, 62, 1)',
                    borderWidth: 1,
                    borderRadius: 2,
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        anchor: 'end',
                        align: 'top',
                        offset: 2,
                        font: { size: 8, weight: 'bold' },
                        formatter: (value) => value.toFixed(1) + 'x'
                    }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Receivable & Payable Turnover Ratios',
                    font: { size: 12, weight: 'bold' }
                },
                datalabels: { display: false }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Turnover (times)', font: { size: 10 } }
                }
            }
        }
    });
}

// RA-12: Liquidity Ratios Chart with Benchmarks
function createRALiquidityChart() {
    const ctx = document.getElementById('raLiquidityChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Current Ratio Times',
                    data: RATIO_ANALYSIS.liquidity.currentRatio,
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.15)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointBackgroundColor: getYearBorderColors(),
                    fill: true,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(56, 161, 105, 1)',
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        font: { size: 9, weight: 'bold' },
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'Quick Ratio Times/Acid Test Ratio',
                    data: RATIO_ANALYSIS.liquidity.quickRatio,
                    borderColor: 'rgba(43, 108, 176, 1)',
                    backgroundColor: 'rgba(43, 108, 176, 0.15)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointBackgroundColor: getYearBorderColors(),
                    fill: true,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(43, 108, 176, 1)',
                        anchor: 'start',
                        align: 'bottom',
                        offset: 4,
                        font: { size: 9, weight: 'bold' },
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'Current Ratio Benchmark (1.5x)',
                    data: Array(7).fill(1.5),
                    borderColor: 'rgba(56, 161, 105, 0.5)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                },
                {
                    label: 'Quick Ratio Benchmark (1.0x)',
                    data: Array(7).fill(1.0),
                    borderColor: 'rgba(43, 108, 176, 0.5)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Liquidity Ratio/Short Term Solvency Ratio',
                    font: { size: 12, weight: 'bold' }
                },
                datalabels: { display: false }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Ratio (times)', font: { size: 10 } },
                    suggestedMin: 0,
                    suggestedMax: 5
                }
            }
        }
    });
}

// RA-13: Debt to Equity Ratio Chart with Benchmark
function createRADebtEquityChart() {
    const ctx = document.getElementById('raDebtEquityChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Debt to Equity Ratio',
                    data: RATIO_ANALYSIS.leverage.debtToEquity,
                    backgroundColor: getYearColors(0.7),
                    borderColor: getYearBorderColors(),
                    borderWidth: 2,
                    borderRadius: 4
                },
                {
                    label: 'Benchmark (1.0x)',
                    data: Array(7).fill(1.0),
                    type: 'line',
                    borderColor: 'rgba(229, 62, 62, 0.7)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Debt to Equity Ratio',
                    font: { size: 12, weight: 'bold' }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => value.toFixed(2) + 'x'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'D/E Ratio', font: { size: 10 } },
                    suggestedMax: 1.2
                }
            }
        }
    });
}

// RA-14: Debt to Total Assets Chart
function createRADebtAssetsChart() {
    const ctx = document.getElementById('raDebtAssetsChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Debt to Total Assets Ratio',
                data: RATIO_ANALYSIS.leverage.debtToTotalAssets.map(v => v * 100),
                backgroundColor: getYearColors(0.7),
                borderColor: getYearBorderColors(),
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Debt to Total Assets Ratio',
                    font: { size: 12, weight: 'bold' }
                },
                legend: { display: false },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => value.toFixed(1) + '%'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Debt/Assets (%)', font: { size: 10 } },
                    suggestedMax: 50
                }
            }
        }
    });
}

// RA-15: Interest Coverage Ratio Chart
function createRAInterestCoverageChart() {
    const ctx = document.getElementById('raInterestCoverageChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Interest Coverage Ratio',
                    data: RATIO_ANALYSIS.leverage.interestCoverage,
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.3)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointBackgroundColor: getYearBorderColors(),
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Benchmark (2.0x)',
                    data: Array(7).fill(2.0),
                    borderColor: 'rgba(229, 62, 62, 0.6)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                }
            ]
        },
        options: {
            ...commonOptions,
            plugins: {
                ...commonOptions.plugins,
                title: {
                    display: true,
                    text: 'Interest Coverage Ratio',
                    font: { size: 12, weight: 'bold' }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 10, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 4,
                    formatter: (value) => value.toFixed(2) + 'x'
                }
            },
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: { display: true, text: 'Coverage (times)', font: { size: 10 } },
                    suggestedMin: 0
                }
            }
        }
    });
}

// ============================================================================
// NEW 1-CHART-PER-SLIDE RATIO ANALYSIS CHARTS (Large Format)
// ============================================================================

// Large chart common options for single-slide display
const largeChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'top',
            labels: {
                usePointStyle: true,
                padding: 15,
                font: { size: 12, weight: 'bold' }
            }
        },
        tooltip: {
            enabled: true,
            backgroundColor: 'rgba(26, 54, 93, 0.95)',
            padding: 12,
            titleFont: { size: 13, weight: 'bold' },
            bodyFont: { size: 12 }
        },
        datalabels: {
            display: true,
            color: '#1a202c',
            font: { size: 12, weight: 'bold' },
            anchor: 'end',
            align: 'top',
            offset: 6
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.08)' },
            ticks: { font: { size: 11, weight: 'bold' } }
        },
        x: {
            grid: { display: false },
            ticks: { font: { size: 11, weight: 'bold' } }
        }
    }
};

// Slide 11: Gross Profit Margin (Single Large Chart)
function createRAGrossProfitMarginChart() {
    const ctx = document.getElementById('raGrossProfitMarginChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Gross Profit Margin',
                data: RATIO_ANALYSIS.profitability.grossProfitMargin.map(v => v * 100),
                borderColor: 'rgba(56, 161, 105, 1)',
                backgroundColor: 'rgba(56, 161, 105, 0.15)',
                borderWidth: 4,
                pointRadius: 8,
                pointBackgroundColor: getYearBorderColors(),
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Gross Profit Margin Trend (7 Years)',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: {
                    display: true,
                    color: 'rgba(56, 161, 105, 1)',
                    font: { size: 13, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 8,
                    formatter: (value) => value.toFixed(1) + '%'
                }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'Gross Profit Margin (%)', font: { size: 12, weight: 'bold' } },
                    suggestedMin: 25,
                    suggestedMax: 32
                }
            }
        }
    });
}

// Slide 12: Operating & Net Profit Margins (Dual Line)
function createRAOperatingNetMarginChart() {
    const ctx = document.getElementById('raOperatingNetMarginChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Operating Profit Ratio',
                    data: RATIO_ANALYSIS.profitability.operatingProfitRatio.map(v => v * 100),
                    borderColor: 'rgba(43, 108, 176, 1)',
                    backgroundColor: 'rgba(43, 108, 176, 0.15)',
                    borderWidth: 4,
                    pointRadius: 8,
                    pointBackgroundColor: getYearBorderColors(),
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    fill: true,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(43, 108, 176, 1)',
                        font: { size: 12, weight: 'bold' },
                        anchor: 'end',
                        align: 'top',
                        offset: 8,
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                },
                {
                    label: 'Net Profit Margin',
                    data: RATIO_ANALYSIS.profitability.netProfitMargin.map(v => v * 100),
                    borderColor: 'rgba(72, 187, 120, 1)',
                    backgroundColor: 'rgba(72, 187, 120, 0.15)',
                    borderWidth: 4,
                    pointRadius: 8,
                    pointBackgroundColor: getYearBorderColors(),
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    fill: true,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(72, 187, 120, 1)',
                        font: { size: 12, weight: 'bold' },
                        anchor: 'start',
                        align: 'bottom',
                        offset: 8,
                        formatter: (value) => value.toFixed(1) + '%'
                    }
                }
            ]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                title: {
                    display: true,
                    text: 'Operating & Net Profit Margin Improvement',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: { display: false }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'Profit Margin (%)', font: { size: 12, weight: 'bold' } },
                    suggestedMax: 18
                }
            }
        }
    });
}

// Slide 13: Return on Equity (ROE) with Benchmark
function createRAROEChart() {
    const ctx = document.getElementById('raROEChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Return on Equity (ROE)',
                    data: RATIO_ANALYSIS.returns.returnOnShareholdersFund.map(v => v * 100),
                    backgroundColor: getYearColors(0.75),
                    borderColor: getYearBorderColors(),
                    borderWidth: 2,
                    borderRadius: 6
                },
                {
                    label: 'Cost of Equity Benchmark (15%)',
                    data: Array(7).fill(15),
                    type: 'line',
                    borderColor: 'rgba(229, 62, 62, 0.8)',
                    borderWidth: 3,
                    borderDash: [8, 4],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                }
            ]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                title: {
                    display: true,
                    text: 'Return on Shareholders Fund (ROE)',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 12, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 6,
                    formatter: (value) => value.toFixed(1) + '%'
                }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'Return on Equity (%)', font: { size: 12, weight: 'bold' } },
                    suggestedMax: 30
                }
            }
        }
    });
}

// Slide 14: Return on Capital Employed (ROCE) with Benchmark
function createRAROCEChart() {
    const ctx = document.getElementById('raROCEChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Return on Capital Employed (ROCE)',
                    data: RATIO_ANALYSIS.returns.returnOnCapitalEmployed.map(v => v * 100),
                    backgroundColor: getYearColors(0.75),
                    borderColor: getYearBorderColors(),
                    borderWidth: 2,
                    borderRadius: 6
                },
                {
                    label: 'WACC Benchmark (15%)',
                    data: Array(7).fill(15),
                    type: 'line',
                    borderColor: 'rgba(229, 62, 62, 0.8)',
                    borderWidth: 3,
                    borderDash: [8, 4],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                }
            ]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                title: {
                    display: true,
                    text: 'Return on Capital Employed (ROCE)',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 12, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 6,
                    formatter: (value) => value.toFixed(1) + '%'
                }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'ROCE (%)', font: { size: 12, weight: 'bold' } },
                    suggestedMax: 45
                }
            }
        }
    });
}

// Slide 15: Earnings Per Share (EPS) Large Chart
function createRAEPSLargeChart() {
    const ctx = document.getElementById('raEPSLargeChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Earning per Share (EPS)',
                data: RATIO_ANALYSIS.ownerAnalysis.eps,
                borderColor: 'rgba(43, 108, 176, 1)',
                backgroundColor: 'rgba(43, 108, 176, 0.2)',
                borderWidth: 4,
                pointRadius: 10,
                pointBackgroundColor: getYearBorderColors(),
                pointBorderColor: '#fff',
                pointBorderWidth: 3,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Earnings Per Share (EPS) - 108x Growth',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 12, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 10,
                    formatter: (value) => 'Rs. ' + value.toFixed(2)
                }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'EPS (Rs.)', font: { size: 12, weight: 'bold' } }
                }
            }
        }
    });
}

// Slide 16: Dividend Analysis (DPS with Payout Ratio line)
function createRADividendLargeChart() {
    const ctx = document.getElementById('raDividendLargeChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Dividend per Share (Rs.)',
                    data: RATIO_ANALYSIS.ownerAnalysis.dps,
                    backgroundColor: getYearColors(0.75),
                    borderColor: getYearBorderColors(),
                    borderWidth: 2,
                    borderRadius: 6,
                    yAxisID: 'y',
                    datalabels: {
                        display: true,
                        color: '#1a202c',
                        font: { size: 11, weight: 'bold' },
                        anchor: 'end',
                        align: 'top',
                        offset: 6,
                        formatter: (value) => 'Rs.' + value.toFixed(2)
                    }
                },
                {
                    label: 'Dividend Payout Ratio (%)',
                    data: RATIO_ANALYSIS.ownerAnalysis.dividendPayoutRatio,
                    type: 'line',
                    borderColor: 'rgba(159, 122, 234, 1)',
                    backgroundColor: 'rgba(159, 122, 234, 0.1)',
                    borderWidth: 3,
                    pointRadius: 6,
                    pointBackgroundColor: 'rgba(159, 122, 234, 1)',
                    fill: false,
                    tension: 0.3,
                    yAxisID: 'y1',
                    datalabels: {
                        display: true,
                        color: 'rgba(159, 122, 234, 1)',
                        font: { size: 10, weight: 'bold' },
                        anchor: 'start',
                        align: 'bottom',
                        offset: 6,
                        formatter: (value) => value.toFixed(0) + '%'
                    }
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { usePointStyle: true, padding: 15, font: { size: 12 } }
                },
                title: {
                    display: true,
                    text: 'Dividend Analysis: DPS & Payout Ratio',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: { display: false }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: { display: true, text: 'DPS (Rs.)', font: { size: 12, weight: 'bold' } },
                    grid: { color: 'rgba(0,0,0,0.08)' },
                    ticks: { font: { size: 11 } }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: { display: true, text: 'Payout Ratio (%)', font: { size: 12, weight: 'bold' } },
                    grid: { drawOnChartArea: false },
                    ticks: { font: { size: 11 } },
                    suggestedMax: 60
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 11, weight: 'bold' } }
                }
            }
        }
    });
}

// Slide 17: Book Value Per Share Large Chart
function createRABVSLargeChart() {
    const ctx = document.getElementById('raBVSLargeChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [{
                label: 'Book Value per Share',
                data: RATIO_ANALYSIS.ownerAnalysis.bvs,
                borderColor: 'rgba(56, 161, 105, 1)',
                backgroundColor: 'rgba(56, 161, 105, 0.2)',
                borderWidth: 4,
                pointRadius: 10,
                pointBackgroundColor: getYearBorderColors(),
                pointBorderColor: '#fff',
                pointBorderWidth: 3,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Book Value Per Share - More Than Doubled',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 12, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 10,
                    formatter: (value) => 'Rs. ' + value.toFixed(0)
                }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'Book Value (Rs.)', font: { size: 12, weight: 'bold' } }
                }
            }
        }
    });
}

// Slide 18: P/E Ratio Large Chart (Y2-Y7)
function createRAPERatioLargeChart() {
    const ctx = document.getElementById('raPERatioLargeChart');
    if (!ctx) return;

    const labelsY2to7 = YEAR_LABELS.slice(1);
    const peDataY2to7 = RATIO_ANALYSIS.marketValuation.peRatio.slice(1);
    const borderColorsY2to7 = getYearBorderColors().slice(1);

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labelsY2to7,
            datasets: [{
                label: 'P/E Ratio',
                data: peDataY2to7,
                borderColor: 'rgba(43, 108, 176, 1)',
                backgroundColor: 'rgba(43, 108, 176, 0.2)',
                borderWidth: 4,
                pointRadius: 10,
                pointBackgroundColor: borderColorsY2to7,
                pointBorderColor: '#fff',
                pointBorderWidth: 3,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                legend: { display: false },
                title: {
                    display: true,
                    text: 'P/E Ratio: Normalizing Valuation (Year 2-7)',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 10 }
                },
                subtitle: {
                    display: true,
                    text: 'Year 1 excluded: P/E was 389x due to near-zero earnings (meaningless)',
                    font: { size: 11, style: 'italic' },
                    color: '#e53e3e',
                    padding: { bottom: 15 }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 13, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 10,
                    formatter: (value) => value.toFixed(1) + 'x'
                }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'P/E Multiple', font: { size: 12, weight: 'bold' } }
                }
            }
        }
    });
}

// Slide 19: Asset Turnover Ratios Large Chart
function createRAAssetTurnoverLargeChart() {
    const ctx = document.getElementById('raAssetTurnoverLargeChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Total Asset Turnover',
                    data: RATIO_ANALYSIS.activity.totalAssetsTurnover,
                    backgroundColor: 'rgba(43, 108, 176, 0.75)',
                    borderColor: 'rgba(43, 108, 176, 1)',
                    borderWidth: 2,
                    borderRadius: 4,
                    datalabels: {
                        display: true,
                        color: 'rgba(43, 108, 176, 1)',
                        font: { size: 11, weight: 'bold' },
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'Fixed Asset Turnover',
                    data: RATIO_ANALYSIS.activity.fixedAssetsTurnover,
                    backgroundColor: 'rgba(56, 161, 105, 0.75)',
                    borderColor: 'rgba(56, 161, 105, 1)',
                    borderWidth: 2,
                    borderRadius: 4,
                    datalabels: {
                        display: true,
                        color: 'rgba(56, 161, 105, 1)',
                        font: { size: 11, weight: 'bold' },
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                }
            ]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                title: {
                    display: true,
                    text: 'Asset Turnover Ratios: Efficiency Improvement',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: { display: false }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'Turnover (times)', font: { size: 12, weight: 'bold' } }
                }
            }
        }
    });
}

// Slide 20: Working Capital Turnover Large Chart
function createRAWorkingCapitalTurnoverChart() {
    const ctx = document.getElementById('raWorkingCapitalTurnoverChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Inventory Turnover',
                    data: RATIO_ANALYSIS.activity.inventoryTurnover,
                    backgroundColor: 'rgba(43, 108, 176, 0.75)',
                    borderColor: 'rgba(43, 108, 176, 1)',
                    borderWidth: 2,
                    borderRadius: 4,
                    datalabels: {
                        display: true,
                        color: 'rgba(43, 108, 176, 1)',
                        font: { size: 10, weight: 'bold' },
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        formatter: (value) => value.toFixed(1) + 'x'
                    }
                },
                {
                    label: 'Receivable Turnover',
                    data: RATIO_ANALYSIS.activity.receivableTurnover,
                    backgroundColor: 'rgba(56, 161, 105, 0.75)',
                    borderColor: 'rgba(56, 161, 105, 1)',
                    borderWidth: 2,
                    borderRadius: 4,
                    datalabels: {
                        display: true,
                        color: 'rgba(56, 161, 105, 1)',
                        font: { size: 10, weight: 'bold' },
                        anchor: 'end',
                        align: 'top',
                        offset: 4,
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                }
            ]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                title: {
                    display: true,
                    text: 'Working Capital Turnover: Inventory & Receivables',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: { display: false }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'Turnover (times)', font: { size: 12, weight: 'bold' } }
                }
            }
        }
    });
}

// Slide 21: Liquidity Ratios Large Chart with Benchmarks
function createRALiquidityLargeChart() {
    const ctx = document.getElementById('raLiquidityLargeChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Current Ratio',
                    data: RATIO_ANALYSIS.liquidity.currentRatio,
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.15)',
                    borderWidth: 4,
                    pointRadius: 8,
                    pointBackgroundColor: getYearBorderColors(),
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    fill: true,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(56, 161, 105, 1)',
                        font: { size: 12, weight: 'bold' },
                        anchor: 'end',
                        align: 'top',
                        offset: 8,
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'Quick Ratio',
                    data: RATIO_ANALYSIS.liquidity.quickRatio,
                    borderColor: 'rgba(43, 108, 176, 1)',
                    backgroundColor: 'rgba(43, 108, 176, 0.15)',
                    borderWidth: 4,
                    pointRadius: 8,
                    pointBackgroundColor: getYearBorderColors(),
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    fill: true,
                    tension: 0.3,
                    datalabels: {
                        display: true,
                        color: 'rgba(43, 108, 176, 1)',
                        font: { size: 12, weight: 'bold' },
                        anchor: 'start',
                        align: 'bottom',
                        offset: 8,
                        formatter: (value) => value.toFixed(2) + 'x'
                    }
                },
                {
                    label: 'CR Benchmark (1.5x)',
                    data: Array(7).fill(1.5),
                    borderColor: 'rgba(56, 161, 105, 0.5)',
                    borderWidth: 2,
                    borderDash: [8, 4],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                },
                {
                    label: 'QR Benchmark (1.0x)',
                    data: Array(7).fill(1.0),
                    borderColor: 'rgba(43, 108, 176, 0.5)',
                    borderWidth: 2,
                    borderDash: [8, 4],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                }
            ]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                title: {
                    display: true,
                    text: 'Liquidity Ratios: Well Above Benchmarks',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: { display: false }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'Ratio (times)', font: { size: 12, weight: 'bold' } },
                    suggestedMin: 0,
                    suggestedMax: 5
                }
            }
        }
    });
}

// Slide 22: Debt-to-Equity Ratio Large Chart
function createRADebtEquityLargeChart() {
    const ctx = document.getElementById('raDebtEquityLargeChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Debt-to-Equity Ratio',
                    data: RATIO_ANALYSIS.leverage.debtToEquity,
                    backgroundColor: getYearColors(0.75),
                    borderColor: getYearBorderColors(),
                    borderWidth: 2,
                    borderRadius: 6
                },
                {
                    label: 'Benchmark (1.0x)',
                    data: Array(7).fill(1.0),
                    type: 'line',
                    borderColor: 'rgba(229, 62, 62, 0.8)',
                    borderWidth: 3,
                    borderDash: [8, 4],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                }
            ]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                title: {
                    display: true,
                    text: 'Debt-to-Equity Ratio: Conservative Leverage',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 13, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 8,
                    formatter: (value) => value.toFixed(2) + 'x'
                }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'D/E Ratio', font: { size: 12, weight: 'bold' } },
                    suggestedMax: 1.2
                }
            }
        }
    });
}

// Slide 23: Interest Coverage Ratio Large Chart
function createRAInterestCoverageLargeChart() {
    const ctx = document.getElementById('raInterestCoverageLargeChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: YEAR_LABELS,
            datasets: [
                {
                    label: 'Interest Coverage Ratio',
                    data: RATIO_ANALYSIS.leverage.interestCoverage,
                    borderColor: 'rgba(56, 161, 105, 1)',
                    backgroundColor: 'rgba(56, 161, 105, 0.25)',
                    borderWidth: 4,
                    pointRadius: 10,
                    pointBackgroundColor: getYearBorderColors(),
                    pointBorderColor: '#fff',
                    pointBorderWidth: 3,
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Minimum Benchmark (2.0x)',
                    data: Array(7).fill(2.0),
                    borderColor: 'rgba(229, 62, 62, 0.8)',
                    borderWidth: 3,
                    borderDash: [8, 4],
                    pointRadius: 0,
                    fill: false,
                    datalabels: { display: false }
                }
            ]
        },
        options: {
            ...largeChartOptions,
            plugins: {
                ...largeChartOptions.plugins,
                title: {
                    display: true,
                    text: 'Interest Coverage Ratio: Strong Debt Serviceability',
                    font: { size: 16, weight: 'bold' },
                    padding: { bottom: 20 }
                },
                datalabels: {
                    display: true,
                    color: '#1a202c',
                    font: { size: 13, weight: 'bold' },
                    anchor: 'end',
                    align: 'top',
                    offset: 10,
                    formatter: (value) => value.toFixed(2) + 'x'
                }
            },
            scales: {
                ...largeChartOptions.scales,
                y: {
                    ...largeChartOptions.scales.y,
                    title: { display: true, text: 'Coverage (times)', font: { size: 12, weight: 'bold' } },
                    suggestedMin: 0
                }
            }
        }
    });
}

// Initialize all Large Ratio Analysis Charts (1 per slide)
function initializeLargeRatioCharts() {
    console.log('Initializing Large Ratio Analysis charts (1 per slide)...');

    createRAGrossProfitMarginChart();
    createRAOperatingNetMarginChart();
    createRAROEChart();
    createRAROCEChart();
    createRAEPSLargeChart();
    createRADividendLargeChart();
    createRABVSLargeChart();
    createRAPERatioLargeChart();
    createRAAssetTurnoverLargeChart();
    createRAWorkingCapitalTurnoverChart();
    createRALiquidityLargeChart();
    createRADebtEquityLargeChart();
    createRAInterestCoverageLargeChart();
}

// Initialize Ratio Analysis Charts (Original - keeping for backward compatibility)
function initializeRatioAnalysisCharts() {
    console.log('Initializing Ratio Analysis charts...');

    // Initialize large format charts for new slides
    initializeLargeRatioCharts();

    // Original smaller charts (for backward compatibility if needed)
    createRAProfitabilityMarginsChart();
    createRAReturnMetricsChart();
    createRAEPSChart();
    createRADPSChart();
    createRABVSChart();
    createRAPERatioChart();
    createRADividendYieldChart();
    createRAMVBVChart();
    createRAAssetTurnoverChart();
    createRAInventoryTurnoverChart();
    createRAReceivablePayableChart();
    createRALiquidityChart();
    createRADebtEquityChart();
    createRADebtAssetsChart();
    createRAInterestCoverageChart();
}

// ============================================================================
// INITIALIZE ALL CHARTS
// ============================================================================
function initializeCharts() {
    // Register the datalabels plugin
    if (typeof ChartDataLabels !== 'undefined') {
        Chart.register(ChartDataLabels);
    }

    console.log('Initializing charts...');

    // Core financial charts
    createRevenueProfitChart();
    createRevenueChart();
    createWaterfallChart();
    createAssetPieChart();
    createCapitalStructureChart();
    createMarginChart();
    createReturnChart();
    createLiquidityChart();
    createEfficiencyChart();
    createLeverageChart();
    createCoverageChart();
    createFutureChart();

    // New section charts
    createInitiativeComparisonChart();
    createInvestmentPieChart();
    createRiskMatrixChart();
    createROETrendChart();
    createFundingStructureChart();
    createMarketSizeChart();

    // Ratio Analysis Section charts
    initializeRatioAnalysisCharts();
}

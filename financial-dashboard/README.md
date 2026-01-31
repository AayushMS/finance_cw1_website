# ABC Private Limited - Financial Dashboard

## Financial Decision Making (MN7029NI) - Section 1: 4-Year Financial Health Check

A web-based financial dashboard for presenting the 4-year financial analysis of ABC Private Limited, an eco-ply manufacturing company based in Kathmandu, Nepal.

## Features

- **Executive Summary**: KPI cards, health score, and key highlights
- **Financial Statements**: Interactive Income Statement and Balance Sheet with trend analysis
- **Profitability Analysis**: Margin trends, return metrics (ROA, ROE, ROCE), investor ratios
- **Liquidity & Efficiency**: Current ratio, quick ratio, asset turnover analysis
- **Leverage Analysis**: Capital structure, debt-equity analysis, investment capacity
- **Assumptions Framework**: Comprehensive documentation of all financial assumptions

## Technologies Used

- HTML5, CSS3, JavaScript
- Chart.js for visualizations
- Responsive design for all screen sizes

## File Structure

```
financial-dashboard/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styling
├── js/
│   ├── data.js         # Financial data (UPDATE THIS FOR NEW NUMBERS)
│   ├── charts.js       # Chart configurations
│   └── app.js          # Application logic
└── README.md           # This file
```

## Deployment to Netlify

### Option 1: Drag & Drop (Easiest)
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag the entire `financial-dashboard` folder onto the page
3. Your site will be live in seconds!

### Option 2: Git Integration
1. Push this folder to a GitHub/GitLab repository
2. Go to [Netlify](https://app.netlify.com/)
3. Click "Add new site" > "Import an existing project"
4. Connect your repository
5. Set build settings:
   - Build command: (leave empty)
   - Publish directory: `/`
6. Click "Deploy site"

### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Navigate to dashboard folder
cd financial-dashboard

# Deploy
netlify deploy --prod
```

## Updating Financial Data

To update the numbers (when you get updated Excel data):

1. Open `js/data.js`
2. Update the following constants:
   - `INCOME_STATEMENT` - Revenue, COGS, expenses, profits
   - `BALANCE_SHEET` - Assets, equity, liabilities
   - `RATIOS` - Calculated ratios
   - `ASSUMPTIONS` - Key assumptions

### Example Update:
```javascript
// In js/data.js
const INCOME_STATEMENT = {
    revenue: [74.10, 88.91, 101.41, 119.62],  // Update these values
    cogs: [53.20, 63.73, 72.69, 85.75],
    // ... other fields
};
```

## Local Development

Simply open `index.html` in a web browser. No server required.

For live reload during development:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve
```

Then open `http://localhost:8000` in your browser.

## Presentation Tips

1. **Executive Summary Tab**: Start here for the overview
2. **Financial Statements Tab**: Deep dive into P&L and Balance Sheet
3. **Profitability Tab**: Explain margin consistency and ROE trends
4. **Liquidity Tab**: Highlight strong current ratio
5. **Leverage Tab**: Discuss strategic debt usage and investment capacity
6. **Assumptions Tab**: Be prepared to defend each assumption

## Key Numbers to Remember for Viva

| Metric | Value |
|--------|-------|
| Revenue CAGR | 17.3% |
| Gross Margin | 28.2% |
| Current Ratio (Y4) | 2.93x |
| D/E Ratio (Y4) | 0.64x |
| ROE (Y3 Peak) | 19.6% |
| Investment Capacity | Rs. 55-60M |

## Support

This dashboard was created for the MN7029NI Financial Decision Making coursework at Islington College / London Metropolitan University.

---

*Dashboard Version 1.0 | December 2025*

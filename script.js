document.addEventListener('DOMContentLoaded', () => {
    // UI Theme Architecture Toggle Core Engine
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load persisted theme profile preference
    const currentTheme = localStorage.getItem('amz-theme') || 'dark';
    htmlElement.setAttribute('data-theme', currentTheme);

    themeToggle.addEventListener('click', () => {
        const nextTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('amz-theme', nextTheme);
        showToast(`Switched to programmatic ${nextTheme} theme state.`);
        updateChartTheme(nextTheme);
    });

    // Core State Variables Layer
    let selectedCurrency = '£';
    let chartInstance = null;

    // Input elements reference selectors mapping
    const inputs = {
        sellingPrice: document.getElementById('inp-selling-price'),
        productCost: document.getElementById('inp-product-cost'),
        shippingCost: document.getElementById('inp-shipping-cost'),
        packagingCost: document.getElementById('inp-packaging-cost'),
        ppcCost: document.getElementById('inp-ppc-cost'),
        referralPct: document.getElementById('inp-referral-pct'),
        fbaFee: document.getElementById('inp-fba-fee'),
        vatPct: document.getElementById('inp-vat-pct')
    };

    // Output UI targeting metrics mapping
    const outputs = {
        netProfit: document.getElementById('out-net-profit'),
        margin: document.getElementById('out-margin'),
        roi: document.getElementById('out-roi'),
        totalCost: document.getElementById('out-total-cost'),
        vatAmount: document.getElementById('out-vat-amount'),
        referralFee: document.getElementById('out-referral-fee'),
        fbaFeeDisp: document.getElementById('out-fba-fee-disp'),
        ppcDisp: document.getElementById('out-ppc-disp'),
        profitBarFill: document.getElementById('profit-bar-fill'),
        marginBarFill: document.getElementById('margin-bar-fill'),
        roiBarFill: document.getElementById('roi-bar-fill')
    };

    // Initialize Global Chart Canvas Context
    const ctx = document.getElementById('costDistributionChart').getContext('2d');

    function initChart() {
        const isDark = htmlElement.getAttribute('data-theme') === 'dark';
        const textMuted = isDark ? '#9ca3af' : '#64748b';

        chartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Product Cost', 'Amazon Referral', 'FBA Fee', 'VAT', 'Shipping & Pack', 'PPC Cost', 'Net Profit'],
                datasets: [{
                    data: [0, 0, 0, 0, 0, 0, 0],
                    backgroundColor: [
                        '#6366f1', // Indigo
                        '#f59e0b', // Amber
                        '#3b82f6', // Blue
                        '#ef4444', // Red
                        '#ec4899', // Pink
                        '#a855f7', // Purple
                        '#10b981'  // Emerald Profit
                    ],
                    borderWidth: 0,
                    hoverOffset: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: textMuted,
                            font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' },
                            padding: 14
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return ` ${context.label}: ${selectedCurrency}${context.raw.toFixed(2)}`;
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }

    function updateChartTheme(theme) {
        if (!chartInstance) return;
        const color = theme === 'dark' ? '#9ca3af' : '#64748b';
        chartInstance.options.plugins.legend.labels.color = color;
        chartInstance.update();
    }

    // Mathematical Engine Engine Layer
    function calculateMetrics() {
        // Read input values sanitizing to default 0 state floating values
        const sellPrice = parseFloat(inputs.sellingPrice.value) || 0;
        const prodCost = parseFloat(inputs.productCost.value) || 0;
        const shipCost = parseFloat(inputs.shippingCost.value) || 0;
        const packCost = parseFloat(inputs.packagingCost.value) || 0;
        const ppcCost = parseFloat(inputs.ppcCost.value) || 0;
        const refPct = parseFloat(inputs.referralPct.value) || 0;
        const fbaFee = parseFloat(inputs.fbaFee.value) || 0;
        const vatPct = parseFloat(inputs.vatPct.value) || 0;

        // Perform algorithmic structural allocations
        const referralFeeAmount = (sellPrice * refPct) / 100;
        const vatAmount = (sellPrice * vatPct) / 100;

        const totalOperationalCost = prodCost + shipCost + packCost + ppcCost + fbaFee + vatAmount + referralFeeAmount;
        const netProfit = sellPrice - totalOperationalCost;

        // Prevent structural Division-By-Zero abnormalities
        const profitMargin = sellPrice > 0 ? (netProfit / sellPrice) * 100 : 0;
        const returnOnInvestment = totalOperationalCost > 0 ? (netProfit / totalOperationalCost) * 100 : 0;

        // Update Text Interpolation views directly
        animateCounter(outputs.netProfit, netProfit, true);
        animateCounter(outputs.margin, profitMargin, false);
        animateCounter(outputs.roi, returnOnInvestment, false);

        outputs.totalCost.textContent = totalOperationalCost.toFixed(2);
        outputs.vatAmount.textContent = vatAmount.toFixed(2);
        outputs.referralFee.textContent = referralFeeAmount.toFixed(2);
        outputs.fbaFeeDisp.textContent = fbaFee.toFixed(2);
        outputs.ppcDisp.textContent = ppcCost.toFixed(2);

        // Compute relative progress fills dynamic rendering bounds
        outputs.profitBarFill.style.width = `${Math.min(Math.max(profitMargin, 0), 100)}%`;
        outputs.marginBarFill.style.width = `${Math.min(Math.max(profitMargin, 0), 100)}%`;
        outputs.roiBarFill.style.width = `${Math.min(Math.max(returnOnInvestment, 0), 100)}%`;

        // Adjust programmatic visual feedback conditions based on loss profiles
        if (netProfit < 0) {
            outputs.netProfit.parentElement.style.color = 'var(--accent-red)';
        } else {
            outputs.netProfit.parentElement.style.color = 'var(--text-primary)';
        }

        // Push calculated metrics dataset to live charts engine
        if (chartInstance) {
            chartInstance.data.datasets[0].data = [
                prodCost,
                referralFeeAmount,
                fbaFee,
                vatAmount,
                (shipCost + packCost),
                ppcCost,
                Math.max(netProfit, 0) // Suppress negative rendering loops on chart segments
            ];
            chartInstance.update('none'); // Update without scaling overhead
        }
    }

    // High performance UI Counter interpolation loop
    function animateCounter(element, targetValue, isCurrency) {
        const duration = 400; // Milliseconds duration phase execution window
        const startTime = performance.now();
        const startValue = parseFloat(element.textContent) || 0;

        function updateStep(currentTime) {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease out cubic calculation algorithm curve definition
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = startValue + (targetValue - startValue) * easeProgress;

            element.textContent = isCurrency ? currentValue.toFixed(2) : currentValue.toFixed(1);

            if (progress < 1) {
                requestAnimationFrame(updateStep);
            } else {
                element.textContent = isCurrency ? targetValue.toFixed(2) : targetValue.toFixed(1);
            }
        }
        requestAnimationFrame(updateStep);
    }

    // Unified Event Listeners Setup Pipeline
    Object.values(inputs).forEach(input => {
        input.addEventListener('input', calculateMetrics);
    });

    // Control Selector Currency Localization Switcher Engine
    const currencySelect = document.getElementById('currency-select');
    currencySelect.addEventListener('change', (e) => {
        selectedCurrency = e.target.value;
        
        // Update symbol definitions within internal table lists structure
        document.querySelectorAll('.curr-sym').forEach(el => el.textContent = selectedCurrency);
        // Update input overlay floating static symbols indicators placeholders
        for (let i = 1; i <= 6; i++) {
            const sym = document.getElementById(`symbol-${i}`);
            if(sym) sym.textContent = selectedCurrency;
        }
        calculateMetrics();
        showToast(`Currency format localized context shifted to: ${selectedCurrency}`);
    });

    // Data Management Strategy Infrastructure
    document.getElementById('btn-reset').addEventListener('click', () => {
        document.getElementById('calc-form').reset();
        Object.values(inputs).forEach(input => input.value = '');
        // Explicit default input reset targets initialization 
        inputs.referralPct.value = "15.0";
        inputs.vatPct.value = "20.0";
        calculateMetrics();
        showToast("Dashboard calculation configuration values cleared.");
    });

    document.getElementById('btn-save-data').addEventListener('click', (e) => {
        e.preventDefault();
        const configSnapshot = {};
        Object.keys(inputs).forEach(key => {
            configSnapshot[key] = inputs[key].value;
        });
        localStorage.setItem('amz-saved-scenario', JSON.stringify(configSnapshot));
        showToast("Operational parameters profile snapshot cached to localStorage.");
    });

    function loadCachedScenario() {
        const cachedData = localStorage.getItem('amz-saved-scenario');
        if (cachedData) {
            const parsed = JSON.parse(cachedData);
            Object.keys(parsed).forEach(key => {
                if (inputs[key]) inputs[key].value = parsed[key];
            });
            calculateMetrics();
        }
    }

    // Document Generation Pipeline Layer
    document.getElementById('btn-export').addEventListener('click', () => {
        showToast("Generating document export package layout context...");
        const element = document.getElementById('pdf-content');
        const options = {
            margin: 0.5,
            filename: 'Amazon_UK_Commercial_Profit_Report.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, backgroundColor: '#08090c' },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' }
        };
        html2pdf().set(options).from(element).save().then(() => {
            showToast("Report print stream dispatched successfully.");
        });
    });

    // Dynamic Toast Notification Controller Module logic
    function showToast(message) {
        const toast = document.getElementById('toast-notification');
        const toastMsg = document.getElementById('toast-message');
        toastMsg.textContent = message;
        
        toast.classList.remove('hidden');
        clearTimeout(toast.timeoutId);
        
        toast.timeoutId = setTimeout(() => {
            toast.classList.add('hidden');
        }, 3500);
    }

    // Primary Execution Entry Point System Initialization Signals
    initChart();
    loadCachedScenario();
    calculateMetrics(); // Initial execution logic loop
});
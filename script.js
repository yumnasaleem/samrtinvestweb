const marketData = [
    { sym: "SYS", name: "Systems Limited", price: 450.20, change: "+1.2%" },
    { sym: "ENGRO", name: "Engro Corp", price: 310.50, change: "-0.5%" },
    { sym: "LUCK", name: "Lucky Cement", price: 780.15, change: "+2.1%" },
    { sym: "MEBL", name: "Meezan Bank", price: 155.00, change: "+1.5%" },
    { sym: "OGDC", name: "Oil & Gas Dev", price: 115.30, change: "-1.1%" },
    { sym: "HUBC", name: "Hub Power Co", price: 120.40, change: "+0.8%" },
    { sym: "PPL", name: "Pak Petroleum", price: 90.10, change: "-2.3%" },
    { sym: "EFERT", name: "Engro Fertilizers", price: 140.50, change: "+3.2%" },
    { sym: "PSO", name: "Pak State Oil", price: 185.00, change: "-0.4%" },
    { sym: "TRG", name: "TRG Pakistan", price: 75.20, change: "+4.5%" }
];

let portfolio = [];
let selectedStock = null;
let myChart = null;

// --- POPUP LOGIC ---
function showPopup(type) {
    const modal = document.getElementById('infoModal');
    const title = document.getElementById('modal-title');
    const text = document.getElementById('modal-text');
    const icon = document.getElementById('modal-icon');

    if(!modal) return; // Error handling
    modal.style.display = 'flex';

    if(type === 'investment') {
        title.innerText = "What is Investment?";
        text.innerText = "Investment matlab aaj apne paise ko aisi jagah lagana jahan se future mein profit milne ki umeed ho.";
        icon.innerHTML = '📈';
    } else if(type === 'risk') {
        title.innerText = "What is Risk?";
        text.innerText = "Risk ka matlab hai market ki uncertainty; yani ye imkan ke aapki lagayi hui raqam kam bhi ho sakti hai.";
    } else if(type === 'return') {
        title.innerText = "What is Return?";
        text.innerText = "Return wo munafa hai jo aapko aapki investment par ek makhsoos waqt baad milta hai.";
    }
}

function closePopup() {
    document.getElementById('infoModal').style.display = 'none';
}

// --- NAVIGATION & KYC FLOW ---
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    if(id === 'market') renderStocks('market-list-view', false);
    if(id === 'dashboard') {
        document.body.classList.add('dashboard-active'); // Dashboard ko "alag" feel dainay ke liye
        renderStocks('dashboard-stock-list', true);
    } else {
        document.body.classList.remove('dashboard-active');
    }
}

function goToOTP() {
    const name = document.getElementById('reg-name').value;
    const age = document.getElementById('reg-age').value;

    if(!name || !age) {
        alert("Please fill all details for KYC.");
        return;
    }

    if(age < 18) {
        alert("Minimum age for investment is 18.");
        return;
    }

    showPopup('risk'); // Signup par Risk ka popup
    showPage('otp-screen');
}

function verifyOTP() {
    alert("Mobile Number Verified!");
    showPage('payment-link'); 
}

function verifyBank() {
    const bank = document.getElementById('bank-name').value;
    const acc = document.getElementById('acc-number').value;

    if(!bank || !acc || acc.length < 10) {
        alert("Please enter valid Bank and Account details.");
        return;
    }

    alert(bank + " linked successfully!");
    showPage('broker-selection');
}

function completeKYC(brokerName) {
    alert("KYC Verified with " + brokerName + "!");
    document.getElementById('nav-signup-btn').style.display = 'none';
    document.getElementById('nav-dashboard').style.display = 'block';
    showPage('dashboard');
}

// --- MARKET & TRADING LOGIC ---
function renderStocks(containerId, isInteractive) {
    const container = document.getElementById(containerId);
    if(!container) return;
    container.innerHTML = marketData.map(s => `
        <div class="stock-row" onclick="${isInteractive ? `selectStock('${s.sym}')` : ''}">
            <div><strong>${s.sym}</strong><br><small>${s.name}</small></div>
            <div>PKR ${s.price.toFixed(2)}</div>
            <div style="color: ${s.change.includes('+') ? '#00ffa3' : '#ff4d4d'}">${s.change}</div>
        </div>
    `).join('');
}

function selectStock(sym) {
    selectedStock = marketData.find(s => s.sym === sym);
    document.getElementById('trade-panel').style.display = 'grid';
    document.getElementById('selected-stock-title').innerText = selectedStock.name + " Analysis";
    renderChart();
}

function renderChart() {
    const ctx = document.getElementById('dashboardChart').getContext('2d');
    if(myChart) myChart.destroy();
    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
            datasets: [{
                data: Array.from({length: 5}, () => Math.random() * 100),
                borderColor: '#00ffa3', fill: true, backgroundColor: 'rgba(0,255,163,0.05)', tension: 0.4
            }]
        },
        options: { plugins: { legend: { display: false } } }
    });
}

function confirmInvestment() {
    const amt = document.getElementById('invest-amount').value;
    if(amt < 1000) return alert("Minimum PKR 1,000 required.");

    showPopup('return'); // Trade lagate waqt Return ka popup
    portfolio.push({ ...selectedStock, invested: parseInt(amt) });
    updateHoldings();
    document.getElementById('trade-panel').style.display = 'none';
}

function updateHoldings() {
    const container = document.getElementById('holdings-container');
    let total = 0;
    container.innerHTML = portfolio.map(p => {
        total += p.invested;
        return `<div class="stock-row"><div><strong>${p.sym}</strong></div><div>PKR ${p.invested.toLocaleString()}</div><div style="color:#00ffa3">Active</div></div>`;
    }).join('');
    document.getElementById('total-portfolio-val').innerText = "PKR " + total.toLocaleString();
}

// Fixed Combined Initialization
window.onload = () => {
    renderStocks('market-list-view', false);
    setTimeout(() => showPopup('investment'), 1500); // Home page par 1.5s baad Investment popup
};
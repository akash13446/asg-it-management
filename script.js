// ==========================================================================
// 🚀 ASG IT ASSET MANAGEMENT SYSTEM - COMPLETE ARCHITECTURE (JULY 2026)
// ==========================================================================

// ⚠️ আপনার নতুন Google Apps Script Web App URL-টি এখানে বসাবেন
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxKCtiMBXUR5nyb7-QMKfHTB4k0B9piNdQ11CuH4bohs7u3w8-zdq9apbyFY56Lpxw5nw/exec";

// 📋 গ্লোবাল ফিল্ড টেমপ্লেট (যা গুগল শীটে আলাদা আলাদা কলাম তৈরি করবে)
// নোট: "Device Location", "System Serial ID" এবং "Device Serial / Sl No" গ্লোবালি ফিক্সড করা হয়েছে।[cite: 1]
const purchaseFieldsTemplate = ["Purchase Date", "Invoice No", "Product Description", "Quantity", "Unit Price", "Total Price", "Warranty Period", "Assigned User / Stock"];
const repairFieldsTemplate = ["Sending Date","User Name", "Department", "Brand", "Model", "Problem Description", "Estimated Cost", "Vendor / Service Center", "Receive Date", "Current Status / Stock"];

const fieldTemplates = {
    "Desktop": ["User Name", "Department", "Brand", "Model", "Processor", "RAM", "SSD", "HDD", "UPS", "Vendor", "Purchase Date"],
    "Laptop": ["User Name", "Department", "Brand", "Model", "Processor", "RAM", "SSD", "HDD", "Vendor", "Purchase Date"],
    "Stock Desktop New": ["Brand", "Model", "Processor", "RAM", "SSD", "HDD", "Vendor", "Purchase Date"],
    "Stock Desktop Old": ["Old User Name", "Department", "Brand", "Model", "Processor", "RAM", "SSD", "HDD", "Vendor", "Purchase Date"],
    "Stock Laptop New": ["Brand", "Model", "Processor", "RAM", "SSD", "HDD", "Vendor", "Purchase Date"],
    "Stock Laptop Old": ["Old User Name", "Department", "Brand", "Model", "Processor", "RAM", "SSD", "HDD", "Vendor", "Purchase Date"],
    "Networking Switch": ["Switch Brand", "Poe / Network", "Quantity", "Unit", "Rack", "Address"],
    "Printer": ["User Name", "Department", "Brand", "Model"],
    "Scanner": ["User Name", "Department", "Brand", "Model"],
    "Photocopy Machine": ["Brand", "Model", "Quantity", "Unit"],
    "CC Camera": ["Brand", "Model", "Quantity", "Unit"],
    "NVR": ["Brand", "Model", "Quantity", "Unit"],
    "MikroTik Router": ["Brand", "Quantity", "Unit", "Rack"],
    "Wi-Fi Router": ["User Name", "Department", "Brand", "Model"],
    "IP Phone": ["User Name", "Department", "Brand", "Model"],
    "Walkie-talkie": ["Model", "Quantity", "Unit"],
    "Attendance Machine": ["User Name", "Department", "Brand", "Model", "Vendor", "Purchase Date"],
    
    // 🛍️ PURCHASE ITEMS
    "Pur - Laptop": purchaseFieldsTemplate, "Pur - Desktop": purchaseFieldsTemplate, "Pur - Monitor": purchaseFieldsTemplate, "Pur - Switch": purchaseFieldsTemplate,
    "Pur - Printer": purchaseFieldsTemplate, "Pur - Scanner": purchaseFieldsTemplate, "Pur - Photocopy Machine": purchaseFieldsTemplate, "Pur - CC Camera": purchaseFieldsTemplate,
    "Pur - NVR": purchaseFieldsTemplate, "Pur - MikroTik Router": purchaseFieldsTemplate, "Pur - Wi-Fi Router": purchaseFieldsTemplate, "Pur - IP Phone": purchaseFieldsTemplate,
    "Pur - Walkie-talkie": purchaseFieldsTemplate, "Pur - SSD": purchaseFieldsTemplate, "Pur - RAM": purchaseFieldsTemplate, "Pur - HDD": purchaseFieldsTemplate,
    "Pur - Power Supply": purchaseFieldsTemplate, "Pur - HDMI Cable": purchaseFieldsTemplate, "Pur - Ethernet Cable": purchaseFieldsTemplate, "Pur - Cooling Fan": purchaseFieldsTemplate,
    "Pur - Power Adapter": purchaseFieldsTemplate, "Pur - Laptop Battery": purchaseFieldsTemplate, "Pur - UPS": purchaseFieldsTemplate, "Pur - UPS Battery": purchaseFieldsTemplate, 
    "Pur - Media Converter": purchaseFieldsTemplate,"Pur - Attendance Machine": purchaseFieldsTemplate,

    // 🔧 REPAIR ITEMS
    "Rep - Laptop": repairFieldsTemplate, "Rep - Desktop": repairFieldsTemplate, "Rep - Monitor": repairFieldsTemplate, "Rep - Switch": repairFieldsTemplate,
    "Rep - Printer": repairFieldsTemplate, "Rep - Scanner": repairFieldsTemplate, "Rep - Photocopy Machine": repairFieldsTemplate, "Rep - CC Camera": repairFieldsTemplate,
    "Rep - NVR": repairFieldsTemplate, "Rep - MikroTik Router": repairFieldsTemplate, "Rep - Wi-Fi Router": repairFieldsTemplate, "Rep - IP Phone": repairFieldsTemplate,
    "Rep - Walkie-talkie": repairFieldsTemplate, "Rep - SSD": repairFieldsTemplate, "Rep - RAM": repairFieldsTemplate, "Rep - HDD": repairFieldsTemplate,
    "Rep - Power Supply": repairFieldsTemplate, "Rep - HDMI Cable": repairFieldsTemplate, "Rep - Ethernet Cable": repairFieldsTemplate, "Rep - Cooling Fan": repairFieldsTemplate,
    "Rep - Power Adapter": repairFieldsTemplate, "Rep - Laptop Battery": repairFieldsTemplate, "Rep - UPS": repairFieldsTemplate, "Rep - UPS Battery": repairFieldsTemplate, 
    "Rep - Media Converter": repairFieldsTemplate, "Rep - Attendance Machine": repairFieldsTemplate,
};

const categoryPrefixes = {
    "Desktop": "DESK", "Laptop": "LAP", "Stock Desktop New": "STK-DK-N", "Stock Desktop Old": "STK-DK-O",
    "Stock Laptop New": "STK-LP-N", "Stock Laptop Old": "STK-LP-O", "Networking Switch": "SW", "Printer": "PRNT",
    "Scanner": "SCN", "Photocopy Machine": "PHOTO", "CC Camera": "CCTV", "NVR": "NVR", "MikroTik Router": "MT-ROUT",
    "Wi-Fi Router": "WIFI", "IP Phone": "IPP", "Walkie-talkie": "WT","Attendance Machine": "ATT-MAC",
    "Pur - Laptop": "P-LAP", "Pur - Desktop": "P-DK","Pur - Attendance Machine": "P-ATT", "Rep - Laptop": "R-LAP", "Rep - Desktop": "R-DK","Rep - Attendance Machine": "R-ATT"
};

const categoryIcons = {
    "Desktop": "🖥️", "Laptop": "💻", "Stock Desktop New": "📦🖥️", "Stock Desktop Old": "⏳🖥️",
    "Stock Laptop New": "📦💻", "Stock Laptop Old": "⏳💻", "Networking Switch": "🎛️", "Printer": "🖨️",
    "Scanner": "🔍🖨️", "Photocopy Machine": "📠", "CC Camera": "📷", "NVR": "📹💾", "MikroTik Router": "🧱🌐",
    "Wi-Fi Router": "📶", "IP Phone": "☎️", "Walkie-talkie": "📻","Attendance Machine": "🕥",

    // 🔧 REPAIR 
    "Rep - Desktop": "🛠️🖥️", "Rep - Laptop": "🛠️💻", "Rep - Monitor": "🛠️📺", "Rep - Switch": "🛠️🎛️",
    "Rep - Printer": "🛠️🖨️", "Rep - Scanner": "🛠️🔍", "Rep - Photocopy Machine": "🛠️📠", "Rep - CC Camera": "🛠️📷",
    "Rep - NVR": "🛠️💾", "Rep - MikroTik Router": "🛠️🌐", "Rep - Wi-Fi Router": "🛠️📶", "Rep - IP Phone": "🛠️☎️",
    "Rep - Walkie-talkie": "🛠️📻", "Rep - SSD": "🛠️💾", "Rep - RAM": "🛠️⚡", "Rep - HDD": "🛠️💽",
    "Rep - Power Supply": "🛠️🔌", "Rep - HDMI Cable": "🛠️🔌", "Rep - Ethernet Cable": "🛠️🔗", "Rep - Cooling Fan": "🛠️⚙️",
    "Rep - Power Adapter": "🛠️🔌", "Rep - Laptop Battery": "🛠️🔋", "Rep - UPS": "🛠️🔋", "Rep - UPS Battery": "🛠️🔋", 
    "Rep - Media Converter": "🛠️🔄","Rep - Attendance Machine": "🛠️🕥",

    // 🛍️ PURCHASE 
    "Pur - Desktop": "🛍️🖥️", "Pur - Laptop": "🛍️💻", "Pur - Monitor": "🛍️📺", "Pur - Switch": "🛍️🎛️",
    "Pur - Printer": "🛍️🖨️", "Pur - Scanner": "🛍️🔍", "Pur - Photocopy Machine": "🛍️📠", "Pur - CC Camera": "🛍️📷",
    "Pur - NVR": "🛍️💾", "Pur - MikroTik Router": "🛍️🌐", "Pur - Wi-Fi Router": "🛍️📶", "Pur - IP Phone": "🛍️☎️",
    "Pur - Walkie-talkie": "🛍️📻", "Pur - SSD": "🛍️💾", "Pur - RAM": "🛍️⚡", "Pur - HDD": "🛍️💽",
    "Pur - Power Supply": "🛍️🔌", "Pur - HDMI Cable": "🛍️🔌", "Pur - Ethernet Cable": "🛍️🔗", "Pur - Cooling Fan": "🛍️⚙️",
    "Pur - Power Adapter": "🛍️🔌", "Pur - Laptop Battery": "🛍️🔋", "Pur - UPS": "🛍️🔋", "Pur - UPS Battery": "🛍️🔋", 
    "Pur - Media Converter": "🛍️🔄", "Pur - Attendance Machine": "🛍️🕥"
};

const targetOrganizations = [
    { name: "ASG Head Office", icon: "🏢", bgColor: "#4f46e5" }, 
    { name: "HASSML", icon: "🧵", bgColor: "#2b6cb0" },
    { name: "ASFL- Weaving", icon: "🕸️", bgColor: "#319795" },
    { name: "ASFL-Yarn Deying", icon: "🎨", bgColor: "#b7791f" },
    { name: "Helal & Brother's", icon: "🤝", bgColor: "#4a5568" },
    { name: "ASWPL", icon: "⚡", bgColor: "#2b6cb0" }, 
    { name: "Farm2Firm", icon: "🌱", bgColor: "#2f855a" },
    { name: "New Item Purchase", icon: "💰🛍️", bgColor: "#dc2626" },
    { name: "Repair Item List", icon: "🛠️📋", bgColor: "#7c3aed" },
    { name: "Death Device", icon: "💀", bgColor: "#991b1b" }
];

let assets = [];
let currentModalDataset = []; 
let currentModalTitle = "Asset_Report";

// HTML Element সিলেক্টরস
const dynamicFieldsContainer = document.getElementById('dynamic-fields');
const submitBtn = document.getElementById('submit-btn');
const assetForm = document.getElementById('asset-form');
const assetTableBody = document.getElementById('asset-table-body');
const emptyState = document.getElementById('empty-state');
const totalCountSpan = document.getElementById('total-count');
const searchBar = document.getElementById('search-bar');
const exportBtn = document.getElementById('export-btn');
const modalExportBtn = document.getElementById('modal-export-btn');

// 🔄 গুগল শীট মাল্টি-ট্যাব ডাটাবেজ থেকে ডাটা ফেস করা
async function fetchAssetsFromGoogleSheet() {
    if(!WEB_APP_URL || WEB_APP_URL.includes("YOUR_NEW_DEPLOYED_WEB_APP_URL_HERE")) return;
    if(emptyState) {
        emptyState.classList.remove('hidden');
        emptyState.innerText = "🔄 Syncing with Google Sheets Multi-Database...";
    }
    try {
        const response = await fetch(WEB_APP_URL);
        assets = await response.json();
        renderAssets();
    } catch (error) {
        console.error("Error fetching data:", error);
        if(emptyState) emptyState.innerText = "❌ Central database connection failed.";
    }
}

// 🛠️ CHANGED HERE: অর্গানাইজেশন ভিত্তিক সিরিয়াল নম্বর জেনারেট করার লজিক এখানে যুক্ত করা হয়েছে
function generateAutoSerialNumber(category, targetOrgName = "") {
    const prefix = categoryPrefixes[category] || "ASG";
    
    // যদি কোনো অর্গানাইজেশনের নাম পাঠানো হয়, তবে শুধু সেটির ডাটা কাউন্ট করবে
    let currentCategoryCount = 0;
    if (targetOrgName) {
        currentCategoryCount = assets.filter(item => 
            item.category === category && 
            item.organization && String(item.organization).toLowerCase() === String(targetOrgName).toLowerCase()
        ).length;
    } else {
        // সেফটি ফলব্যাক: অর্গানাইজেশন না থাকলে গ্লোবাল কাউন্ট করবে
        currentCategoryCount = assets.filter(item => item.category === category).length;
    }
    
    return `${prefix}-${String(currentCategoryCount + 1).padStart(3, '0')}`;
}

function openCompanyPage(orgName, orgIcon, orgBgColor) {
    const pageOverlay = document.getElementById('company-page-overlay');
    const pageTitle = document.getElementById('page-org-title');
    const pageBadge = document.getElementById('page-org-badge');
    const devicesGrid = document.getElementById('page-devices-grid');
    
    pageTitle.innerText = orgName;
    pageBadge.innerText = orgIcon;
    pageBadge.style.backgroundColor = orgBgColor;

    const orgAllData = assets.filter(item => {
        const itemOrg = item.organization ? String(item.organization).toLowerCase() : '';
        if (orgName === "Repair Item List") return item.category && item.category.startsWith("Rep - ");
        if (orgName === "New Item Purchase") return item.category && item.category.startsWith("Pur - ");
        // 💀 ৩. ডেথ ডিভাইস ফিল্টার (যেসব ডিভাইসের লোকেশন অথবা স্টেটাসে 'Death' বা 'Scrap' বা 'Damaged' থাকবে)
        if (orgName === "Death Device") {
            const isLocationDeath = item.device_location && String(item.device_location).toLowerCase().includes("death");
            const isStatusDeath = item.current_status___stock && String(item.current_status___stock).toLowerCase().includes("death");
            const isOrgDeath = itemOrg.includes("death");
            return isLocationDeath || isStatusDeath || isOrgDeath;
        }
        return itemOrg.includes(orgName.toLowerCase());
    });
    
    let cardsHTML = '';
    Object.keys(fieldTemplates).forEach(cat => {
        const isPurCat = cat.startsWith("Pur - ");
        const isRepCat = cat.startsWith("Rep - ");
        
        if (orgName === "New Item Purchase" && !isPurCat) return;
        if (orgName === "Repair Item List" && !isRepCat) return;
        if (orgName !== "New Item Purchase" && orgName !== "Repair Item List" && (isPurCat || isRepCat)) return;

        const specificCatData = orgAllData.filter(item => item.category === cat);
        let displayTitle = cat.replace("Pur - ", "").replace("Rep - ", "");

        // 🎯 এখানে আপনার স্ক্রিনশটের ডিজাইন অনুসারে বাম পাশে নীল বর্ডার স্ট্রিপ ও Units Registered স্ট্রাকচার যুক্ত করা হয়েছে।
        cardsHTML += `
            <div class="sub-cat-item-card">
                <div class="cat-card-left">
                    <div class="cat-icon-container">
                        ${categoryIcons[cat] || '📄'}
                    </div>
                    <div class="cat-info">
                        <div class="cat-card-title">${displayTitle}</div>
                        <div class="cat-card-count">${specificCatData.length} Units Registered</div>
                    </div>
                </div>
                <div class="action-btn-group">
                    <button class="mini-btn btn-view" data-cat="${cat}">👁️ View</button>
                    <button class="mini-btn btn-add" data-cat="${cat}">➕ Add</button>
                </div>
            </div>
        `;
    });

    devicesGrid.innerHTML = cardsHTML;

    devicesGrid.querySelectorAll('.btn-view').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.getAttribute('data-cat');
            const specificCatData = orgAllData.filter(item => item.category === cat);
            openDatabaseModal(orgName, specificCatData, cat);
        });
    });

    devicesGrid.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', () => {
            openFormModal(btn.getAttribute('data-cat'), orgName);
        });
    });

    pageOverlay.classList.add('open');
}

function closeCompanyPage() {
    document.getElementById('company-page-overlay').classList.remove('open');
}

function openFormModal(category, targetOrgName) {
    const modalOverlay = document.getElementById('form-modal-overlay');
    const modalTitleText = document.getElementById('modal-title-text');
    document.getElementById('device-category').value = category;
    
    let displayTitle = category.replace("Pur - ", "Purchase ").replace("Rep - ", "Repair ");
    modalTitleText.innerHTML = `Entry for <span style="color:#fb923c;">${targetOrgName}</span>: ${displayTitle.toUpperCase()}`;
    
    buildDynamicFormFields(category, targetOrgName);
    modalOverlay.classList.add('open');
}

function closeFormModal() {
    document.getElementById('form-modal-overlay').classList.remove('open');
    assetForm.reset();
    dynamicFieldsContainer.innerHTML = '';
}

function openDatabaseModal(orgName, dataset, categoryName = "") {
    currentModalDataset = dataset;
    currentModalTitle = `${orgName}_${categoryName ? categoryName.replace(/\s+/g, '_') : ''}`;

    let displayTitle = categoryName.replace("Pur - ", "Purchase: ").replace("Rep - ", "Repair: ");
    document.getElementById('db-modal-title-text').innerHTML = `🏢 ${orgName.toUpperCase()} ➔ ${displayTitle.toUpperCase()} (${dataset.length} Records)`;
    
    renderTableRows(dataset, categoryName);
    document.getElementById('database-modal-overlay').classList.add('open');
}

function closeDatabaseModal() {
    document.getElementById('database-modal-overlay').classList.remove('open');
}

// 🎯 ডাইনামিক ফিল্ড জেনারেটর (System Serial এর পাশাপাশি Device Serial ও Location সবার জন্য যুক্ত করা হয়েছে)
function buildDynamicFormFields(selectedCategory, autoSelectedOrg) {
    dynamicFieldsContainer.innerHTML = '';
    
    // 🛠️ CHANGED HERE: সিরিয়াল জেনারেটরে বর্তমানে সিলেক্ট করা অর্গানাইজেশনটির নাম (autoSelectedOrg) প্যারামিটার হিসেবে পাঠানো হয়েছে
    const autoSlCode = generateAutoSerialNumber(selectedCategory, autoSelectedOrg);
    
    let baseFieldsHTML = `
        <div class="form-group">
            <label class="form-label required-label">System Serial ID</label>
            <input type="text" class="form-input" name="serial" value="${autoSlCode}" readonly style="color:#60a5fa; font-weight:bold; font-family:monospace;">
        </div>
        <div class="form-group">
            <label class="form-label required-label">Device Serial / Sl No</label>
            <input type="text" class="form-input" name="device_serial" placeholder="Enter manufacturer serial number" required>
        </div>
        <div class="form-group">
            <label class="form-label required-label">Organization Section</label>
            <input type="text" class="form-input" name="organization" value="${autoSelectedOrg}" readonly style="color:#4ade80; font-weight:bold;">
        </div>
        <div class="form-group">
            <label class="form-label required-label">Device Location</label>
            <select class="form-input form-select" name="device_location" id="device-location" required>
                <option value="" disabled selected>-- Select Location --</option>
                <option value="Head Office">🏢 Head Office</option>
                <option value="Factory HASSML U1">🏭 Factory HASSML U1</option>
                <option value="Factory HASSML U2">🏭 Factory HASSML U2</option>
                <option value="Factory HASSML U3">🏭 Factory HASSML U3</option>
                <option value="Factory HASSML Rotor">🏭 Factory HASSML Rotor</option>
                <option value="Factory ASFL">🏭 Factory ASFL</option>
                <option value="Factory ASFL Dyeing">🏭 Factory ASFL Dyeing</option>
                <option value="Factory ASWPL U1">🏭 Factory ASWPL U1</option>
                <option value="Factory ASWPL U2">🏭 Factory ASWPL U2</option>
                <option value="Factory F2F">🏭 Factory F2F</option>
                <option value="Amanat Shah Tower H&B">🏭 Amanat Shah Tower H&B</option>
                <option value="FEBRICS BUILDING H&B">🏭 FEBRICS BUILDING H&B</option>
                <option value="Factory H&B">🏭 Factory H&B</option>
                <option value="Stock Room">📦 Stock Room</option>
            </select>
        </div>
    `;
    dynamicFieldsContainer.insertAdjacentHTML('beforeend', baseFieldsHTML);

    if (fieldTemplates[selectedCategory]) {
        fieldTemplates[selectedCategory].forEach(field => {
            const wrapper = document.createElement('div');
            wrapper.className = "form-group";
            wrapper.innerHTML = `<label class="form-label">${field}</label>`;

            let input = document.createElement('input');
            input.className = "form-input";
            input.name = field.replace(/\s+/g, '_').toLowerCase(); 
            input.type = field.toLowerCase().includes('date') ? 'date' : (field.toLowerCase().includes('price') || field.toLowerCase().includes('quantity') || field.toLowerCase().includes('cost') ? 'number' : 'text');
            
            if(field.toLowerCase() === 'total price') { input.readOnly = true; input.placeholder = "Auto Calculated"; }
            wrapper.appendChild(input);
            dynamicFieldsContainer.appendChild(wrapper);
        });
    }

    const qty = dynamicFieldsContainer.querySelector('input[name="quantity"]');
    const uPrice = dynamicFieldsContainer.querySelector('input[name="unit_price"]');
    const tPrice = dynamicFieldsContainer.querySelector('input[name="total_price"]');
    if(qty && uPrice && tPrice) {
        const calc = () => tPrice.value = ((parseFloat(qty.value)||0) * (parseFloat(uPrice.value)||0)).toFixed(2);
        qty.addEventListener('input', calc); uPrice.addEventListener('input', calc);
    }
}

// 💾 ডাটা অবজেক্ট লজিক (যা আলাদা আলাদা শিট ট্যাবে কলাম তৈরি করবে)
assetForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const category = document.getElementById('device-category').value;
    if(!category) return;

    submitBtn.disabled = true;
    submitBtn.innerText = "⏳ Deploying to Sheet Tab...";

    const formData = new FormData(assetForm);
    
    // 🛠️ CHANGED HERE: ফর্ম সাবমিট হওয়ার ঠিক আগের মুহূর্তে রিয়েল-টাইম কাউন্ট করে একদম নির্ভুল আইডিটি জেনারেট করে নেওয়া হচ্ছে
    const currentOrg = formData.get('organization') || "Shared/Stock";
    const finalSerial = generateAutoSerialNumber(category, currentOrg); 
    
    let payload = {
        action: "add", 
        timestamp: new Date().toLocaleString(),
        category: category, 
        serial: finalSerial,
        device_serial: formData.get('device_serial') || "N/A",
        organization: currentOrg,
        device_location: formData.get('device_location') || "N/A"
    };

    if (fieldTemplates[category]) {
        fieldTemplates[category].forEach(field => {
            const key = field.replace(/\s+/g, '_').toLowerCase();
            payload[key] = formData.get(key) || "N/A";
        });
    }

    try {
        await fetch(WEB_APP_URL, { method: "POST", mode: "no-cors", cache: "no-cache", body: JSON.stringify(payload) });
        alert(`🎉 Saved in Separate "${category}" Sheet Tab!\nSystem ID: ${finalSerial}`);
        closeFormModal();
        setTimeout(fetchAssetsFromGoogleSheet, 1200);
    } catch (error) {
        alert("❌ Central Database Syncer Error.");
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = "💾 Save Asset Record";
    }
});

// 📂 ড্যাশবোর্ডের ফোল্ডার গ্রিড এবং প্রিমিয়াম লুক রেন্ডারিং
function renderAssets(filterText = '') {
    let folderGrid = document.getElementById('category-folder-grid');
    const query = filterText.toLowerCase().trim();

    const filtered = assets.filter(item => {
        if(!query) return true;
        return Object.values(item).join(' ').toLowerCase().includes(query);
    });

    if(totalCountSpan) totalCountSpan.innerText = assets.length;
    if(filtered.length === 0 && query !== '') {
        folderGrid.innerHTML = ''; return;
    }
    
    if(query) {
        folderGrid.classList.add('hidden');
        openDatabaseModal("Search Results", filtered);
    } else {
        folderGrid.classList.remove('hidden');
        folderGrid.innerHTML = '';
        targetOrganizations.forEach(org => {
            const orgAllData = assets.filter(item => {
                const itemOrg = item.organization ? String(item.organization).toLowerCase() : '';
                if (org.name === "Repair Item List") return item.category && item.category.startsWith("Rep - ");
                if (org.name === "New Item Purchase") return item.category && item.category.startsWith("Pur - ");
                // 💀 ড্যাশবোর্ডের ফোল্ডারে ডেথ ডিভাইসের সংখ্যা গণনা
                if (org.name === "Death Device") {
                    const isLocationDeath = item.device_location && String(item.device_location).toLowerCase().includes("death");
                    const isStatusDeath = item.current_status___stock && String(item.current_status___stock).toLowerCase().includes("death");
                    const isOrgDeath = itemOrg.includes("death");
                    return isLocationDeath || isStatusDeath || isOrgDeath;
                }
                return itemOrg.includes(org.name.toLowerCase());
            });
            
            const folderCard = document.createElement('div');
            folderCard.className = "org-folder-card";
            folderCard.innerHTML = `
                <div class="card-content-left">
                    <div class="org-fallback-box" style="background-color: ${org.bgColor};">
                        ${org.icon}
                    </div>
                    <div class="card-text-container">
                        <div class="org-card-title">${org.name}</div>
                        <div class="org-card-counter">● ${orgAllData.length} Records</div>
                    </div>
                </div>
                <div class="card-action-arrow">Open ➔</div>
            `;
            folderCard.addEventListener('click', () => openCompanyPage(org.name, org.icon, org.bgColor));
            folderGrid.appendChild(folderCard);
        });
    }
}

function renderTableRows(datasetArray, categoryName = "") {
    if(!assetTableBody) return;
    assetTableBody.innerHTML = '';

    if(datasetArray.length === 0) {
        assetTableBody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:30px; color:#94a3b8;">No records found.</td></tr>`;
        return;
    }

    datasetArray.forEach((asset, index) => {
        const tr = document.createElement('tr');
        const cat = asset.category || categoryName;
        
        let specsHTML = "";
        
        // ভিউ টেবিলে Location ব্যাজ
        if(asset.device_location && asset.device_location !== 'N/A') {
            specsHTML += `<span class="spec-badge" style="background: rgba(251, 146, 60, 0.15); color: #fb923c;">📍 ${asset.device_location}</span> `;
        }
        
        // ভিউ টেবিলে ম্যানুফ্যাকচারার সিরিয়াল নাম্বার ব্যাজ
        if(asset.device_serial && asset.device_serial !== 'N/A') {
            specsHTML += `<span class="spec-badge" style="background: rgba(56, 189, 248, 0.15); color: #38bdf8;">🔢 Serial: ${asset.device_serial}</span> `;
        }

        if(fieldTemplates[cat]) {
            fieldTemplates[cat].forEach(field => {
                const key = field.replace(/\s+/g, '_').toLowerCase();
                if(asset[key] && asset[key] !== 'N/A') {
                    specsHTML += `<span class="spec-badge"><b>${field}:</b> ${asset[key]}</span> `;
                }
            });
        }

        tr.innerHTML = `
            <td style="text-align:center; font-weight:bold;">${index + 1}</td>
            <td><span class="badge" style="background:#1e293b; color:#38bdf8;">${cat.replace("Pur - ","Pur: ").replace("Rep - ","Rep: ")}</span></td>
            <td style="font-family:monospace; font-weight:bold; color:#60a5fa;">${asset.serial || 'N/A'}</td>
            <td><b>Org:</b> ${asset.organization || 'Stock'}</td>
            <td colspan="5">${specsHTML || '<span class="spec-badge">No dynamic data fields</span>'}</td>
            <td style="text-align:center; color: #4ade80; font-weight: bold;">Active</td>
        `;
        assetTableBody.appendChild(tr);
    });
}

// 📥 ডাউনলোড করার কাস্টম এক্সেল জেনারেটর (শুধু প্রয়োজনীয় কলাম জেনারেট করবে)
function exportDatasetToExcel(datasetToExport, fileTitle, isModalExport = false) {
    const formattedData = datasetToExport.map((asset, index) => {
        const cat = asset.category || 'N/A';
        
        let rowData = {
            "SL No": index + 1,
            "Asset Category": cat.replace("Pur - ", "Purchase: ").replace("Rep - ", "Repair: "),
            "System Serial ID": asset.serial || 'N/A',
            "Device Serial Number": asset.device_serial || 'N/A',
            "Section Area / Organization": asset.organization || 'N/A',
            "Device Location": asset.device_location || 'N/A'
        };

        if (fieldTemplates[cat]) {
            fieldTemplates[cat].forEach(field => {
                const key = field.replace(/\s+/g, '_').toLowerCase();
                rowData[field] = asset[key] || 'N/A';
            });
        }

        rowData["Database Sync Status"] = "Active";
        return rowData;
    });

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Asset Report");

    const headerStyle = {
        font: { bold: true, color: { rgb: "FFFFFF" }, size: 12 },
        fill: { fgColor: { rgb: isModalExport ? "10B981" : "1E3A8A" } },
        alignment: { horizontal: "center", vertical: "center" }
    };

    const range = XLSX.utils.decode_range(worksheet['!ref']);
    const colWidths = [];

    for (let C = range.s.c; C <= range.e.c; ++C) {
        let maxLen = 12;
        for (let R = range.s.r; R <= range.e.r; ++R) {
            const cellRef = XLSX.utils.encode_cell({ r: R, c: C });
            const cell = worksheet[cellRef];
            if (cell && cell.v) {
                const len = cell.v.toString().length;
                if (len > maxLen) maxLen = len;
                if (R === 0) cell.s = headerStyle;
            }
        }
        colWidths.push({ wch: maxLen > 40 ? 40 : maxLen + 3 });
    }
    
    worksheet['!cols'] = colWidths;
    worksheet['!rows'] = [{ hpt: 28 }];
    for (let R = 1; R <= range.e.r; ++R) worksheet['!rows'].push({ hpt: 22 });

    XLSX.writeFile(workbook, `ASG_${fileTitle.replace(/[^a-zA-Z0-9_]/g, "")}_${new Date().toISOString().slice(0,10)}.xlsx`);
}

// 🎛️ Event Bindings
if(exportBtn) exportBtn.addEventListener('click', () => exportDatasetToExcel(assets, "Master_Report", false));
if(modalExportBtn) modalExportBtn.addEventListener('click', () => exportDatasetToExcel(currentModalDataset, currentModalTitle, true));
if(searchBar) searchBar.addEventListener('input', (e) => { if(!e.target.value.trim()) closeDatabaseModal(); renderAssets(e.target.value); });

// ডাটাবেজ বুট-আপ কল
fetchAssetsFromGoogleSheet();
// ==========================================
// 📄 PDF EXPORT SYSTEM WITH ASG IMAGE LOGO
// ==========================================

// ==========================================================================
// 📄 UNIVERSAL DYNAMIC PDF EXPORT SYSTEM (Supports ALL Categories & Fields)
// ==========================================================================

const ASG_LOGO_BASE64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHkAAAA9CAYAAACJM8YzAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyFpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNS1jMDE0IDc5LjE1MTQ4MSwgMjAxMy8wMy8xMy0xMjowOToxNSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDoyQjc5RDkzNTI5MjUxMUU5OEVGMkNBRjMyRjZEMzIzMyIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDoyQjc5RDkzNjI5MjUxMUU5OEVGMkNBRjMyRjZEMzIzMyI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjJCNzlEOTMzMjkyNTExRTk4RUYyQ0FGMzJGNkQzMjMzIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjJCNzlEOTM0MjkyNTExRTk4RUYyQ0FGMzJGNkQzMjMzIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+vlFqmQAAFAtJREFUeNrsXAl8FEXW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"; // (আপনার মূল লোগো বেস৬৪ কোডটি এখানে থাকবে)

function exportDatasetToPDF() {
    if (typeof html2pdf === 'undefined') {
        alert("❌ html2pdf library not loaded!");
        return;
    }

    const activeTitle = (typeof currentModalTitle !== 'undefined' && currentModalTitle) 
        ? currentModalTitle.replace(/_/g, ' ') 
        : "Asset Report";

    const dataset = (typeof currentModalDataset !== 'undefined' && currentModalDataset.length > 0) 
        ? currentModalDataset 
        : (typeof assets !== 'undefined' ? assets : []);

    if (!dataset || dataset.length === 0) {
        alert("❌ No data available to export PDF!");
        return;
    }

    const sampleAsset = dataset[0] || {};
    const rawCategory = sampleAsset.category || sampleAsset.cat || 'ASSET';
    const categoryName = rawCategory.replace("Pur - ", "PURCHASE ").replace("Rep - ", "REPAIR ").toUpperCase();
    const orgName = sampleAsset.organization || sampleAsset.org || 'AMANAT SHAH GROUP';

    // ১. কন্টেইনার
    const element = document.createElement('div');
    element.style.padding = '15px';
    element.style.backgroundColor = '#ffffff';
    element.style.color = '#000000';
    element.style.fontFamily = 'Arial, sans-serif';

    // ২. হেডার
    element.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; border-bottom: 2px solid #000000; padding-bottom: 8px;">
            <div style="display: flex; align-items: flex-start; gap: 1px;">
                <img src="${ASG_LOGO_BASE64}" alt="ASG Logo" style="height: 48px; width: auto; object-fit: contain; margin-top: 2px;" />
                <div>
                    <h2 style="margin: 0; font-size: 16px; color: #000000; font-weight: bold; letter-spacing: 0.5px;">AMANAT SHAH GROUP</h2>
                    <p style="margin: 2px 0 4px 0; font-size: 9px; color: #333333;">House-232, Lane-03, DOHS, Baridhara, Dhaka-1206.</p>
                    <p style="margin: 0; font-size: 10px; color: #1E3A8A; font-weight: bold;">
                        Organization: <span style="color: #000;">${orgName}</span> &nbsp;|&nbsp; 
                        Category: <span style="color: #000;">${categoryName}</span>
                    </p>
                </div>
            </div>
            <div style="text-align: right;">
                <p style="margin: 0; font-size: 10px; color: #000000; font-weight: bold;">
                    Date: <span style="color: #000;">${new Date().toLocaleDateString('en-GB')}</span>
                </p>
            </div>
        </div>
    `;

    // ৩. ডাইনামিক টেবিল
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.fontSize = '9px';
    table.style.color = '#000000';

    const tableHead = `
        <thead>
            <tr style="background-color: #f2f2f2;">
                <th style="border: 1px solid #000; padding: 6px; text-align: center; width: 4%;">SL</th>
                <th style="border: 1px solid #000; padding: 6px; text-align: left; width: 10%;">SYSTEM SERIAL</th>
                <th style="border: 1px solid #000; padding: 6px; text-align: center; width: 70%;">ITEM DETAILS & SPECIFICATIONS</th>
                <th style="border: 1px solid #000; padding: 6px; text-align: center; width: 9%;">STATUS</th>
            </tr>
        </thead>
    `;

    let tableRows = '';

    dataset.forEach((asset, index) => {
        let details = [];

        // 🔹 ১. ইউজার / লোকেশন ফিল্ড
        const user = asset.user_name || asset.userName || asset.assigned_user || asset.old_user_name;
        if (user) details.push(`<b>User:</b> ${user}`);

        const dept = asset.department || asset.dept;
        if (dept) details.push(`<b>Department:</b> ${dept}`);

        const loc = asset.device_location || asset.location;
        if (loc) details.push(`<b>Location:</b> ${loc}`);

        // 🔹 ২. পারচেজ বিবরণ / ডিসক্রিপশন (ওয়াকিটকি ও অন্য সব আইটেমের জন্য)
        const desc = asset.product_description || asset.prod_desc || asset.description || asset.problem_description;
        if (desc) details.push(`<b>Description/Problem:</b> ${desc}`);

        // 🔹 ৩. ব্র্যান্ড ও মডেল
        const brandModel = `${asset.brand || ''} ${asset.model || ''}`.trim();
        if (brandModel) details.push(`<b>Brand & Model:</b> ${brandModel}`);

        const proc = asset.processor || asset.proc;
        if (proc) details.push(`<b>Processor:</b> ${proc}`);

        // 🔹 ৪. র‍্যাম/স্টোরেজ
        let memory = [];
        if (asset.ram) memory.push(`RAM: ${asset.ram}`);
        if (asset.ssd) memory.push(`SSD: ${asset.ssd}`);
        if (asset.hdd) memory.push(`HDD: ${asset.hdd}`);
        if (asset.storage) memory.push(`Storage: ${asset.storage}`);
        if (memory.length > 0) details.push(`<b>Memory:</b> ${memory.join(' | ')}`);

        // 🔹 ৫. ডিভাইস সিরিয়াল
        const devSerial = asset.device_serial || asset.serial_no || asset.sl_no;
        if (devSerial) details.push(`<b>Device Serial:</b> ${devSerial}`);

        // 🔹 ৬. পরিমাণ ও দাম (ওয়াকিটকি বা নিউ পারচেজের জন্য)
        if (asset.qty || asset.quantity) details.push(`<b>Qty:</b> ${asset.qty || asset.quantity}`);
        if (asset.unit_price) details.push(`<b>Unit Price:</b> ${asset.unit_price}`);
        if (asset.total_price || asset.estimated_cost) details.push(`<b>Total Cost:</b> ${asset.total_price || asset.estimated_cost}`);

        // 🔹 ৭. ভেন্ডার ও ওয়ারেন্টি
        if (asset.vendor || asset.service_center) details.push(`<b>Vendor:</b> ${asset.vendor || asset.service_center}`);
        if (asset.warranty_period || asset.warranty_expiry) details.push(`<b>Warranty:</b> ${asset.warranty_period || asset.warranty_expiry}`);

        // 🔹 ৮. রিমার্কস
        if (asset.remarks) details.push(`<b>Remarks:</b> ${asset.remarks}`);

        const detailsString = details.length > 0 ? details.join(' &nbsp;|&nbsp; ') : "No Specs / Details Recorded";
        const systemSerial = asset.serial || asset.system_id || asset.id || `ASG-${index + 1}`;
        const status = asset.status || asset.current_status || 'Active';
        const statusColor = (status.toLowerCase().includes('repair') || status.toLowerCase().includes('damaged')) ? '#dc2626' : '#059669';

        tableRows += `
            <tr style="page-break-inside: avoid; break-inside: avoid;">
                <td style="border: 1px solid #000; padding: 6px; text-align: center; font-weight: bold;">${index + 1}</td>
                <td style="border: 1px solid #000; padding: 6px; font-weight: bold;">${systemSerial}</td>
                <td style="border: 1px solid #000; padding: 6px; line-height: 1.4;font-size: 11px;">${detailsString}</td>
                <td style="border: 1px solid #000; padding: 6px; text-align: center; color: ${statusColor}; font-weight: bold;">${status}</td>
            </tr>
        `;
    });

    table.innerHTML = tableHead + `<tbody>${tableRows}</tbody>`;
    element.appendChild(table);

    // ৪. সেভ কনফিগারেশন
    const opt = {
        margin:       [8, 8, 8, 8],
        filename:     `ASG_${orgName.replace(/\s+/g, '_')}_${categoryName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };

    html2pdf().set(opt).from(element).save();
}
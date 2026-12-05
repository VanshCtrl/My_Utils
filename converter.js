// Conversion definitions: 1 unit of 'from' = factor * 'to'
const CONVERSIONS = {
  cm_in: {
    fromLabel: "Centimeters (cm)",
    toLabel: "Inches (in)",
    factor: 1 / 2.54, // 1 cm = 0.393701 inches
    hint: "1 cm = 0.3937 in  |  1 in = 2.54 cm"
  },
  cm_m: {
    fromLabel: "Centimeters (cm)",
    toLabel: "Meters (m)",
    factor: 0.01, // 100 cm = 1 m
    hint: "100 cm = 1 m"
  },
  m_km: {
    fromLabel: "Meters (m)",
    toLabel: "Kilometers (km)",
    factor: 0.001, // 1000 m = 1 km
    hint: "1,000 m = 1 km"
  },
  mb_gb: {
    fromLabel: "Megabytes (MB)",
    toLabel: "Gigabytes (GB)",
    factor: 1 / 1024, // Standard binary 1024 MB = 1 GB (change to 0.001 for decimal)
    hint: "1,024 MB = 1 GB"
  },
  usd_inr: {
    fromLabel: "US Dollars ($)",
    toLabel: "Indian Rupees (₹)",
    factor: 92.98, // Approximate USD to INR rate (update anytime!)
    hint: "1 USD ≈ ₹92.98 INR"
  },
  g_kg: {
    fromLabel: "Grams (g)",
    toLabel: "Kilograms (kg)",
    factor: 0.001, // 1000 g = 1 kg
    hint: "1,000 g = 1 kg"
  }
};

const conversionType = document.getElementById("conversionType");
const labelFrom = document.getElementById("labelFrom");
const labelTo = document.getElementById("labelTo");
const inputFrom = document.getElementById("inputFrom");
const inputTo = document.getElementById("inputTo");
const formulaText = document.getElementById("formulaText");
const swapBtn = document.getElementById("swapBtn");
const clearBtn = document.getElementById("clearBtn");

let isSwapped = false;

// Helper to format numbers cleanly without ugly trailing zeros
function formatNumber(num) {
  return parseFloat(num.toFixed(6)).toString();
}

// Update labels and recalculate when dropdown or swap changes
function updateUnitLabels() {
  const current = CONVERSIONS[conversionType.value];
  labelFrom.innerText = isSwapped ? current.toLabel : current.fromLabel;
  labelTo.innerText = isSwapped ? current.fromLabel : current.toLabel;
  formulaText.innerText = current.hint;
}

// Convert from top box -> bottom box
function convertFromTop() {
  const val = parseFloat(inputFrom.value);
  if (isNaN(val)) {
    inputTo.value = "";
    return;
  }

  const factor = CONVERSIONS[conversionType.value].factor;
  const result = isSwapped ? val / factor : val * factor;
  inputTo.value = formatNumber(result);
}

// Convert from bottom box -> top box (Reverse!)
function convertFromBottom() {
  const val = parseFloat(inputTo.value);
  if (isNaN(val)) {
    inputFrom.value = "";
    return;
  }

  const factor = CONVERSIONS[conversionType.value].factor;
  const result = isSwapped ? val * factor : val / factor;
  inputFrom.value = formatNumber(result);
}

// Event Listeners
inputFrom.addEventListener("input", convertFromTop);
inputTo.addEventListener("input", convertFromBottom);

conversionType.addEventListener("change", () => {
  isSwapped = false;
  updateUnitLabels();
  convertFromTop();
});

swapBtn.addEventListener("click", () => {
  isSwapped = !isSwapped;
  updateUnitLabels();

  // Swap the current input values too
  const temp = inputFrom.value;
  inputFrom.value = inputTo.value;
  inputTo.value = temp;
});

clearBtn.addEventListener("click", () => {
  inputFrom.value = "";
  inputTo.value = "";
});

// Initialize on page load
updateUnitLabels();
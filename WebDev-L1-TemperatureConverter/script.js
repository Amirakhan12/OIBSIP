// ThermoScale — Vanilla JS Temperature Converter with Real-Time Validation

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('converter-form');
  const tempInput = document.getElementById('temp-input');
  const inputUnitBadge = document.getElementById('input-unit-badge');
  const feedbackEl = document.getElementById('input-feedback');
  const unitRadios = document.querySelectorAll('input[name="inputUnit"]');
  const outputSelect = document.getElementById('output-unit');
  const resetBtn = document.getElementById('reset-btn');

  const resultsGrid = document.getElementById('results-grid');
  const resultTiles = document.querySelectorAll('.result-tile');
  const resC = document.getElementById('res-c');
  const resF = document.getElementById('res-f');
  const resK = document.getElementById('res-k');
  const thermalBadge = document.getElementById('thermal-badge');

  const ABSOLUTE_ZERO = {
    C: { min: -273.15, label: '−273.15 °C' },
    F: { min: -459.67, label: '−459.67 °F' },
    K: { min: 0, label: '0 K' },
  };

  const UNIT_SYMBOLS = {
    C: '°C',
    F: '°F',
    K: 'K',
  };

  const NUMERIC_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

  function getSelectedInputUnit() {
    const checked = document.querySelector('input[name="inputUnit"]:checked');
    return checked ? checked.value : 'C';
  }

  function formatNumber(value) {
    const rounded = Number(value.toFixed(2));
    const normalized = Object.is(rounded, -0) ? 0 : rounded;
    return normalized.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  }

  function setError(message) {
    tempInput.classList.add('invalid');
    feedbackEl.textContent = message;
  }

  function clearError() {
    tempInput.classList.remove('invalid');
    feedbackEl.textContent = '';
  }

  function clearResults(badgeText = 'Enter a value') {
    resC.textContent = '— °C';
    resF.textContent = '— °F';
    resK.textContent = '— K';
    thermalBadge.textContent = badgeText;
    thermalBadge.className = 'thermal-badge';
    resultTiles.forEach((tile) => tile.classList.remove('active-source'));
  }

  function updateThermalBadge(celsius) {
    thermalBadge.className = 'thermal-badge';
    if (celsius <= 0) {
      thermalBadge.textContent = 'Freezing / Cryogenic';
      thermalBadge.classList.add('freezing');
    } else if (celsius <= 25) {
      thermalBadge.textContent = 'Cool to Temperate';
      thermalBadge.classList.add('mild');
    } else if (celsius < 100) {
      thermalBadge.textContent = 'Warm to High Heat';
      thermalBadge.classList.add('warm');
    } else {
      thermalBadge.textContent = 'Boiling & Beyond';
      thermalBadge.classList.add('hot');
    }
  }

  function updateOutputVisibility() {
    const mode = outputSelect.value;
    if (mode === 'ALL') {
      resultsGrid.classList.remove('single-mode');
      resultTiles.forEach((tile) => tile.classList.remove('hidden'));
    } else {
      resultsGrid.classList.add('single-mode');
      resultTiles.forEach((tile) => {
        tile.classList.toggle('hidden', tile.dataset.unit !== mode);
      });
    }
  }

  function validateInput({ allowEmpty = false } = {}) {
    const raw = tempInput.value.trim();
    const unit = getSelectedInputUnit();

    if (raw === '') {
      if (allowEmpty) {
        clearError();
        return { valid: false, empty: true };
      }
      setError('Please enter a temperature value before converting.');
      return { valid: false, empty: true };
    }

    if (!NUMERIC_PATTERN.test(raw)) {
      setError('Invalid input: please enter numbers only (e.g., 25 or -40.5).');
      return { valid: false, empty: false };
    }

    const numericValue = Number(raw);
    if (!Number.isFinite(numericValue)) {
      setError('Temperature value is out of representable numeric range.');
      return { valid: false, empty: false };
    }

    const limit = ABSOLUTE_ZERO[unit];
    if (numericValue < limit.min) {
      setError(
        `Absolute zero violation: temperature cannot be below ${limit.label}.`
      );
      return { valid: false, empty: false };
    }

    clearError();
    return { valid: true, value: numericValue, unit };
  }

  function convertAndRender() {
    const check = validateInput({ allowEmpty: false });
    if (!check.valid) {
      clearResults('Fix input error');
      return;
    }

    const { value, unit } = check;
    let celsius;
    let fahrenheit;
    let kelvin;

    if (unit === 'C') {
      celsius = value;
      fahrenheit = (celsius * 9) / 5 + 32;
      kelvin = celsius + 273.15;
    } else if (unit === 'F') {
      fahrenheit = value;
      celsius = ((fahrenheit - 32) * 5) / 9;
      kelvin = celsius + 273.15;
    } else {
      kelvin = value;
      celsius = kelvin - 273.15;
      fahrenheit = (celsius * 9) / 5 + 32;
    }

    resC.textContent = `${formatNumber(celsius)} °C`;
    resF.textContent = `${formatNumber(fahrenheit)} °F`;
    resK.textContent = `${formatNumber(kelvin)} K`;

    resultTiles.forEach((tile) => {
      tile.classList.toggle('active-source', tile.dataset.unit === unit);
    });

    updateThermalBadge(celsius);
    updateOutputVisibility();
  }

  // Real-time input validation on typing
  tempInput.addEventListener('input', () => {
    const check = validateInput({ allowEmpty: true });
    if (!check.valid) {
      clearResults(check.empty ? 'Enter a value' : 'Invalid input');
    }
  });

  // Update badge and re-validate/convert when unit radio changes
  unitRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      const unit = getSelectedInputUnit();
      inputUnitBadge.textContent = UNIT_SYMBOLS[unit];
      if (tempInput.value.trim() !== '') {
        convertAndRender();
      } else {
        clearError();
        clearResults();
      }
    });
  });

  // Update visible output tiles when display selector changes
  outputSelect.addEventListener('change', () => {
    updateOutputVisibility();
    if (tempInput.value.trim() !== '' && validateInput({ allowEmpty: true }).valid) {
      convertAndRender();
    }
  });

  // Convert button / Enter key submit
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    convertAndRender();
  });

  // Reset form
  resetBtn.addEventListener('click', () => {
    tempInput.value = '';
    clearError();
    clearResults();
    tempInput.focus();
  });

  updateOutputVisibility();
});

// ============================================
// SECTION 1: Grid Template Columns & Rows
// ============================================
const gridDemo1 = document.getElementById('gridDemo1');
const columnsInput = document.getElementById('columnsInput');
const rowsInput = document.getElementById('rowsInput');
const codeColumns = document.getElementById('codeColumns');
const codeRows = document.getElementById('codeRows');

// Reset Section 1
document.getElementById('resetSection1').addEventListener('click', function() {
  columnsInput.value = '1fr 1fr 1fr';
  rowsInput.value = 'auto';
  document.querySelectorAll('.preset-btn[data-columns]').forEach(b => b.classList.remove('active'));
  document.querySelector('.preset-btn[data-columns="1fr 1fr 1fr"]').classList.add('active');
  document.querySelectorAll('.rows-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.rows-btn[data-rows="auto"]').classList.add('active');
  updateColumnsRows();
});

// Column preset buttons
document.querySelectorAll('.preset-btn[data-columns]').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.preset-btn[data-columns]').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const value = this.dataset.columns;
    columnsInput.value = value;
    updateColumnsRows();
  });
});

// Row preset buttons
document.querySelectorAll('.rows-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.rows-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const value = this.dataset.rows;
    rowsInput.value = value;
    updateColumnsRows();
  });
});

// Input change handlers
columnsInput.addEventListener('input', updateColumnsRows);
rowsInput.addEventListener('input', updateColumnsRows);

function updateColumnsRows() {
  gridDemo1.style.gridTemplateColumns = columnsInput.value;
  gridDemo1.style.gridTemplateRows = rowsInput.value;
  codeColumns.textContent = columnsInput.value;
  codeRows.textContent = rowsInput.value;
}

// ============================================
// SECTION 2: Gap
// ============================================
const gridDemo2 = document.getElementById('gridDemo2');
const gapSlider = document.getElementById('gapSlider');
const gapValue = document.getElementById('gapValue');
const rowGapInput = document.getElementById('rowGapInput');
const colGapInput = document.getElementById('colGapInput');
const codeGap = document.getElementById('codeGap');

// Reset Section 2
document.getElementById('resetSection2').addEventListener('click', function() {
  gapSlider.value = 20;
  rowGapInput.value = 20;
  colGapInput.value = 20;
  gapValue.textContent = '20px';
  gridDemo2.style.gap = '20px';
  gridDemo2.style.rowGap = '';
  gridDemo2.style.columnGap = '';
  codeGap.textContent = '20px';
});

gapSlider.addEventListener('input', function() {
  const value = this.value + 'px';
  gapValue.textContent = value;
  gridDemo2.style.gap = value;
  rowGapInput.value = this.value;
  colGapInput.value = this.value;
  codeGap.textContent = value;
});

rowGapInput.addEventListener('input', updateSeparateGaps);
colGapInput.addEventListener('input', updateSeparateGaps);

function updateSeparateGaps() {
  const rowGap = rowGapInput.value + 'px';
  const colGap = colGapInput.value + 'px';
  gridDemo2.style.rowGap = rowGap;
  gridDemo2.style.columnGap = colGap;

  if (rowGapInput.value === colGapInput.value) {
    codeGap.textContent = rowGap;
    gapValue.textContent = rowGap;
  } else {
    codeGap.textContent = `${rowGap} ${colGap}`;
    gapValue.textContent = `${rowGap} ${colGap}`;
  }
}

// ============================================
// SECTION 3: Grid Placement
// ============================================
const gridDemo3 = document.getElementById('gridDemo3');
const ninjaItems = gridDemo3.querySelectorAll('.grid-item');
const itemSelectBtns = document.querySelectorAll('.item-select-btn');
const colStart = document.getElementById('colStart');
const colEnd = document.getElementById('colEnd');
const rowStart = document.getElementById('rowStart');
const rowEnd = document.getElementById('rowEnd');
const codePlacementCol = document.getElementById('codePlacementCol');
const codePlacementRow = document.getElementById('codePlacementRow');

let selectedNinjaIndex = 0;

// Store each ninja's placement
let ninjaplacements = [
  { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto' },
  { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto' },
  { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto' },
  { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto' }
];

// Reset Section 3
document.getElementById('resetSection3').addEventListener('click', function() {
  // Reset all ninja placements
  ninjaplacements = [
    { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto' },
    { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto' },
    { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto' },
    { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto' }
  ];

  // Reset all ninja styles
  ninjaItems.forEach(ninja => {
    ninja.style.gridColumn = 'auto';
    ninja.style.gridRow = 'auto';
    ninja.classList.remove('selected');
  });

  // Select first ninja
  selectedNinjaIndex = 0;
  ninjaItems[0].classList.add('selected');
  itemSelectBtns.forEach((b, i) => {
    b.classList.remove('active');
    b.style.background = 'rgba(255, 255, 255, 0.1)';
  });
  itemSelectBtns[0].classList.add('active');
  itemSelectBtns[0].style.background = ninjaColors[0];

  // Reset dropdowns
  colStart.value = 'auto';
  colEnd.value = 'auto';
  rowStart.value = 'auto';
  rowEnd.value = 'auto';

  // Reset code selector name
  document.getElementById('ninjaSelector').textContent = '.red-ninja';

  updatePlacementDisplay();
});

const ninjaNames = ['red-ninja', 'green-ninja', 'purple-ninja', 'orange-ninja'];
const ninjaColors = ['rgba(230,57,70,0.2)', 'rgba(42,157,143,0.2)', 'rgba(157,78,221,0.2)', 'rgba(247,127,0,0.2)'];

itemSelectBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    itemSelectBtns.forEach((b, i) => {
      b.classList.remove('active');
      b.style.background = 'rgba(255, 255, 255, 0.1)';
    });
    this.classList.add('active');

    ninjaItems.forEach(item => item.classList.remove('selected'));
    selectedNinjaIndex = parseInt(this.dataset.item);
    ninjaItems[selectedNinjaIndex].classList.add('selected');

    // Update button background
    this.style.background = ninjaColors[selectedNinjaIndex];

    // Update code selector name
    document.getElementById('ninjaSelector').textContent = '.' + ninjaNames[selectedNinjaIndex];

    // Load this ninja's current values
    const placement = ninjaplacements[selectedNinjaIndex];
    colStart.value = placement.colStart;
    colEnd.value = placement.colEnd;
    rowStart.value = placement.rowStart;
    rowEnd.value = placement.rowEnd;
    updatePlacementDisplay();
  });
});

colStart.addEventListener('change', updateNinjaPlacement);
colEnd.addEventListener('change', updateNinjaPlacement);
rowStart.addEventListener('change', updateNinjaPlacement);
rowEnd.addEventListener('change', updateNinjaPlacement);

function updateNinjaPlacement() {
  const ninja = ninjaItems[selectedNinjaIndex];
  const placement = ninjaplacements[selectedNinjaIndex];

  placement.colStart = colStart.value;
  placement.colEnd = colEnd.value;
  placement.rowStart = rowStart.value;
  placement.rowEnd = rowEnd.value;

  // Build grid-column value
  if (placement.colStart === 'auto' && placement.colEnd === 'auto') {
    ninja.style.gridColumn = 'auto';
  } else if (placement.colEnd === 'auto') {
    ninja.style.gridColumn = placement.colStart;
  } else {
    ninja.style.gridColumn = `${placement.colStart} / ${placement.colEnd}`;
  }

  // Build grid-row value
  if (placement.rowStart === 'auto' && placement.rowEnd === 'auto') {
    ninja.style.gridRow = 'auto';
  } else if (placement.rowEnd === 'auto') {
    ninja.style.gridRow = placement.rowStart;
  } else {
    ninja.style.gridRow = `${placement.rowStart} / ${placement.rowEnd}`;
  }

  updatePlacementDisplay();
}

function updatePlacementDisplay() {
  const placement = ninjaplacements[selectedNinjaIndex];

  document.getElementById('colStartVal').textContent = placement.colStart;
  document.getElementById('colEndVal').textContent = placement.colEnd;
  document.getElementById('rowStartVal').textContent = placement.rowStart;
  document.getElementById('rowEndVal').textContent = placement.rowEnd;

  // Update code display
  let colValue = 'auto';
  let rowValue = 'auto';

  if (placement.colStart !== 'auto' || placement.colEnd !== 'auto') {
    colValue = placement.colEnd === 'auto' ? placement.colStart : `${placement.colStart} / ${placement.colEnd}`;
  }

  if (placement.rowStart !== 'auto' || placement.rowEnd !== 'auto') {
    rowValue = placement.rowEnd === 'auto' ? placement.rowStart : `${placement.rowStart} / ${placement.rowEnd}`;
  }

  codePlacementCol.textContent = colValue;
  codePlacementRow.textContent = rowValue;
}

// ============================================
// SECTION 4: Grid Template Areas
// ============================================
const gridDemo4 = document.getElementById('gridDemo4');
const areasInput = document.getElementById('areasInput');
const codeAreas = document.getElementById('codeAreas');
const areaPresets = document.querySelectorAll('.area-preset');

// Reset Section 4
document.getElementById('resetSection4').addEventListener('click', function() {
  areasInput.value = '"header header header"\n"sidebar main main"\n"footer footer footer"';
  areaPresets.forEach(b => b.classList.remove('active'));
  document.querySelector('.area-preset[data-areas*="header header header"]').classList.add('active');

  // Remove aside if it exists
  const asideEl = gridDemo4.querySelector('[style*="grid-area: aside"]');
  if (asideEl) asideEl.remove();

  updateGridAreas();
});

areaPresets.forEach(btn => {
  btn.addEventListener('click', function() {
    areaPresets.forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const areas = this.dataset.areas;
    areasInput.value = areas.replace(/" "/g, '"\n"');
    updateGridAreas();
  });
});

areasInput.addEventListener('input', updateGridAreas);

function updateGridAreas() {
  const areasValue = areasInput.value.trim();

  // Parse the areas to determine structure
  const lines = areasValue.split('\n').map(line => line.trim()).filter(line => line);

  // Apply to grid
  gridDemo4.style.gridTemplateAreas = lines.join(' ');

  // Count unique areas and columns
  const firstLine = lines[0] || '';
  const areaNames = firstLine.replace(/"/g, '').split(/\s+/);
  const numCols = areaNames.length;

  // Update columns based on area count
  if (numCols === 2) {
    gridDemo4.style.gridTemplateColumns = '200px 1fr';
  } else if (numCols === 3) {
    gridDemo4.style.gridTemplateColumns = '200px 1fr 1fr';
  } else {
    gridDemo4.style.gridTemplateColumns = `repeat(${numCols}, 1fr)`;
  }

  // Check for 'aside' area and show/hide it
  const allAreas = areasValue.replace(/"/g, '').split(/\s+/);
  const hasAside = allAreas.includes('aside');

  // Handle aside element
  let asideEl = gridDemo4.querySelector('[style*="grid-area: aside"]');
  if (hasAside && !asideEl) {
    asideEl = document.createElement('div');
    asideEl.className = 'grid-item ninja-item';
    asideEl.style.cssText = 'grid-area: aside; background: linear-gradient(145deg, #9d4edd, #7b2cbf);';
    asideEl.innerHTML = '🎎<span class="area-name">aside</span>';
    gridDemo4.appendChild(asideEl);
  } else if (!hasAside && asideEl) {
    asideEl.remove();
  }

  // Update code display
  const formattedAreas = lines.map(line => '    ' + line).join('\n');
  codeAreas.innerHTML = formattedAreas;
}

// Initialize
updateColumnsRows();
updatePlacementDisplay();

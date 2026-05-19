const colors = [
  "#4d84ff",
  "#67ff84",
  "#ff7c98",
  "#ffc14d",
  "#9b6dff",
  "#00d4ff",
  "#ff914d"
];

let selections = [10, 9, 8];

function renderSelections(){

  const wrapper = document.getElementById('selectionWrapper');

  wrapper.innerHTML = '';

  selections.forEach((value,index)=>{

    const card = document.createElement('div');

    card.className = 'selection';

    /* COR DINÂMICA */
    card.style.setProperty(
      '--color',
      colors[index % colors.length]
    );

    card.innerHTML = `
      <button onclick="removeSelection(${index})">×</button>

      <div class="range-area">

        <span class="range-value" id="value-${index}">
          ${value}
        </span>

        <input
          type="range"
          min="1"
          max="20"
          value="${value}"
          class="range-slider"
          oninput="updateSlider(${index}, this.value)"
        >

      </div>

      <label>${index + 1}º Seleção</label>
    `;

    wrapper.appendChild(card);

    if(index < selections.length - 1){

      const mult = document.createElement('div');

      mult.className = 'multiply';

      mult.innerHTML = '×';

      wrapper.appendChild(mult);
    }

  });

  calculate();
}

function updateValue(index,value){

  selections[index] = Number(value);

  calculate();
}

function addSelection(){

  const last = selections[selections.length - 1] || 1;

  selections.push(last - 1 > 0 ? last - 1 : 1);

  renderSelections();
}

function removeSelection(index){

  if(selections.length <= 1) return;

  selections.splice(index,1);

  renderSelections();
}

function calculate(){

  const total = selections.reduce((acc,val)=> acc * val,1);

  document.getElementById('resultado').innerText =
    total.toLocaleString('pt-BR');

  document.getElementById('formulaText').innerText =
    `${selections.join(' × ')} = ${total.toLocaleString('pt-BR')}`;
}

function resetSelections(){

  selections = [10,9,8];

  renderSelections();
}

function updateSlider(index, value){

  selections[index] = Number(value);

  document.getElementById(`value-${index}`).innerText = value;

  calculate();
}

renderSelections();
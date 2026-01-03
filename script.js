// -------- LOGIN --------
const correctPassword = "guerreraskpop";
const loginBtn = document.getElementById("login-btn");
const passwordInput = document.getElementById("password-input");
const loginMsg = document.getElementById("login-msg");
const loginContainer = document.getElementById("login-container");
const mainContainer = document.getElementById("main-container");

loginBtn.addEventListener("click", () => {
  if(passwordInput.value === correctPassword){
    loginContainer.classList.add("hidden");
    mainContainer.classList.remove("hidden");
  } else {
    loginMsg.textContent = "Password incorrecto";
    loginMsg.style.color = "red";
  }
});

// -------- TABS --------
const tabs = document.querySelectorAll(".tab-btn");
const tabContent = document.getElementById("tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    loadTab(tab.dataset.tab);
  });
});

// -------- RUTINA --------
const routine = [
  {
    dia: "Lunes",
    tipo: "Glúteos + Respiraciones",
    ejercicios: [
      { nombre: "Sentadillas", repeticiones: "12 × 3", instrucciones: "Pies abiertos, baja como sentarte, sube apretando glúteos" },
      { nombre: "Puente de glúteos", repeticiones: "15 × 3", instrucciones: "Acostada boca arriba, levanta cadera, aprieta arriba" },
      { nombre: "Patadas atrás", repeticiones: "12 por pierna × 3", instrucciones: "En cuatro apoyos, empuja talón atrás, espalda recta" },
      { nombre: "Respiraciones", repeticiones: "3 rondas", instrucciones: "Inhala nariz 4 s, exhala boca 6–8 s, sin aire 15 s, panza entra sola, descansar 30 s" }
    ]
  },
  {
    dia: "Martes",
    tipo: "Respiraciones + Busto",
    ejercicios: [
      { nombre: "Respiraciones", repeticiones: "3 rondas", instrucciones: "Inhala 4 s, exhala 6–8 s, sin aire 15 s, pecho abierto" },
      { nombre: "Flexiones en la pared", repeticiones: "12 × 3", instrucciones: "Manos a la altura del pecho, acerca y empuja" },
      { nombre: "Abrir y cerrar brazos", repeticiones: "15 × 3", instrucciones: "Cierra como abrazo, aprieta pecho" },
      { nombre: "Estiramiento pecho", repeticiones: "30 s × 3", instrucciones: "Manos atrás, saca pecho, respira profundo" }
    ]
  },
  {
    dia: "Miércoles",
    tipo: "Glúteos + Respiraciones",
    ejercicios: [
      { nombre: "Sentadillas", repeticiones: "12 × 3", instrucciones: "Pies abiertos, baja como sentarte, sube apretando glúteos" },
      { nombre: "Puente de glúteos", repeticiones: "15 × 3", instrucciones: "Acostada boca arriba, levanta cadera, aprieta arriba" },
      { nombre: "Patadas atrás", repeticiones: "12 por pierna × 3", instrucciones: "En cuatro apoyos, empuja talón atrás, espalda recta" },
      { nombre: "Respiraciones", repeticiones: "3 rondas", instrucciones: "Inhala nariz 4 s, exhala boca 6–8 s, sin aire 15 s, panza entra sola, descansar 30 s" }
    ]
  },
  {
    dia: "Jueves",
    tipo: "Respiraciones + Busto",
    ejercicios: [
      { nombre: "Respiraciones", repeticiones: "3 rondas", instrucciones: "Inhala 4 s, exhala 6–8 s, sin aire 15 s, pecho abierto" },
      { nombre: "Flexiones en la pared", repeticiones: "12 × 3", instrucciones: "Manos a la altura del pecho, acerca y empuja" },
      { nombre: "Abrir y cerrar brazos", repeticiones: "15 × 3", instrucciones: "Cierra como abrazo, aprieta pecho" },
      { nombre: "Estiramiento pecho", repeticiones: "30 s × 3", instrucciones: "Manos atrás, saca pecho, respira profundo" }
    ]
  },
  {
    dia: "Viernes",
    tipo: "Glúteos + Respiraciones",
    ejercicios: [
      { nombre: "Sentadillas", repeticiones: "12 × 3", instrucciones: "Pies abiertos, baja como sentarte, sube apretando glúteos" },
      { nombre: "Puente de glúteos", repeticiones: "15 × 3", instrucciones: "Acostada boca arriba, levanta cadera, aprieta arriba" },
      { nombre: "Patadas atrás", repeticiones: "12 por pierna × 3", instrucciones: "En cuatro apoyos, empuja talón atrás, espalda recta" },
      { nombre: "Respiraciones", repeticiones: "3 rondas", instrucciones: "Inhala nariz 4 s, exhala boca 6–8 s, sin aire 15 s, panza entra sola, descansar 30 s" }
    ]
  },
  {
    dia: "Sábado",
    tipo: "Caminata",
    ejercicios: [
      { nombre: "Caminata suave", repeticiones: "20–30 min", instrucciones: "Caminar relajada, espalda recta, brazos sueltos" }
    ]
  },
  {
    dia: "Domingo",
    tipo: "Descanso",
    ejercicios: [
      { nombre: "—", repeticiones: "—", instrucciones: "Descanso total, solo estiramientos suaves si quieres" }
    ]
  }
];

// -------- FUNCIONES --------
function loadTab(tabName){
  tabContent.innerHTML = "";

  if(tabName === "rutina"){
    routine.forEach(diaObj => {
      const daySection = document.createElement("div");
      daySection.className = "day-section";

      const header = document.createElement("div");
      header.className = "day-header";
      header.textContent = `${diaObj.dia} - ${diaObj.tipo}`;
      daySection.appendChild(header);

      const table = document.createElement("table");
      const thead = document.createElement("thead");
      thead.innerHTML = `<tr>
        <th>Ejercicio</th>
        <th>Repeticiones / Series</th>
        <th>Instrucciones</th>
      </tr>`;
      table.appendChild(thead);

      const tbody = document.createElement("tbody");
      diaObj.ejercicios.forEach(ej => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${ej.nombre}</td>
                        <td>${ej.repeticiones}</td>
                        <td class="instructions">${ej.instrucciones}</td>`;
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      daySection.appendChild(table);
      tabContent.appendChild(daySection);
    });
  }

  else if(tabName === "control"){
    const addBtn = document.createElement("button");
    addBtn.textContent = "Agregar fila";
    addBtn.style.marginBottom = "10px";
    addBtn.style.padding = "5px 10px";
    addBtn.style.cursor = "pointer";
    tabContent.appendChild(addBtn);

    const controlDiv = document.createElement("div");
    controlDiv.innerHTML = `
      <table id="control-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Hice?</th>
            <th>Glúteo (cm)</th>
            <th>Cintura (cm)</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    `;
    tabContent.appendChild(controlDiv);

    const tbody = document.querySelector("#control-table tbody");

    function generateDates2025(){
      let dates = [];
      let date = new Date("2025-01-01");
      while(date.getFullYear() === 2025){
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth()+1).padStart(2,'0');
        const dd = String(date.getDate()).padStart(2,'0');
        dates.push(`${yyyy}-${mm}-${dd}`);
        date.setDate(date.getDate()+1);
      }
      return dates;
    }

    const savedData = JSON.parse(localStorage.getItem("controlData")) || [];
    if(savedData.length > 0){
      savedData.forEach(d => addRow(d.fecha, d.hecho, d.gluteo, d.cintura));
    } else {
      const dates = generateDates2025();
      dates.forEach(d => addRow(d, false, "", ""));
    }

    function addRow(fecha, hecho=false, gluteo="", cintura=""){
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><input type="date" value="${fecha}"></td>
        <td><input type="checkbox" ${hecho ? "checked" : ""}></td>
        <td><input type="number" value="${gluteo}"></td>
        <td><input type="number" value="${cintura}"></td>
      `;
      tr.querySelectorAll("input").forEach(inp => {
        inp.addEventListener("change", saveData);
      });
      tbody.appendChild(tr);
    }

    addBtn.addEventListener("click", () => addRow("", false, "", ""));

    function saveData(){
      const rows = tbody.querySelectorAll("tr");
      const data = [];
      rows.forEach(r => {
        const inputs = r.querySelectorAll("input");
        data.push({
          fecha: inputs[0].value,
          hecho: inputs[1].checked,
          gluteo: inputs[2].value,
          cintura: inputs[3].value
        });
      });
      localStorage.setItem("controlData", JSON.stringify(data));
    }
  }
}

// Cargar rutina por defecto
loadTab("rutina");

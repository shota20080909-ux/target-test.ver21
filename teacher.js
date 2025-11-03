const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");
const unitSelect = document.getElementById("unitSelect");

function loadUnits() {
  const units = JSON.parse(localStorage.getItem("units") || "{}");
  unitSelect.innerHTML = "";
  Object.keys(units).forEach(u => {
    const opt = document.createElement("option");
    opt.value = u;
    opt.textContent = u;
    unitSelect.appendChild(opt);
  });
}

function saveUnit() {
  const name = document.getElementById("unitName").value.trim();
  const data = document.getElementById("wordInput").value.trim().split("\n");
  if (!name || data.length === 0) {
    alert("単元名と単語リストを入力してください。");
    return;
  }

  const obj = {};
  data.forEach(line => {
    const [jp, en] = line.split("=");
    if (jp && en) obj[jp.trim()] = en.trim();
  });

  const units = JSON.parse(localStorage.getItem("units") || "{}");
  units[name] = obj;
  localStorage.setItem("units", JSON.stringify(units));

  alert(`単元「${name}」を保存しました！`);
  document.getElementById("unitName").value = "";
  document.getElementById("wordInput").value = "";
  loadUnits();
}

function deleteUnit() {
  const name = unitSelect.value;
  if (!name) return alert("削除する単元を選んでください。");

  if (!confirm(`単元「${name}」を削除しますか？`)) return;

  const units = JSON.parse(localStorage.getItem("units") || "{}");
  delete units[name];
  localStorage.setItem("units", JSON.stringify(units));
  loadUnits();
}

saveBtn.addEventListener("click", saveUnit);
deleteBtn.addEventListener("click", deleteUnit);

loadUnits();
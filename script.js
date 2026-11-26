document.addEventListener("DOMContentLoaded", initApp);

const stateSempoa = {
    kolom: 9,
    heaven: Array(9).fill(false),
    earth: Array(9).fill(0)
};

function initApp() {
    setupNavigasiMenu();
    setupModulKalkulator();
    setupModulBangunDatar();
    setupModulDeret();
    setupModulPersamaan();
    setupModulPertidaksamaan();
    setupModulMatriks();
    setupModulSempoa();
}

function setupNavigasiMenu() {
    const inputMenu = document.getElementById("pilihanMenu");
    const btnMenu = document.getElementById("btnPilihMenu");

    btnMenu.addEventListener("click", () => bukaMenu(inputMenu.value));
    inputMenu.addEventListener("keypress", (e) => {
        if (e.key === "Enter") bukaMenu(inputMenu.value);
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const nomor = btn.getAttribute("data-menu");
            inputMenu.value = nomor;
            bukaMenu(nomor);
        });
    });
}

function bukaMenu(nomorStr) {
    const nomor = parseInt(nomorStr);
    const errorEl = document.getElementById("errorMenu");
    errorEl.textContent = "";

    if (isNaN(nomor) || nomor < 1 || nomor > 7) {
        errorEl.textContent = "Masukkan angka valid antara 1 hingga 7.";
        return;
    }

    document.querySelectorAll(".modul-panel").forEach((el) => el.classList.add("hidden"));
    document.getElementById(`modul-${nomor}`).classList.remove("hidden");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
        btn.classList.toggle("active", parseInt(btn.getAttribute("data-menu")) === nomor);
    });
}

function tampilkanOutput(idElemen, html, isError = false) {
    const el = document.getElementById(idElemen);
    el.classList.remove("hidden", "error");
    if (isError) el.classList.add("error");
    el.innerHTML = html;
}

function setupModulKalkulator() {
    document.querySelectorAll("#tabsKalkulator .sub-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            document.querySelectorAll("#tabsKalkulator .sub-tab").forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            document.querySelectorAll("#modul-1 .sub-panel").forEach((p) => p.classList.add("hidden"));
            document.getElementById(tab.getAttribute("data-sub")).classList.remove("hidden");
        });
    });

    document.getElementById("btnHitungCalcDasar").addEventListener("click", prosesKalkulatorDasar);
    document.getElementById("btnHitungPecahan").addEventListener("click", prosesKalkulatorPecahan);
    document.getElementById("btnHitungHimpunan").addEventListener("click", prosesKalkulatorHimpunan);
}

function hitungFaktorial(n) {
    if (n < 0 || !Number.isInteger(n)) return null;
    if (n > 170) return Infinity;
    let hasil = 1;
    for (let i = 2; i <= n; i++) hasil *= i;
    return hasil;
}

function prosesKalkulatorDasar() {
    const a = parseFloat(document.getElementById("calcA").value);
    const b = parseFloat(document.getElementById("calcB").value);
    const op = document.getElementById("calcOp").value;

    if (isNaN(a)) {
        tampilkanOutput("resCalcDasar", "Nilai A wajib diisi.", true);
        return;
    }

    const butuhB = !["sqrt", "fact"].includes(op);
    if (butuhB && isNaN(b)) {
        tampilkanOutput("resCalcDasar", "Nilai B wajib diisi untuk operasi ini.", true);
        return;
    }

    let hasil;
    let ekspresi = "";

    switch (op) {
        case "+": hasil = a + b; ekspresi = `${a} + ${b}`; break;
        case "-": hasil = a - b; ekspresi = `${a} - ${b}`; break;
        case "*": hasil = a * b; ekspresi = `${a} × ${b}`; break;
        case "/":
            if (b === 0) return tampilkanOutput("resCalcDasar", "Pembagian dengan 0 tidak terdefinisi.", true);
            hasil = a / b; ekspresi = `${a} ÷ ${b}`; break;
        case "mod":
            if (b === 0) return tampilkanOutput("resCalcDasar", "Modulo dengan 0 tidak valid.", true);
            hasil = a % b; ekspresi = `${a} mod ${b}`; break;
        case "pow": hasil = Math.pow(a, b); ekspresi = `${a}^${b}`; break;
        case "root":
            if (b === 0) return tampilkanOutput("resCalcDasar", "Derajat akar tidak boleh 0.", true);
            hasil = Math.pow(a, 1 / b); ekspresi = `Akar pangkat-${b} dari ${a}`; break;
        case "sqrt":
            if (a < 0) return tampilkanOutput("resCalcDasar", "Akar kuadrat bilangan negatif menghasilkan bilangan imajiner.", true);
            hasil = Math.sqrt(a); ekspresi = `√${a}`; break;
        case "percent": hasil = (a / 100) * b; ekspresi = `${a}% × ${b}`; break;
        case "fact":
            hasil = hitungFaktorial(a);
            if (hasil === null) return tampilkanOutput("resCalcDasar", "Faktorial hanya berlaku untuk bilangan bulat non-negatif.", true);
            ekspresi = `${a}!`; break;
        case "log":
            if (a <= 0 || b <= 0 || b === 1) return tampilkanOutput("resCalcDasar", "Syarat logaritma: A > 0, B > 0, dan B ≠ 1.", true);
            hasil = Math.log(a) / Math.log(b); ekspresi = `log_${b}(${a})`; break;
    }

    const formatHasil = Number.isFinite(hasil) ? Number(hasil.toFixed(8)) : hasil;
    tampilkanOutput("resCalcDasar", `<div class="text-slate-400 text-xs">${ekspresi}</div><div class="text-xl font-bold text-white mt-1">= ${formatHasil}</div>`);
}

function cariFPB(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
        let t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function prosesKalkulatorPecahan() {
    const n1 = parseInt(document.getElementById("pecNum1").value);
    const d1 = parseInt(document.getElementById("pecDen1").value);
    const n2 = parseInt(document.getElementById("pecNum2").value);
    const d2 = parseInt(document.getElementById("pecDen2").value);
    const op = document.getElementById("pecOp").value;

    if ([n1, d1, n2, d2].some(isNaN)) {
        return tampilkanOutput("resCalcPecahan", "Lengkapi seluruh pembilang dan penyebut.", true);
    }
    if (d1 === 0 || d2 === 0) {
        return tampilkanOutput("resCalcPecahan", "Penyebut pecahan tidak boleh bernilai 0.", true);
    }

    let resNum, resDen;
    if (op === "+") {
        resNum = n1 * d2 + n2 * d1;
        resDen = d1 * d2;
    } else if (op === "-") {
        resNum = n1 * d2 - n2 * d1;
        resDen = d1 * d2;
    } else if (op === "*") {
        resNum = n1 * n2;
        resDen = d1 * d2;
    } else {
        if (n2 === 0) return tampilkanOutput("resCalcPecahan", "Tidak dapat membagi dengan pecahan bernilai 0.", true);
        resNum = n1 * d2;
        resDen = d1 * n2;
    }

    if (resDen < 0) {
        resNum = -resNum;
        resDen = -resDen;
    }

    const fpb = cariFPB(resNum, resDen);
    const simNum = resNum / fpb;
    const simDen = resDen / fpb;
    const desimal = Number((simNum / simDen).toFixed(6));

    tampilkanOutput(
        "resCalcPecahan",
        `<div>Bentuk Awal: <strong>${resNum}/${resDen}</strong></div>` +
        `<div class="text-lg font-bold text-white mt-1">Pecahan Sederhana: ${simDen === 1 ? simNum : `${simNum}/${simDen}`} <span class="text-xs font-normal text-indigo-300">(Desimal: ${desimal})</span></div>`
    );
}

function parseHimpunan(str) {
    return [...new Set(str.split(",").map((s) => s.trim()).filter((s) => s !== ""))];
}

function prosesKalkulatorHimpunan() {
    const a = parseHimpunan(document.getElementById("setA").value);
    const b = parseHimpunan(document.getElementById("setB").value);

    const gabungan = [...new Set([...a, ...b])];
    const irisan = a.filter((x) => b.includes(x));
    const selisihAB = a.filter((x) => !b.includes(x));
    const selisihBA = b.filter((x) => !a.includes(x));
    const bedaSetangkup = [...selisihAB, ...selisihBA];

    const formatSet = (arr) => `{ ${arr.length ? arr.join(", ") : "∅"} }`;

    tampilkanOutput(
        "resCalcHimpunan",
        `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">` +
        `<div><strong>Gabungan (A ∪ B):</strong> ${formatSet(gabungan)}</div>` +
        `<div><strong>Irisan (A ∩ B):</strong> ${formatSet(irisan)}</div>` +
        `<div><strong>Selisih (A − B):</strong> ${formatSet(selisihAB)}</div>` +
        `<div><strong>Selisih (B − A):</strong> ${formatSet(selisihBA)}</div>` +
        `<div class="sm:col-span-2"><strong>Beda Setangkup (A Δ B):</strong> ${formatSet(bedaSetangkup)}</div>` +
        `</div>`
    );
}

const configBangun = {
    persegi: { label: "Persegi", fields: [{ id: "s", label: "Panjang Sisi (s)" }], rumus: "s × s" },
    persegi_panjang: { label: "Persegi Panjang", fields: [{ id: "p", label: "Panjang (p)" }, { id: "l", label: "Lebar (l)" }], rumus: "p × l" },
    segitiga: { label: "Segitiga", fields: [{ id: "a", label: "Alas (a)" }, { id: "t", label: "Tinggi (t)" }], rumus: "½ × a × t" },
    lingkaran: { label: "Lingkaran", fields: [{ id: "r", label: "Jari-jari (r)" }], rumus: "π × r²" },
    trapesium: { label: "Trapesium", fields: [{ id: "a", label: "Sisi Atas (a)" }, { id: "b", label: "Sisi Bawah (b)" }, { id: "t", label: "Tinggi (t)" }], rumus: "½ × (a + b) × t" },
    jajargenjang: { label: "Jajargenjang", fields: [{ id: "a", label: "Alas (a)" }, { id: "t", label: "Tinggi (t)" }], rumus: "a × t" },
    belahketupat: { label: "Belah Ketupat", fields: [{ id: "d1", label: "Diagonal 1 (d₁)" }, { id: "d2", label: "Diagonal 2 (d₂)" }], rumus: "½ × d₁ × d₂" },
    layang_layang: { label: "Layang-Layang", fields: [{ id: "d1", label: "Diagonal 1 (d₁)" }, { id: "d2", label: "Diagonal 2 (d₂)" }], rumus: "½ × d₁ × d₂" },
    oval: { label: "Oval (Elips)", fields: [{ id: "a", label: "Sumbu Semi-Mayor (a)" }, { id: "b", label: "Sumbu Semi-Minor (b)" }], rumus: "π × a × b" }
};

function setupModulBangunDatar() {
    const select = document.getElementById("pilihBangun");
    select.addEventListener("change", renderFormBangunDatar);
    document.getElementById("btnHitungBangun").addEventListener("click", prosesLuasBangunDatar);
    renderFormBangunDatar();
}

function renderFormBangunDatar() {
    const jenis = document.getElementById("pilihBangun").value;
    const container = document.getElementById("formBangunDinamis");
    const cfg = configBangun[jenis];

    container.innerHTML = cfg.fields.map((f) => `
        <div>
            <label class="block text-xs font-medium text-slate-400 mb-1.5">${f.label}</label>
            <input type="number" step="any" id="bd_${f.id}" placeholder="Masukkan nilai..." class="input-field">
        </div>
    `).join("");
    document.getElementById("resBangun").classList.add("hidden");
}

function hitungGeometri(jenis, val) {
    switch (jenis) {
        case "persegi": return val.s * val.s;
        case "persegi_panjang": return val.p * val.l;
        case "segitiga": return 0.5 * val.a * val.t;
        case "lingkaran": return Math.PI * val.r * val.r;
        case "trapesium": return 0.5 * (val.a + val.b) * val.t;
        case "jajargenjang": return val.a * val.t;
        case "belahketupat":
        case "layang_layang": return 0.5 * val.d1 * val.d2;
        case "oval": return Math.PI * val.a * val.b;
    }
}

function prosesLuasBangunDatar() {
    const jenis = document.getElementById("pilihBangun").value;
    const cfg = configBangun[jenis];
    const nilai = {};

    for (const f of cfg.fields) {
        const v = parseFloat(document.getElementById(`bd_${f.id}`).value);
        if (isNaN(v) || v <= 0) {
            return tampilkanOutput("resBangun", `Nilai ${f.label} harus lebih besar dari 0.`, true);
        }
        nilai[f.id] = v;
    }

    const luas = Number(hitungGeometri(jenis, nilai).toFixed(4));
    tampilkanOutput(
        "resBangun",
        `<div class="text-xs text-slate-400">Bangun: ${cfg.label} | Rumus: ${cfg.rumus}</div>` +
        `<div class="text-xl font-bold text-white mt-1">Luas = ${luas} satuan luas</div>`
    );
}

function setupModulDeret() {
    const select = document.getElementById("jenisDeretUtama");
    select.addEventListener("change", renderFormDeret);
    document.getElementById("btnHitungDeret").addEventListener("click", prosesDeret);
    renderFormDeret();
}

function renderFormDeret() {
    const jenis = document.getElementById("jenisDeretUtama").value;
    const container = document.getElementById("formDeretDinamis");

    if (jenis === "angka") {
        container.innerHTML = `
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Batas Awal</label>
                <input type="number" id="deretAwal" placeholder="Contoh: 1" class="input-field">
            </div>
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Batas Akhir</label>
                <input type="number" id="deretAkhir" placeholder="Contoh: 25" class="input-field">
            </div>
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Filter Angka</label>
                <select id="deretFilter" class="input-field">
                    <option value="semua">Semua Bilangan</option>
                    <option value="genap">Bilangan Genap</option>
                    <option value="ganjil">Bilangan Ganjil</option>
                </select>
            </div>
        `;
    } else if (jenis === "aritmatika") {
        container.innerHTML = `
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Suku Pertama (a)</label>
                <input type="number" step="any" id="aritA" placeholder="Contoh: 3" class="input-field">
            </div>
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Beda (b)</label>
                <input type="number" step="any" id="aritB" placeholder="Contoh: 4" class="input-field">
            </div>
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Banyak Suku (n)</label>
                <input type="number" id="aritN" min="1" max="200" placeholder="Contoh: 10" class="input-field">
            </div>
        `;
    } else {
        container.innerHTML = `
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Suku Pertama (a)</label>
                <input type="number" step="any" id="geoA" placeholder="Contoh: 2" class="input-field">
            </div>
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Rasio (r)</label>
                <input type="number" step="any" id="geoR" placeholder="Contoh: 3" class="input-field">
            </div>
            <div>
                <label class="block text-xs font-medium text-slate-400 mb-1.5">Banyak Suku (n)</label>
                <input type="number" id="geoN" min="1" max="50" placeholder="Contoh: 8" class="input-field">
            </div>
        `;
    }
    document.getElementById("resDeret").classList.add("hidden");
}

function prosesDeret() {
    const jenis = document.getElementById("jenisDeretUtama").value;

    if (jenis === "angka") {
        const awal = parseInt(document.getElementById("deretAwal").value);
        const akhir = parseInt(document.getElementById("deretAkhir").value);
        const filter = document.getElementById("deretFilter").value;
        if (isNaN(awal) || isNaN(akhir) || awal > akhir) {
            return tampilkanOutput("resDeret", "Pastikan batas awal ≤ batas akhir.", true);
        }
        const arr = [];
        let sum = 0;
        for (let i = awal; i <= akhir; i++) {
            if (filter === "genap" && i % 2 !== 0) continue;
            if (filter === "ganjil" && i % 2 === 0) continue;
            arr.push(i);
            sum += i;
        }
        tampilkanOutput("resDeret", `<div><strong>Barisan:</strong> ${arr.join(", ")}</div><div class="mt-1"><strong>Banyak Suku:</strong> ${arr.length} | <strong>Jumlah Total:</strong> ${sum}</div>`);
    } else if (jenis === "aritmatika") {
        const a = parseFloat(document.getElementById("aritA").value);
        const b = parseFloat(document.getElementById("aritB").value);
        const n = parseInt(document.getElementById("aritN").value);
        if (isNaN(a) || isNaN(b) || isNaN(n) || n < 1) {
            return tampilkanOutput("resDeret", "Masukkan nilai a, b, dan n (n ≥ 1) dengan benar.", true);
        }
        const suku = Array.from({ length: n }, (_, i) => Number((a + i * b).toFixed(4)));
        const un = suku[n - 1];
        const sn = Number(((n / 2) * (2 * a + (n - 1) * b)).toFixed(4));
        tampilkanOutput("resDeret", `<div><strong>Deret Aritmatika:</strong> ${suku.join(" + ")}</div><div class="mt-1"><strong>Suku ke-${n} (Uₙ):</strong> ${un} | <strong>Jumlah (Sₙ):</strong> ${sn}</div>`);
    } else {
        const a = parseFloat(document.getElementById("geoA").value);
        const r = parseFloat(document.getElementById("geoR").value);
        const n = parseInt(document.getElementById("geoN").value);
        if (isNaN(a) || isNaN(r) || isNaN(n) || n < 1) {
            return tampilkanOutput("resDeret", "Masukkan nilai a, r, dan n (n ≥ 1) dengan benar.", true);
        }
        const suku = Array.from({ length: n }, (_, i) => Number((a * Math.pow(r, i)).toFixed(4)));
        const un = suku[n - 1];
        const sn = r === 1 ? a * n : Number((a * (Math.pow(r, n) - 1) / (r - 1)).toFixed(4));
        tampilkanOutput("resDeret", `<div><strong>Deret Geometri:</strong> ${suku.join(" + ")}</div><div class="mt-1"><strong>Suku ke-${n} (Uₙ):</strong> ${un} | <strong>Jumlah (Sₙ):</strong> ${sn}</div>`);
    }
}

function getNamaVariabel(n) {
    if (n === 2) return ["x", "y"];
    if (n === 3) return ["x", "y", "z"];
    return Array.from({ length: n }, (_, i) => `x${i + 1}`);
}

function setupModulPersamaan() {
    const select = document.getElementById("jumlahVarPersamaan");
    select.addEventListener("change", renderGridPersamaan);
    document.getElementById("btnContohPersamaan").addEventListener("click", isiContohPersamaan);
    document.getElementById("btnHitungPersamaan").addEventListener("click", prosesPersamaanLinear);
    renderGridPersamaan();
}

function renderGridPersamaan() {
    const n = parseInt(document.getElementById("jumlahVarPersamaan").value);
    const vars = getNamaVariabel(n);
    const container = document.getElementById("gridPersamaan");

    let html = "";
    for (let i = 0; i < n; i++) {
        html += `<div class="flex items-center gap-2 min-w-max bg-slate-950 p-2.5 rounded-xl border border-slate-800">`;
        for (let j = 0; j < n; j++) {
            html += `
                <input type="number" step="any" id="eq_${i}_${j}" placeholder="0" class="matrix-cell">
                <span class="text-xs font-semibold text-indigo-400">${vars[j]}${j < n - 1 ? " +" : ""}</span>
            `;
        }
        html += `<span class="text-sm font-bold text-slate-400 mx-1">=</span>`;
        html += `<input type="number" step="any" id="eq_${i}_${n}" placeholder="0" class="matrix-cell border-indigo-500/40">`;
        html += `</div>`;
    }
    container.innerHTML = html;
    document.getElementById("resPersamaan").classList.add("hidden");
}

function isiContohPersamaan() {
    const n = parseInt(document.getElementById("jumlahVarPersamaan").value);
    for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let j = 0; j < n; j++) {
            const koef = i === j ? n + 1 : 1;
            document.getElementById(`eq_${i}_${j}`).value = koef;
            sum += koef * (j + 1);
        }
        document.getElementById(`eq_${i}_${n}`).value = sum;
    }
}

function selesaikanGaussJordan(matrix, n) {
    const m = matrix.map((row) => [...row]);
    for (let i = 0; i < n; i++) {
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(m[k][i]) > Math.abs(m[maxRow][i])) maxRow = k;
        }
        [m[i], m[maxRow]] = [m[maxRow], m[i]];

        if (Math.abs(m[i][i]) < 1e-10) return null;

        const pivot = m[i][i];
        for (let j = i; j <= n; j++) m[i][j] /= pivot;

        for (let k = 0; k < n; k++) {
            if (k !== i) {
                const factor = m[k][i];
                for (let j = i; j <= n; j++) m[k][j] -= factor * m[i][j];
            }
        }
    }
    return m.map((row) => row[n]);
}

function prosesPersamaanLinear() {
    const n = parseInt(document.getElementById("jumlahVarPersamaan").value);
    const vars = getNamaVariabel(n);
    const aug = [];

    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j <= n; j++) {
            const val = parseFloat(document.getElementById(`eq_${i}_${j}`).value);
            if (isNaN(val)) return tampilkanOutput("resPersamaan", "Lengkapi seluruh koefisien dan konstanta persamaan.", true);
            row.push(val);
        }
        aug.push(row);
    }

    const solusi = selesaikanGaussJordan(aug, n);
    if (!solusi) {
        return tampilkanOutput("resPersamaan", "Sistem persamaan tidak memiliki solusi tunggal (singular / sejajar).", true);
    }

    const hasilHTML = solusi.map((val, idx) => `<span class="px-3 py-1.5 rounded-lg bg-slate-950 border border-indigo-500/30 font-bold text-white">${vars[idx]} = ${Number(val.toFixed(4))}</span>`).join(" ");
    tampilkanOutput("resPersamaan", `<div class="text-xs text-slate-400 mb-2">Himpunan Penyelesaian:</div><div class="flex flex-wrap gap-2">${hasilHTML}</div>`);
}

function setupModulPertidaksamaan() {
    const select = document.getElementById("jumlahVarPertidaksamaan");
    select.addEventListener("change", renderGridPertidaksamaan);
    document.getElementById("btnContohPertidaksamaan").addEventListener("click", isiContohPertidaksamaan);
    document.getElementById("btnHitungPertidaksamaan").addEventListener("click", prosesPertidaksamaan);
    renderGridPertidaksamaan();
}

function renderGridPertidaksamaan() {
    const n = parseInt(document.getElementById("jumlahVarPertidaksamaan").value);
    const vars = getNamaVariabel(n);
    const container = document.getElementById("gridPertidaksamaan");
    const ujiContainer = document.getElementById("gridUjiTitik");

    let html = "";
    for (let i = 0; i < n; i++) {
        html += `<div class="flex items-center gap-2 min-w-max bg-slate-950 p-2.5 rounded-xl border border-slate-800">`;
        for (let j = 0; j < n; j++) {
            html += `
                <input type="number" step="any" id="ineq_${i}_${j}" placeholder="0" class="matrix-cell">
                <span class="text-xs font-semibold text-indigo-400">${vars[j]}${j < n - 1 ? " +" : ""}</span>
            `;
        }
        html += `
            <select id="ineq_op_${i}" class="matrix-cell w-16 font-bold text-amber-400">
                <option value="<=">≤</option>
                <option value=">=">≥</option>
                <option value="<">&lt;</option>
                <option value=">">&gt;</option>
            </select>
            <input type="number" step="any" id="ineq_rhs_${i}" placeholder="0" class="matrix-cell border-indigo-500/40">
        </div>`;
    }
    container.innerHTML = html;

    ujiContainer.innerHTML = vars.map((v, idx) => `
        <div>
            <label class="block text-[11px] text-slate-400 mb-1">Nilai ${v}</label>
            <input type="number" step="any" id="uji_${idx}" value="1" class="input-field py-1.5 text-center">
        </div>
    `).join("");

    document.getElementById("resPertidaksamaan").classList.add("hidden");
}

function isiContohPertidaksamaan() {
    const n = parseInt(document.getElementById("jumlahVarPertidaksamaan").value);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            document.getElementById(`ineq_${i}_${j}`).value = i === j ? 2 : 1;
        }
        document.getElementById(`ineq_op_${i}`).value = "<=";
        document.getElementById(`ineq_rhs_${i}`).value = (n + 2) * 2;
    }
}

function cekTandaPertidaksamaan(lhs, op, rhs) {
    if (op === "<=") return lhs <= rhs + 1e-9;
    if (op === ">=") return lhs >= rhs - 1e-9;
    if (op === "<") return lhs < rhs - 1e-9;
    if (op === ">") return lhs > rhs + 1e-9;
    return false;
}

function prosesPertidaksamaan() {
    const n = parseInt(document.getElementById("jumlahVarPertidaksamaan").value);
    const vars = getNamaVariabel(n);
    const sistem = [];

    for (let i = 0; i < n; i++) {
        const koef = [];
        for (let j = 0; j < n; j++) {
            const v = parseFloat(document.getElementById(`ineq_${i}_${j}`).value);
            if (isNaN(v)) return tampilkanOutput("resPertidaksamaan", "Lengkapi seluruh koefisien pertidaksamaan.", true);
            koef.push(v);
        }
        const op = document.getElementById(`ineq_op_${i}`).value;
        const rhs = parseFloat(document.getElementById(`ineq_rhs_${i}`).value);
        if (isNaN(rhs)) return tampilkanOutput("resPertidaksamaan", "Lengkapi seluruh nilai batas kanan pertidaksamaan.", true);
        sistem.push({ koef, op, rhs });
    }

    const titikUji = vars.map((_, idx) => parseFloat(document.getElementById(`uji_${idx}`).value) || 0);
    const hasilUji = sistem.map((item, idx) => {
        const lhs = item.koef.reduce((acc, k, j) => acc + k * titikUji[j], 0);
        const valid = cekTandaPertidaksamaan(lhs, item.op, item.rhs);
        return `<li>Pertidaksamaan ${idx + 1}: <strong>${Number(lhs.toFixed(4))} ${item.op} ${item.rhs}</strong> &rarr; <span class="${valid ? "text-emerald-400 font-semibold" : "text-rose-400 font-semibold"}">${valid ? "Memenuhi" : "Tidak Memenuhi"}</span></li>`;
    });

    const augBatas = sistem.map((s) => [...s.koef, s.rhs]);
    const titikPotong = selesaikanGaussJordan(augBatas, n);
    const infoBatas = titikPotong
        ? `(${titikPotong.map((v, i) => `${vars[i]} = ${Number(v.toFixed(4))}`).join(", ")})`
        : "Bidang batas sejajar / tidak berpotongan pada satu titik tunggal";

    const semuaMemenuhi = sistem.every((item) => cekTandaPertidaksamaan(item.koef.reduce((acc, k, j) => acc + k * titikUji[j], 0), item.op, item.rhs));

    tampilkanOutput(
        "resPertidaksamaan",
        `<div class="mb-2"><strong>Titik Potong Bidang Batas:</strong> <span class="text-indigo-300">${infoBatas}</span></div>` +
        `<div class="mb-1"><strong>Hasil Evaluasi Titik Uji (${titikUji.join(", ")}):</strong></div>` +
        `<ul class="list-disc list-inside space-y-1 text-xs mb-2">${hasilUji.join("")}</ul>` +
        `<div class="font-bold ${semuaMemenuhi ? "text-emerald-400" : "text-amber-300"}">Kesimpulan: Titik (${titikUji.join(", ")}) ${semuaMemenuhi ? "BERADA DI DALAM" : "DI LUAR"} daerah himpunan penyelesaian.</div>`
    );
}

function setupModulMatriks() {
    document.getElementById("ordoMatriks").addEventListener("change", renderGridMatriks);
    document.getElementById("operasiMatriks").addEventListener("change", toggleVisibilitasMatriksB);
    document.getElementById("btnRandomMatA").addEventListener("click", () => isiMatriksAcak("A"));
    document.getElementById("btnRandomMatB").addEventListener("click", () => isiMatriksAcak("B"));
    document.getElementById("btnHitungMatriks").addEventListener("click", prosesMatriks);
    renderGridMatriks();
}

function toggleVisibilitasMatriksB() {
    const op = document.getElementById("operasiMatriks").value;
    const perluB = ["add", "sub", "mul"].includes(op);
    document.getElementById("wrapperMatriksB").classList.toggle("hidden", !perluB);
}

function renderGridMatriks() {
    const n = parseInt(document.getElementById("ordoMatriks").value);
    ["A", "B"].forEach((label) => {
        const container = document.getElementById(`containerMatriks${label}`);
        container.style.gridTemplateColumns = `repeat(${n}, minmax(56px, 1fr))`;
        let html = "";
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                const defaultVal = i === j ? 1 : 0;
                html += `<input type="number" step="any" id="mat${label}_${i}_${j}" value="${defaultVal}" class="matrix-cell w-full">`;
            }
        }
        container.innerHTML = html;
    });
    toggleVisibilitasMatriksB();
    document.getElementById("resMatriks").classList.add("hidden");
}

function isiMatriksAcak(label) {
    const n = parseInt(document.getElementById("ordoMatriks").value);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            document.getElementById(`mat${label}_${i}_${j}`).value = Math.floor(Math.random() * 11) - 3;
        }
    }
}

function bacaMatriks(label, n) {
    const mat = [];
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++) {
            const val = parseFloat(document.getElementById(`mat${label}_${i}_${j}`).value);
            if (isNaN(val)) return null;
            row.push(val);
        }
        mat.push(row);
    }
    return mat;
}

function hitungDeterminan(mat) {
    const n = mat.length;
    if (n === 1) return mat[0][0];
    if (n === 2) return mat[0][0] * mat[1][1] - mat[0][1] * mat[1][0];

    let det = 0;
    for (let col = 0; col < n; col++) {
        const subMat = mat.slice(1).map((row) => row.filter((_, idx) => idx !== col));
        det += (col % 2 === 0 ? 1 : -1) * mat[0][col] * hitungDeterminan(subMat);
    }
    return det;
}

function hitungInvers(mat) {
    const n = mat.length;
    const aug = mat.map((row, i) => [
        ...row,
        ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
    ]);

    for (let i = 0; i < n; i++) {
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(aug[k][i]) > Math.abs(aug[maxRow][i])) maxRow = k;
        }
        [aug[i], aug[maxRow]] = [aug[maxRow], aug[i]];

        if (Math.abs(aug[i][i]) < 1e-10) return null;

        const pivot = aug[i][i];
        for (let j = 0; j < 2 * n; j++) aug[i][j] /= pivot;

        for (let k = 0; k < n; k++) {
            if (k !== i) {
                const factor = aug[k][i];
                for (let j = 0; j < 2 * n; j++) aug[k][j] -= factor * aug[i][j];
            }
        }
    }
    return aug.map((row) => row.slice(n));
}

function formatTabelMatriks(mat) {
    return `<div class="inline-block bg-slate-950 p-3 rounded-xl border border-slate-800 mt-2"><table class="border-collapse">${mat.map((row) => `<tr>${row.map((val) => `<td class="px-3 py-1.5 text-center font-mono text-white border border-slate-800">${Number(val.toFixed(3))}</td>`).join("")}</tr>`).join("")}</table></div>`;
}

function prosesMatriks() {
    const n = parseInt(document.getElementById("ordoMatriks").value);
    const op = document.getElementById("operasiMatriks").value;
    const matA = bacaMatriks("A", n);

    if (!matA) return tampilkanOutput("resMatriks", "Pastikan seluruh elemen Matriks A terisi angka.", true);

    if (["add", "sub", "mul"].includes(op)) {
        const matB = bacaMatriks("B", n);
        if (!matB) return tampilkanOutput("resMatriks", "Pastikan seluruh elemen Matriks B terisi angka.", true);

        let hasil;
        if (op === "add") {
            hasil = matA.map((row, i) => row.map((v, j) => v + matB[i][j]));
            tampilkanOutput("resMatriks", `<div class="font-semibold text-indigo-300">Hasil Penjumlahan (A + B):</div>${formatTabelMatriks(hasil)}`);
        } else if (op === "sub") {
            hasil = matA.map((row, i) => row.map((v, j) => v - matB[i][j]));
            tampilkanOutput("resMatriks", `<div class="font-semibold text-indigo-300">Hasil Pengurangan (A - B):</div>${formatTabelMatriks(hasil)}`);
        } else {
            hasil = Array.from({ length: n }, () => Array(n).fill(0));
            for (let i = 0; i < n; i++) {
                for (let j = 0; j < n; j++) {
                    for (let k = 0; k < n; k++) hasil[i][j] += matA[i][k] * matB[k][j];
                }
            }
            tampilkanOutput("resMatriks", `<div class="font-semibold text-indigo-300">Hasil Perkalian (A × B):</div>${formatTabelMatriks(hasil)}`);
        }
    } else if (op === "transA") {
        const trans = matA[0].map((_, j) => matA.map((row) => row[j]));
        tampilkanOutput("resMatriks", `<div class="font-semibold text-indigo-300">Hasil Transpose Matriks A (Aᵀ):</div>${formatTabelMatriks(trans)}`);
    } else if (op === "detA") {
        const det = hitungDeterminan(matA);
        tampilkanOutput("resMatriks", `<div class="text-slate-400 text-xs">Determinan Matriks A (${n}×${n}):</div><div class="text-2xl font-bold text-white mt-1">|A| = ${Number(det.toFixed(4))}</div>`);
    } else if (op === "invA") {
        const inv = hitungInvers(matA);
        if (!inv) return tampilkanOutput("resMatriks", "Matriks A bersifat singular (Determinan = 0), sehingga tidak memiliki invers.", true);
        tampilkanOutput("resMatriks", `<div class="font-semibold text-indigo-300">Hasil Invers Matriks A (A⁻¹):</div>${formatTabelMatriks(inv)}`);
    }
}

function setupModulSempoa() {
    document.getElementById("btnResetSempoa").addEventListener("click", () => {
        stateSempoa.heaven.fill(false);
        stateSempoa.earth.fill(0);
        renderSempoa();
    });

    document.getElementById("btnSetSempoa").addEventListener("click", () => {
        const angka = parseInt(document.getElementById("inputSetSempoa").value);
        if (isNaN(angka) || angka < 0 || angka > 999999999) return;
        setNilaiSempoaDariAngka(angka);
    });

    renderSempoa();
}

function setNilaiSempoaDariAngka(angka) {
    const str = String(angka).padStart(stateSempoa.kolom, "0");
    for (let i = 0; i < stateSempoa.kolom; i++) {
        const digit = parseInt(str[i]);
        stateSempoa.heaven[i] = digit >= 5;
        stateSempoa.earth[i] = digit % 5;
    }
    renderSempoa();
}

function hitungTotalSempoa() {
    let total = 0;
    for (let i = 0; i < stateSempoa.kolom; i++) {
        const nilaiKolom = (stateSempoa.heaven[i] ? 5 : 0) + stateSempoa.earth[i];
        const pangkat = stateSempoa.kolom - 1 - i;
        total += nilaiKolom * Math.pow(10, pangkat);
    }
    return total;
}

function toggleManikAtas(col) {
    stateSempoa.heaven[col] = !stateSempoa.heaven[col];
    renderSempoa();
}

function toggleManikBawah(col, indexManik) {
    const jumlahAktif = stateSempoa.earth[col];
    if (indexManik < jumlahAktif) {
        stateSempoa.earth[col] = indexManik;
    } else {
        stateSempoa.earth[col] = indexManik + 1;
    }
    renderSempoa();
}

function renderSempoa() {
    const papan = document.getElementById("papanSempoa");
    let html = "";

    for (let col = 0; col < stateSempoa.kolom; col++) {
        const nilaiDigit = (stateSempoa.heaven[col] ? 5 : 0) + stateSempoa.earth[col];
        const punyaTitik = (stateSempoa.kolom - 1 - col) % 3 === 0;

        let manikBawahHTML = "";
        for (let b = 0; b < 4; b++) {
            const aktif = b < stateSempoa.earth[col] ? "active" : "";
            manikBawahHTML += `<div class="bead earth ${aktif}" onclick="toggleManikBawah(${col}, ${b})"></div>`;
        }

        html += `
            <div class="soroban-col">
                <div class="text-xs font-bold text-amber-300 mb-1">${nilaiDigit}</div>
                <div class="soroban-rod"></div>
                <div class="heaven-deck">
                    <div class="bead heaven ${stateSempoa.heaven[col] ? "active" : ""}" onclick="toggleManikAtas(${col})"></div>
                </div>
                <div class="soroban-beam">
                    ${punyaTitik ? '<div class="beam-dot"></div>' : ""}
                </div>
                <div class="earth-deck">
                    ${manikBawahHTML}
                </div>
            </div>
        `;
    }

    papan.innerHTML = html;
    document.getElementById("nilaiSempoaDisplay").textContent = hitungTotalSempoa().toLocaleString("id-ID");
}
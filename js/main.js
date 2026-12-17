import { 
    getDeterminant, getTrace, calculateEigen, interpolateMatrix 
} from './math_engine.js';

import { 
    GridRenderer 
} from './renderer.js';

const canvas = document.getElementById('canvas');
const renderer = new GridRenderer(canvas);

const inputs = {
    a: document.getElementById('mat-a'),
    b: document.getElementById('mat-b'),
    c: document.getElementById('mat-c'),
    d: document.getElementById('mat-d')
};

const showEigenToggle = document.getElementById('show-eigen');
const infoPanel = document.getElementById('info-panel');

let currentMatrix = { a: 1, b: 0, c: 0, d: 1 };
let animId = null;

function getInputMatrix() {
    return {
        a: parseFloat(inputs.a.value) || 0,
        b: parseFloat(inputs.b.value) || 0,
        c: parseFloat(inputs.c.value) || 0,
        d: parseFloat(inputs.d.value) || 0
    };
}

function updateInfoPanel(targetMatrix, eigen) {
    const det = getDeterminant(targetMatrix);
    const trace = getTrace(targetMatrix);

    let eigenHtml = '';
    if (!eigen.hasRealEigen) {
        eigenHtml = `<p class="warn">Nilai eigen kompleks (Δ &lt; 0) — tidak ada arah real yang tetap.</p>`;
    } else {
        eigenHtml = eigen.eigenpairs.map((p, i) => `
            <div>v<sub>${i + 1}</sub>: λ = <strong>${p.eigenvalue.toFixed(3)}</strong>, 
            vektor = [${p.eigenvector.x.toFixed(3)}, ${p.eigenvector.y.toFixed(3)}]</div>
        `).join('');
    }

    infoPanel.innerHTML = `
        <div><strong>Determinan:</strong> ${det.toFixed(3)} ${Math.abs(det) < 1e-9 ? '<span class="warn">(Singular!)</span>' : ''}</div>
        <div><strong>Trace:</strong> ${trace.toFixed(3)}</div>
        <div class="eigen-box"><strong>Eigen (${eigen.type}):</strong>${eigenHtml}</div>
    `;
}

function animateTo(targetMatrix) {
    if (animId) cancelAnimationFrame(animId);

    const startMatrix = { ...currentMatrix };
    const eigenResult = calculateEigen(targetMatrix);
    updateInfoPanel(targetMatrix, eigenResult);

    let progress = 0;
    const durationFrames = 35;

    function step() {
        progress++;
        const t = Math.min(progress / durationFrames, 1);
        const eased = 1 - Math.pow(1 - t, 3);

        currentMatrix = interpolateMatrix(startMatrix, targetMatrix, eased);
        renderer.render(currentMatrix, eigenResult, showEigenToggle.checked);

        if (t < 1) {
            animId = requestAnimationFrame(step);
        }
    }
    step();
}

// Preset matriks
const presets = {
    identity: { a: 1, b: 0, c: 0, d: 1 },
    scaling:  { a: 2, b: 0, c: 0, d: 3 },
    shear:    { a: 1, b: 1, c: 0, d: 1 },
    rotate90: { a: 0, b: -1, c: 1, d: 0 },
    singular: { a: 1, b: 2, c: 2, d: 4 }
};

document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
        const m = presets[btn.dataset.preset];
        inputs.a.value = m.a;
        inputs.b.value = m.b;
        inputs.c.value = m.c;
        inputs.d.value = m.d;
        animateTo(m);
    });
});

document.getElementById('apply-btn').addEventListener('click', () => animateTo(getInputMatrix()));
showEigenToggle.addEventListener('change', () => {
    renderer.render(currentMatrix, calculateEigen(getInputMatrix()), showEigenToggle.checked);
});

// Render awal
animateTo(presets.identity);
// js/renderer.js
import { transformVector } from './math_engine.js';

export class GridRenderer {
    constructor(canvas, scale = 55) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.scale = scale; // 1 unit matematika = 55 pixel
        this.gridRange = 8; // Garis grid dari -8 sampai +8
    }

    /**
     * Mengubah koordinat Matematika (x kanan, y atas)
     * ke koordinat Canvas (x kanan, y bawah)
     */
    mathToCanvas(x, y) {
        const cx = this.canvas.width / 2;
        const cy = this.canvas.height / 2;
        return {
            x: cx + x * this.scale,
            y: cy - y * this.scale
        };
    }

    clear() {
        this.ctx.fillStyle = '#170312';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawLine(p1, p2, color, lineWidth = 1, dashed = false) {
        const c1 = this.mathToCanvas(p1.x, p1.y);
        const c2 = this.mathToCanvas(p2.x, p2.y);
        this.ctx.save();
        this.ctx.beginPath();
        if (dashed) this.ctx.setLineDash([6, 6]);
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = lineWidth;
        this.ctx.moveTo(c1.x, c1.y);
        this.ctx.lineTo(c2.x, c2.y);
        this.ctx.stroke();
        this.ctx.restore();
    }

    drawArrow(from, to, color, lineWidth = 3, label = '') {
        const start = this.mathToCanvas(from.x, from.y);
        const end = this.mathToCanvas(to.x, to.y);
        const headLen = 11;
        const angle = Math.atan2(end.y - start.y, end.x - start.x);

        this.ctx.save();
        this.ctx.strokeStyle = color;
        this.ctx.fillStyle = color;
        this.ctx.lineWidth = lineWidth;

        // Batang panah
        this.ctx.beginPath();
        this.ctx.moveTo(start.x, start.y);
        this.ctx.lineTo(end.x, end.y);
        this.ctx.stroke();

        // Ujung panah (segitiga)
        this.ctx.beginPath();
        this.ctx.moveTo(end.x, end.y);
        this.ctx.lineTo(end.x - headLen * Math.cos(angle - Math.PI / 6), end.y - headLen * Math.sin(angle - Math.PI / 6));
        this.ctx.lineTo(end.x - headLen * Math.cos(angle + Math.PI / 6), end.y - headLen * Math.sin(angle + Math.PI / 6));
        this.ctx.closePath();
        this.ctx.fill();

        // Label vektor
        if (label) {
            this.ctx.font = 'bold 14px monospace';
            this.ctx.fillText(label, end.x + 8, end.y - 8);
        }
        this.ctx.restore();
    }

    drawStaticBackgroundGrid() {
        const r = this.gridRange;
        for (let i = -r; i <= r; i++) {
            const isAxis = i === 0;
            const color = isAxis ? '#531253' : 'rgba(83, 18, 83, 0.45)';
            this.drawLine({ x: i, y: -r }, { x: i, y: r }, color, isAxis ? 2 : 1);
            this.drawLine({ x: -r, y: i }, { x: r, y: i }, color, isAxis ? 2 : 1);
        }
    }

    drawTransformedGrid(matrix) {
        const r = this.gridRange;
        for (let i = -r; i <= r; i++) {
            const isAxis = i === 0;

            const color = isAxis ? '#C381B0' : 'rgba(195, 129, 176, 0.30)';
            const width = isAxis ? 2 : 1;

            const vStart = transformVector(matrix, { x: i, y: -r });
            const vEnd = transformVector(matrix, { x: i, y: r });
            this.drawLine(vStart, vEnd, color, width);

            const hStart = transformVector(matrix, { x: -r, y: i });
            const hEnd = transformVector(matrix, { x: r, y: i });
            this.drawLine(hStart, hEnd, color, width);
        }
    }

    drawEigenOverlay(eigenResult, currentMatrix, showEigen) {
        if (!showEigen || !eigenResult.hasRealEigen) return;

        const colors = ['#facc15', '#A0ACAD'];
        eigenResult.eigenpairs.forEach((pair, idx) => {
            const v = pair.eigenvector;
            const color = colors[idx % colors.length];
            const span = this.gridRange * 1.5;

            this.drawLine(
                { x: -v.x * span, y: -v.y * span },
                { x: v.x * span, y: v.y * span },
                color,
                1.5,
                true
            );

            const tv = transformVector(currentMatrix, v);
            this.drawArrow({ x: 0, y: 0 }, tv, color, 2.5, `v${idx + 1} (λ=${pair.eigenvalue.toFixed(2)})`);
        });
    }

    render(currentMatrix, eigenResult, showEigen = true) {
        this.clear();
        this.drawStaticBackgroundGrid();
        this.drawTransformedGrid(currentMatrix);
        this.drawEigenOverlay(eigenResult, currentMatrix, showEigen);

        // Vektor basis baru i-hat (kolom 1) dan j-hat (kolom 2)
        const iHat = transformVector(currentMatrix, { x: 1, y: 0 });
        const jHat = transformVector(currentMatrix, { x: 0, y: 1 });
        this.drawArrow({ x: 0, y: 0 }, iHat, '#4ade80', 3.5, 'i');
        this.drawArrow({ x: 0, y: 0 }, jHat, '#f43f5e', 3.5, 'j');
    }
}
const EPSILON = 1e-9; // Batas toleransi error

/**
 * Mengecek apakah sebuah angka mendekati nol
 */
export function isZero(val) {
    return Math.abs(val) < EPSILON;
}

/**
 * Mengalikan matriks 2x2 dengan vektor 2D: T(v) = A * v
 */
export function transformVector(matrix, vec) {
    return {
        x: matrix.a * vec.x + matrix.b * vec.y,
        y: matrix.c * vec.x + matrix.d * vec.y
    };
}

/**
 * Menghitung determinan matriks: det(A) = ad - bc
 */
export function getDeterminant(matrix) {
    return (matrix.a * matrix.d) - (matrix.b * matrix.c);
}

/**
 * Menghitung trace matriks: tr(A) = a + d
 */
export function getTrace(matrix) {
    return matrix.a + matrix.d;
}

/**
 * Melakukan interpolasi linear antar dua matriks untuk keperluan animasi
 * t berada di rentang 0.0 (awal) hingga 1.0 (akhir)
 */
export function interpolateMatrix(mStart, mEnd, t) {
    return {
        a: mStart.a + (mEnd.a - mStart.a) * t,
        b: mStart.b + (mEnd.b - mStart.b) * t,
        c: mStart.c + (mEnd.c - mStart.c) * t,
        d: mStart.d + (mEnd.d - mStart.d) * t
    };
}

/**
 * Menormalisasi vektor agar panjangnya menjadi 1 unit
 */
function normalizeVector(vec) {
    const length = Math.hypot(vec.x, vec.y);
    if (isZero(length)) return { x: 0, y: 0 };
    return {
        x: vec.x / length,
        y: vec.y / length
    };
}

/**
 * Menghitung nilai eigen dan vektor eigen untuk matriks 2x2
 * Persamaan : lambda^2 - tr(A)*lambda + det(A) = 0
 */
export function calculateEigen(matrix) {
    const trace = getTrace(matrix);
    const det = getDeterminant(matrix);
    const discriminant = (trace * trace) - (4 * det);

    // Kasus 1: Diskriminan negatif -> Nilai eigen kompleks (tidak ada di ruang real 2D)
    if (discriminant < -EPSILON) {
        return {
            hasRealEigen: false,
            type: 'complex',
            eigenpairs: []
        };
    }

    // Kasus 2: Diskriminan nol -> Satu nilai eigen kembar (repeated eigenvalue)
    if (isZero(discriminant)) {
        const lambda = trace / 2;
        const vectors = findEigenvectorsForLambda(matrix, lambda, true);
        return {
            hasRealEigen: true,
            type: 'repeated',
            eigenpairs: vectors.map(v => ({ eigenvalue: lambda, eigenvector: v }))
        };
    }

    // Kasus 3: Diskriminan positif -> Dua nilai eigen real berbeda
    const sqrtDisc = Math.sqrt(discriminant);
    const lambda1 = (trace + sqrtDisc) / 2;
    const lambda2 = (trace - sqrtDisc) / 2;

    const vec1 = findEigenvectorsForLambda(matrix, lambda1, false)[0];
    const vec2 = findEigenvectorsForLambda(matrix, lambda2, false)[0];

    return {
        hasRealEigen: true,
        type: 'distinct',
        eigenpairs: [
            { eigenvalue: lambda1, eigenvector: vec1 },
            { eigenvalue: lambda2, eigenvector: vec2 }
        ]
    };
}

/**
 * Fungsi pembantu untuk menyelesaikan (A - lambda*I)v = 0
 */
function findEigenvectorsForLambda(matrix, lambda, isRepeated) {
    const aMinusL = matrix.a - lambda;
    const dMinusL = matrix.d - lambda;

    // Kasus khusus: Matriks kelipatan identitas (misal: Identity atau Uniform Scaling)
    // Semua arah adalah vektor eigen, kita kembalikan basis standar i dan j
    if (isRepeated && isZero(aMinusL) && isZero(matrix.b) && isZero(matrix.c) && isZero(dMinusL)) {
        return [
            { x: 1, y: 0 },
            { x: 0, y: 1 }
        ];
    }

    // Gunakan baris pertama [a - lambda, b] jika tidak nol semua
    if (!isZero(matrix.b) || !isZero(aMinusL)) {
        return [normalizeVector({ x: -matrix.b, y: aMinusL })];
    }

    // Jika baris pertama nol semua, gunakan baris kedua [c, d - lambda]
    if (!isZero(matrix.c) || !isZero(dMinusL)) {
        return [normalizeVector({ x: dMinusL, y: -matrix.c })];
    }

    return [{ x: 1, y: 0 }];
}
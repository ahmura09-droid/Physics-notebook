/* MATH 201 · Chapter 4. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 4.2–4.4. */
(function () {
const R = String.raw;
window.__m201_4 = {
  course: 'm201', id: '4',
  title: 'Determinants',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 4, Sections 4.2–4.4 (pp. 226–259). Only the sections with assigned exercises are covered. Properties are numbered 1–10 as in Strang Sec. 4.2; boxed results are cited by Strang\'s labels (4A, 4B, …).',
  problemSource: 'Assigned exercises from Problem Sets 4.2–4.4. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 4',
  pfx: '4.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '4.1': { tex: R`\det\begin{bmatrix} a & b\\ c & d \end{bmatrix} = ad - bc`, desc: R`The 2 by 2 determinant; it satisfies properties 1–3 below.`, sec: 's2' },
    '4.2': { tex: R`\det(tA \text{ in one row}) = t\det A,\qquad \det(cA) = c^n\det A`, desc: R`Linearity in a single row (property 3); multiplying the whole $n$ by $n$ matrix multiplies each of its $n$ rows.`, sec: 's2' },
    '4.3': { tex: R`\det A = a_{11}a_{22}\cdots a_{nn}\quad (A \text{ triangular})`, desc: R`Property 7.`, sec: 's2' },
    '4.4': { tex: R`\det A = \pm\,d_1d_2\cdots d_n`, desc: R`From $PA = LDU$: $\det A$ = $\pm$(product of the pivots), with $+$ for an even and $-$ for an odd number of row exchanges (Strang 4A).`, sec: 's2' },
    '4.5': { tex: R`\det AB = (\det A)(\det B),\qquad \det A^{-1} = \frac{1}{\det A},\qquad \det A^{\mathrm T} = \det A`, desc: R`Properties 9 and 10.`, sec: 's2' },
    '4.6': { tex: R`\det A = \sum_{\text{all } n! \text{ permutations}} (\det P)\,a_{1\alpha}a_{2\beta}\cdots a_{n\nu}`, desc: R`Big formula: one term for each way to choose one entry in every row and every column; $(\alpha, \beta, \dots, \nu)$ is a reordering of $(1, \dots, n)$ and $\det P = \pm1$.`, sec: 's3' },
    '4.7': { tex: R`\det A = a_{i1}C_{i1} + a_{i2}C_{i2} + \dots + a_{in}C_{in},\qquad C_{ij} = (-1)^{i+j}\det M_{ij}`, desc: R`Cofactor expansion along row $i$ (Strang 4B). $M_{ij}$ = $A$ with row $i$ and column $j$ removed.`, sec: 's3' },
    '4.8': { tex: R`AC^{\mathrm T} = (\det A)\,I,\qquad A^{-1} = \frac{C^{\mathrm T}}{\det A}`, desc: R`Inverse from the cofactor matrix $C$.`, sec: 's4' },
    '4.9': { tex: R`x_j = \frac{\det B_j}{\det A}`, desc: R`Cramer's Rule (Strang 4C): $B_j$ = $A$ with column $j$ replaced by $b$.`, sec: 's4' },
    '4.10': { tex: R`|\det A| = \text{volume of the box with edges = rows of } A`, desc: R`Volume interpretation.`, sec: 's4' },
    '4.11': { tex: R`d_k = \frac{\det A_k}{\det A_{k-1}}`, desc: R`$k$th pivot from the upper-left $k$ by $k$ submatrices $A_k$ (Strang 4D, 4E).`, sec: 's4' }
  },
  sections: [
{ id: 's2', title: '4.2 Properties of the Determinant', pages: '226–235', html: R`
<p class="ref">Strang Sec. 4.2, pp. 226–235. Uses elimination and $PA = LDU$ @@e:1.14@@, @@e:1.15@@. Used in Exercises 4.2.1–4.2.15, 4.3.3, and in 5.1 (the characteristic equation $\det(A - \lambda I) = 0$).</p>
<p><b>Symbols:</b> $\det A$ = determinant of the square $n$ by $n$ matrix $A$; $d_1, \dots, d_n$ = pivots.</p>
<p>The determinant is <b>defined</b> by its first three properties (Strang p. 227); everything else is derived from them:</p>
<ul class="sym"><li><b>1.</b> $\det I = 1$.</li>
<li><b>2.</b> Exchanging two rows reverses the sign.</li>
<li><b>3.</b> $\det$ is linear in each row separately: multiplying one row by $t$ multiplies $\det$ by $t$; and if one row is $u + v$, $\det$ is the sum of the determinants with that row $u$ and with that row $v$ (other rows the same).</li></ul>
@@E:4.1@@
@@E:4.2@@
<div class="deriv"><div class="dh">Derivation of properties 4–8 (Strang pp. 228–229)</div>
<p><b>4.</b> Two equal rows give $\det A = 0$: exchanging them changes the sign (2) but not the matrix.</p>
<p><b>5.</b> Subtracting $\ell$ times row $j$ from row $i$ leaves $\det$ unchanged: by 3, the new $\det$ = old $\det$ $- \ell\cdot$($\det$ of a matrix with two equal rows) = old $\det$ by 4.</p>
<p><b>6.</b> A zero row gives $\det A = 0$: add another row to it (5), creating two equal rows (4). Or use $t = 0$ in 3.</p>
<p><b>7.</b> Triangular $A$: if all diagonal entries are nonzero, eliminate the off-diagonal entries (5) to reach a diagonal matrix; factor out each diagonal entry (3) and use 1. If some diagonal entry is zero, elimination produces a zero row, so $\det = 0$ (6).</p>
<p><b>8.</b> If $A$ is singular, elimination gives a zero row, so $\det A = 0$; if invertible, the pivots are nonzero and $\det A = \pm d_1\cdots d_n \ne 0$.</p></div>
@@E:4.3@@
@@E:4.4@@
<div class="deriv"><div class="dh">Derivation of (4.4) (Strang p. 236, 4A)</div>
<p>Elimination steps (5) do not change $\det$; each row exchange (2) changes the sign; the final $U$ is triangular, so (7) gives the product of the pivots. To evaluate a determinant numerically: eliminate, count exchanges, multiply the pivots. For a permutation matrix, count the exchanges needed to reach $I$.</p></div>
@@E:4.5@@
<div class="deriv"><div class="dh">Derivation of properties 9 and 10 (Strang pp. 230–231)</div>
<p><b>9.</b> For fixed $B$ with $\det B \ne 0$, the ratio $D(A) = \det(AB)/\det B$ satisfies properties 1–3 as a function of $A$ (rows of $AB$ are rows of $A$ times $B$). Since 1–3 determine the determinant, $D(A) = \det A$. Then $AA^{-1} = I$ gives $\det A^{-1} = 1/\det A$, and $\det A^2 = (\det A)^2$.</p>
<p><b>10.</b> From $PA = LDU$: $A^{\mathrm T}P^{\mathrm T} = U^{\mathrm T}DL^{\mathrm T}$, and the transposed triangular factors have the same diagonals, while $\det P^{\mathrm T} = \det P = \pm1$ (since $PP^{\mathrm T} = I$). By 9 the determinants agree. So every property for rows also holds for columns.</p></div>
<div class="box"><p><b>Typical uses.</b> $\det(-A) = (-1)^n\det A$. If $Q^{\mathrm T}Q = I$ then $(\det Q)^2 = 1$. A skew-symmetric $K$ of odd size has $\det K = \det K^{\mathrm T} = \det(-K) = (-1)^n\det K = -\det K$, so $\det K = 0$. If every row adds to zero, the columns add to the zero vector, so $A(1, \dots, 1) = 0$ and $A$ is singular; if every row adds to 1, apply this to $A - I$. A rank-1 matrix ($n \ge 2$) is singular. Changing only one entry, or adding matrices, does not combine determinants simply: $\det(A + B) \ne \det A + \det B$ in general. To evaluate a patterned determinant (such as rows $1, a, a^2$), subtract rows to create zeros, then factor common terms out of rows by 3.</p></div>
` },
{ id: 's3', title: '4.3 Formulas for the Determinant', pages: '236–245', html: R`
<p class="ref">Strang Sec. 4.3, pp. 236–245. Uses properties 1–3 and 7. Used in Exercises 4.3.3, 4.3.8, and in 4.4 (cofactors give $A^{-1}$).</p>
<p><b>Symbols:</b> $(\alpha, \beta, \dots, \nu)$ = a permutation of the column numbers $(1, 2, \dots, n)$; $P$ = its permutation matrix; $M_{ij}$ = the $(n-1)$ by $(n-1)$ minor; $C_{ij}$ = cofactor.</p>
<div class="deriv"><div class="dh">Derivation of the big formula (Strang pp. 237–239)</div>
<p>1. Split row 1 into $n$ pieces, $(a_{11}, 0, \dots, 0) + (0, a_{12}, 0, \dots) + \dots$, and use linearity (3); then split every other row the same way. This gives $n^n$ simple determinants, each with one entry from every row.</p>
<p>2. Any piece that uses the same column twice has a zero column, so its determinant is 0. The survivors use each column exactly once: $n!$ terms.</p>
<p>3. A surviving piece equals $a_{1\alpha}a_{2\beta}\cdots a_{n\nu}$ times the determinant of a permutation matrix, which is $\pm1$ by property 2.</p></div>
@@E:4.6@@
<div class="deriv"><div class="dh">Derivation of the cofactor expansion (Strang pp. 239–240, 4B)</div>
<p>Group the terms of the big formula by which entry of row $i$ they contain. The terms containing $a_{ij}$ add up to $a_{ij}$ times the determinant of the remaining rows and columns (the minor $M_{ij}$), with the sign $(-1)^{i+j}$ coming from the number of exchanges that move row $i$, column $j$ to the top left. The same expansion works down any column (property 10).</p></div>
@@E:4.7@@
<div class="box"><p>For 3 by 3, the big formula has six terms: $a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} - a_{13}a_{22}a_{31}$. For $\det(S^{-1}AS)$ use property 9. A matrix of 0s and 1s can have a determinant other than $0, \pm1$ (several terms of the big formula can add up). A singular matrix need not have any zero cofactor. For a family $A_2, A_3, \dots$ with a pattern, eliminate (or expand in cofactors) to find each determinant and then look for the rule.</p></div>
` },
{ id: 's4', title: '4.4 Applications of Determinants', pages: '246–259', html: R`
<p class="ref">Strang Sec. 4.4, pp. 246–259. Uses the cofactor expansion @@e:4.7@@ and property 4. Used in Exercises 4.4.1–4.4.24.</p>
<p><b>Symbols:</b> $C$ = cofactor matrix (entry $C_{ij}$); $C^{\mathrm T}$ = its transpose (the "adjugate"); $B_j$ = $A$ with column $j$ replaced by $b$.</p>
<div class="deriv"><div class="dh">Derivation of (4.8) (Strang pp. 247–248)</div>
<p>1. Entry $(i, i)$ of $AC^{\mathrm T}$ is $\sum_j a_{ij}C_{ij}$, the cofactor expansion of $\det A$ along row $i$ @@e:4.7@@.</p>
<p>2. Entry $(i, k)$ with $i \ne k$ is $\sum_j a_{ij}C_{kj}$: the cofactor expansion along row $k$ of a matrix whose row $k$ has been replaced by row $i$. That matrix has two equal rows, so this is 0 (property 4).</p>
<p>3. Hence $AC^{\mathrm T} = (\det A)I$, and dividing by $\det A$ gives $A^{-1}$. If all entries of $A$ are integers, so are all cofactors; with $\det A = \pm1$ every entry of $A^{-1}$ is an integer.</p></div>
@@E:4.8@@
<div class="deriv"><div class="dh">Derivation of Cramer's Rule (Strang p. 249, 4C)</div>
<p>$x = A^{-1}b = C^{\mathrm T}b/\det A$. Component $j$ is $\sum_i C_{ij}b_i/\det A$, and $\sum_i b_iC_{ij}$ is the cofactor expansion down column $j$ of $B_j$. For 2 by 2: $x_1 = \dfrac{b_1a_{22} - a_{12}b_2}{a_{11}a_{22} - a_{12}a_{21}}$, and similarly for $x_2$.</p></div>
@@E:4.9@@
@@E:4.10@@
<p>Why (Strang pp. 250–251): the volume of a box satisfies properties 1–3 (unit cube; sign ignored; stretching one edge scales the volume), so it agrees with $|\det A|$. If the rows of $Q$ are orthonormal, the box is a unit cube, consistent with $|\det Q| = 1$.</p>
@@E:4.11@@
<div class="box"><p>From $A_k = L_kD_kU_k$ for the upper-left corners, $\det A_k = d_1\cdots d_k$, which gives @@e:4.11@@. Elimination needs no row exchanges exactly when every $\det A_k \ne 0$ (Strang 4E).</p></div>
` }
  ],
  problems: []
};
})();

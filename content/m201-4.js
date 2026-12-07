/* MATH 201 · Chapter 4. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 4.2–4.4. */
(function () {
const R = String.raw;
window.__m201_4 = {
  course: 'm201', id: '4',
  title: 'Determinants',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 4, Sections 4.2–4.4 (pp. 226–259). Only the sections with assigned exercises are covered.',
  problemSource: 'Assigned exercises from Problem Sets 4.2–4.4. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 4',
  pfx: '4.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '4.1': { tex: R`\det(AB) = \det A\,\det B,\qquad \det A^T = \det A`, desc: R`Product rule and transpose rule. So $\det A^{-1} = 1/\det A$.`, sec: 's2' },
    '4.2': { tex: R`\det A = \pm(\text{product of the pivots})`, desc: R`From $PA = LU$; the sign is $\det P = \pm1$ (number of row exchanges).`, sec: 's2' },
    '4.3': { tex: R`\det A = \sum_{\text{all } P} (\det P)\,a_{1\alpha}a_{2\beta}\cdots a_{n\nu}`, desc: R`Big formula: a sum of $n!$ terms, one from each permutation $(\alpha, \beta, \dots, \nu)$ of the columns.`, sec: 's3' },
    '4.4': { tex: R`\det A = a_{i1}C_{i1} + \dots + a_{in}C_{in},\qquad C_{ij} = (-1)^{i+j}\det M_{ij}`, desc: R`Cofactor expansion along row $i$. $M_{ij}$ removes row $i$ and column $j$.`, sec: 's3' },
    '4.5': { tex: R`A^{-1} = \frac{C^T}{\det A}`, desc: R`Inverse from the cofactor matrix $C$, since $AC^T = (\det A)I$.`, sec: 's4' },
    '4.6': { tex: R`x_j = \frac{\det B_j}{\det A}`, desc: R`Cramer's rule: $B_j$ is $A$ with column $j$ replaced by $b$.`, sec: 's4' },
    '4.7': { tex: R`\text{volume of box} = |\det A|`, desc: R`The rows of $A$ are the edges of the box. In 2D, the area of a triangle with corners $(x_i, y_i)$ is $\tfrac12\left|\det\begin{bmatrix} x_1 & y_1 & 1\\ x_2 & y_2 & 1\\ x_3 & y_3 & 1 \end{bmatrix}\right|$.`, sec: 's4' }
  },
  sections: [
{ id: 's2', title: '4.2 Properties of the Determinant', pages: '226–235', html: R`
<p class="ref">Strang Sec. 4.2, pp. 226–235. Used in Problem Set 4.2.</p>
<p>Three defining properties: (1) $\det I = 1$; (2) exchanging two rows reverses the sign; (3) the determinant is linear in each row separately. They imply the rest:</p>
<p>(4) two equal rows give $\det A = 0$; (5) subtracting a multiple of one row from another leaves $\det A$ unchanged; (6) a zero row gives $\det A = 0$; (7) for triangular $A$, $\det A$ is the product of the diagonal entries; (8) $A$ singular gives $\det A = 0$, invertible gives $\det A \ne 0$.</p>
@@E:4.1@@
@@E:4.2@@
<div class="box"><p>Careful: $\det(2A) = 2^n\det A$ for an $n$ by $n$ matrix, and $\det(A + B)$ is usually not $\det A + \det B$. Because $\det A^T = \det A$, every rule for rows also holds for columns.</p></div>
` },
{ id: 's3', title: '4.3 Formulas for the Determinant', pages: '236–245', html: R`
<p class="ref">Strang Sec. 4.3, pp. 236–245. Used in Problem Set 4.3.</p>
<p>Splitting each row by linearity gives the big formula, with one nonzero term for each way to choose one entry from every row and every column:</p>
@@E:4.3@@
<p>Collecting the terms that contain $a_{i1}, \dots, a_{in}$ gives the cofactor expansion:</p>
@@E:4.4@@
<div class="box"><p>Pivots come from ratios of determinants: the $k$th pivot is $d_k = \det A_k/\det A_{k-1}$, where $A_k$ is the upper-left $k$ by $k$ submatrix. Tridiagonal matrices give recursions like $D_n = 2D_{n-1} - D_{n-2}$ from a cofactor expansion.</p></div>
` },
{ id: 's4', title: '4.4 Applications of Determinants', pages: '246–259', html: R`
<p class="ref">Strang Sec. 4.4, pp. 246–259. Used in Problem Set 4.4.</p>
@@E:4.5@@
@@E:4.6@@
<p>Both formulas are good for theory and small matrices; elimination is much faster for computing.</p>
@@E:4.7@@
<div class="box"><p>The determinant also gives the pivot formula above, and it is the stretching factor for volumes: the Jacobian in a change of variables, for example $dx\,dy = r\,dr\,d\theta$ in polar coordinates.</p></div>
` }
  ],
  problems: []
};
})();

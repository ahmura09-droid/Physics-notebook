/* MATH 201 · Chapter 1. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 1.3–1.6. */
(function () {
const R = String.raw;
window.__m201_1 = {
  course: 'm201', id: '1',
  title: 'Matrices and Gaussian Elimination',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 1, Sections 1.3–1.6 (pp. 12–65). Only the sections with assigned exercises are covered.',
  problemSource: 'Assigned exercises from Problem Sets 1.3–1.6. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 1',
  pfx: '1.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '1.1': { tex: R`\ell_{ij} = \frac{\text{entry to eliminate in row } i}{\text{pivot in row } j}`, desc: R`Multiplier: subtract $\ell_{ij}$ times row $j$ from row $i$ to put a zero below the pivot.`, sec: 's3' },
    '1.2': { tex: R`(Ax)_i = \sum_{j=1}^{n} a_{ij}x_j`, desc: R`Matrix times vector, row by row. Equivalently $Ax$ is a combination of the columns of $A$ with weights $x_j$.`, sec: 's4' },
    '1.3': { tex: R`(AB)_{ij} = \sum_{k=1}^{n} a_{ik}b_{kj}`, desc: R`Matrix multiplication: row $i$ of $A$ times column $j$ of $B$. Needs (columns of $A$) = (rows of $B$).`, sec: 's4' },
    '1.4': { tex: R`(AB)C = A(BC),\quad A(B + C) = AB + AC,\quad AB \ne BA \text{ in general}`, desc: R`Rules of matrix multiplication: associative and distributive, but not commutative.`, sec: 's4' },
    '1.5': { tex: R`A = LU`, desc: R`Triangular factorization when no row exchanges are needed: $L$ is lower triangular with 1s on the diagonal and the multipliers $\ell_{ij}$ below; $U$ is the upper triangular result of elimination.`, sec: 's5' },
    '1.6': { tex: R`A = LDU`, desc: R`Divide each row of $U$ by its pivot: $D$ is the diagonal matrix of pivots and the new $U$ has 1s on its diagonal. This factorization is unique.`, sec: 's5' },
    '1.7': { tex: R`PA = LU`, desc: R`With row exchanges: the permutation $P$ puts the rows of $A$ in the right order in advance.`, sec: 's5' },
    '1.8': { tex: R`A^{-1}A = I = AA^{-1}`, desc: R`The inverse, when it exists. $A$ is invertible exactly when elimination gives $n$ nonzero pivots (row exchanges allowed).`, sec: 's6' },
    '1.9': { tex: R`(AB)^{-1} = B^{-1}A^{-1}`, desc: R`Inverse of a product, in reverse order.`, sec: 's6' },
    '1.10': { tex: R`\begin{bmatrix} a & b\\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a \end{bmatrix}`, desc: R`The 2 by 2 inverse, valid when $ad - bc \ne 0$.`, sec: 's6' },
    '1.11': { tex: R`(A^T)_{ij} = A_{ji},\quad (AB)^T = B^TA^T,\quad (A^{-1})^T = (A^T)^{-1}`, desc: R`Transpose rules.`, sec: 's6' },
    '1.12': { tex: R`A = LDL^T \quad (A = A^T)`, desc: R`A symmetric matrix factored without row exchanges has $U = L^T$.`, sec: 's6' }
  },
  sections: [
{ id: 's3', title: '1.3 An Example of Gaussian Elimination', pages: '12–19', html: R`
<p class="ref">Strang Sec. 1.3, pp. 12–19. Used in Problem Set 1.3.</p>
<p><b>Forward elimination</b> subtracts multiples of the pivot row from the rows below it, column by column, until the system is upper triangular. The multiplier is @@e:1.1@@:</p>
@@E:1.1@@
<p><b>Back-substitution</b> then solves the triangular system from the last equation up.</p>
<div class="box"><p><b>Pivots</b> are the first nonzero entries left on the diagonal. They can never be zero.</p>
<p>A zero in a pivot position has two outcomes. If a nonzero entry lies below it, exchanging rows cures it (nonsingular case). If no nonzero entry lies below, the system is <b>singular</b>: there is either no solution or infinitely many.</p></div>
<p><b>Cost:</b> elimination on $n$ equations takes about $n^3/3$ multiply-subtracts on $A$, and about $n^2$ for each right side $b$.</p>
` },
{ id: 's4', title: '1.4 Matrix Notation and Matrix Multiplication', pages: '20–35', html: R`
<p class="ref">Strang Sec. 1.4, pp. 20–35. Used in Problem Set 1.4.</p>
<p>A system of $m$ equations in $n$ unknowns is $Ax = b$, with $A$ an $m$ by $n$ matrix. Multiplying by rows or by columns gives the same $Ax$:</p>
@@E:1.2@@
<p>$Ax$ is a combination of the columns: $Ax = x_1(\text{column } 1) + \dots + x_n(\text{column } n)$.</p>
@@E:1.3@@
<p>Other ways to see $AB$: each column of $AB$ is $A$ times a column of $B$; each row of $AB$ is a row of $A$ times $B$; and $AB$ = (columns of $A$) times (rows of $B$), summed as $n$ rank-one pieces.</p>
@@E:1.4@@
<div class="box"><p><b>Elimination matrices.</b> $E_{ij}$ is the identity with $-\ell$ in row $i$, column $j$; $E_{ij}A$ subtracts $\ell$ times row $j$ from row $i$. A <b>permutation matrix</b> $P_{ij}$ is the identity with rows $i$ and $j$ exchanged; $P_{ij}A$ exchanges those rows of $A$.</p>
<p><b>Block multiplication</b> works like ordinary multiplication when the block shapes fit.</p></div>
` },
{ id: 's5', title: '1.5 Triangular Factors and Row Exchanges', pages: '36–49', html: R`
<p class="ref">Strang Sec. 1.5, pp. 36–49. Used in Problem Set 1.5.</p>
<p>The elimination steps $E, F, G$ turn $A$ into $U$: $GFEA = U$. Undoing them in reverse order gives $A = E^{-1}F^{-1}G^{-1}U$, and the product of the inverses is exactly $L$:</p>
@@E:1.5@@
<p>Every multiplier $\ell_{ij}$ goes straight into $L$ in position $(i, j)$. Solving $Ax = b$ becomes two triangular solves: $Lc = b$ (forward), then $Ux = c$ (back).</p>
@@E:1.6@@
<div class="box"><p><b>Row exchanges.</b> If a zero appears in a pivot position, exchange rows. The permutation matrix $P$ records all the exchanges:</p></div>
@@E:1.7@@
<p>A permutation matrix has the rows of $I$ in some order; $P^{-1} = P^T$. There are $n!$ of size $n$. A <b>band</b> or <b>tridiagonal</b> matrix keeps its band in $L$ and $U$, so elimination is much cheaper.</p>
` },
{ id: 's6', title: '1.6 Inverses and Transposes', pages: '50–65', html: R`
<p class="ref">Strang Sec. 1.6, pp. 50–65. Used in Problem Set 1.6.</p>
@@E:1.8@@
<p>The inverse is unique, and if $Ax = 0$ has a nonzero solution $x$ then $A$ has no inverse. A diagonal matrix is invertible when no diagonal entry is zero.</p>
@@E:1.9@@
<p><b>Gauss-Jordan:</b> eliminate on $[A\ \ I]$ until $A$ becomes $I$, going upward too and dividing by pivots. Then $[A\ \ I] \to [I\ \ A^{-1}]$.</p>
@@E:1.10@@
<p>The <b>transpose</b> turns rows into columns:</p>
@@E:1.11@@
<div class="box"><p>$A$ is <b>symmetric</b> when $A^T = A$. For any $R$, the products $R^TR$ and $RR^T$ are symmetric. The inverse of a symmetric matrix is symmetric, and elimination keeps the symmetry:</p></div>
@@E:1.12@@
` }
  ],
  problems: []
};
})();

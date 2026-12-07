/* MATH 201 · Chapter 4 exercises (Strang, Linear Algebra and Its Applications 4th ed., Problem Sets 4.2–4.4).
   The exercises are not solved: each one shows only the answer printed in the book's answer key (Solutions to Selected Exercises). */
(function () {
const R = String.raw;
const ch = window.__m201_4;
const P = ch.problems;
const KEY = pg => '<p class="meth">Answer from the book\'s answer key (Solutions to Selected Exercises, @@s:' + pg + '@@):</p>';
const NOKEY = '<p class="meth">The book\'s answer key (Solutions to Selected Exercises) gives no answer for this exercise. It lists answers mainly for odd-numbered exercises.</p>';
const SEC = { '4.2': 'Section 4.2 Properties of the Determinant', '4.3': 'Section 4.3 Formulas for the Determinant', '4.4': 'Section 4.4 Applications of Determinants' };
function X(s, k, topic, q, a, pg) {
  P.push({ n: s.split('.')[1] + '_' + k, label: s + '.' + k, title: 'Exercise ' + s + '.' + k, sec: SEC[s], topic: topic, q: q,
    sol: a ? KEY(pg) + '<div class="ans">' + a + '</div>' : NOKEY });
}

/* ---------- Problem Set 4.2 (book p. 231) ---------- */
X('4.2', 1, 'Determinants of 2A, −A, A², A⁻¹ (4 by 4)', R`If a 4 by 4 matrix has $\det A = \tfrac12$, find $\det(2A)$, $\det(-A)$, $\det(A^2)$, and $\det(A^{-1})$.`,
R`$\det(2A) = 8$ and $\det(-A) = (-1)^4\det A = \tfrac12$ and $\det(A^2) = \tfrac14$ and $\det(A^{-1}) = 2$.`, 451);
X('4.2', 2, 'Determinants of ½A, −A, A², A⁻¹ (3 by 3)', R`If a 3 by 3 matrix has $\det A = -1$, find $\det(\tfrac12A)$, $\det(-A)$, $\det(A^2)$, and $\det(A^{-1})$.`);
X('4.2', 4, 'Determinants from pivots', R`By applying row operations to produce an upper triangular $U$, compute
$$\det\begin{bmatrix} 1 & 2 & -2 & 0\\ 2 & 3 & -4 & 1\\ -1 & -2 & 0 & 2\\ 0 & 2 & 5 & 3 \end{bmatrix}\quad\text{and}\quad \det\begin{bmatrix} 2 & -1 & 0 & 0\\ -1 & 2 & -1 & 0\\ 0 & -1 & 2 & -1\\ 0 & 0 & -1 & 2 \end{bmatrix}.$$
Exchange rows 3 and 4 of the second matrix and recompute the pivots and determinant.`);
X('4.2', 5, 'Counting row exchanges', R`Count row exchanges to find these determinants:
$$\det\begin{bmatrix} 0 & 0 & 0 & 1\\ 0 & 0 & 1 & 0\\ 0 & 1 & 0 & 0\\ 1 & 0 & 0 & 0 \end{bmatrix} = \pm1\quad\text{and}\quad \det\begin{bmatrix} 0 & 1 & 0 & 0\\ 0 & 0 & 1 & 0\\ 0 & 0 & 0 & 1\\ 1 & 0 & 0 & 0 \end{bmatrix} = -1.$$`,
R`For the first matrix, two row exchanges will produce the identity matrix. The second matrix needs three row exchanges to reach $I$.`, 451);
X('4.2', 7, 'Rank one, triangular, inverse, reverse-triangular', R`Find the determinants of:<br>
(a) a rank one matrix $A = \begin{bmatrix} 1\\ 4\\ 2 \end{bmatrix}\begin{bmatrix} 2 & -1 & 2 \end{bmatrix}$.<br>
(b) the upper triangular matrix $U = \begin{bmatrix} 4 & 4 & 8 & 8\\ 0 & 1 & 2 & 2\\ 0 & 0 & 2 & 6\\ 0 & 0 & 0 & 2 \end{bmatrix}$.<br>
(c) the lower triangular matrix $U^{\mathrm T}$.<br>
(d) the inverse matrix $U^{-1}$.<br>
(e) the "reverse-triangular" matrix that results from row exchanges, $M = \begin{bmatrix} 0 & 0 & 0 & 2\\ 0 & 0 & 2 & 6\\ 0 & 1 & 2 & 2\\ 4 & 4 & 8 & 8 \end{bmatrix}$.`,
R`$\det A = 0$ (singular); $\ \det U = 16$; $\ \det U^{\mathrm T} = 16$; $\ \det U^{-1} = 1/16$; $\ \det M = 16$ (2 exchanges).`, 451);
X('4.2', 10, 'Determinant of an orthogonal matrix', R`If $Q$ is an orthogonal matrix, so that $Q^{\mathrm T}Q = I$, prove that $\det Q$ equals $+1$ or $-1$. What kind of box is formed from the rows (or columns) of $Q$?`);
X('4.2', 12, 'The 3 by 3 Vandermonde determinant', R`Use row operations to verify that the 3 by 3 "Vandermonde determinant" is
$$\det\begin{bmatrix} 1 & a & a^2\\ 1 & b & b^2\\ 1 & c & c^2 \end{bmatrix} = (b - a)(c - a)(c - b).$$`);
X('4.2', 13, 'Skew-symmetric determinants', R`(a) A skew-symmetric matrix satisfies $K^{\mathrm T} = -K$, as in
$$K = \begin{bmatrix} 0 & a & b\\ -a & 0 & c\\ -b & -c & 0 \end{bmatrix}.$$
In the 3 by 3 case, why is $\det(-K) = (-1)^3\det K$? On the other hand $\det K^{\mathrm T} = \det K$ (always). Deduce that the determinant must be zero.<br>
(b) Write down a 4 by 4 skew-symmetric matrix with $\det K$ not zero.`,
R`(a) Rule 3 (factoring $-1$ from each row) gives $\det(K^{\mathrm T}) = (-1)^3\det K$. Then $-\det K = \det K^{\mathrm T} = \det K$ gives $\det K = 0$.<br>
(b) $\begin{bmatrix} 0 & 0 & 0 & 1\\ 0 & 0 & 1 & 0\\ 0 & -1 & 0 & 0\\ -1 & 0 & 0 & 0 \end{bmatrix}$ has $\det = 1$.`, '451–452');
X('4.2', 14, 'True or false: determinants', R`True or false, with reason if true and counterexample if false:<br>
(a) If $A$ and $B$ are identical except that $b_{11} = 2a_{11}$, then $\det B = 2\det A$.<br>
(b) The determinant is the product of the pivots.<br>
(c) If $A$ is invertible and $B$ is singular, then $A + B$ is invertible.<br>
(d) If $A$ is invertible and $B$ is singular, then $AB$ is singular.<br>
(e) The determinant of $AB - BA$ is zero.`);
X('4.2', 15, 'Rows adding to zero or one', R`If every row of $A$ adds to zero, prove that $\det A = 0$. If every row adds to 1, prove that $\det(A - I) = 0$. Show by example that this does not imply $\det A = 1$.`,
R`Adding every column of $A$ to the first column makes it a zero column, so $\det A = 0$. If every row of $A$ adds to 1, then every row of $A - I$ adds to 0 and $\det(A - I) = 0$. But $\det A$ need not be 1: $A = \begin{bmatrix} \frac12 & \frac12\\ \frac12 & \frac12 \end{bmatrix}$ has $\det(A - I) = 0$, but $\det A = 0 \ne 1$.`, 452);

/* ---------- Problem Set 4.3 (book p. 241) ---------- */
X('4.3', 3, 'True or false: formulas', R`True or false?<br>
(a) The determinant of $S^{-1}AS$ equals the determinant of $A$.<br>
(b) If $\det A = 0$ then at least one of the cofactors must be zero.<br>
(c) A matrix whose entries are 0s and 1s has determinant 1, 0, or $-1$.`,
R`(a) True (product rule). &nbsp; (b) False (all 1s). &nbsp; (c) False ($\det[1\ 1\ 0;\ 0\ 1\ 1;\ 1\ 0\ 1] = 2$).`, 452);
X('4.3', 8, 'Determinants of 0–1 matrices Aₙ', R`Compute the determinants of $A_2$, $A_3$, $A_4$. Can you predict $A_n$?
$$A_2 = \begin{bmatrix} 0 & 1\\ 1 & 0 \end{bmatrix}\qquad A_3 = \begin{bmatrix} 0 & 1 & 1\\ 1 & 0 & 1\\ 1 & 1 & 0 \end{bmatrix}\qquad A_4 = \begin{bmatrix} 0 & 1 & 1 & 1\\ 1 & 0 & 1 & 1\\ 1 & 1 & 0 & 1\\ 1 & 1 & 1 & 0 \end{bmatrix}.$$
Use row operations to produce zeros, or use cofactors of row 1.`);

/* ---------- Problem Set 4.4 (book p. 253) ---------- */
X('4.4', 1, 'Cofactors and the inverse', R`Find the determinant and all nine cofactors $C_{ij}$ of this triangular matrix:
$$A = \begin{bmatrix} 1 & 2 & 3\\ 0 & 4 & 0\\ 0 & 0 & 5 \end{bmatrix}.$$
Form $C^{\mathrm T}$ and verify that $AC^{\mathrm T} = (\det A)I$. What is $A^{-1}$?`,
R`$\det A = 20$; $\ C^{\mathrm T} = \begin{bmatrix} 20 & -10 & -12\\ 0 & 5 & 0\\ 0 & 0 & 4 \end{bmatrix}$; $\ AC^{\mathrm T} = 20I$; $\ A^{-1} = \dfrac1{20}\begin{bmatrix} 20 & -10 & -12\\ 0 & 5 & 0\\ 0 & 0 & 4 \end{bmatrix}$.`, 454);
X('4.4', 3, "Cramer's Rule", R`Find $x$, $y$, and $z$ by Cramer's Rule in equation (4):
$$\begin{aligned} ax + by &= 1\\ cx + dy &= 0 \end{aligned}\qquad\text{and}\qquad \begin{aligned} x + 4y - z &= 1\\ x + y + z &= 0\\ 2x \phantom{{}+4y} + 3z &= 0. \end{aligned}$$`,
R`$(x, y) = \big(d/(ad - bc),\ -c/(ad - bc)\big)$; $\ (x, y, z) = (3, -1, -2)$.`, 454);
X('4.4', 13, "Solving systems by Cramer's Rule", R`Solve these linear equations by Cramer's Rule $x_j = \det B_j/\det A$:
$$\text{(a)}\ \begin{aligned} 2x_1 + 5x_2 &= 1\\ x_1 + 4x_2 &= 2. \end{aligned}\qquad \text{(b)}\ \begin{aligned} 2x_1 + x_2 \phantom{{}+x_3} &= 1\\ x_1 + 2x_2 + x_3 &= 70\\ x_2 + 2x_3 &= 0. \end{aligned}$$`,
R`(a) $\det A = 3$, $\det B_1 = -6$, $\det B_2 = 3$, so $x_1 = -6/3 = -2$ and $x_2 = 3/3 = 1$.<br>
(b) $|A| = 4$, $|B_1| = 3$, $|B_2| = -2$, $|B_3| = 1$. So $x_1 = \tfrac34$ and $x_2 = -\tfrac12$ and $x_3 = \tfrac14$.<br>
<small>(The key's part (b) corresponds to a right side $(1, 0, 0)$; the "70" printed in the exercise looks like a typo for 0.)</small>`, 454);
X('4.4', 18, 'Inverse from the cofactor formula', R`Find $A^{-1}$ from the cofactor formula $C^{\mathrm T}/\det A$. Use symmetry in part (b):
$$\text{(a)}\ A = \begin{bmatrix} 1 & 2 & 0\\ 0 & 3 & 0\\ 0 & 4 & 1 \end{bmatrix}.\qquad \text{(b)}\ A = \begin{bmatrix} 2 & -1 & 0\\ -1 & 2 & -1\\ 0 & -1 & 2 \end{bmatrix}.$$`);
X('4.4', 24, 'Integer matrices with det ±1', R`If all entries of $A$ are integers, and $\det A = 1$ or $-1$, prove that all entries of $A^{-1}$ are integers. Give a 2 by 2 example.`);

window.SITE.add(ch);
})();

/* MATH 201 · Chapter 3 exercises (Strang, Linear Algebra and Its Applications 4th ed., Problem Sets 3.1–3.4).
   The exercises are not solved: each one shows only the answer printed in the book's answer key (Solutions to Selected Exercises). */
(function () {
const R = String.raw;
const ch = window.__m201_3;
const P = ch.problems;
const KEY = pg => '<p class="meth">Answer from the book\'s answer key (Solutions to Selected Exercises, @@s:' + pg + '@@):</p>';
const NOKEY = '<p class="meth">The book\'s answer key (Solutions to Selected Exercises) gives no answer for this exercise. It lists answers mainly for odd-numbered exercises.</p>';
const SEC = { '3.1': 'Section 3.1 Orthogonal Vectors and Subspaces', '3.2': 'Section 3.2 Cosines and Projections onto Lines', '3.3': 'Section 3.3 Projections and Least Squares', '3.4': 'Section 3.4 Orthogonal Bases and Gram-Schmidt' };
function X(s, k, topic, q, a, pg) {
  P.push({ n: s.split('.')[1] + '_' + k, label: s + '.' + k, title: 'Exercise ' + s + '.' + k, sec: SEC[s], topic: topic, q: q,
    sol: a ? KEY(pg) + '<div class="ans">' + a + '</div>' : NOKEY });
}

/* ---------- Problem Set 3.1 (book p. 167) ---------- */
X('3.1', 1, 'Lengths and inner product', R`Find the lengths and the inner product of $x = (1, 4, 0, 2)$ and $y = (2, -2, 1, 3)$.`,
R`$\|x\| = \sqrt{21}$; $\ \|y\| = 3\sqrt2$; $\ x^{\mathrm T}y = 0$.`, 446);
X('3.1', 6, 'Orthonormal basis of a complement', R`Find all vectors in $\mathbf R^3$ that are orthogonal to $(1, 1, 1)$ and $(1, -1, 0)$. Produce an orthonormal basis from these vectors (mutually orthogonal unit vectors).`);
X('3.1', 7, 'Vectors orthogonal to the subspaces', R`Find a vector $x$ orthogonal to the row space of $A$, and a vector $y$ orthogonal to the column space, and a vector $z$ orthogonal to the nullspace:
$$A = \begin{bmatrix} 1 & 2 & 1\\ 2 & 4 & 3\\ 3 & 6 & 4 \end{bmatrix}.$$`,
R`$x = (-2, 1, 0)$; $\ y = (-1, -1, 1)$; the row $z = (1, 2, 1)$ is orthogonal to the nullspace.`, 446);
X('3.1', 9, 'Orthogonal complement of a plane', R`Find the orthogonal complement of the plane spanned by the vectors $(1, 1, 2)$ and $(1, 2, 3)$, by taking these to be the rows of $A$ and solving $Ax = 0$. Remember that the complement is a whole line.`,
R`The orthogonal complement is the line through $(-1, -1, 1)$ and $(0, 0, 0)$.`, 446);
X('3.1', 12, 'Row space and nullspace components', R`Find a basis for the orthogonal complement of the row space of $A$:
$$A = \begin{bmatrix} 1 & 0 & 2\\ 1 & 1 & 4 \end{bmatrix}.$$
Split $x = (3, 3, 3)$ into a row space component $x_r$ and a nullspace component $x_n$.`);
X('3.1', 14, 'x − y orthogonal to x + y', R`Show that $x - y$ is orthogonal to $x + y$ if and only if $\|x\| = \|y\|$.`);
X('3.1', 16, 'Vectors perpendicular to two vectors', R`Find all vectors that are perpendicular to $(1, 4, 4, 1)$ and $(2, 9, 8, 2)$.`);
X('3.1', 19, 'Why these statements are false', R`Why are these statements false?<br>
(a) If $\mathbf V$ is orthogonal to $\mathbf W$, then $\mathbf V^\perp$ is orthogonal to $\mathbf W^\perp$.<br>
(b) $\mathbf V$ orthogonal to $\mathbf W$ and $\mathbf W$ orthogonal to $\mathbf Z$ makes $\mathbf V$ orthogonal to $\mathbf Z$.`,
R`(a) If $\mathbf V$ and $\mathbf W$ are lines in $\mathbf R^3$, $\mathbf V^\perp$ and $\mathbf W^\perp$ are intersecting planes. &nbsp; (b) $\mathbf V$.`, 446);
X('3.1', 21, 'A plane as nullspace and row space', R`Let $\mathbf P$ be the plane in $\mathbf R^2$ with equation $x + 2y - z = 0$. Find a vector perpendicular to $\mathbf P$. What matrix has the plane $\mathbf P$ as its nullspace, and what matrix has $\mathbf P$ as its row space?<br><small>(The book prints $\mathbf R^2$; the plane lives in $\mathbf R^3$.)</small>`,
R`$(1, 2, -1)$ is perpendicular to $\mathbf P$. $A = \begin{bmatrix} 1 & 1 & 3\\ 0 & 1 & 2 \end{bmatrix}$ has $\boldsymbol N(A) = \mathbf P$; $B = [1\ \ 2\ \ -1]$ has row space $= \mathbf P$.`, 446);
X('3.1', 22, 'Basis for S⊥', R`Let $\mathbf S$ be the subspace of $\mathbf R^4$ containing all vectors with $x_1 + x_2 + x_3 + x_4 = 0$. Find a basis for the space $\mathbf S^\perp$, containing all vectors orthogonal to $\mathbf S$.`);
X('3.1', 45, 'Columns of A⁻¹ and rows of A', R`Suppose an $n$ by $n$ matrix is invertible: $AA^{-1} = I$. Then the first column of $A^{-1}$ is orthogonal to the space spanned by which rows of $A$?`,
R`Column 1 of $A^{-1}$ is orthogonal to the space spanned by the 2nd, …, $n$th rows of $A$.`, 447);

/* ---------- Problem Set 3.2 (book p. 177) ---------- */
X('3.2', 3, 'Closest multiple of a', R`What multiple of $a = (1, 1, 1)$ is closest to the point $b = (2, 4, 4)$? Find also the point closest to $a$ on the line through $b$.`,
R`$p = (10/3, 10/3, 10/3)$; $\ (5/9, 10/9, 10/9)$.`, 447);
X('3.2', 14, 'Projection onto a line of intersection', R`What matrix $P$ projects every point in $\mathbf R^3$ onto the line of intersection of the planes $x + y + t = 0$ and $x - t = 0$?`);
X('3.2', 17, 'Project b onto a', R`Project the vector $b$ onto the line through $a$. Check that $e$ is perpendicular to $a$:
$$\text{(a)}\ b = \begin{bmatrix} 1\\ 2\\ 2 \end{bmatrix}\ \text{and}\ a = \begin{bmatrix} 1\\ 1\\ 1 \end{bmatrix}.\qquad \text{(b)}\ b = \begin{bmatrix} 1\\ 3\\ 1 \end{bmatrix}\ \text{and}\ a = \begin{bmatrix} -1\\ -3\\ -1 \end{bmatrix}.$$`,
R`(a) $a^{\mathrm T}b/a^{\mathrm T}a = 5/3$; $p = (5/3, 5/3, 5/3)$; $e = (-2/3, 1/3, 1/3)$ has $e^{\mathrm T}a = 0$. &nbsp; (b) $a^{\mathrm T}b/a^{\mathrm T}a = -1$; $p = (1, 3, 1) = b$ and $e = (0, 0, 0)$.`, 448);
X('3.2', 18, 'Draw and compute the projection', R`Draw the projection of $b$ onto $a$ and also compute it from $p = \hat x a$:
$$\text{(a)}\ b = \begin{bmatrix} \cos\theta\\ \sin\theta \end{bmatrix}\ \text{and}\ a = \begin{bmatrix} 1\\ 0 \end{bmatrix}.\qquad \text{(b)}\ b = \begin{bmatrix} 1\\ 1 \end{bmatrix}\ \text{and}\ a = \begin{bmatrix} 1\\ -1 \end{bmatrix}.$$`);
X('3.2', 21, 'Projection matrices onto perpendicular lines', R`Compute the projection matrices $aa^{\mathrm T}/a^{\mathrm T}a$ onto the lines through $a_1 = (-1, 2, 2)$ and $a_2 = (2, 2, -1)$. Multiply those projection matrices and explain why their product $P_1P_2$ is what it is.`,
R`$P_1 = \dfrac19\begin{bmatrix} 1 & -2 & -2\\ -2 & 4 & 4\\ -2 & 4 & 4 \end{bmatrix}$, $\ P_2 = \dfrac19\begin{bmatrix} 4 & 4 & -2\\ 4 & 4 & -2\\ -2 & -2 & 1 \end{bmatrix}$. $\ P_1P_2$ = zero matrix because $a_1 \perp a_2$.`, 448);

/* ---------- Problem Set 3.3 (book p. 190) ---------- */
X('3.3', 3, 'Least squares with two unknowns', R`Solve $Ax = b$ by least squares, and find $p = A\hat x$ if
$$A = \begin{bmatrix} 1 & 0\\ 0 & 1\\ 1 & 1 \end{bmatrix},\qquad b = \begin{bmatrix} 1\\ 1\\ 0 \end{bmatrix}.$$
Verify that the error $b - p$ is perpendicular to the columns of $A$.`,
R`$\hat x = \begin{bmatrix} 1/3\\ 1/3 \end{bmatrix}$; $\ p = \begin{bmatrix} 1/3\\ 1/3\\ 2/3 \end{bmatrix}$; $\ b - p = \begin{bmatrix} 2/3\\ 2/3\\ -2/3 \end{bmatrix}$ is perpendicular to both columns.`, 448);

/* ---------- Problem Set 3.4 (book p. 208) ---------- */
X('3.4', 13, 'Gram-Schmidt and A = QR', R`Apply the Gram-Schmidt process to
$$a = \begin{bmatrix} 0\\ 0\\ 1 \end{bmatrix},\quad b = \begin{bmatrix} 0\\ 1\\ 1 \end{bmatrix},\quad c = \begin{bmatrix} 1\\ 1\\ 1 \end{bmatrix}$$
and write the result in the form $A = QR$.`,
R`$A = \begin{bmatrix} 0 & 0 & 1\\ 0 & 1 & 1\\ 1 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 1\\ 0 & 1 & 0\\ 1 & 0 & 0 \end{bmatrix}\begin{bmatrix} 1 & 1 & 1\\ 0 & 1 & 1\\ 0 & 0 & 1 \end{bmatrix} = QR$.`, 450);
X('3.4', 15, 'Orthonormal set and least squares', R`Find an orthonormal set $q_1, q_2, q_3$ for which $q_1, q_2$ span the column space of
$$A = \begin{bmatrix} 1 & 1\\ 2 & -1\\ -2 & 4 \end{bmatrix}.$$
Which fundamental subspace contains $q_3$? What is the least-squares solution of $Ax = b$ if $b = [1\ \ 2\ \ 7]^{\mathrm T}$?`,
R`$q_1 = \begin{bmatrix} 1/3\\ 2/3\\ -2/3 \end{bmatrix}$, $\ q_2 = \begin{bmatrix} 2/3\\ 1/3\\ 2/3 \end{bmatrix}$, $\ q_3 = \begin{bmatrix} -2/3\\ 2/3\\ 1/3 \end{bmatrix}$ is in the left nullspace; $\ \hat x = \begin{bmatrix} q_1^{\mathrm T}b\\ q_2^{\mathrm T}b \end{bmatrix} = \begin{bmatrix} 1\\ 2 \end{bmatrix}$.`, 450);
X('3.4', 16, 'Gram-Schmidt as A = QR', R`Express the Gram-Schmidt orthogonalization of $a_1, a_2$ as $A = QR$:
$$a_1 = \begin{bmatrix} 1\\ 2\\ 2 \end{bmatrix},\qquad a_2 = \begin{bmatrix} 1\\ 3\\ 1 \end{bmatrix}.$$
Given $n$ vectors $a_i$ with $m$ components, what are the shapes of $A$, $Q$, and $R$?`);

window.SITE.add(ch);
})();

/* MATH 201 · Chapter 3. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 3.1–3.4. */
(function () {
const R = String.raw;
window.__m201_3 = {
  course: 'm201', id: '3',
  title: 'Orthogonality',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 3, Sections 3.1–3.4 (pp. 160–209). Only the sections with assigned exercises are covered. Boxed results are cited by Strang\'s own labels (3A, 3B, …).',
  problemSource: 'Assigned exercises from Problem Sets 3.1–3.4. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 3',
  pfx: '3.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '3.1': { tex: R`\|x\|^2 = x^{\mathrm T}x = x_1^2 + x_2^2 + \dots + x_n^2`, desc: R`Length squared (Pythagoras in $n$ dimensions).`, sec: 's1' },
    '3.2': { tex: R`x^{\mathrm T}y = 0 \iff x \perp y`, desc: R`Orthogonal vectors (Strang 3A).`, sec: 's1' },
    '3.3': { tex: R`\mathbf N(A) = \mathbf C(A^{\mathrm T})^\perp,\qquad \mathbf N(A^{\mathrm T}) = \mathbf C(A)^\perp`, desc: R`Fundamental Theorem, Part II (Strang 3C, 3D): nullspace and row space are orthogonal complements in $\mathbf R^n$; left nullspace and column space are orthogonal complements in $\mathbf R^m$.`, sec: 's1' },
    '3.4': { tex: R`x = x_r + x_n,\qquad x_r \in \mathbf C(A^{\mathrm T}),\ x_n \in \mathbf N(A)`, desc: R`Every $x$ in $\mathbf R^n$ splits into a row space part and a nullspace part; $Ax = Ax_r$.`, sec: 's1' },
    '3.5': { tex: R`\cos\theta = \frac{a^{\mathrm T}b}{\|a\|\,\|b\|}`, desc: R`Angle between nonzero vectors (Strang 3G).`, sec: 's2' },
    '3.6': { tex: R`|a^{\mathrm T}b| \le \|a\|\,\|b\|`, desc: R`Schwarz inequality (Strang 3I): $|\cos\theta| \le 1$.`, sec: 's2' },
    '3.7': { tex: R`\hat x = \frac{a^{\mathrm T}b}{a^{\mathrm T}a},\qquad p = \hat x\,a = \frac{a^{\mathrm T}b}{a^{\mathrm T}a}\,a`, desc: R`Projection of $b$ onto the line through $a$ (Strang 3H): the closest point to $b$ on that line.`, sec: 's2' },
    '3.8': { tex: R`P = \frac{aa^{\mathrm T}}{a^{\mathrm T}a}`, desc: R`Projection matrix onto the line through $a$: $p = Pb$, $P^{\mathrm T} = P$, $P^2 = P$, rank 1.`, sec: 's2' },
    '3.9': { tex: R`A^{\mathrm T}A\hat x = A^{\mathrm T}b`, desc: R`Normal equations for the least-squares solution $\hat x$ (Strang 3L).`, sec: 's3' },
    '3.10': { tex: R`p = A\hat x = A(A^{\mathrm T}A)^{-1}A^{\mathrm T}b,\qquad P = A(A^{\mathrm T}A)^{-1}A^{\mathrm T}`, desc: R`Projection onto the column space, for independent columns (Strang 3M, 3N). $P^2 = P = P^{\mathrm T}$.`, sec: 's3' },
    '3.11': { tex: R`q_i^{\mathrm T}q_j = \begin{cases} 0 & i \ne j\\ 1 & i = j \end{cases}\qquad\Longleftrightarrow\qquad Q^{\mathrm T}Q = I`, desc: R`Orthonormal vectors as the columns of $Q$ (Strang 3P, 3Q). If $Q$ is square, $Q^{-1} = Q^{\mathrm T}$.`, sec: 's4' },
    '3.12': { tex: R`\|Qx\| = \|x\|,\qquad (Qx)^{\mathrm T}(Qy) = x^{\mathrm T}y`, desc: R`$Q$ preserves lengths and inner products (Strang 3R).`, sec: 's4' },
    '3.13': { tex: R`q_j = \frac{A_j}{\|A_j\|},\qquad A_j = a_j - (q_1^{\mathrm T}a_j)q_1 - \dots - (q_{j-1}^{\mathrm T}a_j)q_{j-1}`, desc: R`Gram-Schmidt (Strang 3T).`, sec: 's4' },
    '3.14': { tex: R`A = QR,\qquad R = Q^{\mathrm T}A \ \text{(upper triangular)},\qquad R\hat x = Q^{\mathrm T}b`, desc: R`Gram-Schmidt as a factorization (Strang 3U), and least squares with it (Strang 3S).`, sec: 's4' }
  },
  sections: [
{ id: 's1', title: '3.1 Orthogonal Vectors and Subspaces', pages: '160–169', html: R`
<p class="ref">Strang Sec. 3.1, pp. 160–169. Uses the inner product @@e:1.22@@ and the four subspaces @@e:2.11@@. Used in Exercises 3.1.1–3.1.45, and in 3.2–3.4 (projections are built on orthogonality).</p>
<p><b>Symbols:</b> $\|x\|$ = length of $x$; $x^{\mathrm T}y$ = inner product; $\mathbf V^\perp$ = orthogonal complement of $\mathbf V$ ("V perp").</p>
@@E:3.1@@
<div class="deriv"><div class="dh">Derivation of (3.2) (Strang p. 161, 3A)</div>
<p>1. $x$ and $y$ are perpendicular when the triangle with sides $x$, $y$, $x - y$ is a right triangle: $\|x\|^2 + \|y\|^2 = \|x - y\|^2$.</p>
<p>2. Expand the right side with @@e:3.1@@: $\|x - y\|^2 = \sum (x_i - y_i)^2 = \|x\|^2 - 2x^{\mathrm T}y + \|y\|^2$.</p>
<p>3. Comparing, the condition is $x^{\mathrm T}y = 0$. Similarly $(x - y)^{\mathrm T}(x + y) = \|x\|^2 - \|y\|^2$, so $x - y \perp x + y$ exactly when $\|x\| = \|y\|$.</p></div>
@@E:3.2@@
<p>Nonzero mutually orthogonal vectors are independent: take the inner product of $c_1v_1 + \dots + c_kv_k = 0$ with $v_i$ to get $c_i\|v_i\|^2 = 0$. <b>Unit vector:</b> $x/\|x\|$. <b>Orthonormal</b> = mutually orthogonal unit vectors.</p>
<p><b>Orthogonal subspaces</b> (definition, 3B): every vector in $\mathbf V$ is orthogonal to every vector in $\mathbf W$ (enough to check basis vectors). <b>Orthogonal complement</b> (definition): $\mathbf V^\perp$ = <i>all</i> vectors orthogonal to $\mathbf V$. Orthogonal subspaces need not be complements (two perpendicular lines in $\mathbf R^3$), and orthogonality is not transitive.</p>
<div class="deriv"><div class="dh">Derivation of (3.3) (Strang pp. 162–164, 3C, 3D)</div>
<p>1. $Ax = 0$ says (row $i$)$\cdot x = 0$ for every row; hence $x$ is orthogonal to every combination of rows. So $\mathbf N(A) \perp \mathbf C(A^{\mathrm T})$.</p>
<p>2. Every vector orthogonal to all rows satisfies $Ax = 0$, so $\mathbf N(A)$ contains <i>all</i> of $\mathbf C(A^{\mathrm T})^\perp$. Dimensions agree: $r + (n - r) = n$.</p>
<p>3. Apply the same to $A^{\mathrm T}$: $\mathbf N(A^{\mathrm T}) \perp \mathbf C(A)$, with $r + (m - r) = m$.</p></div>
@@E:3.3@@
<div class="box"><p><b>Computing a complement:</b> to find all vectors orthogonal to given vectors (or to a subspace spanned by them), put them as the <i>rows</i> of a matrix and solve $Ax = 0$; the special solutions are a basis of the complement. A plane $a^{\mathrm T}x = 0$ in $\mathbf R^3$ is the nullspace of the 1 by 3 matrix $a^{\mathrm T}$; its complement is the line through $a$. To find vectors orthogonal to $\mathbf C(A)$, solve $A^{\mathrm T}y = 0$; orthogonal to $\mathbf N(A)$ means in the row space. From $AA^{-1} = I$: column $j$ of $A^{-1}$ is orthogonal to every row of $A$ except row $j$.</p></div>
@@E:3.4@@
<div class="deriv"><div class="dh">Splitting $x$ (Strang pp. 165–166, 3F)</div>
<p>1. Since the dimensions add to $n$, a basis of the row space together with a basis of the nullspace is a basis of $\mathbf R^n$. So $x = (\text{combination of rows}) + (\text{combination of special solutions})$.</p>
<p>2. Solve for the coefficients (a linear system), or take inner products using the orthogonality of the two parts.</p>
<p>3. $Ax_n = 0$ gives $Ax = Ax_r$: $A$ maps the row space one-to-one onto the column space.</p></div>
<p>Also (Strang 3E): $Ax = b$ is solvable exactly when $y^{\mathrm T}b = 0$ for every $y$ with $y^{\mathrm T}A = 0$, i.e. $b \perp \mathbf N(A^{\mathrm T})$.</p>
` },
{ id: 's2', title: '3.2 Cosines and Projections onto Lines', pages: '170–179', html: R`
<p class="ref">Strang Sec. 3.2, pp. 170–179. Uses @@e:3.1@@ and @@e:3.2@@. Used in Exercises 3.2.3–3.2.21; the general projection in 3.3 extends it.</p>
<p><b>Symbols:</b> $a$ = direction of the line; $b$ = the vector being projected; $\hat x$ = the number with $p = \hat x a$; $p$ = projection; $e = b - p$ = error; $P$ = projection matrix.</p>
@@E:3.5@@
<div class="deriv"><div class="dh">Derivation of (3.5) (Strang pp. 171–173)</div>
<p>In the plane: $a = \|a\|(\cos\beta, \sin\beta)$, $b = \|b\|(\cos\alpha, \sin\alpha)$, and $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta = a^{\mathrm T}b/(\|a\|\|b\|)$. In general, the law of cosines $\|b - a\|^2 = \|a\|^2 + \|b\|^2 - 2\|a\|\|b\|\cos\theta$ compared with the expansion of $\|b - a\|^2$ gives the same formula.</p></div>
@@E:3.6@@
@@E:3.7@@
<div class="deriv"><div class="dh">Derivation of (3.7) (Strang pp. 173–174, 3H)</div>
<p>1. The closest point $p = \hat x a$ on the line makes the error perpendicular to the line: $a^{\mathrm T}(b - \hat x a) = 0$ (otherwise moving along the line would reduce the distance).</p>
<p>2. Solve: $\hat x\,a^{\mathrm T}a = a^{\mathrm T}b$, so $\hat x = a^{\mathrm T}b/a^{\mathrm T}a$.</p>
<p>3. Check: $e = b - p$ satisfies $a^{\mathrm T}e = 0$. The point closest to $a$ on the line through $b$ is found the same way with the roles exchanged: $(b^{\mathrm T}a/b^{\mathrm T}b)\,b$.</p></div>
@@E:3.8@@
<div class="deriv"><div class="dh">Derivation of (3.8) (Strang p. 175)</div>
<p>$p = a\hat x = a\,\dfrac{a^{\mathrm T}b}{a^{\mathrm T}a} = \dfrac{aa^{\mathrm T}}{a^{\mathrm T}a}\,b$ (move the number $a^{\mathrm T}b$ and regroup by associativity). Then $P^2 = \dfrac{a(a^{\mathrm T}a)a^{\mathrm T}}{(a^{\mathrm T}a)^2} = P$ and $P^{\mathrm T} = P$.</p></div>
<div class="box"><p>$\mathbf C(P)$ is the line through $a$; $\mathbf N(P)$ is the plane $a^{\mathrm T}x = 0$. Rescaling $a$ does not change $P$. For perpendicular $a_1$, $a_2$: $P_1P_2 = \dfrac{a_1(a_1^{\mathrm T}a_2)a_2^{\mathrm T}}{\dots} = 0$. To project onto a line given as the intersection of planes, first find its direction $a$ by solving the plane equations (a nullspace), then use @@e:3.8@@.</p></div>
` },
{ id: 's3', title: '3.3 Projections and Least Squares', pages: '180–193', html: R`
<p class="ref">Strang Sec. 3.3, pp. 180–193. Uses @@e:3.3@@ and the one-line case @@e:3.7@@. Used in Exercise 3.3.3, and in 3.4.15 (least squares with $Q$).</p>
<p><b>Symbols:</b> $A$ = $m$ by $n$ matrix with independent columns ($m > n$); $b$ = data vector; $\hat x$ = least-squares solution; $p$ = projection of $b$ onto $\mathbf C(A)$; $e = b - A\hat x$ = error.</p>
<div class="deriv"><div class="dh">Derivation of (3.9) (Strang pp. 181–182, 3L)</div>
<p>1. When $Ax = b$ has no solution, choose $\hat x$ to make $\|Ax - b\|$ as small as possible. $A\hat x$ must be the point of the subspace $\mathbf C(A)$ closest to $b$.</p>
<p>2. As for a line, the error must be perpendicular to the subspace: $e \perp$ every column of $A$, i.e. $A^{\mathrm T}(b - A\hat x) = 0$. (So $e \in \mathbf N(A^{\mathrm T})$, by @@e:3.3@@.)</p>
<p>3. Rearranging gives the normal equations @@e:3.9@@.</p></div>
@@E:3.9@@
<div class="deriv"><div class="dh">Derivation of (3.10) (Strang p. 184, 3M, 3N)</div>
<p>1. $A^{\mathrm T}A$ is invertible when the columns are independent: if $A^{\mathrm T}Ax = 0$ then $x^{\mathrm T}A^{\mathrm T}Ax = \|Ax\|^2 = 0$, so $Ax = 0$, so $x = 0$.</p>
<p>2. So $\hat x = (A^{\mathrm T}A)^{-1}A^{\mathrm T}b$ and $p = A\hat x$, which is @@e:3.10@@.</p></div>
@@E:3.10@@
<div class="box"><p><b>Procedure:</b> compute $A^{\mathrm T}A$ and $A^{\mathrm T}b$, solve the $n$ by $n$ system for $\hat x$, then $p = A\hat x$ and $e = b - p$. Check $A^{\mathrm T}e = 0$. If $b \in \mathbf C(A)$ then $p = b$; if $b \perp \mathbf C(A)$ then $p = 0$. $I - P$ projects onto $\mathbf N(A^{\mathrm T})$. Fitting a line $C + Dt$ to points $(t_i, b_i)$ uses $A$ with columns $(1, \dots, 1)$ and $(t_1, \dots, t_m)$ (Strang 3O).</p></div>
` },
{ id: 's4', title: '3.4 Orthogonal Bases and Gram-Schmidt', pages: '194–209', html: R`
<p class="ref">Strang Sec. 3.4, pp. 194–209. Uses projections @@e:3.7@@ and @@e:3.9@@. Used in Exercises 3.1.6, 3.4.13–3.4.16; orthonormal eigenvectors reappear in 5.5.</p>
<p><b>Symbols:</b> $q_1, \dots, q_n$ = orthonormal vectors; $Q$ = matrix with these columns (an <b>orthogonal matrix</b> if square); $a_1, \dots, a_n$ = independent starting vectors; $A_j$ = the $j$th vector after subtracting projections.</p>
@@E:3.11@@
<div class="deriv"><div class="dh">Derivation of (3.11) and (3.12) (Strang pp. 196–197, 3Q, 3R)</div>
<p>1. Entry $(i, j)$ of $Q^{\mathrm T}Q$ is $q_i^{\mathrm T}q_j$: 1 on the diagonal, 0 off it.</p>
<p>2. $\|Qx\|^2 = (Qx)^{\mathrm T}(Qx) = x^{\mathrm T}Q^{\mathrm T}Qx = x^{\mathrm T}x$; the same for inner products.</p>
<p>3. Coordinates are easy: if $b = c_1q_1 + \dots + c_nq_n$, the inner product with $q_i$ gives $c_i = q_i^{\mathrm T}b$. Projection onto $\mathbf C(Q)$: $p = QQ^{\mathrm T}b$, since $Q^{\mathrm T}Q = I$ in @@e:3.10@@.</p></div>
@@E:3.12@@
@@E:3.13@@
<div class="deriv"><div class="dh">Gram-Schmidt (Strang pp. 200–202, 3T)</div>
<p>1. $q_1 = a_1/\|a_1\|$.</p>
<p>2. Subtract from $a_2$ its projection onto $q_1$: $A_2 = a_2 - (q_1^{\mathrm T}a_2)q_1$, which is orthogonal to $q_1$ (check the inner product). Then $q_2 = A_2/\|A_2\|$.</p>
<p>3. Continue: subtract from $a_j$ its projections on all earlier $q$'s, then normalize. Each $q_j$ is a combination of $a_1, \dots, a_j$, so $q_1, \dots, q_j$ span the same space as $a_1, \dots, a_j$. To complete an orthonormal basis of $\mathbf R^m$, continue with any vector not in the span; the extra $q$'s lie in $\mathbf C(A)^\perp = \mathbf N(A^{\mathrm T})$.</p></div>
@@E:3.14@@
<div class="deriv"><div class="dh">Derivation of (3.14) (Strang pp. 203–204, 3U, and 3S)</div>
<p>1. Each $a_j$ is a combination of $q_1, \dots, q_j$ with coefficients $q_i^{\mathrm T}a_j$ (by step 3 of (3.11)). In matrix form $A = QR$ with $R_{ij} = q_i^{\mathrm T}a_j$, which is zero for $i > j$: $R$ is upper triangular. Shapes: $A$ and $Q$ are $m$ by $n$, $R$ is $n$ by $n$.</p>
<p>2. Least squares: $A^{\mathrm T}A = R^{\mathrm T}Q^{\mathrm T}QR = R^{\mathrm T}R$, so the normal equations become $R^{\mathrm T}R\hat x = R^{\mathrm T}Q^{\mathrm T}b$, i.e. $R\hat x = Q^{\mathrm T}b$ (back-substitution).</p></div>
` }
  ],
  problems: []
};
})();

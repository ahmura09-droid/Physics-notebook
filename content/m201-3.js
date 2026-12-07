/* MATH 201 · Chapter 3. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 3.1–3.4. */
(function () {
const R = String.raw;
window.__m201_3 = {
  course: 'm201', id: '3',
  title: 'Orthogonality',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 3, Sections 3.1–3.4 (pp. 160–209). Only the sections with assigned exercises are covered.',
  problemSource: 'Assigned exercises from Problem Sets 3.1–3.4. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 3',
  pfx: '3.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '3.1': { tex: R`\|x\|^2 = x^Tx = x_1^2 + \dots + x_n^2`, desc: R`Length squared of a vector.`, sec: 's1' },
    '3.2': { tex: R`x \perp y \iff x^Ty = 0`, desc: R`Orthogonal vectors (Pythagoras: $\|x\|^2 + \|y\|^2 = \|x + y\|^2$).`, sec: 's1' },
    '3.3': { tex: R`N(A) = C(A^T)^\perp \text{ in } \mathbf{R}^n,\qquad N(A^T) = C(A)^\perp \text{ in } \mathbf{R}^m`, desc: R`Fundamental theorem, part II: the subspaces are orthogonal complements.`, sec: 's1' },
    '3.4': { tex: R`\cos\theta = \frac{a^Tb}{\|a\|\,\|b\|},\qquad |a^Tb| \le \|a\|\,\|b\|`, desc: R`Angle between vectors and the Schwarz inequality.`, sec: 's2' },
    '3.5': { tex: R`p = \frac{a^Tb}{a^Ta}\,a,\qquad P = \frac{aa^T}{a^Ta}`, desc: R`Projection of $b$ onto the line through $a$, and its projection matrix.`, sec: 's2' },
    '3.6': { tex: R`A^TA\hat x = A^Tb`, desc: R`Normal equations: the least-squares solution makes the error $e = b - A\hat x$ perpendicular to every column of $A$.`, sec: 's3' },
    '3.7': { tex: R`p = A\hat x = A(A^TA)^{-1}A^Tb,\qquad P = A(A^TA)^{-1}A^T`, desc: R`Projection onto the column space (independent columns). $P^T = P$ and $P^2 = P$.`, sec: 's3' },
    '3.8': { tex: R`q_i^Tq_j = \begin{cases} 0 & i \ne j\\ 1 & i = j \end{cases},\qquad Q^TQ = I`, desc: R`Orthonormal vectors as the columns of $Q$. If $Q$ is square, $Q^{-1} = Q^T$.`, sec: 's4' },
    '3.9': { tex: R`A = QR`, desc: R`Gram-Schmidt: $Q$ has orthonormal columns, $R = Q^TA$ is upper triangular. Least squares becomes $R\hat x = Q^Tb$.`, sec: 's4' }
  },
  sections: [
{ id: 's1', title: '3.1 Orthogonal Vectors and Subspaces', pages: '160–169', html: R`
<p class="ref">Strang Sec. 3.1, pp. 160–169. Used in Problem Set 3.1.</p>
@@E:3.1@@
@@E:3.2@@
<p>Mutually orthogonal nonzero vectors are linearly independent. Two subspaces $V$ and $W$ are <b>orthogonal</b> if every $v$ in $V$ is orthogonal to every $w$ in $W$. The <b>orthogonal complement</b> $V^\perp$ contains <i>all</i> vectors orthogonal to $V$.</p>
@@E:3.3@@
<div class="box"><p>$Ax = 0$ says every row of $A$ is orthogonal to $x$, which gives @@e:3.3@@. The dimensions add up: $r + (n - r) = n$ and $r + (m - r) = m$. Every $x$ splits as $x_r + x_n$ (row space part plus nullspace part), and $A$ maps the row space one-to-one onto the column space.</p></div>
` },
{ id: 's2', title: '3.2 Cosines and Projections onto Lines', pages: '170–179', html: R`
<p class="ref">Strang Sec. 3.2, pp. 170–179. Used in Problem Set 3.2.</p>
@@E:3.4@@
<p>The projection $p$ of $b$ onto the line through $a$ is the point on the line closest to $b$. The error $e = b - p$ is perpendicular to $a$, so $a^T(b - \hat xa) = 0$ and $\hat x = a^Tb/a^Ta$:</p>
@@E:3.5@@
<div class="box"><p>$P$ is a symmetric rank-1 matrix with $P^2 = P$. Its column space is the line through $a$ and its nullspace is the plane perpendicular to $a$. Rescaling $a$ does not change $P$.</p></div>
` },
{ id: 's3', title: '3.3 Projections and Least Squares', pages: '180–193', html: R`
<p class="ref">Strang Sec. 3.3, pp. 180–193. Used in Problem Set 3.3.</p>
<p>When $Ax = b$ has no solution, choose $\hat x$ to minimize $E = \|Ax - b\|^2$. The best $A\hat x$ is the projection of $b$ onto $C(A)$, and $b - A\hat x$ lies in $N(A^T)$:</p>
@@E:3.6@@
<p>$A^TA$ is symmetric, and it is invertible exactly when the columns of $A$ are independent.</p>
@@E:3.7@@
<div class="box"><p><b>Fitting a line</b> $b = C + Dt$ to points $(t_i, b_i)$: $A$ has columns $(1, \dots, 1)$ and $(t_1, \dots, t_m)$, and the normal equations give $C$ and $D$. If $b$ is in $C(A)$ then $p = b$; if $b \perp C(A)$ then $p = 0$. $I - P$ projects onto $N(A^T)$.</p></div>
` },
{ id: 's4', title: '3.4 Orthogonal Bases and Gram-Schmidt', pages: '194–209', html: R`
<p class="ref">Strang Sec. 3.4, pp. 194–209. Used in Problem Set 3.4.</p>
@@E:3.8@@
<p>Multiplying by $Q$ keeps lengths and inner products: $\|Qx\| = \|x\|$ and $(Qx)^T(Qy) = x^Ty$. In an orthonormal basis, $b = (q_1^Tb)q_1 + \dots + (q_n^Tb)q_n$. Projection onto the column space of $Q$ is $P = QQ^T$.</p>
<p><b>Gram-Schmidt:</b> subtract from each new vector its projections onto the earlier $q$'s, then divide by its length. For example $B = b - (q_1^Tb)q_1$ and $q_2 = B/\|B\|$.</p>
@@E:3.9@@
<div class="box"><p>Functions are vectors too: with $(f, g) = \int f(x)g(x)\,dx$, the functions $1, \cos x, \sin x, \cos 2x, \dots$ are orthogonal on $[0, 2\pi]$, and the Fourier coefficients are projections.</p></div>
` }
  ],
  problems: []
};
})();

/* MATH 201 · Chapter 5. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 5.1–5.6. */
(function () {
const R = String.raw;
window.__m201_5 = {
  course: 'm201', id: '5',
  title: 'Eigenvalues and Eigenvectors',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 5, Sections 5.1–5.6 (pp. 260–343). Only the sections with assigned exercises are covered.',
  problemSource: 'Assigned exercises from Problem Sets 5.1–5.6. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 5',
  pfx: '5.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '5.1': { tex: R`Ax = \lambda x,\qquad \det(A - \lambda I) = 0`, desc: R`Eigenvalue equation and characteristic equation. Each $\lambda$ gives eigenvectors in $N(A - \lambda I)$.`, sec: 's1' },
    '5.2': { tex: R`\lambda_1 + \dots + \lambda_n = a_{11} + \dots + a_{nn},\qquad \lambda_1\cdots\lambda_n = \det A`, desc: R`Trace and determinant.`, sec: 's1' },
    '5.3': { tex: R`S^{-1}AS = \Lambda,\qquad A = S\Lambda S^{-1},\qquad A^k = S\Lambda^kS^{-1}`, desc: R`Diagonalization when $A$ has $n$ independent eigenvectors (the columns of $S$).`, sec: 's2' },
    '5.4': { tex: R`u_k = A^ku_0 = c_1\lambda_1^kx_1 + \dots + c_n\lambda_n^kx_n`, desc: R`Solution of $u_{k+1} = Au_k$, with $u_0 = c_1x_1 + \dots + c_nx_n$.`, sec: 's3' },
    '5.5': { tex: R`u(t) = e^{At}u(0) = c_1e^{\lambda_1t}x_1 + \dots + c_ne^{\lambda_nt}x_n`, desc: R`Solution of $du/dt = Au$. With $A = S\Lambda S^{-1}$, $e^{At} = Se^{\Lambda t}S^{-1}$.`, sec: 's4' },
    '5.6': { tex: R`e^{At} = I + At + \frac{(At)^2}{2!} + \frac{(At)^3}{3!} + \cdots`, desc: R`The matrix exponential, defined by its series.`, sec: 's4' },
    '5.7': { tex: R`x^Hy = \bar x_1y_1 + \dots + \bar x_ny_n,\qquad \|x\|^2 = x^Hx,\qquad A^H = \bar A^T`, desc: R`Complex inner product, length, and conjugate transpose.`, sec: 's5' },
    '5.8': { tex: R`A = U\Lambda U^H \ \ (A^H = A),\qquad U^HU = I`, desc: R`Hermitian matrices have real eigenvalues and orthonormal eigenvectors (spectral theorem). Real symmetric case: $A = Q\Lambda Q^T$.`, sec: 's5' },
    '5.9': { tex: R`B = M^{-1}AM`, desc: R`Similar matrices: same eigenvalues; an eigenvector $x$ of $A$ gives the eigenvector $M^{-1}x$ of $B$.`, sec: 's6' },
    '5.10': { tex: R`U^{-1}AU = T \ \text{(Schur)},\qquad M^{-1}AM = J \ \text{(Jordan)}`, desc: R`Every square matrix is unitarily similar to a triangular $T$, and similar to a Jordan form $J$ with one block per independent eigenvector.`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '5.1 Introduction', pages: '260–271', html: R`
<p class="ref">Strang Sec. 5.1, pp. 260–271. Used in Problem Set 5.1.</p>
@@E:5.1@@
<p>An eigenvector keeps its direction: $Ax$ is a multiple of $x$. Find the $\lambda$'s from the degree-$n$ polynomial $\det(A - \lambda I)$, then solve $(A - \lambda I)x = 0$ for each.</p>
@@E:5.2@@
<div class="box"><p>Triangular matrices have their eigenvalues on the diagonal. $\lambda = 0$ is an eigenvalue exactly when $A$ is singular. $A^2$ has eigenvalues $\lambda^2$ and $A^{-1}$ has $1/\lambda$, with the same eigenvectors. Elimination changes the eigenvalues, and in general the eigenvalues of $A + B$ and $AB$ are not found from those of $A$ and $B$. Real matrices can have complex eigenvalues (a rotation by 90° has $\lambda = \pm i$).</p></div>
` },
{ id: 's2', title: '5.2 Diagonalization of a Matrix', pages: '272–281', html: R`
<p class="ref">Strang Sec. 5.2, pp. 272–281. Used in Problem Set 5.2.</p>
@@E:5.3@@
<p>Eigenvectors for $n$ different eigenvalues are independent, so such a matrix is diagonalizable. With repeated eigenvalues there may be too few eigenvectors.</p>
<div class="box"><p><b>Diagonalizability</b> (enough eigenvectors) and <b>invertibility</b> (no zero eigenvalue) are separate questions. If $A$ and $B$ share the same $S$, then $AB = BA$. $A^k \to 0$ when every $|\lambda_i| \lt 1$.</p></div>
` },
{ id: 's3', title: '5.3 Difference Equations and Powers Aᵏ', pages: '282–295', html: R`
<p class="ref">Strang Sec. 5.3, pp. 282–295. Used in Problem Set 5.3.</p>
@@E:5.4@@
<p><b>Fibonacci:</b> $F_{k+2} = F_{k+1} + F_k$ uses $A = \begin{bmatrix} 1 & 1\\ 1 & 0 \end{bmatrix}$ with $\lambda = (1 \pm \sqrt5)/2$, so $F_k$ grows like $\left(\tfrac{1 + \sqrt5}{2}\right)^k$.</p>
<div class="box"><p><b>Markov matrices</b> have nonnegative entries and columns that add to 1. Then $\lambda = 1$ is an eigenvalue, and its eigenvector is the steady state $u_\infty$ when the other $|\lambda_i| \lt 1$. Stability of $u_{k+1} = Au_k$: stable if all $|\lambda_i| \lt 1$, neutrally stable if some $|\lambda_i| = 1$ and the rest are smaller, unstable if some $|\lambda_i| > 1$.</p></div>
` },
{ id: 's4', title: '5.4 Differential Equations and eᴬᵗ', pages: '296–311', html: R`
<p class="ref">Strang Sec. 5.4, pp. 296–311. Used in Problem Set 5.4.</p>
<p>Pure exponential solutions $u = e^{\lambda t}x$ solve $du/dt = Au$ exactly when $Ax = \lambda x$. Combine them to match $u(0)$:</p>
@@E:5.5@@
@@E:5.6@@
<div class="box"><p><b>Stability</b> of $du/dt = Au$: stable ($u \to 0$) when every $\text{Re}\,\lambda_i \lt 0$; neutral when some $\text{Re}\,\lambda = 0$; unstable when some $\text{Re}\,\lambda > 0$. For 2 by 2: stable exactly when trace $\lt 0$ and determinant $> 0$. A second-order equation $y'' + by' + ky = 0$ becomes a first-order system for $u = (y, y')$.</p></div>
` },
{ id: 's5', title: '5.5 Complex Matrices', pages: '312–323', html: R`
<p class="ref">Strang Sec. 5.5, pp. 312–323. Used in Problem Set 5.5.</p>
@@E:5.7@@
<p>$(AB)^H = B^HA^H$. <b>Hermitian</b>: $A^H = A$; then $x^HAx$ is real, every eigenvalue is real, and eigenvectors for different eigenvalues are orthogonal.</p>
@@E:5.8@@
<div class="box"><p><b>Unitary</b>: $U^HU = I$; it keeps lengths, $\|Ux\| = \|x\|$, and every eigenvalue has $|\lambda| = 1$. <b>Skew-Hermitian</b>: $K^H = -K$; its eigenvalues are purely imaginary. The real analogues are symmetric, orthogonal, and skew-symmetric matrices. The Fourier matrix $F$ with entries $w^{jk}$, $w = e^{2\pi i/n}$, has orthogonal columns: $F^HF = nI$.</p></div>
` },
{ id: 's6', title: '5.6 Similarity Transformations', pages: '324–343', html: R`
<p class="ref">Strang Sec. 5.6, pp. 324–343. Used in Problem Set 5.6.</p>
@@E:5.9@@
<p>$\det(B - \lambda I) = \det M^{-1}\det(A - \lambda I)\det M = \det(A - \lambda I)$. Similar matrices represent the same linear transformation in two different bases; $M$ is the change of basis.</p>
@@E:5.10@@
<div class="box"><p><b>Normal matrices</b>, $NN^H = N^HN$, are exactly the matrices with a full set of orthonormal eigenvectors: $N = U\Lambda U^H$. Hermitian, skew-Hermitian and unitary matrices are normal. A Jordan block $J = \begin{bmatrix} \lambda & 1\\ 0 & \lambda \end{bmatrix}$ has only one eigenvector, and $e^{Jt}$ contains $te^{\lambda t}$.</p></div>
` }
  ],
  problems: []
};
})();

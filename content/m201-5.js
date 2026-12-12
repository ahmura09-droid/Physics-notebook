/* MATH 201 · Chapter 5. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 5.1–5.6. */
(function () {
const R = String.raw;
window.__m201_5 = {
  course: 'm201', id: '5',
  title: 'Eigenvalues and Eigenvectors',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 5, Sections 5.1–5.6 (pp. 260–343). Only the sections with assigned exercises are covered. Boxed results are cited by Strang\'s own labels (5A, 5B, …).',
  problemSource: 'Assigned exercises from Problem Sets 5.1–5.6. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 5',
  pfx: '5.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '5.1': { tex: R`Ax = \lambda x,\quad x \ne 0`, desc: R`Definition: $\lambda$ is an eigenvalue and $x$ an eigenvector of the square matrix $A$.`, sec: 's1' },
    '5.2': { tex: R`\det(A - \lambda I) = 0`, desc: R`Characteristic equation (Strang 5A): $\lambda$ is an eigenvalue exactly when $A - \lambda I$ is singular. Its eigenvectors fill $\mathbf N(A - \lambda I)$.`, sec: 's1' },
    '5.3': { tex: R`\lambda_1 + \dots + \lambda_n = a_{11} + \dots + a_{nn} = \text{trace}(A),\qquad \lambda_1\lambda_2\cdots\lambda_n = \det A`, desc: R`Strang 5B.`, sec: 's1' },
    '5.4': { tex: R`\lambda^2 - (\text{trace})\,\lambda + \det = 0`, desc: R`Characteristic equation of a 2 by 2 matrix.`, sec: 's1' },
    '5.5': { tex: R`S^{-1}AS = \Lambda,\qquad A = S\Lambda S^{-1}`, desc: R`Diagonalization (Strang 5C): $S$ has $n$ independent eigenvectors as columns; $\Lambda$ = diagonal matrix of eigenvalues.`, sec: 's2' },
    '5.6': { tex: R`A^k = S\Lambda^kS^{-1}`, desc: R`Powers: same eigenvectors, eigenvalues $\lambda^k$ (Strang 5E, 5G).`, sec: 's2' },
    '5.7': { tex: R`u_k = A^ku_0 = c_1\lambda_1^kx_1 + \dots + c_n\lambda_n^kx_n,\qquad u_0 = c_1x_1 + \dots + c_nx_n`, desc: R`Solution of $u_{k+1} = Au_k$ (Strang 5H).`, sec: 's3' },
    '5.8': { tex: R`u(t) = c_1e^{\lambda_1t}x_1 + \dots + c_ne^{\lambda_nt}x_n = Se^{\Lambda t}S^{-1}u(0)`, desc: R`Solution of $du/dt = Au$ (Strang 5L), with $u(0) = c_1x_1 + \dots + c_nx_n$.`, sec: 's4' },
    '5.9': { tex: R`e^{At} = I + At + \frac{(At)^2}{2!} + \frac{(At)^3}{3!} + \cdots,\qquad \frac{d}{dt}e^{At} = Ae^{At}`, desc: R`Matrix exponential (Strang p. 297).`, sec: 's4' },
    '5.10': { tex: R`\bar x^{\mathrm T}y = x^Hy,\qquad \|x\|^2 = x^Hx = |x_1|^2 + \dots + |x_n|^2,\qquad A^H = \bar A^{\mathrm T}`, desc: R`Complex inner product, length, conjugate transpose. $(AB)^H = B^HA^H$.`, sec: 's5' },
    '5.11': { tex: R`A = A^H\ \Rightarrow\ x^HAx \in \mathbf R,\ \ \lambda \in \mathbf R,\ \ x_i^Hx_j = 0\ (\lambda_i \ne \lambda_j)`, desc: R`Hermitian matrices, Properties 1–3 (Strang pp. 316–317).`, sec: 's5' },
    '5.12': { tex: R`A = U\Lambda U^H\ \ (A = A^H),\qquad A = Q\Lambda Q^{\mathrm T} = \lambda_1q_1q_1^{\mathrm T} + \dots + \lambda_nq_nq_n^{\mathrm T}\ \ (A \text{ real symmetric})`, desc: R`Spectral theorem (Strang 5O, 5S): orthonormal eigenvectors.`, sec: 's5' },
    '5.13': { tex: R`U^HU = I,\qquad \|Ux\| = \|x\|,\qquad |\lambda| = 1`, desc: R`Unitary matrices (Strang pp. 318–319).`, sec: 's5' },
    '5.14': { tex: R`B = M^{-1}AM`, desc: R`Similar matrices: same eigenvalues; eigenvector $x$ of $A$ ↔ eigenvector $M^{-1}x$ of $B$ (Strang 5P).`, sec: 's6' },
    '5.15': { tex: R`U^{-1}AU = T\ \text{(Schur)},\qquad NN^H = N^HN \iff N = U\Lambda U^H`, desc: R`Every square matrix is unitarily similar to a triangular matrix (Strang 5R); the normal matrices are exactly those with orthonormal eigenvectors (Strang 5T).`, sec: 's6' },
    '5.16': { tex: R`J = \begin{bmatrix} \lambda & 1\\ 0 & \lambda \end{bmatrix},\qquad e^{Jt} = e^{\lambda t}\begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix}`, desc: R`Jordan block (Strang 5U): one eigenvector only; $te^{\lambda t}$ appears.`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '5.1 Introduction', pages: '260–271', html: R`
<p class="ref">Strang Sec. 5.1, pp. 260–271. Uses determinants (4.2: $\det = 0$ ⇔ singular, $\det A^{\mathrm T} = \det A$) and nullspaces (2.2). Used in Exercises 5.1.1–5.1.40 and in all of Chapter 5.</p>
<p><b>Symbols:</b> $\lambda$ = eigenvalue (a number, possibly complex); $x$ = eigenvector; $\text{trace}(A)$ = sum of the diagonal entries.</p>
@@E:5.1@@
<div class="deriv"><div class="dh">Derivation of (5.2) (Strang pp. 261–262, 5A)</div>
<p>1. $Ax = \lambda x$ is the same as $(A - \lambda I)x = 0$.</p>
<p>2. A nonzero solution $x$ exists exactly when $A - \lambda I$ is singular, i.e. (property 8 of 4.2) $\det(A - \lambda I) = 0$.</p>
<p>3. This determinant is a polynomial of degree $n$ in $\lambda$, so there are $n$ eigenvalues (counted with repetition, possibly complex). For each $\lambda$, solve $(A - \lambda I)x = 0$ by elimination: the eigenvectors are the nullspace (any nonzero multiple works).</p></div>
@@E:5.2@@
@@E:5.3@@
<div class="deriv"><div class="dh">Derivation of (5.3) (Strang p. 266, 5B)</div>
<p>1. $\det(A - \lambda I) = (\lambda_1 - \lambda)\cdots(\lambda_n - \lambda)$ (its roots are the $\lambda_i$, and the $\lambda^n$ coefficient is $(-1)^n$).</p>
<p>2. Set $\lambda = 0$: $\det A = \lambda_1\cdots\lambda_n$.</p>
<p>3. The $\lambda^{n-1}$ coefficient is $(-1)^{n-1}(\lambda_1 + \dots + \lambda_n)$ on the right; on the left only the diagonal product $(a_{11} - \lambda)\cdots(a_{nn} - \lambda)$ contributes to it, giving $(-1)^{n-1}(a_{11} + \dots + a_{nn})$.</p></div>
@@E:5.4@@
<div class="deriv"><div class="dh">Rules that follow from $Ax = \lambda x$ (Strang pp. 263–267)</div>
<p>1. <b>Shift:</b> $(A + cI)x = (\lambda + c)x$: same eigenvectors, eigenvalues shifted by $c$.</p>
<p>2. <b>Powers:</b> $A^2x = A(\lambda x) = \lambda^2x$; in general $A^kx = \lambda^kx$, and for a polynomial $p(A)x = p(\lambda)x$.</p>
<p>3. <b>Inverse:</b> if $\lambda \ne 0$, multiply $Ax = \lambda x$ by $A^{-1}/\lambda$: $A^{-1}x = \lambda^{-1}x$. $\lambda = 0$ is an eigenvalue exactly when $A$ is singular (its eigenvectors are the nullspace).</p>
<p>4. <b>Transpose:</b> $\det(A^{\mathrm T} - \lambda I) = \det((A - \lambda I)^{\mathrm T}) = \det(A - \lambda I)$, so $A^{\mathrm T}$ has the same eigenvalues; its eigenvectors are usually different.</p>
<p>5. <b>Triangular</b> $A$: $\det(A - \lambda I)$ is the product of the diagonal entries $a_{ii} - \lambda$, so the eigenvalues are the diagonal entries.</p>
<p>6. <b>Elimination changes eigenvalues</b> (the pivots are not the eigenvalues), but it keeps singularity, so a zero eigenvalue stays zero.</p>
<p>7. <b>Sums and products:</b> eigenvalues of $A + B$ and $AB$ are generally not sums or products of those of $A$ and $B$ (eigenvectors differ). But $\text{trace}(A + B) = \text{trace}\,A + \text{trace}\,B$, so the sum of all eigenvalues of $A + B$ is the sum of those of $A$ and of $B$.</p></div>
<div class="box"><p><b>Eigenvectors and subspaces:</b> if $Au = 0\,u$ and $Av = 3v$, $Aw = 5w$ with $u, v, w$ independent, then $u$ spans $\mathbf N(A)$, and $v = A(v/3)$, $w = A(w/5)$ lie in $\mathbf C(A)$. A matrix is determined by $n$ independent eigenvectors and their eigenvalues: $Ax$ for $x = \sum c_ix_i$ is $\sum c_i\lambda_ix_i$. For a projection $P = uu^{\mathrm T}$ with $\|u\| = 1$: $Pu = u$ ($\lambda = 1$) and $Pv = 0$ for $v \perp u$ ($\lambda = 0$).</p>
<p><b>Complex eigenvalues</b> (Strang p. 267): a real matrix can have complex eigenvalues, which come in conjugate pairs $a \pm ib$ (rotation by 90° has $\lambda = \pm i$). Use $e^{i\theta} = \cos\theta + i\sin\theta$; the roots of $\lambda^k = 1$ are $e^{2\pi ij/k}$. A permutation matrix satisfies $P^k = I$ for some $k$, so its eigenvalues satisfy $\lambda^k = 1$; its determinant is $\pm1$.</p></div>
` },
{ id: 's2', title: '5.2 Diagonalization of a Matrix', pages: '272–281', html: R`
<p class="ref">Strang Sec. 5.2, pp. 272–281. Uses $Ax = \lambda x$ (5.1) and independence (2.3). Used in Exercises 5.2.1–5.2.39, and in 5.3–5.4 to compute $A^k$ and $e^{At}$.</p>
<p><b>Symbols:</b> $S$ = eigenvector matrix (columns $x_1, \dots, x_n$); $\Lambda$ = eigenvalue matrix $\text{diag}(\lambda_1, \dots, \lambda_n)$.</p>
<div class="deriv"><div class="dh">Derivation of (5.5) (Strang pp. 273–274, 5C)</div>
<p>1. $AS = A[x_1 \cdots x_n] = [\lambda_1x_1 \cdots \lambda_nx_n]$ by @@e:1.6@@.</p>
<p>2. The right side is $S\Lambda$ (column $i$ of $S$ times $\lambda_i$).</p>
<p>3. If the eigenvectors are independent, $S$ is invertible: $S^{-1}AS = \Lambda$ and $A = S\Lambda S^{-1}$. To build $A$ from given eigenvalues and eigenvectors, compute $S\Lambda S^{-1}$.</p></div>
@@E:5.5@@
<div class="deriv"><div class="dh">Distinct eigenvalues give independent eigenvectors (Strang p. 275, 5D)</div>
<p>Two eigenvectors: suppose $c_1x_1 + c_2x_2 = 0$. Multiply by $A$: $c_1\lambda_1x_1 + c_2\lambda_2x_2 = 0$. Subtract $\lambda_2$ times the first equation: $c_1(\lambda_1 - \lambda_2)x_1 = 0$, so $c_1 = 0$ when $\lambda_1 \ne \lambda_2$; then $c_2 = 0$. The same argument extends to $k$ vectors.</p></div>
<div class="box"><p>Remarks (Strang pp. 274–275): (1) any nonzero multiples of the eigenvectors, in the same order as the $\lambda$'s, also form an $S$; $S$ is not unique. (2) $n$ different eigenvalues ⇒ diagonalizable. (3) A repeated eigenvalue may or may not have enough eigenvectors: count the dimension of $\mathbf N(A - \lambda I)$. (4) <b>Diagonalizable</b> (enough eigenvectors) and <b>invertible</b> (no $\lambda = 0$) are unrelated questions. Why not always $n$ eigenvectors? The eigenvectors for $\lambda = 0$ are in $\mathbf N(A)$ and those for $\lambda \ne 0$ in $\mathbf C(A)$, but a vector in $\mathbf C(A)$ need not be an eigenvector, and $\mathbf N(A)$ and $\mathbf C(A)$ can overlap.</p></div>
@@E:5.6@@
<div class="deriv"><div class="dh">Derivation of (5.6) (Strang pp. 276, 284, 5E, 5G)</div>
<p>$A^2 = S\Lambda S^{-1}S\Lambda S^{-1} = S\Lambda^2S^{-1}$, and so on. Likewise $A + cI = S(\Lambda + cI)S^{-1}$ and $A^{-1} = S\Lambda^{-1}S^{-1}$. So $\text{trace}(A^2) = \sum\lambda_i^2$ and $\det((A^{-1})^{\mathrm T}) = 1/\det A$.</p></div>
<div class="box"><p><b>Rank-1 matrix</b> $A = uv^{\mathrm T}$: $Au = u(v^{\mathrm T}u) = (v^{\mathrm T}u)u$, so $\lambda = v^{\mathrm T}u$; every $x \perp v$ gives $Ax = 0$, so the other $n - 1$ eigenvalues are 0; the trace is $v^{\mathrm T}u$. <b>$A^2 = A$:</b> $\lambda^2 = \lambda$, so $\lambda = 0$ or $1$; columns of $A$ satisfy $Ax = x$ (λ = 1, in $\mathbf C(A)$), nullspace vectors give $\lambda = 0$; $r + (n - r) = n$ independent eigenvectors, so $A$ is diagonalizable. <b>$A^2 = I$:</b> $\lambda = \pm1$. Matrices with the same $S$ commute (Strang 5F).</p></div>
` },
{ id: 's3', title: '5.3 Difference Equations and Powers Aᵏ', pages: '282–295', html: R`
<p class="ref">Strang Sec. 5.3, pp. 282–295. Uses diagonalization @@e:5.6@@. Used in Exercises 5.3.2–5.3.14.</p>
<p><b>Symbols:</b> $u_k$ = state vector at step $k$; $u_0$ = initial state; $c_i$ = coefficients of $u_0$ in the eigenvector basis; $u_\infty$ = steady state.</p>
@@E:5.7@@
<div class="deriv"><div class="dh">Derivation of (5.7) (Strang pp. 284–286, 5H)</div>
<p>1. $u_k = A^ku_0$. Write $u_0 = c_1x_1 + \dots + c_nx_n$, i.e. solve $Sc = u_0$.</p>
<p>2. Each eigenvector is simply multiplied: $A^kx_i = \lambda_i^kx_i$. So $u_k = \sum c_i\lambda_i^kx_i$, which is $S\Lambda^kS^{-1}u_0$.</p>
<p>3. As $k \to \infty$, the terms with the largest $|\lambda_i|$ dominate; terms with $|\lambda_i| \lt 1$ die out.</p></div>
<div class="deriv"><div class="dh">Recurrences as $u_{k+1} = Au_k$ (Strang pp. 282–284)</div>
<p>A second-order recurrence such as $F_{k+2} = F_{k+1} + F_k$ becomes first-order with $u_k = (F_{k+1}, F_k)$: $u_{k+1} = \begin{bmatrix} 1 & 1\\ 1 & 0 \end{bmatrix}u_k$ (the second row just copies $F_{k+1}$). The eigenvalues are the roots of $\lambda^2 - \lambda - 1 = 0$, so $F_k$ grows like $\left(\tfrac{1 + \sqrt5}{2}\right)^k$. The same construction works for any $G_{k+2} = aG_{k+1} + bG_k$.</p></div>
<div class="deriv"><div class="dh">Markov matrices (Strang pp. 286–288, 5I)</div>
<p>1. <b>Definition:</b> all entries $\ge 0$ and each column adds to 1 (entry $a_{ij}$ = fraction moving from state $j$ to state $i$ in one step). Then the total of $u_k$ is preserved.</p>
<p>2. $\lambda = 1$ is an eigenvalue: the columns of $A - I$ add to zero, so the rows of $A - I$ add to the zero row, so $A - I$ is singular. No eigenvalue has $|\lambda| > 1$.</p>
<p>3. If the other $|\lambda_i| \lt 1$, then $u_k \to u_\infty$ = the $\lambda = 1$ eigenvector, scaled so that its total equals the total of $u_0$. To set up a Markov problem, write column $j$ as "where the population of state $j$ goes".</p></div>
<div class="box"><p><b>Stability of $u_{k+1} = Au_k$</b> (Strang 5J): stable ($u_k \to 0$) if all $|\lambda_i| \lt 1$; neutrally stable if some $|\lambda_i| = 1$ and the rest are smaller; unstable if some $|\lambda_i| > 1$. If $A^m = I$ for some $m$, the states repeat with period $m$.</p></div>
` },
{ id: 's4', title: '5.4 Differential Equations and eᴬᵗ', pages: '296–311', html: R`
<p class="ref">Strang Sec. 5.4, pp. 296–311. Uses diagonalization @@e:5.5@@. Used in Exercises 5.4.1–5.4.43, 5.5.20 and 5.6.28.</p>
<p><b>Symbols:</b> $u(t)$ = vector of unknown functions; $u(0)$ = initial value; $e^{At}$ = matrix exponential; $\text{Re}\,\lambda$ = real part of $\lambda$.</p>
<div class="deriv"><div class="dh">Derivation of (5.8) (Strang pp. 297–298, 5L)</div>
<p>1. Try $u = e^{\lambda t}x$: then $du/dt = \lambda e^{\lambda t}x$ and $Au = e^{\lambda t}Ax$. These agree exactly when $Ax = \lambda x$.</p>
<p>2. The equation is linear, so any combination $\sum c_ie^{\lambda_it}x_i$ is a solution. At $t = 0$ it equals $\sum c_ix_i = Sc$; choose $c$ by solving $Sc = u(0)$.</p>
<p>3. Conversely, from a general solution $\sum c_ie^{\lambda_it}x_i$ read off the $\lambda$'s and $x$'s and rebuild $A = S\Lambda S^{-1}$.</p></div>
@@E:5.8@@
@@E:5.9@@
<div class="deriv"><div class="dh">Derivation of (5.9) and $e^{At} = Se^{\Lambda t}S^{-1}$ (Strang pp. 297, 310)</div>
<p>1. The series is defined like $e^x = 1 + x + x^2/2! + \cdots$. Differentiating term by term gives $A + A^2t + A^3t^2/2! + \dots = Ae^{At}$, so $u = e^{At}u(0)$ solves $du/dt = Au$.</p>
<p>2. With $A^k = S\Lambda^kS^{-1}$, the series becomes $S(I + \Lambda t + \dots)S^{-1} = Se^{\Lambda t}S^{-1}$, with $e^{\Lambda t} = \text{diag}(e^{\lambda_1t}, \dots, e^{\lambda_nt})$.</p>
<p>3. Short series: if $B^2 = 0$, then $e^{Bt} = I + Bt$. If $A^2 = A$, then $A^k = A$ and $e^{At} = I + (t + t^2/2! + \dots)A = I + (e^t - 1)A$.</p></div>
<div class="deriv"><div class="dh">Higher-order equations (Strang pp. 298–299)</div>
<p>$y'' + by' + ky = 0$ becomes a first-order system for $u = (y, y')$: $\dfrac{d}{dt}\begin{bmatrix} y\\ y' \end{bmatrix} = \begin{bmatrix} 0 & 1\\ -k & -b \end{bmatrix}\begin{bmatrix} y\\ y' \end{bmatrix}$. Its eigenvalues are the roots of $\lambda^2 + b\lambda + k = 0$, the same as for $y = e^{\lambda t}$.</p></div>
<div class="box"><p><b>Stability</b> (Strang pp. 300–302, 5M): $e^{\lambda t}$ with $\lambda = a + ib$ has $|e^{\lambda t}| = e^{at}$. Stable ($u \to 0$) if every $\text{Re}\,\lambda_i \lt 0$; neutrally stable if some $\text{Re}\,\lambda = 0$ and the others are negative; unstable if some $\text{Re}\,\lambda > 0$. For 2 by 2: stable exactly when trace $\lt 0$ and $\det > 0$. A "continuous Markov" matrix (columns add to 0) has $\lambda = 0$, and its eigenvector is the steady state; the column sums being 0 means the total of $u$ is constant. A triangular system can be solved from the bottom up, one scalar equation at a time.</p></div>
` },
{ id: 's5', title: '5.5 Complex Matrices', pages: '312–323', html: R`
<p class="ref">Strang Sec. 5.5, pp. 312–323. Uses eigenvalues (5.1), orthonormal vectors (3.4) and subspaces (2.4). Used in Exercises 5.5.6–5.5.50 and 5.6.18–5.6.22.</p>
<p><b>Symbols:</b> $z = a + ib$ = complex number; $\bar z = a - ib$ = conjugate; $|z| = \sqrt{a^2 + b^2}$, $z\bar z = |z|^2$; $z = re^{i\theta}$ (polar form); $\mathbf C^n$ = complex vectors; $A^H$ = conjugate transpose ("A Hermitian").</p>
<p>Facts about complex numbers (Strang pp. 312–314): $\overline{zw} = \bar z\bar w$, $|zw| = |z||w|$, $e^{i\theta} = \cos\theta + i\sin\theta$, and $|e^{i\theta}| = 1$.</p>
@@E:5.10@@
<div class="deriv"><div class="dh">Why conjugate (Strang p. 314)</div>
<p>$x^{\mathrm T}x$ can be zero for $x \ne 0$ (e.g. $x = (1, i)$). Using $\bar x^{\mathrm T}x = \sum |x_j|^2$ gives a positive length. Then $x^Hy$ is the inner product, $y^Hx = \overline{x^Hy}$, and orthogonality means $x^Hy = 0$. $(AB)^H = B^HA^H$ follows from $(AB)^{\mathrm T} = B^{\mathrm T}A^{\mathrm T}$ and $\overline{AB} = \bar A\bar B$. $\det A^H = \overline{\det A}$ (conjugate the big formula, then transpose). In the complex case the nullspace is orthogonal to $\mathbf C(A^H)$, not to $\mathbf C(A^{\mathrm T})$. $\mathbf C^n$ has (complex) dimension $n$; any $n$ independent complex vectors are a basis.</p></div>
<p><b>Hermitian</b> (definition): $A^H = A$. Then the diagonal is real and $a_{ji} = \bar a_{ij}$. Writing $A = R + iS$ with real $R, S$: $A^H = R^{\mathrm T} - iS^{\mathrm T}$, so $A = A^H$ means $R^{\mathrm T} = R$ and $S^{\mathrm T} = -S$.</p>
@@E:5.11@@
<div class="deriv"><div class="dh">Derivation of Properties 1–3 (Strang pp. 316–317)</div>
<p>1. $x^HAx$ is a 1 by 1 matrix; its conjugate transpose is $x^HA^Hx = x^HAx$. A number equal to its own conjugate is real. So $\det A$ is real when $A = A^H$ (it equals $\overline{\det A}$).</p>
<p>2. $Ax = \lambda x$ gives $x^HAx = \lambda x^Hx$; both $x^HAx$ and $x^Hx = \|x\|^2 > 0$ are real, so $\lambda$ is real. Hence $A + iI$ has no zero eigenvalue and is invertible.</p>
<p>3. If $Ax = \lambda_1x$, $Ay = \lambda_2y$: $\lambda_1 y^Hx = y^HAx = (Ay)^Hx = \lambda_2y^Hx$ (using real $\lambda_2$). If $\lambda_1 \ne \lambda_2$, then $y^Hx = 0$.</p></div>
@@E:5.12@@
<p>Each $q_iq_i^{\mathrm T}$ is a projection matrix, so a symmetric matrix is a combination of $n$ projections; but these projections depend on $A$, so they are not a basis of the space of symmetric matrices (whose dimension is $n(n+1)/2$, see 2.3).</p>
<p><b>Unitary</b> (definition): $U^HU = I$ (orthonormal columns; real case: orthogonal $Q$). <b>Skew-Hermitian</b>: $K^H = -K$ (e.g. $K = iA$ with $A$ Hermitian).</p>
@@E:5.13@@
<div class="deriv"><div class="dh">Properties of unitary matrices (Strang pp. 318–319)</div>
<p>1. $(Ux)^H(Uy) = x^HU^HUy = x^Hy$, so lengths and inner products are preserved.</p>
<p>2. $Ux = \lambda x$ gives $\|x\| = \|Ux\| = |\lambda|\|x\|$, so $|\lambda| = 1$. Also $|\det U|^2 = \det U^H\det U = 1$, but $\det U$ itself can be any $e^{i\theta}$. A 2 by 2 unitary matrix has orthonormal columns: column 2 is perpendicular (in the $x^Hy$ sense) to column 1, multiplied by any $e^{i\phi}$.</p>
<p>3. Eigenvectors of a unitary matrix for different eigenvalues are orthogonal (Property 3′). If $K$ is skew-Hermitian, $e^{Kt}$ is unitary, and the eigenvalues of $K$ are purely imaginary.</p>
<p>4. The eigenvalues of $A^H$ are the conjugates $\bar\lambda_i$: $\det(A^H - \bar\lambda I) = \overline{\det(A - \lambda I)}$.</p></div>
<div class="box"><p><b>Cyclic permutation and circulants</b> (Strang pp. 319–320): the cyclic $P$ with $P^n = I$ has eigenvalues the $n$th roots of 1, $1, w, \dots, w^{n-1}$ with $w = e^{2\pi i/n}$, and its eigenvectors are the columns of the <b>Fourier matrix</b> $F$ (entries $w^{jk}$), with $F^HF = nI$. A <b>circulant</b> $C = c_0I + c_1P + \dots + c_{n-1}P^{n-1}$ has the same eigenvectors and eigenvalues $c_0 + c_1\lambda + \dots + c_{n-1}\lambda^{n-1}$ for each eigenvalue $\lambda$ of $P$. <b>Classes</b> to check a matrix against: orthogonal/unitary ($Q^HQ = I$), permutation, projection ($P^2 = P = P^H$), Hermitian, rank-1, invertible, diagonalizable, Markov.</p></div>
` },
{ id: 's6', title: '5.6 Similarity Transformations', pages: '324–343', html: R`
<p class="ref">Strang Sec. 5.6, pp. 324–343. Uses diagonalization (5.2), linear transformations (2.6) and unitary matrices (5.5). Used in Exercises 5.5.50 and 5.6.1–5.6.43.</p>
<p><b>Symbols:</b> $M$ = any invertible matrix; $B = M^{-1}AM$ is <b>similar</b> to $A$ (definition); $T$ = triangular matrix; $J$ = Jordan form; $N$ = normal matrix.</p>
@@E:5.14@@
<div class="deriv"><div class="dh">Derivation of (5.14) (Strang p. 326, 5P)</div>
<p>1. $\det(B - \lambda I) = \det(M^{-1}(A - \lambda I)M) = \det M^{-1}\det(A - \lambda I)\det M = \det(A - \lambda I)$: same characteristic polynomial, same eigenvalues (and the same trace and determinant).</p>
<p>2. If $Ax = \lambda x$, then $B(M^{-1}x) = M^{-1}AMM^{-1}x = M^{-1}\lambda x$.</p>
<p>3. Similarity is transitive: $N^{-1}(M^{-1}AM)N = (MN)^{-1}A(MN)$. The only matrix similar to $I$ is $M^{-1}IM = I$. A matrix similar to a diagonal $\Lambda$ is any $S\Lambda S^{-1}$: exactly the matrices with those eigenvalues and enough eigenvectors. Matrices with different eigenvalues (such as $A$ and $A + I$) are never similar. A diagonal $M$ of $\pm1$'s has $M^{-1} = M$, and $M^{-1}AM$ changes the sign of $a_{ij}$ when $m_i \ne m_j$.</p></div>
<p><b>Change of basis</b> (Strang pp. 327–328, 5Q): the matrices that represent one linear transformation in two different bases are similar; $M$ converts the new basis to the old. Eigenvalues also make sense for transformations of functions: $T f = \lambda f$, e.g. $\dfrac{d}{dx}e^{\lambda x} = \lambda e^{\lambda x}$. To test a transformation of functions, write $Tf = \lambda f$ as an equation for $f$ (differentiate both sides if $T$ integrates) and check it at a convenient point such as $x = 0$; an eigenvector must be a nonzero function.</p>
@@E:5.15@@
<div class="deriv"><div class="dh">Schur's lemma (Strang pp. 329–330, 5R)</div>
<p>1. Take one eigenvector of $A$, normalize it to length 1, and make it the first column of a unitary $U_1$ (complete with Gram-Schmidt).</p>
<p>2. Then $U_1^{-1}AU_1$ has first column $(\lambda_1, 0, \dots, 0)$.</p>
<p>3. Repeat on the lower-right $(n-1)$ by $(n-1)$ block. The product of the unitary matrices is $U$, and $U^{-1}AU = T$ is upper triangular with the eigenvalues on its diagonal.</p></div>
<div class="deriv"><div class="dh">Normal matrices (Strang pp. 331–332, 5T)</div>
<p>1. <b>Definition:</b> $NN^H = N^HN$. Hermitian, skew-Hermitian, unitary (e.g. permutation, $PP^{\mathrm T} = I = P^{\mathrm T}P$) and diagonal matrices are normal.</p>
<p>2. If $N = U\Lambda U^H$, then $NN^H = U\Lambda\Lambda^HU^H$ and $N^HN = U\Lambda^H\Lambda U^H$; diagonal matrices commute, so $N$ is normal.</p>
<p>3. Conversely, by Schur $N = UTU^H$ with $T$ triangular and $TT^H = T^HT$. Compare diagonal entries one by one: the $(1, 1)$ entry gives $|t_{11}|^2 = |t_{11}|^2 + |t_{12}|^2 + \dots$, so the rest of row 1 is zero, then row 2, … So $T$ is diagonal.</p></div>
<div class="box"><p><b>Cayley-Hamilton</b> (Strang p. 337): every matrix satisfies its own characteristic equation $p(A) = 0$. For triangular $T$ check $(T - \lambda_1I)(T - \lambda_2I)\cdots = 0$ by multiplying (each factor zeros one more column), then use $A = UTU^{-1}$, so $p(A) = Up(T)U^{-1}$. More generally the eigenvalues of a polynomial $p(A)$ are $p(\lambda_i)$.</p></div>
@@E:5.16@@
<div class="deriv"><div class="dh">Jordan form (Strang pp. 332–334, 5U)</div>
<p>1. If $A$ has only $s$ independent eigenvectors, it is similar to a matrix $J$ with $s$ blocks; each block has one eigenvalue on its diagonal and 1s just above it.</p>
<p>2. $J = \lambda I + N$ with $N = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$, $N^2 = 0$, and $\lambda I$ commutes with $N$; so $e^{Jt} = e^{\lambda t}(I + Nt)$, which contains $te^{\lambda t}$. $u' = Ju$ can also be solved by back-substitution: first $u_2$, then $u_1$.</p>
<p>3. <b>Block similarity:</b> similarity can be checked with block matrices; e.g. $\begin{bmatrix} I & A\\ 0 & I \end{bmatrix}^{-1} = \begin{bmatrix} I & -A\\ 0 & I \end{bmatrix}$, so a block identity $M^{-1}FM = G$ shows $F$ and $G$ have the same eigenvalues, and block triangular matrices have the eigenvalues of their diagonal blocks.</p></div>
` }
  ],
  problems: []
};
})();

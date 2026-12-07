/* MATH 201 · Chapter 2. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 2.1–2.4 and 2.6. */
(function () {
const R = String.raw;
window.__m201_2 = {
  course: 'm201', id: '2',
  title: 'Vector Spaces',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 2, Sections 2.1–2.4 and 2.6 (pp. 78–157). Only the sections with assigned exercises are covered.',
  problemSource: 'Assigned exercises from Problem Sets 2.1–2.4, 2.6 and the Chapter 2 Review Exercises. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 2',
  pfx: '2.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '2.1': { tex: R`x, y \in S \ \Rightarrow\ x + y \in S \ \text{ and } \ cx \in S`, desc: R`A subspace is closed under addition and scalar multiplication. It always contains the zero vector.`, sec: 's1' },
    '2.2': { tex: R`C(A) = \{Ax : x \in \mathbf{R}^n\} \subset \mathbf{R}^m,\qquad N(A) = \{x : Ax = 0\} \subset \mathbf{R}^n`, desc: R`Column space and nullspace of an $m$ by $n$ matrix. $Ax = b$ is solvable exactly when $b$ is in $C(A)$.`, sec: 's1' },
    '2.3': { tex: R`PA = LU`, desc: R`Elimination on a rectangular matrix: $U$ is in echelon form (staircase of pivots).`, sec: 's2' },
    '2.4': { tex: R`x = x_p + x_n`, desc: R`Complete solution of $Ax = b$: one particular solution plus every vector in the nullspace.`, sec: 's2' },
    '2.5': { tex: R`\#\text{pivot variables} + \#\text{free variables} = r + (n - r) = n`, desc: R`$r$ is the rank. $Ax = 0$ has $n - r$ special solutions, one for each free variable.`, sec: 's2' },
    '2.6': { tex: R`c_1v_1 + \dots + c_kv_k = 0 \ \Rightarrow\ c_1 = \dots = c_k = 0`, desc: R`Linear independence. Any $k > m$ vectors in $\mathbf{R}^m$ are dependent.`, sec: 's3' },
    '2.7': { tex: R`\dim C(A) = r,\quad \dim N(A) = n - r,\quad \dim C(A^T) = r,\quad \dim N(A^T) = m - r`, desc: R`Dimensions of the four fundamental subspaces (fundamental theorem, part I).`, sec: 's4' },
    '2.8': { tex: R`T(cx + dy) = cT(x) + dT(y)`, desc: R`Linearity. Every linear transformation from $\mathbf{R}^n$ to $\mathbf{R}^m$ is multiplication by an $m$ by $n$ matrix.`, sec: 's6' },
    '2.9': { tex: R`Q = \begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta \end{bmatrix},\quad P = \begin{bmatrix} c^2 & cs\\ cs & s^2 \end{bmatrix},\quad H = 2P - I`, desc: R`Rotation by $\theta$, projection onto the line at angle $\theta$, and reflection across that line ($c = \cos\theta$, $s = \sin\theta$).`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '2.1 Vector Spaces and Subspaces', pages: '78–85', html: R`
<p class="ref">Strang Sec. 2.1, pp. 78–85. Used in Problem Set 2.1.</p>
<p>A <b>vector space</b> is a set of vectors with addition and scalar multiplication obeying eight rules (commutative, associative, a zero vector, inverses, $1x = x$, and the distributive laws). Examples: $\mathbf{R}^n$, $\mathbf{C}^n$, the space $\mathbf{M}$ of 2 by 2 matrices, the space $\mathbf{F}$ of functions $f(x)$, and the zero space $\mathbf{Z}$.</p>
@@E:2.1@@
<p>Lines and planes through the origin are subspaces of $\mathbf{R}^3$; a line that misses the origin is not. The intersection of two subspaces is a subspace; their union usually is not.</p>
@@E:2.2@@
<div class="box"><p>$C(A)$ is spanned by the columns of $A$. The nullspace is a subspace because $Ax = 0$ and $Ay = 0$ give $A(x + y) = 0$ and $A(cx) = 0$. The solutions of $Ax = b$ with $b \ne 0$ do not form a subspace.</p></div>
` },
{ id: 's2', title: '2.2 Solving Ax = 0 and Ax = b', pages: '86–101', html: R`
<p class="ref">Strang Sec. 2.2, pp. 86–101. Used in Problem Set 2.2.</p>
@@E:2.3@@
<p>In <b>echelon form</b> $U$ the pivots go down a staircase and below them are zeros. Dividing pivot rows by their pivots and clearing above them gives the <b>reduced row echelon form</b> $R$. Columns with pivots give <b>pivot variables</b>; the rest are <b>free variables</b>.</p>
<p><b>Special solutions:</b> set one free variable to 1, the others to 0, and solve $Ux = 0$ for the pivot variables. Every solution of $Ax = 0$ is a combination of the special solutions.</p>
@@E:2.5@@
<p>If $n > m$, then $Ax = 0$ always has a nonzero solution (there is at least one free variable).</p>
<p><b>$Ax = b$:</b> elimination gives $Ux = c$. The equations are solvable only if the zero rows of $U$ have zeros in $c$ too. Setting the free variables to 0 gives $x_p$:</p>
@@E:2.4@@
<div class="box"><p><b>Rank</b> $r$ = number of pivots. Full column rank ($r = n$): no free variables, at most one solution. Full row rank ($r = m$): $Ax = b$ is solvable for every $b$.</p></div>
` },
{ id: 's3', title: '2.3 Linear Independence, Basis, and Dimension', pages: '102–113', html: R`
<p class="ref">Strang Sec. 2.3, pp. 102–113. Used in Problem Set 2.3.</p>
@@E:2.6@@
<p>The columns of $A$ are independent exactly when $N(A) = \{0\}$, that is, when $r = n$. The nonzero rows of an echelon matrix $U$ are independent, and so are the pivot columns.</p>
<p>Vectors <b>span</b> a space when their combinations fill it. A <b>basis</b> is a set of vectors that is independent and spans the space. Every vector in the space is then a combination of the basis vectors in exactly one way.</p>
<div class="box"><p>Every basis of a space has the same number of vectors: the <b>dimension</b>. In a space of dimension $n$, any $n$ independent vectors form a basis, and any $n$ spanning vectors form a basis. An independent set can be extended to a basis; a spanning set can be reduced to one.</p></div>
` },
{ id: 's4', title: '2.4 The Four Fundamental Subspaces', pages: '114–127', html: R`
<p class="ref">Strang Sec. 2.4, pp. 114–127. Used in Problem Set 2.4.</p>
<p>For an $m$ by $n$ matrix $A$ of rank $r$: the column space $C(A)$ and the left nullspace $N(A^T)$ live in $\mathbf{R}^m$; the row space $C(A^T)$ and the nullspace $N(A)$ live in $\mathbf{R}^n$.</p>
@@E:2.7@@
<p><b>Bases from elimination:</b> the nonzero rows of $U$ (or $R$) for the row space; the pivot columns of $A$ itself (not of $U$) for the column space; the special solutions for $N(A)$; the last $m - r$ rows of $E$ in $EA = U$ for $N(A^T)$.</p>
<div class="box"><p><b>Row rank = column rank.</b> <b>Inverses:</b> if $r = m$ there is a right-inverse $C$ with $AC = I_m$, for example $C = A^T(AA^T)^{-1}$; if $r = n$ there is a left-inverse $B$ with $BA = I_n$, for example $B = (A^TA)^{-1}A^T$. A square matrix with $r = n$ is invertible.</p>
<p>Every rank-1 matrix has the form $A = uv^T$.</p></div>
` },
{ id: 's6', title: '2.6 Linear Transformations', pages: '140–157', html: R`
<p class="ref">Strang Sec. 2.6, pp. 140–157. Used in Problem Set 2.6.</p>
@@E:2.8@@
<p>The matrix of $T$ comes from a basis: column $j$ holds the coefficients of $T(v_j)$ in the output basis. Knowing $T$ on the basis vectors determines $T$ everywhere. Examples on polynomials: differentiation and integration are linear, and their matrices act on the coefficients.</p>
@@E:2.9@@
<div class="box"><p>Products of transformations match products of matrices: $T_2(T_1(x))$ has matrix $A_2A_1$. Rotations satisfy $Q_\theta Q_\phi = Q_{\theta + \phi}$ and $Q_\theta^{-1} = Q_{-\theta}$. A projection satisfies $P^2 = P$ and a reflection satisfies $H^2 = I$.</p></div>
` }
  ],
  problems: []
};
})();

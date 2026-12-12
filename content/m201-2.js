/* MATH 201 · Chapter 2. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 2.1–2.4 and 2.6. */
(function () {
const R = String.raw;
window.__m201_2 = {
  course: 'm201', id: '2',
  title: 'Vector Spaces',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 2, Sections 2.1–2.4 and 2.6 (pp. 78–157). Only the sections with assigned exercises are covered. Boxed results are cited by Strang\'s own labels (2A, 2B, …).',
  problemSource: 'Assigned exercises from Problem Sets 2.1–2.4, 2.6 and the Chapter 2 Review Exercises. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 2',
  pfx: '2.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '2.1': { tex: R`x + y \in \mathbf S \quad\text{and}\quad cx \in \mathbf S \quad\text{for all } x, y \in \mathbf S,\ c \in \mathbf R`, desc: R`Definition of a subspace: closed under addition and scalar multiplication. Taking $c = 0$ shows $0 \in \mathbf S$.`, sec: 's1' },
    '2.2': { tex: R`\mathbf C(A) = \{Ax : x \in \mathbf R^n\} \subset \mathbf R^m`, desc: R`Column space: all combinations of the columns of the $m$ by $n$ matrix $A$.`, sec: 's1' },
    '2.3': { tex: R`Ax = b \text{ is solvable} \iff b \in \mathbf C(A)`, desc: R`Strang 2A.`, sec: 's1' },
    '2.4': { tex: R`\mathbf N(A) = \{x \in \mathbf R^n : Ax = 0\}`, desc: R`Nullspace: all solutions of $Ax = 0$. It is a subspace of $\mathbf R^n$.`, sec: 's1' },
    '2.5': { tex: R`PA = LU,\qquad U \to R`, desc: R`Elimination on any $m$ by $n$ matrix (Strang 2B): $U$ is an echelon matrix, $R$ its reduced row echelon form.`, sec: 's2' },
    '2.6': { tex: R`r + (n - r) = n`, desc: R`$r$ pivot variables plus $n - r$ free variables. $Ax = 0$ has $n - r$ special solutions; if $n > m$ there is a nonzero solution (Strang 2C).`, sec: 's2' },
    '2.7': { tex: R`x = x_p + x_n`, desc: R`Complete solution of $Ax = b$: one particular solution plus all nullspace vectors (Strang 2D).`, sec: 's2' },
    '2.8': { tex: R`c_1v_1 + \dots + c_kv_k = 0 \ \Longrightarrow\ c_1 = \dots = c_k = 0`, desc: R`Definition of linear independence (Strang 2E).`, sec: 's3' },
    '2.9': { tex: R`n > m \ \Longrightarrow\ n \text{ vectors in } \mathbf R^m \text{ are dependent}`, desc: R`Strang 2G.`, sec: 's3' },
    '2.10': { tex: R`\dim \mathbf V = \text{number of vectors in any basis}`, desc: R`A basis is independent and spans $\mathbf V$ (Strang 2I); all bases have the same size (Strang 2J).`, sec: 's3' },
    '2.11': { tex: R`\dim\mathbf C(A^{\mathrm T}) = r,\quad \dim\mathbf N(A) = n - r,\quad \dim\mathbf C(A) = r,\quad \dim\mathbf N(A^{\mathrm T}) = m - r`, desc: R`Fundamental Theorem of Linear Algebra, Part I (Strang 2M–2P).`, sec: 's4' },
    '2.12': { tex: R`A = uv^{\mathrm T}\quad (\text{rank } 1)`, desc: R`Every rank-1 matrix is a column times a row.`, sec: 's4' },
    '2.13': { tex: R`r = n:\ BA = I_n,\ B = (A^{\mathrm T}A)^{-1}A^{\mathrm T};\qquad r = m:\ AC = I_m,\ C = A^{\mathrm T}(AA^{\mathrm T})^{-1}`, desc: R`Left-inverse (full column rank) and right-inverse (full row rank), Strang 2Q.`, sec: 's4' },
    '2.14': { tex: R`T(cx + dy) = cT(x) + dT(y)`, desc: R`Linearity (Strang 2T). Every matrix gives a linear transformation $T(x) = Ax$.`, sec: 's6' },
    '2.15': { tex: R`T(v_j) = a_{1j}w_1 + \dots + a_{mj}w_m \ \Longrightarrow\ \text{column } j \text{ of } A = (a_{1j}, \dots, a_{mj})`, desc: R`Matrix of $T$ with respect to input basis $v_1, \dots, v_n$ and output basis $w_1, \dots, w_m$ (Strang 2U).`, sec: 's6' },
    '2.16': { tex: R`Q_\theta = \begin{bmatrix} c & -s\\ s & c \end{bmatrix},\quad P = \begin{bmatrix} c^2 & cs\\ cs & s^2 \end{bmatrix},\quad H = 2P - I = \begin{bmatrix} 2c^2 - 1 & 2cs\\ 2cs & 2s^2 - 1 \end{bmatrix}`, desc: R`Rotation by $\theta$; projection onto, and reflection across, the line through $(c, s) = (\cos\theta, \sin\theta)$. Note $H = \begin{bmatrix} \cos2\theta & \sin2\theta\\ \sin2\theta & -\cos2\theta \end{bmatrix}$.`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '2.1 Vector Spaces and Subspaces', pages: '78–85', html: R`
<p class="ref">Strang Sec. 2.1, pp. 78–85. Uses $Ax$ as a combination of columns @@e:1.3@@. Used in Exercises 2.1.1–2.1.31 and Review 3; the subspaces defined here are the subject of 2.2–2.4.</p>
<p><b>Symbols:</b> $\mathbf R^n$ = all column vectors with $n$ real components; $\mathbf R^\infty$ = all infinite sequences $(x_1, x_2, \dots)$; $\mathbf M$ = all 2 by 2 (or $n$ by $n$) matrices; $\mathbf F$ = all real functions $f(x)$; $\mathbf P_n$ = polynomials of degree $\le n$; $\mathbf Z$ = the space containing only the zero vector.</p>
<p><b>Vector space</b> (definition, Strang p. 79 and the list on p. 83): a set with addition $x + y$ and multiplication by numbers $cx$ that stay in the set and obey eight rules:</p>
<ul class="sym"><li>1. $x + y = y + x$; 2. $x + (y + z) = (x + y) + z$;</li>
<li>3. there is a unique zero vector with $x + 0 = x$; 4. each $x$ has a unique $-x$ with $x + (-x) = 0$;</li>
<li>5. $1x = x$; 6. $(c_1c_2)x = c_1(c_2x)$;</li>
<li>7. $c(x + y) = cx + cy$; 8. $(c_1 + c_2)x = c_1x + c_2x$.</li></ul>
<p>To show something is <i>not</i> a vector space (with some unusual "addition"), find one rule that fails for a specific example.</p>
@@E:2.1@@
<div class="deriv"><div class="dh">Testing a subset (follows from the definition)</div>
<p>1. Check that $0$ is in it. If not (e.g. a plane $x + 2y + z = 6$ or a line not through the origin), it is not a subspace.</p>
<p>2. Check closure: take two general members and a number $c$, and test $x + y$ and $cx$. One counterexample is enough to fail. Closure under addition and subtraction alone does not give closure under all $cx$ (integer lattices); closure under $cx$ alone does not give closure under addition (two lines through 0).</p>
<p>3. The <b>intersection</b> of two subspaces is a subspace (if $x, y$ are in both, so are $x + y$, $cx$); it always contains $0$, so it is never empty. The <b>union</b> is usually not a subspace. The smallest subspace containing two subspaces $\mathbf V$ and $\mathbf W$ is all sums $v + w$. The smallest subspace containing given vectors is all their combinations (their <b>span</b>).</p></div>
<p>The plane $a_1x + a_2y + a_3z = d$ with $d \ne 0$ is parallel to the subspace $a_1x + a_2y + a_3z = 0$ through the origin. Subspaces of $\mathbf R^3$: $\mathbf Z$, lines through 0, planes through 0, $\mathbf R^3$; in $\mathbf R^n$ there is one type for each dimension $0, 1, \dots, n$ (dimension is defined in 2.3). $\mathbf R^2$ is not a subspace of $\mathbf R^3$: its vectors have two components, not three (the $xy$-plane inside $\mathbf R^3$ is a different set that looks like it).</p>
@@E:2.2@@
@@E:2.3@@
<div class="deriv"><div class="dh">Why (2.3) holds (Strang p. 80, 2A)</div>
<p>By @@e:1.3@@, $Ax$ is $x_1$(col 1) + … + $x_n$(col $n$). So $Ax = b$ has a solution exactly when $b$ is some combination of the columns, which is the definition of $\mathbf C(A)$. $\mathbf C(A)$ is a subspace because $Ax + Ay = A(x + y)$ and $c(Ax) = A(cx)$.</p></div>
<p><b>Finding the condition on $b$:</b> eliminate on $[A\ \ b]$. Each zero row of $U$ produces a condition "combination of $b$'s $= 0$". If there are no zero rows, every $b$ works and $\mathbf C(A) = \mathbf R^m$.</p>
@@E:2.4@@
<div class="deriv"><div class="dh">$\mathbf N(A)$ is a subspace (Strang p. 81)</div>
<p>If $Ax = 0$ and $Ay = 0$, then $A(x + y) = 0 + 0 = 0$ and $A(cx) = c\,0 = 0$. The solutions of $Ax = b$ with $b \ne 0$ are not a subspace ($x = 0$ fails).</p></div>
<div class="box"><p>$\mathbf C(AB) \subset \mathbf C(A)$, because every column of $AB$ is $A$ times a column of $B$ @@e:1.6@@; equality can fail (e.g. $B = 0$). $\mathbf C(cA) = \mathbf C(A)$ for $c \ne 0$. If $\mathbf C(A) = \{0\}$ every column is zero.</p></div>
` },
{ id: 's2', title: '2.2 Solving Ax = 0 and Ax = b', pages: '86–101', html: R`
<p class="ref">Strang Sec. 2.2, pp. 86–101. Uses elimination (1.3, 1.5) and the subspaces @@e:2.2@@, @@e:2.4@@. Used in Exercises 2.2.3–2.2.53 and Review 11, 22, 33; the rank defined here is used in 2.3, 2.4.</p>
<p><b>Symbols:</b> $U$ = echelon form; $R$ = reduced row echelon form; $r$ = <b>rank</b> = number of pivots; pivot variables / free variables = unknowns whose columns do / do not contain a pivot; $x_p$ = particular solution; $x_n$ = any nullspace vector.</p>
@@E:2.5@@
<div class="deriv"><div class="dh">Echelon form $U$ and reduced form $R$ (Strang pp. 87–89, 2B)</div>
<p>1. Eliminate column by column as in 1.3. If a column has no nonzero entry at or below the current row, there is no pivot in it: move to the next column (same row). The result $U$ has a <b>staircase</b>: pivots are the first nonzeros of the nonzero rows, each to the right of the one above, with zeros below them and zero rows at the bottom.</p>
<p>2. To get $R$: divide each pivot row by its pivot, then subtract multiples of pivot rows to clear the entries <i>above</i> each pivot. $R$ has 1 in every pivot position and 0 elsewhere in pivot columns. $\mathbf N(R) = \mathbf N(U) = \mathbf N(A)$ because row operations do not change solutions.</p></div>
<div class="deriv"><div class="dh">Special solutions of $Ax = 0$ (Strang pp. 90–91)</div>
<p>1. Free variables can take any values; the pivot variables are then fixed by back-substitution in $Ux = 0$ (or read directly from $Rx = 0$).</p>
<p>2. For each free variable in turn, set it to 1 and the other free variables to 0, and solve: this gives one <b>special solution</b>. From $R$: the pivot variables are the negatives of the free-column entries.</p>
<p>3. Every solution is the combination of special solutions with the free variables as coefficients. So $\mathbf N(A)$ is spanned by the $n - r$ special solutions.</p></div>
@@E:2.6@@
<p>Correct descriptions of the rank: number of pivots = number of nonzero rows of $R$ = number of columns minus number of free columns. A square matrix can have free variables (if singular); an invertible one has none. Always $r \le m$ and $r \le n$.</p>
<div class="deriv"><div class="dh">Complete solution of $Ax = b$ (Strang pp. 92–93, 2D)</div>
<p>1. Eliminate on $[A\ \ b]$ to $[U\ \ c]$. Each zero row of $U$ requires the matching entry of $c$ to be 0: these are the <b>solvability conditions</b>.</p>
<p>2. If they hold: set all free variables to 0 and back-substitute to get $x_p$.</p>
<p>3. If $x$ is any solution, $A(x - x_p) = b - b = 0$, so $x - x_p = x_n$ is in the nullspace. Conversely $A(x_p + x_n) = b$. Hence @@e:2.7@@.</p></div>
@@E:2.7@@
<p>Consequences: two solutions $x_1, x_2$ of $Ax = b$ give the nullspace vector $x_1 - x_2$ and further solutions $x_1 + c(x_1 - x_2)$. The particular solution is not unique (any $x_p + x_n$ works), and the one with free variables zero need not be the shortest. To build a system with a given complete solution $x_p + w\,s$: choose rows orthogonal to $s$ (so $As = 0$), then set $b = Ax_p$.</p>
<div class="box"><p><b>Four cases</b> (Strang pp. 94–95): $r = m = n$: one solution for every $b$ ($A$ invertible). $r = m \lt n$: infinitely many solutions for every $b$. $r = n \lt m$: zero or one solution. $r \lt m$, $r \lt n$: zero or infinitely many. "The only solution is $x = \dots$" requires no free variables, $r = n$.</p></div>
` },
{ id: 's3', title: '2.3 Linear Independence, Basis, and Dimension', pages: '102–113', html: R`
<p class="ref">Strang Sec. 2.3, pp. 102–113. Uses $\mathbf N(A)$ and special solutions from 2.2. Used in Exercises 2.3.2–2.3.37, 2.6.18, Review 3, 32; dimension is used in 2.4.</p>
<p><b>Symbols:</b> $v_1, \dots, v_k$ = vectors; $c_1, \dots, c_k$ = numbers; $\mathbf V$ = a vector space; $\dim\mathbf V$ = its dimension.</p>
@@E:2.8@@
<div class="deriv"><div class="dh">Testing independence with a matrix (Strang pp. 103–104)</div>
<p>1. Put $v_1, \dots, v_k$ into the columns of $A$. Then $c_1v_1 + \dots + c_kv_k = Ac$.</p>
<p>2. The vectors are independent exactly when $Ac = 0$ has only $c = 0$, i.e. $\mathbf N(A) = \{0\}$, i.e. no free variables, i.e. $r = k$.</p>
<p>3. For vectors built from other independent vectors (e.g. $v_1 = w_2 + w_3, \dots$): write $\sum c_iv_i = 0$ in terms of the $w$'s, set each $w$-coefficient to zero (the $w$'s are independent), and solve for the $c$'s. A nonzero solution means dependent.</p></div>
<p>Facts (Strang 2F): the nonzero rows of $U$ or $R$ are independent; so are the pivot columns. A set containing the zero vector is dependent ($1\cdot 0 = 0$). Two vectors are dependent exactly when one is a multiple of the other.</p>
@@E:2.9@@
<div class="deriv"><div class="dh">Why (2.9) holds (Strang p. 106, 2G)</div>
<p>The $n$ vectors are the columns of an $m$ by $n$ matrix with $n > m$. By @@e:2.6@@ (2C), $Ac = 0$ has a nonzero solution, which is a dependence.</p></div>
<p><b>Span</b> (definition, 2H): $\mathbf V$ is spanned by $w_1, \dots, w_\ell$ if every vector in $\mathbf V$ is a combination of them. To test whether $b$ is in the span, put the $w$'s in the columns of $A$ and solve $Ax = b$ @@e:2.3@@. The columns of an echelon matrix with $r$ pivots span an $r$-dimensional space.</p>
@@E:2.10@@
<div class="deriv"><div class="dh">Basis and dimension (Strang pp. 107–109, 2I–2L)</div>
<p>1. A <b>basis</b> is independent (no extra vectors) and spans (enough vectors). Each $v \in \mathbf V$ is then a combination of the basis in exactly one way: two ways would subtract to a dependence.</p>
<p>2. If $v_1, \dots, v_m$ and $w_1, \dots, w_n$ are both bases, writing each $w_j$ in terms of the $v$'s gives an $m$ by $n$ coefficient matrix; if $n > m$ it has a nonzero nullspace vector, which gives a dependence among the $w$'s. So $n \le m$, and by symmetry $m = n$ (2J, 2K).</p>
<p>3. Independent vectors can be extended to a basis, and a spanning set can be reduced to one (2L). In a space of dimension $d$, any $d$ independent vectors are a basis, and so are any $d$ spanning vectors.</p></div>
<div class="box"><p><b>Finding a basis of a subspace described by equations</b> (e.g. "components add to zero", "perpendicular to $a$ and $b$", a plane $x - 2y + 3z = 0$): write the conditions as $Ax = 0$ ($v \perp a$ means $a^{\mathrm T}v = 0$, @@e:1.22@@); the special solutions are a basis, and the dimension is $n - r$. Vectors perpendicular to a plane $a^{\mathrm T}x = 0$ in $\mathbf R^3$ are the multiples of $a$.</p>
<p><b>Matrix spaces:</b> the $n$ by $n$ matrices have the basis of matrices with a single 1, so dimension $n^2$. Diagonal matrices: basis of $n$ single-1 diagonal matrices. Symmetric: one basis matrix per diagonal position and one per pair $(i, j)$, $(j, i)$, dimension $n(n+1)/2$. Skew-symmetric: one per pair with $+1$ and $-1$, dimension $n(n-1)/2$. $\dim\mathbf P_n = n + 1$ (basis $1, x, \dots, x^n$); $\dim\mathbf Z = 0$.</p></div>
` },
{ id: 's4', title: '2.4 The Four Fundamental Subspaces', pages: '114–127', html: R`
<p class="ref">Strang Sec. 2.4, pp. 114–127. Uses $U$, $R$, rank (2.2) and dimension (2.3). Used in Exercises 2.4.3–2.4.37 and Review 8, 11, 22, 31–33; orthogonality of these subspaces is 3.1.</p>
<p><b>Symbols:</b> for an $m$ by $n$ matrix $A$ of rank $r$: $\mathbf C(A^{\mathrm T})$ = <b>row space</b> (combinations of rows, in $\mathbf R^n$); $\mathbf N(A)$ = nullspace (in $\mathbf R^n$); $\mathbf C(A)$ = column space (in $\mathbf R^m$); $\mathbf N(A^{\mathrm T})$ = <b>left nullspace</b>, all $y$ with $A^{\mathrm T}y = 0$, i.e. $y^{\mathrm T}A = 0$ (in $\mathbf R^m$).</p>
<div class="deriv"><div class="dh">Bases and dimensions (Strang pp. 116–120, 2M–2P)</div>
<p>1. <b>Row space:</b> row operations replace rows by combinations of rows and can be undone, so $A$, $U$, $R$ have the same row space. The $r$ nonzero rows of $U$ (or $R$) are independent (2F): a basis; dimension $r$.</p>
<p>2. <b>Nullspace:</b> the $n - r$ special solutions are a basis (2.2); dimension $n - r$.</p>
<p>3. <b>Column space:</b> $Ax = 0$ and $Ux = 0$ have the same solutions, so the same columns are dependent in $A$ and in $U$. The pivot columns of $U$ are a basis of $\mathbf C(U)$, so the <i>pivot columns of $A$</i> are a basis of $\mathbf C(A)$; dimension $r$. ($\mathbf C(U)$ itself is usually different from $\mathbf C(A)$.)</p>
<p>4. <b>Left nullspace:</b> $A^{\mathrm T}$ is $n$ by $m$ with rank $r$, so by step 2 its nullspace has dimension $m - r$. A basis: the last $m - r$ rows of $E$ in $EA = U$ (they multiply $A$ to give the zero rows of $U$).</p></div>
@@E:2.11@@
<p>In particular <b>row rank = column rank</b>, so $A$ and $A^{\mathrm T}$ have the same number of pivots. The four dimensions add to $n + m$.</p>
<div class="box"><p>$AB = 0$ means $A$ times each column of $B$ is zero: $\mathbf C(B) \subset \mathbf N(A)$. Independent columns ($r = n$): $\mathbf N(A) = \{0\}$, row space $= \mathbf R^n$, left-inverse exists. Rank $m$: $\mathbf C(A) = \mathbf R^m$, $\mathbf N(A^{\mathrm T}) = \{0\}$. To build a matrix with row space $\mathbf V$, use a basis of $\mathbf V$ as its rows; to build one with nullspace $\mathbf V$, use as rows a basis of the vectors perpendicular to $\mathbf V$. For block matrices, count pivots block by block.</p></div>
@@E:2.12@@
<div class="deriv"><div class="dh">Why rank 1 means $uv^{\mathrm T}$ (Strang p. 123)</div>
<p>Rank 1: every row is a multiple of one nonzero row $v^{\mathrm T}$, say row $i$ = $u_i v^{\mathrm T}$. Stacking the rows gives $A = uv^{\mathrm T}$. Then every column is a multiple of $u$ ($\mathbf C(A)$ is the line through $u$), and $A^2 = u(v^{\mathrm T}u)v^{\mathrm T} = (v^{\mathrm T}u)A$.</p></div>
@@E:2.13@@
<div class="deriv"><div class="dh">Existence and uniqueness (Strang p. 121, 2Q)</div>
<p>1. <b>Existence</b> ($r = m$): $\mathbf C(A) = \mathbf R^m$, so $Ax = b$ is solvable for every $b$; there is a right-inverse $C$ with $AC = I_m$. $AA^{\mathrm T}$ is then invertible (it is $m$ by $m$ with rank $m$).</p>
<p>2. <b>Uniqueness</b> ($r = n$): $\mathbf N(A) = \{0\}$, so there is at most one solution; there is a left-inverse $B$ with $BA = I_n$, and $A^{\mathrm T}A$ is invertible.</p>
<p>3. A square matrix with $r = m = n$ has both, and $B = C = A^{-1}$.</p></div>
` },
{ id: 's6', title: '2.6 Linear Transformations', pages: '140–157', html: R`
<p class="ref">Strang Sec. 2.6, pp. 140–157. Uses matrix multiplication (1.4), bases (2.3) and the subspaces of 2.4. Used in Exercises 2.6.6–2.6.47 and Review 25; similarity (5.6) is the same idea with a change of basis.</p>
<p><b>Symbols:</b> $T$ = transformation from a space $\mathbf V$ to a space $\mathbf W$; <b>range</b> of $T$ = all outputs $T(v)$ (for $T(x) = Ax$, the column space); <b>kernel</b> = all $v$ with $T(v) = 0$ (the nullspace).</p>
@@E:2.14@@
<div class="deriv"><div class="dh">Consequences of linearity (Strang pp. 142–145)</div>
<p>1. $T(0) = 0$ (take $c = d = 0$). So $T(v) = (0, 1)$ is not linear. Each of the two parts can be tested separately: $T(v + w) = T(v) + T(w)$ (additivity) and $T(cv) = cT(v)$ (homogeneity). Maps like $v/\|v\|$ or "largest component" fail at least one.</p>
<p>2. Compositions of linear maps are linear: $T(T(cx + dy)) = T(cT(x) + dT(y)) = cT(T(x)) + dT(T(y))$.</p>
<p>3. $T$ is determined by its values on a basis: write $v = c_1v_1 + \dots + c_nv_n$, then $T(v) = c_1T(v_1) + \dots + c_nT(v_n)$.</p>
<p>4. $T$ has an inverse exactly when its range is all of $\mathbf W$ and its kernel is $\{0\}$.</p></div>
@@E:2.15@@
<div class="deriv"><div class="dh">The matrix of $T$ (Strang p. 145, 2U)</div>
<p>1. Apply $T$ to the $j$th input basis vector and write the result in the output basis; those coefficients are column $j$ of $A$.</p>
<p>2. Then if $v$ has coordinates $c$, $T(v)$ has coordinates $Ac$ by step 3 above. For the standard bases of $\mathbf R^n$, column $j$ of $A$ is simply $T(e_j)$. Example: the matrix sending $e_1 \mapsto a$ and $e_2 \mapsto b$ has columns $a, b$; the reverse map is its inverse, which exists only if $a, b$ are independent.</p>
<p>3. Products: applying $T_1$ then $T_2$ has matrix $A_2A_1$ (Strang p. 149).</p></div>
<p><b>Examples on functions</b> (Strang pp. 143–145): on $\mathbf P_n$ with basis $1, x, \dots, x^n$, differentiation and integration $\int_0^x$ are linear; their matrices act on coefficient vectors. A condition like $\int_0^1 p(x)\,dx = 0$ is one linear equation on the coefficients $(a_0, a_1, \dots)$, so it defines a subspace of dimension one less. $T(M) = AM$ on matrices is linear by the distributive law and $A(cM) = c(AM)$; transposing is linear and $(M^{\mathrm T})^{\mathrm T} = M$.</p>
<p><b>Matrices that move components:</b> a permutation that shifts components cyclically, e.g. $(x_1, x_2, x_3, x_4) \mapsto (x_2, x_3, x_4, x_1)$, has $A^4 = I$, so $A^3 = A^{-1}$. A right shift $\mathbf R^3 \to \mathbf R^4$ and a left shift $\mathbf R^4 \to \mathbf R^3$ are 4 by 3 and 3 by 4 matrices whose columns are the images of the basis vectors.</p>
@@E:2.16@@
<div class="deriv"><div class="dh">Rotation, projection, reflection (Strang pp. 146–148)</div>
<p>1. <b>Rotation:</b> $(1, 0) \mapsto (\cos\theta, \sin\theta)$ and $(0, 1) \mapsto (-\sin\theta, \cos\theta)$ give the columns of $Q_\theta$. $Q_\theta Q_\phi = Q_{\theta + \phi}$.</p>
<p>2. <b>Projection</b> onto the line through $a = (c, s)$: $(1, 0)$ goes to $c\,a$ and $(0, 1)$ to $s\,a$. $P^2 = P$.</p>
<p>3. <b>Reflection</b> across that line: $Hx = x + 2(Px - x) = (2P - I)x$. Using $2c^2 - 1 = \cos2\theta$, $2cs = \sin2\theta$. $H^2 = I$. A product of two reflections, across lines at angles $\theta$ and $\alpha$, is a rotation: multiply the two $H$ matrices and use the addition formulas.</p>
<p>4. <b>In 3D</b>, use $T(e_1), T(e_2), T(e_3)$ as columns: projection onto the $xy$-plane keeps $x, y$ and sends $z \to 0$; reflection through it changes the sign of $z$; a rotation of the $xy$-plane leaves the $z$-axis alone.</p></div>
<div class="box"><p>Reflections across the $x$-axis and across the $y$-axis: $\text{diag}(1, -1)$ and $\text{diag}(-1, 1)$. In general $ST \ne TS$. A matrix $H$ with entries $\pm1$ and orthogonal columns, like the Hadamard matrix, satisfies $H^{\mathrm T}H = nI$, so $H^{-1} = H^{\mathrm T}/n$, and coefficients of $v$ in its columns are $H^{-1}v$.</p></div>
` }
  ],
  problems: []
};
})();

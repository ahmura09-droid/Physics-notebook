/* MATH 201 · Chapter 1. Theory: Strang, Linear Algebra and Its Applications (4th ed.), Sections 1.3–1.6. */
(function () {
const R = String.raw;
window.__m201_1 = {
  course: 'm201', id: '1',
  title: 'Matrices and Gaussian Elimination',
  source: 'Theory: Gilbert Strang, Linear Algebra and Its Applications, 4th ed., Chapter 1, Sections 1.3–1.6 (pp. 12–65). Only the sections with assigned exercises are covered. Boxed results are cited by Strang\'s own labels (1A, 1B, …).',
  problemSource: 'Assigned exercises from Problem Sets 1.3–1.6. Each solution area shows only the answer printed in the book\'s answer key (Solutions to Selected Exercises), or says that the key has none',
  problemBook: 'Strang 1',
  pfx: '1.',
  groupBySec: true,
  solWord: 'answer',
  equations: {
    '1.1': { tex: R`\ell_{ij} = \frac{\text{entry to eliminate in row } i}{\text{pivot in row } j}`, desc: R`Multiplier: subtract $\ell_{ij}$ times row $j$ from row $i$ to put a zero below the pivot.`, sec: 's3' },
    '1.2': { tex: R`x_{\text{new}} = x + c\,(X - x)`, desc: R`If $x$ and $X$ both solve a linear system, so does every point on the line through them. So a system has 0, 1 or infinitely many solutions.`, sec: 's3' },
    '1.3': { tex: R`Ax = x_1(\text{column } 1) + x_2(\text{column } 2) + \dots + x_n(\text{column } n)`, desc: R`Matrix times vector as a combination of the columns (Strang 1A).`, sec: 's4' },
    '1.4': { tex: R`(Ax)_i = \sum_{j=1}^{n} a_{ij}x_j`, desc: R`Matrix times vector, row by row: component $i$ is row $i$ of $A$ times $x$.`, sec: 's4' },
    '1.5': { tex: R`(AB)_{ij} = \sum_{k=1}^{n} a_{ik}b_{kj}`, desc: R`Entry $i, j$ of $AB$ = row $i$ of $A$ times column $j$ of $B$ (Strang 1C). $(m \times n)(n \times p) = (m \times p)$.`, sec: 's4' },
    '1.6': { tex: R`AB = A\begin{bmatrix} b_1 & \cdots & b_p \end{bmatrix} = \begin{bmatrix} Ab_1 & \cdots & Ab_p \end{bmatrix}`, desc: R`Column $j$ of $AB$ is $A$ times column $j$ of $B$.`, sec: 's4' },
    '1.7': { tex: R`\text{row } i \text{ of } AB = a_{i1}(\text{row } 1 \text{ of } B) + \dots + a_{in}(\text{row } n \text{ of } B)`, desc: R`Rows of $AB$ are combinations of the rows of $B$, with coefficients from row $i$ of $A$.`, sec: 's4' },
    '1.8': { tex: R`AB = (\text{col } 1 \text{ of } A)(\text{row } 1 \text{ of } B) + \dots + (\text{col } n \text{ of } A)(\text{row } n \text{ of } B)`, desc: R`Columns times rows: a sum of $n$ matrices, each a column times a row.`, sec: 's4' },
    '1.9': { tex: R`(AB)C = A(BC),\qquad A(B + C) = AB + AC,\qquad (B + C)D = BD + CD`, desc: R`Associative and distributive laws (Strang 1E, 1F).`, sec: 's4' },
    '1.10': { tex: R`AB \ne BA \ \text{ in general}`, desc: R`Matrix multiplication is not commutative (Strang 1G). So $(A + B)^2 = A^2 + AB + BA + B^2$, not $A^2 + 2AB + B^2$.`, sec: 's4' },
    '1.11': { tex: R`E_{ij} = I \text{ with } -\ell \text{ in row } i,\ \text{column } j`, desc: R`Elimination matrix: $E_{ij}A$ subtracts $\ell$ times row $j$ from row $i$ of $A$.`, sec: 's4' },
    '1.12': { tex: R`A = LU`, desc: R`Triangular factorization with no row exchanges (Strang 1H). $L$: lower triangular, 1s on the diagonal, multipliers $\ell_{ij}$ below. $U$: upper triangular, pivots on the diagonal.`, sec: 's5' },
    '1.13': { tex: R`E^{-1} = I \text{ with } +\ell \text{ in row } i,\ \text{column } j`, desc: R`Undoing "subtract $\ell$ times row $j$ from row $i$" means adding it back.`, sec: 's5' },
    '1.14': { tex: R`A = LDU`, desc: R`$D$ = diagonal matrix of pivots, $U$ = old $U$ with each row divided by its pivot (1s on the diagonal). Unique when $A$ is invertible (Strang 1I).`, sec: 's5' },
    '1.15': { tex: R`PA = LU`, desc: R`With row exchanges: the permutation $P$ reorders the rows of $A$ in advance (Strang 1J).`, sec: 's5' },
    '1.16': { tex: R`P^{-1} = P^{\mathrm T}`, desc: R`A permutation matrix (rows of $I$ in some order) is inverted by its transpose.`, sec: 's5' },
    '1.17': { tex: R`A^{-1}A = I \quad\text{and}\quad AA^{-1} = I`, desc: R`Definition of the inverse (Strang 1K). It exists exactly when elimination produces $n$ pivots (row exchanges allowed).`, sec: 's6' },
    '1.18': { tex: R`(AB)^{-1} = B^{-1}A^{-1},\qquad (ABC)^{-1} = C^{-1}B^{-1}A^{-1}`, desc: R`Inverse of a product, in reverse order (Strang 1L).`, sec: 's6' },
    '1.19': { tex: R`[A\ \ I] \ \longrightarrow\ [I\ \ A^{-1}]`, desc: R`Gauss-Jordan: elimination on $A$ with $I$ alongside, going down and then up, then dividing by the pivots.`, sec: 's6' },
    '1.20': { tex: R`\begin{bmatrix} a & b\\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a \end{bmatrix}`, desc: R`2 by 2 inverse, valid when $ad - bc \ne 0$.`, sec: 's6' },
    '1.21': { tex: R`(A^{\mathrm T})_{ij} = A_{ji},\qquad (A + B)^{\mathrm T} = A^{\mathrm T} + B^{\mathrm T},\qquad (AB)^{\mathrm T} = B^{\mathrm T}A^{\mathrm T},\qquad (A^{-1})^{\mathrm T} = (A^{\mathrm T})^{-1}`, desc: R`Transpose rules.`, sec: 's6' },
    '1.22': { tex: R`x^{\mathrm T}y = x_1y_1 + \dots + x_ny_n \ \ (1 \times 1),\qquad xy^{\mathrm T} = [x_iy_j] \ \ (n \times n)`, desc: R`Inner product (row times column, a number) and outer product (column times row, a matrix).`, sec: 's6' },
    '1.23': { tex: R`A = LDL^{\mathrm T}\quad (A = A^{\mathrm T})`, desc: R`A symmetric matrix factored without row exchanges has $U = L^{\mathrm T}$ (Strang 1N).`, sec: 's6' }
  },
  sections: [
{ id: 's3', title: '1.3 An Example of Gaussian Elimination', pages: '12–19', html: R`
<p class="ref">Strang Sec. 1.3, pp. 12–19. Used in Exercises 1.3.10–1.3.30, and in every later section (elimination is the basic tool of the course).</p>
<p><b>Symbols:</b> $n$ = number of equations and unknowns; row $i$ = equation $i$; $b$ = right-hand side; <b>pivot</b> = the first nonzero entry in the row that is used to eliminate below it; $\ell_{ij}$ = <b>multiplier</b> used to clear the entry in row $i$, column $j$.</p>
<div class="deriv"><div class="dh">Forward elimination (Strang pp. 12–13)</div>
<p>1. Use equation 1 to eliminate the first unknown from every equation below it: subtract $\ell_{i1}$ times equation 1 from equation $i$, where $\ell_{i1}$ = (coefficient of the first unknown in equation $i$) / (first pivot). This keeps the solution the same, because a solution of the old equations also solves their combinations, and the step can be undone by adding back.</p>
<p>2. Repeat on the smaller system (equations 2 to $n$) using the second pivot, then the third, and so on. The result is an <b>upper triangular</b> system.</p>
<p>3. Do the same operations to the right side. It is convenient to carry $b$ as an extra column of the coefficient array, $[A\ \ b]$, and to write the unknowns again only at the end. Several right sides can be carried as several extra columns at once, since the row operations depend only on $A$.</p></div>
@@E:1.1@@
<div class="deriv"><div class="dh">Back-substitution (Strang p. 13)</div>
<p>The last equation of the triangular system has one unknown: divide by its pivot. Substitute that value into the equation above it, which then has one new unknown, and continue upward.</p></div>
<p><b>Breakdown of elimination</b> (Strang pp. 14–15). A zero can appear in a pivot position. There are two cases:</p>
<ul class="sym"><li><b>Nonsingular case:</b> a nonzero entry lies below the zero. Exchange the two rows and continue. The system has exactly one solution and the full set of $n$ pivots.</li>
<li><b>Singular case:</b> every entry below is also zero. There is no pivot in that column. Continuing elimination leads to an equation $0 = c$: if $c \ne 0$ there is <b>no solution</b>; if $c = 0$ there are <b>infinitely many</b>.</li></ul>
<p>Typical signs of the singular case: two equal rows (the second becomes $0 = $ something after one step), two equal columns (their coefficients stay proportional, so a pivot is missing), or one equation that is a combination of the others.</p>
<div class="deriv"><div class="dh">Why a linear system never has exactly two solutions (follows from the linearity of the equations)</div>
<p>1. Suppose $x$ and $X$ both satisfy every equation $a_{i1}x_1 + \dots + a_{in}x_n = b_i$.</p>
<p>2. For any number $c$, the point $x + c(X - x) = (1 - c)x + cX$ gives $(1 - c)b_i + c\,b_i = b_i$ in every equation, because each equation is linear in the unknowns.</p>
<p>3. So all points on the line through $x$ and $X$ are solutions (for example $c = \tfrac12$ gives the midpoint). Geometrically: if several planes share two points, they share the whole line through them.</p></div>
@@E:1.2@@
<div class="box"><p><b>Cost</b> (Strang p. 15): elimination on an $n$ by $n$ matrix takes about $n^3/3$ multiply-subtract operations; each right side takes about $n^2$.</p></div>
` },
{ id: 's4', title: '1.4 Matrix Notation and Matrix Multiplication', pages: '20–35', html: R`
<p class="ref">Strang Sec. 1.4, pp. 20–35. Uses the elimination steps of 1.3. Used in Exercises 1.4.10–1.4.55 and in all later sections.</p>
<p><b>Symbols:</b> $A$ = $m$ by $n$ matrix ($m$ rows, $n$ columns); $a_{ij}$ = entry in row $i$, column $j$; $x$ = column vector with $n$ components; $I$ = identity matrix (1s on the diagonal, 0s elsewhere), $Ix = x$ and $IA = AI = A$ (Strang 1B).</p>
<p>A system of $m$ equations in $n$ unknowns is written $Ax = b$. One equation such as $a_1x_1 + \dots + a_nx_n = b$ is a 1 by $n$ matrix times a column.</p>
<div class="deriv"><div class="dh">Two ways to compute $Ax$ (Strang pp. 22–23, 1A)</div>
<p>1. <b>By rows:</b> component $i$ of $Ax$ is the left side of equation $i$, which is row $i$ of $A$ times $x$: @@e:1.4@@.</p>
<p>2. <b>By columns:</b> collecting the terms with $x_1$, then $x_2$, … gives @@e:1.3@@.</p></div>
@@E:1.3@@
@@E:1.4@@
<div class="deriv"><div class="dh">Matrix multiplication (Strang pp. 25–27)</div>
<p>1. Definition: $AB$ is the matrix whose column $j$ is $A$ times column $j$ of $B$, @@e:1.6@@. This requires (number of columns of $A$) = (number of rows of $B$). It makes $(AB)x = A(Bx)$ for every $x$.</p>
<p>2. Taking row $i$ of $A$ against column $j$ gives the entry formula @@e:1.5@@.</p>
<p>3. Regrouping the same sum by rows of $B$ gives @@e:1.7@@, and by columns of $A$ gives @@e:1.8@@.</p></div>
@@E:1.5@@
@@E:1.6@@
@@E:1.7@@
@@E:1.8@@
<p>Consequences: if two columns of $B$ are equal, the same two columns of $AB$ are equal (by @@e:1.6@@). If two rows of $A$ are equal, the same rows of $AB$ are equal (by @@e:1.7@@). Equal rows of $B$ do <i>not</i> force equal rows of $AB$. Products of lower triangular matrices are lower triangular: by @@e:1.5@@, if $i \lt j$ every term $a_{ik}b_{kj}$ has $k > i$ (so $a_{ik} = 0$) or $k \le i \lt j$ (so $b_{kj} = 0$).</p>
@@E:1.9@@
@@E:1.10@@
<div class="deriv"><div class="dh">Why the laws hold (Strang p. 27)</div>
<p>Associativity: $(AB)C$ and $A(BC)$ both send $x$ to $A(B(Cx))$, so their columns agree. Distributivity follows from @@e:1.5@@ term by term. Non-commutativity: an example suffices, e.g. $E$ = "add row 1 to row 2" and $F$ = "add row 2 to row 1" give $EF \ne FE$. Powers obey $A^pA^q = A^{p+q}$ because of associativity. Multiples of $I$ commute with every matrix; to test whether some $A$ commutes with all $B$, try simple $B$'s with a single 1 and compare entries of $AB$ and $BA$.</p></div>
<p><b>Elimination matrices</b> (Strang pp. 24–26). Each elimination step is a matrix multiplication:</p>
@@E:1.11@@
<p>Steps in order $E_{21}$, then $E_{31}$, then $E_{32}$ combine into one matrix $M = E_{32}E_{31}E_{21}$ with $MA = U$. A <b>permutation matrix</b> $P_{ij}$ = $I$ with rows $i$ and $j$ exchanged; $P_{ij}A$ exchanges rows $i$ and $j$ of $A$. A matrix $B$ acting on the left, $BA$, always produces combinations of the rows of $A$; to build $B$, write what each row of $BA$ should be.</p>
<div class="box"><p><b>Rotation</b> by angle $\theta$ in the plane: $A(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta \end{bmatrix}$; multiplying two rotation matrices and using the addition formulas for $\cos(\theta_1 + \theta_2)$ and $\sin(\theta_1 + \theta_2)$ gives another rotation.</p>
<p><b>Block multiplication</b> (Strang pp. 34–35): cut $A$ and $B$ into blocks whose shapes fit; then multiply blocks exactly like entries (keeping the order of the factors).</p>
<p><b>Several right sides at once:</b> if $Ax_1 = b_1, \dots, Ax_k = b_k$, put the $x$'s into the columns of $X$; then $AX = [b_1 \cdots b_k]$ by @@e:1.6@@. By linearity, $A(c_1x_1 + c_2x_2) = c_1b_1 + c_2b_2$.</p></div>
` },
{ id: 's5', title: '1.5 Triangular Factors and Row Exchanges', pages: '36–49', html: R`
<p class="ref">Strang Sec. 1.5, pp. 36–49. Uses elimination matrices @@e:1.11@@ and the multiplication laws @@e:1.9@@. Used in Exercises 1.5.4–1.5.46, and in 4.2 (determinant from pivots).</p>
<p><b>Symbols:</b> $L$ = lower triangular (zeros above the diagonal); $U$ = upper triangular (zeros below); $D$ = diagonal; $P$ = permutation matrix; $c$ = right side after elimination.</p>
<div class="deriv"><div class="dh">Derivation of $A = LU$ (Strang pp. 37–38, 1H)</div>
<p>1. With no row exchanges, the steps give $E_{32}E_{31}E_{21}A = U$.</p>
<p>2. Multiply on the left by the inverses in reverse order: $A = E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}U$, using @@e:1.13@@ for each inverse.</p>
<p>3. In this reverse order the multipliers do not interact: the product $E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}$ is the identity with each $\ell_{ij}$ placed exactly in position $(i, j)$. Call it $L$. (In the forward order $E_{32}E_{31}E_{21}$ the multipliers do mix, and extra entries appear.)</p></div>
@@E:1.12@@
@@E:1.13@@
<p>Reading off $L$ and $U$: $U$ is the triangular matrix at the end of elimination; $L$ holds the multipliers. Conditions such as "four pivots" mean every diagonal entry of $U$ must be nonzero; write each pivot in terms of the entries and require it $\ne 0$.</p>
<div class="deriv"><div class="dh">Solving $Ax = b$ with $L$ and $U$ (Strang p. 39)</div>
<p>$Ax = b$ is $L(Ux) = b$. Set $c = Ux$. First solve $Lc = b$ by forward substitution (this is elimination applied to $b$), then solve $Ux = c$ by back-substitution. No need to multiply $LU$ back together.</p></div>
<div class="deriv"><div class="dh">Derivation of $A = LDU$ (Strang pp. 40–41)</div>
<p>Factor the pivots $d_1, \dots, d_n$ out of the rows of $U$: $U = D\,U_{\text{new}}$ with $D = \text{diag}(d_1, \dots, d_n)$ and $U_{\text{new}}$ having 1s on its diagonal. Uniqueness (1I) is proved in 1.6.</p></div>
@@E:1.14@@
<p>If $A$ is symmetric, $U_{\text{new}} = L^{\mathrm T}$ (see @@e:1.23@@). Elimination can also be run upward from the last row, which produces a factorization $A = UL$ with different factors in general.</p>
<p><b>Row exchanges</b> (Strang pp. 42–44). A <b>permutation matrix</b> has the rows of $I$ in some order, one 1 in each row and each column. There are $n!$ permutation matrices of size $n$ (six of size 3). The product of two permutation matrices is a permutation matrix; usually $P_1P_2 \ne P_2P_1$. $P$ times a vector reorders its components; repeated application cycles them, so some power $P^k = I$.</p>
@@E:1.15@@
@@E:1.16@@
<div class="deriv"><div class="dh">Why $P^{-1} = P^{\mathrm T}$ (Strang p. 43)</div>
<p>Entry $(i, j)$ of $PP^{\mathrm T}$ is row $i$ of $P$ times row $j$ of $P$. Rows of $P$ are distinct rows of $I$: the product is 1 when $i = j$ and 0 otherwise. So $PP^{\mathrm T} = I$.</p></div>
<div class="box"><p><b>Singular or not?</b> Run elimination (with exchanges). $n$ nonzero pivots: nonsingular, exactly one solution. A missing pivot: singular; then a zero row in $U$ meets $0 = c$, giving no solution ($c \ne 0$) or infinitely many ($c = 0$). <b>Band matrices:</b> a tridiagonal $A$ has bidiagonal $L$ and $U$, so its factors keep the zeros.</p>
<p><b>Angle between vectors</b> (needed for the rotation exercise; treated fully in 3.2): $\cos\theta = \dfrac{v^{\mathrm T}w}{\|v\|\,\|w\|}$ with $\|v\|^2 = v^{\mathrm T}v$.</p></div>
` },
{ id: 's6', title: '1.6 Inverses and Transposes', pages: '50–65', html: R`
<p class="ref">Strang Sec. 1.6, pp. 50–65. Uses elimination and @@e:1.12@@. Used in Exercises 1.6.4–1.6.59, and in Chapters 2–5 wherever $A^{-1}$ or $A^{\mathrm T}$ appear.</p>
<p><b>Symbols:</b> $A^{-1}$ = inverse of the square matrix $A$; $A^{\mathrm T}$ = transpose (rows become columns); "invertible" = "nonsingular".</p>
@@E:1.17@@
<div class="deriv"><div class="dh">Basic facts about $A^{-1}$ (Strang pp. 51–52)</div>
<p>1. <b>Only one inverse:</b> if $BA = I$ and $AC = I$, then $B = B(AC) = (BA)C = C$ by associativity @@e:1.9@@.</p>
<p>2. <b>Cancelling:</b> if $AB = AC$ and $A$ is invertible, multiply on the left by $A^{-1}$ to get $B = C$. If $A$ is not invertible, cancelling can fail.</p>
<p>3. <b>No inverse if $Ax = 0$ has a nonzero solution:</b> otherwise $x = A^{-1}0 = 0$. So a matrix with a zero column, or with one column a combination of others (e.g. col 1 + col 2 = col 3 gives $x = (1, 1, -1)$), is not invertible. If one row is a combination of others (e.g. row 1 + row 2 = row 3), elimination turns that row into zeros, so there is no full set of pivots; and $Ax = b$ can be solved only when $b$ satisfies the same relation ($b_1 + b_2 = b_3$).</p>
<p>4. A diagonal matrix is inverted by inverting its diagonal entries (all must be nonzero). $(A^{-1})^{-1} = A$.</p></div>
<div class="deriv"><div class="dh">Derivation of (1.18) (Strang p. 52, 1L)</div>
<p>$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = I$, and similarly in the other order. If $M = ABC$ is invertible with square factors, each factor is invertible and, e.g., $B = A^{-1}MC^{-1}$ gives $B^{-1} = CM^{-1}A$.</p></div>
@@E:1.18@@
<div class="deriv"><div class="dh">Gauss-Jordan method (Strang pp. 53–55)</div>
<p>1. $AA^{-1} = I$ means $A$ times column $j$ of $A^{-1}$ = column $j$ of $I$: $n$ systems with the same $A$.</p>
<p>2. Solve them together: eliminate on $[A\ \ I]$ downward (giving $[U\ \ L^{-1}]$), then upward to clear above each pivot, then divide each row by its pivot. The right half is then $A^{-1}$.</p></div>
@@E:1.19@@
@@E:1.20@@
<p>The 2 by 2 formula is checked by multiplying: the product is $\frac{1}{ad - bc}\begin{bmatrix} ad - bc & 0\\ 0 & ad - bc \end{bmatrix} = I$.</p>
<div class="box"><p><b>Which properties pass to $A^{-1}$?</b> Triangular → triangular (Gauss-Jordan on a triangular matrix never fills the zero side). Symmetric → symmetric (by @@e:1.21@@, $(A^{-1})^{\mathrm T} = (A^{\mathrm T})^{-1} = A^{-1}$). Tridiagonal → usually <i>not</i> tridiagonal. Fractions → fractions (Gauss-Jordan uses only $+, -, \times, \div$). Whole numbers → not necessarily whole numbers.</p>
<p><b>Block matrices:</b> guess an inverse of the same block shape, multiply by blocks, and require the product to be $I$. Example: $\begin{bmatrix} I & 0\\ C & I \end{bmatrix}^{-1} = \begin{bmatrix} I & 0\\ -C & I \end{bmatrix}$ (undo "add $C$ times block row 1").</p></div>
<p><b>Uniqueness of $LDU$</b> (Strang p. 41, 1I): from $L_1D_1U_1 = L_2D_2U_2$, multiply to get $L_1^{-1}L_2D_2 = D_1U_1U_2^{-1}$. The left side is lower triangular (products and inverses of lower triangular matrices are lower triangular) and the right side upper triangular, so both are diagonal; unit diagonals then force the factors to agree.</p>
<p><b>Transposes</b> (Strang pp. 55–57):</p>
@@E:1.21@@
<div class="deriv"><div class="dh">Derivation of $(AB)^{\mathrm T} = B^{\mathrm T}A^{\mathrm T}$ (Strang p. 56)</div>
<p>Entry $(i, j)$ of $(AB)^{\mathrm T}$ is entry $(j, i)$ of $AB$, which is $\sum_k a_{jk}b_{ki}$. Entry $(i, j)$ of $B^{\mathrm T}A^{\mathrm T}$ is $\sum_k (B^{\mathrm T})_{ik}(A^{\mathrm T})_{kj} = \sum_k b_{ki}a_{jk}$, the same sum. Transposing $AA^{-1} = I$ then gives $(A^{-1})^{\mathrm T}A^{\mathrm T} = I$. For blocks, $\begin{bmatrix} A & B\\ C & D \end{bmatrix}^{\mathrm T} = \begin{bmatrix} A^{\mathrm T} & C^{\mathrm T}\\ B^{\mathrm T} & D^{\mathrm T} \end{bmatrix}$.</p></div>
@@E:1.22@@
<p><b>Symmetric</b> (definition): $A^{\mathrm T} = A$. <b>Skew-symmetric</b> (definition): $K^{\mathrm T} = -K$ (zero diagonal). For any square $B$: $B + B^{\mathrm T}$ is symmetric and $B - B^{\mathrm T}$ is skew-symmetric, so $B = \tfrac12(B + B^{\mathrm T}) + \tfrac12(B - B^{\mathrm T})$. To test whether an expression in symmetric $A, B$ is symmetric, transpose it with @@e:1.21@@ (order reverses) and compare.</p>
<div class="deriv"><div class="dh">$R^{\mathrm T}R$ and $R^{\mathrm T}AR$ (Strang p. 57)</div>
<p>1. $(R^{\mathrm T}R)^{\mathrm T} = R^{\mathrm T}(R^{\mathrm T})^{\mathrm T} = R^{\mathrm T}R$: symmetric, $n$ by $n$ if $R$ is $m$ by $n$. Likewise $(R^{\mathrm T}AR)^{\mathrm T} = R^{\mathrm T}A^{\mathrm T}R = R^{\mathrm T}AR$ when $A = A^{\mathrm T}$.</p>
<p>2. Diagonal entry $j$ of $R^{\mathrm T}R$ is (column $j$ of $R$)$^{\mathrm T}$(column $j$ of $R$) = sum of squares $\ge 0$. So $R^{\mathrm T}R = 0$ forces every column to be zero. ($A^2 = 0$ is possible with $A \ne 0$, e.g. $\begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$.)</p></div>
<div class="deriv"><div class="dh">Derivation of (1.23) (Strang p. 57, 1N)</div>
<p>Transpose $A = LDU$: $A^{\mathrm T} = U^{\mathrm T}DL^{\mathrm T}$. If $A = A^{\mathrm T}$, this is a second factorization (lower)(diagonal)(upper) of $A$. By uniqueness, $U = L^{\mathrm T}$.</p></div>
@@E:1.23@@
` }
  ],
  problems: []
};
})();

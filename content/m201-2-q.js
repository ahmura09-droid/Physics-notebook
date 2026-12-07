/* MATH 201 · Chapter 2 exercises (Strang, Linear Algebra and Its Applications 4th ed., Problem Sets 2.1–2.4, 2.6 and the Chapter 2 Review Exercises).
   The exercises are not solved: each one shows only the answer printed in the book's answer key (Solutions to Selected Exercises). */
(function () {
const R = String.raw;
const ch = window.__m201_2;
const P = ch.problems;
const KEY = pg => '<p class="meth">Answer from the book\'s answer key (Solutions to Selected Exercises, @@s:' + pg + '@@):</p>';
const NOKEY = '<p class="meth">The book\'s answer key (Solutions to Selected Exercises) gives no answer for this exercise. It lists answers mainly for odd-numbered exercises.</p>';
const REVKEY = '<p class="meth">The book\'s answer key (Solutions to Selected Exercises) gives no answers for the Chapter 2 Review Exercises.</p>';
const SEC = { '2.1': 'Section 2.1 Vector Spaces and Subspaces', '2.2': 'Section 2.2 Solving Ax = 0 and Ax = b', '2.3': 'Section 2.3 Linear Independence, Basis, and Dimension', '2.4': 'Section 2.4 The Four Fundamental Subspaces', '2.6': 'Section 2.6 Linear Transformations', 'R': 'Chapter 2 Review Exercises' };
function X(s, k, topic, q, a, pg) {
  const rev = s === 'R';
  P.push({ n: (rev ? 'R' : s.split('.')[1] + '_') + k, label: rev ? 'Review ' + k : s + '.' + k, title: rev ? 'Chapter 2 Review Exercise ' + k : 'Exercise ' + s + '.' + k, sec: SEC[s], topic: topic, q: q,
    sol: a ? KEY(pg) + '<div class="ans">' + a + '</div>' : rev ? REVKEY : NOKEY });
}

/* ---------- Problem Set 2.1 (book p. 82) ---------- */
X('2.1', 1, 'Closed under some operations only', R`Construct a subset of the $x$-$y$ plane $\mathbf R^2$ that is<br>
(a) closed under vector addition and subtraction, but not scalar multiplication.<br>
(b) closed under scalar multiplication but not under vector addition.<br>
Hint: Starting with $u$ and $v$, add and subtract for (a). Try $cu$ and $cv$ for (b).`,
R`(a) The set of all $(u, v)$, where $u$ and $v$ are ratios $p/q$ of integers. &nbsp; (b) The set of all $(u, v)$, where $u = 0$ or $v = 0$.`, 436);
X('2.1', 2, 'Which subsets of R³ are subspaces?', R`Which of the following subsets of $\mathbf R^3$ are actually subspaces?<br>
(a) The plane of vectors $(b_1, b_2, b_3)$ with first component $b_1 = 0$.<br>
(b) The plane of vectors $b$ with $b_1 = 1$.<br>
(c) The vectors $b$ with $b_2b_3 = 0$ (this is the union of two subspaces, the plane $b_2 = 0$ and the plane $b_3 = 0$).<br>
(d) All combinations of two given vectors $(1, 1, 0)$ and $(2, 0, 1)$.<br>
(e) The plane of vectors $(b_1, b_2, b_3)$ that satisfy $b_3 - b_2 + 3b_1 = 0$.`);
X('2.1', 3, 'Column space and nullspace', R`Describe the column space and the nullspace of the matrices
$$A = \begin{bmatrix} 1 & -1\\ 0 & 0 \end{bmatrix}\quad\text{and}\quad B = \begin{bmatrix} 0 & 0 & 3\\ 1 & 2 & 3 \end{bmatrix}\quad\text{and}\quad C = \begin{bmatrix} 0 & 0 & 0\\ 0 & 0 & 0 \end{bmatrix}.$$`,
R`$\boldsymbol C(A)$ is the $x$-axis; $\boldsymbol N(A)$ is the line through $(1, 1)$; $\boldsymbol C(B)$ is $\mathbf R^2$; $\boldsymbol N(B)$ is the line through $(-2, 1, 0)$; $\boldsymbol C(C)$ is the point $(0, 0)$ in $\mathbf R^2$; the nullspace $\boldsymbol N(C)$ is $\mathbf R^3$.`, 436);
X('2.1', 5, 'The eight rules of a vector space', R`Addition and scalar multiplication are required to satisfy these eight rules:<br>
1. $x + y = y + x$. &nbsp; 2. $x + (y + z) = (x + y) + z$.<br>
3. There is a unique "zero vector" such that $x + 0 = x$ for all $x$.<br>
4. For each $x$ there is a unique vector $-x$ such that $x + (-x) = 0$.<br>
5. $1x = x$. &nbsp; 6. $(c_1c_2)x = c_1(c_2x)$. &nbsp; 7. $c(x + y) = cx + cy$. &nbsp; 8. $(c_1 + c_2)x = c_1x + c_2x$.<br>
(a) Suppose addition in $\mathbf R^2$ adds an extra 1 to each component, so that $(3, 1) + (5, 0)$ equals $(9, 2)$ instead of $(8, 1)$. With scalar multiplication unchanged, which rules are broken?<br>
(b) Show that the set of all positive real numbers, with $x + y$ and $cx$ redefined to equal the usual $xy$ and $x^c$, is a vector space. What is the "zero vector"?<br>
(c) Suppose $(x_1, x_2) + (y_1, y_2)$ is defined to be $(x_1 + y_2, x_2 + y_1)$. With the usual $cx = (cx_1, cx_2)$, which of the eight conditions are not satisfied?`,
R`Broken rules: (a) 7, 8 &nbsp; (b) 1 &nbsp; (c) 1, 2, 8.`, 437);
X('2.1', 6, 'A plane not through the origin', R`Let $\mathbf P$ be the plane in 3-space with equation $x + 2y + z = 6$. What is the equation of the plane $\mathbf P_0$ through the origin parallel to $\mathbf P$? Are $\mathbf P$ and $\mathbf P_0$ subspaces of $\mathbf R^3$?`);
X('2.1', 7, 'Subspaces of R∞', R`Which of the following are subspaces of $\mathbf R^\infty$?<br>
(a) All sequences like $(1, 0, 1, 0, \dots)$ that include infinitely many zeros.<br>
(b) All sequences $(x_1, x_2, \dots)$ with $x_j = 0$ from some point onward.<br>
(c) All decreasing sequences: $x_{j+1} \le x_j$ for each $j$.<br>
(d) All convergent sequences: the $x_j$ have a limit as $j \to \infty$.<br>
(e) All arithmetic progressions: $x_{j+1} - x_j$ is the same for all $j$.<br>
(f) All geometric progressions $(x_1, kx_1, k^2x_1, \dots)$ allowing all $k$ and $x_1$.`,
R`(b), (d), (e) are subspaces. Can't multiply by $-1$ in (a) and (c). Can't add in (f).`, 437);
X('2.1', 8, 'Describing the solutions of Ax = 0', R`Which of the following descriptions are correct? The solutions $x$ of
$$Ax = \begin{bmatrix} 1 & 1 & 1\\ 1 & 0 & 2 \end{bmatrix}\begin{bmatrix} x_1\\ x_2\\ x_3 \end{bmatrix} = \begin{bmatrix} 0\\ 0 \end{bmatrix}$$
form (a) a plane. (b) a line. (c) a point. (d) a subspace. (e) the nullspace of $A$. (f) the column space of $A$.`);
X('2.1', 13, 'Composition as "addition" of functions', R`If the sum of the "vectors" $f(x)$ and $g(x)$ in $\mathbf F$ is defined to be $f(g(x))$, then the "zero vector" is $g(x) = x$. Keep the usual scalar multiplication $cf(x)$, and find two rules that are broken.`,
R`If $(f + g)(x)$ is the usual $f(g(x))$, then $(g + f)x$ is $g(f(x))$, which is different. In rule 2 both sides are $f(g(h(x)))$. Rule 4 is broken because there might be no inverse function $f^{-1}(x)$ such that $f(f^{-1}(x)) = x$. If the inverse function exists, it will be the vector $-f$.`, 437);
X('2.1', 14, 'Smallest subspace of 2 by 2 matrices', R`Describe the smallest subspace of the 2 by 2 matrix space $\mathbf M$ that contains<br>
(a) $\begin{bmatrix} 1 & 0\\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$. &nbsp; (b) $\begin{bmatrix} 1 & 0\\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 1 & 0\\ 0 & 1 \end{bmatrix}$.<br>
(c) $\begin{bmatrix} 1 & 1\\ 0 & 0 \end{bmatrix}$. &nbsp; (d) $\begin{bmatrix} 1 & 1\\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 1 & 0\\ 0 & 1 \end{bmatrix}$, $\begin{bmatrix} 0 & 1\\ 0 & 1 \end{bmatrix}$.`);
X('2.1', 15, 'A plane that is not a subspace', R`Let $\mathbf P$ be the plane in $\mathbf R^3$ with equation $x + y - 2z = 4$. The origin $(0, 0, 0)$ is not in $\mathbf P$! Find two vectors in $\mathbf P$ and check that their sum is not in $\mathbf P$.`,
R`The sum of $(4, 0, 0)$ and $(0, 4, 0)$ is not on the plane; it has $x + y - 2z = 8$.`, 437);
X('2.1', 16, 'The parallel plane through the origin', R`$\mathbf P_0$ is the plane through $(0, 0, 0)$ parallel to the plane $\mathbf P$ in Problem 15. What is the equation for $\mathbf P_0$? Find two vectors in $\mathbf P_0$ and check that their sum is in $\mathbf P_0$.`);
X('2.1', 17, 'Types of subspaces', R`The four types of subspaces of $\mathbf R^3$ are planes, lines, $\mathbf R^3$ itself, or $\mathbf Z$ containing only $(0, 0, 0)$.<br>
(a) Describe the three types of subspaces of $\mathbf R^2$.<br>
(b) Describe the five types of subspaces of $\mathbf R^4$.`,
R`(a) The subspaces of $\mathbf R^2$ are $\mathbf R^2$ itself, lines through $(0, 0)$, and the point $(0, 0)$. &nbsp; (b) The subspaces of $\mathbf R^4$ are $\mathbf R^4$ itself, three-dimensional planes $n \cdot v = 0$, two-dimensional subspaces ($n_1 \cdot v = 0$ and $n_2 \cdot v = 0$), one-dimensional lines through $(0, 0, 0, 0)$, and $(0, 0, 0, 0)$ alone.`, 437);
X('2.1', 18, 'Intersections of subspaces', R`(a) The intersection of two planes through $(0, 0, 0)$ is probably a $\underline{\quad}$ but it could be a $\underline{\quad}$. It can't be the zero vector $\mathbf Z$!<br>
(b) The intersection of a plane through $(0, 0, 0)$ with a line through $(0, 0, 0)$ is probably a $\underline{\quad}$ but it could be a $\underline{\quad}$.<br>
(c) If $\mathbf S$ and $\mathbf T$ are subspaces of $\mathbf R^5$, their intersection $\mathbf S \cap \mathbf T$ (vectors in both subspaces) is a subspace of $\mathbf R^5$. Check the requirements on $x + y$ and $cx$.`);
X('2.1', 19, 'Smallest space containing P and L', R`Suppose $\mathbf P$ is a plane through $(0, 0, 0)$ and $\mathbf L$ is a line through $(0, 0, 0)$. The smallest vector space containing both $\mathbf P$ and $\mathbf L$ is either $\underline{\quad}$ or $\underline{\quad}$.`,
R`The smallest subspace containing $\mathbf P$ and $\mathbf L$ is either $\mathbf P$ or $\mathbf R^3$.`, 437);
X('2.1', 20, 'True or false: subspaces of matrices', R`True or false for $\mathbf M$ = all 3 by 3 matrices (check addition using an example)?<br>
(a) The skew-symmetric matrices in $\mathbf M$ (with $A^{\mathrm T} = -A$) form a subspace.<br>
(b) The unsymmetric matrices in $\mathbf M$ (with $A^{\mathrm T} \ne A$) form a subspace.<br>
(c) The matrices that have $(1, 1, 1)$ in their nullspace form a subspace.`);
X('2.1', 21, 'Column spaces: lines or planes', R`Describe the column spaces (lines or planes) of these particular matrices:
$$A = \begin{bmatrix} 1 & 2\\ 0 & 0\\ 0 & 0 \end{bmatrix}\quad\text{and}\quad B = \begin{bmatrix} 1 & 0\\ 0 & 2\\ 0 & 0 \end{bmatrix}\quad\text{and}\quad C = \begin{bmatrix} 1 & 0\\ 2 & 0\\ 0 & 0 \end{bmatrix}.$$`,
R`The column space of $A$ is the $x$-axis = all vectors $(x, 0, 0)$. The column space of $B$ is the $x$-$y$ plane = all vectors $(x, y, 0)$. The column space of $C$ is the line of vectors $(x, 2x, 0)$.`, 437);
X('2.1', 22, 'Conditions for solvability', R`For which right-hand sides (find a condition on $b_1, b_2, b_3$) are these systems solvable?
$$\text{(a)}\ \begin{bmatrix} 1 & 4 & 2\\ 2 & 8 & 4\\ -1 & -4 & -2 \end{bmatrix}\begin{bmatrix} x_1\\ x_2\\ x_3 \end{bmatrix} = \begin{bmatrix} b_1\\ b_2\\ b_3 \end{bmatrix}.\qquad \text{(b)}\ \begin{bmatrix} 1 & 4\\ 2 & 9\\ -1 & -4 \end{bmatrix}\begin{bmatrix} x_1\\ x_2 \end{bmatrix} = \begin{bmatrix} b_1\\ b_2\\ b_3 \end{bmatrix}.$$`);
X('2.1', 24, 'Which b give a solution?', R`For which vectors $(b_1, b_2, b_3)$ do these systems have a solution?
$$\begin{bmatrix} 1 & 1 & 1\\ 0 & 1 & 1\\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} x_1\\ x_2\\ x_3 \end{bmatrix} = \begin{bmatrix} b_1\\ b_2\\ b_3 \end{bmatrix}\quad\text{and}\quad \begin{bmatrix} 1 & 1 & 1\\ 0 & 1 & 1\\ 0 & 0 & 0 \end{bmatrix}\begin{bmatrix} x_1\\ x_2\\ x_3 \end{bmatrix} = \begin{bmatrix} b_1\\ b_2\\ b_3 \end{bmatrix}.$$`);
X('2.1', 26, 'Column space of AB', R`The columns of $AB$ are combinations of the columns of $A$. This means: <i>The column space of $AB$ is contained in (possibly equal to) the column space of $A$.</i> Give an example where the column spaces of $A$ and $AB$ are not equal.`);
X('2.1', 28, 'True or false: column spaces', R`True or false (with a counterexample if false)?<br>
(a) The vectors $b$ that are not in the column space $\boldsymbol C(A)$ form a subspace.<br>
(b) If $\boldsymbol C(A)$ contains only the zero vector, then $A$ is the zero matrix.<br>
(c) The column space of $2A$ equals the column space of $A$.<br>
(d) The column space of $A - I$ equals the column space of $A$.`);
X('2.1', 29, 'Constructing column spaces', R`Construct a 3 by 3 matrix whose column space contains $(1, 1, 0)$ and $(1, 0, 1)$ but not $(1, 1, 1)$. Construct a 3 by 3 matrix whose column space is only a line.`,
R`$A = \begin{bmatrix} 1 & 1 & 0\\ 1 & 0 & 0\\ 0 & 1 & 0 \end{bmatrix}$ or $\begin{bmatrix} 1 & 1 & 2\\ 1 & 0 & 1\\ 0 & 1 & 1 \end{bmatrix}$; $\ A = \begin{bmatrix} 1 & 2 & 0\\ 2 & 4 & 0\\ 3 & 6 & 0 \end{bmatrix}$ (columns on 1 line).`, 437);
X('2.1', 30, 'Solvable for every b', R`If the 9 by 12 system $Ax = b$ is solvable for every $b$, then $\boldsymbol C(A) = \underline{\qquad}$.`);
X('2.1', 31, 'R² is not a subspace of R³', R`Why isn't $\mathbf R^2$ a subspace of $\mathbf R^3$?`,
R`$\mathbf R^2$ contains vectors with <i>two</i> components; they don't belong to $\mathbf R^3$.`, 437);

/* ---------- Problem Set 2.2 (book p. 95) ---------- */
X('2.2', 3, 'Echelon form and special solutions', R`Find the echelon form $U$, the free variables, and the special solutions:
$$A = \begin{bmatrix} 0 & 1 & 0 & 3\\ 0 & 2 & 0 & 6 \end{bmatrix},\qquad b = \begin{bmatrix} b_1\\ b_2 \end{bmatrix}.$$
$Ax = b$ is consistent (has a solution) when $b$ satisfies $b_2 = \underline{\quad}$. Find the complete solution in the same form as equation (4).`,
R`Echelon form $U = \begin{bmatrix} 0 & 1 & 0 & 3\\ 0 & 0 & 0 & 0 \end{bmatrix}$; free variables $x_1, x_3, x_4$; special solutions $(1, 0, 0, 0)$, $(0, 0, 1, 0)$, and $(0, -3, 0, 1)$. Consistent when $b_2 = 2b_1$. Complete solution $(0, b_1, 0, 0)$ plus any combination of special solutions.`, 437);
X('2.2', 4, 'Complete solution of Mx = b', R`Carry out the same steps as in the previous problem to find the complete solution of $Mx = b$:
$$M = \begin{bmatrix} 0 & 0\\ 1 & 2\\ 0 & 0\\ 3 & 6 \end{bmatrix},\qquad b = \begin{bmatrix} b_1\\ b_2\\ b_3\\ b_4 \end{bmatrix}.$$`);
X('2.2', 5, 'x = x_p + x_n', R`Write the complete solutions $x = x_p + x_n$ to these systems, as in equation (4):
$$\begin{bmatrix} 1 & 2 & 2\\ 2 & 4 & 5 \end{bmatrix}\begin{bmatrix} u\\ v\\ w \end{bmatrix} = \begin{bmatrix} 1\\ 4 \end{bmatrix}\qquad \begin{bmatrix} 1 & 2 & 2\\ 2 & 4 & 4 \end{bmatrix}\begin{bmatrix} u\\ v\\ w \end{bmatrix} = \begin{bmatrix} 1\\ 4 \end{bmatrix}.$$`,
R`$\begin{bmatrix} u\\ v\\ w \end{bmatrix} = \begin{bmatrix} -2v - 3\\ v\\ 2 \end{bmatrix} = v\begin{bmatrix} -2\\ 1\\ 0 \end{bmatrix} + \begin{bmatrix} -3\\ 0\\ 2 \end{bmatrix}$; no solution! (second system)`, 438);
X('2.2', 7, 'Choosing c to make Ax = b solvable', R`Find the value of $c$ that makes it possible to solve $Ax = b$, and solve it:
$$\begin{aligned} u + v + 2w &= 2\\ 2u + 3v - w &= 5\\ 3u + 4v + w &= c. \end{aligned}$$`,
R`$c = 7$ allows $u = 1$, $v = 1$, $w = 0$. The column space is a plane.`, 438);
X('2.2', 8, 'Conditions on b and the nullspace', R`Under what conditions on $b_1$ and $b_2$ (if any) does $Ax = b$ have a solution?
$$A = \begin{bmatrix} 1 & 2 & 0 & 3\\ 2 & 4 & 0 & 7 \end{bmatrix},\qquad b = \begin{bmatrix} b_1\\ b_2 \end{bmatrix}.$$
Find two vectors in the nullspace of $A$, and the complete solution to $Ax = b$.`);
X('2.2', 9, 'Special solutions and R', R`(a) Find the special solutions to $Ux = 0$. Reduce $U$ to $R$ and repeat:
$$Ux = \begin{bmatrix} 1 & 2 & 3 & 4\\ 0 & 0 & 1 & 2\\ 0 & 0 & 0 & 0 \end{bmatrix}\begin{bmatrix} x_1\\ x_2\\ x_3\\ x_4 \end{bmatrix} = \begin{bmatrix} 0\\ 0\\ 0 \end{bmatrix}.$$
(b) If the right-hand side is changed from $(0, 0, 0)$ to $(a, b, 0)$, what are all solutions?`,
R`(a) $x = x_2\begin{bmatrix} -2\\ 1\\ 0\\ 0 \end{bmatrix} + x_4\begin{bmatrix} 2\\ 0\\ -2\\ 1 \end{bmatrix}$, for any $x_2, x_4$. Row-reduced $R = \begin{bmatrix} 1 & 2 & 0 & -2\\ 0 & 0 & 1 & 2\\ 0 & 0 & 0 & 0 \end{bmatrix}$.<br>
(b) Complete solution $x = \begin{bmatrix} a - 3b\\ 0\\ b\\ 0 \end{bmatrix} + x_2\begin{bmatrix} -2\\ 1\\ 0\\ 0 \end{bmatrix} + x_4\begin{bmatrix} 2\\ 0\\ -2\\ 1 \end{bmatrix}$, for any $x_2, x_4$.`, 438);
X('2.2', 10, 'A system with a given complete solution', R`Find a 2 by 3 system $Ax = b$ whose complete solution is
$$x = \begin{bmatrix} 1\\ 2\\ 0 \end{bmatrix} + w\begin{bmatrix} 1\\ 3\\ 1 \end{bmatrix}.$$
Find a 3 by 3 system with these solutions exactly when $b_1 + b_2 = b_3$.`);
X('2.2', 12, 'Correct definitions of rank', R`Which of these rules give a correct definition of the rank of $A$?<br>
(a) The number of nonzero rows in $R$.<br>
(b) The number of columns minus the total number of rows.<br>
(c) The number of columns minus the number of free columns.<br>
(d) The number of 1s in $R$.`);
X('2.2', 13, 'Reduced echelon forms and rank', R`Find the reduced row echelon forms $R$ and the rank of these matrices:<br>
(a) The 3 by 4 matrix of all 1s.<br>
(b) The 4 by 4 matrix with $a_{ij} = (-1)^{ij}$.<br>
(c) The 3 by 4 matrix with $a_{ij} = (-1)^j$.`,
R`$R = \begin{bmatrix} 1 & 1 & 1 & 1\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0 \end{bmatrix}$; $\ R = \begin{bmatrix} 1 & 0 & 1 & 0\\ 0 & 1 & 0 & 1\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0 \end{bmatrix}$; $\ R = \begin{bmatrix} 1 & -1 & 1 & -1\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0 \end{bmatrix}$. &nbsp; (a) $r = 1$. (b) $r = 2$. (c) $r = 1$.`, 438);
X('2.2', 19, 'Special solutions of Rx = 0 and Rᵀy = 0', R`What are the special solutions to $Rx = 0$ and $R^{\mathrm T}y = 0$ for these $R$?
$$R = \begin{bmatrix} 1 & 0 & 2 & 3\\ 0 & 1 & 4 & 5\\ 0 & 0 & 0 & 0 \end{bmatrix}\qquad R = \begin{bmatrix} 0 & 1 & 2\\ 0 & 0 & 0\\ 0 & 0 & 0 \end{bmatrix}.$$`,
R`The special solutions are the columns of $N = \begin{bmatrix} -2 & -3\\ -4 & -5\\ 1 & 0\\ 0 & 1 \end{bmatrix}$ and $N = \begin{bmatrix} 1 & 0\\ 0 & -2\\ 0 & 1 \end{bmatrix}$.`, 438);
X('2.2', 33, 'Complete solutions', R`Find the complete solutions of
$$\begin{aligned} x + 3y + 3z &= 1\\ 2x + 6y + 9z &= 5\\ -x - 3y + 3z &= 5 \end{aligned}\qquad\text{and}\qquad \begin{bmatrix} 1 & 3 & 1 & 2\\ 2 & 6 & 4 & 8\\ 0 & 0 & 2 & 4 \end{bmatrix}\begin{bmatrix} x\\ y\\ z\\ t \end{bmatrix} = \begin{bmatrix} 1\\ 3\\ 1 \end{bmatrix}.$$`,
R`$x_{\text{complete}} = \begin{bmatrix} -2\\ 0\\ 1 \end{bmatrix} + x_2\begin{bmatrix} -3\\ 1\\ 0 \end{bmatrix}$; $\ x_{\text{complete}} = \begin{bmatrix} 1/2\\ 0\\ 1/2\\ 0 \end{bmatrix} + x_2\begin{bmatrix} -3\\ 1\\ 0\\ 0 \end{bmatrix} + x_4\begin{bmatrix} 0\\ 0\\ -2\\ 1 \end{bmatrix}$.`, 439);
X('2.2', 34, 'Solvability condition and all solutions', R`Under what condition on $b_1, b_2, b_3$ is the following system solvable? Include $b$ as a fourth column in $[A\ \ b]$. Find all solutions when that condition holds:
$$\begin{aligned} x + 2y - 2z &= b_1\\ 2x + 5y - 4z &= b_2\\ 4x + 9y - 8z &= b_3. \end{aligned}$$`);
X('2.2', 35, 'Conditions on b₁, …, b₄', R`What conditions on $b_1, b_2, b_3, b_4$ make each system solvable? Solve for $x$:
$$\begin{bmatrix} 1 & 2\\ 2 & 4\\ 2 & 5\\ 3 & 9 \end{bmatrix}\begin{bmatrix} x_1\\ x_2 \end{bmatrix} = \begin{bmatrix} b_1\\ b_2\\ b_3\\ b_4 \end{bmatrix}\qquad \begin{bmatrix} 1 & 2 & 3\\ 2 & 4 & 6\\ 2 & 5 & 7\\ 3 & 9 & 12 \end{bmatrix}\begin{bmatrix} x_1\\ x_2\\ x_3 \end{bmatrix} = \begin{bmatrix} b_1\\ b_2\\ b_3\\ b_4 \end{bmatrix}.$$`,
R`(a) Solvable if $b_2 = 2b_1$ and $3b_1 - 3b_3 + b_4 = 0$. Then $x = \begin{bmatrix} 5b_1 - 2b_3\\ b_3 - 2b_1 \end{bmatrix}$ (no free variables). &nbsp; (b) Solvable if $b_2 = 2b_1$ and $3b_1 - 3b_3 + b_4 = 0$. Then $x = \begin{bmatrix} 5b_1 - 2b_3\\ b_3 - 2b_1\\ 0 \end{bmatrix} + x_3\begin{bmatrix} -1\\ -1\\ 1 \end{bmatrix}$.`, 439);
X('2.2', 38, 'Two solutions of Ax = b', R`(a) If $Ax = b$ has two solutions $x_1$ and $x_2$, find two solutions to $Ax = 0$.<br>
(b) Then find another solution to $Ax = b$.`);
X('2.2', 39, 'Why these statements are false', R`Explain why all these statements are false:<br>
(a) The complete solution is any linear combination of $x_p$ and $x_n$.<br>
(b) A system $Ax = b$ has at most one particular solution.<br>
(c) The solution $x_p$ with all free variables zero is the shortest solution (minimum length $\|x\|$). (Find a 2 by 2 counterexample.)<br>
(d) If $A$ is invertible there is no solution $x_n$ in the nullspace.`,
R`(a) The particular solution $x_p$ is always multiplied by 1. &nbsp; (b) Any solution can be $x_p$. &nbsp; (c) $\begin{bmatrix} 3 & 3\\ 3 & 3 \end{bmatrix}\begin{bmatrix} x\\ y \end{bmatrix} = \begin{bmatrix} 6\\ 6 \end{bmatrix}$. Then $\begin{bmatrix} 1\\ 1 \end{bmatrix}$ is shorter (length $\sqrt2$) than $\begin{bmatrix} 2\\ 0 \end{bmatrix}$. &nbsp; (d) The "homogeneous" solution in the nullspace is $x_n = 0$ when $A$ is invertible.`, 439);
X('2.2', 49, 'Only one solution or impossible', R`Find $A$ and $B$ with the given property or explain why you can't.<br>
(a) The only solution to $Ax = \begin{bmatrix} 1\\ 2\\ 3 \end{bmatrix}$ is $x = \begin{bmatrix} 0\\ 1 \end{bmatrix}$.<br>
(b) The only solution to $Bx = \begin{bmatrix} 0\\ 1 \end{bmatrix}$ is $x = \begin{bmatrix} 1\\ 2\\ 3 \end{bmatrix}$.`,
R`$A = \begin{bmatrix} 1 & 1\\ 0 & 2\\ 0 & 3 \end{bmatrix}$; $B$ can't exist since two equations in three unknowns can't have one solution.`, 440);
X('2.2', 53, 'True or false: free and pivot variables', R`True or False? (Give reason if true, or counterexample to show it is false.)<br>
(a) A square matrix has no free variables.<br>
(b) An invertible matrix has no free variables.<br>
(c) An $m$ by $n$ matrix has no more than $n$ pivot variables.<br>
(d) An $m$ by $n$ matrix has no more than $m$ pivot variables.`,
R`(a) False. &nbsp; (b) True. &nbsp; (c) True (only $n$ columns). &nbsp; (d) True (only $m$ rows).`, 440);

/* ---------- Problem Set 2.3 (book p. 110) ---------- */
X('2.3', 2, 'Largest number of independent vectors', R`Find the largest possible number of independent vectors among
$$v_1 = \begin{bmatrix} 1\\ -1\\ 0\\ 0 \end{bmatrix}\ v_2 = \begin{bmatrix} 1\\ 0\\ -1\\ 0 \end{bmatrix}\ v_3 = \begin{bmatrix} 1\\ 0\\ 0\\ -1 \end{bmatrix}\ v_4 = \begin{bmatrix} 0\\ 1\\ -1\\ 0 \end{bmatrix}\ v_5 = \begin{bmatrix} 0\\ 1\\ 0\\ -1 \end{bmatrix}\ v_6 = \begin{bmatrix} 0\\ 0\\ 1\\ -1 \end{bmatrix}.$$
This number is the $\underline{\quad}$ of the space spanned by the $v$'s.`);
X('2.3', 5, 'Dependence or independence', R`Decide the dependence or independence of<br>
(a) the vectors $(1, 3, 2)$, $(2, 1, 3)$, and $(3, 2, 1)$.<br>
(b) the vectors $(1, -3, 2)$, $(2, 1, -3)$, and $(-3, 2, 1)$.`,
R`(a) $\begin{bmatrix} 1 & 2 & 3\\ 3 & 1 & 2\\ 2 & 3 & 1 \end{bmatrix} \to \begin{bmatrix} 1 & 2 & 3\\ 0 & -5 & -7\\ 0 & -1 & -5 \end{bmatrix} \to \begin{bmatrix} 1 & 2 & 3\\ 0 & -5 & -7\\ 0 & 0 & -18/5 \end{bmatrix}$: invertible ⇒ independent columns (could have used rows).<br>
(b) $\begin{bmatrix} 1 & 2 & -3\\ -3 & 1 & 2\\ 2 & -3 & 1 \end{bmatrix} \to \begin{bmatrix} 1 & 2 & -3\\ 0 & 7 & -7\\ 0 & 0 & 0 \end{bmatrix}$; $\ A\begin{bmatrix} 1\\ 1\\ 1 \end{bmatrix} = \begin{bmatrix} 0\\ 0\\ 0 \end{bmatrix}$, columns add to 0 (could use rows).`, 441);
X('2.3', 7, 'Differences are dependent', R`If $w_1, w_2, w_3$ are independent vectors, show that the differences $v_1 = w_2 - w_3$, $v_2 = w_1 - w_3$, and $v_3 = w_1 - w_2$ are dependent. Find a combination of the $v$'s that gives zero.`,
R`The sum $v_1 - v_2 + v_3 = 0$ because $(w_2 - w_3) - (w_1 - w_3) + (w_1 - w_2) = 0$.`, 441);
X('2.3', 8, 'Sums are independent', R`If $w_1, w_2, w_3$ are independent vectors, show that the sums $v_1 = w_2 + w_3$, $v_2 = w_1 + w_3$, and $v_3 = w_1 + w_2$ are independent. (Write $c_1v_1 + c_2v_2 + c_3v_3 = 0$ in terms of the $w$'s. Find and solve equations for the $c$'s.)`);
X('2.3', 9, 'Four vectors in R³', R`Suppose $v_1, v_2, v_3, v_4$ are vectors in $\mathbf R^3$.<br>
(a) These four vectors are dependent because $\underline{\quad}$.<br>
(b) The two vectors $v_1$ and $v_2$ will be dependent if $\underline{\quad}$.<br>
(c) The vectors $v_1$ and $(0, 0, 0)$ are dependent because $\underline{\quad}$.`,
R`(a) The four vectors are the columns of a 3 by 4 matrix $A$ with at least one free variable, so $Ax = 0$. &nbsp; (b) Dependent if $[v_1\ \ v_2]$ has rank 0 or 1. &nbsp; (c) $0v_1 + c(0, 0, 0) = 0$ has a nonzero solution (take any $c \ne 0$).`, 441);
X('2.3', 10, 'Independent vectors on a plane in R⁴', R`Find two independent vectors on the plane $x + 2y - 3z - t = 0$ in $\mathbf R^4$. Then find three independent vectors. Why not four? This plane is the nullspace of what matrix?`);
X('2.3', 11, 'Line, plane or R³?', R`Describe the subspace of $\mathbf R^3$ (is it a line or a plane or $\mathbf R^3$?) spanned by<br>
(a) the two vectors $(1, 1, -1)$ and $(-1, -1, 1)$.<br>
(b) the three vectors $(0, 1, 1)$ and $(1, 1, 0)$ and $(0, 0, 0)$.<br>
(c) the columns of a 3 by 5 echelon matrix with 2 pivots.<br>
(d) all vectors with positive components.`,
R`(a) Line in $\mathbf R^3$. &nbsp; (b) Plane in $\mathbf R^3$. &nbsp; (c) Plane in $\mathbf R^3$. &nbsp; (d) All of $\mathbf R^3$.`, 441);
X('2.3', 16, 'Independence and spanning R⁴', R`Decide whether or not the following vectors are linearly independent, by solving $c_1v_1 + c_2v_2 + c_3v_3 + c_4v_4 = 0$:
$$v_1 = \begin{bmatrix} 1\\ 1\\ 0\\ 0 \end{bmatrix},\quad v_2 = \begin{bmatrix} 1\\ 0\\ 1\\ 0 \end{bmatrix},\quad v_3 = \begin{bmatrix} 0\\ 0\\ 1\\ 1 \end{bmatrix},\quad v_4 = \begin{bmatrix} 0\\ 1\\ 0\\ 1 \end{bmatrix}.$$
Decide also if they span $\mathbf R^4$, by trying to solve $c_1v_1 + \dots + c_4v_4 = (0, 0, 0, 1)$.`);
X('2.3', 18, 'Is b in the span?', R`To decide whether $b$ is in the subspace spanned by $w_1, \dots, w_n$, let the vectors $w$ be the columns of $A$ and try to solve $Ax = b$. What is the result for<br>
(a) $w_1 = (1, 1, 0)$, $w_2 = (2, 2, 1)$, $w_3 = (0, 0, 2)$, $b = (3, 4, 5)$?<br>
(b) $w_1 = (1, 2, 0)$, $w_2 = (2, 5, 0)$, $w_3 = (0, 0, 2)$, $w_4 = (0, 0, 0)$, and any $b$?`);
X('2.3', 20, 'Bases for subspaces of R⁴', R`Find a basis for each of these subspaces of $\mathbf R^4$:<br>
(a) All vectors whose components are equal.<br>
(b) All vectors whose components add to zero.<br>
(c) All vectors that are perpendicular to $(1, 1, 0, 0)$ and $(1, 0, 1, 1)$.<br>
(d) The column space (in $\mathbf R^2$) and nullspace (in $\mathbf R^5$) of $U = \begin{bmatrix} 1 & 0 & 1 & 0 & 1\\ 0 & 1 & 0 & 1 & 0 \end{bmatrix}$.`);
X('2.3', 24, 'Basis for a plane and its normal', R`Find a basis for the plane $x - 2y + 3z = 0$ in $\mathbf R^3$. Then find a basis for the intersection of that plane with the $xy$-plane. Then find a basis for all vectors perpendicular to the plane.`);
X('2.3', 32, 'Dimensions of vector spaces', R`Find the dimensions of these vector spaces:<br>
(a) The space of all vectors in $\mathbf R^4$ whose components add to zero.<br>
(b) The nullspace of the 4 by 4 identity matrix.<br>
(c) The space of all 4 by 4 matrices.`);
X('2.3', 37, 'Bases for spaces of 3 by 3 matrices', R`Find a basis for each of these subspaces of 3 by 3 matrices:<br>
(a) All diagonal matrices.<br>
(b) All symmetric matrices ($A^{\mathrm T} = A$).<br>
(c) All skew-symmetric matrices ($A^{\mathrm T} = -A$).`,
R`(a) $\begin{bmatrix} 1 & 0 & 0\\ 0 & 0 & 0\\ 0 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 0\\ 0 & 0 & 0\\ 0 & 0 & 1 \end{bmatrix}$. &nbsp; (b) Add $\begin{bmatrix} 0 & 1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 1\\ 0 & 0 & 0\\ 1 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 0\\ 0 & 0 & 1\\ 0 & 1 & 0 \end{bmatrix}$.<br>
(c) $\begin{bmatrix} 0 & 1 & 0\\ -1 & 0 & 0\\ 0 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 1\\ 0 & 0 & 0\\ -1 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 0\\ 0 & 0 & 1\\ 0 & -1 & 0 \end{bmatrix}$ are a basis for all $A = -A^{\mathrm T}$.`, 442);

/* ---------- Problem Set 2.4 (book p. 124) ---------- */
X('2.4', 3, 'The four subspaces of A and U', R`Find the dimension and a basis for the four fundamental subspaces for
$$A = \begin{bmatrix} 1 & 2 & 0 & 1\\ 0 & 1 & 1 & 0\\ 1 & 2 & 0 & 1 \end{bmatrix}\quad\text{and}\quad U = \begin{bmatrix} 1 & 2 & 0 & 1\\ 0 & 1 & 1 & 0\\ 0 & 0 & 0 & 0 \end{bmatrix}.$$`,
R`$\boldsymbol C(A)$: $r = 2$, $(1, 0, 1)$ $(0, 1, 0)$; &nbsp; $\boldsymbol N(A)$: $n - r = 2$, $(2, -1, 1, 0)$, $(-1, 0, 0, 1)$;<br>
$\boldsymbol C(A^{\mathrm T})$: $r = 2$, $(1, 2, 0, 1)$, $(0, 1, 1, 0)$; &nbsp; $\boldsymbol N(A^{\mathrm T})$: $m - r = 1$, $(-1, 0, 1)$;<br>
$\boldsymbol C(U)$: $(1, 0, 0)$, $(0, 1, 0)$; &nbsp; $\boldsymbol N(U)$: $(2, -1, 1, 0)$, $(-1, 0, 0, 0)$;<br>
$\boldsymbol C(U^{\mathrm T})$: $(1, 2, 0, 1)$, $(0, 1, 1, 0)$; &nbsp; $\boldsymbol N(A^{\mathrm T})$: $(0, 0, 1)$.<br>
<small>(As printed in the key: the last item means $\boldsymbol N(U^{\mathrm T})$, and the second $\boldsymbol N(U)$ vector is printed as $(-1, 0, 0, 0)$.)</small>`, 442);
X('2.4', 5, 'AB = 0', R`If the product $AB$ is the zero matrix, $AB = 0$, show that the column space of $B$ is contained in the nullspace of $A$. (Also the row space of $A$ is in the left nullspace of $B$, since each row of $A$ multiplies $B$ to give a zero row.)`,
R`$A$ times every column of $B$ is zero, so $\boldsymbol C(B)$ is contained in the nullspace $\boldsymbol N(A)$.`, 442);
X('2.4', 8, 'Only solution x = 0', R`Suppose the only solution to $Ax = 0$ ($m$ equations in $n$ unknowns) is $x = 0$. What is the rank and why? The columns of $A$ are linearly $\underline{\quad}$.`);
X('2.4', 12, 'Rank one: A = uvᵀ', R`Find the rank of $A$ and write the matrix as $A = uv^{\mathrm T}$:
$$A = \begin{bmatrix} 1 & 0 & 0 & 3\\ 0 & 0 & 0 & 0\\ 2 & 0 & 0 & 6 \end{bmatrix}\quad\text{and}\quad A = \begin{bmatrix} 2 & -2\\ 6 & -6 \end{bmatrix}.$$`);
X('2.4', 15, 'Independent columns', R`If the columns of $A$ are linearly independent ($A$ is $m$ by $n$), then the rank is $\underline{\quad}$, the nullspace is $\underline{\quad}$, the row space is $\underline{\quad}$, and there exists a $\underline{\quad}$-inverse.`,
R`With independent columns: rank $n$; nullspace = $\{0\}$; row space is $\mathbf R^n$; <i>left</i> inverse.`, 442);
X('2.4', 17, 'Row space and nullspace equal to V', R`Find a matrix $A$ that has $\mathbf V$ as its row space, and a matrix $B$ that has $\mathbf V$ as its nullspace, if $\mathbf V$ is the subspace spanned by
$$\begin{bmatrix} 1\\ 1\\ 0 \end{bmatrix},\quad \begin{bmatrix} 1\\ 2\\ 0 \end{bmatrix},\quad \begin{bmatrix} 1\\ 5\\ 0 \end{bmatrix}.$$`,
R`$A = [1\ \ 1\ \ 0]$; $\ B = [0\ \ 0\ \ 1]$.`, 442);
X('2.4', 20, 'Dimensions of the four subspaces', R`(a) If a 7 by 9 matrix has rank 5, what are the dimensions of the four subspaces? What is the sum of all four dimensions?<br>
(b) If a 3 by 4 matrix has rank 3, what are its column space and left nullspace?`);
X('2.4', 22, 'Four subspaces without elimination', R`Without elimination, find dimensions and bases for the four subspaces for
$$A = \begin{bmatrix} 0 & 3 & 3 & 3\\ 0 & 0 & 0 & 0\\ 0 & 1 & 0 & 1 \end{bmatrix}\quad\text{and}\quad B = \begin{bmatrix} 1 & 1\\ 4 & 4\\ 5 & 5 \end{bmatrix}.$$`);
X('2.4', 24, 'Subspaces of block matrices', R`What are the dimensions of the four subspaces for $A$, $B$, and $C$, if $I$ is the 3 by 3 identity matrix and $0$ is the 3 by 2 zero matrix?
$$A = \begin{bmatrix} I & 0 \end{bmatrix}\quad\text{and}\quad B = \begin{bmatrix} I & I\\ 0^{\mathrm T} & 0^{\mathrm T} \end{bmatrix}\quad\text{and}\quad C = \begin{bmatrix} 0 \end{bmatrix}.$$`);
X('2.4', 32, 'Subspaces of A and I + A', R`Describe the four subspaces of $\mathbf R^3$ associated with
$$A = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 0 & 0 & 0 \end{bmatrix}\quad\text{and}\quad I + A = \begin{bmatrix} 1 & 1 & 0\\ 0 & 1 & 1\\ 0 & 0 & 1 \end{bmatrix}.$$`);
X('2.4', 37, 'True or false: A and Aᵀ', R`True or false (with a reason or a counterexample)?<br>
(a) $A$ and $A^{\mathrm T}$ have the same number of pivots.<br>
(b) $A$ and $A^{\mathrm T}$ have the same left nullspace.<br>
(c) If the row space equals the column space then $A^{\mathrm T} = A$.<br>
(d) If $A^{\mathrm T} = -A$ then the row space of $A$ equals the column space.`,
R`(a) True (same rank). &nbsp; (b) False ($A = [1\ \ 0]$). &nbsp; (c) False ($A$ can be invertible and also unsymmetric). &nbsp; (d) True.`, 443);

/* ---------- Problem Set 2.6 (book p. 149) ---------- */
X('2.6', 6, '3 by 3 transformation matrices', R`What 3 by 3 matrices represent the transformations that<br>
(a) project every vector onto the $x$-$y$ plane?<br>
(b) reflect every vector through the $x$-$y$ plane?<br>
(c) rotate the $x$-$y$ plane through 90°, leaving the $z$-axis alone?<br>
(d) rotate the $x$-$y$ plane, then $x$-$z$, then $y$-$z$, through 90°?<br>
(e) carry out the same three rotations, but each one through 180°?`);
X('2.6', 14, 'T² is linear', R`Prove that $T^2$ is a linear transformation if $T$ is linear (from $\mathbf R^3$ to $\mathbf R^3$).`);
X('2.6', 16, 'Cyclic permutation matrix', R`Find the 4 by 4 cyclic permutation matrix: $(x_1, x_2, x_3, x_4)$ is transformed to $Ax = (x_2, x_3, x_4, x_1)$. What is the effect of $A^2$? Show that $A^3 = A^{-1}$.`);
X('2.6', 17, 'Right shift and left shift', R`Find the 4 by 3 matrix $A$ that represents a right shift: $(x_1, x_2, x_3)$ is transformed to $(0, x_1, x_2, x_3)$. Find also the left shift matrix $B$ from $\mathbf R^4$ back to $\mathbf R^3$, transforming $(x_1, x_2, x_3, x_4)$ to $(x_2, x_3, x_4)$. What are the products $AB$ and $BA$?`,
R`$A = \begin{bmatrix} 0 & 0 & 0\\ 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{bmatrix}$; $\ B = \begin{bmatrix} 0 & 1 & 0 & 0\\ 0 & 0 & 1 & 0\\ 0 & 0 & 0 & 1 \end{bmatrix}$; $\ AB = \begin{bmatrix} 0 & 0 & 0 & 0\\ 0 & 1 & 0 & 0\\ 0 & 0 & 1 & 0\\ 0 & 0 & 0 & 1 \end{bmatrix}$; $\ BA = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{bmatrix}$.`, 445);
X('2.6', 18, 'Polynomials with zero integral', R`In the vector space $\mathbf P_3$ of all $p(x) = a_0 + a_1x + a_2x^2 + a_3x^3$, let $\mathbf S$ be the subset of polynomials with $\int_0^1 p(x)\,dx = 0$. Verify that $\mathbf S$ is a subspace and find a basis.`);
X('2.6', 22, 'Which transformation is not linear?', R`Which of these transformations is not linear? The input is $v = (v_1, v_2)$.<br>
(a) $T(v) = (v_2, v_1)$. &nbsp; (b) $T(v) = (v_1, v_1)$. &nbsp; (c) $T(v) = (0, v_1)$. &nbsp; (d) $T(v) = (0, 1)$.`);
X('2.6', 25, 'Additivity and homogeneity', R`Which of these transformations satisfy $T(v + w) = T(v) + T(w)$, and which satisfy $T(cv) = cT(v)$?<br>
(a) $T(v) = v/\|v\|$. &nbsp; (b) $T(v) = v_1 + v_2 + v_3$.<br>
(c) $T(v) = (v_1, 2v_2, 3v_3)$. &nbsp; (d) $T(v)$ = largest component of $v$.`,
R`(b) and (c) are linear, (a) fails $T(2v) = 2T(v)$, (d) fails $T(v + w) = T(v) + T(w)$.`, 445);
X('2.6', 28, 'Range and kernel', R`Find the range and kernel (those are new words for the column space and nullspace) of $T$.<br>
(a) $T(v_1, v_2) = (v_2, v_1)$. &nbsp; (b) $T(v_1, v_2, v_3) = (v_1, v_2)$.<br>
(c) $T(v_1, v_2) = (0, 0)$. &nbsp; (d) $T(v_1, v_2) = (v_1, v_1)$.`);
X('2.6', 29, 'Why these are not invertible', R`A linear transformation from $\mathbf V$ to $\mathbf W$ has an inverse from $\mathbf W$ to $\mathbf V$ when the range is all of $\mathbf W$ and the kernel contains only $v = 0$. Why are these transformations not invertible?<br>
(a) $T(v_1, v_2) = (v_2, v_2)$, $\ \mathbf W = \mathbf R^2$.<br>
(b) $T(v_1, v_2) = (v_1, v_2, v_1 + v_2)$, $\ \mathbf W = \mathbf R^3$.<br>
(c) $T(v_1, v_2) = v_1$, $\ \mathbf W = \mathbf R^1$.`,
R`(a) $T(1, 0) = 0$. &nbsp; (b) $(0, 0, 1)$ is not in the range. &nbsp; (c) $T(0, 1) = 0$.`, 445);
X('2.6', 30, 'T from two values', R`Suppose a linear $T$ transforms $(1, 1)$ to $(2, 2)$ and $(2, 0)$ to $(0, 0)$. Find $T(v)$ when<br>
(a) $v = (2, 2)$. &nbsp; (b) $v = (3, 1)$. &nbsp; (c) $v = (-1, 1)$. &nbsp; (d) $v = (a, b)$.`);
X('2.6', 31, 'T(M) = AM is linear', R`$M$ is any 2 by 2 matrix and $A = \begin{bmatrix} 1 & 2\\ 3 & 4 \end{bmatrix}$. The linear transformation $T$ is defined by $T(M) = AM$. What rules of matrix multiplication show that $T$ is linear?`,
R`Associative law gives $A(M_1 + M_2) = AM_1 + AM_2$. Distributive law over $c$'s gives $A(cM) = c(AM)$.`, 445);
X('2.6', 34, 'The transpose transformation', R`The transformation $T$ that transposes every matrix is definitely linear. Which of these extra properties are true?<br>
(a) $T^2$ = identity transformation.<br>
(b) The kernel of $T$ is the zero matrix.<br>
(c) Every matrix is in the range of $T$.<br>
(d) $T(M) = -M$ is impossible.`);
X('2.6', 36, 'Change of basis matrices', R`(a) What matrix transforms $(1, 0)$ into $(2, 5)$ and transforms $(0, 1)$ to $(1, 3)$?<br>
(b) What matrix transforms $(2, 5)$ to $(1, 0)$ and $(1, 3)$ to $(0, 1)$?<br>
(c) Why does no matrix transform $(2, 6)$ to $(1, 0)$ and $(1, 3)$ to $(0, 1)$?`);
X('2.6', 44, 'Two reflections: ST', R`Suppose $T$ is reflection across the $x$-axis and $S$ is reflection across the $y$-axis. The domain $\mathbf V$ is the $x$-$y$ plane. If $v = (x, y)$ what is $S(T(v))$? Find a simpler description of the product $ST$.`);
X('2.6', 45, 'ST ≠ TS for reflections', R`Suppose $T$ is reflection across the 45° line, and $S$ is reflection across the $y$-axis. If $v = (2, 1)$ then $T(v) = (1, 2)$. Find $S(T(v))$ and $T(S(v))$. This shows that generally $ST \ne TS$.`,
R`$S(T(v)) = (-1, 2)$ but $S(v) = (-2, 1)$ and $T(S(v)) = (1, -2)$. So $TS \ne ST$.`, 446);
X('2.6', 46, 'Product of two reflections', R`Show that the product $ST$ of two reflections is a rotation. Multiply these reflection matrices to find the rotation angle:
$$\begin{bmatrix} \cos2\theta & \sin2\theta\\ \sin2\theta & -\cos2\theta \end{bmatrix}\begin{bmatrix} \cos2\alpha & \sin2\alpha\\ \sin2\alpha & -\cos2\alpha \end{bmatrix}.$$`);
X('2.6', 47, 'The Hadamard matrix', R`The 4 by 4 Hadamard matrix is entirely $+1$ and $-1$:
$$H = \begin{bmatrix} 1 & 1 & 1 & 1\\ 1 & -1 & 1 & -1\\ 1 & 1 & -1 & -1\\ 1 & -1 & -1 & 1 \end{bmatrix}.$$
Find $H^{-1}$ and write $v = (7, 5, 3, 1)$ as a combination of the columns of $H$.`,
R`The Hadamard matrix $H$ has orthogonal columns of length 2. So the inverse of $H$ is $H^{\mathrm T}/4 = H/4$.`, 446);

/* ---------- Chapter 2 Review Exercises (book p. 154; printed there as 1.1–1.33) ---------- */
X('R', 3, 'True or false: subspaces and bases', R`True or false, with counterexample if false:<br>
(a) If the vectors $x_1, \dots, x_m$ span a subspace $\mathbf S$, then $\dim\mathbf S = m$.<br>
(b) The intersection of two subspaces of a vector space cannot be empty.<br>
(c) If $Ax = Ay$, then $x = y$.<br>
(d) The row space of $A$ has a unique basis that can be computed by reducing $A$ to echelon form.<br>
(e) If a square matrix $A$ has independent columns, so does $A^2$.`);
X('R', 8, 'Constructing matrices with given subspaces', R`(a) Construct a matrix whose nullspace contains the vector $x = (1, 1, 2)$.<br>
(b) Construct a matrix whose left nullspace contains $y = (1, 5)$.<br>
(c) Construct a matrix whose column space is spanned by $(1, 1, 2)$ and whose row space is spanned by $(1, 5)$.<br>
(d) If you are given any three vectors in $\mathbf R^6$ and any three vectors in $\mathbf R^5$, is there a 6 by 5 matrix whose column space is spanned by the first three and whose row space is spanned by the second three?`);
X('R', 11, 'Rank and bases from A = LU', R`(a) Find the rank of $A$, and give a basis for its nullspace.
$$A = LU = \begin{bmatrix} 1 &&&\\ 2 & 1 &&\\ 2 & 1 & 2 &\\ 3 & 2 & 4 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 & 0 & 1 & 2 & 1\\ 0 & 0 & 2 & 2 & 0 & 0\\ 0 & 0 & 0 & 0 & 0 & 1\\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$
(b) The first 3 rows of $U$ are a basis for the row space of $A$: true or false? Columns 1, 3, 6 of $U$ are a basis for the column space of $A$: true or false? The four rows of $A$ are a basis for the row space of $A$: true or false?<br>
(c) Find as many linearly independent vectors $b$ as possible for which $Ax = b$ has a solution.<br>
(d) In elimination on $A$, what multiple of the third row is subtracted to knock out the fourth row?`);
X('R', 22, 'Conditions, nullspace, general solution', R`(a) $Ax = b$ has a solution under what conditions on $b$, for the following $A$ and $b$?
$$A = \begin{bmatrix} 1 & 2 & 0 & 3\\ 0 & 0 & 0 & 0\\ 2 & 4 & 0 & 1 \end{bmatrix}\quad\text{and}\quad b = \begin{bmatrix} b_1\\ b_2\\ b_3 \end{bmatrix}.$$
(b) Find a basis for the nullspace of $A$.<br>
(c) Find the general solution to $Ax = b$, when a solution exists.<br>
(d) Find a basis for the column space of $A$.<br>
(e) What is the rank of $A^{\mathrm T}$?`);
X('R', 25, 'Inverse of a transformation', R`Suppose $T$ is the linear transformation on $\mathbf R^3$ that takes each point $(u, v, w)$ to $(u + v + w,\ u + v,\ u)$. Describe what $T^{-1}$ does to the point $(x, y, z)$.`);
X('R', 31, 'Rank one with A² = 0', R`When does the rank-1 matrix $A = uv^{\mathrm T}$ have $A^2 = 0$?`);
X('R', 32, 'A subspace of R⁶', R`(a) Find a basis for the space of all vectors in $\mathbf R^6$ with $x_1 + x_2 = x_3 + x_4 = x_5 + x_6$.<br>
(b) Find a matrix with that subspace as its nullspace.<br>
(c) Find a matrix with that subspace as its column space.`);
X('R', 33, 'Reading subspaces from PA = LU', R`Suppose the matrices in $PA = LU$ are
$$\begin{bmatrix} 0 & 1 & 0 & 0\\ 1 & 0 & 0 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & 0 & 1 & -3 & 2\\ 2 & -1 & 4 & 2 & 1\\ 4 & -2 & 9 & 1 & 4\\ 2 & -1 & 5 & -1 & 5 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 & 0\\ 0 & 1 & 0 & 0\\ 1 & 1 & 1 & 0\\ 2 & 1 & 0 & 1 \end{bmatrix}\begin{bmatrix} 2 & -1 & 4 & 2 & 1\\ 0 & 0 & 1 & -3 & 2\\ 0 & 0 & 0 & 0 & 2\\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$
(a) What is the rank of $A$?<br>
(b) What is a basis for the row space of $A$?<br>
(c) <i>True or false:</i> Rows 1, 2, 3 of $A$ are linearly independent.<br>
(d) What is a basis for the column space of $A$?<br>
(e) What is the dimension of the left nullspace of $A$?<br>
(f) What is the general solution to $Ax = 0$?`);

window.SITE.add(ch);
})();

/* MATH 201 · Chapter 5 exercises (Strang, Linear Algebra and Its Applications 4th ed., Problem Sets 5.1–5.6).
   The exercises are not solved: each one shows only the answer printed in the book's answer key (Solutions to Selected Exercises). */
(function () {
const R = String.raw;
const ch = window.__m201_5;
const P = ch.problems;
const KEY = pg => '<p class="meth">Answer from the book\'s answer key (Solutions to Selected Exercises, @@s:' + pg + '@@):</p>';
const NOKEY = '<p class="meth">The book\'s answer key (Solutions to Selected Exercises) gives no answer for this exercise. It lists answers mainly for odd-numbered exercises.</p>';
const SEC = { '5.1': 'Section 5.1 Introduction', '5.2': 'Section 5.2 Diagonalization of a Matrix', '5.3': 'Section 5.3 Difference Equations and Powers Aᵏ', '5.4': 'Section 5.4 Differential Equations and eᴬᵗ', '5.5': 'Section 5.5 Complex Matrices', '5.6': 'Section 5.6 Similarity Transformations' };
function X(s, k, topic, q, a, pg) {
  P.push({ n: s.split('.')[1] + '_' + k, label: s + '.' + k, title: 'Exercise ' + s + '.' + k, sec: SEC[s], topic: topic, q: q,
    sol: a ? KEY(pg) + '<div class="ans">' + a + '</div>' : NOKEY });
}

/* ---------- Problem Set 5.1 (book p. 268) ---------- */
X('5.1', 1, 'Eigenvalues, trace and determinant', R`Find the eigenvalues and eigenvectors of the matrix $A = \begin{bmatrix} 1 & -1\\ 2 & 4 \end{bmatrix}$. Verify that the trace equals the sum of the eigenvalues, and the determinant equals their product.`,
R`$\lambda = 2$ and $\lambda = 3$, trace = 5, determinant = 6.`, 455);
X('5.1', 3, 'Shifting A to A − 7I', R`If we shift to $A - 7I$, what are the eigenvalues and eigenvectors and how are they related to those of $A$?
$$B = A - 7I = \begin{bmatrix} -6 & -1\\ 2 & -3 \end{bmatrix}.$$`,
R`$\lambda = -5$ and $\lambda = -4$; both $\lambda$'s are reduced by 7, with unchanged eigenvectors.`, 455);
X('5.1', 5, 'Eigenvalues of 3 by 3 matrices', R`Find the eigenvalues and eigenvectors of
$$A = \begin{bmatrix} 3 & 4 & 2\\ 0 & 1 & 2\\ 0 & 0 & 0 \end{bmatrix}\quad\text{and}\quad B = \begin{bmatrix} 0 & 0 & 2\\ 0 & 2 & 0\\ 2 & 0 & 0 \end{bmatrix}.$$
Check that $\lambda_1 + \lambda_2 + \lambda_3$ equals the trace and $\lambda_1\lambda_2\lambda_3$ equals the determinant.`,
R`$\lambda = 3, \lambda = 1, \lambda = 0$, with eigenvectors $(1, 0, 0)$, $(2, -1, 0)$, $(3, -2, 1)$; trace = 4, det = 0. &nbsp; $\lambda = 2, \lambda = 2, \lambda = -2$, with eigenvectors $(1, 1, 1)$, $(0, 1, 0)$, $(1, 0, -1)$; trace = 2, det = $-8$.`, 455);
X('5.1', 6, 'Elimination changes eigenvalues', R`Give an example to show that the eigenvalues can be changed when a multiple of one row is subtracted from another. Why is a zero eigenvalue not changed by the steps of elimination?`);
X('5.1', 7, 'Eigenvectors of A − 7I and A⁻¹', R`Suppose that $\lambda$ is an eigenvalue of $A$, and $x$ is its eigenvector: $Ax = \lambda x$.<br>
(a) Show that this same $x$ is an eigenvector of $B = A - 7I$, and find the eigenvalue. This should confirm Exercise 3.<br>
(b) Assuming $\lambda \ne 0$, show that $x$ is also an eigenvector of $A^{-1}$, and find the eigenvalue.`,
R`$Ax = \lambda x$ gives $(A - 7I)x = (\lambda - 7)x$; $\ Ax = \lambda x$ gives $x = \lambda A^{-1}x$, so $A^{-1}x = (1/\lambda)x$.`, 455);
X('5.1', 10, 'Eigenvalues of AB and A + B', R`(a) Construct 2 by 2 matrices such that the eigenvalues of $AB$ are not the products of the eigenvalues of $A$ and $B$, and the eigenvalues of $A + B$ are not the sums of the individual eigenvalues.<br>
(b) Verify, however, that the sum of the eigenvalues of $A + B$ equals the sum of all the individual eigenvalues of $A$ and $B$, and similarly for products. Why is this true?`);
X('5.1', 11, 'Eigenvalues of Aᵀ', R`The eigenvalues of $A$ equal the eigenvalues of $A^{\mathrm T}$. This is because $\det(A - \lambda I)$ equals $\det(A^{\mathrm T} - \lambda I)$. That is true because $\underline{\quad}$. Show by an example that the eigenvectors of $A$ and $A^{\mathrm T}$ are not the same.`,
R`Transpose $A - \lambda I$: $\det(A - \lambda I) = \det(A - \lambda I)^{\mathrm T} = \det(A^{\mathrm T} - \lambda I)$.`, 455);
X('5.1', 18, 'Eigenvalues 0, 3, 5', R`Suppose $A$ has eigenvalues 0, 3, 5 with independent eigenvectors $u$, $v$, $w$.<br>
(a) Give a basis for the nullspace and a basis for the column space.<br>
(b) Find a particular solution to $Ax = v + w$. Find all solutions.<br>
(c) Show that $Ax = u$ has no solution. (If it had a solution, then $\underline{\quad}$ would be in the column space.)`);
X('5.1', 22, 'Eigenvalues of A and A²', R`Compute the eigenvalues and eigenvectors of $A$ and $A^2$:
$$A = \begin{bmatrix} -1 & 3\\ 2 & 0 \end{bmatrix}\quad\text{and}\quad A^2 = \begin{bmatrix} 7 & -3\\ -2 & 6 \end{bmatrix}.$$
$A^2$ has the same $\underline{\quad}$ as $A$. When $A$ has eigenvalues $\lambda_1$ and $\lambda_2$, $A^2$ has eigenvalues $\underline{\quad}$.`);
X('5.1', 24, 'Proving eigenvalue rules', R`What do you do to $Ax = \lambda x$, in order to prove (a), (b), and (c)?<br>
(a) $\lambda^2$ is an eigenvalue of $A^2$, as in Problem 22.<br>
(b) $\lambda^{-1}$ is an eigenvalue of $A^{-1}$, as in Problem 21.<br>
(c) $\lambda + 1$ is an eigenvalue of $A + I$, as in Problem 20.`);
X('5.1', 25, 'Eigenvectors of a rank-1 projection', R`From the unit vector $u = \left(\tfrac16, \tfrac16, \tfrac36, \tfrac56\right)$, construct the rank-1 projection matrix $P = uu^{\mathrm T}$.<br>
(a) Show that $Pu = u$. Then $u$ is an eigenvector with $\lambda = 1$.<br>
(b) If $v$ is perpendicular to $u$ show that $Pv$ = zero vector. Then $\lambda = 0$.<br>
(c) Find three independent eigenvectors of $P$ all with eigenvalue $\lambda = 0$.`,
R`(a) $Pu = (uu^{\mathrm T})u = u(u^{\mathrm T}u) = u$, so $\lambda = 1$. &nbsp; (b) $Pv = (uu^{\mathrm T})v = u(u^{\mathrm T}v) = 0$, so $\lambda = 0$. &nbsp; (c) $x_1 = (-1, 1, 0, 0)$, $x_2 = (-3, 0, 1, 0)$, $x_3 = (-5, 0, 0, 1)$ are orthogonal to $u$, so they are eigenvectors of $P$ with $\lambda = 0$.`, 456);
X('5.1', 29, 'What eigenvalues 0, 1, 2 determine', R`A 3 by 3 matrix $B$ is known to have eigenvalues 0, 1, 2. This information is enough to find three of these:<br>
(a) the rank of $B$,<br>
(b) the determinant of $B^{\mathrm T}B$,<br>
(c) the eigenvalues of $B^{\mathrm T}B$, and<br>
(d) the eigenvalues of $(B + I)^{-1}$.`,
R`(a) rank = 2. &nbsp; (b) $\det(B^{\mathrm T}B) = 0$. &nbsp; <i>Not</i> (c). &nbsp; (d) $(B + I)^{-1}$ has $(\lambda + 1)^{-1} = 1, \tfrac12, \tfrac13$.`, 456);
X('5.1', 35, 'Same eigenvalues and eigenvectors', R`Suppose $A$ and $B$ have the same eigenvalues $\lambda_1, \dots, \lambda_n$ with the same independent eigenvectors $x_1, \dots, x_n$. Then $A = B$. Reason: Any vector $x$ is a combination $c_1x_1 + \dots + c_nx_n$. What is $Ax$? What is $Bx$?`,
R`$Ax = c_1\lambda_1x_1 + \dots + c_n\lambda_nx_n$ equals $Bx = c_1\lambda_1x_1 + \dots + c_n\lambda_nx_n$ for all $x$. So $A = B$.`, 456);
X('5.1', 39, 'A real matrix with A³ = I', R`Challenge problem: Is there a real 2 by 2 matrix (other than $I$) with $A^3 = I$? Its eigenvalues must satisfy $\lambda^3 = 1$. They can be $e^{2\pi i/3}$ and $e^{-2\pi i/3}$. What trace and determinant would this give? Construct $A$.`,
R`We need $\lambda^3 = 1$ but not $\lambda = 1$ (to avoid $I$). With $\lambda_1 = e^{2\pi i/3}$ and $\lambda_2 = e^{-2\pi i/3}$, the determinant will be $\lambda_1\lambda_2 = 1$ and the trace is $\lambda_1 + \lambda_2 = \cos\frac{2\pi}3 + i\sin\frac{2\pi}3 + \cos\frac{2\pi}3 - i\sin\frac{2\pi}3 = -1$. One matrix with this trace $-1$ and determinant 1 is $A = \begin{bmatrix} -1 & 1\\ -1 & 0 \end{bmatrix}$.`, 456);
X('5.1', 40, 'Permutation matrices: det, pivots, trace, eigenvalues', R`There are six 3 by 3 permutation matrices $P$. What numbers can be the <i>determinants</i> of $P$? What numbers can be <i>pivots</i>? What numbers can be the <i>trace</i> of $P$? What <i>four numbers</i> can be eigenvalues of $P$?`);

/* ---------- Problem Set 5.2 (book p. 278) ---------- */
X('5.2', 1, 'Factor into SΛS⁻¹', R`Factor the following matrices into $S\Lambda S^{-1}$:
$$A = \begin{bmatrix} 1 & 1\\ 1 & 1 \end{bmatrix}\quad\text{and}\quad A = \begin{bmatrix} 2 & 1\\ 0 & 0 \end{bmatrix}.$$`,
R`$\begin{bmatrix} 1 & 1\\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 1\\ 1 & -1 \end{bmatrix}\begin{bmatrix} 2 & 0\\ 0 & 0 \end{bmatrix}\begin{bmatrix} 1 & 1\\ 1 & -1 \end{bmatrix}^{-1}$; $\ \begin{bmatrix} 2 & 1\\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 1\\ 0 & -2 \end{bmatrix}\begin{bmatrix} 2 & 0\\ 0 & 0 \end{bmatrix}\begin{bmatrix} 1 & 1\\ 0 & -2 \end{bmatrix}^{-1}$.`, 456);
X('5.2', 2, 'A from eigenvalues and eigenvectors', R`Find the matrix $A$ whose eigenvalues are 1 and 4, and whose eigenvectors are $\begin{bmatrix} 3\\ 1 \end{bmatrix}$ and $\begin{bmatrix} 2\\ 1 \end{bmatrix}$, respectively. (Hint: $A = S\Lambda S^{-1}$.)`);
X('5.2', 3, 'Eigenvalues of the ones matrix', R`Find <i>all</i> the eigenvalues and eigenvectors of
$$A = \begin{bmatrix} 1 & 1 & 1\\ 1 & 1 & 1\\ 1 & 1 & 1 \end{bmatrix}$$
and write two different diagonalizing matrices $S$.`,
R`$\lambda = 0, 0, 3$; the third column of $S$ is a multiple of $\begin{bmatrix} 1\\ 1\\ 1 \end{bmatrix}$ and the other columns are on the plane orthogonal to it.`, 456);
X('5.2', 4, 'Triangular with diagonal 1, 2, 7', R`If a 3 by 3 upper triangular matrix has diagonal entries 1, 2, 7, how do you know it can be diagonalized? What is $\Lambda$?`);
X('5.2', 5, 'Which cannot be diagonalized?', R`Which of these matrices cannot be diagonalized?
$$A_1 = \begin{bmatrix} 2 & -2\\ 2 & -2 \end{bmatrix}\qquad A_2 = \begin{bmatrix} 2 & 0\\ 2 & -2 \end{bmatrix}\qquad A_3 = \begin{bmatrix} 2 & 0\\ 2 & 2 \end{bmatrix}.$$`,
R`$A_1$ and $A_3$ cannot be diagonalized. They have only one line of eigenvectors.`, 456);
X('5.2', 6, 'Matrices with A² = I', R`(a) If $A^2 = I$, what are the possible eigenvalues of $A$?<br>
(b) If this $A$ is 2 by 2, and not $I$ or $-I$, find its trace and determinant.<br>
(c) If the first row is $(3, -1)$, what is the second row?`);
X('5.2', 7, 'A¹⁰⁰ by diagonalizing', R`If $A = \begin{bmatrix} 4 & 3\\ 1 & 2 \end{bmatrix}$, find $A^{100}$ by diagonalizing $A$.`,
R`$A = \begin{bmatrix} 3 & 1\\ 1 & -1 \end{bmatrix}\begin{bmatrix} 5 & 0\\ 0 & 1 \end{bmatrix}\begin{bmatrix} 3 & 1\\ 1 & -1 \end{bmatrix}^{-1}$ gives $A^{100} = \begin{bmatrix} 3 & 1\\ 1 & -1 \end{bmatrix}\begin{bmatrix} 5^{100} & 0\\ 0 & 1 \end{bmatrix}\begin{bmatrix} 3 & 1\\ 1 & -1 \end{bmatrix}^{-1} = \dfrac14\begin{bmatrix} 3\cdot5^{100} + 1 & 3\cdot5^{100} - 3\\ 5^{100} - 1 & 5^{100} + 3 \end{bmatrix}$.`, 456);
X('5.2', 8, 'Eigenvalues of a rank-1 matrix', R`Suppose $A = uv^{\mathrm T}$ is a column times a row (a rank-1 matrix).<br>
(a) By multiplying $A$ times $u$, show that $u$ is an eigenvector. What is $\lambda$?<br>
(b) What are the other eigenvalues of $A$ (and why)?<br>
(c) Compute trace($A$) from the sum on the diagonal and the sum of $\lambda$'s.`);
X('5.2', 10, 'Trace of A² and det of (A⁻¹)ᵀ', R`Suppose $A$ has eigenvalues 1, 2, 4. What is the trace of $A^2$? What is the determinant of $(A^{-1})^{\mathrm T}$?`);
X('5.2', 11, 'Eigenvalues 1, 1, 2', R`If the eigenvalues of $A$ are 1, 1, 2, which of the following are certain to be true? Give a reason if true or a counterexample if false:<br>
(a) $A$ is invertible. &nbsp; (b) $A$ is diagonalizable. &nbsp; (c) $A$ is not diagonalizable.`,
R`(a) True; $\det A = 2 \ne 0$. &nbsp; (b) False; $\begin{bmatrix} 1 & 1 & 1\\ 0 & 1 & 1\\ 0 & 0 & 2 \end{bmatrix}$. &nbsp; (c) False; $\begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 2 \end{bmatrix}$ is diagonal!`, 457);
X('5.2', 12, 'Only one line of eigenvectors', R`Suppose the only eigenvectors of $A$ are multiples of $x = (1, 0, 0)$. True or false:<br>
(a) $A$ is not invertible. &nbsp; (b) $A$ has a repeated eigenvalue. &nbsp; (c) $A$ is not diagonalizable.`);
X('5.2', 18, 'Diagonalizing A + 2I', R`Suppose $A = S\Lambda S^{-1}$. What is the eigenvalue matrix for $A + 2I$? What is the eigenvector matrix? Check that $A + 2I = (\ \ )(\ \ )(\ \ )^{-1}$.`);
X('5.2', 19, 'Independent eigenvectors: true or false', R`True or false: If the $n$ columns of $S$ (eigenvectors of $A$) are independent, then<br>
(a) $A$ is invertible. &nbsp; (b) $A$ is diagonalizable. &nbsp; (c) $S$ is invertible. &nbsp; (d) $S$ is diagonalizable.`,
R`(a) False: don't know $\lambda$'s. &nbsp; (b) True. &nbsp; (c) True. &nbsp; (d) False: need eigenvectors of $S$!`, 457);
X('5.2', 25, 'Eigenvalues 2, 2, 5', R`True or false: If the eigenvalues of $A$ are 2, 2, 5, then the matrix is certainly<br>
(a) invertible. &nbsp; (b) diagonalizable. &nbsp; (c) not diagonalizable.`,
R`(a) True. &nbsp; (b) False. &nbsp; (c) False ($A$ might have 2 or 3 independent eigenvectors).`, 457);
X('5.2', 33, 'Proving the formula for Bᵏ', R`Diagonalize $B$ and compute $S\Lambda^kS^{-1}$ to prove this formula for $B^k$:
$$B = \begin{bmatrix} 3 & 1\\ 0 & 2 \end{bmatrix}\quad\text{has}\quad B^k = \begin{bmatrix} 3^k & 3^k - 2^k\\ 0 & 2^k \end{bmatrix}.$$`,
R`$B^k = \begin{bmatrix} 1 & 1\\ 0 & -1 \end{bmatrix}\begin{bmatrix} 3 & 0\\ 0 & 2 \end{bmatrix}^k\begin{bmatrix} 1 & 1\\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 3^k & 3^k - 2^k\\ 0 & 2^k \end{bmatrix}$.`, 457);
X('5.2', 38, 'Eigenvectors when A² = A', R`Suppose $A^2 = A$. On the left side $A$ multiplies each column of $A$. Which of our four subspaces contains eigenvectors with $\lambda = 1$? Which subspace contains eigenvectors with $\lambda = 0$? From the dimensions of those subspaces, $A$ has a full set of independent eigenvectors and can be diagonalized.`);
X('5.2', 39, 'Why not always n eigenvectors?', R`Suppose $Ax = \lambda x$. If $\lambda = 0$, then $x$ is in the nullspace. If $\lambda \ne 0$, then $x$ is in the column space. Those spaces have dimensions $(n - r) + r = n$. So why doesn't every square matrix have $n$ linearly independent eigenvectors?`,
R`Two problems: The nullspace and column space can overlap, so $x$ could be in both. There may not be $r$ independent eigenvectors in the column space.`, 457);

/* ---------- Problem Set 5.3 (book p. 292) ---------- */
X('5.3', 2, "Bernadelli's beetles", R`Bernadelli studied a beetle "which lives three years only, and propagates in its third year." They survive the first year with probability $\tfrac12$, and the second with probability $\tfrac13$, and then produce six females on the way out:
$$\text{Beetle matrix}\quad A = \begin{bmatrix} 0 & 0 & 6\\ \tfrac12 & 0 & 0\\ 0 & \tfrac13 & 0 \end{bmatrix}.$$
Show that $A^3 = I$, and follow the distribution of 3000 beetles for six years.`);
X('5.3', 4, 'Gibonacci numbers', R`Suppose each "Gibonacci" number $G_{k+2}$ is the average of the two previous numbers $G_{k+1}$ and $G_k$. Then $G_{k+2} = \tfrac12(G_{k+1} + G_k)$:
$$\begin{aligned} G_{k+2} &= \tfrac12G_{k+1} + \tfrac12G_k\\ G_{k+1} &= G_{k+1} \end{aligned}\qquad\text{is}\qquad \begin{bmatrix} G_{k+2}\\ G_{k+1} \end{bmatrix} = \Big[\ A\ \Big]\begin{bmatrix} G_{k+1}\\ G_k \end{bmatrix}.$$
(a) Find the eigenvalues and eigenvectors of $A$.<br>
(b) Find the limit as $n \to \infty$ of the matrices $A^n = S\Lambda^nS^{-1}$.<br>
(c) If $G_0 = 0$ and $G_1 = 1$, show that the Gibonacci numbers approach $\tfrac23$.`);
X('5.3', 8, 'Epidemic Markov process', R`Suppose there is an epidemic in which every month half of those who are well become sick, and a quarter of those who are sick become dead. Find the steady state for the corresponding Markov process
$$\begin{bmatrix} d_{k+1}\\ s_{k+1}\\ w_{k+1} \end{bmatrix} = \begin{bmatrix} 1 & \tfrac14 & 0\\ 0 & \tfrac34 & \tfrac12\\ 0 & 0 & \tfrac12 \end{bmatrix}\begin{bmatrix} d_k\\ s_k\\ w_k \end{bmatrix}.$$`);
X('5.3', 10, 'Limits of a 2 by 2 Markov process', R`Find the limiting values of $y_k$ and $z_k$ ($k \to \infty$) if
$$\begin{aligned} y_{k+1} &= .8y_k + .3z_k \qquad & y_0 &= 0\\ z_{k+1} &= .2y_k + .7z_k & z_0 &= 5. \end{aligned}$$
Also find formulas for $y_k$ and $z_k$ from $A^k = S\Lambda^kS^{-1}$.`);
X('5.3', 12, 'Move-It-Yourself trucks', R`Suppose there are three major centers for Move-It-Yourself trucks. Every month half of those in Boston and in Los Angeles go to Chicago, the other half stay where they are, and the trucks in Chicago are split equally between Boston and Los Angeles. Set up the 3 by 3 transition matrix $A$, and find the steady state $u_\infty$ corresponding to the eigenvalue $\lambda = 1$.`);
X('5.3', 14, 'Multinational assets', R`Multinational companies in the Americas, Asia, and Europe have assets of \$4 trillion. At the start, \$2 trillion are in the Americas and \$2 trillion in Europe. Each year $\tfrac12$ the American money stays home, and $\tfrac14$ goes to each of Asia and Europe. For Asia and Europe, $\tfrac12$ stays home and $\tfrac12$ is sent to the Americas.<br>
(a) Find the matrix that gives $\begin{bmatrix} \text{Americas}\\ \text{Asia}\\ \text{Europe} \end{bmatrix}_{\text{year } k+1} = A\begin{bmatrix} \text{Americas}\\ \text{Asia}\\ \text{Europe} \end{bmatrix}_{\text{year } k}$.<br>
(b) Find the eigenvalues and eigenvectors of $A$.<br>
(c) Find the limiting distribution of the \$4 trillion as the world ends.<br>
(d) Find the distribution of the \$4 trillion at year $k$.`);

/* ---------- Problem Set 5.4 (book p. 306) ---------- */
X('5.4', 1, 'Eigenvalues and e^{At}', R`Following the first example in this section, find the eigenvalues and eigenvectors, and the exponential $e^{At}$, for
$$A = \begin{bmatrix} -1 & 1\\ 1 & -1 \end{bmatrix}.$$`,
R`$\lambda_1 = -2$ and $\lambda_2 = 0$; $x_1 = (1, -1)$ and $x_2 = (1, 1)$; $\ e^{At} = \tfrac12\begin{bmatrix} e^{-2t} + 1 & -e^{-2t} + 1\\ -e^{-2t} + 1 & e^{-2t} + 1 \end{bmatrix}$.`, 459);
X('5.4', 2, 'General solution and steady state', R`For the previous matrix, write the general solution to $du/dt = Au$, and the specific solution that matches $u(0) = (3, 1)$. What is the steady state as $t \to \infty$? (This is a continuous Markov process; $\lambda = 0$ in a differential equation corresponds to $\lambda = 1$ in a difference equation, since $e^{0t} = 1$.)`);
X('5.4', 6, "y'' + y = 0 as a first-order system", R`The higher order equation $y'' + y = 0$ can be written as a first-order system by introducing the velocity $y'$ as another unknown:
$$\frac{d}{dt}\begin{bmatrix} y\\ y' \end{bmatrix} = \begin{bmatrix} y'\\ y'' \end{bmatrix} = \begin{bmatrix} y'\\ -y \end{bmatrix}.$$
If this is $du/dt = Au$, what is the 2 by 2 matrix $A$? Find its eigenvalues and eigenvectors, and compute the solution that starts from $y(0) = 2$, $y'(0) = 0$.`);
X('5.4', 8, 'Rabbits and wolves', R`Suppose the rabbit population $r$ and the wolf population $w$ are governed by
$$\frac{dr}{dt} = 4r - 2w,\qquad \frac{dw}{dt} = r + w.$$
(a) Is this system stable, neutrally stable, or unstable?<br>
(b) If initially $r = 300$ and $w = 200$, what are the populations at time $t$?<br>
(c) After a long time, what is the proportion of rabbits to wolves?`);
X('5.4', 20, 'Triangular system du/dt = Au', R`By back-substitution or by computing eigenvectors, solve
$$\frac{du}{dt} = \begin{bmatrix} 1 & 2 & 1\\ 0 & 3 & 6\\ 0 & 0 & 4 \end{bmatrix}u\qquad\text{with}\qquad u(0) = \begin{bmatrix} 1\\ 0\\ 1 \end{bmatrix}.$$`);
X('5.4', 21, 'Pure exponential solutions', R`Find $\lambda$'s and $x$'s so that $u = e^{\lambda t}x$ solves
$$\frac{du}{dt} = \begin{bmatrix} 4 & 3\\ 0 & 1 \end{bmatrix}u.$$
What combination $u = c_1e^{\lambda_1t}x_1 + c_2e^{\lambda_2t}x_2$ starts from $u(0) = (5, -2)$?`,
R`$u_1 = e^{4t}\begin{bmatrix} 1\\ 0 \end{bmatrix}$, $\ u_2 = e^t\begin{bmatrix} 1\\ -1 \end{bmatrix}$. If $u(0) = (5, -2)$, then $u(t) = 3e^{4t}\begin{bmatrix} 1\\ 0 \end{bmatrix} + 2e^t\begin{bmatrix} 1\\ -1 \end{bmatrix}$.`, 460);
X('5.4', 24, 'People moving between two rooms', R`A door is opened between rooms that hold $v(0) = 30$ people and $w(0) = 10$ people. The movement between rooms is proportional to the difference $v - w$:
$$\frac{dv}{dt} = w - v\qquad\text{and}\qquad \frac{dw}{dt} = v - w.$$
Show that the total $v + w$ is constant (40 people). Find the matrix in $du/dt = Au$, and its eigenvalues and eigenvectors. What are $v$ and $w$ at $t = 1$?`);
X('5.4', 34, 'Exponential of a nilpotent matrix', R`The matrix $B = \begin{bmatrix} 0 & -1\\ 0 & 0 \end{bmatrix}$ has $B^2 = 0$. Find $e^{Bt}$ from a (short) infinite series. Check that the derivative of $e^{Bt}$ is $Be^{Bt}$.`);
X('5.4', 36, 'e^{At} from SΛS⁻¹', R`Write $A = \begin{bmatrix} 1 & 1\\ 0 & 0 \end{bmatrix}$ in the form $S\Lambda S^{-1}$. Find $e^{At}$ from $Se^{\Lambda t}S^{-1}$.`);
X('5.4', 37, 'e^{At} when A² = A', R`If $A^2 = A$, show that the infinite series produces $e^{At} = I + (e^t - 1)A$. For $A = \begin{bmatrix} 1 & 1\\ 0 & 0 \end{bmatrix}$ in Problem 36, this gives $e^{At} = \underline{\qquad}$.`,
R`If $A^2 = A$ then $e^{At} = I + At + \tfrac12At^2 + \tfrac16At^3 + \dots = I + (e^t - 1)A = \begin{bmatrix} 1 & 0\\ 0 & 1 \end{bmatrix} + \begin{bmatrix} e^t - 1 & e^t - 1\\ 0 & 0 \end{bmatrix} = \begin{bmatrix} e^t & e^t - 1\\ 0 & 1 \end{bmatrix}$.`, 460);
X('5.4', 43, 'A from the general solution', R`From this general solution to $du/dt = Au$, find the matrix $A$:
$$u(t) = c_1e^{2t}\begin{bmatrix} 2\\ 1 \end{bmatrix} + c_2e^{5t}\begin{bmatrix} 1\\ 1 \end{bmatrix}.$$`,
R`$\lambda = 2$ and 5 with eigenvectors $\begin{bmatrix} 2\\ 1 \end{bmatrix}$ and $\begin{bmatrix} 1\\ 1 \end{bmatrix}$. Then $A = S\Lambda S^{-1} = \begin{bmatrix} -1 & 6\\ -3 & 8 \end{bmatrix}$.`, 460);

/* ---------- Problem Set 5.5 (book p. 321) ---------- */
X('5.5', 6, 'Complex lengths and inner product', R`Find the lengths and the inner product of
$$x = \begin{bmatrix} 2 - 4i\\ 4i \end{bmatrix} \quad\text{and}\quad y = \begin{bmatrix} 2 + 4i\\ 4i \end{bmatrix}.$$`);
X('5.5', 7, 'A^H A is Hermitian', R`Write out the matrix $A^H$ and compute $C = A^H A$ if
$$A = \begin{bmatrix} 1 & i & 0\\ i & 0 & 1 \end{bmatrix}.$$
What is the relation between $C$ and $C^H$? Does it hold whenever $C$ is constructed from some $A^H A$?`,
R`$C = \begin{bmatrix} 1 & -i\\ -i & 0\\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & i & 0\\ i & 0 & 1 \end{bmatrix} = \begin{bmatrix} 2 & i & -i\\ -i & 1 & 0\\ i & 0 & 1 \end{bmatrix}$, $\ C^H = C$ because $(A^H A)^H = A^H A$.`, 461);
X('5.5', 8, 'Complex nullspace and row space', R`(a) With the preceding $A$ (from Problem 7), use elimination to solve $Ax = 0$.<br>
(b) Show that the nullspace you just computed is orthogonal to $C(A^H)$ and not to the usual row space $C(A^T)$. The four fundamental spaces in the complex case are $N(A)$ and $C(A)$ as before, and then $N(A^H)$ and $C(A^H)$.`);
X('5.5', 9, 'Determinant of a Hermitian matrix', R`(a) How is the determinant of $A^H$ related to the determinant of $A$?<br>
(b) Prove that the determinant of any Hermitian matrix is real.`,
R`(a) $\det A^T = \det A$ but $\det A^H = \overline{\det A}$. (b) $A^H = A$ gives $\overline{\det A} = \det A$, so $\det A$ is real.`, 461);
X('5.5', 12, 'True or false: invertibility', R`Give a reason if true or a counterexample if false:<br>
(a) If $A$ is Hermitian, then $A + iI$ is invertible.<br>
(b) If $Q$ is orthogonal, then $Q + \tfrac12 I$ is invertible.<br>
(c) If $A$ is real, then $A + iI$ is invertible.`);
X('5.5', 14, 'Classes of matrices', R`In the list below, which classes of matrices contain $A$ and which contain $B$?
$$A = \begin{bmatrix} 0 & 1 & 0 & 0\\ 0 & 0 & 1 & 0\\ 0 & 0 & 0 & 1\\ 1 & 0 & 0 & 0 \end{bmatrix} \quad\text{and}\quad B = \frac14\begin{bmatrix} 1 & 1 & 1 & 1\\ 1 & 1 & 1 & 1\\ 1 & 1 & 1 & 1\\ 1 & 1 & 1 & 1 \end{bmatrix}.$$
Orthogonal, invertible, projection, permutation, Hermitian, rank-1, diagonalizable, Markov. Find the eigenvalues of $A$ and $B$.`);
X('5.5', 15, 'Dimension of symmetric matrices', R`What is the dimension of the space $S$ of all $n$ by $n$ real symmetric matrices? The spectral theorem says that every symmetric matrix is a combination of $n$ projection matrices. Since the dimension exceeds $n$, how is this difference explained?`,
R`The dimension of $S$ is $n(n+1)/2$, not $n$. Every symmetric matrix $A$ is a combination of $n$ projections, but the projections change as $A$ changes. There is no basis of $n$ fixed projection matrices, in the space $\mathbf{S}$ of symmetric matrices.`, 461);
X('5.5', 18, 'Unitary determinants', R`Show that a unitary matrix has $|\det U| = 1$, but possibly $\det U$ is different from $\det U^H$. Describe all 2 by 2 matrices that are unitary.`);
X('5.5', 20, 'Skew-Hermitian exponential', R`Diagonalize the 2 by 2 skew-Hermitian matrix $K = \begin{bmatrix} i & i\\ i & i \end{bmatrix}$, whose entries are all $\sqrt{-1}$. Compute $e^{Kt} = Se^{\Lambda t}S^{-1}$, and verify that $e^{Kt}$ is unitary. What is the derivative of $e^{Kt}$ at $t = 0$?`);
X('5.5', 31, 'Powers of a cyclic permutation', R`Compute $P^2$, $P^3$, and $P^{100}$ for the matrix $P$ of Problem 30:
$$P = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 1 & 0 & 0 \end{bmatrix}.$$
What are the eigenvalues of $P$?`,
R`$P^2 = \begin{bmatrix} 0 & 0 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0 \end{bmatrix}$, $\ P^3 = I$, $\ P^{100} = P^{99}P = P$; $\ \lambda$ = cube roots of 1 $= 1,\ e^{2\pi i/3},\ e^{4\pi i/3}$.`, 461);
X('5.5', 33, 'Circulant eigenvalues', R`Write down the 3 by 3 circulant matrix $C = 2I + 5P + 4P^2$. It has the same eigenvectors as $P$ in Problem 30. Find its eigenvalues.`,
R`$C = \begin{bmatrix} 2 & 5 & 4\\ 4 & 2 & 5\\ 5 & 4 & 2 \end{bmatrix} = 2 + 5P + 4P^2$ has $\lambda(C) = 2 + 5 + 4,\ \ 2 + 5e^{2\pi i/3} + 4e^{4\pi i/3},\ \ 2 + 5e^{4\pi i/3} + 4e^{8\pi i/3}$.`, 461);
X('5.5', 41, 'Real and imaginary parts', R`If $A = R + iS$ is a Hermitian matrix, are the real matrices $R$ and $S$ symmetric?`,
R`$R + iS = (R + iS)^H = R^T - iS^T$; $R$ is symmetric but $S$ is skew-symmetric.`, 462);
X('5.5', 42, 'Dimension of Cⁿ', R`The (complex) dimension of $\mathbf{C}^n$ is ______. Find a nonreal basis for $\mathbf{C}^n$.`);
X('5.5', 44, 'Eigenvalues of A^H', R`How are the eigenvalues of $A^H$ (square matrix) related to the eigenvalues of $A$?`);
X('5.5', 50, 'Normal matrices', R`A matrix with orthonormal eigenvectors has the form $A = U\Lambda U^{-1} = U\Lambda U^H$. Prove that $AA^H = A^HA$. These are exactly the normal matrices.`);

/* ---------- Problem Set 5.6 (book p. 335) ---------- */
X('5.6', 1, 'Similarity is transitive', R`If $B$ is similar to $A$ and $C$ is similar to $B$, show that $C$ is similar to $A$. (Let $B = M^{-1}AM$ and $C = N^{-1}BN$.) Which matrices are similar to $I$?`,
R`$C = N^{-1}BN = N^{-1}M^{-1}AMN = (MN)^{-1}A(MN)$. Only $M^{-1}IM = I$ is similar to $I$.`, 462);
X('5.6', 2, 'Matrices similar to diag(1, −1)', R`Describe in words all matrices that are similar to $\begin{bmatrix} 1 & 0\\ 0 & -1 \end{bmatrix}$, and find two of them.`);
X('5.6', 3, 'A and A + I', R`Explain why $A$ is never similar to $A + I$.`,
R`If $\lambda_1, \dots, \lambda_n$ are eigenvalues of $A$, then $\lambda_1 + 1, \dots, \lambda_n + 1$ are eigenvalues of $A + I$. So $A$ and $A + I$ never have the same eigenvalues, and they can't be similar.`, 462);
X('5.6', 4, 'Diagonal similarity with ±1', R`Find a diagonal $M$, made up of 1s and $-1$s, to show that
$$A = \begin{bmatrix} 2 & 1 & & \\ 1 & 2 & 1 & \\ & 1 & 2 & 1\\ & & 1 & 2 \end{bmatrix} \quad\text{is similar to}\quad B = \begin{bmatrix} 2 & -1 & & \\ -1 & 2 & -1 & \\ & -1 & 2 & -1\\ & & -1 & 2 \end{bmatrix}.$$`);
X('5.6', 14, 'Eigenvalues of d/dx and integration', R`Show that every number is an eigenvalue for $Tf(x) = df/dx$, but the transformation $Tf(x) = \int_0^x f(t)\,dt$ has no eigenvalues (here $-\infty \lt x \lt \infty$).`);
X('5.6', 18, 'A normal matrix', R`Find a normal matrix ($NN^H = N^HN$) that is not Hermitian, skew-Hermitian, unitary, or diagonal. Show that all permutation matrices are normal.`);
X('5.6', 19, 'Normal triangular matrices', R`Suppose $T$ is a 3 by 3 upper triangular matrix, with entries $t_{ij}$. Compare the entries of $TT^H$ and $T^HT$, and show that if they are equal, then $T$ must be diagonal. All normal triangular matrices are diagonal.`,
R`The 1, 1 entries of $T^HT = TT^H$ give $|t_{11}|^2 = |t_{11}|^2 + |t_{12}|^2 + |t_{13}|^2$, so $t_{12} = t_{13} = 0$. Comparing 2, 2 entries of $T^HT = TT^H$ gives $t_{23} = 0$. So $T$ must be diagonal.`, 462);
X('5.6', 21, 'Orthonormal eigenvectors imply normal', R`Prove that a matrix with orthonormal eigenvectors must be normal, as claimed in 5T: If $U^{-1}NU = \Lambda$, or $N = U\Lambda U^H$, then $NN^H = N^HN$.`,
R`If $N = U\Lambda U^{-1}$, then $NN^H = U\Lambda U^{-1}(U^{-1})^H\Lambda^H U^H$ equals $U\Lambda\Lambda^H U^H$. This is the same as $U\Lambda^H\Lambda U^H = (U\Lambda U^{-1})^H(U\Lambda U^{-1}) = N^HN$. So $N$ is normal.`, 462);
X('5.6', 22, 'Schur triangular form', R`Find a unitary $U$ and triangular $T$ so that $U^{-1}AU = T$, for
$$A = \begin{bmatrix} 5 & -3\\ 4 & -2 \end{bmatrix} \quad\text{and}\quad A = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 0\\ 1 & 0 & 0 \end{bmatrix}.$$`);
X('5.6', 23, 'Eigenvalues of a polynomial in A', R`If $A$ has eigenvalues 0, 1, 2, what are the eigenvalues of $A(A - I)(A - 2I)$?`,
R`The eigenvalues of $A(A - I)(A - 2I)$ are 0, 0, 0.`, 463);
X('5.6', 24, 'Cayley-Hamilton', R`(a) Show by direct multiplication that every triangular matrix $T$, say 3 by 3, satisfies its own characteristic equation: $(T - \lambda_1 I)(T - \lambda_2 I)(T - \lambda_3 I) = 0$.<br>
(b) Substituting $U^{-1}AU$ for $T$, deduce the famous Cayley-Hamilton theorem: Every matrix satisfies its own characteristic equation. For 3 by 3 this is $(A - \lambda_1 I)(A - \lambda_2 I)(A - \lambda_3 I) = 0$.`);
X('5.6', 28, 'Jordan block system', R`Solve $u' = Ju$ by back-substitution, solving first for $u_2(t)$:
$$\frac{du}{dt} = Ju = \begin{bmatrix} 5 & 1\\ 0 & 5 \end{bmatrix}\begin{bmatrix} u_1\\ u_2 \end{bmatrix} \quad\text{with initial value}\quad u(0) = \begin{bmatrix} 1\\ 2 \end{bmatrix}.$$
Notice $te^{5t}$ in the first component $u_1(t)$.`);
X('5.6', 43, 'Eigenvalues of AB and BA', R`If $A$ is 6 by 4 and $B$ is 4 by 6, $AB$ and $BA$ have different sizes. Nevertheless,
$$\begin{bmatrix} I & -A\\ 0 & I \end{bmatrix}\begin{bmatrix} AB & 0\\ B & 0 \end{bmatrix}\begin{bmatrix} I & A\\ 0 & I \end{bmatrix} = \begin{bmatrix} 0 & 0\\ B & BA \end{bmatrix} = G.$$
(a) What sizes are the blocks of $G$? They are the same in each matrix.<br>
(b) This equation is $M^{-1}FM = G$, so $F$ and $G$ have the same 10 eigenvalues. $F$ has the eigenvalues of $AB$ plus 4 zeros; $G$ has the eigenvalues of $BA$ plus 6 zeros. $AB$ has the same eigenvalues as $BA$ plus ______ zeros.`,
R`Diagonal blocks 6 by 6 and 4 by 4; $AB$ has all the same eigenvalues as $BA$ plus $6 - 4$ zeros.`, 463);

window.SITE.add(ch);
})();

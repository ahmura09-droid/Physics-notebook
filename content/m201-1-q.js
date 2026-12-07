/* MATH 201 · Chapter 1 exercises (Strang, Linear Algebra and Its Applications 4th ed., Problem Sets 1.3–1.6).
   The exercises are not solved: each one shows only the answer printed in the book's answer key (Solutions to Selected Exercises, pp. 428–). */
(function () {
const R = String.raw;
const ch = window.__m201_1;
const P = ch.problems;
const KEY = pg => '<p class="meth">Answer from the book\'s answer key (Solutions to Selected Exercises, @@s:' + pg + '@@):</p>';
const NOKEY = '<p class="meth">The book\'s answer key (Solutions to Selected Exercises) gives no answer for this exercise. It lists answers mainly for odd-numbered exercises.</p>';
const SEC = { '1.3': 'Section 1.3 An Example of Gaussian Elimination', '1.4': 'Section 1.4 Matrix Notation and Matrix Multiplication', '1.5': 'Section 1.5 Triangular Factors and Row Exchanges', '1.6': 'Section 1.6 Inverses and Transposes' };
function X(s, k, topic, q, a, pg) {
  P.push({ n: s.split('.')[1] + '_' + k, label: s + '.' + k, title: 'Exercise ' + s + '.' + k, sec: SEC[s], topic: topic, q: q,
    sol: a ? KEY(pg) + '<div class="ans">' + a + '</div>' : NOKEY });
}

/* ---------- Problem Set 1.3 (book p. 17) ---------- */
X('1.3', 10, 'Elimination on a 3 by 3 system', R`Reduce this system to upper triangular form by two row operations:
$$\begin{aligned} 2x + 3y + z &= 8\\ 4x + 7y + 5z &= 20\\ -2y + 2z &= 0. \end{aligned}$$
Circle the pivots. Solve by back-substitution for $z$, $y$, $x$.`);
X('1.3', 15, 'Equal rows or equal columns', R`If rows 1 and 2 are the same, how far can you get with elimination (allowing row exchange)? If columns 1 and 2 are the same, which pivot is missing?
$$\begin{aligned} 2x - y + z &= 0\\ 2x - y + z &= 0\\ 4x + y + z &= 2 \end{aligned}\qquad\qquad \begin{aligned} 2x + 2y + z &= 0\\ 4x + 4y + z &= 0\\ 6x + 6y + z &= 2. \end{aligned}$$`,
R`If row 1 = row 2, then row 2 is zero after the first step; exchange the zero row with row 3 and there is no <i>third</i> pivot. If column 1 = column 2, there is no <i>second</i> pivot.`, 429);
X('1.3', 17, 'Singular 3 by 3 system', R`Which number $q$ makes this system singular and which right-hand side $t$ gives it infinitely many solutions? Find the solution that has $z = 1$.
$$\begin{aligned} x + 4y - 2z &= 1\\ x + 7y - 6z &= 6\\ 3y + qz &= t. \end{aligned}$$`,
R`Row 2 becomes $3y - 4z = 5$, then row 3 becomes $(q + 4)z = t - 5$. If $q = -4$, the system is singular: no third pivot. Then, if $t = 5$, the third equation is $0 = 0$. Choosing $z = 1$, the equation $3y - 4z = 5$ gives $y = 3$ and equation 1 gives $x = -9$.`, 429);
X('1.3', 18, 'Never exactly two solutions', R`(Recommended) It is impossible for a system of linear equations to have exactly two solutions. Explain why.<br>
(a) If $(x, y, z)$ and $(X, Y, Z)$ are two solutions, what is another one?<br>
(b) If 25 planes meet at two points, where else do they meet?`);
X('1.3', 20, 'Pivots of a 4 by 4 system', R`Find the pivots and the solution for these four equations:
$$\begin{aligned} 2x + y \phantom{{}+z+t} &= 0\\ x + 2y + z \phantom{{}+t} &= 0\\ y + 2z + t &= 0\\ z + 2t &= 5. \end{aligned}$$`);
X('1.3', 22, 'Elimination and the three row operations', R`Apply elimination and back-substitution to solve
$$\begin{aligned} 2u + 3v \phantom{{}+w} &= 0\\ 4u + 5v + w &= 3\\ 2u - v - 3w &= 5. \end{aligned}$$
What are the pivots? List the three operations in which a multiple of one row is subtracted from another.`);
X('1.3', 23, 'Forward elimination and back-substitution', R`For the system
$$\begin{aligned} u + v + w &= 2\\ u + 3v + 3w &= 0\\ u + 3v + 5w &= 2, \end{aligned}$$
what is the triangular system after forward elimination, and what is the solution?`,
R`Triangular system $\left\{\begin{aligned} u + v + w &= 2\\ 2v + 2w &= -2\\ 2w &= 2 \end{aligned}\right.$ &nbsp; Solution $u = 3,\ v = -2,\ w = 1$.`, 429);
X('1.3', 24, 'The −1, 2, −1 system', R`Solve the system and find the pivots when
$$\begin{aligned} 2u - v \phantom{{}-w-z} &= 0\\ -u + 2v - w \phantom{{}-z} &= 0\\ -v + 2w - z &= 0\\ -w + 2z &= 5. \end{aligned}$$
You may carry the right-hand side as a fifth column (and omit writing $u, v, w, z$ until the solution at the end).`);
X('1.3', 30, 'Two right-hand sides', R`Use elimination to solve
$$\begin{aligned} u + v + w &= 6\\ u + 2v + 2w &= 11\\ 2u + 3v - 4w &= 3 \end{aligned}\qquad\text{and}\qquad \begin{aligned} u + v + w &= 7\\ u + 2v + 2w &= 10\\ 2u + 3v - 4w &= 3. \end{aligned}$$`);

/* ---------- Problem Set 1.4 (book p. 29) ---------- */
X('1.4', 10, 'True or false: products', R`True or false? Give a specific counterexample when false.<br>
(a) If columns 1 and 3 of $B$ are the same, so are columns 1 and 3 of $AB$.<br>
(b) If rows 1 and 3 of $B$ are the same, so are rows 1 and 3 of $AB$.<br>
(c) If rows 1 and 3 of $A$ are the same, so are rows 1 and 3 of $AB$.<br>
(d) $(AB)^2 = A^2B^2$.`);
X('1.4', 11, 'Rows of AB as combinations of rows of B', R`The first row of $AB$ is a linear combination of all the rows of $B$. What are the coefficients in this combination, and what is the first row of $AB$, if
$$A = \begin{bmatrix} 2 & 1 & 4\\ 0 & -1 & 1 \end{bmatrix}\quad\text{and}\quad B = \begin{bmatrix} 1 & 1\\ 0 & 1\\ 1 & 0 \end{bmatrix}?$$`,
R`The coefficients of rows of $B$ are $2, 1, 4$ from $A$. The first row of $AB$ is $[6\ \ 3]$.`, 430);
X('1.4', 12, 'Lower triangular times lower triangular', R`The product of two lower triangular matrices is again lower triangular (all its entries above the main diagonal are zero). Confirm this with a 3 by 3 example, and then explain how it follows from the laws of matrix multiplication.`);
X('1.4', 13, 'Strange 2 by 2 examples', R`By trial and error find examples of 2 by 2 matrices such that<br>
(a) $A^2 = -I$, $A$ having only real entries.<br>
(b) $B^2 = 0$, although $B \ne 0$.<br>
(c) $CD = -DC$, not allowing the case $CD = 0$.<br>
(d) $EF = 0$, although no entries of $E$ or $F$ are zero.`,
R`$A = \begin{bmatrix} 0 & 1\\ -1 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}$, $C = \begin{bmatrix} 0 & 1\\ 1 & 0 \end{bmatrix}$, $D = A$, $E = F = \begin{bmatrix} 1 & -1\\ 1 & -1 \end{bmatrix}$.`, 430);
X('1.4', 15, 'Matrices that commute with everything', R`Suppose $A$ commutes with every 2 by 2 matrix ($AB = BA$), and in particular
$$A = \begin{bmatrix} a & b\\ c & d \end{bmatrix}\ \text{commutes with}\ B_1 = \begin{bmatrix} 1 & 0\\ 0 & 0 \end{bmatrix}\ \text{and}\ B_2 = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}.$$
Show that $a = d$ and $b = c = 0$. If $AB = BA$ for all matrices $B$, then $A$ is a multiple of the identity.`,
R`$AB_1 = B_1A$ gives $b = c = 0$. $AB_2 = B_2A$ gives $a = d$. So $A = aI$.`, 430);
X('1.4', 17, 'Which expressions equal (A + B)²', R`Which of the following matrices are guaranteed to equal $(A + B)^2$?
$$A^2 + 2AB + B^2,\quad A(A + B) + B(A + B),\quad (A + B)(B + A),\quad A^2 + AB + BA + B^2.$$`,
R`$A(A + B) + B(A + B)$, $(A + B)(B + A)$, $A^2 + AB + BA + B^2$ always equal $(A + B)^2$.`, 430);
X('1.4', 20, 'Rotation matrices', R`The matrix that rotates the $x$-$y$ plane by an angle $\theta$ is
$$A(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta \end{bmatrix}.$$
Verify that $A(\theta_1)A(\theta_2) = A(\theta_1 + \theta_2)$ from the identities for $\cos(\theta_1 + \theta_2)$ and $\sin(\theta_1 + \theta_2)$. What is $A(\theta)$ times $A(-\theta)$?`);
X('1.4', 21, 'Powers of matrices', R`Find the powers $A^2$, $A^3$ ($A^2$ times $A$), and $B^2$, $B^3$, $C^2$, $C^3$. What are $A^k$, $B^k$, and $C^k$?
$$A = \begin{bmatrix} \tfrac12 & \tfrac12\\ \tfrac12 & \tfrac12 \end{bmatrix}\quad\text{and}\quad B = \begin{bmatrix} 1 & 0\\ 0 & -1 \end{bmatrix}\quad\text{and}\quad C = AB = \begin{bmatrix} \tfrac12 & -\tfrac12\\ \tfrac12 & -\tfrac12 \end{bmatrix}.$$`,
R`$A^n = A$; $\ B^n = \begin{bmatrix} 1 & 0\\ 0 & (-1)^n \end{bmatrix}$; $\ C^n = \begin{bmatrix} 0 & 0\\ 0 & 0 \end{bmatrix}$ = zero matrix (for $n \ge 2$).`, 430);
X('1.4', 24, 'Elimination matrices E21, E31, E32', R`Which three matrices $E_{21}$, $E_{31}$, $E_{32}$ put $A$ into triangular form $U$?
$$A = \begin{bmatrix} 1 & 1 & 0\\ 4 & 6 & 1\\ -2 & 2 & 0 \end{bmatrix}\quad\text{and}\quad E_{32}E_{31}E_{21}A = U.$$
Multiply those $E$'s to get one matrix $M$ that does elimination: $MA = U$.`);
X('1.4', 36, 'Do EF and FE agree?', R`If $E$ adds row 1 to row 2 and $F$ adds row 2 to row 1, does $EF$ equal $FE$?`);
X('1.4', 38, 'Associative law', R`If $AB = I$ and $BC = I$, use the associative law to prove $A = C$.`);
X('1.4', 39, 'Which products are allowed', R`$A$ is 3 by 5, $B$ is 5 by 3, $C$ is 5 by 1, and $D$ is 3 by 1. All entries are 1. Which of these matrix operations are allowed, and what are the results?
$$BA\qquad AB\qquad ABD\qquad DBA\qquad A(B + C).$$`,
R`$BA = 3I$ is 5 by 5, $AB = 5I$ is 3 by 3, $ABD = 5D$ is 3 by 1, $DBA$: No, $A(B + C)$: No.<br><small>(The printed key says "ABD: No" a second time; it means $DBA$, which is not allowed.)</small>`, 430);
X('1.4', 41, 'Choose B for every A', R`(3 by 3 matrices) Choose the only $B$ so that for every matrix $A$,<br>
(a) $BA = 4A$.<br>
(b) $BA = 4B$.<br>
(c) $BA$ has rows 1 and 3 of $A$ reversed and row 2 unchanged.<br>
(d) All rows of $BA$ are the same as row 1 of $A$.`,
R`(a) $B = 4I$. &nbsp; (b) $B = 0$. &nbsp; (c) $B = \begin{bmatrix} 0 & 0 & 1\\ 0 & 1 & 0\\ 1 & 0 & 0 \end{bmatrix}$. &nbsp; (d) Every row of $B$ is $1, 0, 0$.`, 430);
X('1.4', 42, 'True or false: square matrices', R`True or false?<br>
(a) If $A^2$ is defined then $A$ is necessarily square.<br>
(b) If $AB$ and $BA$ are defined then $A$ and $B$ are square.<br>
(c) If $AB$ and $BA$ are defined then $AB$ and $BA$ are square.<br>
(d) If $AB = B$ then $A = I$.`);
X('1.4', 45, 'Columns times rows', R`Multiply $AB$ using columns times rows:
$$AB = \begin{bmatrix} 1 & 0\\ 2 & 4\\ 2 & 1 \end{bmatrix}\begin{bmatrix} 3 & 3 & 0\\ 1 & 2 & 1 \end{bmatrix} = \begin{bmatrix} 1\\ 2\\ 2 \end{bmatrix}\begin{bmatrix} 3 & 3 & 0 \end{bmatrix} + \underline{\qquad\quad} = \underline{\qquad\quad}.$$`,
R`$\begin{bmatrix} 1\\ 2\\ 2 \end{bmatrix}\begin{bmatrix} 3 & 3 & 0 \end{bmatrix} + \begin{bmatrix} 0\\ 4\\ 1 \end{bmatrix}\begin{bmatrix} 1 & 2 & 1 \end{bmatrix} = \begin{bmatrix} 3 & 3 & 0\\ 6 & 6 & 0\\ 6 & 6 & 0 \end{bmatrix} + \begin{bmatrix} 0 & 0 & 0\\ 4 & 8 & 4\\ 1 & 2 & 1 \end{bmatrix} = \begin{bmatrix} 3 & 3 & 0\\ 10 & 14 & 4\\ 7 & 8 & 1 \end{bmatrix}$.`, 430);
X('1.4', 51, 'Solutions as columns of X', R`Suppose you solve $Ax = b$ for three special right-hand sides $b$:
$$Ax_1 = \begin{bmatrix} 1\\ 0\\ 0 \end{bmatrix}\quad\text{and}\quad Ax_2 = \begin{bmatrix} 0\\ 1\\ 0 \end{bmatrix}\quad\text{and}\quad Ax_3 = \begin{bmatrix} 0\\ 0\\ 1 \end{bmatrix}.$$
If the solutions $x_1, x_2, x_3$ are the columns of a matrix $X$, what is $AX$?`,
R`$A$ times $X = [x_1\ \ x_2\ \ x_3]$ will be the identity matrix $I = [Ax_1\ \ Ax_2\ \ Ax_3]$.`, 431);
X('1.4', 52, 'Using the special solutions', R`If the three solutions in Question 51 are $x_1 = (1, 1, 1)$ and $x_2 = (0, 1, 1)$ and $x_3 = (0, 0, 1)$, solve $Ax = b$ when $b = (3, 5, 8)$. Challenge problem: What is $A$?`);
X('1.4', 53, 'Matrices that commute with the ones matrix', R`Find all matrices
$$A = \begin{bmatrix} a & b\\ c & d \end{bmatrix}\quad\text{that satisfy}\quad A\begin{bmatrix} 1 & 1\\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 1\\ 1 & 1 \end{bmatrix}A.$$`,
R`$\begin{bmatrix} a+b & a+b\\ c+d & c+d \end{bmatrix}$ agrees with $\begin{bmatrix} a+c & b+d\\ a+c & b+d \end{bmatrix}$ when $b = c$ and $a = d$.`, 431);
X('1.4', 55, 'One equation as Ax = b', R`Write $2x + 3y + z + 5t = 8$ as a matrix $A$ (how many rows?) multiplying the column vector $(x, y, z, t)$ to produce $b$. The solutions fill a plane in four-dimensional space. The plane is three-dimensional with no 4D volume.`,
R`$2x + 3y + z + 5t = 8$ is $Ax = b$ with the 1 by 4 matrix $A = [2\ \ 3\ \ 1\ \ 5]$. The solutions $x$ fill a 3D "plane" in four dimensions.`, 431);

/* ---------- Problem Set 1.5 (book p. 44) ---------- */
X('1.5', 4, 'Find L and U', R`Apply elimination to produce the factors $L$ and $U$ for
$$A = \begin{bmatrix} 2 & 1\\ 8 & 7 \end{bmatrix}\quad\text{and}\quad A = \begin{bmatrix} 3 & 1 & 1\\ 1 & 3 & 1\\ 1 & 1 & 3 \end{bmatrix}\quad\text{and}\quad A = \begin{bmatrix} 1 & 1 & 1\\ 1 & 4 & 4\\ 1 & 4 & 8 \end{bmatrix}.$$`);
X('1.5', 5, 'A = LU and the system Ux = c', R`Factor $A$ into $LU$, and write down the upper triangular system $Ux = c$ which appears after elimination, for
$$Ax = \begin{bmatrix} 2 & 3 & 3\\ 0 & 5 & 7\\ 6 & 9 & 8 \end{bmatrix}\begin{bmatrix} u\\ v\\ w \end{bmatrix} = \begin{bmatrix} 2\\ 2\\ 5 \end{bmatrix}.$$`,
R`$LU = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 3 & 0 & 1 \end{bmatrix}\begin{bmatrix} 2 & 3 & 3\\ 0 & 5 & 7\\ 0 & 0 & -1 \end{bmatrix}$; after elimination, $\begin{bmatrix} 2 & 3 & 3\\ 0 & 5 & 7\\ 0 & 0 & -1 \end{bmatrix}\begin{bmatrix} u\\ v\\ w \end{bmatrix} = \begin{bmatrix} 2\\ 2\\ -1 \end{bmatrix}$.`, 431);
X('1.5', 7, 'Products FGH and HGF', R`Find the products $FGH$ and $HGF$ if (with upper triangular zeros omitted)
$$F = \begin{bmatrix} 1 &&&\\ 2 & 1 &&\\ 0 & 0 & 1 &\\ 0 & 0 & 0 & 1 \end{bmatrix}\quad G = \begin{bmatrix} 1 &&&\\ 0 & 1 &&\\ 0 & 2 & 1 &\\ 0 & 0 & 0 & 1 \end{bmatrix}\quad H = \begin{bmatrix} 1 &&&\\ 0 & 1 &&\\ 0 & 0 & 1 &\\ 0 & 0 & 2 & 1 \end{bmatrix}.$$`,
R`$FGH = \begin{bmatrix} 1 & 0 & 0 & 0\\ 2 & 1 & 0 & 0\\ 0 & 2 & 1 & 0\\ 0 & 0 & 2 & 1 \end{bmatrix}$; $\ HGF = \begin{bmatrix} 1 & 0 & 0 & 0\\ 2 & 1 & 0 & 0\\ 4 & 2 & 1 & 0\\ 8 & 4 & 2 & 1 \end{bmatrix}$.`, 431);
X('1.5', 11, 'Two triangular systems', R`Solve as two triangular systems, without multiplying $LU$ to find $A$:
$$LUx = \begin{bmatrix} 1 & 0 & 0\\ 1 & 1 & 0\\ 1 & 0 & 1 \end{bmatrix}\begin{bmatrix} 2 & 4 & 4\\ 0 & 1 & 2\\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} u\\ v\\ w \end{bmatrix} = \begin{bmatrix} 2\\ 0\\ 2 \end{bmatrix}.$$`,
R`$Lc = b$ going downward gives $c = \begin{bmatrix} 2\\ -2\\ 0 \end{bmatrix}$; $Ux = c$ upward gives $x = \begin{bmatrix} 5\\ -2\\ 0 \end{bmatrix}$.`, 432);
X('1.5', 12, 'Factoring A = UL', R`How could you factor $A$ into a product $UL$, upper triangular times lower triangular? Would they be the same factors as in $A = LU$?`);
X('1.5', 14, 'The six 3 by 3 permutation matrices', R`Write down all six of the 3 by 3 permutation matrices, including $P = I$. Identify their inverses, which are also permutation matrices. The inverses satisfy $PP^{-1} = I$ and are on the same list.`);
X('1.5', 15, 'PA = LDU', R`Find the $PA = LDU$ factorizations (and check them) for
$$A = \begin{bmatrix} 0 & 1 & 1\\ 1 & 0 & 1\\ 2 & 3 & 4 \end{bmatrix}\quad\text{and}\quad A = \begin{bmatrix} 1 & 2 & 1\\ 2 & 4 & 2\\ 1 & 1 & 1 \end{bmatrix}.$$`,
R`$PA = LDU$ is $\begin{bmatrix} 0 & 1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 1 & 1\\ 1 & 0 & 1\\ 2 & 3 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 2 & 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & -1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 1\\ 0 & 1 & 1\\ 0 & 0 & 1 \end{bmatrix}$;<br><br>
$PA = LDU$ is $\begin{bmatrix} 1 & 0 & 0\\ 0 & 0 & 1\\ 0 & 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 2 & 1\\ 2 & 4 & 2\\ 1 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0\\ 1 & 1 & 0\\ 2 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0\\ 0 & -1 & 0\\ 0 & 0 & 0 \end{bmatrix}\begin{bmatrix} 1 & 2 & 1\\ 0 & 1 & 0\\ 0 & 0 & 0 \end{bmatrix}$.`, 432);
X('1.5', 18, 'Singular or nonsingular systems', R`Decide whether the following systems are singular or nonsingular, and whether they have no solution, one solution, or infinitely many solutions:
$$\begin{aligned} v - w &= 2\\ u - v \phantom{{}-w} &= 2\\ u \phantom{{}-v} - w &= 2 \end{aligned}\quad\text{and}\quad \begin{aligned} v - w &= 0\\ u - v \phantom{{}-w} &= 0\\ u \phantom{{}-v} - w &= 0 \end{aligned}\quad\text{and}\quad \begin{aligned} v + w &= 1\\ u + v \phantom{{}+w} &= 1\\ u \phantom{{}+v} + w &= 1. \end{aligned}$$`);
X('1.5', 21, 'Recovering A = LU from the steps', R`(Move to 3 by 3) Forward elimination changes $Ax = b$ to a triangular $Ux = c$:
$$\begin{aligned} x + y + z &= 5\\ x + 2y + 3z &= 7\\ x + 3y + 6z &= 11 \end{aligned}\qquad \begin{aligned} x + y + z &= 5\\ y + 2z &= 2\\ 2y + 5z &= 6 \end{aligned}\qquad \begin{aligned} x + y + z &= 5\\ y + 2z &= 2\\ z &= 2. \end{aligned}$$
The equation $z = 2$ in $Ux = c$ comes from the original $x + 3y + 6z = 11$ in $Ax = b$ by subtracting $\ell_{31} = \underline{\quad}$ times equation 1 and $\ell_{32} = \underline{\quad}$ times the final equation 2. Reverse that to recover $[1\ 3\ 6\ 11]$ in $[A\ b]$ from the final $[1\ 1\ 1\ 5]$ and $[0\ 1\ 2\ 2]$ and $[0\ 0\ 1\ 2]$ in $[U\ c]$:
$$\text{Row 3 of } [A\ b] = (\ell_{31}\,\text{Row 1} + \ell_{32}\,\text{Row 2} + 1\,\text{Row 3}) \text{ of } [U\ c].$$
In matrix notation this is multiplication by $L$. So $A = LU$ and $b = Lc$.`,
R`$\ell_{31} = 1$ and $\ell_{32} = 2$ ($\ell_{33} = 1$): reverse steps to recover $x + 3y + 6z = 11$ from $Ux = c$: 1 times $(x + y + z = 5)$ + 2 times $(y + 2z = 2)$ + 1 times $(z = 2)$ gives $x + 3y + 6z = 11$.`, 432);
X('1.5', 28, 'LDU of symmetric matrices', R`$A$ and $B$ are symmetric across the diagonal (because $4 = 4$). Find their triple factorizations $LDU$ and say how $U$ is related to $L$ for these symmetric matrices:
$$A = \begin{bmatrix} 2 & 4\\ 4 & 11 \end{bmatrix}\quad\text{and}\quad B = \begin{bmatrix} 1 & 4 & 0\\ 4 & 12 & 4\\ 0 & 4 & 0 \end{bmatrix}.$$`);
X('1.5', 29, 'LU of a symmetric pattern matrix', R`(Recommended) Compute $L$ and $U$ for the symmetric matrix
$$A = \begin{bmatrix} a & a & a & a\\ a & b & b & b\\ a & b & c & c\\ a & b & c & d \end{bmatrix}.$$
Find four conditions on $a, b, c, d$ to get $A = LU$ with four pivots.`,
R`$\begin{bmatrix} a & a & a & a\\ a & b & b & b\\ a & b & c & c\\ a & b & c & d \end{bmatrix} = \begin{bmatrix} 1 &&&\\ 1 & 1 &&\\ 1 & 1 & 1 &\\ 1 & 1 & 1 & 1 \end{bmatrix}\begin{bmatrix} a & a & a & a\\ & b-a & b-a & b-a\\ && c-b & c-b\\ &&& d-c \end{bmatrix}$. Need $a \ne 0$, $b \ne a$, $c \ne b$, $d \ne c$.`, 433);
X('1.5', 30, 'LU of a nonsymmetric pattern matrix', R`Find $L$ and $U$ for the nonsymmetric matrix
$$A = \begin{bmatrix} a & r & r & r\\ a & b & s & s\\ a & b & c & t\\ a & b & c & d \end{bmatrix}.$$
Find the four conditions on $a, b, c, d, r, s, t$ to get $A = LU$ with four pivots.`);
X('1.5', 31, 'Tridiagonal LU and LDV', R`Tridiagonal matrices have zero entries except on the main diagonal and the two adjacent diagonals. Factor these into $A = LU$ and $A = LDV$:
$$A = \begin{bmatrix} 1 & 1 & 0\\ 1 & 2 & 1\\ 0 & 1 & 2 \end{bmatrix}\quad\text{and}\quad A = \begin{bmatrix} a & a & 0\\ a & a+b & b\\ 0 & b & b+c \end{bmatrix}.$$`,
R`$\begin{bmatrix} 1 &&\\ 1 & 1 &\\ 0 & 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 & 0\\ & 1 & 1\\ && 1 \end{bmatrix} = LIU$; $\ \begin{bmatrix} a & a & 0\\ a & a+b & b\\ 0 & b & b+c \end{bmatrix} = (\text{same } L)\begin{bmatrix} a &&\\ & b &\\ && c \end{bmatrix}(\text{same } U)$.`, 433);
X('1.5', 42, 'Products of permutation matrices', R`If $P_1$ and $P_2$ are permutation matrices, so is $P_1P_2$. This still has the rows of $I$ in some order. Give examples with $P_1P_2 \ne P_2P_1$ and $P_3P_4 = P_4P_3$.`);
X('1.5', 44, 'Powers of a permutation', R`Find a 3 by 3 permutation matrix with $P^3 = I$ (but not $P = I$). Find a 4 by 4 permutation $\widehat P$ with $\widehat P^4 \ne I$.`);
X('1.5', 46, 'A permutation that is a rotation', R`The matrix $P$ that multiplies $(x, y, z)$ to give $(z, x, y)$ is also a rotation matrix. Find $P$ and $P^3$. The rotation axis $a = (1, 1, 1)$ doesn't move, it equals $Pa$. What is the angle of rotation from $v = (2, 3, -5)$ to $Pv = (-5, 2, 3)$?`);

/* ---------- Problem Set 1.6 (book p. 58) ---------- */
X('1.6', 4, 'Cancelling A in AB = AC', R`(a) If $A$ is invertible and $AB = AC$, prove quickly that $B = C$.<br>
(b) If $A = \begin{bmatrix} 1 & 0\\ 0 & 0 \end{bmatrix}$, find an example with $AB = AC$ but $B \ne C$.`);
X('1.6', 6, 'Gauss-Jordan inverses', R`Use the Gauss-Jordan method to invert
$$A_1 = \begin{bmatrix} 1 & 0 & 0\\ 1 & 1 & 1\\ 0 & 0 & 1 \end{bmatrix},\quad A_2 = \begin{bmatrix} 2 & -1 & 0\\ -1 & 2 & -1\\ 0 & -1 & 2 \end{bmatrix},\quad A_3 = \begin{bmatrix} 0 & 0 & 1\\ 0 & 1 & 1\\ 1 & 1 & 1 \end{bmatrix}.$$`);
X('1.6', 10, 'Inverses in any legal way', R`Find the inverses (in any legal way) of
$$A_1 = \begin{bmatrix} 0 & 0 & 0 & 1\\ 0 & 0 & 2 & 0\\ 0 & 3 & 0 & 0\\ 4 & 0 & 0 & 0 \end{bmatrix},\quad A_2 = \begin{bmatrix} 1 & 0 & 0 & 0\\ -\tfrac12 & 1 & 0 & 0\\ 0 & -\tfrac23 & 1 & 0\\ 0 & 0 & -\tfrac34 & 1 \end{bmatrix},\quad A_3 = \begin{bmatrix} a & b & 0 & 0\\ c & d & 0 & 0\\ 0 & 0 & a & b\\ 0 & 0 & c & d \end{bmatrix}.$$`);
X('1.6', 11, 'Invertibility of A + B', R`Give examples of $A$ and $B$ such that<br>
(a) $A + B$ is not invertible although $A$ and $B$ are invertible.<br>
(b) $A + B$ is invertible although $A$ and $B$ are not invertible.<br>
(c) all of $A$, $B$, and $A + B$ are invertible.<br>
(d) In the last case use $A^{-1}(A + B)B^{-1} = B^{-1} + A^{-1}$ to show that $C = B^{-1} + A^{-1}$ is also invertible, and find a formula for $C^{-1}$.`,
R`(a) $\begin{bmatrix} 1 & 0\\ 0 & 1 \end{bmatrix} + \begin{bmatrix} -1 & 0\\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 0 & 0\\ 0 & 0 \end{bmatrix}$. &nbsp; (b) $\begin{bmatrix} 1 & 0\\ 0 & 0 \end{bmatrix} + \begin{bmatrix} 0 & 0\\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0\\ 0 & 1 \end{bmatrix}$.<br>
(c) $\begin{bmatrix} 1 & 0\\ 0 & 1 \end{bmatrix} + \begin{bmatrix} 0 & 1\\ -1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 1\\ -1 & 1 \end{bmatrix}$; &nbsp; (d) $(B^{-1} + A^{-1})^{-1} = B(A + B)^{-1}A$.`, 434);
X('1.6', 12, 'Properties kept by the inverse', R`If $A$ is invertible, which properties of $A$ remain true for $A^{-1}$?<br>
(a) $A$ is triangular. (b) $A$ is symmetric. (c) $A$ is tridiagonal. (d) All entries are whole numbers. (e) All entries are fractions (including numbers like $\tfrac31$).`);
X('1.6', 13, 'Transposes of column vectors', R`If $A = \begin{bmatrix} 3\\ 1 \end{bmatrix}$ and $B = \begin{bmatrix} 2\\ 2 \end{bmatrix}$, compute $A^{\mathrm T}B$, $B^{\mathrm T}A$, $AB^{\mathrm T}$, and $BA^{\mathrm T}$.`,
R`$A^{\mathrm T}B = 8$; $\ B^{\mathrm T}A = 8$; $\ AB^{\mathrm T} = \begin{bmatrix} 6 & 6\\ 2 & 2 \end{bmatrix}$; $\ BA^{\mathrm T} = \begin{bmatrix} 6 & 2\\ 6 & 2 \end{bmatrix}$.`, 434);
X('1.6', 14, 'Symmetric plus skew-symmetric', R`If $B$ is square, show that $A = B + B^{\mathrm T}$ is always symmetric and $K = B - B^{\mathrm T}$ is always <i>skew-symmetric</i>, which means that $K^{\mathrm T} = -K$. Find these matrices $A$ and $K$ when $B = \begin{bmatrix} 1 & 3\\ 1 & 1 \end{bmatrix}$, and write $B$ as the sum of a symmetric matrix and a skew-symmetric matrix.`);
X('1.6', 17, 'Uniqueness of A = LDU', R`If $A = L_1D_1U_1$ and $A = L_2D_2U_2$, prove that $L_1 = L_2$, $D_1 = D_2$, and $U_1 = U_2$. If $A$ is invertible, the factorization is unique.<br>
(a) Derive the equation $L_1^{-1}L_2D_2 = D_1U_1U_2^{-1}$, and explain why one side is lower triangular and the other side is upper triangular.<br>
(b) Compare the main diagonals and then compare the off-diagonals.`,
R`(a) The inverse of a lower (upper) triangular matrix is still lower (upper) triangular. Multiplying lower (upper) triangular matrices gives a lower (upper) triangular matrix. &nbsp; (b) The main diagonals of $L_1^{-1}L_2D_2$ and $D_1U_1U_2^{-1}$ are the same as those of $D_2$ and $D_1$ respectively. $L_1^{-1}L_2D_2 = D_1U_1U_2^{-1}$, so we have $D_1 = D_2$. By comparing the off-diagonals of $L_1^{-1}L_2D_2 = D_1U_1U_2^{-1}$, both matrices must be diagonal. $L_1^{-1}L_2D_2 = D_2$, $D_1U_1U_2^{-1} = D_1$, $D_1$ is invertible so $L_1^{-1}L_2 = I$, $U_1U_2^{-1} = I$. Then $L_1 = L_2$, $U_1 = U_2$.`, 434);
X('1.6', 18, 'When are A and B invertible?', R`Under what conditions on their entries are $A$ and $B$ invertible?
$$A = \begin{bmatrix} a & b & c\\ d & e & 0\\ f & 0 & 0 \end{bmatrix}\qquad B = \begin{bmatrix} a & b & 0\\ c & d & 0\\ 0 & 0 & e \end{bmatrix}.$$`);
X('1.6', 21, 'I − BA invertible when I − AB is', R`(Remarkable) If $A$ and $B$ are square matrices, show that $I - BA$ is invertible if $I - AB$ is invertible. Start from $B(I - AB) = (I - BA)B$.`,
R`From $B(I - AB) = (I - BA)B$ we get $(I - BA)^{-1} = B(I - AB)^{-1}B^{-1}$, an explicit inverse provided $B$ and $I - AB$ are invertible. <i>Second approach:</i> If $I - BA$ is not invertible, then $BAx = x$ for some nonzero $x$. Therefore $ABAx = Ax$, or $ABy = y$, and $I - AB$ could not be invertible. (Note that $y = Ax$ is nonzero, from $BAx = x$.)`, 434);
X('1.6', 25, 'Row 1 + row 2 = row 3', R`(Important) If $A$ has row 1 + row 2 = row 3, show that $A$ is not invertible:<br>
(a) Explain why $Ax = (1, 0, 0)$ cannot have a solution.<br>
(b) Which right-hand sides $(b_1, b_2, b_3)$ might allow a solution to $Ax = b$?<br>
(c) What happens to row 3 in elimination?`,
R`(a) In $Ax = (1, 0, 0)$, equation 1 + equation 2 − equation 3 is $0 = 1$. &nbsp; (b) The right-hand sides must satisfy $b_1 + b_2 = b_3$. &nbsp; (c) Row 3 becomes a row of zeros: no third pivot.`, 434);
X('1.6', 26, 'Column 1 + column 2 = column 3', R`If $A$ has column 1 + column 2 = column 3, show that $A$ is not invertible:<br>
(a) Find a nonzero solution $x$ to $Ax = 0$. The matrix is 3 by 3.<br>
(b) Elimination keeps column 1 + column 2 = column 3. Explain why there is no third pivot.`);
X('1.6', 28, 'Inverse of the middle factor', R`If the product $M = ABC$ of three square matrices is invertible, then $A$, $B$, $C$ are invertible. Find a formula for $B^{-1}$ that involves $M^{-1}$ and $A$ and $C$.`);
X('1.6', 29, 'A column of zeros', R`Prove that a matrix with a column of zeros cannot have an inverse.`,
R`If $A$ has a column of zeros, so does $BA$. So $BA = I$ is impossible. There is no $A^{-1}$.`, 434);
X('1.6', 36, 'Gauss-Jordan on a tridiagonal matrix', R`Follow the 3 by 3 text example but with plus signs in $A$. Eliminate above and below the pivots to reduce $[A\ \ I]$ to $[I\ \ A^{-1}]$:
$$[A\ \ I] = \left[\begin{array}{ccc|ccc} 2 & 1 & 0 & 1 & 0 & 0\\ 1 & 2 & 1 & 0 & 1 & 0\\ 0 & 1 & 2 & 0 & 0 & 1 \end{array}\right].$$`);
X('1.6', 38, 'Gauss-Jordan inverses', R`Invert these matrices $A$ by the Gauss-Jordan method starting with $[A\ \ I]$:
$$A = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 3\\ 0 & 0 & 1 \end{bmatrix}\quad\text{and}\quad A = \begin{bmatrix} 1 & 1 & 1\\ 1 & 2 & 2\\ 1 & 2 & 3 \end{bmatrix}.$$`);
X('1.6', 40, 'True or false: invertibility', R`True or false (with a counterexample if false and a reason if true):<br>
(a) A 4 by 4 matrix with a row of zeros is not invertible.<br>
(b) A matrix with 1s down the main diagonal is invertible.<br>
(c) If $A$ is invertible then $A^{-1}$ is invertible.<br>
(d) If $A^{\mathrm T}$ is invertible then $A$ is invertible.`);
X('1.6', 42, 'Pivots and inverse of a pattern matrix', R`Prove that $A$ is invertible if $a \ne 0$ and $a \ne b$ (find the pivots and $A^{-1}$):
$$A = \begin{bmatrix} a & b & b\\ a & a & b\\ a & a & a \end{bmatrix}.$$`);
X('1.6', 45, 'Inverses of block matrices', R`Find and check the inverses (assuming they exist) of these block matrices:
$$\begin{bmatrix} I & 0\\ C & I \end{bmatrix}\qquad \begin{bmatrix} A & 0\\ C & D \end{bmatrix}\qquad \begin{bmatrix} 0 & I\\ I & D \end{bmatrix}.$$`,
R`$\begin{bmatrix} I & 0\\ -C & I \end{bmatrix}$, $\ \begin{bmatrix} A^{-1} & 0\\ -D^{-1}CA^{-1} & D^{-1} \end{bmatrix}$, and $\begin{bmatrix} -D & I\\ I & 0 \end{bmatrix}$.`, 435);
X('1.6', 51, 'Transpose of an inverse', R`(a) The matrix $\big((AB)^{-1}\big)^{\mathrm T}$ comes from $(A^{-1})^{\mathrm T}$ and $(B^{-1})^{\mathrm T}$. In what order?<br>
(b) If $U$ is upper triangular then $(U^{-1})^{\mathrm T}$ is $\underline{\quad}$ triangular.`,
R`$\big((AB)^{-1}\big)^{\mathrm T} = (B^{-1}A^{-1})^{\mathrm T} = (A^{-1})^{\mathrm T}(B^{-1})^{\mathrm T}$; $\ (U^{-1})^{\mathrm T}$ is <i>lower</i> triangular.`, 435);
X('1.6', 52, 'A² = 0 but not AᵀA = 0', R`Show that $A^2 = 0$ is possible but $A^{\mathrm T}A = 0$ is not possible (unless $A$ = zero matrix).`);
X('1.6', 54, 'Transpose of a block matrix', R`When you transpose a block matrix $M = \begin{bmatrix} A & B\\ C & D \end{bmatrix}$ the result is $M^{\mathrm T} = \underline{\qquad}$. Test it. Under what conditions on $A, B, C, D$ is the block matrix symmetric?`);
X('1.6', 56, 'Which products are symmetric?', R`If $A = A^{\mathrm T}$ and $B = B^{\mathrm T}$, which of these matrices are certainly symmetric?<br>
(a) $A^2 - B^2$ &nbsp; (b) $(A + B)(A - B)$ &nbsp; (c) $ABA$ &nbsp; (d) $ABAB$.`);
X('1.6', 59, 'RᵀAR and RᵀR', R`Suppose $R$ is rectangular ($m$ by $n$) and $A$ is symmetric ($m$ by $m$).<br>
(a) Transpose $R^{\mathrm T}AR$ to show its symmetry. What shape is this matrix?<br>
(b) Show why $R^{\mathrm T}R$ has no negative numbers on its diagonal.`,
R`(a) The transpose of $R^{\mathrm T}AR$ is $R^{\mathrm T}A^{\mathrm T}R^{\mathrm{TT}} = R^{\mathrm T}AR$ = $n$ by $n$. &nbsp; (b) $(R^{\mathrm T}R)_{jj}$ = (column $j$ of $R$) · (column $j$ of $R$) = length squared of column $j$.`, 435);

window.SITE.add(ch);
})();

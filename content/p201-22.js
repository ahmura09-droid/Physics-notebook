/* PHYS 201 · Chapter 22. Theory: Young & Freedman 15e, Ch. 22 (pp. 718–738). Problems: Serway & Jewett 9e, Ch. 24.
   Solution sources: "Phys 201 genel not" pp. 15–25 (Notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_22 = {
  course: 'p201', id: '22',
  title: "Gauss's Law",
  source: "Theory: Young & Freedman, University Physics 15e, Chapter 22 (pp. 718–738). Problems: Serway & Jewett 9e, Chapter 24 \"Gauss's Law\".",
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 24, from a warm-up example to a hard problem, one per problem type',
  problemBook: 'Serway 24',
  pfx: '24.',
  equations: {
    '22.1': { tex: R`\Phi_E = EA\cos\phi`, desc: R`Electric flux of a uniform field $\vec E$ through a flat area $A$; $\phi$ is the angle between $\vec E$ and the normal to the surface. Unit: N·m²/C.`, sec: 's2' },
    '22.2': { tex: R`\Phi_E = E_\perp A`, desc: R`Same flux written with the field component perpendicular to the surface, $E_\perp = E\cos\phi$.`, sec: 's2' },
    '22.3': { tex: R`\Phi_E = \vec E\cdot\vec A`, desc: R`Flux of a uniform field through a flat surface as a scalar product with the vector area $\vec A$.`, sec: 's2' },
    '22.4': { tex: R`\vec A = A\,\hat n`, desc: R`Vector area: magnitude $A$, direction along the unit normal $\hat n$. For a closed surface, $\hat n$ always points <b>outward</b>.`, sec: 's2' },
    '22.5': { tex: R`\Phi_E = \int E\cos\phi\,dA = \int E_\perp\,dA = \int \vec E\cdot d\vec A`, desc: R`General definition of electric flux: a surface integral, used when $\vec E$ varies or the surface is curved.`, sec: 's2' },
    '22.6': { tex: R`\Phi_E = E\,(4\pi R^2) = \frac{1}{4\pi\epsilon_0}\frac{q}{R^2}\,(4\pi R^2) = \frac{q}{\epsilon_0}`, desc: R`Flux of a point charge through a sphere centered on it. The result does not depend on the radius $R$.`, sec: 's3' },
    '22.7': { tex: R`\Phi_E = \oint \vec E\cdot d\vec A = \frac{q}{\epsilon_0}`, desc: R`The flux of a point charge through <b>any</b> closed surface around it is $q/\epsilon_0$; if the charge is outside, the flux is zero.`, sec: 's3' },
    '22.8': { tex: R`\Phi_E = \oint \vec E\cdot d\vec A = \frac{Q_{\text{encl}}}{\epsilon_0}`, desc: R`<b>Gauss's law:</b> the total flux through a closed surface equals the total enclosed charge divided by $\epsilon_0$.`, sec: 's3' },
    '22.9': { tex: R`\Phi_E = \oint E\cos\phi\,dA = \oint E_\perp\,dA = \oint \vec E\cdot d\vec A = \frac{Q_{\text{encl}}}{\epsilon_0}`, desc: R`Gauss's law written out in its equivalent forms.`, sec: 's3' },
    '22.10': { tex: R`E_\perp = \frac{\sigma}{\epsilon_0}`, desc: R`Field just outside the surface of a conductor with surface charge density $\sigma$; the field is perpendicular to the surface.`, sec: 's5' }
  },
  sections: [
{ id: 's1', title: '22.1 Charge and electric flux', pages: '718–720', html: R`
<p>In Chapter 21 we asked: given the charges, what is the field? Gauss's law turns the question around: <b>if we know the field on a closed surface, what charge is inside?</b></p>
<p>A closed surface (a "box") divides space into an inside and an outside. Think of the field lines as a flow: field pointing <b>out</b> of the surface is counted positive, field pointing <b>in</b> is negative. This "flow" is the <b>electric flux</b> $\Phi_E$.</p>
<div class="box"><ul>
<li>Positive charge inside → net <b>outward</b> flux. Negative charge inside → net <b>inward</b> flux.</li>
<li>No net charge inside → net flux is zero (field lines that enter also leave).</li>
<li>Charges <b>outside</b> the box give zero net flux.</li>
<li>Doubling the enclosed charge doubles the flux; the size of the box does not matter.</li>
</ul></div>
<p>These qualitative facts are exactly what Gauss's law makes precise in Section 22.3.</p>
` },
{ id: 's2', title: '22.2 Calculating electric flux', pages: '720–724', html: R`
<h3>Flat surface, uniform field</h3>
<p>The flux grows with the field strength, the area, and how directly the field passes through the surface. If $\phi$ is the angle between $\vec E$ and the normal to the surface:</p>
@@E:22.1@@
@@E:22.2@@
<p>Only the component perpendicular to the surface counts. $\phi=0$: maximum flux $EA$. $\phi=90^\circ$: field parallel to the surface, zero flux.</p>
<p>Introduce the <b>vector area</b> to write this compactly:</p>
@@E:22.4@@
@@E:22.3@@
<div class="box tip"><p><b>Sign:</b> a flat open surface has two possible normals, so pick one and stay with it. For a <b>closed</b> surface always take $\hat n$ pointing <b>outward</b>: outward flux is positive, inward flux is negative.</p></div>
<h3>General surface</h3>
<p>If $\vec E$ is not uniform or the surface is curved, split the surface into small pieces $dA$ and add up:</p>
@@E:22.5@@
<div class="box ex"><p><b>Example 22.1 (Book p.723):</b> disk of radius 0.10 m, normal at $30^\circ$ to $E = 2.0\times10^3$ N/C: $\Phi_E = EA\cos30^\circ = 54$ N·m²/C.</p>
<p><b>Example 22.2 (Book p.724):</b> a cube in a uniform field: the flux through each face can be nonzero, but the total through the closed cube is <b>zero</b>, since no charge is inside.</p>
<p><b>Example 22.3 (Book p.724):</b> sphere of radius 0.20 m around $q = 3.0\ \mu$C: $\Phi_E = E\cdot4\pi r^2 = 3.4\times10^5$ N·m²/C, the same for any radius.</p></div>
` },
{ id: 's3', title: "22.3 Gauss's law", pages: '724–729', html: R`
<h3>Point charge inside a sphere</h3>
<p>On a sphere of radius $R$ centered on a point charge, $\vec E$ is perpendicular to the surface and has the same magnitude everywhere, so:</p>
@@E:22.6@@
<p>$E$ falls as $1/R^2$ while the area grows as $R^2$, so the flux is the same for every sphere: every field line that crosses one sphere crosses the others too.</p>
<h3>Any closed surface</h3>
<p>Each piece of an arbitrary surface subtends a solid angle at the charge; the piece $dA\cos\phi$ projects onto the sphere, so the flux through it is the same as through the matching piece of a sphere. Therefore:</p>
@@E:22.7@@
<p>If the charge is <b>outside</b> the surface, every line that enters also leaves, and the total flux is zero.</p>
<h3>General form</h3>
<p>For many charges, superposition adds their fields, so the fluxes add too. Only the enclosed charges count:</p>
@@E:22.8@@
@@E:22.9@@
<div class="box"><p><b>Gauss's law.</b> The total electric flux through any closed surface (a <b>Gaussian surface</b>) equals the total net charge inside the surface divided by $\epsilon_0$.</p>
<p>The Gaussian surface is imaginary: it does not have to be a real object. Charges outside it change $\vec E$ on the surface but not the <b>total</b> flux.</p></div>
<div class="box ex"><p><b>Conceptual Example 22.4 (Book p.728):</b> surfaces enclosing $+q$, $-q$, both, or none have flux $q/\epsilon_0$, $-q/\epsilon_0$, 0 and 0. The shape of the surface never matters.</p></div>
` },
{ id: 's4', title: "22.4 Applications of Gauss's law", pages: '729–735', html: R`
<p>Gauss's law holds for every distribution, but it only <b>gives E easily</b> when there is enough symmetry for $E$ to come out of the integral.</p>
<h3>Problem-solving strategy (Book p.729)</h3>
<ol>
<li>Identify the symmetry: spherical, cylindrical, or planar.</li>
<li>Choose a Gaussian surface through the point where you want $\vec E$, on which $E$ is constant and $\perp$ to the surface (or $\parallel$ to it, giving zero flux).</li>
<li>Compute $\oint \vec E\cdot d\vec A$ in terms of the unknown $E$.</li>
<li>Find $Q_{\text{encl}}$: for a volume charge, $Q_{\text{encl}} = \int\rho\,dV$.</li>
<li>Set flux $= Q_{\text{encl}}/\epsilon_0$ and solve for $E$.</li>
</ol>
<h3>Standard results</h3>
<table class="tbl">
<tr><th>Charge distribution</th><th>Point in field</th><th>Field magnitude</th></tr>
<tr><td>Point charge $q$</td><td>distance $r$</td><td>$\dfrac{1}{4\pi\epsilon_0}\dfrac{q}{r^2}$</td></tr>
<tr><td>Charge $q$ on a conducting sphere, radius $R$</td><td>outside, $r>R$</td><td>$\dfrac{1}{4\pi\epsilon_0}\dfrac{q}{r^2}$</td></tr>
<tr><td></td><td>inside, $r\lt R$</td><td>$0$</td></tr>
<tr><td>Infinite line, charge per length $\lambda$</td><td>distance $r$</td><td>$\dfrac{\lambda}{2\pi\epsilon_0 r}$</td></tr>
<tr><td>Infinite conducting cylinder, radius $R$</td><td>outside, $r>R$</td><td>$\dfrac{\lambda}{2\pi\epsilon_0 r}$</td></tr>
<tr><td>Solid insulating sphere, radius $R$, uniform charge $Q$</td><td>outside, $r>R$</td><td>$\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{r^2}$</td></tr>
<tr><td></td><td>inside, $r\lt R$</td><td>$\dfrac{1}{4\pi\epsilon_0}\dfrac{Qr}{R^3}$</td></tr>
<tr><td>Infinite sheet, charge per area $\sigma$</td><td>any point</td><td>$\dfrac{\sigma}{2\epsilon_0}$</td></tr>
<tr><td>Two oppositely charged conducting plates</td><td>between the plates</td><td>$\dfrac{\sigma}{\epsilon_0}$</td></tr>
<tr><td>Charged conductor</td><td>just outside</td><td>$\dfrac{\sigma}{\epsilon_0}$</td></tr>
</table>
<div class="box ex"><p><b>Example 22.5 (Book p.730), conducting sphere:</b> Gaussian sphere of radius $r$: $E\cdot4\pi r^2 = q/\epsilon_0$ outside; inside there is no enclosed charge, so $E=0$. Outside, the sphere acts like a point charge at its center.</p>
<p><b>Example 22.6 (Book p.731), line charge:</b> coaxial cylinder of radius $r$, length $l$. The end caps give zero flux ($\vec E$ parallel to them): $E\cdot2\pi rl = \lambda l/\epsilon_0$.</p>
<p><b>Example 22.7 (Book p.731), infinite sheet:</b> a cylinder ("pillbox") crossing the sheet, with end caps of area $A$: $2EA = \sigma A/\epsilon_0$, so $E = \sigma/2\epsilon_0$, independent of distance.</p>
<p><b>Example 22.8 (Book p.732), two plates:</b> between the plates the two sheets' fields add ($\sigma/\epsilon_0$); outside they cancel (0).</p>
<p><b>Example 22.9 (Book p.732), uniformly charged sphere:</b> $\rho = Q/\tfrac43\pi R^3$. Inside, $Q_{\text{encl}} = Q\,r^3/R^3$, so $E = \dfrac{Qr}{4\pi\epsilon_0R^3}$: it grows linearly from 0 at the center to its maximum at $r=R$, then falls as $1/r^2$.</p>
<p><b>Example 22.10 (Book p.733):</b> if $E$ is known on a sphere, $Q = \epsilon_0 E\,4\pi r^2$ gives the charge inside, which is Gauss's law used "backwards".</p></div>
` },
{ id: 's5', title: '22.5 Charges on conductors', pages: '735–738', html: R`
<p>In <b>electrostatic equilibrium</b> (no charges moving), $\vec E = 0$ everywhere inside the material of a conductor; otherwise the free charges would move.</p>
<div class="box"><ul>
<li>Take a Gaussian surface just inside the conductor's surface: $E=0$ on it, so $Q_{\text{encl}}=0$. Any <b>excess charge sits on the outer surface</b>.</li>
<li><b>Cavity with no charge:</b> no charge on the cavity wall, and $E=0$ inside the cavity. This is the principle of <b>electrostatic shielding</b> (Faraday cage).</li>
<li><b>Cavity containing charge $q$:</b> a charge $-q$ is induced on the cavity wall. If the conductor has total charge $Q$, the outer surface carries $Q+q$.</li>
</ul></div>
<div class="box ex"><p><b>Conceptual Example 22.11 (Book p.734):</b> conductor with total charge $+7$ nC and a $-5$ nC point charge in its cavity: the cavity wall has $+5$ nC and the outer surface $+2$ nC.</p></div>
<h3>Field at the surface of a conductor</h3>
<p>Just outside a conductor $\vec E$ is perpendicular to the surface (a tangential component would push the charges along the surface). A small pillbox half inside the conductor has flux only through its outer face, $E_\perp A = \sigma A/\epsilon_0$:</p>
@@E:22.10@@
<p>This is twice the field of an isolated sheet: the field inside the conductor is zero, so all the flux leaves through one side.</p>
<div class="box ex"><p><b>Example 22.12 (Book p.737), the earth:</b> with $E\approx150$ N/C pointing down near the surface, $\sigma = \epsilon_0E_\perp = -1.33\times10^{-9}$ C/m², and the earth's total charge is about $-6.8\times10^5$ C.</p></div>
` }
  ],
  problems: []
};
})();

---
title: The ball on the ramp
subtitle: Why the first problem in mechanics is the logo
date: 2026-12-02
---

*Sample post showing what the blog can render: inline and display maths, a definition, a proof, a list and a commutative diagram.*

A ball of mass $m$ rests on a ramp tilted by an angle $\theta$. Gravity pulls straight down with force $mg$, the ramp pushes back along its normal, and what is left over points along the slope:

$$
F_\parallel = mg\sin\theta, \qquad a = g\sin\theta .
$$

**<u>Definition:</u>** A *symmetry* of a system is a transformation that leaves its equations of motion unchanged.

On a flat floor, sliding the ball sideways is a symmetry. Tilt the floor and it isn't anymore: the slope picks out a direction, and the ball rolls that way.

***Proof:*** that the tilted floor has no translation symmetry along the slope: the potential energy $V = mg\,x\sin\theta$ changes with $x$.

$$
\begin{equation}\tag*{$\Box$}\end{equation}
$$

The same story in a picture:

$$
\xymatrix{ \text{flat floor} \ar[r]^{\text{tilt}} \ar[d]_{\text{shift}} & \text{ramp} \ar[d]^{\text{roll}} \\ \text{flat floor} \ar[r]_{\text{tilt}} & \text{ramp} }
$$

Three things worth noticing:

1. The acceleration doesn't depend on $m$.
2. At $\theta = 0$ every position is an equilibrium.
3. At $\theta \neq 0$ there are none.

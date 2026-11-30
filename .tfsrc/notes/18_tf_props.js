{
  key: 'tf_props', area: 'heat', num: '18', week: 'Weeks 9–11',
  name: 'Phase Change and Property Tables',
  triggers: 'R-134a or water (steam) · "determine the phase / state" · saturated liquid / saturated vapour / saturated mixture / compressed (subcooled) liquid / superheated vapour · quality x · v_f, v_g, v_fg · Table A-4/5/6/7 (water), A-11/12/13 (R-134a) · rigid tank (constant v) · piston–cylinder at constant pressure · "complete this table" · interpolate / double interpolation · P-v or T-v sketch with the saturation lines · "superheated by X °C" / "subcooled by X °C"',
  sections: [
    {
      num: '', title: 'Revision Objectives — Phase Change and Property Tables',
      blocks: [
        ['check', 'By the end of this topic you should be able to', [
          R`Define a **pure substance** and say why a liquid–vapour mixture of water is one but liquid air is not.`,
          R`Define **latent heat** (of fusion, of vaporisation) and explain why phase change is critical to heat-pump operation.`,
          R`Describe the five states met when a liquid is heated at constant pressure — **compressed liquid, saturated liquid, saturated mixture, saturated vapour, superheated vapour** — and place them on T-v, P-v, T-s and P-h diagrams relative to the **saturation dome** and **critical point**.`,
          R`Explain why refrigerants need **property tables** rather than the ideal-gas law, and pick the right table (A-4 to A-7 water, A-11 to A-13 R-134a) by asking: what substance, what phase, what information am I given?`,
          R`Use $f$, $g$, $fg$ subscripts; define **quality** $x = m_{vapour}/m_{total}$ and use $y_{avg} = y_f + x\,y_{fg}$ (and its inverse) for $v$, $u$, $h$, $s$.`,
          R`Recognise **superheated vapour** and **compressed liquid** from the comparisons $T$ vs $T_{sat}$, $P$ vs $P_{sat}$, $y$ vs $y_f$ / $y_g$, and approximate a compressed liquid by $y \approx y_f$ **at the given temperature**.`,
          R`Interpolate linearly (single and double interpolation) and handle "superheated / subcooled by X °C".`,
          R`Solve rigid-tank and constant-pressure piston–cylinder problems and sketch them on P-v / T-v diagrams.`
        ]]
      ]
    },
    {
      num: '18.1', title: 'Pure Substances, Phases and Latent Heat',
      blocks: [
        ['para', R`A **pure substance** has a **fixed chemical composition throughout** (it is homogeneous). It can be a single element or compound ($\text{N}_2$, $\text{O}_2$, $\text{CO}_2$, $\text{H}_2\text{O}$, R-134a), or a **mixture**, provided the mixture is homogeneous. Air (78% nitrogen, 21% oxygen, 0.9% argon, 0.04% CO₂, 0.16% other gases) counts as a pure substance while it is all gas.`],
        ['para', R`A pure substance can be a **mixture of phases**, provided every phase has the **same chemical composition**. Liquid water with water vapour above it is a pure substance. **Liquid air with gaseous air above it is not**, because its components vaporise at different temperatures, so the liquid and the vapour have different compositions.`],
        ['para', R`Substances have three principal phases (solid, liquid, gas), and there can be several phases within these (water ice, for example, has many crystalline phases; Hansen, 2021).`],
        ['list', 'Energy and phase changes (lecture 2.1):', false, [
          R`**Solids and liquids** experience **small** volume changes on heating.`,
          R`**Gases** experience **very large** volume changes on heating.`,
          R`**Large amounts of energy must be released** before a gas can condense or freeze.`
        ]],
        ['para', R`**Latent heat** is the amount of energy absorbed or released during a phase-change process, at constant temperature:`],
        ['list', null, false, [
          R`**Latent heat of fusion:** energy absorbed or released during **melting or freezing** (solid ↔ liquid).`,
          R`**Latent heat of vaporisation:** energy absorbed or released during **vaporisation or condensation** (liquid ↔ gas). In the tables this is $h_{fg}$, the **enthalpy of vaporisation**.`
        ]],
        ['svg', 'tf_pr_heating_curve', 'Lecture 2.1: temperature against heat added for a substance heated at constant pressure. Sloped parts are sensible heating of solid, liquid and gas; the flat parts are phase changes, where heat goes in at constant temperature (latent heat of fusion while melting, latent heat of vaporisation while boiling).'],
        ['warn', 'Key Insight', [
          R`**Phase changes are critical to heat-pump operation.** In the evaporator the refrigerant boils, absorbing its large latent heat from the cold surroundings; in the condenser it condenses, releasing that latent heat to the heated space. A lot of energy moves with very little temperature change.`
        ]]
      ]
    },
    {
      num: '18.2', title: 'Phase-Change Processes at Constant Pressure',
      blocks: [
        ['para', R`Imagine water in a piston–cylinder held at constant pressure (the piston's weight) and heat it slowly. It passes through five states (lecture 2.1):`],
        ['svg', 'tf_pr_tv_process', 'Lecture 2.1: heating at constant pressure on a T-v diagram. 1 compressed liquid → 2 saturated liquid → 3 saturated liquid–vapour mixture → 4 saturated vapour → 5 superheated vapour. Between 2 and 4 the temperature stays at T_sat (100 °C for water at 1 atm).'],
        ['list', null, true, [
          R`**Compressed (or subcooled) liquid:** 100% liquid, **not about to vaporise**, **below** $T_{sat}$.`,
          R`**Saturated liquid:** 100% liquid, **about to vaporise**, **at** $T_{sat}$.`,
          R`**Saturated liquid–vapour mixture:** saturated liquid and saturated vapour **coexist**, at $T_{sat}$.`,
          R`**Saturated vapour:** 100% vapour, **about to condense**, at $T_{sat}$.`,
          R`**Superheated vapour:** 100% vapour, **not about to condense**, **above** $T_{sat}$.`
        ]],
        ['para', R`For states 2 to 4 the substance is at the **saturation temperature**. Two definitions:`],
        ['list', null, false, [
          R`**Saturation temperature** $T_{sat}$: the temperature at which a pure substance changes phase (at a given pressure).`,
          R`**Saturation pressure** $P_{sat}$: the pressure at which a pure substance changes phase (at a given temperature).`
        ]],
        ['warn', 'Key Insight', [
          R`At **states 2, 3 and 4** we know the substance is on the saturation line, so $P_{sat}$ **or** $T_{sat}$ alone fixes the saturated-liquid and saturated-vapour properties: look them up in a saturation table. At **states 1 and 5** we need **more information** than just $P$ or $T$ (two independent properties).`,
          R`Inside the mixture region, **T and P are not independent**: fixing one fixes the other. That is why a mixture also needs the quality (18.5).`
        ]]
      ]
    },
    {
      num: '18.3', title: 'The Saturation Dome and Property Diagrams',
      blocks: [
        ['para', R`Repeat the constant-pressure heating at different pressures. At higher pressure the substance boils at a higher temperature and the mixture line gets shorter. Joining up all the saturated-liquid points and all the saturated-vapour points gives the **saturation dome** (lecture 2.1, numbers shown are for water):`],
        ['svg', 'tf_pr_dome_tv', 'Lecture 2.1: T-v diagram of a pure substance. The saturated-liquid line (left) and saturated-vapour line (right) meet at the critical point. Left of the dome: compressed liquid; under the dome: saturated liquid–vapour mixture; right: superheated vapour. Constant-pressure lines rise, run flat across the dome, then rise again; the flat part shortens as pressure rises.'],
        ['para', R`**Critical point:** the point at which the saturated-liquid and saturated-vapour states are **identical**. Above it there is no distinct boiling.`],
        ['para', R`The same three regions appear on every property diagram, with the dome drawn in each:`],
        ['svg', 'tf_pr_diagrams', 'Lecture 2.1: P-v, T-s and P-h diagrams of a pure substance with the compressed (subcooled) liquid, saturated liquid–vapour and superheated vapour regions. On P-v the isotherms run flat under the dome; on P-h a constant-pressure process is a horizontal line, which is why refrigeration engineers like P-h charts.'],
        ['warn', 'When to use', [
          R`**T-v / P-v:** tank and piston–cylinder problems (Problem Sheet 2). A **rigid tank** is a **vertical** line on P-v and T-v (constant $v$); a free piston at constant pressure is a horizontal line on P-v.`,
          R`**T-s and P-h:** cycles (topics 19–20). Isentropic processes are vertical on T-s; throttling (constant $h$) is vertical on P-h.`
        ]]
      ]
    },
    {
      num: '18.4', title: 'Why Property Tables? Choosing the Right Table',
      blocks: [
        ['para', R`**Air** can be treated as an ideal gas with negligible error. The **ideal-gas model cannot be applied to heat-pump refrigerants**:`],
        ['list', null, false, [
          R`it does not describe **phase transitions**;`,
          R`it only applies to **gases**;`,
          R`it fails for **heavy gases** (like R-134a vapour near saturation).`
        ]],
        ['para', R`Instead we use **property tables**, which list the measured thermodynamic properties of a substance. The course tables (from Çengel & Boles) are:`],
        ['html', '<table style="border-collapse:collapse;width:100%;max-width:620px;font-size:13.5px;margin:4px 0"><thead><tr style="text-align:left;color:var(--k8C8273)"><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Region</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Water</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Refrigerant-134a</th></tr></thead><tbody>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Saturated, entered by <b>temperature</b></td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>A-4</b></td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>A-11</b></td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Saturated, entered by <b>pressure</b></td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>A-5</b></td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>A-12</b></td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Superheated vapour</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>A-6</b></td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>A-13</b></td></tr>'
          + '<tr><td style="padding:6px 10px">Compressed liquid</td><td style="padding:6px 10px"><b>A-7</b> (5, 10, 15, 20, 30, 50 MPa only)</td><td style="padding:6px 10px"><b>none</b>: use A-11, y ≈ y<sub>f</sub> at the given T</td></tr>'
          + '</tbody></table>'],
        ['svg', 'tf_pr_table_map', 'Lectures 2.2–2.4: which table for which state. States on the saturation line (sat. liquid, mixture, sat. vapour) use the saturation tables A-4/5 or A-11/12; superheated vapour uses A-6 or A-13; compressed liquid uses A-7 for water, or A-11 (saturated liquid at the given temperature) for R-134a.'],
        ['para', R`**The three questions** (asked on every course slide before opening a table):`],
        ['list', null, true, [
          R`**What is the substance?** (water or R-134a)`,
          R`**What phase is it in?** If you don't know, **start at the saturation table** and compare (see the rules below).`,
          R`**What information am I given?** A temperature → the T-entered table (A-4 / A-11); a pressure → the P-entered table (A-5 / A-12).`
        ]],
        ['html', '<table style="border-collapse:collapse;width:100%;max-width:680px;font-size:13.5px;margin:4px 0"><thead><tr style="text-align:left;color:var(--k8C8273)"><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Given</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Compressed liquid</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Saturated mixture</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Superheated vapour</th></tr></thead><tbody>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">P and T</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">T &lt; T<sub>sat</sub>@P (or P &gt; P<sub>sat</sub>@T)</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">T = T<sub>sat</sub>: need one more property</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">T &gt; T<sub>sat</sub>@P (or P &lt; P<sub>sat</sub>@T)</td></tr>'
          + '<tr><td style="padding:6px 10px">P or T, plus y = v, u, h or s</td><td style="padding:6px 10px">y &lt; y<sub>f</sub></td><td style="padding:6px 10px">y<sub>f</sub> ≤ y ≤ y<sub>g</sub></td><td style="padding:6px 10px">y &gt; y<sub>g</sub></td></tr>'
          + '</tbody></table>'],
        ['warn', 'Note', [
          R`The lectures quote these as numbered videos (4.3 to 4.5 on Blackboard), with spoiler-free PDFs and pop-up quizzes. Have the **property tables** open whenever you practise: the exam gives you the same tables.`
        ]],
        ['ex', 'Practice (lecture 2.2 and the live-session quizzes) — which table?', [
          ['t', R`Which property table would you use for: (A) saturated liquid R-134a, given the temperature; (B) saturated vapour R-134a, given the pressure; (C) saturated liquid water, given the temperature; (D) saturated water vapour, given the pressure; (E) R-134a at 30 °C with $u = 170$ kJ/kg; (F) subcooled R-134a, given the temperature; (G) water at 150 °C and 0.3 MPa?`],
          ['ans'],
          ['t', R`(A) **A-11**, read the $f$ column. (B) **A-12**, read the $g$ column. (C) **A-4**, $f$ column. (D) **A-5**, $g$ column.`],
          ['t', R`(E) **A-11** at 30 °C: $u_f = 92.93 < 170 < u_g = 246.14$ kJ/kg, so it is a **saturated mixture**.`],
          ['t', R`(F) There is no compressed-liquid table for R-134a, so treat it as a saturated liquid **at the given temperature**: **A-11**, $y \approx y_f@T$. (If you were only given the pressure of a subcooled liquid you would not have enough information: you also need its temperature, e.g. from "subcooled by X °C".)`],
          ['t', R`(G) A-5 at 300 kPa: $T_{sat} = 133.52$ °C < 150 °C, so **superheated** (or A-4 at 150 °C: $P_{sat} = 476.16$ kPa > 300 kPa, superheated). Use **A-6**.`]
        ]]
      ]
    },
    {
      num: '18.5', title: 'Saturated Liquid and Saturated Vapour (States 2 and 4)',
      blocks: [
        ['para', R`The saturation tables give properties on the two saturation lines. The subscripts are always:`],
        ['list', null, false, [
          R`$f$ = **saturated liquid** (e.g. $v_f$, $u_f$, $h_f$, $s_f$);`,
          R`$g$ = **saturated vapour** ($v_g$, $u_g$, $h_g$, $s_g$);`,
          R`$fg$ = the **difference** between the vapour and liquid values, e.g. $v_{fg} = v_g - v_f$. $h_{fg}$ is the **enthalpy of vaporisation** (the latent heat).`
        ]],
        ['disp', R`y_{fg} = y_g - y_f \qquad (y = v,\ u,\ h,\ s) \tag{18.1}`],
        ['ex', 'Practice (lecture 2.2) — saturated liquid in a rigid tank', [
          ['t', R`A rigid tank contains 50 kg of saturated liquid R-134a at 20 °C. Determine the pressure in the tank (kPa) and the volume of the tank (m³).`],
          ['ans'],
          ['t', R`R-134a, saturated liquid, given $T$ → **Table A-11**, $f$ column. Being saturated, the pressure must be the saturation pressure:`],
          ['m', R`P = P_{sat}@20\,{}^\circ\text{C} = 572.07\ \text{kPa} \qquad v = v_f@20\,{}^\circ\text{C} = 0.0008161\ \text{m}^3/\text{kg}`],
          ['m', R`V = mv = 50\times0.0008161 = 0.0408\ \text{m}^3`]
        ]],
        ['eq', [
          ['Difference property', R`y_{fg} = y_g - y_f`, '[same as y]', 'h_fg = enthalpy (latent heat) of vaporisation.']
        ]]
      ]
    },
    {
      num: '18.6', title: 'Saturated Liquid–Vapour Mixtures and Quality (State 3)',
      blocks: [
        ['para', R`A vaporising substance is a mixture of saturated liquid and saturated vapour. To analyse it we must know **how much of each** there is, so we define a new property, the **quality**:`],
        ['disp', R`x = \frac{m_{vapour}}{m_{total}}, \qquad m_{total} = m_{liquid} + m_{vapour} = m_f + m_g \tag{18.2}`],
        ['list', null, false, [
          R`Quality applies to **saturated mixtures only**.`,
          R`Saturated liquid: $x = 0$; saturated vapour: $x = 1$.`,
          R`Quality is an **intensive** property (it does not depend on how much substance there is).`
        ]],
        ['deriv', 'Mixture properties from the quality (lecture 2.3)', [
          ['t', R`The total volume is the volume of the liquid plus the volume of the vapour:`],
          ['m', R`m_{tot}v_{avg} = m_fv_f + m_gv_g \;\Rightarrow\; v_{avg} = \frac{m_f}{m_{tot}}v_f + \frac{m_g}{m_{tot}}v_g`],
          ['t', R`With $m_f = m_{tot} - m_g$ and $x = m_g/m_{tot}$:`],
          ['m', R`v_{avg} = \frac{m_{tot} - m_g}{m_{tot}}v_f + \frac{m_g}{m_{tot}}v_g = (1 - x)v_f + xv_g = v_f + x(v_g - v_f)`],
          ['m', R`v_{avg} = v_f + x\,v_{fg}`],
          ['t', R`The same reasoning applies to **every specific property**, so $u$, $h$ and $s$ follow the same rule.`]
        ]],
        ['disp', R`y_{avg} = y_f + x\,y_{fg} \qquad (y = v,\ u,\ h,\ s) \tag{18.3}`],
        ['disp', R`x = \frac{y_{avg} - y_f}{y_{fg}} \tag{18.4}`],
        ['svg', 'tf_pr_quality', 'Lecture 2.3 "Does this make sense?": on a constant-pressure line across the dome, v_avg sits a fraction x of the way from v_f to v_g. The distance from the liquid line is x·v_fg; the whole width is v_fg.'],
        ['warn', 'Key Insight', [
          R`A saturated mixture can be treated as **one homogeneous mixture** whose properties lie **between** those of the saturated liquid and the saturated vapour, weighted by mass. If your $x$ comes out below 0 or above 1, the state is **not** a mixture: go back and check the phase.`
        ]],
        ['ex', 'Practice (lecture 2.3) — saturated mixture in an 80 L vessel', [
          ['t', R`An 80 L vessel contains a saturated mixture of 4 kg of R-134a at 160 kPa. Determine (A) the temperature in K (nearest whole number), (B) the quality (2 d.p.), (C) the specific enthalpy (kJ/kg, nearest whole number).`],
          ['ans'],
          ['t', R`R-134a, saturated mixture, given $P$ → **Table A-12** at 160 kPa: $T_{sat} = -15.60$ °C, $v_f = 0.0007437$, $v_g = 0.12348$ m³/kg, $h_f = 31.21$, $h_{fg} = 209.90$ kJ/kg.`],
          ['m', R`\text{(A)}\quad T = T_{sat}@160\ \text{kPa} = -15.60\,{}^\circ\text{C} = 257.55\ \text{K} \approx 258\ \text{K}`],
          ['m', R`\text{(B)}\quad v_{avg} = \frac{V}{m} = \frac{0.080}{4} = 0.02\ \text{m}^3/\text{kg} \qquad x = \frac{0.02 - 0.0007437}{0.12348 - 0.0007437} = 0.157 \approx 0.16`],
          ['m', R`\text{(C)}\quad h_{avg} = h_f + xh_{fg} = 31.21 + 0.157\times209.90 = 64\ \text{kJ/kg}`],
          ['t', R`**Note:** the slide shows $x = 0.16$ but its answer of 64 kJ/kg uses the unrounded 0.157. Substituting the rounded 0.16 gives 64.8, i.e. 65 kJ/kg. Carry unrounded values through and round only the final answer. (The slide also prints $v_f = 0.0007473$; the table value is 0.0007437, which changes nothing at this precision.)`]
        ]],
        ['eq', [
          ['Quality', R`x = \frac{m_{vapour}}{m_{total}}`, '[–]', '0 = sat. liquid, 1 = sat. vapour; mixtures only.'],
          ['Mixture property', R`y_{avg} = y_f + x\,y_{fg}`, '[as y]', 'For v, u, h, s.'],
          ['Quality from a property', R`x = \frac{y_{avg} - y_f}{y_{fg}}`, '[–]', 'Usually from v = V/m or from h after throttling.']
        ]]
      ]
    },
    {
      num: '18.7', title: 'Superheated Vapour and Compressed Liquid (States 5 and 1)',
      blocks: [
        ['para', R`**Superheated vapour** lies to the right of the saturated-vapour line. Compared with a saturated vapour it has:`],
        ['list', null, false, [
          R`higher temperature for a given $P$: $T > T_{sat}$;`,
          R`higher specific volume, internal energy and enthalpy: $v > v_g$, $u > u_g$, $h > h_g$;`,
          R`**lower pressure** for a given $T$: $P < P_{sat}$.`
        ]],
        ['para', R`Superheated tables (A-6, A-13) are blocks, one per pressure (with $T_{sat}$ in brackets), listing $v$, $u$, $h$, $s$ against temperature. The first row of each block is the saturated vapour.`],
        ['para', R`**Compressed (subcooled) liquid** lies to the left of the saturated-liquid line. Compared with a saturated liquid it has lower $T$ for a given $P$ ($T < T_{sat}$), lower $v$, $u$, $h$ ($v < v_f$ …) and **higher pressure** for a given $T$ ($P > P_{sat}$).`],
        ['para', R`Compressed-liquid properties are **relatively independent of pressure**. So when there is no compressed-liquid data (always for R-134a; for water at pressures not in A-7), **treat it as a saturated liquid at the given temperature, not the given pressure** (A-11 / A-4, not A-12 / A-5):`],
        ['disp', R`y \cong y_f@T \qquad (y = v,\ u,\ h) \tag{18.5}`],
        ['para', R`An enthalpy correction is available at low to moderate pressures but is **neglected in this course**.`],
        ['ex', 'Live session 2, Task 2 — why the temperature table?', [
          ['t', R`Water is at 80 °C and 5 MPa. Find its specific internal energy using (a) the compressed-liquid table, (b) the saturated-liquid table at 80 °C, (c) the saturated-liquid table at 5 MPa. Find the percentage error of (b) and (c) relative to (a). Which approximation is better, and why?`],
          ['ans'],
          ['m', R`\text{(a) A-7: } u = 333.82\ \text{kJ/kg} \qquad \text{(b) A-4: } u_f@80\,{}^\circ\text{C} = 334.97 \qquad \text{(c) A-5: } u_f@5\ \text{MPa} = 1148.1`],
          ['m', R`\text{error (b)} = \frac{334.97 - 333.82}{333.82} = 0.34\% \qquad \text{error (c)} = \frac{1148.1 - 333.82}{333.82} = 244\%`],
          ['t', R`Using the **temperature** is far better: a liquid's properties depend almost entirely on its temperature, while 5 MPa corresponds to a saturated liquid at 264 °C, a completely different state.`]
        ]],
        ['warn', 'When to use', [
          R`**"Superheated by X °C":** $T = T_{sat}@P + X$. **"Subcooled by X °C":** $T = T_{sat}@P - X$, then use $y \approx y_f@T$. Example (live session 3): R-134a at 800 kPa superheated by 5 °C is at $31.31 + 5 = 36.3$ °C.`,
          R`If you are told only that a liquid is subcooled and its **pressure** (no temperature, no "by X °C"), you cannot fix its state: you only know $T < T_{sat}@P$ (e.g. below −26.37 °C at 100 kPa for R-134a).`
        ]],
        ['ex', 'Practice (lecture 2.4) — superheated water', [
          ['t', R`Determine the specific internal energy of water at 100 kPa and 200 °C.`],
          ['ans'],
          ['t', R`Water; phase unknown; given both $T$ and $P$, so start with either saturation table. A-4 at 200 °C: $P_{sat} = 1554.9$ kPa. Since $P = 100\ \text{kPa} < P_{sat}$, it is **superheated** → **Table A-6** at 0.10 MPa, 200 °C:`],
          ['m', R`u = 2658.2\ \text{kJ/kg}`]
        ]],
        ['ex', 'Live session 2, Task 1 — spot the trap answers', [
          ['t', R`What is the specific internal energy of water at 50 kPa and 200 °C?`],
          ['ans'],
          ['t', R`A-5 at 50 kPa: $T_{sat} = 81.32$ °C < 200 °C → superheated → **A-6**: $u = 2660.0$ kJ/kg.`],
          ['t', R`The poll's wrong answers show the common mistakes: 350.49 ($u_f$ from A-5), 850.46 ($u_f$ from A-4 at 200 °C), 1743.7 ($u_g$ from A-5 — wrong table and wrong column) and 2877.8 (reading **h** instead of **u**).`]
        ]],
        ['eq', [
          ['Compressed liquid (no table)', R`y \cong y_f@T`, '[as y]', 'Use the TEMPERATURE table (A-4 / A-11), not the pressure one.'],
          ['Superheat / subcool', R`T = T_{sat}@P \pm X`, '[°C]', '+ superheated by X, − subcooled by X.']
        ]]
      ]
    },
    {
      num: '18.8', title: 'Linear Interpolation (Single and Double)',
      blocks: [
        ['para', R`Tables only list values at intervals. For a value **between** two data points, assume the property varies **linearly** between them:`],
        ['disp', R`\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1} \;\Rightarrow\; y = y_1 + (y_2 - y_1)\frac{x - x_1}{x_2 - x_1} \tag{18.6}`],
        ['svg', 'tf_pr_interp', 'Lecture 2.4: linear interpolation. Between two tabulated points (x₁, y₁) and (x₂, y₂) the unknown y at x lies on the straight line joining them; the fraction (x − x₁)/(x₂ − x₁) along x is the same fraction along y.'],
        ['ex', 'Practice (lecture 2.4) — saturated liquid enthalpy at 515 kPa', [
          ['t', R`What is the specific enthalpy of saturated liquid R-134a at 515 kPa?`],
          ['ans'],
          ['t', R`A-12 lists 500 kPa ($h_f = 73.33$) and 550 kPa ($h_f = 77.54$ kJ/kg); 515 kPa is in between:`],
          ['m', R`h_f = 73.33 + (77.54 - 73.33)\frac{515 - 500}{550 - 500} = 74.59\ \text{kJ/kg}`],
          ['t', R`(The slide's table labels this column "h_g"; it is the saturated-**liquid** enthalpy, $h_f$, as the question says. $h_g$ at 500 kPa is 259.30.)`]
        ]],
        ['ex', 'Practice (lecture 2.4) — temperature from P and h', [
          ['t', R`Determine the temperature of R-134a at 0.4 MPa and $h = 280$ kJ/kg.`],
          ['ans'],
          ['t', R`A-12 at 400 kPa: $h_g = 255.55$ kJ/kg. Since $h > h_g$ it is **superheated** → A-13 at 0.40 MPa, where 280 lies between 30 °C ($h = 275.07$) and 40 °C ($h = 284.30$):`],
          ['m', R`T = 30 + (40 - 30)\frac{280 - 275.07}{284.30 - 275.07} = 35.3\,{}^\circ\text{C}`]
        ]],
        ['para', R`**Double interpolation.** If the state lies between **two pressures and two temperatures** in a superheated table, interpolate in temperature at each tabulated pressure, then interpolate those two results in pressure (or the other way round; the answer is the same). Problem Sheet 4 Q2 practises this. Lecture 2.4 also shows **interpolating in pressure** on the superheated tables when the given pressure lies between two blocks (as in PS2 Q5).`],
        ['eq', [
          ['Linear interpolation', R`y = y_1 + (y_2 - y_1)\frac{x - x_1}{x_2 - x_1}`, '[as y]', 'Sanity check: the answer must lie between y₁ and y₂.']
        ]]
      ]
    },
    {
      num: '18.9', title: 'Worked Examples from Live Session 2',
      blocks: [
        ['para', R`Live session 2 opens with a warm-up: **how does a hand boiler work?** (The coloured liquid in a hand boiler is a volatile fluid in equilibrium with its own vapour. Warming the bottom bulb with your hand raises the vapour pressure there, which pushes liquid up into the top bulb; there is no real "boiling", just a shift in the liquid–vapour equilibrium.) The rest of the session is table practice.`],
        ['ex', 'Task 3 — Piston–cylinder cooled at constant pressure', [
          ['t', R`A piston–cylinder of volume 0.753 m³ holds 10 kg of R-134a at 40 °C. The piston is free to move. The cylinder is cooled at constant pressure until the temperature is −4 °C. Calculate the final volume in litres.`],
          ['ans'],
          ['t', R`$T$ alone cannot fix the initial phase: we need a second independent property. Specific volume:`],
          ['m', R`v_1 = \frac{V_1}{m} = \frac{0.753}{10} = 0.0753\ \text{m}^3/\text{kg} > v_g@40\,{}^\circ\text{C} = 0.019952 \;\Rightarrow\; \text{superheated}`],
          ['t', R`In A-13, at 40 °C, $v = 0.0753$ m³/kg appears exactly in the **0.32 MPa** block, so $P_1 = 0.32$ MPa. The process is isobaric: $P_2 = 0.32$ MPa.`],
          ['t', R`Final phase: A-11 at −4 °C, $P_{sat} = 252.85$ kPa. Since $P_2 = 320 > P_{sat}$ (equivalently $T_2 < T_{sat}@320\ \text{kPa} = 2.46$ °C), it is a **compressed liquid**. No compressed-liquid table for R-134a, so $v_2 \approx v_f@-4\,{}^\circ\text{C}$:`],
          ['m', R`V_2 = mv_2 = 10\times0.0007646 = 0.007646\ \text{m}^3 = 7.6\ \text{L}`],
          ['t', R`On a P-v diagram: a horizontal line from the superheated region, straight through the dome, into the compressed-liquid region.`]
        ]],
        ['ex', 'Task 4 (extension) — Saturated mixture in a rigid container', [
          ['t', R`A rigid 9 m³ container holds 300 kg of R-134a at 10 °C. What is its specific enthalpy?`],
          ['ans'],
          ['m', R`v = \frac{9}{300} = 0.03\ \text{m}^3/\text{kg}`],
          ['t', R`A-11 at 10 °C: $v_f = 0.000793$ < 0.03 < $v_g = 0.049403$ m³/kg → **saturated mixture**.`],
          ['m', R`x = \frac{0.03 - 0.000793}{0.049403 - 0.000793} = 0.60 \qquad h = h_f + xh_{fg} = 65.43 + 0.60\times190.73 = 180.0\ \text{kJ/kg}`]
        ]],
        ['warn', 'Key Insight', [
          R`Live-session summary: a **refrigerant** is a heat carrier that changes phase during the refrigeration cycle, and its relatively **low boiling point** enables upgrading of low-grade heat (outside air). The ideal-gas model is not suitable for refrigerants undergoing phase change, so we use property tables to find the phase and properties.`
        ]]
      ]
    },
    {
      num: 'Ex 18a', title: 'Problem Sheet — Work to Heat 2 (phases, quality and property tables)', wk: true,
      blocks: [
        ['para', R`Quick-check answers on the sheet: Q1 (a) T = 21.55 °C, x = 0.49 (b) T = 133.52 °C, u = 1948.58 kJ/kg (c) T = 84.7 °C (d) P = 76.71 kPa, x = 0.27 (e) u = 293.05 kJ/kg (f) P = 1072.8 kPa, u = 251.89 kJ/kg, x = 1.0; Q2 −111.2 kJ/kg; Q3 (a) 51.25 kPa (b) 66.3 °C; Q4 T₁ = 7.37 °C, U₁ = 786.0 kJ, T₂ = 26.69 °C, U₂ = 1136 kJ; Q5 (a) 130.2 kPa (b) 0.025 m³ (c) 29.9 kJ. Differences found are flagged below.`],
        ['ex', 'Q1 — Complete the table', [
          ['t', R`Complete the table (T °C, P kPa, u kJ/kg, x, phase): (a) R-134a, P = 600, u = 160; (b) H₂O, P = 300, x = 0.7; (c) R-134a, P = 240, u = 300; (d) R-134a, T = −32, u = 65; (e) H₂O, T = 70, P = 500; (f) R-134a, T = 42, saturated vapour.`],
          ['ans'],
          ['t', R`**(a)** A-12 at 600 kPa: $u_f = 81.02 < 160 < u_g = 241.83$ → **saturated mixture**, $T = T_{sat} = 21.55$ °C.`],
          ['m', R`x = \frac{160 - 81.02}{160.81} = 0.49`],
          ['t', R`(The official solution prints $u_{fg} = 160.91$; the table value is 160.81. The answer is 0.49 either way.)`],
          ['t', R`**(b)** $x < 1$ → **saturated mixture**; A-5 at 300 kPa: $T = T_{sat} = 133.52$ °C, $u_f = 561.11$, $u_{fg} = 1982.1$.`],
          ['m', R`u = 561.11 + 0.7\times1982.1 = 1948.58\ \text{kJ/kg}`],
          ['t', R`**(c)** A-12 at 240 kPa: $u_g = 227.14 < 300$ → **superheated** → A-13 at 0.24 MPa, between 80 °C ($u = 295.91$) and 90 °C ($u = 304.60$):`],
          ['m', R`T = 80 + 10\times\frac{300 - 295.91}{304.60 - 295.91} = 84.7\,{}^\circ\text{C} \qquad (x \text{ not applicable})`],
          ['t', R`**(d)** A-11 at −32 °C: $u_f = 10.05 < 65 < u_g = 211.96$ → **saturated mixture**, $P = P_{sat} = 76.71$ kPa.`],
          ['m', R`x = \frac{65 - 10.05}{201.91} = 0.27`],
          ['t', R`(The answer table in the official solutions prints 0.26; its own working, and the sheet's quick check, give 0.27.)`],
          ['t', R`**(e)** A-4 at 70 °C: $P_{sat} = 31.20$ kPa < 500 kPa (or A-5 at 500 kPa: $T_{sat} = 151.83$ °C > 70 °C) → **compressed liquid**. 0.5 MPa is not in A-7, so $u \approx u_f@70\,{}^\circ\text{C} = 293.04$ kJ/kg.`],
          ['t', R`(The official working quotes $P_{sat}@70\,{}^\circ\text{C} = 47.416$ kPa, which is the value at 80 °C; the correct 31.20 kPa leads to the same conclusion. The quick check's 293.05 is a rounding of 293.04.)`],
          ['t', R`**(f)** Saturated vapour → $x = 1$; A-11 at 42 °C: $P = P_{sat} = 1072.8$ kPa, $u = u_g = 251.89$ kJ/kg.`]
        ]],
        ['ex', 'Q2 — Isobaric compression into the dome', [
          ['t', R`A piston–cylinder of volume 12.322 m³ holds 100 kg of superheated R-134a at 200 kPa. It is compressed at constant pressure to half its original volume. Determine the change in internal energy (kJ/kg). [−111.2 kJ/kg]`],
          ['ans'],
          ['m', R`v_1 = \frac{12.322}{100} = 0.12322\ \text{m}^3/\text{kg}`],
          ['t', R`Superheated (given). A-13 at 0.20 MPa: $v = 0.12322$ appears exactly at 40 °C, so $u_1 = 263.08$ kJ/kg.`],
          ['t', R`State 2: $P_2 = 200$ kPa, $v_2 = v_1/2 = 0.06161$ m³/kg. A-12 at 200 kPa: $v_f = 0.0007533 < v_2 < v_g = 0.099867$ → **saturated mixture**:`],
          ['m', R`x_2 = \frac{0.06161 - 0.0007533}{0.099867 - 0.0007533} = 0.614 \qquad u_2 = u_f + x_2u_{fg} = 38.28 + 0.614\times186.21 = 152.6\ \text{kJ/kg}`],
          ['m', R`\Delta u = u_2 - u_1 = 152.6 - 263.08 = -110.5\ \text{kJ/kg} \qquad \Delta U = m\,\Delta u = -11\,050\ \text{kJ}`],
          ['t', R`**Note:** the official answer, −111.2 kJ/kg, rounds the quality to 0.61 **before** using it ($38.28 + 0.61\times186.21 = 151.9$). Carrying $x = 0.614$ gives **−110.5 kJ/kg**. The question asks for the "total" internal energy change but quotes kJ/kg; the total is $\Delta U \approx -11\,050$ kJ (−11.05 MJ) for the 100 kg.`]
        ]],
        ['ex', 'Q3 — Rigid container heated (and P-v sketch)', [
          ['t', R`A rigid container of volume 1.348 m³ holds 10 kg of R-134a, initially at −40 °C. It is heated until the pressure reaches 200 kPa. Determine (a) the initial pressure, (b) the final temperature, (c) show the process on a P-v diagram. [(a) 51.25 kPa (b) 66.3 °C]`],
          ['svg', 'tf_pr_ps2_rigid', 'PS2 Q3 and Q4: rigid containers are vertical lines on P-v (constant v). Q3 starts as a mixture at −40 °C and ends superheated at 200 kPa; Q4 stays inside the dome, close to the liquid line, as it is heated from 380 to 700 kPa.'],
          ['ans'],
          ['m', R`v = \frac{1.348}{10} = 0.1348\ \text{m}^3/\text{kg}`],
          ['t', R`(a) A-11 at −40 °C: $v_f = 0.0007054 < 0.1348 < v_g = 0.36081$ → **saturated mixture**, so $P_1 = P_{sat}@-40\,{}^\circ\text{C} = 51.25$ kPa.`],
          ['t', R`(b) Rigid, so $v$ is constant. A-12 at 200 kPa: $v = 0.1348 > v_g = 0.099867$ → **superheated** → A-13 at 0.20 MPa, between 60 °C ($v = 0.13206$) and 70 °C ($v = 0.13641$):`],
          ['m', R`T_2 = 60 + 10\times\frac{0.1348 - 0.13206}{0.13641 - 0.13206} = 66.3\,{}^\circ\text{C}`],
          ['t', R`(c) A **vertical** line (constant $v$) from inside the dome at 51.25 kPa up to the superheated region at 200 kPa.`]
        ]],
        ['ex', 'Q4 — Rigid container staying in the dome', [
          ['t', R`A rigid 24 L container holds 12 kg of R-134a, initially at 380 kPa. Determine the initial temperature and total internal energy. Heat is added until the pressure reaches 700 kPa; determine the final temperature and total internal energy, and show the process on a P-v diagram. [T₁ = 7.37 °C, U₁ = 786.0 kJ, T₂ = 26.69 °C, U₂ = 1136 kJ]`],
          ['ans'],
          ['m', R`v = \frac{0.024}{12} = 0.002\ \text{m}^3/\text{kg}`],
          ['t', R`At 380 kPa, $v_f < 0.002 < v_g$ → **saturated mixture**. 380 kPa lies halfway between the 360 and 400 kPa rows of A-12, so interpolate (or average):`],
          ['m', R`T_1 = 5.82 + (8.91 - 5.82)\frac{380 - 360}{400 - 360} = 7.37\,{}^\circ\text{C}`],
          ['m', R`v_f = 0.000787,\ v_{fg} = 0.053183,\ u_f = 61.53,\ u_{fg} = 172.70 \;\Rightarrow\; x_1 = \frac{0.002 - 0.000787}{0.053183} = 0.0228`],
          ['m', R`u_1 = 61.53 + 0.0228\times172.70 = 65.47\ \text{kJ/kg} \qquad U_1 = 12\times65.47 = 786\ \text{kJ}`],
          ['t', R`At 700 kPa (A-12, no interpolation): still $v_f < v < v_g$, so still a mixture, $T_2 = 26.69$ °C:`],
          ['m', R`x_2 = \frac{0.002 - 0.0008331}{0.029361 - 0.0008331} = 0.0409 \qquad u_2 = 88.24 + 0.0409\times156.24 = 94.63\ \text{kJ/kg}`],
          ['m', R`U_2 = 12\times94.63 = 1136\ \text{kJ}`],
          ['t', R`P-v sketch: a vertical line that stays **inside** the dome, very close to the saturated-liquid line (the qualities are tiny: the container is almost full of liquid).`]
        ]],
        ['ex', 'Q5 — Vertical piston–cylinder heated (pressure interpolation)', [
          ['t', R`A vertical piston–cylinder (bore 11 cm) holds 1.2 kg of R-134a, heated from −10 °C to 20 °C. The 28 kg piston acts against the atmosphere (101.3 kPa). Determine (a) the final pressure, (b) the change in volume, (c) the change in enthalpy, (d) sketch the process on a T-v diagram. [(a) 130.2 kPa (b) 0.025 m³ (c) 29.9 kJ]`],
          ['ans'],
          ['t', R`(a) The piston is free, so the gas pressure balances atmosphere plus piston weight throughout:`],
          ['m', R`P = P_{atm} + \frac{m_pg}{\pi r^2} = 101.3 + \frac{28\times9.81}{\pi\times0.055^2}\times10^{-3} = 101.3 + 28.9 = 130.2\ \text{kPa}`],
          ['t', R`(b) Phase: $P_{sat}@-10\,{}^\circ\text{C} = 200.74$ kPa and $P_{sat}@20\,{}^\circ\text{C} = 572.07$ kPa are both above 130.2 kPa, so the R-134a is **superheated throughout** → A-13. 0.1302 MPa lies between the 0.10 and 0.14 MPa blocks; interpolate in pressure (fraction $(0.1302 - 0.1)/0.04 = 0.755$):`],
          ['m', R`v_1 = 0.20743 + (0.14605 - 0.20743)(0.755) = 0.1611 \qquad v_2 = 0.23373 + (0.16544 - 0.23373)(0.755) = 0.1822\ \text{m}^3/\text{kg}`],
          ['m', R`\Delta V = m(v_2 - v_1) = 1.2\times(0.1822 - 0.1611) = 0.025\ \text{m}^3`],
          ['m', R`\text{(c)}\quad h_1 = 247.49 + (246.36 - 247.49)(0.755) = 246.64 \qquad h_2 = 272.17 + (271.38 - 272.17)(0.755) = 271.57`],
          ['m', R`\Delta H = m(h_2 - h_1) = 1.2\times(271.57 - 246.64) = 29.9\ \text{kJ}`],
          ['t', R`(d) Both states lie in the superheated region on the **same isobar** (130.2 kPa), to the right of the dome. (The official solution writes "$T_1 = 10$ °C" where it means −10 °C.)`]
        ]]
      ]
    },
    {
      num: 'Ex 18b', title: 'Problem Sheet 4 Q2 — double interpolation', wk: true,
      blocks: [
        ['para', R`Quick check on the sheet: (a) 3209 kJ/kg (b) 289.4 kJ/kg (c) 25.9 kPa. The official worked solutions for sheet 4 have not been released yet; all three are confirmed by the working below.`],
        ['ex', 'PS4 Q2 — three double interpolations', [
          ['t', R`(a) Find the enthalpy of water at 437 °C and 9750 kPa. (b) Find the internal energy of R-134a at 1310 kPa and 84 °C. (c) Find the pressure of water at 140 °C and $v = 13$ m³/kg.`],
          ['ans'],
          ['t', R`**(a)** $T_{sat}@9\ \text{MPa} = 303.35$ °C < 437 °C → superheated (A-6). Interpolate in $T$ (fraction $37/50 = 0.74$) at 9 and 10 MPa, then in $P$:`],
          ['m', R`h_{9} = 3118.8 + 0.74(3258.0 - 3118.8) = 3221.8 \qquad h_{10} = 3097.5 + 0.74(3242.4 - 3097.5) = 3204.7`],
          ['m', R`h = 3221.8 + \frac{9.75 - 9}{10 - 9}(3204.7 - 3221.8) = 3209\ \text{kJ/kg}`],
          ['t', R`**(b)** $T_{sat}@1.4\ \text{MPa} = 52.40$ °C < 84 °C → superheated (A-13). Interpolate in $T$ (fraction 0.4) at 1.2 and 1.4 MPa, then in $P$ (fraction 0.55):`],
          ['m', R`u_{1.2} = 286.75 + 0.4(296.26 - 286.75) = 290.55 \qquad u_{1.4} = 284.51 + 0.4(294.28 - 284.51) = 288.42`],
          ['m', R`u = 290.55 + 0.55(288.42 - 290.55) = 289.4\ \text{kJ/kg}`],
          ['t', R`**(c)** $v = 13$ m³/kg is huge: low-pressure superheated steam (A-6). At 140 °C, interpolate in $T$ (fraction 0.8) in the 0.01 and 0.05 MPa blocks, then in $P$:`],
          ['m', R`v_{0.01} = 17.196 + 0.8(19.513 - 17.196) = 19.050 \qquad v_{0.05} = 3.4187 + 0.8(3.8897 - 3.4187) = 3.7955`],
          ['m', R`P = 0.01 + (0.05 - 0.01)\frac{13 - 19.050}{3.7955 - 19.050} = 0.0259\ \text{MPa} = 25.9\ \text{kPa}`],
          ['t', R`(Specific volume of a vapour is closer to $1/P$ than to linear in $P$, so this linear answer is only approximate, but it is the method the course asks for.)`]
        ]]
      ]
    }
  ]
}

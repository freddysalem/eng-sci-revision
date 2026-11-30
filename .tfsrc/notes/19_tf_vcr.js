{
  key: 'tf_vcr', area: 'heat', num: '19', week: 'Weeks 9–11',
  name: 'The Ideal Vapour-Compression Cycle and Steady-Flow Devices',
  triggers: 'ideal vapour-compression (refrigeration / heat-pump) cycle · R-134a enters the compressor as a saturated vapour · compressed isentropically (s₂ = s₁) · leaves the condenser as a saturated liquid · throttled / expansion valve / capillary tube (h constant) · evaporator, condenser = heat exchangers · SFEE Q̇ + Ẇ = ṁΔh (+ ΔKE + ΔPE) · compressor, pump, turbine, nozzle, throttle · "rate of heat supplied to the heated space" Q̇_H = ṁ(h₂ − h₃) · COP_HP = (h₂ − h₃)/(h₂ − h₁) · two-stream heat exchanger, mass flow of cooling water',
  sections: [
    {
      num: '', title: 'Revision Objectives — The Ideal Vapour-Compression Cycle',
      blocks: [
        ['check', 'By the end of this topic you should be able to', [
          R`List the four processes of the **ideal vapour-compression refrigeration (VCR) cycle** and draw it on T-s and P-h diagrams with the state numbers and $Q_L$, $Q_H$, $W_{in}$.`,
          R`State the **steady-flow energy equation (SFEE)** and the mass balance, and reduce the SFEE for a **heat exchanger**, **compressor/pump**, **throttling valve**, **turbine** and **nozzle**.`,
          R`Choose the control volume for a two-stream heat exchanger (whole device: $\dot Q_{CV} = 0$; one stream: $\dot Q_{CV} \neq 0$).`,
          R`Write $COP_{HP} = (h_2 - h_3)/(h_2 - h_1)$ and $COP_R = (h_1 - h_4)/(h_2 - h_1)$ and know which enthalpies come from where ($h_1 = h_g@P_1$, $h_3 = h_f@P_3$, $h_4 = h_3$, $s_2 = s_1$).`,
          R`Analyse a whole heat pump by **linking processes**: draw it, decide what you need, find the state at each point, then the properties, then the energy transfers.`,
          R`Handle superheat and subcooling at the evaporator and condenser exits, and compare the cycle with the Carnot limit (minimum power).`
        ]]
      ]
    },
    {
      num: '19.1', title: 'From the Reversed Carnot Cycle to the Vapour-Compression Cycle',
      blocks: [
        ['para', R`**Recap.** The reversed Carnot cycle (topic 17) — isothermal heat addition 1–2, isentropic compression 2–3, isothermal heat rejection 3–4, isentropic expansion 4–1 — sets the maximum COP, $COP_{HP,Carnot} = 1/(1 - T_L/T_H)$. Real heat pumps use a modified, practical cycle: the **ideal vapour-compression refrigeration cycle**.`],
        ['svg', 'tf_vc_loop', 'Lecture 3.3: the ideal VCR cycle hardware with the state numbers used in the lectures and problem sheets. 1 = compressor inlet (saturated vapour), 2 = compressor exit (superheated), 3 = condenser exit (saturated liquid), 4 = valve exit (low-quality mixture).'],
        ['list', 'The four processes (lecture 3.3 numbering, used throughout the sheets):', false, [
          R`**1–2 Isentropic compression** in a compressor ($s_2 = s_1$): saturated vapour → superheated vapour at high pressure.`,
          R`**2–3 Isobaric heat rejection** in a condenser: superheated vapour cools, then condenses to **saturated liquid**, rejecting $Q_H$.`,
          R`**3–4 Throttling** in an expansion device: pressure and temperature drop at **constant enthalpy**, giving a cold, low-quality mixture.`,
          R`**4–1 Isobaric heat absorption** in an evaporator: the mixture boils to **saturated vapour**, absorbing $Q_L$.`
        ]],
        ['svg', 'tf_vc_cycle_ts', 'Lecture 3.3: T-s diagram of the ideal VCR cycle. 1→2 vertical (isentropic) into the superheated region; 2→3 along the high-pressure line (cooling, then condensing); 3→4 throttling (irreversible, drawn dashed; s increases); 4→1 evaporation at T_L. 4′ is where an isentropic expansion would end: the gap 4′→4 is the price of using a cheap valve instead of a turbine.'],
        ['svg', 'tf_vc_cycle_ph', 'Lecture 3.3: the same cycle on a P-h diagram. The two heat-exchange processes are horizontal (constant pressure), throttling is vertical (constant h), and the lengths along h are the energy transfers per kg: q_L = h₁ − h₄, w_in = h₂ − h₁, q_H = h₂ − h₃.'],
        ['warn', 'Key Insight', [
          R`Compared with reversed Carnot, the VCR cycle (i) evaporates **completely** to saturated vapour so the compressor only ever handles dry vapour, and (ii) replaces the expansion turbine by a **throttling valve**. Both make it practical; both cost a little COP. The P-h diagram is the natural chart for refrigeration because three of the four processes are straight lines on it.`
        ]]
      ]
    },
    {
      num: '19.2', title: 'Recap: the Steady-Flow Energy Equation',
      blocks: [
        ['para', R`Fluid flows **steadily** through each component (a **control volume**): nothing inside changes with time. Mass and energy then balance:`],
        ['disp', R`\sum_{in}\dot m = \sum_{out}\dot m \tag{19.1}`],
        ['disp', R`\dot E_{in} - \dot E_{out} = 0:\quad \dot Q_{in} - \dot Q_{out} + \dot W_{in} - \dot W_{out} + \sum_{in}\dot m\theta - \sum_{out}\dot m\theta = 0 \tag{19.2}`],
        ['para', R`where $\theta = h + \tfrac12c^2 + gz$ is the energy carried per kg of flowing fluid (enthalpy includes the flow work $pv$). For a single inlet (1) and outlet (2), with $\dot Q$ and $\dot W$ positive **into** the control volume:`],
        ['disp', R`\dot Q + \dot W = \dot m\left[(h_2 - h_1) + \tfrac12(c_2^2 - c_1^2) + g(z_2 - z_1)\right] \tag{19.3}`],
        ['svg', 'tf_vc_sfee', 'Lecture 3.3: a steady-flow control volume. Mass flow ṁ enters at 1 carrying enthalpy, kinetic and potential energy and leaves at 2; heat Q̇ and work Ẇ cross the boundary. Sign convention: Q̇ and Ẇ positive INTO the control volume.'],
        ['html', '<table style="border-collapse:collapse;width:100%;max-width:640px;font-size:13.5px;margin:4px 0"><thead><tr style="text-align:left;color:var(--k8C8273)"><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Term</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Meaning</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Units</th></tr></thead><tbody>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Ẇ</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">power (rate of work)</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">W</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Q̇</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">rate of heat addition</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">W</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">ṁ</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">mass flow rate</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">kg/s</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">h</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">specific enthalpy</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">J/kg (tables: kJ/kg)</td></tr>'
          + '<tr><td style="padding:6px 10px">½c², gz</td><td style="padding:6px 10px">specific kinetic and gravitational potential energy</td><td style="padding:6px 10px">J/kg = m²/s²</td></tr>'
          + '</tbody></table>'],
        ['warn', 'Warning', [
          R`**Units:** table enthalpies are in **kJ/kg** but $\tfrac12c^2$ comes out in **J/kg** (m²/s²). Divide the kinetic-energy term by 1000 before adding it to $\Delta h$ (PS3 Q3).`,
          R`**Signs:** with "positive into the CV", a compressor has $\dot W > 0$, a turbine $\dot W < 0$, a condenser's refrigerant stream $\dot Q < 0$. Quote magnitudes with words ("heat rejected", "power output") in your final answer.`
        ]],
        ['eq', [
          ['Mass balance', R`\sum_{in}\dot m = \sum_{out}\dot m`, '[kg/s]', 'Steady flow.'],
          ['SFEE, one inlet one outlet', R`\dot Q + \dot W = \dot m\left[\Delta h + \tfrac12\Delta(c^2) + g\Delta z\right]`, '[W]', 'Q̇, Ẇ positive into the CV.']
        ]]
      ]
    },
    {
      num: '19.3', title: 'Steady-Flow Devices: Heat Exchangers, Compressors and Throttling Valves',
      blocks: [
        ['svg', 'tf_vc_devices', 'Lecture 3.3 / 4.2: the three devices in the cycle and what the SFEE reduces to. Heat exchanger: Q̇ = ṁ(h₂ − h₁). Compressor: Ẇ = ṁ(h₂ − h₁). Throttling valve: h₂ ≅ h₁.'],
        ['para', R`**Heat exchanger** (evaporator, condenser). Two moving fluid streams **exchange heat without mixing**. Assumptions: the mass flow of **each** fluid stays constant; **no work** is done; negligible changes in KE and PE. For one stream:`],
        ['disp', R`\dot Q = \dot m\,(h_2 - h_1) \tag{19.4}`],
        ['list', 'Choosing the control volume:', false, [
          R`**Entire heat exchanger** as the CV: if it is insulated, $\dot Q_{CV} = 0$, and the energy balance links the two streams: $\dot m_A(h_{A,in} - h_{A,out}) = \dot m_B(h_{B,out} - h_{B,in})$.`,
          R`**One fluid stream** as the CV: $\dot Q_{CV} \neq 0$; it is the heat passed to (or taken from) the other stream.`
        ]],
        ['ex', 'Practice (lecture 3.3) — water cooled in a heat exchanger', [
          ['t', R`A heat exchanger cools water ($c_p = 4.18$ kJ/kg K) flowing at 3.2 kg/s from 60 °C to 30 °C, using a coolant that enters at 10 °C. Determine the rate of heat transfer from the water (nearest whole number).`],
          ['ans'],
          ['t', R`Take the **water tube** as the control volume (no work, negligible KE/PE). For liquid water $\Delta h = c_p\Delta T$:`],
          ['m', R`\dot Q_{out} = -\dot m(h_2 - h_1) = \dot mc_p(T_1 - T_2) = 3.2\times4.18\times(60 - 30) = 401\ \text{kW}`],
          ['t', R`The coolant's inlet temperature is not needed (it would be, to find the coolant's mass flow).`]
        ]],
        ['para', R`**Compressor** (gases/vapours; a **pump** does the same for liquids). Uses work to generate a **hot, high-pressure** fluid. Assumptions: negligible heat transfer; negligible change in PE; KE change usually neglected ($\Delta KE \ll \Delta H$):`],
        ['disp', R`\dot W = \dot m\,(h_2 - h_1) \tag{19.5}`],
        ['ex', 'Practice (lecture 3.3) — R-134a compressor', [
          ['t', R`R-134a enters a compressor at 100 kPa as a saturated vapour, $\dot m = 0.10$ kg/s, and leaves at 800 kPa and 60 °C. Determine the work input (1 d.p.).`],
          ['ans'],
          ['t', R`State 1: saturated vapour at 100 kPa → A-12: $h_1 = h_g = 234.44$ kJ/kg.`],
          ['t', R`State 2: A-12 at 800 kPa: $T_{sat} = 31.31$ °C < 60 °C (or $P_{sat}@60\,{}^\circ\text{C} > 800$ kPa) → **superheated** → A-13 at 0.8 MPa, 60 °C: $h_2 = 296.80$ kJ/kg.`],
          ['m', R`\dot W_{in} = \dot m(h_2 - h_1) = 0.10\times(296.80 - 234.44) = 6.2\ \text{kW}`]
        ]],
        ['para', R`**Throttling / expansion valves** (valves, capillary tubes, porous plugs). Flow-restricting devices that cause a **significant pressure drop at constant enthalpy**. Assumptions: adiabatic; no work; negligible KE and PE changes:`],
        ['disp', R`h_2 \cong h_1 \tag{19.6}`],
        ['ex', 'Practice (lecture 3.3) — R-134a in a capillary tube', [
          ['t', R`R-134a enters a capillary tube as a saturated liquid at 0.8 MPa and is throttled to 0.12 MPa. (a) What is the quality at the exit (2 d.p.)? (b) What is the temperature drop (1 d.p.)?`],
          ['ans'],
          ['t', R`State 1: saturated liquid at 0.8 MPa → A-12: $h_1 = h_f = 95.47$ kJ/kg, $T_1 = T_{sat} = 31.31$ °C.`],
          ['t', R`State 2: $h_2 = h_1 = 95.47$ kJ/kg at 0.12 MPa. A-12 at 120 kPa: $h_f = 22.49 < h_2 < h_g$ → saturated mixture, $h_{fg} = 214.48$:`],
          ['m', R`x_2 = \frac{h_2 - h_f}{h_{fg}} = \frac{95.47 - 22.49}{214.48} = 0.34`],
          ['m', R`\Delta T = T_{sat}@0.12\ \text{MPa} - T_{sat}@0.8\ \text{MPa} = -22.32 - 31.31 = -53.6\,{}^\circ\text{C}`],
          ['t', R`A third of the liquid flashes to vapour and the temperature falls by over 50 K with no work and no heat transfer: exactly the cold, wet stream the evaporator needs.`]
        ]],
        ['para', R`**Turbines and nozzles** are steady-flow devices too (Problem Sheet 3). A **turbine** is adiabatic with negligible KE/PE change, so $\dot W = \dot m(h_2 - h_1)$ (negative: work out). A **nozzle** does no work and is adiabatic, so it converts enthalpy into kinetic energy:`],
        ['disp', R`0 = (h_2 - h_1) + \tfrac12(c_2^2 - c_1^2) \tag{19.7}`],
        ['eq', [
          ['Heat exchanger (one stream)', R`\dot Q = \dot m(h_2 - h_1)`, '[W]', 'No work; whole insulated HX: Q̇_CV = 0.'],
          ['Two-stream heat exchanger', R`\dot m_A(h_{A,in} - h_{A,out}) = \dot m_B(h_{B,out} - h_{B,in})`, '[W]', 'Heat lost by one stream = heat gained by the other.'],
          ['Compressor / pump / turbine', R`\dot W = \dot m(h_2 - h_1)`, '[W]', 'Adiabatic, ΔKE, ΔPE ≈ 0.'],
          ['Throttling valve', R`h_2 \cong h_1`, '[kJ/kg]', 'Adiabatic, no work.'],
          ['Nozzle', R`h_2 = h_1 - \tfrac12(c_2^2 - c_1^2)`, '[kJ/kg]', 'Divide ½c² (J/kg) by 1000.'],
          ['Liquid / ideal gas', R`\Delta h = c_p\,\Delta T`, '[kJ/kg]', 'Water as liquid, or air.']
        ]]
      ]
    },
    {
      num: '19.4', title: 'Coefficient of Performance from Enthalpies',
      blocks: [
        ['para', R`With the SFEE for each component (per kg of refrigerant):`],
        ['list', null, false, [
          R`Evaporator: $q_L = h_1 - h_4$ (heat absorbed);`,
          R`Compressor: $w_{in} = h_2 - h_1$;`,
          R`Condenser: $q_H = h_2 - h_3$ (heat rejected; $\dot Q_H = \dot m(h_2 - h_3)$, or $-\dot m(h_3 - h_2)$ with the sign convention);`,
          R`Valve: $h_4 = h_3$.`
        ]],
        ['disp', R`COP_{HP} = \frac{Q_H}{W_{in}} = \frac{\dot m(h_2 - h_3)}{\dot m(h_2 - h_1)} = \frac{h_2 - h_3}{h_2 - h_1} \tag{19.8}`],
        ['disp', R`COP_{R} = \frac{Q_L}{W_{in}} = \frac{h_1 - h_4}{h_2 - h_1} \tag{19.9}`],
        ['para', R`For the **ideal** cycle: $h_1 = h_g@P_1$ (saturated vapour leaves the evaporator), $h_3 = h_f@P_3$ (saturated liquid leaves the condenser), $h_4 = h_3$, and $h_2$ is found from $P_2$ and $s_2 = s_1$ in the superheated table (usually by interpolation).`],
        ['warn', 'Key Insight', [
          R`Energy check: $q_H = q_L + w_{in}$, i.e. $(h_2 - h_3) = (h_1 - h_4) + (h_2 - h_1)$, which is automatic because $h_4 = h_3$. If your numbers do not satisfy it, a property is wrong.`
        ]],
        ['eq', [
          ['COP, heat pump (VCR)', R`COP_{HP} = \frac{h_2 - h_3}{h_2 - h_1}`, '[–]', 'Lecture numbering: 1 compressor inlet.'],
          ['COP, refrigerator (VCR)', R`COP_R = \frac{h_1 - h_4}{h_2 - h_1}`, '[–]', 'h₄ = h₃.'],
          ['Heating load', R`\dot Q_H = \dot m(h_2 - h_3)`, '[W]', 'Rate of heat supplied to the heated space.']
        ]]
      ]
    },
    {
      num: '19.5', title: 'Linking Processes: Analysing the Whole Cycle',
      blocks: [
        ['para', R`When dealing with a whole system or several processes, follow the lecture 4.2 recipe:`],
        ['list', null, true, [
          R`**Draw a diagram** (hardware loop and T-s) with state numbers.`,
          R`**What are you calculating?** Which properties do you need? (Write the equation first, e.g. $\dot Q_H = \dot m(h_2 - h_3)$.)`,
          R`**Determine the state** of the working fluid at each point (saturated liquid/vapour, mixture, superheated, subcooled).`,
          R`**Determine the properties** at each point from the tables.`
        ]],
        ['ex', 'Practice (lecture 4.2) — heat supplied by an ideal heat pump', [
          ['t', R`A heat pump operates on an ideal vapour-compression cycle with R-134a at 0.015 kg/s. R-134a enters the compressor at 320 kPa as a saturated vapour and is compressed isentropically to 900 kPa. It leaves the condenser as a saturated liquid. Determine the rate of heat supplied to the heated space. (Data given: at 320 kPa, $T_{sat} = 2.46$ °C, $s_g = 0.9300$ kJ/kg K; at 900 kPa, $T_{sat} = 35.51$ °C, $s_g = 0.9169$; for R-134a at 900 kPa and $s = 0.9300$, $h = 273$ kJ/kg.)`],
          ['ans'],
          ['t', R`**States.** 1: saturated vapour at 320 kPa. 2: isentropic, $s_2 = s_1 = 0.9300 > s_g@900\ \text{kPa} = 0.9169$ → **superheated**. 3: saturated liquid at 900 kPa.`],
          ['m', R`h_1 = h_g@320\ \text{kPa} = 251.88\ \text{kJ/kg} \qquad h_2 = 273\ \text{kJ/kg}\ (\text{given, } s_2 = 0.9300) \qquad h_3 = h_f@900\ \text{kPa} = 101.61\ \text{kJ/kg}`],
          ['m', R`\dot Q_H = \dot m(h_2 - h_3) = 0.015\times(273 - 101.61) = 2.6\ \text{kW}`],
          ['t', R`**Going further** (not asked): $\dot W_{in} = 0.015\times(273 - 251.88) = 0.32$ kW, so $COP_{HP} = 2.57/0.32 \approx 8.0$. The Carnot limit between the two saturation temperatures is $308.66/(35.51 - 2.46) = 9.3$: the ideal VCR cycle reaches about 85% of it.`]
        ]],
        ['warn', 'Warning', [
          R`**Course-material slip:** lecture 4.2 writes "$h_1 = h_g@320\ \text{kPa} = 197$ kJ/kg". The table value of $h_g$ at 320 kPa is **251.88 kJ/kg** (the slide's own data line gives $h = 252$ at 320 kPa and $s = 0.9300$; 197 kJ/kg is roughly $h_{fg}$). $h_1$ is not needed for $\dot Q_H$, so the answer of 2.6 kW is unaffected, but you **would** get the work and COP wrong with 197.`
        ]]
      ]
    },
    {
      num: '19.6', title: 'Worked Examples from Live Session 3',
      blocks: [
        ['ex', 'Condenser with a subcooled exit', [
          ['t', R`R-134a enters a condenser at 500 kPa and 60 °C and leaves subcooled by 7.71 °C. Neglect pressure drops. Determine (a) $h_1$ at the inlet, (b) $h_2$ at the outlet, (c) the heat transfer from the refrigerant per unit mass.`],
          ['ans'],
          ['t', R`Steady flow, negligible KE/PE, no work, no heat loss to the surroundings, so $q_{out} = h_1 - h_2$.`],
          ['t', R`(a) A-12 at 500 kPa: $T_{sat} = 15.71$ °C < 60 °C → superheated → A-13 at 0.5 MPa, 60 °C: $h_1 = 301.50$ kJ/kg.`],
          ['t', R`(b) Subcooled: $T_2 = T_{sat}@500\ \text{kPa} - 7.71 = 15.71 - 7.71 = 8.00$ °C, a compressed liquid. No R-134a compressed-liquid table, so treat it as saturated liquid **at the given temperature** (A-11): $h_2 \approx h_f@8\,{}^\circ\text{C} = 62.69$ kJ/kg.`],
          ['m', R`\text{(c)}\quad q_{out} = h_1 - h_2 = 301.50 - 62.69 = 238.81\ \text{kJ/kg}`]
        ]],
        ['ex', 'Steady-flow analysis of a ground-source heat pump', [
          ['t', R`A heat pump absorbs heat from the ground at 10 °C to keep a home at 22 °C. R-134a enters the **evaporator** with a quality of 28.5% at 0.2 kg/s and 3.2 bar, and leaves at the same pressure **superheated by 7.54 °C**. It is compressed isentropically to 12 bar, enters the condenser, and leaves at the same pressure **subcooled by 4.29 °C**. Determine (a) the heat absorbed from the ground, (b) the heating load, (c) the COP, (d) (extension) the minimum power to run the heat pump.`],
          ['svg', 'tf_vc_live3_ts', 'Live session 3: the "correct" T-s diagram for this task. NB the live session numbers the states from the evaporator inlet (1 = evaporator inlet, 2 = evaporator exit/compressor inlet, 3 = compressor exit, 4 = condenser exit), not from the compressor inlet as in the lectures. The superheat at 2 and subcooling at 4 are visible as the short extensions beyond the dome.'],
          ['ans'],
          ['t', R`**Read the numbering carefully:** here $\dot Q_L = \dot m(h_2 - h_1)$, $\dot Q_H = \dot m(h_3 - h_4)$, $\dot W_{in} = \dot m(h_3 - h_2)$, $s_3 = s_2$.`],
          ['t', R`**State 1** (mixture, 320 kPa, A-12: $h_f = 55.16$, $h_{fg} = 196.71$):`],
          ['m', R`h_1 = 55.16 + 0.285\times196.71 = 111.22\ \text{kJ/kg}`],
          ['t', R`**State 2** (superheated by 7.54 °C): $T_2 = T_{sat}@320\ \text{kPa} + 7.54 = 2.46 + 7.54 = 10.0$ °C → A-13 at 0.32 MPa, 10 °C: $h_2 = 258.69$ kJ/kg, $s_2 = 0.9544$ kJ/kg K.`],
          ['t', R`**State 3** (isentropic to 1.2 MPa, $s_3 = 0.9544$): A-13 at 1.2 MPa lists $s = 0.9267$ ($h = 278.27$, 50 °C) and $s = 0.9614$ ($h = 289.64$, 60 °C), so it is superheated; interpolate:`],
          ['m', R`h_3 = 278.27 + (289.64 - 278.27)\frac{0.9544 - 0.9267}{0.9614 - 0.9267} = 287.35\ \text{kJ/kg}`],
          ['t', R`(Quick check: $s_3$ is closer to the upper tabulated entropy, so $h_3$ should be closer to 289.64 than to 278.27. It is.)`],
          ['t', R`**State 4** (subcooled by 4.29 °C): $T_4 = T_{sat}@1.2\ \text{MPa} - 4.29 = 46.29 - 4.29 = 42.0$ °C → $h_4 \approx h_f@42\,{}^\circ\text{C} = 111.26$ kJ/kg. (And indeed $h_1 \approx h_4$, as throttling requires.)`],
          ['m', R`\text{(a)}\quad \dot Q_L = 0.20\times(258.69 - 111.22) = 29.5\ \text{kW}`],
          ['m', R`\text{(b)}\quad \dot Q_H = 0.20\times(287.35 - 111.26) = 35.2\ \text{kW} \qquad \dot W_{in} = 0.20\times(287.35 - 258.69) = 5.7\ \text{kW}`],
          ['m', R`\text{(c)}\quad COP = \frac{35.2}{5.7} = 6.1`],
          ['m', R`\text{(d)}\quad COP_{max} = \frac{1}{1 - \dfrac{283}{295}} = 24.6 \qquad \dot W_{in,min} = \frac{35.2}{24.6} = 1.43\ \text{kW}`],
          ['t', R`The real (ideal-cycle) heat pump needs about 4× the Carnot minimum, mostly because the refrigerant must be colder than the ground and hotter than the home to drive the heat transfers.`]
        ]],
        ['warn', 'Note', [
          R`**Spot the wrong T-s diagram** (live session 3 quiz). Diagrams that show a pressure drop across the condenser, a non-isentropic compression, saturated vapour at the condenser inlet with saturated liquid at the evaporator outlet, or saturated liquid at the condenser outlet are all wrong **for this task**: it states isentropic compression, constant pressures, superheat at the evaporator exit and subcooling at the condenser exit. (The diagram with pressure drops and non-isentropic compression is the **actual** cycle of topic 20.)`
        ]]
      ]
    },
    {
      num: 'Ex 19', title: 'Problem Sheet — Work to Heat 3 (steady-flow devices and heat-pump components)', wk: true,
      blocks: [
        ['para', R`Quick-check answers on the sheet: Q1 490.1 °C; Q2 4.85 kg/s; Q3 (a) 376.7 °C (b) 6.46; Q4 (a) 0.50 kg/s (b) 21.0 kW; Q6 (a) 0.0338 kg/s (b) 7.04 kW (c) 4.40 (d) 0.74 kW. (Q5, minimum heat-pump power, is worked in topic 17, Ex 17b.) All confirmed below; see the warning on Q6(d).`],
        ['ex', 'Q1 — Throttling steam', [
          ['t', R`Steam at 8 MPa and 500 °C is throttled by a well-insulated valve to 6 MPa. Determine the final temperature. [490.1 °C]`],
          ['ans'],
          ['t', R`Throttling: steady flow, adiabatic, no work, negligible KE/PE → $h_2 = h_1$.`],
          ['t', R`State 1: A-5 at 8 MPa, $T_{sat} = 295.01$ °C < 500 °C → superheated → A-6: $h_1 = 3399.5$ kJ/kg.`],
          ['t', R`State 2: $h_2 = 3399.5$ kJ/kg > $h_g@6\ \text{MPa} = 2784.6$ → superheated. A-6 at 6 MPa: 450 °C ($h = 3302.9$), 500 °C ($h = 3423.1$):`],
          ['m', R`T_2 = 450 + 50\times\frac{3399.5 - 3302.9}{3423.1 - 3302.9} = 490.1\,{}^\circ\text{C}`],
          ['t', R`A throttled superheated vapour cools only slightly (about 10 K here). (The official solution says "determine the phase of R-134a" in places; the fluid is steam.)`]
        ]],
        ['ex', 'Q2 — Steam turbine mass flow', [
          ['t', R`Steam flows steadily through an adiabatic turbine, entering at 10 MPa and 500 °C and leaving at 0.01 MPa with a quality of 90%. Neglecting KE and PE changes, find the mass flow rate for a power output of 5 MW. [4.85 kg/s]`],
          ['ans'],
          ['t', R`SFEE for an adiabatic turbine: $\dot W = \dot m(h_2 - h_1)$ (negative: work out).`],
          ['t', R`State 1: $T_{sat}@10\ \text{MPa} = 311.00$ °C < 500 °C → A-6: $h_1 = 3375.1$ kJ/kg.`],
          ['m', R`\text{State 2 (mixture, A-5 at 10 kPa)}:\quad h_2 = h_f + xh_{fg} = 191.81 + 0.90\times2392.1 = 2344.7\ \text{kJ/kg}`],
          ['m', R`\dot m = \frac{\dot W}{h_2 - h_1} = \frac{-5000\ \text{kW}}{2344.7 - 3375.1} = 4.85\ \text{kg/s}`],
          ['t', R`Sense check: $h_2$ is much closer to $h_g$ than $h_f$, as expected for 90% vapour.`]
        ]],
        ['ex', 'Q3 — Steam nozzle: exit temperature and area ratio', [
          ['t', R`Steam at 3 MPa and 400 °C enters an adiabatic nozzle steadily at 40 m/s and leaves at 2.5 MPa and 300 m/s. Determine (a) the exit temperature and (b) the ratio of inlet to exit area $A_1/A_2$. [(a) 376.7 °C (b) 6.46]`],
          ['ans'],
          ['t', R`Nozzle SFEE (19.7): no work, adiabatic, negligible PE. State 1: $T_{sat}@3\ \text{MPa} = 233.85$ °C → superheated → A-6: $h_1 = 3231.7$ kJ/kg, $v_1 = 0.09938$ m³/kg.`],
          ['m', R`h_2 = h_1 - \frac{c_2^2 - c_1^2}{2} = 3231.7 - \frac{300^2 - 40^2}{2\times1000} = 3187.5\ \text{kJ/kg}`],
          ['t', R`(Note the ÷1000: m²/s² = J/kg.) $h_2 > h_g@2.5\ \text{MPa} = 2801.9$ → superheated → A-6 at 2.5 MPa, between 350 °C ($h = 3127.0$, $v = 0.10979$) and 400 °C ($h = 3240.1$, $v = 0.12012$):`],
          ['m', R`T_2 = 350 + 50\times\frac{3187.5 - 3127.0}{3240.1 - 3127.0} = 376.7\,{}^\circ\text{C} \qquad v_2 = 0.1153\ \text{m}^3/\text{kg}`],
          ['t', R`(b) Mass conservation, $\dot m = Ac/v$ at both ends:`],
          ['m', R`\frac{A_1}{A_2} = \frac{v_1}{v_2}\frac{c_2}{c_1} = \frac{0.09938\times300}{0.1153\times40} = 6.46`],
          ['t', R`(The official solution says "From Table A-13" for state 2; it means the steam table A-6.)`]
        ]],
        ['ex', 'Q4 — Condenser cooled by water', [
          ['t', R`R-134a is cooled by water in a condenser. It enters at 6 kg/min, 1 MPa and 70 °C and leaves at 30 °C. Cooling water enters at 300 kPa and 15 °C and leaves at 25 °C. Neglecting pressure drops, determine (a) the mass flow rate of cooling water, (b) the heat transfer from the refrigerant to the water. [(a) 0.50 kg/s (b) 21.0 kW]`],
          ['svg', 'tf_vc_ps3_condenser', 'PS3 Q4: two streams, no mixing. Refrigerant 1 → 2 (cooled and condensed), water 3 → 4 (warmed). With the whole insulated condenser as the CV, Q̇_CV = 0 and the heat lost by one stream equals the heat gained by the other.'],
          ['ans'],
          ['t', R`Whole insulated condenser as the CV: no work, no heat crossing the outer boundary, negligible KE/PE. Mass balance per stream: $\dot m_R = \dot m_1 = \dot m_2$, $\dot m_w = \dot m_3 = \dot m_4$. Energy balance:`],
          ['m', R`\dot m_Rh_1 + \dot m_wh_3 = \dot m_Rh_2 + \dot m_wh_4 \;\Rightarrow\; \dot m_w = \dot m_R\frac{h_1 - h_2}{h_4 - h_3}`],
          ['t', R`(Taking just the refrigerant stream as the CV gives the same equation via $\dot Q_w = -\dot Q_R$.) Properties:`],
          ['t', R`State 1: $T_{sat}@1\ \text{MPa} = 39.37$ °C < 70 °C → superheated → A-13: $h_1 = 303.85$ kJ/kg.`],
          ['t', R`State 2: 30 °C < 39.37 °C → compressed liquid → $h_2 \approx h_f@30\,{}^\circ\text{C} = 93.58$ kJ/kg (A-11).`],
          ['t', R`States 3, 4: water well below $T_{sat}@300\ \text{kPa}$ → compressed liquid; 0.3 MPa is not in A-7 → $h_3 \approx h_f@15\,{}^\circ\text{C} = 62.982$, $h_4 \approx h_f@25\,{}^\circ\text{C} = 104.83$ kJ/kg (A-4).`],
          ['m', R`\dot m_R = \frac{6}{60} = 0.1\ \text{kg/s} \qquad \dot m_w = 0.1\times\frac{303.85 - 93.58}{104.83 - 62.982} = 0.50\ \text{kg/s}`],
          ['m', R`\text{(b)}\quad \dot Q = \dot m_R(h_1 - h_2) = 0.1\times(303.85 - 93.58) = 21.0\ \text{kW}`],
          ['t', R`For (b) the CV must be **one** stream (the whole device has $\dot Q_{CV} = 0$). Using the water: $0.502\times(104.83 - 62.982) = 21.0$ kW ✓.`]
        ]],
        ['ex', 'Q6 — Heat pump using geothermal water', [
          ['t', R`A heat pump with R-134a keeps a space at 25 °C by absorbing heat from geothermal water (saturated liquid) that enters the evaporator at 60 °C at 0.065 kg/s and leaves at 40 °C. The refrigerant enters the evaporator at 12 °C with a quality of 15% and leaves at the same pressure as a saturated vapour. The compressor uses 1.6 kW. Determine (a) the refrigerant mass flow rate, (b) the heat supplied to the space $\dot Q_H$, (c) the COP, (d) the minimum compressor power for the same $\dot Q_H$. [(a) 0.0338 kg/s (b) 7.04 kW (c) 4.40 (d) 0.74 kW]`],
          ['ans'],
          ['t', R`**Water.** A: saturated liquid at 60 °C: $h_A = h_f = 251.18$ kJ/kg ($P_A = P_{sat} = 19.95$ kPa). B: 40 °C at the same pressure → compressed liquid → $h_B \approx h_f@40\,{}^\circ\text{C} = 167.53$ kJ/kg.`],
          ['t', R`**Refrigerant.** In: mixture at 12 °C, A-11: $h_1 = 68.18 + 0.15\times189.09 = 96.54$ kJ/kg ($P_{sat} = 443.31$ kPa). Out: saturated vapour at the same pressure (12 °C): $h_2 = h_g = 257.27$ kJ/kg.`],
          ['m', R`\dot Q_L = \dot m_w(h_A - h_B) = 0.065\times(251.18 - 167.53) = 5.44\ \text{kW}`],
          ['m', R`\text{(a)}\quad \dot m_R = \frac{\dot Q_L}{h_2 - h_1} = \frac{5.44}{257.27 - 96.54} = 0.0338\ \text{kg/s}`],
          ['m', R`\text{(b)}\quad \dot Q_H = \dot Q_L + \dot W_{in} = 5.44 + 1.6 = 7.04\ \text{kW} \qquad \text{(c)}\quad COP = \frac{7.04}{1.6} = 4.40`],
          ['m', R`\text{(d) as in the official solution:}\quad COP_{max} = \frac{1}{1 - \dfrac{25 + 273}{60 + 273}} = 9.51 \qquad \dot W_{in,min} = \frac{7.04}{9.51} = 0.74\ \text{kW}`]
        ]],
        ['warn', 'Warning', [
          R`**Q6(d) has a physics problem.** The official (and textbook) answer puts the 60 °C geothermal water as $T_H$ and the 25 °C space as $T_L$, but the heat pump is moving heat **from** the 60 °C water **to** the 25 °C space: the source is hotter than the sink. Heat flows that way on its own, so a reversible device needs **no** work at all (it could even deliver some). Strictly, the minimum power is **zero**. The 0.74 kW figure is what the course expects if this appears; the lesson is to check which reservoir is really the cold one before using (17.8).`
        ]]
      ]
    }
  ]
}

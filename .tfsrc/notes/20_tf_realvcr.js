{
  key: 'tf_realvcr', area: 'heat', num: '20', week: 'Weeks 9–11',
  name: 'Compressor Efficiency and the Actual Vapour-Compression Cycle',
  triggers: '"isentropic efficiency" η_c of a compressor (e.g. 85%) · h₂′ (isentropic) vs h₂ (actual) · s₂′ = s₁ then interpolate in the superheated table · "actual" vapour-compression cycle · superheated by X °C before the compressor / subcooled by X °C after the condenser · pressure drops in lines, condenser, evaporator · fluid friction and heat transfer (irreversibilities) · T-s diagram of a real heat pump · find η_c from measured inlet and outlet states',
  sections: [
    {
      num: '', title: 'Revision Objectives — Compressor Efficiency and the Actual Cycle',
      blocks: [
        ['check', 'By the end of this topic you should be able to', [
          R`Define the **isentropic efficiency of a compressor**, $\eta_c = \dot W'_{in}/\dot W_{in} = (h_{2'} - h_1)/(h_2 - h_1)$, and explain why $\dot W'_{in} < \dot W_{in}$.`,
          R`Find $h_{2'}$ from $P_2$ and $s_{2'} = s_1$ (interpolating in the superheated table), then $h_2 = h_1 + (h_{2'} - h_1)/\eta_c$ and the actual power.`,
          R`Work backwards: find $\eta_c$ from measured compressor inlet and outlet states.`,
          R`Name the two common sources of irreversibility in a real cycle (**fluid friction** → pressure drops; **heat transfer** with the surroundings) and describe processes 1–8 of the **actual** vapour-compression cycle on a T-s diagram.`,
          R`Explain why real systems **superheat** the refrigerant before the compressor and **subcool** it before the throttle, and analyse cycles that include superheat, subcooling, pressure drops and a non-ideal compressor.`
        ]]
      ]
    },
    {
      num: '20.1', title: 'Isentropic Efficiency of a Compressor',
      blocks: [
        ['para', R`**Recap.** Ideal devices are modelled by **isentropic** processes. Real devices have **irreversibilities** (friction, turbulence, heat transfer through finite temperature differences) which **degrade performance**. The **isentropic efficiency** is a quantitative measure of how far an actual process deviates from the corresponding idealised one.`],
        ['para', R`For a compressor (negligible heat transfer and KE/PE changes), the SFEE gives $\dot W = \dot m(h_2 - h_1)$. The isentropic efficiency is **the ratio of the work input needed to raise the pressure isentropically to the actual work input**:`],
        ['disp', R`\eta_c = \frac{\dot W'_{in}}{\dot W_{in}} = \frac{\dot m(h_{2'} - h_1)}{\dot m(h_2 - h_1)} = \frac{h_{2'} - h_1}{h_2 - h_1} \tag{20.1}`],
        ['para', R`where $h_{2'}$ is the specific enthalpy at the exit pressure for the **isentropic** process ($s_{2'} = s_1$) and $h_2$ is the **actual** exit enthalpy. Because the real compressor wastes work as friction and turbulence, $\dot W'_{in} < \dot W_{in}$ and $\eta_c < 1$ (typically 0.75–0.90).`],
        ['svg', 'tf_rv_comp_ts', 'Lecture 4.3: compression from P₁ to P₂ on a T-s diagram. The ideal process 1→2′ is vertical (s constant); the actual process 1→2 ends on the same P₂ line but at higher entropy, temperature and enthalpy, so h₂ − h₁ > h₂′ − h₁.'],
        ['disp', R`h_2 = h_1 + \frac{h_{2'} - h_1}{\eta_c} \tag{20.2}`],
        ['warn', 'Warning', [
          R`For a **compressor** the ideal work is on **top** ($\eta_c = w_{ideal}/w_{actual}$). For a **turbine** (recap from earlier thermodynamics, *not on these slides*) it is the other way round: $\eta_t = w_{actual}/w_{ideal} = (h_1 - h_2)/(h_1 - h_{2'})$. Either way $\eta < 1$; if you get $\eta > 1$ you have flipped it.`,
          R`$h_{2'}$ is found at the **actual exit pressure** $P_2$ with $s = s_1$: it is a table lookup (with interpolation), **not** $h_g@P_2$.`
        ]],
        ['ex', 'Practice (lecture 4.3) — R-134a compressor at 85%', [
          ['t', R`R-134a enters a compressor at 0.5 kg/s as a saturated vapour and is compressed from 100 kPa to 1 MPa, leaving superheated. The compressor's isentropic efficiency is 85%. Determine (a) the ideal enthalpy after compression $h_{2'}$, (b) the actual enthalpy $h_2$, (c) the power input in kW.`],
          ['ans'],
          ['t', R`State 1: saturated vapour at 100 kPa → A-12: $h_1 = h_g = 234.44$ kJ/kg, $s_1 = s_g = 0.9518$ kJ/kg K (the slide uses 0.9519).`],
          ['t', R`(a) Isentropic exit: $P_{2'} = 1$ MPa, $s_{2'} = s_1$. In A-13 at 1.0 MPa, $s = 0.9179$ at 40 °C ($h = 271.71$) and $s = 0.9525$ at 50 °C ($h = 282.74$), so interpolate on $s$:`],
          ['m', R`h_{2'} = 271.71 + (282.74 - 271.71)\frac{0.9519 - 0.9179}{0.9525 - 0.9179} = 282.5\ \text{kJ/kg}`],
          ['m', R`\text{(b)}\quad h_2 = h_1 + \frac{h_{2'} - h_1}{\eta_c} = 234.4 + \frac{282.5 - 234.4}{0.85} = 291.0\ \text{kJ/kg}`],
          ['m', R`\text{(c)}\quad \dot W_{in} = \dot m(h_2 - h_1) = 0.5\times(291.0 - 234.4) = 28.3\ \text{kW}`],
          ['t', R`For comparison the isentropic compressor would need $0.5\times(282.5 - 234.4) = 24.1$ kW: the 15% inefficiency costs about 4.2 kW, which ends up as extra enthalpy (a hotter refrigerant) at the exit.`]
        ]],
        ['eq', [
          ['Compressor isentropic efficiency', R`\eta_c = \frac{\dot W'_{in}}{\dot W_{in}} = \frac{h_{2'} - h_1}{h_2 - h_1}`, '[–]', 'h₂′ at P₂ with s₂′ = s₁.'],
          ['Actual exit enthalpy', R`h_2 = h_1 + \frac{h_{2'} - h_1}{\eta_c}`, '[kJ/kg]', 'Then Ẇ_in = ṁ(h₂ − h₁).'],
          ['Turbine (recap, for contrast)', R`\eta_t = \frac{h_1 - h_2}{h_1 - h_{2'}}`, '[–]', 'Actual over ideal.']
        ]]
      ]
    },
    {
      num: '20.2', title: 'The Actual Vapour-Compression Refrigeration Cycle',
      blocks: [
        ['para', R`The ideal cycle (topic 19) assumes the refrigerant leaves the evaporator as **exactly** saturated vapour and the condenser as **exactly** saturated liquid, with no pressure losses. A real cycle cannot control the state that finely, and contains irreversibilities. **Two common sources of irreversibility:**`],
        ['list', null, false, [
          R`**Fluid friction**, which causes **pressure drops** (in the condenser, the evaporator and the connecting lines);`,
          R`**Heat transfer** to or from the surroundings (in the compressor and the lines).`
        ]],
        ['svg', 'tf_rv_actual_ts', 'Lecture 4.4: T-s diagram of an actual vapour-compression refrigeration cycle (solid) compared with the ideal cycle (faint). The refrigerant is slightly superheated at 1 and slightly subcooled at 5; pressure drops make the high- and low-pressure lines slope; compression 1→2 is non-isentropic.'],
        ['list', 'The processes of the actual cycle (lecture 4.4):', false, [
          R`**1–2** Irreversible, non-adiabatic compression (heat transfer from the surroundings to the refrigerant, so $s_2 > s_1$).`,
          R`**2–3** Temperature and pressure drop due to fluid friction and heat transfer in the line.`,
          R`**3–4** Pressure drop in the **condenser** due to fluid friction.`,
          R`**4–5** Temperature and pressure drop due to fluid friction and heat transfer in the line (the refrigerant is **slightly subcooled** before entering the throttle).`,
          R`**5–6** Irreversible throttling process.`,
          R`**6–7** Pressure drop due to fluid friction in the line.`,
          R`**7–8** Pressure drop in the **evaporator** due to fluid friction.`,
          R`**8–1** The refrigerant is **slightly superheated** before entering the compressor.`
        ]],
        ['svg', 'tf_rv_actual_loop', 'Lecture 4.4: the actual cycle states on the hardware. Lines between components (2–3, 4–5, 6–7, 8–1) add their own pressure drops and heat transfer; 1 is superheated vapour entering the compressor and 5 is subcooled liquid entering the valve.'],
        ['warn', 'Key Insight', [
          R`**Why superheat and subcool on purpose?** Superheating before the compressor makes sure **no liquid droplets** reach it (liquid damages compressors). Subcooling before the throttle makes sure the refrigerant entering the valve is **completely liquid**, and it lowers $h$ at the valve exit, so each kilogram absorbs **more** heat in the evaporator. Real systems compensate for the imprecise control of the refrigerant state in exactly this way.`
        ]],
        ['warn', 'Note', [
          R`*Beyond the slides:* heat transfer in the compressor can go either way. The lecture's version has heat flowing **into** the refrigerant ($s_2 > s_1$). If a compressor is cooled during compression, its entropy can even fall ($s_2 < s_1$), reducing the work; either way the efficiency calculation (20.1) uses the measured $h_2$.`
        ]]
      ]
    },
    {
      num: '20.3', title: 'Analysing a Real Heat Pump',
      blocks: [
        ['para', R`Exam questions describe a "real" cycle with some combination of: superheat at the compressor inlet, subcooling at the condenser exit, pressure drops between components, and a compressor isentropic efficiency (given, or to be found). The method is the linking-processes recipe of topic 19, with extra care at each state:`],
        ['list', null, true, [
          R`**Draw** the hardware loop and a T-s sketch with the problem's numbering (check it: sheets and live sessions number the states differently).`,
          R`**Superheated by X °C at pressure P:** $T = T_{sat}@P + X$, then A-13 (interpolate on $T$) for $h$ and $s$.`,
          R`**Subcooled by X °C at pressure P:** $T = T_{sat}@P - X$, then $h \approx h_f@T$ (A-11, the **temperature** table).`,
          R`**Compressor exit:** if $\eta_c$ is given, find $h_{2'}$ at $P_2$ with $s = s_1$, then $h_2$ from (20.2). If the exit state is given (P and T), read $h_2$ directly and find $\eta_c$ from (20.1).`,
          R`**Pressure drops:** use the pressure **at that state** for every lookup (e.g. condenser in at 800 kPa, out at 750 kPa).`,
          R`**Throttle:** $h$ at the valve exit = $h$ at the valve inlet.`,
          R`**Energy transfers:** $\dot Q_H = \dot m(h_{cond,in} - h_{cond,out})$, $\dot W_{in} = \dot m(h_2 - h_1)$, $COP_{HP} = \dot Q_H/\dot W_{in}$.`
        ]],
        ['warn', 'When to use', [
          R`A "2-ton" heat pump: the **ton of refrigeration** is a capacity unit, 1 ton = 211 kJ/min (PS4 Q4) ≈ 3.52 kW.`,
          R`If a question gives you its **own** short property table, use it, even if it differs slightly from the full tables (PS4 Q4).`
        ]],
        ['eq', [
          ['Superheat / subcool', R`T = T_{sat}@P \pm X`, '[°C]', '+ superheated, − subcooled; subcooled liquid: h ≈ h_f@T.'],
          ['Heat-pump COP (real cycle)', R`COP_{HP} = \frac{h_{cond,in} - h_{cond,out}}{h_{comp,out} - h_{comp,in}}`, '[–]', 'Use actual enthalpies, with the pressure at each state.'],
          ['Ton of refrigeration', R`1\ \text{ton} = 211\ \text{kJ/min} \approx 3.52\ \text{kW}`, '[–]', 'Capacity rating.']
        ]]
      ]
    },
    {
      num: 'Ex 20', title: 'Problem Sheet — Work to Heat 4 (compressor efficiency and real heat pumps)', wk: true,
      blocks: [
        ['para', R`Quick-check answers on the sheet: Q1 6.79 kW; Q4 (b) 0.044 kg/s (c) 2.14 kW (d) 3.29; Q5 (a) η_c = 0.670 (b) Q̇_H = 3.67 kW, COP = 4.64 (c) COP = 6.17, Q̇_H = 3.20 kW. (Q2 is in topic 18, Ex 18b; Q3 in topic 17, Ex 17b.)`],
        ['warn', 'Note', [
          R`**The official worked solutions for Problem Sheet 4 have not been released yet.** The working below is ours, checked against the sheet's numerical answers (all agree to the precision given). It will be compared with the official solutions when they are available.`
        ]],
        ['ex', 'Q1 — Compressor at 85% efficiency', [
          ['t', R`A compressor with an efficiency of 85% compresses 0.5 kg/s of saturated R-134a vapour, initially at 20 °C, to 1000 kPa. Sketch the T-s diagram and determine the power requirement in kW. [6.79 kW]`],
          ['ans'],
          ['t', R`State 1: saturated vapour at 20 °C → A-11: $h_1 = h_g = 261.59$ kJ/kg, $s_1 = s_g = 0.92234$ kJ/kg K ($P_1 = 572.07$ kPa).`],
          ['t', R`Isentropic exit at 1 MPa, $s_{2'} = 0.92234$: A-13 at 1.0 MPa has $s = 0.9179$ (40 °C, $h = 271.71$) and $s = 0.9525$ (50 °C, $h = 282.74$):`],
          ['m', R`h_{2'} = 271.71 + (282.74 - 271.71)\frac{0.92234 - 0.9179}{0.9525 - 0.9179} = 273.13\ \text{kJ/kg}`],
          ['m', R`h_2 = h_1 + \frac{h_{2'} - h_1}{\eta_c} = 261.59 + \frac{273.13 - 261.59}{0.85} = 275.16\ \text{kJ/kg}`],
          ['m', R`\dot W_{in} = \dot m(h_2 - h_1) = 0.5\times(275.16 - 261.59) = 6.79\ \text{kW}`],
          ['t', R`**T-s sketch:** point 1 on the saturated-vapour line at 20 °C; 2′ directly above it on the 1 MPa line (superheated, about 41 °C); 2 on the same 1 MPa line but to the right of 2′ (higher $s$ and $T$), as in the compressor diagram in 20.1. Quick check ✓.`]
        ]],
        ['ex', 'Q4 — 2-ton heat pump with an 85% compressor', [
          ['t', R`A building needs a 2-ton heat pump to keep it at 27 °C when it is 5 °C outside. The heat pump runs on a vapour-compression cycle with R-134a, evaporator pressure 240 kPa, condenser pressure 1600 kPa, compressor isentropic efficiency 85%. Data given: at 240 kPa, $T_{sat} = -5.37$ °C, $h_f = 43$, $h_g = 244$ kJ/kg, $s_g = 0.9222$ kJ/kg K; at 1600 kPa, $T_{sat} = 57.92$ °C, $h_f = 134$, $h_g = 275$ kJ/kg, $s_g = 0.8982$; at 1600 kPa and $s = 0.9222$, $h = 285$ kJ/kg; 1 ton = 211 kJ/min. (a) Sketch the hardware and T-s diagrams. (b) Find the mass flow rate. (c) Find the compressor power. (d) Find the COP. [(b) 0.044 kg/s (c) 2.14 kW (d) 3.29]`],
          ['svg', 'tf_rv_ps4q4_ts', 'PS4 Q4: the cycle on T-s. Saturated vapour at 240 kPa (1) is compressed to 1600 kPa: isentropically it would reach 2′ (h = 285), but with η_c = 85% it reaches 2. It condenses to saturated liquid (3) and is throttled (h₄ = h₃).'],
          ['ans'],
          ['t', R`"Ideal vapour-compression cycle" here means saturated vapour leaves the evaporator and saturated liquid leaves the condenser; only the compressor is non-ideal. Use the sheet's data:`],
          ['m', R`h_1 = h_g@240\ \text{kPa} = 244 \qquad h_{2'} = 285 \qquad h_3 = h_f@1600\ \text{kPa} = 134 = h_4\ \ \text{(kJ/kg)}`],
          ['m', R`h_2 = 244 + \frac{285 - 244}{0.85} = 292.2\ \text{kJ/kg}`],
          ['m', R`\dot Q_H = 2\times211\ \text{kJ/min} = \frac{422}{60} = 7.03\ \text{kW}`],
          ['m', R`\text{(b)}\quad \dot m = \frac{\dot Q_H}{h_2 - h_3} = \frac{7.03}{292.2 - 134} = 0.044\ \text{kg/s}`],
          ['m', R`\text{(c)}\quad \dot W_{in} = \dot m(h_2 - h_1) = 0.0444\times(292.2 - 244) = 2.14\ \text{kW}`],
          ['m', R`\text{(d)}\quad COP_{HP} = \frac{h_2 - h_3}{h_2 - h_1} = \frac{158.2}{48.2} = 3.28`],
          ['t', R`The sheet quotes 3.29, which is $7.03/2.14$ with rounded intermediate values; carried precisely it is 3.28. Note the 2-ton rating is taken as the **heating** capacity $\dot Q_H$, since it is a heat pump.`],
          ['t', R`(The sheet's data are rounded values from a different edition of the R-134a tables: the course tables give $h_g@240\ \text{kPa} = 247.28$, $s_g = 0.9346$, $h_f@1600\ \text{kPa} = 135.93$. Always use the data a question gives you.)`]
        ]],
        ['ex', 'Q5 — Real heat pump: find the compressor efficiency', [
          ['t', R`R-134a enters the condenser of a heat pump at 800 kPa and 55 °C at 0.018 kg/s and leaves at 750 kPa subcooled by 3 °C. It enters the compressor at 200 kPa superheated by 4 °C. Determine (a) the compressor isentropic efficiency, (b) the rate of heat supplied to the building and the COP, (c) the COP and heat supply if the heat pump instead ran on an ideal vapour-compression cycle between 200 and 800 kPa, and sketch its T-s diagram. [(a) 0.670 (b) 3.67 kW, 4.64 (c) 6.17, 3.20 kW]`],
          ['svg', 'tf_rv_ps4q5_ts', 'PS4 Q5: the real cycle (solid) — superheated by 4 °C at the compressor inlet, non-isentropic compression to 800 kPa and 55 °C, a 50 kPa pressure drop in the condenser and 3 °C of subcooling — compared with the ideal cycle between 200 and 800 kPa (dashed).'],
          ['ans'],
          ['t', R`Number the states compressor inlet 1, compressor exit / condenser inlet 2, condenser exit 3, valve exit 4. Assume the compressor exit state is the condenser inlet state (no line losses between them).`],
          ['t', R`**State 1:** $T_1 = T_{sat}@200\ \text{kPa} + 4 = -10.09 + 4 = -6.09$ °C. A-13 at 0.2 MPa between −10 °C ($h = 244.54$, $s = 0.9380$) and 0 °C ($h = 253.05$, $s = 0.9698$), fraction $3.91/10 = 0.391$:`],
          ['m', R`h_1 = 244.54 + 0.391\times8.51 = 247.87\ \text{kJ/kg} \qquad s_1 = 0.9380 + 0.391\times0.0318 = 0.9504\ \text{kJ/kg K}`],
          ['t', R`**State 2** (actual): 800 kPa, 55 °C, A-13 between 50 °C (286.69) and 60 °C (296.81): $h_2 = 291.75$ kJ/kg.`],
          ['t', R`**State 2′** (isentropic): 800 kPa, $s = 0.9504$, between 40 °C ($s = 0.9480$, $h = 276.45$) and 50 °C ($s = 0.9802$, $h = 286.69$):`],
          ['m', R`h_{2'} = 276.45 + (286.69 - 276.45)\frac{0.9504 - 0.9480}{0.9802 - 0.9480} = 277.22\ \text{kJ/kg}`],
          ['m', R`\text{(a)}\quad \eta_c = \frac{h_{2'} - h_1}{h_2 - h_1} = \frac{277.22 - 247.87}{291.75 - 247.87} = 0.669 \approx 0.67`],
          ['t', R`**State 3:** $T_3 = T_{sat}@750\ \text{kPa} - 3 = 29.06 - 3 = 26.06$ °C, subcooled → $h_3 \approx h_f@26.06\,{}^\circ\text{C} = 87.92$ kJ/kg (A-11).`],
          ['m', R`\text{(b)}\quad \dot Q_H = \dot m(h_2 - h_3) = 0.018\times(291.75 - 87.92) = 3.67\ \text{kW} \qquad \dot W_{in} = 0.018\times(291.75 - 247.87) = 0.790\ \text{kW}`],
          ['m', R`COP_{HP} = \frac{3.67}{0.790} = 4.64`],
          ['t', R`**(c) Ideal cycle between 200 and 800 kPa:** $h_1 = h_g@200\ \text{kPa} = 244.46$, $s_1 = 0.93773$; $h_{2}$ at 800 kPa with $s = 0.93773$ lies between the saturated-vapour row ($T_{sat} = 31.31$ °C, $h = 267.29$, $s = 0.9183$) and 40 °C ($h = 276.45$, $s = 0.9480$); $h_3 = h_f@800\ \text{kPa} = 95.47$ kJ/kg.`],
          ['m', R`h_2 = 267.29 + (276.45 - 267.29)\frac{0.93773 - 0.9183}{0.9480 - 0.9183} = 273.28\ \text{kJ/kg}`],
          ['m', R`COP_{HP} = \frac{h_2 - h_3}{h_2 - h_1} = \frac{273.28 - 95.47}{273.28 - 244.46} = 6.17 \qquad \dot Q_H = 0.018\times(273.28 - 95.47) = 3.20\ \text{kW}`],
          ['t', R`The ideal cycle has a much better COP (6.17 vs 4.64), mainly because the real compressor wastes about a third of its work (η_c = 0.67). The real cycle delivers slightly **more** heat (3.67 vs 3.20 kW) because the extra compressor work ends up as heat in the condenser, and the subcooling lowers $h_3$. All three quick checks agree.`]
        ]]
      ]
    }
  ]
}

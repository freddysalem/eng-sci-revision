{
  key: 'tf_heatpump', area: 'heat', num: '17', week: 'Weeks 9–11',
  name: 'Heat Pumps, COP and the Reversed Carnot Cycle',
  triggers: 'heat pump · refrigerator / air conditioner / freezer · "coefficient of performance" COP · Q_H = Q_L + W_in · runs a fraction of the time (duty cycle) · kJ/h → kW (÷ 3600) · "minimum power" / "maximum COP" / reversible / Carnot → T in kelvin · boiler efficiency vs heat-pump COP, unit price p per kWh, running cost, breakeven COP · air-source vs ground-source · balance point · Clausius / Kelvin–Planck statement',
  sections: [
    {
      num: '', title: 'Revision Objectives — Heat Pumps, COP and the Reversed Carnot Cycle',
      blocks: [
        ['check', 'By the end of this topic you should be able to', [
          R`Explain why **heating** matters for net zero (37% of UK greenhouse-gas emissions) and why heat pumps are central to the UK plan.`,
          R`State the **Kelvin–Planck** and **Clausius** statements of the second law and explain why a heat pump does **not** violate the Clausius statement.`,
          R`Draw the reservoir diagrams for a **heat engine**, a **heat pump** and a **refrigerator**, and write the first-law balance $Q_H = Q_L + W_{in}$.`,
          R`Define the **coefficient of performance** for a heat pump ($Q_H/W_{in}$) and a refrigerator ($Q_L/W_{in}$) and use $COP_{HP} = COP_R + 1$.`,
          R`Convert loads quoted in kJ/h to kW, and handle devices that **run for only part of the time**.`,
          R`Name the four components of a heat pump (evaporator, compressor, condenser, expansion valve), say what the **refrigerant** does in each, and compare a heat-pump central heating system with a gas boiler.`,
          R`Describe the **reversed Carnot cycle** (four processes on T-s and P-v), derive $COP_{HP,Carnot} = 1/(1 - T_L/T_H)$, and use it for the **maximum COP / minimum power**.`,
          R`Explain why COP rises as the **temperature lift** falls, what the **balance point** is, and compare **air-source** and **ground-source** heat pumps.`,
          R`Compare **running costs** of a boiler and a heat pump, find the **breakeven COP** $= \eta_b\,p_{elec}/p_{gas}$, and reason about insulation, tariffs, grants and lifetime cost.`
        ]]
      ]
    },
    {
      num: '17.1', title: 'Why Heating Matters: Energy, Net Zero and Cost',
      blocks: [
        ['para', R`This block of the unit ("Work to Heat", weeks 9b–11a) is about turning **work into heat**: using a small amount of electrical work to move a large amount of heat from a cold place to a warm one. The motivation is decarbonising heat.`],
        ['list', 'The case made in the opening lecture (1.1) and live session 1:', false, [
          R`**37% of UK greenhouse-gas emissions are associated with heating** (Department for Business, Energy & Industrial Strategy, 2018). Most homes burn natural gas in a boiler.`,
          R`**Gas prices are high and volatile.** Wholesale natural gas (quoted in GBP per therm) has swung sharply in recent years, and household energy bills are forecast to see their biggest rise in four years (BBC, 2026).`,
          R`**Heat pumps are central to the UK Net Zero plan** (DESNZ Heat Pump Net Zero Investment Roadmap), but uptake is well **below target**: the live session quotes a target of **450,000 installations per year by 2030**, against roughly **60,000** a year actually installed (the government-supported figures shown on the slide are lower still).`,
          R`So why aren't people installing them? The live session works through four common worries (17.8): heat pumps cost more to run; they only work in very well insulated homes; they don't work when it's cold; and they're unaffordable.`
        ]],
        ['warn', 'Key Insight', [
          R`A heat pump does not *make* heat from electricity (that is what an electric heater does, at best 1 kJ of heat per 1 kJ of work). It **moves** heat that is already in the outside air or ground, using work to push it "uphill" in temperature. That is why it can deliver 3–4 kJ of heat for every 1 kJ of electricity.`
        ]]
      ]
    },
    {
      num: '17.2', title: 'Recap: the Second Law of Thermodynamics',
      blocks: [
        ['para', R`A **thermal reservoir** is a body so large that its temperature stays constant however much heat is added or removed (the atmosphere, the ground, a lake). Cycles exchange heat with a **high-temperature reservoir** at $T_H$ and a **low-temperature reservoir** at $T_L$.`],
        ['para', R`**Heat engine.** Receives heat $Q_{in}$ from a hot reservoir, outputs useful work $W_{net,out}$ and **rejects waste heat** $Q_{out}$ to a cold sink. Its efficiency is`],
        ['disp', R`\eta = \frac{W_{net,out}}{Q_{in}} = 1 - \frac{Q_{out}}{Q_{in}} \tag{17.1}`],
        ['para', R`Lecture 1.2 example: a reservoir at 100 °C supplies $Q_{in} = 100$ kJ, the engine produces $W_{out} = 15$ kJ and must reject $Q_{out} = 85$ kJ to a 20 °C reservoir, so $\eta = 15/100 = 15\%$. Heat engines **must** reject heat.`],
        ['svg', 'tf_hp_reservoirs', 'Lecture 1.2: reservoir diagrams. A heat engine takes Q_H from the hot reservoir, delivers W and rejects Q_L; a heat pump or refrigerator takes in work W_in to move Q_L from the cold reservoir and deliver Q_H to the hot one.'],
        ['list', 'The two classical statements of the second law:', false, [
          R`**Kelvin–Planck:** it is impossible for any device that operates in a **cycle** to extract heat from a **single** reservoir and do an equivalent amount of work on the surroundings. Not all heat can be turned into work: $Q_{out} > 0$, so $\eta < 1$.`,
          R`**Clausius:** it is impossible to construct a system which will operate in a cycle and transfer heat from a **cooler** body to a **hotter** body **without work being done by the surroundings**.`
        ]],
        ['warn', 'Key Insight', [
          R`A heat pump moves heat from cold to hot, but it is **driven by work** from an external power source, so it does **not** violate the Clausius statement (Problem Sheet 1, Q1). The Clausius statement forbids doing it *for free*.`
        ]],
        ['eq', [
          ['Heat-engine efficiency', R`\eta = \frac{W_{net,out}}{Q_{in}} = 1 - \frac{Q_{out}}{Q_{in}}`, '[–]', 'Always < 1 (Kelvin–Planck).']
        ]]
      ]
    },
    {
      num: '17.3', title: 'Heat Pumps, Refrigerators and the Coefficient of Performance',
      blocks: [
        ['para', R`A **heat pump** receives heat $Q_L$ from a low-temperature reservoir and work $W_{in}$, and outputs heat $Q_H$ to a high-temperature reservoir. A **refrigerator** (or air conditioner, or freezer) is exactly the same machine; what differs is **which heat transfer is useful**:`],
        ['list', null, false, [
          R`**Heat pumps heat things up**: the useful output is the heat delivered to the warm space, $Q_H$.`,
          R`**Refrigerators and air conditioners cool things down**: the useful effect is the heat removed from the cold space, $Q_L$.`
        ]],
        ['para', R`Because the device runs in a cycle, the first law applied over one cycle (or per second in steady operation) gives`],
        ['disp', R`Q_H = Q_L + W_{in} \qquad\text{or}\qquad \dot Q_H = \dot Q_L + \dot W_{in} \tag{17.2}`],
        ['para', R`Efficiency is described by the **coefficient of performance**, the useful heat transfer divided by the work input:`],
        ['disp', R`COP = \frac{\text{useful heat transfer}}{W_{in}} \tag{17.3}`],
        ['disp', R`COP_{HP} = \frac{Q_H}{W_{in}} = \frac{Q_H}{Q_H - Q_L} \tag{17.4}`],
        ['disp', R`COP_{R} = \frac{Q_L}{W_{in}} = \frac{Q_L}{Q_H - Q_L} \tag{17.5}`],
        ['para', R`Subtracting (17.5) from (17.4) and using (17.2):`],
        ['disp', R`COP_{HP} - COP_R = \frac{Q_H - Q_L}{W_{in}} = 1 \quad\Rightarrow\quad COP_{HP} = COP_R + 1 \tag{17.6}`],
        ['warn', 'Note', [
          R`The lecture slides draw the heat pump with the arrows labelled $Q_{in}$ (from the hot side) and $Q_{out}$ (from the cold side) on some slides and write $COP_{HP} = Q_{out}/W_{in}$. Read the **words**, not the subscripts: for a heat pump the numerator is always the heat **delivered to the hot reservoir**, here called $Q_H$. These notes use $Q_H$, $Q_L$ throughout, as the later lectures and problem sheets do.`,
          R`COP is called a "coefficient" rather than an efficiency because it is normally **greater than 1** (a typical domestic heat pump has COP ≈ 3–4).`
        ]],
        ['warn', 'When to use', [
          R`**Loads in kJ/h:** divide by 3600 to get kW (1 kW = 3600 kJ/h). Problem sheets love kJ/h.`,
          R`**"Runs one-quarter of the time":** the average load is met by running at a **higher rate while on**. If it runs a fraction $f$ of the time, the rate while running is (average rate)/$f$ (PS1 Q3, Q4).`,
          R`**A heat pump that heats water while cooling a room** delivers both effects at once: the cooling uses $COP_R = COP_{HP} - 1$ (PS1 Q5).`
        ]],
        ['ex', 'Worked example (Live session 1 recap quiz) — heat pump vs refrigerator', [
          ['t', R`What is the difference between a heat pump and a refrigerator, and what is the COP of a heat pump?`],
          ['ans'],
          ['t', R`They are the same kind of machine (moving heat from cold to hot using work). A **heat pump's** purpose is to deliver heat to the warm space, so $COP_{HP} = Q_H/W_{in}$; a **refrigerator's** purpose is to remove heat from the cold space, so $COP_R = Q_L/W_{in}$. For the same machine and operating point $COP_{HP} = COP_R + 1$.`]
        ]],
        ['eq', [
          ['First law, cyclic device', R`Q_H = Q_L + W_{in}`, '[J or W]', 'Rates: Q̇_H = Q̇_L + Ẇ_in.'],
          ['COP, heat pump', R`COP_{HP} = \frac{Q_H}{W_{in}}`, '[–]', 'Useful output = heat delivered to the warm space.'],
          ['COP, refrigerator / AC', R`COP_{R} = \frac{Q_L}{W_{in}}`, '[–]', 'Useful output = heat removed from the cold space.'],
          ['Link between them', R`COP_{HP} = COP_R + 1`, '[–]', 'Same device, same operating point.']
        ]]
      ]
    },
    {
      num: '17.4', title: 'Refrigerants and Basic Heat Pump Operation',
      blocks: [
        ['para', R`A real heat pump moves heat using a **working fluid** called a **refrigerant**: a chemical compound used as a **heat carrier which changes from gas to liquid and then back to gas** in the refrigeration cycle. The course uses **R-134a** (tetrafluoroethane) throughout. Its relatively **low boiling point** lets it evaporate even when the outside air is cold, which is what allows low-grade heat (outside air, the ground) to be "upgraded" to a useful temperature.`],
        ['svg', 'tf_hp_loop', 'Lecture 1.3: basic heat pump operation. The refrigerant circulates through evaporator → compressor → condenser → expansion valve. It absorbs Q̇_L from the cold environment at T_L, receives Ẇ_net,in in the compressor, and rejects Q̇_H to the heated space at T_H.'],
        ['list', 'Follow the refrigerant round the loop (lecture 1.3 animation):', true, [
          R`**Evaporator** (outdoor unit or ground loop): cold, low-pressure refrigerant, colder than the outside air, **absorbs heat** $\dot Q_L$ from the cold environment and **evaporates** (liquid → vapour).`,
          R`**Compressor:** electrical work $\dot W_{net,in}$ compresses the vapour, raising its **pressure and temperature** well above the temperature of the heated space.`,
          R`**Condenser** (indoor heat exchanger / hot-water circuit): the hot vapour **rejects heat** $\dot Q_H$ to the heated space at $T_H$ and **condenses** (vapour → liquid).`,
          R`**Expansion valve:** the liquid passes through a restriction; its **pressure and temperature drop** sharply, ready to absorb heat again in the evaporator.`
        ]],
        ['warn', 'Key Insight', [
          R`The phase changes are the whole trick: evaporating and condensing absorb and release large amounts of energy (latent heat) at nearly constant temperature. Topic 18 covers phase change and how to find the refrigerant's properties; topics 19–20 analyse the cycle with numbers.`
        ]]
      ]
    },
    {
      num: '17.5', title: 'Heat Pumps in Central Heating Systems',
      blocks: [
        ['list', 'A standard (gas) central heating system (lecture 1.2):', false, [
          R`The **boiler is a heat exchanger**: natural gas is combusted to heat water.`,
          R`The hot water is **pumped throughout the property** to radiators; the system is in **constant circulation**.`,
          R`A **combi-boiler** heats domestic hot water **on demand** (no storage cylinder).`
        ]],
        ['list', 'A heat pump central heating system:', false, [
          R`**Electricity** is required to run the compressor.`,
          R`It **produces heat slowly with a small temperature difference**, so the water circulates at a lower temperature, and **radiators need a much larger surface area** (or underfloor heating).`,
          R`It can be **ground source (GSHP)** or **air source (ASHP)** (17.7).`,
          R`Heat is absorbed outside, the fluid is compressed (raising its temperature), heat is transferred to the radiators, and heat **can be stored for hot water** in a cylinder.`
        ]],
        ['para', R`Three definitions from live session 1 that you need for heat-pump questions:`],
        ['list', null, false, [
          R`**Flow temperature:** the water temperature leaving the heat pump (or boiler) and circulating through the central heating. Combi boilers: **60–70 °C**; low-temperature heat pumps: **35–55 °C**.`,
          R`**Source temperature:** the temperature of the heat pump's heat source (outside air or ground).`,
          R`**Temperature lift:** the difference between the two, $T_{lift} = T_{flow} - T_{source}$.`
        ]],
        ['disp', R`T_{lift} = T_{flow} - T_{source} \tag{17.7}`],
        ['warn', 'Key Insight', [
          R`The smaller the lift, the less work the compressor has to do per unit of heat delivered, so the **higher the COP** (17.6). That is why heat pumps are paired with low flow temperatures and big radiators, and why a warmer source (the ground in winter) beats cold air.`
        ]]
      ]
    },
    {
      num: '17.6', title: 'The Reversed Carnot Cycle',
      blocks: [
        ['para', R`**Recap: the Carnot heat engine.** The most efficient engine operating between two reservoirs is the reversible Carnot engine, with efficiency $\eta_{Carnot} = 1 - T_L/T_H$ (temperatures in **kelvin**).`],
        ['para', R`Because every process in the Carnot cycle is reversible, the whole cycle can be run **backwards**. Heat is then absorbed from the cold reservoir and rejected to the hot one, and the net work is an **input**: this is the **reversed Carnot cycle**, the ideal heat pump or refrigerator.`],
        ['svg', 'tf_hp_carnot_pv', 'Lecture 3.1: on a P-V diagram the Carnot engine runs clockwise (net work out); the reversed Carnot cycle runs anticlockwise (net work in), with Q_L absorbed at T_L and Q_H rejected at T_H.'],
        ['list', 'The four processes of the reversed Carnot cycle (lecture 3.1 numbering):', false, [
          R`**1–2 Isothermal heat addition** at $T_L$: the working fluid absorbs $Q_L$ from the cold reservoir.`,
          R`**2–3 Isentropic compression**: temperature rises from $T_L$ to $T_H$ (work in).`,
          R`**3–4 Isothermal heat rejection** at $T_H$: the fluid rejects $Q_H$ to the hot reservoir.`,
          R`**4–1 Isentropic expansion**: temperature falls from $T_H$ back to $T_L$.`
        ]],
        ['svg', 'tf_hp_carnot_ts', 'Lecture 3.1 / handout 3.2 Figure 1(a): the reversed Carnot cycle drawn inside the saturation dome on a T-s diagram. 1→2 heat addition at T_L, 2→3 isentropic compression, 3→4 heat rejection at T_H, 4→1 isentropic expansion. On T-s the areas under the horizontal lines are Q_L and Q_H; the enclosed rectangle is the net work.'],
        ['para', R`On the T-s diagram the heat transfers are areas: $Q_H = T_H\,\Delta s$ and $Q_L = T_L\,\Delta s$ (same $\Delta s$ for both horizontal lines). So $Q_L/Q_H = T_L/T_H$ and the COP depends **only on the two reservoir temperatures**:`],
        ['disp', R`COP_{HP,Carnot} = \frac{1}{1 - T_L/T_H} = \frac{T_H}{T_H - T_L} \tag{17.8}`],
        ['disp', R`COP_{R,Carnot} = \frac{1}{T_H/T_L - 1} = \frac{T_L}{T_H - T_L} \tag{17.9}`],
        ['para', R`The reversed Carnot cycle gives the **maximum possible COP** of any heat pump (or refrigerator) operating between $T_L$ and $T_H$. Real heat pumps have lower COPs, but (17.8) sets the ceiling, and hence the **minimum work** for a given heat output:`],
        ['disp', R`COP_{max} = COP_{HP,Carnot}, \qquad \dot W_{in,min} = \frac{\dot Q_H}{COP_{max}} \tag{17.10}`],
        ['warn', 'Warning', [
          R`**Always use kelvin** in (17.8)–(17.10). With °C the ratio $T_L/T_H$ is meaningless (and can be negative).`,
          R`Make sure $T_L$ is the **cold source** (outside air, ground, lake) and $T_H$ the **warm sink** (the heated space). Swapping them gives a negative or nonsensical COP.`
        ]],
        ['ex', 'Worked example (Live session 3 recap) — Carnot COP for a small lift', [
          ['t', R`A heat pump draws heat from a source at 10 °C and heats a space at 20 °C. What is its maximum (Carnot) COP?`],
          ['ans'],
          ['m', R`COP_{HP,Carnot} = \frac{1}{1 - \dfrac{10 + 273}{20 + 273}} = \frac{1}{1 - 283/293} = \frac{293}{10} = 29.3`],
          ['t', R`A 10 K lift gives a theoretical COP near 30. Real heat pumps reach about 3–5, but the trend holds: **the smaller the gap between $T_L$ and $T_H$, the higher the heat-pump COP.** (The live session contrasts a heat pump in the Arctic with one in the Antarctic to make the same point.)`]
        ]],
        ['warn', 'Note', [
          R`*Beyond the slides:* nobody builds a reversed Carnot heat pump. Compressing a wet liquid–vapour mixture (2–3) damages compressors, and the isentropic expansion (4–1) would need a turbine handling mostly liquid. The practical version, the **vapour-compression cycle** (topic 19), compresses dry vapour and replaces the turbine with a cheap expansion valve.`
        ]],
        ['eq', [
          ['Carnot engine efficiency', R`\eta_{Carnot} = 1 - \frac{T_L}{T_H}`, '[–]', 'T in kelvin.'],
          ['Max COP, heat pump', R`COP_{HP,Carnot} = \frac{1}{1 - T_L/T_H} = \frac{T_H}{T_H - T_L}`, '[–]', 'Reversed Carnot cycle; T in kelvin.'],
          ['Max COP, refrigerator', R`COP_{R,Carnot} = \frac{1}{T_H/T_L - 1} = \frac{T_L}{T_H - T_L}`, '[–]', 'Equals COP_HP,Carnot − 1.'],
          ['Minimum power', R`\dot W_{in,min} = \frac{\dot Q_H}{COP_{max}}`, '[W]', 'For a required heating load.']
        ]]
      ]
    },
    {
      num: '17.7', title: 'Deriving the Carnot COP (handout 3.2)',
      blocks: [
        ['para', R`The handout derives (17.8) the same way the Carnot engine efficiency was derived in Engineering Science (week 8), treating the working fluid as an **ideal gas** for the algebra. The result does not depend on that choice: any reversible cycle between two reservoirs has the same COP.`],
        ['deriv', 'Derivation of COP for the reversed Carnot cycle', [
          ['t', R`Start from the definition and the first law, $W_{in,net} = Q_H - Q_L$, with $Q_H = Q_{34}$ (heat rejection at $T_H$) and $Q_L = Q_{12}$ (heat addition at $T_L$). Use magnitudes:`],
          ['m', R`COP = \frac{|Q_H|}{|Q_H| - |Q_L|} = \frac{|Q_{34}|}{|Q_{34}| - |Q_{12}|}`],
          ['t', R`**Isothermal heat addition 1–2.** The non-flow energy equation is $\Delta U_{12} = Q_{12} + W_{12}$. For an ideal gas at constant temperature $\Delta U = 0$, so $Q_{12} = -W_{12}$. The isothermal work done on the gas is $W = -mRT\ln(V_2/V_1)$, so`],
          ['m', R`Q_{12} = mRT_L\ln\!\left(\frac{V_2}{V_1}\right) \qquad Q_{34} = mRT_H\ln\!\left(\frac{V_4}{V_3}\right)`],
          ['t', R`Substitute and cancel the constant $mR$:`],
          ['m', R`COP = \frac{\left|T_H\ln(V_4/V_3)\right|}{\left|T_H\ln(V_4/V_3)\right| - \left|T_L\ln(V_2/V_1)\right|}`],
          ['t', R`**Are the volume ratios equal?** For the isentropic compression 2–3, $pV^\gamma = c$ can be written $TV^{\gamma-1} = c$:`],
          ['m', R`T_LV_2^{\gamma-1} = T_HV_3^{\gamma-1} \;\Rightarrow\; V_2 = V_3\left(\frac{T_H}{T_L}\right)^{\frac{1}{\gamma-1}}`],
          ['t', R`and for the isentropic expansion 4–1, $V_1 = V_4\,(T_H/T_L)^{1/(\gamma-1)}$. Dividing,`],
          ['m', R`\frac{V_2}{V_1} = \frac{V_3}{V_4}`],
          ['t', R`Since $\ln(V_3/V_4) = -\ln(V_4/V_3)$ and we are working with magnitudes, the two logarithms are equal in size and cancel:`],
          ['m', R`COP = \frac{T_H}{T_H - T_L} = \frac{1}{\dfrac{T_H - T_L}{T_H}} = \frac{1}{1 - \dfrac{T_L}{T_H}}`]
        ]],
        ['warn', 'Warning', [
          R`**Course-material slip:** the final line of handout 3.2 (its equation 4) prints $COP = 1/(1 - T_H/T_L)$, with the ratio upside down. That would give a **negative** COP (since $T_H > T_L$). The line before it, $COP = T_H/(T_H - T_L)$, and every lecture slide give the correct form $1/(1 - T_L/T_H)$, as in (17.8).`
        ]]
      ]
    },
    {
      num: '17.8', title: 'Heat Pump Sources, Temperature Lift and the Balance Point',
      blocks: [
        ['para', R`From (17.8), the **COP increases as the reservoir temperature difference decreases**, i.e. as $T_L$ rises or $T_H$ falls. The choice of **heat source** sets $T_L$, so it matters a great deal (lecture 4.1).`],
        ['svg', 'tf_hp_cop_curve', 'Carnot COP from (17.8) for a heated space at T_H = 20 °C (solid) and a 50 °C flow temperature (dashed), against source temperature T_L. COP climbs steeply as the lift shrinks; the 10 °C → 20 °C point (29.3) is the live-session example.'],
        ['para', R`**Balance point.** A heat pump's heating capacity varies with the cold-reservoir temperature: as the outside air gets colder, the heat pump delivers **less** heat, while the building **loses more**. Where the two lines cross is the **balance point** (at the **balance temperature**):`],
        ['list', null, false, [
          R`At the balance point the heat pump exactly **matches the heating demand**.`,
          R`**Above** it (warmer outside) the heat pump delivers more than needed, so the internal temperature increases (it cycles off or modulates down).`,
          R`**Below** it (colder outside) the internal temperature decreases unless **supplementary heating** is added.`
        ]],
        ['svg', 'tf_hp_balance', 'Lecture 4.1 (adapted from Eastop & McConkey, 1993): heating capacity against ambient temperature. The heat pump\'s heating effect falls as it gets colder; the building\'s heat loss rises. They cross at the balance point; to its left supplementary heating is needed.'],
        ['html', '<table style="border-collapse:collapse;width:100%;max-width:680px;font-size:13.5px;margin:4px 0"><thead><tr style="text-align:left;color:var(--k8C8273)"><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)"></th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Air-source (ASHP)</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Ground-source (GSHP)</th></tr></thead><tbody>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>How it collects heat</b></td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Large fans move outside air across the heat exchanger</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Pipes buried in the ground: <b>horizontal</b> trenches or <b>vertical</b> boreholes</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>Source temperature</b></td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Large variation through the day and across seasons</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Much steadier, especially deep down (see below)</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)"><b>COP</b></td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Lower than a GSHP</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Higher (warmer source in winter)</td></tr>'
          + '<tr><td style="padding:6px 10px"><b>Capital cost</b></td><td style="padding:6px 10px">Lower</td><td style="padding:6px 10px">Higher (excavation / drilling)</td></tr>'
          + '</tbody></table>'],
        ['list', 'Ground temperatures (Energy Saving Trust, 2007, lecture 4.1):', false, [
          R`Seasonal temperature variation **decreases with depth**.`,
          R`**Down to about 2 m** the ground temperature still shows seasonal variation.`,
          R`**Deeper than about 10 m** the ground temperature effectively **stays constant** all year, so a **vertical GSHP** sees almost no seasonal swing.`,
          R`**Direct** systems circulate the refrigerant itself through the ground heat exchanger; **indirect** systems circulate water/antifreeze through the ground loop and pass the heat to the refrigerant via a separate heat exchanger.`
        ]],
        ['svg', 'tf_hp_ground', 'Lecture 4.1 (after GSHP, 2007): ground temperature against depth. Near the surface the temperature swings between summer and winter; the swing shrinks with depth and by about 10 m the ground is at an almost constant temperature.'],
        ['warn', 'Key Insight', [
          R`Seasonal variation in source temperature affects **every** heat pump type **except vertical GSHPs**. An ASHP has its lowest COP exactly when the heating demand is highest (the coldest days).`
        ]],
        ['eq', [
          ['Temperature lift', R`T_{lift} = T_{flow} - T_{source}`, '[K]', 'Smaller lift ⇒ higher COP.']
        ]]
      ]
    },
    {
      num: '17.9', title: 'Heat Pump Economics: the Swift Family Case Study',
      blocks: [
        ['para', R`Live session 1 investigates four common worries for a typical household. Write down the fact file: you need it for every task.`],
        ['html', '<table style="border-collapse:collapse;width:100%;max-width:520px;font-size:13.5px;margin:4px 0"><thead><tr style="text-align:left;color:var(--k8C8273)"><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">House fact file (Swift family)</th><th style="padding:7px 10px;border-bottom:1px solid var(--kE7E0D0)">Value</th></tr></thead><tbody>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Home</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">3 bedrooms, 3 occupants (+ 3 cats)</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Useful heat per year</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">11,500 kWh</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Current gas boiler efficiency</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">85%</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Proposed air-source heat pump COP</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">3.5</td></tr>'
          + '<tr><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">Unit price, gas</td><td style="padding:6px 10px;border-bottom:1px solid var(--kE7E0D0)">6.3 p per kWh (£0.063/kWh)</td></tr>'
          + '<tr><td style="padding:6px 10px">Unit price, electricity</td><td style="padding:6px 10px">26.4 p per kWh (£0.264/kWh)</td></tr>'
          + '</tbody></table>'],
        ['para', R`The energy you **buy** is the useful heat divided by the device's performance (boiler efficiency $\eta_b$ or heat-pump COP), and the running cost is that times the unit price:`],
        ['disp', R`W_{in} = \frac{Q_{useful}}{\text{device performance}}, \qquad \text{Cost} = p_{unit}\times W_{in} \tag{17.11}`],
        ['para', R`Equivalently, compare the **unit cost of useful energy**, $p_{unit}/(\text{device performance})$ (PS1 Q6). Setting the two running costs equal gives the **breakeven COP**, above which the heat pump is cheaper to run:`],
        ['disp', R`\frac{Q_{useful}}{COP}\,p_{elec} = \frac{Q_{useful}}{\eta_b}\,p_{gas} \;\Rightarrow\; COP_{breakeven} = \eta_b\,\frac{p_{elec}}{p_{gas}} \tag{17.12}`],
        ['ex', 'Task 1 — Running cost: boiler or heat pump?', [
          ['t', R`Calculate the annual running cost of the current gas boiler and of the proposed air-source heat pump on standard tariffs. Which is cheaper, and what is the result sensitive to?`],
          ['ans'],
          ['t', R`Assume each device matches the house's heat loss (no supplementary heating), count running cost only (no standing charges, maintenance or capital cost), and ignore seasonal variation of COP (a **big** assumption).`],
          ['m', R`W_{in,HP} = \frac{11\,500}{3.5} = 3286\ \text{kWh/yr} \qquad \text{Cost}_{HP} = 3286\times0.264 = \pounds 867\ \text{per year}`],
          ['m', R`W_{in,boiler} = \frac{11\,500}{0.85} = 13\,529\ \text{kWh/yr} \qquad \text{Cost}_{boiler} = 13\,529\times0.063 = \pounds 852\ \text{per year}`],
          ['t', R`On standard tariffs the **boiler is cheaper by about £15 a year**, but the difference is small. The answer is **sensitive to the device efficiency and to the unit prices**: tariff matters and COP matters. Smart meters and agile tariffs can make heat pumps very cost-effective.`]
        ]],
        ['ex', 'Task 2 — Effect of insulation', [
          ['t', R`A poorly insulated home needs 18,000 kWh of heat per year; a well insulated one needs 8,000 kWh. Calculate the heat-pump running cost (COP 3.5, £0.264/kWh) in each case and compare with the 11,500 kWh baseline.`],
          ['ans'],
          ['t', R`Assume the COP does not change (in reality a poorly insulated home usually needs a higher flow temperature, hence a lower COP) and that the heat pump is big enough in both cases.`],
          ['m', R`W_{poor} = \frac{18\,000}{3.5} = 5143\ \text{kWh} \Rightarrow \pounds 1358 \qquad W_{good} = \frac{8000}{3.5} = 2286\ \text{kWh} \Rightarrow \pounds 603`],
          ['t', R`Baseline £867. Heat pumps **work in all houses**, including poorly insulated ones; insulation simply sets **how much heat** must be delivered, and hence the work (and cost). The key is proper system design: a poorly insulated home may need a higher-capacity heat pump.`]
        ]],
        ['para', R`An IEA comparison of heating costs for different technologies and insulation levels in the UK, France and Sweden shows that **affordability depends heavily on the ratio of electricity to gas prices**. That ratio varies a lot between countries, so heat-pump economics depend on context (policy, pricing and housing stock), not on the technology alone.`],
        ['warn', 'Note', [
          R`**EPC ratings (not examined).** UK homes are rated by Energy Performance Certificates; about 12 million homes (~2/3) are in bands D–G. Minimum Energy Efficiency Standards for privately rented homes are currently EPC band **E**, rising to band **C** (or equivalent) from October 2030, subject to exemptions. Every private-rented property must have an in-date EPC.`
        ]],
        ['ex', 'Task 3 — Impact of source temperature (cold weather)', [
          ['t', R`The ASHP has a flow temperature of 50 °C and a COP of 3.5 when the outdoor air is 10 °C. (A) Find the COP when the outdoor temperature drops to −5 °C, using the course COP–lift data. (B) Find the running cost and compare with the baseline. (C) Find the breakeven COP on standard tariffs; (extension) repeat for electricity at £0.22 and £0.15 per kWh.`],
          ['svg', 'tf_hp_cop_lift', 'Schematic of the live-session COP–lift chart (data source: Cantor). Only the two course points are plotted from the slides: lift 40 K → COP 3.5 and lift 55 K → COP 2.4; the curve between them is illustrative.'],
          ['ans'],
          ['m', R`\text{(A)}\quad T_{lift} = T_{flow} - T_{source} = 50 - (-5) = 55\ \text{K} \;\Rightarrow\; COP(-5\,{}^\circ\text{C}) \approx 2.4 \ \text{(read from the chart)}`],
          ['m', R`\text{(B)}\quad \text{Cost} = \frac{11\,500}{2.4}\times0.264 = \pounds 1265\ \text{per year}`],
          ['t', R`(compared with £852 for the boiler and £867 for the heat pump at COP 3.5). Even at −5 °C the heat pump **still delivers heat**, just at higher cost. (Assumes a fixed flow temperature and a constant source temperature all year, so it is a worst case.)`],
          ['m', R`\text{(C)}\quad COP_{breakeven} = \eta_b\frac{p_{elec}}{p_{gas}} = 0.85\times\frac{0.264}{0.063} = 3.56`],
          ['t', R`On standard tariffs: COP above 3.56 → heat pump cheaper; below 3.56 → boiler cheaper. **Extension:** a dedicated heat-pump tariff at 22.0 p/kWh gives $COP_{BE} = 0.85\times0.22/0.063 = 2.97$; a smart tariff at 15.0 p/kWh gives $COP_{BE} = 2.02$. Cheaper electricity lowers the bar a lot.`],
          ['t', R`(The extension slide labels the standard tariff 26.3 p/kWh; the fact file and the 3.56 both use 26.4 p/kWh.)`]
        ]],
        ['list', 'What the cold-climate data show (Gibb et al., 2023):', false, [
          R`**COP decreases as the source temperature decreases**: more compressor work is needed for the bigger lift.`,
          R`Even on the coldest days, at **−15 °C**, heat pumps still operate with **COP ≈ 2**. Specialist cold-climate units work down to **−26 °C**.`,
          R`Mild cold climates such as the UK are well suited; indeed the **coldest European countries have the highest heat-pump sales per 1000 households**.`
        ]],
        ['para', R`**Why smart tariffs?** They help the electricity system run more efficiently: they shift demand away from the **4–7 pm peak**, reduce strain on the grid, and encourage use when electricity is **cleanest and cheapest** (less curtailment of renewables). Heat pumps (and electric vehicles) can take advantage because they run more or less continuously. The live session contrasts the grid mix at 6 am (low demand, high renewable share) with 6 pm (high demand, more gas).`],
        ['ex', 'Task 4 — Lifetime cost (simple model)', [
          ['t', R`Estimate the lifetime cost saving of the ASHP over a gas boiler across 20 years. Boiler: £852/yr, £3,000 to install, lasts ~10 years. ASHP: £867/yr, £10,000 to install, lasts ~20 years. Then repeat with the £7,500 Boiler Upgrade Scheme (BUS) grant.`],
          ['ans'],
          ['t', R`Assume static energy prices on standard tariffs (a big assumption), no maintenance or hot-water cylinder costs, no degradation and no discounting. Over 20 years the boiler must be **bought twice**.`],
          ['m', R`\text{Running: boiler } 852\times20 = \pounds 17\,040, \quad \text{ASHP } 867\times20 = \pounds 17\,340`],
          ['m', R`\text{No grant: boiler } 2\times3000 + 17\,040 \approx \pounds 23\,000, \quad \text{ASHP } 10\,000 + 17\,340 \approx \pounds 27\,000`],
          ['t', R`Without a grant the ASHP is about **£4,000 more expensive** over its life: its **infrastructure cost is higher**.`],
          ['m', R`\text{With BUS: ASHP } (10\,000 - 7500) + 17\,340 \approx \pounds 20\,000 \;\Rightarrow\; \text{about } \pounds 3000 \text{ cheaper than the boiler}`],
          ['t', R`**Subsidies significantly affect affordability.** (One slide heading says "ground-source"; the numbers and the task are for the air-source heat pump.)`]
        ]],
        ['list', 'Policy and the bigger picture:', false, [
          R`UK grants (the **Boiler Upgrade Scheme**) currently give **up to £7,500** towards an air-source or ground-source heat pump, and heat pumps carry **0% VAT**.`,
          R`Boilers are a **mature technology** (already cheap); projections suggest heat-pump installation costs will drop by **20–25% by 2030**.`,
          R`Improvements in technical performance, tariffs and insulation all feed back into lifetime cost.`
        ]],
        ['warn', 'Key Insight', [
          R`**So what should the Swift family do?** Choose a **well-sized** heat pump; improve insulation if possible (helpful but not critical); use the Boiler Upgrade Scheme and the Help to Heat scheme (for insulation); and use a smart meter with a cost-competitive tariff.`,
          R`**Wrap-up:** heat-pump economics are an interplay of **COP and tariff ratio**, not universally "more expensive"; heat pumps work in poorly and well insulated homes; they work in cold climates at reduced COP; and lifetime cost depends on capital cost, efficiency, tariff choice and policy.`
        ]],
        ['eq', [
          ['Energy bought', R`W_{in} = \frac{Q_{useful}}{\eta_b}\ \text{or}\ \frac{Q_{useful}}{COP}`, '[kWh]', 'Boiler efficiency or heat-pump COP.'],
          ['Running cost', R`\text{Cost} = p_{unit}\,W_{in}`, '[£]', 'p_unit in £/kWh.'],
          ['Unit cost of useful heat', R`\frac{p_{gas}}{\eta_b}\quad\text{vs}\quad\frac{p_{elec}}{COP}`, '[£/kWh]', 'Lower wins.'],
          ['Breakeven COP', R`COP_{breakeven} = \eta_b\,\frac{p_{elec}}{p_{gas}}`, '[–]', 'Heat pump cheaper if COP is above this.']
        ]]
      ]
    },
    {
      num: 'Ex 17a', title: 'Problem Sheet — Work to Heat 1 (heat pumps, refrigerators and running costs)', wk: true,
      blocks: [
        ['para', R`Quick-check answers on the sheet: Q2 COP = 3.5; Q3 0.53 kW; Q4 7.3 kW; Q6 (a) heat pump, (b) 3.7; Q7 (a) 0.95 yr, (b) 0.67 yr; Q8 1.7 kW; Q9 £1.71. All are confirmed below.`],
        ['ex', 'Q1 — Does a heat pump violate the second law?', [
          ['t', R`In a heat pump, energy from a low-temperature reservoir (such as the outside air) is absorbed and transferred to a higher-temperature reservoir (such as inside a house). Is this a violation of the second law of thermodynamics? Explain your answer.`],
          ['ans'],
          ['t', R`**No.** The Clausius statement says it is impossible for a cyclic device to transfer heat from a colder body to a hotter body **without work being done** by the surroundings. A heat pump is driven by an external power source; it **requires work** $W_{in}$, so it does not violate the Clausius statement.`]
        ]],
        ['ex', 'Q2 — COP of a heat pump heating a house', [
          ['t', R`A heat pump maintains a house at 25 °C. The house loses 62,000 kJ/h to the outside; people, lights, appliances, pets etc. generate 4,900 kJ/h inside. If the heat pump consumes 4.5 kW while operating, determine its COP. [3.5]`],
          ['ans'],
          ['t', R`Steady temperature means the heat pump supplies the **net** loss (internal gains cover part of it):`],
          ['m', R`\dot Q_H = (62\,000 - 4900)\ \text{kJ/h}\times\frac{1\ \text{h}}{3600\ \text{s}} = 15.86\ \text{kW}`],
          ['m', R`COP_{HP} = \frac{\dot Q_H}{\dot W_{in}} = \frac{15.86}{4.5} = 3.52`],
          ['t', R`Quick check ✓ (3.5).`]
        ]],
        ['ex', 'Q3 — Fridge that runs a quarter of the time', [
          ['t', R`A refrigerator runs one-fourth of the time, removing heat from the food compartment at an average rate of 1,200 kJ/h. If its COP is 2.5, determine the power it draws when running. [0.53 kW]`],
          ['ans'],
          ['t', R`It runs a quarter of the time, so **while running** it must remove heat four times as fast as the average:`],
          ['m', R`\dot Q_L = 4\times1200 = 4800\ \text{kJ/h} \qquad \dot W_{in} = \frac{\dot Q_L}{COP_R} = \frac{4800}{2.5} = 1920\ \text{kJ/h} = \frac{1920}{3600} = 0.53\ \text{kW}`],
          ['t', R`Quick check ✓.`]
        ]],
        ['ex', 'Q4 — Heat pump that runs a third of the time', [
          ['t', R`A heat pump with a COP of 2.5 heats a house and runs for roughly one-third of the time. The house loses heat at an average rate of 22,000 kJ/h. Determine the electric power required when running. [7.3 kW]`],
          ['ans'],
          ['m', R`\dot Q_H = 3\times22\,000 = 66\,000\ \text{kJ/h} \qquad \dot W_{in} = \frac{66\,000}{2.5} = 26\,400\ \text{kJ/h} = 7.33\ \text{kW}`],
          ['t', R`Quick check ✓ (7.3 kW).`]
        ]],
        ['ex', 'Q5 — Heat-pump water heater as a free air conditioner?', [
          ['t', R`A heat-pump water heater absorbs heat from the surrounding air and transfers it to water. It has a COP of 2.2 and consumes 2 kW. Can it meet the cooling requirements of a room at no extra cost, by absorbing heat from the room air? A room's heat gain is usually less than 5000 kJ/h.`],
          ['ans'],
          ['t', R`The same machine heats the water and cools the room. As a cooler its COP is (17.6):`],
          ['m', R`COP_{AC} = COP_{HP} - 1 = 2.2 - 1 = 1.2 \qquad \dot Q_L = COP_{AC}\,\dot W_{in} = 1.2\times2 = 2.4\ \text{kW} = 8640\ \text{kJ/h}`],
          ['t', R`8640 kJ/h > 5000 kJ/h, so **yes**: while it runs, it absorbs more than enough heat to meet the room's cooling need, at no extra cost.`]
        ]],
        ['ex', 'Q6 — Gas boiler or ground-source heat pump?', [
          ['t', R`A homeowner compares a 97%-efficient natural gas boiler with a ground-source heat pump of COP 4.5. Electricity costs £0.283/kWh and gas £0.074/kWh. (a) Which has the lower energy cost? (b) Find the breakeven COP at which both have equal running costs, and comment. [(a) heat pump (b) 3.7]`],
          ['ans'],
          ['t', R`Compare the **unit cost of useful energy** (running cost only: no standing charges, maintenance or capital; seasonal effects ignored; both meet the same demand):`],
          ['m', R`\text{Boiler: } \frac{0.074}{0.97} = \pounds 0.0763/\text{kWh} \qquad \text{Heat pump: } \frac{0.283}{4.5} = \pounds 0.0629/\text{kWh}`],
          ['t', R`(a) The **heat pump** is cheaper, by about 18% per useful kWh.`],
          ['m', R`\text{(b)}\quad COP_{breakeven} = \eta_b\,\frac{p_{elec}}{p_{gas}} = 0.97\times\frac{0.283}{0.074} = 3.71`],
          ['t', R`As long as the COP stays above **3.7**, the heat pump is cheaper at these tariffs; 4.5 is comfortably above. Lower electricity or higher gas prices would favour the heat pump further; seasonal effects that cut the COP could push it towards or below breakeven.`]
        ]],
        ['ex', 'Q7 — Payback on draught-proofing', [
          ['t', R`Effective draught-proofing can save up to 15% of a household's energy use. For a typical home it costs about £250. (a) With an annual energy bill of £1,750, how long until it pays for itself? (b) If the bill rose to £2,500? [(a) 0.95 yr (b) 0.67 yr]`],
          ['ans'],
          ['m', R`\text{Payback} = \frac{\text{cost}}{\text{annual saving}} = \frac{250}{0.15\times1750} = 0.95\ \text{yr}\ (\approx 11\ \text{months})`],
          ['m', R`\text{(b)}\quad \frac{250}{0.15\times2500} = 0.67\ \text{yr}\ (\approx 8\ \text{months})`],
          ['t', R`Higher energy prices make efficiency measures pay back faster. (Assumes the full 15% saving and ignores standing charges and non-heating use.)`]
        ]],
        ['ex', 'Q8 — Cooling a sealed house', [
          ['t', R`Your well-sealed house is at 35 °C. The air conditioner cools the whole house to 20 °C in 30 min. Its COP is 2.8. The entire mass in the house is equivalent to 800 kg of air. Determine the power drawn. [1.7 kW]`],
          ['ans'],
          ['t', R`**Well sealed** means no air leaks in or out: a rigid, closed system, so no boundary work and the heat removed equals the drop in internal energy (non-flow energy equation $\Delta U = Q + W$ with $W = 0$). Air as an ideal gas with $c_v = 0.718$ kJ/kg K:`],
          ['m', R`Q_L = mc_v\Delta T = 800\times0.718\times(308 - 293) = 8616\ \text{kJ}`],
          ['m', R`W_{in} = \frac{Q_L}{COP_{AC}} = \frac{8616}{2.8} = 3077\ \text{kJ} \qquad \dot W_{in} = \frac{3077\ \text{kJ}}{30\times60\ \text{s}} = 1.71\ \text{kW}`],
          ['t', R`Quick check ✓. Use $c_v$ (constant volume) here, not $c_p$: compare Q9, where air flows through the house.`]
        ]],
        ['ex', 'Q9 — Money "vented out" by extractor fans', [
          ['t', R`A 2.4 m high, 200 m² house is kept at 22 °C by an air conditioner with COP 3.2. Fans discharge a houseful of conditioned air once every hour; the outdoor air is at 32 °C, $\rho_{air} = 1.20$ kg/m³, and electricity costs £0.34/kWh. How much money is "vented out" in 10 hours? [£1.71]`],
          ['ans'],
          ['t', R`Now air **flows** steadily through the house (32 °C in, 22 °C out), so use the SFEE with no shaft work and negligible KE/PE: $\dot Q = \dot m c_p (T_2 - T_1)$, with $c_p = 1.005$ kJ/kg K.`],
          ['m', R`\dot V = 200\times2.4 = 480\ \text{m}^3/\text{h} \qquad \dot m = 480\times1.20 = 576\ \text{kg/h}`],
          ['m', R`\dot Q_L = 576\times1.005\times10 = 5789\ \text{kJ/h} \qquad \dot W_{in} = \frac{5789}{3.2\times3600} = 0.502\ \text{kW}`],
          ['m', R`\text{Cost} = 0.502\ \text{kW}\times10\ \text{h}\times\pounds 0.34/\text{kWh} = \pounds 1.71`],
          ['t', R`Quick check ✓.`]
        ]]
      ]
    },
    {
      num: 'Ex 17b', title: 'Problem Sheets 3 & 4 — maximum COP and minimum power', wk: true,
      blocks: [
        ['para', R`These two questions use only the Carnot COP (17.8), so they sit with this topic. Quick checks: PS3 Q5 (a) 1.53 kW, (b) 0.82 kW; PS4 Q3 (a) COP_max = 14.3, 1.24 kW, (b) 0.79 kg/s.`],
        ['ex', 'PS3 Q5 — Minimum power: air source or ground source?', [
          ['t', R`A heat pump keeps a house at 26 °C in winter. When the outside temperature drops to −4 °C the heat losses are 55,000 kJ/h. Determine the minimum power needed if heat is extracted from (a) the outside air at −4 °C, (b) the ground at 10 °C. [(a) 1.53 kW (b) 0.82 kW]`],
          ['ans'],
          ['m', R`\dot Q_H = \frac{55\,000}{3600} = 15.28\ \text{kW}`],
          ['m', R`\text{(a)}\quad COP_{max} = \frac{1}{1 - \dfrac{269}{299}} = 9.97 \qquad \dot W_{in,min} = \frac{15.28}{9.97} = 1.53\ \text{kW}`],
          ['m', R`\text{(b)}\quad COP_{max} = \frac{1}{1 - \dfrac{283}{299}} = 18.69 \qquad \dot W_{in,min} = \frac{15.28}{18.69} = 0.82\ \text{kW}`],
          ['t', R`The ground source nearly **halves** the minimum power: a 16 K lift instead of 30 K. Quick checks ✓.`]
        ]],
        ['ex', 'PS4 Q3 — Heat pump using a lake (no official solutions yet)', [
          ['t', R`A heat pump takes heat from a lake at an average winter temperature of 6 °C and keeps a house at 27 °C. (a) The house loses 64,000 kJ/h. Find the maximum COP and the minimum compressor power in kW. (b) A heat exchanger takes lake water in at 6 °C and returns it at 1 °C. Find the minimum mass flow rate of lake water ($c_p = 4.18$ kJ/kg K). [(a) COP_max = 14.3, 1.24 kW (b) 0.79 kg/s]`],
          ['ans'],
          ['m', R`\text{(a)}\quad COP_{max} = \frac{1}{1 - \dfrac{279}{300}} = 14.3 \qquad \dot Q_H = \frac{64\,000}{3600} = 17.78\ \text{kW} \qquad \dot W_{in,min} = \frac{17.78}{14.3} = 1.24\ \text{kW}`],
          ['t', R`(b) The lake water supplies the heat absorbed, $\dot Q_L = \dot Q_H - \dot W_{in}$ (17.2). For the reversible heat pump of part (a):`],
          ['m', R`\dot Q_L = 17.78 - 1.24 = 16.53\ \text{kW} \qquad \dot m_w = \frac{\dot Q_L}{c_p\,\Delta T} = \frac{16.53}{4.18\times(6 - 1)} = 0.79\ \text{kg/s}`],
          ['t', R`Both answers match the sheet's quick check (0.79 kg/s). The official worked solutions for sheet 4 have not been released yet, so this working is ours.`]
        ]],
        ['warn', 'Note', [
          R`PS4 Q3(b) asks for the "minimum" mass flow rate. Strictly, a real heat pump (more work, so less heat drawn from the lake) would need **less** lake water for the same 5 K drop; 0.79 kg/s is the flow for the reversible heat pump of part (a), which is the value the sheet quotes.`
        ]]
      ]
    }
  ]
}

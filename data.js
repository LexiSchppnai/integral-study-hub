window.COURSE = {
  meta:{
    title:"积分训练舱",
    target:"95+",
    scope:"不定积分、定积分、几何应用",
    pace:"每天两场，每场 50 分钟"
  },
  sessions:[
    {
      id:"S1",day:1,title:"先分清：函数族，还是一个数",
      desc:"不定积分不是一个孤立的答案，而是所有原函数组成的一族。先把函数族和确定的数分开，后面的公式和定理才有位置。",
      formula:"∫ <em>f(x)</em> dx = F(x) + C",
      pair:[["不定积分","全体原函数，结果是一族函数，必须带 C。"],["定积分","一个有上下限的确定数值，不带 C。"]],
      check:"过关标准：能解释为什么必须带 C，并独立完成基本积分表中的任意 3 题。",
      points:["A1","A2","A3"],
      next:{title:"换元：先找内层导数",signal:"复合函数旁边出现内层导数",move:"把内层导数凑进 d",check:"∫2x e^(x²) dx"}
    },
    {
      id:"S2",day:1,title:"先找内层导数，再决定怎么换",
      desc:"换元法的第一步不是写公式，而是观察哪一块是内层函数、哪一块是它的导数。根式题则反过来令 x 等于一个函数。",
      formula:"∫ f(φ(x)) <em>φ′(x)</em> dx = F(φ(x)) + C",
      pair:[["第一类换元","把内层导数凑进微分号，常见于指数、根式和对数复合。"],["第二类换元","令 x=φ(t)，主要用于去掉根号或简化结构。"]],
      check:"过关标准：能区分凑微分与三角代换，并独立完成 1 道指数型和 1 道根式型。",
      points:["A4","B1"],
      next:{title:"两个函数相乘，谁进入 d？",signal:"多项式乘指数、三角，或单独出现 ln x",move:"让求导后变简单的部分作为 u",check:"∫x cos x dx"}
    },
    {
      id:"S3",day:2,title:"分部积分：让新积分更容易",
      desc:"分部积分不是交换两个函数的位置，而是把原题改写成一个更容易计算的新积分。选错 u，通常会让式子越来越复杂。",
      formula:"∫ u dv = <em>uv</em> − ∫ v du",
      pair:[["优先当 u","对数、反三角、幂函数通常优先。"],["优先放 dv","指数、三角函数通常更容易积分。"]],
      check:"过关标准：能完成多项式乘指数、对数单独积分和一次循环积分。",
      points:["B2","B3","B4"],
      next:{title:"变上限积分：先换变量，再求导",signal:"积分本身是一个函数",move:"上限代入后，再乘以上限导数",check:"d/dx ∫₀^(x²) f(t) dt"}
    },
    {
      id:"S4",day:2,title:"定积分：性质与基本定理",
      desc:"定积分是确定的数，但它可以是上、下限的函数。变上限积分把定积分与求导连接起来，是期末最容易混也最容易考的综合点。",
      formula:"Φ(x) = ∫ₐˣ f(t) dt，<em>Φ′(x)=f(x)</em>",
      pair:[["积分变量","用 t，不可以继续用 x。"],["求导变量","用 x，上限是函数时还必须乘链式导数。"]],
      check:"过关标准：能处理下限为函数、上下限都是函数的求导，并能用牛顿-莱布尼茨公式求值。",
      points:["C1","C2","C3","C4"],
      next:{title:"定积分计算：先拆，再算",signal:"绝对值、分段、奇偶或周期",move:"先确定区间和对称性，再找原函数",check:"∫₀² |x−1| dx"}
    },
    {
      id:"S5",day:3,title:"定积分计算：先拆，再算",
      desc:"定积分换元要同步改上下限；遇到绝对值、分段和对称区间，先决定怎么拆。能不算原函数时，优先用性质。",
      formula:"∫₋ₐᵃ f(x) dx = 0（<em>f 为奇函数</em>）",
      pair:[["换元","换元后立即写新上下限。"],["对称","奇函数直接为 0，偶函数化成两倍。"],],
      check:"过关标准：能独立完成换元、分部、分段、绝对值和对称性各 1 题。",
      points:["C5","C6","C7","C8"],
      next:{title:"综合小测：正确率与错题回炉",signal:"方法混合出现",move:"先用 20 秒判断方法，再动笔",check:"10 道混合题"}
    },
    {
      id:"S6",day:3,title:"最后一场：综合题与错题回炉",
      desc:"95+ 不靠继续堆新题，而靠减少第一次判断错误和重复计算错误。限时做混合题，再把错题隔天重做。",
      formula:"目标：核心题正确率 ≥ <em>90%</em>",
      pair:[["综合题","积分方程、区间再现、变上限综合。"],["应用与反常","放在 95+ 拓展，按考纲选择。"],],
      check:"过关标准：混合小测至少 9/10；错题的第一处错误能说清。",
      points:["D1","D2","D3","D4","D5","D6"],
      next:{title:"进入 95+ 精修",signal:"核心计算已稳定",move:"按题型专项和错题间隔复习",check:"连续两次综合卷达到 90%+"}
    }
  ],
  modules:[
    {
      id:"foundation",title:"A · 不定积分基础",subtitle:"定义、公式与代数变形",
      points:[
        {
          id:"A1",title:"原函数与不定积分",level:"基础",phase:"80",
          concept:"若在区间 I 上 F′(x)=f(x)，则 F 是 f 的一个原函数。f 的全体原函数称为 f 的不定积分，写作 ∫f(x)dx=F(x)+C。",
          formulas:["F′(x)=f(x)","∫f(x)dx=F(x)+C","(∫f(x)dx)′=f(x)"],
          pitfalls:["不定积分必须写 +C；定积分是一个数，不带 C。","F 只是“一个”原函数，所有原函数相差常数。","连续函数一定有原函数，但原函数不一定初等。"],
          types:[["概念辨析","验证 F′(x)=f(x)，再检查常数 C。"],["由积分关系反求函数","对含积分的等式两边求导。"],["含分段函数的原函数","在原函数连续处拼接常数。"]],
          exampleQ:"设 F′(x)=f(x)，求 ∫f(x)dx。",
          exampleA:"∫f(x)dx=F(x)+C。只写 F(x) 会漏掉其余原函数。"
        },
        {
          id:"A2",title:"基本积分表",level:"基础",phase:"80",
          concept:"基本积分表就是把基本求导公式反过来用。计算前先观察能否化为表中的标准形式。",
          formulas:["∫xⁿdx=x^(n+1)/(n+1)+C，n≠−1","∫x⁻¹dx=ln|x|+C","∫eˣdx=eˣ+C","∫sin x dx=−cos x+C","∫cos x dx=sin x+C","∫sec²x dx=tan x+C","∫dx/(1+x²)=arctan x+C","∫dx/√(1−x²)=arcsin x+C"],
          pitfalls:["n=−1 是例外，积分是 ln|x|。","ln|x| 的绝对值不能随意去掉。","答案求导回去，是最快的自检方式。"],
          types:[["直接套公式","先拆项，再逐项积分。"],["分式多项式","假分式先做多项式除法。"],["简单三角","用恒等式化成 sec²、csc² 等标准形。"]],
          exampleQ:"计算 ∫(3x²−2/x+eˣ)dx。",
          exampleA:"逐项积分：x³−2ln|x|+eˣ+C。"
        },
        {
          id:"A3",title:"代数与三角恒等变形",level:"基础",phase:"80",
          concept:"很多积分没有新方法，只是需要先把被积函数整理成容易积分的形式。先化简，再选择换元或分部。",
          formulas:["tan²x=sec²x−1","1+cos 2x=2cos²x","1−cos 2x=2sin²x","x⁴/(1+x²)=x²−1+1/(1+x²)"],
          pitfalls:["不要看到复杂分式就立即换元，先做除法或拆项。","三角函数的平方常用倍角公式降次。","代数化简与换元可以连用。"],
          types:[["假分式化简","多项式除法或加减项拆分。"],["三角降幂","使用倍角公式。"],["根式配方","配成 a²±u² 后再换元。"]],
          exampleQ:"计算 ∫x⁴/(1+x²)dx。",
          exampleA:"先拆为 ∫(x²−1+1/(1+x²))dx=x³/3−x+arctan x+C。"
        },
        {
          id:"A4",title:"第一类换元：凑微分",level:"核心",phase:"80",
          concept:"若 u=φ(x)，则 du=φ′(x)dx。把积分中的内层导数与 dx 一起凑成 du，就回到标准积分。",
          formulas:["∫f(φ(x))φ′(x)dx=∫f(u)du","x dx=½d(x²)","dx/x=d(ln|x|)","eˣdx=d(eˣ)","sin x dx=−d(cos x)"],
          pitfalls:["凑微分时外面的系数必须补正确。","换元后仍要回到原变量。","不要为了凑微分强行改变原式。"],
          types:[["线性复合","u=ax+b，注意乘 1/a。"],["指数型","如 x e^(x²)，令 u=x²。"],["根式复合","如 sin√x/√x，令 u=√x。"]],
          exampleQ:"计算 ∫2x e^(x²)dx。",
          exampleA:"令 u=x²，du=2x dx，原式化为 ∫eᵘdu=eᵘ+C=e^(x²)+C。"
        }
      ]
    },
    {
      id:"methods",title:"B · 换元、分部与有理函数",subtitle:"从识别结构到完整计算",
      points:[
        {
          id:"B1",title:"第二类换元与三角代换",level:"核心",phase:"80",
          concept:"当原函数不容易直接看出时，可以令 x=ψ(t)，把积分变成关于 t 的式子。根式常通过三角代换化为平方。",
          formulas:["√(a²−x²)：x=a sin t","√(a²+x²)：x=a tan t","√(x²−a²)：x=a sec t"],
          pitfalls:["换元后必须同时替换 dx。","三角代换要保证区间上函数单调。","最后要换回 x 或用原上下限表达结果。"],
          types:[["根式型","先用三角代换消去根号。"],["配方型","先配方，再选择标准三角代换。"],["倒代换","分母幂次较高时令 x=1/t。"]],
          exampleQ:"计算 ∫dx/√(4−x²)。",
          exampleA:"令 x=2sin t，dx=2cos t dt，√(4−x²)=2cos t，积分化为 ∫dt=t+C=arcsin(x/2)+C。"
        },
        {
          id:"B2",title:"分部积分",level:"核心",phase:"80",
          concept:"由乘积求导法则得到 ∫u dv=uv−∫v du。选择 u 和 dv 的目标，是让新的积分比原题更简单。",
          formulas:["∫u dv=uv−∫v du","∫ln x dx=x ln x−x+C","∫x eˣdx=(x−1)eˣ+C"],
          pitfalls:["选错 u 会让式子更复杂。","循环积分移项后不要丢积分常数。","多项式乘指数通常先让多项式求导降次。"],
          types:[["幂函数乘指数/三角","令多项式为 u。"],["对数或反三角单独出现","令对数或反三角为 u。"],["循环积分","分部两次，移项解出原积分。"]],
          exampleQ:"计算 ∫x cos x dx。",
          exampleA:"取 u=x，dv=cos x dx，得到 x sin x−∫sin x dx=x sin x+cos x+C。"
        },
        {
          id:"B3",title:"有理函数与部分分式",level:"进阶",phase:"95",
          concept:"先把假分式化为真分式，再按分母因式分解设待定系数。目标是把复杂分式拆成若干个标准积分。",
          formulas:["1/(x²−a²)=1/(2a)(1/(x−a)−1/(x+a))","真分式按线性因子、重因子和二次不可约因子分解"],
          pitfalls:["假分式必须先做多项式除法。","不同因子、重因子和不可约二次因子要设不同形式。","不要漏掉简单分式的系数。"],
          types:[["不同线性因子","设 A/(x−a)+B/(x−b)。"],["重因子","设 A/(x−a)+B/(x−a)²。"],["不可约二次因子","设 (Mx+N)/(x²+px+q)。"]],
          exampleQ:"计算 ∫dx/(x²−1)。",
          exampleA:"拆项为 ½(1/(x−1)−1/(x+1))，积分得 ½ln|(x−1)/(x+1)|+C。"
        },
        {
          id:"B4",title:"三角有理式与特殊结构",level:"进阶",phase:"95",
          concept:"三角有理式可尝试万能代换、分子分母同乘或对称配对。目标是先降低结构复杂度，再套标准方法。",
          formulas:["t=tan(x/2)：sin x=2t/(1+t²)，dx=2dt/(1+t²)","sin³x dx 可拆出 sin x 后令 u=cos x"],
          pitfalls:["万能代换通常计算量大，先找更简单的结构。","奇数次三角函数可以拆出一个因子凑微分。","偶次三角函数优先降幂。"],
          types:[["奇次三角","拆出一个因子与 dx 组合。"],["偶次三角","用倍角公式降幂。"],["三角分式","尝试万能代换或同乘共轭。"]],
          exampleQ:"计算 ∫sin³x dx。",
          exampleA:"写作 ∫(1−cos²x)sin x dx，令 u=cos x，得 −u+u³/3+C=−cos x+cos³x/3+C。"
        }
      ]
    },
    {
      id:"definite",title:"C · 定积分与基本定理",subtitle:"数值、性质、变上限与计算方法",
      points:[
        {
          id:"C1",title:"定积分的定义与几何意义",level:"基础",phase:"80",
          concept:"定积分是分割区间后取黎曼和的极限。几何上是曲线与 x 轴围成的有向面积：x 轴上方为正，下方为负。",
          formulas:["∫ₐᵇf(x)dx=limΣf(ξᵢ)Δxᵢ","∫ₐᵃf(x)dx=0","∫ₐᵇf(x)dx=−∫ᵦᵃf(x)dx"],
          pitfalls:["定积分是数，积分变量记号可以换。","定积分是代数和，不等于几何面积。","连续一定可积；有界且有限个间断点通常也可积。"],
          types:[["定义求积分","等分、取点、求和、取极限。"],["可积性判断","检查连续、有界和间断点。"],["几何意义","先判断正负，再计算面积。"]],
          exampleQ:"∫₀¹2x dx 的几何意义是什么？",
          exampleA:"是直线 y=2x 与 x 轴之间在 [0,1] 上的有向面积，数值为 1。"
        },
        {
          id:"C2",title:"定积分的性质",level:"基础",phase:"80",
          concept:"定积分具有线性性、区间可加性和保序性。比较两个积分时，先比较被积函数；拆分区间时，注意上下限。",
          formulas:["∫ₐᵇ(αf+βg)=α∫ₐᵇf+β∫ₐᵇg","∫ₐᵇf=∫ₐᶜf+∫꜀ᵇf","f≤g ⇒ ∫ₐᵇf≤∫ₐᵇg","|∫ₐᵇf|≤∫ₐᵇ|f|"],
          pitfalls:["拆分区间时不能直接跨过不可积点。","不等式保序要求上下限方向一致。","绝对值不等式方向容易写错。"],
          types:[["比较积分大小","先比较被积函数。"],["拆分区间","按定义域或分段点拆分。"],["估计积分范围","用最大值、最小值和长度估计。"]],
          exampleQ:"在 [0,1] 上比较 ∫x dx 与 ∫x² dx。",
          exampleA:"因为 0≤x≤1 时 x≥x²，所以 ∫₀¹x dx≥∫₀¹x²dx。"
        },
        {
          id:"C3",title:"变上限积分与求导",level:"核心",phase:"80",
          concept:"若 f 连续，Φ(x)=∫ₐˣf(t)dt，则 Φ′(x)=f(x)。上限是函数时用链式法则；下限是函数时带负号。",
          formulas:["d/dx∫ₐˣf(t)dt=f(x)","d/dx∫ₐᵘ⁽ˣ⁾f(t)dt=f(u(x))u′(x)","d/dx∫ᵥ⁽ˣ⁾ᵘ⁽ˣ⁾f(t)dt=f(u)u′−f(v)v′"],
          pitfalls:["积分变量是 t，求导变量是 x，不能混写。","上限是 x² 时必须乘 2x。","下限是函数时，代入后要乘负号。"],
          types:[["上限为 x","直接代回。"],["上限为函数","代回后乘以上限导数。"],["上下限都是函数","上限项减下限项。"]],
          exampleQ:"求 d/dx∫₀^(x²)√(1+t²)dt。",
          exampleA:"上限代入得 √(1+x⁴)，再乘 (x²)′=2x，所以结果为 2x√(1+x⁴)。"
        },
        {
          id:"C4",title:"牛顿-莱布尼茨公式",level:"核心",phase:"80",
          concept:"若 f 在 [a,b] 连续，F 是 f 的一个原函数，则 ∫ₐᵇf(x)dx=F(b)−F(a)。不定积分负责找原函数，定积分负责代入上下限。",
          formulas:["∫ₐᵇf(x)dx=[F(x)]ₐᵇ=F(b)−F(a)"],
          pitfalls:["代入时上限减下限，符号方向不能反。","跨过不可积点或间断点时不能直接套公式。","不定积分的 +C 在定积分中会自动抵消。"],
          types:[["基本求值","先找原函数，再代入。"],["先化简再求值","避免直接硬算原函数。"],["变上限组合","与求导或极限综合。"]],
          exampleQ:"计算 ∫₀¹2x dx。",
          exampleA:"原函数为 x²，所以 [x²]₀¹=1−0=1。"
        },
        {
          id:"C5",title:"定积分换元法",level:"核心",phase:"80",
          concept:"定积分换元时，换的不只是变量，还要同步把上下限换成新变量的范围。换元完成后通常不需要再换回原变量。",
          formulas:["∫ₐᵇf(x)dx=∫ₐᵦf(φ(t))φ′(t)dt，a=φ(α)，b=φ(β)"],
          pitfalls:["换元后忘记修改上下限。","新上限和新下限顺序不能随意交换。","若保留原上下限，就必须最后换回 x。"],
          types:[["线性换元","上下限按同一变换同步修改。"],["根式换元","整体换掉根号和被积函数。"],["倒代换","注意零点和上下限对应关系。"]],
          exampleQ:"计算 ∫₀¹x√(1−x²)dx。",
          exampleA:"令 u=1−x²，du=−2x dx。x 从 0 到 1 时，u 从 1 到 0，所以积分为 ½∫₀¹√u du=1/3。"
        },
        {
          id:"C6",title:"定积分分部积分",level:"核心",phase:"80",
          concept:"定积分分部积分与不定积分规则相同，只是每一项都要代入上下限。边界项经常能直接算出。",
          formulas:["∫ₐᵇu dv=[uv]ₐᵇ−∫ₐᵇv du"],
          pitfalls:["边界项忘记代入上下限。","把 uv 当成仍含积分号的项。","循环积分移项后仍要代入上下限。"],
          types:[["多项式乘指数","先让多项式求导降次。"],["对数型","边界项常常是关键。"],["循环型","得到含原积分 I 的方程后解出 I。"]],
          exampleQ:"计算 ∫₀¹x eˣdx。",
          exampleA:"u=x，dv=eˣdx，得 [x eˣ]₀¹−∫₀¹eˣdx=e−(e−1)=1。"
        },
        {
          id:"C7",title:"对称性、周期性与沃利斯公式",level:"进阶",phase:"95",
          concept:"对称区间先判断奇偶性。奇函数积分为 0；偶函数可化为两倍。sin、cos 的高次积分常用沃利斯公式降低计算量。",
          formulas:["∫₋ₐᵃ f=0（f 奇）","∫₋ₐᵃ f=2∫₀ᵃf（f 偶）","∫₀^(π/2)sinⁿx dx=∫₀^(π/2)cosⁿx dx"],
          pitfalls:["先看区间是否关于 0 对称。","偶函数的两倍关系要求函数在对称区间上。","沃利斯公式的 n 为奇数或偶数时分母不同。"],
          types:[["奇偶性","先判断 f(−x)。"],["周期性","把积分区间平移到标准周期。"],["高次三角","用沃利斯公式或递推。"]],
          exampleQ:"计算 ∫₋₁¹x³dx。",
          exampleA:"x³ 是奇函数，区间关于 0 对称，所以积分为 0。"
        },
        {
          id:"C8",title:"分段函数、绝对值与区间再现",level:"进阶",phase:"95",
          concept:"遇到分段、绝对值和区间重现，先把区间拆到每个表达式稳定的一段；有时利用 x→a+b−x 的对称替换，可直接消去复杂项。",
          formulas:["|f(x)| 先找零点并分段","∫₀^π x f(sin x)dx=(π/2)∫₀^π f(sin x)dx"],
          pitfalls:["分段点要同时用于上下限和表达式。","绝对值不要直接当括号。","区间再现不是改变原积分，而是制造两个可相加的表达式。"],
          types:[["绝对值","按零点拆分。"],["分段定义","逐段代入对应表达式。"],["区间再现","令 x=a+b−t 后与原积分相加。"]],
          exampleQ:"计算 ∫₀²|x−1|dx。",
          exampleA:"拆为 ∫₀¹(1−x)dx+∫₁²(x−1)dx=½+½=1。"
        }
      ]
    },
    {
      id:"advanced",title:"D · 95+ 综合与应用",subtitle:"方程、证明、反常积分与几何应用",
      points:[
        {
          id:"D1",title:"含未知积分的函数方程",level:"进阶",phase:"95",
          concept:"若未知函数中出现定积分 ∫ₐᵇf(t)dt，先把这个定积分整体设为常数 A。再把 f 写成含 A 的表达式，回代求 A。",
          formulas:["A=∫ₐᵇf(t)dt","将 f(x) 写成含 A 的表达式，再对两边积分"],
          pitfalls:["未知积分不是 x 的函数，不能对 x 直接求导。","回代时积分变量要换成 t。","求出 A 后还要检查原式。"],
          types:[["常数型未知积分","设 A 后解方程。"],["积分上下限也含未知函数","先求导化为微分方程。"],["分段函数积分方程","分别讨论定义区间。"]],
          exampleQ:"若 f(x)=x+2∫₀¹f(t)dt，求 f(x)。",
          exampleA:"设 A=∫₀¹f(t)dt，则 f(x)=x+2A。回代得 A=½+2A，故 A=−½，f(x)=x−1。"
        },
        {
          id:"D2",title:"变上限综合：极限与求导",level:"进阶",phase:"95",
          concept:"变上限积分与极限综合时，常先用洛必达法则，再对积分求导；若积分内部还含 x，先拆分或换元，把 x 从被积函数中移出去。",
          formulas:["lim F(x)/G(x) 满足条件时可用洛必达","∫₀ˣ(x−t)f(t)dt=x∫₀ˣf(t)dt−∫₀ˣtf(t)dt"],
          pitfalls:["洛必达前检查 0/0 或 ∞/∞ 型。","求导的是积分函数，不是 f(x)。","积分内含有 x 时不能直接把 f(x) 当常数。"],
          types:[["0/0 型极限","洛必达 + 变上限求导。"],["积分内含 x","拆分或换元。"],["高阶导数","连续对变上限函数求导。"]],
          exampleQ:"求 lim(x→0) [1/x²]∫₀ˣ t eᵗdt。",
          exampleA:"被积函数 t eᵗ=t+O(t²)，因此 ∫₀ˣt eᵗdt=x²/2+O(x³)；除以 x² 后，极限为 1/2。也可以用洛必达法则验证。"
        },
        {
          id:"D3",title:"积分不等式与证明题",level:"进阶",phase:"95",
          concept:"证明积分不等式时，先比较被积函数，再利用保序性；若函数单调，可考虑积分中值定理或构造变上限函数。",
          formulas:["f≤g ⇒ ∫f≤∫g","构造 Φ(x)=∫ₐˣ[f(t)−g(t)]dt，研究 Φ′"],
          pitfalls:["上下限方向不同不能直接比较。","构造辅助函数后要写清导数和端点。","不能把积分中值定理中的 ξ 当作已知常数。"],
          types:[["直接比较","比较被积函数。"],["单调与中值","利用函数单调性。"],["构造变上限函数","把不等式转化为函数单调性。"]],
          exampleQ:"若 0≤f≤1，证明 ∫₀¹f²≤∫₀¹f。",
          exampleA:"在 [0,1] 上 f²≤f，由定积分保序性直接得到结论。"
        },
        {
          id:"D4",title:"方法选择与递推综合",level:"进阶",phase:"95",
          concept:"综合题首先看结构：乘积、复合、根式、分段还是含未知积分。先选一个主方法，再允许第二次换元或分部。",
          formulas:["先识别 → 再选主方法 → 最后检查变量与上下限"],
          pitfalls:["同题连续换元时变量名混用。","分部积分后不要忘记把换元和上下限补齐。","递推题要保留 n 的范围。"],
          types:[["先换元再分部","换元简化结构，再处理乘积。"],["先分部再换元","降次后出现新的标准积分。"],["递推关系","用分部积分建立 Iₙ 与 Iₙ₋₁。"]],
          exampleQ:"建立 Iₙ=∫₀¹xⁿeˣdx 的递推。",
          exampleA:"令 u=xⁿ，dv=eˣdx，得 Iₙ=e−n Iₙ₋₁。"
        },
        {
          id:"D5",title:"反常积分与 p-积分",level:"进阶",phase:"95",
          concept:"反常积分把无穷区间或函数无界点写成极限。p-积分是最常用的判别基准。",
          formulas:["∫₁^∞x⁻ᵖdx 收敛 ⇔ p>1","∫₀¹x⁻ᵖdx 收敛 ⇔ p<1"],
          pitfalls:["先找无界点或无穷区间。","不能直接套牛顿-莱布尼茨公式忽略极限。","多个奇点要把积分拆成多段分别判断。"],
          types:[["无穷区间","写成上限极限。"],["无界函数","写成趋近奇点的极限。"],["比较判别","与 p-积分比较。"]],
          exampleQ:"判断 ∫₁^∞x⁻²dx。",
          exampleA:"p=2>1，所以收敛，值为 1。"
        },
        {
          id:"D6",title:"面积、体积与几何应用",level:"进阶",phase:"95",
          concept:"几何应用的核心是先把图形关系写成上下界，再建立积分。面积使用上下曲线之差；旋转体体积使用圆盘、垫片或壳层。",
          formulas:["面积 S=∫ₐᵇ[上曲线−下曲线]dx","绕 x 轴圆盘法 V=π∫ₐᵇ[f(x)]²dx","两条曲线之间 V=π∫ₐᵇ([上]²−[下]²)dx"],
          pitfalls:["先画图并找交点，再确定上下界。","面积永远非负；定积分本身可以带符号。","体积公式中的平方属于半径，不是被积函数整体。"],
          types:[["平面面积","上下曲线之差。"],["圆盘法","垂直于旋转轴的截面是圆。"],["垫片法","内外半径都要平方。"]],
          exampleQ:"求 y=x 与 y=x² 在 [0,1] 之间的面积。",
          exampleA:"上曲线是 x，下曲线是 x²，S=∫₀¹(x−x²)dx=1/2−1/3=1/6。"
        }
      ]
    }
  ],
  questions:[
    {id:"Q1",point:"A1",diff:1,type:"mcq",brief:"先验证定义，不要只凭“看起来像原函数”。",task:"若 F′(x)=f(x)，则 ∫f(x)dx 等于什么？",options:["F(x)+C","F(x)","f′(x)","F′(x)+C"],answer:0,hints:["不定积分表示全体原函数。","F(x) 只是其中一个原函数。"],solution:"所有原函数相差常数，因此 ∫f(x)dx=F(x)+C。"},
    {id:"Q2",point:"A2",diff:1,type:"mcq",brief:"逐项积分，注意 1/x 是特殊情况。",task:"计算 ∫(3x²−2/x+eˣ)dx。",options:["x³−2ln|x|+eˣ+C","x³−2/x+eˣ+C","3x³−2ln|x|+eˣ+C","x³−2ln x−eˣ+C"],answer:0,hints:["∫x²dx=x³/3。","∫1/x dx=ln|x|。"],solution:"逐项积分得 x³−2ln|x|+eˣ+C。"},
    {id:"Q3",point:"A3",diff:2,type:"open",brief:"先做代数化简，不要直接换元。",task:"计算 ∫x⁴/(1+x²)dx。",hints:["把假分式写成多项式加真分式。","x⁴/(1+x²)=x²−1+1/(1+x²)。"],solution:"原式=∫(x²−1+1/(1+x²))dx=x³/3−x+arctan x+C。"},
    {id:"Q4",point:"A3",diff:2,type:"mcq",brief:"把 tan²x 化成 sec²x−1。",task:"计算 ∫tan²x dx。",options:["tan x−x+C","tan x+x+C","sec²x−x+C","−cot x+C"],answer:0,hints:["tan²x=sec²x−1。","∫sec²x dx=tan x+C。"],solution:"原式=∫(sec²x−1)dx=tan x−x+C。"},
    {id:"Q5",point:"A4",diff:1,type:"open",brief:"内层函数是 x²，旁边有它的导数 2x。",task:"计算 ∫2x e^(x²)dx。",hints:["令 u=x²。","du=2x dx。"],solution:"令 u=x²，原式=∫eᵘdu=eᵘ+C=e^(x²)+C。"},
    {id:"Q6",point:"A4",diff:2,type:"mcq",brief:"把 1/√x 看成内层函数的导数。",task:"计算 ∫sin√x/√x dx。",options:["−2cos√x+C","2cos√x+C","−cos√x+C","2sin√x+C"],answer:0,hints:["令 u=√x。","du=1/(2√x)dx。"],solution:"原式=2∫sin u du=−2cos u+C=−2cos√x+C。"},
    {id:"Q7",point:"B1",diff:2,type:"mcq",brief:"根式 a²−x² 对应正弦代换。",task:"计算 ∫dx/√(4−x²)。",options:["arcsin(x/2)+C","arcsin(2x)+C","arctan(x/2)+C","½ln|2+x|+C"],answer:0,hints:["令 x=2sin t。","√(4−x²)=2cos t。"],solution:"令 x=2sin t，积分化为 ∫dt=t+C=arcsin(x/2)+C。"},
    {id:"Q8",point:"B1",diff:2,type:"mcq",brief:"这是 arctan 的标准形式。",task:"计算 ∫dx/(x²+4)。",options:["½arctan(x/2)+C","arctan(x/2)+C","2arctan(x/2)+C","ln(x²+4)+C"],answer:0,hints:["提出 4：x²+4=4[(x/2)²+1]。","使用 ∫du/(1+u²)=arctan u。"],solution:"∫dx/(x²+4)=½arctan(x/2)+C。"},
    {id:"Q9",point:"B2",diff:2,type:"open",brief:"令多项式为 u，让它求导后降次。",task:"计算 ∫x cos x dx。",hints:["取 u=x，dv=cos x dx。","v=sin x。"],solution:"∫x cos x dx=x sin x−∫sin x dx=x sin x+cos x+C。"},
    {id:"Q10",point:"B2",diff:2,type:"mcq",brief:"对数单独出现，也可以做分部积分。",task:"计算 ∫ln x dx。",options:["x ln x−x+C","x ln x+x+C","ln²x/2+C","x/ln x+C"],answer:0,hints:["取 u=ln x，dv=dx。","du=dx/x，v=x。"],solution:"∫ln x dx=x ln x−∫1dx=x ln x−x+C。"},
    {id:"Q11",point:"B3",diff:3,type:"open",brief:"先做部分分式分解。",task:"计算 ∫dx/(x²−1)。",hints:["x²−1=(x−1)(x+1)。","1/(x²−1)=½(1/(x−1)−1/(x+1))。"],solution:"积分得 ½ln|x−1|−½ln|x+1|+C=½ln|(x−1)/(x+1)|+C。"},
    {id:"Q12",point:"B4",diff:3,type:"open",brief:"凑出内层函数的导数。",task:"计算 ∫sin x/(1+cos x)dx。",hints:["令 u=1+cos x。","du=−sin x dx。"],solution:"原式=−∫du/u=−ln|u|+C=−ln|1+cos x|+C。"},
    {id:"Q13",point:"C1",diff:1,type:"mcq",brief:"定积分结果是一个确定的数。",task:"∫₀¹2x dx 等于什么？",options:["1","2","x²","x²+C"],answer:0,hints:["原函数是 x²。","代入上下限相减。"],solution:"∫₀¹2x dx=[x²]₀¹=1。"},
    {id:"Q14",point:"C2",diff:2,type:"mcq",brief:"先比较被积函数，再利用保序性。",task:"在 [0,1] 上，∫x dx 与 ∫x² dx 的大小关系是？",options:["∫x dx>∫x²dx","∫x dx<∫x²dx","二者相等","无法比较"],answer:0,hints:["0≤x≤1 时 x≥x²。","定积分保序。"],solution:"因为 x≥x²，所以 ∫₀¹x dx≥∫₀¹x²dx；实际差为 1/6。"},
    {id:"Q15",point:"C3",diff:2,type:"mcq",brief:"上限是 x²，求导时还要乘链式因子。",task:"求 d/dx∫₀^(x²)√(1+t²)dt。",options:["2x√(1+x⁴)","√(1+x⁴)","2x√(1+x²)","f(x²)"],answer:0,hints:["先把 x² 代入被积函数。","再乘 (x²)′=2x。"],solution:"结果为 √(1+(x²)²)·2x=2x√(1+x⁴)。"},
    {id:"Q16",point:"C3",diff:3,type:"mcq",brief:"上限项减下限项，两个链式因子都不能漏。",task:"求 d/dx∫ₓ^(x²)f(t)dt。",options:["2xf(x²)−f(x)","2xf(x²)+f(x)","f(x²)−f(x)","f(x²)"],answer:0,hints:["上限是 x²，下限是 x。","上限代入后乘 2x，下限代入后乘 1。"],solution:"公式为 f(x²)·2x−f(x)·1=2xf(x²)−f(x)。"},
    {id:"Q17",point:"C4",diff:1,type:"mcq",brief:"先找原函数，再代入上下限。",task:"∫₀¹x eˣdx 等于多少？",options:["1","e−1","e","0"],answer:0,hints:["用分部积分。","原函数为 (x−1)eˣ。"],solution:"∫₀¹x eˣdx=[(x−1)eˣ]₀¹=0−(−1)=1。"},
    {id:"Q18",point:"C5",diff:2,type:"open",brief:"换元后上下限也要跟着变。",task:"计算 ∫₀¹x√(1−x²)dx。",hints:["令 u=1−x²。","x 从 0 到 1 时，u 从 1 到 0。"],solution:"令 u=1−x²，du=−2x dx，原式=½∫₀¹√u du=1/3。"},
    {id:"Q19",point:"C6",diff:2,type:"mcq",brief:"边界项 [uv] 也需要代入上下限。",task:"∫₀¹x eˣdx 使用分部积分时，正确结果包含哪一项？",options:["[x eˣ]₀¹−∫₀¹eˣdx","x eˣ−∫x eˣdx","[eˣ]₀¹−∫₀¹x dx","[x²]₀¹−∫₀¹eˣdx"],answer:0,hints:["取 u=x，v=eˣ。","公式 ∫u dv=[uv]−∫v du。"],solution:"正确代入为 [x eˣ]₀¹−∫₀¹eˣdx，结果为 1。"},
    {id:"Q20",point:"C7",diff:2,type:"mcq",brief:"先判断奇偶性，不要急忙找原函数。",task:"∫₋₁¹x³dx 等于什么？",options:["0","1","2","1/4"],answer:0,hints:["x³ 是奇函数。","对称区间上奇函数积分为 0。"],solution:"x³ 在 [−1,1] 上为奇函数，积分为 0。"},
    {id:"Q21",point:"C7",diff:3,type:"mcq",brief:"先用半角公式降低次数。",task:"∫₀^π sin²x dx 等于什么？",options:["π/2","π","2π","0"],answer:0,hints:["sin²x=(1−cos 2x)/2。","∫₀^πcos 2x dx=0。"],solution:"∫₀^π(1−cos 2x)/2dx=π/2。"},
    {id:"Q22",point:"C8",diff:3,type:"open",brief:"在 x=1 处拆开，去掉绝对值。",task:"计算 ∫₀²|x−1|dx。",hints:["x<1 时是 1−x，x>1 时是 x−1。","分别从 0 到 1、1 到 2 积分。"],solution:"原式=∫₀¹(1−x)dx+∫₁²(x−1)dx=½+½=1。"},
    {id:"Q23",point:"D1",diff:3,type:"mcq",brief:"定积分整体是常数，先设成 A。",task:"若 f(x)=x+2∫₀¹f(t)dt，则 f(x) 等于什么？",options:["x−1","x+1","2x−1","x+½"],answer:0,hints:["设 A=∫₀¹f(t)dt，则 f(x)=x+2A。","两边从 0 到 1 积分求 A。"],solution:"A=½+2A，所以 A=−½，f(x)=x−1。"},
    {id:"Q24",point:"D2",diff:3,type:"mcq",brief:"先把变上限积分看作函数，再处理极限。",task:"lim(x→0) [1/x²]∫₀ˣt eᵗdt 等于什么？",options:["1/2","1","0","不存在"],answer:0,hints:["分母趋于 0，分子也趋于 0。","可以把 eᵗ写成 1+t+… 展开。"],solution:"被积函数 t eᵗ=t+O(t²)，积分约 x²/2+O(x³)，除以 x² 后极限为 ½。"},
    {id:"Q25",point:"D3",diff:3,type:"mcq",brief:"先比较被积函数，再利用保序性。",task:"若 0≤f(x)≤1，下列哪项必然成立？",options:["∫₀¹f²dx≤∫₀¹f dx","∫₀¹f²dx≥∫₀¹f dx","∫₀¹f dx≤0","无法比较"],answer:0,hints:["在 [0,1] 上 f²≤f。","积分保持不等号方向。"],solution:"由 f²≤f 和定积分保序性，得 ∫f²≤∫f。"},
    {id:"Q26",point:"D4",diff:3,type:"mcq",brief:"用分部积分建立相邻两项的关系。",task:"若 Iₙ=∫₀¹xⁿeˣdx，则正确的递推是？",options:["Iₙ=e−nIₙ₋₁","Iₙ=e+nIₙ₋₁","Iₙ=1−nIₙ₋₁","Iₙ=eIₙ₋₁"],answer:0,hints:["令 u=xⁿ，dv=eˣdx。","v=eˣ，du=nxⁿ⁻¹dx。"],solution:"Iₙ=[xⁿeˣ]₀¹−n∫₀¹xⁿ⁻¹eˣdx=e−nIₙ₋₁。"},
    {id:"Q27",point:"D5",diff:3,type:"mcq",brief:"p-积分的 p 越大，尾部衰减越快。",task:"∫₁^∞x⁻ᵖdx 在什么条件下收敛？",options:["p>1","p<1","p=1","所有 p"],answer:0,hints:["这是无穷区间上的 p-积分。","p>1 时幂函数衰减足够快。"],solution:"当 p>1 时收敛，值为 1/(p−1)；p≤1 时发散。"},
    {id:"Q28",point:"D6",diff:3,type:"open",brief:"先画图，确定哪条曲线在上方。",task:"求 y=x 与 y=x² 在 [0,1] 之间的面积。",hints:["0≤x≤1 时 x≥x²。","面积=∫(上−下)dx。"],solution:"S=∫₀¹(x−x²)dx=1/2−1/3=1/6。"},
    {id:"Q29",point:"D6",diff:3,type:"mcq",brief:"绕 x 轴旋转，半径就是函数值。",task:"曲线 y=√x 从 x=0 到 x=1 绕 x 轴旋转所得体积是多少？",options:["π/2","π","2π","π/4"],answer:0,hints:["圆盘法 V=π∫y²dx。","y²=x。"],solution:"V=π∫₀¹x dx=π/2。"}
  ]
};

window.EmbeddedLessons ||= {};
window.EmbeddedLessons.nzcv = function (host) {
  const examples = [
    ['5 − 5', 'CMP', '5', '5'],
    ['3 − 5', 'SUBS', '3', '5'],
    ['0xFFFFFFFF + 1', 'ADDS', '0xFFFFFFFF', '1'],
    ['0x7FFFFFFF + 1', 'ADDS', '0x7FFFFFFF', '1']
  ];
  const flags = [
    ['N', 'Negative', '负号', '截取 32 位后，最高位为 1 就置 1。'],
    ['Z', 'Zero', '零', '结果的 32 个二进制位全为 0 就置 1。'],
    ['C', 'Carry', '进位', '加法有进位置 1，减法没有借位置 1。'],
    ['V', 'Overflow', '溢出', '有符号运算的数学结果超出 32 位有符号范围就置 1。']
  ];
  const root = document.createElement('section');
  root.className = 'nzcv-demo';
  root.setAttribute('aria-label','32 位状态标志实验');
  const icon = name => window.studyIcons?.[name] || '';
  const find = s => root.querySelector(s);
  const all = s => [...root.querySelectorAll(s)];
  const hex = n => '0x'+(n>>>0).toString(16).toUpperCase().padStart(8,'0');
  const signed = n => n<0 ? '('+n+')' : n;
  function word(raw) {
    const s = raw.trim();
    if (!/^(?:0x[0-9a-f]{1,8}|[+-]?\d+)$/i.test(s)) return null;
    const n = Number(s);
    return n < -2147483648 || n > 4294967295 ? null : n >>> 0;
  }
  root.innerHTML = `
    <style>
      .nzcv-demo{container-type:inline-size;min-width:0;max-width:100%;font:15px/1.65 "Microsoft YaHei",sans-serif;color:#1d373d;overflow-wrap:anywhere;letter-spacing:0}
      .nzcv-demo *{box-sizing:border-box;letter-spacing:0}
      .nzcv-demo h4{font-size:16px;color:#174d47;line-height:1.5;margin:16px 0 8px}
      .nzcv-demo p{margin:6px 0;font-size:14px;line-height:1.7}
      .nzcv-demo button,.nzcv-demo input,.nzcv-demo select{font:inherit;font-size:14px;color:#204549;padding:7px 11px;min-height:38px;margin:0;border:1px solid #c7d9d6;background:white;border-radius:6px;min-width:0;max-width:100%}
      .nzcv-demo button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px}
      .nzcv-demo svg{width:16px;height:16px;flex:none}
      .nzcv-demo button:hover{border-color:#00826d;background:#f1f7f6}
      .nzcv-demo button[aria-pressed=true]{background:#0a6959;color:white;border-color:#0a6959}
      .nzcv-demo :is(input,button,select):focus-visible{outline:2px solid #178971;outline-offset:2px}
      .nzcv-demo .nz-ops,.nzcv-demo .nz-fields{display:flex;gap:7px;align-items:end;flex-wrap:wrap}
      .nzcv-demo .nz-fields{margin:10px 0;gap:10px}
      .nzcv-demo label{flex:1;min-width:0;color:#385b60;font-size:13px;font-weight:600}
      .nzcv-demo input,.nzcv-demo select{width:100%;display:block;font:16px/1.4 Consolas,monospace;margin:4px 0 0;padding:7px 8px}
      .nzcv-demo [aria-invalid=true]{border-color:#b33e22}
      .nzcv-demo [role=alert]{color:#943b20;font-size:14px}
      .nzcv-demo [hidden]{display:none!important}
      .nzcv-demo .nz-ops button{flex:1;white-space:nowrap}
      .nzcv-demo .nz-fields button{width:40px;padding:0;min-height:39px}
      .nzcv-demo .nz-fields button svg{height:18px;width:18px}
      .nzcv-demo .nz-code{color:#3d4677;font:600 15px/1.6 Consolas,monospace}
      .nzcv-demo .nz-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;text-align:center;margin:9px 0}
      .nzcv-demo .nz-bit{font:600 14px/2.05 Consolas,monospace;background:#e9eff5;color:#34516e}
      .nzcv-demo .nz-bit b{color:white;background:#a44d16;padding:2px 0}
      .nzcv-demo .nz-flag{padding:6px 0;background:#edf1f4;color:#465768;border-bottom:3px solid #a9b5c3}
      .nzcv-demo .nz-flag[data-flag="1"]{background:#e2f4ed;color:#075b49;border-bottom-color:#128064}
      .nzcv-demo .nz-flag strong,.nzcv-demo .nz-flag small{color:inherit;display:block}
      .nzcv-demo .nz-flag strong{font:700 20px/1.5 Consolas,monospace}
      .nzcv-demo .nz-flag small{font-size:12px;line-height:1.55}
      .nzcv-demo .nz-explain{padding-left:11px;border-left:3px solid #759e9b;margin:10px 0}
      .nzcv-demo .nz-explain b{color:#075f53}
      .nzcv-demo .nz-explain[data-alert="true"]{border-color:#ce7737}
      .nzcv-demo .nz-explain[data-alert="true"] b{color:#a34418}
      .nzcv-demo details{padding:5px 0 0;margin:8px 0 0;color:#2e4956;border:0;border-top:1px solid #d5e1e0}
      .nzcv-demo summary{cursor:pointer;font-weight:600;font-size:14px;color:#086254;line-height:1.7}
      @container(max-width:430px){
        .nzcv-demo .nz-flag small{font-size:11px}
        .nzcv-demo .nz-bit{font-size:12px}
        .nzcv-demo .nz-fields{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 38px;gap:6px}
        .nzcv-demo .nz-fields button{width:38px}
        .nzcv-demo input{padding-inline:4px;font-size:15px}
        .nzcv-demo .nz-ops button{font-size:13px;padding-inline:5px}
      }
      @container(max-width:310px){
        .nzcv-demo .nz-fields{grid-template-columns:minmax(0,1fr) 38px}
        .nzcv-demo .nz-fields label:first-child{grid-column:1/-1}
        .nzcv-demo .nz-flag strong{font-size:17px}
        .nzcv-demo .nz-bit{font-size:11px}
      }
    </style>
    <h4>① 选一条指令，算出结果</h4>
    <label>典型算例<select aria-label="典型算例">
      ${examples.map(([name,op],i)=>`<option value="${i}">${op}　${name}</option>`).join('')}
      <option value="" disabled>自定义</option>
    </select></label>
    <div class="nz-fields">
      <label>R0 · 第一个数<input type="text" spellcheck="false" autocomplete="off"></label>
      <label>R1 · 第二个数<input type="text" spellcheck="false" autocomplete="off"></label>
      <button type="button" title="恢复 5 − 5" aria-label="恢复 5 − 5" data-reset>${icon('rotate-ccw')||'重置'}</button>
    </div>
    <div class="nz-ops" role="group" aria-label="指令">
      <button type="button" data-op="ADDS">${icon('plus')}ADDS</button>
      <button type="button" data-op="SUBS">${icon('minus')}SUBS</button>
      <button type="button" data-op="CMP">CMP</button>
    </div>
    <div role="alert"></div>
    <div class="nz-result"></div>
    <details><summary>四个标志的英文和位置</summary>
      ${flags.map(([letter,name,title,meaning],i)=>`<p><b>${letter} · ${name} · ${title}（第 ${31-i} 位）</b><br>${meaning}</p>`).join('')}
      <p>ADDS 和 SUBS 末尾的 S 表示同时更新标志。CMP 比较两个数，只写标志。CPSR 是记录当前处理器状态的寄存器。</p>
    </details>`;
  host.replaceChildren(root);
  const picker = find('select');
  const fields = all('input');
  const result = find('.nz-result');
  let operation;
  function update() {
    const [a,b] = fields.map(input=>{
      const n = word(input.value);
      input.setAttribute('aria-invalid',String(n===null));
      return n;
    });
    all('[data-op]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.op===operation)));
    const match = examples.findIndex(([,op,x,y])=>op===operation && word(x)===a && word(y)===b);
    picker.value = match<0 ? '' : String(match);
    result.hidden = a===null || b===null;
    find('[role=alert]').textContent = result.hidden ? '请输入 −2147483648 至 4294967295 的十进制整数，或 0x 开头、至多 8 位的十六进制数。' : '';
    if(result.hidden) return;
    const add = operation==='ADDS';
    const compare = operation==='CMP';
    // 32-bit operands have exact 33-bit sums and differences in Number.
    const raw = add ? a+b : a-b;
    const math = add ? (a|0)+(b|0) : (a|0)-(b|0);
    const r = raw>>>0;
    const n = r>>>31, z = Number(r===0);
    const c = Number(add ? raw>0xffffffff : raw>=0);
    const v = Number(math < -2147483648 || math>2147483647);
    const values = [n,z,c,v];
    const op = add ? '+' : '−';
    const binary = r.toString(2).padStart(32,'0').match(/.{8}/g);
    const carryText = add ? c ? '和超过 4294967295，产生进位。' : '和能放入 32 位，没有进位。'
      : c ? '第一个数大于或等于第二个数，减法不借位。' : '第一个数较小，减法要借位。';
    const conditional = [
      z?'EQ（Z=1）':'NE（Z=0）', n?'MI（N=1）':'PL（N=0）',
      c?'CS / HS（C=1）':'CC / LO（C=0）', v?'VS（V=1）':'VC（V=0）'
    ];
    result.innerHTML = `
      <p class="nz-code">${operation} ${compare?'':'R2, '}R0, R1</p>
      <p>${compare?'比较 R0 − R1，只更新标志，不写回差值。':'将 R0 '+op+' R1 的低 32 位写进 R2，同时更新标志。'}</p>
      <div class="nz-grid" aria-label="结果的 32 个二进制位">${binary.map((octet,i)=>`<span class="nz-bit">${i===0?'<b>'+octet[0]+'</b>'+octet.slice(1):octet}</span>`).join('')}</div>
      <p>${compare?'比较用的差':'R2'}　<b>${hex(r)}</b>　按有符号数读为 ${r|0}。</p>
      <h4>② 用两种方式看同一组数</h4>
      <div class="nz-grid" role="status">${flags.map(([letter,name,title],i)=>`<div class="nz-flag" data-flag="${values[i]}"><small>位 ${31-i}</small><strong>${letter}=${values[i]}</strong><small>${name}</small></div>`).join('')}</div>
      <p>最左一位是 ${n}，所以 N=${n}。${z?'32 位全是 0，Z=1。':'至少有一位是 1，Z=0。'}</p>
      <div class="nz-explain" data-alert="${!!(add?c:!c)}"><b>无符号 · C=${c}</b>
        <p>${a} ${op} ${b} = ${raw}。${carryText}</p></div>
      <div class="nz-explain" data-alert="${!!v}"><b>有符号 · V=${v}</b>
        <p>${signed(a|0)} ${op} ${signed(b|0)} = ${math}。${v?'超出':'仍在'} −2147483648 到 2147483647 的范围${v?'，发生有符号溢出。':'内，没有溢出。'}</p></div>
      <h4>③ 哪些条件成立？</h4>
      <p>${conditional.join('，')}。</p>
      ${add?'<p>加法后 EQ 和 NE 判断的是和是否为零。比较 R0 和 R1 的大小时，用 CMP 先做减法。</p>':`
        <p><b>无符号比较</b>　${c ? z?'相等，HS 和 LS 成立。':'R0 较大，HI 成立（C=1 且 Z=0）。':'R0 较小，LO 成立（C=0）。'}</p>
        <p><b>有符号比较</b>　${n!==v?'R0 较小，LT 成立（N≠V）。':z?'相等，GE 和 LE 成立。':'R0 较大，GT 成立（Z=0 且 N=V）。'}</p>`}
    `;
  }
  function preset(index) {
    const [,op,a,b] = examples[index];
    operation = op;
    fields[0].value = a;
    fields[1].value = b;
    update();
  }
  fields.forEach(input=>input.oninput=update);
  picker.onchange=()=>preset(Number(picker.value));
  all('[data-op]').forEach(btn=>btn.onclick=()=>{operation=btn.dataset.op;update()});
  find('[data-reset]').onclick=()=>preset(0);
  preset(0);
};

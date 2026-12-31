(() => {
  'use strict';
  window.EmbeddedLessons ||= {};
  const columns = [
    ['-rwxr--r--', '文件类型与权限', '第 1 位表示文件类型，后 9 位按所有者、同组用户、其他用户分成三组。'],
    ['1', '硬链接数', '当前有 1 个目录项指向这份文件。这个数字不表示文件被打开了几次。'],
    ['lin', '所有者', '用户名为 lin。通常由创建文件的用户拥有。权限串的第一组适用于所有者。'],
    ['lab', '所属组', '组名为 lab。属于该组且并非所有者的用户看第二组权限。其他用户看第三组。'],
    ['128', '文件大小', '本例按字节显示，test.c 占 128 字节。这个数字与源代码的行数无关。'],
    ['Dec 12 10:24', '最后修改时间', '文件内容最后一次修改在 12 月 12 日 10 点 24 分。显示格式可能随系统语言和日期变化。'],
    ['test.c', '文件名', '当前查看的是 test.c。后缀 .c 通常表示 C 语言源文件，文件类型仍要看权限串的首字符。']
  ];
  const classes = ['所有者', '同组用户', '其他用户'];
  const rights = [['r', '读', 4], ['w', '写', 2], ['x', '执行', 1]];
  const css = `
    .perms-demo{container-type:inline-size;min-width:0;color:#19373b;font-size:15px;line-height:1.7;overflow-wrap:anywhere}
    .perms-demo *{box-sizing:border-box;letter-spacing:0}
    .perms-demo .pm-heading{font-size:17px;font-weight:700;margin:16px 0 6px}
    .perms-demo p{font-size:inherit;line-height:inherit;margin:6px 0;color:inherit}
    .perms-demo code,.perms-demo .pm-terminal{font-family:Consolas,monospace;font-variant-numeric:tabular-nums}
    .perms-demo code{font-size:1em;color:#18554e;padding:0;background:none}
    .perms-demo .pm-terminal{padding:12px 14px;background:#173638;color:#fff;border-radius:6px}
    .perms-demo .pm-command{color:#adf3cd;font-weight:700;margin-bottom:4px}
    .perms-demo .pm-cols,.perms-demo .pm-result{display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px}
    .perms-demo .pm-cols button{background:none;color:inherit;cursor:pointer;border:0;border-bottom:2px solid #739391;padding:4px 5px;min-height:35px;border-radius:3px 3px 0 0;font:inherit;margin:0;width:auto}
    .perms-demo .pm-cols button:is(:hover,[aria-pressed=true]){background:#d1f6e3;color:#123e38;border-bottom-color:#54b993}
    .perms-demo :focus-visible{outline:3px solid #ed9622;outline-offset:2px}
    .perms-demo .pm-info{padding:8px 0 9px;border-bottom:1px solid #d2dedb}
    .perms-demo .pm-info b{color:#075e51;margin-right:9px}
    .perms-demo .pm-split{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:12px 0}
    .perms-demo .pm-split span{font-size:13px;text-align:center;padding:5px 0;background:#e9f3f0;color:#10584b}
    .perms-demo .pm-split span:first-child{background:#edf1f5;color:#39566a}
    .perms-demo .pm-split code{display:block;color:inherit;font-size:20px;font-weight:700}
    .perms-demo .pm-row{display:grid;grid-template-columns:minmax(60px,1.4fr) repeat(3,minmax(40px,1fr)) minmax(50px,1.2fr);align-items:center;text-align:center;border-bottom:1px solid #dbe6e3;font-size:14px}
    .perms-demo .pm-row>span:first-child{text-align:left}
    .perms-demo .pm-key{color:#4b6569;font-size:13px}
    .perms-demo .pm-row label{display:grid;place-items:center;min-height:44px;cursor:pointer;padding:0;margin:0;width:100%}
    .perms-demo .pm-row label:hover{background:#f1f7f5}
    .perms-demo .pm-row input[type=checkbox]{display:block;appearance:auto;width:18px;height:18px;margin:0;accent-color:#087663;cursor:pointer}
    .perms-demo .pm-row b{color:#0a6354;font:700 14px Consolas,monospace;white-space:nowrap}
    .perms-demo .pm-result{justify-content:space-between;margin:12px 0 6px}
    .perms-demo .pm-result code{font-weight:700;font-size:18px}
    .perms-demo .pm-result button{display:inline-flex;gap:5px;align-items:center;background:#fff;color:#0a6252;border:1px solid #aacbc1;border-radius:5px;padding:5px 8px;font:inherit;font-size:14px;cursor:pointer;margin:0}
    .perms-demo .pm-result button:hover{background:#edf6f3}
    .perms-demo .pm-result svg{width:16px;height:16px}
    .perms-demo details{margin:14px 0;border-left:3px solid #20927a;padding:5px 12px}
    .perms-demo summary{font-weight:700;color:#076554;cursor:pointer}
    @container (max-width:345px){
      .perms-demo .pm-terminal{padding:9px 8px;font-size:14px}
      .perms-demo .pm-row{font-size:13px;grid-template-columns:56px repeat(3,minmax(0,1fr)) 62px}
      .perms-demo .pm-row b,.perms-demo .pm-key{font-size:12px}
      .perms-demo .pm-row label{min-height:42px}
      .perms-demo .pm-split span{font-size:12px}
    }
  `;
  window.EmbeddedLessons.perms = function (host) {
    if (!document.querySelector('style[data-perms-demo]')) {
      const style = document.createElement('style');
      style.dataset.permsDemo = '';
      style.textContent = css;
      document.head.append(style);
    }
    const demo = document.createElement('div');
    demo.className = 'perms-demo';
    demo.innerHTML = `
      <div class="pm-heading">读懂 ls -l test.c</div>
      <p><code>ls</code> 列出文件信息，<code>-l</code> 是小写字母 l，表示长格式。<code>test.c</code> 是要查看的文件。</p>
      <div class="pm-terminal" aria-label="模拟的命令和输出">
        <div class="pm-command">$ ls -l test.c</div>
        <div class="pm-cols" role="group" aria-label="模拟输出的七个字段">${columns.map(([value,label]) =>
          `<button type="button" title="${label}">${value}</button>`).join(' ')}</div>
      </div>
      <div class="pm-info" role="status"><b></b><span></span></div>
      <div class="pm-heading">十个字符怎样拆？</div>
      <div class="pm-split">${['文件类型', ...classes].map((role,i) =>
        `<span><code>${i ? '' : '-'}</code>${role}</span>`).join('')}</div>
      <p>首位 <code>-</code> 表示普通文件，目录会显示 <code>d</code>。之后每三位依次表示读、写、执行，缺少某项权限就用 <code>-</code> 占位。</p>
      <p>每组单独相加。读 r 记 4，写 w 记 2，执行 x 记 1，缺少的权限记 0。</p>
      <div class="pm-row pm-key"><span>身份</span><span>读 r</span><span>写 w</span><span>执行 x</span><span>组值</span></div>
      ${classes.map(role =>
        `<div class="pm-row pm-group" role="group" aria-label="${role}">
          <span>${role}</span>
          ${rights.map(([symbol,label,weight]) =>
            `<label title="${role} · ${label} ${symbol}（${weight}）"><input type="checkbox" aria-label="${role} · ${label}" value="${weight}"></label>`).join('')}
          <b></b>
        </div>`).join('')}
      <div class="pm-result">
        <code aria-live="polite"></code>
        <button type="button" title="恢复本题的原始权限 744"><span aria-hidden="true">${window.studyIcons?.['rotate-ccw'] || ''}</span>恢复本题</button>
      </div>
      <div class="pm-desc" aria-live="polite"></div>
      <p>例如，去掉所有者的执行权限，第一组只剩读和写，4 + 2 = 6。另两组不变，三位数就从 744 变成 644。</p>
      <details>
        <summary>本题考试答案</summary>
        <p>执行 <code>ls -l test.c</code> 可以查看文件的权限、硬链接数、所有者、所属组、大小、最后修改时间和文件名。</p>
        <p><code>-rwxr--r--</code> 的首位表示普通文件。所有者可以读、写和执行，同组用户和其他用户都只能读。三组权限值分别是 4+2+1、4、4，合在一起为八进制 <b>744</b>。</p>
      </details>`;
    host.replaceChildren(demo);
    const fields = [...demo.querySelectorAll('.pm-cols button')];
    const grouped = [...demo.querySelectorAll('.pm-group')];
    const letters = [...demo.querySelectorAll('.pm-split code')];
    function describe(index) {
      fields.forEach((btn,i) => btn.setAttribute('aria-pressed', String(i === index)));
      demo.querySelector('.pm-info b').textContent = columns[index][1];
      demo.querySelector('.pm-info span').textContent = columns[index][2];
    }
    fields.forEach((btn,i) => { btn.onclick = () => describe(i); });
    function render() {
      let text = '-', octal = '';
      const meanings = grouped.map((row,i) => {
        const inputs = [...row.querySelectorAll('input')];
        const symbols = rights.map(([letter],j) => inputs[j].checked ? letter : '-').join('');
        const allowed = rights.filter((_,j) => inputs[j].checked);
        const terms = allowed.map(r => r[2]);
        const digit = terms.reduce((n,w) => n+w,0);
        row.querySelector('b').textContent = terms.length > 1 ? terms.join('+')+'='+digit : String(digit);
        letters[i+1].textContent = symbols;
        text += symbols;
        octal += digit;
        const actions = allowed.map(r=>r[1]).join('、');
        return classes[i] + (actions ? '可' + actions : '无读写执行权限');
      });
      fields[0].textContent = text;
      demo.querySelector('.pm-result code').textContent = text + ' → ' + octal;
      demo.querySelector('.pm-desc').textContent = meanings.join('，') + '。';
    }
    function reset() {
      grouped.forEach((row,i) => {
        row.querySelectorAll('input').forEach((input,j) => { input.checked = i === 0 || j === 0; });
      });
      describe(0);
      render();
    }
    demo.addEventListener('change', render);
    demo.querySelector('.pm-result button').onclick = reset;
    reset();
  };
})();

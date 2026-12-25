/* Offline study progress transfer. Codes are bearer data, never URLs or pairing tokens. */
(function () {
  "use strict";
  const KEY = "learning-exam-progress-v2";
  const COPY = "fcr-before-qr";
  const SIZE = 340, LIMIT = 512, MAX_BYTES = 5000000;
  const sync = window.ReviewCloudSync;
  const icon = window.reviewIcons || {};
  const check = ok => { if (!ok) throw Error("进度码无效或不完整，请重新扫描"); };
  const object = value => value && typeof value === "object" && !Array.isArray(value);
  function safeJSON(text) {
    return JSON.parse(text, (k, v) => {
      check(!["constructor", "__proto__", "prototype"].includes(k));
      return v;
    });
  }
  function validate(records) {
    check(object(records) && typeof records[KEY] === "string");
    for (const [k,v] of Object.entries(records)) {
      check(typeof v === "string" && /^[\w.-]{1,180}$/.test(k));
      if (k === KEY || /^(fourcourses-2026-(five|answer)-|learning-exam-known-)/.test(k)) continue;
      const data = safeJSON(v);
      if (k === "signals-study-attempts-v1") {
        check(Array.isArray(data) && data.every(a => object(a) && typeof a.qid === "string" && Number.isSafeInteger(a.at) && typeof a.correct === "boolean"));
      } else {
        check(["comm-base-attempts-v1","comm-question-familiar-v1","signals-question-familiar-v1"].includes(k) && object(data));
        for (const row of Object.values(data)) {
          if (k.endsWith("-familiar-v1")) check(typeof row === "boolean");
          else check(object(row) && Number.isSafeInteger(row.total) && Number.isSafeInteger(row.correct) && row.total >= row.correct && row.correct >= 0);
        }
      }
    }
    const exams = safeJSON(records[KEY]);
    check(object(exams));
    for (const [id, r] of Object.entries(exams)) {
      check(/^[\w-]{1,90}$/.test(id) && object(r));
      for (const field of ["wrong","familiar","marks"]) {
        if (!(field in r)) continue;
        check(object(r[field]));
        for (const [qid, val] of Object.entries(r[field])) {
          check(/^[\w.-]{1,100}$/.test(qid) && (field === "marks" ?
            Number.isSafeInteger(val) && Math.abs(val) <= Date.now()+86400000 && val !== 0 : typeof val === "boolean"));
        }
      }
      check(!("attempts" in r) || Array.isArray(r.attempts));
      for (const a of r.attempts || []) {
        check(object(a) && typeof a.qid === "string" && /^[\w.-]{1,100}$/.test(a.qid) &&
          Number.isSafeInteger(a.at) && a.at >= 0 && a.at <= Date.now()+86400000 && typeof a.correct === "boolean");
      }
    }
    check(JSON.stringify(records).length <= MAX_BYTES);
    return exams;
  }

  // Repeated IDs and timestamps dominate a long session. Preserve extended entries verbatim.
  function pack(records) {
    const exams = validate(records);
    const { [KEY]: progress, ...rest } = records;
    const ids = new Map();
    for (const [id, exam] of Object.entries(exams)) {
      if (!exam.attempts) continue;
      let last = 0;
      exam.attempts = exam.attempts.map(a => {
        if (Object.keys(a).some(k => !["qid","at","correct","examId"].includes(k)) ||
            ("examId" in a && a.examId !== id)) return a;
        if (!ids.has(a.qid)) ids.set(a.qid, ids.size);
        const delta = a.at - last;
        last = a.at;
        return [ids.get(a.qid)*4 + Number(a.correct) + (a.examId ? 2 : 0), delta];
      });
    }
    const raw = new TextEncoder().encode(JSON.stringify({exams, ids:[...ids.keys()], rest}));
    if (raw.length > MAX_BYTES) throw Error("记录较大，请使用导出备份");
    const bytes = pako.deflate(raw, {level:9});
    const count = Math.ceil(bytes.length / SIZE);
    if (count > LIMIT) throw Error("记录较大，请使用导出备份");
    const session = crypto.getRandomValues(new Uint8Array(8));
    return Array.from({length:count}, (_,i) => String.fromCharCode(
      70,67,82,49, ...session, count >> 8, count & 255, i >> 8, i & 255,
      ...bytes.subarray(i*SIZE, (i+1)*SIZE)));
  }

  function unpack(parts) {
    const decoder = new pako.Inflate({chunkSize:32768});
    const chunks = [];
    let length = 0;
    decoder.onData = buf => {
      length += buf.length;
      check(length <= MAX_BYTES);
      chunks.push(buf);
    };
    for (let i=0;i<parts.length;i++) {
      check(decoder.push(parts[i], i === parts.length-1) && !decoder.err);
    }
    check(decoder.ended);
    const text = new TextDecoder("utf-8",{fatal:true});
    const {rest,exams,ids} = safeJSON(chunks.map(chunk => text.decode(chunk,{stream:true})).join("") + text.decode());
    check(object(rest) && !(KEY in rest) && object(exams) && Array.isArray(ids));
    check(ids.every(id => typeof id === "string" && id.length <= 100));
    let attempts = 0;
    for (const [id,r] of Object.entries(exams)) {
      check(object(r) && id.length <= 90);
      if (!("attempts" in r)) continue;
      check(Array.isArray(r.attempts));
      let at = 0;
      r.attempts = r.attempts.map(a => {
        check(++attempts <= 75000);
        if (!Array.isArray(a)) return a;
        const [flags,delta] = a;
        check(a.length === 2 && Number.isSafeInteger(flags) && flags >= 0 && flags < ids.length*4 && Number.isSafeInteger(delta));
        at += delta;
        return {qid:ids[Math.floor(flags/4)], correct:!!(flags&1), at, ...(flags&2 ? {examId:id} : {})};
      });
    }
    const records = {...rest,[KEY]:JSON.stringify(exams)};
    validate(records);
    return records;
  }
  function summary(records) {
    const exams = Object.values(JSON.parse(records[KEY] || "{}"));
    const count = field => exams.reduce((sum,r) => sum + Object.values(r[field] || {}).filter(Boolean).length,0);
    return [count("attempts"),count("familiar"),count("wrong")];
  }
  function stats(records) {
    const [attempts,familiar,wrong] = summary(records);
    return '<div class="qr-stats"><span>作答 <b>'+attempts+'</b></span><span>已熟悉 <b>'+familiar+
      '</b></span><span>错题 <b>'+wrong+'</b></span></div>';
  }
  function matrix(frame) {
    const code = qrcode(14, "M");
    code.addData(frame, "Byte");
    code.make();
    const n = code.getModuleCount();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = (n+8)*8;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#000";
    for (let r=0;r<n;r++) for (let c=0;c<n;c++) {
      if (code.isDark(r,c)) ctx.fillRect((c+4)*8,(r+4)*8,8,8);
    }
    return canvas;
  }
  function open(mode) {
    if (document.querySelector("#qr-dialog[open]")) return;
    const dialog = document.createElement("dialog");
    dialog.id = "qr-dialog";
    dialog.setAttribute("aria-labelledby","qr-title");
    dialog.innerHTML = '<div class="qr-head"><h2 id="qr-title"></h2><button title="关闭" aria-label="关闭" id="qr-close">'+
      icon.x+'</button></div><div id="qr-panel"></div><p id="qr-error" role="alert"></p>';
    document.body.append(dialog);
    const $ = s => dialog.querySelector(s);
    let timer, stream, generation = 0;
    const local = () => JSON.parse(sync.exportBackup()).records;
    const error = msg => { $("#qr-error").textContent = msg; };
    function stop() {
      generation++;
      clearTimeout(timer);
      stream?.getTracks().forEach(t => t.stop());
      stream = null;
    }
    function render(title, content) {
      stop();
      $("#qr-title").textContent = title;
      $("#qr-panel").innerHTML = content;
      error("");
      dialog.scrollTop = 0;
      return generation;
    }
    function hide() {
      stop();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", close);
      dialog.remove();
    }
    function close() { dialog.close(); hide(); }
    function visibility() {
      if (document.hidden && stream) {
        stream.getTracks().forEach(t => t.stop());
        stream = null;
        clearTimeout(timer);
        $("#qr-retry").hidden = false;
        error("相机已暂停");
      }
    }
    $("#qr-close").onclick = close;
    dialog.addEventListener("close", hide, {once:true});
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", close);
    dialog.showModal();

    function show() {
      const records = local();
      const frames = pack(records);
      const total = frames.length;
      render("出示进度码", stats(records)+
        '<canvas id="qr-code" aria-label="学习进度二维码"></canvas>'+
        '<div class="qr-row" id="qr-controls"><button id="qr-prev" title="上一张" aria-label="上一张">'+icon["chevron-left"]+
        '</button><b id="qr-index"></b><button id="qr-toggle"></button><button id="qr-next" title="下一张" aria-label="下一张">'+
        icon["chevron-right"]+'</button></div><p>含个人学习记录，仅向自己的设备出示</p>'+
        '<button id="qr-switch">'+icon["scan-line"]+'扫码合并</button>');
      const canvas = $("#qr-code");
      let i=0, playing = total>1;
      function draw(next) {
        clearTimeout(timer);
        i = (next+total)%total;
        const img = matrix(frames[i]);
        canvas.width=canvas.height=img.width;
        canvas.getContext("2d").drawImage(img,0,0);
        $("#qr-index").textContent = (i+1)+" / "+total;
        const button = $("#qr-toggle");
        button.innerHTML = playing ? icon.pause : icon.play;
        button.title = playing ? "暂停" : "自动轮播";
        button.setAttribute("aria-label",button.title);
        if (playing) timer = setTimeout(()=>draw(i+1),550);
      }
      $("#qr-controls").hidden = total===1;
      $("#qr-prev").onclick = ()=>{playing=false;draw(i-1)};
      $("#qr-next").onclick = ()=>{playing=false;draw(i+1)};
      $("#qr-toggle").onclick = ()=>{playing=!playing;draw(i)};
      $("#qr-switch").onclick = scan;
      draw(0);
    }

    function preview(incoming) {
      const before = local();
      const after = sync.previewMerge(incoming);
      validate(after);
      const rows = [summary(before),summary(incoming),summary(after)];
      render("确认合并",'<table><thead><tr><th>学习通</th><th>作答</th><th>已熟悉</th><th>错题</th></tr></thead><tbody>'+
        rows.map((r,i)=>'<tr><th>'+["本机","扫码收到","合并后"][i]+'</th>'+r.map(n=>'<td>'+n+'</td>').join("")+'</tr>').join("")+
        '</tbody></table><p>'+(rows[2][1]<rows[0][1] ? "对方有更新的取消熟悉记录，请核对题数。" : "")+
        '合并前将在本机保留一份备份。'+(sync.getStatus().paired && sync.getStatus().shared ? "已连接的设备将参与同步。" : "")+
        '</p><div class="qr-row"><button id="qr-cancel">取消</button><button class="qr-main" id="qr-apply">'+
        icon.check+'确认合并</button></div>');
      $("#qr-cancel").onclick = close;
      $("#qr-apply").onclick = () => {
        try {
          if (JSON.stringify(before)!==JSON.stringify(local())) {
            preview(incoming);
            error("本机记录刚刚有变化，请重新核对");
            return;
          }
          if (sync.getStatus().busy && !window.fcrLanMode) return error("正在同步，请稍后再确认");
          localStorage.setItem(COPY, JSON.stringify({updatedAt:Date.now(), records:before}));
          sync.importBackup(JSON.stringify({records:incoming}));
          render("已合并到本机", stats(local())+
            '<button class="qr-main" id="qr-return">'+icon["qr-code"]+'出示合并码</button>'+
            '<button id="qr-done">完成</button><a id="qr-copy">下载合并前备份</a>');
          const backup = URL.createObjectURL(new Blob([localStorage.getItem(COPY)],{type:"application/json"}));
          $("#qr-copy").href=backup;
          $("#qr-copy").download="five-course-before-"+Date.now()+".json";
          dialog.addEventListener("close",()=>setTimeout(()=>URL.revokeObjectURL(backup),1000),{once:true});
          $("#qr-return").onclick = tryShow;
          $("#qr-done").onclick = close;
        } catch (e) { error(e.name==="QuotaExceededError" ? "存储空间不足，请先导出备份" : e.message); }
      };
    }
    function tryShow() {
      try { show(); } catch(e) {
        render("暂时无法生成进度码","");
        error(e.message || "请刷新页面后重试");
      }
    }
    function scan() {
      const current = render("扫码合并",
        '<div id="qr-view"><video playsinline autoplay muted></video></div>'+
        '<div id="qr-count" role="status">正在打开相机…</div><progress max="1" value="0"></progress>'+
        '<div class="qr-row"><button id="qr-retry" hidden>'+icon.camera+'打开相机</button>'+
        '<button id="qr-image">'+icon.image+'从相册识别</button>'+
        '<input id="qr-file" type="file" accept="image/*" multiple hidden></div>'+
        '<button id="qr-reset" hidden>'+icon["rotate-ccw"]+'重新扫描</button>');
      const video = $("video");
      const count = $("#qr-count");
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d",{willReadFrequently:true});
      let id, parts, received=0, reading=false;
      const active = () => generation === current;
      function read(source,w,h,crop) {
        const side = Math.min(w,h);
        const width = crop ? side : w, height = crop ? side : h;
        const scale = Math.min(1, (crop ? 800 : 1600)/Math.max(width,height));
        canvas.width = Math.round(width*scale);
        canvas.height = Math.round(height*scale);
        ctx.drawImage(source,(w-width)/2,(h-height)/2,width,height,0,0,canvas.width,canvas.height);
        const pixels = ctx.getImageData(0,0,canvas.width,canvas.height);
        const code = jsQR(pixels.data,pixels.width,pixels.height,{inversionAttempts:"dontInvert"});
        if (!code) return false;
        const b = code.binaryData;
        if (String.fromCharCode(...b.slice(0,4)) !== "FCR1" || b.length<=16 || b.length>16+SIZE) {
          error("未识别到五科复习进度码");
          return true;
        }
        const key = b.slice(4,12).join("-");
        const total = b[12]*256+b[13], i = b[14]*256+b[15];
        if (!total || total>LIMIT || i>=total || (i<total-1 && b.length!==16+SIZE)) {
          error("进度码格式有误");
          return true;
        }
        if (!id) {
          id = key;
          parts = new Array(total);
          $("#qr-reset").hidden=false;
          $("progress").max=total;
        }
        if (id!==key || total!==parts.length) {
          error("检测到另一组进度码，请重新扫描");
          return true;
        }
        error("");
        if (parts[i]) return true;
        parts[i] = Uint8Array.from(b.slice(16));
        received++;
        $("progress").value = received;
        const missing = [];
        if (total-received <= 4) for (let j=0;j<total;j++) if (!parts[j]) missing.push(j+1);
        count.textContent = "已收 "+received+" / "+total+(missing.length ? " · 还缺第 "+missing.join("、")+" 张" : "");
        if (received===total) {
          try { preview(unpack(parts)); }
          catch (_) {
            stop();
            error("校验失败，未改动本机进度。请重新扫描。");
          }
        }
        return true;
      }
      function tick() {
        if (!active() || !stream) return;
        if (!reading && video.readyState>=2 && video.videoWidth) {
          try { read(video, video.videoWidth, video.videoHeight, true); }
          catch (_) { error("相机画面读取失败，可从相册识别"); }
        }
        if (active()) timer = setTimeout(tick,100);
      }
      async function camera() {
        error("");
        $("#qr-retry").hidden = true;
        if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) {
          $("#qr-view").hidden=true;
          if (!received) count.textContent = "当前页面无法调用相机";
          error("可选取进度码图片，或在系统浏览器打开 HTTPS 网页扫码。");
          return;
        }
        try {
          const feed = await navigator.mediaDevices.getUserMedia({audio:false,
            video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:960}}});
          if (!active() || document.hidden) {
            feed.getTracks().forEach(t=>t.stop());
            if (active()) $("#qr-retry").hidden=false;
            return;
          }
          stream = feed;
          $("#qr-view").hidden=false;
          video.srcObject = feed;
          await video.play();
          if (!active() || !stream) return;
          if (!received) count.textContent = "等待进度码";
          tick();
        } catch(e) {
          if (!active()) return;
          stream?.getTracks().forEach(t=>t.stop());
          stream=null;
          $("#qr-view").hidden=true;
          $("#qr-retry").hidden=false;
          if (!received) count.textContent = e.name==="NotAllowedError" ? "相机权限未开启" : "相机暂不可用";
        }
      }
      $("#qr-retry").onclick=camera;
      $("#qr-reset").onclick=scan;
      $("#qr-image").onclick=()=>$("#qr-file").click();
      $("#qr-file").onchange=async event=>{
        const files = Array.from(event.target.files);
        event.target.value="";
        reading=true;
        try {
          for (const file of files) {
            if (!active()) break;
            const url=URL.createObjectURL(file);
            try {
              const img=new Image();
              img.src=url;
              await img.decode();
              if (!active()) break;
              if (!read(img,img.naturalWidth,img.naturalHeight,false)) error("图片中未识别到二维码");
            } catch (_) { if (active()) error("无法读取该图片"); }
            finally { URL.revokeObjectURL(url); }
          }
        } finally { reading=false; }
      };
      camera();
    }
    if (mode==="scan") scan(); else tryShow();
  }
  window.ReviewQR = {open};
})();

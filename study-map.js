window.studyMindMap=function(root,formulas){
  const names=["通信基础","信号与白噪声","信道与容量","模拟调制","抽样与量化","数字基带","数字频带","现代调制","差错控制"];
  const nodes=[...document.querySelectorAll("#course2 .focus-item[data-focus]")].map(el=>{
    const id=Number(el.dataset.focus);
    const ch=[11,13,18,24,31,39,43,46,49].findIndex(end=>id<=end)+1;
    return {id,ch,title:el.querySelector(".focus-name strong")?.textContent||"知识点 "+id};
  });
  const colors=["#096658","#23568b","#8e491b","#795299","#9c452c","#136675","#534289","#225d7e","#27633d"];
  root.innerHTML='<div class="st-root">'+studyIcons.network+' 通信原理</div><div class="st-tree"></div>';
  const tree=root.lastElementChild;
  names.forEach((name,i)=>{
    const chapter=i+1;
    const branch=document.createElement("details");
    branch.className="st-branch";branch.style.setProperty("--ink",colors[i]);
    const points=nodes.filter(p=>p.ch===chapter);
    const connected=formulas.map((f,index)=>({f,index})).filter(({f})=>f[1]===chapter || (chapter===2&&f[2]==="白噪声与分贝"));
    branch.innerHTML='<summary><strong>'+chapter+'　'+name+'</strong><small>'+points.length+' 个知识点 · '+connected.length+' 组关联公式</small>'+studyIcons["chevron-down"]+'</summary>'+
      '<div class="st-leaves"><div class="st-points"></div>'+connected.map(({f,index})=>'<div class="st-leaf"><strong>'+f[2]+'</strong> <small>'+"★".repeat(f[0])+'</small><div class="cc-eq">'+StudyMath.formula(index)+'</div><p>'+f[4]+'</p>'+
        f[5].split(" ").map(k=>'<button type="button" data-to="'+k+'">练习 '+String(CommPractice.items.findIndex(q=>q.id===k)+1).padStart(2,"0")+studyIcons["arrow-right"]+'</button>').join("")+'</div>').join("")+'</div>';
    points.forEach(point=>{
      const b=document.createElement("button");b.type="button";b.dataset.focusJump=point.id;
      b.innerHTML=studyIcons["book-open"];b.append(point.title);branch.querySelector(".st-points").append(b);
    });
    tree.append(branch);
  });
};

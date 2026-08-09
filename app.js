function start(){intro.remove();app.classList.remove('hidden')}
document.querySelectorAll('.mealSelect').forEach(x=>x.onchange=update)
function update(){
let c=0,p=0;
document.querySelectorAll('.mealSelect').forEach(s=>{let v=s.value.split('|');c+=+v[0];p+=+v[1]});
cal.textContent=c;
pro.textContent=p+'g';
remain.textContent=1800-c;
need.textContent=Math.max(115-p,0)+'g';
calFill.style.width=Math.min(c/18,100)+'%';
proFill.style.width=Math.min(p/1.15,100)+'%';
let score=Math.min(100,Math.round(((c/1800)+(p/115))/2*100));
scoreFill.style.width=score+'%';
document.getElementById('score').textContent=score+'%';
recommend.textContent=(1800-c<550)?'Paneer Salad':'Paneer Wrap';
}

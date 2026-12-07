const services=[
 ['Терапия','Осмотр, диагностика и обсуждение вариантов восстановления зуба.','Терапевт'],
 ['Ортодонтия','Обсуждение прикуса и вариантов коррекции положения зубов.','Ортодонт'],
 ['Профессиональная гигиена','Подбор профессионального и домашнего ухода.','Гигиенист'],
 ['Первичная консультация','Знакомство с клиникой и разбор вопросов о здоровье зубов.','Терапевт']
];
const list=document.querySelector('#service-list'),reason=document.querySelector('#reason'),dialog=document.querySelector('dialog');
for(const [title,description] of services){
 const item=document.createElement('details'),label=document.createElement('summary'),text=document.createElement('p');
 label.textContent=title;text.textContent=description;item.append(label,text);list.append(item);reason.add(new Option(title));
}
function update(){const [,description,role]=services[reason.selectedIndex];document.querySelector('#result').textContent=role+'. '+description}
reason.onchange=update;update();
for(const button of document.querySelectorAll('[data-choose]'))button.onclick=()=>dialog.showModal();
document.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('animated');observer.unobserve(entry.target)}},{threshold:.12});
 for(const node of document.querySelectorAll('.reveal,.visit-list article,.team-grid article,.service-grid details'))observer.observe(node);
}

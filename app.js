const $ = (id) => document.getElementById(id);
const money = (value) => new Intl.NumberFormat('id-ID', {style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value);
const today = new Date().toISOString().slice(0,10);
$('date').value = today;

let transactions = JSON.parse(localStorage.getItem('flowtrack-transactions') || 'null') || [
  {id:1,description:'Product sales',category:'Sales',date:today,type:'income',amount:3500000},
  {id:2,description:'Social media ads',category:'Marketing',date:today,type:'expense',amount:450000},
  {id:3,description:'Consulting service',category:'Services',date:today,type:'income',amount:1200000},
  {id:4,description:'Office supplies',category:'Operations',date:today,type:'expense',amount:175000}
];
let cashChart, expenseChart;
const palette = ['#167653','#6ca98a','#b2d3bf','#d4e5da','#a4b7aa','#718d7d','#d8b58b'];

function persist(){localStorage.setItem('flowtrack-transactions',JSON.stringify(transactions));}
function render(){
  const income = transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const expenses = transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  $('balance').textContent=money(income-expenses); $('income').textContent=money(income); $('expenses').textContent=money(expenses);
  $('transactionRows').innerHTML = transactions.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(t=>`
    <tr><td>${escapeHtml(t.description)}</td><td>${escapeHtml(t.category)}</td><td>${new Date(t.date+'T00:00:00').toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'})}</td>
    <td><span class="type-pill ${t.type}">${t.type==='income'?'Income':'Expense'}</span></td>
    <td class="align-right ${t.type==='income'?'amount-income':'amount-expense'}">${t.type==='income'?'+':'−'} ${money(t.amount)}</td>
    <td><button class="delete" data-delete="${t.id}" aria-label="Delete transaction">×</button></td></tr>`).join('');
  $('emptyState').classList.toggle('hidden',transactions.length>0);
  document.querySelectorAll('[data-delete]').forEach(btn=>btn.addEventListener('click',()=>{transactions=transactions.filter(t=>t.id!==Number(btn.dataset.delete));persist();render();}));
  renderCharts();
}
function escapeHtml(value){return value.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderCharts(){
  const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const currentYear=new Date().getFullYear();
  const sums=(type)=>months.map((_,i)=>transactions.filter(t=>t.type===type&&new Date(t.date+'T00:00:00').getFullYear()===currentYear&&new Date(t.date+'T00:00:00').getMonth()===i).reduce((s,t)=>s+t.amount,0));
  if(cashChart)cashChart.destroy();
  cashChart=new Chart($('cashChart'),{type:'bar',data:{labels:months,datasets:[{label:'Income',data:sums('income'),backgroundColor:'#167653',borderRadius:5},{label:'Expenses',data:sums('expense'),backgroundColor:'#cbd9d0',borderRadius:5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{usePointStyle:true,boxWidth:7,font:{size:10}}}},scales:{x:{grid:{display:false},ticks:{font:{size:9}}},y:{grid:{color:'#eff3f0'},ticks:{font:{size:9},callback:v=>v>=1000000?(v/1000000)+'m':v>=1000?(v/1000)+'k':v}}}}});
  const grouped={};transactions.filter(t=>t.type==='expense').forEach(t=>grouped[t.category]=(grouped[t.category]||0)+t.amount);
  const labels=Object.keys(grouped), values=Object.values(grouped);
  if(expenseChart)expenseChart.destroy();
  expenseChart=new Chart($('expenseChart'),{type:'doughnut',data:{labels:labels.length?labels:['No expenses'],datasets:[{data:values.length?values:[1],backgroundColor:palette,borderWidth:0,hoverOffset:4}]},options:{cutout:'72%',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{enabled:values.length>0}}}});
  $('categoryLegend').innerHTML=labels.map((l,i)=>`<span style="--dot:${palette[i%palette.length]}">${escapeHtml(l)} · ${money(values[i])}</span>`).join('');
  $('categoryLegend').querySelectorAll('span').forEach((el,i)=>el.style.setProperty('--unused',''));
  $('categoryLegend').querySelectorAll('span').forEach((el,i)=>el.style.cssText=`--dot:${palette[i%palette.length]}`);
  $('categoryLegend').innerHTML=labels.map((l,i)=>`<span><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${palette[i%palette.length]};margin-right:5px"></i>${escapeHtml(l)}</span>`).join('');
}
function openDialog(){$('transactionDialog').showModal();}
$('addTop').addEventListener('click',openDialog);$('addInline').addEventListener('click',openDialog);$('closeDialog').addEventListener('click',()=>$('transactionDialog').close());
$('transactionForm').addEventListener('submit',e=>{
  e.preventDefault();
  transactions.push({id:Date.now(),description:$('description').value.trim(),amount:Number($('amount').value),type:$('type').value,category:$('category').value,date:$('date').value});
  persist();render();$('transactionForm').reset();$('date').value=today;$('transactionDialog').close();
});
render();

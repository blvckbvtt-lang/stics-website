const $ = id => document.getElementById(id);
let currentUser = null, currentStore = 0;
const demoStores = [
 {name:"فروشگاه نمونه",url:"https://sample-store.com"},
 {name:"بوتیک آوید",url:"https://avid-shop.example"}
];
const viewInfo = {
 products:["محصولات","عملکرد هر محصول، درآمد، تعداد فروش، نرخ بازدید و مقایسه محصولات را بررسی کن."],
 behavior:["تحلیل رفتار کاربران","مسیر حرکت کاربران، صفحات پربازدید، نرخ خروج و سبدهای خرید رهاشده."],
 discounts:["پیشنهادهای تخفیف","پیشنهادهای داده‌محور برای کمپین‌ها، تخفیف‌ها و افزایش نرخ تبدیل."],
 inventory:["مدیریت موجودی","موجودی محصولات، هشدار کمبود کالا و برآورد نیاز به تأمین."],
 settings:["تنظیمات","مدیریت مشخصات حساب کاربری، اطلاعات تماس و فروشگاه‌های متصل."],
 help:["راهنما","راهنمای استفاده از داشبورد و توضیح شاخص‌های کلیدی فروش."]
};
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));$(id).classList.add('active');window.scrollTo(0,0)}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function choosePlan(plan){localStorage.setItem('sticsPlan',plan);showPage('auth');toast('پلن '+plan+' انتخاب شد؛ برای ادامه وارد حساب شو.')}
function setAuthMode(mode){$('loginForm').classList.toggle('hidden',mode!=='login');$('registerForm').classList.toggle('hidden',mode!=='register');$('loginTab').classList.toggle('active',mode==='login');$('registerTab').classList.toggle('active',mode==='register')}
function getUsers(){try{return JSON.parse(localStorage.getItem('sticsUsers')||'{}')}catch(e){return {}}}
function register(e){e.preventDefault();const u=$('regUser').value.trim(),p=$('regPass').value;if(p!==$('regConfirm').value){toast('رمز عبور و تکرار آن یکسان نیستند.');return}const users=getUsers();if(users[u]){toast('این نام کاربری قبلاً ثبت شده است.');return}users[u]={password:p,email:$('regEmail').value,phone:$('regPhone').value,stores:[]};localStorage.setItem('sticsUsers',JSON.stringify(users));currentUser=u;toast('ثبت‌نام موفق بود؛ پنل کاربری ساخته شد.');openWorkspace()}
function login(e){e.preventDefault();const u=$('loginUser').value.trim(),p=$('loginPass').value,users=getUsers();if(!users[u]||users[u].password!==p){toast('نام کاربری یا رمز عبور صحیح نیست.');return}currentUser=u;openWorkspace()}
function openWorkspace(){showPage('workspace');$('userWelcome').textContent=currentUser;const users=getUsers();const stores=users[currentUser]?.stores||[];$('storeSelect').innerHTML='';if(stores.length===0){$('storeSelect').innerHTML='<option value="-1">بدون فروشگاه</option>'; $('noStores').classList.remove('hidden');$('dashboardContent').classList.add('hidden');$('currentStoreName').textContent='بدون فروشگاه';}else{stores.forEach((s,i)=>$('storeSelect').innerHTML+=`<option value="${i}">${s.name}</option>`);$('storeSelect').value='0';currentStore=0;$('currentStoreName').textContent=stores[0].name;$('noStores').classList.add('hidden');$('dashboardContent').classList.remove('hidden');renderDashboard()}}
function addStore(){const raw=prompt('آدرس فروشگاه را وارد کن (مثلاً https://yourshop.com):');if(!raw)return;try{const url=new URL(raw.match(/^https?:\/\//)?raw:'https://'+raw);const users=getUsers();users[currentUser].stores.push({name:url.hostname,url:url.href});localStorage.setItem('sticsUsers',JSON.stringify(users));openWorkspace();toast('فروشگاه اضافه شد. داده‌های داشبورد در این نسخه نمایشی هستند.')}catch(e){toast('آدرس واردشده معتبر نیست.')}}
function selectStore(v){if(v==='-1'){addStore();return}const users=getUsers(),stores=users[currentUser]?.stores||[];currentStore=Number(v);$('currentStoreName').textContent=stores[currentStore]?.name||'فروشگاه';$('noStores').classList.add('hidden');$('dashboardContent').classList.remove('hidden');renderDashboard()}
function openView(view,btn){document.querySelectorAll('.side-nav button,.side-bottom button').forEach(b=>b.classList.remove('active'));if(btn)btn.classList.add('active');document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));if(view==='overview'){$('overviewView').classList.add('active');$('viewTitle').textContent='نمای کلی'}else{$('genericView').classList.add('active');$('viewTitle').textContent=viewInfo[view][0];$('genericTitle').textContent=viewInfo[view][0];$('genericDesc').textContent=viewInfo[view][1]}}
function renderDashboard(){const range=$('rangeSelect').value;const factors={روزانه:0.14,هفتگی:1,ماهانه:4.1,سالانه:48};const f=factors[range];$('salesMetric').innerHTML=Math.round(248600000*f).toLocaleString('fa-IR')+' <small>تومان</small>';$('visitorsMetric').textContent=Math.round(32840*f).toLocaleString('fa-IR');$('ordersMetric').textContent=Math.round(1486*f).toLocaleString('fa-IR');$('conversionMetric').textContent='۴.۸٪'}
function logout(){currentUser=null;showPage('auth');setAuthMode('login');toast('از حساب خارج شدی.')}

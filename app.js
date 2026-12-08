// A.X.S STUDIO — single-page navigation
// Preview mode only: this front-end does not authenticate staff credentials.
// Connect a real authentication provider before using this as a protected staff portal.
const loginView=document.getElementById("login-view");
const overviewView=document.getElementById("overview-view");
const form=document.getElementById("login-form");
const message=document.getElementById("form-message");
function showOverview(){
  loginView.hidden=true;
  overviewView.hidden=false;
  document.documentElement.lang="en";
  document.title="A.X.S STUDIO — Overview";
  history.replaceState(null,"",location.pathname+"#overview");
  window.scrollTo({top:0,behavior:"instant"});
}
function showLogin(){
  overviewView.hidden=true;
  loginView.hidden=false;
  document.title="A.X.S STUDIO";
  history.replaceState(null,"",location.pathname);
  window.scrollTo({top:0,behavior:"instant"});
}
if(form){
 form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!form.reportValidity()) return;
  showOverview();
 });
}
const languageSelect=document.getElementById("language");
if(languageSelect){
 languageSelect.addEventListener("change",()=>{
  const lang=languageSelect.value;
  document.documentElement.lang=lang==="kr"?"ko":"en";
  const email=document.getElementById("email"),password=document.getElementById("password");
  if(email) email.placeholder=lang==="kr"?"이메일 주소":"Email address";
  if(password) password.placeholder=lang==="kr"?"비밀번호":"Password";
 });
}
const sso=document.getElementById("sso-button");
if(sso){
 sso.addEventListener("click",()=>{
  if(message) message.textContent=document.documentElement.lang==="ko"?"ZHYT 계정 SSO 서비스가 아직 연결되지 않았습니다.":"ZHYT Account SSO is not configured yet.";
 });
}
if(location.hash==="#overview") showOverview();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js",{scope:"/",updateViaCache:"none"}).catch(()=>{});
  });
}
const plan = document.querySelector("#chosen-plan");
if(plan){
  const wanted=new URLSearchParams(location.search).get("plano");
  if([...plan.options].some(o=>o.value===wanted)) plan.value=wanted;
  const message=document.querySelector("#message");
  const result=document.querySelector("#result");
  function preview(){
    message.textContent="Oi, Luma! Quero cadastrar minha empresa e testar o plano "+plan.value+" por 20 dias. Como faço para começar?";
    result.textContent="";
  }
  preview();
  plan.addEventListener("change",preview);
  document.querySelector("#copy").addEventListener("click",async()=>{
    try{
      await navigator.clipboard.writeText(message.textContent);
      result.textContent="Mensagem copiada. Cole na conversa com @luma.organiza.";
    }catch{result.textContent="Selecione e copie a mensagem acima."}
  });
}

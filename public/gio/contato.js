(()=>{
 const form=document.querySelector('#contato form')
 const button=form.querySelector('button')
 const status=form.querySelector('[role=status]')
 const label=Array.from(button.childNodes)
 form.addEventListener('submit',async event=>{
   event.preventDefault()
   if(button.disabled)return
   button.disabled=true
   button.textContent='Enviando…'
   status.textContent=''
   try{
     const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
     if(!response.ok)throw new Error('Falha no envio')
     form.reset()
     status.textContent='Obrigada! Recebi suas informações e entrarei em contato em breve.'
   }catch{
     status.textContent='Não foi possível enviar agora. Tente novamente em alguns instantes.'
   }finally{
     button.disabled=false
     button.replaceChildren(...label)
   }
 })
})()

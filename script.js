const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));document.querySelector('#year').textContent=new Date().getFullYear();

// Contact form: send enquiries to the Nuvora Webcraft inbox without opening an email app.
const contactForm=document.querySelector('#contact-form');
if(contactForm){
  const status=contactForm.querySelector('#form-status');
  const submitButton=contactForm.querySelector('button[type="submit"]');
  contactForm.addEventListener('submit',async(event)=>{
    event.preventDefault();
    if(!contactForm.reportValidity()) return;
    const originalLabel=submitButton.querySelector('span').textContent;
    submitButton.disabled=true;
    submitButton.querySelector('span').textContent='Sending…';
    status.textContent='';
    status.classList.remove('error');
    try{
      const response=await fetch('https://formsubmit.co/ajax/nuvorawebcraft@gmail.com',{
        method:'POST',
        headers:{'Accept':'application/json'},
        body:new FormData(contactForm)
      });
      const result=await response.json();
      if(!response.ok || result.success===false || result.success==='false' || result.success===0){
        throw new Error(result.message || 'We could not send your message. Please try again or email us directly.');
      }
      contactForm.reset();
      status.textContent='Thank you! Your enquiry has been submitted. We will get back to you soon.';
    }catch(error){
      status.textContent=error.message || 'Something went wrong. Please try again or email nuvorawebcraft@gmail.com.';
      status.classList.add('error');
    }finally{
      submitButton.disabled=false;
      submitButton.querySelector('span').textContent=originalLabel;
    }
  });
}

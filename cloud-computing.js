const GITHUB_URL="https://github.com/saihemanth774";
const CLOUD_MODULES=[
 {icon:"☁️",name:"Cloud Computing Fundamentals",text:"Cloud characteristics, benefits and architecture.",url:"https://aws.amazon.com/what-is-cloud-computing/"},
 {icon:"🏗️",name:"Deployment Models",text:"Public, private, hybrid and community clouds.",url:"https://aws.amazon.com/types-of-cloud-computing/"},
 {icon:"🧩",name:"Service Models",text:"Understand IaaS, PaaS and SaaS.",url:"https://aws.amazon.com/types-of-cloud-computing/"},
 {icon:"🖥️",name:"Virtualization",text:"Virtual machines, hypervisors and resource allocation.",url:"https://www.redhat.com/en/topics/virtualization/what-is-virtualization"},
 {icon:"🔐",name:"Cloud Security",text:"Identity, access control and shared responsibility.",url:"https://cloud.google.com/security"}
];
const CLOUD_TOOLS=[
 {icon:"🟠",name:"Amazon Web Services",text:"AWS cloud platform and training.",url:"https://aws.amazon.com/training/"},
 {icon:"🔷",name:"Microsoft Azure",text:"Azure learning paths and documentation.",url:"https://learn.microsoft.com/en-us/training/azure/"},
 {icon:"🌐",name:"Google Cloud",text:"Google Cloud learning resources.",url:"https://cloud.google.com/learn"},
 {icon:"🐳",name:"Docker",text:"Containers and application packaging.",url:"https://docs.docker.com/"},
 {icon:"☸️",name:"Kubernetes",text:"Container orchestration documentation.",url:"https://kubernetes.io/docs/home/"},
 {icon:"🐧",name:"Linux",text:"Linux command line and system fundamentals.",url:"https://www.linux.org/"}
];
function showSection(id,button){
 document.querySelectorAll(".page-section").forEach(s=>s.classList.remove("active-section"));
 const target=document.getElementById(id);if(target)target.classList.add("active-section");
 document.querySelectorAll(".nav-item").forEach(i=>i.classList.remove("active"));
 const btn=button||document.querySelector('.nav-item[data-section="'+id+'"]');if(btn&&btn.classList.contains("nav-item"))btn.classList.add("active");
 const sidebar=document.getElementById("sidebar");if(sidebar)sidebar.classList.remove("open");
 if(history.replaceState)history.replaceState(null,"","#"+id);window.scrollTo({top:0,behavior:"smooth"});
}
function toggleSidebar(){const s=document.getElementById("sidebar");if(s)s.classList.toggle("open")}
function logout(){if(confirm("Return to the learning hub?"))window.location.href="index.html"}
function openAI(provider){
 const input=document.getElementById("aiQuestion"),question=input?input.value.trim():"";
 if(!question){alert("Type a question or choose a topic first.");return}
 const q=encodeURIComponent("Help me study this cloud computing topic in simple terms, with an example:\n\n"+question);
 const urls={claude:"https://claude.ai/new?q="+q,chatgpt:"https://chatgpt.com/?q="+q,perplexity:"https://www.perplexity.ai/search?q="+q};
 window.open(urls[provider],"_blank","noopener");
}
document.addEventListener("DOMContentLoaded",function(){
 const mg=document.getElementById("cloudModuleGrid");
 CLOUD_MODULES.forEach(m=>{const a=document.createElement("a");a.className="resource-card";a.href=m.url;a.target="_blank";a.rel="noopener";a.innerHTML='<span>'+m.icon+'</span><h3></h3><p></p><b>Study topic ↗</b>';a.querySelector("h3").textContent=m.name;a.querySelector("p").textContent=m.text;mg.appendChild(a)});
 const tg=document.getElementById("toolGrid");
 CLOUD_TOOLS.forEach(t=>{const a=document.createElement("a");a.className="resource-card";a.href=t.url;a.target="_blank";a.rel="noopener";a.innerHTML='<span>'+t.icon+'</span><h3></h3><p></p><b>Open platform ↗</b>';a.querySelector("h3").textContent=t.name;a.querySelector("p").textContent=t.text;tg.appendChild(a)});
 const topics=["What is cloud computing?","Compare IaaS, PaaS and SaaS","Explain public, private and hybrid cloud","What is virtualization?","Explain cloud security and shared responsibility"];
 const chips=document.getElementById("aiChips");topics.forEach(t=>{const b=document.createElement("button");b.className="ai-chip";b.textContent=t;b.addEventListener("click",()=>document.getElementById("aiQuestion").value=t);chips.appendChild(b)});
 function useFirst(files,selector){(function next(i){if(i>=files.length)return;const p=new Image();p.onload=()=>document.querySelectorAll(selector).forEach(img=>img.src=files[i]);p.onerror=()=>next(i+1);p.src=files[i]})(0)}
 useFirst(["images/image.jpg","images/image.jpeg","images/image.png","images/image.webp","images/swayam.jpg","images/swayam.jpeg","images/swayam.png","images/photo.jpg","images/photo.jpeg","images/photo.png"],".photo-img");
 useFirst(["images/mbu-logo.png","images/mbu-logo.jpg","images/mbu.png","images/mbu.jpg","images/logo.png","images/logo.jpg","images/logo.jpeg","images/logo.webp","images/swayam-logo.png"],".logo-img");
 const gh=document.getElementById("githubLink");if(gh){gh.href=GITHUB_URL;gh.textContent=GITHUB_URL.replace("https://","")}
 const gb=document.getElementById("githubBtn");if(gb)gb.href=GITHUB_URL;
 const hash=location.hash.slice(1);if(hash&&document.getElementById(hash))showSection(hash);
});

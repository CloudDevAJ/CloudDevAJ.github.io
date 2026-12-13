
const projectData=[
  {
    "id": "microjournal",
    "name": "MicroJournal",
    "repo": "microblog-floci",
    "category": "cloud",
    "env": "Local AWS emulation",
    "subtitle": "Serverless social platform",
    "description": "A microblogging application with personalized timelines, image uploads and asynchronous activity notifications.",
    "proof": "DynamoDB GSI queries · presigned S3 URLs · SQS/SNS events",
    "tags": [
      "Python",
      "Lambda",
      "DynamoDB",
      "S3",
      "API Gateway"
    ],
    "diagram": "https://raw.githubusercontent.com/CloudDevAJ/microblog-floci/main/docs/architecture.svg",
    "evidence": "https://raw.githubusercontent.com/CloudDevAJ/microblog-floci/main/screenshots/frontend-image-post.png",
    "evidenceLabel": "Application screenshot",
    "nodes": [
      "Browser",
      "API Gateway",
      "Lambda",
      "DynamoDB / S3"
    ],
    "detail": "API Gateway routes requests to Lambda functions; DynamoDB stores profiles and posts, S3 stores images, and SQS/SNS processes activity notifications.",
    "limits": "Local Floci environment with demo identities; not a production authentication system.",
    "url": "https://github.com/CloudDevAJ/microblog-floci",
    "fallback": "assets/diagrams/microjournal.svg"
  },
  {
    "id": "ace",
    "name": "ACE Cloud Explorer",
    "repo": "ace-Cloud-Explorer",
    "category": "cloud",
    "env": "AWS lab deployment",
    "subtitle": "Cloud networking & security",
    "description": "A PHP service explorer hosted on EC2 with public/private subnets, IAM-based S3 access and controlled SSH access.",
    "proof": "VPC segmentation · IAM instance profile · bastion access",
    "tags": [
      "AWS",
      "EC2",
      "VPC",
      "IAM",
      "S3",
      "PHP"
    ],
    "diagram": "https://raw.githubusercontent.com/CloudDevAJ/ace-Cloud-Explorer/main/architecture/architecture.png",
    "evidence": "https://raw.githubusercontent.com/CloudDevAJ/ace-Cloud-Explorer/main/Screenshots/ace-home-page.jpg",
    "evidenceLabel": "Application screenshot",
    "nodes": [
      "Browser",
      "Public EC2",
      "Private S3",
      "Private EC2 (SSH)"
    ],
    "detail": "Public EC2 hosts Apache and PHP and uses its IAM instance profile to retrieve JSON from S3. The same instance acts as a bastion for the private EC2 instance.",
    "limits": "Course project; the latest code changes have not been retested on EC2.",
    "url": "https://github.com/CloudDevAJ/ace-Cloud-Explorer",
    "fallback": "assets/diagrams/ace.svg"
  },
  {
    "id": "kube",
    "name": "Kubernetes E-Commerce",
    "repo": "kubernetes-ecommerce-microservices",
    "category": "containers",
    "env": "Local Kubernetes",
    "subtitle": "Microservices & resilience",
    "description": "Independent frontend, product and order services with internal DNS, PostgreSQL persistence and Pod recovery.",
    "proof": "Independent scaling · readiness/liveness probes · PVC persistence",
    "tags": [
      "Kubernetes",
      "Docker",
      "Flask",
      "PostgreSQL"
    ],
    "nodes": [
      "Frontend",
      "Product / Order",
      "PostgreSQL",
      "Persistent volume"
    ],
    "detail": "ClusterIP Services provide internal discovery. Separate Deployments manage application replicas; PostgreSQL uses a PersistentVolumeClaim.",
    "limits": "Local images must be built before deployment; the database uses a single replica.",
    "url": "https://github.com/CloudDevAJ/kubernetes-ecommerce-microservices",
    "fallback": "assets/diagrams/kube.svg"
  },
  {
    "id": "terraform",
    "name": "Terraform Task Tracker",
    "repo": "terraform-floci-task-tracker",
    "category": "iac",
    "env": "Local AWS emulation",
    "subtitle": "Infrastructure as Code",
    "description": "Declarative provisioning of five AWS-style resources, with variables, outputs, state inspection and lifecycle exercises.",
    "proof": "5 resources · plan/apply/update/destroy",
    "tags": [
      "Terraform",
      "HCL",
      "AWS provider",
      "Floci"
    ],
    "diagram": "https://raw.githubusercontent.com/CloudDevAJ/terraform-floci-task-tracker/main/docs/architecture.png",
    "nodes": [
      "Terraform",
      "AWS provider",
      "Floci",
      "5 resources"
    ],
    "detail": "Terraform uses local AWS provider endpoints to manage S3, DynamoDB, SQS, SNS and SSM resources.",
    "limits": "Infrastructure exercise only; no task tracker application or production AWS deployment.",
    "url": "https://github.com/CloudDevAJ/terraform-floci-task-tracker",
    "fallback": "assets/diagrams/terraform.svg"
  },
  {
    "id": "orders",
    "name": "Event-Driven Order System",
    "repo": "ecommerce-order-system",
    "category": "cloud",
    "env": "Local AWS emulation",
    "subtitle": "Asynchronous backend",
    "description": "An order API that separates request handling from background processing using queues, notifications and a dead-letter queue.",
    "proof": "PENDING → CONFIRMED · SNS fan-out · DLQ configuration",
    "tags": [
      "Python",
      "Lambda",
      "SQS",
      "SNS",
      "DynamoDB"
    ],
    "diagram": "https://raw.githubusercontent.com/CloudDevAJ/ecommerce-order-system/main/docs/architecture.png",
    "nodes": [
      "Order API",
      "SQS",
      "Worker",
      "SNS"
    ],
    "detail": "The API writes an order to DynamoDB and sends an SQS message. A separate Lambda confirms the order and publishes an SNS event to subscriber queues.",
    "limits": "Inventory reservation and atomic notification delivery are future improvements.",
    "url": "https://github.com/CloudDevAJ/ecommerce-order-system",
    "fallback": "assets/diagrams/orders.svg"
  },
  {
    "id": "hpa",
    "name": "Kubernetes Auto Scaling",
    "repo": "k8s-auto-scaling-lab",
    "category": "containers",
    "env": "Local Kubernetes",
    "subtitle": "Performance & observability",
    "description": "CPU-based horizontal autoscaling of a Flask workload, including load generation and interpretation of performance results.",
    "proof": "Observed 1 → 5 Pods and scale-down · 50% CPU target",
    "tags": [
      "Kubernetes",
      "HPA",
      "Metrics Server",
      "Python"
    ],
    "evidence": "https://raw.githubusercontent.com/CloudDevAJ/k8s-auto-scaling-lab/main/screenshots/Automatic_scaling_metrics.jpg",
    "evidenceLabel": "Autoscaling test evidence",
    "nodes": [
      "Load generator",
      "Flask Pods",
      "Metrics Server",
      "HPA"
    ],
    "detail": "A CPU-intensive endpoint generates workload. Metrics Server supplies CPU measurements and HPA adjusts Deployment replica counts.",
    "limits": "Port forwarding targeted one Pod, so the experiment does not establish distributed load-balancing performance.",
    "url": "https://github.com/CloudDevAJ/k8s-auto-scaling-lab",
    "fallback": "assets/diagrams/hpa.svg"
  }
];
const root=document.documentElement, theme=document.getElementById('theme');
const themes=['light','dark'];
function setTheme(value){if(!themes.includes(value))value='light';root.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-label',value==='dark'?'Switch to light mode':'Switch to dark mode');document.querySelector('meta[name="theme-color"]').content=value==='dark'?'#111816':'#F6F7F3';try{localStorage.setItem('portfolio-v4-theme',value)}catch{}}
try{setTheme(localStorage.getItem('portfolio-v4-theme')||'light')}catch{setTheme('light')}
theme.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
document.querySelectorAll('.visual img:not(.diagram-asset)').forEach(img=>{function fallback(){const replacement=img.parentElement.querySelector('.thumb-fallback');if(replacement){img.hidden=true;replacement.hidden=false}}img.addEventListener('error',fallback);if(img.complete&&!img.naturalWidth)fallback()});
const filters=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.project')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let n=0;cards.forEach(c=>{c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter;if(!c.hidden)n++});document.getElementById('filter-status').textContent=`Showing ${n} of ${cards.length} featured projects`;}));
const modal=document.getElementById('project-dialog'),viewer=document.getElementById('viewer'),note=document.getElementById('viewer-note'),source=document.getElementById('image-source'),tabs=[...document.querySelectorAll('.view-tab')];
let current=null,mode='architecture',zoom=1,trigger=null,renderToken=0;
function setZoom(next){zoom=Math.min(3,Math.max(1,next));const content=viewer.firstElementChild;if(content)content.style.width=`${zoom*100}%`;document.getElementById('zoom-reset').textContent=`${Math.round(zoom*100)}%`;document.getElementById('zoom-out').disabled=zoom<=1;document.getElementById('zoom-in').disabled=zoom>=3;}
function renderViewer(){const token=++renderToken;viewer.replaceChildren();viewer.scrollTop=0;viewer.scrollLeft=0;viewer.classList.remove('blueprint');source.hidden=true;source.removeAttribute('href');tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mode)));const url=mode==='architecture'?current.diagram:current.evidence;const label=mode==='architecture'?'Repository architecture diagram':current.evidenceLabel;
function concept(message){viewer.classList.add('blueprint');const el=document.createElement('div');el.className='concept';const image=new Image();image.src=current.fallback;image.alt='Simplified architecture of '+current.name;el.append(image);viewer.replaceChildren(el);note.textContent=message;setZoom(zoom);}
if(!url){concept('Simplified architecture illustration based on repository documentation.');}else{const img=new Image();img.alt=`${current.name}: ${label}`;img.addEventListener('error',()=>{if(token!==renderToken)return;concept('Repository image unavailable. Showing a simplified architecture illustration instead.');source.hidden=true;});img.src=url;viewer.append(img);note.textContent=label+' · sourced from the project repository.';source.href=url;source.hidden=false;}
setZoom(1);}
function openProject(id,button){current=projectData.find(p=>p.id===id);if(!current)return;trigger=button;mode='architecture';document.getElementById('dialog-title').textContent=current.name;document.getElementById('dialog-env').textContent=current.env;document.getElementById('dialog-detail').textContent=current.detail;document.getElementById('dialog-limit').textContent=current.limits;document.getElementById('dialog-repo').href=current.url;tabs.find(b=>b.dataset.view==='evidence').hidden=!current.evidence;renderViewer();modal.showModal();document.getElementById('close-dialog').focus();}
document.querySelectorAll('.open-project').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.project,b)));
tabs.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.view;renderViewer()}));
document.getElementById('zoom-in').addEventListener('click',()=>setZoom(zoom+.25));document.getElementById('zoom-out').addEventListener('click',()=>setZoom(zoom-.25));document.getElementById('zoom-reset').addEventListener('click',()=>setZoom(1));document.getElementById('close-dialog').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});modal.addEventListener('close',()=>{renderToken++;trigger?.focus()});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.sectiontop').forEach(el=>{el.classList.add('reveal');observer.observe(el)});}

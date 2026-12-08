const $=id=>document.getElementById(id);
let project={title:"",language:"hi-IN",style:"3D cartoon animation",duration:9,characters:"",story:"",scenes:[]};
const sample="Binni was a little yellow duck who lived beside a quiet forest. One morning, she heard a tiny cry coming from behind the old banyan tree. A baby rabbit was lost and could not find the way home. Binni promised to help. They followed a trail of blue flowers, crossed a sparkling stream and asked a wise owl for directions. A sudden rainstorm arrived, and the path became muddy. Binni was frightened, but she remembered that brave hearts keep helping even when things are difficult. She used a broad leaf as an umbrella and guided the rabbit to a warm wooden cottage. The rabbit's family was overjoyed. They thanked Binni and invited all the forest friends to a little celebration. Binni learned that kindness can turn a frightening day into a beautiful adventure.";
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function words(s){return (s.trim().match(/\S+/g)||[]).length}
function readSettings(){project.title=$("title").value.trim()||"My Story";project.language=$("language").value;project.style=document.querySelector('input[name=style]:checked').value;project.duration=Number($("duration").value);project.characters=$("characters").value.trim();project.story=$("story").value.trim()}
function splitSentences(text){return text.replace(/\n+/g," ").split(/(?<=[.!?।])\s+/u).map(x=>x.trim()).filter(Boolean)}
function buildScenes(text,targetMinutes){
 const s=splitSentences(text); if(!s.length)return [];
 const target=Math.min(60,Math.max(24,Math.round(targetMinutes*5.5)));
 const per=Math.max(1,Math.ceil(s.length/target));const out=[];
 for(let i=0;i<s.length;i+=per){const narration=s.slice(i,i+per).join(" ");out.push({id:out.length+1,narration,prompt:makePrompt(narration,out.length+1),imageData:null});}
 return out;
}
function makePrompt(moment,num){return `${project.style}, cinematic story scene ${num}. Main character reference: ${project.characters}. Show this moment: ${moment}. Preserve the exact same character design, colours, clothing and proportions across all scenes. Clear storytelling composition, expressive emotion, detailed environment, professional lighting, 16:9 wide frame, no text, no watermark.`}
function switchTab(name){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===name));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
$("story").addEventListener("input",()=>{$("wordCount").textContent=words($("story").value)+" words"});
$("sampleBtn").onclick=()=>{$("story").value=sample;$("wordCount").textContent=words(sample)+" words";if(!$("title").value)$("title").value="Binni and the Lost Rabbit"};
$("generateBtn").onclick=()=>{
 readSettings();if(words(project.story)<35){$("createStatus").textContent="Please add a longer story (at least 35 words) to create a useful storyboard.";return;}
 project.scenes=buildScenes(project.story,project.duration);
 project.scenes.forEach(s=>s.prompt=makePrompt(s.narration,s.id));
 renderScenes();updateStats();save(false);switchTab("scenes");toast("Storyboard created. Review each scene.");
};
function renderScenes(){
 $("sceneList").innerHTML="";
 if(!project.scenes.length){$("sceneList").innerHTML='<div class="empty">Your storyboard will appear here.</div>';return;}
 project.scenes.forEach((s,i)=>{
  const card=document.createElement("article");card.className="scene-card";
  const head=document.createElement("div");head.className="scene-head";
  const title=document.createElement("b");title.textContent=`Scene ${s.id}`;
  const time=document.createElement("span");time.className="pill";time.textContent="~"+Math.round((project.duration*60/project.scenes.length))+" sec";
  head.append(title,time);
  const narration=document.createElement("p");narration.textContent=s.narration;
  const promptLabel=document.createElement("label");promptLabel.textContent="Visual prompt";
  const prompt=document.createElement("textarea");prompt.value=s.prompt;prompt.onchange=()=>{project.scenes[i].prompt=prompt.value;save(false)};
  const img=document.createElement("img");img.className="scene-img";img.alt=`Image for scene ${s.id}`;if(s.imageData)img.src=s.imageData;
  const upload=document.createElement("label");upload.className="upload";upload.textContent="Add scene image (optional)";
  const file=document.createElement("input");file.type="file";file.accept="image/png,image/jpeg,image/webp";
  file.onchange=()=>{const f=file.files&&file.files[0];if(!f)return;if(f.size>2*1024*1024){toast("Choose an image smaller than 2 MB to keep phone storage manageable.");return;}const reader=new FileReader();reader.onload=()=>{project.scenes[i].imageData=reader.result;img.src=reader.result;save(false);toast("Scene image saved on this device.");};reader.readAsDataURL(f)};
  upload.append(file);card.append(head,narration,promptLabel,prompt,img,upload);$("sceneList").append(card);
 });
 $("sceneBadge").textContent=project.scenes.length;$("sceneTotal").textContent=project.scenes.length+" scenes";
}
function updateStats(){$("statScenes").textContent=project.scenes.length;$("statWords").textContent=words(project.story);$("statMinutes").textContent=project.duration;$("sceneBadge").textContent=project.scenes.length}
function save(show=true){try{localStorage.setItem("storyStudioProject",JSON.stringify(project));if(show)toast("Project saved on this phone.");}catch(e){toast("Storage is full. Export your storyboard and remove some large images.");}}
function load(){try{const p=JSON.parse(localStorage.getItem("storyStudioProject")||"null");if(!p)return;project=p;$("title").value=p.title||"";$("language").value=p.language||"hi-IN";$("duration").value=String(p.duration||9);$("characters").value=p.characters||"";$("story").value=p.story||"";const r=document.querySelector(`input[name=style][value="${CSS.escape(p.style||"3D cartoon animation")}"]`);if(r)r.checked=true;$("wordCount").textContent=words(p.story||"")+" words";renderScenes();updateStats();}catch(e){}}
$("saveBtn").onclick=()=>{readSettings();save(true)};
$("jsonBtn").onclick=()=>{readSettings();download(JSON.stringify(project,null,2),safeName(project.title)+".json","application/json")};
$("textBtn").onclick=()=>{readSettings();let txt=project.title+"\n\n";project.scenes.forEach(s=>{txt+=`SCENE ${s.id}\nNARRATION:\n${s.narration}\n\nVISUAL PROMPT:\n${s.prompt}\n\n`;});download(txt,safeName(project.title)+"-script.txt","text/plain")};
$("backupBtn").onclick=async()=>{readSettings();try{await navigator.clipboard.writeText(JSON.stringify(project));$("exportStatus").textContent="Project JSON copied. Paste it into a note as a backup.";}catch(e){$("exportStatus").textContent="Clipboard unavailable. Use Download storyboard JSON instead."}};
function safeName(s){return (s||"story").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"story"}
function download(data,name,type){const blob=new Blob([data],{type});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);$("exportStatus").textContent="Download prepared: "+name}
load();
if("serviceWorker"in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}

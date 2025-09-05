/* ========= DATA (urls сокращены) ========= */
const KIDS = [
  ["pumpkin","https://assets.codepen.io/15152117/F3E1BD56-C45C-43AA-9441-8EBCA40A16B4.png?format=auto"],
  ["trick or treat","https://assets.codepen.io/15152117/0F176354-4219-4B79-99EB-8B1E98E1023E.png?format=auto"],
  ["candy","https://assets.codepen.io/15152117/2ADC3DD0-8213-4543-AB6C-88BD42DD69BC.png?format=auto"],
  ["costume","https://assets.codepen.io/15152117/291F1F35-DADE-40CF-A2BF-3E00BAA5B272.png"],
  ["mask","https://assets.codepen.io/15152117/35EAEDDC-DACB-40A7-B16E-61F1F8CF2E08.png"],
  ["zombie","https://assets.codepen.io/15152117/270A1DBC-61A6-47EE-8CBA-DF442F418398.png"],
  ["wizard","https://assets.codepen.io/15152117/F3375B3F-ED03-4CD4-BFA0-4056EC525CEB.png"],
  ["lantern","https://assets.codepen.io/15152117/796AF6A6-DB7D-488E-8225-3CCC1041D047.png"],
  ["vampire","https://assets.codepen.io/15152117/2FFC2959-0BEE-4814-951F-4A337BAA9496.png"],
  ["witch","https://assets.codepen.io/15152117/D8EDA0E8-B746-4319-A3B3-FFE18EEF1296.png"],
  ["ghost","https://assets.codepen.io/15152117/7587B279-253E-4518-8434-6AF0E1EBC230.png"],
  ["skeleton","https://assets.codepen.io/15152117/8D28C3C2-5289-46E6-9732-34C9D5E35789.png"],
  ["spider","https://assets.codepen.io/15152117/F0A7E471-D855-45AB-AC39-BF86C252D4F6.png"],
  ["black cat","https://assets.codepen.io/15152117/6EF0636F-77DE-40F8-A521-BD0FAA6378B6.png"],
  ["monster","https://assets.codepen.io/15152117/0348BBF3-F183-4956-8C21-6570AA44788F.png"],
  ["werewolf","https://assets.codepen.io/15152117/8B8282DA-CD4F-4441-A958-65B957D4CB3B.png"],
  ["bat","https://assets.codepen.io/15152117/501287EB-65FB-4EAA-BF2F-4D4DEA24509E.png"],
  ["mummy","https://assets.codepen.io/15152117/865E82B5-66F6-43AB-A576-3943DB4734B1.png"],
  ["graveyard","https://assets.codepen.io/15152117/F4D71701-4A98-4EBE-9761-B8D94152012D.png"],
  ["scarecrow","https://assets.codepen.io/15152117/DB6B4873-ADCC-4954-A2D8-D9CC9F3F78E5.png"],
  ["broomstick","https://assets.codepen.io/15152117/918DF0A6-03A8-4995-9FA7-701219F59F31.png"],
  ["cauldron","https://assets.codepen.io/15152117/ABA2D366-3386-44D3-A6BF-4E1979874CE1.png"],
  ["owl","https://assets.codepen.io/15152117/4702803D-5061-4957-B8C4-86A500FDDD2F.png"],
  ["spiderweb","https://assets.codepen.io/15152117/54728C33-59A8-4947-B287-71B0057FA4E1.png"],
  ["haunted house","https://assets.codepen.io/15152117/C4FD469E-70B5-494A-90AC-8AB3BCBDA3E3.png"],
  ["cloak","https://assets.codepen.io/15152117/99DC86B4-EDB9-412B-AF5D-FA8AD9B32608.png"],
  ["fangs","https://assets.codepen.io/15152117/1AA4E3B4-8C29-49A0-88C2-0E030C4280A1.png"],
  ["potion bottles","https://assets.codepen.io/15152117/FC734DAC-7A92-44DA-A3AD-9598EF9B668F.png"],
  ["full moon","https://assets.codepen.io/15152117/7AF7A04F-872D-426C-99C2-A2B297DB58F9.png"],
  ["tombstone","https://assets.codepen.io/15152117/283D41EC-7D8D-4372-B5FC-A3EA7B79A49E.png"]
];

const TEENS = [
  ["witchcraft","https://assets.codepen.io/15152117/7C20C1D3-CBB3-4E3B-BBA7-2F4A7ECFC6A0.png"],
  ["spellbook","https://assets.codepen.io/15152117/4FC2112A-8D83-4FE4-9415-CF6FABF7517C.png"],
  ["wizardry","https://assets.codepen.io/15152117/7FB7A976-F988-4230-AAB4-2A1D3ECFA4F0.png"],
  ["phantom","https://assets.codepen.io/15152117/9CDCD76C-5231-44C1-BBC0-DBD4F53B793F.png"],
  ["spirit","https://assets.codepen.io/15152117/108A76D9-4CD0-4BCC-8629-A309435CD2B2.png"],
  ["goblin","https://assets.codepen.io/15152117/B8FE76A2-22DE-43AE-AA35-4BE69ECA40E3.png"],
  ["shadow","https://assets.codepen.io/15152117/70255044-78CD-4171-BDEC-C11AACB8D8AE.png"],
  ["nightmare","https://assets.codepen.io/15152117/C9376371-AB39-47DB-8B8E-653A02140E3B.png"],
  ["enchanted forest","https://assets.codepen.io/15152117/6B956066-2762-420C-B2BF-0BC80CF527B3.png"],
  ["crystal ball","https://assets.codepen.io/15152117/8BBB4F27-3E72-48B6-95E3-5B62CD075B34.png"],
  ["midnight ritual","https://assets.codepen.io/15152117/B63CC19D-79CE-4C5C-AE2A-E04F5A0CD286.png"],
  ["sorcery","https://assets.codepen.io/15152117/1979E90B-983D-4286-9CD0-DC0F0643463B.png"],
  ["darkness","https://assets.codepen.io/15152117/AB42207A-0D43-4F14-942D-4CC38C06E9A5.png"],
  ["creepy doll","https://assets.codepen.io/15152117/F8EB5267-1B44-45E0-936A-78553CECBA0B.png"],
  ...KIDS.slice(0,24),
  ["haunted house","https://assets.codepen.io/15152117/C4FD469E-70B5-494A-90AC-8AB3BCBDA3E3.png"],
  ["jack-o'-lantern","https://assets.codepen.io/15152117/796AF6A6-DB7D-488E-8225-3CCC1041D047.png"],
  ["evil laughter","https://assets.codepen.io/15152117/1AA4E3B4-8C29-49A0-88C2-0E030C4280A1.png"]
].slice(0,40);

/* ========= QUESTIONS ========= */
/* Kids (A1–A2) — уникальные, грамматику вычистил */
const KIDS_Q = {
  "pumpkin":[
    "What color is a pumpkin?",
    "Do you carve pumpkins at home? Why or why not?",
    "Are pumpkins big or small in your town?",
    "How do people use pumpkins on Halloween?"
  ],
  "trick or treat":[
    "What do you say at the door on Halloween?",
    "Do people in your building give candy?",
    "What candy would you like to get?",
    "Who do you go with for trick‑or‑treating?"
  ],
  "candy":[
    "What is your favorite candy flavor?",
    "How many candies are healthy to eat?",
    "Do you share candy with friends or family?",
    "Which candy is common on Halloween?"
  ],
  "costume":[
    "What costume would you like this year?",
    "Do you buy costumes or make them?",
    "What do you need to complete your costume?",
    "Where do you wear costumes besides Halloween?"
  ],
  "mask":[
    "Is your mask funny or scary?",
    "When do you need to take a mask off?",
    "What material is comfortable for a mask?",
    "Who in your family likes masks most?"
  ],
  "zombie":[
    "What color is a zombie’s skin in movies?",
    "Are zombies slow or fast?",
    "Would you be scared of a zombie costume?",
    "Where do you see zombies in games or films?"
  ],
  "wizard":[
    "What can a wizard do with a wand?",
    "What clothes does a wizard wear?",
    "Is a wizard good or bad in your story?",
    "Where does a wizard live?"
  ],
  "lantern":[
    "Where can you hang a lantern?",
    "Is a lantern bright or soft?",
    "When do you need a lantern at night?",
    "What color light do you like?"
  ],
  "vampire":[
    "What do vampires usually wear?",
    "Do vampires like sunlight?",
    "Would you try a vampire costume?",
    "What snacks could a friendly vampire eat?"
  ],
  "witch":[
    "What does a witch ride on?",
    "What color is a witch’s hat?",
    "Is your witch kind or mean?",
    "Where do witches live in stories?"
  ],
  "ghost":[
    "Where might you see a ghost in stories?",
    "Is a ghost loud or quiet?",
    "Are you afraid of ghosts? Why?",
    "What sound does a ghost make?"
  ],
  "skeleton":[
    "What bones can you name?",
    "Is a skeleton costume scary or funny?",
    "Where do we have bones in our body?",
    "Can a skeleton dance? Show us!"
  ],
  "spider":[
    "Where do spiders make webs?",
    "Are spiders helpful or dangerous?",
    "What color is a spider in your picture?",
    "Would you keep a toy spider on your desk?"
  ],
  "black cat":[
    "What color are a black cat’s eyes?",
    "Do black cats bring luck or bad luck in stories?",
    "Would you like a black cat as a pet?",
    "What does a cat do at night?"
  ],
  "monster":[
    "Describe your monster in two words.",
    "Is your monster scary or silly?",
    "Where does your monster live?",
    "What makes your monster friendly?"
  ],
  "werewolf":[
    "When does a person turn into a werewolf?",
    "What sound does a werewolf make?",
    "Is a werewolf a person or an animal?",
    "Would you meet a werewolf in a story?"
  ],
  "bat":[
    "When do bats fly — day or night?",
    "Where do bats sleep?",
    "Are bats scary to you?",
    "What other animals fly?"
  ],
  "mummy":[
    "What is a mummy wrapped with?",
    "Where do mummies come from in stories?",
    "Would a mummy walk fast or slow?",
    "How would you escape from a mummy?"
  ],
  "graveyard":[
    "Is a graveyard quiet or noisy?",
    "What do you see in a graveyard?",
    "Do people visit it in the day or at night?",
    "Is it safe to play there?"
  ],
  "scarecrow":[
    "Where can you find a scarecrow?",
    "What clothes does it wear?",
    "Does it move or stand still?",
    "What does it scare away?"
  ],
  "broomstick":[
    "Who rides a broomstick in stories?",
    "Is it easy or hard to fly on it?",
    "Where would you fly first?",
    "What color is the broomstick?"
  ],
  "cauldron":[
    "What can bubble inside a cauldron?",
    "Is a cauldron light or heavy?",
    "Where do you keep a cauldron?",
    "What color is the magic potion?"
  ],
  "owl":[
    "What sound does an owl make?",
    "When is an owl awake?",
    "Where do owls live?",
    "What can an owl see at night?"
  ],
  "spiderweb":[
    "What shape is a spiderweb?",
    "Where do you see spiderwebs at home?",
    "Do webs help spiders get food?",
    "Would you touch a spiderweb? Why?"
  ],
  "haunted house":[
    "What might you hear in a haunted house?",
    "Who could live there in stories?",
    "Would you go inside with friends?",
    "What color are the lights in a haunted house?"
  ],
  "cloak":[
    "Who wears a cloak in stories?",
    "Is a cloak warm or thin?",
    "What color cloak do you like?",
    "Does a cloak make you look mysterious?"
  ],
  "fangs":[
    "Which animals have fangs?",
    "Are fangs sharp or flat?",
    "Would you wear plastic fangs?",
    "How do fangs help a vampire in movies?"
  ],
  "potion bottles":[
    "What colors can potions be?",
    "What happens when you mix two potions?",
    "Where do you keep potion bottles?",
    "What is a safe potion for kids (in stories)?"
  ],
  "full moon":[
    "What shape is a full moon?",
    "What do people do during a full moon?",
    "Is the moon bright or soft?",
    "What animals appear in full‑moon stories?"
  ],
  "tombstone":[
    "Where do you see a tombstone?",
    "What is written on a tombstone?",
    "Is a tombstone heavy?",
    "Would you visit a graveyard with a guide?"
  ]
};

/* Teens (B1): первые 2 — попроще, потом 2 «глубоких» из набора */
const TEEN_Q_BASE = {
  "witchcraft":[
    "What myths about witchcraft do movies repeat, and which are inaccurate?",
    "How is witchcraft different from magic in video games?"
  ],
  "spellbook":[
    "Why would a wizard hide a spellbook, and where?",
    "What is a harmless spell you would add?"
  ],
  "wizardry":[
    "Compare wizardry to science: where are they similar in stories?",
    "Describe a small but useful daily spell."
  ],
  "phantom":[
    "What emotions could a phantom represent in a film scene?",
    "If a town is ‘haunted,’ how would locals adapt?"
  ],
  "spirit":[
    "What positive roles can spirits play in folklore?",
    "When do people feel ‘the spirit’ of a place? Give an example."
  ],
  "goblin":[
    "How could a goblin become a hero in a short story?",
    "Design a friendly goblin’s daily routine."
  ],
  "shadow":[
    "How can lighting turn a normal room into a creepy one?",
    "What would your shadow ‘say’ about you at night?"
  ],
  "nightmare":[
    "What strategies help you reset after a nightmare?",
    "How does a nightmare differ from a fear in real life?"
  ],
  "enchanted forest":[
    "Which creatures belong there, and how do they interact?",
    "Describe the sounds you’d add to a game level set there."
  ],
  "crystal ball":[
    "How would you film a ‘vision’ inside the ball?",
    "What questions should people not ask a crystal ball?"
  ],
  "midnight ritual":[
    "How can a harmless ritual build team spirit?",
    "What boundaries keep rituals safe and respectful?"
  ],
  "sorcery":[
    "What limits must writers add so magic doesn’t solve everything?",
    "How would society regulate sorcery if it were real?"
  ],
  "darkness":[
    "How do directors use darkness to guide attention?",
    "Describe a scene where darkness protects a character."
  ],
  "creepy doll":[
    "Pitch a two‑sentence plot starring a creepy doll.",
    "What sound design sells the fear around dolls?"
  ],
  // базовые
  "pumpkin":[
    "Compare real pumpkins vs. plastic decorations: pros and cons.",
    "What food do people make from pumpkins in your area?"
  ],
  "trick or treat":[
    "How is this tradition changing in apartments vs. houses?",
    "What eco‑friendly ideas could replace plastic candy bags?"
  ],
  "candy":[
    "How do you manage sugar on Halloween without killing the fun?",
    "What allergy‑friendly options should houses offer?"
  ],
  "costume":[
    "How can you build a great costume on a low budget?",
    "How do schools set fair rules for costumes?"
  ],
  "mask":[
    "Compare paper, cloth, and plastic masks.",
    "What situations require taking masks off?"
  ],
  "zombie":[
    "What game mechanics make zombie levels exciting?",
    "What would a realistic ‘zombie’ disease look like?"
  ],
  "wizard":[
    "What subjects would a wizard actually study?",
    "Who should regulate wizard licenses and why?"
  ],
  "lantern":[
    "Design a lantern for camping: features and power source.",
    "How can warm light change the mood outdoors?"
  ],
  "vampire":[
    "Is the vampire a villain or outsider? Defend your view.",
    "Design a ‘day‑safe’ outfit for a vampire."
  ],
  "witch":[
    "Suggest a modern job for a witch’s skills.",
    "How would a witch use social media ethically?"
  ],
  "ghost":[
    "How could technology fake a ghost effect?",
    "Describe a kind ghost who helps the town."
  ],
  "skeleton":[
    "Design a biology mini‑game using a skeleton model.",
    "When is bone imagery inappropriate?"
  ],
  "spider":[
    "What common fears about spiders are myths?",
    "Where should we avoid removing webs?"
  ],
  "black cat":[
    "How can shelters promote black‑cat adoptions?",
    "Are night‑time collars useful for cats? Explain."
  ],
  "monster":[
    "Create a code of conduct for friendly monsters.",
    "Design a cooperative game with one monster helper."
  ],
  "werewolf":[
    "How could a werewolf manage life during a full moon?",
    "Compare werewolves to superheroes with side effects."
  ],
  "bat":[
    "What city spaces help bats without bothering people?",
    "How can we teach bat facts to children?"
  ],
  "mummy":[
    "How should museums display mummies respectfully?",
    "Why are mummies linked to curses in films?"
  ],
  "graveyard":[
    "Should night visits be allowed for tours? Pros/cons.",
    "How do designers keep graveyards safe and peaceful?"
  ],
  "scarecrow":[
    "Design an eco‑friendly scarecrow upgrade.",
    "How could a scarecrow become a local symbol?"
  ],
  "broomstick":[
    "Design safety gear for flying students.",
    "Create traffic rules for sky‑brooms."
  ],
  "cauldron":[
    "Design a ‘smart cauldron’ with alerts and filters.",
    "When are big shared pots practical or risky?"
  ],
  "owl":[
    "How can cities stay friendly to owls?",
    "When should people avoid disturbing nests?"
  ],
  "spiderweb":[
    "Where is web‑like design used in sports or bridges?",
    "How do webs inspire fashion or art?"
  ],
  "haunted house":[
    "How do sound effects sell the experience?",
    "When should kids avoid this attraction?"
  ],
  "cloak":[
    "Design a modern city cloak with hidden pockets.",
    "What fabrics move well in slow motion?"
  ],
  "fangs":[
    "Are fangs a symbol of danger or style? Explain.",
    "How do actors talk clearly while wearing fangs?"
  ],
  "potion bottles":[
    "How do colors change our expectations of flavor?",
    "When do mystery drinks cross a safety line?"
  ],
  "full moon":[
    "Do people’s moods change with the moon? What’s the science?",
    "Write a two‑line poem about the full moon."
  ],
  "tombstone":[
    "How should families choose symbols or quotes?",
    "Are QR codes on tombstones a good idea? Why/why not?"
  ],
  "jack-o'-lantern":[
    "How do you keep a jack‑o’-lantern fresh longer?",
    "What safety steps matter when carving with kids?"
  ],
  "evil laughter":[
    "When is a villain funny on purpose, and when by accident?",
    "Name a movie that uses the trope well and explain why."
  ]
};
/* Функция делает первые 2 «вводными» для Teens */
function buildTeenQs(word){
  const base = TEEN_Q_BASE[word] || [
    "Share one practical use or risk about it.",
    "Give a quick real‑life or media example."
  ];
  const easy1 = `What does “${word}” mean to you? Give a simple example.`;
  const easy2 = `Where might you see “${word}” in real life or media?`;
  return [easy1, easy2, ...base];
}

/* ========= APP ========= */
const $ = s=>document.querySelector(s);

const levelScreen = $('#levelScreen');
const cardScreen  = $('#cardScreen');
const qScreen     = $('#qScreen');
const bwOverlay   = $('#bwOverlay');

const cardImg = $('#cardImg');
const wordBig = $('#wordBig');
const qImg    = $('#qImg');
const bwImg   = $('#bwImg');
const bwWord  = $('#bwWord');
const bwQList = $('#bwQList');
const qList   = $('#qList');

let level='kids', data=KIDS, i=0, flipped=false, qsOpen=false, bwOn=false;

function openScreen(el){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('visible'));
  el.classList.add('visible');
}
function setCounts(){
  $('#levelLabel').textContent = level.toUpperCase();
  $('#levelLabel2').textContent = level.toUpperCase();
  $('#cardTotal').textContent = data.length;
  $('#cardTotal2').textContent = data.length;
}
function showCard(idx){
  i = (idx + data.length) % data.length;
  const [w,u] = data[i];
  cardImg.src = u; cardImg.alt = w;
  wordBig.textContent = w.toUpperCase();
  flipped = false; wordBig.classList.remove('show');
  cardImg.style.opacity = '1';
  $('#cardIndex').textContent = i+1;
}
function showQs(idx){
  i = (idx + data.length) % data.length;
  const [w,u] = data[i];
  qImg.src=u; qImg.alt=w;
  $('#cardIndex2').textContent = i+1;
  renderQs(w);
}
function renderQs(word, targetList){
  let list;
  if(level==='kids'){
    list = KIDS_Q[word];
  }else{
    list = buildTeenQs(word);
  }
  if(!list) list = [
    `What do you notice first about “${word}”?`,
    "Where would you see it on Halloween?",
    "How would you describe it to a friend?",
    "Why do people like it?"
  ];
  const ul = targetList || qList;
  ul.innerHTML='';
  list.forEach(q=>{
    const li=document.createElement('li');
    li.textContent=q; ul.appendChild(li);
  });
}

/* small preload for snappy first impression */
function preload(list){ list.slice(0,8).forEach(([_,u])=>{ const im=new Image(); im.src=u; }); }
preload(KIDS); preload(TEENS);

/* events */
document.querySelectorAll('.level-card').forEach(b=>{
  b.addEventListener('click', ()=>{
    level = b.dataset.level;
    data = (level==='kids')? KIDS : TEENS;
    setCounts(); openScreen(cardScreen); qsOpen=false; showCard(0);
  });
});
$('#backToLevel').addEventListener('click', ()=> openScreen(levelScreen));

/* flip: show big WORD centered on white, hide image */
$('#flipBtn').addEventListener('click', ()=>{
  flipped = !flipped;
  wordBig.classList.toggle('show', flipped);
  cardImg.style.opacity = flipped? '0' : '1';
});

$('#showQsBtn').addEventListener('click', ()=>{
  qsOpen=true; openScreen(qScreen); showQs(i);
});
$('#backToCard').addEventListener('click', ()=>{
  qsOpen=false; openScreen(cardScreen); showCard(i);
});

$('#prevBtn').addEventListener('click', ()=> showCard(i-1));
$('#nextBtn').addEventListener('click', ()=> showCard(i+1));
$('#prevBtnQ').addEventListener('click', ()=> showQs(i-1));
$('#nextBtnQ').addEventListener('click', ()=> showQs(i+1));

/* ===== Black & White behavior =====
   • Card view: split — image (left) + word (right).
   • Qs view: white background with image + questions; hide small UI, keep only BW button.
*/
function enterBW(){
  bwOn = true;
  document.body.classList.add('bw-on');
  const [w,u] = data[i];
  bwImg.src=u; bwImg.alt=w;

  if(!qsOpen){
    // show WORD block, hide QS block
    document.body.classList.remove('bw-qs');
    bwOverlay.querySelector('.qs-only').style.display='none';
    bwWord.style.display='block';
    bwWord.textContent = w.toUpperCase();
  }else{
    // show QUESTIONS on white, hide all small controls
    document.body.classList.add('bw-qs');
    bwWord.style.display='none';
    const qs = buildQsForBW(w);
    bwOverlay.querySelector('.qs-only').style.display='block';
    bwQList.innerHTML=''; qs.forEach(q=>{ const li=document.createElement('li'); li.textContent=q; bwQList.appendChild(li); });
  }
  bwOverlay.classList.remove('hidden');
}
function exitBW(){
  bwOn = false;
  document.body.classList.remove('bw-on','bw-qs');
  bwOverlay.classList.add('hidden');
}
function buildQsForBW(word){
  return (level==='kids' ? (KIDS_Q[word]||[]) : buildTeenQs(word));
}
function toggleBW(){
  if(bwOn) exitBW(); else enterBW();
}
$('#bwBtn').addEventListener('click', toggleBW);
/* click outside to exit */
bwOverlay.addEventListener('click', (e)=>{ if(e.target===bwOverlay) exitBW(); });

/* Guide modal */
const guide = document.getElementById('guide');
document.getElementById('guideBtn').addEventListener('click', ()=>guide.showModal());
document.getElementById('closeGuide').addEventListener('click', ()=>guide.close());
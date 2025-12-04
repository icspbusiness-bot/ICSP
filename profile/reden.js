
// ===== Loading Animation =====
document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("Loading");
    const progressBar = document.querySelector(".progress");

    if (!loader || !progressBar) {
        return;
    }

    let percent = 0;

    const interval = setInterval(() => {
        percent += 5;
        progressBar.style.width = percent + "%";

        if (percent >= 100) {
            clearInterval(interval);

            setTimeout(() => {
                loader.classList.add("hidden");
                document.body.classList.add("loaded");
            }, 500);
        }
    }, 100);
});

function showContent(id) {
    document.getElementById(id).style.display = 'flex';
}

function closeContent(id) {
    document.getElementById(id).style.display = 'none';
}

// ===== PAGES =====

const pages = [
{
  id: 'p1',
  title: 'Profile',
  content: `
    <div style="
      display:flex;
      flex-direction:column;
      align-items:center;
      text-align:center;
      margin-top:10px;
      color:#000;
    ">

      <!-- Profile Picture -->
        <img src="images/profiles/reden.jpg" alt="Profile" style="
        width:150px;
        height:150px;
        object-fit:cover;
        border-radius:12px;
        border:3px solid #d1b46c;
        margin-bottom:18px;
      ">

      <!-- Name -->
      <h2 style="font-size:26px; margin-bottom:4px;">Cornelio, Reden E.</h2>
      <p style="font-size:15px; opacity:0.85; margin-bottom:18px;">
        Student • Lazy Hard-Working • Commited
      </p>

      <!-- Contact Info -->
      <div style="width:85%; text-align:left; font-size:15px; line-height:1.7;">

        <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px;">
          Contact Information
        </h3>

        <p>📍 <strong>Location:</strong> Colbella Homes, Darasa, Tanauan, Batangas</p>
        <p>📧 <strong>Email:</strong> 25-66250@g.batstate-u.edu.ph</p>
        <p>📞 <strong>Phone:</strong> 0994-696-7900</p>

        <br>

        <!-- Personal Info -->
        <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px;">
          Personal Information
        </h3>

        <p><strong>Gender:</strong> Male </p>
  `
},
  { 
    id: 'p2', 
    title: 'Chapter 1', 
    content: `
    <div style="
      display:flex;
      flex-direction:column;
      margin-top:10px;
      color:#000;
      text-align: left;
    ">
        <p><strong>Civil Status:</strong> Single </p>
        <p><strong>Nationality:</strong> Filipino </p>
        <p><strong>Languages Spoken:</strong> Filipino</p>

        <br>

        <!-- Education -->
        <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003;">
          Educational Attainment
        </h3>

        <p><strong>Senior High School:</strong> Malvar Senior High School
        <br><em>Poblacion, Malvar Batangas</em>  
        <br><em>2023 - 2025</em></p>

        <p><strong>High School:</strong> BLMNHS
        <br><em>Bernardo, Darasa, Tanauan City, Batangas</em>  
        <br><em>2019 - 2023</em></p>

        <p><strong>Elementary:</strong> BLMCS
        <br><em>Bernardo, Darasa, Tanauan City, Batangas</em>    
        <br><em>2014 - 2019</em></p>

      </div>
    </div>
    `
  },
  { 
    id: 'p3', 
    title: 'Chapter 2 (Video)', 
    type: 'video',
    content: `
    <div style="
    display:flex;
    flex-direction:column;
    margin-top:10px;
    color:#000;
    text-align: left;
      <div style="width:85%; text-align:left; font-size:15px; line-height:1.7;">

        <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px; color: rgba(0, 0, 0, 1);">
          Bionote
        </h3>

        <p>Reden Cornelio is 18 years old and currently taking bachelor of science Information Technology 1st year college at Batangas 
        State University JPLPC Malvar Campus.
        Mr. Cornelio is a graduate of Malvar Senior Highschool., who took an academic course in TVL-ICT. He’s both lazy and 
        hardworking, depending on the situation. For fun, he likes playing online games, watching anime, and listening to music.
        </p>
    `
  },
  { 
    id: 'p4', 
    title: 'Chapter 3',
    content: `
    <div style="
    display:flex;
    flex-direction:column;
    margin-top:10px;
    color:#000;
    text-align: left;
    <div style="width:85%; text-align:left; font-size:15px; line-height:1.7;">

    <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px; color: rgba(0, 0, 0, 1);">
      Reflection
    </h3>
                
    <p><strong>Access</strong>
    <br>This Access database activity helped me to realize how important it is to arrange and manage information, especially 
    for an IT aspirant like myself. Creating tables, forms, and queries made me realize that even the simplest data requires 
    structure for it to be functional. This activity strengthened my foundation in handling data systems-something I know will 
    be valuable in my future projects and career.
    </p>
    <p><strong>Ethernet</strong>
    </br>The cable activity gave me hands-on experience with hardware and networking, which was challenging but fun. Learning how 
    cables work and how devices connect opened my eyes to how networks function in real life. Even though I made mistakes, the 
    activity helped me become more confident in handling physical components in the IT field.
    </p>
    `
  },
    { 
    id: 'p5', 
    title: 'Chapter 3',
    content: `
    <div style="
    display:flex;
    flex-direction:column;
    margin-top:10px;
    color:#000;
    text-align: left;
    <div style="width:85%; text-align:left; font-size:15px; line-height:1.7;">

    <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px; color: rgba(0, 0, 0, 1);">
      Reflection
    </h3>
                
    <p><strong>Website</strong>
    <br>Learning HTML was an enjoyable and enlightening experience because it introduced me to the realm of web development. 
    Constructing simple layouts and working with tags really allowed me to appreciate how a website would be put together from 
    scratch. Being someone who enjoys investigating technology, grasping HTML felt like taking my first real step toward becoming 
    more confident in programming.
    </p>
    <p><strong>Binary Codes</strong>
    </br>It made me appreciate how computers think with only 0s and 1s through learning binary. At first, the conversions were 
    confusing, but eventually, they helped me understand how information is represented inside a machine. It reminded me of my 
    interest in both programming and hardware, where everything starts with simple binary values.
    </p>
    `
  },
    { 
    id: 'p6', 
    title: 'Chapter 3',
    content: `
    <div style="
    display:flex;
    flex-direction:column;
    margin-top:10px;
    color:#000;
    text-align: left;
    <div style="width:85%; text-align:left; font-size:15px; line-height:1.7;">

    <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px; color: rgba(0, 0, 0, 1);">
      ACTIVITIES
    </h3>
    
        <img src="images/activity/RedenEthernet.jfif" alt="Profile" style="
        width:448px;
        height:200px;
        object-fit:cover;
        border-radius:12px;
        border:3px solid #d1b46c;
        margin-bottom:18px;
      ">

        <img src="images/activity/RedenDatabase.jfif" alt="Profile" style="
        width:448px;
        height:200px;
        object-fit:cover;
        border-radius:12px;
        border:3px solid #d1b46c;
        margin-bottom:18px;
      ">
    `
  }
];

let current = 0;

const leftContent = document.getElementById('leftContent');
const rightContent = document.getElementById('rightContent');
const pageLeft = document.getElementById('pageLeft');
const pageRight = document.getElementById('pageRight');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const spreadIndicator = document.getElementById('spreadIndicator');

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeModal = document.getElementById('closeModal');

function safePage(i) {
  if (i < 0 || i >= pages.length) return null;
  return pages[i];
}

function renderSpread() {
  if (current < 0) current = 0;
  if (current > pages.length - 1) current = pages.length - 1;
  if (current % 2 === 1) current = current - 1;

  const left = safePage(current);
  const right = safePage(current + 1);

  leftContent.innerHTML = left ? left.content : `<div style="opacity:0.6">—</div>`;
  rightContent.innerHTML = right ? right.content : `<div style="opacity:0.6">—</div>`;

  updateSpreadIndicator();
}

function updateSpreadIndicator() {
  const leftPageNum = current + 1;
  const rightPageNum = Math.min(current + 2, pages.length);
  spreadIndicator.textContent = `Page ${leftPageNum}–${rightPageNum}`;
}

function createFlipper() {
  const flipper = document.createElement('div');
  flipper.className = 'flipper';
  flipper.innerHTML = `
    <div class="sheet">
      <div class="face front"><div class="page-content flip-front"></div></div>
      <div class="face back"><div class="page-content flip-back"></div></div>
      <div class="shade"></div>
    </div>
  `;
  document.querySelector('.viewer').appendChild(flipper);
  return flipper;
}

function playForwardFlip() {
  const nextLeft = current + 2;
  const nextRight = current + 3;
  if (nextLeft >= pages.length) return;

  const flipper = createFlipper();
  const front = flipper.querySelector('.flip-front');
  const back = flipper.querySelector('.flip-back');

  const curRight = safePage(current + 1);
  front.innerHTML = curRight ? curRight.content : `<div style="opacity:0.6">—</div>`;

  const newRight = safePage(nextRight);
  back.innerHTML = newRight ? newRight.content : `<div style="opacity:0.6">—</div>`;

  requestAnimationFrame(()=> {
    flipper.classList.add('active','play');
  });

  const onEnd = (e) => {
    flipper.removeEventListener('animationend', onEnd);
    current += 2;
    renderSpread();
    setTimeout(()=> flipper.remove(), 50);
  };
  flipper.addEventListener('animationend', onEnd);
}

function playBackwardFlip() {

  const prevLeft = current - 2;
  if (prevLeft < 0) return;

  const flipper = createFlipper();
  const front = flipper.querySelector('.flip-front');
  const back = flipper.querySelector('.flip-back');

  const curRight = safePage(current + 1);
  front.innerHTML = curRight ? curRight.content : `<div style="opacity:0.6">—</div>`;
  const prevRight = safePage(current - 1);
  back.innerHTML = prevRight ? prevRight.content : `<div style="opacity:0.6">—</div>`;

  requestAnimationFrame(()=> {
    flipper.classList.add('active','reverse');
  });

  const onEnd = (e) => {
    flipper.removeEventListener('animationend', onEnd);
    current -= 2;
    if (current < 0) current = 0;
    renderSpread();
    setTimeout(()=> flipper.remove(), 50);
  };
  flipper.addEventListener('animationend', onEnd);
}

function nextSpread() {
  playForwardFlip();
}

function prevSpread() {
  playBackwardFlip();
}


function openModalFromPage(i) {
  const p = safePage(i);
  if (!p) return;
  modalTitle.textContent = p.title || `Page ${i+1}`;
  modalDesc.innerHTML = p.content || '';
  modal.classList.add('open');
}

nextBtn.addEventListener('click', nextSpread);
prevBtn.addEventListener('click', prevSpread);

window.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowRight') nextSpread();
  if (e.key === 'ArrowLeft') prevSpread();
  if (e.key === 'Escape') modal.classList.remove('open');
});
closeModal.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

renderSpread();

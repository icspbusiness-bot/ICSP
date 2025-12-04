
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
        <img src="images/profiles/carl.jpg" alt="Profile" style="
        width:150px;
        height:150px;
        object-fit:cover;
        border-radius:12px;
        border:3px solid #d1b46c;
        margin-bottom:18px;
      ">

      <!-- Name -->
      <h2 style="font-size:26px; margin-bottom:4px;">Orphiada, Carl Anthony</h2>
      <p style="font-size:15px; opacity:0.85; margin-bottom:18px;">
        Silent • Sleepy Head • student
      </p>

      <!-- Contact Info -->
      <div style="width:85%; text-align:left; font-size:15px; line-height:1.7;">

        <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px;">
          Contact Information
        </h3>

        <p>📍 <strong>Location:</strong> Luta Sur, Malvar, Batangas</p>
        <p>📧 <strong>Email:</strong> 25-69693@g.batstate-u.edu.ph</p>
        <p>📞 <strong>Phone:</strong> 0964-923-3039</p>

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

        <p><strong>Senior High School:</strong> Malvar Senior High
        <br><em>G. Leviste St., Poblacion, Malvar, Batangas</em>  
        <br><em>2023 - 2025</em></p>

        <p><strong>High School:</strong> Malvar School of Arts Trades
        <br><em>Poblacion, Malvar, Batangas</em>  
        <br><em>2019 - 2023</em></p>

        <p><strong>Elementary:</strong> Luta Elementary School
        <br><em>Luta Sur, Malvar, Batangas</em>    
        <br><em>2017 - 2019</em></p>

        <p><strong>Elementary:</strong> Malvar Central School
        <br><em>Poblacion, Mlavar, Batangas</em>    
        <br><em>2012 - 2017</em></p>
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

        <p>ICT Graduate with versatile skills and adaptive approach to tasks specializing in Designing, Computer, Software and Hardware
        management,well versed in implementing IT strategies and solutions at organizational to local level. My strengths of adaptability in
        overcoming obstacles and deploying my ideas efficiently as well as my versatility.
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
    <br>exploring Adobe Access felt new at first since I am still getting used to how databases work. Learning how to create tables, 
    set fields, and input data helped me connect what I learned about data organization to an actual tool. Understanding relationships
    between tables was a bit challenging, but seeing how the system stores and retrieves information made me appreciate how databases 
    support real applications.
    </p>

    <p><strong>Ethernet Cable</strong>
    </br>after doing the activity on Ethernet cable making, especially arranging the wires based on T568A and T568B standards, 
    I finally understood why proper color coding matters. Crimping the cable and testing it gave me a sense of how physical 
    connections affect network performance. Seeing the cable work after arranging the colors correctly was satisfying and made 
    the concept of networking more real and practical.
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
    
    <p><strong>WEBSITE</strong>
    </br>creating a promotional website for the College of Informatics and Computing
    Sciences made me realize how important clear structure and user friendly design are. 
    While building it, I paid attention to how information should guide visitors to understand 
    what the program offers. I also learned how layout, color choices, and navigation affect how 
    people see the department. Working on it made me appreciate how a simple website can influence someone’s 
    interest in enrolling.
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
    
        <img src="images/activity/CarlEthernet.jfif" alt="Profile" style="
        width:448px;
        height:200px;
        object-fit:cover;
        border-radius:12px;
        border:3px solid #d1b46c;
        margin-bottom:18px;
      ">

        <img src="images/activity/CarlDatabase.jfif" alt="Profile" style="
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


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
        <img src="images/profiles/cabael.jpg" alt="Profile" style="
        width:150px;
        height:150px;
        object-fit:cover;
        border-radius:12px;
        border:3px solid #d1b46c;
        margin-bottom:18px;
      ">

      <!-- Name -->
      <h2 style="font-size:26px; margin-bottom:4px;">Cabael, Briana Kale</h2>
      <p style="font-size:15px; opacity:0.85; margin-bottom:18px;">
        Artist • Student • Creative Thinker
      </p>

      <!-- Contact Info -->
      <div style="width:85%; text-align:left; font-size:15px; line-height:1.7;">

        <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px;">
          Contact Information
        </h3>

        <p>📍 <strong>Location:</strong> San Juan, Sto. Tomas, Batangas</p>
        <p>📧 <strong>Email:</strong> 25-66911@g.batstate-u.edu.ph</p>
        <p>📞 <strong>Phone:</strong> 0950-433-3386</p>

        <br>

        <!-- Personal Info -->
        <h3 style="font-size:18px; margin-bottom:8px; border-bottom:1px solid #0003; padding-bottom:4px;">
          Personal Information
        </h3>

        <p><strong>Gender:</strong> Female </p>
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

        <p><strong>Senior High School:</strong> Sto. Tomas Senior High School
        <br><em>San Vicente, Sto. Tomas, Batangas</em>  
        <br><em>2023 - 2025</em></p>

        <p><strong>High School:</strong> San Pedro National Highschool
        <br><em>San Pedro, Sto. Tomas Batangas</em>  
        <br><em>2019 - 2023</em></p>

        <p><strong>Elementary:</strong> Alaminos Elementary Shool
        <br><em>Daniel Fandiño St., Alaminos, Laguna</em>    
        <br><em>2012 - 2019</em></p>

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

        <p>BRIANA KALE CABAEL is a dedicated first year Information Technology student who is eager to learn and to grow. Born in 
        San Juan Santo Tomas Batangas on January 11, 2007. She is an only child raised by a single mother named Maricris S. Cabael. 
        As a student she is a funny and also serious type of person. Briana is also an academic achiever since elementary. She likes 
        to draw, paint and appreciate art. After studying BSIT she wants to become a Cloud Engineer or a software Engineer, Briana 
        wants to have a job that is aligned to the field she studied and be successful in the future. She is dedicated to learn more 
        about IT and be a great and successful IT professional.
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
    <br>This activity taught me the importance of organizing data carefully to keep it accurate and avoid repeating information. 
    Using Access’s easy-to-use interface, I saw how data could be stored, found, and managed well through queries and forms, which
    make it easier to interact with and use the data. The hands-on experience of setting primary keys and keeping data consistent 
    showed me how important it is to maintain data accuracy in databases. Also, building a database from the beginning showed me the 
    need for a balance between having a strong structure and allowing flexibility for future data use and reports. Overall, working 
    with Access helped me understand how useful a well-planned database is in turning raw data into helpful information for making 
    decisions and daily tasks.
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
    
    <p><strong>Ethernet Cable</strong>
    </br>Making an Ethernet cable was a learning experience that showed me the importance of following steps carefully. 
    I started by cutting the cable to the right length and then removing the outer cover to expose the small wires inside. 
    It was important to untwist these wires and arrange them in the correct order according to the color code to make sure the 
    cable would work properly. Trimming the wires to fit inside the connector and using a crimping tool made me realize how attention 
    to detail affects the final product’s quality. Testing the cable at the end confirmed that everything was correctly connected. 
    This activity taught me not only how to build a cable but also the value of patience and precision in technical tasks. It was 
    satisfying to see the physical work create something that supports network communication reliably.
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
    
    <p><strong>WEBSITE AND PROMOTIONAL VIDEO</strong>
    </br>Making a website and creating a promotional video was a valuable experience that taught me the importance of planning and 
    creativity. When building the website, I learned to organize the pages clearly and choose simple designs that help visitors find 
    information easily. Adding images and text required careful thought to make sure the message was clear and attractive. Creating 
    the promotional video involved choosing key points to highlight and making sure the video was short but interesting. It also 
    taught me how important it is to use good visuals and clear words to catch the audience’s attention. Overall, the activity showed 
    me how combining technical skills with clear communication can create effective tools to share ideas and promote products or 
    services successfully.
    </p>
    `
  },
    { 
    id: 'p7', 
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
    
        <img src="images/activity/CabaelEthernet.jfif" alt="Profile" style="
        width:448px;
        height:200px;
        object-fit:cover;
        border-radius:12px;
        border:3px solid #d1b46c;
        margin-bottom:18px;
      ">

        <img src="images/activity/CabaelDatabase.jfif" alt="Profile" style="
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

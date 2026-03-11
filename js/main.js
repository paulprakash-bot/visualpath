const cubesData = {
  "cube-1": {initial: {top: -55, left: 37.5, rotateX: 360, rotateY: -360, rotateZ: -48, z: -30000}, final: {top: 50, left: 15, rotateX: 0, rotateY: 3, rotateZ: 0, z: 0}},
  "cube-2": {initial: {top: -35, left: 32.5, rotateX: -360, rotateY: 360, rotateZ: 90, z: -30000}, final: {top: 75, left: 25, rotateX: 1, rotateY: 2, rotateZ: 0, z: 0}},
  "cube-3": {initial: {top: -65, left: 50, rotateX: -360, rotateY: -360, rotateZ: -180, z: -30000}, final: {top: 25, left: 25, rotateX: -1, rotateY: 2, rotateZ: 0, z: 0}},
  "cube-4": {initial: {top: -35, left: 50, rotateX: -360, rotateY: -360, rotateZ: -180, z: -30000}, final: {top: 75, left: 75, rotateX: 1, rotateY: -2, rotateZ: 0, z: 0}},
  "cube-5": {initial: {top: -55, left: 62.5, rotateX: 360, rotateY: 360, rotateZ: -135, z: -30000}, final: {top: 25, left: 75, rotateX: -1, rotateY: -2, rotateZ: 0, z: 0}},
  "cube-6": {initial: {top: -35, left: 67.5, rotateX: -180, rotateY: -360, rotateZ: -180, z: -30000}, final: {top: 50, left: 85, rotateX: 0, rotateY: -3, rotateZ: 0, z: 0}}
};

const devopsImages = [
  'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400',
  'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
  'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
  'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400',
  'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400',
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400',
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400',
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400',
  'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=400',
  'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400',
  'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400',
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400',
  'https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=400',
  'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
  'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400',
  'https://images.unsplash.com/photo-1550439062-609e1531270e?w=400',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400'
];

document.addEventListener("DOMContentLoaded", () => {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);

  const stickySection = document.querySelector(".sticky");
  const logo = document.querySelector(".logo");
  const cubesContainer = document.querySelector(".cubes");
  const header1 = document.querySelector(".header-1");
  const header2 = document.querySelector(".header-2");
  const stickyHeight = window.innerHeight * 4;
  const cubeFaces = document.querySelectorAll(".cube > div");
  let imageCounter = 1;

  cubeFaces.forEach((face) => {
    const img = document.createElement("img");
    img.src = devopsImages[imageCounter - 1];
    img.alt = `DevOps AI image ${imageCounter}`;
    face.appendChild(img);
    imageCounter++;
  });

  const interpolate = (start, end, progress) => start + (end - start) * progress;

  ScrollTrigger.create({
    trigger: stickySection,
    start: "top top",
    end: `+=${stickyHeight}px`,
    scrub: 1,
    pin: true,
    pinSpacing: true,
    onUpdate: (self) => {
      const initialProgress = Math.min(self.progress * 20, 1);
      logo.style.filter = `blur(${interpolate(0, 20, initialProgress)}px)`;
      const logoOpacityProgress = self.progress >= 0.02 ? Math.min((self.progress - 0.02) * 100, 1) : 0;
      logo.style.opacity = 1 - logoOpacityProgress;
      const cubesOpacityProgress = self.progress >= 0.01 ? Math.min((self.progress - 0.01) * 100, 1) : 0;
      cubesContainer.style.opacity = cubesOpacityProgress;
      const header1Progress = Math.min(self.progress * 2.5, 1);
      header1.style.transform = `translate(-50%,-50%) scale(${interpolate(1, 1.5, header1Progress)})`;
      header1.style.filter = `blur(${interpolate(0, 20, header1Progress)}px)`;
      header1.style.opacity = 1 - header1Progress;
      const header2StartProgress = (self.progress - 0.4) * 10;
      const header2Progress = Math.max(0, Math.min(header2StartProgress, 1));
      const header2Scale = interpolate(0.75, 1, header2Progress);
      const header2Blur = interpolate(10, 0, header2Progress);
      header2.style.transform = `translate(-50%,-50%) scale(${header2Scale})`;
      header2.style.filter = `blur(${header2Blur}px)`;
      header2.style.opacity = header2Progress;
      const firstPhaseProgress = Math.min(self.progress * 2, 1);
      const secondPhaseProgress = self.progress >= 0.5 ? (self.progress - 0.5) * 2 : 0;
      Object.entries(cubesData).forEach(([cubeClass, data]) => {
        const cube = document.querySelector(`.${cubeClass}`);
        const { initial, final } = data;
        const currentTop = interpolate(initial.top, final.top, firstPhaseProgress);
        const currentLeft = interpolate(initial.left, final.left, firstPhaseProgress);
        const currentRotateX = interpolate(initial.rotateX, final.rotateX, firstPhaseProgress);
        const currentRotateY = interpolate(initial.rotateY, final.rotateY, firstPhaseProgress);
        const currentRotateZ = interpolate(initial.rotateZ, final.rotateZ, firstPhaseProgress);
        const currentZ = interpolate(initial.z, final.z, firstPhaseProgress);
        let additionalRotation = 0;
        if (cubeClass === "cube-2") { additionalRotation = interpolate(0, 180, secondPhaseProgress); }
        else if (cubeClass === "cube-4") { additionalRotation = interpolate(0, -180, secondPhaseProgress); }
        cube.style.top = `${currentTop}%`;
        cube.style.left = `${currentLeft}%`;
        cube.style.transform = `translate3d(-50%,-50%,${currentZ}px) rotateX(${currentRotateX}deg) rotateY(${currentRotateY + additionalRotation}deg) rotateZ(${currentRotateZ}deg)`;
      });
    }
  });

  const cards = document.querySelectorAll(".feature-card");
  window.addEventListener("scroll", () => {
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < window.innerHeight - 100) { card.classList.add("show"); }
    });
  });

  const canvas = document.getElementById("grid");
  const ctx = canvas.getContext("2d");
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = document.documentElement.scrollHeight;
  let mouse = { x: -9999, y: -9999 };
  const squareSize = 80;
  const grid = [];

  function initGrid() {
    grid.length = 0;
    for (let x = 0; x < width; x += squareSize) {
      for (let y = 0; y < height; y += squareSize) {
        grid.push({ x, y, alpha: 0, fading: false, lastTouched: 0 });
      }
    }
  }

  function getCellAt(x, y) {
    return grid.find(cell => x >= cell.x && x < cell.x + squareSize && y >= cell.y && y < cell.y + squareSize);
  }

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = document.documentElement.scrollHeight;
    initGrid();
  });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY + window.scrollY;
    const cell = getCellAt(mouse.x, mouse.y);
    if (cell) {
      cell.alpha = 1;
      cell.fading = false;
      cell.lastTouched = Date.now();
    }
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const now = Date.now();
    grid.forEach(cell => {
      if (cell.alpha > 0) {
        if (now - cell.lastTouched > 100) { cell.fading = true; }
        if (cell.fading) {
          cell.alpha -= 0.02;
          if (cell.alpha < 0) cell.alpha = 0;
        }
        ctx.fillStyle = `rgba(79,70,229,${cell.alpha * 0.5})`;
        ctx.fillRect(cell.x + 1, cell.y + 1, squareSize - 2, squareSize - 2);
      }
    });
    requestAnimationFrame(animate);
  }

  initGrid();
  animate();

  // Text reveal animation
  document.querySelectorAll('.text-reveal .line').forEach((line) => {
    const imgSpan = line.querySelector('.img-span');
    if (imgSpan) {
      gsap.to(imgSpan, {
        width: 300,
        ease: "none",
        scrollTrigger: {
          trigger: line,
          start: "top 90%",
          end: "top 40%",
          scrub: 1,
        }
      });
    }
  });
});

'use strict';

// =============================================================
// CONSTANTS
// =============================================================
const T   = 48;          // tile size (px)
const S   = 3;           // pixel art scale: 1 art px = 3 screen px
const GW  = 800;         // viewport width
const GH  = 576;         // viewport height (12 tiles)
const WW  = 160 * T;     // world width
const WH  = GH;
const GRAVITY   = 1400;
const WALK_SPD  = 190;
const JUMP_VEL  = -650;

// Colors
const C = {
  SKIN:  0x4A2506, HAIR:  0x000000, MASK:  0x1C1C1C,
  GS_R:  0xE8002D, GS_Y:  0xF5A623, SHOE:  0x111111,
  FB_B:  0x003399, FB_Y:  0xFFCC00, LHAIR: 0x2C1A00, ESKIN: 0xFFCCAA,
  SKY:   0x5C94FC, GRST:  0x5DA832, GRSB:  0x784A1C,
  BRK:   0xC8602A, BRKS:  0x9A3A0A,
  QY:    0xF5A623, QD:    0xC07010, QU:    0x888899,
  GOLD:  0xFFD700, GOLDS: 0xCC8800, GOLDH: 0xFFFF99,
  SILV:  0xCCCCCC, BLK:   0x000000, WHT:   0xFFFFFF,
  POLE:  0x777777, FLAG:  0xE8002D,
};

// =============================================================
// PIXEL-ART HELPER  (draws one "art pixel" at grid position x,y)
// =============================================================
function px(g, ax, ay, aw, ah, color) {
  g.fillStyle(color);
  g.fillRect(ax * S, ay * S, aw * S, ah * S);
}

// =============================================================
// SPRITE DRAW FUNCTIONS
// =============================================================

/* ---- Osimhen small ---- */
function drawOsimhenSmall(g, frame) {
  // frame: 0=idle, 1=run1, 2=run2, 3=jump
  // head + hair
  px(g,4,0,8,1,C.HAIR); px(g,3,1,10,1,C.HAIR);
  px(g,2,1,2,1,C.HAIR); px(g,12,1,2,1,C.HAIR);
  // face
  px(g,2,2,12,5,C.SKIN);
  // mask band
  px(g,2,3,12,2,C.MASK);
  // eyes (whites showing through mask)
  px(g,4,3,2,2,0x2A2A2A); px(g,10,3,2,2,0x2A2A2A);
  // nose
  px(g,7,5,2,1,0x3A1804);
  // shirt
  px(g,1,7,14,5,C.GS_R);
  // yellow stripe
  px(g,2,8,12,2,C.GS_Y);
  // shirt sides
  px(g,0,8,1,4,C.GS_R); px(g,15,8,1,4,C.GS_R);

  if (frame === 3) {
    // jump: legs tucked
    px(g,3,12,4,1,C.GS_R); px(g,9,12,4,1,C.GS_R);
    px(g,2,13,5,2,C.SKIN);  px(g,9,13,5,2,C.SKIN);
    px(g,2,15,5,1,C.SHOE);  px(g,9,15,5,1,C.SHOE);
  } else if (frame === 1) {
    // run1: left leg forward
    px(g,2,12,5,1,C.GS_R); px(g,9,12,4,1,C.GS_R);
    px(g,2,13,5,3,C.SKIN); px(g,10,13,3,2,C.SKIN);
    px(g,2,15,6,1,C.SHOE);  px(g,10,15,4,1,C.SHOE);
  } else if (frame === 2) {
    // run2: right leg forward
    px(g,3,12,4,1,C.GS_R); px(g,9,12,5,1,C.GS_R);
    px(g,3,13,3,2,C.SKIN); px(g,9,13,5,3,C.SKIN);
    px(g,3,15,4,1,C.SHOE);  px(g,9,15,6,1,C.SHOE);
  } else {
    // idle
    px(g,3,12,4,1,C.GS_R); px(g,9,12,4,1,C.GS_R);
    px(g,3,13,4,2,C.SKIN);  px(g,9,13,4,2,C.SKIN);
    px(g,3,15,4,1,C.SHOE);  px(g,9,15,4,1,C.SHOE);
  }
}

/* ---- Osimhen big (16x24) ---- */
function drawOsimhenBig(g, frame) {
  // hair
  px(g,4,0,8,1,C.HAIR); px(g,3,1,10,1,C.HAIR);
  px(g,2,1,2,1,C.HAIR); px(g,12,1,2,1,C.HAIR);
  // face
  px(g,2,2,12,6,C.SKIN);
  // mask
  px(g,2,3,12,2,C.MASK);
  px(g,4,3,2,2,0x2A2A2A); px(g,10,3,2,2,0x2A2A2A);
  px(g,7,6,2,1,0x3A1804);
  // shirt (taller)
  px(g,1,8,14,7,C.GS_R);
  px(g,0,9,1,5,C.GS_R); px(g,15,9,1,5,C.GS_R);
  // stripe
  px(g,2,9,12,2,C.GS_Y);
  // shorts
  px(g,2,15,5,2,C.GS_R); px(g,9,15,5,2,C.GS_R);

  if (frame === 1) {
    // run1
    px(g,1,17,6,4,C.SKIN); px(g,10,17,4,3,C.SKIN);
    px(g,1,21,6,1,C.SHOE);  px(g,10,21,5,1,C.SHOE);
  } else if (frame === 2) {
    // run2
    px(g,4,17,4,3,C.SKIN);  px(g,9,17,6,4,C.SKIN);
    px(g,4,21,4,1,C.SHOE);  px(g,9,21,6,1,C.SHOE);
  } else if (frame === 3) {
    // jump
    px(g,2,17,5,4,C.SKIN);  px(g,9,17,5,4,C.SKIN);
    px(g,2,21,5,1,C.SHOE);  px(g,9,21,5,1,C.SHOE);
  } else {
    // idle
    px(g,3,17,4,5,C.SKIN);  px(g,9,17,4,5,C.SKIN);
    px(g,3,22,4,1,C.SHOE);  px(g,9,22,4,1,C.SHOE);
  }
}

/* ---- Enemy base (Fener player) ----
   type: 'bald'|'hair', frame: 0=walk1, 1=walk2, 2=dead */
function drawEnemy(g, type, frame) {
  if (frame === 2) {
    // dead (squished, 16x8)
    px(g,0,0,16,8,C.FB_B);
    px(g,2,0,12,3,C.ESKIN);
    if (type === 'hair') {
      px(g,1,0,14,1,C.LHAIR);
      px(g,0,0,2,3,C.LHAIR); px(g,14,0,2,3,C.LHAIR);
    }
    px(g,3,2,2,1,C.BLK); px(g,11,2,2,1,C.BLK); // X eyes
    px(g,2,3,12,2,C.FB_Y);
    px(g,2,5,6,3,C.FB_B); px(g,8,5,6,3,C.FB_Y);
    return;
  }
  // head
  if (type === 'hair') {
    px(g,1,0,14,1,C.LHAIR);
    px(g,0,1,2,5,C.LHAIR); px(g,14,1,2,5,C.LHAIR);
  } else {
    // bald shine
    px(g,6,0,4,1,0xFFDDBB);
  }
  px(g,2,1,12,5,C.ESKIN);
  // eyes
  px(g,4,3,2,1,C.BLK); px(g,10,3,2,1,C.BLK);
  // eyebrows (angry)
  px(g,3,2,4,1,C.BLK); px(g,9,2,4,1,C.BLK);
  // shirt
  px(g,2,6,12,6,C.FB_B);
  px(g,2,6,12,1,C.FB_Y); // collar
  px(g,2,9,12,1,C.FB_Y); // stripe
  // shorts
  px(g,3,12,4,2,C.FB_Y); px(g,9,12,4,2,C.FB_Y);
  // legs
  if (frame === 0) {
    px(g,3,14,4,1,C.ESKIN); px(g,9,14,4,1,C.ESKIN);
    px(g,3,15,4,1,C.BLK);   px(g,9,15,4,1,C.BLK);
  } else {
    px(g,2,14,4,1,C.ESKIN); px(g,10,14,4,1,C.ESKIN);
    px(g,2,15,4,1,C.BLK);   px(g,10,15,4,1,C.BLK);
  }
}

/* ---- Ground tile ---- */
function drawGround(g) {
  px(g,0,0,16,2,C.GRST);   // grass top
  px(g,0,2,16,14,C.GRSB);  // dirt
  // dirt texture lines
  g.fillStyle(0x6A3A0A);
  g.fillRect(2*S, 4*S, 3*S, S);
  g.fillRect(9*S, 6*S, 4*S, S);
  g.fillRect(4*S, 9*S, 5*S, S);
  g.fillRect(1*S, 12*S, 3*S, S);
  g.fillRect(10*S, 11*S, 4*S, S);
}

/* ---- Brick tile ---- */
function drawBrick(g) {
  px(g,0,0,16,16,C.BRK);
  g.fillStyle(C.BRKS);
  g.fillRect(0, 0, 16*S, S);           // top line
  g.fillRect(0, 8*S, 16*S, S);         // mid line
  g.fillRect(0, 0, S, 16*S);           // left
  g.fillRect(8*S, 0, S, 8*S);          // mid-top vert
  g.fillRect(4*S, 8*S, S, 8*S);        // mid-bot vert
  g.fillRect(12*S, 8*S, S, 8*S);       // right-bot vert
  // highlight
  g.fillStyle(0xE8702A);
  g.fillRect(S, S, 6*S, 2*S);
  g.fillRect(9*S, 9*S, 6*S, 2*S);
}

/* ---- Question block ---- */
function drawQuestion(g, used) {
  const bg = used ? C.QU : C.QY;
  const dark = used ? 0x666677 : C.QD;
  px(g,0,0,16,16,bg);
  g.fillStyle(dark);
  g.fillRect(0, 0, 16*S, S);
  g.fillRect(0, 15*S, 16*S, S);
  g.fillRect(0, 0, S, 16*S);
  g.fillRect(15*S, 0, S, 16*S);
  if (!used) {
    // "?" shape
    g.fillStyle(C.WHT);
    g.fillRect(6*S, 3*S, 4*S, S);
    g.fillRect(5*S, 4*S, 2*S, S);
    g.fillRect(9*S, 4*S, 2*S, S);
    g.fillRect(8*S, 5*S, 2*S, S);
    g.fillRect(7*S, 6*S, 2*S, 2*S);
    // dot
    g.fillRect(7*S, 10*S, 2*S, 2*S);
    // highlight corner
    g.fillStyle(0xFFE066);
    g.fillRect(S, S, 3*S, 3*S);
  } else {
    g.fillStyle(0x555566);
    g.fillRect(6*S, 6*S, 4*S, 4*S);
  }
}

/* ---- Trophy / Şampiyonluk Kupası ---- */
function drawTrophy(g) {
  // cup body
  px(g,2,2,8,7,C.GOLD);
  // wider top rim
  px(g,1,2,10,1,C.GOLD);
  // tapering bottom
  px(g,3,6,6,3,C.GOLD);
  // handles
  px(g,0,3,2,3,C.GOLD); px(g,10,3,2,3,C.GOLD);
  // stem
  px(g,4,9,4,2,C.GOLDS);
  // base
  px(g,2,11,8,2,C.GOLD);
  // highlights
  px(g,3,3,2,4,C.GOLDH);
  // star
  px(g,6,4,2,S,C.WHT);
  // shadow
  px(g,7,5,4,5,C.GOLDS);
}

/* ---- Cloud ---- */
function drawCloud(g) {
  // main body
  px(g,4,4,24,8,C.WHT);
  // bumps
  px(g,0,6,8,6,C.WHT);
  px(g,8,2,8,6,C.WHT);
  px(g,16,4,8,6,C.WHT);
  px(g,24,6,8,6,C.WHT);
  // shadow bottom
  g.fillStyle(0xDDEEFF);
  g.fillRect(4*S, 11*S, 24*S, S);
}

/* ---- Flag ---- */
function drawFlag(g) {
  px(g,0,0,10,6,C.FLAG);
  px(g,0,0,10,1,0xFF3355);
  px(g,0,5,10,1,0xC00020);
  // GS crest (simple star/lion placeholder)
  px(g,3,2,4,2,C.GS_Y);
}

// =============================================================
// CREATE ALL TEXTURES
// =============================================================
function createTextures(scene) {
  const make = (key, w, h, fn) => {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    fn(g);
    g.generateTexture(key, w * S, h * S);
    g.destroy();
  };

  // Player small (4 frames)
  [0,1,2,3].forEach(f => make(`p_s${f}`, 16, 16, g => drawOsimhenSmall(g, f)));

  // Player big (4 frames)
  [0,1,2,3].forEach(f => make(`p_b${f}`, 16, 24, g => drawOsimhenBig(g, f)));

  // Enemies
  ['bald','hair'].forEach(type => {
    [0,1].forEach(f => make(`e_${type}_${f}`, 16, 16, g => drawEnemy(g, type, f)));
    make(`e_${type}_dead`, 16, 8, g => drawEnemy(g, type, 2));
  });

  // Tiles
  make('ground', 16, 16, g => drawGround(g));
  make('brick',  16, 16, g => drawBrick(g));
  make('qblock', 16, 16, g => drawQuestion(g, false));
  make('qused',  16, 16, g => drawQuestion(g, true));

  // Power-up
  make('cup', 12, 14, g => drawTrophy(g));

  // Decor
  make('cloud', 32, 16, g => drawCloud(g));
  make('flag',  10, 6,  g => drawFlag(g));

  // Flag pole (thin rect)
  {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(C.POLE);
    g.fillRect(0, 0, 6, WH);
    g.generateTexture('pole', 6, WH);
    g.destroy();
  }
}

// =============================================================
// LEVEL DATA
// =============================================================
const LEVEL = {
  // Ground segments: [startTileX, endTileX]
  ground: [
    [0,  19], [22, 42], [44, 65], [67, 95],
    [97, 120],[122,140],[142,159],
  ],
  // Platforms: {x, y, w, type} — tile coords
  platforms: [
    {x:7,  y:9, w:3, type:'brick'},
    {x:14, y:8, w:1, type:'qblock'},
    {x:18, y:7, w:3, type:'brick'},
    {x:25, y:9, w:4, type:'brick'},
    {x:30, y:7, w:1, type:'qblock'},
    {x:36, y:9, w:3, type:'brick'},
    {x:40, y:7, w:2, type:'qblock'},
    {x:47, y:8, w:5, type:'brick'},
    {x:50, y:6, w:1, type:'qblock'},
    {x:55, y:9, w:3, type:'brick'},
    {x:60, y:7, w:4, type:'brick'},
    {x:63, y:5, w:1, type:'qblock'},
    {x:68, y:8, w:6, type:'brick'},
    {x:72, y:6, w:2, type:'qblock'},
    {x:78, y:9, w:3, type:'brick'},
    {x:85, y:7, w:5, type:'brick'},
    {x:88, y:5, w:1, type:'qblock'},
    {x:93, y:9, w:4, type:'brick'},
    {x:99, y:8, w:3, type:'brick'},
    {x:104,y:6, w:2, type:'qblock'},
    {x:110,y:9, w:4, type:'brick'},
    {x:115,y:7, w:3, type:'brick'},
    {x:120,y:5, w:1, type:'qblock'},
    {x:125,y:9, w:5, type:'brick'},
    {x:130,y:7, w:3, type:'brick'},
    {x:136,y:8, w:4, type:'brick'},
    {x:140,y:6, w:2, type:'qblock'},
    {x:145,y:9, w:3, type:'brick'},
  ],
  // Enemies: {x, y, type}
  enemies: [
    {x:9,  y:11, type:'bald'},
    {x:15, y:11, type:'hair'},
    {x:26, y:11, type:'bald'},
    {x:33, y:11, type:'hair'},
    {x:45, y:11, type:'bald'},
    {x:52, y:11, type:'hair'},
    {x:58, y:11, type:'bald'},
    {x:68, y:11, type:'hair'},
    {x:75, y:11, type:'bald'},
    {x:83, y:11, type:'hair'},
    {x:90, y:11, type:'bald'},
    {x:98, y:11, type:'hair'},
    {x:106,y:11, type:'bald'},
    {x:112,y:11, type:'hair'},
    {x:123,y:11, type:'bald'},
    {x:128,y:11, type:'hair'},
    {x:135,y:11, type:'bald'},
    {x:143,y:11, type:'hair'},
  ],
  // Question blocks (subset of platforms that are qblock) — cups spawn here
  cupBlocks: [14,30,40,50,63,72,88,104,120,140],  // x values
  goalX: 157, // flag pole x (tile)
};

// =============================================================
// BOOT SCENE
// =============================================================
class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
  create() { this.scene.start('Menu'); }
}

// =============================================================
// MENU SCENE
// =============================================================
class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }

  create() {
    this.cameras.main.setBackgroundColor(C.SKY);

    // Sky background
    this.add.rectangle(GW/2, GH/2, GW, GH, C.SKY);
    this.add.rectangle(GW/2, GH - T/2, GW, T, C.GRST);
    this.add.rectangle(GW/2, GH - T/2 + T, GW, T*2, C.GRSB);

    // Clouds
    const cg = this.add.graphics();
    [[80,80],[300,60],[550,90],[700,50]].forEach(([cx,cy]) => {
      cg.fillStyle(C.WHT); cg.fillEllipse(cx,cy,120,50);
      cg.fillStyle(C.WHT); cg.fillEllipse(cx-35,cy+10,70,40);
      cg.fillStyle(C.WHT); cg.fillEllipse(cx+40,cy+10,70,40);
    });

    this.add.text(GW/2, 140,
      'GALATASARAY RUSH', {
      fontFamily: 'monospace', fontSize: '38px',
      color: '#FFD700', stroke: '#000000', strokeThickness: 7,
    }).setOrigin(0.5);

    this.add.text(GW/2, 195,
      'Super GS Bros', {
      fontFamily: 'monospace', fontSize: '22px',
      color: '#FFFFFF', stroke: '#000000', strokeThickness: 4,
    }).setOrigin(0.5);

    // Badge
    const badge = this.add.text(GW/2, 250,
      '⚽  Fener\'i mağlup et!  ⚽', {
      fontFamily: 'monospace', fontSize: '16px',
      color: '#FFD700', stroke: '#000000', strokeThickness: 3,
    }).setOrigin(0.5);

    // Start button
    const btn = this.add.text(GW/2, 340,
      '  ▶  BAŞLA  ', {
      fontFamily: 'monospace', fontSize: '30px',
      color: '#FFFFFF', backgroundColor: '#E8002D',
      padding: { x: 24, y: 12 },
      stroke: '#000000', strokeThickness: 4,
    }).setOrigin(0.5).setInteractive({ cursor: 'pointer' });

    btn.on('pointerdown', () => {
      this.cameras.main.fade(300, 0, 0, 0);
      this.time.delayedCall(300, () => this.scene.start('Game'));
    });
    btn.on('pointerover',  () => btn.setStyle({ backgroundColor: '#FF2244' }));
    btn.on('pointerout',   () => btn.setStyle({ backgroundColor: '#E8002D' }));
    this.tweens.add({ targets: btn, alpha: 0.75, duration: 600, yoyo: true, repeat: -1 });

    this.add.text(GW/2, 430,
      'Klavye: ← → hareket   Z / ↑ zıpla', {
      fontFamily: 'monospace', fontSize: '14px',
      color: '#FFFFFF', stroke: '#000000', strokeThickness: 3,
    }).setOrigin(0.5);

    this.add.text(GW/2, 460,
      'Mobil: ekrandaki butonları kullan', {
      fontFamily: 'monospace', fontSize: '13px',
      color: '#CCCCCC', stroke: '#000000', strokeThickness: 2,
    }).setOrigin(0.5);

    this.add.text(GW/2, 520,
      'Şampiyonluk Kupası\'nı yakala → büyü!', {
      fontFamily: 'monospace', fontSize: '13px',
      color: '#FFD700', stroke: '#000000', strokeThickness: 2,
    }).setOrigin(0.5);
  }
}

// =============================================================
// GAME SCENE
// =============================================================
class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }

  init(data) {
    this.score   = data.score  ?? 0;
    this.lives   = data.lives  ?? 3;
    this.pSize   = 'small';    // 'small' | 'big'
    this.invincible   = false;
    this.dead         = false;
    this.levelDone    = false;
    this.timeLeft     = 400;
    this.tLeft = false; this.tRight = false; this.tJump = false;
    this._jumpPressed = false;
    this._jumpBuffer  = 0;
  }

  create() {
    createTextures(this);
    this._setupAnims();
    this._buildWorld();
    this._spawnPlayer();
    this._spawnEnemies();
    this._spawnPowerups();
    this._buildGoal();
    this._buildMobileControls();
    this._setupInput();
    this._setupCamera();
    this._buildHUD();
    this._setupPhysics();

    // Timer
    this.time.addEvent({
      delay: 1000, loop: true,
      callback: () => {
        if (this.dead || this.levelDone || this.timeLeft <= 0) return;
        this.timeLeft = Math.max(0, this.timeLeft - 1);
        this._updateHUD();
        if (this.timeLeft === 0) this._killPlayer();
      },
    });
  }

  // ----- Animations -----
  _setupAnims() {
    const a = this.anims;
    ['small','big'].forEach(sz => {
      const pre = sz === 'small' ? 'p_s' : 'p_b';
      a.create({ key:`${sz}_idle`, frames:[{key:`${pre}0`}], frameRate:1 });
      a.create({ key:`${sz}_run`,  frames:[{key:`${pre}1`},{key:`${pre}2`}], frameRate:8, repeat:-1 });
      a.create({ key:`${sz}_jump`, frames:[{key:`${pre}3`}], frameRate:1 });
    });
    ['bald','hair'].forEach(t => {
      a.create({ key:`${t}_walk`, frames:[{key:`e_${t}_0`},{key:`e_${t}_1`}], frameRate:5, repeat:-1 });
      a.create({ key:`${t}_dead`, frames:[{key:`e_${t}_dead`}], frameRate:1 });
    });
  }

  // ----- World build -----
  _buildWorld() {
    this.cameras.main.setBackgroundColor(C.SKY);

    // Clouds (static decor)
    const CLOUD_POS = [100,350,600,900,1150,1500,1850,2200,2600,3000,3400,3800,4300,4800,5400,6000,6600];
    CLOUD_POS.forEach(cx => {
      const cy = Phaser.Math.Between(40, 160);
      this.add.image(cx, cy, 'cloud').setScrollFactor(0.4).setAlpha(0.9);
    });

    // Static groups
    this.platforms = this.physics.add.staticGroup();
    this.qBlocks   = this.physics.add.staticGroup();

    // Ground
    LEVEL.ground.forEach(([sx, ex]) => {
      for (let tx = sx; tx <= ex; tx++) {
        for (let row = 11; row < 13; row++) {
          const tile = this.platforms.create(tx * T + T/2, row * T + T/2, 'ground');
          tile.refreshBody();
        }
      }
    });

    // Platforms
    LEVEL.platforms.forEach(({ x, y, w, type }) => {
      for (let i = 0; i < w; i++) {
        const tx = x + i;
        const isQ = type === 'qblock';
        const key = isQ ? 'qblock' : 'brick';
        const target = isQ ? this.qBlocks : this.platforms;
        const tile = target.create(tx * T + T/2, y * T + T/2, key);
        tile.refreshBody();
        if (isQ) {
          tile.used = false;
          tile.containsCup = LEVEL.cupBlocks.includes(tx);
        }
      }
    });
  }

  // ----- Player spawn -----
  _spawnPlayer() {
    const startX = 2 * T + T/2;
    const startY = 10 * T;
    this.player = this.physics.add.sprite(startX, startY, 'p_s0');
    this.player.setCollideWorldBounds(false);
    this.player.body.setGravityY(GRAVITY);
    this._setPlayerBody();
    this.player.play('small_idle');
  }

  _setPlayerBody() {
    const big = this.pSize === 'big';
    const w = 28, hSm = 40, hBig = 62;
    const h = big ? hBig : hSm;
    this.player.body.setSize(w, h);
    this.player.body.setOffset(10, big ? 10 : 8);
  }

  // ----- Enemies -----
  _spawnEnemies() {
    this.enemies = this.physics.add.group();
    LEVEL.enemies.forEach(({ x, y, type }) => {
      const ex = x * T + T/2;
      const ey = y * T;
      const e = this.enemies.create(ex, ey, `e_${type}_0`);
      e.enemyType = type;
      e.alive = true;
      e.body.setGravityY(GRAVITY);
      e.body.setSize(28, 40);
      e.body.setOffset(10, 8);
      e.body.setVelocityX(-60);
      e.body.allowGravity = true;
      e.play(`${type}_walk`);
    });
  }

  // ----- Power-ups -----
  _spawnPowerups() {
    this.cups = this.physics.add.group();
  }

  _spawnCup(x, y) {
    const cup = this.cups.create(x, y, 'cup');
    cup.body.setGravityY(GRAVITY);
    cup.body.setVelocityX(80);
    cup.body.setSize(30, 36);
    cup.body.setOffset(3, 6);
    this.tweens.add({ targets: cup, y: y - T*1.5, duration: 400, ease: 'Quad.easeOut',
      onComplete: () => { if (cup.active) cup.body.setVelocityX(80); }
    });
  }

  // ----- Goal -----
  _buildGoal() {
    const px = LEVEL.goalX * T;
    // Pole
    this.add.image(px, WH - T, 'pole').setOrigin(0.5, 1);
    // Flag
    this.goalFlag = this.add.image(px, 30, 'flag').setOrigin(0, 0);
    // Goal zone (sensor)
    this.goalZone = this.physics.add.staticImage(px, WH/2, null);
    this.goalZone.setVisible(false);
    this.goalZone.body.setSize(T, WH);
    this.goalZone.body.reset(px, WH/2);

    // Castle-like end block
    const cg = this.add.graphics();
    cg.fillStyle(0x888888);
    for (let row = 7; row < 12; row++) {
      for (let col = 0; col < 4; col++) {
        const bx = (LEVEL.goalX + 2 + col) * T;
        const by = row * T;
        cg.fillRect(bx, by, T-1, T-1);
        cg.fillStyle(0x666666);
        cg.fillRect(bx, by, T-1, 4);
        cg.fillStyle(0x888888);
      }
    }
  }

  // ----- Mobile controls -----
  _buildMobileControls() {
    // Fixed to camera (not world)
    const btnCfg = { fontSize: '32px', color: '#FFF',
      backgroundColor: '#00000066', padding: { x: 18, y: 14 },
      stroke: '#000', strokeThickness: 2 };

    const BY = GH - 70;
    this.btnLeft  = this.add.text(60,  BY, '◀', btnCfg).setOrigin(0.5).setScrollFactor(0).setDepth(100).setInteractive();
    this.btnRight = this.add.text(160, BY, '▶', btnCfg).setOrigin(0.5).setScrollFactor(0).setDepth(100).setInteractive();
    this.btnJump  = this.add.text(GW - 70, BY, '🅰', btnCfg).setOrigin(0.5).setScrollFactor(0).setDepth(100).setInteractive();

    const press   = (flag) => (this[flag] = true);
    const release = (flag) => (this[flag] = false);
    this.btnLeft.on('pointerdown',  () => press('tLeft'))
                .on('pointerup',    () => release('tLeft'))
                .on('pointerout',   () => release('tLeft'));
    this.btnRight.on('pointerdown', () => press('tRight'))
                 .on('pointerup',   () => release('tRight'))
                 .on('pointerout',  () => release('tRight'));
    this.btnJump.on('pointerdown',  () => { press('tJump'); this._tryJump(); })
                .on('pointerup',    () => release('tJump'))
                .on('pointerout',   () => release('tJump'));

    this.input.addPointer(3);
  }

  // ----- Input -----
  _setupInput() {
    this.keys = this.input.keyboard.addKeys({
      left:  Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      up:    Phaser.Input.Keyboard.KeyCodes.UP,
      z:     Phaser.Input.Keyboard.KeyCodes.Z,
    });
    this.input.keyboard.on('keydown-UP', () => this._tryJump());
    this.input.keyboard.on('keydown-Z',  () => this._tryJump());
  }

  _tryJump() {
    if (this.dead || this.levelDone) return;
    if (this.player.body.blocked.down) {
      this.player.body.setVelocityY(JUMP_VEL);
      this._jumpBuffer = 0;
    } else {
      this._jumpBuffer = 8; // coyote-like buffer
    }
  }

  // ----- Camera -----
  _setupCamera() {
    this.cameras.main.setBounds(0, 0, WW, WH);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.physics.world.setBounds(0, 0, WW, WH + 300); // extra below for death
  }

  // ----- HUD -----
  _buildHUD() {
    const style = { fontFamily: 'monospace', fontSize: '18px',
      color: '#FFFFFF', stroke: '#000000', strokeThickness: 3 };
    this.txtScore = this.add.text(20,  12, 'SKOR: 0',       style).setScrollFactor(0).setDepth(200);
    this.txtLives = this.add.text(20,  36, '❤  3',          style).setScrollFactor(0).setDepth(200);
    this.txtTime  = this.add.text(GW - 140, 12, 'SÜRE: 400', style).setScrollFactor(0).setDepth(200);
    this.txtSize  = this.add.text(GW/2, 12, '',              style).setOrigin(0.5).setScrollFactor(0).setDepth(200);
  }

  _updateHUD() {
    this.txtScore.setText(`SKOR: ${this.score}`);
    this.txtLives.setText(`❤  ${this.lives}`);
    this.txtTime.setText(`SÜRE: ${this.timeLeft}`);
    this.txtSize.setText(this.pSize === 'big' ? '⭐ BÜYÜK' : '');
  }

  // ----- Physics collisions -----
  _setupPhysics() {
    // Player ↔ ground & platforms
    this.physics.add.collider(this.player, this.platforms);

    // Player ↔ question blocks
    this.physics.add.collider(this.player, this.qBlocks, (player, block) => {
      if (player.body.velocity.y < 0 && player.body.touching.up && block.body.touching.down) {
        this._hitQBlock(block);
      }
    });

    // Enemies ↔ ground
    this.physics.add.collider(this.enemies, this.platforms);
    this.physics.add.collider(this.enemies, this.qBlocks);

    // Player ↔ enemies
    this.physics.add.overlap(this.player, this.enemies, this._playerEnemyCollide, null, this);

    // Cups ↔ ground
    this.physics.add.collider(this.cups, this.platforms, (cup) => {
      cup.body.setVelocityX(80); // keep rolling
    });
    this.physics.add.collider(this.cups, this.qBlocks);

    // Player ↔ cups
    this.physics.add.overlap(this.player, this.cups, this._playerCupCollide, null, this);

    // Player ↔ goal
    this.physics.add.overlap(this.player, this.goalZone, this._reachGoal, null, this);
  }

  // ----- Collision handlers -----
  _hitQBlock(block) {
    if (block.used) return;
    block.used = true;
    block.setTexture('qused');
    block.refreshBody();

    // Bump tween
    this.tweens.add({
      targets: block, y: block.y - 8, duration: 80, yoyo: true, ease: 'Quad.easeOut',
    });

    this.score += 100;
    this._updateHUD();
    this._floatText(block.x, block.y - 20, '+100', '#FFD700');

    if (block.containsCup) {
      this._spawnCup(block.x, block.y - T);
    }
  }

  _playerEnemyCollide(player, enemy) {
    if (!enemy.alive || this.invincible || this.dead) return;

    const stomping = player.body.velocity.y > 0 &&
                     player.body.bottom < enemy.body.top + 20;

    if (stomping) {
      // Stomp!
      enemy.alive = false;
      enemy.body.setVelocity(0, 0);
      enemy.body.allowGravity = false;
      enemy.play(`${enemy.enemyType}_dead`);
      enemy.setFlipY(false);

      player.body.setVelocityY(JUMP_VEL * 0.6);
      this.score += 200;
      this._updateHUD();
      this._floatText(enemy.x, enemy.y - 20, '+200', '#FF4444');

      this.time.delayedCall(500, () => { if (enemy.active) enemy.destroy(); });
    } else {
      // Player takes damage
      this._hurtPlayer();
    }
  }

  _playerCupCollide(player, cup) {
    cup.destroy();
    this.score += 1000;
    this._updateHUD();
    this._floatText(player.x, player.y - 40, '+1000 KUP!', '#FFD700');

    if (this.pSize === 'small') {
      this.pSize = 'big';
      this._setPlayerBody();
      this.player.play('big_idle');
    }
  }

  _reachGoal() {
    if (this.levelDone) return;
    this.levelDone = true;
    this.player.body.setVelocity(0, 0);
    this.player.body.allowGravity = false;
    this.score += this.timeLeft * 10;
    this._updateHUD();

    // Flag slides down
    this.tweens.add({ targets: this.goalFlag, y: WH - T * 2, duration: 800, ease: 'Linear' });

    this.cameras.main.shake(200, 0.005);

    this.time.delayedCall(1800, () => {
      this.scene.start('Win', { score: this.score });
    });
  }

  _hurtPlayer() {
    if (this.invincible) return;
    if (this.pSize === 'big') {
      this.pSize = 'small';
      this._setPlayerBody();
      this.player.play('small_idle');
      this._startInvincibility();
    } else {
      this._killPlayer();
    }
  }

  _killPlayer() {
    if (this.dead) return;
    this.dead = true;
    this.player.body.setVelocity(0, -400);
    this.player.body.allowGravity = false;
    this.player.setTint(0xFF4444);

    this.time.delayedCall(1500, () => {
      this.lives--;
      if (this.lives <= 0) {
        this.scene.start('GameOver', { score: this.score });
      } else {
        this.scene.restart({ score: this.score, lives: this.lives });
      }
    });
  }

  _startInvincibility() {
    this.invincible = true;
    let blink = 0;
    const t = this.time.addEvent({
      delay: 100, repeat: 20,
      callback: () => {
        blink++;
        this.player.setAlpha(blink % 2 === 0 ? 1 : 0.3);
      },
    });
    this.time.delayedCall(2200, () => {
      this.invincible = false;
      this.player.setAlpha(1);
    });
  }

  _floatText(x, y, msg, color) {
    const t = this.add.text(x, y, msg, {
      fontFamily: 'monospace', fontSize: '18px',
      color, stroke: '#000', strokeThickness: 3
    }).setOrigin(0.5).setDepth(300);
    this.tweens.add({
      targets: t, y: y - 50, alpha: 0, duration: 900,
      onComplete: () => t.destroy(),
    });
  }

  // ----- Update loop -----
  update(time, delta) {
    if (this.dead || this.levelDone) return;
    this._updatePlayer();
    this._updateEnemies();

    // Death by falling
    if (this.player.y > WH + 100) {
      this._killPlayer();
    }
  }

  _updatePlayer() {
    const body = this.player.body;
    const onGround = body.blocked.down;
    const goLeft  = this.keys.left.isDown  || this.tLeft;
    const goRight = this.keys.right.isDown || this.tRight;

    // Coyote jump buffer
    if (this._jumpBuffer > 0 && onGround) {
      body.setVelocityY(JUMP_VEL);
      this._jumpBuffer = 0;
    } else {
      this._jumpBuffer = Math.max(0, this._jumpBuffer - 1);
    }

    // Horizontal movement
    if (goLeft && !goRight) {
      body.setVelocityX(-WALK_SPD);
      this.player.setFlipX(true);
    } else if (goRight && !goLeft) {
      body.setVelocityX(WALK_SPD);
      this.player.setFlipX(false);
    } else {
      body.setVelocityX(0);
    }

    // Clamp to world left edge
    if (this.player.x < T/2) this.player.x = T/2;

    // Animation
    const sz = this.pSize;
    if (!onGround) {
      this.player.play(`${sz}_jump`, true);
    } else if (Math.abs(body.velocity.x) > 10) {
      this.player.play(`${sz}_run`, true);
    } else {
      this.player.play(`${sz}_idle`, true);
    }
  }

  _updateEnemies() {
    this.enemies.getChildren().forEach(e => {
      if (!e.alive) return;
      if (e.body.blocked.right) e.body.setVelocityX(-60);
      if (e.body.blocked.left)  e.body.setVelocityX(60);
      if (e.body.velocity.x === 0) e.body.setVelocityX(-60);

      e.setFlipX(e.body.velocity.x > 0);
    });
  }
}

// =============================================================
// WIN SCENE
// =============================================================
class WinScene extends Phaser.Scene {
  constructor() { super('Win'); }

  init(data) { this.score = data.score ?? 0; }

  create() {
    this.cameras.main.setBackgroundColor(C.SKY);
    const cg = this.add.graphics();
    cg.fillStyle(C.GRST); cg.fillRect(0, GH - T, GW, T);
    cg.fillStyle(C.GRSB); cg.fillRect(0, GH - T + 12, GW, T);

    this.add.text(GW/2, 120, '🏆 KAZANDIN! 🏆', {
      fontFamily: 'monospace', fontSize: '36px',
      color: '#FFD700', stroke: '#000', strokeThickness: 7,
    }).setOrigin(0.5);

    this.add.text(GW/2, 200, 'Galatasaray Şampiyon!', {
      fontFamily: 'monospace', fontSize: '24px',
      color: '#E8002D', stroke: '#000', strokeThickness: 5,
    }).setOrigin(0.5);

    this.add.text(GW/2, 280, `SKOR: ${this.score}`, {
      fontFamily: 'monospace', fontSize: '28px',
      color: '#FFF', stroke: '#000', strokeThickness: 4,
    }).setOrigin(0.5);

    const btn = this.add.text(GW/2, 380, '  Tekrar Oyna  ', {
      fontFamily: 'monospace', fontSize: '26px',
      color: '#FFF', backgroundColor: '#E8002D',
      padding: { x: 20, y: 12 }, stroke: '#000', strokeThickness: 4,
    }).setOrigin(0.5).setInteractive({ cursor: 'pointer' });
    btn.on('pointerdown', () => this.scene.start('Game'));
    btn.on('pointerover',  () => btn.setStyle({ backgroundColor: '#FF2244' }));
    btn.on('pointerout',   () => btn.setStyle({ backgroundColor: '#E8002D' }));
  }
}

// =============================================================
// GAME OVER SCENE
// =============================================================
class GameOverScene extends Phaser.Scene {
  constructor() { super('GameOver'); }

  init(data) { this.score = data.score ?? 0; }

  create() {
    this.cameras.main.setBackgroundColor('#110000');

    this.add.text(GW/2, 150, 'GAME OVER', {
      fontFamily: 'monospace', fontSize: '52px',
      color: '#FF0000', stroke: '#000', strokeThickness: 8,
    }).setOrigin(0.5);

    this.add.text(GW/2, 250, `SKOR: ${this.score}`, {
      fontFamily: 'monospace', fontSize: '26px',
      color: '#FFD700', stroke: '#000', strokeThickness: 4,
    }).setOrigin(0.5);

    const again = this.add.text(GW/2, 360, '  Tekrar Dene  ', {
      fontFamily: 'monospace', fontSize: '24px',
      color: '#FFF', backgroundColor: '#E8002D',
      padding: { x: 20, y: 12 }, stroke: '#000', strokeThickness: 4,
    }).setOrigin(0.5).setInteractive({ cursor: 'pointer' });
    again.on('pointerdown', () => this.scene.start('Game'));

    const menu = this.add.text(GW/2, 440, '  Ana Menü  ', {
      fontFamily: 'monospace', fontSize: '20px',
      color: '#FFF', backgroundColor: '#333333',
      padding: { x: 20, y: 10 }, stroke: '#000', strokeThickness: 3,
    }).setOrigin(0.5).setInteractive({ cursor: 'pointer' });
    menu.on('pointerdown', () => this.scene.start('Menu'));

    [again, menu].forEach(b => {
      b.on('pointerover', () => b.setAlpha(0.8));
      b.on('pointerout',  () => b.setAlpha(1));
    });
  }
}

// =============================================================
// PHASER CONFIG
// =============================================================
const config = {
  type: Phaser.AUTO,
  width:  GW,
  height: GH,
  backgroundColor: '#5C94FC',
  parent: 'game-container',
  physics: {
    default: 'arcade',
    arcade: { gravity: { y: 0 }, debug: false },
  },
  scale: {
    mode:            Phaser.Scale.FIT,
    autoCenter:      Phaser.Scale.CENTER_BOTH,
    width:  GW,
    height: GH,
  },
  scene: [BootScene, MenuScene, GameScene, WinScene, GameOverScene],
};

// eslint-disable-next-line no-unused-vars
const game = new Phaser.Game(config);

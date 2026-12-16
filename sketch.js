
let phoneKeys = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["*", "0", "#"]
];

let letters = {
  "1": "", "2": "ABC", "3": "DEF",
  "4": "GHI", "5": "JKL", "6": "MNO",
  "7": "PQRS", "8": "TUV", "9": "WXYZ",
  "*": "", "0": "+", "#": ""
};

// DTMF telephone frequencies
let tones = {
  "1": [697, 1209], "2": [697, 1336], "3": [697, 1477],
  "4": [770, 1209], "5": [770, 1336], "6": [770, 1477],
  "7": [852, 1209], "8": [852, 1336], "9": [852, 1477],
  "*": [941, 1209], "0": [941, 1336], "#": [941, 1477]
};

let osc1, osc2;
let activeKey = null;
let dialedNumber = "";
let calling = false;

let memeGif;
let memeGifs = [
  "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
  "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
  "https://media.giphy.com/media/5Zesu5D8ur5h5/giphy.gif",
  "https://media.giphy.com/media/l0HlHJGHe3yAMhdQY/giphy.gif",
  "https://media.giphy.com/media/sIIhZliB2McAo/giphy.gif",
  "https://media.giphy.com/media/a0h7sAqON67nO/giphy.gif"
];

let lastMeme = -1;
let phoneCanvas;

let keyW = 55;
let keyH = 43;
let keyGap = 12;

let heldKeys = new Set();

function setup() {
  phoneCanvas = createCanvas(600, 800);
  pixelDensity(1);

  textFont("monospace");

  // Telephone sound oscillators
  osc1 = new p5.Oscillator("sine");
  osc2 = new p5.Oscillator("sine");

  osc1.start();
  osc2.start();

  osc1.amp(0);
  osc2.amp(0);

  // Random meme GIF
  memeGif = createImg(
    memeGifs[0],
    "Random 2010s meme GIF"
  );

  memeGif.size(210, 116);
  memeGif.style("object-fit", "contain");
  memeGif.style("image-rendering", "pixelated");
  memeGif.style("z-index", "2");
  memeGif.hide();
}

function draw() {
  background("#d9d5cb");

  // Position GIF relative to the actual canvas
  let canvasPosition = phoneCanvas.position();

  memeGif.position(
    canvasPosition.x + 195,
    canvasPosition.y + 132
  );

  drawPhone();
  drawScreen();
  drawKeypad();
}

// --------------------------------
// PHONE BODY
// --------------------------------

function drawPhone() {
  rectMode(CENTER);

  // Phone shadow
  noStroke();
  fill("#aaa69c");
  rect(307, 553, 370, 700, 27);

  // Lower half
  fill("#777d7e");
  rect(300, 545, 356, 390, 26);

  fill("#aeb2b0");
  rect(300, 541, 350, 382, 24);

  fill("#d8d9d5");
  rect(300, 539, 338, 365, 20);

  // Lower side bevels
  fill("#858b89");
  rect(137, 540, 8, 350, 4);
  rect(463, 540, 8, 350, 4);

  // Metallic highlights
  fill("#f0f0e9");
  rect(150, 390, 7, 65, 3);
  rect(450, 600, 6, 40, 3);

  // Upper half
  fill("#777d7e");
  rect(300, 190, 356, 290, 26);

  fill("#aeb2b0");
  rect(300, 190, 350, 285, 23);

  fill("#d9dad6");
  rect(300, 190, 338, 272, 19);

  // Upper side bevels
  fill("#858b89");
  rect(137, 190, 8, 245, 4);
  rect(463, 190, 8, 245, 4);

  // Pixel-style highlights
  fill("#f5f5ed");
  rect(153, 70, 8, 35);
  rect(161, 70, 8, 15);
  rect(448, 280, 6, 30);

  // Antenna
  fill("#626967");
  rect(430, 57, 10, 35, 3);

  fill("#c4c8c4");
  rect(430, 54, 7, 30, 2);

  // Speaker grille
  fill("#606664");
  rect(300, 90, 90, 15, 6);

  fill("#303635");

  for (let i = 0; i < 12; i++) {
    rect(263 + i * 6.7, 90, 2, 7, 1);
  }

  // Camera
  fill("#333a39");
  circle(400, 90, 13);

  fill("#8caaa5");
  circle(400, 90, 6);

  // Screen bezel
  fill("#343a39");
  rect(300, 195, 256, 174, 8);

  fill("#171c1b");
  rect(300, 195, 246, 164, 5);

  // Hinge
  fill("#555c5a");
  rect(300, 344, 310, 22, 5);

  fill("#a4aaa6");
  rect(300, 344, 285, 7, 3);

  fill("#454b49");
  rect(160, 344, 9, 13, 2);
  rect(440, 344, 9, 13, 2);

  // Brand
  fill("#686e69");
  textSize(10);
  textStyle(BOLD);
  textAlign(CENTER);
  text("MOTOROLA", 300, 325);

  textStyle(NORMAL);

  // Microphone
  fill("#747a76");
  rect(300, 730, 65, 7, 3);

  fill("#414744");

  for (let i = 0; i < 9; i++) {
    rect(276 + i * 6, 730, 2, 4);
  }

  // Side buttons
  fill("#7d8481");
  rect(127, 250, 8, 38, 3);
  rect(473, 240, 8, 30, 3);

  drawNavigation();
}

// --------------------------------
// NAVIGATION BUTTON
// --------------------------------

function drawNavigation() {
  fill("#777e7a");
  stroke("#616763");
  strokeWeight(2);
  circle(300, 400, 65);

  fill("#d4d6d0");
  noStroke();
  circle(300, 400, 56);

  fill("#a5aaa4");
  circle(300, 400, 36);

  fill("#525b56");
  circle(300, 400, 19);

  fill("#454d49");
  textSize(10);
  textAlign(CENTER);

  text("▲", 300, 381);
  text("▼", 300, 426);
  text("◀", 279, 404);
  text("▶", 321, 404);
}

// --------------------------------
// SCREEN
// --------------------------------

function drawScreen() {
  if (calling) {
    // GIF is positioned over the screen
    memeGif.show();

    fill("#ffffff");
    noStroke();
    textAlign(CENTER);
    textSize(8);
    text("CONNECTED", 300, 267);

  } else {
    memeGif.hide();

    // Green LCD display
    fill("#9daf96");
    noStroke();
    rect(300, 195, 234, 152, 3);

    // Pixel lines
    stroke("#899b83");
    strokeWeight(1);

    for (let y = 125; y < 270; y += 5) {
      line(186, y, 414, y);
    }

    noStroke();

    fill("#405644");
    textAlign(CENTER);

    textSize(9);
    text("MOTOROLA  |  12:00", 300, 140);

    textSize(20);
    textStyle(BOLD);

    text(
      dialedNumber.length > 0
        ? formatNumber(dialedNumber)
        : "READY",
      300,
      205
    );

    textStyle(NORMAL);

    textSize(8);

    if (dialedNumber.length === 0) {
      text("ENTER PHONE NUMBER", 300, 245);
    } else {
      text(
        dialedNumber.length + " / 10 DIGITS",
        300,
        245
      );
    }

    // Battery icon
    noFill();
    stroke("#405644");
    rect(397, 137, 15, 7);

    noStroke();
    fill("#405644");
    rect(397, 137, 9, 4);
  }
}

// --------------------------------
// PHONE NUMBER FORMATTING
// --------------------------------

function formatNumber(number) {
  if (number.length <= 3) {
    return number;
  }

  if (number.length <= 6) {
    return number.slice(0, 3) + "-" +
           number.slice(3);
  }

  return number.slice(0, 3) + "-" +
         number.slice(3, 6) + "-" +
         number.slice(6);
}

// --------------------------------
// KEYPAD
// --------------------------------

function drawKeypad() {
  let startX = 205;
  let startY = 450;

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {

      let label = phoneKeys[r][c];

      let x = startX + c * (keyW + keyGap);
      let y = startY + r * (keyH + keyGap);

      drawKey(x, y, label, activeKey === label);
    }
  }

  // Call button
  drawControlButton(255, 690, "#52876b", "CALL");

  // End button
  drawControlButton(345, 690, "#ad5950", "END");
}

function drawKey(x, y, label, active) {
  rectMode(CORNER);

  // Shadow
  noStroke();
  fill("#777d79");
  rect(x + 3, y + 4, keyW, keyH, 5);

  // Bevel
  fill("#929995");
  rect(x, y, keyW, keyH, 5);

  // Button surface
  fill(active ? "#a8bca7" : "#e5e6e0");
  rect(x + 2, y + 1, keyW - 4, keyH - 5, 4);

  // Highlight
  fill("#f9f9f2");
  rect(x + 6, y + 3, keyW - 12, 3, 1);

  // Number
  fill("#343b37");
  textAlign(CENTER);
  textSize(18);
  textStyle(BOLD);

  text(label, x + keyW / 2, y + 23);

  // Letters
  fill("#727a73");
  textSize(7);
  textStyle(NORMAL);

  text(
    letters[label],
    x + keyW / 2,
    y + 35
  );
}

function drawControlButton(x, y, color, label) {
  rectMode(CENTER);

  noStroke();
  fill("#737a75");
  rect(x, y + 3, 60, 27, 5);

  fill(color);
  rect(x, y, 60, 25, 5);

  fill("#f7f6ee");
  textAlign(CENTER);
  textSize(9);
  textStyle(BOLD);

  text(label, x, y + 3);

  textStyle(NORMAL);
}

// --------------------------------
// SOUND
// --------------------------------

function playKey(label) {
  if (!tones[label] || calling) return;

  // Maximum 10 numerical digits
  if (
    label >= "0" &&
    label <= "9" &&
    dialedNumber.length >= 10
  ) {
    console.log("Maximum number length reached.");
    return;
  }

  userStartAudio();

  stopTone();

  activeKey = label;

  let f = tones[label];

  osc1.freq(f[0]);
  osc2.freq(f[1]);

  osc1.amp(0.12, 0.02);
  osc2.amp(0.12, 0.02);

  if (label >= "0" && label <= "9") {
    dialedNumber += label;
  }

  console.log(
    "Key played:", label,
    "| Frequencies:", f[0], "+", f[1], "Hz"
  );
}

function stopTone() {
  osc1.amp(0, 0.05);
  osc2.amp(0, 0.05);

  activeKey = null;
}

// --------------------------------
// RANDOM MEME CALL
// --------------------------------

function makeCall() {
  if (dialedNumber.length !== 10) {
    console.log("Enter a complete 10-digit number first!");
    return;
  }

  userStartAudio();
  stopTone();

  // Select a random meme
  let newMeme;

  do {
    newMeme = floor(random(memeGifs.length));
  } while (
    newMeme === lastMeme &&
    memeGifs.length > 1
  );

  lastMeme = newMeme;

  // Load selected meme
  memeGif.attribute("src", memeGifs[newMeme]);

  calling = true;

  console.log("Calling:", formatNumber(dialedNumber));
  console.log("Random meme activated:", memeGifs[newMeme]);
}

// --------------------------------
// END CALL
// --------------------------------

function endCall() {
  calling = false;

  // Automatically clear number
  dialedNumber = "";

  stopTone();

  console.log("Call ended. Number cleared.");
}

// --------------------------------
// MOUSE INTERACTION
// --------------------------------

function mousePressed() {
  let startX = 205;
  let startY = 450;

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {

      let x = startX + c * (keyW + keyGap);
      let y = startY + r * (keyH + keyGap);

      if (
        mouseX >= x && mouseX <= x + keyW &&
        mouseY >= y && mouseY <= y + keyH
      ) {
        let label = phoneKeys[r][c];

        if (!heldKeys.has(label)) {
          heldKeys.add(label);
          playKey(label);
        }

        return false;
      }
    }
  }

  // Call
  if (
    mouseX >= 225 && mouseX <= 285 &&
    mouseY >= 677 && mouseY <= 703
  ) {
    makeCall();
  }

  // End
  if (
    mouseX >= 315 && mouseX <= 375 &&
    mouseY >= 677 && mouseY <= 703
  ) {
    endCall();
  }
}

function mouseReleased() {
  heldKeys.clear();
  stopTone();
}

// --------------------------------
// PHYSICAL KEYBOARD
// --------------------------------

function keyPressed() {
  let label = key;

  if (label >= "0" && label <= "9") {
    if (!heldKeys.has(label)) {
      heldKeys.add(label);
      playKey(label);
    }
  }

  if (
    (label === "*" || label === "#") &&
    !heldKeys.has(label)
  ) {
    heldKeys.add(label);
    playKey(label);
  }

  if (
    keyCode === ENTER ||
    keyCode === RETURN
  ) {
    makeCall();
  }

  if (keyCode === ESCAPE) {
    endCall();
  }

  return false;
}

function keyReleased() {
  heldKeys.delete(key);

  if (heldKeys.size === 0) {
    stopTone();
  }

  return false;
}

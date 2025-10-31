# games
supporting architecture for building games + some examples

### Some History
I started programming in elementry school with code.org's sprite lab. Since then, I've learned how to do a lot more than how to move sprites, and I wanted to bring those old games into my portfolio in a way that displays some of those newly acquired skills.

## Sprite Logic
spriteLogic.js is one of two scripts for a bare bones game engine based on the code.org sprite lab. Focus on sprites.

### supports sprite coordinates and velocities:

x-axis coordinate
* sprite.x

x velocity per frame
* sprite.dx

y-axis coordinate
* sprite.y

y velocity per frame
* sprite.dy

### supports sprite animation and scaling:

function to set Animation
* sprite.setAnimation(src, width, height, frames)
  - src = image path
  - width = per frame width
  - height = per frame height
  - frames = # of frames

Object for animation attributes
* sprite.animationLogic
  - speed
  - frame
  - animation driving logic

 ## Key Logic
 keyLogic.js is the second script in the game engine. Focus on key pressing

 ### key down functions

 function to test if key is pressed
 * keyDown()

function to test if key was just pressed
* keyWentDown()

## Page Manager
PageMan.js handles game changing on the site

Changes the Game Excerpt

Changes the game script

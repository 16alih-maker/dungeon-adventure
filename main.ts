controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.y += -10
    scene.cameraFollowSprite(mySprite)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.x += -10
    scene.cameraFollowSprite(mySprite)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.x += 10
    scene.cameraFollowSprite(mySprite)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.y += 10
    scene.cameraFollowSprite(mySprite)
})
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`level1`)
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . 8 8 8 8 . . . . . . . 
    . . . . . 8 . . 8 . . . . . . . 
    . . . . . 8 . . 8 . . . . . . . 
    . . . . . 8 8 8 8 . . . . . . . 
    . . . . . . 8 8 . . . . . . . . 
    . . . . 8 8 8 8 8 8 . . . . . . 
    . . . . . . 8 8 . . . . . . . . 
    . . . . . . 8 8 . . . . . . . . 
    . . . . . . 8 8 . . . . . . . . 
    . . . . . . 8 8 . . . . . . . . 
    . . . . . 8 . . 8 . . . . . . . 
    . . . . 8 . . . . 8 . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
mySprite.setPosition(24, 71)

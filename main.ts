controller.right.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.startBrake(プレイヤー, 100)
})
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.dampJump(プレイヤー, 0.5)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.accelerate(プレイヤー, 1, 60)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.jump(プレイヤー, 210)
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.startBrake(プレイヤー, 100)
})
function プレイヤー初期化 () {
    プレイヤー = sprites.create(img`
        . . . . . . f f f f f f . . . . 
        . . . . f f e e e e f 2 f . . . 
        . . . f f e e e e f 2 2 2 f . . 
        . . . f e e e f f e e e e f . . 
        . . . f f f f e e 2 2 2 2 e f . 
        . . . f e 2 2 2 f f f f e 2 f . 
        . . f f f f f f f e e e f f f . 
        . . f f e 4 4 e b f 4 4 e e f . 
        . . f e e 4 d 4 1 f d d e f . . 
        . . . f e e e 4 d d d d f . . . 
        . . . . f f e e 4 4 4 e f . . . 
        . . . . . 4 d d e 2 2 2 f . . . 
        . . . . . e d d e 2 2 2 f . . . 
        . . . . . f e e f 4 5 5 f . . . 
        . . . . . . f f f f f f . . . . 
        . . . . . . . f f f . . . . . . 
        `, SpriteKind.Player)
    プレイヤー.ay = 420
    scene.cameraFollowSprite(プレイヤー)
    for (let 行 = 0; 行 <= 7; 行++) {
        if (tiles.tileAtLocationEquals(tiles.getTileLocation(0, 行), sprites.builtin.brick)) {
            tiles.placeOnTile(プレイヤー, tiles.getTileLocation(0, 行 - 1))
        }
    }
}
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.accelerate(プレイヤー, -1, 60)
})
function タイルマップ初期化 () {
    tiles.setCurrentTilemap(tilemap`レベル1`)
    tiles.setTileAt(tiles.getTileLocation(0, 7), assets.tile`transparency16`)
    列 = 0
    while (列 < 50) {
        行2 = randint(4, 7)
        for (let index = 0; index < randint(2, 4); index++) {
            タイル座標 = tiles.getTileLocation(列, 行2)
            tiles.setTileAt(タイル座標, sprites.builtin.brick)
            tiles.setWallAt(タイル座標, true)
            列 += 1
        }
    }
}
let タイル座標: tiles.Location = null
let 行2 = 0
let 列 = 0
let プレイヤー: Sprite = null
タイルマップ初期化()
プレイヤー初期化()
game.onUpdate(function () {
    if (プレイヤー.tilemapLocation().row >= 7) {
        game.gameOver(false)
    }
    if (controller.left.isPressed()) {
        sideScroller.accelerate(プレイヤー, -1, 20)
    } else if (controller.right.isPressed()) {
        sideScroller.accelerate(プレイヤー, 1, 20)
    }
    sideScroller.stepBrake(プレイヤー)
})

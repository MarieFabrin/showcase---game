import Phaser from 'phaser'
var config = {
    type: Phaser.AUTO,
    width: 20 * 16,
    height: 16 * 16,
    zoom: 4,
    backgroundColor: '#fff',
    render: { pixelArt: true },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);
var cursors;
var player;
var keys;
var moving;

function preload() {
    this.load.image('greenhouse', 'assets/greenhouseBackground.png');
    this.load.spritesheet('player1', 'assets/animationTest.png', { frameWidth: 32, frameHeight: 48 });
    this.load.image('shop', 'assets/shop.png');
    this.load.image('sFlowerBed','assets/smallBed.png');
    this.load.image('flowerBed','assets/bigBed.png');

}

function create() {
    this.add.image(158, 142, 'greenhouse');
    this.add.image(158,60, 'shop');
    this.add.image(112,140, 'sFlowerBed');
    this.add.image(112,225, 'sFlowerBed');
    this.add.image(216,140, 'flowerBed');
    this.add.image(216,225, 'flowerBed');

    player = this.physics.add.sprite(158, 230, 'player1', 0); // physics

    cursors = this.input.keyboard.createCursorKeys();
    keys = this.input.keyboard.addKeys({ up: 'W', left: 'A', down: 'S', right: 'D' });

    this.cameras.main.setBounds(0, 0, 0, 430); // only allows for 430px vertical movement

    this.cameras.main.startFollow(player, true, 1, 1);

    this.cameras.main.startFollow(player, true);
    this.cameras.main.setFollowOffset(-36, -72); // ig since animation sheet is 96*96 px

    //create collision walls - walls
    this.walls = this.physics.add.staticGroup();
    const rect = this.add.rectangle(150, 15, 350, 10, 0xfb542b, 0);
    this.physics.add.existing(rect, true);
    this.walls.add(rect);

    const rect1 = this.add.rectangle(150, 282, 350, 10, 0xfb542b, 0);
    this.physics.add.existing(rect1, true);
    this.walls.add(rect1);
    
    const rect2 = this.add.rectangle(20, 150, 10, 350, 0xfb542b, 0);
    this.physics.add.existing(rect2, true);
    this.walls.add(rect2);

    const rect3 = this.add.rectangle(295, 150, 10, 350, 0xfb542b, 0);
    this.physics.add.existing(rect3, true);
    this.walls.add(rect3);
    
    //create collision walls - extra
    const rect4 = this.add.rectangle(112, 122, 35, 8, 0xfb542b, 0);
    this.physics.add.existing(rect4, true);
    this.walls.add(rect4);

    const rect5 = this.add.rectangle(112, 207, 35, 8, 0xfb542b, 0);
    this.physics.add.existing(rect5, true);
    this.walls.add(rect5);

    const rect6 = this.add.rectangle(216, 122, 48, 8, 0xfb542b, 0);
    this.physics.add.existing(rect6, true);
    this.walls.add(rect6);

    const rect7 = this.add.rectangle(216, 207, 48, 8, 0xfb542b, 0);
    this.physics.add.existing(rect7, true);
    this.walls.add(rect7);

    const rect8 = this.add.rectangle(157, 40, 70, 8, 0xfb542b, 0);
    this.physics.add.existing(rect8, true);
    this.walls.add(rect8);


    this.physics.add.collider(player, this.walls);

    //load animations
    this.anims.create({
        key: 'left',
        frames: this.anims.generateFrameNumbers('player1', { start: 0, end: 3 }),
        frameRate: 5,
        repeat: -1
    });

    this.anims.create({
        key: 'down',
        frames: this.anims.generateFrameNumbers('player1', { start: 4, end: 7 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: 'right',
        frames: this.anims.generateFrameNumbers('player1', { start: 8, end: 11 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: 'up',
        frames: this.anims.generateFrameNumbers('player1', { start: 12, end: 15 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: 'turn',
        frames: [{ key: 'player1', frame: 4 }],
        frameRate: 10
    });
}

function update() {
    // movement
    player.setVelocity(0);

    moving = false;

    if (cursors.left.isDown || keys.left.isDown) {
        player.anims.play('left', 'true');
        player.setVelocityX(-100);
        moving = true;
    } else if (cursors.right.isDown || keys.right.isDown) {
        player.anims.play('right', 'true');
        player.setVelocityX(100);
        moving = true;
    } else if (cursors.up.isDown || keys.up.isDown) {
        player.anims.play('up', 'true');
        player.setVelocityY(-100);
        moving = true;
    } else if (cursors.down.isDown || keys.down.isDown) {
        player.anims.play('down', 'true');
        player.setVelocityY(100);
        moving = true;
    }
    if (!moving) {
        player.anims.play('turn');
    }
} 
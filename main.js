import Phaser from 'phaser'
var config = {
    type: Phaser.AUTO,
    width: 384,
    height: 284,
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
    this.load.spritesheet('player1', 'assets/animationTest.png', { frameWidth: 96, frameHeight: 96 });
}

function create() {
    this.add.image(192, 142, 'greenhouse');

    player = this.physics.add.sprite(150, 100, 'player1', 0);

    //let rect2 = new Phaser.GameObjects.Rectangle(this, 190, 50, 220, 30, '#000');
    //this.add.existing(rect2);
    //const line = new Phaser.Geom.Line(100, 100, 700, 500);

    cursors = this.input.keyboard.createCursorKeys();
    keys = this.input.keyboard.addKeys({ up: 'W', left: 'A', down: 'S', right: 'D' });

    /*
    this.physics.world.setBounds(0, 0, 1920, 1420)

    this.cameras.main.setBounds(0, 0, 1920, 1420)
    this.cameras.main.startFollow(player, true, 1, 1)
    */
    this.cameras.main.setBounds(0, 0, 0, 430); 

    this.cameras.main.startFollow(player, true, 1, 1);

    this.cameras.main.startFollow(player, true);
    this.cameras.main.setFollowOffset(-36, -72); // ig since animation sheet is 96*96 px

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
    const speed = 1;
    console.log(speed);
    moving = false;
    /* IF  key is pressed 
    - play ANIMS + MOVE 
    IF other KEY is pressed
    - play ANIMS + MOVE

    ELSE 
    - show FRONT 
    */
    if (cursors.left.isDown || keys.left.isDown) {
        player.anims.play('left', 'true');
        player.x = - speed + player.x;
        moving = true;
    } else if (cursors.right.isDown || keys.right.isDown) {
        player.x = speed + player.x;
        player.anims.play('right', 'true');
        moving = true;
    } else if (cursors.up.isDown || keys.up.isDown) {
        player.y = - speed + player.y;
        player.anims.play('up', 'true');
        moving = true;
    } else if (cursors.down.isDown || keys.down.isDown) {
        player.y = speed + player.y;
        player.anims.play('down', 'true');
        moving = true;
    } 
    if (!moving) {
        player.anims.play('turn');
    }
} 
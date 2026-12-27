import Phaser, { Tilemaps } from 'phaser'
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

var plant;
var stage = 0;
var days = 0;
var daysText;
var growing = false;
var money = 0;
var moneyText;

const growth = ["Click to plant", "Stage 1", "Stage 2", "Stage 3", "Stage 4", "Click to harvest", "Strawberry"];

function preload() {
    this.load.image('greenhouse', 'assets/greenhouseBackground.png');
    this.load.spritesheet('player1', 'assets/animationTest.png', { frameWidth: 32, frameHeight: 48 });
    this.load.image('shop', 'assets/shop.png');
    this.load.image('sFlowerBed', 'assets/smallBed.png');
    this.load.image('flowerBed', 'assets/bigBed.png');
    this.load.spritesheet('growth', 'assets/growth.png', { frameWidth: 32, frameHeight: 20 })
}

function create() {
    this.add.image(158, 142, 'greenhouse');
    this.add.image(158, 60, 'shop');
    this.add.image(112, 139, 'sFlowerBed');
    this.add.image(112, 224, 'sFlowerBed');
    this.add.image(216, 140, 'flowerBed');
    this.add.image(216, 225, 'flowerBed');

    player = this.physics.add.sprite(158, 230, 'player1', 0); // physics

    cursors = this.input.keyboard.createCursorKeys();
    keys = this.input.keyboard.addKeys({ up: 'W', left: 'A', down: 'S', right: 'D' });

    //camera
    this.cameras.main.setBounds(0, 0, 0, 400);

    this.cameras.main.startFollow(player, true, 1, 1);

    this.cameras.main.startFollow(player, true);
    this.cameras.main.setFollowOffset(-36, -72);
    
    //create collision walls - walls
    this.walls = this.physics.add.staticGroup();

    const wallPositions = [
        { x: 150, y: 12, width: 350, height: 10 },
        { x: 150, y: 282, width: 350, height: 10 },
        { x: 18, y: 150, width: 10, height: 350 },
        { x: 298, y: 150, width: 10, height: 350 },
        { x: 111, y: 120, width: 30, height: 5 },
        { x: 111, y: 207, width: 30, height: 5 },
        { x: 214, y: 120, width: 46, height: 5 },
        { x: 214, y: 207, width: 46, height: 5 },
        { x: 157, y: 42, width: 74, height: 5 }
    ];

    for (let i = 0; i < wallPositions.length; i++) {
        const rect = this.add.rectangle(
            wallPositions[i].x,
            wallPositions[i].y,
            wallPositions[i].width,
            wallPositions[i].height,
            0xfb542b,
            0
        );
        this.physics.add.existing(rect, true);
        this.walls.add(rect);
    }

    this.physics.add.collider(player, this.walls);

    //dirt tiles
    this.dirt = this.physics.add.staticGroup();

    const dirtPositions = [
        { number: 1, x: 103, y: 131, width: 16, height: 16 },
        { number: 2, x: 103, y: 147, width: 16, height: 16 },
        { number: 3, x: 119, y: 131, width: 16, height: 16 },
        { number: 4, x: 119, y: 147, width: 16, height: 16 },

        { number: 5, x: 103, y: 216, width: 16, height: 16 },
        { number: 6, x: 103, y: 232, width: 16, height: 16 },
        { number: 7, x: 119, y: 216, width: 16, height: 16 },
        { number: 8, x: 119, y: 232, width: 16, height: 16 },

        { number: 9, x: 198, y: 131, width: 16, height: 16 },
        { number: 10, x: 214, y: 131, width: 16, height: 16 },
        { number: 11, x: 230, y: 131, width: 16, height: 16 },
        { number: 12, x: 198, y: 147, width: 16, height: 16 },
        { number: 13, x: 214, y: 147, width: 16, height: 16 },
        { number: 14, x: 230, y: 147, width: 16, height: 16 },

        { number: 15, x: 198, y: 216, width: 16, height: 16 },
        { number: 16, x: 198, y: 232, width: 16, height: 16 },
        { number: 17, x: 214, y: 216, width: 16, height: 16 },
        { number: 18, x: 214, y: 232, width: 16, height: 16 },
        { number: 19, x: 230, y: 216, width: 16, height: 16 },
        { number: 20, x: 230, y: 232, width: 16, height: 16 },
    ];

    for (let i = 0; i < dirtPositions.length; i++) {
        const dirt = this.add.rectangle(
            dirtPositions[i].x,
            dirtPositions[i].y,
            dirtPositions[i].width,
            dirtPositions[i].height,
            0xfb542b,
            0.5
        );
        dirt.plant = null;
        dirt.growing = false;

        dirt.stage = 1;

        this.physics.add.existing(dirt, true);
        this.dirt.add(dirt);
        dirt.setInteractive();

        dirt.on('pointerdown', () => {
            console.log('Flower bed ' + dirtPositions[i].number);
            if (dirt.stage == 5) {
                dirt.plant.destroy();
                dirt.plant = null;
                dirt.stage = 1;
                dirt.growing = false;
            } else if (dirt.plant == null) {
                if (dirt.plant == null) {
                    dirt.plant = this.add.sprite(dirtPositions[i].x, dirtPositions[i].y, 'growth', dirt.stage);
                    dirt.growing = true;
                }
            }
        });
    }

    //load animations
    const animations = [
        { key: 'left', start: 0, end: 3 },
        { key: 'down', start: 4, end: 7 },
        { key: 'right', start: 8, end: 11 },
        { key: 'up', start: 12, end: 15 },
        { key: 'stand', start: 4, end: 4 }
    ];

    for (let i = 0; i < animations.length; i++) {
        this.anims.create({
            key: animations[i].key,
            frames: this.anims.generateFrameNumbers('player1', {
                start: animations[i].start,
                end: animations[i].end
            }),
            frameRate: 5,
            repeat: -1
        });
    }

    daysText = this.add.text(226, 16, 'Day: 0');
    daysText.setColor('#420007');

    moneyText = this.add.text(8, 16, 'Money: 0');
    moneyText.setColor('#420007');

    this.time.addEvent({
        delay: 2500,
        callback: dayCount,
        callbackScope: this,
        loop: true,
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
        player.anims.play('stand');
    }
}

function dayCount() {
    days++;
    daysText.setText('Day: ' + days);

    this.dirt.getChildren().forEach((tile) => {

        if (tile.growing == true && tile.stage < 5) {
            tile.stage++;
            tile.plant.setFrame(tile.stage);
        }
    });
}
const config = {
    type: Phaser.AUTO,
    width: 1280, // O el ancho que estés usando
    height: 720,
    parent: "game-container",
    scale: {
        mode: Phaser.Scale.FIT, // Esto hace que el juego se ajuste a la pantalla
        autoCenter: Phaser.Scale.CENTER_BOTH, // Lo centra siempre
        orientation: Phaser.Scale.LANDSCAPE // Le dice a Phaser que prefieres horizontal
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    },
    scene: [Boot, Carga, Inicio, Juego, Gameover, Win]
};
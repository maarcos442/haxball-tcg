const HBInit = require("haxball-headless");

const room = HBInit({
  token: "thr1.AAAAAGlfEQ1PL1xk7ccQIg.mjS1xgzKOjc",
  roomName: "TCG | x5",
  maxPlayers: 16,
  public: true,
  geo: { code: "AR", lat: -34.6, lon: -58.4 }
});

room.onPlayerJoin = function(player) {
  room.sendAnnouncement(
    "Bienvenido " + player.name,
    player.id,
    0x00ff00,
    "bold"
  );
};
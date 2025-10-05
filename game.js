var gamePattern = [];
var buttonColours = ["red", "blue", "green", "yellow"];
var userClickedPattern = [];
var randomChosenColour;
var firstTime = true;
$(document).on("keydown", function () {
    if (!firstTime)
        return;
    nextSequence();
    firstTime = false;
});

var level = 0;
function nextSequence() {
    userClickedPattern = [];
    randomChosenColour = Math.floor(Math.random() * 4);
    gamePattern.push(buttonColours[randomChosenColour]);
    playAnimation("#" + buttonColours[randomChosenColour]);
    makeSound(buttonColours[randomChosenColour]);
    $("#level-title").text("Level " + ++level)
}

$(".btn").click(function () {
    var userChoosenColour = this.id;
    userClickedPattern.push(userChoosenColour);
    makeSound(userChoosenColour);
    playAnimation("#" + userChoosenColour);
    checkAnswer(userClickedPattern.length - 1)
});

function makeSound(sound) {
    var audio = new Audio("sounds/" + sound + ".mp3");
    audio.play();
}

function playAnimation(button) {
    $(button).addClass("pressed");
    setTimeout(function () {
        $(button).removeClass("pressed");
    }, 100);
}

function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function () {
                nextSequence();
            }, 1000);
        }
    }
    else {
        makeSound("wrong");
        $("body").addClass("game-over")
        $("#level-title").text("Game Over. Press A Key To Restart");
        setTimeout(function () {
            $("body").removeClass("game-over");
        }, 200);

        restart()

    }
}

function restart() {
    gamePattern = [];
    level = 0;
    firstTime = true;
}
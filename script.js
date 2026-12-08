
function updateDateTime() {

    const now = new Date();

    const date = now.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const time = now.toLocaleTimeString("en-US");

    document.getElementById("datetime").textContent =
        date + " | " + time;
}

updateDateTime();

setInterval(updateDateTime, 1000);

// Play only one video at a time

var videos = document.querySelectorAll("video");

videos.forEach(function(video) {

    video.addEventListener("play", function() {

        videos.forEach(function(otherVideo) {

            if (otherVideo !== video) {
                otherVideo.pause();
            }

        });

    });

});
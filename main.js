// Toggle heart & message
$("#messageState").on("change", () => {
    $(".message").removeClass("openNor closeNor");
    
    if ($("#messageState").is(":checked")) {
        // Open message
        $(".message").removeClass("closed no-anim").addClass("openNor");
        $(".heart").removeClass("closeHer openedHer").addClass("openHer");
        $(".container").stop().animate({ "backgroundColor": "#f48fb1" }, 2000);
        console.log("Opening message...");
    } else {
        // Close message
        $(".message").removeClass("no-anim").addClass("closeNor");
        $(".heart").removeClass("openHer openedHer").addClass("closeHer");
        $(".container").stop().animate({ "backgroundColor": "#fce4ec" }, 2000);
        console.log("Closing message...");
    }
});

// Message animation end
$(".message").on('webkitAnimationEnd oanimationend msAnimationEnd animationend', function() {
    if ($(".message").hasClass("closeNor")) {
        $(".message").addClass("closed");
        $(".container").stop().animate({ "backgroundColor": "#fce4ec" }, 2000);
    }
    $(".message").removeClass("openNor closeNor").addClass("no-anim");
});

// Heart animation end
$(".heart").on('webkitAnimationEnd oanimationend msAnimationEnd animationend', function() {
    if (!$(".heart").hasClass("closeHer")) {
        $(".heart").addClass("openedHer beating");
        $(".container").stop().animate({ "backgroundColor": "#f48fb1" }, 2000);
        // Message fade-in
        $(".message").css({ opacity: 0 }).animate({ opacity: 1 }, 800);
    } else {
        $(".container").stop().animate({ "backgroundColor": "#fce4ec" }, 2000);
    }
    $(".heart").addClass("no-anim").removeClass("beating openHer closeHer");
});

// Continuous subtle heart pulse
setInterval(() => {
    if ($(".heart").hasClass("openedHer")) {
        $(".heart img").fadeTo(400, 0.8).fadeTo(400, 1);
    }
}, 800);

$("#messageState").on("change", () => {
    $(".message").removeClass("openNor closeNor");
    
    if ($("#messageState").is(":checked")) {
        // Open message
        $(".message").css({ opacity: 0, pointerEvents: 'auto' }).animate({ opacity: 1 }, 800);
        $(".heart").removeClass("closeHer openedHer").addClass("openHer");
        $(".container").stop().animate({ "backgroundColor": "#f48fb1" }, 2000);
    } else {
        // Close message
        $(".message").animate({ opacity: 0 }, 500, function() {
            $(this).css('pointer-events', 'none');
        });
        $(".heart").removeClass("openHer openedHer").addClass("closeHer");
        $(".container").stop().animate({ "backgroundColor": "#fce4ec" }, 2000);
    }
});

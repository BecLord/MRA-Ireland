$(function () {

  //Mobile menu
  $(".menu-button").on("click", function () {
    const isOpen = $(".site-header").toggleClass("open").hasClass("open");
    $(this).attr({
      "aria-expanded": isOpen,
      "aria-label": isOpen ? "Close menu" : "Open menu"
    });
  });


  //Tabs (Works for any <menu class="tab-list"> on the page)

  function showTab($tab) {
    const $list = $tab.closest(".tab-list");

    // un-select every tab in this list and hide its panel
    $list.find(".tab").each(function () {
      $(this).attr({ "aria-selected": "false", tabindex: "-1" });
      $("#" + $(this).attr("aria-controls")).prop("hidden", true);
    });

    // select the clicked tab and show its panel
    $tab.attr("aria-selected", "true").removeAttr("tabindex").trigger("focus");
    $("#" + $tab.attr("aria-controls")).prop("hidden", false);
  }

  $(".tab-list").on("click", ".tab", function () {
    showTab($(this));
  });

  // Left / right arrow keys move between tabs
  $(".tab-list").on("keydown", ".tab", function (e) {
    const $tabs = $(this).closest(".tab-list").find(".tab");
    let index = $tabs.index(this);

    if (e.key === "ArrowRight") index = (index + 1) % $tabs.length;
    else if (e.key === "ArrowLeft") index = (index - 1 + $tabs.length) % $tabs.length;
    else return;

    e.preventDefault();
    showTab($tabs.eq(index));
  });


  //Scroll animation (Sections fade up as they scroll into view)

  const $revealItems = $(".section-top, .event-list, .news-grid, .steps, .tab-list, " +
                         ".collapsible-list, .info-panel, .map, .resource-list, .coach-list, " +
                         ".contact-list, .championships-text, .call-to-action-title");

  if ("IntersectionObserver" in window) {
    $revealItems.addClass("reveal");

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).addClass("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    $revealItems.each(function () {
      observer.observe(this);
    });
  }


  //Helpers
  function twoDigits(number) {
    return String(number).padStart(2, "0");
  }

  // Message shown in a list if its JSON file can't be loaded
  function showLoadError($list, what) {
    let message = "Sorry, the " + what + " couldn't be loaded.";
    if (window.location.protocol === "file:") {
      message += " Open the site through a local server (e.g. VS Code Live Server) to see them.";
    }
    $list.append($("<li>").addClass("placeholder").text(message));
  }

  // How many items a list should show (data-limit="4"), or all of them
  function limitItems($list, items) {
    const limit = $list.data("limit");
    return limit ? items.slice(0, limit) : items;
  }


  //Events (data/events.json)

  function buildEvent(event, index) {
    const $link = $("<a>").addClass("event").attr("href", "events.html");

    $link.append(
      $("<p>").addClass("event-date")
        .text(event.day + " ")
        .append($("<small>").text(event.month)),

      $("<p>").addClass("event-type").text(event.type),

      $("<hgroup>").append(
        $("<h3>").addClass("event-title").text(event.title),
        $("<p>").addClass("event-round").text(event.round)
      ),

      $("<p>").addClass("event-venue").text(event.venue),

      $("<span>").addClass("circle-arrow").attr("aria-hidden", "true").html("&nearr;"),

      $("<span>").addClass("event-number").text(twoDigits(index + 1))
    );

    // data-type is used by the filter buttons
    return $("<li>").attr("data-type", event.type.toLowerCase()).append($link);
  }

  const $eventList = $(".event-list");

  if ($eventList.length) {
    $.getJSON("data/events.json")
      .done(function (events) {
        $.each(limitItems($eventList, events), function (index, event) {
          $eventList.append(buildEvent(event, index));
        });
      })
      .fail(function () {
        showLoadError($eventList, "events");
      });
  }


  //Event filter buttons

  $(".filter-buttons").on("click", ".filter", function () {
    $(".filter").removeClass("active");
    $(this).addClass("active");

    const choice = $(this).text().trim().toLowerCase();

    $(".event-list li[data-type]").each(function () {
      const matches = choice === "all" || $(this).data("type") === choice;
      $(this).toggle(matches);
    });
  });


  //News (data/news.json)

  function buildStory(story, index) {
    const $photo = $("<figure>").addClass("news-photo").append(
      $("<img>").attr({ src: story.image, alt: story.alt }),
      $("<span>").addClass("news-tag").text(story.tag),
      $("<span>").addClass("news-number").text(twoDigits(index + 1))
    );

    const $link = $("<a>").attr("href", story.link).append(
      $photo,
      $("<p>").addClass("news-date").text(story.date),
      $("<h3>").addClass("news-title").text(story.title),
      $("<span>").addClass("arrow-link")
        .text("Read story ")
        .append($("<span>").addClass("arrow").html("&rarr;"))
    );

    return $("<li>").append($("<article>").addClass("news-card").append($link));
  }

  const $newsGrid = $(".news-grid");

  if ($newsGrid.length) {
    $.getJSON("data/news.json")
      .done(function (stories) {
        $.each(limitItems($newsGrid, stories), function (index, story) {
          $newsGrid.append(buildStory(story, index));
        });
      })
      .fail(function () {
        showLoadError($newsGrid, "news stories");
      });
  }

});

$(document).ready(function () {

  // 1. Mobile menu
  // Open or close the menu on small screens.

  $(".menu-button").click(function () {
    $(".site-header").toggleClass("open");
  });


  // 2. Tabs
  // Bootstrap switches the tab panels.


  // 3. Show sections as the user scrolls
  // Hidden sections get the visible class when they enter the screen.

  var revealItems = $(".section-top, .event-list, .news-grid, .steps, .tab-list, .collapsible-list, " +
                      ".info-panel, .map, .resource-list, .coach-list, .contact-list, .stats, " +
                      ".championships-text, .call-to-action-title");

  revealItems.addClass("reveal");

  function revealOnScroll() {
    var bottomOfScreen = $(window).scrollTop() + $(window).height();

    revealItems.each(function () {
      if ($(this).offset().top < bottomOfScreen - 50) {
        $(this).addClass("visible");
      }
    });
  }

  $(window).on("scroll resize", revealOnScroll);
  revealOnScroll(); 

  function showError(list, what) {
    list.html('<li class="empty-state">Sorry, the ' + what + ' could not be loaded. ' +
              'Open the site with VS Code Live Server to see them.</li>');
  }


  // 4. Events from data/events.json
  // The home page shows four events and links to the events page.
  // The events page shows the full list without links.

  var eventList = $(".event-list");

  if (eventList.length > 0) {
    $.getJSON("data/events.json", function (events) {
      var limit = eventList.data("limit") || events.length;
      var link = eventList.data("link");

      for (var i = 0; i < events.length && i < limit; i++) {
        var e = events[i];

        var row =
          '<p class="event-date">' + e.day + ' <small>' + e.month + '</small></p>' +
          '<p class="event-type">' + e.type + '</p>' +
          '<hgroup>' +
            '<h3 class="event-title">' + e.title + '</h3>' +
            '<p class="event-round">' + e.round + '</p>' +
          '</hgroup>' +
          '<p class="event-venue">' + e.venue + '<small>' + e.club + '</small></p>' +
          '<span class="circle-arrow">&nearr;</span>';

        if (link) {
          row = '<a href="' + link + '" class="event">' + row + '</a>';
        } else {
          row = '<article class="event">' + row + '</article>';
        }

        eventList.append('<li data-type="' + e.type.toLowerCase() + '">' + row + '</li>');
      }
    }).fail(function () {
      showError(eventList, "events");
    });
  }


  // 5. Event filter buttons
  // Show events that match the selected type.

  $(".filter").click(function () {
    $(".filter").removeClass("active");
    $(this).addClass("active");

    var choice = $(this).text().toLowerCase();
    var shown = 0;

    // Remove the "no events" message from the last filter.
    $(".event-list .empty-state").remove();

    $(".event-list li").each(function () {
      if (choice === "all" || $(this).data("type") === choice) {
        $(this).show();
        shown++;
      } else {
        $(this).hide();
      }
    });

    // Show a message when no events match the filter.
    if (shown === 0) {
      $(".event-list").append('<li class="empty-state">No ' + choice + ' events are scheduled yet.</li>');
    }
  });


  // 6. Clubs from data/clubs.json
  // Clubs can be searched and filtered.

  var clubList = $(".club-list");

  if (clubList.length > 0) {
    $.getJSON("data/clubs.json", function (clubs) {
      var allDisciplines = [];

      for (var i = 0; i < clubs.length; i++) {
        var club = clubs[i];
        var tags = "";

        // Add a tag and remember this discipline for the dropdown.
        for (var j = 0; j < club.disciplines.length; j++) {
          var d = club.disciplines[j];
          tags += "<li>" + d + "</li>";
          if (allDisciplines.indexOf(d) === -1) {
            allDisciplines.push(d);
          }
        }
        if (tags === "") {
          tags = '<li class="no-tag">Disciplines not listed</li>';
        }

        clubList.append(
          '<li class="club" data-name="' + club.name.toLowerCase() + '" ' +
              'data-disciplines="' + club.disciplines.join(", ").toLowerCase() + '">' +
            '<h3 class="club-name">' + club.name + '</h3>' +
            '<ul class="club-tags">' + tags + '</ul>' +
            '<a href="' + club.link + '" class="arrow-link" target="_blank" rel="noopener">Club details <span class="arrow">&nearr;</span></a>' +
          '</li>'
        );
      }

      // Add disciplines to the dropdown in A to Z order.
      allDisciplines.sort();
      for (var k = 0; k < allDisciplines.length; k++) {
        $("#club-discipline").append("<option>" + allDisciplines[k] + "</option>");
      }

      filterClubs();
    }).fail(function () {
      showError(clubList, "clubs");
    });
  }

  function filterClubs() {
    var search = $("#club-search").val().toLowerCase();
    var discipline = $("#club-discipline").val().toLowerCase();
    var shown = 0;

    $(".club").each(function () {
      var name = $(this).data("name");
      var disciplines = $(this).data("disciplines");

      var matchesSearch = name.indexOf(search) !== -1 || disciplines.indexOf(search) !== -1;
      var matchesDiscipline = discipline === "all disciplines" || disciplines.indexOf(discipline) !== -1;

      if (matchesSearch && matchesDiscipline) {
        $(this).show();
        shown++;
      } else {
        $(this).hide();
      }
    });

    if (shown === 0) {
      $(".club-count").text("No clubs match your search.");
    } else {
      if (shown === 1) {
        $(".club-count").text("Showing 1 club");
      } else {
        $(".club-count").text("Showing " + shown + " clubs");
      }
    }
  }

  $("#club-search").on("keyup", filterClubs);
  $("#club-discipline").on("change", filterClubs);
  $(".search-bar").on("submit", function (event) {
    event.preventDefault(); 
    filterClubs();
  });


  // 7. Championship standings from data/standings.json
  // Each tab chooses a series.
  // Each class becomes an expandable table.

  var standingsLists = $(".standings-list");

  if (standingsLists.length > 0) {
    $.getJSON("data/standings.json", function (standings) {

      standingsLists.each(function () {
        var list = $(this);
        var series = standings[list.data("series")];

        if (series.classes.length === 0) {
          list.replaceWith('<p class="empty-state">Standings coming soon</p>');
          return;
        }

        for (var i = 0; i < series.classes.length; i++) {
          var champClass = series.classes[i];
          var rows = "";

          for (var j = 0; j < champClass.riders.length; j++) {
            var r = champClass.riders[j];
            var pos = (r.position < 10) ? "0" + r.position : r.position;
            rows += "<tr><td>" + pos + "</td><td>" + r.number + "</td><td>" +
                    r.rider + "</td><td>" + r.points + "</td></tr>";
          }

          var open = (i === 0) ? " open" : "";

          list.append(
            '<li><details class="collapsible"' + open + '>' +
              '<summary class="collapsible-title">' + champClass.name + '</summary>' +
              '<table class="table">' +
                '<thead><tr><th>Pos</th><th>No.</th><th>Rider</th><th>Points</th></tr></thead>' +
                '<tbody>' + rows + '</tbody>' +
              '</table>' +
            '</details></li>'
          );
        }

        list.after('<p class="notice">' + series.note + '</p>');
      });

    }).fail(function () {
      standingsLists.each(function () {
        showError($(this), "standings");
      });
    });
  }


  // 8. News from data/news.json
  // The home page shows the three newest stories.

  var newsGrid = $(".news-grid");

  if (newsGrid.length > 0) {
    $.getJSON("data/news.json", function (stories) {
      var limit = newsGrid.data("limit") || stories.length;

      for (var i = 0; i < stories.length && i < limit; i++) {
        var s = stories[i];
        var number = (i + 1 < 10) ? "0" + (i + 1) : (i + 1);

        newsGrid.append(
          '<li><article class="news-card">' +
            '<a href="' + s.link + '" target="_blank">' +
              '<figure class="news-photo">' +
                '<img class="img-fluid" src="' + s.image + '" alt="' + s.alt + '">' +
                '<span class="news-tag">' + s.tag + '</span>' +
                '<span class="news-number">' + number + '</span>' +
              '</figure>' +
              '<p class="news-date">' + s.date + '</p>' +
              '<h3 class="news-title">' + s.title + '</h3>' +
              '<p class="news-summary">' + s.summary + '</p>' +
              '<span class="arrow-link">Read story <span class="arrow">&rarr;</span></span>' +
            '</a>' +
          '</article></li>'
        );
      }
    }).fail(function () {
      showError(newsGrid, "news stories");
    });
  }

});

"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Tutorial Case

   Author: T. Pacheco (adapted)
   Filename:   lht_calendar.js
*/

(function () {

  // Change year/month here if you want a different month
  // Month is zero-based: 0 = January, 8 = September
  var calendarYear = 2025;
  var calendarMonth = 8; // September

  // Entry point: run when DOM is ready
  document.addEventListener("DOMContentLoaded", function () {
    var calDate = new Date(calendarYear, calendarMonth, 1);
    createCalendar(calDate);
  });

  // Creates the calendar table for the month specified in calDate
  function createCalendar(calDate) {
    var calendarDiv = document.getElementById("calendar");
    if (!calendarDiv) {
      console.error("Calendar container (#calendar) not found.");
      return;
    }

    // Clear previous content
    calendarDiv.innerHTML = "";

    // Create table
    var calTable = document.createElement("table");
    calTable.className = "calendarTable";

    // Caption
    calTable.appendChild(calCaption(calDate));

    // Weekday header row
    calTable.appendChild(calWeekdayRow());

    // Days
    calTable.appendChild(calDays(calDate));

    // Append to container
    calendarDiv.appendChild(calTable);
  }

  // Writes the caption of the calendar table
  function calCaption(calDate) {
    var caption = document.createElement("caption");
    var monthNames = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];
    caption.textContent = monthNames[calDate.getMonth()] + " " + calDate.getFullYear();
    return caption;
  }

  // Writes the weekday title rows in the calendar table
  function calWeekdayRow() {
    var thead = document.createElement("thead");
    var row = document.createElement("tr");
    var dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    for (var i = 0; i < dayNames.length; i++) {
      var th = document.createElement("th");
      th.scope = "col";
      th.textContent = dayNames[i];
      row.appendChild(th);
    }
    thead.appendChild(row);
    return thead;
  }

  // Returns the number of days in the month from calDate
  function daysInMonth(calDate) {
    var month = calDate.getMonth();
    var year = calDate.getFullYear();
    // Create date for the first day of the next month, then subtract one day
    return new Date(year, month + 1, 0).getDate();
  }

  // Writes the daily rows in the calendar table, highlighting calDate
  function calDays(calDate) {
    var tbody = document.createElement("tbody");

    var year = calDate.getFullYear();
    var month = calDate.getMonth();
    var firstDay = new Date(year, month, 1).getDay();
    var totalDays = daysInMonth(calDate);

    var date = 1;
    var today = new Date();
    var isCurrentMonth = (today.getFullYear() === year && today.getMonth() === month);

    // Create rows until we've placed all days
    for (var week = 0; date <= totalDays; week++) {
      var tr = document.createElement("tr");

      for (var dow = 0; dow < 7; dow++) {
        var td = document.createElement("td");

        // Fill leading empty cells for first week
        if (week === 0 && dow < firstDay) {
          td.className = "empty";
          td.innerHTML = "&nbsp;";
        } else if (date > totalDays) {
          // trailing empty cells after month end
          td.className = "empty";
          td.innerHTML = "&nbsp;";
        } else {
          // Valid date cell
          var dayNumber = document.createElement("div");
          dayNumber.className = "dayNumber";
          dayNumber.textContent = date;
          td.appendChild(dayNumber);

          // Insert event content from dayEvent array if present
          // dayEvent is expected to be defined in lht_events.js
          var eventHtml = "";
          try {
            if (typeof dayEvent !== "undefined" && dayEvent[date]) {
              eventHtml = dayEvent[date];
            }
          } catch (e) {
            console.warn("dayEvent array not found or error reading it.", e);
          }

          if (eventHtml) {
            var eventDiv = document.createElement("div");
            eventDiv.className = "dayEvent";
            eventDiv.innerHTML = eventHtml;
            td.appendChild(eventDiv);
          }

          // Highlight today's date if applicable
          if (isCurrentMonth && date === today.getDate()) {
            td.classList.add("today");
            td.setAttribute("aria-current", "date");
          }

          // Add data-day attribute for potential interactivity
          td.dataset.day = date;

          date++;
        }

        tr.appendChild(td);
      }

      tbody.appendChild(tr);
    }

    return tbody;
  }

  // Expose functions for debugging (optional)
  window.lhtCalendar = {
    createCalendar: createCalendar
  };

})();

const fs = require('fs');
const talks = require('./talks.json');

const schedule = [
  { time: '10:00 - 11:00', talk: talks[0] },
  { time: '11:10 - 12:10', talk: talks[1] },
  { time: '12:20 - 13:20', talk: talks[2] },
  { time: '13:20 - 14:20', talk: 'Lunch Break' },
  { time: '14:20 - 15:20', talk: talks[3] },
  { time: '15:30 - 16:30', talk: talks[4] },
  { time: '16:40 - 17:40', talk: talks[5] },
];

const generateHTML = () => {
  let scheduleHTML = '';
  schedule.forEach(item => {
    if (typeof item.talk === 'string') {
      scheduleHTML += `
        <div class="schedule-item break">
          <div class="time">${item.time}</div>
          <div class="talk-details">
            <h3>${item.talk}</h3>
          </div>
        </div>
      `;
    } else {
      scheduleHTML += `
        <div class="schedule-item" data-category="${item.talk.category.join(' ').toLowerCase()}">
          <div class="time">${item.time}</div>
          <div class="talk-details">
            <h3>${item.talk.title}</h3>
            <p class="speakers">By: ${item.talk.speakers.join(', ')}</p>
            <p class="category">Categories: ${item.talk.category.join(', ')}</p>
            <p class="description">${item.talk.description}</p>
          </div>
        </div>
      `;
    }
  });

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Tech Talks 2026</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f5f5f7;
          color: #1d1d1f;
        }
        .container {
          max-width: 900px;
          margin: 0 auto;
          padding: 20px;
        }
        header {
          text-align: center;
          margin-bottom: 40px;
        }
        header h1 {
          font-size: 3em;
          margin: 0;
        }
        header p {
          font-size: 1.2em;
          color: #6e6e73;
        }
        .search-container {
          text-align: center;
          margin-bottom: 20px;
        }
        #search {
          width: 50%;
          padding: 10px;
          font-size: 1em;
          border: 1px solid #ccc;
          border-radius: 5px;
        }
        .schedule-item {
          display: flex;
          margin-bottom: 20px;
          background-color: #fff;
          border-radius: 10px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        .schedule-item.break {
          background-color: #e9ecef;
        }
        .time {
          width: 150px;
          text-align: center;
          font-weight: bold;
          padding: 20px;
          background-color: #f0f0f0;
        }
        .talk-details {
          padding: 20px;
          flex-grow: 1;
        }
        .talk-details h3 {
          margin-top: 0;
        }
        .speakers, .category, .description {
          color: #555;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <header>
          <h1>Tech Talks 2026</h1>
          <p>A 1-day event filled with technical talks.</p>
        </header>
        <div class="search-container">
          <input type="text" id="search" placeholder="Search by category...">
        </div>
        <div id="schedule">
          ${scheduleHTML}
        </div>
      </div>
      <script>
        const searchInput = document.getElementById('search');
        const scheduleItems = document.querySelectorAll('.schedule-item');

        searchInput.addEventListener('input', (e) => {
          const searchTerm = e.target.value.toLowerCase();
          scheduleItems.forEach(item => {
            if (item.classList.contains('break')) {
              return;
            }
            const categories = item.dataset.category;
            if (categories.includes(searchTerm)) {
              item.style.display = 'flex';
            } else {
              item.style.display = 'none';
            }
          });
        });
      </script>
    </body>
    </html>
  `;
  return html;
};

fs.writeFileSync('index.html', generateHTML());
console.log('index.html generated successfully!');

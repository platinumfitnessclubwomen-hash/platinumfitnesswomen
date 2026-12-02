/* ---------- Countdown timer (resets at midnight IST) ---------- */
function updateCountdown() {
  var now = new Date();
  var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  var parts = fmt.formatToParts(now);
  var get = function (type) { return parts.find(function (p) { return p.type === type; }).value; };
  var hour = parseInt(get('hour'), 10);
  var minute = parseInt(get('minute'), 10);
  var second = parseInt(get('second'), 10);
  
  // Milliseconds until midnight in IST (UTC+5:30)
  var secsSinceMidnight = hour * 3600 + minute * 60 + second;
  var msToMidnight = (86400 - secsSinceMidnight) * 1000;
  
  var diff = msToMidnight;
  var days = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  var mins = Math.floor((diff / (1000 * 60)) % 60);
  var secs = Math.floor((diff / 1000) % 60);
  
  var daysEl = document.getElementById('offer-days');
  var hoursEl = document.getElementById('offer-hours');
  var minsEl = document.getElementById('offer-mins');
  var secsEl = document.getElementById('offer-secs');
  
  if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
  if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
  if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
}

// Run once when the offer timer elements exist
if (document.getElementById('offer-days')) {
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}
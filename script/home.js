document.addEventListener("DOMContentLoaded", () => {
  const demoBtn = document.getElementById("demoNotification");
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      const playSound = () => document.getElementById("notify-sound").play();

      if (Notification.permission === "granted") {
        new Notification("💉 Vaccine Reminder", {
          body: "Your child's vaccine is due tomorrow!",
          icon: "assets/round.png"
        });
        playSound(); // 🔔 play sound
      } else {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            new Notification("💉 Vaccine Reminder", {
              body: "Your child's vaccine is due tomorrow!",
              icon: "assets/round.png"
            });
            playSound(); // 🔔 play sound
          } else {
            alert("Notifications are blocked. Please allow them in your browser.");
          }
        });
      }
    });
  }
});
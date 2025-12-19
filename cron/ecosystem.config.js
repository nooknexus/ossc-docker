module.exports = {
  apps: [{
    name: "notification-cron",
    script: "./notification.js",
    cron_restart: "0 18 * * *", // Run at 18:00 every day
    autorestart: false, // Don't auto-restart after completion, let cron handle it? 
    // Actually, for cron_restart to work, the process might need to stay alive or PM2 manages it.
    // If the script exits immediately, PM2 might restart it if autorestart is true.
    // However, with pm2-runtime and cron_restart, common pattern is:
    instances: 1,
    exec_mode: 'fork'
  }]
};

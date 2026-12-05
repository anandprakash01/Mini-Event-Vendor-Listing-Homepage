process.on("uncaughtException", () => {
  process.on("uncaughtException", error => {
    console.log(`[FATAL] [PROCESS] Uncaught Exception, Shutting down...`);
    console.log(error.stack);
    process.exit(1);
  });
});

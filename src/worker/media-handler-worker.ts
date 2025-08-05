import { logger } from "@/lib/app-util";

const log = logger.child({ module: "MediaWorker" });

export type MediaUploadEvent = {
  fileUrl: string;
  downloadUrl?: string;
  event: string;
};

/* eslint-disable no-restricted-globals */
self.onmessage = (message: MessageEvent<MediaUploadEvent>) => {
  log.debug(`Received message on Worker`);

  if (!message.data) {
    log.debug("No data");
    return;
  }

  const data = message.data;
  if (data.event === "PROCESS_FILE") {
    log.debug(`Processing file: ${data.downloadUrl}`);
    fetch(data.fileUrl).then((resp) => {
      // resp.blob().then((data) => splitPdfIntoChunks(data));
    });

    // del([data.fileUrl])
    // .then(() => log.debug(`File deleted successfully: ${data.fileUrl}`))
    // .catch((err) => log.error(err, `Failed to delete file:`));
  }
  // self.postMessage(JSON.stringify())
};

export {};

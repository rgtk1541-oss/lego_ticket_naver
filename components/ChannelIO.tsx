"use client";

import { useEffect } from "react";

type ChannelIOFunction = {
  (...args: unknown[]): void;
  q: IArguments[];
  c: (args: IArguments) => void;
};

declare global {
  interface Window {
    ChannelIO?: ChannelIOFunction;
    ChannelIOInitialized?: boolean;
  }
}

const loadChannelIO = () => {
  if (window.ChannelIO) return;

  const channelIO: ChannelIOFunction = Object.assign(
    function () {
      channelIO.c(arguments);
    },
    {
      q: [] as IArguments[],
      c(args: IArguments) {
        channelIO.q.push(args);
      },
    },
  );
  window.ChannelIO = channelIO;

  const insert = () => {
    if (window.ChannelIOInitialized) return;
    window.ChannelIOInitialized = true;
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = "https://cdn.channel.io/plugin/ch-plugin-web.js";
    const firstScript = document.getElementsByTagName("script")[0];
    firstScript?.parentNode?.insertBefore(script, firstScript);
  };

  if (document.readyState === "complete") insert();
  else {
    window.addEventListener("DOMContentLoaded", insert);
    window.addEventListener("load", insert);
  }
};

const ChannelIO = () => {
  useEffect(() => {
    const pluginKey = process.env.NEXT_PUBLIC_CHANNEL_IO_KEY;
    if (!pluginKey) return;

    loadChannelIO();
    window.ChannelIO?.("boot", { pluginKey });

    return () => {
      window.ChannelIO?.("shutdown");
    };
  }, []);

  return null;
};

export default ChannelIO;

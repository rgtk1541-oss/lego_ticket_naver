const tel = process.env.NEXT_PUBLIC_TEL ?? "";

export const site = {
  tel,
  telHref: `tel:${tel.replace(/\D/g, "")}`,
  channelUrl: process.env.NEXT_PUBLIC_CHANNEL_IO_URL ?? "",
};

export type WoodlandsEvent = {
  title: string;
  dateLabel: string;
  startDate: string;
  endDate?: string;
  venue: string;
  description: string;
  href: string;
  source: "Woodlands Online";
};

export type EventsFeed = {
  events: WoodlandsEvent[];
  fetchedAt: string;
  sourceUrl: string;
  error?: string;
};

const sourceUrl = "https://www.woodlandsonline.com/evps/";

const monthNumbers: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12"
};

function validIsoDate(year: number, month: number, day: number) {
  const date = new Date(Date.UTC(year, month - 1, day));

  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return undefined;
  }

  return `${year.toString().padStart(4, "0")}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
}

function parseDate(value: string) {
  const namedDate = value.match(
    /\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s*(\d{4})\b/i
  );

  if (namedDate) {
    return validIsoDate(Number(namedDate[3]), Number(monthNumbers[namedDate[1].toLowerCase()]), Number(namedDate[2]));
  }

  const numericDate = value.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})\b/);

  if (numericDate) {
    const shortYear = Number(numericDate[3]);
    const year = numericDate[3].length === 2 ? 2000 + shortYear : shortYear;
    return validIsoDate(year, Number(numericDate[1]), Number(numericDate[2]));
  }

  return undefined;
}

function parseEventDates(dateLabel: string) {
  const dateParts = dateLabel.split(/\s+-\s+/);
  const startDate = parseDate(dateParts[0]);

  if (!startDate) {
    return undefined;
  }

  const endDate = dateParts.length > 1 ? parseDate(dateParts[dateParts.length - 1]) : undefined;
  return endDate && endDate !== startDate ? { startDate, endDate } : { startDate };
}

function currentDateInTheWoodlands() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const getPart = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value || "";

  return `${getPart("year")}-${getPart("month")}-${getPart("day")}`;
}

function decodeHtml(value: string) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&ndash;|&mdash;/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function stripHtml(value: string) {
  return decodeHtml(value.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " "));
}

function absoluteEventUrl(href: string) {
  if (href.startsWith("http")) {
    return href;
  }

  return new URL(href, sourceUrl).toString();
}

function parseWoodlandsOnlineEvents(html: string) {
  const events = new Map<string, WoodlandsEvent>();
  const blocks = html.match(/<div class="height135-responsive-3-container">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/g) || [];

  for (const block of blocks) {
    const titleMatch = block.match(/<a class="height135-responsive-3-title-text" href="([^"]+)">([\s\S]*?)<\/a>/);
    const dateMatch = block.match(/<span>(?:When|Starts):<\/span>\s*&nbsp;\s*([\s\S]*?)<\/p>/);
    const venueMatch = block.match(/<span>Where:<\/span>\s*&nbsp;\s*([\s\S]*?)<\/p>/);
    const descriptionMatch = block.match(/height135-responsive-3-content-text-3">[\s\S]*?<p>([\s\S]*?)<\/p>/);

    if (!titleMatch || !dateMatch || !venueMatch) {
      continue;
    }

    const title = stripHtml(titleMatch[2]);
    const dateLabel = stripHtml(dateMatch[1]);
    const eventDates = parseEventDates(dateLabel);
    const venue = stripHtml(venueMatch[1]);
    const description = descriptionMatch ? stripHtml(descriptionMatch[1]) : "";
    const href = absoluteEventUrl(titleMatch[1]);
    const key = `${title}-${dateLabel}-${venue}`;

    if (title && dateLabel && eventDates && venue && !events.has(key)) {
      events.set(key, {
        title,
        dateLabel,
        ...eventDates,
        venue,
        description,
        href,
        source: "Woodlands Online"
      });
    }
  }

  const today = currentDateInTheWoodlands();

  return [...events.values()]
    .filter((event) => (event.endDate || event.startDate) >= today)
    .sort((left, right) => left.startDate.localeCompare(right.startDate))
    .slice(0, 18);
}

export async function getWoodlandsEvents(): Promise<EventsFeed> {
  const fetchedAt = new Date().toISOString();

  try {
    const response = await fetch(sourceUrl, {
      headers: {
        "User-Agent": "Josh Wisdom Realtor events page; public event calendar refresh"
      },
      next: {
        revalidate: 60 * 60 * 24 * 7
      }
    });

    if (!response.ok) {
      throw new Error(`Woodlands Online returned ${response.status}`);
    }

    const html = await response.text();
    const events = parseWoodlandsOnlineEvents(html);

    if (!events.length) {
      throw new Error("No event cards were found in the source HTML.");
    }

    return {
      events,
      fetchedAt,
      sourceUrl
    };
  } catch (error) {
    return {
      events: [],
      fetchedAt,
      sourceUrl,
      error: error instanceof Error ? error.message : "The event source could not be read."
    };
  }
}

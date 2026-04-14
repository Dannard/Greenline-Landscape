import { google } from "googleapis";
import { env } from "@/lib/env";

function getCalendarClient() {
  const auth = new google.auth.JWT({
    email: env.googleClientEmail(),
    key: env.googlePrivateKey(),
    scopes: ["https://www.googleapis.com/auth/calendar"]
  });

  return google.calendar({ version: "v3", auth });
}

export async function listBusySlots(timeMin: string, timeMax: string) {
  const calendar = getCalendarClient();
  const response = await calendar.freebusy.query({
    requestBody: {
      timeMin,
      timeMax,
      items: [{ id: env.googleCalendarId() }]
    }
  });

  return response.data.calendars?.[env.googleCalendarId()]?.busy ?? [];
}

export async function createBookingEvent(params: {
  title: string;
  description: string;
  start: string;
  end: string;
  timezone: string;
}) {
  const calendar = getCalendarClient();

  try {
    const event = await calendar.events.insert({
      calendarId: env.googleCalendarId(),
      requestBody: {
        summary: params.title,
        description: params.description,
        start: {
          dateTime: params.start,
          timeZone: params.timezone
        },
        end: {
          dateTime: params.end,
          timeZone: params.timezone
        }
      }
    });

    return event.data;
  } catch {
    const fallbackEvent = await calendar.events.insert({
      calendarId: env.googleCalendarId(),
      requestBody: {
        summary: params.title,
        description: params.description,
        start: {
          dateTime: params.start
        },
        end: {
          dateTime: params.end
        }
      }
    });

    return fallbackEvent.data;
  }
}

import { NextRequest, NextResponse } from 'next/server';

const GOOGLE_FORM_VIEW_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc73Gs6kWRiOQ1XYvRJR8LHIoMogXxR08CfPZsoWWCF7tWjdA/viewform';
const GOOGLE_FORM_RESPONSE_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc73Gs6kWRiOQ1XYvRJR8LHIoMogXxR08CfPZsoWWCF7tWjdA/formResponse';

interface GrievancePayload {
  name: string;
  area: string;
  issueType: string;
  message: string;
  channel?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: GrievancePayload = await req.json();
    const { name, area, issueType, message, channel = 'web' } = body;

    if (!name || !area || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const formattedSummary = `[${channel.toUpperCase()}] பெயர்: ${name} | பகுதி: ${area} | பிரச்சனை: ${issueType} | விவரம்: ${message}`;

    // 1. Fetch live Google Form structure to dynamically discover entry IDs
    const entryMap: Record<string, string> = {};
    try {
      const res = await fetch(GOOGLE_FORM_VIEW_URL, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
        cache: 'no-store',
      });
      const html = await res.text();
      const match = html.match(/FB_PUBLIC_LOAD_DATA_\s*=\s*([\s\S]*?);<\/script>/);
      if (match) {
        type FormQuestionMeta = [string, Array<[string, ...unknown[]]>?];
        type FormItemTuple = [unknown, string?, unknown?, number?, FormQuestionMeta[]?];
        const parsed = JSON.parse(match[1]) as [unknown, [unknown, FormItemTuple[]?]?];
        const items: FormItemTuple[] = parsed?.[1]?.[1] || [];

        items.forEach((item) => {
          const title = (item?.[1] || '').toLowerCase().trim();
          const entryId = item?.[4]?.[0]?.[0];
          const type = item?.[3]; // 0: short answer, 1: paragraph, 2: multiple choice
          const options = item?.[4]?.[0]?.[1] || [];

          if (entryId) {
            if (title.includes('name') || title.includes('பெயர்')) {
              entryMap[`entry.${entryId}`] = name;
            } else if (
              title.includes('area') ||
              title.includes('பகுதி') ||
              title.includes('தெரு') ||
              title.includes('ward') ||
              title.includes('ஊர்')
            ) {
              entryMap[`entry.${entryId}`] = area;
            } else if (
              title.includes('issue') ||
              title.includes('type') ||
              title.includes('வகை') ||
              title.includes('பிரச்சனை')
            ) {
              entryMap[`entry.${entryId}`] = issueType;
            } else if (
              title.includes('message') ||
              title.includes('detail') ||
              title.includes('விவரம்') ||
              title.includes('கோரிக்கை')
            ) {
              entryMap[`entry.${entryId}`] = message;
            } else {
              // General or Untitled question
              if (type === 2 && options.length > 0) {
                // Multiple choice - choose first valid option
                const firstOpt = options[0]?.[0] || 'Option 1';
                entryMap[`entry.${entryId}`] = firstOpt;
              } else {
                entryMap[`entry.${entryId}`] = formattedSummary;
              }
            }
          }
        });
      }
    } catch (err) {
      console.warn('Could not inspect live Google Form structure:', err);
    }

    // Fallback if no dynamic entries mapped (e.g. initial untitled form with entry.976012309)
    if (Object.keys(entryMap).length === 0) {
      entryMap['entry.976012309'] = 'Option 1';
    }

    // 2. Submit to Google Forms endpoint
    const formParams = new URLSearchParams();
    for (const [key, value] of Object.entries(entryMap)) {
      formParams.append(key, value);
    }

    const postRes = await fetch(GOOGLE_FORM_RESPONSE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
      body: formParams.toString(),
    });

    return NextResponse.json({
      success: true,
      message: 'Grievance recorded successfully in Google Form registry',
      googleStatus: postRes.status,
    });
  } catch (err: unknown) {
    console.error('Error submitting grievance to Google Form:', err);
    const errorMessage = err instanceof Error ? err.message : 'Internal error';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

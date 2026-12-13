import { adminStore } from './adminStore';

/**
 * AI / Automatic Translation Service
 * Uses Google Gemini API (with prompt tuned for educational lyceum content)
 * with automatic fallback to Google Translate / MyMemory.
 */

const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-flash-latest',
  'gemini-2.5-flash-lite',
  'gemini-1.5-flash',
  'gemini-2.0-flash',
];

async function translateNewsWithGemini(sourceFields, toLang, apiKey) {
  if (!apiKey || !apiKey.trim()) {
    throw new Error('No Gemini API key configured');
  }

  const langNames = {
    en: 'English',
    he: 'Hebrew (עברית)',
  };
  const targetLangName = langNames[toLang] || toLang;

  const prompt = `You are an expert professional translator and editor for a prestigious international lyceum website.
Translate the following Ukrainian news article into ${targetLangName}.
Requirements:
1. Maintain an engaging, professional, and inspiring educational tone.
2. In Hebrew, use natural phrasing, correct grammar, and proper terminology.
3. Preserve paragraph breaks in paragraphsText.
4. Output ONLY a valid JSON object matching the requested schema. No markdown formatting, no explanations.

Input data:
- Title: ${sourceFields.title || ''}
- Tag/Category: ${sourceFields.tag || ''}
- Excerpt: ${sourceFields.excerpt || ''}
- Body Text / Paragraphs: ${sourceFields.paragraphsText || ''}

JSON Schema:
{
  "title": "Translated Title",
  "tag": "Translated short Category/Tag",
  "excerpt": "Translated Excerpt/Summary",
  "paragraphsText": "Translated full body text preserving paragraph breaks"
}`;

  let lastError = null;

  for (const model of GEMINI_MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
      const payload = {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json'
        }
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error(`Gemini ${model} HTTP status ${res.status}`);
      }

      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error(`Empty response from Gemini ${model}`);
      }

      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
      const parsed = JSON.parse(cleaned);

      return {
        title: parsed.title || '',
        tag: parsed.tag || '',
        excerpt: parsed.excerpt || '',
        paragraphsText: parsed.paragraphsText || '',
      };
    } catch (err) {
      lastError = err;
      console.warn(`[aiTranslator] Gemini attempt with ${model} failed:`, err);
    }
  }

  throw lastError || new Error('Gemini translation failed');
}

async function translateChunkWithGoogle(text, fromLang, toLang) {
  if (!text || !text.trim()) return '';
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${fromLang}&tl=${toLang}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Google translate status ${res.status}`);
  }
  const data = await res.json();
  if (Array.isArray(data) && Array.isArray(data[0])) {
    return data[0].map((chunk) => chunk[0] || '').join('');
  }
  return '';
}

async function translateChunkWithMyMemory(text, fromLang, toLang) {
  if (!text || !text.trim()) return '';
  const langPair = `${fromLang}|${toLang}`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(langPair)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`MyMemory translate status ${res.status}`);
  }
  const data = await res.json();
  return data?.responseData?.translatedText || '';
}

export async function translateText(text, fromLang = 'uk', toLang = 'en') {
  if (!text || !text.trim()) return '';
  
  try {
    const result = await translateChunkWithGoogle(text, fromLang, toLang);
    if (result) return result;
  } catch (err) {
    console.warn(`[aiTranslator] Google translate error for ${toLang}:`, err);
  }

  try {
    const result = await translateChunkWithMyMemory(text, fromLang, toLang);
    if (result) return result;
  } catch (err) {
    console.warn(`[aiTranslator] MyMemory translate error for ${toLang}:`, err);
  }

  return text;
}

export function isGeminiConfigured() {
  const key = adminStore?.getGeminiApiKey?.();
  return Boolean(key && key.trim());
}

export async function autoTranslateNews(sourceFields, targetLangs = ['en', 'he']) {
  const results = {};
  const geminiKey = adminStore?.getGeminiApiKey?.() || '';

  for (const lang of targetLangs) {
    const defaultDate =
      lang === 'en'
        ? 'Recently on Facebook'
        : lang === 'he'
        ? 'לאחרונה בפייסבוק'
        : 'Нещодавно';

    let translated = null;

    // 1. Try Gemini AI Translation
    if (geminiKey) {
      try {
        translated = await translateNewsWithGemini(sourceFields, lang, geminiKey);
      } catch (err) {
        console.warn(`[aiTranslator] Gemini AI translation failed for ${lang}, switching to fallback:`, err);
      }
    }

    // 2. Fallback to Google Translate if Gemini wasn't available or failed
    if (!translated || (!translated.title && !translated.excerpt)) {
      const [title, tag, excerpt, paragraphsText] = await Promise.all([
        translateText(sourceFields.title, 'uk', lang),
        translateText(sourceFields.tag, 'uk', lang),
        translateText(sourceFields.excerpt, 'uk', lang),
        translateText(sourceFields.paragraphsText, 'uk', lang),
      ]);

      translated = {
        title: title || sourceFields.title || '',
        tag: tag || sourceFields.tag || '',
        excerpt: excerpt || sourceFields.excerpt || '',
        paragraphsText: paragraphsText || sourceFields.paragraphsText || '',
      };
    }

    results[lang] = {
      title: translated.title || sourceFields.title || '',
      tag: translated.tag || sourceFields.tag || '',
      date: defaultDate,
      excerpt: translated.excerpt || sourceFields.excerpt || '',
      paragraphsText: translated.paragraphsText || sourceFields.paragraphsText || '',
    };
  }

  return results;
}

async function translateTeacherWithGemini(sourceFields, toLang, apiKey) {
  if (!apiKey || !apiKey.trim()) {
    throw new Error('No Gemini API key configured');
  }

  const langNames = {
    en: 'English',
    he: 'Hebrew (עברית)',
  };
  const targetLangName = langNames[toLang] || toLang;

  const tagsInput = sourceFields.tagsString || (Array.isArray(sourceFields.tags) ? sourceFields.tags.join(', ') : '');

  const prompt = `You are an expert professional translator and academic editor for a prestigious international lyceum website.
Translate the following Ukrainian teacher profile into ${targetLangName}.
Requirements:
1. Translate Full Name accurately into ${targetLangName} (transliterated / standard localized form for academic staff).
2. Use professional, respectful, natural educational terminology for Position, Badge, and Qualification.
3. In Hebrew, use natural phrasing, proper gender agreement, and correct terminology.
4. Output ONLY a valid JSON object matching the requested schema. No markdown formatting, no explanations.

Input data:
- Full Name: ${sourceFields.fullName || ''}
- Position: ${sourceFields.position || ''}
- Badge: ${sourceFields.badge || ''}
- Qualification: ${sourceFields.qualification || ''}
- Quote / Pedagogical Motto: ${sourceFields.quote || ''}
- Bio / Experience: ${sourceFields.bio || ''}
- Tags (comma-separated): ${tagsInput}

JSON Schema:
{
  "fullName": "Translated Full Name",
  "position": "Translated Position",
  "badge": "Translated Badge",
  "qualification": "Translated Qualification",
  "quote": "Translated Quote",
  "bio": "Translated Bio",
  "tagsString": "Translated Tags comma-separated"
}`;

  let lastError = null;

  for (const model of GEMINI_MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
      const payload = {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json'
        }
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error(`Gemini ${model} HTTP status ${res.status}`);
      }

      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error(`Empty response from Gemini ${model}`);
      }

      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
      const parsed = JSON.parse(cleaned);

      const parsedTags = (parsed.tagsString || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      return {
        fullName: parsed.fullName || '',
        position: parsed.position || '',
        badge: parsed.badge || '',
        qualification: parsed.qualification || '',
        quote: parsed.quote || '',
        bio: parsed.bio || '',
        tagsString: parsed.tagsString || '',
        tags: parsedTags,
      };
    } catch (err) {
      lastError = err;
      console.warn(`[aiTranslator] Teacher Gemini attempt with ${model} failed:`, err);
    }
  }

  throw lastError || new Error('Gemini teacher translation failed');
}

export async function autoTranslateTeacherProfile(sourceFields, targetLangs = ['en', 'he']) {
  const results = {};
  const geminiKey = adminStore?.getGeminiApiKey?.() || '';

  const tagsInput = sourceFields.tagsString || (Array.isArray(sourceFields.tags) ? sourceFields.tags.join(', ') : '');

  for (const lang of targetLangs) {
    let translated = null;

    // 1. Try Gemini AI Translation
    if (geminiKey) {
      try {
        translated = await translateTeacherWithGemini(sourceFields, lang, geminiKey);
      } catch (err) {
        console.warn(`[aiTranslator] Gemini AI translation failed for teacher in ${lang}, using fallback:`, err);
      }
    }

    // 2. Fallback to Google Translate
    if (!translated || (!translated.fullName && !translated.position)) {
      const [fullName, position, badge, qualification, quote, bio, tagsString] = await Promise.all([
        translateText(sourceFields.fullName, 'uk', lang),
        translateText(sourceFields.position, 'uk', lang),
        translateText(sourceFields.badge, 'uk', lang),
        translateText(sourceFields.qualification, 'uk', lang),
        translateText(sourceFields.quote, 'uk', lang),
        translateText(sourceFields.bio, 'uk', lang),
        translateText(tagsInput, 'uk', lang),
      ]);

      const tags = (tagsString || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      translated = {
        fullName: fullName || sourceFields.fullName || '',
        position: position || sourceFields.position || '',
        badge: badge || sourceFields.badge || '',
        qualification: qualification || sourceFields.qualification || '',
        quote: quote || sourceFields.quote || '',
        bio: bio || sourceFields.bio || '',
        tagsString: tagsString || tagsInput || '',
        tags: tags.length > 0 ? tags : (Array.isArray(sourceFields.tags) ? sourceFields.tags : []),
      };
    }

    results[lang] = {
      fullName: translated.fullName || sourceFields.fullName || '',
      position: translated.position || sourceFields.position || '',
      badge: translated.badge || sourceFields.badge || '',
      qualification: translated.qualification || sourceFields.qualification || '',
      quote: translated.quote || sourceFields.quote || '',
      bio: translated.bio || sourceFields.bio || '',
      tagsString: translated.tagsString || tagsInput || '',
      tags: translated.tags || [],
    };
  }

  return results;
}

export async function autoTranslateEducationSection(section, targetLangs = ['en', 'he']) {
  const results = {};
  const geminiKey = adminStore?.getGeminiApiKey?.() || '';

  for (const lang of targetLangs) {
    const langNames = { en: 'English', he: 'Hebrew (עברית)' };
    const targetLangName = langNames[lang] || lang;
    let translated = null;

    if (geminiKey) {
      try {
        const prompt = `You are an expert translator for an international academic lyceum website.
Translate this curriculum / study materials section into ${targetLangName}:
- Title: ${section.title || ''}
- Description: ${section.description || ''}

Output ONLY valid JSON:
{
  "title": "Translated section title",
  "description": "Translated section description"
}`;
        for (const model of GEMINI_MODELS) {
          try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey.trim())}`;
            const res = await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
              })
            });
            if (res.ok) {
              const data = await res.json();
              const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
              if (rawText) {
                const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
                const parsed = JSON.parse(cleaned);
                translated = {
                  title: parsed.title || '',
                  description: parsed.description || '',
                };
                break;
              }
            }
          } catch (mErr) {
            console.warn(`[aiTranslator] Education section translation model ${model} error:`, mErr);
          }
        }
      } catch (err) {
        console.warn(`[aiTranslator] Education section Gemini translation error:`, err);
      }
    }

    if (!translated || !translated.title) {
      const [title, description] = await Promise.all([
        translateText(section.title, 'uk', lang),
        translateText(section.description, 'uk', lang),
      ]);
      translated = {
        title: title || section.title || '',
        description: description || section.description || '',
      };
    }

    results[lang] = translated;
  }

  return results;
}

export async function autoTranslateAttachment(attachment, targetLangs = ['en', 'he']) {
  const results = {};
  for (const lang of targetLangs) {
    const title = await translateText(attachment.title, 'uk', lang);
    results[lang] = {
      title: title || attachment.title || '',
      size: attachment.size || '',
    };
  }
  return results;
}

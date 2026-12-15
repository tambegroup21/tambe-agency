import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { sanitizeGoogleFormId } from './agencyLogic';

export const GOOGLE_FORMS_SCOPES = [
  'https://www.googleapis.com/auth/forms.body',
  'https://www.googleapis.com/auth/forms.responses.readonly',
] as const;

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
GOOGLE_FORMS_SCOPES.forEach((scope) => {
  provider.addScope(scope);
});

let isSigningIn = false;
// Access token is strictly kept in memory (never localStorage or sessionStorage).
let cachedAccessToken: string | null = null;

export const initGoogleFormsAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      if (!user) {
        cachedAccessToken = null;
      }
      onAuthFailure?.();
    }
  });
};

export const signInWithGoogleForms = async (): Promise<{
  user: User;
  accessToken: string;
} | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not obtain a Google Workspace access token.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getFormsAccessToken = (): string | null => cachedAccessToken;

export const signOutGoogleForms = async (): Promise<void> => {
  await auth.signOut();
  cachedAccessToken = null;
};

export interface GoogleFormMetadata {
  formId: string;
  title: string;
  responderUri: string;
  questionMap: Record<string, string>;
}

export interface GoogleFormResponseSummary {
  responseId: string;
  lastSubmittedTime: string;
  answers: Array<{ question: string; value: string }>;
}

export async function createTambeEnquiryGoogleForm(
  accessToken: string
): Promise<GoogleFormMetadata> {
  const createRes = await fetch('https://forms.googleapis.com/v1/forms', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      info: {
        title: 'Tambe Agency — Client Project Enquiry',
        documentTitle: 'Tambe Agency — Client Project Enquiry',
      },
    }),
  });

  if (!createRes.ok) {
    throw new Error(`Failed to create Google Form (HTTP ${createRes.status}). Please verify permissions and try again.`);
  }

  const created = await createRes.json();
  const safeFormId = encodeURIComponent(sanitizeGoogleFormId(String(created.formId ?? '')));
  if (!safeFormId) {
    throw new Error('Google Forms did not return a valid form identifier.');
  }

  const batchPayload = {
    requests: [
      {
        updateFormInfo: {
          info: {
            description:
              'Share your project goals with Tambe Agency (Maharashtra, India). Replies sent from tambegroup21@gmail.com.',
          },
          updateMask: 'description',
        },
      },
      {
        createItem: {
          item: {
            title: 'Your Full Name',
            questionItem: { question: { required: true, textQuestion: { paragraph: false } } },
          },
          location: { index: 0 },
        },
      },
      {
        createItem: {
          item: {
            title: 'Business Name',
            questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
          },
          location: { index: 1 },
        },
      },
      {
        createItem: {
          item: {
            title: 'Phone / WhatsApp Number',
            questionItem: { question: { required: true, textQuestion: { paragraph: false } } },
          },
          location: { index: 2 },
        },
      },
      {
        createItem: {
          item: {
            title: 'Email Address',
            questionItem: { question: { required: true, textQuestion: { paragraph: false } } },
          },
          location: { index: 3 },
        },
      },
      {
        createItem: {
          item: {
            title: 'Service Needed',
            questionItem: {
              question: {
                required: true,
                choiceQuestion: {
                  type: 'DROP_DOWN',
                  options: [
                    { value: 'Thumbnail Designing' },
                    { value: 'Reel Editing' },
                    { value: 'Meta & Google Ads' },
                    { value: 'Website Developing' },
                    { value: 'SMM (Social Media Management)' },
                    { value: 'Influencer Marketing Agency' },
                    { value: 'Multiple / Other' },
                  ],
                },
              },
            },
          },
          location: { index: 4 },
        },
      },
      {
        createItem: {
          item: {
            title: 'Project Brief & Timeline',
            questionItem: { question: { required: true, textQuestion: { paragraph: true } } },
          },
          location: { index: 5 },
        },
      },
    ],
  };

  const updateRes = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(batchPayload),
    }
  );

  if (!updateRes.ok) {
    throw new Error(`Form created, but adding fields failed (HTTP ${updateRes.status}).`);
  }

  return fetchGoogleFormDetails(accessToken, created.formId);
}

export async function fetchGoogleFormDetails(
  accessToken: string,
  formId: string
): Promise<GoogleFormMetadata> {
  const cleanId = sanitizeGoogleFormId(formId);
  if (!cleanId) {
    throw new Error('Invalid Google Form ID format.');
  }
  const safeFormId = encodeURIComponent(cleanId);
  const res = await fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw new Error(`Unable to fetch Google Form (HTTP ${res.status}).`);
  }

  const data = await res.json();
  const questionMap: Record<string, string> = {};
  if (Array.isArray(data.items)) {
    for (const item of data.items) {
      const qId = item?.questionItem?.question?.questionId;
      if (qId && item?.title) {
        questionMap[qId] = item.title;
      }
    }
  }

  return {
    formId: sanitizeGoogleFormId(String(data.formId ?? cleanId)),
    title: data.info?.title ?? 'Untitled Google Form',
    responderUri: data.responderUri ?? '',
    questionMap,
  };
}

export async function fetchGoogleFormResponses(
  accessToken: string,
  formId: string,
  questionMap: Record<string, string>
): Promise<GoogleFormResponseSummary[]> {
  const cleanId = sanitizeGoogleFormId(formId);
  if (!cleanId) {
    throw new Error('Invalid Google Form ID format.');
  }
  const safeFormId = encodeURIComponent(cleanId);
  const res = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}/responses`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (!res.ok) {
    throw new Error(`Unable to load responses (HTTP ${res.status}).`);
  }

  const data = await res.json();
  const rawResponses = Array.isArray(data.responses) ? data.responses : [];

  return rawResponses.map((entry: Record<string, unknown>) => {
    const answersObj = (entry.answers ?? {}) as Record<
      string,
      { textAnswers?: { answers?: Array<{ value?: string }> } }
    >;

    const answers = Object.entries(answersObj).map(([qId, answerBody]) => {
      const values =
        answerBody?.textAnswers?.answers
          ?.map((a) => a.value ?? '')
          .filter(Boolean)
          .join(', ') ?? '';
      return {
        question: questionMap[qId] ?? 'Response',
        value: values || '—',
      };
    });

    return {
      responseId: String(entry.responseId ?? ''),
      lastSubmittedTime: String(entry.lastSubmittedTime ?? ''),
      answers,
    };
  });
}

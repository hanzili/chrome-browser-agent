/**
 * User Profile Schema for Job Applications
 * Stores all information needed to automatically fill job application forms.
 *
 * Storage: chrome.storage.local under key 'userProfile'
 */

/**
 * Default empty profile structure
 * @type {UserProfile}
 */
export const DEFAULT_PROFILE = {
  // ==================== PERSONAL INFO ====================
  personal: {
    fullName: '',
    preferredName: '',      // For applications asking "preferred name"
    pronouns: '',           // she/her, he/him, they/them, etc.
    email: '',
    phone: '',              // Include country code, e.g., "+1 438-928-4257"
    location: {
      city: '',
      state: '',            // Province for Canada
      country: '',
      postalCode: '',
      willingToRelocate: false,
    },
    linkedin: '',           // Full URL or just username
    github: '',             // Full URL or just username
    portfolio: '',          // Personal website
    otherLinks: [],         // Array of { label, url }
  },

  // ==================== PROFESSIONAL SUMMARY ====================
  summary: '',              // 2-3 sentence professional summary

  // ==================== WORK EXPERIENCE ====================
  experience: [
    // {
    //   company: 'Clarum (YC W24)',
    //   title: 'Software Engineer',
    //   location: 'Remote',
    //   startDate: '2025-10',        // YYYY-MM format
    //   endDate: null,               // null = current
    //   isCurrent: true,
    //   description: 'Building AI agents...',
    //   highlights: ['AI agents', 'User-facing solutions'],
    // }
  ],

  // ==================== EDUCATION ====================
  education: [
    // {
    //   institution: 'McGill University',
    //   degree: 'Bachelor of Science',
    //   field: 'Computer Science',
    //   location: 'Montreal, QC',
    //   graduationDate: '2025-05',   // YYYY-MM format
    //   gpa: '',                     // Optional
    //   relevantCourses: [],
    // }
  ],

  // ==================== SKILLS ====================
  skills: {
    languages: [],          // Programming languages: ['Python', 'Go', 'JavaScript']
    frameworks: [],         // ['React', 'Node.js', 'FastAPI']
    tools: [],              // ['Docker', 'Kubernetes', 'AWS']
    databases: [],          // ['PostgreSQL', 'Redis', 'MongoDB']
    other: [],              // Any other skills
    spokenLanguages: [],    // [{ language: 'English', proficiency: 'Native' }]
  },

  // ==================== WORK AUTHORIZATION ====================
  workAuth: {
    citizenship: '',                  // 'US Citizen', 'Canadian Citizen', 'Chinese', etc.
    currentVisa: '',                  // 'H1B', 'F1 OPT', 'Study Permit', 'Green Card', etc.
    futureVisa: '',                   // 'PGWP', 'H1B', etc. - what you'll apply for

    // Per-country authorization
    countries: {
      US: {
        authorized: false,
        requiresSponsorship: true,
      },
      Canada: {
        authorized: true,             // e.g., Study Permit holders can work
        requiresSponsorship: true,    // For permanent status
      },
      // Add more countries as needed
    },

    // Common question answers
    authorizedToWorkInUS: false,
    authorizedToWorkInCanada: true,
    requiresVisa: true,
    requiresSponsorship: true,
  },

  // ==================== DEMOGRAPHICS (EEO) ====================
  // These are for US Equal Employment Opportunity forms
  // All optional - user can choose "Decline to answer" for any
  demographics: {
    gender: '',             // 'Female', 'Male', 'Non-binary', 'Prefer not to say'
    ethnicity: '',          // 'Asian', 'White', 'Hispanic/Latino', etc.
    veteranStatus: '',      // 'Not a veteran', 'Veteran', 'Prefer not to say'
    disabilityStatus: '',   // 'No', 'Yes', 'Prefer not to say'
    lgbtq: '',              // 'Yes', 'No', 'Prefer not to say'
  },

  // ==================== JOB PREFERENCES ====================
  preferences: {
    targetRoles: [],        // ['Software Engineer', 'Full Stack Developer']
    targetCompanies: [],    // Dream companies
    excludedCompanies: [],  // Companies to avoid
    experienceLevel: '',    // 'Intern', 'Entry Level', 'Mid Level', 'Senior'
    employmentTypes: [],    // ['Full-time', 'Part-time', 'Contract', 'Internship']
    workStyles: [],         // ['Remote', 'Hybrid', 'On-site']
    preferredLocations: [], // ['San Francisco', 'New York', 'Remote']
    salaryExpectation: {
      min: null,
      max: null,
      currency: 'USD',
    },
    startDate: '',          // 'Immediately', 'After May 2025 graduation', specific date
    noticePeriod: '',       // '2 weeks', '1 month', etc.
  },

  // ==================== STANDARD FORM RESPONSES ====================
  // Pre-filled answers for common application questions
  formResponses: {
    howDidYouHear: 'LinkedIn',                    // Default source
    referredBy: '',                               // Referral name if any
    whyCompany: '',                               // Generic "Why this company?" template
    whyRole: '',                                  // Generic "Why this role?" template
    strengths: '',
    weaknesses: '',
    additionalInfo: '',                           // For "Anything else?" fields
  },

  // ==================== RESUME ====================
  resume: {
    fileName: '',
    filePath: '',           // Local path for extension to upload
    base64Data: '',         // Base64-encoded resume for upload
    lastUpdated: null,
  },

  // ==================== COVER LETTER ====================
  coverLetter: {
    template: '',           // Generic cover letter template
    // Variables: {company}, {role}, {reason}
  },

  // ==================== METADATA ====================
  meta: {
    lastUpdated: null,
    version: 1,
  },
};

/**
 * Load user profile from storage
 * @returns {Promise<UserProfile>}
 */
export async function loadUserProfile() {
  const result = await chrome.storage.local.get('userProfile');
  return result.userProfile || { ...DEFAULT_PROFILE };
}

/**
 * Save user profile to storage
 * @param {UserProfile} profile
 */
export async function saveUserProfile(profile) {
  profile.meta = {
    ...profile.meta,
    lastUpdated: new Date().toISOString(),
  };
  await chrome.storage.local.set({ userProfile: profile });
}

/**
 * Update specific fields in user profile
 * @param {Partial<UserProfile>} updates
 */
export async function updateUserProfile(updates) {
  const current = await loadUserProfile();
  const updated = deepMerge(current, updates);
  await saveUserProfile(updated);
  return updated;
}

/**
 * Deep merge utility
 */
function deepMerge(target, source) {
  const result = { ...target };
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

/**
 * Format profile for injection into system prompt
 * @param {UserProfile} profile
 * @returns {string}
 */
export function formatProfileForPrompt(profile) {
  if (!profile || Object.keys(profile).length === 0) {
    return 'No applicant profile provided. Ask the user for required information.';
  }

  const sections = [];

  // Personal Info
  if (profile.personal) {
    const p = profile.personal;
    sections.push(`## Personal Information
- Full Name: ${p.fullName || 'Not provided'}
- Email: ${p.email || 'Not provided'}
- Phone: ${p.phone || 'Not provided'}
- Location: ${p.location?.city ? `${p.location.city}, ${p.location.state}, ${p.location.country}` : 'Not provided'}
- LinkedIn: ${p.linkedin || 'Not provided'}
- GitHub: ${p.github || 'Not provided'}
- Portfolio: ${p.portfolio || 'Not provided'}
- Willing to relocate: ${p.location?.willingToRelocate ? 'Yes' : 'No'}`);
  }

  // Work Authorization
  if (profile.workAuth) {
    const w = profile.workAuth;
    sections.push(`## Work Authorization
- Citizenship: ${w.citizenship || 'Not provided'}
- Current Visa/Status: ${w.currentVisa || 'Not provided'}
- Authorized to work in US: ${w.authorizedToWorkInUS ? 'Yes' : 'No'}
- Authorized to work in Canada: ${w.authorizedToWorkInCanada ? 'Yes' : 'No'}
- Requires Sponsorship: ${w.requiresSponsorship ? 'Yes' : 'No'}`);
  }

  // Experience Summary
  if (profile.experience?.length > 0) {
    const expList = profile.experience.map(e =>
      `- ${e.title} at ${e.company} (${e.startDate} - ${e.isCurrent ? 'Present' : e.endDate})`
    ).join('\n');
    sections.push(`## Work Experience\n${expList}`);
  }

  // Education
  if (profile.education?.length > 0) {
    const eduList = profile.education.map(e =>
      `- ${e.degree} in ${e.field} from ${e.institution} (${e.graduationDate})`
    ).join('\n');
    sections.push(`## Education\n${eduList}`);
  }

  // Skills
  if (profile.skills) {
    const s = profile.skills;
    const allSkills = [
      ...(s.languages || []),
      ...(s.frameworks || []),
      ...(s.tools || []),
    ].join(', ');
    if (allSkills) {
      sections.push(`## Technical Skills\n${allSkills}`);
    }
  }

  // Demographics
  if (profile.demographics) {
    const d = profile.demographics;
    sections.push(`## EEO/Demographics (for diversity questions)
- Gender: ${d.gender || 'Prefer not to say'}
- Ethnicity: ${d.ethnicity || 'Prefer not to say'}
- Veteran Status: ${d.veteranStatus || 'Prefer not to say'}
- Disability: ${d.disabilityStatus || 'Prefer not to say'}`);
  }

  // Preferences
  if (profile.preferences) {
    const pref = profile.preferences;
    sections.push(`## Job Preferences
- Target Roles: ${pref.targetRoles?.join(', ') || 'Not specified'}
- Employment Type: ${pref.employmentTypes?.join(', ') || 'Full-time'}
- Work Style: ${pref.workStyles?.join(', ') || 'Not specified'}
- Start Date: ${pref.startDate || 'Flexible'}`);
  }

  // Standard Responses
  if (profile.formResponses) {
    const f = profile.formResponses;
    sections.push(`## Standard Form Responses
- How did you hear about this job?: ${f.howDidYouHear || 'Job Board'}
- Referred by: ${f.referredBy || 'No'}
- Additional info: ${f.additionalInfo || 'None'}`);
  }

  // Resume
  if (profile.resume?.filePath) {
    sections.push(`## Resume
- File: ${profile.resume.fileName}
- Path: ${profile.resume.filePath}
- Status: Ready for upload`);
  }

  return sections.join('\n\n') || 'Profile incomplete. Ask user for required information.';
}

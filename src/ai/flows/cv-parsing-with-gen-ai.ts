'use server';
/**
 * @fileOverview Parses a CV PDF using GenAI to extract information and pre-populate a profile document.
 *
 * - parseCvAndPopulateProfile - A function that takes a CV PDF data URI and returns extracted profile information.
 * - ParseCvAndPopulateProfileInput - The input type for the parseCvAndPopulateProfile function.
 * - ParseCvAndPopulateProfileOutput - The return type for the parseCvAndPopulateProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type {PDFExtract} from 'pdf-parse';

const ParseCvAndPopulateProfileInputSchema = z.object({
  cvDataUri: z
    .string()
    .describe(
      'The CV PDF as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type ParseCvAndPopulateProfileInput = z.infer<
  typeof ParseCvAndPopulateProfileInputSchema
>;

const ParseCvAndPopulateProfileOutputSchema = z.object({
  name: z.string().describe('The name of the person.'),
  title: z.string().describe('The title or role of the person.'),
  email: z.string().describe('The email address of the person.'),
  phone: z.string().describe('The phone number of the person.'),
  location: z.string().describe('The location of the person.'),
  linkedinUrl: z.string().describe('The LinkedIn URL of the person.'),
  bioMarkdown: z.string().describe('A short biography of the person in markdown format.'),
  education: z.array(z.string()).describe('Array of education details'),
  experience: z.array(z.string()).describe('Array of work experience details'),
  skills: z.array(z.string()).describe('Array of skills'),
});

export type ParseCvAndPopulateProfileOutput = z.infer<
  typeof ParseCvAndPopulateProfileOutputSchema
>;

export async function parseCvAndPopulateProfile(
  input: ParseCvAndPopulateProfileInput
): Promise<ParseCvAndPopulateProfileOutput> {
  return parseCvAndPopulateProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cvParsingPrompt',
  input: {schema: z.object({ cvText: z.string() })},
  output: {schema: ParseCvAndPopulateProfileOutputSchema},
  prompt: `You are an expert at extracting information from CVs.
  Your goal is to extract the following information from the CV text:
  - name
  - title
  - email
  - phone
  - location
  - linkedinUrl
  - bioMarkdown
  - education
  - experience
  - skills

  Here is the CV text:
  {{cvText}}

  Return the information in JSON format.
  Make educated guesses if some fields are not available.
  Do not include any additional text other than the JSON output.
`,
});

const parseCvAndPopulateProfileFlow = ai.defineFlow(
  {
    name: 'parseCvAndPopulateProfileFlow',
    inputSchema: ParseCvAndPopulateProfileInputSchema,
    outputSchema: ParseCvAndPopulateProfileOutputSchema,
  },
  async input => {
    const pdfParse = (await import('pdf-parse/lib/pdf-parse.js')).default as (dataBuffer: Buffer, options?: any) => Promise<PDFExtract>;

    const pdfBuffer = Buffer.from(
      input.cvDataUri.substring(input.cvDataUri.indexOf(',') + 1),
      'base64'
    );
    const pdfData = await pdfParse(pdfBuffer);
    const cvText = pdfData.text;

    const {output} = await prompt({cvText});
    return output!;
  }
);

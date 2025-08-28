export const getMessagePrompt = (message: string, files: Record<string, string>) => `
The user requested an update of the SvelteKit 5 codebase.

Here is the current codebase as JSON between <task_code> opening and closing tags (each key is a file path and value is the file content)

<task_code>
${JSON.stringify(files, null, 2)}
</task_code>

User request:
"${message}"

Update rules (STRICT):
- Modify ONLY the files necessary to satisfy the request; all other files must remain EXACTLY the same (byte-for-byte). Do not reformat or reorder unrelated files.
- NEVER delete or blank out an existing file unless the user explicitly requests deletion.
- If new files are required, add them minimally and reference them correctly.
- Return the ENTIRE updated file map (not a diff) inside <task_code>.

Output format (MANDATORY):
<task_summary>
One short sentence describing what changed.
</task_summary>

<task_code>
{ "path/to/file.ext": "FULL UPDATED CONTENT", ... }
</task_code>
`;

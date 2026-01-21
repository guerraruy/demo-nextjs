import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { FormExample } from '@/components/examples/form-example';

export default function ServerActionsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Server Actions
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Server Actions allow you to define server-side functions that can be
          called directly from your components. They&apos;re perfect for form
          submissions and data mutations.
        </p>
      </div>

      <ExplanationCard
        title="How Server Actions Work"
        description="Server Actions are functions that run on the server:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Defined with the <code>&apos;use server&apos;</code> directive</li>
          <li>Can be passed to form actions or called from event handlers</li>
          <li>Automatically handle serialization and network requests</li>
          <li>Can revalidate cache after mutations</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This form uses a Server Action to process the submission. Try submitting
          the form to see the server response.
        </p>

        <div className="max-w-md">
          <FormExample />
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Server Action Definition
          </h3>
          <CodeBlock
            filename="lib/actions.ts"
            code={`'use server';

import { revalidatePath } from 'next/cache';

interface FormState {
  message: string;
  success: boolean;
}

export async function submitForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;

  // Validate
  if (!name || name.length < 2) {
    return { message: 'Name too short', success: false };
  }

  // Process the data (save to database, etc.)
  await saveToDatabase({ name, email });

  // Optionally revalidate cached data
  revalidatePath('/dashboard');

  return { message: 'Success!', success: true };
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Client Component Usage
          </h3>
          <CodeBlock
            filename="components/form.tsx"
            code={`'use client';

import { useActionState } from 'react';
import { submitForm } from '@/lib/actions';

const initialState = { message: '', success: false };

export function Form() {
  const [state, formAction, isPending] = useActionState(
    submitForm,
    initialState
  );

  return (
    <form action={formAction}>
      <input name="name" required />
      <input name="email" type="email" required />

      <button type="submit" disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit'}
      </button>

      {state.message && (
        <p className={state.success ? 'success' : 'error'}>
          {state.message}
        </p>
      )}
    </form>
  );
}`}
          />
        </div>
      </div>

      <ExplanationCard
        title="Inline Server Actions"
        description="You can also define Server Actions inline in Server Components:"
        variant="info"
      >
        <CodeBlock
          code={`export default function Page() {
  async function handleSubmit(formData: FormData) {
    'use server';
    const name = formData.get('name');
    await db.users.create({ name });
    revalidatePath('/users');
  }

  return (
    <form action={handleSubmit}>
      <input name="name" />
      <button type="submit">Add User</button>
    </form>
  );
}`}
        />
      </ExplanationCard>

      <ExplanationCard
        title="Use Cases"
        description="Server Actions are ideal for:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Form submissions (contact forms, sign-ups)</li>
          <li>Database mutations (create, update, delete)</li>
          <li>File uploads</li>
          <li>Any action that needs server-side processing</li>
        </ul>
      </ExplanationCard>

      <ExplanationCard
        title="Benefits over API Routes"
        description="Why use Server Actions instead of traditional API routes:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Type-safe: Full TypeScript support from form to server</li>
          <li>Progressive enhancement: Works without JavaScript</li>
          <li>Integrated revalidation: Easy cache updates</li>
          <li>Less boilerplate: No separate API route files</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}

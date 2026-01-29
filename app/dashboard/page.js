import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import SignOutButton from '@/components/SignOutButton';

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <SignOutButton />
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Welcome back!
              </h2>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-blue-900 mb-2">
                  User Information
                </h3>
                <dl className="space-y-2">
                  {session.user.name && (
                    <div>
                      <dt className="text-sm font-medium text-blue-700">Name:</dt>
                      <dd className="text-sm text-blue-900">{session.user.name}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-sm font-medium text-blue-700">Email:</dt>
                    <dd className="text-sm text-blue-900">{session.user.email}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-blue-700">User ID:</dt>
                    <dd className="text-sm text-blue-900">{session.user.id}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Protected Content
                </h3>
                <p className="text-gray-600">
                  This page is only accessible to authenticated users. You can add your protected content here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

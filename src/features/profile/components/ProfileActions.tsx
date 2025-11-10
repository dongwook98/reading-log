import SignOutButton from '@/features/auth/components/SignOutButton';

interface ProfileActionsProps {
  onEdit?: () => void;
}

export default function ProfileActions({ onEdit }: ProfileActionsProps) {
  return (
    <div className='mt-6 flex justify-between max-w-md mx-auto'>
      <button
        onClick={onEdit}
        className='px-4 py-2 text-sm border rounded-lg hover:bg-gray-100'
      >
        프로필 수정
      </button>
      <SignOutButton />
    </div>
  );
}

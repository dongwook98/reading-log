import type { ReadingNote } from '../types';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ko';

dayjs.extend(relativeTime);
dayjs.locale('ko');

type Props = {
  readingNote: ReadingNote;
};

export default function ReadingNoteListItem({ readingNote }: Props) {
  return (
    <li
      key={readingNote.id}
      className='border border-border rounded-2xl h-48 p-4 flex flex-col'
    >
      <div className='flex flex-col gap-2'>
        <p className='text-xl font-semibold'>{readingNote.title}</p>
        <p className='text-md'>{readingNote.content}</p>
      </div>
      <div className='mt-auto flex justify-between'>
        <div className='flex gap-2'>
          <button>수정</button>
          <button>삭제</button>
        </div>
        <time className='text-text-muted'>
          {dayjs(readingNote.updated_at).fromNow()}
        </time>
      </div>
    </li>
  );
}

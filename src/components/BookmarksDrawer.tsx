import { Bookmark, Trash2, X, BookText, Presentation, BookOpen } from 'lucide-react';
import { BookmarkItem } from '../types/content';
import { toArabicDigits } from '../utils/arabicText';

interface BookmarksDrawerProps {
  open: boolean;
  bookmarks: BookmarkItem[];
  onClose: () => void;
  onJump: (item: BookmarkItem) => void;
  onRemove: (id: string) => void;
}

export function BookmarksDrawer({
  open,
  bookmarks,
  onClose,
  onJump,
  onRemove,
}: BookmarksDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0B161B]/50 backdrop-blur-xs"
      />
      <aside className="relative z-10 w-full max-w-md bg-white dark:bg-[#112028] h-full shadow-2xl border-r border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 flex flex-col">
        <div className="p-4 border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20 flex items-center justify-between bg-[#E5F6F8]/60 dark:bg-[#142D37]">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#1497A6] dark:text-[#4AD7E8]" />
            <h2 className="text-sm font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
              المفضلة والمحفوظات ({toArabicDigits(bookmarks.length)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق المفضلة"
            className="p-1.5 rounded-lg hover:bg-white/70 dark:hover:bg-[#182C36] text-[#4E5D6C] dark:text-[#B5C6CE] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {bookmarks.length === 0 ? (
            <div className="py-16 text-center space-y-2 text-[#5E6B76] dark:text-[#9CB4BE]">
              <Bookmark className="w-8 h-8 mx-auto opacity-35" />
              <p className="text-sm font-bold">لا توجد عناصر محفوظة بعد</p>
              <p className="text-xs">
                اضغط على أيقونة الحفظ في أي صفحة من المتن أو شريحة أو مسألة للرجوع إليها سريعاً.
              </p>
            </div>
          ) : (
            bookmarks.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#F6FAFB] dark:bg-[#0D1A21] border border-[#DCE7EC] dark:border-[#1E3540] flex items-start justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    onJump(item);
                    onClose();
                  }}
                  className="flex-1 text-right space-y-1 cursor-pointer group"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1497A6] dark:text-[#4AD7E8]">
                    {item.kind === 'matn-page' ? (
                      <BookText className="w-3.5 h-3.5 shrink-0" />
                    ) : item.kind === 'slide' ? (
                      <Presentation className="w-3.5 h-3.5 shrink-0 text-[#8F9919]" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{item.unitTitle}</span>
                  </div>
                  <p className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6] group-hover:text-[#1497A6] dark:group-hover:text-[#4AD7E8]">
                    {item.title}
                  </p>
                  <p className="font-matn text-xs text-[#5E6B76] dark:text-[#9CB4BE] line-clamp-2">
                    {item.excerpt}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label="حذف من المفضلة"
                  className="p-1.5 rounded-lg text-[#7A8B97] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

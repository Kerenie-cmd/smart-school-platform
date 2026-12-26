import Link from "next/link";
import { BookOpen, Mail, MapPin } from "lucide-react";

const CURRENT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-blue-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-800">
              <BookOpen size={20} />
            </span>
            <span className="text-lg font-semibold">Smart School</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
            A learning and national examination revision platform that helps
            students study subjects, practice questions, and track progress in
            one place.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/subjects" className="hover:text-white">Subjects</Link></li>
            <li><Link href="/materials" className="hover:text-white">Learning Materials</Link></li>
            <li><Link href="/past-papers" className="hover:text-white">Past Papers</Link></li>
            <li><Link href="/practice" className="hover:text-white">Practice Questions</Link></li>
            <li><Link href="/quiz" className="hover:text-white">Interactive Quiz</Link></li>
            <li><Link href="/progress" className="hover:text-white">My Progress</Link></li>
            <li><Link href="/admin/setup" className="hover:text-white">Admin Access</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Project Info
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-blue-300" />
              World Mission High School
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-blue-300" />
              L5 SOD &bull; React Development with Next.js
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-blue-900 px-4 py-4 text-center text-xs text-slate-400">
        &copy; {CURRENT_YEAR} Smart School Learning and Examination Revision Platform.
      </div>
    </footer>
  );
}
